// Eigener Faden: findet das Gesicht des Zuschauers in kleinen Kamerabildern. Nichts wird gespeichert oder verschickt
const b=new URL('./seh/',self.location.href).href;let D=null;
onmessage=async e=>{const m=e.data;
  try{
    if(m.art==='start'){const V=await import(b+'vision_bundle.mjs');D=await V.FaceDetector.createFromOptions({wasmLoaderPath:b+'vision_wasm_module_internal.js?s',wasmBinaryPath:b+'vision_wasm_module_internal.wasm'},{baseOptions:{modelAssetPath:b+'gesicht.tflite',delegate:'CPU'},runningMode:'IMAGE',minDetectionConfidence:.5});postMessage({art:'bereit'});return}
    const w=m.bild.width,h=m.bild.height,g=D.detect(m.bild).detections.map(d=>{const k=d.keypoints,a=k[0],c=k[1];return{x:(a.x+c.x)/2,y:(a.y+c.y)/2,s:Math.hypot(a.x-c.x,(a.y-c.y)*h/w),b:d.boundingBox.width/w}});m.bild.close();postMessage({art:'fund',g})
  }catch(x){postMessage({art:'fehler',wo:m.art,text:String(x?.message||x)})}};
