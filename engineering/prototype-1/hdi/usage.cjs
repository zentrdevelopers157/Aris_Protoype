// Illustrative stress budgets. Replace assumptions with measured peaks.
const fs=require('node:fs'),assert=require('node:assert/strict')
const save=(name,rows)=>fs.writeFileSync(__dirname+'/'+name+'.csv',rows.join('\n')+'\n')
const K=1024,M=K*K, hot=4200000*.8, cold=8*M*.8
const sensors=2*320*320*3+2*200*200+2048+32000+2400
assert.equal(sensors,730848)
const rows=['scenario,sensor_bytes,hot_software_bytes,internal_used,internal_margin_after_reserve,RGB565_frames_bytes,assets_bytes,external_scratch_bytes,external_used,external_margin_after_reserve,display_read_MB_s']
for(const [name,input,sw,w,h,hz,assets,scratch] of [
 ['idle_clock',2048+2400,512,0,0,0,0,0],
 ['route_voice',sensors,1792,640,480,30,1,1],
 ['fairy_chat',sensors,2304,640,480,60,2,2],
 ['720p_stress',sensors,2304,1280,720,60,2,2]]){
 const frames=w*h*2*2,external=frames+(assets+scratch)*M,internal=input+sw*K
 assert.equal(external>cold,name==='720p_stress')
 assert(internal<=hot)
 rows.push([name,input,sw*K,internal,hot-internal,frames,assets*M,scratch*M,external,Math.floor(cold-external),w*h*2*hz/1e6].join(','))
}
save('usage',rows)
const slots=[['boot_recovery',2],['A',12],['B',12],['common_assets',4],['settings_logs',2]]
assert.equal(slots.reduce((s,r)=>s+r[1],0),32)
save('flash',['partition,MiB',...slots.map(r=>r.join(','))])
const pins=['port,signal,gpio,GP_ball']
function bus(port,list){for(const item of list.split(' '))pins.push(port+','+item.split('/').join(','))}
bus('P1','NCS1/PO0/D10 DQS0/PO2/F12 CLK/PO4/H12 IO0/PP0/E12 IO1/PP1/E11 IO2/PP2/F11 IO3/PP3/E13 IO4/PP4/G12 IO5/PP5/F13 IO6/PP6/G13 IO7/PP7/G11')
bus('P2','NCS1/PN1/N12 CLK/PN6/L10 IO0/PN2/L11 IO1/PN3/M12 IO2/PN4/M10 IO3/PN5/N10')
assert.equal(new Set(pins.slice(1).map(s=>s.split(',')[3])).size,17)
save('pins',pins)
