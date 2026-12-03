const A={xrp:at('xrp'),army:at('army'),hate:at('hate'),vid:at('video'),yes:at('yes'),price:at('price'),down1:at('down'),but:at('but'),mkt:at('market'),every:at('everything'),down2:at('down',2),thats:at('thats'),prob:at('problem'),theprob:at('problem',2),coin:at('coin'),itself:at('itself'),
all:at('all'),hun:at('hundred'),bil:at('billion'),created:at('created'),dayone:at('one',2),nom:at('mining'),nos:at('staking'),just:at('just'),printed:at('printed'),rip:at('ripple'),holds:at('holds'),thirty:at('thirty'),unl:at('unlocks'),month:at('month'),
rip2:at('ripple',2),stab:at('stablecoin'),sofor:at('so'),pay:at('payments'),why:at('why'),need:at('need'),and1:at('and',2),real:at('real'),crypto:at('crypto'),built:at('built'),banks:at('banks'),rip3:at('ripple',3),became:at('became'),us:at('us'),trust:at('trust'),bank:at('bank'),
love:at('love'),but3:at('but',2),never:at('never'),touch:at('touch'),and4:at('and',4),net:at('network'),val:at('validator'),list:at('list'),from:at('from'),found:at('foundation'),decent:at('decentralized'),yeah:at('yeah'),sure:at('sure'),great:at('great'),comp:at('company'),but4:at('but',3),great2:at('great',2),coin2:at('coin',2),
bull:at('bull'),bear:at('bear',2),fight:at('fight'),comm:at('comments'),end:WD[WD.length-1][0]+2};
const B1=A.yes-.15,B2=A.thats-.2,B3=A.all-.2,B4=A.rip-.22,B5=A.rip2-.22,B6=A.and1-.15,B7=A.love-.65,B8=A.and4-.15,B9=A.great-.22,B10=A.bull-.2;
const SHK=[[.2,26],[A.hate,40],[A.vid,24],[A.down2,30],[A.theprob,18],[A.itself,36],[A.hun,20],[A.bil,30],[A.nom,22],[A.nos,22],[A.printed,38],[A.thirty,20],[A.unl+.3,30],[A.month,16],[A.need,30],[A.became,26],[A.bank,34],[A.touch,26],[A.decent,22],[A.sure,26],[A.coin2,24],[A.bull,24],[A.bear,30],[A.fight,40]];
const XB_='#23d3ff',BC='#f7931a';
function face(cx,cy,s,mood,col='#fff'){x.save();x.translate(cx,cy);x.scale(s/100,s/100);for(const m of[-1,1]){circ(m*34,-8,18,'#fff');circ(m*30,-4,9,'#111');if(mood==='angry')line(m*10,-30,m*62,-52,'#ff3b4e',13);if(mood==='love'){heart(m*34,-8,52,'#ff4fa0',1)}}
  x.strokeStyle=mood==='angry'?'#ff3b4e':'#111';x.lineWidth=10;x.lineCap='round';x.beginPath();if(mood==='angry')x.arc(0,66,28,Math.PI*1.15,Math.PI*1.85);else x.arc(0,28,28,.15*Math.PI,.85*Math.PI);x.stroke();x.restore()}
// ---- E0 XRP army charges, tomatoes hit the lens
function soldier(cx,cy,r,t,i){const hop=Math.abs(Math.sin(t*11+i*1.7))*r*.35;for(const m of[-1,1])line(cx+m*r*.35,cy+r*.7-hop,cx+m*r*.45,cy+r*1.45-hop*(m>0?1.6:.4),'#9aa6bd',r*.16);
  coin3('xrp',cx,cy-hop,r,Math.sin(t*5+i)*.2,XC_);x.save();x.translate(cx,cy-hop-r*.72);gl('#6b8f4e',14);x.fillStyle='#4f6b39';x.beginPath();x.arc(0,0,r*.78,Math.PI,0);x.fill();x.fillRect(-r*.95,-r*.06,r*1.9,r*.16);x.restore();
  for(const m of[-1,1])line(cx+m*r*.15,cy-hop-r*.36,cx+m*r*.6,cy-hop-r*.52,'#ff3b4e',r*.11);
  if(i%3===0){line(cx+r*.9,cy-hop+r*.6,cx+r*.9,cy-hop-r*1.7,'#d8d8e0',r*.1);poly([[cx+r*.9,cy-hop-r*1.7],[cx+r*2.1,cy-hop-r*1.5+Math.sin(t*14+i)*r*.2],[cx+r*.9,cy-hop-r*1.0]],NO)}}
function splat(cx,cy,r,seed,u){if(u<0)return;const s=eo(cl(u*7));x.save();x.translate(cx,cy+ei(cl(u/2.6))*90);x.fillStyle='#d8162c';gl('#ff3b4e',20);x.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,q=r*s*(.72+R(i%40+seed)*.35+(i%5===0?.45*R(i+seed+9):0));i?x.lineTo(Math.cos(a)*q,Math.sin(a)*q):x.moveTo(q,0)}x.fill();x.shadowBlur=0;for(let i=0;i<5;i++){const px=(R(seed+i)-.5)*r*1.4,len=r*(.5+R(seed+i+3))*cl(u*1.4);rr(px,r*.3,18,len,9,'#c01026');circ(px+9,r*.3+len,14,'#c01026')}for(let i=0;i<14;i++){const a=R(seed+i+20)*TAU,d=r*(1.15+R(seed+i)*.8)*s;circ(Math.cos(a)*d,Math.sin(a)*d,6+R(i+seed)*14,'#d8162c')}x.fillStyle='rgba(255,255,255,.3)';x.beginPath();x.ellipse(-r*.3,-r*.35,r*.2*s,r*.12*s,-.6,0,TAU);x.fill();for(let i=0;i<6;i++)circ((R(i+seed+40)-.5)*r*.9,(R(i+seed+50)-.5)*r*.9,7,'#ffd27a');x.restore()}
function tomato(cx,cy,r,rot){x.save();x.translate(cx,cy);x.rotate(rot);const g=x.createRadialGradient(-r*.3,-r*.3,r*.1,0,0,r);g.addColorStop(0,'#ff9a9a');g.addColorStop(.3,'#ff2a3a');g.addColorStop(1,'#a00418');circ(0,0,r,g,null,0,20);for(let i=0;i<5;i++){x.rotate(TAU/5);poly([[0,-r*.55],[r*.16,-r*1.15],[-r*.16,-r*1.15]],'#27a85a')}x.restore()}
function E0(t){bg(t,NO);rays(CX,620,t*.5,NO,.5,18);
  const rows=[[620,5,52],[800,5,68],[1020,4,90],[1290,3,128]];
  rows.forEach(([yy,n,r],j)=>{const come=eo(p(t,-.2+j*.04,.9));for(let i=0;i<n;i++){const sp=n===3?340:n===4?260:215;const px=CX+(i-(n-1)/2)*sp+(j%2?30:-10);soldier(px,yy+(1-come)*(-260)+Math.sin(t*2+i)*8+t*22*j*.5,r*lerp(.45,1,come),t,i+j*7)}});
  slam('XRP ARMY',330,230,'#fff',t,-.1);
  const T_=[[.32,800,640,135],[A.hate,300,780,160],[A.hate+.28,830,1230,140],[A.vid,640,640,175],[A.vid+.25,230,1400,120]];
  T_.forEach(([h,px,py,r],i)=>{const q=p(t,h-.3,.3);if(q<=0)return;if(q<1){const sx=i%2?1250:-170,sy=1900;tomato(lerp(sx,px,q),lerp(sy,py,q)-Math.sin(Math.PI*q)*330,lerp(45,r*.8,q),q*9)}else{splat(px,py,r,i*31+3,t-h);flashW(p(t,h,.2),'#ff3b4e',.4)}});
  flashW(p(t,-.05,.35),'#fff',.45);vignette()}
// ---- E1 everything rides the rollercoaster down
function trackY(X){const u=(X+200)/1480;return 560+ei(cl((u-.18)/.7))*860+Math.sin(u*10)*70*(1-u*.4)}
function E1(t){const bm=p(t,A.mkt-.1,.5),ev=p(t,A.down2,.6);bg(t,NO);
  for(let X=-160;X<=1240;X+=100){line(X,trackY(X),X,2100,'#3a2f3c',10);line(X,trackY(X)+130,X+100,trackY(X+100)+290,'#2c2430',6);line(X+100,trackY(X+100)+130,X,trackY(X)+290,'#2c2430',6)}
  for(const[o,w,c]of[[0,16,'#ff5a6b'],[46,10,'#8e2f3a']]){x.save();x.strokeStyle=c;x.lineWidth=w;gl(c,18);x.beginPath();for(let X=-200;X<=1280;X+=20)X>-200?x.lineTo(X,trackY(X)+o):x.moveTo(X,trackY(X)+o);x.stroke();x.restore()}
  const ride=p(t,B1,B2-B1+.2);const head=lerp(520,1230,eio(ride)*.55+ei(ride)*.45);
  ['xrp','sol','eth','btc'].forEach((k,i)=>{const X=head-i*175;const y=trackY(X),ang=Math.atan2(trackY(X+12)-trackY(X-12),24);x.save();x.translate(X,y);x.rotate(ang);rr(-76,-76,152,70,22,['#2b303c','#4a3b7a','#33407a','#7a4a10'][i],'#fff',5,18);for(const m of[-1,1])circ(m*46,0,20,'#111','#ddd',6);L(k,0,-118+Math.sin(t*18+i)*5,64,1,k==='btc'?BC:'#fff');x.restore()});
  if(t<A.mkt-.15){slam('PRICE DOWN',350,170,NO,t,A.price-.1)}else if(t<A.every-.1){slam('BEAR MARKET',350,175,'#fff',t,A.mkt-.12)}else{slam('EVERYTHING',350,200,NO,t,A.every-.08);for(let i=0;i<14;i++){const u=(t*(1+R(i)*.7)+R(i+3))%1;const px=R(i+8)*1100-10,py=lerp(-200,2000,u);poly([[px-26,py],[px+26,py],[px,py+48]],NO,null,0,16);rr(px-9,py-60,18,60,4,NO)}}
  bearHead(900,640+(1-eb(bm))*-900+Math.sin(t*5)*14,150,t,bm,1);
  shock(CX,1100,ev,NO,800);vignette()}
// ---- E2 not the market: x-ray scan of the coin itself
function magni(cx,cy,r,rot){x.save();x.translate(cx,cy);x.rotate(rot);rr(-30,r-10,60,250,26,'#6b4a2a','#caa36a',7,18);circ(0,0,r,null,'#d9dfec',30,26);x.strokeStyle='rgba(255,255,255,.7)';x.lineWidth=12;x.beginPath();x.arc(0,0,r-38,Math.PI*1.08,Math.PI*1.38);x.stroke();x.restore()}
function E2(t){const it=p(t,A.itself,.5);bg(t,it>0?NO:'#4da2ff');
  x.save();x.strokeStyle='rgba(120,190,255,.18)';x.lineWidth=3;for(let i=-3;i<16;i++){line(i*100,-300,i*100,2200,'#4da2ff',2,.18);line(-200,i*130+((t*60)%130),1280,i*130+((t*60)%130),'#4da2ff',2,.18)}x.restore();
  const zoom=1+.55*eio(p(t,A.theprob,A.itself-A.theprob));const cy=950;
  coin3('xrp',CX,cy,200*eb(p(t,B2,.5))*zoom,t<A.theprob?Math.sin(t*3)*.9:Math.sin(t*2)*.12,XC_);
  const go=eio(p(t,A.theprob-.25,.7));const mx=lerp(CX+Math.cos(t*4.6)*330,CX,go),my=lerp(cy+Math.sin(t*4.6)*250,cy,go);
  if(it<=0)magni(mx,my,lerp(170,300,go),-.7+Math.sin(t*2)*.1);
  if(t>A.theprob&&it<=0){const yy=cy-300+((t*.9)%1)*600;line(CX-320,yy,CX+320,yy,NO,8,.9)}
  if(t<A.theprob-.2){slam('NOT THE MARKET',350,150,'#fff',t,A.thats-.1);nope(870,640,60,p(t,A.thats+.2,.4))}
  else if(it<=0)slam('THE PROBLEM',350,170,YL,t,A.theprob-.15);
  else{cracks(CX,cy,p(t,A.itself,.35),NO,640);shock(CX,cy,it,'#fff',900);burst(CX,cy,p(t,A.itself,.9),NO,40,760,18);stampTxt('THE COIN',1500,NO,p(t,A.itself,.4),-.08);slam('ITSELF',350,260,NO,t,A.itself-.05)}
  flashW(p(t,A.itself,.35),'#fff',.7);vignette()}
// ---- E3 printing press: 100 billion
function roller(cx,cy,r,rot){circ(cx,cy,r,'#3a3f4f','#aab2c8',8,16);for(let i=0;i<6;i++)line(cx,cy,cx+Math.cos(rot+i*TAU/6)*r*.82,cy+Math.sin(rot+i*TAU/6)*r*.82,'#7a8298',12);circ(cx,cy,r*.22,'#121214','#aab2c8',6)}
function E3(t){const pr=p(t,A.printed,.5);bg(t,pr>0?NO:'#8d8d9c');
  const inq=eb(p(t,B3,.6));x.save();x.translate(0,(1-inq)*-900);
  const speed=t<A.all?3:9;const sh=Math.sin(t*46)*5;
  rr(120+sh,620,840,300,40,'#20222d','#6b7390',8,24);roller(300+sh,770,105,t*speed);roller(780+sh,770,105,-t*speed);roller(540+sh,770,84,t*speed*1.4);rr(200+sh,900,680,60,16,'#0b0b10','#aab2c8',5);
  for(let i=0;i<3;i++){const u=(t*1.3+i/3)%1;circ(180+i*20,600-u*170,18+u*44,`rgba(200,200,215,${.3*(1-u)})`);circ(900-i*20,600-u*150,16+u*40,`rgba(200,200,215,${.3*(1-u)})`)}x.restore();
  // coins pour out and pile up
  const flow=p(t,A.hun-.25,.3);for(let i=0;i<70;i++){const u=(t*1.15+R(i))%1;const px=CX+(R(i+3)-.5)*620+(R(i+5)-.5)*260*u,py=950+ei(u)*760;coin3('xrp',px,py,34+R(i+9)*16,t*6+i,XC_,flow*(1-p(u,.88,.12)))}
  const pile=eio(p(t,A.hun,A.printed-A.hun));for(let j=0;j<5;j++)for(let i=0;i<11-j*2;i++){const k=(j*11+i)/55;if(k<pile)coin3('xrp',CX+(i-(10-j*2)/2)*100,1780-j*70+Math.sin(t*9+i+j)*3,56,Math.sin(i*3+j)*.5,XC_)}
  const v=Math.round(eio(p(t,A.all,A.bil-A.all+.2))*100);chroma(v>=100?'100,000,000,000':(v?(v*1e9).toLocaleString('en-US'):'0'),420,v>=100?170:160,v>=100?YL:'#fff',cl(p(t,A.all-.2,.2)),1+.12*Math.sin(Math.PI*p(t,A.bil,.45)),(v<100?7:0));
  if(t>A.dayone-.25&&t<A.nom-.15)badge('DAY ONE',CX,1150,YL,t,A.dayone-.2,1);
  for(const[w,tx,nm,ico]of[[A.nom,280,'MINING','pick'],[A.nos,800,'STAKING','lock']]){const q=eb(p(t,w-.2,.4));if(q<=0||t>A.printed-.1)continue;x.save();x.translate(tx,1180);x.scale(q,q);circ(0,0,150,'#17171d','#fff',8,24);
    if(ico==='pick'){line(-55,65,45,-45,'#c8a165',24);x.strokeStyle='#d9dfec';x.lineWidth=26;x.lineCap='round';x.beginPath();x.arc(-5,5,95,-1.65,.05);x.stroke()}else{rr(-62,-10,124,92,16,'#d9dfec');x.strokeStyle='#d9dfec';x.lineWidth=20;x.beginPath();x.arc(0,-14,42,Math.PI,0);x.stroke();circ(0,34,15,'#17171d')}
    nope(0,0,105,p(t,w+.05,.3));x.restore();T('NO '+nm,1400,90,NO,cl(q),1,0,tx)}
  if(pr>0){stampTxt('PRINTED',1220,NO,p(t,A.printed,.35),-.14);shock(CX,1220,pr,'#fff',900);burst(CX,1220,p(t,A.printed,.9),NO,40,700,20)}
  flashW(p(t,A.printed,.3),'#fff',.35);vignette()}
// ---- E4 the dam: 30B held back, 1B released every month
function E4(t){const open=eio(p(t,A.unl,.55));bg(t,open>0?NO:'#9aa6bd');
  const lvl=700+eio(p(t,A.unl+.2,B5-A.unl))*170;
  // reservoir behind the wall
  water(t,lvl,22,'#6c7790',1,1,1.4);water(t,lvl+36,18,'#8e99b3',.95,2,1.1);
  for(let i=0;i<26;i++){const px=(R(i)*1200-60+t*18*(i%2?1:-1)+2400)%1200-60;coin3('xrp',px,lvl+60+R(i+3)*190+Math.sin(t*3+i)*12,34+R(i+5)*18,Math.sin(t*2+i)*.8,XC_)}
  // wall + gate
  rr(-200,1040,1480,1300,0,'#14151d','#4a5068',8);for(let j=0;j<7;j++)for(let i=-1;i<8;i++)line(i*180+(j%2)*90,1040+j*110,i*180+(j%2)*90,1040+(j+1)*110,'#2a2e3d',5),line(-200,1040+j*110,1280,1040+j*110,'#2a2e3d',5);
  rr(380,1040,320,430,0,'#05050a');
  if(open>0){const b=[];for(let i=0;i<46;i++){const u=(t*1.25+R(i))%1;b.push([540+(R(i+4)-.5)*(190+u*560),1090+ei(u)*880,(44+R(i+7)*24)*(1-u*.3)*open])}for(let i=0;i<8;i++)b.push([420+i*34,1070+Math.sin(t*9+i)*12,56*open]);for(let i=0;i<12;i++)b.push([i*130-170,2010+Math.sin(t*5+i)*30,170*open]);liquidDraw(b,[168,180,206],1,'#dfe6ff');for(let i=0;i<16;i++){const u=(t*1.2+R(i+30))%1;coin3('xrp',540+(R(i+31)-.5)*(160+u*560),1100+ei(u)*860,40,t*7+i,XC_,open)}}
  rr(366,1040-open*230,348,430,18,'#8b3a1a','#ffb27a',8,18);for(let i=0;i<4;i++)line(380,1100+i*100-open*230,700,1100+i*100-open*230,'#5c2410',12);
  gearW(250,1090,80,open*9,'#a7aec4');gearW(830,1090,80,-open*9,'#a7aec4');
  if(t<A.unl-.15){const v=Math.round(eio(p(t,A.holds-.2,A.thirty-A.holds+.3))*30);slam('RIPPLE HOLDS',300,125,'#fff',t,A.rip-.1);if(t>A.holds-.2)chroma(v+'B+',500,290,YL,1,1+.18*Math.sin(Math.PI*p(t,A.thirty,.4)),(30-v)*.3)}
  else{const m=['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];const idx=Math.floor((t-A.unl)*(t>A.month-.6?9:3.2));const fl=((t-A.unl)*(t>A.month-.6?9:3.2))%1;
    x.save();x.translate(540,430);const sc=eb(p(t,A.unl-.1,.4));x.scale(sc,sc*(1-.35*Math.sin(Math.PI*cl(fl*3))));rr(-170,-130,340,260,24,'#f4f5fa',null,0,30);rr(-170,-130,340,80,24,NO);x.fillStyle='#16161d';x.font='130px Anton';x.textAlign='center';x.textBaseline='middle';x.fillText(m[((idx%12)+12)%12],0,45);x.restore();
    chroma('1B / MONTH',665,125,NO,p(t,A.month-.7,.2),1+.1*Math.sin(Math.PI*p(t,A.month,.4)),3)}
  vignette()}
// ---- E5 stablecoin kicks XRP off the bridge
function stable(cx,cy,r,t,rot){x.save();x.translate(cx,cy);x.rotate(rot);const g=x.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r);g.addColorStop(0,'#bfe0ff');g.addColorStop(.35,'#3b82f6');g.addColorStop(1,'#1747a6');circ(0,0,r,g,'#dbeafe',10,34);circ(0,0,r*.76,null,'#dbeafe',5);x.fillStyle='#fff';x.font=`${r*1.15}px Anton`;x.textAlign='center';x.textBaseline='middle';x.fillText('$',0,r*.06);x.restore()}
function E5(t){const kick=A.need-.25;const hit=p(t,kick,.5);bg(t,'#3b82f6');
  const deck=1120;
  water(t,1560,26,'#10346e',.95,2,.9);
  // two banks + bridge arc
  for(const[bx,m]of[[60,1],[1020,-1]]){rr(bx-170,deck,340,900,12,'#1b1d28','#5a6075',6);ic('bank',bx,deck-85-(1-eb(p(t,B5,.5)))*600,170,'#fff')}
  const build=eo(p(t,B5+.05,.8));x.save();x.beginPath();x.rect(0,0,230+build*620,2400);x.clip();rr(200,deck,680,40,10,'#c9a227',YL,5,18);x.strokeStyle='#c9a227';x.lineWidth=16;x.beginPath();x.moveTo(230,deck+330);x.quadraticCurveTo(540,deck-40,850,deck+330);x.stroke();for(let i=1;i<8;i++){const X=230+i*77;line(X,deck+30,X,deck+40+Math.pow((X-540)/310,2)*180,'#c9a227',8)}x.restore();
  const walk=eio(p(t,A.stab,A.why-A.stab));
  const fall=p(t,kick,.75);const xx=lerp(300,560,walk)+(fall>0?fall*230:0),xy=deck-100+(fall>0?-Math.sin(Math.PI*cl(fall*1.4))*230+ei(fall)*720:-Math.abs(Math.sin(t*8))*26*(walk<1?1:0));
  if(t<kick+.75)coin3('xrp',xx,xy,100,fall>0?0:Math.sin(t*4)*.3,XC_);
  const inx=eio(p(t,A.stab-.1,.7)),charge=ei(p(t,A.why,kick-A.why));const sx=lerp(-200,170,inx)+charge*(xx-190-170)+hit*60;
  stable(sx,deck-115-Math.abs(Math.sin(t*7))*18*(1-charge),115*(1+.2*Math.sin(Math.PI*p(t,kick,.4))),t,(sx/115)*(t<kick?1:0)+wob(t,kick,16,4)*.3);
  const sp=p(t,kick+.72,.8);if(sp>0&&sp<1)for(let i=0;i<34;i++){const a=-Math.PI/2+(R(i)-.5)*2.2,v=300+R(i+2)*600;drop(790+Math.cos(a)*v*sp,1570+Math.sin(a)*v*sp+800*sp*sp,10+R(i+3)*16,'#9fd0ff',1-sp)}
  water(t,1640,22,'#2f7fe0',.8,0);
  if(t<A.pay-.2)slam('OWN STABLECOIN',350,140,'#fff',t,A.stab-.2);
  else if(t<kick){slam('PAYMENTS',350,200,'#3b82f6',t,A.pay-.15);for(let i=0;i<7;i++){const u=(t*1.2+i/7)%1;bill(lerp(100,980,u),640+Math.sin(u*Math.PI)*-120,.8,Math.sin(t*5+i)*.2,Math.sin(u*Math.PI),t*6+i)}}
  else{slam('XRP?',420,330,NO,t,kick);burst(sx+120,deck-110,p(t,kick,.7),YL,30,420,18);shock(sx+120,deck-110,hit,'#fff',650)}
  flashW(p(t,kick,.3),'#fff',.55);vignette()}
// ---- E6 built without banks -> Ripple assembles one
function E6(t){const rp=t>=A.rip3-.2;const done=p(t,A.bank,.5);bg(t,rp?NO:BC);rays(CX,900,t*.4,rp?NO:BC,.25+.4*done,18);
  if(!rp){slam('NO BANKS',350,230,BC,t,A.banks-.35);const br=p(t,A.built+.35,.5);
    for(let i=0;i<6;i++){const a=i/6*TAU+t*.4;for(let k=1;k<5;k++){const d=210+k*72+ei(br)*(500+R(i+k)*500);x.save();x.translate(CX+Math.cos(a)*d,900+Math.sin(a)*d+ei(br)*300*R(k+i));x.rotate(a+(k%2?1.57:0)+br*R(k)*8);x.globalAlpha=1-p(br,.7,.3);x.strokeStyle='#c9cfdd';x.lineWidth=18;gl('#c9cfdd',12);x.beginPath();x.ellipse(0,0,48,26,0,0,TAU);x.stroke();x.restore()}}
    coin3('btc',CX,900,210*eb(p(t,B6,.5))*(1+.15*Math.sin(Math.PI*br)),br*TAU*2,BC);shock(CX,900,br,'#fff',900);
    const q=p(t,A.banks-.15,.5);if(q>0){ic('bank',CX,1480,220*eb(q),'#fff');nope(CX,1480,130,p(t,A.banks+.1,.35))}
    if(t<A.crypto-.05)slam('REAL PROBLEM',1500,140,YL,t,A.real-.1)}
  else{const t0=A.rip3-.2;const part=(i)=>eb(p(t,t0+i*((A.us-t0)/8),.45));
    const g=(q,dy,fn)=>{if(q<=0)return;x.save();x.translate(0,(1-q)*dy);x.globalAlpha=cl(q*2);fn();x.restore()};
    g(part(0),900,()=>{rr(90,1450,900,90,10,'#d9dce6','#fff',5,18);rr(140,1380,800,70,8,'#c3c7d4')});
    for(let i=0;i<5;i++)g(part(1+i),420,()=>{const X=190+i*162;rr(X,850,76,530,14,'#e8eaf2','#fff',4,14);if(part(1+i)>.85)for(let k=1;k<3;k++)line(X+k*25,870,X+k*25,1360,'#b9bdcb',6);rr(X-14,830,104,34,8,'#cfd3df')});
    g(part(6),-110,()=>rr(130,750,820,90,10,'#d9dce6','#fff',5,18));
    g(part(7),-130,()=>{poly([[110,750],[540,520],[970,750]],'#e8eaf2','#fff',7,22);if(part(7)>.6)coin3('xrp',CX,672,64,Math.sin(t*3)*.5,XC_)});
    const neon=t>A.trust-.2&&(Math.floor(t*22)%5!==0||t>A.trust+.2);if(neon){rr(250,1000,580,170,26,'#17080b',NO,10,44);T('RIPPLE BANK',1090,105,'#ff8a96',1,1+.04*Math.sin(t*10),0,CX)}
    if(t<A.us-.15)slam('RIPPLE',330,250,'#fff',t,A.rip3-.1);else{slam('U.S. TRUST BANK',320,135,YL,t,A.us-.1)}
    if(done>0){shock(CX,950,done,'#fff',900);confetti(t,A.bank,CX,1500,80)}}
  flashW(p(t,A.rip3-.2,.3),'#fff',.6);vignette()}
// ---- E7 banks love Ripple, keep XRP away
function bankGuy(cx,cy,s,t,mood,i){x.save();x.translate(cx,cy+Math.sin(t*6+i*2)*14);x.scale(s,s);poly([[-110,-60],[0,-135],[110,-60]],'#e8eaf2','#fff',6,20);rr(-96,-60,192,150,10,'#d4d8e4','#fff',5);for(const X of[-70,48])rr(X,-50,22,130,6,'#aab0c2');rr(-120,90,240,30,6,'#e8eaf2');for(const m of[-1,1])line(m*40,120,m*40+Math.sin(t*12+i+m)*14,170,'#e8eaf2',16);face(0,5,95,mood);x.restore()}
function E7(t){const no=t>=A.but3-.1;const tc=p(t,A.touch,.5);bg(t,no?NO:'#ff4fa0');
  const push=eio(p(t,A.never-.1,.5));
  const P_=[[220,720],[860,720],[170,1150],[910,1150],[540,1450]];
  P_.forEach(([px,py],i)=>{const q=eb(p(t,B7+i*.09,.55));if(q<=0)return;const lov=eio(p(t,A.love-.2,.6))*(no?1:1);const ax=lerp(px,CX+(px-CX)*.8,lov*(1-push)),ay=lerp(py,990+(py-990)*.82,lov*(1-push));bankGuy(ax+(1-q)*(px<CX?-700:700),ay,.95,t,push>0?'angry':'love',i);
    if(!no)for(let k=0;k<3;k++){const u=(t*.9+k/3+i*.2)%1;heart(ax+Math.sin(u*9+k)*40,ay-130-u*190,60*(1-u*.4),'#ff4fa0',Math.sin(u*Math.PI)*p(t,A.love-.1,.3))}});
  // centre sign
  const s=eb(p(t,B7+.2,.5));x.save();x.translate(CX,990);x.scale(s,s);rr(-210,-85,420,170,30,'#17171d','#fff',9,30);T('RIPPLE',4,130,'#fff',1,1+.05*Math.sin(t*8)*(no?0:1),0,0);x.restore();
  // XRP tries to join, bounces off a shield
  if(no){const come=eo(p(t,A.but3-.1,A.touch-A.but3+.1));const back=eb(p(t,A.touch,.6));const xy=lerp(2100,1235,come)+back*300;coin3('xrp',CX+wob(t,A.touch,30,5)*50,xy,95,back*TAU*2+Math.sin(t*5)*.3,XC_);
    if(push>0){x.save();x.globalAlpha=push;ring(CX,990,265+wob(t,A.touch,26,6)*26,0,1,'#8fd8ff',14,1,44);circ(CX,990,265,'rgba(143,216,255,.13)');x.restore()}
    if(tc>0){shock(CX,1255,tc,'#8fd8ff',560);burst(CX,1255,p(t,A.touch,.8),'#8fd8ff',30,420,16)}}
  if(t<A.never-.2)slam('BANKS LOVE RIPPLE',350,135,'#fff',t,A.love-.2);else slam('NOT XRP',380,230,NO,t,A.never-.15);
  vignette()}
// ---- E8 puppet strings from one list
function E8(t){const sure=p(t,A.sure,.6);const dq=t>=A.decent-.1;bg(t,dq?NO:XB_);
  const inq=eb(p(t,A.list-.35,.6));const ly=lerp(-500,560,inq),sw=Math.sin(t*2.3)*(dq?55:25);
  const grid=[];for(let j=0;j<3;j++)for(let i=0;i<5-(j%2);i++)grid.push([150+i*195+(j%2)*97,1180+j*210]);
  const own=eio(p(t,A.from-.2,.8));
  grid.forEach(([px,py],i)=>{const q=eb(p(t,B8+i*.035,.45));if(q<=0)return;const dance=own*Math.sin(t*6+(dq?0:i))*46;const bow=eio(p(t,A.yeah,.5))*(i%1===0?60:0);const nx=px+sw*own*.8,ny=py+dance+bow+(1-q)*900+Math.sin(t*3+i)*8;
    if(own<1)for(const k of[i+1,i+5]){if(grid[k])line(nx,ny,grid[k][0],grid[k][1],XB_,4,.5*(1-own)*q)}
    if(inq>0&&own>0){line(CX+sw+(i%5-2)*55,ly+150,nx,lerp(ly+150,ny-44,eo(cl(own*1.4-i*.02))),'#ffd2d8',4,.9)}
    circ(nx,ny,52,own>.5?'#3a1018':'#0e2a3a',own>.5?NO:XB_,8,26);const up=t>A.sure-.1;for(const m of[-1,1]){circ(nx+m*17,ny-8,11,'#fff');circ(nx+m*17+(up?0:Math.sin(t*3+i)*4),ny-8+(up?-7*eo(p(t,A.sure-.1,.25)):0),5,'#111')}line(nx-16,ny+22,nx+16,ny+22,'#fff',6)});
  // the clipboard + hand holding it
  x.save();x.translate(CX+sw,ly);x.rotate(sw*.0016);rr(-170,-190,340,370,26,'#c8a165','#ffe0a8',7,30);rr(-140,-150,280,305,12,'#f4f5fa');rr(-70,-225,140,70,18,'#7a8298','#fff',5);
  for(let i=0;i<5;i++){const q=eo(p(t,A.list-.1+i*.14,.3));const Y=-105+i*58;circ(-100,Y,17,q>0?OK:'#c9cdda');if(q>0)check(-100,Y,24,'#fff',q);rr(-65,Y-11,(i%2?150:185)*q,22,10,'#6b7186')}x.restore();
  coin3('xrp',CX+sw,ly+130,48,Math.sin(t*3)*.5,XC_,inq);
  if(t<A.val-.2){slam('THE NETWORK',320,160,XB_,t,A.net-.2)}else if(!dq){slam("RIPPLE'S LIST",250,140,'#fff',t,A.from-.2)}
  else if(t<A.yeah-.1)slam('DECENTRALIZED?',250,140,'#fff',t,A.decent-.08);
  else{stampTxt('SURE.',1520,YL,p(t,A.sure,.35),-.12);slam('YEAH...',260,190,YL,t,A.yeah-.05);shock(CX,1520,sure,YL,700)}
  vignette()}
// ---- E9 great company vs great coin: the scale
function E9(t){const q2=p(t,A.great2-.2,.5);bg(t,q2>0?NO:OK);rays(CX,700,t*.3,q2>0?NO:OK,.25,14);
  const tilt=(eio(p(t,A.comp-.35,.7))*-.24)+eio(p(t,A.but4,.4))*.24+eio(p(t,A.great2,.8))*.27+wob(t,A.comp+.35,12,3)*.05+wob(t,A.coin2,12,3)*.07+Math.sin(t*4)*.008;
  const py=800,inq=eb(p(t,B9,.55));rr(CX-26,py,52,720,12,'#c9a227',YL,5,18);poly([[CX-220,1600],[CX+220,1600],[CX+70,1510],[CX-70,1510]],'#c9a227',YL,5,18);
  for(const m of[-1,1]){const ex=CX+m*340*Math.cos(tilt),ey=py+m*340*Math.sin(tilt);line(CX,py,ex,ey,YL,22);const dy=ey+300;line(ex,ey,ex-140,dy,'#e8d58a',6);line(ex,ey,ex+140,dy,'#e8d58a',6);rr(ex-170,dy,340,38,19,'#c9a227',YL,5,18);
    if(m<0){x.save();x.translate(ex,dy);x.scale(inq,inq);building(-110,0,220,250,OK,t,4);poly([[-125,-250],[0,-320],[125,-250]],'#12331f',OK,5,18);T('RIPPLE',-190,66,'#fff',1,1,0,0);x.restore();check(ex,dy-420,150,OK,p(t,A.comp+.05,.4))}
    else{coin3('xrp',ex,dy-115,115*inq,Math.sin(t*3.4)*.6,XC_);if(q2>0)T('?',dy-400+Math.sin(t*7)*18,300,NO,cl(q2*2),eb(q2),wob(t,A.coin2,14,3)*.3+.06,ex)}}
  circ(CX,py,40,YL,'#fff',6,24);
  if(t<A.but4-.05)slam('GREAT COMPANY',330,155,OK,t,A.great-.12);else slam('GREAT COIN?',330,180,NO,t,A.great2-.2);
  if(t>A.coin2){shock(CX,900,p(t,A.coin2,.7),'#fff',800)}
  vignette()}
// ---- E10 bull and bear collide
function E10(t){const clash=A.fight+.12;const c=p(t,clash,.6);bg(t,'#8a8a96');tintSplit(p(t,B10,.4));
  const inq=eb(p(t,B10,.55));const bq=Math.sin(Math.PI*p(t,A.bull,.5)),rq=Math.sin(Math.PI*p(t,A.bear,.5));
  const back=eio(p(t,A.fight-.55,.45)),dash=ei(p(t,A.fight-.1,.22)),rec=eo(p(t,clash,.45));
  const off=lerp(900,330,inq)+back*80-dash*(80+250)+rec*(200)+(t>clash+.6?Math.sin((t-clash)*5)*40:0);
  const y=960+Math.sin(t*9)*10;
  for(const m of[-1,1])for(let i=0;i<9;i++){const u=(t*2.4+i/9)%1;circ(CX+m*(off+60+u*260),y+200+R(i)*50-u*70,12+u*40,`rgba(205,205,220,${.28*(1-u)})`)}
  coin3('xrp',CX,1260-Math.sin(Math.PI*c)*260+Math.sin(t*3)*14,115,c*TAU*2+Math.sin(t*3)*.4,XC_);
  bullHead(CX-off,y,200*(1+.2*bq),t,1,1);bearHead(CX+off,y,190*(1+.2*rq),t,1,1);
  if(c>0){shock(CX,y,c,'#fff',900);shock(CX,y,p(t,clash+.12,.6),YL,700);burst(CX,y,p(t,clash,1),YL,46,760,20);rays(CX,y,t*3,'#ffffff',(1-p(t,clash,.8))*.9,16);flashW(p(t,clash,.3),'#fff',.8)}
  slam('BULL?',470,230,OK,t,A.bull-.12,300);slam('BEAR?',470,230,NO,t,A.bear-.12,780);
  if(t>A.fight-.05){for(let i=0;i<10;i++){const st=clash+i*.2,q=p(t,st,1.5);if(q<=0||q>=1)continue;const side=i%2?1:-1;bubbleTxt(side<0?['100X','MOON','HODL','$10','LFG'][i>>1]:['SCAM','DEAD','SELL','NGMI','EXIT'][i>>1],CX+side*(190+R(i)*170),lerp(1800,1300,eo(q)),side<0?OK:NO,Math.sin(q*Math.PI)*1.3,1.1)}}
  if(t>A.fight-.15)commentBox(t,A.fight-.1,1520);
  vignette()}
const TRK={1:'whip',2:'zoom',3:'drop',4:'flash',5:'push',6:'soft',7:'whip',8:'zoom',9:'drop',10:'spin'};
const SCN=[[0,B1,E0],[B1,B2,E1],[B2,B3,E2],[B3,B4,E3],[B4,B5,E4],[B5,B6,E5],[B6,B7,E6],[B7,B8,E7],[B8,B9,E8],[B9,B10,E9],[B10,99,E10]];
const LOGOS=['xrp','btc','eth','sol'];
