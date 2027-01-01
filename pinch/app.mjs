import {measure,handController} from './gesture.mjs';
const el=s=>document.querySelector(s);
const panel=el('article'), area=el('main'), video=el('video'), screen=el('#pointer');
const pen=screen.getContext('2d'), update=handController();
let stream=null, tracker=null, drag=null, lastFrame=-1, lastTime=0, loop, generation=0;
let box={x:0,y:0,w:0,h:0};
const prompt=s=>el('#prompt').textContent=s;

// The hand, pointer and keyboard share this one movement function.
function move(x,y){
  const a=area.getBoundingClientRect();
  box.w=panel.offsetWidth;box.h=panel.offsetHeight;
  box.x=Math.max(0,Math.min(x,a.width-box.w));
  box.y=Math.max(a.top,Math.min(y,a.bottom-box.h));
  panel.style.transform='translate('+box.x+'px,'+(box.y-a.top)+'px)';
  el('#coords').textContent=Math.round(box.x)+' × '+Math.round(box.y)+' px';
}
function state(name){
  panel.dataset.state=name;
  el('#title').textContent=name==='held'?'Moving…':name==='ready'?'Pinch now':'Grab this window';
  document.querySelectorAll('.steps span').forEach((s,i)=>s.classList.toggle('active',i===({aim:0,ready:1,held:1,released:2}[name])));
}
function reset(){
  update(null);drag=null;state('');
  screen.width=innerWidth;screen.height=innerHeight;
  const a=area.getBoundingClientRect();
  move((a.width-panel.offsetWidth)/2,a.top+(a.height-panel.offsetHeight)/2);
}
reset();window.onresize=reset;el('#reset').onclick=reset;
panel.onpointerdown=e=>{
  panel.setPointerCapture(e.pointerId);update(null);
  drag={dx:e.clientX-box.x,dy:e.clientY-box.y};state('held');
  prompt('Move the pointer. Release to drop.');
};
panel.onpointermove=e=>{if(drag)move(e.clientX-drag.dx,e.clientY-drag.dy)};
panel.onlostpointercapture=()=>{drag=null;state('released');prompt('Released. The window stays here.')};
panel.onkeydown=e=>{
 const d={ArrowLeft:[-12,0],ArrowRight:[12,0],ArrowUp:[0,-12],ArrowDown:[0,12]}[e.key];
 if(d){e.preventDefault();move(box.x+d[0],box.y+d[1])}
};

// Each frame is processed here in the browser. No recording or upload.
function follow(points){
  const hand=points&&measure(points,video.videoWidth,video.videoHeight,innerWidth,innerHeight);
  const result=update(hand,box);
  const dropped=panel.dataset.state==='held'&&!result.next;
  state(dropped?'released':result.state);
  if(result.next)move(result.next.x,result.next.y);
  const hints={lost:'Show one open hand, palm towards the camera.',open:'Separate thumb and index finger to arm again.',
    aim:'Move the white ring onto the window.',ready:'Touch thumb and index finger together.',
    held:'Keep pinching to move. Open your fingers to release.'};
  prompt(dropped?'Released. The window stays here.':hints[result.state]);
  pen.clearRect(0,0,screen.width,screen.height);
  if(!hand)return;
  pen.strokeStyle=result.next?'#ff7626':'white';pen.lineWidth=2;
  pen.shadowBlur=6;pen.shadowColor='#263440';
  pen.beginPath();pen.moveTo(hand.thumb.x,hand.thumb.y);pen.lineTo(hand.index.x,hand.index.y);pen.stroke();
  for(const [p,r] of [[hand.thumb,5],[hand.index,5],[result,14]]){
    pen.beginPath();pen.arc(p.x,p.y,r,0,Math.PI*2);pen.stroke();
  }
}
function tick(now){
  if(!stream)return;
  if(!drag && now-lastTime>320 && panel.dataset.state==='held')follow(null);
  if(!drag && video.readyState>=2 && lastFrame!==video.currentTime && now-lastTime>40){
    if(now-lastTime>320)update(null);
    lastTime=now;lastFrame=video.currentTime;
    try{follow(tracker.detectForVideo(video,now).landmarks[0])}
    catch(err){console.error(err);stop('Tracking stopped. Reset the camera or use the mouse.');return}
  }
  loop=requestAnimationFrame(tick);
}
function stop(message='Camera off. Drag with mouse or touch.'){
  generation++;cancelAnimationFrame(loop);
  stream?.getTracks().forEach(t=>t.stop());stream=null;
  video.srcObject=null;video.hidden=true;
  tracker?.close();tracker=null;lastFrame=-1;
  update(null);state('');pen.clearRect(0,0,screen.width,screen.height);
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
      baseOptions:{modelAssetPath:'/hand_landmarker.task',delegate:'CPU'},runningMode:'VIDEO',numHands:1
    });
    if(id!==generation){model.close();return}
    tracker=model;
    prompt('Allow webcam access to begin.');
    const input=await navigator.mediaDevices.getUserMedia({audio:false,video:{width:{ideal:640},height:{ideal:480},facingMode:'user'}});
    if(id!==generation){input.getTracks().forEach(t=>t.stop());return}
    stream=input;video.srcObject=input;await video.play();
    if(id!==generation)return;
    input.getVideoTracks()[0].onended=()=>{if(id===generation)stop()};
    video.hidden=false;el('#camera span').textContent='Stop camera';el('#mode').textContent='Tracking one hand';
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
