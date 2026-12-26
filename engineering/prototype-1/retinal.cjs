// Run node retinal.cjs beside zones.csv. Keep the measured BOM separate.
const fs=require('fs'),path=require('path')
const file=n=>path.join(__dirname,n)
const rows=fs.readFileSync(file('zones.csv'),'utf8').trim().split(/\r?\n/).map(r=>r.split(','))
const vol=n=>Number(rows.find(r=>r[0]===n)[11])
const total=vol('Total'),old=vol('Cell'),tip=vol('Optical tip')
const [l,h,d]=rows.find(r=>r[0]==='Cell').slice(8,11).map(Number)
const next=total*.20,extra=old-next,len=l*next/old
const csv=['battery_pct,bay_cm3,cell_length_mm,released_cm3,assumed_Wh_per_L,usable_fraction,load_W,minutes']
for(const v of [old,next])for(const load of [.5,1,2])csv.push([100*v/total,v,l*v/old,old-v,350,.8,load,60*v*.35*.8/load].map(x=>x.toFixed(4)).join(','))
fs.writeFileSync(file('battery-scenarios.csv'),csv.join('\n')+'\n')
const label=(x,y,t,size=19,color='#e8f2fa')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'">'+t+'</text>'
const bar=(x,y,w,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="42" rx="4" fill="'+c+'"/>'
const a='#65e2cd',b='#ffd282'
fs.writeFileSync(file('retinal.svg'),[
'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 580"><rect width="1000" height="580" fill="#10202d" rx="20"/><g font-family="Arial,sans-serif">',
label(36,49,'ARIS    /    What moves when the battery shrinks?',29),
label(36,92,'REAR BAY     •     '+l+' × '+h+' × '+d+' mm     /     same outer shell',18,a),
label(36,148,'Original'),bar(165,120,780,a),label(185,148,'Cell   '+old.toFixed(3)+' cm³    /    '+(100*old/total).toFixed(2)+'%',20,'#10202d'),
label(36,208,'Proposed'),bar(165,180,780*next/old,a),bar(165+780*next/old,180,780*extra/old,b),
label(185,208,'Cell   '+len.toFixed(1)+' mm    /    20%',20,'#10202d'),label(725,208,'Reserve   '+(l-len).toFixed(1)+' mm',18,'#10202d'),
label(165,255,'Rear electronics gain up to '+extra.toFixed(4)+' cm³ before isolation and routing.'),
label(36,314,'FRONT     •     Separate volume comparison',18,a),
...[['Tip allocation',tip,a],['TDK source only',10.8*5.5*2.6/1000,b],['LaSAR engine',.66,b]].map(([n,v,c],i)=>label(36,371+i*58,n)+bar(243,343+i*58,v*835,c)+label(258+v*835,371+i*58,v.toFixed(3)+' cm³')),
label(36,550,'Bounding boxes only. The source lacks scanning optics. The LaSAR design uses a waveguide.',18)
].join('')+'</g></svg>')
