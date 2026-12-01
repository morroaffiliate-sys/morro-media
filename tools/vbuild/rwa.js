const A={stocks:.36,bonds:.99,gold:1.71,estate:2.21,moving:3.21,chain:4.06,called:5.11,rwa:7.01,how:8.22,company:9.35,bonds2:12.14,creates:13.31,tokens:14.35,each:15.84,piece:17.03,trade:18.23,s247:19.11,anywhere:20.28,seconds:21.18,y24:22.21,blackrock:23.54,biggest:25.04,launched:26.49,eth:28.34,today:29.08,b40:30.26,ten:34.09,ethmost:36.92,why:38.96,rails:40.78,more:43.58,demand:45.07,under:46.18,wall:47.91,moving2:49.9,follow:51.52,end:53.2};
const SHK=[[A.chain,14],[A.rwa,18],[A.tokens,10],[A.blackrock,14],[A.eth,12],[A.b40,12],[A.ten,14],[A.demand,10],[A.moving2,14]];
const RG2='#3ecf8e',BL='#627eea';
function W1(t){bg(t,GD);const items=[['stock',A.stocks,GR],['doc',A.bonds,'#cfd8e6'],['gold',A.gold,'#ffc31f'],['house',A.estate,'#ff9f43']];
  const fly=eio(p(t,A.moving,1.0));
  items.forEach(([k,st,col],i)=>{const q=eb(p(t,st-.1,.5));const hx=CX+(i-1.5)*230,hy=760;const tx=lerp(hx,CX,fly),ty=lerp(hy,1250,fly);const s=lerp(0,150,q)*(1-fly*.6);
    if(k==='gold')L('goldbar',tx,ty,s*.7,1-fly*.9,col);else ic(k,tx,ty,s,col,1-fly*.9);
    const lab=['STOCKS','BONDS','GOLD','REAL ESTATE'][i];T(lab,hy+130,44,col,p(t,st,.2)*(1-fly),1,0,hx)});
  for(let i=0;i<5;i++){const q=eb(p(t,A.moving+.3+i*.1,.5));const xx=CX+(i-2)*170,yy=1250;ic('cube',xx,yy,lerp(0,120,q),BL,1);if(i&&q>.5){x.save();x.strokeStyle=BL;x.lineWidth=5;gl(BL,14);x.beginPath();x.moveTo(xx-170+60,yy);x.lineTo(xx-60,yy);x.stroke();x.restore()}}
  slam('ON THE BLOCKCHAIN',380,110,'#fff',t,A.chain);shock(CX,1250,p(t,A.chain,.8),BL,700);vignette()}
function W2(t){bg(t,GD);const L3=['R','W','A'];L3.forEach((c,i)=>{const st=A.rwa+i*.22;const q=p(t,st,.4);if(q<=0)return;chroma(c,820,420,'#ffd60a',p(t,st,.08),lerp(1.8,1,eb(q)),(1-eo(p(t,st,.6)))*30,CX+(i-1)*290)});
  slam('REAL WORLD ASSETS',1180,110,'#fff',t,A.called+.3);for(let i=0;i<14;i++){const q=((t*.5+R(i))%1);ic(['stock','doc','house','cube'][i%4],R(i+2)*W,lerp(H+80,-80,q),50,'#ffd60a',.18,q*3)}vignette()}
function W3(t){bg(t,BL);slam('HOW IT WORKS',330,140,'#fff',t,A.how,CX,1-p(t,A.company,.3));
  // company vault holding bonds
  const ca=p(t,A.company-.1,.3);ic('bank',300,700,lerp(0,220,eb(p(t,A.company-.1,.5))),'#cfd8e6',ca);T('COMPANY',860,50,'#cfd8e6',ca,1,0,300);
  const da=p(t,A.bonds2-.2,.3);const split=eio(p(t,A.each,1.2));
  if(split<1){x.save();x.globalAlpha=da*(1-split);x.translate(300,1130);x.rotate(-.05);gl('#fff',20);x.fillStyle='#f4f1e6';x.fillRect(-150,-110,300,220);x.fillStyle='#111';x.font='bold 30px Georgia';x.textAlign='center';x.fillText('US TREASURY',0,-50);x.font='22px Georgia';x.fillText('BOND',0,-14);for(let i=0;i<3;i++){x.fillRect(-100,20+i*26,200,6)}x.restore()}
  // machine
  const ma=p(t,A.creates-.2,.3);x.save();x.globalAlpha=ma;gl(BL,30);x.strokeStyle=BL;x.lineWidth=6;x.fillStyle='#1a1d2e';x.beginPath();x.roundRect(560,980,300,300,30);x.fill();x.stroke();x.restore();T('BLOCKCHAIN',1330,46,BL,ma,1,0,710);
  if(ma>0){x.save();x.globalAlpha=ma;x.translate(710,1130);x.rotate(t*2);x.strokeStyle=BL;x.lineWidth=10;for(let i=0;i<8;i++){x.rotate(Math.PI/4);x.beginPath();x.moveTo(0,50);x.lineTo(0,80);x.stroke()}x.beginPath();x.arc(0,0,50,0,7);x.stroke();x.restore()}
  // pieces flying from doc to machine and out as tokens
  if(split>0){for(let i=0;i<12;i++){const gx=i%4,gy=Math.floor(i/4);const q=eio(p(t,A.each+i*.05,1.0));const sx=300-110+gx*75,sy=1130-80+gy*75;x.save();x.globalAlpha=1-q;x.fillStyle='#f4f1e6';gl('#fff',10);x.fillRect(lerp(sx,710,q)-30,lerp(sy,1130,q)-30,60,60);x.restore()}}
  if(t>A.tokens-.2){for(let i=0;i<8;i++){const q=eio(p(t,A.tokens+i*.14,.6));if(q<=0)continue;coinTxt('$',lerp(710,170+i*100,q),lerp(1280,1480,q)-Math.sin(q*Math.PI)*160,lerp(14,44,q),'#ffd60a',1,q*6)}}
  if(t>A.piece-.1)slam('1 TOKEN = 1 PIECE',330,110,'#fff',t,A.piece);vignette()}
function W4(t){bg(t,BL);const cy=820;
  // day/night clock
  const sp=(t-A.trade)*3;ic('clock',CX,cy,lerp(0,260,eb(p(t,A.trade-.1,.5))),'#fff',1-p(t,A.anywhere-.2,.3));
  x.save();x.globalAlpha=1-p(t,A.anywhere-.2,.3);x.translate(CX,cy);x.rotate(sp*2);x.strokeStyle='#ffd60a';x.lineWidth=10;gl('#ffd60a',20);x.beginPath();x.moveTo(0,0);x.lineTo(0,-100);x.stroke();x.restore();
  ic('sun',CX+Math.cos(sp)*300,cy+Math.sin(sp)*300,90,'#ffd60a',p(t,A.trade,.3)*(1-p(t,A.anywhere-.2,.3)));ic('moon',CX-Math.cos(sp)*300,cy-Math.sin(sp)*300,80,'#cfd8e6',p(t,A.trade,.3)*(1-p(t,A.anywhere-.2,.3)));
  slam('24/7',1320,200,'#ffd60a',t,A.s247,CX,1-p(t,A.anywhere-.2,.3));
  if(t>A.anywhere-.3){const a=p(t,A.anywhere-.2,.3);ic('globe',CX,cy,lerp(0,330,eb(p(t,A.anywhere-.2,.6))),BL,a,t*.3);for(let i=0;i<6;i++){const a1=i*1.05+t*.4,a2=a1+1.6;const q=((t*.8+i/6)%1);x.save();x.globalAlpha=a*Math.sin(q*Math.PI);x.strokeStyle='#ffd60a';x.lineWidth=5;gl('#ffd60a',16);x.beginPath();const x1=CX+Math.cos(a1)*150,y1=cy+Math.sin(a1)*150,x2=CX+Math.cos(a2)*150,y2=cy+Math.sin(a2)*150;x.moveTo(x1,y1);x.quadraticCurveTo(CX,cy-320,lerp(x1,x2,q),lerp(y1,y2,q));x.stroke();x.restore()}
    slam('ANYWHERE',1320,150,'#fff',t,A.anywhere,CX,1-p(t,A.seconds-.2,.3));if(t>A.seconds-.1){const ms=Math.min(.8,eio(p(t,A.seconds,.6))*.8);T(ms.toFixed(1)+' SEC',1320,170,'#ffd60a',p(t,A.seconds,.15),lerp(1.4,1,eb(p(t,A.seconds,.4))))}}
  vignette()}
function W5(t){bg(t,BL);slam('2024',330,200,'#fff',t,A.y24,CX,1-p(t,A.blackrock-.2,.3));
  // skyline tower
  const tq=eb(p(t,A.y24+.4,.9));x.save();x.globalAlpha=1-p(t,A.eth-.2,.4)*.6;for(let i=0;i<7;i++){const h=lerp(0,[260,420,330,620,380,300,460][i],tq);x.fillStyle=i===3?'#e6e6ea':'#2c2c36';if(i===3)gl('#fff',30);else x.shadowBlur=0;x.fillRect(120+i*125,1350-h,100,h)}x.restore();
  slam('BLACKROCK',420,170,'#fff',t,A.blackrock,CX,1-p(t,A.launched-.3,.3));if(t>A.biggest-.1&&t<A.launched)T("WORLD'S BIGGEST ASSET MANAGER",560,54,'#cfd8e6',p(t,A.biggest,.3)*(1-p(t,A.launched-.3,.3)));
  if(t>A.launched-.2){const q=eio(p(t,A.launched,1.4));coinTxt('BUIDL',CX,lerp(500,1000,q),110,'#e6e6ea',p(t,A.launched-.1,.2),0,'#111');slam('TOKENIZED FUND',330,110,'#fff',t,A.launched)}
  if(t>A.eth-.3){const a=p(t,A.eth-.2,.3);L('eth',CX,1180,lerp(0,130,eb(p(t,A.eth-.2,.6))),a,BL);shock(CX,1180,p(t,A.eth+.4,.8),BL,500)}
  vignette()}
function W6(t){bg(t,RG2);
  const pts=[];for(let i=0;i<=24;i++){const u=i/24;pts.push([120+u*840,1550-(Math.pow(u,2.2)*700+Math.sin(u*14)*14*u)])}
  lineChart(pts,RG2,eio(p(t,A.today,3.0)),1-p(t,A.ethmost-.3,.4)*.7,10,true);
  odo('$40,000,000,000',500,110,'#fff',t,A.b40-.1,1.6,p(t,A.b40-.2,.2)*(1-p(t,A.ethmost-.3,.3)));T('REAL WORLD ASSETS ON-CHAIN',640,54,RG2,p(t,A.b40+.6,.3)*(1-p(t,A.ethmost-.3,.3)));
  if(t>A.ten-.2)slam('10X',780,190,RG2,t,A.ten,CX,1-p(t,A.ethmost-.3,.3));
  if(t>A.ethmost-.3){const a=p(t,A.ethmost-.2,.3);pie(CX,900,lerp(0,250,eb(p(t,A.ethmost-.2,.6))),eo(p(t,A.ethmost,.9))*.55,BL,a);L('eth',CX,900,lerp(0,80,eb(p(t,A.ethmost,.5))),a,BL);slam('MOSTLY ETHEREUM',1300,100,BL,t,A.ethmost+.3)}
  vignette()}
function W7(t){bg(t,BL);slam('WHY IT MATTERS',330,140,'#fff',t,A.why,CX,1-p(t,A.rails-.2,.3));
  // perspective rails
  const ra=p(t,A.why+.3,.5);x.save();x.globalAlpha=ra;x.strokeStyle='#cfd8e6';x.lineWidth=8;gl('#cfd8e6',14);const vy=620,by=1650;x.beginPath();x.moveTo(CX-30,vy);x.lineTo(CX-380,by);x.moveTo(CX+30,vy);x.lineTo(CX+380,by);x.stroke();
  const off=((t*1.2)%1);for(let i=0;i<10;i++){const u=Math.pow((i+off)/10,2);const y=lerp(vy,by,u),hw=lerp(30,380,u);x.lineWidth=lerp(3,14,u);x.strokeStyle=BL;x.beginPath();x.moveTo(CX-hw-20*u,y);x.lineTo(CX+hw+20*u,y);x.stroke()}x.restore();
  // assets riding toward viewer
  const ks=['stock','doc','gold','house'];for(let i=0;i<4;i++){const u=((t*.35+i/4)%1);const y=lerp(640,1500,u*u),s=lerp(20,130,u*u);if(ks[i]==='gold')L('goldbar',CX,y-s*.6,s*.6,ra*Math.min(1,u*4),'#ffc31f');else ic(ks[i],CX,y-s*.6,s,'#fff',ra*Math.min(1,u*4))}
  if(t>A.rails-.2)T('CRYPTO RAILS',560,80,'#ffd60a',p(t,A.rails,.3)*(1-p(t,A.more-.3,.3)));
  if(t>A.more-.3){const a=p(t,A.more-.2,.3);x.save();x.globalAlpha=a*.85;x.fillStyle='rgba(18,18,20,.85)';x.fillRect(-W,-H,3*W,3*H);x.restore();
    L('eth',CX,860,lerp(0,160,eb(p(t,A.demand-.3,.6)))*(1+.05*Math.sin(t*5)),a,BL);arrows(t,GR,-1,14,p(t,A.demand,.3),1500,.9);
    const g=eio(p(t,A.demand,1.4));x.save();x.globalAlpha=a;x.fillStyle='#2a2a33';x.fillRect(CX-260,1180,520,40);gl(GR,24);x.fillStyle=GR;x.fillRect(CX-260,1180,520*g,40);x.restore();T('DEMAND',1290,80,GR,p(t,A.demand,.3));
    if(t>A.under-.1)T('THE CHAINS UNDERNEATH',560,70,'#fff',p(t,A.under,.3))}
  vignette()}
function W8(t){bg(t,GD);const mq=eio(p(t,A.moving2-.2,1.0));
  for(let i=0;i<7;i++){const h=[260,420,330,620,380,300,460][i];const bx=120+i*125;x.save();x.fillStyle=mq<.5?'#2c2c36':'#1a1d2e';gl(BL,mq*30);x.fillRect(bx,1450-h*(1-mq*.6),100,h*(1-mq*.6));x.restore();if(mq>0)ic('cube',bx+50,1450-h*(1-mq*.6)-70,lerp(0,90,mq),BL,mq)}
  slam('WALL STREET',520,170,'#fff',t,A.wall);slam("ISN'T FIGHTING CRYPTO",680,84,RD,t,A.wall+.6,CX,1-p(t,A.moving2-.2,.3));if(t>A.moving2-.1)slam("IT'S MOVING ONTO IT.",680,96,'#ffd60a',t,A.moving2);
  vignette()}
const SCN=[[0,A.called-.15,W1],[A.called-.15,A.how-.15,W2],[A.how-.15,A.trade-.15,W3],[A.trade-.15,A.y24-.15,W4],[A.y24-.15,A.today-.15,W5],[A.today-.15,A.why-.15,W6],[A.why-.15,A.wall-.15,W7],[A.wall-.15,A.follow-.35,W8],[A.follow-.35,99,END2]];
const LOGOS=['eth','goldbar','usdc','link','paxg','xaut'];
