const XG='#3ecf8e',XR='#ff4d5e',XW='#e6edf5',XC='#23d3ff',XY='#ffd60a',XB='#3b82f6';
function at(w,n=1){let k=0;for(const [tt,ww] of WD){if(ww.toLowerCase().replace(/[^a-z0-9]/g,'')===w){k++;if(k===n)return tt}}throw new Error('word '+w)}
function XL(cx,cy,r,a=1,glow=XW,rot=0){L('xrp',cx,cy,r,a,glow,rot)}
function nope(cx,cy,s,q){if(q<=0)return;x.save();x.translate(cx,cy);x.strokeStyle=XR;x.lineWidth=16;x.lineCap='round';gl(XR,30);const k=eo(q);const a1=cl(k*2),a2=cl(k*2-1);x.beginPath();x.moveTo(-s,-s);x.lineTo(lerp(-s,s,a1),lerp(-s,s,a1));x.stroke();if(a2>0){x.beginPath();x.moveTo(s,-s);x.lineTo(lerp(s,-s,a2),lerp(-s,s,a2));x.stroke()}x.restore()}
function numBG(n,t,t0,col){const q=p(t,t0,.6);if(q<=0)return;x.save();x.globalAlpha=.11*eo(q);x.font='1000px Anton';x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.translate(CX+Math.sin(t*.7)*14,1000);const s=lerp(1.5,1,eo(q))*(1+.02*Math.sin(t*2));x.scale(s,s);x.fillText(n,0,0);x.restore();}
function heart(cx,cy,s,col,a){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s/100,s/100);gl(col,30);x.fillStyle=col;x.beginPath();x.moveTo(0,30);x.bezierCurveTo(-60,-10,-40,-60,0,-30);x.bezierCurveTo(40,-60,60,-10,0,30);x.fill();x.restore()}
function check(cx,cy,s,col,q){if(q<=0)return;x.save();x.translate(cx,cy);x.scale(s/100,s/100);x.strokeStyle=col;x.lineWidth=16;x.lineCap='round';x.lineJoin='round';gl(col,30);x.beginPath();const k=eo(q);x.moveTo(-45,0);if(k<.4){x.lineTo(lerp(-45,-12,k/.4),lerp(0,32,k/.4))}else{x.lineTo(-12,32);x.lineTo(lerp(-12,50,(k-.4)/.6),lerp(32,-40,(k-.4)/.6))}x.stroke();x.restore()}
function plane(cx,cy,s,col,a,rot){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.scale(s/100,s/100);gl(col,30);x.fillStyle=col;x.beginPath();x.moveTo(60,0);x.lineTo(-50,-40);x.lineTo(-25,0);x.lineTo(-50,40);x.closePath();x.fill();x.restore()}
function chartPts(n,x0,x1,y0,y1,seed,noise=40){const out=[];for(let i=0;i<=n;i++){const u=i/n;out.push([lerp(x0,x1,u),lerp(y0,y1,u)+(i&&i<n?(R(i+seed)-.5)*noise*2:0)])}return out}
function tintSplit(a){if(a<=0)return;x.save();x.globalAlpha=a;let g=x.createLinearGradient(0,0,CX,0);g.addColorStop(0,hexa(XG,.28));g.addColorStop(1,hexa(XG,0));x.fillStyle=g;x.fillRect(-W,-H,W+CX,3*H);g=x.createLinearGradient(CX,0,W,0);g.addColorStop(0,hexa(XR,0));g.addColorStop(1,hexa(XR,.28));x.fillStyle=g;x.fillRect(CX,-H,W*2,3*H);x.restore()}
// bull vs bear face-off
function VS(t,K){bg(t,'#8a8a96');tintSplit(p(t,K.s,.5));
  const bq=eb(p(t,K.bull-.1,.5)),rq=eb(p(t,K.bear-.1,.5));
  if(bq>0){x.save();x.translate(CX-250,720);x.rotate(-.06);x.scale(bq,bq);T('BULL',0,190,XG,1,1,0,0);x.restore()}
  if(rq>0){x.save();x.translate(CX+250,720);x.rotate(.06);x.scale(rq,rq);T('BEAR',0,190,XR,1,1,0,0);x.restore()}
  chroma('VS',710,110,'#fff',p(t,K.bear+.1,.2),1,Math.max(0,6*Math.sin(t*20))*p(t,K.bear+.1,.2));
  const sw=Math.sin(t*2.6);XL(CX+sw*40*p(t,K.bear,.5),1050,lerp(0,170,eb(p(t,K.s,.6))),1,sw>0?XR:XG,sw*.12);
  ring(CX,1050,215,0,1,sw>0?XR:XG,5,.5+.3*Math.abs(sw),30);
  const words=[['100X',XG],['SCAM',XR],['MOON',XG],['DEAD',XR],['$10',XG],['EXIT',XR],['HODL',XG],['RUG',XR]];
  for(let i=0;i<8;i++){const st=K.com-.5+i*.22;const q=p(t,st,1.6);if(q<=0||q>=1)continue;const side=i%2?1:-1;bubbleTxt(words[i][0],CX+side*(180+R(i)*160),lerp(1650,1250,eo(q)),words[i][1],Math.sin(q*Math.PI)*1.2,.9+.2*R(i+3))}
  if(t>K.bear)shock(CX,1050,p(t,K.bear,.7),'#ffffff',520);
  vignette()}
// comment CTA end card
function CTA(t,K){bg(t,XY);
  for(let i=0;i<16;i++){const q=((t-K.s)*.16+R(i+70))%1;x.save();x.globalAlpha=.10*Math.sin(q*Math.PI);x.font='50px Anton';x.fillStyle=XY;x.textAlign='center';x.fillText('TOP10',R(i+11)*W,lerp(1800,200,q));x.restore()}
  slam('COMMENT',400,170,'#fff',t,K.com-.1);
  const ba=p(t,K.com,.35);if(ba>0){const s=eb(cl(ba*1.2));x.save();x.translate(CX,700);x.scale(s,s);card(0,0,820,170,XY,1);
    const n=Math.floor(cl((t-(K.top-.15))/.55)*5);x.font='110px Anton';x.textAlign='center';x.textBaseline='middle';x.fillStyle=XY;gl(XY,26);const sx='TOP10'.slice(0,n);x.fillText(sx,-40,8);const w=x.measureText(sx).width;
    if(Math.floor(t*2.5)%2===0&&t<K.send){x.fillRect(-40+w/2+10,-45,8,95)}
    x.shadowBlur=0;const sp=p(t,K.send,.3);x.fillStyle=sp>0?XY:'#3a3a44';x.beginPath();x.arc(320,0,52,0,7);x.fill();plane(322,0,58,'#121214',1,0);x.restore()}
  const fq=p(t,K.send,.9);if(fq>0&&fq<1){const px=lerp(CX+320,CX+600,ei(fq)),py=lerp(700,250,ei(fq));plane(px,py,80,XY,1-fq*fq,-.6);burst(CX+320,700,fq,XY,18,260)}
  for(let i=0;i<10;i++){const r_=Math.floor(i/5),c_=i%5;const cx_=CX-380+c_*190,cy_=1090+r_*200;const q=eb(p(t,K.ten-.25+i*.07,.45));const pul=1+.12*Math.max(0,Math.sin((t-K.coins)*5-i*.7))*p(t,K.coins,.3);
    if(q>0)coinTxt('?',cx_,cy_+Math.sin(t*2.4+i)*8,78*q*pul,XY,1,Math.sin(t*1.5+i)*.08,'#121214')}
  const hq=eb(p(t,K.cycle-.4,.5));if(hq>0){x.save();x.globalAlpha=p(t,K.cycle-.4,.2);x.translate(CX,1500);x.scale(hq,hq);T('@MORRO_CRYPTO',0,78,XY,1,1,0,CX-CX);x.restore()}
  vignette()}
function cube(cx,cy,s,col,a=1,fill=.12){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);const h=s/2;x.strokeStyle=col;x.lineWidth=5;x.lineJoin='round';gl(col,28);x.fillStyle=hexa(col,fill);x.beginPath();x.moveTo(0,-h);x.lineTo(h*.9,-h*.5);x.lineTo(h*.9,h*.5);x.lineTo(0,h);x.lineTo(-h*.9,h*.5);x.lineTo(-h*.9,-h*.5);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(-h*.9,-h*.5);x.lineTo(0,0);x.lineTo(h*.9,-h*.5);x.moveTo(0,0);x.lineTo(0,h);x.globalAlpha=cl(a)*.5;x.stroke();x.restore()}
// person at laptop (like rug video villain, but neutral, colored by screen light)
function person(cx,cy,s,a=1,t=0,col='#3ecf8e',look=[0,-1],seed=0){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s,s);
  const fl=.88+.12*Math.sin(t*19+seed*5)*Math.sin(t*6+seed);
  const g=x.createRadialGradient(0,30,10,0,30,320);g.addColorStop(0,hexa(col,.45*fl));g.addColorStop(1,hexa(col,0));x.fillStyle=g;x.fillRect(-340,-320,680,660);
  x.lineJoin='round';x.fillStyle='#0b0b0f';x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=26;
  x.beginPath();x.moveTo(-128,160);x.lineTo(-128,70);x.quadraticCurveTo(-128,-6,0,-6);x.quadraticCurveTo(128,-6,128,70);x.lineTo(128,160);x.closePath();x.fill();x.stroke();
  x.beginPath();x.arc(0,-76,64,0,7);x.fill();x.stroke();
  // hood/cap brim hint
  x.beginPath();x.arc(0,-82,66,Math.PI*1.05,Math.PI*1.95);x.lineWidth=6;x.stroke();
  const bl=Math.sin(t*1.7+seed*3)>.985?.12:1;x.shadowColor=col;x.shadowBlur=24;x.fillStyle=col;
  for(const sg of[-1,1]){x.beginPath();x.ellipse(sg*23+look[0]*5,-70+look[1]*4,10,7*bl,0,0,7);x.fill()}
  x.fillStyle='#ffffff';x.shadowBlur=0;for(const sg of[-1,1]){x.beginPath();x.arc(sg*23+look[0]*7,-71+look[1]*5,3*bl,0,7);x.fill()}
  x.strokeStyle=col;x.lineWidth=5;x.lineCap='round';x.shadowBlur=10;x.beginPath();x.moveTo(-20,-44);x.quadraticCurveTo(4,-34,24,-48);x.stroke();
  x.shadowBlur=0;for(const sg of[-1,1]){const by=Math.sin(t*(sg>0?9:7)+sg*1.7+seed)*3;x.fillStyle='#0b0b0f';x.strokeStyle=col;x.lineWidth=3;x.beginPath();x.ellipse(sg*92,150+by,26,15,0,0,7);x.fill();x.stroke()}
  x.fillStyle='#17171d';x.strokeStyle='#44444f';x.lineWidth=3;x.beginPath();x.moveTo(-158,166);x.lineTo(-138,34);x.lineTo(138,34);x.lineTo(158,166);x.closePath();x.fill();x.stroke();
  x.globalCompositeOperation='lighter';const g2=x.createLinearGradient(0,40,0,-170);g2.addColorStop(0,hexa(col,.45*fl));g2.addColorStop(1,hexa(col,0));x.fillStyle=g2;x.beginPath();x.moveTo(-138,36);x.lineTo(-175,-170);x.lineTo(175,-170);x.lineTo(138,36);x.closePath();x.fill();x.globalCompositeOperation='source-over';
  x.fillStyle=hexa(col,.85*fl);x.shadowColor=col;x.shadowBlur=16;x.beginPath();x.arc(0,98,14,0,7);x.fill();x.shadowBlur=0;
  x.fillStyle='#2a2a33';x.beginPath();x.roundRect(-184,164,368,16,6);x.fill();x.restore()}
// hologram screen floating above laptop
function holo(cx,cy,w,h,col,a,t){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.strokeStyle=col;x.lineWidth=4;gl(col,30);x.fillStyle=hexa(col,.08);x.beginPath();x.roundRect(-w/2,-h/2,w,h,22);x.fill();x.stroke();
  x.shadowBlur=0;x.globalAlpha=cl(a)*.25;x.fillStyle=col;for(let yy=-h/2+((t*60)%14);yy<h/2;yy+=14)x.fillRect(-w/2+6,yy,w-12,2);x.restore()}
