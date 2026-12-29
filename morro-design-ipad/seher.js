// Rechnet die Gesichtserkennung neben der Anzeige her, damit das Bild flüssig bleibt
import {zunge} from './zunge.js';
import {PKT} from './griffe.js';
const b=new URL('./lib/seh/',self.location.href).href;let F=null;
onmessage=async e=>{const{art,bild,t}=e.data;
  if(art==='start'){try{const{FaceLandmarker}=await import(b+'vision_bundle.mjs');F=await FaceLandmarker.createFromOptions({wasmLoaderPath:b+'vision_wasm_module_internal.js',wasmBinaryPath:b+'vision_wasm_module_internal.wasm'},{baseOptions:{modelAssetPath:b+'mimik.task',delegate:'CPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true});postMessage({art:'bereit'})}catch(x){postMessage({art:'fehler',text:String(x?.message||x)})}return}
  const t0=performance.now();try{const r=F.detectForVideo(bild,t);postMessage({art:'gesicht',ms:performance.now()-t0,g:packen(r,bild,t)})}catch(x){postMessage({art:'gesicht',ms:0,g:null,text:String(x)})}bild.close?.()};
function packen(r,bild,t){const L=r.faceLandmarks[0];if(!L)return null;const W={};for(const c of r.faceBlendshapes[0].categories)W[c.categoryName]=c.score;Object.assign(W,zunge(bild,L,bild.width,bild.height,t));return{W,L:[468,473,13,14,10,152,234,454,33,133,263,362,61,291,78,308,0,17].map(i=>[L[i].x,L[i].y,L[i].z]),B:[107,105,70,159,145,33,133,336,334,300,386,374,263,362,10,152].map(i=>[L[i].x,L[i].y,L[i].z]),P:PKT.map(i=>[L[i].x,L[i].y,L[i].z]),M:[...r.facialTransformationMatrixes[0].data]}}
