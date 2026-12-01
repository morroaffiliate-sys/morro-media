// ---------- LIQUID toolkit
const GS=3,GW=360,GH=640;const GC=document.createElement('canvas');GC.width=GW;GC.height=GH;const gx=GC.getContext('2d');
const GC2=document.createElement('canvas');GC2.width=GW;GC2.height=GH;const g2=GC2.getContext('2d');let GB=[];
function gooBegin(){GB=[]}
function blob(px,py,r){if(r<=0)return;const m=x.getTransform();GB.push([(m.a*px+m.c*py+m.e)/GS,(m.b*px+m.d*py+m.f)/GS,r*Math.hypot(m.a,m.b)/GS])}
function gooEnd(col,a=1,glow=1){if(!GB.length||a<=0)return;
  gx.setTransform(1,0,0,1,0,0);gx.fillStyle='#000';gx.fillRect(0,0,GW,GH);gx.fillStyle='#fff';
  for(const[bx,by,br]of GB){gx.beginPath();gx.arc(bx,by,br,0,7);gx.fill()}
  g2.setTransform(1,0,0,1,0,0);g2.globalCompositeOperation='source-over';g2.filter='none';g2.fillStyle='#000';g2.fillRect(0,0,GW,GH);
  g2.filter='blur(4px) contrast(22)';g2.drawImage(GC,0,0);g2.filter='none';
  // specular highlight: shifted mask, subtract
  g2.globalCompositeOperation='multiply';const gr=g2.createLinearGradient(0,0,0,GH);gr.addColorStop(0,col);gr.addColorStop(1,col);g2.fillStyle=gr;g2.fillRect(0,0,GW,GH);g2.globalCompositeOperation='source-over';
  x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='screen';
  x.globalAlpha=cl(a)*.55*glow;x.filter='blur(16px)';x.drawImage(GC2,0,0,W,H);x.filter='none';
  x.globalAlpha=cl(a);x.drawImage(GC2,0,0,W,H);
  // inner shine
  x.globalAlpha=cl(a)*.35;x.filter='blur(3px)';x.globalCompositeOperation='lighter';
  gx.globalCompositeOperation='destination-out';gx.setTransform(1,0,0,1,0,0);for(const[bx,by,br]of GB){gx.beginPath();gx.arc(bx+br*.25,by+br*.3,br*.95,0,7);gx.fill()}gx.globalCompositeOperation='source-over';
  x.drawImage(GC,0,0,W,H);x.filter='none';x.restore()}
// ambient lava drift in the background
function liquidAmb(t,col,a=1){gooBegin();for(let i=0;i<6;i++){const ph=R(i+40)*6.28,sp=.18+R(i+41)*.22;blob(CX+Math.sin(t*sp+ph)*420,1000+Math.cos(t*sp*.8+ph*1.3)*780,90+R(i+42)*90+Math.sin(t*1.3+i)*14)}gooEnd(hexa(col,1),.10*a,.6)}
// wave helper
function wv(xx,t,amp,seed=0){return Math.sin(xx*.018+t*4.2+seed)*amp+Math.sin(xx*.043-t*3.1+seed*2)*amp*.45}
// vertical liquid column (bottom anchored) with wavy surface + bubbles
function lbarV(x0,yb,w,h,col,t,a=1,seed=0,gw=30){if(a<=0||h<=1)return;const amp=Math.min(9,h*.12);x.save();x.globalAlpha=cl(a);
  x.beginPath();x.moveTo(x0,yb);for(let xx=0;xx<=w;xx+=4)x.lineTo(x0+xx,yb-h+wv(x0+xx,t,amp,seed));x.lineTo(x0+w,yb);x.closePath();
  const g=x.createLinearGradient(0,yb-h,0,yb);g.addColorStop(0,col);g.addColorStop(1,hexa(col,.35));x.fillStyle=g;gl(col,gw);x.fill();x.shadowBlur=0;
  x.save();x.clip();for(let i=0;i<5;i++){const q=((t*.5+R(i+seed*7))%1);x.globalAlpha=cl(a)*.55*(1-q);x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(x0+w*(.15+.7*R(i+seed*3+1))+Math.sin(t*5+i)*4,yb-q*h,3+R(i)*5,0,7);x.stroke()}x.restore();
  x.globalAlpha=cl(a)*.8;x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=3;x.beginPath();for(let xx=0;xx<=w;xx+=4){const yy=yb-h+wv(x0+xx,t,amp,seed)+2;xx?x.lineTo(x0+xx,yy):x.moveTo(x0+xx,yy)}x.stroke();x.restore()}
// horizontal liquid bar (left anchored) with wavy front edge
function lbarH(x0,yc,w,hh,col,t,a=1,seed=0){if(a<=0||w<=1)return;x.save();x.globalAlpha=cl(a);const amp=12;
  x.beginPath();x.moveTo(x0+18,yc-hh/2);for(let yy=0;yy<=hh;yy+=4)x.lineTo(x0+w+Math.sin(yy*.06+t*6+seed)*amp*Math.sin(yy/hh*Math.PI),yc-hh/2+yy);x.lineTo(x0+18,yc+hh/2);x.arcTo(x0,yc+hh/2,x0,yc,18);x.arcTo(x0,yc-hh/2,x0+18,yc-hh/2,18);x.closePath();
  const g=x.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,hexa(col,.45));g.addColorStop(1,col);x.fillStyle=g;gl(col,40);x.fill();x.shadowBlur=0;
  x.save();x.clip();for(let i=0;i<7;i++){const q=((t*.7+R(i+seed))%1);x.globalAlpha=cl(a)*.5*(1-q);x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(x0+q*w,yc+(R(i+5)-.5)*hh*.7,3+R(i+2)*5,0,7);x.stroke()}x.restore();x.restore()}
// water ripples (flattened rings)
function ripple(cx,cy,q,col,maxr=520,flat=.32){if(q<=0||q>=1)return;x.save();for(let k=0;k<3;k++){const qq=cl(q*1.3-k*.15);if(qq<=0||qq>=1)continue;x.globalAlpha=(1-qq)*.8;x.strokeStyle=col;x.lineWidth=lerp(10,2,qq);gl(col,24);x.beginPath();x.ellipse(cx,cy,eo(qq)*maxr,eo(qq)*maxr*flat,0,0,7);x.stroke()}x.restore()}
// splash: droplets thrown up with gravity
function splash(cx,cy,q,col,n=16,spd=1,sz=12){if(q<=0||q>=1)return;x.save();for(let i=0;i<n;i++){const ang=-Math.PI/2+(R(i+60)-.5)*2.2,v=(520+R(i+61)*520)*spd;const tt=q*1.1;const px=cx+Math.cos(ang)*v*tt,py=cy+Math.sin(ang)*v*tt+1500*tt*tt;const s=sz*(.5+R(i+62))*(1-q*.6);x.globalAlpha=1-q;x.fillStyle=col;gl(col,18);x.beginPath();x.ellipse(px,py,s*.8,s*1.15,Math.atan2(Math.sin(ang)*v+3000*tt,Math.cos(ang)*v)-Math.PI/2,0,7);x.fill()}x.restore()}
// falling drip from a point
function drip(cx,cy,t,col,a=1,len=380,seed=0){for(let k=0;k<2;k++){const q=((t*.6+R(seed+k*3))%1);const yy=cy+eo(q)*0+q*q*len;x.save();x.globalAlpha=cl(a)*(1-q);x.fillStyle=col;gl(col,16);x.beginPath();x.ellipse(cx,yy,9,13,0,0,7);x.fill();x.restore()}}
