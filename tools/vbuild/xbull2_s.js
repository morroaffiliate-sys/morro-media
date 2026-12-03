const A={down:at('down'),sev:at('seventy'),and:at('and'),exact:at('exactly'),watch:at('watching'),the:at('the'),war:at('war'),sec:at('sec'),over:at('over'),thisy:at('this'),reg:at('regulators'),dig:at('digital'),com:at('commodity'),
wall:at('wall'),seven:at('seven'),etfs:at('etfs'),almost:at('almost'),bil:at('billion'),br:at('blackrock'),filed:at('filed'),gold:at('goldman'),big:at('biggest'),hold:at('holder'),rip:at('ripple'),raised:at('raised'),cit:at('citadel'),fort:at('fortress'),
stab:at('stablecoin'),passed:at('passed'),two2:at('two',2),every:at('every'),hated:at('hated'),cheap:at('cheap'),and3:at('and',5),most:at('most'),make:at('make'),come:at('comebacks'),so:at('so'),bull:at('bull'),bear2:at('bear',2),tell:at('tell'),comm:at('comments'),end:WD[WD.length-1][0]+2};
const B1=A.and-.15,B2=A.the-.2,B3=A.thisy-.15,B4=A.wall-.2,B5=A.seven-.2,B6=A.br-.32,B7=A.gold-.22,B8=A.rip-.25,B9=A.stab-.6,B10=A.every-.2,B11=A.and3-.12,B12=A.so-.15;
const SHK=[[.2,40],[.75,30],[A.sev,34],[A.war,20],[A.sec,18],[A.over,46],[A.com,40],[A.wall,22],[A.bil,24],[A.br,20],[A.hold,34],[A.cit,20],[A.fort,20],[A.two2,34],[A.cheap,18],[A.make+.1,46],[A.come,30],[A.bull,20],[A.bear2,22]];
const XB_='#23d3ff';
function pane(py,t,t0,seed){const u=t-t0;if(u<0){x.save();rr(30,py-22,1020,44,10,'rgba(160,220,255,.16)','rgba(210,240,255,.85)',4,20);x.globalAlpha=.5;poly([[150,py-20],[240,py-20],[200,py+20],[110,py+20]],'#fff');x.restore();return}
  if(u>1.4)return;for(let i=0;i<26;i++){const px=40+i*40,vx=(px-CX)*(1.1+R(i+seed)),vy=-250+R(i+seed+3)*700;x.save();x.globalAlpha=1-p(u,.7,.7);x.translate(px+vx*u,py+vy*u+1500*u*u);x.rotate(u*(R(i+seed+5)-.5)*14);const s=18+R(i+seed+9)*34;poly([[-s,-s*.4],[s*.8,-s*.7],[s*.2,s]],'rgba(170,225,255,.4)','#e5f7ff',3,10);x.restore()}}
// ---- N0 hook: coin crashes through glass floors
function N0(t){const sv=p(t,A.sev,.5);bg(t,NO);
  for(let i=0;i<40;i++){const u=((R(i)+t*(.5+R(i+2)))%1);const yy=lerp(2300,-350,u),xx=R(i+4)*1200-60;x.save();x.globalAlpha=.13+.25*R(i+6);x.fillStyle=NO;x.fillRect(xx,yy,12+R(i+8)*18,60+R(i+9)*150);x.restore()}
  const H1=.2,H2=.75,H3=A.sev;
  pane(700,t,H1,1);pane(1050,t,H2,30);pane(1400,t,H3,60);
  const ks=[[-.15,420],[H1,640],[H1+.18,760],[H2,990],[H2+.2,1100],[H3,1340],[H3+.45,1620],[B1,1650]];let cy=ks[0][1];for(let i=0;i<ks.length-1;i++){const[a0,y0]=ks[i],[a1,y1]=ks[i+1];if(t>=a0)cy=lerp(y0,y1,i%2===0?ei(p(t,a0,a1-a0)):eo(p(t,a0,a1-a0)))}
  const zoom=lerp(2.4,1,eo(p(t,-.15,.4)));
  for(let i=1;i<7;i++)circ(CX,cy-i*75,170-i*20,hexa(NO,.16*(1-i/7)));
  coin3('xrp',CX+Math.sin(t*6)*14,cy,200*zoom,t*5*(1-sv)+Math.sin(t*3)*.25,XC_);
  for(const[h,py]of[[H1,700],[H2,1050],[H3,1400]]){shock(CX,py,p(t,h,.55),'#fff',700);flashW(p(t,h,.22),'#fff',.35)}
  const v=Math.round(70*cl((p(t,H1,.35)*.25+p(t,H2,.35)*.3+p(t,H3-.25,.35)*.45)));
  if(v>0)chroma(`-${v}%`,t<A.sev?460:480,330+60*Math.sin(Math.PI*sv),NO,1,1+.05*Math.sin(t*14),10+(1-sv)*8);
  if(t<H2-.05)slam('XRP',165,200,'#fff',t,-.1);
  if(sv>0){burst(CX,1450,p(t,A.sev,.9),NO,44,800,18);cracks(CX,1750,p(t,A.sev+.1,.4),NO,500)}
  flashW(p(t,-.05,.3),'#fff',.45);vignette()}
// ---- N1 watching: target lock
function N1(t){const lk=eo(p(t,A.exact-.1,.7)),w=p(t,A.watch-.1,.5);bg(t,OK);
  x.save();x.strokeStyle=hexa(OK,.22);x.lineWidth=3;for(let r=140;r<900;r+=130){x.beginPath();x.arc(CX,700,r+Math.sin(t*3+r)*6,0,TAU);x.stroke()}x.translate(CX,700);x.rotate(t*3.2);for(let i=0;i<24;i++){x.fillStyle=hexa(OK,.22*(1-i/24));x.beginPath();x.moveTo(0,0);x.arc(0,0,700,-i*.05-.05,-i*.05);x.fill()}x.restore();
  const cx=CX+Math.sin(t*2.3)*130*(1-lk),cy=700+Math.cos(t*1.9)*90*(1-lk);
  coin3('xrp',cx,cy,170*eb(p(t,B1,.5))*(1+.1*Math.sin(Math.PI*w)),Math.sin(t*2.6)*.45,XC_);
  const col=lk>.95?OK:'#fff',r=lerp(620,240,lk);x.save();x.translate(cx,cy);x.rotate((1-lk)*3);x.strokeStyle=col;x.lineWidth=14;x.lineCap='round';gl(col,28);for(let i=0;i<4;i++){x.rotate(TAU/4);x.beginPath();x.arc(0,0,r,-.45,.45);x.stroke();x.beginPath();x.moveTo(r-40,0);x.lineTo(r+60,0);x.stroke()}x.restore();
  shock(cx,cy,p(t,A.exact+.6,.7),OK,700);shock(cx,cy,p(t,A.watch,.7),'#fff',600);
  const pts=chartPts(30,-80,1160,1220,1050,17,60);lineChart(pts,OK,eio(p(t,A.exact,1.8)),.5,8,true);
  person(CX,1360+(1-eb(p(t,B1+.05,.6)))*700,2.05,1,t,OK,[Math.sin(t*2.3)*(1-lk),-1],3);
  vignette()}
// ---- N2 SEC war: boxing ring
function glove(cx,cy,s,col,m){x.save();x.translate(cx,cy);x.scale(m*s,s);rr(-80,-34,50,68,12,'#e8e8ee');const g=x.createRadialGradient(-5,-25,8,10,0,80);g.addColorStop(0,'#fff');g.addColorStop(.25,col);g.addColorStop(1,col);gl(col,24);x.fillStyle=g;x.beginPath();x.roundRect(-42,-55,112,106,48);x.fill();x.shadowBlur=0;x.strokeStyle='rgba(0,0,0,.3)';x.lineWidth=6;x.beginPath();x.arc(8,24,30,3.4,5.6);x.stroke();x.restore()}
function secDisc(cx,cy,r,rot){x.save();x.translate(cx,cy);x.rotate(rot);circ(0,0,r,'#3556b8','#9db4ff',10,34);circ(0,0,r*.74,null,'#9db4ff',4);x.fillStyle='#fff';x.font=`${r*.78}px Anton`;x.textAlign='center';x.textBaseline='middle';x.fillText('SEC',0,r*.05);x.restore()}
function N2(t){const ko=p(t,A.over,.9),k=ei(cl(p(t,A.over,.55)));bg(t,ko>0?OK:'#c0243c');spot(t,-60,.9);spot(t,1140,.9);
  // ring
  poly([[130,1230],[950,1230],[1160,1560],[-80,1560]],'#16161f','#5b5b70',6);
  for(let j=0;j<3;j++){const yy=900+j*115;line(70,yy,1010,yy,['#ff3b4e','#fff','#3b82f6'][j],10,.8)}for(const px of[70,1010])rr(px-17,850,34,420,12,'#c9c9d6');
  const hits=[A.war,A.war+.5,A.sec,A.sec+.45];let hx=0,hs=0;hits.forEach((h,i)=>{const q=Math.sin(Math.PI*p(t,h-.16,.32));if(i%2===0)hx+=q;else hs+=q});
  const inq=eb(p(t,B2,.5));const bob=Math.sin(t*11)*14;
  const xx=lerp(-300,300,inq)+hx*170-hs*70+(t>A.over?eb(p(t,A.over,.5))*240:0),sx=lerp(1380,780,inq)-hs*170+hx*70;
  const wy=1060+bob;
  secDisc(sx+k*900,wy-bob*2-k*900,150*(1-.3*k),k*14);
  coin3('xrp',xx,wy,150+(t>A.over?60*eb(p(t,A.over,.5)):0),Math.sin(t*4)*.3,XC_);
  if(ko<=0){glove(xx+120+hx*190,wy+50-hx*40,1.15,'#18d47b',1);glove(sx-120-hs*190,wy+60-hs*40-bob*2,1.15,'#ff3b4e',-1)}
  else{const up=eb(p(t,A.over+.1,.45));glove(xx-150,wy-180*up,1.15,'#18d47b',-1);glove(xx+150,wy-180*up,1.15,'#18d47b',1)}
  hits.forEach((h,i)=>{const q=p(t,h,.35);if(q>0&&q<1){const ix=i%2?xx+130:sx-130;burst(ix,1040,q,YL,22,330,16);rays(ix,1040,t*3,'#ffffff',(1-q)*.8,10)}});
  const yr=2020+Math.floor(5*cl(p(t,B2+.3,A.over-B2-.4))+.001);
  if(t<A.over-.05){chroma(String(yr),520,250,'#fff',1,1+.06*Math.sin(t*20),6);slam('VS',760,120,YL,t,A.war-.2)}
  else{badge('K.O.',CX,520,YL,t,A.over,1.7);confetti(t,A.over,CX,1500,90,1.1);shock(780,1040,p(t,A.over,.7),'#fff',900)}
  flashW(p(t,A.over,.35),'#fff',.85);vignette()}
// ---- N3 digital commodity: conveyor + stamp press
function N3(t){const st=t-A.com;const hit=p(t,A.com,.5);bg(t,hit>0?OK:XB_);
  for(let i=0;i<5;i++)gearW(i%2?1030:60,420+i*300,95+i%2*30,t*(i%2?-1.4:1.1),'#262a36',.9);
  // belt
  rr(-120,1250,1320,120,60,'#1c1e28','#5a6075',6);for(let i=0;i<9;i++)gearW(i*160-60,1310,44,t*4*(1-p(t,A.com-.4,.3)),'#585f74');
  const off=(t*260*(1-p(t,A.com-.4,.4)))%90;for(let i=-2;i<15;i++)rr(i*90+off,1244,46,14,5,'#8b92a8');
  const arrive=eio(p(t,B3,A.reg-B3+.5));const cx=lerp(-250,CX,arrive);
  coin3('xrp',cx,1080+Math.abs(Math.sin(t*9))*-14*(1-arrive)+wob(t,A.com,30,6)*40,170,(1-arrive)*8,XC_);
  // scanner
  const sc=p(t,A.reg+.3,A.dig-A.reg-.3);if(sc>0&&t<A.com-.2){const yy=900+((sc*3)%1)*360;line(cx-250,yy,cx+250,yy,XB_,10,1);x.save();x.globalAlpha=.18;x.fillStyle=XB_;x.fillRect(cx-250,900,500,yy-900);x.restore();for(const m of[-1,1]){rr(cx+m*270-18,860,36,420,14,'#232735',XB_,5,24)}check(cx+200,860,110,OK,p(t,A.dig-.1,.4))}
  // press
  const down=t<A.com?ei(p(t,A.com-.28,.28)):1-eio(p(t,A.com+.28,.5));const py=lerp(260,900,down);
  rr(CX-45,-300,90,py+280,20,'#555c70');rr(CX-240,py-60,480,150,30,'#c9a227',YL,8,34);for(let i=0;i<7;i++)rr(CX-215+i*66,py+55,34,24,6,'#5c4a0c');
  if(hit>0){shock(CX,1080,hit,'#fff',900);burst(CX,1250,p(t,A.com,.9),YL,40,720,18);const s=eb(p(t,A.com+.3,.45));if(s>0){stampTxt('DIGITAL',1500,OK,p(t,A.com+.3,.4),-.08);stampTxt('COMMODITY',1660,OK,p(t,A.com+.42,.4),-.08)}ring(CX,1080,225,0,eo(p(t,A.com+.2,.5)),OK,18,1,34)}
  else slam('THIS YEAR',420,180,'#fff',t,A.thisy-.1,CX,1-p(t,A.com-.5,.2));
  flashW(p(t,A.com,.3),'#fff',.6);vignette()}
// ---- N4 wall street: skyline rises
function N4(t){const in_=p(t,A.wall+.5,.7);bg(t,'#3b82f6');rays(CX,1500,t*.3,'#8fb8ff',.3,16);
  for(let i=0;i<7;i++){const h=eb(p(t,B4+i*.04,.7))*(380+R(i+3)*360);building(-90+i*185,1500,150,h,'#5a8cff',t,i*11,.55)}
  for(let i=0;i<5;i++){const h=eb(p(t,B4+.1+((i*3)%5)*.07,.7))*(300+[260,520,200,600,330][i]);building(-60+i*240,1700,190,h,i===2?XB_:'#7aa2ff',t,i*23+5)}
  rr(-300,1700,1700,500,0,'#0c0d13');for(let i=0;i<10;i++){const u=(t*1.4+i/10)%1;rr(lerp(-200,1250,u),1755+(i%2)*80,90,12,6,i%2?'#ff5b5b':'#ffe08a',null,0,18)}
  const q=p(t,B4+.15,A.wall-B4+.9),e=eio(q);const px=lerp(-200,CX,e),py=lerp(1500,640,e)-Math.sin(Math.PI*e)*330;
  for(let i=1;i<14;i++){const e2=eio(cl(q-i*.022));circ(lerp(-200,CX,e2),lerp(1500,640,e2)-Math.sin(Math.PI*e2)*330,60-i*3.6,hexa(XB_,.5*(1-i/14)*(1-in_)))}
  coin3('xrp',px,py+Math.sin(t*5)*8,150*(1+.15*Math.sin(Math.PI*in_)),(1-e)*14,XC_);
  slam('WALL STREET',360,175,'#fff',t,A.wall-.12);
  if(in_>0){shock(CX,640,in_,'#fff',700);badge('IN',830,820,OK,t,A.wall+.55,1.1);confetti(t,A.wall+.55,CX,900,45,.8)}
  vignette()}
// ---- N5 seven ETF tubes fill up
function tube(px,top,w,h,fill,t,i,col){rr(px,top,w,h,w/2,'rgba(120,190,255,.07)','rgba(200,230,255,.8)',5,14);if(fill>0){x.save();x.beginPath();x.roundRect(px+7,top+7,w-14,h-14,w/2-7);x.clip();const lv=top+h-fill*(h-20);water(t*1.6,lv,9,'#0d7fb0',1,i*1.7,3);water(t*1.6,lv+14,7,col,.95,i*2.3+1,3);for(let k=0;k<7;k++){const u=(t*(.6+R(k+i)*.6)+R(k*3+i))%1;circ(px+16+R(k+i*9)*(w-32),lerp(top+h,lv,u),4+R(k)*6,null,'rgba(255,255,255,.8)',3)}x.restore()}x.fillStyle='rgba(255,255,255,.22)';x.fillRect(px+18,top+40,9,h-90)}
function N5(t){const tot=p(t,A.bil,.5);bg(t,XB_);rays(CX,420,t*.4,XB_,.22+.4*tot);
  const span=A.bil-A.etfs;
  for(let i=0;i<7;i++){const q=eb(p(t,B5+i*.07,.5));if(q<=0)continue;const px=58+i*140,top=800+(1-q)*1300+Math.sin(t*3+i)*7;const f=eio(p(t,A.seven+.1+i*.09,A.bil-A.seven-.2-i*.05))*(.58+.38*R(i+12));
    if(f>0&&t<A.bil-.2){for(let k=0;k<4;k++){const u=(t*2.4+k/4+i*.13)%1;drop(px+55,lerp(560,top+700*(1-f),u),16,XB_,.95)}}
    tube(px,top,112,720,f,t,i,'#23d3ff');coin3('xrp',px+56,top-70+Math.sin(t*5+i)*10,50*eb(p(t,A.seven+i*.08,.35)),Math.sin(t*3+i)*.7,XC_)}
  const cnt=eio(p(t,A.etfs,A.bil-A.etfs+.25));
  if(t<A.etfs+.1){slam('7',430,430,'#fff',t,A.seven-.12);}
  else if(cnt>0){chroma('$'+(1.77*cnt).toFixed(2)+'B',470,270,tot>0?YL:'#fff',1,1+.2*Math.sin(Math.PI*tot),(1-tot)*9)}
  if(t>A.etfs-.1)slam('SPOT ETFs',1700,120,XB_,t,A.etfs-.1);
  if(tot>0){shock(CX,470,p(t,A.bil,.7),'#fff',800);burst(CX,470,p(t,A.bil,1),YL,36,700);confetti(t,A.bil,CX,1700,60)}
  vignette()}
// ---- N6 BlackRock: pen hovers, not signed
function pen(cx,cy,rot){x.save();x.translate(cx,cy);x.rotate(rot);poly([[0,0],[-22,-62],[22,-62]],'#e9d9a8');poly([[0,0],[-8,-22],[8,-22]],'#111');rr(-24,-430,48,368,16,'#20222c','#d9b54a',6,22);rr(-24,-140,48,26,4,'#d9b54a');rr(14,-420,12,170,6,'#d9b54a');x.restore()}
function N6(t){const f=p(t,A.filed,.4);bg(t,'#8d8d9c');x.fillStyle='rgba(0,0,0,.45)';x.fillRect(-W,-H,3*W,3*H);spot(t,CX,1.25);
  const inq=eb(p(t,B6,.65));x.save();x.translate(CX,1130+(1-inq)*1300);x.rotate(-.05+Math.sin(t*1.8)*.014);
  rr(-330,-430,660,860,34,'#eef0f6',null,0,60);rr(-270,-350,300,34,12,'#2a2d39');for(let i=0;i<8;i++)rr(-270,-260+i*56,(i%3===2?340:540)*eo(p(t,B6+.2+i*.05,.5)),18,9,'#b9bdcb');
  rr(210,-370,90,90,45,null,'#b9bdcb',8);line(-260,320,250,320,'#2a2d39',6,1,[18,14],t*50);x.fillStyle='#8a8fa0';x.font='90px Anton';x.textAlign='left';x.fillText('X',-268,305);x.restore();
  const hv=eio(p(t,A.br+.2,.8));pen(lerp(900,500,hv)+Math.sin(t*4.2)*70*hv,lerp(900,1370,hv)+Math.sin(t*8.4)*16-f*190,.5+Math.sin(t*4.2)*.07+f*.3);
  slam('BLACKROCK',420,230,'#fff',t,A.br-.12);
  const ck=p(t,A.br+.35,.4);if(ck>0){x.save();x.translate(880,640);const s=eb(ck);x.scale(s,s);circ(0,0,92,'#17171d',YL,10,30);for(let i=0;i<12;i++)line(Math.cos(i/12*TAU)*68,Math.sin(i/12*TAU)*68,Math.cos(i/12*TAU)*78,Math.sin(i/12*TAU)*78,'#fff',5);line(0,0,Math.cos(t*9)*62,Math.sin(t*9)*62,'#fff',8);line(0,0,Math.cos(t*1.5)*42,Math.sin(t*1.5)*42,YL,10);x.restore()}
  if(f>0){stampTxt('NOT YET',1180,YL,f,-.15);shock(CX,1180,p(t,A.filed,.6),YL,700)}
  vignette()}
// ---- N7 Goldman: 3d bar race + crown
function bar3(px,base,w,h,c1,c2,c3){if(h<=0)return;const d=44;poly([[px,base],[px,base-h],[px+w,base-h],[px+w,base]],c1);poly([[px+w,base],[px+w,base-h],[px+w+d,base-h-d*.6],[px+w+d,base-d*.6]],c2);poly([[px,base-h],[px+d,base-h-d*.6],[px+w+d,base-h-d*.6],[px+w,base-h]],c3)}
function crown(cx,cy,s,rot){x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s/100,s/100);poly([[-90,50],[-105,-55],[-48,-5],[0,-75],[48,-5],[105,-55],[90,50]],YL,'#fff3b0',6,36);rr(-90,52,180,30,10,'#e0a800','#fff3b0',5);for(const[a,b]of[[-105,-55],[0,-75],[105,-55]])circ(a,b,15,'#fff3b0',null,0,20);for(let i=-1;i<2;i++)circ(i*48,25,12,i?'#23d3ff':'#ff3b4e');x.restore()}
function N7(t){const win=p(t,A.hold-.1,.5);bg(t,'#ffb400');rays(CX,800,t*.5,YL,.2+.55*win,20);
  const base=1520;const race=eio(p(t,A.gold+.1,A.hold-A.gold-.25));
  const others=[[80,.66,.8],[260,.80,.55],[640,.72,.68],[820,.52,.9]];
  others.forEach(([px,m,s],i)=>{const h=eo(p(t,B7+i*.06,1.1+s))*520*m+Math.sin(t*5+i*2)*14;bar3(px,base,130,h,'#4a4d5c','#2e303b','#6b6f82')});
  const h=eb(p(t,B7,.6))*220+race*560;bar3(450,base,140,h,'#e5a800','#9a7000','#ffe27a');
  const top=base-h;circ(542,top-125,92*eb(p(t,B7+.2,.5)),'#10243f',YL,9,30);T('GS',top-122,92,'#fff',p(t,B7+.3,.2),1,0,542);
  const cr=p(t,A.hold-.35,.4);if(cr>0){const cy=lerp(-300,top-260,ei(cr))-Math.abs(wob(t,A.hold+.05,13,4))*90;crown(542,cy,120,wob(t,A.hold+.05,18,4)*.3)}
  if(win>0){shock(542,top-200,p(t,A.hold,.7),'#fff',800);confetti(t,A.hold,CX,1600,100,1.1);T('#1',base-120,200,'#3a2a00',win,eb(win),0,520)}
  for(let i=0;i<18;i++){const u=(t*(.35+R(i)*.3)+R(i+3))%1;coin3('xrp',lerp(R(i+5)*1100-10,540,ei(u)),lerp(-200,top-130,ei(u)),28*(1-u*.5),t*6+i,XC_,.8*(1-p(u,.85,.15))*p(t,B7+.4,.4))}
  slam('GOLDMAN SACHS',300,145,'#fff',t,A.gold-.12);
  vignette()}
// ---- N8 Ripple raises: money magnet
function magnet(cx,cy,t,pull){x.save();x.translate(cx,cy+Math.sin(t*30)*5*pull);x.lineCap='butt';gl(NO,34*pull+8);x.strokeStyle='#e0293f';x.lineWidth=130;x.beginPath();x.arc(0,0,190,Math.PI,0);x.stroke();x.beginPath();x.moveTo(-190,0);x.lineTo(-190,-0);x.stroke();x.shadowBlur=0;for(const m of[-1,1]){x.fillStyle='#e0293f';x.fillRect(m*190-65,-2,130,110);x.fillStyle='#dfe3ee';x.fillRect(m*190-65,108,130,90)}x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=16;x.beginPath();x.arc(0,0,225,Math.PI*1.08,Math.PI*1.45);x.stroke();x.restore()}
function N8(t){const c=p(t,A.cit,.4),f=p(t,A.fort,.4);bg(t,OK);const pull=eo(p(t,A.raised-.2,.6));
  const my=820;
  // field arcs under the magnet
  for(let i=0;i<5;i++){const u=(1-((t*1.3+i/5)%1));x.save();x.globalAlpha=.6*(1-u)*pull;x.strokeStyle='#b8ffd6';x.lineWidth=7;gl(OK,20);x.beginPath();x.arc(CX,my+190,60+u*560,.18*Math.PI,.82*Math.PI);x.stroke();x.restore()}
  for(let i=0;i<54;i++){const u=(t*(.65+R(i)*.4)+R(i+2))%1,side=i%2?-1:1;const sx=side<0?-160:1240,sy=900+R(i+4)*800;const e=ei(u);const px=lerp(sx,CX+side*190,e)+Math.sin(u*9+i)*50*(1-u),py=lerp(sy,my+230,e)-Math.sin(Math.PI*u)*120;bill(px,py,(1-u*.45)*(.8+R(i+7)*.4),u*5*side+i,pull*cl(u*6)*(1-p(u,.9,.1)),t*7+i)}
  const inq=eb(p(t,B8,.6));magnet(CX,my-(1-inq)*1200,t,pull);coin3('xrp',CX,my-(1-inq)*1200+20,100,Math.sin(t*3)*.5,XC_);
  const v=eio(p(t,A.raised,A.cit-A.raised-.15))*500;
  if(t>A.raised-.1)chroma('$'+Math.round(v)+'M',420,300,'#fff',p(t,A.raised-.1,.15),1+.18*Math.sin(Math.PI*p(t,A.cit-.2,.4)),(1-p(t,A.cit-.4,.5))*8);
  else slam('RIPPLE',420,260,'#fff',t,A.rip-.1);
  for(const[k,q,tx,nm]of[[c,A.cit,250,'CITADEL'],[f,A.fort,830,'FORTRESS']]){if(k<=0)continue;const s=eb(k);building(tx-110,1680,220,360*s,YL,t,tx);slam(nm,1740,100,YL,t,q-.08,tx);shock(tx,1450,p(t,q,.6),YL,380)}
  vignette()}
// ---- N9 stablecoin: dollar tower smashes the 2B line
function dcoin(cx,cy,w,a=1){x.save();x.globalAlpha=a;x.fillStyle='#1d5fbf';x.beginPath();x.ellipse(cx,cy+16,w,w*.28,0,0,TAU);x.fill();x.fillRect(cx-w,cy,2*w,16);const g=x.createLinearGradient(cx-w,0,cx+w,0);g.addColorStop(0,'#2f7fe8');g.addColorStop(.35,'#bfe0ff');g.addColorStop(1,'#3b82f6');x.fillStyle=g;gl('#3b82f6',16);x.beginPath();x.ellipse(cx,cy,w,w*.28,0,0,TAU);x.fill();x.shadowBlur=0;x.strokeStyle='#0f3f8a';x.lineWidth=4;x.beginPath();x.ellipse(cx,cy,w*.72,w*.19,0,0,TAU);x.stroke();x.restore()}
function N9(t){const br=p(t,A.two2,.6);bg(t,'#3b82f6');rays(CX,620,t*.4,'#8fc0ff',.2+.5*cl(br*3)*(1-br*.5));
  const gr=eio(p(t,B9+.1,A.two2-B9-.1));const n=gr*17;const tape=770;
  for(let i=0;i<Math.floor(n);i++){dcoin(CX+Math.sin(i*1.7)*10+Math.sin(t*3+i*.3)*i*.5,1650-i*48,170)}
  const fr=n%1;if(gr<1){const i=Math.floor(n);dcoin(CX+Math.sin(i*1.7)*10,lerp(-200,1650-i*48,ei(fr)),170)}
  const ty=1650-n*48-150;coin3('xrp',180,1420+Math.sin(t*2.6)*22,105,Math.sin(t*2)*.6,XC_);
  const fin=eb(p(t,A.two2,.5));if(fin>0)circ(CX,ty-0,140*fin,'#2563eb','#dbeafe',12,40),T('$',ty+6,190,'#fff',1,fin,0,CX);
  // finish ribbon
  for(const m of[-1,1]){x.save();x.translate(m<0?-60:1140,tape);x.rotate(m<0?ei(br)*1.35:-ei(br)*1.35);rr(m<0?0:-600,-34,600,68,8,YL,'#fff',4,22);x.beginPath();x.rect(m<0?0:-600,-34,600,68);x.clip();for(let i=0;i<16;i++)poly([[(m<0?0:-600)+i*80+((t*60)%80),-34],[(m<0?40:-560)+i*80+((t*60)%80),-34],[(m<0?0:-600)+i*80+((t*60)%80),34],[(m<0?-40:-640)+i*80+((t*60)%80),34]],'#1a1a1a');x.restore()}
  if(br>0){shock(CX,tape,br,'#fff',900);burst(CX,tape,p(t,A.two2,1),YL,44,760);confetti(t,A.two2,CX,1000,90)}
  const v=eio(p(t,A.passed-.2,A.two2-A.passed+.2))*2;if(t<A.passed-.2)slam('OWN STABLECOIN',380,135,'#fff',t,A.stab-.2);else chroma('$'+(t<A.two2?v.toFixed(1):'2')+'B+',390,t<A.two2?250:330,t<A.two2?'#fff':YL,1,1+.15*Math.sin(Math.PI*p(t,A.two2,.4)),(1-br)*8);
  vignette()}
// ---- N10 bear market: frozen coin on sale
function iceBlock(cx,cy,s,t,a=1){if(a<=0)return;x.save();x.globalAlpha=a;x.translate(cx,cy);const g=x.createLinearGradient(-s,-s,s,s);g.addColorStop(0,'rgba(220,245,255,.55)');g.addColorStop(.5,'rgba(110,190,255,.22)');g.addColorStop(1,'rgba(200,235,255,.5)');gl('#9fd8ff',50);x.fillStyle=g;x.beginPath();x.roundRect(-s,-s,2*s,2*s,56);x.fill();x.strokeStyle='#e8f8ff';x.lineWidth=9;x.stroke();x.shadowBlur=0;x.lineWidth=14;x.strokeStyle='rgba(255,255,255,.65)';x.beginPath();x.moveTo(-s+40,-20);x.lineTo(-s+40,-s+60);x.quadraticCurveTo(-s+44,-s+40,-s+110,-s+40);x.stroke();for(let i=0;i<7;i++){const px=-s+50+i*(2*s-100)/6;poly([[px-24,s-4],[px+24,s-4],[px,s+60+R(i+4)*90]],'rgba(205,238,255,.8)')}x.restore()}
function snowball(cx,cy,r,s){circ(cx,cy,r,'#eaf6ff',null,0,24);bubbleTxt(s,cx,cy,'#ff3b4e',1,1.15)}
function N10(t){const ch=p(t,A.cheap-.05,.5);bg(t,'#6fb8ff');
  const pts=chartPts(30,-100,1180,420,1500,9,80);lineChart(pts,NO,eio(p(t,B10,1.6)),.45,9,true);
  const inq=ei(p(t,B10,.45));const cy=lerp(-400,1060,inq)+wob(t,B10+.45,18,5)*-70;
  coin3('xrp',CX,cy,185,0,XC_,.9);iceBlock(CX,cy,290,t,eo(p(t,B10+.45,.5)));
  if(t>B10+.45){shock(CX,1350,p(t,B10+.45,.6),'#dff3ff',700);burst(CX,1350,p(t,B10+.45,.8),'#fff',30,600)}
  [['SCAM',-1,880],['DEAD',1,1000],['EXIT',-1,1240],['RUG',1,820]].forEach(([w,m,yy],i)=>{const st=A.hated-.4+i*.24,q=p(t,st,.5);if(q<=0)return;if(q<1)snowball(lerp(CX+m*800,CX+m*290,q),yy-Math.sin(Math.PI*q)*130,62,w);else{const u=t-st-.5;burst(CX+m*290,yy,cl(u*2),'#fff',20,230,14);if(u<.8){x.save();x.globalAlpha=1-u/.8;bubbleTxt(w,CX+m*(300+u*80),yy+u*u*900,NO,1,1.15);x.restore()}}});
  if(ch>0){const sw=Math.sin((t-A.cheap)*6)*.35*Math.exp(-(t-A.cheap))+.08*Math.sin(t*3);x.save();x.translate(CX+250,700);x.rotate(sw);const s=eb(ch);x.scale(s,s);line(-20,0,-130,110,'#fff',7);poly([[-170,110],[130,110],[200,200],[130,290],[-170,290]],YL,'#fff',8,34);circ(140,200,18,'#121214');T('SALE',205,120,'#121214',1,1,0,-30);x.restore();shock(CX+250,900,p(t,A.cheap,.6),YL,500)}
  snow(t,1,120);
  vignette()}
// ---- N11 comeback: breaks free, phoenix wings, rocket
function wing(cx,cy,m,s,flap,t){x.save();x.translate(cx,cy);x.scale(m,1);x.rotate(-.15+flap*.35);for(let i=9;i>=0;i--){const u=i/9;x.save();x.rotate(-.75+u*1.25+flap*u*.18);const len=s*(1.05-u*.5);const g=x.createLinearGradient(80,0,80+len,0);g.addColorStop(0,'#ffe45c');g.addColorStop(.5,'#ff8a00');g.addColorStop(1,'rgba(255,40,30,0)');x.fillStyle=g;gl('#ff7a00',26);x.beginPath();x.moveTo(80,-26);x.quadraticCurveTo(80+len*.6,-64-18*Math.sin(t*14+i),80+len,-6+14*Math.sin(t*11+i*2));x.quadraticCurveTo(80+len*.55,30,80,26);x.closePath();x.fill();x.restore()}x.restore()}
function N11(t){const go=p(t,A.make,.2),rise=eio(p(t,A.make+.05,A.come-A.make+.5));bg(t,go>0?'#ff8a00':'#6fb8ff');
  if(go>0){rays(CX,900,t*.8,YL,.55,22);for(let i=0;i<60;i++){const u=(t*(1.2+R(i))+R(i+3))%1;const xx=R(i+5)*1200-60;line(xx,lerp(-300,2200,u),xx,lerp(-300,2200,u)+90+R(i)*160,i%3?'#ffd27a':'#fff',3+R(i+8)*4,.35*go)}}
  else snow(t,1-p(t,A.make-.3,.3),80);
  // green candles shooting up behind
  for(let i=0;i<8;i++){const h=eo(p(t,A.make+.15+i*.11,.6))*(180+i*140);if(h>0){x.save();x.globalAlpha=.75;rr(40+i*132,1900-h,76,h,10,OK,null,0,30);x.fillStyle=OK;x.fillRect(40+i*132+34,1860-h,8,60);x.restore()}}
  const shake=Math.sin(t*60)*10*p(t,B11,A.make-B11)*(1-go);const cy=lerp(1060,720,rise)+Math.sin(t*8)*14*go;const s=eb(p(t,A.make,.6));
  if(go>0){const flap=Math.sin(t*9);for(const m of[-1,1])wing(CX+m*60,cy,m,520*s,flap,t);x.save();x.translate(CX,cy+150);x.scale(1,-1);flame(0,0,380*s,t,5,1);x.restore();for(let i=0;i<30;i++){const u=(t*1.7+R(i))%1;circ(CX+(R(i+2)-.5)*(160+u*420),cy+200+u*800,(1-u)*20,`rgba(255,${150+Math.floor(R(i)*90)},40,${1-u})`)}}
  coin3('xrp',CX+shake,cy,195*(1+.15*Math.sin(Math.PI*p(t,A.come,.5))),go>0?(1-eo(p(t,A.make,1)))*12+Math.sin(t*3)*.2:0,XC_);
  if(go<1){iceBlock(CX+shake,cy,290,t,1-go);cracks(CX+shake,cy,p(t,B11+.1,A.make-B11-.1),'#fff',340)}
  if(go>0)for(let i=0;i<20;i++){const u=t-A.make;if(u>1.3)break;const an=i/20*TAU,v=500+R(i)*700;x.save();x.translate(CX+Math.cos(an)*v*u,1060+Math.sin(an)*v*u+700*u*u);x.rotate(u*7+i);x.globalAlpha=1-u/1.3;poly([[-40,-20],[36,-44],[16,46]],'rgba(200,236,255,.75)','#fff',4,16);x.restore()}
  shock(CX,cy,p(t,A.make,.7),'#fff',1000);shock(CX,cy,p(t,A.come,.7),YL,900);
  slam('COMEBACK',1500,260,YL,t,A.come-.12);confetti(t,A.come,CX,1900,80,1.3);
  flashW(p(t,A.make,.35),'#fff',.95);vignette()}
// ---- N12 bull vs bear tug of war
function N12(t){bg(t,'#8a8a96');tintSplit(p(t,B12,.4));
  const inq=eb(p(t,B12,.55));const bq=p(t,A.bull-.1,.4),rq=p(t,A.bear2-.1,.4);
  const sw=Math.sin((t-B12)*3.4)*110+Math.sin(t*13)*12-Math.sin(Math.PI*p(t,A.bull,.5))*90+Math.sin(Math.PI*p(t,A.bear2,.5))*90;
  const by=960;const lx=lerp(-300,200,inq)+sw*.45,rx=lerp(1380,880,inq)+sw*.45;
  x.save();x.lineCap='round';x.strokeStyle='#c8a165';x.lineWidth=30;gl('#c8a165',14);x.beginPath();x.moveTo(lx+110,by+10);x.quadraticCurveTo(CX+sw,by+40+Math.sin(t*20)*14,rx-110,by+10);x.stroke();x.strokeStyle='#7d5f33';x.lineWidth=6;x.setLineDash([14,24]);x.stroke();x.restore();
  coin3('xrp',CX+sw,by+26,135,Math.sin(t*4)*.35,XC_);
  bullHead(lx,by,175*(1+.22*Math.sin(Math.PI*bq)),t,1,1);bearHead(rx,by,165*(1+.22*Math.sin(Math.PI*rq)),t,1,1);
  for(const[m,xx]of[[-1,lx],[1,rx]])for(let i=0;i<8;i++){const u=(t*2.2+i/8)%1;circ(xx+m*(40+u*200),by+190+R(i)*40-u*60,10+u*34,`rgba(200,200,215,${.25*(1-u)})`)}
  slam('BULL?',520,230,OK,t,A.bull-.12,300);slam('BEAR?',520,230,NO,t,A.bear2-.12,780);
  for(let i=0;i<8;i++){const st=A.bear2+i*.24,q=p(t,st,1.5);if(q<=0||q>=1)continue;const side=i%2?1:-1;bubbleTxt(side<0?['BULL','MOON','HODL','$10'][i>>1]:['BEAR','DEAD','SELL','NGMI'][i>>1],CX+side*(190+R(i)*170),lerp(1800,1250,eo(q)),side<0?OK:NO,Math.sin(q*Math.PI)*1.3,1.1)}
  if(t>A.tell-.15)commentBox(t,A.tell-.15,1500);
  confetti(t,A.comm,CX,1900,60,1.2);
  vignette()}
const TRK={1:'whip',2:'flash',3:'drop',4:'zoom',5:'push',6:'soft',7:'flash',8:'whip',9:'drop',10:'zoom',11:'soft',12:'spin'};
const SCN=[[0,B1,N0],[B1,B2,N1],[B2,B3,N2],[B3,B4,N3],[B4,B5,N4],[B5,B6,N5],[B6,B7,N6],[B7,B8,N7],[B8,B9,N8],[B9,B10,N9],[B10,B11,N10],[B11,B12,N11],[B12,99,N12]];
const LOGOS=['xrp'];
