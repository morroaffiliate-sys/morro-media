const A={exch:.21,nocomp:1.0,passed:2.97,bybit:3.31,kraken:3.88,okx:4.75,name:5.7,hl:6.55,platform:8.08,onchain:10.12,trade:10.94,wallet:12.38,massive:12.97,b18:14.65,positions:16.65,only:17.5,binance:18.02,clever:19.17,fees:20.5,buyback:22.36,hype:23.02,everyday:23.98,quarter:25.24,m190:26.86,revenue:28.86,launch:29.44,novc:30.76,third:31.98,users:34.88,free:35.63,risks:36.4,unlock:37.92,leverage:39.85,proved:41.87,traders:43.67,leave:44.35,better:45.77,bull:47.61,bullish:48.46,over:49.89,k65:50.47,daily:52.25,next:53.5,cycle:54.18,best:56.04,follow:57.7,end:59.6};
const SHK=[[A.bullish,16],[A.k65,10],[A.best,16],[A.passed,10],[A.okx,14],[A.hl,22],[A.b18,12],[A.buyback,10],[A.m190,14],[A.novc,16],[A.leverage,14],[A.better,12]];
const HT='#50d2c1';
// H1 leaderboard race
function H1(t){bg(t,HT);
  // bank crossed (no company)
  const ba=p(t,0,.3)*(1-p(t,A.passed-.75,.3));ic('bank',CX,520,lerp(0,220,eb(p(t,0,.6))),'#aaa',ba);ic('x',CX,520,lerp(0,260,eb(p(t,A.nocomp,.4))),RD,ba);if(t<A.passed)T('NO COMPANY HOLDS YOUR MONEY',780,58,'#fff',p(t,A.nocomp,.3)*ba);
  const ra=p(t,A.passed-.45,.3);if(ra<=0)return vignette();
  // bars: key,label,value; hyperliquid grows over time
  const hv=lerp(.15,.86,eio(p(t,A.passed-.2,A.okx-A.passed+.6)));
  const rows=[['binance','BINANCE',1.0],['bybit','BYBIT',.78],['kraken','KRAKEN',.62],['okx','OKX',.70],['hype','HYPERLIQUID',hv]];
  const srank=v=>rows.reduce((acc,r)=>acc+1/(1+Math.exp(-(r[2]-v)/0.012)),0)-0.5;
  rows.forEach(([k,lab,v],i)=>{const y=500+srank(v)*190;const isH=k==='hype';const col=isH?HT:'#6a6a76';const w=v*640;
    x.save();x.globalAlpha=ra;gl(col,isH?40:10);x.fillStyle=col;x.beginPath();x.roundRect(240,y-50,w,100,18);x.fill();x.restore();
    L(k,170,y,52,ra,isH?HT:'#888');T(lab,y,44,isH?'#0c0c10':'#fff',ra,1,0,240+w/2)});
  const hy=500+srank(hv)*190;
  [A.bybit,A.kraken,A.okx].forEach(st=>{const q=p(t,st,.5);if(q>0&&q<1)burst(240+hv*640,hy,q,HT,14,160)});
  vignette()}
// H2 logo reveal
function H2(t){bg(t,HT);const q=eb(p(t,A.name-.1,.7));const z=eb(p(t,A.hl-.1,.6));
  L('hype',CX,820,lerp(0,230,q)*(1+.04*Math.sin(t*3)),1,HT,Math.sin(t*1.5)*.05);ring(CX,820,300,0,eio(p(t,A.name,1.2)),HT,8,1,30);ring(CX,820,340+12*Math.sin(t*3),0,1,HT,2,.4*q,20);
  lensFlare(CX,820,p(t,A.hl,.15)*(1-p(t,A.hl+.2,.7)),HT);shock(CX,820,p(t,A.hl,.8),HT,600);
  if(t<A.hl-.1)slam('ITS NAME?',1280,110,'#fff',t,A.name);
  slam('HYPERLIQUID',1280,150,HT,t,A.hl);vignette()}
// H3 on-chain wallet
function H3(t){bg(t,HT);
  // chain of cubes
  for(let i=0;i<6;i++){const st=A.platform+i*.12;const q=eb(p(t,st,.5));const xx=150+i*156,yy=1180+Math.sin(t*2+i)*10;ic('cube',xx,yy,lerp(0,110,q),HT,1);if(i&&q>.5){x.save();x.strokeStyle=HT;x.lineWidth=5;gl(HT,16);x.beginPath();x.moveTo(xx-156+55,yy);x.lineTo(xx-55,yy);x.stroke();x.restore()}}
  if(t>A.onchain-.2)slam('ON-CHAIN',330,170,HT,t,A.onchain);
  // wallet
  const wq=eb(p(t,A.trade-.1,.6));ic('wallet',CX,720,lerp(0,240,wq),'#fff',1);L('metamask',CX-220,640,lerp(0,60,eb(p(t,A.wallet-.6,.4))),1,'#f6851b');L('phantom',CX+220,640,lerp(0,60,eb(p(t,A.wallet-.5,.4))),1,'#ab9ff2');
  if(t>A.trade+.4){for(let i=0;i<5;i++){const q=((t-A.trade)*.8+i/5)%1;x.save();x.globalAlpha=1-q;x.translate(CX,lerp(800,1130,eo(q)));gl(GR,20);x.fillStyle='#14281f';x.strokeStyle=GR;x.lineWidth=3;x.beginPath();x.roundRect(-110,-28,220,56,14);x.fill();x.stroke();x.shadowBlur=0;x.font='34px Anton';x.fillStyle=GR;x.textAlign='center';x.textBaseline='middle';x.fillText(i%2?'SHORT ETH':'LONG BTC',0,2);x.restore()}}
  T('YOUR OWN WALLET',1450,64,'#fff',p(t,A.wallet,.3));vignette()}
// H4 open interest
function H4(t){bg(t,HT);
  for(let i=0;i<10;i++){const q=eb(p(t,A.massive+i*.08,.5));const h=lerp(0,80+Math.pow(i/9,2)*620,q);x.save();gl(HT,20);x.fillStyle=hexa(HT,.25+.07*i);x.fillRect(110+i*88,1560-h,64,h);x.restore()}
  odo('$18,000,000,000',560,110,'#fff',t,A.b18-.2,1.6,p(t,A.b18-.3,.2));T('IN OPEN POSITIONS',700,64,HT,p(t,A.positions-.3,.3));
  if(t>A.only-.1){const a=p(t,A.only,.3);x.save();x.globalAlpha=a*.85;x.fillStyle='rgba(18,18,20,.8)';x.fillRect(-W,800,3*W,800);x.restore();
    // podium
    const pq=eb(p(t,A.only,.6));x.save();x.globalAlpha=a;x.fillStyle='#2a2a33';x.fillRect(CX-330,1250-lerp(0,300,pq),300,lerp(0,300,pq));gl(HT,30);x.fillStyle=HT;x.fillRect(CX+30,1250-lerp(0,200,pq),300,lerp(0,200,pq));x.restore();
    T('#1',1300,70,'#fff',a,1,0,CX-180);T('#2',1300,70,HT,a,1,0,CX+180);L('binance',CX-180,1250-lerp(0,300,pq)-90,lerp(0,70,pq),a,'#f0b90b');L('hype',CX+180,1250-lerp(0,200,pq)-90,lerp(0,70,pq),a,HT)}
  vignette()}
// H5 fees -> buyback flywheel + revenue
function H5(t){bg(t,HT);const cy=860;slam('THE CLEVER PART',330,130,'#fff',t,A.clever,CX,1-p(t,A.fees-.2,.3));
  if(t<A.quarter-.1){const fa=p(t,A.clever+.2,.3)*(1-p(t,A.quarter-.4,.3));
    ring(CX,cy,260,0,1,HT,6,fa*.5,10);x.save();x.globalAlpha=fa;x.translate(CX,cy);x.rotate(t*1.4);for(let i=0;i<3;i++){x.rotate(Math.PI*2/3);x.strokeStyle=HT;x.lineWidth=10;gl(HT,24);x.beginPath();x.arc(0,0,260,0,.9);x.stroke();x.fillStyle=HT;x.beginPath();x.moveTo(260*Math.cos(.9)+20,260*Math.sin(.9)-10);x.lineTo(260*Math.cos(.9)-28,260*Math.sin(.9)-6);x.lineTo(260*Math.cos(.9)-2,260*Math.sin(.9)+34);x.fill()}x.restore();
    T('FEES',cy-340,70,'#fff',fa);
    // fees coins into center, hype out
    for(let i=0;i<10;i++){const q=((t*.9+R(i))%1);const ang=R(i+3)*Math.PI*2;L('usdc',CX+Math.cos(ang)*lerp(460,60,eo(q)),cy+Math.sin(ang)*lerp(460,60,eo(q)),22,fa*(1-q),'#2775ca')}
    L('hype',CX,cy,lerp(0,120,eb(p(t,A.hype-.2,.5)))*(1+.06*Math.sin(t*6)),fa,HT,t*.6);
    if(t>A.buyback-.1)slam('BUYBACK',1340,150,HT,t,A.buyback,CX,fa);
    if(t>A.everyday-.1){const d=Math.floor(eio(p(t,A.everyday,1.0))*365);T('DAY '+d,1500,70,'#fff',p(t,A.everyday,.2)*fa)}}
  if(t>A.quarter-.35){const a=p(t,A.quarter-.3,.3);[['Q1',.65],['Q2',.82],['Q3',1]].forEach(([q,v],i)=>{const h=lerp(0,v*560,eb(p(t,A.quarter+i*.15,.6)));x.save();x.globalAlpha=a;gl(i==2?HT:'#555',i==2?30:0);x.fillStyle=i==2?HT:'#3a3a44';x.fillRect(CX-300+i*220,1460-h,160,h);x.restore();T(q,1530,50,'#aaa',a,1,0,CX-220+i*220)});
    odo('$190,000,000',560,110,HT,t,A.m190-.2,1.4,p(t,A.m190-.3,.2));T('REVENUE · LAST QUARTER',700,56,'#fff',p(t,A.revenue-.2,.3))}
  vignette()}
// H6 launch: no VC + airdrop
function H6(t){bg(t,HT);
  const ba=p(t,A.novc-.2,.3)*(1-p(t,A.third-.2,.3));ic('brief',CX,700,lerp(0,240,eb(p(t,A.novc-.2,.5))),'#aaa',ba);if(t>A.novc)stampTxt('NO VC',1000,RD,p(t,A.novc,.5)*ba);
  if(t<A.novc)slam('THE LAUNCH',330,150,'#fff',t,A.launch);{const lq=eio(p(t,A.launch,1.2));const la=p(t,A.launch,.2)*(1-p(t,A.novc-.1,.3));ic('rocket',CX,lerp(1400,500,lq),180,'#ffd60a',la);for(let k=0;k<10;k++){const q=((t*2.5+R(k))%1);x.save();x.globalAlpha=la*(1-q);x.fillStyle='#ff9f43';x.beginPath();x.arc(CX+(R(k+1)-.5)*50,lerp(1400,500,lq)+80+q*220,18*(1-q)+4,0,7);x.fill();x.restore()}}
  if(t>A.third-.3){const a=p(t,A.third-.2,.3);pie(CX,640,lerp(0,230,eb(p(t,A.third-.2,.6))),eo(p(t,A.third,.9))*.31,HT,a);T('31%',640,90,HT,p(t,A.third+.6,.3));
    for(let i=0;i<7;i++){const st=A.users-.6+i*.12;const q=eo(p(t,st,1.3));if(q<=0)continue;const xx=CX+(i-3)*130;ic('chute',xx,lerp(820,1330,q),80,HT,1,Math.sin(t*3+i)*.15*(1-q))}
    for(let i=0;i<7;i++)ic('user',CX+(i-3)*130,1440,lerp(0,80,eb(p(t,A.users-.4+i*.06,.4))),'#fff',1);
    if(t>A.free-.1)slam('FREE',1540,120,HT,t,A.free)}
  vignette()}
// H7 risks
function H7(t){bg(t,RD);slam('RISKS',330,170,RD,t,A.risks,CX,1-p(t,A.unlock-.2,.3));{const wa=p(t,A.risks,.3)*(1-p(t,A.unlock-.3,.3));const s=eb(p(t,A.risks,.5));x.save();x.globalAlpha=wa;x.translate(CX,800);x.scale(s,s);gl(RD,40);x.strokeStyle=RD;x.lineWidth=16;x.lineJoin='round';x.beginPath();x.moveTo(0,-170);x.lineTo(180,140);x.lineTo(-180,140);x.closePath();x.stroke();x.restore();T('!',820,200,RD,wa,s*(1+.05*Math.sin(t*8)))}
  if(t>A.unlock-.3){const a=p(t,A.unlock-.2,.3)*(1-p(t,A.leverage-.2,.3));ic('unlock',CX,760,lerp(0,230,eb(p(t,A.unlock-.2,.5))),RD,a,Math.sin(t*5)*.05);
    for(let i=0;i<12;i++){const q=((t*.8+R(i))%1);L('hype',CX+(R(i+4)-.5)*400*eo(q),lerp(800,1450,eo(q)),26,a*(1-q),HT,q*4)}
    T('EVERY MONTH',1500,80,'#fff',a)}
  if(t>A.leverage-.3){const a=p(t,A.leverage-.2,.3);const ang=Math.sin((t-A.leverage)*3.2)*1.1;x.save();x.globalAlpha=a;x.translate(CX,1000);x.lineWidth=36;x.lineCap='round';
      x.strokeStyle=GR;gl(GR,20);x.beginPath();x.arc(0,0,280,Math.PI*1.5,Math.PI*1.98);x.stroke();x.strokeStyle=RD;gl(RD,20);x.beginPath();x.arc(0,0,280,Math.PI*1.02,Math.PI*1.5);x.stroke();
      x.rotate(ang);x.strokeStyle='#fff';x.lineWidth=12;gl('#fff',20);x.beginPath();x.moveTo(0,0);x.lineTo(0,-250);x.stroke();x.restore();
    slam('50X',1100,150,'#fff',t,A.leverage+.2);slam('CUTS BOTH WAYS',1300,90,RD,t,A.leverage+1.0)}
  vignette()}
// H8 traders leave
function H8(t){bg(t,HT);
  for(let k=0;k<3;k++){const xx=200,yy=600+k*330;ic('bank',xx,yy,lerp(0,150,eb(p(t,A.proved-.2+k*.1,.5))),'#777',1)}
  L('hype',870,1000,lerp(0,150,eb(p(t,A.proved,.6)))*(1+.05*Math.sin(t*4)),1,HT);ring(870,1000,200,0,eio(p(t,A.proved+.2,1.2)),HT,6,1,24);
  if(t>A.leave-.3){for(let i=0;i<26;i++){const q=((t-A.leave)*.55+R(i))%1;if(t-A.leave<R(i)*1.2)continue;const k=i%3;ic('user',lerp(250,800,eo(q)),lerp(600+k*330,1000,eo(q))+Math.sin(q*6+i)*30,50,'#fff',Math.sin(q*Math.PI))}}
  slam('TRADERS LEAVE',330,140,'#fff',t,A.traders);if(t>A.better-.1)slam('FOR SOMETHING BETTER',1450,84,HT,t,A.better);vignette()}

function H9(t){bg(t,GR);
  arrows(t,GR,-1,16,p(t,A.bull,.4),1750,1);
  const ch=p(t,A.next-.2,.3);
  // logo phase
  const la=1-ch;const lq=eb(p(t,A.bull-.1,.6));
  if(la>0){L('hype',CX,880,lerp(0,200,lq)*(1+.05*Math.sin(t*5)),la,GR,Math.sin(t*1.5)*.06);ring(CX,880,260,0,eio(p(t,A.bull,1.0)),GR,8,la,30);lensFlare(CX,880,p(t,A.bullish,.15)*(1-p(t,A.bullish+.2,.6)),GR);shock(CX,880,p(t,A.bullish,.8),GR,600);
    slam('VERY BULLISH',420,150,GR,t,A.bullish,CX,la);
    if(t>A.over-.2){for(let i=0;i<40;i++){const st=A.over+R(i)*1.2;const q=eb(p(t,st,.35));const ang=R(i+3)*Math.PI*2,rad=300+R(i+6)*230;ic('user',CX+Math.cos(ang)*rad,880+Math.sin(ang)*rad*.9,lerp(0,46,q),'#fff',la*.85)}
      odo('65,000+',1300,140,'#fff',t,A.k65-.2,1.2,p(t,A.over,.2)*la);T('TRADERS EVERY DAY',1430,62,GR,p(t,A.daily,.3)*la)}}
  if(ch>0){const pts=[];for(let i=0;i<=26;i++){const u=i/26;pts.push([110+u*820,1500-Math.pow(u,1.8)*760+Math.sin(u*18)*24*(1-u)])}
    const hd=lineChart(pts,GR,eio(p(t,A.next,2.2)),ch,10,true);if(hd){L('hype',hd[0],hd[1]-70,60,ch,GR);
      const cq=eb(p(t,A.best-.1,.5));if(cq>0){x.save();x.globalAlpha=ch;x.translate(hd[0],hd[1]-160);x.scale(cq,cq);gl('#ffd60a',30);x.fillStyle='#ffd60a';x.beginPath();x.moveTo(-50,30);x.lineTo(-50,-20);x.lineTo(-25,5);x.lineTo(0,-35);x.lineTo(25,5);x.lineTo(50,-20);x.lineTo(50,30);x.closePath();x.fill();x.restore()}}
    slam('NEXT CYCLE',420,150,'#fff',t,A.next,CX,1-p(t,A.best-.3,.3));slam('TOP PERFORMER',420,140,'#ffd60a',t,A.best);burst(CX,700,p(t,A.best+.1,.8),'#ffd60a',24,500)}
  vignette()}
const SCN=[[0,A.name-.15,H1],[A.name-.15,A.platform-.15,H2],[A.platform-.15,A.massive-.15,H3],[A.massive-.15,A.clever-.1,H4],[A.clever-.1,A.launch-.15,H5],[A.launch-.15,A.risks-.15,H6],[A.risks-.15,A.proved-.2,H7],[A.proved-.2,A.bull-.2,H8],[A.bull-.2,A.follow-.35,H9],[A.follow-.35,99,END2]];
const LOGOS=['binance','bybit','kraken','okx','hype','usdc','metamask','phantom','btc','eth'];
