// Node 18+. Only serve the files this lesson needs, on this laptop.
const fs=require('node:fs'), http=require('node:http'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
process.chdir(__dirname);
const workspace=process.argv.includes('--workspace');
const single=process.argv.includes('--single');
const port=single?8743:workspace?8742:8741, url='http://127.0.0.1:'+port;
const model='hand_landmarker.task', runtime='node_modules/package/';
const files=['vision_bundle.mjs','wasm/vision_wasm_internal.js','wasm/vision_wasm_internal.wasm','wasm/vision_wasm_nosimd_internal.js','wasm/vision_wasm_nosimd_internal.wasm'];
function hash(file){return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').toUpperCase()}
function fetchPinned(address,file,digest){
  if(fs.existsSync(file)&&hash(file)===digest)return;
  console.log('Getting '+address);
  execFileSync('curl',['-fLsS','--max-time','120','--retry','2',address,'-o',file+'.part'],{stdio:'inherit'});
  if(hash(file+'.part')!==digest)throw Error('Unexpected download. Check your network.');
  fs.renameSync(file+'.part',file);
}
const routes=new Map(['index.html','style.css','app.mjs','gesture.mjs'].map(f=>['/'+f,f]));
routes.set('/','index.html');
if(single){
  routes.set('/','single/index.html');
  for(const f of ['index.html','app.mjs','control.mjs','tracker.js','single.css'])routes.set('/'+f,'single/'+f);
  for(const f of ['style.css','hands.mjs'])routes.set('/'+f,'v2/'+f);
}else if(workspace){
  for(const name of ['index.html','style.css','app.mjs','hands.mjs'])routes.set('/'+name,'v2/'+name);
  routes.set('/','v2/index.html');
}
try{
  fetchPinned('https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/'+model,model,'FBC2A30080C3C557093B5DDFC334698132EB341044CCEE322CCF8BCF3607CDE1');
  if(!files.every(f=>fs.existsSync(runtime+f))){
    fetchPinned('https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-0.10.21.tgz','runtime.part','343736570F433C0100FFC360DBE70F09CC502A5FC573F5CD95954692EDC9CFDE');
    fs.mkdirSync('node_modules',{recursive:true});
    execFileSync('tar',['-xf','runtime.part','-C','node_modules',...files.map(f=>'package/'+f)]);
    fs.unlinkSync('runtime.part');
  }
  for(const f of files)routes.set('/vision/'+f,runtime+f);
  routes.set('/'+model,model);
}catch(e){console.warn(e.message,'Mouse mode available. Restart with internet to retry setup.')}
const types={html:'text/html',css:'text/css',js:'text/javascript',mjs:'text/javascript',wasm:'application/wasm'};
http.createServer((req,res)=>{
  const file=routes.get(req.url);
  if(req.headers.host!=='127.0.0.1:'+port||req.method!=='GET'||!file||!fs.existsSync(file)){
    res.writeHead(404);res.end();return;
  }
  res.writeHead(200,{'Content-Type':types[file.split('.').pop()]||'application/octet-stream','Cache-Control':'no-store','Permissions-Policy':'microphone=(),camera=(self)','Content-Security-Policy':"default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; media-src 'self' blob:; frame-ancestors 'none'"});
  fs.createReadStream(file).pipe(res);
}).on('error',e=>{console.error(e.code==='EADDRINUSE'?'Port in use. If already running, visit '+url:e.message);process.exitCode=1})
.listen(port,'127.0.0.1',()=>console.log('Open '+url+'   /   Ctrl+C stops this server.'));
