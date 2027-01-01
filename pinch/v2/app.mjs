import {measure} from './gesture.mjs';
import {controller,fit} from './hands.mjs';
const el=s=>document.querySelector(s);
const area=el('main'),video=el('video'),screen=el('#pointer'),pen=screen.getContext('2d');
const prompt=s=>el('#prompt').textContent=s;
let stream=null,tracker=null,drag=null,lastFrame=-1,lastTime=0,loop,generation=0;
let update=controller(),bounds,level=3;
const boxes=[...document.querySelectorAll('article')].map(node=>{
  node.insertAdjacentHTML('beforeend','<output></output><div class="handle" title="Drag to resize"></div>');
  return {node};
});
function refreshTime(){
  const now=new Date();
  el('#time').textContent=now.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  el('#date').textContent=now.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short'});
}
refreshTime();setInterval(refreshTime,1000);
function place(b,rect){
  Object.assign(b,fit(rect,bounds));
  Object.assign(b.node.style,{width:b.w+'px',height:b.h+'px',transform:'translate('+b.x+'px,'+b.y+'px)',zIndex:b.z});
  b.node.querySelector('output').textContent=Math.round(b.w)+' × '+Math.round(b.h)+' px';
}
function state(active,mode=''){
  for(const b of boxes)b.node.dataset.state=b===active?mode:'';
  const step={aim:0,ready:1,move:1,resize:2}[mode];
  document.querySelectorAll('.steps span').forEach((s,i)=>s.classList.toggle('active',i===step));
}
function reset(){
  drag=null;update=controller();state();
  screen.width=innerWidth;screen.height=innerHeight;
  bounds={w:area.clientWidth,h:area.clientHeight};
  const {w,h}=bounds;
  const wide=w>=760;
  const unit=Math.min(345,wide?w*.27:w*.67,h*.55);
  boxes.forEach((b,i)=>{
    const width=unit*(i===1?1.19:1),height=width*.72;
    const x=wide?[.19,.5,.81][i]:[.34,.60,.36][i];
    const y=wide?[.47,.5,.47][i]:[.19,.5,.81][i];
    b.z=i+1;
    place(b,{x:w*x-width/2,y:h*y-height/2,w:width,h:height});
  });
  level=3;
}
reset();window.onresize=reset;el('#reset').onclick=reset;
for(const b of boxes){
  const n=b.node;
  n.onpointerdown=e=>{
    if(drag)return;
    update=controller();b.z=++level;place(b,b);
    n.setPointerCapture(e.pointerId);
    const resize=e.target.classList.contains('handle');
    drag={id:e.pointerId,start:{...b},x:e.clientX,y:e.clientY,resize};
    state(b,resize?'resize':'held');
  };
  n.onpointermove=e=>{
    if(drag?.id!==e.pointerId)return;
    const a=drag.start,dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    const w=Math.max(1,a.w+dx);
    place(b,drag.resize?{...a,w,h:w*a.h/a.w}:{...a,x:a.x+dx,y:a.y+dy});
  };
  n.onlostpointercapture=e=>{if(drag?.id===e.pointerId){drag=null;state()}};
  n.onkeydown=e=>{
    const step={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
    const k=['+','='].includes(e.key)?1.1:e.key==='-'?.9:1;
    if(!step && k===1)return;
    e.preventDefault();b.z=++level;
    place(b,{x:b.x+(step?.[0]||0),y:b.y+(step?.[1]||0),w:b.w*k,h:b.h*k});
  };
}
function follow(points){
  const samples=points.map(p=>measure(p,video.videoWidth,video.videoHeight,innerWidth,innerHeight));
  const result=update(samples,boxes,bounds);
  const {mode,box,tracks,next}=result;
  if(next){
    if(box.z!==level)box.z=++level;
    place(box,next);
  }
  state(box,mode==='move'?'held':mode);
  const hints={idle:'Show an open palm to the camera.',aim:'Open your fingers and aim a ring at any window.',
    ready:'Pinch inside the window to grab it.',move:'Moving • Pinch the same window with your other hand to resize.',
    resize:'Resizing • Spread apart to enlarge. Open both hands to release.',
    released:'Released. Your window stays here.',lost:'Tracking lost. Open both hands to start again.'};
  prompt(hints[mode]);
  el('#mode').textContent=tracks.length+' / 2 hands';
  pen.clearRect(0,0,screen.width,screen.height);
  pen.shadowBlur=6;pen.shadowColor='#263440';
  for(const h of tracks){
    pen.strokeStyle=h.closed?'#ff7626':'white';pen.lineWidth=2;
    pen.beginPath();pen.moveTo(h.thumb.x,h.thumb.y);pen.lineTo(h.index.x,h.index.y);pen.stroke();
    for(const [p,r] of [[h.thumb,5],[h.index,5],[h,14]]){
      pen.beginPath();pen.arc(p.x,p.y,r,0,Math.PI*2);pen.stroke();
    }
  }
  if(mode==='resize'){
    pen.beginPath();pen.moveTo(tracks[0].x,tracks[0].y);pen.lineTo(tracks[1].x,tracks[1].y);pen.stroke();
  }
}

function tick(now){
  if(!stream)return;
  if(!drag && now-lastTime>320 && lastFrame!==-1){follow([]);lastFrame=-1;}
  if(!drag && video.readyState>=2 && lastFrame!==video.currentTime && now-lastTime>40){

    lastTime=now;lastFrame=video.currentTime;
    try{follow(tracker.detectForVideo(video,now).landmarks)}
    catch(err){console.error(err);stop('Tracking stopped. Reset the camera or use the mouse.');return}
  }
  loop=requestAnimationFrame(tick);
}
function stop(message='Camera off. Drag with mouse or touch.'){
  generation++;cancelAnimationFrame(loop);
  stream?.getTracks().forEach(t=>t.stop());stream=null;
  video.srcObject=null;video.hidden=true;
  tracker?.close();tracker=null;lastFrame=-1;
  update=controller();state();pen.clearRect(0,0,screen.width,screen.height);
  el('#camera span').textContent='Start camera';el('#mode').textContent='Camera off';prompt(message);
}
async function start(){
  const id=++generation;
  el('#camera span').textContent='Cancel';prompt('Loading local hand tracker…');
  try{
    const {FilesetResolver,HandLandmarker}=await import('./vision/vision_bundle.mjs');
    if(id!==generation)return;
    const files=await FilesetResolver.forVisionTasks('/vision/wasm');
    const model=await HandLandmarker.createFromOptions(files,{
      baseOptions:{modelAssetPath:'/hand_landmarker.task',delegate:'CPU'},runningMode:'VIDEO',numHands:2
    });
    if(id!==generation){model.close();return}
    tracker=model;
    prompt('Allow webcam access to begin.');
    const input=await navigator.mediaDevices.getUserMedia({audio:false,video:{width:{ideal:640},height:{ideal:480},facingMode:'user'}});
    if(id!==generation){input.getTracks().forEach(t=>t.stop());return}
    stream=input;video.srcObject=input;await video.play();
    if(id!==generation)return;
    input.getVideoTracks()[0].onended=()=>{if(id===generation)stop()};
    video.hidden=false;el('#camera span').textContent='Stop camera';el('#mode').textContent='Tracking two hands';
    loop=requestAnimationFrame(tick);
  }catch(err){
    if(id!==generation)return;
    console.warn(err);
    stop(({NotAllowedError:'Camera blocked. Allow access in browser settings or use your mouse.',
     NotFoundError:'No camera detected. Mouse mode is ready.',NotReadableError:'Camera busy. Close other camera apps and retry.'})[err.name]||'Tracker unavailable. Restart the local server and check setup.');
  }
}
el('#camera').onclick=()=>el('#camera span').textContent==='Start camera'?start():stop();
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
