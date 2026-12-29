// Run with Node. Energy is in mWh, power in mW and dimensions in mm.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict')
const nominal=(active,idle)=> (active+15*idle)/.64
const target=nominal(480,10), volume=38*15*3.4
assert.equal(Math.ceil(target/3.7),267)
assert.equal(Math.ceil(target/3.85),256)
assert.equal(Math.ceil(target*1.1/3.85),282)
assert(266*3.7*.64<630)
const csv=['active_mW,idle_mW,headroom_percent,required_mWh,min_mAh_3.7V,min_mAh_3.85V,Wh_L_38x15x3.4,Wh_L_37x14x3']
for(const active of [480,441])for(const idle of [5,10,20])for(const pad of [0,10]){
 const e=nominal(active,idle)*(1+pad/100)
 csv.push([active,idle,pad,e.toFixed(4),Math.ceil(e/3.7),Math.ceil(e/3.85),(e*1000/volume).toFixed(1),(e*1000/1554).toFixed(1)].join(','))
}
const save=(f,s)=>fs.writeFileSync(path.join(__dirname,'pack-fit.'+f),s+'\n')
save('csv',csv.join('\n'))
const white='#f3f8fa',dim='#b0c5cd',mint='#73efd1',amber='#ffaf81'
let svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900"><title>ARIS rear battery bay and usable energy after ageing</title><rect width="1200" height="900" fill="#0e1b26"/><g font-family="Segoe UI,Arial,sans-serif">'
function label(x,y,s,size=22,color=white,w=400){svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" font-weight="'+w+'">'+s+'</text>'}
function box(x,y,w,h,color,alpha=1){svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+color+'" opacity="'+alpha+'"/>'}
function outline(x,y,w,h){svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>'}
label(52,53,'ARIS    /    POWER STUDY',18,mint,700)
label(52,105,'Can we keep the 40 × 16 × 4 mm bay?',42,white,650)
label(52,146,'White dashes mark the bay. Both views use the same scale. Dimensions in mm.',22,dim)
for(const [x,l,w,h,name,color] of [[52,30,17.62,3.56,'Enovix EXTAM-351830',amber],[644,38,15,3.4,'Custom pack request',mint]]){
 label(x,201,name,27,color,600)
 label(x,234,l+' × '+w+' × '+h)
 const y=270
 box(x+(40-l)*6,y+(16-w)*6,l*12,w*12,color,.55)
 outline(x,y,480,192)
 label(x+20,376,'Top view',22,white,600)
 box(x+(40-l)*6,498+(4-h)*6,l*12,h*12,color,.55)
 outline(x,498,480,48)
 label(x+20,529,'Side',20,white,600)
 label(x,584,x===52?'1.62 mm too wide at beginning of life':'0.6 mm total thickness left to allocate',21,color)
}
label(52,650,'Usable energy after ageing',30,white,600)
label(704,650,'Goal    630 mWh over 16 hours',22,mint,600)
for(const [i,name,e] of [[0,'DNK 170 mAh',170*3.7],[1,'FP 180 mAh',180*3.7],[2,'Custom 266 mAh',266*3.7]]){
 const y=678+i*50, val=e*.64
 label(52,y+22,name,22)
 box(320,y,630,26,'#253c4d');box(320,y,val,26,i===2?mint:'#86aece')
 label(977,y+22,val.toFixed(1)+' mWh',21)
}
box(950,665,2,151,white)
label(52,861,'All bars assume 3.7 V, 80% usable energy and 80% retention. No custom pack has been validated.',21,dim)
save('svg',svg+'</g></svg>')
