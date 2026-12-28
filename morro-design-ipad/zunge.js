// Schätzt aus dem Kamerabild, ob die Zunge den offenen Mund füllt. Verglichen wird mit der Hautfarbe derselben Person, nichts wird gespeichert.
const RING=[78,191,80,81,82,13,312,311,310,415,308,324,318,402,317,14,87,178,88,95],HAUT=[205,425,50,280,199,2],B=64,H=48,ss=(x,a,b)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
let g=null;const flaeche=()=>{if(g)return g;let c;try{c=new OffscreenCanvas(B,H+4)}catch{c=document.createElement('canvas');c.width=B;c.height=H+4}return g=c.getContext('2d',{willReadFrequently:true})};
export function messen(bild,L,w,h){
  const X=i=>L[i].x*w,Y=i=>L[i].y*h,gap=Math.hypot(X(13)-X(14),Y(13)-Y(14))/Math.max(1,Math.hypot(X(10)-X(152),Y(10)-Y(152)));if(gap<.035)return null;
  const c=flaeche(),mx=(X(61)+X(291))/2,my=(Y(61)+Y(291))/2,ex=X(291)-X(61),ey=Y(291)-Y(61),b=Math.hypot(ex,ey);if(b<12)return null;const k=B/b,cx=ex/b*k,cy=ey/b*k;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,B,H+4);c.save();c.beginPath();c.rect(0,0,B,H);c.clip();c.setTransform(cx,-cy,cy,cx,B/2-cx*mx-cy*my,H/2+cy*mx-cx*my);c.drawImage(bild,0,0,w,h);c.restore();c.setTransform(1,0,0,1,0,0);
  const r=Math.max(1,b/40);HAUT.forEach((i,n)=>c.drawImage(bild,Math.min(w-2*r,Math.max(0,X(i)-r)),Math.min(h-2*r,Math.max(0,Y(i)-r)),2*r,2*r,n*4,H,4,4));const D=c.getImageData(0,0,B,H+4).data;
  const P=HAUT.map((_,n)=>{const s=[0,0,0];for(let y=1;y<3;y++)for(let x=1;x<3;x++)for(let q=0;q<3;q++)s[q]+=D[((H+y)*B+n*4+x)*4+q]/1020;return s}),med=q=>{const a=P.map(p=>p[q]).sort((x,y)=>x-y);return(a[2]+a[3])/2},R=med(0),G=med(1),Bl=med(2),hs=R*.3+G*.59+Bl*.11+.02,rs=(R-G)/(R+.02);
  const Q=RING.map(i=>{const x=X(i)-mx,y=Y(i)-my;return[(x*ex+y*ey)/b*k+B/2,(-x*ey+y*ex)/b*k+H/2]});let n=0,z=0,d=0,t=0;const zeile=[];
  for(let y=0;y<H;y++){const S=[];for(let i=0;i<Q.length;i++){const a=Q[i],e=Q[(i+1)%Q.length],v=y+.5;if(a[1]<=v!==e[1]<=v)S.push(a[0]+(v-a[1])/(e[1]-a[1])*(e[0]-a[0]))}if(S.length<2)continue;let m=0,mz=0;const x0=Math.max(0,Math.ceil(Math.min(...S))),x1=Math.min(B-1,Math.floor(Math.max(...S))-1);
    for(let x=x0;x<=x1;x++){const o=(y*B+x)*4,a=D[o]/255,e=D[o+1]/255,rel=(a*.3+e*.59+D[o+2]/255*.11)/hs,rot=(a-e)/(a+.02),ist=rel>.36&&rel*hs<Math.max(1.15*hs,.60)&&rot>rs+.03&&rot<.75;n++;if(ist)z++;if(rel<.30)d++;if(rel>.45&&rot<=rs)t++;if(x>=24&&x<40){m++;if(ist)mz++}}if(m)zeile.push([m,mz])}
  if(n<20||zeile.length<4)return null;zeile.shift();zeile.pop();const mitte=zeile.reduce((s,a)=>s+a[1],0)/zeile.reduce((s,a)=>s+a[0],0),o=zeile.slice(0,Math.max(1,zeile.length>>1)),oben=o.reduce((s,a)=>s+a[1]/a[0],0)/o.length;return{gap,mitte,oben,dunkel:d/n,zahn:t/n}}
export const wert=m=>m?ss(m.mitte,.60,.74)*ss(m.oben,.36,.52)*ss(m.gap,.035,.055)*(1-ss(m.dunkel,.26,.40)):0;
// Erst nach 120 ms gilt sie als sichtbar, danach mit Abstand zwischen An und Aus
const Z={an:false,seit:0,v:0};
export function zunge(bild,L,w,h,t){let m=null;try{m=messen(bild,L,w,h)}catch{}const r=wert(m);if(Z.an?r<.25:r>.55){Z.seit||=t;if(t-Z.seit>=(Z.an?90:120)){Z.an=!Z.an;Z.seit=0}}else Z.seit=0;
  const ziel=Z.an?Math.max(.6,r):0;Z.v+=(ziel-Z.v)*.6;if(Z.v<.02&&!ziel)Z.v=0;const oben=m?ss(m.zahn,.15,.21):0;return{zunge:Z.v*(1-oben),zungeInnen:Z.v*oben,...(m?{dunkel:m.dunkel,zahn:m.zahn}:{})}}
