// Nominal body / reserved rectangle study. Coordinates in mm from upper left on each face.
// Rear view uses the same through-board datum as front. No copper or solder mask inferred.
const fs=require('node:fs'),assert=require('node:assert/strict')
const save=(file,body)=>fs.writeFileSync(__dirname+'/'+file,body+'\n')
const navy='#102e40',grey='#425e6b',mint='#a9efd6',blue='#b5daf9',gold='#ffdbaf',lilac='#d8d3fc',fog='#d9e5e8'
let s
function box(x,y,w,h,c,r=6){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'}
function txt(x,y,t,z=19,c=navy,b=500,a='start'){s+='<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'" font-weight="'+b+'" text-anchor="'+a+'">'+t+'</text>'}
function start(h,id,title){
 s='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="'+h+'" viewBox="0 0 1200 '+h+'" font-family="Arial,sans-serif"><title>'+title+'</title>'
 box(0,0,1200,h,'#f1f6f6',0);txt(45,45,'A R I S    /    C O M P A C T     +     '+id+'     /     DIMENSIONS IN mm',17,grey,700)
 txt(45,99,title,37,navy,700)}
const front=[['N6',1,1,6,6,mint,'STM32N657A0'],['NOR',8,1,6,5,blue,'W25Q128JW'],['RF',15,1,2.4,2.2,lilac,'nRF54L15 CA'],['Clock',15,4,5,3,fog],['Core supply',1,8,8,5,gold],['I/O',10,8,4,5,fog],['Flex',15,8,5,5,fog]]
const back=[['Buck',1,1,6,5,gold],['RX',8,1,4,5,gold],['Cutoff',13,1,7,5,lilac],['Decoupling',1,7,8,6,fog],['Rails',10,7,5,6,gold],['NTC',16,7,4,6,lilac]]
const ear=[['RGB',.7,.6,3.9,2.9,blue,'OVM9724'],['ToF',5.4,.6,6.4,3,mint,'VL53L5CX'],['Mic',13,.6,4,3,lilac,'IM72D128'],['IMU',.7,5,3,2.5,mint,'LSM6DSV16X'],['Lux',4.6,5,2.1,1.9,blue,'OPT4001'],['Flex',7.5,5,5,3,fog],['Privacy',13.2,5,5,3,gold]]
let csv=['face,label,x_mm,y_mm,width_mm,height_mm,body_or_reservation']
function draw(face,x,y,k,w,h,blocks){
 box(x,y,w*k,h*k,navy,9)
 let area=0
 for(const [i,[n,a,b,u,v,c,p]] of blocks.entries()){
 assert(a>=.5 && b>=.5 && a+u<=w-.5 && b+v<=h-.5)
 for(const [,l,t,m,r] of blocks.slice(0,i))assert(a>=l+m+.49 || a+u+.49<=l || b>=t+r+.49 || b+v+.49<=t,n)
 csv.push([face,n,a,b,u,v,p||'reserved zone'].join(','))
 area+=u*v;box(x+a*k,y+b*k,u*k,v*k,c,4)
 txt(x+(a+u/2)*k,y+(b+v/2)*k+6,n,Math.min(20,u*k/(n.length*.64)),navy,700,'middle')
 }
 return area
}
start(880,'01','Two battery pockets and one electronics bay')
let x=48
for(const [w,n,c] of [[44,'400 mAh',mint],[12,'',fog],[44,'400 mAh',mint],[15,'',fog],[42,'Electronics',blue],[53,'Flex',fog],[30,'Pad',gold]]){
 const d=w*4.6;box(x,147,d-3,90,c);txt(x+d/2,183,n,20,navy,700,'middle');txt(x+d/2,215,w,18,grey,500,'middle');x+=d}
assert(Math.abs(x-1152)<.01)
txt(48,269,'Ear end    →    240 along the curve   /   20 tall   /   10 deep at the rigid sections plus 2 liner',21)
box(48,306,522,470,'white');box(590,306,562,470,'white')
txt(73,350,'01   •   Battery section, twice',24,navy,700)
txt(73,385,'44 × 20 shell footprint   /   radial section below',18,grey)
for(const [i,[h,n,c]] of [[1,'Outer wall',fog],[1.5,'Allowance',blue],[5,'38 arc × 15 high × 5 deep',mint],[1.5,'Allowance',blue],[1,'Inner wall',fog],[2,'Comfort liner',gold]].entries()){
 const y=421+[0,1,2.5,7.5,9,10][i]*25
 box(77,y,355,h*25-2,c,2);txt(254,y+h*12.5+5,n,16,navy,700,'middle');txt(452,y+h*12.5+5,h+' mm',16)}
txt(76,753,'Allowance split illustrative. No compression credit.',17,grey)
txt(616,350,'02   •   Control cavity   /   38 × 16 × 4',23,navy,700)
txt(616,386,'Top view   /   separate coil and PCB footprints',18,grey)
box(624,427,494,208,navy)
box(637,440,273,182,mint);txt(773,526,'21 × 14 PCB',22,navy,700,'middle');txt(773,556,'Both faces populated',18,grey,500,'middle')
box(923,440,182,182,blue)
for(let r of [91,65])s+='<circle cx="1014" cy="531" r="'+r+'" fill="none" stroke="'+navy+'" stroke-width="2"/>'
txt(1014,538,'Ø10 RX',20,navy,700,'middle')
txt(620,676,'1 edge + 21 board + 1 gap + 14 reserve + 1 edge',19)
txt(620,713,'Ø14 reserved for coil, shield and alignment.',18,grey)
txt(620,746,'Antenna location and flex routing remain open.',18,grey)
txt(48,828,'Same outer curve for each existing fixture. New internal pockets require mechanical validation.',21,grey)
save('arc.svg',s+'</svg>')
start(1020,'02','What fits on a thumbnail-sized board?')
txt(48,137,'21 × 14 PCB   /   0.8 target thickness   /   same datum through both faces   /   nominal rectangles only',20,grey)
txt(48,191,'A    •    Compute and connections',23,navy,700)
txt(636,191,'B    •    Power and independent controls',23,navy,700)
const a=draw('A',48,215,24,21,14,front),b=draw('B',636,215,24,21,14,back)
txt(48,587,a.toFixed(1)+' / 294 mm² assigned',20,grey)
txt(636,587,b+' / 294 mm² assigned',20,grey)
txt(48,653,'C    •    Ear junction   /   19 × 9 PCB',23,navy,700)
const j=draw('C',48,683,26,19,9,ear)
txt(48,955,j.toFixed(1)+' / 171 mm² assigned   •   shown rotated',19,grey)
txt(630,653,'Stack limit   /   4 mm inside the band',23,navy,700)
let yy=683
for(const [h,n,c] of [[.5,'Outer clearance',fog],[1.1,'A • maximum assembled target',mint],[.8,'PCB',blue],[1.1,'B • maximum assembled target',gold],[.5,'Inner clearance',fog]]){
 box(632,yy,505,h*60-2,c,3);txt(651,yy+h*30+6,n,17,navy,600);txt(1045,yy+h*30+6,h+' mm',17);yy+=h*60}
txt(632,955,'No shield height included. Check every inductor.',18,grey)
txt(48,995,'Only the IC bodies on A and sensor bodies on C are part dimensions. Other rectangles are space requests.',17,grey)
save('boards.svg',s+'</svg>');save('placement.csv',csv.join('\n'))
console.log({a,b,j})
