// Dimensional screening only. Arc lengths in mm, energy in Wh.
const fs=require('node:fs'),assert=require('node:assert/strict')
const write=(name,s)=>fs.writeFileSync(__dirname+'/'+name,s+'\n')
const segments=[44,12,44,15,42,53,30]
assert.equal(segments.reduce((a,b)=>a+b),240)
const csv=['cell_mAh,count,nominal_Wh,active_h_480mW,active_h_918mW,required_Wh_kg_at_12g,protected_L_mm_each,H_mm,D_mm,required_Wh_L']
for(const [c,n] of [[266,1],[400,1],[400,2],[668,2]]){
 const e=c*n*.00385
 for(const [l,d] of n===1?[[38,c===400?5:3.4]]:[[18,3.4],[18,5.3],[38,3.4],[38,5]]){
 const density=e*1e6/(n*l*15*d)
 if(n===2 && l===18) assert(density>919)
 csv.push([c,n,e.toFixed(4),(.8*e/.48).toFixed(3),(.8*e/.918).toFixed(3),(e/.012).toFixed(1),l,15,d,density.toFixed(1)].join(','))
 }}
write('fit.csv',csv.join('\n'))
const ink='#142f3e',sea='#047467',amber='#9e4b1a',muted='#476171',green='#bcf2db',sand='#ffdfc0',blue='#c4e1fa'
let svg
function rect(x,y,w,h,c,r=12){svg+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'}
function text(x,y,t,s=20,c=ink,b=500,a='start'){svg+='<text x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+c+'" font-weight="'+b+'" text-anchor="'+a+'">'+t+'</text>'}
function start(id,title,h){
 svg='<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="'+h+'" viewBox="0 0 1200 '+h+'" font-family="Arial,sans-serif"><title>'+title+'</title>'
 rect(0,0,1200,h,'#f0f5f5',0);text(48,48,'A R I S    /    '+id+'      •      CONCEPT STUDY     /     mm',17,sea,700);text(48,103,title,39,ink,700)}
function end(n){write(n+'.svg',svg+'</svg>')}
start('01','Keep the band slim. Where can a second cell go?',850)
text(48,146,'240 mm along the band   /   20 high   /   10 deep at rigid sections   /   2 removable liner',22,muted)
for(let i=0;i<2;i++){
 const y=222+i*177
 text(48,y-23,i?'B    •    Move main compute off the head. Both rigid bays become battery candidates.':'A    •    Keep compute on board. Both cells must share one rigid bay.',22,ink,700)
 let x=48
 segments.forEach((mm,j)=>{
 let w=mm*4.6
 rect(x,y,w-3,84,[i?green:blue,'#dce4e6',green,'#dce4e6',blue,'#dce4e6','#e6dfd1'][j],7)
 text(x+w/2-1,y+34,[i?'Cell 1':'Compute','',i?'Cell 2':'Battery','', 'Controls','Flex','Pad'][j],19,ink,700,'middle')
 text(x+w/2-1,y+63,mm,19,muted,500,'middle');x+=w
 })
 text(48,y+115,i?'Ear end    →    Keep both short flex links, the 53 mm flex section and the free pad.':'Grey = flex. The 12 and 15 mm links let the rigid sections move independently.',19,muted)
}
rect(48,550,1104,256,'white')
text(76,591,'One 40 × 16 × 4 cavity',24,ink,700)
rect(76,616,360,144,ink,5)
for(let i=0;i<2;i++){rect(85+i*180,620.5,162,135,green,5);text(166+i*180,697,'18 × 15',22,ink,700,'middle')}
text(76,788,'Two flat blocks, 3.4 thick each',18,muted)
text(495,591,'What the curve could give back',24,ink,700)
svg+='<path d="M500 698 Q655 567 810 698" fill="none" stroke="'+ink+'" stroke-width="7"/>'
for(const [x,rot] of [[579,-21],[731,21]]){svg+='<g transform="translate('+x+' 677) rotate('+rot+')">';rect(-68,-19,136,38,green,4);svg+='</g>'}
text(845,650,'Short rigid facets',20,sea,700);text(845,681,'Try 5.3 depth',20,ink);text(845,710,'Check corners in CAD',18,muted)
text(495,752,'Two shorter flats follow the arc more closely.',19,muted)
text(495,781,'Section exaggerated. Each pouch stays flat.',19,muted)
end('band')
start('02','How thick would each battery need to be?',840)
text(48,147,'Two separate 38 × 15 footprints   /   3.85 V each   /   thickness drawn to one common scale',21,muted)
const x0=350,k=81
for(let i=0;i<=9;i++){rect(x0+i*k,210,1,384,'#c7d4da',0);text(x0+i*k,196,i,18,muted,500,'middle')}
const rows=[['Flat pack request',3.4,blue],['Curved pack target',5,green],['400 mAh at 600 Wh/L',.4*3.85e6/570/600,green],['668 mAh at 600 Wh/L',.668*3.85e6/570/600,sand],['668 mAh at 919 Wh/L',.668*3.85e6/570/919,sand]]
rows.forEach(([label,d,c],i)=>{let y=222+i*76;text(48,y+31,label,21,ink,600);rect(x0,y,d*k,47,c,6);text(x0+d*k+12,y+31,d.toFixed(2),20,ink,700)})
svg+='<path d="M755 208 V594" stroke="'+sea+'" stroke-width="2" stroke-dasharray="6 5"/>'
rect(48,620,1104,179,ink)
text(76,665,'400 mAh per cell',26,green,700);text(606,665,'668 mAh per cell',26,sand,700)
text(76,705,'5 h 08 min  /  needs 540 Wh/L at 5 mm',22,'white');text(606,705,'8 h 34 min  /  needs 902 Wh/L at 5 mm',22,'white')
text(76,758,'480 mW active, 80% usable. 600 is a scenario. 919 is a phone cell benchmark, before pack overhead.',19,'#d0e2e8')
end('depth')
