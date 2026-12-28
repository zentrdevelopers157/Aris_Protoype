const {createCanvas,loadImage}=require('@napi-rs/canvas'),{spawn}=require('child_process'),{once}=require('events'),fs=require('fs')
const dir='keynote/film/',canvas=createCanvas(1920,1080),c=canvas.getContext('2d'),{PI,sin,cos}=Math
const clamp=x=>Math.min(1,Math.max(0,x)),ease=x=>clamp(x)**2*(3-2*clamp(x))
let t
function fade(a,b,r=.45){return ease((t-a)/r)*ease((b-t)/r)}
function layer(alpha,f){if(alpha<=0)return;c.save();c.globalAlpha*=alpha;f();c.restore()}
function text(str,x,y,size,color='white',align='center',weight=500){
 c.fillStyle=color;c.font=weight+' '+size+'px "Segoe UI"';c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y)}
function pill(x,y,w,h,r=26){
 let g=c.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,'#192c35df');g.addColorStop(1,'#14212bc9')
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=g;c.fill();c.lineWidth=1.25;c.strokeStyle='#ffffff9a';c.stroke()}
function dot(x,y,r,color){c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=color;c.fill()}
function photo(img,x,y,w){c.drawImage(img,x,y,w,w*9/16,0,0,1920,1080)}
function hud(){layer(fade(9,21.6,.7),()=>{
 c.translate(0,-65*(1-ease((t-9)/.7)))
 c.beginPath();c.moveTo(95,70);c.quadraticCurveTo(960,128,1825,70);c.lineWidth=1.5;c.strokeStyle='#ffffffba';c.stroke()
 pill(80,41,192,74,38);dot(125,78,14,'#ffcf78');text('23°C',197,78,35)
 pill(864,59,192,76,38);text('15:32',960,96,39)
 pill(1664,41,170,74,38);text('86%',1720,78,32);c.fillStyle='#9effd6';c.fillRect(1771,68,37,19)
 const a=ease((t-9.15)/.55)
 c.translate(0,150*(1-a));pill(690,901,540,122,60)
 ;['Maps','Chat','Aris','Apps'].forEach((s,i)=>{
 const x=768+i*128
 let lit=[t>14&&t<15,t>10&&t<14,t>=15&&t<20,false][i]
 if(lit)dot(x,941,29,'#ffffff38')
 layer(1,()=>{c.translate(x,940);c.fillStyle=['#a1ffe0','#b2e2ff','#ffe097','#ddc5ff'][i]
 c.beginPath()
 if(i===0){c.moveTo(-17,0);c.lineTo(15,-15);c.lineTo(1,17);c.lineTo(-2,3)}
 if(i===1){c.roundRect(-16,-13,32,24,9);c.moveTo(-12,6);c.lineTo(-13,17);c.lineTo(0,7)}
 if(i===2){c.moveTo(0,-19);c.quadraticCurveTo(3,-3,19,0);c.quadraticCurveTo(3,3,0,19);c.quadraticCurveTo(-3,3,-19,0);c.quadraticCurveTo(-3,-3,0,-19)}
 if(i===3)for(let x of [-14,3])for(let y of [-14,3])c.roundRect(x,y,11,11,3)
 c.fill()})
 text(s,x,989,26)
 })
})}
function path(u){return [ -220+665*ease(u/1.35)+295*ease((u-1.5)/1.85)+1450*ease((u-4.05)/1.65),655-300*ease(u/1.6)+155*ease((u-1.75)/1.5)-418*ease((u-4.1)/1.8)+16*sin(u*5)]}
function fly(sprite,u){
 let [x,y]=path(u),d=.86+.2*sin(u*1.6)
 for(let j=1;j<54;j++){let k=j/54,[px,py]=path(u-k*.84);dot(px+27*sin(j*3.4),py+80+k*80*sin(j*3.155+u),1+3*(1-k),'rgba(255,230,151,'+(1-k)+')')}
 layer(1,()=>{c.translate(x,y);c.rotate(.085*sin(u*3)+.15*ease((u-4)/.5));c.scale(d,d)
 for(let s of [-1,1])for(let i=0;i<2;i++)layer(.93,()=>{
 c.scale(s,1);c.translate(25,8);const flap=sin(u*22-i*.6)
 c.rotate((i?.34:-.43)+flap*.18);c.scale((.85+.15*flap)*(i?.72:1),i?.62:1)
 const g=c.createLinearGradient(0,0,217,-80);g.addColorStop(0,'#fff6b645');g.addColorStop(.58,'#ffe4a9c5');g.addColorStop(1,'#fffcedee')
 c.fillStyle=g;c.strokeStyle='#fff5c5';c.lineWidth=3
 c.beginPath();c.moveTo(0,0);c.bezierCurveTo(35,-70,178,-94,211,-82);c.bezierCurveTo(186,2,73,44,0,0);c.fill();c.stroke()
 c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(93,-14,203,-79);c.lineWidth=1.2;c.stroke()
 })
 c.drawImage(sprite,-126,-189,252,378)
 })}
async function run(){
const [wear,scene,sprite]=await Promise.all(['references/aris/worn-c.png','engineering/prototype-1/cafe.png',dir+'aris.png'].map(f=>loadImage(f)))
const ff=spawn(process.env.FF||'ffmpeg',['-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','1920x1080','-r','24','-i','pipe:0','-i',dir+'score.wav','-t','28','-c:v','libx264','-crf','17','-preset','veryfast','-threads','4','-pix_fmt','yuv420p','-movflags','+faststart','-c:a','aac','-b:a','192k','-af','afade=t=out:st=26:d=1.5','keynote/Look-Up.mp4'],{stdio:['pipe','inherit','inherit']})
for(let f=0;f<672;f++){
 t=f/24;c.fillStyle='#040608';c.fillRect(0,0,1920,1080)
 layer(fade(0,3.3,.65),()=>{
 photo(wear,414+112*ease(t/3.3),207,440)
 const x=-500+t*990,g=c.createLinearGradient(x-1300,0,x+1300,0)
 ;['#000000ed','#00000015','#000000ed'].forEach((s,i)=>g.addColorStop(i/2,s))
 c.fillStyle=g;c.fillRect(0,0,1920,1080)})
 layer(fade(3.05,7,.45),()=>{
 const w=858+172*ease((t-3)/4);photo(wear,526-w/2,395-w*.26,w)
 let g=c.createLinearGradient(0,680,0,1080);g.addColorStop(0,'#00000000');g.addColorStop(1,'#000000cb');c.fillStyle=g;c.fillRect(0,680,1920,400)
 layer(fade(3.7,6.88),()=>{text('A  R  I  S',960,879,98);text('Single-ear spatial computer',960,981,38)})})
 layer(fade(6.9,9,.43),()=>text('Glass OS',960,540,122))
 if(t>=8.8&&t<24.3){
 const n=t<14?0:t<20?1:2,u=t-[8.8,14,20][n],w=898-8*u
 layer(fade(8.8,24.3,.52),()=>photo(scene,512-w/2,512*n+256-w*9/32,w))
 hud()
 layer(fade(10,13.85),()=>{c.translate(-90*(1-ease((t-10)/.42)),0);pill(86,334,540,222,42)
 text('M I R A',130,386,27,'#b1ffe4','left',700);text('Coffee? Look for the',130,449,42,'white','left');text('green door.',130,500,42,'white','left')})
 if(n===1){
 layer(fade(14.1,19.9),()=>{const x=960+(537-512)*1920/w,y=540+(392-256)*1920/w
 c.strokeStyle='#acffdf';c.lineWidth=5;c.beginPath();c.arc(x,y,27+4*sin(u*5),0,2*PI);c.stroke()
 pill(1160,447,495,140,34);text('A R I S',1200,488,24,'#b1ffe4','left',700);text('Mira’s just inside.',1200,541,39,'white','left')})
 fly(sprite,u)}
 }
 layer(fade(24.1,28,.6),()=>{text('A  R  I  S',960,464,152);text('Look up.',960,642,58,'#baffed');text('Concept film     /     Simulated wearer view',960,993,28,'#bfc9d2')})

 if(!ff.stdin.write(canvas.data()))await once(ff.stdin,'drain')
}
ff.stdin.end();const [code]=await once(ff,'exit');process.exitCode=code??1}
run()
