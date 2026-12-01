const A={down:at('down'),seventy:at('seventy'),and1:at('and'),exactly:at('exactly'),watching:at('watching'),the5:at('the'),war:at('war'),sec:at('sec'),over:at('over'),year:at('year'),regulators:at('regulators'),commodity:at('commodity'),wall:at('wall'),seven:at('seven'),etfs:at('etfs'),two:at('two'),billion:at('billion'),blackrock:at('blackrock'),filed:at('filed'),goldman:at('goldman'),biggest:at('biggest'),holder:at('holder'),ripple:at('ripple'),five:at('five'),citadel:at('citadel'),fortress:at('fortress'),stable:at('stablecoin'),passed:at('passed'),two2:at('two',2),every:at('every'),cheap:at('cheap'),hated:at('hated'),most:at('most'),comebacks:at('comebacks'),so:at('so'),bull:at('bull'),bear:at('bear',2),comments:at('comments'),com:at('comment'),top:at('top'),ten:at('ten'),coins:at('coins',3),cycle:at('cycle'),end:WD[WD.length-1][0]+.6};
A.follow=A.end;A.rlusd=A.stable+.7;
const SHK=[[A.down,14],[A.seventy,22],[A.and1,10],[A.war,24],[A.over,30],[A.commodity,16],[A.wall,14],[A.etfs,18],[A.two,12],[A.blackrock,16],[A.filed,12],[A.goldman,18],[A.holder,14],[A.five,16],[A.passed,14],[A.cheap,12],[A.comebacks,30],[A.bull,14],[A.bear,14],[A.send=A.ten+.75,10]];
// B1 down 70% -> person watching
const P1=chartPts(22,90,990,640,1360,3,45);
function B1(t){const turn=p(t,A.and1-.1,.5);bg(t,turn>.5?XG:XR);
  const sh=eio(p(t,A.and1-.15,.8));
  // chart shrinks into hologram
  x.save();x.translate(lerp(0,CX,sh),lerp(0,700,sh));x.scale(lerp(1,.5,sh),lerp(1,.42,sh));x.translate(-lerp(0,CX,sh),-lerp(0,1000,sh));
  const hd=lineChart(P1,turn>.5?XG:XR,eio(p(t,0,A.seventy+.6)),1,10,true);x.restore();
  if(sh<1){const lq=eb(p(t,.0,.5));XL(hd[0],hd[1]-110,lerp(0,95,lq)*(1-sh),1-sh,XR,Math.sin(t*3)*.12)}
  if(t<A.and1)burst(hd[0],hd[1],p(t,A.seventy,.7),XR,16,240);
  odo('-70%',420,200,XR,t,A.down-.1,.8,1-p(t,A.and1-.2,.3));
  if(sh>0){holo(CX,700,560,330,XG,sh,t);const lx=CX+Math.sin(t*1.3)*120;XL(lx,690+Math.sin(t*2.2)*18,lerp(0,80,eb(p(t,A.exactly-.2,.5))),1,XG);
    const pq=eo(p(t,A.and1,.8));person(CX,lerp(1500,1240,pq),1.25,pq,t,XG,[ (lx-CX)/120*.8,-1]);
    for(let i=0;i<10;i++){const q=((t*.4+R(i+30))%1);x.save();x.globalAlpha=Math.sin(q*Math.PI)*.5*pq;x.fillStyle=XG;gl(XG,12);x.beginPath();x.arc(CX-300+R(i)*600,lerp(1100,560,q),3,0,7);x.fill();x.restore()}}
  if(t>A.exactly-.3)slam("I'M WATCHING",420,140,XG,t,A.exactly-.15);
  vignette()}
// B2 SEC war over -> digital commodity
function B2(t){const ov=p(t,A.over,.4);bg(t,ov>0?XG:XR);
  const iq=eb(p(t,A.the5-.3,.6));const clash=Math.max(0,Math.sin((t-A.war)*14))*p(t,A.war,.2)*(1-ov);
  const sx=CX-250+clash*30,xx_=CX+250-clash*30;
  if(ov<1){const sa=1-p(t,A.over+.05,.25);coinTxt('SEC',sx,880,170*iq,'#5b7bd6',sa,Math.sin(t*2)*.05);if(t>A.over)shards(sx,880,p(t,A.over,1.1),'#5b7bd6')}
  const cx_=lerp(xx_,CX,eio(p(t,A.over+.2,.7))),r_=lerp(170*iq,210,eio(p(t,A.over+.2,.7)));XL(cx_,880,r_*(1+.03*Math.sin(t*4)),1,ov>0?XG:XW);
  if(t>A.war&&t<A.over+.1){for(let k=0;k<3;k++){const st=A.war+k*.45;burst(CX,880,p(t,st,.5),XY,14,200,10)}x.save();x.globalAlpha=(1-ov)*(.6+.4*Math.sin(t*40));x.strokeStyle=XY;x.lineWidth=8;gl(XY,40);x.beginPath();x.moveTo(CX-10,760);x.lineTo(CX+25,850);x.lineTo(CX-20,900);x.lineTo(CX+12,1000);x.stroke();x.restore()}
  // timeline 2020-2025
  const ta=p(t,A.war-.2,.3)*(1-p(t,A.regulators-.3,.4));if(ta>0){const fq=eio(p(t,A.war-.1,A.over-A.war+.1));x.save();x.globalAlpha=ta;x.fillStyle='#2a2a33';x.beginPath();x.roundRect(CX-400,1230,800,22,11);x.fill();gl(ov>0?XG:XR,24);x.fillStyle=ov>0?XG:XR;x.beginPath();x.roundRect(CX-400,1230,800*fq,22,11);x.fill();x.restore();T('2020',1320,56,'#9a9aa6',ta,1,0,CX-360);T('2025',1320,56,ov>0?XG:'#9a9aa6',ta,1,0,CX+360)}
  if(t>A.over-.1&&t<A.regulators)stampTxt('OVER',420,XG,p(t,A.over,.35));
  if(t>A.regulators-.1){ring(CX,880,270,0,eio(p(t,A.regulators,1.6)),XG,8,1,30);for(let i=0;i<10;i++){const q=p(t,A.regulators+i*.15,1.2);if(q<=0||q>=1)continue;const ang=R(i+5)*6.28;x.save();x.globalAlpha=Math.sin(q*Math.PI);ic('doc',CX+Math.cos(ang)*lerp(560,300,eo(q)),880+Math.sin(ang)*lerp(560,300,eo(q)),60,XW,1);x.restore()}}
  if(t>A.commodity-.2){slam('DIGITAL COMMODITY',1300,110,XG,t,A.commodity-.1);burst(CX,880,p(t,A.commodity,.8),XG,24,420);lensFlare(CX,880,p(t,A.commodity,.1)*(1-p(t,A.commodity+.1,.5)),XG)}
  vignette()}
// B3 Wall Street + ETFs
function B3(t){bg(t,XG);const bq=eb(p(t,A.wall-.15,.6));const up=eio(p(t,A.seven-.2,.6));
  ic('bank',CX,lerp(900,560,up),lerp(0,lerp(330,150,up),bq),'#fff',1);
  if(t<A.seven)slam('WALL STREET',1320,130,'#fff',t,A.wall,CX,1-p(t,A.seven-.3,.3));
  const into=eio(p(t,A.etfs-.1,.7));const va=p(t,A.etfs-.3,.4);
  if(va>0){cube(CX,1010,lerp(0,290,eb(p(t,A.etfs-.3,.6)))*(1+.08*eo(1-p(t,A.etfs+.6,.5))*(t>A.etfs+.6?1:0)),XC,va,.14);XL(CX,1010,lerp(0,80,eb(p(t,A.etfs+.3,.5))),va,XC)}
  for(let i=0;i<7;i++){const st=A.seven-.05+i*.11;const q=eb(p(t,st,.45));if(q<=0)continue;const ang=Math.PI*(1.05+i/6*.9);const ox=CX+Math.cos(ang)*390,oy=1010+Math.sin(ang)*-1*-300+80;const qi=eio(p(t,A.etfs-.1+i*.06,.6));if(qi>=1)continue;
    coinTxt('ETF',lerp(ox,CX,qi),lerp(oy,1010,qi),lerp(70*q,20,qi),XC,1-qi*.6,Math.sin(t*3+i)*.1,'#08141a')}
  if(t>A.etfs+.3)burst(CX,1010,p(t,A.etfs+.5,.8),XC,22,380);
  if(t>A.two-.4){odo('$1.77B',1350,170,XG,t,A.two-.35,.9);T('IN SPOT XRP ETFs',1480,56,XC,p(t,A.billion,.3))}
  vignette()}
function B3b(t){bg(t,'#9a9aa6');slam('BLACKROCK',520,190,'#fff',t,A.blackrock-.05);
  const q=eb(p(t,A.blackrock+.1,.6));x.save();x.globalAlpha=.85;x.translate(CX,980);x.scale(q,q);x.rotate(Math.sin(t*1.6)*.05);x.strokeStyle='#9a9aa6';x.lineWidth=7;x.setLineDash([22,16]);x.lineDashOffset=-t*40;x.beginPath();x.arc(0,0,190,0,7);x.stroke();x.setLineDash([]);x.restore();
  T('?',1020,220,'#9a9aa6',q*(.6+.4*Math.sin(t*6)));ic('clock',CX+230,820,lerp(0,110,q),XY,q,0);
  x.save();x.translate(CX+230,820);x.strokeStyle=XY;x.lineWidth=7;gl(XY,20);x.globalAlpha=q;x.beginPath();x.moveTo(0,0);x.lineTo(Math.cos(t*6)*36*q/1.1,Math.sin(t*6)*36*q/1.1);x.stroke();x.restore();
  if(t>A.filed-.1)stampTxt('NOT FILED YET',1340,XY,p(t,A.filed,.4));
  vignette()}
// B4 Goldman #1 holder
function B4(t){bg(t,XY);slam('GOLDMAN SACHS',420,140,'#fff',t,A.goldman-.05);
  const hs=[300,410,620,360,250],cols=['#3a3a44','#4a4a55',XY,'#4a4a55','#3a3a44'];
  for(let i=0;i<5;i++){const h=hs[i]*eio(p(t,A.biggest-.6+Math.abs(i-2)*.12,.9));x.save();if(i===2)gl(XY,40);x.fillStyle=cols[i];x.beginPath();x.roundRect(CX-400+i*165,1450-h,130,h,12);x.fill();x.restore()}
  const g=eb(p(t,A.biggest+.2,.5));coinTxt('GS',CX,1450-620-110,95*g,XY,1,Math.sin(t*2)*.08,'#121214');
  T('#1',1400,90,'#121214',p(t,A.biggest+.3,.3));
  const fq=p(t,A.holder-.3,.5);if(fq>0&&fq<1)XL(CX,lerp(300,1450-620-110,ei(fq)),70,1,XW);
  if(t>A.holder+.2){burst(CX,720,p(t,A.holder+.2,.8),XY,22,360);shock(CX,720,p(t,A.holder+.2,.8),XY,420)}
  if(t>A.holder+.15)XL(CX+120,640,lerp(0,54,eb(p(t,A.holder+.2,.4))),1,XW,Math.sin(t*3)*.1);
  vignette()}
// B5 Ripple $500M + RLUSD
function B5(t){const sq=eio(p(t,A.stable-.3,.7));bg(t,sq>.5?XB:XG);
  XL(lerp(CX,CX-260,sq),lerp(960,880,sq),lerp(lerp(0,190,eb(p(t,A.ripple-.2,.6))),110,sq)*(1+.04*Math.sin(t*4)),1,XW);
  odo('$500,000,000',420,120,XG,t,A.five-.25,1.2,1-p(t,A.stable-.4,.3));
  const ca=1-p(t,A.stable-.4,.3);
  if(ca>0){x.save();x.globalAlpha=ca;bubbleTxt('CITADEL',CX-250,620,'#fff',p(t,A.citadel-.1,.2),eb(p(t,A.citadel-.1,.4)));bubbleTxt('FORTRESS',CX+250,640,'#fff',p(t,A.fortress-.1,.2),eb(p(t,A.fortress-.1,.4)));x.restore();
    for(let i=0;i<22;i++){const st=A.citadel+R(i)*1.4;const q=p(t,st,.8);if(q<=0||q>=1)continue;const side=i%2?1:-1;T('$',lerp(640,960,ei(q))+Math.sin(q*6+i)*20,70,XG,ca*Math.sin(q*Math.PI),1,0,lerp(CX+side*250,CX,ei(q)))}}
  if(sq>0){const rq=eb(p(t,A.stable-.1,.6));const fill=eio(p(t,A.passed-.4,.9));coinTxt('RLUSD',CX+200,960,190*rq*(1+.03*Math.sin(t*3)),XB,1,Math.sin(t*1.6)*.05);ring(CX+200,960,235,0,fill,XB,10,1,34);
    for(let i=0;i<10;i++){const q=((t*.5+R(i+20))%1);x.save();x.globalAlpha=Math.sin(q*Math.PI)*.6*rq;x.fillStyle=XB;gl(XB,14);x.beginPath();x.arc(CX+200+Math.cos(i)*lerp(260,330,q),960+Math.sin(i*1.7)*lerp(260,330,q),6,0,7);x.fill();x.restore()}
    if(t>A.passed-.3){odo('$2B+',1350,180,XB,t,A.passed-.3,.8);burst(CX+200,960,p(t,A.two2,.8),XB,24,380)}
    slam('RLUSD',420,140,XB,t,A.rlusd-.1)}
  vignette()}
// B6 hated coins -> comeback
const P6=chartPts(24,60,1020,1500,520,9,30);
function B6(t){const cb=p(t,A.comebacks-.2,.25);bg(t,cb>0?XG:XR);
  const dim=1-.55*p(t,A.most-.4,.5)*(1-cb);
  for(let i=0;i<14;i++){const xx=((i*90-t*70)%1260+1260)%1260-90;const hh=60+R(i)*140;const yy=700+((i*90-t*70)%1260/1260)*500;x.save();x.globalAlpha=.22*dim*(1-cb);x.fillStyle=XR;x.fillRect(xx,yy,36,hh);x.restore()}
  const lift=eio(p(t,A.comebacks-.1,1.1));
  XL(CX,lerp(1000,820,lift),lerp(lerp(0,150,eb(p(t,A.every-.3,.6))),210,lift),dim,cb>0?XG:'#9a9aa6',Math.sin(t*2)*.05*(1-cb));
  const ws=['SCAM?','DEAD COIN','BANK COIN','BAGHOLDERS','NEVER $5'];const ps=[[CX-260,700],[CX+250,640],[CX-280,1260],[CX+270,1320],[CX,1450]];
  for(let i=0;i<5;i++){const q=eb(p(t,A.hated-.2+i*.16,.4));const pop=p(t,A.comebacks-.25+i*.05,.15);if(q<=0||pop>=1)continue;bubbleTxt(ws[i],ps[i][0],ps[i][1]+Math.sin(t*2+i)*8,XR,dim*(1-pop),q*(1+pop*.4));if(pop>0)burst(ps[i][0],ps[i][1],pop,XR,10,120,8)}
  if(t>A.cheap-.2&&cb<=0)stampTxt('ON SALE',1100,XY,p(t,A.cheap-.1,.35)*dim);
  if(cb>0){streaks(t,XG);lineChart(P6,XG,eio(p(t,A.comebacks-.1,.9)),cb,12,true);shock(CX,820,p(t,A.comebacks,.8),XG,700);fireworks(t,A.comebacks+.15);lensFlare(CX,820,p(t,A.comebacks,.1)*(1-p(t,A.comebacks+.1,.5)),XG)}
  vignette()}
function B7(t){VS(t,{s:A.so-.3,bull:A.bull,bear:A.bear,com:A.comments})}
function END3(t){CTA(t,{s:A.com-.3,com:A.com,top:A.top,ten:A.ten,send:A.ten+.75,coins:A.coins,cycle:A.cycle})}
const TRK={1:'flash',2:'zoom',3:'whip',4:'push',5:'zoom',6:'flash',7:'spin',8:'flash'};
const SCN=[[0,A.the5-.22,B1],[A.the5-.22,A.wall-.25,B2],[A.wall-.25,A.blackrock-.3,B3],[A.blackrock-.3,A.goldman-.25,B3b],[A.goldman-.25,A.ripple-.3,B4],[A.ripple-.3,A.every-.3,B5],[A.every-.3,A.so-.3,B6],[A.so-.3,A.com-.35,B7],[A.com-.35,99,END3]];
const LOGOS=['xrp'];
