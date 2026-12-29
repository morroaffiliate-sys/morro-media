import {klemm} from './mathe.js';
// Wo sitzt der Zuschauer? Die Kamera am Bildschirm liefert die Richtung, Augen und Gesicht folgen ihr
const TAN=Math.tan(33*Math.PI/180),LIMIT=[.95,.6];
export class Schau{
  constructor(){this.an=false;this.fund=null;this.zuletzt=-1e9;this.null=null;this.auge=[0,0];this.dreh=[0,0];this.v=[0,0];this.start0=[]}
  async start(){
    if(this.an)return;this.strom=await navigator.mediaDevices.getUserMedia({video:{width:{ideal:640},height:{ideal:480},frameRate:{ideal:30},facingMode:'user'},audio:false});
    try{this.bild=document.createElement('video');this.bild.muted=this.bild.playsInline=true;this.bild.srcObject=this.strom;await this.bild.play();
      if(!this.w){const w=new Worker(new URL('./sucher.js',import.meta.url),{type:'module'});await new Promise((ja,nein)=>{w.onmessage=e=>e.data.art==='bereit'?ja():nein(new Error(e.data.text));w.onerror=e=>nein(new Error(e.message||'Erkennung startet nicht'));w.postMessage({art:'start'})});w.onmessage=e=>{this.frei=true;if(e.data.art==='fund')this.nimm(e.data.g)};this.w=w}
      this.an=true;this.frei=true;this.null=null;this.start0=[];this.fund=null;this.takten()}
    catch(e){this.stop();throw e}}
  stop(){this.an=false;this.strom?.getTracks().forEach(t=>t.stop());this.strom=null;if(this.bild)this.bild.srcObject=null;this.fund=null;clearTimeout(this.uhr)}
  async takten(){
    if(!this.an)return;const t=performance.now();
    if(this.frei&&this.bild.readyState>1&&!document.hidden){this.frei=false;try{const h=this.bild.videoHeight/this.bild.videoWidth,x=await createImageBitmap(this.bild,{resizeWidth:384,resizeHeight:Math.round(384*h)});if(this.an)this.w.postMessage({art:'bild',bild:x},[x]);else x.close()}catch{this.frei=true}}
    this.uhr=setTimeout(()=>this.takten(),Math.max(5,40-(performance.now()-t)))}
  // Mehrere Leute: beim bisherigen bleiben, sonst der naechste an der Kamera
  nimm(g){
    if(!this.an||!g.length)return;const a=this.fund,jetzt=performance.now(),frisch=a&&jetzt-this.zuletzt<900;
    const q=g.reduce((p,c)=>{const w=d=>d.b-(frisch?Math.hypot(d.x-a.x,d.y-a.y)*1.5:0);return w(c)>w(p)?c:p});this.fund=q;this.zuletzt=jetzt;
    const h=this.bild.videoHeight/this.bild.videoWidth,r=[-(q.x-.5)*2*TAN,-(q.y-.5)*2*TAN*h];
    // Die Kamera sitzt meist ueber dem Bild und ist gekippt: die erste ruhige Hoehe gilt als gerade
    if(!this.null){this.start0.push(r[1]);if(this.start0.length>=8){const s=[...this.start0].sort((x,y)=>x-y);this.null=[0,s[s.length>>1]]}}
    const n=this.null||[0,r[1]];this.ziel=[klemm(Math.atan(r[0]-n[0]),-LIMIT[0],LIMIT[0]),klemm(Math.atan(r[1]-n[1]),-LIMIT[1],LIMIT[1])]}
  gerade(){if(!this.fund)return;const h=this.bild.videoHeight/this.bild.videoWidth;this.null=[-(this.fund.x-.5)*2*TAN,-(this.fund.y-.5)*2*TAN*h]}
  get sieht(){return this.an&&performance.now()-this.zuletzt<900}
  // Die Augen sind schnell da, das Gesicht dreht sich ruhiger hinterher
  schritt(dt){
    const weg=performance.now()-this.zuletzt>2500,z=this.an&&!weg&&this.ziel||[0,0],k=1-Math.exp(-dt/(weg?.6:.09));this.auge=this.auge.map((a,i)=>a+(z[i]-a)*k);
    for(const i of[0,1]){const soll=klemm(z[i]*.85,-.55,.55),w=6.5;this.v[i]+=((soll-this.dreh[i])*w*w-2*w*this.v[i])*dt;this.dreh[i]+=this.v[i]*dt}
    return this.dreh}
}
