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
 box(0,0,1200,h,'#f1f6f6',0);txt(45,45,'A R I S    /    H D I     +     '+id+'     /     DIMENSIONS IN mm',17,grey,700)
 txt(45,99,title,37,navy,700)}
const front=[['N6',.5,.5,6,6,mint,'STM32N657A0'],['PSRAM',7,.5,8,6,blue,'APS6408L-OBM-BA'],['NOR',15.5,.5,5,5,blue,'W25Q256JW'],['Core supply',.5,7,8,5,gold],['Clock',9,7,5,3,fog],['RF',9,10.5,2.4,2.2,lilac,'nRF54L15 CA'],['IO',12,10.5,2,2,fog],['Flex',14.5,7,5,5,fog]]
const back=[['Buck',.5,.5,6,5,gold],['RX',7,.5,4,5,gold],['Cutoff',11.5,.5,7,5,lilac],['IO',19,.5,1.5,5,fog],['Caps',.5,6.5,8,6,fog],['Rails',9,6.5,5,6,gold],['NTC',14.5,6.5,4,6,lilac],['IO',19,6.5,1.5,6.7,fog]]
let csv=['face,label,x_mm,y_mm,width_mm,height_mm,body_or_reservation']
function draw(face,x,y,k,w,h,blocks){
 box(x,y,w*k,h*k,navy,9)
 let area=0
 for(const [i,[n,a,b,u,v,c,p]] of blocks.entries()){
 assert(a>=.5 && b>=.5 && a+u<=w-.5 && b+v<=h-.5)
 for(const [,l,t,m,r] of blocks.slice(0,i))assert(a>=l+m+.5 || a+u+.5<=l || b>=t+r+.5 || b+v+.5<=t,n)
 csv.push([face,n,a,b,u,v,p||'reserved zone'].join(','))
 area+=u*v;box(x+a*k,y+b*k,u*k,v*k,c,4)
 txt(x+(a+u/2)*k,y+(b+v/2)*k+6,n,Math.min(20,u*k/(n.length*.64)),navy,700,'middle')
 }
 return area
}
start(940,'01','Twice the flash and a dedicated RAM chip')
txt(48,144,'21 × 14 mm   /   same datum through both faces   /   0.5 mm nominal body gaps and edge margins',20,grey)
txt(48,198,'A    •    Processor and memory',23,navy,700)
txt(636,198,'B    •    Power and control',23,navy,700)
const a=draw('A',48,222,24,21,14,front),b=draw('B',636,222,24,21,14,back)
for(const [x,v] of [[48,a],[636,b]])txt(x,595,v.toFixed(2)+' mm² assigned   /   '+(v/294*100).toFixed(1)+'% of face',20,grey)
txt(48,653,'A 4 mm cavity leaves no spare thickness',25,navy,700)
let x=48,sum=0
for(const [d,n,c] of [[.4,'Gap',fog],[1.35,'A   •   PSRAM',blue],[.8,'HDI board',mint],[1.05,'B   •   Power',gold],[.4,'Gap',fog]]){
 box(x,682,d*276-3,106,c);txt(x+d*138,727,n,20,navy,700,'middle');txt(x+d*138,759,d+' mm',18,navy,500,'middle');x+=d*276;sum+=d}
assert(Math.abs(sum-4)<1e-9)
txt(48,840,'The 1.2 mm RAM leaves 0.15 mm within face A’s target. Check maximum mounted height and bow.',20,grey)
txt(48,881,'Blocks include unverified area requests. Antenna, routing, filters and mechanical tolerances still need proof.',19,grey)
save('packing.svg',s+'</svg>');save('placement.csv',csv.join('\n'))
start(920,'02','Four ways to recover space')
const tile=(x,y,n,head,sub)=>{box(x,y,540,345,'white');txt(x+24,y+43,n+'    '+head,24,navy,700);txt(x+24,y+306,sub,18,grey)}
tile(48,143,'01','HDI   /   route under the chip','First build • Ask for 2 + 4 + 2 at 0.8 mm total.')
tile(612,143,'02','Rigid-flex   /   connect the islands','Keep the bend free of parts, vias and stiffeners.')
tile(48,513,'03','Embedded passives   /   later','Only count area after the fabricator qualifies it.')
tile(612,513,'04','System-in-Package   /   later','Requires die supply, package design and test.')
box(110,219,244,50,navy);txt(232,252,'N6   /   0.4 mm pitch',18,'white',700,'middle')
for(let i=0;i<8;i++)box(90,289+i*16,440,10,i===1||i===6?mint:blue,1)
for(let i=0;i<5;i++){box(125+i*46,271,18,19,gold);box(129+i*46,290,10,26,navy,1);box(145+i*46,306,10,26,navy,1);box(129+i*46,306,26,9,navy,1)}
txt(405,251,'Microvias',19,grey)
s+='<path d="M690 275 H818 C918 275 837 372 937 372 H1095" stroke="#ecaa50" stroke-width="13" fill="none"/>'
for(let [x,y,n] of [[644,243,'Sensors'],[944,340,'Main board']]){box(x,y,174,65,navy);txt(x+87,y+39,n,20,'white',700,'middle')}
txt(909,229,'Flexible tail',19,grey)
box(89,640,454,114,blue)
for(let i=0;i<3;i++){box(110+i*145,672,118,46,navy);txt(169+i*145,702,['R','C','R'][i],20,'white',700,'middle')}
txt(90,618,'Recover selected surface pads',19,grey)
box(665,715,434,43,navy);box(685,600,394,115,fog)
for(let [x,n,c] of [[702,'Logic',mint],[826,'RAM',blue],[950,'Flash',gold]]){box(x,625,110,66,c);txt(x+55,666,n,19,navy,700,'middle')}
txt(48,896,'Technology sketches only   /   layers exaggerated   /   no booked savings for embedded parts or SiP',19,grey)
save('methods.svg',s+'</svg>')
console.log({a,b})
start(680,'03','Which Glass OS scenes fit the memory budget?')
txt(48,148,'Illustrative peaks   /   bar length = share of physical capacity   /   vertical mark = 80% target',20,grey)
const lines=fs.readFileSync(__dirname+'/usage.csv','utf8').trim().split('\n').slice(1)
for(const [x,label] of [[273,'Internal   /   4.2 MB'],[745,'External   /   8 MiB']])txt(x,212,label,23,navy,700)
lines.forEach((line,i)=>{
 const v=line.split(','),y=247+88*i
 txt(48,y+32,['Clock','Route + voice','Fairy + chat','720p stress'][i],21,navy,700)
 for(const [x,f] of [[273,v[3]/4200000],[745,v[8]/8388608]]){
 box(x,y,330,50,fog);if(f>0)box(x,y,330*f,50,f>.8?gold:mint)
 box(x+263,y-5,3,60,navy,0);txt(x+341,y+32,Math.round(f*100)+'%',20,navy,700)
 }
})
txt(48,620,'At 720p the two colour buffers alone take 3.52 MiB. The full example exceeds the reserved budget.',20,grey)
save('usage.svg',s+'</svg>')
