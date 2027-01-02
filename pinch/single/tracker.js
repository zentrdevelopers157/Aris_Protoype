// A classic worker allows MediaPipe to load its local WASM support scripts.
let detector, backend='CPU', create;
self.onmessage=async ({data})=>{
  try {
    if(data.init){
      const {FilesetResolver,HandLandmarker}=await import('/vision/vision_bundle.mjs');
      const files=await FilesetResolver.forVisionTasks('/vision/wasm');
      create=delegate=>HandLandmarker.createFromOptions(files,{
        baseOptions:{modelAssetPath:'/hand_landmarker.task',delegate},
        ...(delegate==='GPU'?{canvas:new OffscreenCanvas(1,1)}:{}),
        runningMode:'VIDEO',numHands:2
      });
      try {
        if(!data.cpu && new OffscreenCanvas(1,1).getContext('webgl2',{failIfMajorPerformanceCaveat:true})){
          detector=await create('GPU');
          backend='GPU';
        }
      } catch(e){console.warn('Using CPU',e)}
      detector??=await create('CPU');
      postMessage({ready:true});
    }else{
      let points;
      try {points=detector.detectForVideo(data.frame,data.stamp).landmarks}
      catch(e){
        if(backend==='CPU')throw e;
        backend='CPU';
        detector=await create('CPU');
        points=[];
      }
      postMessage({points,stamp:data.stamp,backend});
    }
  }catch(e){postMessage({error:String(e)})}
  finally{data.frame?.close()}
};
