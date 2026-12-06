const A={long:at('long'),gone:at('gone'),here:at('here'),why:at('why'),with:at('with'),ten:at('ten'),lev:at('leverage'),control:at('control'),ten2:at('ten',2),every:at('every'),so:at('so'),drop:at('drop'),under:at('under'),wipe:at('wipe'),margin:at('margin'),exch:at('exchange'),closes:at('closes'),auto:at('automatically'),liqd:at('liquidation'),and:at('and'),trap:at('trap'),forced:at('forced'),sell:at('sell'),price:at('price'),further:at('further'),more:at('more'),longs:at('longs'),chain:at('chain'),reaction:at('reaction'),crashes:at('crashes'),fast:at('fast'),use:at('use'),less:at('less'),set:at('set'),stop:at('stop'),risk:at('risk'),small:at('small'),have:at('have'),tell:at('tell'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.5,30],[A.gone,16],[A.ten,10],[A.wipe,22],[A.liqd,18],[A.trap,12],[A.chain,26],[A.fast,14]];
function posCard(cx,cy,s,col,lab,a=1,rot=0){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.scale(s,s);card(0,0,320,200,col,1);T(lab,-8,76,col,1,1,0,0);T('10X',62,50,'#fff',.8,1,0,0);x.restore()}
function L1(t){bg(t,XR);const u=t-.1;const hit=p(u,.45,.5);
  if(hit<.2){posCard(CX,900+Math.sin(t*5)*8,eb(p(u,0,.4))*1.6,XG,'LONG BTC',1,Math.sin(t*3)*.03)}
  if(u>.45){flashW(hit,XR,.8);burst(CX,900,hit,XR,30,520);shards(CX,900,hit,XG);shock(CX,900,p(u,.45,.7),'#fff',700)}
  const sq=p(u,.6,.4);if(sq>0)stampTxt('LIQUIDATED',920,XR,sq);candlesBG(t,.1);
  if(t>A.here-.2){for(let i=0;i<3;i++)T('?',600+Math.sin(t*4+i)*20,140*eb(p(t,A.here-.2+i*.1,.3)),'#fff',.7,1,Math.sin(t*2+i)*.3,240+i*300)}vignette()}
function L2(t){bg(t,YL);const q=eb(p(t,A.with-.2,.4));slam('10X',440,240,YL,t,A.ten-.2);
  const tilt=lerp(.25,-.25,eio(p(t,A.lev-.2,.8)));x.save();x.translate(CX,1150);x.rotate(tilt);line(-380,0,380,0,'#fff',14,q);x.restore();x.save();x.fillStyle='#fff';gl('#fff',20);x.globalAlpha=q;x.beginPath();x.moveTo(CX-50,1240);x.lineTo(CX+50,1240);x.lineTo(CX,1160);x.closePath();x.fill();x.restore();
  const lx=CX-380*Math.cos(tilt),ly=1150-380*Math.sin(tilt),rx=CX+380*Math.cos(tilt),ry=1150+380*Math.sin(tilt);
  coinTxt('$1',lx,ly-90,70*eb(p(t,A.control-.3,.4)),XG,1,0,'#121214');
  for(let i=0;i<10;i++){const cq=eb(p(t,A.ten2-.3+i*.06,.35));coinTxt('$',rx+((i%5)-2)*48,ry-90-Math.floor(i/5)*80,36*cq,YL,1,0,'#121214')}
  vignette()}
function L3(t){bg(t,XR);const k=eio(p(t,A.drop-.2,A.margin-A.drop+.3));const pts=[[80,600],[260,560],[420,680],[600,760],[780,980],[960,1080]];lineChart(pts,XR,k,1,16,true);
  const pc=(9.9*k).toFixed(1);chroma('-'+pc+'%',420,190,XR,1,1,0);meter(CX,1400,760,1-k,k>.9?XR:XG,1,'MARGIN');if(k>=1){flashW(p(t,A.margin,.3),XR,.6);burst(CX-380,1400,p(t,A.margin,.7),XR,18,300)}vignette()}
function L4(t){bg(t,'#8a8a96');const q=eb(p(t,A.exch-.3,.5));posCard(CX,900,1.3*q,XG,'LONG BTC',1-p(t,A.auto+.2,.4));
  const cq=eio(p(t,A.closes-.3,.8));cursor(lerp(CX+420,CX+60,cq),lerp(1500,940,cq),q,p(t,A.closes+.5,.4));
  if(t>A.auto){shards(CX,900,p(t,A.auto+.2,.8),XG);T('AUTO',600,90,'#fff',p(t,A.auto-.1,.3))}stampTxt('LIQUIDATION',960,XR,p(t,A.liqd-.1,.4));vignette()}
function L5(t){bg(t,XR);const k=eio(p(t,A.forced-.3,A.longs-A.forced+.6));
  const steps=[[80,520],[240,520],[260,700],[420,700],[440,880],[600,880],[620,1060],[780,1060],[800,1240],[980,1240]];lineChart(steps,'#fff',k,1,12,false);
  for(let i=0;i<4;i++){const t0=A.forced+i*.55;const hq=p(t,t0,.4);const cx=250+i*180,cy=420+i*180;if(hq<.2)posCard(cx,cy,.5*eb(p(t,A.and-.2+i*.1,.4)),XG,'LONG',1);burst(cx,cy,hq,XR,14,200);if(hq>0&&hq<1)T('SELL',cy-80*hq,56,XR,1-hq,1,0,cx+80)}
  slam('THE TRAP',1420,150,XR,t,A.trap-.2);vignette()}
function L6(t){bg(t,XR);streaks(t,XR);const n=12;for(let i=0;i<n;i++){const t0=A.chain-.2+i*.12;const q=p(t,t0,.6);const cx=CX+Math.cos(i*2.4)*lerp(0,380,i/n),cy=900+Math.sin(i*2.4)*lerp(0,380,i/n);shock(cx,cy,q,i%2?'#fff':XR,220);burst(cx,cy,q,XR,10,180)}
  slam('CHAIN REACTION',420,150,'#fff',t,A.chain-.2);if(t>A.crashes-.3){x.fillStyle='rgba(0,0,0,'+(.4*p(t,A.crashes-.3,.4))+')';x.fillRect(-W,-H,3*W,3*H);lineChart([[80,560],[400,620],[560,1000],[700,1050],[980,1500]],XR,eio(p(t,A.crashes-.2,.7)),1,16,true)}vignette()}
function L7(t){bg(t,XG);const items=[[A.less-.2,'1','10X → 2X'],[A.set-.2,'2','STOP LOSS'],[A.risk-.2,'3','1% RISK']];
  items.forEach(([t0,n,lab],i)=>{const q=eb(p(t,t0,.4));if(q<=0)return;const y=640+i*300;x.save();x.translate(CX,y);x.scale(q,q);card(0,0,820,220,XG,1);T(n,30,140,hexa(XG,.35),1,1,0,-300);T(lab,26,96,'#fff',1,1,0,60);x.restore();check(CX+340,y,50,XG,p(t,t0+.4,.3))});vignette()}
function L8(t){versus(t,{l:A.have,r:A.have+.45,com:A.tell},XR,XG,'YES','NOT YET',(cx,cy,tt)=>{posCard(cx,cy,.7,XR,'REKT',1,Math.sin(tt*4)*.06)},(cx,cy,tt)=>{icon('shield',cx,cy,260,XG,1)});slam('LIQUIDATED?',380,140,'#fff',t,A.have-.2)}
function L9(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'whip',2:'flash',3:'push',4:'zoom',5:'flash',6:'whip',7:'soft'};
const SCN=[[0,A.with-.3,L1],[A.with-.3,A.so-.3,L2],[A.so-.3,A.exch-.3,L3],[A.exch-.3,A.and-.3,L4],[A.and-.3,A.chain-.35,L5],[A.chain-.35,A.use-.3,L6],[A.use-.3,A.have-.35,L7],[A.have-.35,A.fol-.3,L8],[A.fol-.3,99,L9]];
