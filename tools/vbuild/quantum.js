const A={nine:at('nine'),that:at('that'),crack:at('crack'),key:at('key'),est:at('estimate'),google:at('google'),block:at('block'),ten:at('ten'),so:at('so'),thief:at('thief'),wait:at('waiting'),catch_:at('catch'),half:at('half'),todays:at('todays'),thousand:at('thousand'),but:at('but'),nine2:at('nine',2),fall:at('falling'),around:at('around',2),six:at('six'),pub:at('public'),incl:at('including'),sat:at('satoshi'),dev:at('developers'),radical:at('radical'),move:at('move'),frozen:at('frozen'),people:at('people'),furious:at('furious'),sowhat:at('so',2),freeze:at('freeze'),hacker:at('hacker'),tell:at('tell'),end:WD[WD.length-1][0]+.75};
const SHK=[[.42,34],[A.nine+.4,10],[A.crack+.15,30],[A.thief+.6,18],[A.half,14],[A.nine2,16],[A.six,14],[A.sat,16],[A.frozen,26],[A.furious,18],[A.freeze,12],[A.hacker,18]];
const QC='#8b5cff',ICE='#7fe3ff';
function padlock(cx,cy,s,col,open){x.save();x.translate(cx,cy);x.scale(s,s);gl(col,34);x.strokeStyle=col;x.lineWidth=24;x.lineCap='round';x.save();x.translate(0,-open*90);x.rotate(open*.5);x.beginPath();x.moveTo(-70,-20);x.lineTo(-70,-90);x.arc(0,-90,70,Math.PI,0);x.lineTo(70,-20);x.stroke();x.restore();x.fillStyle='#17171d';x.lineWidth=10;x.beginPath();x.roundRect(-130,-30,260,200,34);x.fill();x.stroke();x.restore()}
function reticle(cx,cy,r,rot,col,a){if(a<=0)return;x.save();x.translate(cx,cy);x.rotate(rot);x.globalAlpha=cl(a);x.strokeStyle=col;x.lineWidth=12;gl(col,34);for(let i=0;i<4;i++){x.rotate(Math.PI/2);x.beginPath();x.arc(0,0,r,.25,1.32);x.stroke();x.beginPath();x.moveTo(r-60,0);x.lineTo(r+60,0);x.stroke()}x.restore()}
function mmss(sec){const m=Math.floor(sec/60),s=Math.floor(sec%60);return m+':'+String(s).padStart(2,'0')}
// Q1 hook: crosshair slams onto bitcoin, countdown runs, lock bursts
function Q1(t){bg(t,XR);const u=t-.15;rays(CX,960,t,XR,.5);
  const inq=eo(p(u,0,.4));const br=p(t,A.crack+.15,.9);
  L('btc',CX,960,lerp(520,230,inq)*(1+.04*Math.sin(t*9)),1,'#f7931a',(1-inq)*-.8);
  reticle(CX,960,lerp(900,330,eb(p(u,0,.45))),lerp(3,0,inq)+t*.5,XR,1);
  flashW(p(u,.4,.25),XR,.7);if(u>.4){shock(CX,960,p(u,.4,.7),'#fff',800);cracks(CX,960,p(u,.4,.25),'#ffffff',520*(1-.0*br))}
  const sec=540*(1-eio(p(t,A.that-.2,A.key-A.that+.2)));
  slam(mmss(Math.max(0,sec)),400,300,sec<60?XR:'#fff',t,.05);
  ring(CX,960,300,0,sec/540,XR,22,1,36);
  const lq=eb(p(t,A.that-.1,.5));if(lq>0){padlock(CX,1230,.62*lq,br>0?XR:'#fff',eo(br));if(br>0){burst(CX,1200,br,XR,30,480);shards(CX,1220,br,XR)}}
  for(let i=0;i<14;i++){const q=((t*1.6+i/14)%1);dot(CX+Math.cos(i*2.4)*lerp(620,260,q),960+Math.sin(i*2.4)*lerp(620,260,q),7*q+2,QC,q*p(t,A.that,.4))}
  vignette()}
// Q2 crack time vs block time
function Q2(t){bg(t,QC);codeRain(t,.7,QC);
  const g=p(t,A.google-.2,.3);T('GOOGLE RESEARCH',360,100,'#fff',g,lerp(1.4,1,eo(g)));
  const a=eio(p(t,A.est-.1,A.ten-A.est+.9));
  const draw=(cx,frac,col,lab,min,q)=>{if(q<=0)return;x.save();x.translate(cx,880);x.scale(q,q);x.translate(-cx,-880);ring(cx,880,190,0,1,'#2a2a33',30,1,0);ring(cx,880,190,0,frac,col,30,1,40);T(min,880,150,col,1,1,0,cx);x.restore();T(lab,1170,66,col,q,1,0,cx)};
  draw(CX-250,cl(a*10/9),XR,'KEY CRACKED',String(Math.round(9*cl(a*10/9))),eb(p(t,A.est,.5)));
  draw(CX+250,a,'#f7931a','NEXT BLOCK',String(Math.round(10*a)),eb(p(t,A.block-.3,.5)));
  for(let i=0;i<6;i++){const xx=((i*230-t*190)%1380+1380)%1380-150;cube(xx,1450,130,'#f7931a',p(t,A.block-.2,.4),.14)}
  if(a>.9){check(CX-250,1300,90,XR,p(t,A.ten,.4))}
  vignette()}
// Q3 thief strikes a waiting payment
function Q3(t){bg(t,XR);candlesBG(t,.15);
  const lk=[0,-1];person(CX-250,1280,1.35,eo(p(t,A.so-.2,.4)),t,XR,[.8,-.6],2);
  const q=eio(p(t,A.so,A.thief-A.so+.2));const grab=eio(p(t,A.thief+.35,.7));
  const wx=lerp(CX-420,CX+180,q),wy=640+Math.sin(t*2)*14;
  line(CX-440,640,CX+430,640,'#ffffff',5,.35,[18,18],-t*70);ic('bank',CX+400,640,120,'#fff',.9);
  const cx_=lerp(wx,CX-210,grab),cy_=lerp(wy,1190,grab);
  if(grab>0){line(CX-210,1130,cx_,cy_,XR,12,1-p(t,A.thief+1.2,.3));reticle(cx_,cy_,120,t*3,XR,1)}
  L('btc',cx_,cy_,80*(1+.1*Math.sin(t*10)*(1-grab)),1,'#f7931a',grab*4);
  if(grab<=0)typingDots(wx-34,wy-130,t,1);
  if(grab>=1)burst(CX-210,1190,p(t,A.thief+1.05,.7),XR,24,320);
  slam('STILL WAITING...',400,110,'#fff',t,A.wait-.5);
  vignette()}
// Q4 qubits
function Q4(t){bg(t,QC);
  const cols=22,rows=26;const big=eo(p(t,A.half-.4,1.2));const today=t>A.todays-.2&&t<A.but-.2;const small=today?eio(p(t,A.todays-.2,.5)):0;
  for(let i=0;i<cols*rows;i++){const c=i%cols,r=Math.floor(i/cols);const px=CX-462+c*44,py=620+r*34;const on=R(i)<big;const isT=(Math.abs(c-10.5)<1.2&&Math.abs(r-12.5)<1);
    if(today){dot(px,py,isT?13:5,isT?XG:'#3a3a48',1,isT?24:0)}else{const tw=.6+.4*Math.sin(t*5+i);let al=on?tw:.14;if(t>A.but-.2){const sh=eio(p(t,A.nine2+.5,1.4));al=R(i+3)<lerp(1,.06,sh)?tw:.08}dot(px,py,on?9:4,QC,al,on?14:0)}}
  const ci=1-p(t,A.half-.55,.25);if(ci>0){const q=eb(p(t,A.catch_-.35,.45));x.save();x.translate(CX,980);x.rotate((1-q)*-1.2);icon('chip',0,0,520*q*(1+.04*Math.sin(t*10)),'#fff',ci);x.restore();slam('THE CATCH',420,170,XR,t,A.catch_-.2);ring(CX,980,330+Math.sin(t*6)*14,t,.7,QC,10,ci,30)}
  if(t<A.todays-.2){odo('500,000',420,210,'#fff',t,A.half-.5,.9,p(t,A.half-.5,.1));T('QUBITS NEEDED',560,60,QC,p(t,A.half,.3))}
  else if(today){T(Math.round(1000*eio(p(t,A.todays-.2,A.thousand-A.todays+.3))).toLocaleString('en-US'),420,220,XG);T('BIGGEST MACHINE TODAY',560,60,XG,p(t,A.todays,.3));if(t>A.thousand){ring(CX,1045,110+Math.sin(t*6)*10,0,1,XG,6,1,30)}}
  else{const sh=eio(p(t,A.nine2+.5,1.4));const v=Math.round(lerp(9000000,500000,sh)/100000)*100000;slam(v.toLocaleString('en-US'),420,210,sh>.5?XR:'#fff',t,A.but-.1);T(sh>.05?'AND FALLING':'THE OLD ESTIMATE',560,60,XR,1);
    if(t>A.fall-.1){const q=eio(p(t,A.fall-.1,.8));const pts=[[90,760],[300,900],[420,860],[600,1120],[720,1080],[990,1450]];lineChart(pts,XR,q,1,16,true)}}
  vignette()}
// Q5 exposed coins and satoshi
function Q5(t){const sq=eio(p(t,A.incl-.2,.6));bg(t,sq>.4?'#f7931a':XR);
  if(sq<1){for(let i=0;i<70;i++){const c=i%7,r=Math.floor(i/7);const px=CX-390+c*130,py=640+r*92;const ex=R(i+40)<.31;const rv=p(t,A.six-.2+R(i)*1.2,.3);const col=ex&&rv>0?XR:'#4a4a58';
      L('btc',px,py+Math.sin(t*2+i)*5,38*eb(p(t,A.around-.35+i*.006,.3))*(ex&&rv>0?1.15+.12*Math.sin(t*8+i):1),(ex&&rv>0?1:.22)*(1-sq),col);
      if(ex&&t>A.pub-.2)ring(px,py,52,0,eo(p(t,A.pub-.2+R(i)*.4,.4)),XR,5,1-sq,16)}
    odo('6,000,000',380,200,'#fff',t,A.six-.3,.9,(1-sq)*p(t,A.six-.3,.1));T('KEYS ALREADY VISIBLE',520,64,XR,p(t,A.pub-.2,.3)*(1-sq))}
  if(sq>0){rays(CX,900,t,'#f7931a',.45*sq);person(CX,820,1.9,sq,t,'#f7931a',[0,.4],7);
    for(let i=0;i<46;i++){const q=p(t,A.incl+.1+i*.035,.4);if(q<=0)continue;const c=i%9,r=Math.floor(i/9);L('btc',CX-320+c*80+(R(i)-.5)*26,lerp(300,1560-r*62,ei(q)),44,1,'#f7931a',(R(i+2)-.5)*.8)}
    slam('SATOSHI',360,180,'#fff',t,A.sat-.15);T('1,000,000 BTC',500,90,'#f7931a',p(t,A.sat+.1,.3))}
  vignette()}
// Q6 move or freeze
function Q6(t){const fz=eio(p(t,A.frozen-.2,.6));const fu=p(t,A.furious-.2,.2);bg(t,fu>0?XR:(fz>0?ICE:QC));snow(t,fz*(1-fu));
  const mv=p(t,A.move-.1,1.4);
  const sh=eb(p(t,A.dev-.1,.5));if(sh>0)icon('shield',CX+300,760,230*sh,XG,1);check(CX+300,750,70,XG,p(t,A.move+.5,.4));
  for(let i=0;i<5;i++){const q=eio(p(t,A.move+i*.16,.8));const sx=CX-300+(i%3)*110,sy=1000+Math.floor(i/3)*130;const goes=i<2;const px=goes?lerp(sx,CX+300,q):sx,py=goes?lerp(sy,780,q)-Math.sin(q*Math.PI)*160:sy;
    const a=goes?1-p(q,.85,.15):1;L('btc',px,py,62*eb(p(t,A.dev+i*.06,.4)),a,'#f7931a');
    if(!goes&&fz>0){x.save();x.globalAlpha=.86*fz;x.fillStyle=hexa(ICE,.55);x.strokeStyle='#e8fbff';x.lineWidth=7;gl(ICE,30);const s=92*eb(fz);x.beginPath();for(let k=0;k<6;k++){const a_=k*1.047+.3;x.lineTo(px+Math.cos(a_)*s*(1+R(i+k)*.2),py+Math.sin(a_)*s*(1+R(i*2+k)*.2))}x.closePath();x.fill();x.stroke();x.restore()}}
  if(t<A.frozen-.2){const c=eio(p(t,A.radical,1.8));slam('MOVE IN TIME',400,130,XG,t,A.move-.15);ic('clock',CX-230,650,150,'#fff',p(t,A.radical,.3),Math.sin(t*9)*.12)}
  else{if(fu<=0){slam('FROZEN FOREVER',400,130,ICE,t,A.frozen-.15);flashW(p(t,A.frozen-.2,.3),ICE,.7)}}
  if(fu>0){slam('PEOPLE ARE FURIOUS',400,110,XR,t,A.furious-.2);const w=[['NO WAY',XR],['THEFT!',XR],['NOT YOURS',XR],['WTF',XR],['NEVER',XR],['SCAM',XR]];for(let i=0;i<6;i++){const q=eb(p(t,A.people+i*.14,.35));bubbleTxt(w[i][0],CX+(i%2?1:-1)*(170+R(i)*150)+Math.sin(t*30+i)*6,560+i*165,XR,q>0?1:0,q*1.35)}}
  vignette()}
// Q7 vote
function Q7(t){versus(t,{l:A.freeze,r:A.hacker-.5,com:A.tell},ICE,XR,'FREEZE','HACKER',
  (cx,cy,tt)=>{L('btc',cx,cy,120,1,ICE);x.save();x.fillStyle=hexa(ICE,.45);x.strokeStyle='#e8fbff';x.lineWidth=8;gl(ICE,30);x.beginPath();x.roundRect(cx-160,cy-160,320,320,48);x.fill();x.stroke();x.restore()},
  (cx,cy,tt)=>{person(cx,cy,1.25,1,tt,XR,[-.8,0],4);L('btc',cx,cy+190+Math.sin(tt*5)*10,60,1,XR)});
  slam("SATOSHI'S COINS?",380,120,'#fff',t,A.sowhat-.1)}
const TRK={1:'whip',2:'push',3:'zoom',4:'flash',5:'whip',6:'flash'};
const SCN=[[0,A.est-.25,Q1],[A.est-.25,A.so-.2,Q2],[A.so-.2,A.catch_-.25,Q3],[A.catch_-.25,A.around-.25,Q4],[A.around-.25,A.dev-.2,Q5],[A.dev-.2,A.sowhat-.2,Q6],[A.sowhat-.2,99,Q7]];
const LOGOS=['btc'];
