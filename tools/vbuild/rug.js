const A={ninety:.16,gone:1.46,candle:3.0,rug:4.29,how:5.44,launch:6.61,hype:8.4,rush:9.51,explodes:11.49,then:12.36,pull:13.25,zero:15.43,nobody:16.06,y21:17.48,squid:19.39,pumped:20.24,million:21.25,buyers2:22.95,cashed:24.76,vanished:28.04,year:28.85,stole:30.53,b28:31.46,notjust:33.46,y25:35.69,arg:38.03,crashed:39.16,hours:41.09,flags:42.05,anon:44.72,liq:46.15,wallets:47.8,thousand:50.08,cant:52.95,own:54.21,follow:55.12,end:56.9};
const SHK=[[A.gone,30],[A.rug+.3,20],[A.zero,26],[A.vanished,16],[A.b28,18],[A.crashed,22],[A.cant,8],[A.own,14]];
const SQ='#ff2d87';

function villain(cx,cy,s,a=1,t=0,laptop=true,seed=0){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s,s);
  const fl=.85+.15*Math.sin(t*23+seed*5)*Math.sin(t*7+seed);
  const g=x.createRadialGradient(0,30,10,0,30,300);g.addColorStop(0,`rgba(255,30,50,${.5*fl})`);g.addColorStop(1,'rgba(255,30,50,0)');x.fillStyle=g;x.fillRect(-320,-300,640,620);
  x.lineJoin='round';
  for(const sg of[-1,1]){x.beginPath();x.moveTo(sg*26,-120);x.quadraticCurveTo(sg*66,-150,sg*62,-200);x.quadraticCurveTo(sg*46,-152,sg*8,-132);x.closePath();x.fillStyle='#e0202f';x.shadowColor='#ff2a40';x.shadowBlur=22;x.fill()}
  x.fillStyle='#0b0b0f';x.strokeStyle='#ff3b4f';x.lineWidth=4;x.shadowColor='#ff2a40';x.shadowBlur=26;
  x.beginPath();x.moveTo(-128,160);x.lineTo(-128,70);x.quadraticCurveTo(-128,-6,0,-6);x.quadraticCurveTo(128,-6,128,70);x.lineTo(128,160);x.closePath();x.fill();x.stroke();
  x.beginPath();x.arc(0,-76,64,0,7);x.fill();x.stroke();
  const bl=Math.sin(t*2.1+seed*3)>.985?.12:1;x.shadowColor='#ff2030';x.shadowBlur=22;x.fillStyle='#ff4040';for(const sg of[-1,1]){x.beginPath();x.ellipse(sg*23,-70,11,7.5*bl,sg*.25,0,7);x.fill()}
  x.strokeStyle='#ff6060';x.lineWidth=8;x.lineCap='round';x.shadowBlur=10;for(const sg of[-1,1]){x.beginPath();x.moveTo(sg*44,-100);x.lineTo(sg*9,-84);x.stroke()}
  x.strokeStyle='#ff4040';x.lineWidth=5;x.beginPath();x.moveTo(-26,-48);x.quadraticCurveTo(0,-30,26,-48);x.stroke();
  if(laptop){x.shadowBlur=0;
    for(const sg of[-1,1]){const by=Math.sin(t*16+sg*1.7+seed)*5;x.fillStyle='#0b0b0f';x.strokeStyle='#ff3b4f';x.lineWidth=3;x.beginPath();x.ellipse(sg*92,150+by,26,15,0,0,7);x.fill();x.stroke()}
    x.fillStyle='#17171d';x.strokeStyle='#44444f';x.lineWidth=3;x.beginPath();x.moveTo(-158,166);x.lineTo(-138,34);x.lineTo(138,34);x.lineTo(158,166);x.closePath();x.fill();x.stroke();
    x.globalCompositeOperation='lighter';const g2=x.createLinearGradient(0,40,0,-150);g2.addColorStop(0,`rgba(255,30,50,${.5*fl})`);g2.addColorStop(1,'rgba(255,30,50,0)');x.fillStyle=g2;x.beginPath();x.moveTo(-138,36);x.lineTo(-170,-150);x.lineTo(170,-150);x.lineTo(138,36);x.closePath();x.fill();x.globalCompositeOperation='source-over';
    x.fillStyle=`rgba(255,60,70,${.8*fl})`;x.shadowColor='#ff2030';x.shadowBlur=16;x.beginPath();x.arc(0,98,15,0,7);x.fill();x.shadowBlur=0;
    x.fillStyle='#2a2a33';x.beginPath();x.roundRect(-184,164,368,16,6);x.fill()}
  x.restore()}
// R1 hook
function R1(t){bg(t,t<A.gone?GR:RD);
  const base=1300,cx=CX;const up=eo(p(t,0,1.2));// green candle pumping
  const gH=lerp(40,620,up);const dq=eio(p(t,A.gone-.05,.5));
  x.save();if(t<A.rug+.2){x.fillStyle=GR;gl(GR,30);x.fillRect(cx-150-40,base-gH,80,gH);x.fillRect(cx-150-4,base-gH-40,8,gH+60)}x.restore();
  if(t>A.gone-.05){x.save();x.fillStyle=RD;gl(RD,40);const rH=lerp(0,gH+420,dq);x.fillRect(cx+20,base-gH,90,rH);x.fillRect(cx+61,base-gH-30,8,rH+50);x.restore();shock(cx+65,base-gH+lerp(0,gH+420,dq),p(t,A.gone+.4,.7),RD,400)}
  slam('−99%',420,260,RD,t,A.gone,CX,1-p(t,A.rug-.2,.3));
  // rug pulled
  if(t>A.candle){const rq=eio(p(t,A.rug,.5));const ry=1450,rx=lerp(CX,-800,rq);x.save();x.translate(rx,ry);gl(RD,20);x.fillStyle='#8b1d2c';x.beginPath();x.roundRect(-420,-30,840,60,8);x.fill();x.strokeStyle='#ffcf6a';x.lineWidth=5;x.setLineDash([16,10]);x.strokeRect(-405,-20,810,40);x.setLineDash([]);x.restore();
    const fall=ei(p(t,A.rug+.25,.7));coinTxt('NEW',CX,lerp(1330,1950,fall),110,'#7b5cff',1,fall*3);villain(lerp(-200,170,eo(p(t,A.rug-.5,.5))),1290,.62,p(t,A.rug-.5,.3),t,false,1);
    slam('RUG PULL',420,200,RD,t,A.rug+.1)}
  vignette()}
// R2 how it works
function R2(t){bg(t,t<A.then?GR:RD);slam('HOW IT WORKS',330,140,'#fff',t,A.how,CX,1-p(t,A.hype-.2,.3));{const ha=p(t,A.how,.3)*(1-p(t,A.launch+.2,.3));villain(CX,1060,lerp(0,1.05,eb(p(t,A.how,.5))),ha,t,true,2);for(let i=0;i<8;i++){const q=((t*1.5+R(i))%1);T('+',760-q*200,50+R(i)*30,'#7b5cff',ha*(1-q),1,0,CX+(R(i+3)-.5)*300)}}
  const cq=eb(p(t,A.launch,.6));const cy=700;
  // chart behind
  const pts=[];for(let i=0;i<=20;i++){const u=i/20;pts.push([120+u*840,lerp(1500,1500-u*u*u*700,1)])}
  const crash=eio(p(t,A.pull+.3,1.6));
  if(t>A.rush){const pr=eio(p(t,A.rush,2.3));const pts2=pts.map(([a,b],i)=>[a,b]);if(crash>0){pts2.push([980,lerp(800,1500,crash)])}lineChart(pts2,crash>0?RD:GR,crash>0?1:pr,crash>0?1:1-.75*p(t,A.then,.4),10,true)}
  coinTxt('$NEW',CX,cy,lerp(0,130,cq)*(1+.05*Math.sin(t*4)),'#7b5cff',1-p(t,A.zero,.4)*.6,Math.sin(t*2)*.1);
  // hype bubbles
  const H=[['🚀 100X',-300,-200],['TO THE MOON',260,-230],['DON\'T MISS IT',-280,180],['NEXT 1000X 💎',280,170]];
  H.forEach(([s,dx,dy],i)=>{const st=A.hype+i*.25;const a=p(t,st,.2)*(1-p(t,A.rush+.6,.4));bubbleTxt(s,CX+dx*.95,cy+dy*1.3+Math.sin(t*3+i)*8,'#ffd60a',a,lerp(.6,1.5,eb(p(t,st,.4))))});
  // buyers rushing in
  if(t>A.rush&&t<A.pull+.5){for(let i=0;i<14;i++){const q=((t-A.rush)*.9+R(i))%1;const sx=R(i+3)<.5?-60:W+60;ic('user',lerp(sx,CX,eo(q)),lerp(1600,cy,eo(q))+Math.sin(i)*40,60,'#fff',(1-q)*.9)}}
  if(t>A.explodes-.1&&t<A.then)slam('PUMP',300,170,GR,t,A.explodes);
  // devs pull liquidity: pool draining
  if(t>A.then-.1){const pa=p(t,A.then,.3);const lvl=1-eio(p(t,A.pull,1.4));x.save();x.globalAlpha=pa;x.strokeStyle='#5ad8ff';x.lineWidth=6;gl('#5ad8ff',20);const pf=1-p(t,A.zero-.3,.4);x.globalAlpha=pa*pf;x.strokeRect(240,1080,600,260);x.fillStyle='rgba(90,216,255,.35)';x.fillRect(243,1080+260*(1-lvl),594,Math.max(0,260*lvl-3));x.restore();T('LIQUIDITY',1040,52,'#5ad8ff',pa*pf);
    villain(920,930,lerp(0,.62,eb(p(t,A.then+.2,.5))),1-p(t,A.zero-.3,.4),t,true,3);
    if(lvl<1){for(let i=0;i<12;i++){const q=((t*1.3+R(i))%1);L('usdc',lerp(540,940,eo(q)),lerp(1300,1010,eo(q)),22,(1-q)*pa*(lvl>0.02?1:0),'#2775ca')}}}
  if(t>A.zero-.1){slam('$0',300,220,RD,t,A.zero,CX,1-p(t,A.nobody-.2,.3))}
  // cannot sell
  if(t>A.nobody-.1){const sa=p(t,A.nobody,.2);const sh=Math.sin(t*60)*14*(1-p(t,A.nobody+.5,.6));x.save();x.globalAlpha=sa;x.translate(CX+sh,420);gl(RD,30);x.fillStyle='#2a1418';x.strokeStyle=RD;x.lineWidth=5;x.beginPath();x.roundRect(-200,-60,400,120,24);x.fill();x.stroke();x.shadowBlur=0;x.font='70px Anton';x.fillStyle=RD;x.textAlign='center';x.textBaseline='middle';x.fillText('SELL',-20,4);x.restore();ic('lock',CX+140,420,70,RD,sa);
    cursor(CX+80,470,sa,p(t,A.nobody+.15,.35))}
  vignette()}
// R3 squid game
function R3(t){bg(t,t<A.buyers2?SQ:RD);
  slam('2021',330,200,'#fff',t,A.y21,CX,1-p(t,A.squid-.2,.3));
  const sq=eb(p(t,A.y21+.5,.6));coinTxt('SQUID',CX,640,lerp(0,130,sq)*(1+.04*Math.sin(t*5)),SQ,1,Math.sin(t*2)*.08);
  if(t>A.squid)T('SQUID GAME TOKEN',840,70,SQ,p(t,A.squid+.2,.25));
  // parabolic chart
  const pts=[];for(let i=0;i<=24;i++){const u=i/24;pts.push([110+u*860,1560-Math.pow(u,6)*620])}
  const pr=eio(p(t,A.pumped,1.6));const dump=eio(p(t,A.vanished-.1,.7));
  if(t>A.pumped-.1){const P=dump>0?[...pts,[1000,lerp(940,1580,dump)]]:pts;lineChart(P,dump>0?RD:GR,dump>0?1:pr,1,9,true)}
  if(t>A.million-.4&&t<A.cashed)odo('+20,000,000%',1080,96,GR,t,A.million-.3,1.2,p(t,A.million-.35,.2)*(1-p(t,A.buyers2-.1,.3)));
  // buyers locked
  if(t>A.buyers2-.1&&t<A.cashed+.4){const a=p(t,A.buyers2,.2)*(1-p(t,A.cashed,.3));for(let i=0;i<5;i++){const xx=CX+(i-2)*150;ic('wallet',xx,1120,90,'#ccc',a*eo(p(t,A.buyers2+i*.08,.3)));ic('lock',xx+30,1090,lerp(0,50,eb(p(t,A.buyers2+.4+i*.08,.3))),RD,a)}T("CAN'T SELL",1270,90,RD,a)}
  // devs cash out
  if(t>A.cashed-.1){const ca=p(t,A.cashed,.2)*(1-p(t,A.vanished+.2,.4));villain(CX,1120,lerp(0,.95,eb(p(t,A.cashed,.5))),ca,t,true,4);for(let i=0;i<16;i++){const q=((t*1.1+R(i))%1);L('usdc',CX+(R(i+5)-.5)*500*eo(q),lerp(1150,850,eo(q)),26,(1-q)*ca,'#2775ca')}
    odo('$3,380,000',1380,100,'#fff',t,A.cashed+.4,1.4,ca)}
  if(t>A.vanished-.1){const v=p(t,A.vanished,.6);for(let i=0;i<18;i++){const a=R(i)*Math.PI*2,r=eo(v)*260;x.save();x.globalAlpha=(1-v)*.5;x.fillStyle='#888';x.beginPath();x.arc(CX+Math.cos(a)*r,1150+Math.sin(a)*r*.6,30+R(i+2)*30,0,7);x.fill();x.restore()}slam('VANISHED',1380,130,RD,t,A.vanished)}
  vignette()}
// R4 2.8B
function R4(t){bg(t,RD);
  for(let i=0;i<34;i++){const q=((t*.45+R(i))%1);L(['usdc','eth','btc','sol'][i%4],R(i+2)*W,lerp(-100,H+100,q),18+R(i+4)*14,.55,RD,q*6)}
  slam('2021',360,120,'#fff',t,A.year);
  odo('$2,800,000,000',900,110,RD,t,A.b28-.4,1.5,p(t,A.stole-.1,.2));T('STOLEN BY RUG PULLS',1050,70,'#fff',p(t,A.b28+.4,.3));
  for(let i=0;i<6;i++){const q=eb(p(t,A.stole+i*.12,.5));ic('skull',CX+(i-2.5)*130,1300,lerp(0,90,q),RD,1,Math.sin(t*3+i)*.1)}
  vignette()}
// R5 argentina
function R5(t){bg(t,'#74acdf');
  for(let i=0;i<5;i++){const q=eb(p(t,A.notjust+i*.1,.4))*(1-p(t,A.y25,.3));villain(CX+(i-2)*175,740,lerp(0,.52,q),1,t,false,i+5)}
  if(t>A.notjust+.4&&t<A.y25+.3)ic('x',CX,700,lerp(0,700,eb(p(t,A.notjust+.6,.4))),RD,1-p(t,A.y25,.3));
  slam('2025',330,200,'#fff',t,A.y25,CX,1);
  const fa=p(t,A.y25+.6,.4);flagWaveImg(IM.flag_ar,CX,620,lerp(300,640,eo(p(t,A.y25+.6,.7))),lerp(190,400,eo(p(t,A.y25+.6,.7))),t,fa);
  if(t>A.arg)T("PRESIDENT'S COIN",920,70,'#fff',p(t,A.arg+.2,.3));
  if(t>A.crashed-.2){const pts=[[140,1100],[300,1060],[420,1000],[480,980],[560,1380],[700,1430],[940,1470]];lineChart(pts,RD,eio(p(t,A.crashed-.2,1.2)),1,9,true);slam('−90%',1150,170,RD,t,A.crashed+.3)}
  if(t>A.hours-.2){const ha=p(t,A.hours-.1,.2);ic('clock',CX+300,1560,110,'#fff',ha,0);x.save();x.globalAlpha=ha;x.translate(CX+300,1560);x.rotate(t*12);x.strokeStyle='#fff';x.lineWidth=6;x.beginPath();x.moveTo(0,0);x.lineTo(0,-40);x.stroke();x.restore();T('HOURS',1560,80,'#fff',ha,1,0,CX-60)}
  vignette()}
// R6 red flags
function R6(t){bg(t,RD);const F=[[A.anon,'mask','ANONYMOUS TEAM'],[A.liq,'unlock','LIQUIDITY NOT LOCKED'],[A.wallets,'pie','FEW WALLETS HOLD IT ALL'],[A.thousand,'rocket','"GUARANTEED 1000X"']];
  slam('RED FLAGS',330,150,RD,t,A.flags+.2);{const fa=p(t,A.flags,.3)*(1-p(t,A.anon-.3,.3));ic('flag',CX,1000,lerp(0,320,eb(p(t,A.flags,.6))),RD,fa,Math.sin(t*5)*.08)}
  // waving flags header
  for(let i=0;i<4;i++){const st=F[i][0];const a=p(t,st-.1,.3);ic('flag',CX-270+i*180,560,lerp(0,90,eb(p(t,st-.1,.4))),RD,a,Math.sin(t*4+i)*.06)}
  F.forEach(([st,icn,label],i)=>{const nx=i<3?F[i+1][0]:A.cant+1;const a=p(t,st-.1,.25)*(1-p(t,nx-.25,.25));if(a<=0)return;const s=eb(p(t,st-.1,.5));
    if(icn==='pie'){pie(CX,1000,lerp(0,210,s),eo(p(t,st,.8))*.82,RD,a);for(let k=0;k<3;k++)ic('wallet',CX+(k-1)*120,1000+Math.sin(t*3+k)*6,lerp(0,70,s),'#fff',a*.9)}
    else ic(icn,CX,1000,lerp(0,300,s),icn==='rocket'?'#ffd60a':RD,a,icn==='rocket'?Math.sin(t*6)*.05:0);
    if(icn==='rocket'){for(let k=0;k<8;k++){const q=((t*2+R(k))%1);x.save();x.globalAlpha=a*(1-q);x.fillStyle='#ff9f43';x.beginPath();x.arc(CX+(R(k+1)-.5)*40,1160+q*200,14*(1-q)+3,0,7);x.fill();x.restore()}}
    T(label,1350,84,'#fff',a,lerp(1.3,1,eb(p(t,st,.4))))});
  vignette()}
// R7 closer
function R7(t){bg(t,RD);slam("IF YOU CAN'T",700,130,'#fff',t,A.cant-.05);slam('SELL IT,',840,130,'#fff',t,A.cant+.4);slam("YOU DON'T",1040,130,RD,t,A.own-.05);slam('OWN IT.',1180,150,RD,t,A.own+.35);vignette()}
function cursor(cx,cy,a,click){if(a<=0)return;x.save();x.globalAlpha=a;if(click>0&&click<1){x.strokeStyle='rgba(255,255,255,'+(1-click)+')';x.lineWidth=4;x.beginPath();x.arc(cx,cy,10+click*50,0,7);x.stroke()}x.translate(cx,cy);x.scale(1.3,1.3);x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=2;x.beginPath();x.moveTo(0,0);x.lineTo(0,34);x.lineTo(9,26);x.lineTo(19,44);x.lineTo(25,41);x.lineTo(16,23);x.lineTo(28,23);x.closePath();x.fill();x.stroke();x.restore()}
const SCN=[[0,A.how-.15,R1],[A.how-.15,A.y21-.15,R2],[A.y21-.15,A.year-.15,R3],[A.year-.15,A.notjust-.15,R4],[A.notjust-.15,A.flags-.2,R5],[A.flags-.2,A.cant-.2,R6],[A.cant-.2,A.follow-.35,R7],[A.follow-.35,99,END2]];
const LOGOS=['btc','eth','usdc','sol','flag_ar'];
