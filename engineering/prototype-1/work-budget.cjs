// Battery-side estimates. Run with node engineering/prototype-1/work-budget.cjs
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const aged=266*3.85*.8*.8,idle=10,day=16,base=205/.85+125+65+10
assert(Math.abs(base-441.17647)<.001)
const scenarios=[['Calendar and replies',.25,480],['One hour of cues',1,480],['Always visible',8,480]]
const csv=['active_h,active_mW,idle_mW,total_mWh,aged_margin_mWh']
for(let active of [base,base+12.5/.85,base+32.3/.85,base+215/.85,480])
for(let h of [.25,1,8]){
 const e=active*h+idle*(day-h)
 csv.push([h,active.toFixed(2),idle,e.toFixed(2),(aged-e).toFixed(2)].join(','))
}
const save=(ext,data)=>fs.writeFileSync(path.join(__dirname,'work-budget.'+ext),data+'\n')
save('csv',csv.join('\n'))
const paper='#ecf7ff',muted='#b4ccdc',mint='#80efd1',coral='#ffb578'
let a='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="670" viewBox="0 0 1200 670"><title>Office workflow and a 16-hour battery comparison</title><rect width="1200" height="670" fill="#0b1925"/><g font-family="Arial,sans-serif">'
function label(x,y,t,size=22,color=paper){a+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'">'+t+'</text>'}
function box(x,y,w,h,c){a+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'}
label(46,58,'ARIS at work',38)
label(46,108,'01     Laptop',23,mint)
label(444,108,'02     Paired task',23,mint)
label(859,108,'03     ARIS',23,mint)
label(46,157,'Open the full calendar',25)
label(444,157,'Share one reminder',25)
label(859,157,'Show a bell icon',25)
label(46,198,'Files stay on the host',20,muted)
label(444,198,'Send only approved fields',20,muted)
label(859,198,'Dismiss with one tap',20,muted)
for(const x of [344,756])label(x,159,'→',42,mint)
box(46,238,1108,1,'#324b5e')
label(46,291,'Energy for a 16-hour day',31)
label(46,332,'266 mAh at 3.85 V     /     80% usable     /     80% retained     /     655 mWh budget',22,muted)
for(const [i,[name,h,load]] of scenarios.entries()){
 const y=394+i*79,e=h*load+(day-h)*idle,scale=605/3920
 label(46,y,name,23);label(46,y+26,Math.round(h*60)+' min active',18,muted)
 box(340,y-12,605,18,'#203a4b')
 box(340,y-12,e*scale,18,e<=aged?mint:coral)
 box(340+aged*scale,y-21,2,36,paper)
 label(978,y+6,e.toFixed(1)+' mWh',22)
}
label(46,634,'White line = aged budget. Assumptions are 480 mW active and 10 mW idle. Radio costs need measurement.',20,muted)
save('svg',a+'</g></svg>')
