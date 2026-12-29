// Erkennt im Kamerabild die herausgestreckte Zunge. Verglichen wird mit der Hautfarbe derselben Person, nichts wird gespeichert
import {zunge as mundbild} from './mundbild.js';
const HAUT=[205,425,50,280,199,2],B=36,H=24,klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(x,a,b)=>{x=klemm((x-a)/(b-a));return x*x*(3-2*x)};
let g=null;const flaeche=()=>{if(g)return g;let c;try{c=new OffscreenCanvas(B,H+4)}catch{c=document.createElement('canvas');c.width=B;c.height=H+4}return g=c.getContext('2d',{willReadFrequently:true})};
// Streifen von der Oberlippe bis unter die Unterlippe, aufgerichtet und auf die Mundbreite bezogen
export function messen(bild,L,w,h){
  const X=i=>L[i].x*w,Y=i=>L[i].y*h,ho=Math.hypot(X(10)-X(152),Y(10)-Y(152))||1,gap=Math.hypot(X(13)-X(14),Y(13)-Y(14))/ho,ex=X(291)-X(61),ey=Y(291)-Y(61),br=Math.hypot(ex,ey);if(br<10)return null;
  if(gap<.05)return{gap,seite:0,wert:0};
  const c=flaeche(),ox=X(13),oy=Y(13);let D=null;const legen=(dx,dy)=>{const det=ex*dy-ey*dx;if(Math.abs(det)<1)return false;
  const sx=B/.9,sy=H/1.2;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,B,H+4);c.save();c.beginPath();c.rect(0,0,B,H);c.clip();
  c.setTransform(dy/det*sx,-ey/det*sy,-dx/det*sx,ex/det*sy,(.45-(dy*ox-dx*oy)/det)*sx,(ey*ox-ex*oy)/det*sy);c.drawImage(bild,0,0,w,h);c.restore();c.setTransform(1,0,0,1,0,0);return true};if(!legen(X(14)-X(13),Y(14)-Y(13)))return null;
  const r=Math.max(1,br/40);HAUT.forEach((i,n)=>c.drawImage(bild,klemm(X(i)-r,0,w-2*r),klemm(Y(i)-r,0,h-2*r),2*r,2*r,n*4,H,4,4));D=c.getImageData(0,0,B,H+4).data;const med=a=>a.sort((p,q)=>p-q)[a.length>>1];
  const hf=[0,1,2].map(q=>med(HAUT.map((_,n)=>{let s=0;for(let y=1;y<3;y++)for(let x=1;x<3;x++)s+=D[((H+y)*B+n*4+x)*4+q];return s/4+1}))),hl=hf[0]*.3+hf[1]*.59+hf[2]*.11,hrg=Math.log(hf[0]/hf[1]),hbg=Math.log(hf[2]/hf[1]);
  const T=[];let z=0,dunkel=0,n=0;for(let y=0;y<H;y++){const v=(y+.5)/H*1.2;if(v>1)break;const p=[[],[],[]];for(let x=11;x<25;x++)for(let q=0;q<3;q++)p[q].push(D[(y*B+x)*4+q]+1);const[a,b,e]=p.map(med),hell=(a*.3+b*.59+e*.11)/hl,rg=Math.log(a/b)-hrg,bg=Math.log(e/b)-hbg;n++;if(hell>.9&&rg<.02&&bg<.05)z++;if(hell<.32)dunkel++;
    if(v>.42&&v<.98)T.push(ss(hell,.46,.62)*(1-ss(hell,1.12,1.3))*ss(bg,.03,.075)*(1-ss(rg,.42,.62)))}
  // Farbiges Licht verfälscht den Vergleich, dann lieber nichts melden
  const licht=ss(hrg,.03,.12)*(1-ss(hrg,1.1,1.5)),s=[...T].sort((a,b)=>a-b),m=T.reduce((a,b)=>a+b,0)/T.length;const wert=ss(s[1],.25,.6)*ss(m,.80,.92)*ss(gap,.085,.12)*licht;let seite=0;
  // Richtung: wo liegt die Spitze gegenüber der Mitte der Zunge, gemessen senkrecht zur Mundlinie
  if(wert>.2){const q=((X(14)-ox)*-ey+(Y(14)-oy)*ex)/br/br;if(legen(-ey*q,ex*q)){D=c.getImageData(0,0,B,H).data;const S=(a,e)=>{let k=0,su=0;for(let y=a;y<e;y++)for(let x=0;x<B;x++){const o=(y*B+x)*4,r=D[o]+1,g=D[o+1]+1,b=D[o+2]+1,he=(r*.3+g*.59+b*.11)/hl,bg=Math.log(b/g)-hbg;if(bg>.05&&he>.5&&he<1.15&&Math.log(r/g)-hrg<.6){k++;su+=(x+.5)/B*.9-.45}}return k>3?su/k:null},o=S(6,15),u=S(19,24);if(o!=null&&u!=null)seite=klemm((u-o-.02)/.115,-1,1)}}
  return{gap,seite,zahn:z/n,dunkel:dunkel/n,wert,lang:.72+.28*ss(gap,.11,.19)}}
// Zwei Bilder in Folge reichen zum Einschalten, danach mit Abstand zwischen An und Aus
const Z={an:false,seit:0,v:0,x:0};
export function zunge(bild,L,w,h,t){let m=null;try{m=messen(bild,L,w,h)}catch{}const r=m?m.wert:0;
  if(Z.an?r<.25:r>.5){Z.seit||=t;if(t-Z.seit>=(Z.an?60:30)){Z.an=!Z.an;Z.seit=0}}else Z.seit=0;
  Z.v=Z.an&&m?m.lang||.8:0;const x=Z.an&&m?m.seite:0;Z.x+=(x-Z.x)*.6;return{...mundbild(bild,L,w,h,t),zungeRaus:Z.v,zungeX:Z.x}}
