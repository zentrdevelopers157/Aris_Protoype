import assert from 'node:assert/strict';
import {controller} from './control.mjs';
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
 assert.equal(send(pair(-70)[0]),'release');
 assert.equal(box.w,size);
 send();
 send(hand(box.x,box.y),hand(box.x+box.w,box.y));
 assert.equal(send(hand(box.x,box.y,true),hand(box.x+box.w,box.y,true)),'retry');
}
console.log('Both diagonals passed: select, move, hold, grow, shrink, release, reject adjacent corners.');
