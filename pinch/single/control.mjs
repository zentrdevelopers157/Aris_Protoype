function topAt(p,boxes){
  return boxes.filter(b=>p.x>=b.x && p.x<=b.x+b.w && p.y>=b.y && p.y<=b.y+b.h)
    .sort((a,b)=>b.z-a.z)[0];
}
export function fit(b,bounds){
  const ratio=b.h/b.w;
  const w=Math.min(bounds.w-16,(bounds.h-16)/ratio,Math.max(220,b.w)),h=w*ratio;
  return {x:Math.max(8,Math.min(b.x,bounds.w-w-8)),y:Math.max(8,Math.min(b.y,bounds.h-h-8)),w,h};
}

// The four corners are 0 (TL), 1 (TR), 2 (BL), 3 (BR).
export function corner(h,b){
  if(!b)return -1;
  const dx=h.x-b.x,dy=h.y-b.y;
  const rx=Math.min(85,b.w*.32),ry=Math.min(75,b.h*.35);
  const col=Math.abs(dx)<=rx?0:Math.abs(dx-b.w)<=rx?1:-1;
  const row=Math.abs(dy)<=ry?0:Math.abs(dy-b.h)<=ry?1:-1;
  return col<0||row<0?-1:2*row+col;
}
export function stretch(b,scale,bounds){
  const size=fit({x:b.x,y:b.y,w:b.w*scale,h:b.h*scale},bounds);
  return fit({...size,x:b.x+(b.w-size.w)/2,y:b.y+(b.h-size.h)/2},bounds);
}
const span=hands=>Math.hypot(hands[0].x-hands[1].x,hands[0].y-hands[1].y);
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function match(old, samples){
  if(old.length===2 && samples.length===2){
    const cost=(a,b)=>distance(old[0],a)+distance(old[1],b);
    if(cost(samples[1],samples[0])<cost(...samples))samples.reverse();
    return old;
  }
  const hits=samples.map(()=>null);
  let best=Infinity;
  for(const h of old)samples.forEach((s,i)=>{
    if(distance(s,h)<best){best=distance(s,h);hits.fill(null);hits[i]=h}
  });
  return hits;
}
export function controller(initial=null){
  let selected=initial, tracks=[], grip=null, locked=false, serial=0;
  let focus=null, pairSince=null, lostAt=null;
  // Keep the previous hand identities during a brief detector dropout.

  return (input,boxes,bounds,now=performance.now())=>{
    const samples=input.filter(Boolean).slice(0,2);
    if(grip?.mode==='resize' && samples.length<2){
      lostAt??=now;
      if(now-lostAt<200)return {mode:'pause',selected,tracks:[]};
      grip=null; locked=true;
    }
    lostAt=null;
    const previous=match(tracks,samples);
    tracks=samples.map((p,i)=>{
      const old=previous[i],h={x:p.x,y:p.y,id:old?.id??++serial,armed:old?.armed,closed:old?.closed};
      if(old){
        // Small changes are often tremor. Follow larger, deliberate motions faster.
        const alpha=distance(old,p)>10 ? 1 : .6;
        for(const k of ['x','y'])h[k]=old[k]+alpha*(p[k]-old[k]);
      }
      if(p.gap>=.62){h.armed=true;h.closed=false}
      if(p.gap<=.43 && (h.armed || (!old && selected && corner(h,selected)>=0))){h.closed=true;h.fresh=true;h.armed=false}
      h.thumb=p.thumb;
      h.pointing=p.pointing;
      // Closing the hand moves the fingertip away from its intended target.
      const hit=corner(h,selected);
      if(hit>=0 && !h.closed){h.hit=hit;h.at=now}
      else if(old && now-old.at<350){h.hit=old.hit;h.at=old.at}
      return h;
    });
    const closed=tracks.filter(h=>h.closed);
    const answer=(mode,next=null,hover=null)=>({mode,next,hover,selected,tracks,
      preview:mode==='resize'?hands=>stretch(grip.base,span(hands)/grip.span,bounds):
        mode==='move'?([h])=>fit({...grip.base,x:grip.base.x+h.x-grip.x,y:grip.base.y+h.y-grip.y},bounds):null});
    const hover=tracks.filter(h=>h.armed).map(h=>topAt(h,boxes)).find(Boolean);
    // An extended index is a touch after a short pause. Reserve corners for resizing.
    const finger=tracks[0];
    const target=tracks.length===1 && samples[0].pointing && finger.armed &&
      !locked && !grip && hover && hover!==selected && corner(finger,selected)<0 ? hover : null;
    if(!target)focus=null;
    else if(focus?.target!==target || distance(finger,focus)>38 || now-focus.last>650){
      focus={target,x:finger.x,y:finger.y,start:now,last:now};
    }else{
      focus.last=now;
      if(now-focus.start>=150){
        selected=target;focus=null;
        return answer('focus');
      }
    }
    const pair=tracks.length===2 && tracks.every(h=>h.armed && h.pointing);
    const diagonal=pair && selected && corner(tracks[0],selected)+corner(tracks[1],selected)===3;
    if(!diagonal)pairSince=null;
    if(!locked && !grip && diagonal){
      pairSince??=now;
      if(now-pairSince>=220)grip={mode:'resize',point:true,base:{...selected},span:span(tracks)};
      else return answer('align');
    }
    if(grip?.point){
      if(pair)return answer('resize',stretch(grip.base,span(tracks)/grip.span,bounds));
      grip=null;pairSince=null;locked=closed.length>0;
      return answer('release');
    }
    if(!tracks.length){grip=null;locked=false;return answer('idle')}
    if(locked || grip?.mode==='resize' && closed.length!==2){
      grip=null;locked=closed.length>0;
      if(locked)return answer('release');
    }
    if(!closed.length){
      if(tracks.some(h=>corner(h,selected)>=0 && h.armed)){grip=null;return answer('corner')}
      grip=null;
      return answer(hover?'ready':'aim',null,hover);
    }
    // Only opposite corners add up to three. Capture the starting diagonal once.
    if(selected && closed.length===2){
      if(grip?.mode!=='resize'){
        const [a,b]=closed.map(h=>grip?.mode==='wait' && grip.id===h.id ? grip.hit : h.hit??corner(h,selected));
        if(a+b!==3 || span(closed)<55){
          grip=null;return answer('retry');
        }
        grip={mode:'resize',base:{...selected},span:span(closed)};
      }
      return answer('resize',stretch(grip.base,span(closed)/grip.span,bounds));
    }
    const h=closed[0];
    if(grip && grip.id!==h.id){grip=null;locked=true;return answer('release')}
    if(!grip && h.fresh){
      if(h.hit!=null || corner(h,selected)>=0){
        grip={id:h.id,mode:'wait',hit:h.hit??corner(h,selected)};
        return answer('wait');
      }
      const hit=topAt(h,boxes);
      if(hit && hit!==selected){
        selected=hit;locked=true;
        return answer('select');
      }
      if(hit)grip={mode:"move",id:h.id,base:{...hit},x:h.x,y:h.y};
    }
    if(!grip)return answer('release');
    if(grip.mode==='wait')return answer('wait');
    const b=grip.base;
    return answer('move',fit({...b,x:b.x+h.x-grip.x,y:b.y+h.y-grip.y},bounds));
  };
}

// Search for the same fingertip texture in two small camera images.
// Reject flat patches and weak matches. This never starts or ends a gesture.
export function shift(a,b,w,h,x,y){
  x=Math.round(x);y=Math.round(y);
  if(x<6||y<6||x>=w-6||y>=h-6)return null;
  let best=Infinity,dx=0,dy=0,lo=255,hi=0;
  const patch=[];
  for(let r=-6;r<=6;r+=2)for(let c=-6;c<=6;c+=2){
    const k=4*((y+r)*w+x+c)+1;
    patch.push(k);lo=Math.min(lo,a[k]);hi=Math.max(hi,a[k]);
  }
  if(hi-lo<22)return null;
  for(let j=Math.max(-12,6-y);j<=Math.min(12,h-7-y);j++)
    for(let i=Math.max(-12,6-x);i<=Math.min(12,w-7-x);i++){
      const offset=4*(j*w+i);
      let cost=2*(i*i+j*j);
      for(let n=0;n<patch.length && cost<best;n++){
        const k=patch[n];cost+=Math.abs(a[k]-b[k+offset]);
      }
      if(cost<best){best=cost;dx=i;dy=j}
    }
  return best<patch.length*22?{dx,dy}:null;
}
