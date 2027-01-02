import assert from 'node:assert/strict';
import {controller,shift} from './control.mjs';
const bounds={w:1100,h:780};
for(const flip of [false,true]){
 const update=controller(), box={x:300,y:200,w:400,h:300,z:1};
 const send=(...samples)=>{
   const result=update(samples,[box],bounds);
   if(result.next)Object.assign(box,result.next);
   return result.mode;
 };
 const hand=(x,y,closed=false)=>({x,y:flip?700-y:y,gap:closed?.2:.8});
 send(hand(500,350));
 assert.equal(send(hand(500,350,true)),'select');
 send(hand(550,350,true));
 assert.equal(box.x,300);
 send(hand(500,350));
 assert.equal(send(hand(500,350,true)),'move');
 send(hand(550,350,true));assert.ok(box.x>300);
 send(hand(550,350));send();
 box.x=300;
 const pair=(d,p=true)=>[hand(330-d,230-d,p),hand(670+d,470+d,p)];
 send(...pair(0,false));
 assert.equal(send(pair(0)[0],pair(0,false)[1]),'wait');
 assert.equal(send(...pair(0)),'resize');
 send(...pair(70).reverse());
 assert.ok(box.w>400 && box.h>300);
 assert.ok(Math.abs(box.w/box.h-4/3)<1e-6);
 assert.equal(box.x+box.w/2,500);
 send(...pair(-70));
 assert.ok(box.w<400);
 const size=box.w;
 assert.equal(send(pair(-70)[0]),'pause');
 assert.equal(box.w,size);
 send(...pair(-70,false));
 send();
 send(hand(box.x,box.y),hand(box.x+box.w,box.y));
 assert.equal(send(hand(box.x,box.y,true),hand(box.x+box.w,box.y,true)),'retry');
}
console.log('Both diagonals passed: select, move, hold, grow, shrink, release, reject adjacent corners.');

const box={x:300,y:200,w:400,h:300,z:1};
const run=controller();
const point={x:500,y:350,gap:.9,pointing:true};
const check=(ms,...hands)=>run(hands,[box],bounds,ms);
assert.equal(check(0,point).selected,null);
assert.equal(check(100,point).selected,null);
assert.equal(check(180,point,{...point,x:700}).selected,null);
assert.equal(check(220,point).selected,null);
assert.equal(check(400,point).mode,'focus');
const pinch={...point,gap:.25};
assert.equal(check(450,pinch).mode,'move');
assert.equal(check(500,{...pinch,x:560}).next.x,360);
assert.equal(check(600,point).next,null);
assert.equal(check(650).selected,box);
console.log('Index selection, interruption, drag and drop passed.');

for(const flip of [true,false]){
 const track=controller(box);
 const hands=(d=0,gap=.9)=>[0,1].map(i=>({x:i?670+d:330-d,y:(!!i!==flip)?470+d:230-d,gap,pointing:true}));
 const step=(t,pts)=>track(pts,[box],bounds,t);
 assert.equal(step(0,hands()).mode,'align');
 assert.equal(step(240,hands()).mode,'resize');
 assert.ok(step(270,hands(50)).next.w>400);
 assert.equal(step(310,[]).mode,'pause');
 assert.equal(step(385,hands(40)).mode,'resize');
 assert.equal(step(400,hands().map(h=>({...h,pointing:false}))).mode,'release');
 const first=hands(0,.2)[0];
 step(450,[first]);
 assert.equal(step(500,[hands(100,.2)[0],hands(0,.2)[1]]).mode,'resize');
}
console.log('Open fingers, brief dropout and staggered pinches passed.');

const pixels=(dx,dy)=>{
 const a=new Uint8Array(64*64*4);
 for(let y=21;y<42;y++)for(let x=21;x<42;x++)
   a[4*((y+dy)*64+x+dx)+1]=(x*y*17)%256;
 return a;
};
assert.deepEqual(shift(pixels(0,0),pixels(5,-4),64,64,32,32),{dx:5,dy:-4});
assert.equal(shift(pixels(0,0),pixels(0,0),64,64,7,7),null);
console.log('Motion tracking passed for shifted and featureless patches.');
