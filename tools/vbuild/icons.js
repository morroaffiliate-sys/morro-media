const ZS=.95,DY=222;
// ---------- extra icons (shared)
const ROUND=new Set(['hype','okx','paxg','xaut','link','bybit','kraken']);
function logoR(k,cx,cy,r,a=1,glow=BT,rot=0){if(a<=0||r<=0||!IM[k])return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.shadowColor=glow;x.shadowBlur=40;x.beginPath();x.arc(0,0,r,0,7);x.fillStyle='#000';x.fill();x.shadowBlur=0;x.clip();x.drawImage(IM[k],-r*1.02,-r*1.02,2.04*r,2.04*r);x.restore()}
function L(k,cx,cy,r,a=1,glow=BT,rot=0){(ROUND.has(k)?logoR:logo)(k,cx,cy,r,a,glow,rot)}
function gl(col,b=26){x.shadowColor=col;x.shadowBlur=b}
function ic(name,cx,cy,s,col,a=1,rot=0){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.scale(s/100,s/100);x.strokeStyle=col;x.fillStyle=col;x.lineWidth=7;x.lineCap='round';x.lineJoin='round';gl(col,24);x.beginPath();
  switch(name){
  case 'house':x.moveTo(-50,0);x.lineTo(0,-45);x.lineTo(50,0);x.moveTo(-38,-8);x.lineTo(-38,45);x.lineTo(38,45);x.lineTo(38,-8);x.moveTo(-12,45);x.lineTo(-12,18);x.lineTo(12,18);x.lineTo(12,45);x.stroke();break;
  case 'bank':x.moveTo(-52,-18);x.lineTo(0,-50);x.lineTo(52,-18);x.closePath();for(const xx of[-36,-12,12,36]){x.moveTo(xx,-10);x.lineTo(xx,32)}x.moveTo(-55,42);x.lineTo(55,42);x.stroke();break;
  case 'doc':x.moveTo(-36,-50);x.lineTo(20,-50);x.lineTo(40,-30);x.lineTo(40,50);x.lineTo(-36,50);x.closePath();for(let i=0;i<4;i++){x.moveTo(-22,-20+i*18);x.lineTo(26,-20+i*18)}x.stroke();break;
  case 'stock':x.moveTo(-50,45);x.lineTo(50,45);x.moveTo(-40,25);x.lineTo(-12,-2);x.lineTo(8,12);x.lineTo(44,-36);x.moveTo(26,-36);x.lineTo(44,-36);x.lineTo(44,-18);x.stroke();break;
  case 'lock':x.roundRect(-36,-6,72,56,10);x.moveTo(-22,-6);x.arc(0,-20,22,Math.PI,0);x.lineTo(22,-6);x.stroke();break;
  case 'unlock':x.roundRect(-36,-6,72,56,10);x.moveTo(-22,-6);x.lineTo(-22,-22);x.arc(0,-22,22,Math.PI,-0.2);x.stroke();break;
  case 'mask':x.moveTo(-55,-15);x.quadraticCurveTo(0,-40,55,-15);x.quadraticCurveTo(50,25,15,22);x.quadraticCurveTo(0,8,-15,22);x.quadraticCurveTo(-50,25,-55,-15);x.stroke();x.beginPath();x.ellipse(-24,-2,12,7,0,0,7);x.ellipse(24,-2,12,7,0,0,7);x.fillStyle='#121214';x.fill();break;
  case 'rocket':x.moveTo(0,-55);x.quadraticCurveTo(28,-25,22,25);x.lineTo(-22,25);x.quadraticCurveTo(-28,-25,0,-55);x.moveTo(-22,10);x.lineTo(-40,35);x.lineTo(-20,30);x.moveTo(22,10);x.lineTo(40,35);x.lineTo(20,30);x.stroke();x.beginPath();x.arc(0,-12,9,0,7);x.stroke();break;
  case 'flag':x.moveTo(-30,55);x.lineTo(-30,-50);x.stroke();x.beginPath();x.moveTo(-30,-50);x.quadraticCurveTo(0,-62,15,-45);x.quadraticCurveTo(30,-30,50,-42);x.lineTo(50,0);x.quadraticCurveTo(30,12,15,-3);x.quadraticCurveTo(0,-18,-30,-8);x.closePath();x.fill();break;
  case 'clock':x.arc(0,0,48,0,7);x.moveTo(0,0);x.lineTo(0,-30);x.moveTo(0,0);x.lineTo(22,10);x.stroke();break;
  case 'globe':x.arc(0,0,48,0,7);x.moveTo(-48,0);x.lineTo(48,0);x.ellipse(0,0,20,48,0,0,7);x.stroke();break;
  case 'wallet':x.roundRect(-50,-34,100,72,12);x.moveTo(20,-6);x.lineTo(50,-6);x.lineTo(50,16);x.lineTo(20,16);x.closePath();x.stroke();break;
  case 'chute':x.arc(0,-20,50,Math.PI,0);x.moveTo(-50,-20);x.lineTo(-14,30);x.moveTo(50,-20);x.lineTo(14,30);x.moveTo(-17,-20);x.lineTo(-8,30);x.moveTo(17,-20);x.lineTo(8,30);x.stroke();x.beginPath();x.rect(-16,30,32,26);x.fill();break;
  case 'brief':x.roundRect(-45,-25,90,65,8);x.moveTo(-18,-25);x.lineTo(-18,-40);x.lineTo(18,-40);x.lineTo(18,-25);x.stroke();break;
  case 'hood':x.moveTo(-40,50);x.quadraticCurveTo(-48,-10,0,-50);x.quadraticCurveTo(48,-10,40,50);x.stroke();x.beginPath();x.ellipse(0,8,24,30,0,0,7);x.fillStyle='#0c0c0e';x.fill();x.fillStyle=col;x.beginPath();x.arc(-9,4,4,0,7);x.arc(9,4,4,0,7);x.fill();break;
  case 'user':x.arc(0,-18,16,0,7);x.moveTo(-30,35);x.quadraticCurveTo(0,-5,30,35);x.stroke();break;
  case 'skull':x.arc(0,-10,38,Math.PI*0.8,Math.PI*2.2);x.lineTo(20,40);x.lineTo(-20,40);x.closePath();x.stroke();x.beginPath();x.arc(-14,-8,9,0,7);x.arc(14,-8,9,0,7);x.fill();break;
  case 'bubble':x.roundRect(-60,-34,120,62,18);x.moveTo(-20,28);x.lineTo(-34,48);x.lineTo(-2,28);x.stroke();break;
  case 'sun':x.arc(0,0,22,0,7);for(let i=0;i<8;i++){const a=i*Math.PI/4;x.moveTo(Math.cos(a)*32,Math.sin(a)*32);x.lineTo(Math.cos(a)*46,Math.sin(a)*46)}x.stroke();break;
  case 'moon':x.arc(0,0,40,.6,Math.PI*2-.6);x.arc(22,0,30,Math.PI*2-.9,.9,true);x.stroke();break;
  case 'bolt':x.moveTo(10,-55);x.lineTo(-25,5);x.lineTo(2,5);x.lineTo(-10,55);x.lineTo(28,-10);x.lineTo(0,-10);x.closePath();x.fill();break;
  case 'x':x.moveTo(-40,-40);x.lineTo(40,40);x.moveTo(40,-40);x.lineTo(-40,40);x.stroke();break;
  case 'cube':x.moveTo(0,-45);x.lineTo(40,-22);x.lineTo(40,24);x.lineTo(0,46);x.lineTo(-40,24);x.lineTo(-40,-22);x.closePath();x.moveTo(-40,-22);x.lineTo(0,0);x.lineTo(40,-22);x.moveTo(0,0);x.lineTo(0,46);x.stroke();break;
  }
  x.restore()}
function coinTxt(txt_,cx,cy,r,col,a=1,rot=0,fg='#fff'){if(a<=0||r<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);gl(col,40);x.fillStyle=col;x.beginPath();x.arc(0,0,r,0,7);x.fill();x.shadowBlur=0;x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=r*.08;x.beginPath();x.arc(0,0,r*.82,0,7);x.stroke();x.fillStyle=fg;x.font=`${r*.62}px Anton`;x.textAlign='center';x.textBaseline='middle';const w=x.measureText(txt_).width;if(w>r*1.5){x.font=`${r*.62*r*1.5/w}px Anton`}x.fillText(txt_,0,r*.04);x.restore()}
function flagWaveImg(img,cx,cy,w,h,t,a){if(a<=0||!img)return;x.save();x.globalAlpha=cl(a);gl('rgba(120,190,255,.6)',30);const n=60,sw=w/n;for(let i=0;i<n;i++){const ph=i*.16-t*5,dy=Math.sin(ph)*h*.05*(i/n+.2);x.drawImage(img,i*img.width/n,0,img.width/n+1,img.height,cx-w/2+i*sw,cy-h/2+dy,sw+1,h);const sh=Math.cos(ph);x.fillStyle=sh>0?`rgba(255,255,255,${sh*.1})`:`rgba(0,0,0,${-sh*.22})`;x.fillRect(cx-w/2+i*sw,cy-h/2+dy,sw+1,h)}x.restore()}
function bubbleTxt(s,cx,cy,col,a,sc=1){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(sc,sc);x.font='44px Anton';const w=x.measureText(s).width+56;gl(col,24);x.fillStyle='#1b1b22';x.strokeStyle=col;x.lineWidth=4;x.beginPath();x.roundRect(-w/2,-40,w,80,24);x.fill();x.stroke();x.beginPath();x.moveTo(-w/2+30,38);x.lineTo(-w/2+18,66);x.lineTo(-w/2+56,38);x.fill();x.shadowBlur=0;x.fillStyle=col;x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,3);x.restore()}
function lineChart(pts,col,prog,a=1,lw=10,fill=true){if(a<=0||prog<=0)return;const n=Math.max(1,Math.floor((pts.length-1)*prog));const fr=(pts.length-1)*prog-n;x.save();x.globalAlpha=cl(a);x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<=n;i++)x.lineTo(...pts[i]);let hx=pts[n][0],hy=pts[n][1];if(n<pts.length-1){hx=lerp(pts[n][0],pts[n+1][0],fr);hy=lerp(pts[n][1],pts[n+1][1],fr);x.lineTo(hx,hy)}
  x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';gl(col,30);x.stroke();if(fill){x.lineTo(hx,1700);x.lineTo(pts[0][0],1700);x.closePath();const g=x.createLinearGradient(0,600,0,1700);g.addColorStop(0,hexa(col,.25));g.addColorStop(1,hexa(col,0));x.fillStyle=g;x.shadowBlur=0;x.fill()}x.fillStyle='#fff';gl('#fff',20);x.beginPath();x.arc(hx,hy,12,0,7);x.fill();x.restore();return[hx,hy]}
function pie(cx,cy,r,frac,col,a,rest='#2a2a33'){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.fillStyle=rest;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();gl(col,30);x.fillStyle=col;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,r,-Math.PI/2,-Math.PI/2+frac*Math.PI*2);x.closePath();x.fill();x.shadowBlur=0;x.fillStyle='#121214';x.beginPath();x.arc(cx,cy,r*.55,0,7);x.fill();x.restore()}
function END2(t){bg(t,'#ffd60a');
  for(let i=0;i<22;i++){const q=((t*.25+R(i))%1);x.save();x.globalAlpha=.16;x.fillStyle=R(i+2)>.4?'#ffc31f':'#8a8a96';const hh=60+R(i+2)*160;x.fillRect(R(i+5)*W,lerp(H,-200,q),24,hh);x.restore()}
  const lq=eb(p(t,A.follow-.3,.6));if(lq>0){x.save();x.translate(CX,800);x.scale(lq,lq);gl('#ffc31f',40);x.fillStyle='#ffc31f';x.strokeStyle='#ffc31f';x.lineCap='round';x.lineWidth=10;x.beginPath();x.moveTo(0,-170);x.lineTo(0,-120);x.stroke();x.beginPath();x.roundRect(-45,-120,90,230,14);x.fill();x.beginPath();x.moveTo(0,110);x.lineTo(0,170);x.stroke();x.restore();ring(CX,800,260,0,eio(p(t,A.follow-.2,1.0)),'#ffd60a',8,1,30)}
  slam('FOLLOW FOR MORE',1180,100,'#fff',t,A.follow);const pq=eb(p(t,A.follow+.35,.5));x.save();x.globalAlpha=p(t,A.follow+.35,.2);x.translate(CX,1320);x.scale(pq,pq);x.fillStyle='#ffc31f';gl('#ffc31f',30);x.font='76px Anton';x.textAlign='center';x.textBaseline='middle';x.fillText('@MORRO_CRYPTO',0,0);x.restore();vignette()}
