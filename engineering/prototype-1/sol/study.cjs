// Concept drawings and sensitivity models. All geometry in mm before SVG transforms.
const fs=require('node:fs'), assert=require('node:assert/strict')
const save=(f,s)=>fs.writeFileSync(__dirname+'/'+f,s+'\n')
const pod=1.5*3.7,aris=.266*3.85,available=pod*.8,rx=.025*3.85
assert(rx<.48 && .100*3.85<.48)
let csv=['solar_rating_W,sun_h,exposure,stored_Wh_day,days_empty_to_full_before_loads']
for(const p of [.3,.4])for(const h of [4,5,7])for(const e of [0,.15,.35,.65,1]){
 const stored=p*h*e*.55
 csv.push([p,h,e,stored.toFixed(4),stored?(pod/stored).toFixed(2):'never'].join(','))
}
save('sun.csv',csv.join('\n'))
csv=['efficiency,AI_and_system_mW,delivered_mW,draw_from_SOL_mW,transfer_hours,ARIS_energy_equivalents']
for(const eff of [.2,.35,.5])for(const load of [0,.05,.25]){
 const draw=rx/eff+load
 csv.push([eff,load*1000,rx*1000,(draw*1000).toFixed(1),(available/draw).toFixed(2),(available/draw*rx/aris).toFixed(2)].join(','))
}
save('transfer.csv',csv.join('\n'))
const ink='#112638',blue='#346d96',pale='#e3edf4',grey='#61798a',mint='#087961',gold='#b35517'
let s
function start(title,h=930){
s='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="'+h+'" viewBox="0 0 1200 '+h+'"><title>'+title+'</title><rect width="1200" height="100%" fill="#f4f8fb"/><g font-family="Arial,sans-serif">'
txt(47,60,title,34)
}
const group=t=>s+='<g transform="'+t+'">',end=()=>s+='</g>'
function txt(x,y,t,z=21,c=ink){s+='<text x="'+x+'" y="'+y+'" font-size="'+z+'" fill="'+c+'">'+t+'</text>'}
function box(x,y,w,h,c,r=1){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>'}
function dot(x,y,r,c){s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
function path(d,c){s+='<path d="'+d+'" fill="'+c+'"/>'}
const finish=f=>save(f,s+'</g></svg>')
const outline=['M0 18Q0 0 37 0T74 18V51C74 74 48 88 37 88S0 74 0 51Z','M0 42a42 42 0 1 0 84 0a42 42 0 1 0 -84 0','M29 0Q87 51 29 102Q-29 51 29 0']
function panel(){box(11,11,52,52,ink,1);for(let i=1;i<6;i++){box(11,11+i*52/6,52,.16,grey);box(11+i*52/6,11,.16,52,grey)}}
start('ARIS SOL    /    Form studies',1110)
txt(47,102,'Trial envelopes in mm. Front and rear share the same scale. Charging surface shown in blue.',22,grey)
;['Front','Rear','Side','Top'].forEach((n,i)=>txt([320,578,809,988][i],152,n,21,blue))
;[[74,88,18,'A    Shield'],[84,84,18,'B    Orbit'],[58,102,19,'C    Leaf']].forEach(([w,h,d,name],i)=>{
 const y=180+300*i,k=2.65
 txt(47,y+99,name,26);txt(47,y+140,w+' × '+h+' × '+d,21,grey)
 for(let rear=0;rear<2;rear++){
 group('translate('+(350+255*rear-w*k/2)+' '+y+') scale('+k+')')
 path(outline[i],'#cbdbe5')
 if(rear){dot(w/2,(i?h*.66:61),12,blue);dot(w/2,(i?h*.66:61),10,pale);dot(w/2,(i?h*.66:61),2,blue)}
 else{
 if(i===0)panel()
 if(i===1)dot(42,39,29,ink)
 if(i===2){path('M28 14Q-6 51 26 76Z',ink);path('M31 14Q65 51 32 76Z',ink)}
 box(w/2-4,h*.8,8,1,'#08a8ef')
 }
 dot(w/2,i===2?9:5,2,grey);end()
 }
 box(827-d*k/2,y,d*k,h*k,'#cbdbe5',d)
 box(827-d*k/2,y+h*.2*k,4,h*.55*k,ink)
 box(1010-w*k/2,y+90,w*k,d*k,'#cbdbe5',d)
 box(1000,y+105,20,9,grey)
})
finish('views.svg')
start('Shield    /    Assembly and internal space',920)
txt(47,103,'74 × 88 × 18 mm outer target. Plan uses nominal rectangles. Exploded spacing is illustrative.',21,grey)
group('translate(55 166) scale(5.5)')
path(outline[0],'#cbdbe5');dot(37,5,2,grey)
box(6.5,12,61,37,blue);txt(19,29,'1,500 mAh',4.5,'white');txt(21,36,'61 × 37 × 6',3.7,'white')
box(14,51,46,20,mint);box(17,55,12,12,ink);txt(19,62,'N6',3,'white');txt(33,59,'BLE',3.4,'white');txt(31,65,'Power',3.4,'white')
s+='<circle cx="37" cy="61" r="10.25" fill="none" stroke="#ffdc83" stroke-width=".7" stroke-dasharray="1 1"/>'
end()
txt(56,696,'Dashed circle = rear transmitter.',20,gold)
txt(56,727,'Check shielding and routing.',20,gold)
;['PV laminate   2.6','Carrier + bond   1.4','Pack or board zone   7.5','Insulation   0.8','TX + shielding budget   3.6','Rear shell   1.2'].forEach((label,i)=>{
 let y=142+i*98
 group('matrix(3 .38 -1.52 .76 635 '+y+')')
 if(i===0)panel()
 if(i===1||i===5)path(outline[0],'#c2d4e3')
 if(i===2){box(6.5,12,61,37,blue);box(14,51,46,20,mint)}
 if(i===3)box(14,51,46,20,'#92c8c0')
 if(i===4){dot(37,61,11,gold);dot(37,61,5,pale)}
 end();txt(858,y+58,label,21)
})
txt(48,806,'17.1 mm allocated    /    0.9 mm residual',29,blue)
txt(48,851,'The coil is behind the PCB. Keep the pack flat. Reserve the lower tip for port and lead trials.',21)
txt(48,884,'Check PV wiring, clip, antenna, tolerances, battery growth and thermal clearance in CAD.',20,grey)
finish('stack.svg')
start('SOL    /    Where the energy crosses',750)
txt(48,105,'A short electromagnetic gap still needs a complete power path.',23,grey)
;[['01   Pendant alone','BLE status only','Chest to head','No charging credit'],['02   Resting charge','SOL rear coil','2–5 mm trial','ARIS receiver'],['03   Worn experiment','SOL and cord','DC to clip','Short inductive gap']].forEach(([title,a,b,c],i)=>{
 let y=145+i*160
 txt(48,y+23,title,24)
 box(48,y+44,305,65,ink,14);txt(70,y+85,a,23,'white')
 box(365,y+75,438,3,i===0?grey:mint)
 box(474,y+52,220,47,'#f4f8fb');txt(486,y+84,b,21,i===0?grey:mint)
 box(817,y+44,332,65,i===0?grey:blue,14);txt(835,y+85,c,23,'white')
})
txt(48,664,'25 mA × 3.85 V ≈ 96 mW     /     Active ARIS target 480 mW',29,gold)
txt(48,710,'A slow top-up may help at idle. The reference kit cannot sustain the active load at this charge rate.',21)
finish('paths.svg')
