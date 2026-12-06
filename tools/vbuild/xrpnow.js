const A={the:at('the'),longs:at('longs'),panic:at('panic'),then:at('then'),buyers:at('buyers'),s73:at('seventythree'),but:at('but'),bounce:at('bounce'),zone:at('zone'),s79:at('seventynine'),get1:at('get'),bulls:at('bulls'),get2:at('get',2),rej:at('rejected'),s65b:at('sixtyfive',2),btc:at('bitcoin'),dir:at('direction'),dont:at('dont'),guess:at('guess'),wait:at('wait'),prove:at('prove'),bull:at('bull'),bear:at('bear'),tell:at('tell'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.35,30],[A.longs+.1,22],[A.panic,16],[A.s73,10],[A.rej,18],[A.btc,10],[A.dont,12]];
const PY=v=>lerp(1450,520,(v-.6)/(.9-.6));
const CR=candleArr(30,3,.84,i=>i<.55?-.002:(i<.8?-.012:.004),.012);
// X1 hook: XRP crashes into 65 cents
function X1(t){bg(t,XR);candlesBG(t,.12);const u=t-.1;
  const q=ei(p(u,-.2,1.1));const pts=[[-40,480],[160,560],[280,520],[420,760],[520,700],[660,1240],[760,1180]];lineChart(pts,XR,q,1,20,true);
  const ly=lerp(560,1240,q);XL(lerp(160,700,q),ly-150+Math.sin(t*6)*8,lerp(150,120,q),1,XR,q*2.5);
  const v=lerp(.84,.65,eo(p(u,0,1.1)));chroma('$'+v.toFixed(2),400,250,v<.7?XR:'#fff',1,1+.1*Math.sin(Math.PI*p(u,1.1,.3)),(1-eo(p(u,0,.6)))*22);
  if(u>1.05){flashW(p(u,1.05,.3),XR,.7);shock(700,1250,p(u,1.05,.8),'#fff',700);cracks(700,1260,p(u,1.05,.35),'#fff',420);burst(700,1250,p(u,1.05,.9),XR,26,420)}
  particles(t,XR,.4);vignette()}
// X2 lowest since Nov 2024, longs wiped, panic
function X2(t){const pq=p(t,A.panic-.15,.25);bg(t,XR);
  const back=eio(p(t,A.the-.1,1.6));
  for(let i=0;i<24;i++){const xx=lerp(1000,80,i/23)-back*0;const h=60+R(i+20)*260;const yy=lerp(1250,700,Math.sin(i/23*Math.PI)*.9);x.save();x.globalAlpha=.25*(1-p(t,A.longs-.2,.3));x.fillStyle=i%3?'#fff':YL;x.fillRect(xx-10,yy-h/2,20,h);x.restore()}
  if(t<A.longs-.2){const q=eb(p(t,A.the,.5));ic('clock',CX,820,260*q,'#fff',1,-back*6.283);slam('NOV 2024',1180,170,'#fff',t,A.the+.6);T('LOWEST SINCE',1320,64,XR,p(t,A.the+.4,.3))}
  else{for(let i=0;i<8;i++){const c=i%4,r=Math.floor(i/4);const cx=CX-345+c*230,cy=760+r*300;const hit=p(t,A.longs+.45+i*.11,.35);const ap=eb(p(t,A.longs-.25+i*.04,.3));
      if(hit<.15&&ap>0){x.save();x.translate(cx,cy+Math.sin(t*4+i)*8);x.scale(ap,ap);card(0,0,190,220,XG,1);T('LONG',20,56,XG,1,1,0,0);T('10X',90,44,'#fff',.8,1,0,0);x.restore()}
      burst(cx,cy,hit,XR,16,240);shards(cx,cy,hit,XR)}
    slam('WIPED OUT',470,150,XR,t,A.longs+.3)}
  if(pq>0){x.save();x.globalAlpha=pq*.25*(.5+.5*Math.sin(t*16));x.fillStyle=XR;x.fillRect(-W,-H,3*W,3*H);x.restore();
    for(let i=0;i<6;i++){const q=eb(p(t,A.panic+i*.08,.3));bubbleTxt(['SELL!','HELP','RIP','-60%','WHY','OUT'][i],CX+(i%2?1:-1)*(200+R(i)*120)+Math.sin(t*30+i)*5,1320+Math.floor(i/2)*110,XR,q>0?1:0,q)}}
  vignette()}
// X3 buyers push back above 0.73
function X3(t){bg(t,YL);candlesBG(t,.1);const q=p(t,A.then-.2,A.s73-A.then+.9);
  const arr=CR.slice(0,24).concat(candleArr(8,9,.65,.012,.008));
  const Y=v=>PY(v);candles(arr,90,29,Y,lerp(.72,1,eio(q)),1,.64);
  const ln=eo(p(t,A.s73-.2,.5));level(PY(.73),XG,'$0.73',ln,t);
  if(t>A.buyers-.2){for(let i=0;i<10;i++){const u=((t-A.buyers)*.9+i/10)%1;x.save();x.globalAlpha=.6*Math.sin(u*Math.PI)*p(t,A.buyers-.2,.3);x.strokeStyle=XG;x.lineWidth=8;gl(XG,24);const xx=700+i*36;x.beginPath();x.moveTo(xx,1500-u*500);x.lineTo(xx,1450-u*500);x.stroke();x.restore()}}
  XL(1000,PY(.735)-130+Math.sin(t*3)*10,70*eb(p(t,A.s73-.1,.4)),1,XG);
  slam('BUYERS STEP IN',420,130,XG,t,A.buyers-.2);vignette()}
// X4 bounce is not a reversal
function X4(t){bg(t,'#8a8a96');const u=t-A.but;
  const k=eio(p(t,A.bounce-.2,1.2));const by=1200-Math.abs(Math.sin(k*Math.PI*2))*lerp(420,140,k);
  line(150,1300,930,1300,'#fff',10,.8);ring(CX,by,95,0,1,'#fff',8,1,24);XL(CX,by,80,1,'#fff',k*2);
  const sq=eb(p(t,A.bounce+.5,.5));if(sq>0){T('BOUNCE',470,150,YL,sq);T('REVERSAL',650,130,XG,sq);nope(CX,650,110,p(t,A.bounce+.9,.4))}
  particles(t,'#fff',.35);vignette()}
// X5 zone 0.79-0.80: two paths
function X5(t){bg(t,YL);const zq=eo(p(t,A.zone-.2,.6));
  const base=[[80,1350],[220,1250],[330,1290],[460,1100],[560,1150]];lineChart(base,'#fff',eo(p(t,A.zone-.2,.8)),1,14,false);
  zone(820,900,YL,zq,t);if(zq>0){x.save();x.globalAlpha=zq;x.font='64px Anton';x.fillStyle=YL;x.textAlign='left';gl(YL,24);x.fillText('$0.79 – 0.80',60,800);x.restore()}
  const up=eio(p(t,A.get1-.1,1.2));if(up>0){lineChart([[560,1150],[700,880],[780,930],[960,520]],XG,up,1,16,false);if(up>.95){check(960,450,90,XG,p(t,A.bulls,.4));}}
  const dn=eio(p(t,A.get2-.1,1.2));if(dn>0){lineChart([[560,1150],[700,905],[800,1000],[980,1460]],XR,dn,1,16,false);level(1460,XR,'$0.65',p(t,A.s65b-.3,.4),t,520,1040,60);if(dn>.4)shock(700,860,p(t,A.rej,.6),XR,300)}
  slam('THE ZONE',410,170,YL,t,A.zone-.3);vignette()}
// X6 bitcoin pulls the strings
function X6(t){bg(t,BTCC);rays(CX,560,t,BTCC,.4);const q=eb(p(t,A.btc-.3,.5));const sw=Math.sin(t*1.8)*.22;
  L('btc',CX,560,190*q*(1+.03*Math.sin(t*4)),1,BTCC,0);
  const len=620,bx=CX+Math.sin(sw)*len,by=560+Math.cos(sw)*len;line(CX,560,bx,by,'#fff',5,q*.7);XL(bx,by,110*q,1,'#fff',sw*2);
  for(let i=0;i<3;i++){const s2=Math.sin(t*1.8-i*.4)*.22;const bx2=CX+(i-1)*330+Math.sin(s2)*120;line(CX,560,bx2,1450,BTCC,3,.25*q)}
  particles(t,BTCC,.4);vignette()}
// X7 don't guess, wait for proof
function X7(t){const w=p(t,A.wait-.2,.3);bg(t,w>0?XG:XR);
  if(w<1){const q=eb(p(t,A.dont-.25,.45));x.save();x.globalAlpha=1-w;icon('target',CX,920,420*q*(1+.03*Math.sin(t*8)),'#fff',1);x.restore();
    for(let i=0;i<5;i++){const qq=p(t,A.guess-.2+i*.12,.35);if(qq>0){const tx=CX+(R(i)-.5)*700,ty=920+(R(i+5)-.5)*700;plane(lerp(tx-300,tx,eo(qq)),lerp(ty+300,ty,eo(qq)),70,XR,(1-w)*1,-.8)}}
    nope(CX,920,190,p(t,A.guess+.4,.45)*(1-w))}
  if(w>0){const k=eio(p(t,A.wait,A.prove-A.wait+.5));const arr=candleArr(18,21,.66,i=>i<.4?-.003:.009,.01);candles(arr,110,48,v=>lerp(1400,700,(v-.6)/.16),k,w,.6);
    if(k>.9){check(CX+330,560,110,XG,p(t,A.prove+.2,.4))}slam('WAIT FOR PROOF',420,140,XG,t,A.wait-.1)}
  vignette()}
function X8(t){VS(t,{s:A.bull-.6,bull:A.bull,bear:A.bear,com:A.tell})}
function X9(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'whip',2:'zoom',3:'soft',4:'push',5:'flash',6:'whip',7:'zoom',8:'soft'};
const SCN=[[0,A.the-.25,X1],[A.the-.25,A.then-.25,X2],[A.then-.25,A.but-.2,X3],[A.but-.2,A.zone-.35,X4],[A.zone-.35,A.btc-.35,X5],[A.btc-.35,A.dont-.3,X6],[A.dont-.3,A.bull-.6,X7],[A.bull-.6,A.fol-.3,X8],[A.fol-.3,99,X9]];
