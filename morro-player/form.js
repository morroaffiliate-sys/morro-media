// Welche Bildform hat das Video? typ 0: VR180 (Kugel), 1: Fischauge, 2: normales flaches Video. skala: Winkel ueber die ganze Bildbreite eines Auges
const G=Math.PI/180;
export const FORMEN={vr180:{name:'VR180',typ:0,skala:Math.PI,teile:'lr'},vr180tb:{name:'VR180, Augen übereinander',typ:0,skala:Math.PI,teile:'tb'},fisch190:{name:'Fischauge 190 Grad',typ:1,skala:190*G,teile:'lr'},fisch200:{name:'Fischauge 200 Grad',typ:1,skala:200*G,teile:'lr'},fisch220:{name:'Fischauge 220 Grad',typ:1,skala:220*G,teile:'lr'},flach:{name:'Normales Video',typ:2,skala:60*G,teile:'eins'},flach3d:{name:'3D-Video, nebeneinander',typ:2,skala:60*G,teile:'lr'}};
export function rate(name,b,h){
  const n=name.toUpperCase(),v=b/h;
  if(/VRCA220|FISHEYE220/.test(n))return'fisch220';if(/MKX200|FISHEYE200/.test(n))return'fisch200';if(/FISHEYE|F180|RF52/.test(n))return'fisch190';
  if(v>.92&&v<1.09&&b>=2000)return'vr180tb';if(v>1.9&&v<2.12&&b>=2000)return'vr180';
  if(/_SBS|_LR/.test(n))return'flach3d';return'flach'}
// Rechteck eines Auges im Video. quadratisch: kurze Seite aufgefuellt, damit Gesichter nicht verzerren
export function feld(video,F,a,quadratisch){
  const W=video.videoWidth,H=video.videoHeight,b=F.teile==='lr'?W/2:W,h=F.teile==='tb'?H/2:H,x=F.teile==='lr'?a*b:0,y=F.teile==='tb'?a*h:0;
  if(!quadratisch)return[x,y,b,h,x,y,b,h];const s=Math.max(b,h);return[x+(b-s)/2,y+(h-s)/2,s,s,x,y,b,h]}
// Ausschnitt [x,y,b,h] (0..1) eines Auges auf eine Leinwand, ohne ins andere Auge zu ragen
export function hole(c,video,R,k,zx=0,zy=0,zb=c.canvas.width,zh=c.canvas.height){
  let x0=R[0]+k[0]*R[2],y0=R[1]+k[1]*R[3],x1=x0+k[2]*R[2],y1=y0+k[3]*R[3];const u0=Math.max(x0,R[4]),v0=Math.max(y0,R[5]),u1=Math.min(x1,R[4]+R[6]),v1=Math.min(y1,R[5]+R[7]),f=zb/(x1-x0),g=zh/(y1-y0);
  if(u0>x0+.01||v0>y0+.01||u1<x1-.01||v1<y1-.01){c.fillStyle='#000';c.fillRect(zx,zy,zb,zh)}
  if(u1>u0&&v1>v0)c.drawImage(video,u0,v0,u1-u0,v1-v0,zx+(u0-x0)*f,zy+(v0-y0)*g,(u1-u0)*f,(v1-v0)*g)}

// Blickrichtung eines Bildpunkts (wie im Zeichner) und daraus echte Winkel
export function strahl(F,u,v){const x=u-.5,y=.5-v;if(F.typ<.5){const l=x*F.skala,b=Math.max(-1.57,Math.min(1.57,y*F.skala));return[Math.sin(l)*Math.cos(b),Math.sin(b),-Math.cos(l)*Math.cos(b)]}
  if(F.typ<1.5){const r=Math.hypot(x,y),w=r*F.skala;return[x/Math.max(r,1e-5)*Math.sin(w),y/Math.max(r,1e-5)*Math.sin(w),-Math.cos(w)]}
  const t=2*Math.tan(F.skala/2),l=Math.hypot(x*t,y*t,1);return[x*t/l,y*t/l,-1/l]}
const zwischen=(a,b)=>Math.acos(Math.max(-1,Math.min(1,a[0]*b[0]+a[1]*b[1]+a[2]*b[2])));
// halbe Breite und Hoehe des Gesichts als Winkel
export const halb=(F,m,h)=>[zwischen(strahl(F,m[0]-h[0],m[1]),strahl(F,m[0]+h[0],m[1]))/2,zwischen(strahl(F,m[0],m[1]-h[1]),strahl(F,m[0],m[1]+h[1]))/2];
// Wie stark ist das Bild an dieser Stelle waagerecht gegenueber senkrecht gestreckt?
export const streckung=(F,m)=>{const e=.01,a=halb(F,m,[e,e]);return Math.max(.2,Math.min(1.5,a[0]/Math.max(a[1],1e-6)))};
