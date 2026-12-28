const fs=require('node:fs')
const read=f=>fs.readFileSync(f,'utf8')
const png=f=>'data:image/png;base64,'+fs.readFileSync(f).toString('base64')
const dir='engineering/prototype-1/'
const script=read('README.md').split('### Full performance script')[1].split('### Rehearsal and evidence')[0].trim().split(/^#### /m).slice(1).map(t=>t.trim())
if(script.length!==11)throw Error('Check cue count')
const demo=read(dir+'cafe.html').replace('url(cafe.png)','url('+png(dir+'cafe.png')+')')
const data={script,demo,wear:png('references/aris/worn-c.png'),guide:png(dir+'aris-guide.png')}
fs.writeFileSync('keynote/ARIS.html',read('keynote/show.html').replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')))

