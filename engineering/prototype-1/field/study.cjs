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
 box(0,0,1200,h,'#f1f6f6',0);txt(45,45,'A R I S    /    F I E L D     +     '+id+'     /     ENGINEERING STUDY',17,grey,700)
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
const layouts=[[["SoC",0.5,0.5,9,9,0],["eMMC",11.5,0.5,9,7.5,1],["Flex",6,1.5,5,5,1],["Clock",4.5,10,5,3,0],["Core",10,1,5,8,0],["Buck",0.5,0.5,5,6,1],["RX",1,7,5,4,1],["Cutoff",11,8.5,7,5,1],["Rails",15.5,1,5,6,0],["NTC",6.5,7,4,6,1],["Caps",10,9.5,6,4,0],["Caps",16.5,7.5,4,6,0],["IO",1,11.5,5,2,1],["IO",18.5,8.5,2,5,1]],[["SoC",0.5,0.5,10,10,0],["eMMC",6,0.5,9,7.5,1],["Flex",9,8.5,5,5,1],["Clock",5.5,8.5,3,5,1],["Core",15.5,1,5,8,1],["Buck",11,7.5,5,6,0],["RX",1,8,4,5,1],["Cutoff",0.5,0.5,5,7,1],["Rails",11,1,5,6,0],["NTC",16.5,7,4,6,0],["Caps",16.5,0.5,4,6,0],["Caps",14.5,9.5,6,4,1]]]
start(1420,'01','8 GB inside the existing rear band')
txt(48,138,'21 × 14 main PCB   /   0.5 minimum nominal body gaps   /   same datum through both faces',20,grey)
for(let i=0;i<2;i++){
 const y=215+413*i
 txt(48,y-31,i?'B     SG2000 • 512 MB     /     Move radio and two I/O blocks off the main board':'A     SG2002 • 256 MB     /     Move radio off the main board',23,navy,700)
 for(let f=0;f<2;f++){
 const blocks=layouts[i].filter(a=>a[5]===f).map(([n,x,y,w,h])=>[n,x,y,w,h,({SoC:mint,eMMC:blue,Cutoff:lilac,NTC:lilac,Buck:gold,Rails:gold,Core:gold,RX:gold})[n]||fog,({SoC:i?'SG2000':'SG2002',eMMC:'FORESEE 4 or 8 GB'})[n]])
 const x=f?636:48,area=draw((i?'B':'A')+f,x,y,23,21,14,blocks)
 txt(x,y+350,(f?'Back':'Front')+'   /   '+area+' mm² assigned',19,grey)
 }}
txt(48,1047,'Existing 19 × 9 sensor island    /    proposed reverse side',23,navy,700)
draw('junction',48,1075,25,19,9,[['Wi-Fi',6,2,5,5,lilac,'ESP32-C3FH4X'],['IO',12,1,2,5,fog],['IO',15,1,2,5,fog]])
txt(570,1120,'Keep the camera side intact.',23,navy,700)
txt(570,1162,'I/O blocks apply to B only. Verify separability.',19,grey)
txt(570,1201,'Radio sits behind the depth-sensor region.',19,grey)
txt(570,1240,'Antenna and RF passives are still unplaced.',19,grey)
txt(48,1365,'Concept only   /   no routed traces, thermal proof, clearance stack or production release',19,grey)
save('placement.svg',s+'</svg>');save('placement.csv',csv.join('\n'))
const needs=[['Core',128,768,256,512,256,512,256,128],['Daily',256,1024,512,896,512,1536,512,256]]
const totals=needs.map(r=>r.slice(1).reduce((a,b)=>a+b))
assert.deepEqual(totals,[2816,5504])
const rows=['profile,recovery_MiB,both_OS_slots_MiB,apps_MiB,models_MiB,avatar_fonts_MiB,maps_MiB,private_MiB,cache_MiB,total_MiB']
needs.forEach((r,i)=>rows.push([...r,totals[i]].join(',')))
save('profiles.csv',rows.join('\n'))
start(850,'02','How much of the day fits offline?')
txt(48,146,'Nominal decimal capacity   /   20% held back   /   profile sizes are targets in MiB',21,grey)
const cap=['nominal_GB,budget_MiB,core_margin_MiB,daily_margin_MiB']
for(const [i,g] of [1,2,4,8].entries()){
 const y=225+i*93,m=Math.floor(g*1e9*.8/1048576)
 cap.push([g,m,m-totals[0],m-totals[1]].join(','))
 txt(48,y+35,g+' GB',23,navy,700);box(162,y,760,55,fog);box(162,y,760*g/8,55,i<2?gold:i==2?blue:mint)
 txt(947,y+35,m+' MiB',22,navy,700)
}
for(const [i,v] of totals.entries()){
 const x=162+760*v/(8e9*.8/1048576)
 box(x,204,3,380,navy,0);txt(x,193,needs[i][0]+'  '+v,18,navy,700,'middle')
}
box(48,618,1098,173,navy)
txt(79,670,'4 GB    /    Core profile',24,blue,700);txt(606,670,'8 GB    /    Daily profile',24,mint,700)
txt(79,717,'512 MiB maps   •   512 MiB models',21,'white')
txt(606,717,'1,536 MiB maps   •   896 MiB models',21,'white')
txt(79,756,'235 MiB left after reserve',19,'white');txt(606,756,'599 MiB left after reserve',19,'white')
save('capacity.svg',s+'</svg>');save('capacity.csv',cap.join('\n'))
start(840,'03','A 480 mW target for the whole device')
txt(48,143,'Different test boundaries   /   these figures cannot rank the two processors by efficiency',21,grey)
const data=[['SG2002   /   typical chip scenario',500,'1080p encode + AI',gold],['SG2000   /   Linux idle',443,'Measured board',blue],['SG2000   /   active publishing',510,'Measured board',blue],['SG2000   /   reboot peak',746,'Measured board',blue]]
for(const [i,[n,p,c,col]] of data.entries()){
 const y=212+97*i;txt(48,y+22,n,19,navy,700);txt(48,y+48,c,17,grey);box(415,y,p*.8,56,col);txt(430+p*.8,y+35,p+' mW',20,navy,700)
}
box(798,193,3,385,navy,0);txt(799,182,'480',18,navy,700,'middle')
box(48,624,1098,158,navy)
txt(80,674,'Thermal reference  /  SG2002 only',23,mint,700)
txt(80,716,'0.50 W × 20.3 °C/W = 10.15 °C estimated junction rise on the JEDEC board in still air.',20,'white')
txt(80,753,'The enclosed band needs separate measurements at the liner, battery ends and case.',19,'white')
save('power.svg',s+'</svg>')
const tests=['chip,mode,wifi,ambient_C,battery_mean_mW,battery_peak_mW,junction_C,liner_C,cell_A_C,cell_B_C,case_C,radio_C,frame_p99_ms,notes']
for(const chip of ['SG2002','SG2000'])for(const mode of ['idle','route','camera_AI','chat','OTA'])for(const rf of ['off','associated','transfer'])tests.push([chip,mode,rf,...Array(11).fill('')].join(','))
save('bench.csv',tests.join('\n'))
console.log(cap)
