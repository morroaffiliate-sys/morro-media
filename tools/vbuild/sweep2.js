const A={stop:at('stop'),target:at('target'),see:at('see'),low:at('low'),buy:at('buy'),put:at('put'),below:at('below'),so:at('so'),everyone:at('everyone'),creates:at('creates'),pool:at('pool'),big:at('big'),fill:at('fill'),large:at('large'),price:at('price'),dips:at('dips'),triggers:at('triggers'),shoots:at('shoots'),this_:at('this'),liq:at('liquidity'),sweep:at('sweep'),but:at('but'),careful:at('careful'),not:at('not'),wait:at('wait'),reclaim:at('reclaim'),close:at('close'),if_:at('if'),stays:at('stays'),down:at('down'),patience:at('patience'),pays:at('pays'),first:at('first'),did:at('did'),tell:at('tell'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.4,16],[A.target,18],[A.pool,10],[A.triggers,22],[A.shoots,14],[A.down,12]];
const LOWY=1080;
const CH=[[60,640],[160,760],[240,700],[340,900],[420,840],[520,LOWY],[600,960],[700,880],[800,980],[860,920]];
function whale(cx,cy,s,col,a,t){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s,s);gl(col,34);x.fillStyle='#0f1a26';x.strokeStyle=col;x.lineWidth=7;x.beginPath();x.moveTo(-200,0);x.quadraticCurveTo(-150,-120,40,-100);x.quadraticCurveTo(180,-80,200,10);x.quadraticCurveTo(150,90,0,80);x.quadraticCurveTo(-120,75,-200,0);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(-200,0);x.lineTo(-290,-70+Math.sin(t*4)*15);x.lineTo(-270,10);x.lineTo(-290,80+Math.sin(t*4)*15);x.closePath();x.fill();x.stroke();dot(120,-30,10,col);x.restore()}
function W1(t){bg(t,XR);candlesBG(t,.12);const q=eo(p(t,.1,.6));level(1100,XR,'STOP LOSS',q,t);
  const lk=eio(p(t,.3,A.target-.2));icon('target',lerp(-100,CX,lk),lerp(500,1100,lk),lerp(300,160,lk)*(1+.06*Math.sin(t*10)),XR,1);whale(CX,560,1.1*eb(p(t,A.their-.3,.5)),'#23d3ff',1,t);
  if(t>A.target){shock(CX,1100,p(t,A.target,.6),XR,500);flashW(p(t,A.target,.3),XR,.5)}vignette()}
A.their=at('their');
function chartBase(t,k,a=1){lineChart(CH,'#fff',k,a,12,false)}
function W2(t){bg(t,'#8a8a96');const k=eio(p(t,A.see-.3,1.2));chartBase(t,k);if(k>.6){ring(520,LOWY,40,0,1,YL,6,p(k,.6,.2),20);T('LOW',LOWY+90,64,YL,p(k,.6,.3),1,0,520)}
  const bq=eb(p(t,A.buy-.2,.4));if(bq>0){x.save();x.translate(860,920);x.scale(bq,bq);x.fillStyle=XG;gl(XG,24);x.beginPath();x.moveTo(0,-50);x.lineTo(40,10);x.lineTo(-40,10);x.closePath();x.fill();x.restore();T('BUY',840,60,XG,bq,1,0,860)}
  level(1150,XR,'SL',eo(p(t,A.below-.3,.5)),t,420,1040,56);vignette()}
function W3(t){bg(t,XR);chartBase(t,1,.6);level(1150,XR,'',1,t,420,1040);
  for(let i=0;i<40;i++){const q=eb(p(t,A.everyone-.4+i*.035,.3));if(q<=0)continue;const px=440+(i%20)*30+R(i)*10,py=1180+Math.floor(i/20)*40+R(i+3)*16;dot(px,py,10*q,XR,1,20)}
  const pq=eo(p(t,A.pool-.3,.6));if(pq>0){x.save();x.globalAlpha=pq*.35;const g=x.createRadialGradient(730,1210,10,730,1210,360);g.addColorStop(0,XR);g.addColorStop(1,hexa(XR,0));x.fillStyle=g;x.fillRect(370,1000,720,420);x.restore();T('SELL ORDERS',1420,80,XR,pq)}
  slam('POOL',420,200,XR,t,A.pool-.2);vignette()}
function W4(t){bg(t,'#23d3ff');chartBase(t,1,.4);for(let i=0;i<40;i++){const u=eio(p(t,A.fill-.3+i*.02,.8));const sx=440+(i%20)*30,sy=1180+Math.floor(i/20)*40;dot(lerp(sx,CX,u),lerp(sy,700,u),10*(1-u*.5),XR,1-p(u,.9,.1),20)}
  whale(CX,700,1.3*eb(p(t,A.big-.3,.5))*(1+.05*Math.sin(t*4)),'#23d3ff',1,t);const lq=eb(p(t,A.large-.2,.4));if(lq>0)pricetag(CX,480,'BIG BUY',XG,lq,1);vignette()}
function W5(t){bg(t,YL);const k=eio(p(t,A.dips-.3,.7));const up=eio(p(t,A.shoots-.2,.8));
  lineChart(CH.slice(0,7),'#fff',1,.5,10,false);level(1150,XR,'',1-p(t,A.triggers+.3,.5),t,420,1040);
  const wy=lerp(960,1260,k)-up*(1260-760);const wx=lerp(620,700,k)+up*80;line(620,960,700,1260,YL,10,k>0?1:0);if(up>0)line(700,1260,780,760,YL,12,1);dot(up>0?780-(1-up)*80:wx,up>0?lerp(1260,760,up):wy,14,YL);
  if(t>A.triggers-.1){for(let i=0;i<14;i++){const px=440+i*42,py=1190;burst(px,py,p(t,A.triggers-.1+i*.03,.5),XR,6,90)}flashW(p(t,A.triggers,.25),XR,.4)}
  if(up>.9)arrows(t,XG,-1,3,.6,1400,.4);vignette()}
function W6(t){bg(t,YL);rays(CX,960,t,YL,.3);lineChart(CH.slice(0,7).concat([[700,1260],[780,760],[900,680]]),'#fff',1,.8,12,false);ring(700,1260,60+((t*1.3)%1)*80,0,1,YL,6,1-((t*1.3)%1),24);
  slam('LIQUIDITY SWEEP',420,140,YL,t,A.liq-.2);vignette()}
function W7(t){const s=p(t,A.if_-.3,.3);bg(t,s>0?XR:XG);lineChart(CH.slice(0,6),'#fff',1,.5,10,false);level(LOWY,YL,'',1,t,300,1040);
  if(s<1){const k=eio(p(t,A.wait-.3,1.2));x.save();x.globalAlpha=1-s;candles(candleArr(6,51,0,i=>-.6+i*1.5,.4),620,60,v=>LOWY+60-v*60,k,1,.6);x.restore();if(t>A.close)check(950,760,80,XG,p(t,A.close,.4)*(1-s));if(t<A.wait-.2)T('NOT EVERY BREAK',420,110,'#fff',p(t,A.not-.2,.3)*(1-s))}
  if(s>0){const k=eio(p(t,A.stays-.3,1.1));lineChart([[520,LOWY],[640,1180],[720,1140],[840,1320],[960,1460]],XR,k,1,14,true);nope(950,760,80,p(t,A.down-.2,.4))}
  slam(s>0?'STAYS BELOW':'RECLAIM',420,140,s>0?XR:XG,t,s>0?A.if_-.2:A.wait-.2);vignette()}
function W8(t){bg(t,XG);const q=eb(p(t,A.patience-.3,.5));ic('clock',CX,900,320*q,'#fff',1,Math.sin(t*2)*.1);ring(CX,900,230,t*.5,1,XG,8,q,30);check(CX+230,700,70,XG,p(t,A.pays,.4));slam('PATIENCE',420,180,XG,t,A.patience-.2);vignette()}
function W9(t){versus(t,{l:A.did,r:A.did+.45,com:A.tell},XR,XG,'SWEPT','NOT YET',(cx,cy,tt)=>{lineChart([[cx-150,cy-60],[cx-50,cy+20],[cx,cy+140],[cx+60,cy-40],[cx+150,cy-120]],XR,1,1,12,false)},(cx,cy,tt)=>{icon('shield',cx,cy,260,XG,1)})}
function W10(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'whip',2:'push',3:'zoom',4:'flash',5:'soft',6:'whip',7:'zoom',8:'soft'};
const SCN=[[0,A.see-.4,W1],[A.see-.4,A.so-.3,W2],[A.so-.3,A.big-.3,W3],[A.big-.3,A.price-.3,W4],[A.price-.3,A.this_-.3,W5],[A.this_-.3,A.but-.3,W6],[A.but-.3,A.patience-.35,W7],[A.patience-.35,A.did-.35,W8],[A.did-.35,A.fol-.3,W9],[A.fol-.3,99,W10]];
