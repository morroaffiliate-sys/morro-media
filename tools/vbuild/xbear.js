const A={xrp:at('xrp'),army:at('army'),hate:at('hate'),video:at('video'),yes:at('yes'),price:at('price'),down:at('down'),bear:at('bear'),everything:at('everything'),down2:at('down',2),thats:at('thats'),problem2:at('problem',2),coin:at('coin'),itself:at('itself'),one:at('all'),hundred:at('hundred'),billion:at('billion'),created:at('created'),day:at('day'),mining:at('mining'),staking:at('staking'),just:at('just'),printed:at('printed'),two:at('ripple'),ripple:at('ripple'),thirty:at('thirty'),unlocks:at('unlocks'),onebn:at('one',3),every:at('every'),month:at('month'),four:at('ripple',2),ripple4:at('ripple',2),stable:at('stablecoin'),payments:at('payments'),why:at('why'),need:at('need'),five:at('heres'),crypto:at('crypto'),banks2:at('banks'),bankr:at('ripple',3),national:at('national'),bank:at('bank'),banks:at('banks',2),love:at('love'),but:at('but',2),never:at('never'),touch:at('touch'),network:at('network'),validator:at('validator'),ripple5:at('ripple',5),foundation:at('foundation'),decent:at('decentralized'),sure:at('sure'),great:at('great'),company:at('company'),coin2:at('coin',2),bull:at('bull'),bearq:at('bear',2),comments:at('comments'),com:at('comment'),top:at('top'),ten:at('ten'),coins:at('coins'),cycle:at('cycle'),end:WD[WD.length-1][0]+.6};
A.three=A.banks-.2;A.follow=A.end;A.rlusd=A.stable+.5;
const SHK=[[A.army,16],[A.hate,26],[A.bear,16],[A.down2,12],[A.coin,20],[A.one,14],[A.hundred,12],[A.printed,26],[A.two,14],[A.unlocks,20],[A.three,14],[A.touch,18],[A.four,14],[A.need,26],[A.five,14],[A.ripple5,16],[A.sure,24],[A.coin2,18],[A.bull,12],[A.bearq,12],[A.ten+.75,10]];
// E1 XRP army
function E1(t){const h=p(t,A.hate,.2);bg(t,h>0?XR:XW);
  for(let r=0;r<6;r++)for(let c=0;c<7;c++){const i=r*7+c;const dep=r/5;const yy=lerp(1560,1120,dep)-((t*60)%74)*(1-dep*.5)+Math.abs(Math.sin(t*6+i))*-10;const xx=CX+(c-3)*lerp(150,90,dep);const s=lerp(48,26,dep)*eb(p(t,.05+i*.012,.4));XL(xx,yy,s,lerp(1,.45,dep),h>0?XR:XW)}
  const bq=eb(p(t,.1,.6));XL(CX,780,200*bq*(1+.06*h*Math.sin(t*30)),1,h>0?XR:XW);
  if(h>0){x.save();x.globalAlpha=h;x.strokeStyle=XR;x.lineWidth=14;x.lineCap='round';gl(XR,30);x.beginPath();x.moveTo(CX-150,600);x.lineTo(CX-50,640);x.moveTo(CX+150,600);x.lineTo(CX+50,640);x.stroke();x.restore()}
  slam('XRP ARMY',420,170,h>0?XR:'#fff',t,A.army-.1);
  if(t>A.hate){shock(CX,780,p(t,A.hate,.7),XR,700);glitch(1-p(t,A.hate,.35))}
  vignette()}
// E2 bear market -> the coin itself
const P2=chartPts(22,80,1000,650,1380,21,40);
function E2(t){const fo=.75*p(t,A.thats-.2,.5);const zq=eio(p(t,A.thats-.1,1.7));bg(t,zq>.3?XR:'#9a9aa6');
  const hd=lineChart(P2,XR,eio(p(t,A.price-.4,A.down2-A.price+.6)),1-fo,10,true);
  const ks=['btc','eth','sol','xrp'];
  for(let i=0;i<4;i++){const q=eb(p(t,A.everything-.2+i*.15,.45));const u=.2+i*.22;const n=Math.floor(u*22);const px=P2[n][0],py=P2[n][1]-90-Math.max(0,(t-A.everything)*30*(1-fo));if(ks[i]==='xrp'&&zq>0)continue;L(ks[i],px,py+eio(p(t,A.down2-.2,.8))*120,58*q,ks[i]==='xrp'?1:1-fo,XR)}
  if(t<A.thats)slam('BEAR MARKET',420,150,XR,t,A.bear-.1,CX,1-fo);
  if(t>A.thats-.2&&t<A.problem2){T('NOT THE PROBLEM',420,110,'#9a9aa6',p(t,A.thats,.3)*(1-p(t,A.problem2-.3,.2)))}
  if(zq>0){const r_=lerp(58,240,zq);const ox=P2[17][0],oy=P2[17][1]-90-Math.max(0,(t-A.everything)*30*(1-fo))+eio(p(t,A.down2-.2,.8))*120;XL(lerp(ox,CX,zq),lerp(oy,960,zq),r_,1,XR);
    const mq=eio(p(t,A.coin-.6,.8));if(mq>0){const mx=lerp(CX+520,CX+40,mq),my=lerp(1400,930,mq)+Math.sin(t*3)*15;x.save();x.globalAlpha=mq;x.strokeStyle='#fff';x.lineWidth=16;gl('#fff',20);x.beginPath();x.arc(mx,my,150,0,7);x.stroke();x.lineWidth=26;x.lineCap='round';x.beginPath();x.moveTo(mx+106,my+106);x.lineTo(mx+230,my+230);x.stroke();x.restore()}
    if(t>A.coin-.1){slam('THE COIN ITSELF',420,140,XR,t,A.coin-.1);shock(CX,960,p(t,A.coin,.7),XR,600)}}
  vignette()}
// E3 100B printed on day one
function E3(t){bg(t,XR);numBG('1',t,A.one-.25,XR);
  odo('100,000,000,000',420,120,'#fff',t,A.hundred-.3,1.3);T('XRP',540,64,XW,p(t,A.billion,.3));
  const pq=eb(p(t,A.created-.4,.6));x.save();x.translate(CX,830+Math.sin(t*30)*3*p(t,A.created,.2));x.scale(pq,pq);gl(XR,30);x.fillStyle='#1d1d24';x.strokeStyle=XR;x.lineWidth=6;x.beginPath();x.roundRect(-260,-110,520,200,30);x.fill();x.stroke();x.fillStyle='#0c0c10';x.fillRect(-200,70,400,26);x.fillStyle=XR;x.shadowBlur=20;x.beginPath();x.arc(200,-50,14,0,7);x.fill();x.restore();
  const rate=t>A.printed?.05:.16;for(let i=0;i<60;i++){const st=A.created+i*(i<20?.16:.08);if(t<st)continue;const q=p(t,st,1.4);if(q>=1)continue;const side=(R(i)-.5)*2;XL(CX+side*170+side*q*260,lerp(920,1700,ei(q)),36+R(i+4)*14,1-q*.6,XW,q*side*6)}
  const ia=p(t,A.mining-.2,.3);if(ia>0){x.save();x.globalAlpha=ia;x.translate(CX-240,1300);x.strokeStyle='#cfd2da';x.lineWidth=12;x.lineCap='round';gl('#cfd2da',14);x.beginPath();x.moveTo(-50,60);x.lineTo(40,-40);x.stroke();x.beginPath();x.arc(40,-40,70,Math.PI*.75,Math.PI*1.75);x.stroke();x.restore();nope(CX-240,1300,80,p(t,A.mining,.35));T('MINING',1450,52,'#cfd2da',ia,1,0,CX-240)}
  const sa=p(t,A.staking-.2,.3);if(sa>0){ic('lock',CX+240,1300,140,'#cfd2da',sa);nope(CX+240,1300,80,p(t,A.staking,.35));T('STAKING',1450,52,'#cfd2da',sa,1,0,CX+240)}
  if(t>A.printed-.1){stampTxt('PRINTED',680,XR,p(t,A.printed-.05,.35));burst(CX,920,p(t,A.printed,.8),XW,30,500)}
  vignette()}
// E4 Ripple holds 30B, unlocks monthly
function E4(t){bg(t,XR);numBG('2',t,A.two-.25,XR);
  const vq=eb(p(t,A.ripple-.3,.6));const op=eio(p(t,A.unlocks-.1,.7));
  if(vq>0){x.save();x.globalAlpha=1;vault(CX,860,.95*vq,op,XR);x.restore();XL(CX,860,lerp(0,90,vq),1-op*.3,XW)}
  odo('30,000,000,000+',1260,110,'#fff',t,A.thirty-.3,1.2,1-p(t,A.unlocks+.2,.2));
  if(op>0){for(let i=0;i<40;i++){const st=A.unlocks+.1+i*.09;const q=p(t,st,1.3);if(q<=0||q>=1)continue;const ang=.5+R(i)*2.1;XL(CX+Math.cos(ang)*lerp(60,620,eo(q)),860+Math.sin(ang)*lerp(60,300,eo(q))+ei(q)*600,30+R(i+7)*12,1-q,XR,q*8)}
    odo('1,000,000,000',1260,130,XR,t,A.onebn-.3,1.0,p(t,A.unlocks+.45,.2))}
  const ms=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];if(t>A.every-.2){const k=Math.floor((t-(A.every-.2))*7)%12;T(ms[k],420,150,XY,p(t,A.every-.2,.2));T('EVERY MONTH',1420,64,XY,p(t,A.month-.1,.3))}
  vignette()}
// E5 banks love Ripple, never touch XRP
function E5(t){bg(t,XC);numBG('4',t,A.five-.25,XC);const cx_=CX,cy_=940;
  const gq=eb(p(t,A.banks-.4,.6));ic('globe',cx_,cy_,170*gq,XC,1,t*.3);
  for(let i=0;i<6;i++){const ang=i/6*6.283-1.57+.52;const bx=cx_+Math.cos(ang)*380,by=cy_+Math.sin(ang)*380;const q=eb(p(t,A.banks-.3+i*.08,.5));if(q<=0)continue;ic('bank',bx,by,110*q,'#fff',1);
    packets([[bx,by],[cx_,cy_]],t+i*.3,XC,p(t,A.banks,.4),3,.6);
    const hq=p(t,A.love-.2+i*.07,1.1);if(hq>0&&hq<1)heart(bx,by-90-eo(hq)*120,70*eb(cl(hq*3)),'#ff5fa2',1-hq)}
  const xq=eb(p(t,A.but-.2,.5));if(xq>0){const sh=Math.sin(t*20)*6*p(t,A.touch,.2)*(1-p(t,A.touch+.4,.3));XL(CX+sh,1530,90*xq,1-.5*p(t,A.touch,.4),'#9a9aa6');nope(CX,1530,90,p(t,A.touch-.05,.4))}
  if(t>A.never-.2)T('NOT NEEDED',380,130,XR,p(t,A.never,.3));
  vignette()}
// E6 RLUSD replaces XRP
function E6(t){bg(t,XB);numBG('3',t,A.four-.25,XB);
  const rq=eb(p(t,A.stable-.2,.6));coinTxt('RLUSD',CX,1000,200*rq*(1+.03*Math.sin(t*3)),XB,1,Math.sin(t*1.4)*.05);
  if(t>A.rlusd-.1)slam('RLUSD',420,150,XB,t,A.rlusd-.1,CX,1-p(t,A.why-.3,.3));
  const pa=p(t,A.payments-.3,.4);if(pa>0){ic('bank',CX-380,1000,130,'#fff',pa);ic('bank',CX+380,1000,130,'#fff',pa);packets([[CX-300,1000],[CX-210,1000]],t,XB,pa,2,.9);packets([[CX+210,1000],[CX+300,1000]],t,XB,pa,2,.9);x.save();x.globalAlpha=pa*.5;x.strokeStyle=XB;x.lineWidth=5;x.setLineDash([16,12]);x.lineDashOffset=-t*60;x.beginPath();x.moveTo(CX-300,1000);x.lineTo(CX-210,1000);x.moveTo(CX+210,1000);x.lineTo(CX+300,1000);x.stroke();x.restore()}
  const xa=eb(p(t,A.ripple4-.2,.5));const br=p(t,A.need,.2);
  if(br<1&&xa>0)XL(CX,lerp(1000,600,eio(p(t,A.stable-.3,.6))),lerp(150,95,eio(p(t,A.stable-.3,.6)))*xa*(1+.08*Math.sin(t*25)*p(t,A.why,.3)),1-br,'#9a9aa6');
  if(t>A.need){shards(CX,600,p(t,A.need,1.2),XW);burst(CX,600,p(t,A.need,.8),XR,24,380)}
  if(t>A.why-.2)chroma('?',560,240,XR,p(t,A.why,.2)*(1-p(t,A.need+.6,.4)),1,8*Math.sin(t*30)*p(t,A.why,.2),CX+190);
  vignette()}

// E7a crypto was built to replace banks -> Ripple became one
function E7a(t){const bq=p(t,A.bankr-.2,.4);bg(t,bq>0?XR:'#f7931a');numBG('4',t,A.five-.25,XR);
  const iq=eb(p(t,A.crypto-.3,.6));const mv=eio(p(t,A.bankr-.1,.8));
  L('btc',lerp(CX-250,CX-420,mv),900,95*iq,1-mv*.7,'#f7931a');
  ic('bank',CX+120,lerp(900,880,mv),lerp(0,lerp(240,300,mv),iq),bq>0?XR:'#fff',1);
  nope(CX+120,900,130,p(t,A.banks2-.15,.4)*(1-bq));
  if(t>A.crypto-.2&&t<A.bankr)T('NO BANKS NEEDED',420,120,'#f7931a',p(t,A.crypto,.3)*(1-p(t,A.bankr-.3,.2)));
  const fq=eio(p(t,A.bankr-.3,.7));if(fq>0){XL(lerp(CX-420,CX+120,fq),lerp(1300,885,fq)-Math.sin(fq*Math.PI)*260,lerp(90,62,fq),1,XR,fq*6.28);if(fq>=1){shock(CX+120,880,p(t,A.bankr+.4,.8),XR,520);burst(CX+120,880,p(t,A.bankr+.4,.8),XR,22,360)}}
  if(t>A.bankr+.2)slam('RIPPLE = BANK',420,140,XR,t,A.bankr+.3);
  if(t>A.national-.2)stampTxt('U.S. TRUST BANK',1360,XY,p(t,A.national-.1,.4));
  vignette()}
// E7 validator list -> decentralized? sure.
const NODES=[...Array(24)].map((_,i)=>{const a=R(i+3)*6.283,r=200+R(i+8)*330;return[CX+Math.cos(a)*r,960+Math.sin(a)*r*1.05]});
function E7(t){bg(t,XR);numBG('4',t,A.five-.25,XR);
  const cen=eio(p(t,A.ripple5-.2,1.0));const na=p(t,A.network-.5,.5);
  x.save();x.strokeStyle=hexa(cen>.5?XR:XC,.55);x.lineWidth=3;gl(cen>.5?XR:XC,10);x.globalAlpha=na;x.beginPath();
  for(let i=0;i<24;i++){const [ax,ay]=NODES[i];const j=(i*7+3)%24,k=(i*5+11)%24;for(const m of[j,k]){const [bx,by]=NODES[m];x.moveTo(ax,ay);x.lineTo(lerp(bx,CX,cen),lerp(by,960,cen))}}x.stroke();x.restore();
  for(let i=0;i<24;i++){const q=eb(p(t,A.network-.5+i*.03,.4));const [nx,ny]=NODES[i];x.save();x.fillStyle=cen>.5?XR:XC;gl(cen>.5?XR:XC,20);x.beginPath();x.arc(nx+Math.sin(t*2+i)*6,ny+Math.cos(t*1.7+i)*6,13*q,0,7);x.fill();x.restore()}
  const dq=eb(p(t,A.validator-.1,.5));if(dq>0){ic('doc',CX,960,150*dq,'#fff',1);if(cen>0)XL(CX+70,1030,lerp(0,48,cen),1,XR)}
  if(cen>0)shock(CX,960,p(t,A.ripple5,.8),XR,560);
  if(t>A.decent-.15){const cq=p(t,A.sure,.9);if(cq<=0)slam('DECENTRALIZED?',420,130,'#fff',t,A.decent-.1);else crackText('DECENTRALIZED?',420,130,'#fff',cq)}
  if(t>A.sure)T('SURE.',1460,110,XR,p(t,A.sure,.2),1,-.05);
  vignette()}
// E8 great company, great coin?
function E8(t){const cq=p(t,A.coin2-.2,.3);bg(t,cq>0?XR:XG);
  slam('GREAT COMPANY',460,130,XG,t,A.company-.15);check(CX+0,610,90,XG,p(t,A.company+.1,.4));
  XL(CX,1040,lerp(0,180,eb(p(t,A.great-.2,.5)))*(1+.04*Math.sin(t*4)),1,cq>0?XR:XW);
  if(cq>0){x.save();x.setLineDash([24,16]);x.lineDashOffset=t*60;ring(CX,1040,235,0,1,XR,7,cq,30);x.restore();slam('GREAT COIN?',1400,140,XR,t,A.coin2-.15)}
  vignette()}
function E9(t){VS(t,{s:A.bull-.25,bull:A.bull,bear:A.bearq,com:A.comments-.3})}
function END3(t){CTA(t,{s:A.com-.3,com:A.com,top:A.top,ten:A.ten,send:A.ten+.75,coins:A.coins,cycle:A.cycle})}
const TRK={1:'zoom',2:'flash',3:'whip',4:'push',5:'whip',6:'soft',7:'soft',8:'flash',9:'spin',10:'flash'};
const SCN=[[0,A.yes-.3,E1],[A.yes-.3,A.one-.3,E2],[A.one-.3,A.two-.3,E3],[A.two-.3,A.four-.3,E4],[A.four-.3,A.five-.3,E6],[A.five-.3,A.banks-.3,E7a],[A.banks-.3,A.network-.4,E5],[A.network-.4,A.great-.25,E7],[A.great-.25,A.bull-.25,E8],[A.bull-.25,A.com-.35,E9],[A.com-.35,99,END3]];
const LOGOS=['xrp'];
