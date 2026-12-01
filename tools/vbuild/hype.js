// ---------- LIQUID toolkit
const GS=3,GW=360,GH=640;const GC=document.createElement('canvas');GC.width=GW;GC.height=GH;const gx=GC.getContext('2d');
const GC2=document.createElement('canvas');GC2.width=GW;GC2.height=GH;const g2=GC2.getContext('2d');let GB=[];
function gooBegin(){GB=[]}
function blob(px,py,r){if(r<=0)return;const m=x.getTransform();GB.push([(m.a*px+m.c*py+m.e)/GS,(m.b*px+m.d*py+m.f)/GS,r*Math.hypot(m.a,m.b)/GS])}
function gooEnd(col,a=1,glow=1,sharp=true){if(!GB.length||a<=0)return;
  gx.setTransform(1,0,0,1,0,0);gx.fillStyle='#000';gx.fillRect(0,0,GW,GH);gx.fillStyle='#fff';
  for(const[bx,by,br]of GB){gx.beginPath();gx.arc(bx,by,br,0,7);gx.fill()}
  g2.setTransform(1,0,0,1,0,0);g2.globalCompositeOperation='source-over';g2.filter='none';g2.fillStyle='#000';g2.fillRect(0,0,GW,GH);
  g2.filter='blur(4px) contrast(22)';g2.drawImage(GC,0,0);g2.filter='none';
  // specular highlight: shifted mask, subtract
  g2.globalCompositeOperation='multiply';const gr=g2.createLinearGradient(0,0,0,GH);gr.addColorStop(0,col);gr.addColorStop(1,col);g2.fillStyle=gr;g2.fillRect(0,0,GW,GH);g2.globalCompositeOperation='source-over';
  x.save();x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation='screen';
  x.globalAlpha=cl(a)*.55*glow;x.filter='blur(16px)';x.drawImage(GC2,0,0,W,H);x.filter='none';
  if(!sharp){x.restore();return}
  x.globalAlpha=cl(a);x.drawImage(GC2,0,0,W,H);
  // inner shine
  x.globalAlpha=cl(a)*.35;x.filter='blur(3px)';x.globalCompositeOperation='lighter';
  gx.globalCompositeOperation='destination-out';gx.setTransform(1,0,0,1,0,0);for(const[bx,by,br]of GB){gx.beginPath();gx.arc(bx+br*.25,by+br*.3,br*.95,0,7);gx.fill()}gx.globalCompositeOperation='source-over';
  x.drawImage(GC,0,0,W,H);x.filter='none';x.restore()}
// ambient lava drift in the background
function liquidAmb(t,col,a=1){gooBegin();for(let i=0;i<6;i++){const ph=R(i+40)*6.28,sp=.18+R(i+41)*.22;blob(CX+Math.sin(t*sp+ph)*420,1000+Math.cos(t*sp*.8+ph*1.3)*780,90+R(i+42)*90+Math.sin(t*1.3+i)*14)}gooEnd(hexa(col,1),.28*a,1,false)}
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
const A={exch:.21,nocomp:1.0,passed:2.97,bybit:3.31,kraken:3.88,okx:4.75,name:5.7,hl:6.55,platform:8.08,onchain:10.12,trade:10.94,wallet:12.38,massive:12.97,b18:14.65,positions:16.65,only:17.5,binance:18.02,clever:19.17,fees:20.5,buyback:22.36,hype:23.02,everyday:23.98,quarter:25.24,m190:26.86,revenue:28.86,launch:29.44,novc:30.76,third:31.98,users:34.88,free:35.63,risks:36.4,unlock:37.92,leverage:39.85,proved:41.87,traders:43.67,leave:44.35,better:45.77,bull:47.61,bullish:48.46,over:49.89,k65:50.47,daily:52.25,next:53.5,cycle:54.18,best:56.04,follow:57.7,end:59.6};
const SHK=[[A.bullish,16],[A.k65,10],[A.best,16],[A.passed,10],[A.okx,14],[A.hl,22],[A.b18,12],[A.buyback,10],[A.m190,14],[A.novc,16],[A.leverage,14],[A.better,12]];
const HT='#50d2c1';
// H1 leaderboard race
function H1(t){bg(t,HT);liquidAmb(t,HT);
  // bank crossed (no company)
  const ba=p(t,0,.3)*(1-p(t,A.passed-.75,.3));ic('bank',CX,520,lerp(0,220,eb(p(t,0,.6))),'#aaa',ba);ic('x',CX,520,lerp(0,260,eb(p(t,A.nocomp,.4))),RD,ba);if(t<A.passed)T('NO COMPANY HOLDS YOUR MONEY',780,58,'#fff',p(t,A.nocomp,.3)*ba);
  const ra=p(t,A.passed-.45,.3);if(ra<=0)return vignette();
  // bars: key,label,value; hyperliquid grows over time
  const hv=lerp(.15,.86,eio(p(t,A.passed-.2,A.okx-A.passed+.6)));
  const rows=[['binance','BINANCE',1.0],['bybit','BYBIT',.78],['kraken','KRAKEN',.62],['okx','OKX',.70],['hype','HYPERLIQUID',hv]];
  const srank=v=>rows.reduce((acc,r)=>acc+1/(1+Math.exp(-(r[2]-v)/0.012)),0)-0.5;
  rows.forEach(([k,lab,v],i)=>{const y=500+srank(v)*190;const isH=k==='hype';const col=isH?HT:'#6a6a76';const w=v*640;
    if(isH)lbarH(240,y,w,100,HT,t,ra,3);else{x.save();x.globalAlpha=ra;gl(col,10);x.fillStyle=col;x.beginPath();x.roundRect(240,y-50,w,100,18);x.fill();x.restore()}
    L(k,170,y,52,ra,isH?HT:'#888');T(lab,y,44,isH?'#0c0c10':'#fff',ra,1,0,240+w/2)});
  const hy=500+srank(hv)*190;
  [A.bybit,A.kraken,A.okx].forEach(st=>{const q=p(t,st,.9);splash(240+hv*640,hy-40,q,HT,12,.55,10);ripple(240+hv*640,hy,p(t,st,.8),HT,180,.5)});
  vignette()}
// H2 logo reveal
function H2(t){bg(t,HT);liquidAmb(t,HT);const q=eb(p(t,A.name-.1,.7));const z=eb(p(t,A.hl-.1,.6));{gooBegin();const cq=eio(p(t,A.name-.3,1.0));for(let i=0;i<14;i++){const ang=R(i+70)*6.28+t*.4,d=lerp(620+R(i+71)*300,0,cq);blob(CX+Math.cos(ang)*d,820+Math.sin(ang)*d,lerp(26+R(i+72)*30,40,cq))}const br=lerp(0,250,eb(p(t,A.name+.3,.8)));for(let k=0;k<6;k++){const a2=k/6*6.28+t*1.2;blob(CX+Math.cos(a2)*br*.28*(1+.3*Math.sin(t*3+k)),820+Math.sin(a2)*br*.28,br*.82)}gooEnd(HT,1-.55*p(t,A.hl,.6),1)}
  L('hype',CX,820,lerp(0,230,q)*(1+.04*Math.sin(t*3)),1,HT,Math.sin(t*1.5)*.05);ring(CX,820,300,0,eio(p(t,A.name,1.2)),HT,8,1,30);ring(CX,820,340+12*Math.sin(t*3),0,1,HT,2,.4*q,20);
  lensFlare(CX,820,p(t,A.hl,.15)*(1-p(t,A.hl+.2,.7)),HT);ripple(CX,1060,p(t,A.hl,1.1),HT,620);splash(CX,800,p(t,A.hl,1.0),HT,20,.9,13);
  if(t<A.hl-.1)slam('ITS NAME?',1280,110,'#fff',t,A.name);
  slam('HYPERLIQUID',1280,150,HT,t,A.hl);vignette()}
// H3 on-chain wallet
function H3(t){bg(t,HT);liquidAmb(t,HT);{const fa=p(t,A.platform,.4);gooBegin();for(let i=0;i<6;i++){const xx=150+i*156;blob(xx,1180+Math.sin(t*2+i)*10,lerp(0,46,eb(p(t,A.platform+i*.12,.5))))}for(let k=0;k<7;k++){const q=((t*.45+k/7)%1);blob(lerp(150,930,q),1180+Math.sin(q*12+t*2)*10,18+8*Math.sin(q*Math.PI))}if(t>A.trade){for(let k=0;k<6;k++){const q=((t*.55+k/6)%1);blob(CX+Math.sin(q*9+t)*12,lerp(860,1150,q*q),lerp(26,16,q))}}gooEnd(HT,fa*.9,1)}
  // chain of cubes
  for(let i=0;i<6;i++){const st=A.platform+i*.12;const q=eb(p(t,st,.5));const xx=150+i*156,yy=1180+Math.sin(t*2+i)*10;ic('cube',xx,yy,lerp(0,110,q),HT,1);if(i&&q>.5){x.save();x.strokeStyle=HT;x.lineWidth=5;gl(HT,16);x.beginPath();x.moveTo(xx-156+55,yy);x.lineTo(xx-55,yy);x.stroke();x.restore()}}
  if(t>A.onchain-.2)slam('ON-CHAIN',330,170,HT,t,A.onchain);
  // wallet
  const wq=eb(p(t,A.trade-.1,.6));ic('wallet',CX,720,lerp(0,240,wq),'#fff',1);L('metamask',CX-220,640,lerp(0,60,eb(p(t,A.wallet-.6,.4))),1,'#f6851b');L('phantom',CX+220,640,lerp(0,60,eb(p(t,A.wallet-.5,.4))),1,'#ab9ff2');
  if(t>A.trade+.4){for(let i=0;i<5;i++){const q=((t-A.trade)*.8+i/5)%1;x.save();x.globalAlpha=1-q;x.translate(CX,lerp(800,1130,eo(q)));gl(GR,20);x.fillStyle='#14281f';x.strokeStyle=GR;x.lineWidth=3;x.beginPath();x.roundRect(-110,-28,220,56,14);x.fill();x.stroke();x.shadowBlur=0;x.font='34px Anton';x.fillStyle=GR;x.textAlign='center';x.textBaseline='middle';x.fillText(i%2?'SHORT ETH':'LONG BTC',0,2);x.restore()}}
  T('YOUR OWN WALLET',1450,64,'#fff',p(t,A.wallet,.3));vignette()}
// H4 open interest
function H4(t){bg(t,HT);
  liquidAmb(t,HT);for(let i=0;i<10;i++){const q=eb(p(t,A.massive+i*.08,.7));const h=lerp(0,80+Math.pow(i/9,2)*620,q);lbarV(110+i*88,1560,64,h,hexa(HT,.35+.065*i),t,1,i,20)}
  odo('$18,000,000,000',560,110,'#fff',t,A.b18-.2,1.6,p(t,A.b18-.3,.2));T('IN OPEN POSITIONS',700,64,HT,p(t,A.positions-.3,.3));
  if(t>A.only-.1){const a=p(t,A.only,.3);x.save();x.globalAlpha=a*.85;x.fillStyle='rgba(18,18,20,.8)';x.fillRect(-W,800,3*W,800);x.restore();
    // podium
    const pq=eb(p(t,A.only,.6));x.save();x.globalAlpha=a;x.fillStyle='#2a2a33';x.fillRect(CX-330,1250-lerp(0,300,pq),300,lerp(0,300,pq));x.restore();lbarV(CX+30,1250,300,lerp(0,200,pq),HT,t,a,9);
    T('#1',1300,70,'#fff',a,1,0,CX-180);T('#2',1300,70,HT,a,1,0,CX+180);L('binance',CX-180,1250-lerp(0,300,pq)-90,lerp(0,70,pq),a,'#f0b90b');L('hype',CX+180,1250-lerp(0,200,pq)-90,lerp(0,70,pq),a,HT)}
  vignette()}
// H5 fees -> buyback flywheel + revenue
function H5(t){bg(t,HT);const cy=860;slam('THE CLEVER PART',330,130,'#fff',t,A.clever,CX,1-p(t,A.fees-.2,.3));
  if(t<A.quarter-.1){const fa=p(t,A.clever+.2,.3)*(1-p(t,A.quarter-.4,.3));
    ring(CX,cy,260,0,1,HT,6,fa*.5,10);x.save();x.globalAlpha=fa;x.translate(CX,cy);x.rotate(t*1.4);for(let i=0;i<3;i++){x.rotate(Math.PI*2/3);x.strokeStyle=HT;x.lineWidth=10;gl(HT,24);x.beginPath();x.arc(0,0,260,0,.9);x.stroke();x.fillStyle=HT;x.beginPath();x.moveTo(260*Math.cos(.9)+20,260*Math.sin(.9)-10);x.lineTo(260*Math.cos(.9)-28,260*Math.sin(.9)-6);x.lineTo(260*Math.cos(.9)-2,260*Math.sin(.9)+34);x.fill()}x.restore();
    T('FEES',cy-340,70,'#fff',fa);
    // fees coins into center, hype out
    gooBegin();for(let i=0;i<14;i++){const q=((t*.55+R(i))%1);const ang=R(i+3)*Math.PI*2+q*3.5;const d=lerp(440,30,eio(q));blob(CX+Math.cos(ang)*d,cy+Math.sin(ang)*d,lerp(14,30,q))}blob(CX,cy,lerp(0,95,eb(p(t,A.hype-.4,.6)))*(1+.08*Math.sin(t*5)));gooEnd(HT,fa,1);for(let i=0;i<6;i++){const q=((t*.9+R(i))%1);const ang=R(i+3)*Math.PI*2+q*3.5;L('usdc',CX+Math.cos(ang)*lerp(460,80,eo(q)),cy+Math.sin(ang)*lerp(460,80,eo(q)),20,fa*(1-q)*.8,'#2775ca')}
    L('hype',CX,cy,lerp(0,120,eb(p(t,A.hype-.2,.5)))*(1+.06*Math.sin(t*6)),fa,HT,t*.6);
    if(t>A.buyback-.1)slam('BUYBACK',1340,150,HT,t,A.buyback,CX,fa);splash(CX,cy,p(t,A.buyback,1.0),HT,18,.8,12);
    if(t>A.everyday-.1){const d=Math.floor(eio(p(t,A.everyday,1.0))*365);T('DAY '+d,1500,70,'#fff',p(t,A.everyday,.2)*fa)}}
  if(t>A.quarter-.35){const a=p(t,A.quarter-.3,.3);[['Q1',.65],['Q2',.82],['Q3',1]].forEach(([q,v],i)=>{const h=lerp(0,v*560,eb(p(t,A.quarter+i*.15,.8)));lbarV(CX-300+i*220,1460,160,h,i==2?HT:'#4a4a56',t,a,i+20,i==2?30:0);T(q,1530,50,'#aaa',a,1,0,CX-220+i*220)});
    odo('$190,000,000',560,110,HT,t,A.m190-.2,1.4,p(t,A.m190-.3,.2));T('REVENUE · LAST QUARTER',700,56,'#fff',p(t,A.revenue-.2,.3))}
  vignette()}
// H6 launch: no VC + airdrop
function H6(t){bg(t,HT);liquidAmb(t,HT);
  const ba=p(t,A.novc-.2,.3)*(1-p(t,A.third-.2,.3));ic('brief',CX,700,lerp(0,240,eb(p(t,A.novc-.2,.5))),'#aaa',ba);if(t>A.novc)stampTxt('NO VC',1000,RD,p(t,A.novc,.5)*ba);
  if(t<A.novc)slam('THE LAUNCH',330,150,'#fff',t,A.launch);{const lq=eio(p(t,A.launch,1.2));const la=p(t,A.launch,.2)*(1-p(t,A.novc-.1,.3));ic('rocket',CX,lerp(1400,500,lq),180,'#ffd60a',la);for(let k=0;k<10;k++){const q=((t*2.5+R(k))%1);x.save();x.globalAlpha=la*(1-q);x.fillStyle='#ff9f43';x.beginPath();x.arc(CX+(R(k+1)-.5)*50,lerp(1400,500,lq)+80+q*220,18*(1-q)+4,0,7);x.fill();x.restore()}}
  if(t>A.third-.3){const a=p(t,A.third-.2,.3);pie(CX,640,lerp(0,230,eb(p(t,A.third-.2,.6))),eo(p(t,A.third,.9))*.31,HT,a);T('31%',640,90,HT,p(t,A.third+.6,.3));
    for(let i=0;i<7;i++){const st=A.users-.6+i*.12;const q=eo(p(t,st,1.3));if(q<=0)continue;const xx=CX+(i-3)*130;ic('chute',xx,lerp(820,1330,q),80,HT,1,Math.sin(t*3+i)*.15*(1-q))}
    for(let i=0;i<7;i++)ic('user',CX+(i-3)*130,1440,lerp(0,80,eb(p(t,A.users-.4+i*.06,.4))),'#fff',1);
    if(t>A.free-.1){slam('FREE',1540,120,HT,t,A.free);splash(CX,1440,p(t,A.free,1.0),HT,18,.7,11)}}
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
function H8(t){bg(t,HT);liquidAmb(t,HT);if(t>A.leave-.3){gooBegin();for(let i=0;i<18;i++){const q=((t-A.leave)*.5+R(i+90))%1;if(t-A.leave<R(i+90)*1.2)continue;const k=i%3;blob(lerp(260,820,eo(q)),lerp(600+k*330,1000,eo(q))+Math.sin(q*6+i)*30,lerp(22,34,q))}blob(870,1000,lerp(150,230,eb(p(t,A.leave,2.5)))*(1+.05*Math.sin(t*4)));gooEnd(HT,.85,1)}
  for(let k=0;k<3;k++){const xx=200,yy=600+k*330;ic('bank',xx,yy,lerp(0,150,eb(p(t,A.proved-.2+k*.1,.5))),'#777',1)}
  L('hype',870,1000,lerp(0,150,eb(p(t,A.proved,.6)))*(1+.05*Math.sin(t*4)),1,HT);ring(870,1000,200,0,eio(p(t,A.proved+.2,1.2)),HT,6,1,24);
  if(t>A.leave-.3){for(let i=0;i<26;i++){const q=((t-A.leave)*.55+R(i))%1;if(t-A.leave<R(i)*1.2)continue;const k=i%3;ic('user',lerp(250,800,eo(q)),lerp(600+k*330,1000,eo(q))+Math.sin(q*6+i)*30,50,'#fff',Math.sin(q*Math.PI))}}
  slam('TRADERS LEAVE',330,140,'#fff',t,A.traders);if(t>A.better-.1)slam('FOR SOMETHING BETTER',1450,84,HT,t,A.better);vignette()}

function H9(t){bg(t,GR);liquidAmb(t,GR);
  arrows(t,GR,-1,16,p(t,A.bull,.4),1750,1);
  const ch=p(t,A.next-.2,.3);
  // logo phase
  const la=1-ch;const lq=eb(p(t,A.bull-.1,.6));
  if(la>0){L('hype',CX,880,lerp(0,200,lq)*(1+.05*Math.sin(t*5)),la,GR,Math.sin(t*1.5)*.06);ring(CX,880,260,0,eio(p(t,A.bull,1.0)),GR,8,la,30);lensFlare(CX,880,p(t,A.bullish,.15)*(1-p(t,A.bullish+.2,.6)),GR);ripple(CX,1150,p(t,A.bullish,1.1),GR,600);splash(CX,870,p(t,A.bullish,1.0),GR,22,1,13);
    slam('VERY BULLISH',420,150,GR,t,A.bullish,CX,la);
    if(t>A.over-.2){for(let i=0;i<40;i++){const st=A.over+R(i)*1.2;const q=eb(p(t,st,.35));const ang=R(i+3)*Math.PI*2,rad=300+R(i+6)*230;ic('user',CX+Math.cos(ang)*rad,880+Math.sin(ang)*rad*.9,lerp(0,46,q),'#fff',la*.85)}
      odo('65,000+',1300,140,'#fff',t,A.k65-.2,1.2,p(t,A.over,.2)*la);T('TRADERS EVERY DAY',1430,62,GR,p(t,A.daily,.3)*la)}}
  if(ch>0){const pts=[];for(let i=0;i<=26;i++){const u=i/26;pts.push([110+u*820,1500-Math.pow(u,1.8)*760+Math.sin(u*18)*24*(1-u)])}
    const pr=eio(p(t,A.next,2.2));const hd=lineChart(pts,GR,pr,ch,10,true);for(let i=0;i<16;i++){const u=R(i+100)*pr;const px=110+u*820;const top=1500-Math.pow(u,1.8)*760;const q=((t*.4+R(i+101))%1);const py=lerp(1500,top+20,q);x.save();x.globalAlpha=ch*.5*(1-q);x.strokeStyle='#fff';x.lineWidth=2;x.beginPath();x.arc(px+Math.sin(t*4+i)*6,py,3+R(i+102)*6,0,7);x.stroke();x.restore()}if(hd){L('hype',hd[0],hd[1]-70,60,ch,GR);
      const cq=eb(p(t,A.best-.1,.5));if(cq>0){x.save();x.globalAlpha=ch;x.translate(hd[0],hd[1]-160);x.scale(cq,cq);gl('#ffd60a',30);x.fillStyle='#ffd60a';x.beginPath();x.moveTo(-50,30);x.lineTo(-50,-20);x.lineTo(-25,5);x.lineTo(0,-35);x.lineTo(25,5);x.lineTo(50,-20);x.lineTo(50,30);x.closePath();x.fill();x.restore()}}
    slam('NEXT CYCLE',420,150,'#fff',t,A.next,CX,1-p(t,A.best-.3,.3));slam('TOP PERFORMER',420,140,'#ffd60a',t,A.best);burst(CX,700,p(t,A.best+.1,.8),'#ffd60a',24,500)}
  vignette()}
const TRK={1:'liquid',2:'liquid',3:'liquid',4:'liquid',5:'liquid',8:'liquid'};
const SCN=[[0,A.name-.15,H1],[A.name-.15,A.platform-.15,H2],[A.platform-.15,A.massive-.15,H3],[A.massive-.15,A.clever-.1,H4],[A.clever-.1,A.launch-.15,H5],[A.launch-.15,A.risks-.15,H6],[A.risks-.15,A.proved-.2,H7],[A.proved-.2,A.bull-.2,H8],[A.bull-.2,A.follow-.35,H9],[A.follow-.35,99,END2]];
const LOGOS=['binance','bybit','kraken','okx','hype','usdc','metamask','phantom','btc','eth'];
