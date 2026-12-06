const SC2='#4da2ff';
const A={buying:at('buying'),winner:at('winner'),cycle:at('cycle'),it:at('it'),f55:at('fiftyfive'),ninety:at('ninety'),high:at('high'),sui2:at('sui',2),built:at('built'),meta:at('meta'),designed:at('designed'),speed:at('speed'),but:at('but'),young:at('young'),volatile:at('volatile'),rivals:at('rivals'),bear:at('bear'),t25:at('twentyfive'),base:at('base'),three:at('three'),bull:at('bull'),eight:at('eight'),i:at('i'),started:at('started'),spot:at('spot'),money:at('money'),lose:at('lose'),these:at('these'),high2:at('high',2),reward:at('reward'),risk:at('risk'),would:at('would'),tell:at('tell'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.4,18],[A.winner,12],[A.ninety,14],[A.speed,10],[A.volatile,16],[A.eight,22],[A.risk,14]];
function S1(t){bg(t,SC2);rays(CX,900,t,SC2,.35);const q=eb(p(t,.1,.6));
  [[CX-260,1250,160,'2'],[CX,1250,260,'1'],[CX+260,1250,110,'3']].forEach(([cx,y,h,n],i)=>{const hq=eo(p(t,.2+i*.1,.6));x.save();x.fillStyle='#24242c';x.strokeStyle=i==1?YL:'#5a5a66';x.lineWidth=6;gl(i==1?YL:'#000',20);x.beginPath();x.roundRect(cx-120,y-h*hq,240,h*hq+200,16);x.fill();x.stroke();x.restore();T(n,y-h*hq+90,90,i==1?YL:'#777',hq,1,0,cx)});
  const up=eo(p(t,.5,A.winner));L('sui',CX,lerp(1700,880,up)+Math.sin(t*4)*10,130*q,1,SC2,0);if(t>A.winner){burst(CX,880,p(t,A.winner,.8),YL,24,360);T('?',lerp(700,640,eo(p(t,A.winner,.4))),170,'#fff',p(t,A.winner,.3),1,.2,CX+240)}vignette()}
function S2(t){bg(t,XR);const q=eo(p(t,A.it-.2,.5));const hq=eio(p(t,A.ninety-.6,1));x.save();x.fillStyle=hexa(SC2,.85);gl(SC2,30);const hh=hq*800;x.fillRect(CX+120,1450-hh,180,hh);x.fillStyle='#fff';const nh=q*80;x.fillRect(CX-300,1450-nh,180,nh);x.restore();
  line(80,1450,1000,1450,'#fff',6,.6);pricetag(CX-210,1450-nh-90,'$0.55','#fff',q,q);if(hq>.8)pricetag(CX+210,560,'$5.35',SC2,p(hq,.8,.2),1);L('sui',CX-210,1450-nh-220+Math.sin(t*3)*8,60*q,1,SC2);
  if(hq>.5){chroma('-90%',900,200,XR,p(hq,.5,.3),1,0,CX)}vignette()}
function S3(t){bg(t,SC2);streaks(t,SC2);const q=eb(p(t,A.built-.3,.5));
  for(let i=0;i<3;i++)person(CX+(i-1)*290,1150,.85,eb(p(t,A.built-.3+i*.12,.4)),t,SC2,[0,-1],i+2);
  if(t>A.meta-.2)T('EX-META',560,110,'#fff',p(t,A.meta-.2,.3));const sp=eb(p(t,A.speed-.3,.4));if(sp>0){x.save();x.translate(CX,760);x.scale(sp,sp);ic('bolt',0,0,240,YL,1);x.restore();for(let i=0;i<14;i++){const u=((t*2.5+i/14)%1);line(lerp(W+100,-100,u),400+R(i)*1100,lerp(W+300,100,u),400+R(i)*1100,'#fff',4,.5*sp)}}
  L('sui',CX,1500,60*q,1,SC2,0);vignette()}
A.former=at('former');
function S4(t){bg(t,XR);const arr=candleArr(26,41,1,i=>Math.sin(i*14)*.06,.12);candles(arr,90,35,v=>lerp(1250,700,(v-.6)/.8),eio(p(t,A.volatile-.4,1)),1,.62);
  const yq=eb(p(t,A.young-.2,.4));if(yq>0&&t<A.volatile-.3)T('YOUNG',560,140,'#fff',yq);if(t>A.volatile-.3)slam('VOLATILE',420,150,XR,t,A.volatile-.15);
  if(t>A.rivals-.4){['sol','eth','ada'].forEach((k,i)=>{const iq=eb(p(t,A.rivals-.3+i*.12,.4));L(k,CX+(i-1)*260,1450+Math.sin(t*3+i)*10,62*iq,1,XR)});}
  L('sui',CX,1000+Math.sin(t*9)*20*p(t,A.volatile,.3),60*eb(p(t,A.but-.2,.4)),1,SC2,Math.sin(t*7)*.2);vignette()}
function S5(t){bg(t,YL);const bars=[[A.t25-.6,'$0.25',XR,.06,'BEAR'],[A.three-.5,'$3',YL,.38,'BASE'],[A.eight-.5,'$8',XG,1,'BULL']];
  bars.forEach(([t0,lab,col,h,nm],i)=>{const q=eio(p(t,t0,.8));const cx=CX+(i-1)*300,hh=q*780*h+20;x.save();x.fillStyle=hexa(col,.9);gl(col,30);x.fillRect(cx-90,1450-hh,180,hh);x.restore();if(q>0){pricetag(cx,1450-hh-80,lab,col,eb(p(t,t0+.5,.3)),.85);T(nm,1530,64,col,p(t,t0-.2,.3),1,0,cx)}});
  line(80,1450,1000,1450,'#fff',6,.6);if(t>A.eight)fireworks(t,A.eight);L('sui',CX,520+Math.sin(t*3)*10,70*eb(p(t,A.bear-.4,.4)),1,SC2);T('2029',380,110,'#fff',p(t,A.bear,.3));vignette()}
function S6(t){bg(t,'#8a8a96');x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-W,-H,3*W,3*H);
  const q=eb(p(t,A.started-.3,.5));ic('wallet',CX,1150,320*q,'#fff',1);for(let i=0;i<5;i++){const u=((t-A.buying)*.8-i*.25);if(u<0)continue;const fq=ei(cl(u%1.25));L('sui',CX+(i-2)*40,lerp(420,1080,fq),36,1-p(fq,.9,.1),SC2)}
  const sq=eb(p(t,A.spot-.2,.4));if(sq>0)pricetag(CX,620,'SPOT',SC2,sq,1);if(t>A.money-.2){meter(CX,1380,560,.12+.02*Math.sin(t*3),YL,p(t,A.money-.2,.3),'');T('SMALL',1470,60,YL,p(t,A.money,.3))}
  particles(t,'#fff',.3);vignette()}
function S7(t){bg(t,'#8a8a96');const tilt=Math.sin(t*1.6)*.08+(.0);const q=eb(p(t,A.these-.3,.5));
  x.save();x.translate(CX,980);x.scale(q,q);x.rotate(tilt);line(-380,0,380,0,'#fff',12,1);x.restore();line(CX,980,CX,1300,'#fff',10,q);
  const lx=CX-380*Math.cos(tilt),ly=980-380*Math.sin(tilt),rx=CX+380*Math.cos(tilt),ry=980+380*Math.sin(tilt);
  const rq=eb(p(t,A.reward-.2,.4)),kq=eb(p(t,A.risk-.2,.4));pricetag(lx,ly-110,'REWARD',XG,rq,rq);pricetag(rx,ry-110,'RISK',XR,kq,kq);
  if(t<A.high2){['$0.25','$3','$8'].forEach((s,i)=>pricetag(CX+(i-1)*300,560,s,[XR,YL,XG][i],eb(p(t,A.these-.2+i*.1,.4))*.9,.85));T('NOT PROMISES',700,80,'#fff',p(t,A.these+.6,.3))}
  else{slam('HIGH',560,170,'#fff',t,A.high2-.1)}vignette()}
function S8(t){versus(t,{l:A.would,r:A.would+.4,com:A.tell},XG,XR,'BUY','PASS',(cx,cy,tt)=>{L('sui',cx,cy,120,1,XG);check(cx,cy+170,50,XG,1)},(cx,cy,tt)=>{L('sui',cx,cy,120,.6,XR);nope(cx,cy,90,1)})}
function S9(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'whip',2:'zoom',3:'flash',4:'push',5:'soft',6:'zoom',7:'whip',8:'soft'};
const SCN=[[0,A.it-.3,S1],[A.it-.3,A.sui2-.3,S2],[A.sui2-.3,A.but-.25,S3],[A.but-.25,A.bear-.35,S4],[A.bear-.35,A.i-.3,S5],[A.i-.3,A.these-.3,S6],[A.these-.3,A.would-.4,S7],[A.would-.4,A.fol-.3,S8],[A.fol-.3,99,S9]];
