import {lage,dreh,richtung,um,mal,klemm,stufe} from './mathe.js';
// Haelt die Lage des Gesichts immer starr: reine Drehung und Ort, nie Maßstab, Scherung oder Spiegelung. Groesse kommt allein aus O.gross
export function starr(m,weit=50){
  if(!m||m.length!==16)return null;for(let i=0;i<16;i++)if(typeof m[i]!=='number'||!Number.isFinite(m[i]))return null;
  if(Math.hypot(m[12],m[13],m[14])>weit)return null;
  let x=[m[0],m[1],m[2]],y=[m[4],m[5],m[6]];const z0=[m[8],m[9],m[10]],l=v=>Math.hypot(...v),p=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],k=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const lx=l(x);if(lx<1e-3)return null;x=x.map(v=>v/lx);const s=p(x,y);y=y.map((v,i)=>v-s*x[i]);const ly=l(y);if(ly<1e-3)return null;y=y.map(v=>v/ly);
  const z=k(x,y);if(p(z,z0)<=0)return null;
  return Float32Array.of(...x,0,...y,0,...z,0,m[12],m[13],m[14],1)}
// Gespeicherter Versatz zum Marker: nur annehmen, wenn er schon starr war und das Gesicht in Reichweite des Markers sitzt
export function versatzOk(m){
  const s=Array.isArray(m)&&starr(m,1.5);if(!s)return null;for(let i=0;i<11;i++)if(Math.abs(s[i]-m[i])>.01)return null;return[...s]}
// Erstes Aufsetzen: Gesicht aufrecht ueber dem Marker. Es schaut dorthin, wohin der Marker zeigt; liegt der Marker flach, zum Betrachter
export function aufsetzen(t,auge,hoch=.2){
  const n=[t[8],t[9],t[10]],flach=Math.hypot(n[0],n[2])<.5,zu=auge?[auge[0]-t[12],0,auge[2]-t[14]]:n,r=flach?zu:n;
  return lage(dreh(Math.atan2(r[0],r[2]),0),[t[12],t[13]+hoch,t[14]])}
// Feste Drehung: das Gesicht ist nur von vorn gefilmt. Ab 30 Grad seitlich dreht es weich mit, sonst sieht man es platt gedrueckt
const GR=Math.PI/180;
export function gezeigt(a){const g=a/GR;return(g<=30?g:g<=105?30+12*Math.sin((g-30)/75*Math.PI/2):42+138*stufe(105,180,g))*GR}
export function begrenzen(R,d){
  const l=Math.hypot(...d);if(l<1e-4)return R;const q=richtung(um(lage(R,[0,0,0])),d).map(v=>v/l),a=Math.acos(klemm(q[2],-1,1)),w=a-gezeigt(a);if(w<1e-4)return R;
  const s=Math.hypot(q[0],q[1]);if(s<1e-5)return R;const x=-q[1]/s,y=q[0]/s,c=Math.cos(w),e=Math.sin(w),t=1-c;
  return mal(R,[t*x*x+c,t*x*y,-e*y,0,t*x*y,t*y*y+c,e*x,0,e*y,-e*x,c,0,0,0,0,1])}
