// Scenarios for bench profiling. All SRAM in bytes, power in mW, time in hours.
const assert=require('node:assert/strict'),fs=require('node:fs')
const save=(file,lines)=>fs.writeFileSync(__dirname+'/'+file,lines.join('\n')+'\n')
const base=2*320*320*3+2*200*200+2048+32000+2400
assert.equal(base,730848)
const ram=['extra_buffers,known_bytes,remaining_after_20pct_reserve']
for(const [name,extra] of [['none',0],['one_720p_16bpp',1280*720*2],['two_720p_16bpp',1280*720*4]]){
 const used=base+extra
 ram.push([name,used,3360000-used].join(','))
}
save('ram.csv',ram)
const power=['usable_fraction,battery_mW,active_hours']
for(const u of [.8,.64]) for(const p of [240,480,530,918]){
 power.push([u,p,(800*3.85*u/p).toFixed(3)].join(','))
}
save('runtime.csv',power)
assert.equal(1+21+1+14+1,38)
assert.equal(2*.5+2*1.1+.8,4)
assert.equal(2*(1+1.5)+5,10)
assert.equal(2*400*3.85,3080)
