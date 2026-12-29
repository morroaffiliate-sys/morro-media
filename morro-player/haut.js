import {klemm} from './mathe.js';
// Hautton des Gesichts an die Puppe anpassen. Es wird nur gerechnet, kein Kamerabild gespeichert
const klein=new OffscreenCanvas(8,8).getContext('2d',{willReadFrequently:true});
const mitte=d=>{const q=[[],[],[]];for(let i=0;i<d.length;i+=4)for(let k=0;k<3;k++)q[k].push(d[i+k]/255);return q.map(a=>a.sort((x,y)=>x-y)[a.length>>1])};
const hell=c=>.2126*c[0]+.7152*c[1]+.0722*c[2];
export class Haut{
  constructor(){this.farbe=null;this.von='';this.t=0}
  // Mittlere Hautfarbe auf beiden Wangen im Videobild
  messen(z,M,t,name){
    const j=z.jetzt?.[0],l=z.lein?.[0],g=M.gesicht(t,0);if(!j||!l||!g||g[0]<.6||Math.abs(g[5])>.7)return;
    const c=l.canvas,q=[];for(const s of[-1,1]){const x=(g[1]+s*.42*g[3]-j.t[0])/j.t[2]*c.width,y=(g[2]+.12*g[4]-j.t[1])/j.t[3]*c.height,r=Math.max(2,.13*g[3]/j.t[2]*c.width);if(x<r||y<r||x>c.width-r||y>c.height-r)continue;klein.drawImage(c,x-r,y-r,2*r,2*r,0,0,8,8);q.push(mitte(klein.getImageData(0,0,8,8).data))}
    if(!q.length)return;const f=q.reduce((a,b)=>hell(a)>hell(b)?a:b);if(hell(f)<.08)return;
    this.farbe=this.farbe&&this.von===name?this.farbe.map((v,i)=>v+(f[i]-v)*.4):f;this.von=name}
  // Farbe in der Bildmitte der Brillenkamera: dorthin schaut der Nutzer
  static puppe(video){
    const w=video?.videoWidth,h=video?.videoHeight;if(!w||video.readyState<2)return null;const r=w*.022;klein.drawImage(video,w/2-r,h/2-r,2*r,2*r,0,0,8,8);const f=mitte(klein.getImageData(0,0,8,8).data);return hell(f)>.03?f:null}
  // Wie muss die Haut verstaerkt werden, damit sie zur Puppe passt?
  static ziel(puppe,haut){
    const a=klemm(hell(puppe)/hell(haut),.45,1.7),n=hell(puppe),m=hell(haut);return puppe.map((v,i)=>a*klemm((v/n)/(haut[i]/m),.72,1.4))}
  // Abgenommene Farbe und Regler zusammen
  faktor(O){const g=O.hautton||[1,1,1],s=O.hautregler||[0,0,0],k=[s[0]*.06+s[1]*.022+s[2]*.018,s[0]*.06-s[2]*.02,s[0]*.06-s[1]*.034+s[2]*.004];return g.map((v,i)=>klemm(v*Math.exp(k[i]),.3,2))}
}
