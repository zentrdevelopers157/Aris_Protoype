// Run with node packaging.cjs. All inputs are hypothetical fixture dimensions in mm.
const save=(file,s)=>require('fs').writeFileSync(require('path').join(__dirname,file),s)
const zones=[ // name, outside L H D, wall, total additional allowances per axis, trial mass g
 ['Optical tip',18,8,7,1,2,1,1,3],
 ['Ear junction',24,14,9,1,2,2,2,5],
 ['Compute',44,20,10,1,2,2,4,9],
 ['Cell',44,20,10,1,2,2,4,12],
 ['Power and controls',42,20,10,1,2,2,4,5]]
const mass=26 // structure incl. pads, flex, fasteners and spreader
let total=0,grams=mass
const rows=zones.map(([name,l,h,d,w,x,y,z,g])=>{
 const a=l-2*w-x,b=h-2*w-y,c=d-2*w-z
 if(Math.min(a,b,c)<=0)throw Error(name)
 const v=a*b*c/1000
 total+=v;grams+=g
 return [name,l,h,d,w,x,y,z,a,b,c,v,g].join(',')
})
save('zones.csv',['Zone,Outer_L_mm,Outer_H_mm,Outer_D_mm,Wall_mm,Reserve_L_mm,Reserve_H_mm,Reserve_D_mm,Box_L_mm,Box_H_mm,Box_D_mm,Box_cm3,Trial_g',...rows,'Structure'+','.repeat(12)+mass,'Total'+','.repeat(11)+total.toFixed(3)+','+grams].join('\n')+'\n')
function view(x,low){
 const y=low?190:130
 return `<g transform="translate(${x} 100)">
 <text x="30" y="28" font-size="25">${low?'C2   /   Lower return':'C1   /   High return'}</text>
 <path fill="#263d50" stroke="#7194a5" stroke-width="2" d="M136 370 L139 314 Q75 319 84 260 L60 248 L96 190 C76 30 364 5 417 137 Q462 228 342 311 L346 370"/>
 <path d="M100 182 Q118 173 137 183 M110 184 L118 187" fill="none" stroke="#c3d5de" stroke-width="4"/>
 <path d="M260 180 Q340 ${y-10} 426 ${y}" stroke="#ecf4f6" stroke-width="30" fill="none"/>
 <path d="M260 180 Q340 ${y-10} 426 ${y}" stroke="#0f988e" stroke-width="2" fill="none"/>
 <path d="M214 190 Q249 137 279 188 Q294 218 250 259 Q221 249 214 190Z" fill="#192836" stroke="#ecf4f6" stroke-width="12"/>
 <path d="M234 208 Q267 168 267 208 L247 238" fill="none" stroke="#7496a6" stroke-width="5"/>
 <path d="M219 196 L116 217 L99 214" fill="none" stroke="#ecf4f6" stroke-width="8" stroke-linecap="round"/>
 <path d="M95 210 L116 214" stroke="#42e7d1" stroke-width="4"/>
 <path d="M300 190 H490 M426 ${y} H490" stroke="#86a7b6" stroke-dasharray="4 4"/>
 <text x="442" y="${y-10}" font-size="17" fill="#57e9d6">${low?'0 mm':'+40 mm'}</text>
 <text x="25" y="406" font-size="18">${low?'Watch for neck contact and rotation':'Watch for upward slip and arm drift'}</text></g>`
}
save('comparison.svg',`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 730">
<rect width="1100" height="730" rx="22" fill="#101e2a"/>
<g font-family="Arial,sans-serif" fill="#edf6fb">
<text x="32" y="48" font-size="29">ARIS    /    Band height study</text>
<text x="32" y="79" font-size="18" fill="#a9c5d3">Matched side views   ·   1.5 drawing units per mm vertically   ·   dashed datum through upper ear loop</text>
${view(0,false)}${view(545,true)}
<text x="32" y="558" font-size="20">Rear arc   /   240 mm unrolled from left loop to free right end</text>
${(()=>{let pos=32;return [['CPU',44],['',12],['Cell',44],['',15],['Power',42],['Flex',53],['Pad',30]].map(([n,l],i)=>{const x=pos;pos+=l*4.3;return `<rect x="${x}" y="580" width="${l*4.3-3}" height="48" fill="${i<5&&n?'#60dacc':'#a7bccc'}"/><text x="${(x+pos)/2}" y="611" text-anchor="middle" fill="#102333" font-size="18">${n} ${l}</text>`}).join('')})()}
<text x="32" y="666" font-size="19">Grey intervals 12 and 15 are flexible links. White band continues behind the head.</text>
<text x="32" y="700" fill="#9dbdce" font-size="17">Concept fixture only   /   ${grams} g trial mass   /   ${total.toFixed(3)} cm³ across five separate boxes   /   no measured fit data</text>
</g></svg>`)
