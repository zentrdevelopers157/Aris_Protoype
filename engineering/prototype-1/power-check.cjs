// Run with node power-check.cjs. Battery-side mW unless a rail is explicitly named.
const assert = require('node:assert/strict')
const base = {eff:0.85,cameraRail:120,sourceRail:85,infer:170,track:110,
  busy:0.25,other:65,transitionMJ:1,hz:10,limit:480}
function estimate(p={}) {
  const a={...base,...p}
  assert(a.eff>0 && a.eff<=1 && a.busy>=0 && a.busy<=1)
  const cpu=a.infer*a.busy+a.track*(1-a.busy)
  const fixed=(a.cameraRail+a.sourceRail)/a.eff+a.other
  const transition=a.transitionMJ*a.hz
  const average=cpu+fixed+transition
  return {average,margin:a.limit-average,highestPhase:Math.max(a.infer,a.track)+fixed,
    maxSourceRail:(a.limit-cpu-a.other-transition)*a.eff-a.cameraRail,
    dayMWh:160+(average-10)*25/60}
}
const cases={target:{},extraLoads:{other:110},brightScene:{sourceRail:160},
  sourceCeiling:{sourceRail:320},slowInference:{busy:0.5},weakConversion:{eff:0.75}}
assert(Math.abs(estimate().average-441.17647)<0.001)
assert(estimate(cases.extraLoads).margin<0 && estimate(cases.brightScene).margin<0)
assert(Math.abs(estimate().maxSourceRail-118)<0.001)
console.log('Illustrative only. Highest phase excludes transition spikes. Day assumes 25 active minutes and 10 mW idle over 16 hours.')
console.table(Object.fromEntries(Object.entries(cases).map(([k,p])=>[k,Object.fromEntries(Object.entries(estimate(p)).map(([key,v])=>[key,+v.toFixed(2)]))])))

