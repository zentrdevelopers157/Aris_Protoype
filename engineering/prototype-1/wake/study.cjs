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
 box(0,0,1200,h,'#f1f6f6',0);txt(45,45,'A R I S    /    W A K E     +     '+id+'     /     PROTOTYPE  01',17,grey,700)
 txt(45,99,title,37,navy,700)}
const day=require('./model.js')
const d=day(),fresh=day({retention:100})
assert.equal(d.used,1715)
assert.equal(d.work,650+850*.5+480*.5)
assert(Math.abs(d.margin-59.08)<.001)
assert(day({extra:142}).margin<0 && day({extra:141}).margin>0)
assert.equal(day({active:960}).maxQuiet,null)
assert.throws(()=>day({active:961}))
const cases=[['Mixed day',{}],['Quiet rail 40 mW',{quiet:40}],['240 false wakes',{extra:240}],['Slower wake, 5 J',{joules:5}],['Three active hours',{active:180}],['One extra 10 mW idle load',{quiet:35}],['Active at 900 mW',{load:900}]]
const csv=['case,retention_pct,active_mWh,quiet_mWh,wakes_mWh,total_mWh,limit_mWh,margin_mWh']
for(const [name,obj] of cases)for(const retention of [80,100]){
 const v=day({...obj,retention})
 csv.push([name.replace(',',''),retention,...['work','idle','events','used','limit','margin'].map(k=>v[k].toFixed(2))].join(','))
}
save('cases.csv',csv.join('\n'))
start(890,'01','One chip handles two jobs')
txt(48,145,'The SG2002 already contains the wake controller. Keep its RTC supply available while the main cores sleep.',20,grey)
box(48,187,1104,366,'white',18)
txt(74,229,'EXISTING EAR JUNCTION',17,grey,700)
txt(435,229,'REAR BOARD    /    21 × 14 mm',17,grey,700)
for(const [y,n,c] of [[258,'Button or timer',fog],[348,'IMU interrupt',mint],[438,'ESP32-C3  •  Wi-Fi',lilac]]){
 box(73,y,264,65,c);txt(205,y+40,n,20,navy,700,'middle')}
box(432,251,680,267,navy,15)
txt(459,293,'SG2002    /    9 × 9 × 0.9 mm',22,'white',700)
box(456,319,248,163,mint);box(806,319,281,163,blue)
for(const [x,n,a,b] of [[580,'8051 + RTC','Check wake reason','Reject stray motion'],[946,'Linux + vision','Load the saved task','Draw a fresh cue']]){
 txt(x,364,n,24,navy,700,'middle');txt(x,411,a,19);s=s.replace('x="'+x+'" y="411"','x="'+(x-85)+'" y="411"');txt(x,444,b,18,navy,500,'middle')}
txt(755,388,'Wake',17,'white',700,'middle');txt(755,429,'→',36,'white',700,'middle')
for(const y of [290,380,470])txt(383,y+9,'→',33,grey,700,'middle')
box(48,583,1104,109,navy);txt(76,626,'Independent hardware cutoff',24,'white',700)
txt(76,665,'Keep optics disabled through reset, bad tracking or a missing heartbeat. Neither CPU can override a fault.',19,'white')
txt(48,754,'QUIET',18,grey,700);txt(287,754,'FILTER',18,grey,700);txt(550,754,'ACTIVE',18,grey,700);txt(863,754,'RETURN',18,grey,700)
for(const [x,n] of [[48,'Optics off'],[287,'Check intent'],[550,'Show requested cue'],[863,'Blank, flush, sleep']])txt(x,795,n,22,navy,700)
txt(48,851,'Logical paths only. Wi-Fi wake needs separate firmware and verification. No extra processor footprint.',19,grey)
save('wake.svg',s+'</svg>')
start(925,'02','A 16-hour day with two hours of active use')
txt(48,146,'Illustrative whole-device energy, mWh    /    80% battery health    /    10% reserve on usable energy',20,grey)
const k=0.34
for(const [i,[n,p]] of cases.slice(0,5).entries()){
 const y=248+i*88,v=day(p)
 txt(48,y+31,n,20,navy,700)
 let x=273
 for(const [e,c] of [[v.work,blue],[v.idle,mint],[v.events,gold]]){box(x,y,e*k,47,c,2);x+=e*k}
 txt(x+9,y+31,v.used.toFixed(0),18,navy,700)
}
box(273+d.limit*k,223,3,445,navy,0)
txt(273+d.limit*k,210,'1,774 mWh target',18,navy,700,'middle')
for(const [x,n,c] of [[48,'Active tasks',blue],[296,'Quiet time',mint],[540,'Wake overhead',gold]]){box(x,702,26,23,c);txt(x+40,721,n,20)}
box(48,762,1104,121,navy,15)
txt(74,810,'The mixed day leaves 59 mWh beyond the reserve.',25,'white',700)
txt(74,850,'An extra 10 mW for 14 quiet hours costs 140 mWh. Measure the entire quiet system first.',20,'white')
save('day.svg',s+'</svg>')
console.log(d,fresh)

start(825,'03','60 g design target   /   65 g ceiling')
const parts=['Frame + liner','Protected pair','Rear board','Junction','Optical train','Audio']
const colors=[blue,mint,gold,lilac,'#f2bbbe','#ccd8de']
const plans=[['Lean structure',20,16,8,5,7,2],['Balanced target',22,16,8,5,7,2],['Heavier cells',22,18,8,5,7,2],['Integration risk',26,18,9,6,9,2]]
let out=['plan,'+parts.join(',')+',total_g,remaining_to_65_g']
for(const [i,[n,...p]] of plans.entries()){
 const total=p.reduce((a,b)=>a+b);out.push([n,...p,total,65-total].join(','))
 let x=254,y=212+i*99;txt(45,y+39,n,21,navy,700)
 p.forEach((v,j)=>{box(x,y,v*11-1,61,colors[j],2);txt(x+v*5.5,y+37,v,17,navy,700,'middle');x+=v*11})
 txt(x+14,y+39,total+' g',22,navy,700)
}
for(const n of [60,65]){box(254+n*11,179,2,407,grey,0);txt(254+n*11,165,n,18,navy,700,'middle')}
parts.forEach((n,i)=>{let x=50+i%3*365,y=627+Math.floor(i/3)*50;box(x,y,28,25,colors[i]);txt(x+41,y+20,n,20)})
txt(48,770,'Engineering allocations in grams. The complete optical engine, cells and housing still need weighing.',20,grey)
save('mass.svg',s+'</svg>');save('mass.csv',out.join('\n'))
