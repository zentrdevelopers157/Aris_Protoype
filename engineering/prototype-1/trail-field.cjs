// ARIS clearance screen, millimetres unless stated. Run: node trail-field.cjs
const assert = require('node:assert/strict')
const rad=Math.PI/180, tan=x=>Math.tan(x*rad), atan=x=>Math.atan(x)/rad
const near=atan(1.6/3), far=atan(1.6/8), span=near-far
const offset=10, vertical=18.5, horizontal=3.5, pitch=(near+far)/2-offset
function screen(a,b,eye=20,sample=1,shift=.5){
  const guard=sample/2+shift
  const top=eye*tan(a)-guard, bottom=eye*tan(b)+guard
  const width=2*(eye*tan(horizontal/2)+guard)
  return {top,bottom,width,passes:top>=-1.7 && bottom<=9.7 && width<=3.4}
}
const a=offset-vertical/2,b=offset+vertical/2
const field=screen(a,b)
const f=.325/(2*Math.hypot(tan(vertical/2),tan(horizontal/2)))
const patch=.95/Math.cos(vertical/2*rad)+2*(1.55*tan(vertical/2)+.05)
const maxGap=(1.2-.95/Math.cos(vertical/2*rad)-.1)/(2*tan(vertical/2))
console.table({near,far,span,pitch,pitchMin:near-b,pitchMax:far-a,
  height:field.bottom-field.top,maxWidthFov:2*atan(.7/20),f,patch,maxGap,
  centreToEdgeAt5m:5*tan(horizontal/2),bendAngle:atan(.5/5)})
console.table({level:screen(far,near),design:field,eye22:screen(a,b,22),fullPupil:screen(a,b,20,4),slip1:screen(a,b,20,1,1)})
assert(span>16.7 && span<16.8 && vertical>span)
assert(!screen(far,near).passes && field.passes && !screen(a,b,20,4).passes)
assert(!screen(a,b,20,1,1).passes && patch>1.2)
assert(near-pitch<b && far-pitch>a && atan(.5/5)>horizontal/2)
console.log('Geometry checks passed. No optical performance or safety claim.')
