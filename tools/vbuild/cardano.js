const A={is:at('is'),ada:at('cardano'),dead:at('dead'),down:at('down'),n95:at('ninety'),high:at('high'),comp:at('compare'),sol:at('solana'),one:at('one'),c2:at('cardano',2),th:at('thirteen'),sol2:at('solana',2),three:at('three'),nine:at('nine'),crowd:at('crowd'),else_:at('else'),but:at('but'),hold:at('holders'),up:at('up'),net:at('network'),run:at('running'),more:at('more'),staked:at('staked'),and:at('and',3),five:at('five',2),deadp:at('dead',2),that:at('that'),so:at('so'),real:at('real'),works:at('works'),whether:at('whether',2),use:at('use'),sleep:at('sleeping'),ghost:at('ghost'),tell:at('tell'),end:WD[WD.length-1][0]+.75};
const SHK=[[.42,36],[A.dead,34],[A.n95+.4,20],[A.three,16],[A.crowd,10],[A.five,14],[A.that,22],[A.use,14]];
const AB='#3468ff',SOLC='#14f195',GREY='#8a8a96';
function tomb(cx,cy,s,col,rot=0){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s,s);gl(col,34);x.fillStyle='#2b2b34';x.strokeStyle=col;x.lineWidth=12;x.beginPath();x.moveTo(-250,330);x.lineTo(-250,-100);x.arc(0,-100,250,Math.PI,0);x.lineTo(250,330);x.closePath();x.fill();x.stroke();x.shadowBlur=0;x.fillStyle='#e8e8ef';x.font='190px Anton';x.textAlign='center';x.textBaseline='middle';x.fillText('R.I.P.',0,-120);x.restore()}
function ground(y,a){line(-60,y,W+60,y,GREY,10,a);for(let i=0;i<10;i++){x.save();x.globalAlpha=a*.5;x.fillStyle='#55555f';x.beginPath();x.ellipse(60+i*108,y+6,50+R(i)*30,16,0,0,7);x.fill();x.restore()}}
function ecg(y,col,t,a,amp=1,flat=0){if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=12;x.lineJoin='round';gl(col,30);x.beginPath();const head=(t*700)%1300;for(let px=-40;px<=1120;px+=8){const m=((px%420)+420)%420;let v=0;if(m>150&&m<170)v=-40;else if(m>=170&&m<195)v=180;else if(m>=195&&m<220)v=-90;else if(m>=260&&m<310)v=36*Math.sin((m-260)/50*Math.PI);const yy=y-v*amp*(1-flat);px<=-40?x.moveTo(px,yy):x.lineTo(px,yy)}x.stroke();x.restore();dot(head-40,y,13,'#fff',a,30)}
// C1 hook: tombstone slams in, ADA breaks through
function C1(t){const br=p(t,A.dead-.05,.8);bg(t,br>0?AB:GREY);const u=t-.15;
  rays(CX,960,t,br>0?AB:'#ff3355',.45);
  const drop=ei(p(u,-.15,.55));
  ground(1300,p(u,.3,.2));
  if(br<=0){tomb(CX,960,lerp(2.1,1,drop),'#cfd0da',lerp(-.32,0,drop)+Math.sin(t*40)*.012*p(t,A.ada,.5));if(t>A.ada)cracks(CX,1000,p(t,A.ada,A.dead-A.ada),'#8fb0ff',460)}
  else{const q=eo(br);for(const d of[-1,1]){x.save();x.translate(d*q*620,q*q*520);x.translate(CX,960);x.rotate(d*q*.9);x.translate(-CX,-960);x.beginPath();x.rect(d<0?-100:CX,0,CX+100,H);x.clip();tomb(CX,960,1,'#cfd0da');x.restore()}
    shards(CX,960,br,'#cfd0da');shock(CX,960,br,AB,900);L('ada',CX,960,lerp(120,270,eb(br))*(1+.05*Math.sin(t*9)),1,AB,(1-eo(br))*-2);flashW(p(t,A.dead-.05,.25),'#fff',.7)}
  if(u>.4&&u<1){flashW(p(u,.4,.22),'#fff',.5);shock(CX,1300,p(u,.4,.55),'#fff',700);burst(CX,1300,p(u,.4,.7),GREY,26,520)}
  slam(br>0?'DEAD?':'CARDANO',400,br>0?280:220,br>0?'#ff3355':'#fff',t,br>0?A.dead-.1:.5);
  vignette()}
// C2 down 95%
function C2(t){bg(t,'#ff3355');candlesBG(t,.14);const q=eio(p(t,A.down-.35,A.high-A.down+.5));
  const pts=[[50,820],[150,640],[220,760],[310,980],[400,920],[500,1130],[620,1100],[740,1270],[850,1250],[990,1420]];
  lineChart(pts,'#ff3355',q,1,18,true);
  const k=Math.min(pts.length-1.001,q*(pts.length-1)),i=Math.floor(k),f=k-i;L('ada',lerp(pts[i][0],pts[i+1][0],f),lerp(pts[i][1],pts[i+1][1],f),72,1,AB,q*7);
  line(60,640,1020,640,'#fff',5,.5*p(t,A.down,.4),[24,20],t*40);T('$3.09',615,70,'#fff',p(t,A.down,.3),1,0,850);
  chroma('-'+Math.round(95*eo(p(t,A.down-.2,A.high-A.down)))+'%',440,270,'#ff3355',1,1,0,CX);
  vignette()}
// C3 active addresses: ADA vs SOL
function C3(t){const sq=eo(p(t,A.sol2-.2,.5));bg(t,sq>0?SOLC:AB);
  const q=eb(p(t,A.comp-.1,.5)),q2=eb(p(t,A.sol-.2,.5));
  L('ada',CX-260,690+Math.sin(t*3)*10,125*q,1,AB);L('sol',CX+260,690+Math.sin(t*3+2)*10,125*q2,1,SOLC);
  line(CX,580,CX,1480,'#fff',4,.45,[26,22],t*80);if(t<A.th-.3)chroma('VS',700,100,'#fff',p(t,A.sol,.2));
  const a=p(t,A.c2,A.th-A.c2+.6);
  for(let i=0;i<13;i++){const o=eb(p(t,A.c2+i*.12,.35));const px=CX-400+R(i+11)*300,py=1050+R(i+23)*380;dot(px+Math.sin(t*2+i)*8,py+Math.cos(t*1.7+i)*8,12*o,AB,1,22)}
  const b=eio(p(t,A.sol2,A.three-A.sol2+.7));const n=Math.floor(900*b);
  for(let i=0;i<n;i++){const px=CX+40+R(i+101)*450,py=1030+R(i+503)*420;dot(px+Math.sin(t*3+i)*6,py+Math.cos(t*2.3+i)*6,5.5,SOLC,.9,8)}
  if(t>A.th-.35)T(Math.round(13*eo(a))+'K',930,170,'#7fa0ff',1,1,0,CX-260);
  if(b>0)T((2.9*b).toFixed(1)+'M',930,170,SOLC,1,1+.12*p(t,A.three,.15)*(1-p(t,A.three+.15,.3)),0,CX+260);
  slam('ACTIVE ADDRESSES',420,110,'#fff',t,A.one-.2);
  vignette()}
// C4 nine years, crowd leaves
function C4(t){bg(t,'#8b5cff');
  for(let i=0;i<9;i++){const o=eb(p(t,A.nine-.3+i*.1,.35));if(o<=0)continue;cube(CX-300,1450-i*96,110*o,AB,1,0)}
  L('ada',CX-300,1450-9*96-30+Math.sin(t*4)*8,80*eb(p(t,A.nine+.5,.4)),1,AB);
  L('sol',CX+320,720+Math.sin(t*3)*10,130*eb(p(t,A.nine,.5))*(1+.1*p(t,A.crowd,1.4)),1,SOLC);
  for(let i=0;i<34;i++){const st=A.crowd-.3+i*.055;const q=eio(p(t,st,1.1));const sx=CX-260+R(i)*180,sy=900+R(i+4)*520;const ex=CX+170+R(i+8)*310,ey=900+R(i+12)*520;const o=p(t,A.nine+R(i)*.8,.3);
    const px=lerp(sx,ex,q),py=lerp(sy,ey,q)-Math.sin(q*Math.PI)*140;ic('user',px,py,66*(.8+R(i+2)*.4),q>.5?SOLC:'#7fa0ff',o)}
  slam('9 YEARS',400,230,'#fff',t,A.nine-.15,CX,1-p(t,A.crowd-.2,.15));slam('CROWD LEFT',400,200,SOLC,t,A.crowd-.05);
  vignette()}
// C5 network keeps running
function C5(t){bg(t,AB);rays(CX,900,t,AB,.35);
  const q=eb(p(t,A.but-.15,.5));const beat=1+.12*Math.pow(Math.max(0,Math.sin(t*7.5)),6);
  const o=p(t,A.hold-.2,.6);for(let i=0;i<8;i++){const a=i/8*6.283+t*.35;const px=CX+Math.cos(a)*390,py=880+Math.sin(a)*330;line(CX,880,px,py,AB,5,.6*o);const u=(t*.9+i/8)%1;dot(lerp(CX,px,u),lerp(880,py,u),9,'#fff',o);if(t<A.net-.2)person(px,py,.42,eb(p(t,A.hold-.2+i*.07,.35)),t,AB,[-Math.cos(a),-Math.sin(a)],i);else cube(px,py,105*eb(p(t,A.net-.2+i*.07,.35)),AB,1,.2)}
  L('ada',CX,880,170*q*beat,1,AB);ring(CX,880,200+((t*1.2)%1)*130,0,1,AB,8,(1-((t*1.2)%1))*q,24);
  ecg(1390,'#7fa0ff',t,p(t,A.net-.3,.4),.8);
  slam('STILL HERE',400,200,'#fff',t,A.up-.45,CX,1-p(t,A.net-.2,.15));slam('STILL RUNNING',400,170,'#7fa0ff',t,A.net-.05);
  vignette()}
// C6 staked and market cap
function C6(t){const m=eo(p(t,A.and-.1,.5));bg(t,m>0?'#ffd60a':AB);
  if(m<1){const q=eio(p(t,A.more-.25,A.staked-A.more+.4));ring(CX,960,350,0,1,'#2a2a33',60,1-m,0);ring(CX,960,350,0,.58*q,AB,60,1-m,40);
    for(let i=0;i<14;i++){const u=eio(p(t,A.more-.1+i*.11,.8));if(u<=0||u>=1)continue;const a=i*2.4;L('ada',CX+Math.cos(a)*lerp(640,120,u),960+Math.sin(a)*lerp(640,120,u),44,(1-m)*(1-p(u,.85,.15)),AB)}
    T(Math.round(58*q)+'%',960,230,'#fff',1-m);ic('lock',CX,1170,130*eb(p(t,A.staked-.2,.45)),'#fff',1-m);slam('STAKED',410,230,'#7fa0ff',t,A.staked-.2,CX,1-m)}
  if(m>0){rays(CX,980,t,'#ffd60a',.35*m);for(let i=0;i<26;i++){const q=p(t,A.and+.1+i*.06,.7);if(q<=0)continue;const c=i%7;L('ada',CX-330+c*110+(R(i)-.5)*30,lerp(560,1450-Math.floor(i/7)*92,ei(q)),54,m,AB,(R(i+2)-.5)*.9)}
    const v=eio(p(t,A.and,A.five-A.and+.3));T('$'+(5.5*v).toFixed(1)+'B',420,270,'#ffd60a',m,1+.12*p(t,A.five+.3,.15)*(1-p(t,A.five+.45,.3)));T('MARKET VALUE',590,70,'#fff',p(t,A.five,.3))}
  vignette()}
// C7 dead projects don't look like that
function C7(t){const br=p(t,A.that-.15,.8);bg(t,br>0?AB:GREY);ground(1300,1);
  if(br<=0){const q=eb(p(t,A.deadp-.3,.5));tomb(CX,960,.85*q,'#cfd0da',Math.sin(t*3)*.04);ecg(1450,GREY,t,1,.6,eo(p(t,A.deadp,.7)))}
  else{shards(CX,960,br,'#cfd0da');shock(CX,960,br,AB,900);L('ada',CX,960,260*eb(br)*(1+.06*Math.pow(Math.max(0,Math.sin(t*7.5)),6)),1,AB);ecg(1420,SOLC,t,1,.9);flashW(p(t,A.that-.15,.25),'#fff',.6)}
  slam(br>0?'NOT YET':'DEAD?',400,230,br>0?SOLC:'#fff',t,br>0?A.that-.1:A.deadp-.15);
  vignette()}
// C8 works vs used
function C8(t){const w=p(t,A.whether-.2,.3);bg(t,w>0?'#ffd60a':AB);
  if(w<1){x.save();x.globalAlpha=1-w;x.translate(CX,900);const o=eb(p(t,A.so-.2,.5));x.scale(o,o);x.rotate(t*1.4);x.strokeStyle=AB;x.lineWidth=60;gl(AB,34);x.beginPath();x.arc(0,0,230,0,7);x.stroke();for(let i=0;i<10;i++){x.rotate(6.283/10);x.fillStyle=AB;x.fillRect(230,-36,80,72)}x.restore();L('ada',CX,900,140*eb(p(t,A.real-.1,.4)),1-w,AB);
    check(CX,1330,200,SOLC,p(t,A.works-.1,.4)*(1-w));slam('DOES IT WORK?',410,160,'#fff',t,A.real-.1,CX,1-w)}
  if(w>0){for(let i=0;i<35;i++){const c=i%7,r=Math.floor(i/7);const px=CX-390+c*130,py=700+r*150;const o=eb(p(t,A.whether-.15+R(i)*.5,.35));const lit=i==3||i==16||i==30;ic('user',px,py+Math.sin(t*2+i)*5,95*o,lit?AB:'#4a4a58',w)}
    const s=(t*.9)%1;ring(CX,1000,s*560,0,1,'#ffd60a',8,(1-s)*w,24);L('ada',CX,1000,125*eb(p(t,A.whether,.4)),w,AB);
    slam('WILL ANYONE USE IT?',410,130,'#ffd60a',t,A.whether-.05)}
  vignette()}
// C9 vote
function C9(t){versus(t,{l:A.sleep,r:A.ghost-.1,com:A.tell},AB,GREY,'GIANT','GHOST',
  (cx,cy,tt)=>{L('ada',cx,cy,150*(1+.06*Math.sin(tt*3)),1,AB);for(let i=0;i<3;i++){const u=(tt*.6+i/3)%1;T('Z',cy-110-u*190,60+u*60,'#7fa0ff',Math.sin(u*Math.PI),1,.2,cx+100+u*80)}},
  (cx,cy,tt)=>{const b=Math.sin(tt*3)*20;x.save();x.translate(cx,cy+b);gl('#ffffff',36);x.fillStyle='rgba(225,228,240,.92)';x.beginPath();x.moveTo(-130,150);x.lineTo(-130,-30);x.arc(0,-30,130,Math.PI,0);x.lineTo(130,150);for(let i=1;i<=4;i++){x.quadraticCurveTo(130-i*65+32,100+Math.sin(tt*8+i)*14,130-i*65,150)}x.closePath();x.fill();x.restore();L('ada',cx,cy+30+b,60,1,AB);dot(cx-45,cy-55+b,17,'#17171d',1,0);dot(cx+45,cy-55+b,17,'#17171d',1,0)});
  slam('CARDANO IS...',380,140,'#fff',t,A.sleep-.2)}
const TRK={1:'zoom',2:'whip',3:'push',4:'zoom',5:'whip',6:'flash',7:'zoom',8:'push'};
const SCN=[[0,A.down-.3,C1],[A.down-.3,A.comp-.25,C2],[A.comp-.25,A.nine-.3,C3],[A.nine-.3,A.but-.25,C4],[A.but-.25,A.more-.3,C5],[A.more-.3,A.deadp-.3,C6],[A.deadp-.3,A.so-.2,C7],[A.so-.2,A.sleep-.3,C8],[A.sleep-.3,99,C9]];
const LOGOS=['ada','sol'];
