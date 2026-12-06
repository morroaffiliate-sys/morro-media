const A={can:at('can'),nsa:at('nsa'),warned:at('warned'),ai:at('ai'),quantum:at('quantum'),enc:at('encryption'),crypto:at('crypto'),crashed:at('crashed'),here:at('here'),wallet:at('wallet'),priv:at('private'),key:at('key'),powerful:at('powerful'),theory:at('theory'),work:at('work'),key2:at('key',2),but:at('but'),machine:at('machine'),exist:at('exist'),today:at('today'),us:at('us'),agency:at('agency'),no:at('no'),threat:at('threat'),ripple:at('ripple'),speeding:at('speeding'),plans:at('plans'),so:at('so'),panic:at('panic'),sell:at('sell'),never:at('never'),recovery:at('recovery'),phrase:at('phrase'),promise:at('promise'),danger:at('danger'),now:at('now'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.3,24],[A.crashed,26],[A.key2,10],[A.no,10],[A.sell,12],[A.never,14],[A.danger,22]];
const QP='#8b5cff';
function lock2(cx,cy,s,col,open,a=1){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s,s);gl(col,34);x.strokeStyle=col;x.lineWidth=24;x.lineCap='round';x.save();x.translate(0,-open*90);x.rotate(open*.5);x.beginPath();x.moveTo(-70,-20);x.lineTo(-70,-90);x.arc(0,-90,70,Math.PI,0);x.lineTo(70,-20);x.stroke();x.restore();x.fillStyle='#17171d';x.lineWidth=10;x.beginPath();x.roundRect(-130,-30,260,200,34);x.fill();x.stroke();x.restore()}
function key2(cx,cy,s,col,a=1,rot=0){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.strokeStyle=col;x.lineWidth=18;x.lineCap='round';gl(col,30);x.beginPath();x.arc(-90,0,55,0,7);x.stroke();x.beginPath();x.moveTo(-35,0);x.lineTo(130,0);x.moveTo(90,0);x.lineTo(90,40);x.moveTo(125,0);x.lineTo(125,30);x.stroke();x.restore()}
function chipQ(cx,cy,s,col,a,t,dash=false){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.scale(s,s);gl(col,40);x.strokeStyle=col;x.lineWidth=8;if(dash){x.setLineDash([20,16]);x.lineDashOffset=-t*40}x.beginPath();x.roundRect(-130,-130,260,260,26);x.stroke();for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(i*45,-130);x.lineTo(i*45,-180);x.moveTo(i*45,130);x.lineTo(i*45,180);x.moveTo(-130,i*45);x.lineTo(-180,i*45);x.moveTo(130,i*45);x.lineTo(180,i*45);x.stroke()}x.setLineDash([]);for(let i=0;i<9;i++){const c=i%3,r=Math.floor(i/3);dot(-70+c*70,-70+r*70,10,col,dash?.3:.5+.5*Math.sin(t*6+i),20)}x.restore()}
// Q1 hook: quantum chip locks onto XRP
function Q1(t){bg(t,QP);codeRain(t,.35,QP);const u=t-.1;
  const q=eb(p(u,0,.5));XL(CX,1080,170*q*(1+.03*Math.sin(t*8)),1,'#fff',0);
  chipQ(CX,560,.9*eb(p(u,.2,.5)),QP,1,t);const bq=p(u,.7,1);if(bq>0){for(let i=0;i<4;i++)line(CX+(i-1.5)*40,690,CX+(i-1.5)*14,920,QP,8,.7*(.6+.4*Math.sin(t*30+i)))}
  ring(CX,1080,lerp(700,230,eo(p(u,.1,.6))),t,1,XR,10,1,30);if(u>.6){for(let i=0;i<4;i++){x.save();x.translate(CX,1080);x.rotate(i*1.571+t);line(250,0,330,0,XR,12,1);x.restore()}}
vignette()}
// Q2 NSA warning, AI + quantum, crypto crashed
function Q2(t){const cr=p(t,A.crypto-.15,.3);bg(t,cr>0?XR:QP);
  if(cr<1){x.save();x.globalAlpha=1-cr;const q=eb(p(t,A.nsa-.2,.5));x.translate(CX,780);x.scale(q,q);card(0,0,640,300,XR,1);T('NSA',-40,150,'#fff',1,1,0,0);T('WARNING',90,70,XR,.6+.4*Math.sin(t*10),1,0,0);x.restore();
    const aq=eb(p(t,A.ai-.1,.4));if(aq>0){x.save();x.globalAlpha=1-cr;T('AI',1210,150,'#fff',aq,aq,0,CX-220);x.restore()}chipQ(CX+220,1180,.6*eb(p(t,A.quantum-.1,.4)),QP,1-cr,t);
    if(t>A.enc-.3){lock2(CX,1440,.45*eb(p(t,A.enc-.3,.4)),'#fff',0,1-cr);cracks(CX,1440,p(t,A.enc+.1,.4)*(1-cr),'#fff',220)}}
  if(cr>0){const k=eio(p(t,A.crypto,1));lineChart([[60,560],[260,640],[380,600],[560,980],[680,920],[1000,1460]],XR,k,cr,20,true);
    ['btc','eth','xrp'].forEach((c,i)=>{const fq=ei(p(t,A.crashed-.2+i*.12,.9));L(c,300+i*240,lerp(700,1600,fq),80,cr,XR,fq*4)});slam('CRYPTO CRASHED',420,140,XR,t,A.crashed-.15)}
  vignette()}
// Q3 private key, quantum could work it out in theory
function Q3(t){bg(t,QP);const q=eb(p(t,A.wallet-.3,.5));
  ic('wallet',CX,1250,300*q,'#fff',1);key2(CX,lerp(1250,860,eo(p(t,A.priv-.2,.6))),.9*eb(p(t,A.priv-.2,.5)),YL,1,Math.sin(t*2)*.08);
  if(t>A.powerful-.3){const cq=eb(p(t,A.powerful-.3,.5));chipQ(CX,500,.6*cq,QP,1,t);const br=eio(p(t,A.work-.3,1.2));
    for(let i=0;i<16;i++){const ch='0123456789ABCDEF'[Math.floor((t*20+i*7)%16)];x.save();x.globalAlpha=cq;x.font='54px Anton';x.textAlign='center';x.fillStyle=i/16<br*.7?YL:'#5a4b8a';gl(i/16<br*.7?YL:QP,16);x.fillText(i/16<br*.7?ch:'*',CX-375+i*50,700);x.restore()}
    for(let i=0;i<3;i++)line(CX-60+i*60,600,CX-30+i*30,690,QP,6,cq*.6*(.5+.5*Math.sin(t*25+i)))}
  if(t>A.theory-.2)T('IN THEORY',1520,90,QP,p(t,A.theory-.2,.3)*(.7+.3*Math.sin(t*5)));
  slam('PRIVATE KEY',380,140,YL,t,A.priv-.2);vignette()}
// Q4 machine does not exist today; CISA: no immediate threat
function Q4(t){const g=p(t,A.us-.2,.3);bg(t,g>0?XG:'#8a8a96');
  if(g<1){x.save();x.globalAlpha=1-g;chipQ(CX,860,1.2,'#9a9aa8',1,t,true);nope(CX,860,230,p(t,A.exist-.1,.4));T('TODAY',1300,120,'#fff',p(t,A.today-.2,.3));x.restore()}
  if(g>0){const q=eb(p(t,A.us-.2,.5));x.save();x.translate(CX,880);x.scale(q*(1+.03*Math.sin(t*4)),q*(1+.03*Math.sin(t*4)));icon('shield',0,0,520,XG,1);x.restore();check(CX,880,130,XG,p(t,A.no,.4));T('US CYBER AGENCY',460,80,'#fff',g);slam('NO IMMEDIATE THREAT',1360,110,XG,t,A.immediate?A.immediate:A.no)}
  vignette()}
// Q5 Ripple speeds up quantum security
function Q5(t){bg(t,'#23d3ff');streaks(t,'#23d3ff');const q=eb(p(t,A.ripple-.3,.5));
  x.save();x.translate(CX,860);x.scale(q,q);icon('shield',0,0,560,'#23d3ff',1);x.restore();XL(CX,860,120*q,1,'#23d3ff');
  const pr=eio(p(t,A.speeding-.1,A.plans-A.speeding+.6));meter(CX,1300,700,pr,'#23d3ff',q,'QUANTUM SAFE');T('2027',1440,90,'#fff',p(t,A.plans-.2,.3));
  for(let i=0;i<8;i++){const u=((t*2+i/8)%1);line(lerp(-100,W+100,u),600+i*90,lerp(-300,W-100,u),600+i*90,'#23d3ff',4,.4*p(t,A.speeding-.1,.3))}
  vignette()}
// Q6 don't panic sell
function Q6(t){bg(t,XR);const q=eb(p(t,A.so-.2,.4));
  x.save();x.translate(CX,1000);x.scale(q,q);x.fillStyle=XR;gl(XR,50);x.beginPath();x.roundRect(-260,-110,520,220,40);x.fill();T('SELL',30,150,'#fff',1,1,0,0);x.restore();
  const hv=Math.sin(t*3)*30;cursor(CX+140+hv,1060+Math.abs(hv),q,0);nope(CX,1000,300,p(t,A.panic-.2,.45));
  for(let i=0;i<10;i++){const u=((t*.6+i/10)%1);dot(R(i)*W,lerp(1700,300,u),6,XR,.4*Math.sin(u*Math.PI))}slam('DON\'T PANIC',440,170,'#fff',t,A.panic-.25);vignette()}
// Q7 never share recovery phrase
function Q7(t){const dg=p(t,A.danger-.2,.3);bg(t,XR);x.fillStyle='rgba(0,0,0,'+(.3*dg)+')';x.fillRect(-W,-H,3*W,3*H);
  for(let i=0;i<12;i++){const c=i%3,r=Math.floor(i/3);const q=eb(p(t,A.never-.2+i*.04,.35));if(q<=0)continue;x.save();x.translate(CX-260+c*260,620+r*120);x.scale(q,q);x.fillStyle='#17171d';x.strokeStyle=YL;x.lineWidth=5;gl(YL,18);x.beginPath();x.roundRect(-115,-44,230,88,18);x.fill();x.stroke();x.fillStyle=YL;x.font='44px Anton';x.textAlign='center';x.textBaseline='middle';x.fillText((i+1)+'. ••••••',0,4);x.restore()}
  if(t>A.recovery-.2)T('RECOVERY PHRASE',470,90,YL,p(t,A.recovery-.2,.3));
  const pq=eb(p(t,A.promise-.4,.5));person(CX+260,1350,1.1,pq,t,XR,[-.8,-.4],5);if(pq>0)bubbleTxt("I'LL PROTECT IT",CX-120,1260,XR,pq,1.2);
  nope(CX,980,330,p(t,A.give?A.give:A.never+.4,.5));if(dg>0)slam('REAL DANGER',1580,140,XR,t,A.danger-.15);vignette()}
function Q8(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
A.steal=at('steal');A.immediate=at('immediate');A.give=at('give');
const TRK={1:'flash',2:'zoom',3:'push',4:'whip',5:'zoom',6:'flash',7:'soft'};
const SCN=[[0,A.nsa-.3,Q1],[A.nsa-.3,A.here-.3,Q2],[A.here-.3,A.but-.25,Q3],[A.but-.25,A.ripple-.3,Q4],[A.ripple-.3,A.so-.25,Q5],[A.so-.25,A.never-.3,Q6],[A.never-.3,A.fol-.3,Q7],[A.fol-.3,99,Q8]];
