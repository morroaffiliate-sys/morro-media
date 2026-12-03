// helpers for hook-first videos
function flashW(q,col='#fff',max=.85){if(q<=0||q>=1)return;x.save();x.globalAlpha=(1-q)*max;x.fillStyle=col;x.fillRect(-W,-H,3*W,3*H);x.restore()}
function rays(cx,cy,t,col,a,n=18){if(a<=0)return;x.save();x.translate(cx,cy);x.rotate(t*.5);x.globalAlpha=a;for(let i=0;i<n;i++){x.rotate(6.283/n);const g=x.createLinearGradient(0,0,900,0);g.addColorStop(0,hexa(col,.35));g.addColorStop(1,hexa(col,0));x.fillStyle=g;x.beginPath();x.moveTo(0,0);x.lineTo(900,-40);x.lineTo(900,40);x.closePath();x.fill()}x.restore()}
function cracks(cx,cy,q,col='#fff',len=620){if(q<=0)return;const k=eo(cl(q));x.save();x.strokeStyle=col;x.lineCap='round';gl(col,22);for(let i=0;i<11;i++){let a=i/11*6.283+R(i)*.4,px=cx,py=cy;x.lineWidth=7-R(i+2)*3;x.beginPath();x.moveTo(px,py);const L_=len*(.55+R(i+5)*.45);for(let s=1;s<=5;s++){const a2=a+(R(i*7+s)-.5)*.9;px+=Math.cos(a2)*L_/5*k;py+=Math.sin(a2)*L_/5*k;x.lineTo(px,py)}x.stroke()}x.restore()}
function dot(px,py,r,col,a=1,b=16){if(a<=0||r<=0)return;x.save();x.globalAlpha=cl(a);x.fillStyle=col;gl(col,b);x.beginPath();x.arc(px,py,r,0,7);x.fill();x.restore()}
function line(x0,y0,x1,y1,col,lw,a=1,dash=null,off=0){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';gl(col,24);if(dash){x.setLineDash(dash);x.lineDashOffset=off}x.beginPath();x.moveTo(x0,y0);x.lineTo(x1,y1);x.stroke();x.restore()}
function commentBox(t,t0,y){const q=eb(p(t,t0,.5));if(q<=0)return;x.save();x.translate(CX,y);x.scale(q,q);gl('#ffd60a',34);x.fillStyle='#17171d';x.strokeStyle='#ffd60a';x.lineWidth=6;x.beginPath();x.roundRect(-300,-62,600,124,62);x.fill();x.stroke();x.restore();typingDots(CX-190,y,t,p(t,t0+.2,.2));plane(CX+215,y+Math.sin(t*8)*6,52,'#ffd60a',q,-.2);
  for(let i=0;i<3;i++){const u=((t*.9+i*.33)%1);ic('bubble',CX-330+i*330,y-90-u*150,60+i*8,'#ffd60a',Math.sin(u*Math.PI)*.7*q)}}
function versus(t,K,lc,rc,lw,rw,lDraw,rDraw){bg(t,'#8a8a96');
  let g=x.createLinearGradient(0,0,CX,0);g.addColorStop(0,hexa(lc,.34));g.addColorStop(1,hexa(lc,0));x.fillStyle=g;x.fillRect(-W,-H,W+CX,3*H);g=x.createLinearGradient(CX,0,W,0);g.addColorStop(0,hexa(rc,0));g.addColorStop(1,hexa(rc,.34));x.fillStyle=g;x.fillRect(CX,-H,W*2,3*H);
  const sw=Math.sin(t*3);const lq=eb(p(t,K.l-.15,.5)),rq=eb(p(t,K.r-.15,.5));
  if(lq>0){x.save();x.translate(CX-260,880);x.scale(lq*(1+.07*Math.max(0,sw)),lq*(1+.07*Math.max(0,sw)));x.translate(-(CX-260),-880);lDraw(CX-260,880,t);x.restore();slam(lw,1200,96,lc,t,K.l-.1,CX-260)}
  if(rq>0){x.save();x.translate(CX+260,880);x.scale(rq*(1+.07*Math.max(0,-sw)),rq*(1+.07*Math.max(0,-sw)));x.translate(-(CX+260),-880);rDraw(CX+260,880,t);x.restore();slam(rw,1200,96,rc,t,K.r-.1,CX+260)}
  line(CX,620,CX,1300,'#fff',4,.5*p(t,K.l,.3),[26,22],t*80);chroma('VS',700,90,'#fff',p(t,K.r,.2));
  commentBox(t,K.com-.2,1450);vignette()}
