"""Desktop Python: verify framebuffer geometry and produce a self-contained source simulator."""
import json,base64
from pathlib import Path
from main import frame,NAMES
root=Path(__file__).parent
def pixels(buf):
    assert len(buf)==512
    return {(x,y) for x in range(128) for y in range(32) if buf[x+128*(y//8)] & (1<<(y%8))}
for i in range(5):
    p=pixels(frame(i))
    assert bool(p)==bool(i)
    assert pixels(frame(i,True,True))=={(127-x,31-y) for x,y in p}
assert len(pixels(frame(2)))==65
assert frame(3,True)==frame(4)
frames=[base64.b64encode(frame(i)).decode() for i in range(5)]
frames.append(base64.b64encode(frame(2,portrait=True)).decode())
html="""<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width, initial-scale=1">
<title>ARIS / P1-C source</title>
<style>body{margin:0;background:black;color:#cde7e6;font:16px system-ui;text-align:center}canvas{width:min(90vw,720px);image-rendering:pixelated;position:fixed;top:50%;left:50%;transform:translate(-50%,-50%)}button{padding:10px;border:1px solid #497572;background:#12343a;color:white;border-radius:8px;margin:3px}footer{position:fixed;bottom:3%;width:100%}.hide #controls,.hide footer{display:none}</style>
<div id=controls><h3>ARIS / P1-C • display source</h3><div id=buttons></div>
<button onclick="flipX=!flipX;paint()">Flip X</button><button onclick="flipY=!flipY;paint()">Flip Y</button>
<button onclick="document.body.classList.add('hide')">Hide controls</button></div>
<canvas width=128 height=32 id=c></canvas>
<footer>Pattern width <input id=size type=range min=30 max=700 value=180> <span id=status></span><p>Measure the white bar with a ruler. Tap the pattern to restore controls.</p></footer>
<script>
const frames=FRAMES, labels=LABELS, ctx=c.getContext('2d');
let current=6,flipX=false,flipY=false;
function paint(){
 c.style.width=size.value+'px';ctx.fillStyle='black';ctx.fillRect(0,0,128,32);ctx.fillStyle='white';
 if(current===6)ctx.fillRect(0,15,128,2);
 else{let raw=atob(frames[current]);for(let y=0;y<32;y++)for(let x=0;x<128;x++)if(raw.charCodeAt(x+128*(y>>3))&(1<<(y%8)))ctx.fillRect(flipX?127-x:x,flipY?31-y:y,1,1)}
 document.getElementById('status').textContent=labels[current]+' / X '+flipX+' Y '+flipY;
}
labels.forEach((s,i)=>{let b=document.createElement('button');b.textContent=s;b.onclick=()=>{current=i;paint()};buttons.append(b)});
size.oninput=paint;c.onclick=()=>document.body.classList.remove('hide');paint()
</script>"""
(root/'source.html').write_text(html.replace('FRAMES',json.dumps(frames)).replace('LABELS',json.dumps(list(NAMES)+['portrait dots','ruler'])),encoding='utf8')
print('Passed 5 frame tests and mirror checks')
