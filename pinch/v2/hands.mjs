// Coordinates are mirrored screen pixels from measure() in the first lesson.
export const CLOSE = 0.40, OPEN = 0.55;
const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
const mid = (a,b) => ({x:(a.x+b.x)/2,y:(a.y+b.y)/2});
const inside = (p,b) => p.x>=b.x && p.x<=b.x+b.w && p.y>=b.y && p.y<=b.y+b.h;
export function topAt(p, boxes) {
  return boxes.filter(b=>inside(p,b)).sort((a,b)=>b.z-a.z)[0];
}

// Hand detection order can change. Match the pair by smallest total motion.
function match(old, samples, limit) {
  if (old.length===2 && samples.length===2) {
    const cost = (a,b) => distance(old[0],a)+distance(old[1],b);
    if (cost(samples[1],samples[0])<cost(...samples)) samples.reverse();
    return samples.map((p,i)=>distance(p,old[i])<limit ? old[i] : null);
  }
  const result = samples.map(()=>null);
  let best = limit;
  for(const h of old) samples.forEach((p,i)=>{
    if(distance(h,p)<best){
      best=distance(h,p);
      result.fill(null);
      result[i]=h;
    }
  });
  return result;
}

// Keep the aspect ratio, even when only one edge reaches the limit.
export function fit(rect, bounds) {
  const ratio=rect.h/rect.w;
  const max=Math.min(bounds.w-16,(bounds.h-16)/ratio);
  const w=Math.min(max,Math.max(180,rect.w)), h=w*ratio;
  return {x:Math.max(8,Math.min(rect.x,bounds.w-w-8)),
          y:Math.max(8,Math.min(rect.y,bounds.h-h-8)),w,h};
}

export function controller() {
  let tracks=[], grab=null, serial=0;
  return function update(input, boxes, bounds) {
    const samples=input.filter(Boolean).slice(0,2);
    const previous=match(tracks,samples,Math.max(100,bounds.w*.18));
    tracks=samples.map((sample,i)=>{
      const old=previous[i];
      const h={...sample,id:old?.id??++serial,closed:old?.closed??false,armed:old?.armed??false};
      if(old)for(const axis of ['x','y'])h[axis]=old[axis]+.65*(h[axis]-old[axis]);
      if(h.gap>=OPEN){h.armed=true;h.closed=false}
      if(h.armed && h.gap<=CLOSE){h.fresh=true;h.closed=true;h.armed=false}
      return h;
    });
    // Losing an owner cancels the whole operation. Never silently transfer it.
    if(grab && grab.ids.some(id=>!tracks.some(h=>h.id===id))){
      grab=null; tracks.forEach(h=>{h.closed=false;h.armed=false});
      return {mode:'lost',tracks};
    }
    let owners=grab?tracks.filter(h=>h.closed && grab.ids.includes(h.id)):[];
    const before=grab;
    if(!owners.length)grab=null;
    for(const h of tracks.filter(h=>h.fresh)){
      const hit=topAt(h,boxes);
      if(!hit || (grab && hit!==grab.box))continue;
      if(!grab)grab={box:hit};
      if(owners.length && distance(h,owners[0])<36)continue;
      owners.push(h);
    }
    if(!grab){
      const hover=tracks.filter(h=>h.armed).map(h=>topAt(h,boxes)).find(Boolean);
      return {mode:before?'released':hover?'ready':tracks.length?'aim':'idle',box:hover,tracks};
    }
    const box=grab.box;
    const two=owners.length===2;
    const centre=two?mid(...owners):owners[0];
    // Rebase whenever the number of pinches changes. No jump from 1 to 2 or back.
    if(grab.ids?.length!==owners.length){
      grab.ids=owners.map(h=>h.id);
      grab.start={...box};
      grab.anchor={x:centre.x,y:centre.y};
      grab.span=two?distance(...owners):1;
    }
    const start=grab.start;
    const factor=two?distance(...owners)/grab.span:1;
    const size=fit({...start,w:start.w*factor,h:start.h*factor},bounds);
    const scale=size.w/start.w;
    const next=fit({...size,
      x:centre.x-(grab.anchor.x-start.x)*scale,
      y:centre.y-(grab.anchor.y-start.y)*scale
    },bounds);
    return {mode:two?'resize':'move',box,tracks,next};
  };
}
