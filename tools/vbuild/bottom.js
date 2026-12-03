const A={lost:at('lost'),half:at('half'),value:at('value'),so:at('so'),bottom:at('bottom'),i:at('i'),think:at('think'),yes:at('yes'),signs:at('signs'),price:at('price'),below:at('below'),avg:at('average'),lev:at('leveraged'),wiped:at('wiped'),every:at('everyone'),scared:at('scared'),but:at('but'),hist:at('history'),y18:at('eighteen'),eighty:at('eighty'),y22:at('two',2),sev:at('seventy'),this_:at('this',2),fifty:at('fifty'),and:at('and'),etf:at('etfs'),worst:at('worst'),six:at('six'),walked:at('walked'),so2:at('so',3),take:at('take'),stay:at('stay'),ff:at('fifty',2),taken:at('taken'),and2:at('and',2),swan:at('swan'),shock:at('shock'),see:at('see'),forty:at('forty'),agree:at('agree'),or:at('or'),tell:at('tell'),end:WD[WD.length-1][0]+.75};
const SHK=[[.5,30],[A.half+.2,34],[A.think+.2,26],[A.wiped,30],[A.eighty,16],[A.sev,16],[A.fifty,12],[A.walked,14],[A.taken,18],[A.swan,24],[A.forty,28]];
const BC='#f7931a';
function floorLine(y,col,gap,t){const g=gap*420;line(-60,y,CX-g,y+gap*60,col,16);line(CX+g,y+gap*60,W+60,y,col,16);for(let i=0;i<16;i++){const xx=i*74-20;if(Math.abs(xx-CX)<g+40)continue;line(xx,y+14,xx-40,y+70,col,6,.35)}}
function halfCoin(cx,cy,r,side,dx,dy,rot){x.save();x.translate(cx+dx,cy+dy);x.rotate(rot);x.beginPath();x.rect(side<0?-r*1.3:0,-r*1.3,r*1.3,r*2.6);x.clip();L('btc',0,0,r,1,BC);x.restore()}
// B1 hook: crash through the floor, coin splits in half
function B1(t){bg(t,XR);const u=t-.15;candlesBG(t,.18);
  const q=ei(p(u,-.35,.85));const pts=[[-40,430],[130,520],[230,470],[360,700],[430,640],[540,1220]];
  floorLine(1180,'#fff',eo(p(u,.5,.4)),t);lineChart(pts,XR,q,1,22,true);
  const sp=eo(p(t,A.half-.15,.55));const cy=lerp(lerp(690,960,q),880,eo(p(u,.55,.5)))+Math.sin(t*5)*10;
  if(sp<=0){L('btc',CX,cy,lerp(250,210,q),1,BC,u*3*(1-p(u,.5,.3)))}else{halfCoin(CX,cy,230,-1,-30*sp,0,-.06*sp);halfCoin(CX,cy,230,1,150*sp,sp*sp*700,.9*sp);line(CX,cy-260,CX,cy+260,'#fff',10,1-p(t,A.half+.15,.4))}
  if(u>.5){flashW(p(u,.5,.25),XR,.75);shock(CX,1180,p(u,.5,.7),'#fff',900);shards(CX,1200,p(u,.5,1),XR);burst(CX,1180,p(u,.5,.9),XR,30,520)}
  const n=Math.round(50*eo(p(t,0,A.half+.15)));chroma('-'+n+'%'+(n>=50?'+':''),400,290,XR,1,1+.12*Math.sin(Math.PI*p(t,A.half+.15,.3)),(1-eo(p(t,0,.6)))*20,CX);
  vignette()}
// B2 bottom?
function B2(t){const no=p(t,A.think-.15,.2);bg(t,no>0?XR:'#ffd60a');rays(CX,1000,t,no>0?XR:'#ffd60a',.4);
  const br=eo(p(t,A.think,.45));floorLine(1220,no>0?XR:'#ffd60a',br,t);
  const b=Math.abs(Math.sin((t-A.so)*5.2));const fall=ei(p(t,A.think+.05,.8));
  L('btc',CX,lerp(1090-b*260,2100,fall),130,1,BC,fall*3);
  if(no<=0){slam('THE BOTTOM?',430,190,'#fff',t,A.bottom-.45);for(let i=0;i<5;i++){const q=eb(p(t,A.so+i*.1,.35));T('?',700+Math.sin(t*4+i*2)*30-(i%2)*80,130*q,'#ffd60a',.8*cl(q),1,Math.sin(t*3+i)*.3,150+i*195)}}
  else{stampTxt("I DON'T THINK SO",560,XR,p(t,A.i,.5));shards(CX,1230,p(t,A.think+.05,.9),XR)}
  vignette()}
// B3 good signs: below 200W average
function B3(t){bg(t,XG);candlesBG(t,.14);
  const g=1-p(t,A.price-.2,.25);
  if(g>0){for(let i=0;i<3;i++){const q=p(t,A.yes+i*.22,.45);const cx=CX+(i-1)*300;ring(cx,950,120*eb(q),0,eo(q),XG,16,g,34);check(cx,950,110,XG,p(t,A.yes+.15+i*.22,.35)*g)}slam('GOOD SIGNS',450,170,XG,t,A.signs-.45)}
  else{const q=eio(p(t,A.price-.15,1.3));const avg=[[60,1010],[250,950],[460,900],[680,860],[1020,820]];const pr=[[60,1150],[180,900],[300,640],[420,760],[520,620],[640,900],[760,1120],[860,1300],[960,1360]];
    lineChart(avg,'#ffd60a',eo(p(t,A.price-.2,.8)),1,14,false);lineChart(pr,'#fff',q,1,14,false);
    T('200 WEEK AVERAGE',690,62,'#ffd60a',p(t,A.price+.2,.3),1,-.09,760);
    if(t>A.below){const k=eo(p(t,A.below,.5));line(960,830,960,lerp(830,1350,k),XG,10,1,[22,16],t*60);L('btc',960,1360,62*eb(p(t,A.below+.1,.4)),1,BC);ring(960,1360,70+((t*1.4)%1)*90,0,1,XG,6,1-((t*1.4)%1),20)}
    slam('FAR BELOW',420,180,XG,t,A.below-.1)}
  vignette()}
// B4 wiped out + fear
function B4(t){const f=eo(p(t,A.every-.2,.3));bg(t,f>0?'#8b5cff':XR);
  if(f<1){const w=t-A.wiped+.1;for(let i=0;i<9;i++){const cx=140+i*100,h=160+R(i)*320;const bq=eb(p(t,A.lev-.25+i*.05,.4));if(w<0){x.save();gl(XG,18);x.fillStyle=XG;x.fillRect(cx-30,1250-h*bq+Math.sin(t*18+i)*8,60,h*bq);x.restore()}else{const u=cl(w-i*.04);x.save();x.translate(cx+(R(i+4)-.5)*500*u,1250-h/2+(-500*u+1500*u*u));x.rotate((R(i+9)-.5)*7*u);x.fillStyle=XR;gl(XR,20);x.fillRect(-30,-h/2,60,h);x.restore();burst(cx,1250-h,p(t,A.wiped+i*.04,.6),XR,10,200)}}
    slam('LEVERAGE',430,200,'#fff',t,A.lev-.2,CX,1-p(t,A.wiped-.15,.1));if(w>=0){stampTxt('LIQUIDATED',560,XR,p(t,A.wiped,.5))}}
  if(f>0){x.save();x.globalAlpha=f;const cx=CX,cy=1000;const cols=['#ff3355','#ff7a33','#ffd60a','#a6e34a','#18d47b'];for(let i=0;i<5;i++){x.strokeStyle=cols[i];x.lineWidth=64;gl(cols[i],i==0?44:10);x.beginPath();x.arc(cx,cy,340,Math.PI*(1+i*.2)+.02,Math.PI*(1.2+i*.2)-.02);x.stroke()}
    const k=eo(p(t,A.every,1));const ang=lerp(Math.PI*1.75,Math.PI*1.07,k)+Math.sin(t*26)*.035*k;line(cx,cy,cx+Math.cos(ang)*300,cy+Math.sin(ang)*300,'#fff',20);dot(cx,cy,38,'#fff');x.restore();
    slam('SCARED',420,230,XR,t,A.scared-.2);for(let i=0;i<3;i++){person(CX+(i-1)*320+Math.sin(t*34+i)*5,1330,.8,eb(p(t,A.every+i*.12,.4)),t,'#8b5cff',[0,-1],i)}}
  vignette()}
// B5 history: depth of each crash
function B5(t){bg(t,XR);const top=640;line(60,top,1020,top,'#fff',8,eo(p(t,A.but-.2,.5)));
  const bars=[[A.y18-.3,A.eighty,84,'2018','-80%+'],[A.y22-.4,A.sev,77,'2022','-75%+'],[A.this_-.1,A.fifty,53,'NOW','-50%+']];
  bars.forEach((b,i)=>{const cx=CX+(i-1)*320,now=i==2;const a=p(t,b[0],.25);const q=eio(p(t,b[0]+.05,b[1]-b[0]+.25));const h=q*b[2]*6.5;const col=now?'#ffd60a':XR;
    if(a>0){const g=x.createLinearGradient(0,top,0,top+h);g.addColorStop(0,hexa(col,.18));g.addColorStop(1,hexa(col,.95));x.save();x.fillStyle=g;gl(col,26);x.beginPath();x.roundRect(cx-100,top,200,Math.max(4,h),[0,0,30,30]);x.fill();x.restore();L('btc',cx,top+h,70*eb(a),1,BC,Math.sin(t*3+i)*.15);T(b[3],585,90,'#fff',a,1,0,cx);slam(b[4],top+h+150,100,col,t,b[1]-.1,cx)}});
  if(t<A.y18-.3){slam('HISTORY',1000,230,'#fff',t,A.hist-.4);ic('clock',CX,1280,230*eb(p(t,A.but-.2,.5)),'#fff',1,Math.sin(t*6)*.15)}
  if(t>A.fifty+.2){const q=eio(p(t,A.fifty+.2,.6));line(CX+320,top+53*6.5+170,CX+320,top+lerp(53,77,q)*6.5+170,'#ffd60a',10,.7*p(t,A.fifty+.3,.4),[20,18],-t*60);ring(CX+320,top+53*6.5,95+Math.sin(t*8)*12,0,1,'#ffd60a',8,q,26)}
  vignette()}
// B6 ETF outflows
function B6(t){bg(t,XR);codeRain(t,.25,XR);
  const door=eb(p(t,A.etf-.25,.55));ic('bank',CX,960,420*door,'#fff',1);T('ETFs',1250,120,'#fff',p(t,A.etf,.3));
  for(let i=0;i<36;i++){const st=A.etf+.35+i*.12;const q=p(t,st,1.25);if(q<=0||q>=1)continue;const d=i%2?1:-1;const px=CX+d*eo(q)*(360+R(i)*260),py=980-Math.sin(q*2.6)*(200+R(i+3)*300)+q*q*420;if(i%3)L('btc',px,py,46,1-p(q,.8,.2),BC,q*5*d);else T('$',py,110,XG,1-p(q,.8,.2),1,q*3*d,px)}
  if(t<A.six-.3){slam('WORST MONTH EVER',430,130,XR,t,A.worst-.2)}
  else{const k=eio(p(t,A.six-.3,A.walked-A.six+.1));T('-$'+(6.2*k).toFixed(1)+'B',420,260,XR,1,1+.06*p(t,A.walked,.15)*(1-p(t,A.walked+.15,.3)))}
  vignette()}
// B7 my take: 54K
function chart7(t){return [[40,640],[170,760],[260,700],[380,880],[470,820],[590,990],[690,940],[790,1070]]}
function B7(t){bg(t,XR);candlesBG(t,.14);
  const q=eio(p(t,A.so2-.2,2.2));lineChart(chart7(t),'#fff',q,1,14,false);
  const lv=eo(p(t,A.stay+.2,.6));line(40,1230,lerp(40,1040,lv),1230,'#ffd60a',12,1,[34,20],t*50);
  slam('$54K',1130,190,'#ffd60a',t,A.ff-.15,330);
  const d=eio(p(t,A.ff,A.taken-A.ff+.3));if(d>0){line(790,1070,lerp(790,900,d),lerp(1070,1230,d),XR,14,1,[24,18],-t*90);ring(900,1230,((t*1.5)%1)*130,0,1,XR,8,d*(1-((t*1.5)%1)),24)}
  if(t>A.taken){flashW(p(t,A.taken,.3),'#ffd60a',.5);shock(900,1230,p(t,A.taken,.7),'#ffd60a',500);burst(900,1230,p(t,A.taken,.8),'#ffd60a',22,300)}
  L('btc',lerp(40,790,q),q<1?lerp(640,1070,q):lerp(1070,1230,d)+Math.sin(t*7)*8,64,1,BC);
  slam('BEARISH',420,230,XR,t,A.stay-.1);
  vignette()}
function swan(cx,cy,s,flap){x.save();x.translate(cx,cy);x.scale(s,s);x.fillStyle='#050506';x.strokeStyle='#fff';x.lineWidth=7;x.lineJoin='round';gl('#ffffff',34);
  x.beginPath();x.moveTo(-190,20);x.quadraticCurveTo(-70,110,80,60);x.quadraticCurveTo(170,20,160,-80);x.quadraticCurveTo(155,-150,205,-150);x.lineTo(262,-128);x.lineTo(205,-182);x.quadraticCurveTo(100,-205,105,-85);x.quadraticCurveTo(110,-20,40,-15);x.lineTo(-190,20);x.closePath();x.fill();x.stroke();
  x.beginPath();x.moveTo(-70,0);x.quadraticCurveTo(-90,-110-flap*120,-240,-130-flap*190);x.quadraticCurveTo(-110,-40-flap*50,-130,0);x.quadraticCurveTo(-60,40,50,5);x.closePath();x.fill();x.stroke();
  dot(190,-166,8,XR);x.restore()}
function B8(t){const dr=p(t,A.see-.2,.35);bg(t,XR);x.fillStyle='rgba(0,0,0,'+(.55*(1-dr))+')';x.fillRect(-W,-H,3*W,3*H);
  if(dr<1){const q=eo(p(t,A.and2-.2,1.5));x.save();x.globalAlpha=1-dr;swan(lerp(-300,CX,q)+Math.sin(t*1.7)*30,960+Math.sin(t*5)*30,1.55*(1+.25*p(t,A.shock,1.4)),Math.sin(t*9));x.restore();for(let i=0;i<14;i++){const u=(t*.5+R(i))%1;dot(R(i+1)*W,lerp(500,1600,u),6,'#fff',.35*(1-u)*(1-dr))}
    slam('BLACK SWAN',420,180,'#fff',t,A.swan-.4,CX,1-dr);if(t>A.shock)flashW(p(t,A.shock,.35),'#fff',.45)}
  if(dr>0){const k=ei(p(t,A.see,A.forty-A.see+.1));line(40,820,1040,820,'#ffd60a',9,.7*dr,[34,20],t*50);T('$54K',790,80,'#ffd60a',dr,1,0,170);
    lineChart([[40,600],[200,700],[320,660],[440,820],[560,880],[660,1080],[740,1040],[900,1360]],XR,k,dr,18,true);
    if(t>A.forty-.15){const z=eb(p(t,A.forty-.15,.45));icon('target',900,1360,200*z*(1+.05*Math.sin(t*10)),'#fff',1);shock(900,1360,p(t,A.forty,.7),XR,600);flashW(p(t,A.forty,.3),XR,.55)}
    slam('$48K',500,260,XR,t,A.forty-.15)}
  vignette()}
function B9(t){versus(t,{l:A.agree,r:A.or+.2,com:A.tell},XR,XG,'AGREE','WRONG',
  (cx,cy,tt)=>{lineChart([[cx-170,cy-130],[cx-60,cy-30],[cx,cy-80],[cx+170,cy+140]],XR,eo(p(tt,A.agree,.7)),1,18,true);L('btc',cx+170,cy+140+Math.sin(tt*6)*8,52,1,BC)},
  (cx,cy,tt)=>{lineChart([[cx-170,cy+140],[cx-60,cy+30],[cx,cy+80],[cx+170,cy-130]],XG,eo(p(tt,A.or+.2,.7)),1,18,true);L('btc',cx+170,cy-130+Math.sin(tt*6)*8,52,1,BC)});
  slam('YOUR TAKE?',380,150,'#fff',t,A.agree-.15)}
const TRK={1:'zoom',2:'whip',3:'flash',4:'push',5:'whip',6:'zoom',7:'drop',8:'flash'};
const SCN=[[0,A.so-.2,B1],[A.so-.2,A.yes-.25,B2],[A.yes-.25,A.lev-.3,B3],[A.lev-.3,A.but-.25,B4],[A.but-.25,A.and-.2,B5],[A.and-.2,A.so2-.2,B6],[A.so2-.2,A.and2-.2,B7],[A.and2-.2,A.agree-.2,B8],[A.agree-.2,99,B9]];
const LOGOS=['btc'];
