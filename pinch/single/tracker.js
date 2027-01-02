// A classic worker allows MediaPipe to load its local WASM support scripts.
let detector;
self.onmessage=async ({data})=>{
  try {
    if(data.init){
      const {FilesetResolver,HandLandmarker}=await import('/vision/vision_bundle.mjs');
      const files=await FilesetResolver.forVisionTasks('/vision/wasm');
      detector=await HandLandmarker.createFromOptions(files,{
        baseOptions:{modelAssetPath:'/hand_landmarker.task',delegate:'CPU'},
        runningMode:'VIDEO',numHands:2
      });
      postMessage({ready:true});
    }else{
      const points=detector.detectForVideo(data.frame,data.stamp).landmarks;
      postMessage({points,stamp:data.stamp});
    }
  }catch(e){postMessage({error:String(e)})}
  finally{data.frame?.close()}
};
