const A={house:.38,car:1.48,gold:2.61,stocks:3.73,oneday:4.61,all:5.96,live:6.5,chain:7.07,already:8.46,cali:9.89,m42:10.76,titles:12.04,chain2:12.61,called:14.24,token:14.58,real:16.1,rwa:17.73,asset:19.25,building:20.32,bond:21.01,split:22.39,tokens:22.92,each:23.61,piece:24.93,slice:26.89,apartment:27.31,hundred:27.94,sell:29.3,sunday:29.81,blackrock:31.07,biggest:32.18,launched:34.59,fund:35.47,eth:36.62,over:37.71,b40:38.1,today:41.41,ten:42.48,ago:43.74,every:44.8,rails:46.41,more:47.65,demand:49.78,under:50.99,wall:52.28,fighting:52.94,moving:54.67,follow:55.69,end:57.05};
const SHK=[[A.house,22],[A.car,22],[A.gold,22],[A.stocks,22],[A.chain,30],[A.m42,12],[A.chain2,14],[A.real,22],[A.rwa,18],[A.split,16],[A.hundred,10],[A.blackrock,24],[A.eth,12],[A.ten,20],[A.demand,12],[A.moving,26]];
const GDc='#ffd60a',CYc='#22d3ee',GRc='#3ecf8e';
function car(cx,cy,s,col,a=1){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s/100,s/100);x.strokeStyle=col;x.lineWidth=7;x.lineJoin='round';x.lineCap='round';gl(col,24);
  x.beginPath();x.moveTo(-62,18);x.lineTo(-62,0);x.quadraticCurveTo(-60,-12,-40,-14);x.lineTo(-24,-36);x.quadraticCurveTo(-18,-42,-8,-42);x.lineTo(26,-42);x.quadraticCurveTo(36,-42,42,-34);x.lineTo(56,-14);x.quadraticCurveTo(66,-10,66,4);x.lineTo(66,18);x.moveTo(-40,18);x.lineTo(28,18);x.stroke();
  x.beginPath();x.moveTo(-18,-14);x.lineTo(-10,-34);x.lineTo(10,-34);x.lineTo(10,-14);x.closePath();x.moveTo(18,-14);x.lineTo(18,-34);x.lineTo(32,-34);x.lineTo(44,-14);x.closePath();x.stroke();
  for(const wx of[-30,40]){x.beginPath();x.arc(wx,20,13,0,7);x.stroke()}x.restore()}
function building(cx,cy,s,col,a=1,hl=-1,hq=0){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s/100,s/100);x.strokeStyle=col;x.lineWidth=6;gl(col,22);x.beginPath();x.rect(-55,-80,110,160);x.stroke();
  for(let r=0;r<5;r++)for(let c=0;c<3;c++){const i=r*3+c;const wx=-38+c*30,wy=-66+r*26;if(i===hl){x.save();x.fillStyle=GDc;gl(GDc,30);x.globalAlpha=cl(a)*(.5+.5*hq);x.fillRect(wx,wy,16,16);x.restore()}else{x.save();x.globalAlpha=cl(a)*.55;x.fillStyle=col;x.fillRect(wx,wy,16,16);x.restore()}}x.restore()}
function gbar(cx,cy,w,a=1,rot=0){if(a<=0||w<=0||!IM.goldbar)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);gl(GDc,40);const r=IM.goldbar.height/IM.goldbar.width;x.drawImage(IM.goldbar,-w/2,-w*r/2,w,w*r);x.restore()}
function stockIc(cx,cy,s,col,a=1,t=0){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s/100,s/100);x.strokeStyle=col;x.lineWidth=8;x.lineJoin='round';x.lineCap='round';gl(col,24);x.beginPath();x.moveTo(-55,40);x.lineTo(-25,5);x.lineTo(0,20);x.lineTo(50,-38);x.stroke();x.beginPath();x.moveTo(30,-40);x.lineTo(52,-40);x.lineTo(52,-18);x.stroke();x.restore()}
function item(k,cx,cy,s,a,t){if(k===0)ic('house',cx,cy,s,'#fff',a);else if(k===1)car(cx,cy,s,CYc,a);else if(k===2)gbar(cx,cy,s*1.25,a,Math.sin(t*2)*.05);else stockIc(cx,cy,s,GRc,a,t)}
function cube(cx,cy,s,col,a=1,fill=.12){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);const h=s/2;x.strokeStyle=col;x.lineWidth=5;x.lineJoin='round';gl(col,28);x.fillStyle=hexa(col,fill);x.beginPath();x.moveTo(0,-h);x.lineTo(h*.9,-h*.5);x.lineTo(h*.9,h*.5);x.lineTo(0,h);x.lineTo(-h*.9,h*.5);x.lineTo(-h*.9,-h*.5);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(-h*.9,-h*.5);x.lineTo(0,0);x.lineTo(h*.9,-h*.5);x.moveTo(0,0);x.lineTo(0,h);x.globalAlpha=cl(a)*.5;x.stroke();x.restore()}
function link(x0,y0,x1,y1,col,a=1,q=1){if(a<=0||q<=0)return;x.save();x.globalAlpha=cl(a);x.strokeStyle=col;x.lineWidth=7;gl(col,20);x.setLineDash([22,14]);x.lineDashOffset=-performance.now()*0;x.beginPath();x.moveTo(x0,y0);x.lineTo(lerp(x0,x1,q),lerp(y0,y1,q));x.stroke();x.restore()}
// S1 hook: house, car, gold, stocks -> on-chain
function S1(t){bg(t,t<A.chain?GDc:CYc);
  const ts=[A.house,A.car,A.gold,A.stocks];const words=['YOUR HOUSE','YOUR CAR','YOUR GOLD','YOUR STOCKS'];
  const slots=[[330,640],[750,640],[330,1060],[750,1060]];
  const enc=eio(p(t,A.live-.2,.8));const tok=eio(p(t,A.chain-.1,.5));
  for(let i=0;i<4;i++){const st=ts[i];if(t<st-.05)continue;const nx=i<3?ts[i+1]:A.oneday;
    const mv=eio(p(t,nx-.12,.4));const big=eb(p(t,st-.05,.35));
    let cx=lerp(CX,slots[i][0],mv),cy=lerp(860,slots[i][1],mv),s=lerp(lerp(60,320,big),150,mv);
    // squeeze toward centre chain when tokenising
    const cc=[[CX-330,960],[CX-110,960],[CX+110,960],[CX+330,960]][i];
    cx=lerp(cx,cc[0],tok);cy=lerp(cy,cc[1],tok);s=lerp(s,95,tok)*(1+.04*Math.sin(t*5+i));
    if(enc>0)cube(cx,cy,lerp(s*1.9,s*1.9,enc)*1,i==2?GDc:CYc,enc,.1+.1*tok);
    item(i,cx,cy,s,1,t);
    if(i>0&&tok>0){const pc=[[CX-330,960],[CX-110,960],[CX+110,960],[CX+330,960]][i-1];link(pc[0]+95,960,cc[0]-95,960,CYc,tok,eio(p(t,A.chain,.4)))}
    if(t<nx+.1)slam(words[i],1360,130,i==2?GDc:'#fff',t,st,CX,(1-p(t,nx-.05,.15))*(1-mv))}
  if(t>A.oneday-.1&&t<A.chain-.05)slam('ONE DAY...',360,130,'#fff',t,A.oneday,CX,1-p(t,A.chain-.25,.2));
  if(t>A.chain-.1){slam('ALL ON-CHAIN',420,150,CYc,t,A.chain);shock(CX,960,p(t,A.chain,.8),CYc,700);lensFlare(CX,960,p(t,A.chain,.12)*(1-p(t,A.chain+.15,.6)),CYc);burst(CX,960,p(t,A.chain,.9),CYc,26,520)}
  vignette()}
// S2 california car titles
function S2(t){bg(t,CYc);slam('CALIFORNIA',330,150,'#fff',t,A.cali);
  const bq=eb(p(t,A.already,.6));cube(CX,1000,lerp(0,300,bq)*(1+.05*Math.sin(t*4)+.12*eo(1-p(t,A.chain2,.5))*(t>A.chain2?1:0)),CYc,1,.15);
  for(let i=0;i<22;i++){const q=((t-A.already)*.55+R(i))%1;if(t<A.already+R(i)*.6)continue;const side=i%2?1:-1;const sx=CX+side*(620+R(i+3)*200),sy=700+R(i+5)*600;const px=lerp(sx,CX,eio(q)),py=lerp(sy,1000,eio(q));car(px,py,lerp(70,20,q),CYc,(1-q*q)*.9)}
  odo('42,000,000',620,140,'#fff',t,A.m42-.2,1.3,p(t,A.m42-.3,.2));T('CAR TITLES',760,80,CYc,p(t,A.titles-.1,.3));
  if(t>A.chain2){stampTxt('ON-CHAIN ✓',1290,GRc,p(t,A.chain2+.1,.4));shock(CX,1000,p(t,A.chain2,.7),GRc,520)}
  vignette()}
// S3 tokenization + RWA
function S3(t){bg(t,GDc);
  if(t<A.rwa-.1)slam('TOKENIZATION',330,140,'#fff',t,A.token-.1,CX,1-p(t,A.rwa-.3,.2));
  const sh=eio(p(t,A.real,.9));const fa=1-p(t,A.rwa-.3,.3);
  if(sh<=0)gbar(CX,900,lerp(0,560,eb(p(t,A.called,.6))),fa,Math.sin(t*1.5)*.04);
  else{for(let r=0;r<4;r++)for(let c=0;c<6;c++){const i=r*6+c;const sx=CX-220+c*88,sy=840+r*44;const ang=R(i)*6.28;const ex=CX-275+c*110+Math.cos(ang)*30*(1-sh),ey=760+r*120;cube(lerp(sx,ex,sh),lerp(sy,ey,sh),lerp(44,80,sh),GDc,fa*(.6+.4*R(i+2)),.35)}
    if(sh<1)burst(CX,900,p(t,A.real,.7),GDc,30,500)}
  if(t>A.rwa-.1){['R','W','A'].forEach((L_,i)=>{slam(L_,900,420,i==1?GDc:'#fff',t,A.rwa+i*.22,CX-300+i*300)});T('REAL WORLD ASSETS',1240,80,GDc,p(t,A.rwa+.8,.3))}
  vignette()}
// S4 building split into tokens
function S4(t){bg(t,CYc);const sp=eio(p(t,A.split,1.0));
  if(sp<1){building(CX-(t>A.bond-.1?200*eb(p(t,A.bond-.1,.5)):0),900,lerp(0,420,eb(p(t,A.asset-.1,.6))),'#fff',1-sp);ic('bank',CX+260,900,lerp(0,260,eb(p(t,A.bond,.5))),GDc,(1-sp)*p(t,A.bond,.2))}
  if(t>A.building-.2&&t<A.split)T(t<A.bond?'A BUILDING':'A GOV BOND',1330,90,t<A.bond?'#fff':GDc,p(t,A.building,.2));
  if(sp>0){for(let i=0;i<12;i++){const r=Math.floor(i/3),c=i%3;const sx=CX-200+c*66,sy=740+r*60;const ex=CX-330+ (i%4)*220,ey=700+Math.floor(i/4)*230;const q=eio(p(t,A.split+i*.04,.9));const isP=i===5;const hq=p(t,A.piece-.1,.4);
      coinTxt('',lerp(sx,ex,q),lerp(sy,ey,q),lerp(26,70,q)*(isP?1+.3*hq:1),isP&&hq>0?GDc:CYc,1-(isP?0:.55*hq));ic('house',lerp(sx,ex,q),lerp(sy,ey,q),lerp(20,52,q)*(isP?1+.3*hq:1),'#fff',1-(isP?0:.55*hq))}
    slam('TOKENS',360,160,CYc,t,A.tokens,CX,1-p(t,A.each-.1,.3));if(t>A.each-.1)slam('1 TOKEN = 1 PIECE',360,110,GDc,t,A.each)}
  vignette()}
// S5 slice for $100, sell sunday night
function S5(t){bg(t,GDc);const ba=1-p(t,A.sell-.3,.3);building(CX,880,lerp(0,500,eb(p(t,A.slice-.4,.6))),'#fff',ba,7,p(t,A.slice,.4));
  const pq=eb(p(t,A.hundred-.1,.5));if(pq>0&&ba>0){x.save();x.globalAlpha=ba;x.translate(CX+260,700);x.rotate(-.12);x.scale(pq,pq);gl(GDc,30);x.fillStyle='#1f1a08';x.strokeStyle=GDc;x.lineWidth=5;x.beginPath();x.roundRect(-150,-70,300,140,22);x.fill();x.stroke();x.shadowBlur=0;x.font='96px Anton';x.fillStyle=GDc;x.textAlign='center';x.textBaseline='middle';x.fillText('$100',0,6);x.restore()}
  if(t<A.sell-.1)slam('A SLICE',360,150,'#fff',t,A.slice);
  if(t>A.sell-.35){const a=p(t,A.sell-.3,.3);ic('moon',CX+250,500,lerp(0,150,eb(p(t,A.sunday,.5))),'#cfd8ff',a);
    x.save();x.globalAlpha=a;x.translate(CX-40,960);const s=eb(p(t,A.sell-.3,.5));x.scale(s,s);gl('#fff',20);x.fillStyle='#101016';x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.roundRect(-170,-320,340,640,40);x.fill();x.stroke();x.shadowBlur=0;
      x.font='54px Anton';x.fillStyle='#aaa';x.textAlign='center';x.fillText('SUN 11:58 PM',0,-200);const pr=p(t,A.sell+.3,.25);x.fillStyle=pr>0?GRc:'#2a2a33';gl(GRc,pr*30);x.beginPath();x.roundRect(-120,40,240,110,24);x.fill();x.shadowBlur=0;x.font='70px Anton';x.fillStyle=pr>0?'#08140e':'#fff';x.fillText('SELL',0,120);x.restore();
    if(t>A.sunday+.4)stampTxt('SOLD',1420,GRc,p(t,A.sunday+.5,.4))}
  vignette()}
// S6 BlackRock
function S6(t){bg(t,'#ffffff');slam('BLACKROCK',520,190,'#fff',t,A.blackrock,CX,1-p(t,A.launched-.3,.3));T('BIGGEST ASSET MANAGER ON EARTH',700,58,GDc,p(t,A.biggest,.3)*(1-p(t,A.launched-.3,.3)));
  const fq=eb(p(t,A.launched-.1,.6));coinTxt('FUND',CX,900,lerp(0,180,fq)*(1+.04*Math.sin(t*4)),'#fff',fq,Math.sin(t*1.5)*.06,'#101014');
  if(t>A.eth-.6){const eq=eb(p(t,A.eth-.4,.6));for(let i=0;i<3;i++){const ang=t*1.4+i*2.09;L('eth',CX+Math.cos(ang)*300,900+Math.sin(ang)*120,lerp(0,60,eq),1,'#8a92b2')}slam('ON ETHEREUM',1240,130,'#8a92b2',t,A.eth);ring(CX,900,240,0,eio(p(t,A.eth,1)),'#8a92b2',6,1,30)}
  vignette()}
// S7 $40B, 10x
function S7(t){bg(t,GRc);odo('$40,000,000,000+',520,104,'#fff',t,A.b40-.3,1.6,p(t,A.over-.1,.2));T('ALREADY ON-CHAIN',660,64,GRc,p(t,A.today-.2,.3));
  const a=p(t,A.ten-.6,.3);const h1=lerp(0,70,eb(p(t,A.ten-.5,.5))),h2=lerp(0,640,eb(p(t,A.ten,.9)));x.save();x.globalAlpha=a;x.fillStyle='#3a3a44';x.fillRect(CX-260,1480-h1,200,h1);gl(GRc,40);x.fillStyle=GRc;x.fillRect(CX+60,1480-h2,200,h2);x.restore();
  T('3 YEARS AGO',1540,44,'#aaa',a,1,0,CX-160);T('TODAY',1540,44,'#fff',a,1,0,CX+160);if(t>A.ten-.1){slam('10X',1000,240,GRc,t,A.ten,CX-160);burst(CX+160,1480-h2,p(t,A.ten+.6,.8),GRc,22,300)}
  vignette()}
// S8 crypto rails + demand
function S8(t){bg(t,CYc);const hz=640;
  x.save();const ra=p(t,A.every-.2,.4)*(1-.85*p(t,A.more-.2,.4));x.globalAlpha=ra;x.strokeStyle=CYc;gl(CYc,22);x.lineWidth=7;for(const sg of[-1,1]){x.beginPath();x.moveTo(CX+sg*20,hz);x.lineTo(CX+sg*420,1560);x.stroke()}
  x.lineWidth=5;for(let k=0;k<14;k++){const u=((k/14)+t*.5)%1;const yy=lerp(hz,1560,u*u);const hw=lerp(20,420,u*u);x.globalAlpha=ra*u;x.beginPath();x.moveTo(CX-hw-20,yy);x.lineTo(CX+hw+20,yy);x.stroke()}x.restore();
  for(let i=0;i<4;i++){const u=((t*.28+i/4)%1);const yy=lerp(hz+10,1500,u*u),s=lerp(14,200,u*u);cube(CX,yy-s*.55,s,i==2?GDc:CYc,ra*Math.min(1,u*4)*(1-p(t,A.more-.2,.3)),.15);item(i,CX,yy-s*.55,s*.5,ra*Math.min(1,u*4)*(1-p(t,A.more-.2,.3)),t)}
  slam('CRYPTO RAILS',360,140,CYc,t,A.rails,CX,1-p(t,A.more-.2,.3));
  if(t>A.more-.3){const da=p(t,A.more-.2,.3);['eth','sol','link'].forEach((k,i)=>{const xx=CX+(i-1)*300;const h=lerp(0,[480,360,300][i],eb(p(t,A.demand-.3+i*.12,.8)));x.save();x.globalAlpha=da;gl(CYc,30);x.fillStyle=hexa(CYc,.7);x.fillRect(xx-60,1450-h,120,h);x.restore();L(k,xx,1450-h-80,56,da,CYc);T('▲',1450-h-170,50,GRc,da*p(t,A.demand,.3),1,0,xx)});
    slam('MORE DEMAND',360,150,GRc,t,A.demand)}
  vignette()}
// S9 Wall Street moving on-chain
function S9(t){bg(t,GDc);const mq=eio(p(t,A.moving,.9));
  slam('WALL STREET',360,170,'#fff',t,A.wall,CX,1-p(t,A.moving-.2,.3));
  ic('bank',CX,lerp(860,1000,mq),lerp(lerp(0,380,eb(p(t,A.wall-.1,.6))),120,mq),'#fff',1);
  if(t>A.fighting-.1&&t<A.moving)stampTxt('NOT FIGHTING',1300,RD,p(t,A.fighting,.3));
  if(t>A.moving-.2){cube(CX,1000,lerp(0,300,eb(p(t,A.moving-.2,.6))),CYc,1,.18);slam('MOVING ON-CHAIN',360,130,CYc,t,A.moving);shock(CX,1000,p(t,A.moving+.5,.8),CYc,650);lensFlare(CX,1000,p(t,A.moving+.5,.12)*(1-p(t,A.moving+.65,.5)),CYc)}
  vignette()}
const TRK={1:'flash',2:'zoom',3:'whip',4:'push',5:'zoom',6:'flash',7:'whip',8:'zoom',9:'soft'};
const SCN=[[0,A.already-.2,S1],[A.already-.2,A.called-.25,S2],[A.called-.25,A.asset-.3,S3],[A.asset-.3,A.slice-.45,S4],[A.slice-.45,A.blackrock-.2,S5],[A.blackrock-.2,A.over-.2,S6],[A.over-.2,A.every-.25,S7],[A.every-.25,A.wall-.2,S8],[A.wall-.2,A.follow-.35,S9],[A.follow-.35,99,END2]];
const LOGOS=['eth','sol','link','usdc','btc'];
