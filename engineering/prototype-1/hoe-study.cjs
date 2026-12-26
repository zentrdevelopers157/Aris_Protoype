// Run node hoe-study.cjs. Projected envelopes in mm, no tilt or mounting margins.
const fs=require('fs'),path=require('path')
const write=(name,data)=>fs.writeFileSync(path.join(__dirname,name),data)
const distance=20,drop=12,openingHeight=4,base=drop-openingHeight/2
const cases=[['Original',0,0,0],['Narrow beam',1,.5,4],['Full pupil',4,.5,4],['Wider field',4,2,10]]
const csv=['case,footprint_mm,shift_each_way_mm,full_field_deg,active_square_mm,clear_neck_mm,total_rise_mm']
let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1100 520"><rect width="1100" height="520" rx="20" fill="#102030"/><g font-family="Arial,sans-serif" fill="#eef6fa" font-size="19"><text x="32" y="46" font-size="27">ARIS    /    Front view from the scene</text><text x="32" y="82">One scale   ·   dashed line = forward fixation   ·   teal = active region   ·   pale blue = clear support</text>'
cases.forEach(([name,b,m,f],i)=>{
 const a=b+2*m+2*distance*Math.tan(f*Math.PI/360),rise=i?base+a/2:0,neck=i?base-a/2:0
 csv.push([name,b,m,f,a.toFixed(3),neck.toFixed(3),rise.toFixed(3)].join(','))
 const s=13,x=145+270*i
 svg+='<g transform="translate('+x+' 230)" text-anchor="middle"><text y="-102" fill="#8ceada">'+name+'</text><ellipse rx="103" ry="49" fill="#263e52"/><circle r="47" fill="#416379"/><circle r="26" fill="#071522"/><path d="M-118 0H118" stroke="#e5eaf2" stroke-dasharray="5 5"/>'
 if(i) svg+='<rect x="'+(-a*s/2)+'" y="'+(-a*s/2)+'" width="'+a*s+'" height="'+rise*s+'" fill="#98d5ff" fill-opacity=".15" stroke="#aed9ff"/><rect x="'+(-a*s/2)+'" y="'+(-a*s/2)+'" width="'+a*s+'" height="'+a*s+'" fill="#4ee0c0" fill-opacity=".37" stroke="#64ffe0"/>'
 svg+='<rect x="-41" y="'+base*s+'" width="82" height="26" rx="13" fill="#f2f5fa"/><text y="195">'+(i?a.toFixed(2)+' mm active':'Bare tip')+'</text><text y="224" fill="#aad4f1">'+rise.toFixed(2)+' mm rise</text></g>'
})
write('hoe-sizes.csv',csv.join('\n')+'\n')
write('hoe-sizes.svg',svg+'<text x="32" y="496" font-size="17">Projected dimensions only. The larger windows need a wider mount. Eye and tip outlines are schematic.</text></g></svg>')
