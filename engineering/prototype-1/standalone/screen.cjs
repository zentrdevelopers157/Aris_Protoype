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
 box(0,0,1200,h,'#f1f6f6',0);txt(45,45,'A R I S    /    S O L O     +     '+id+'     /     DIMENSIONS IN mm',17,grey,700)
 txt(45,99,title,37,navy,700)}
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
const placements=[[["SoC",0.5,0.5,9,9,0],["NAND",10,1,5,5,0],["WiFi",3,8.5,5,5,1],["Flex",5,3,5,5,1],["Clock",3.5,10.5,5,3,0],["Core",15,5,5,8,1],["Buck",15.5,7,5,6,0],["RX",15,0.5,5,4,1],["Cutoff",10,6.5,5,7,0],["Rails",8.5,8.5,6,5,1],["NTC",10.5,2,4,6,1],["Caps",15.5,0.5,4,6,0],["Caps",0.5,1,4,6,1],["IO",0.5,8,2,5,1],["IO",5,0.5,5,2,1]],[["SoC",0.5,0.5,10,10,0],["NAND",15.5,5,5,5,0],["Flex",14.5,8.5,5,5,1],["Clock",15.5,10.5,5,3,0],["Core",0.5,5.5,5,8,1],["Buck",9.5,1.5,5,6,1],["RX",15.5,0.5,5,4,0],["Cutoff",6.5,8,7,5,1],["Rails",15,2,5,6,1],["NTC",0.5,1,6,4,1],["Caps",11,7.5,4,6,0],["Caps",11,1,4,6,0],["IO",2,11,5,2,0],["IO",7,2.5,2,5,1]]]
start(1120,'01','A phone-free computer on 21 × 14 mm')
txt(48,139,'Front and back shown from one datum   /   0.5 minimum body gap and edge clearance',20,grey)
for(let i=0;i<2;i++){
 const y=220+445*i
 txt(48,y-35,i?'B    /    SG2000     •     512 MB     •     offline board, no radio':'A    /    SG2002     •     256 MB     •     Wi-Fi and Bluetooth trial',24,navy,700)
 for(let f=0;f<2;f++){
 const blocks=placements[i].filter(a=>a[5]===f).map(([n,x,y,w,h])=>[n,x,y,w,h,({SoC:mint,NAND:blue,WiFi:lilac,Cutoff:lilac,NTC:lilac,Buck:gold,Rails:gold,Core:gold,RX:gold})[n]||fog,({SoC:i?'SG2000':'SG2002',NAND:'W25N01GV',WiFi:'ESP32-C3FH4X'})[n]])
 const x=f?636:48,area=draw((i?'B':'A')+f,x,y,24,21,14,blocks)
 txt(x,y+368,(f?'Back':'Front')+'   /   '+area+' of 294 mm² assigned',19,grey)
 }}
txt(48,1081,'Only SoC, NAND and WiFi are package outlines. Other blocks reserve functions. Antenna location is open.',19,grey)
save('plans.svg',s+'</svg>');save('placements.csv',csv.join('\n'))
start(955,'02','How much room does the processor take?')
txt(48,145,'Same scale throughout   /   dark rectangle = 21 × 14 mm board   /   dashed = 0.5 mm edge margin',20,grey)
const chips=[['ESP32-S3R16V',16,7],['ESP32-P4NRW32X',32,10],['RV1103',64,9],['RV1106G2',128,12.3],['SG2002',256,9],['SG2000',512,10],['AM625SIP',512,13],['OSD32MP15x','1 GB',18]]
let rows=['part,ram_label,side_mm,body_area_mm2,board_percent,spare_height_inside_margin_mm']
chips.forEach(([part,mb,d],i)=>{
 let x=34+286*(i%4),y=263+366*Math.floor(i/4),k=12,c=d>13?gold:d>=12?lilac:mint
 txt(x+126,y-61,part,21,navy,700,'middle')
 box(x,y,252,168,navy);box(x+126-6*d,y+84-6*d,12*d,12*d,c,2)
 s+='<rect x="'+(x+6)+'" y="'+(y+6)+'" width="240" height="156" fill="none" stroke="#76909a" stroke-dasharray="5 4" stroke-width="2"/>'
 txt(x+126,y+90,typeof mb==='number'?mb+' MB':mb,19,navy,700,'middle')
 txt(x+126,y+220,d+' × '+d+' mm',20,navy,700,'middle')
 txt(x+126,y+249,Math.round(d*d/294*100)+'% of one face',17,grey,500,'middle')
 rows.push([part,mb,d,(d*d).toFixed(2),(d*d/2.94).toFixed(2),(13-d).toFixed(2)].join(','))
})
txt(48,930,'Green = body fits    /    Violet = little or no height margin in plan    /    Amber = overhang',19,grey)
save('chips.svg',s+'</svg>');save('chips.csv',rows.join('\n'))
let sets=['scenario,OS_MiB,camera_MiB,vision_MiB,UI_MiB,audio_MiB,maps_MiB,network_MiB,total_MiB,margin_256_after_20pct_MiB,margin_512_after_20pct_MiB']
for(const [name,...v] of [['cues',36,8,12,8,4,8,0],['walking',48,24,48,16,12,24,12],['rich_scene',64,48,96,32,24,48,16]]){
 const sum=v.reduce((a,b)=>a+b)
 sets.push([name,...v,sum,...[256,512].map(m=>(m*.8-sum).toFixed(1))].join(','))
}
save('workloads.csv',sets.join('\n'))
assert.equal(8+36*2+16+12+20,128)
console.log(sets)
