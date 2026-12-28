// node curve-test.cjs. Pinhole field test only. Ground points in m, optical plane in mm.
const assert = require('node:assert/strict')
const r=Math.PI/180,tan=d=>Math.tan(d*r),atan=x=>Math.atan(x)/r
const pitch=9.69*r, sample=.5, slip=.5, pupil=2
const path=[0,0,.08,.25,.55,.8]
function test(relief=20) {
 return path.map((x,i)=>{
  const d=i+3,z=d*Math.cos(pitch)+1.6*Math.sin(pitch)
  const X=relief*x/z,Y=relief*(1.6*Math.cos(pitch)-d*Math.sin(pitch))/z
  // Exit-centre limits after border and 0.5 mm radius.
  const ex=Math.min(1.2,Math.max(-1.2,X)),ey=Math.min(9.2,Math.max(-1.2,Y))
  const radius=sample+Math.hypot(Math.abs(X-ex)+slip,Math.abs(Y-ey)+slip)
  return {d,x,az:atan(x/z),X,Y,centred:Math.abs(X)<=.7&&Y>=-.7&&Y<=8.7,
   requiredDiameter:2*radius,edge:pupil>=radius}
 })
}
const dots=test(),worst=xs=>Math.max(...xs.map(p=>p.requiredDiameter))
const half=1.3,fullWidth=2+40*tan(half)
const top=20*tan(10-half)-1,bottom=20*tan(10+half)+1
const diagonal=2*4.65*Math.SQRT2*tan(half)
console.table(dots)
console.log({fullWidth,top,bottom,diagonal,diameter20:worst(dots),diameter22:worst(test(22))})
assert(fullWidth<=3.4 && top>=-1.7 && bottom<=9.7 && diagonal<=.325)
assert(!dots.at(-1).centred && worst(dots)<4 && worst(dots)>3 && worst(test(22))>4)

