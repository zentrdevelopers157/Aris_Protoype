import {measure} from './gesture.mjs';

import {controller,stretch,corner,fit} from './control.mjs';
const el=s=>document.querySelector(s);
const area=el('main'),video=el('video'),rings=[...document.querySelectorAll('.ring')];
const prompt=s=>{if(el('#prompt').textContent!==s)el('#prompt').textContent=s};
let stream,worker,drag,bounds,selected=null,level=3,generation=0,loop,last=0,busy=false;
let update=controller();
const boxes=[...document.querySelectorAll('article')].map(node=>{
  node.insertAdjacentHTML('beforeend','<output></output>'+['↖','↗','↙','↘'].map((s,i)=>'<div class="handle" data-i="'+i+'">'+s+'</div>').join(''));
  return {node};
});
function refreshTime(){
  const now=new Date();
  el('#time').textContent=now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  el('#date').textContent=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'});
}
refreshTime();setInterval(refreshTime,1000);
function place(b,r){
  const size=b.w!==r.w||b.h!==r.h;
  Object.assign(b,r);
  b.node.style.transform='translate('+b.x+'px,'+b.y+'px)';
  if(size){
    b.node.style.width=b.w+'px';b.node.style.height=b.h+'px';
    b.node.querySelector('output').textContent=Math.round(b.w)+' × '+Math.round(b.h)+' px';
  }
}
function select(b){
  if(selected===b)return;
  selected?.node.classList.remove('selected');
  selected=b;
  if(b){b.node.classList.add('selected');b.node.style.zIndex=++level}
}
function reset(){
  drag=null;select(null);update=controller();level=3;
  const {width:w,height:h,top}=area.getBoundingClientRect();
  bounds={w,h,top};
  const wide=w>=760,unit=Math.min(345,wide?w*.27:w*.67,h*.55);
  boxes.forEach((b,i)=>{
    const width=unit*(i===1?1.19:1),height=width*.72;
    const x=wide?[.19,.5,.81][i]:[.34,.60,.36][i];
    const y=wide?[.47,.5,.47][i]:[.19,.5,.81][i];
    b.z=i+1;b.node.style.zIndex=b.z;b.node.dataset.state='';
    place(b,fit({x:w*x-width/2,y:h*y-height/2,w:width,h:height},bounds));
  });
}
reset();window.onresize=reset;el('#reset').onclick=reset;
for(const b of boxes){
  const n=b.node;
  n.onpointerdown=e=>{
    if(drag)return;
    select(b);b.z=level;update=controller(b);
    n.setPointerCapture(e.pointerId);
    drag={id:e.pointerId,start:{...b},x:e.clientX,y:e.clientY,corner:e.target.dataset.i};
  };
  n.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return;
    const a=drag.start,dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(drag.corner==null)place(b,fit({...a,x:a.x+dx,y:a.y+dy},bounds));
    else{
      const k=Number(drag.corner);
      const delta=(dx*a.w*(k%2?1:-1)+dy*a.h*(k>1?1:-1))/(a.w*a.w+a.h*a.h);
      place(b,stretch(a,Math.max(.1,1+2*delta),bounds));
    }
  };
  n.onlostpointercapture=e=>{if(drag?.id===e.pointerId)drag=null};
  n.onkeydown=e=>{
    const step={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
    const k=['+','='].includes(e.key)?1.1:e.key==='-'?.9:1;
    if(!step&&k===1)return;
    e.preventDefault();select(b);b.z=level;update=controller(b);
    place(b,step?fit({...b,x:b.x+step[0],y:b.y+step[1]},bounds):stretch(b,k,bounds));
  };
}
const hints={idle:'Show open palms to begin.',aim:'Point your index finger at a window.',
 ready:'Hold your fingertip still to select. Pinch the middle to drag.',focus:'Selected. Pinch to drag or grab opposite corners.',select:'Selected. Open your fingers.',
 release:'Open your fingers. Selection stays.',corner:'Pinch one corner, then its diagonal opposite.',
 wait:'Keep holding. Pinch the opposite corner with your other hand.',
 retry:'Open both hands. Try opposite corners of the orange window.',
 move:'Moving. Open your fingers to drop.',resize:'Spread diagonally or bring closer. Release to finish.'};
function follow(points){
  const samples=points.map(p=>measure(p,video.videoWidth,video.videoHeight,innerWidth,innerHeight));
  for(const [i,p] of samples.entries())if(p){
    p.x=p.index.x;
    p.y=p.index.y-bounds.top;
    const hand=points[i];
    const reach=i=>Math.hypot(hand[i].x-hand[0].x,hand[i].y-hand[0].y);
    p.pointing=reach(8)>1.12*reach(6);
  }
  const {mode,tracks,selected:b,hover,next}=update(samples,boxes,bounds);
  select(b);if(b)b.z=level;
  if(next)place(b,next);
  for(const box of boxes){
    const value=box===hover?'ready':box===b?mode:'';
    if(box.node.dataset.state!==value)box.node.dataset.state=value;
  }
  const corners=tracks.map(h=>corner(h,b));
  if(b)b.node.querySelectorAll('.handle').forEach((node,i)=>node.classList.toggle('target',corners.includes(i)));
  rings.forEach((node,i)=>{
    const h=tracks[i];node.hidden=!h;if(!h)return;
    node.classList.toggle('closed',!!h.closed);node.classList.toggle('corner',corners[i]>=0);
    node.style.transform='translate('+(h.x-18)+'px,'+(h.y+bounds.top-18)+'px)';
  });
  prompt(hints[mode]);
}
function stop(message='Camera off. Your selection stays.'){
  generation++;cancelAnimationFrame(loop);worker?.terminate();worker=null;
  stream?.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;video.hidden=true;
  busy=false;update=controller(selected);follow([]);
  el('#camera span').textContent='Start camera';el('#mode').textContent='Camera off';prompt(message);
}
// Transfer only one frame at a time. Never queue stale video behind a slow detection.
async function start(){
  const id=++generation;
  el('#camera span').textContent='Cancel';prompt('Starting hand tracking… First launch may take a few seconds.');
  worker=new Worker('/tracker.js');
  worker.onerror=e=>{console.error(e);if(id===generation)stop('Tracker failed. Restart the local server.')};
  let count=0,since=performance.now(),frame=-1;
  function tick(now,repeat=true){
    if(id!==generation)return;
    if(repeat)loop=requestAnimationFrame(tick);
    if(busy||drag||video.readyState<2||video.currentTime===frame||now-last<12)return;
    last=now;frame=video.currentTime;busy=true;
    createImageBitmap(video).then(bitmap=>{
      if(id!==generation){bitmap.close();return}
      worker.postMessage({frame:bitmap,stamp:now},[bitmap]);
    }).catch(()=>{if(id===generation)stop('Video unavailable. Try restarting the camera.')});
  }
  worker.onmessage=async({data})=>{
    if(id!==generation)return;
    if(data.error){console.error(data.error);stop('Hand tracker unavailable. Open in Chrome.');return}
    if(data.ready){
      try{
        const input=await navigator.mediaDevices.getUserMedia({audio:false,video:{width:{ideal:480},height:{ideal:360},frameRate:{ideal:30}}});
        if(id!==generation){input.getTracks().forEach(t=>t.stop());return}
        video.srcObject=stream=input;await video.play();
        if(id!==generation)return;
        input.getVideoTracks()[0].onended=()=>{if(id===generation)stop()};
        video.hidden=false;el('#camera span').textContent='Stop camera';since=performance.now();
        loop=requestAnimationFrame(tick);
      }catch(e){if(id===generation)stop('Check camera permission and close other camera tabs.')}
      return;
    }
    busy=false;
    if(!drag)follow(data.points);
    tick(performance.now(),false);
    count++;
    const now=performance.now();
    if(now-since>=1000){
      el('#mode').textContent=Math.round(count*1000/(now-since))+' updates/s · '+data.points.length+' hands · '+data.backend+' '+Math.round(now-data.stamp)+' ms';
      document.documentElement.style.setProperty('--ease',Math.min(32,Math.round(.45*(now-since)/count))+'ms');
      count=0;since=now;
    }
  };
  worker.postMessage({init:true,cpu:location.hash==='#cpu'});
}
el('#camera').onclick=()=>worker?stop():start();
window.onpagehide=()=>stop();
document.onvisibilitychange=()=>{if(document.hidden)stop()};
window.onkeydown=e=>{if(e.key==='Escape')stop()};

// Draw a small, original wire sculpture once, without a graphics library.
const art=el('#orb').getContext('2d');
art.translate(300,150);
for(let j=0;j<72;j++){
 const a=j*Math.PI/36;
 art.beginPath();
 for(let i=0;i<=120;i++){
   const t=i*Math.PI/60,r=101+37*Math.cos(t+a*2);
   const x=r*Math.cos(a),y=r*Math.sin(a),z=45*Math.sin(t+a*2)+28*Math.sin(3*a);
   art.lineTo(x*1.16,y*.62+z*.94);
 }
 art.strokeStyle='hsla('+(16+15*Math.sin(a))+',100%,48%,.69)';art.lineWidth=1.7;art.stroke()
}
