// Sucht Gesichter im Bild der Frontkamera. Alles läuft auf dem Gerät, kein Bild wird gespeichert oder verschickt.
const b=new URL('./lib/seh/',import.meta.url).href,klemm=(x,a,c)=>Math.min(c,Math.max(a,x));
export class Sehen{
  constructor(video){this.v=video;this.an=false;this.fehler='';this.leute=[];this.wahl=null;this.seit=0;this.da=false;this.zuletzt=-1e9;this.alt=-1;this.naechst=0;this.dauer=0;this.nr=0}
  async laden(){return this.finder??=(async()=>{const{FaceDetector}=await import(b+'vision_bundle.mjs');return FaceDetector.createFromOptions({wasmLoaderPath:b+'vision_wasm_internal.js',wasmBinaryPath:b+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:b+'gesicht.tflite',delegate:'CPU'},runningMode:'VIDEO',minDetectionConfidence:.55})})().catch(e=>{this.finder=null;throw e})}
  async start(){
    this.fehler='';if(!navigator.mediaDevices?.getUserMedia){this.fehler='Dieser Browser gibt keine Kamera frei.';return false}
    try{this.aus();this.strom=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:30}}});
      this.v.srcObject=this.strom;await this.v.play();this.strom.getVideoTracks()[0].onended=()=>{this.an=false;this.weg=true};this.weg=false;this.F=await this.laden();this.an=true;return true}
    catch(e){console.error(e);this.aus();this.fehler=e.name==='NotAllowedError'?'Die Kamera ist nicht freigegeben. Tippe in der Adresszeile auf das Seitenmenü und erlaube sie.':e.name==='NotFoundError'?'Dieses Gerät hat keine Kamera.':'Die Gesichtserkennung ließ sich nicht starten.';return false}}
  aus(){this.strom?.getTracks().forEach(t=>t.stop());this.strom=null;this.v.srcObject=null;this.an=false;this.leute=[];this.da=false}
  // Gesicht im Kamerabild -> Lage vor dem Bildschirm in Metern, x nach rechts und y nach oben aus Sicht der Person
  ort(d,w,h){const k=d.keypoints,f=.5*Math.max(w,h)/Math.tan(.55),B=d.boundingBox,a={x:k[0].x*w,y:k[0].y*h},c={x:k[1].x*w,y:k[1].y*h},g=Math.max(Math.hypot(a.x-c.x,a.y-c.y)/.063,B.width/.150),z=klemm(f/g,.18,3);
    return{x:-((a.x+c.x)/2-w/2)/f*z,y:-((a.y+c.y)/2-h/2)/f*z,z}}
  // aus den Messpunkten der Mimik-Erkennung
  ausPunkten(g,t){const w=this.v.videoWidth,h=this.v.videoHeight,L=g?.L;if(!L){this.nehmen([],t);return}const p=i=>({x:L[i][0],y:L[i][1]}),b=Math.hypot((L[6][0]-L[7][0])*w,(L[6][1]-L[7][1])*h);this.nehmen([this.ort({keypoints:[p(0),p(1)],boundingBox:{width:b*1.02}},w,h)],t)}
  tick(t){
    if(this.mimik?.laeuft&&this.nachmachen){const v=this.v;if(!this.an||v.readyState<2||v.currentTime===this.alt||!v.videoWidth||this.mimik.wartet)return;this.alt=v.currentTime;this.mimik.schicken(v,t);return}
    if(!this.an||t<this.naechst)return;const v=this.v;if(v.readyState<2||v.currentTime===this.alt||!v.videoWidth)return;this.alt=v.currentTime;const t0=performance.now();let r;
    try{r=this.F.detectForVideo(v,t)}catch(e){console.warn(e.message);this.naechst=t+500;return}
    this.dauer+=(performance.now()-t0-this.dauer)*.2;this.naechst=t+klemm(this.dauer*3,45,200);this.nehmen(r.detections.map(d=>this.ort(d,v.videoWidth,v.videoHeight)),t)}
  nehmen(orte,t){                    // Personen über die Zeit wiedererkennen, eine davon anschauen
    const frei=[...orte];for(const p of this.leute){let i=-1,m=.22;frei.forEach((o,j)=>{const d=Math.hypot(o.x-p.x,o.y-p.y,(o.z-p.z)*.4);if(d<m){m=d;i=j}});if(i>=0){Object.assign(p,frei.splice(i,1)[0],{t})}}
    for(const o of frei)this.leute.push({...o,t,ab:t,id:++this.nr});this.leute=this.leute.filter(p=>t-p.t<700);
    const fest=this.leute.filter(p=>t-p.ab>120).sort((a,b)=>a.z-b.z);if(!fest.length){this.wahl=null;this.da=false;return}
    let w=fest.find(p=>p.id===this.wahl?.id);if(!w){w=fest[0];this.bis=t+4000+Math.random()*4000}
    else if(fest.length>1&&t>this.bis){const n=fest.filter(p=>p!==w&&p.z<w.z*1.8+.3);if(n.length)w=n[Math.random()*n.length|0];this.bis=t+3000+Math.random()*4000}
    this.wahl=w;this.da=true;this.zuletzt=t}
}
