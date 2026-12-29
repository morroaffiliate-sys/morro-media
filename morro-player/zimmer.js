// Misst mit der Kamera der Brille grob Helligkeit und Lichtfarbe des Zimmers. Die Bilder bleiben im Geraet und werden sofort verworfen
import {klemm} from './mathe.js';
export class Zimmer{
  constructor(){this.f=[1,1,1];this.ziel=[1,1,1];this.an=false;this.t=0}
  async start(){if(this.an||this.start_)return;this.start_=true;try{this.strom=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:320},height:{ideal:240},frameRate:{ideal:10}}});this.v=document.createElement('video');this.v.muted=this.v.playsInline=true;this.v.srcObject=this.strom;await this.v.play();this.x=new OffscreenCanvas(24,18).getContext('2d',{willReadFrequently:true});this.an=true}catch(e){this.stop();throw e}finally{this.start_=false}}
  stop(){this.an=false;this.strom?.getTracks().forEach(t=>t.stop());this.f=[1,1,1];this.ziel=[1,1,1]}
  static faktor(d){
    let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4){r+=d[i];g+=d[i+1];b+=d[i+2];n++}r/=n*255;g/=n*255;b/=n*255;
    // Helligkeit wirkt gedaempft, die Farbe nur halb: sonst faerbt ein bunter Teppich das Gesicht
    const l=.2126*r+.7152*g+.0722*b,h=klemm(Math.pow(Math.max(l,.01)/.42,.6),.4,1.2),m=(r+g+b)/3+.02;
    return[r,g,b].map(v=>h*klemm(Math.pow((v+.02)/m,.5),.82,1.18))}
  schritt(dt){if(!this.an)return this.f;this.t+=dt;if(this.t>.4&&this.v.readyState>1){this.t=0;this.x.drawImage(this.v,0,0,24,18);this.ziel=Zimmer.faktor(this.x.getImageData(0,0,24,18).data)}
    const k=1-Math.exp(-dt/1.2);this.f=this.f.map((v,i)=>v+(this.ziel[i]-v)*k);return this.f}
}
