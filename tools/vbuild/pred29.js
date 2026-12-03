const A={shot:at('screenshot'),my:at('my'),pred:at('predictions'),tw:at('twenty'),nine:at('nine'),btc:at('bitcoin'),under:at('under'),today:at('today'),target:at('target'),two:at('two'),tho:at('thousand',2),
eth:at('ethereum'),sev:at('seventeen'),ten:at('ten'),elev:at('eleven'),sui:at('sui'),cents:at('cents'),see:at('see'),ten2:at('ten',2),fif:at('fifteen'),hype:at('hyperliquid'),bear:at('bear'),ran:at('ran'),hun:at('hundred',3),this2:at('this',2),num:at('number'),
and:at('and'),xrp:at('xrp'),sorry:at('sorry'),not1:at('not'),not2:at('not',2),ten3:at('ten',3),five:at('five'),which:at('which'),five2:at('five',2),low:at('low'),high:at('high'),tell:at('tell'),end:WD[WD.length-1][0]+1.6};
const B1=A.btc-.2,B2=A.eth-.2,B3=A.sui-.2,B4=A.hype-.2,B5=A.and-.1,B6=A.low-.32;
const WIG=A.and+.28,NOSE=A.xrp+.55,POP1=A.not1+.72,POP2=A.not2+.8;
const SHK=[[.18,34],[A.shot+.3,26],[A.nine,22],[B1+.25,16],[A.target+.1,18],[A.tho,40],[A.ten,20],[A.elev+.1,28],[A.sui+.25,18],[A.ten2,30],[A.fif,16],[A.hun,26],[A.num,18],[WIG+.2,24],[NOSE,20],[POP1,30],[POP2,34],[A.five,42]];
const BC='#f7931a',EC='#8a9cff',SC_='#4da2ff',HC='#50e3c2',XC_='#e8eef7',OK='#18d47b',NO='#ff3b4e',YL='#ffd60a';
const TAU=Math.PI*2;
function fmt(v){return Math.round(v).toLocaleString('en-US')}
function flame(cx,cy,s,t,seed,a=1){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);for(const[k,col]of[[1,'#ff3a1f'],[.66,'#ff9d00'],[.36,'#ffe45c']]){const h=s*k*(1+.18*Math.sin(t*17+seed+k*5)),w=s*.42*k;gl(col,34);x.fillStyle=col;x.beginPath();x.moveTo(-w,0);x.quadraticCurveTo(-w*1.1,-h*.5,Math.sin(t*11+seed)*w*.5,-h);x.quadraticCurveTo(w*1.1,-h*.5,w,0);x.quadraticCurveTo(0,w*.8,-w,0);x.fill()}x.restore()}
// hyperspace tunnel
function warp(t,cx,cy,speed,a,cols){if(a<=0)return;x.save();x.lineCap='round';for(let i=0;i<150;i++){const ang=R(i)*TAU;const u=((R(i+300)+t*speed*(.5+R(i+7)))%1);const r0=40+u*u*1500,len=30+u*u*340;const col=cols[i%cols.length];x.globalAlpha=a*cl(u*2.2);x.strokeStyle=col;x.lineWidth=1.5+u*9;x.beginPath();x.moveTo(cx+Math.cos(ang)*r0,cy+Math.sin(ang)*r0);x.lineTo(cx+Math.cos(ang)*(r0+len),cy+Math.sin(ang)*(r0+len));x.stroke()}x.restore()}
// coin with 3d spin + thickness
function coin3(k,cx,cy,r,spin,glow,a=1){if(a<=0||r<=0)return;const c_=Math.cos(spin);const sx=Math.max(.04,Math.abs(c_));x.save();x.globalAlpha=cl(a);x.translate(cx,cy);
  const th=r*.13*Math.sin(spin);x.fillStyle=glow;x.globalAlpha=cl(a)*.55;for(let i=6;i>0;i--){x.beginPath();x.ellipse(th*i/6,0,r*sx,r,0,0,TAU);x.fill()}x.globalAlpha=cl(a);x.scale(sx,1);L(k,0,0,r,a,glow);x.restore()}
// counter text with punch
function count(v0,v1,t,t0,dur,pre,dec=0){const q=eio(p(t,t0,dur));const v=lerp(v0,v1,q);return pre+(dec?v.toFixed(dec):fmt(v))}
function badge(s,cx,cy,col,t,t0,sc=1){const q=p(t,t0,.45);if(q<=0)return;x.save();x.translate(cx,cy);x.rotate(-.13+Math.sin(t*5)*.025);const k=lerp(3,1,eb(q))*sc*(1+.04*Math.sin(t*11));x.scale(k,k);x.globalAlpha=cl(q*4);x.font='130px Anton';const w=x.measureText(s).width+70;gl(col,50);x.fillStyle=col;x.beginPath();x.roundRect(-w/2,-92,w,184,40);x.fill();x.shadowBlur=0;x.fillStyle='#101012';x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,8);x.restore();if(q<1)shock(cx,cy,p(t,t0,.6),col,520)}
function confetti(t,t0,cx,cy,n=90,pow=1){const u=t-t0;if(u<0||u>3)return;const cols=[YL,NO,OK,SC_,'#ff6ec7','#fff'];for(let i=0;i<n;i++){const a=-Math.PI/2+(R(i+1)-.5)*2.6,v=(500+R(i+2)*1100)*pow;const px=cx+Math.cos(a)*v*(1-Math.exp(-u*2.4))/2.4*1.6,py=cy+Math.sin(a)*v*(1-Math.exp(-u*2.4))/2.4*1.6+330*u*u;x.save();x.globalAlpha=1-p(u,2.2,.8);x.translate(px,py);x.rotate(u*(R(i+4)-.5)*14);x.scale(1,Math.cos(u*9+i));x.fillStyle=cols[i%cols.length];x.fillRect(-11,-17,22,34);x.restore()}}
// ---------- K0 hook
const FIVE=['btc','eth','sui','hype','xrp'],FC=[BC,EC,SC_,HC,XC_];
function viewfinder(t,t0){const q=eb(p(t,t0,.35));if(q<=0)return;const w=lerp(800,500,q),h=lerp(1050,700,q),cy=980;x.save();x.strokeStyle='#fff';x.lineWidth=18;x.lineCap='round';gl('#fff',28);for(const sx of[-1,1])for(const sy of[-1,1]){x.beginPath();x.moveTo(CX+sx*w,cy+sy*(h-140));x.lineTo(CX+sx*w,cy+sy*h);x.lineTo(CX+sx*(w-140),cy+sy*h);x.stroke()}x.restore();if(Math.floor(t*4)%2===0)dot(CX+w-80,cy-h+70,26,NO,1,30)}
function K0(t){bg(t,'#7b5cff');const yr=p(t,A.pred-.1,.35);warp(t,CX,980,.9+1.6*p(t,A.tw-.2,.8),1,['#fff',YL,'#9d8bff',SC_]);rays(CX,980,t,YL,.3);
  // five coins burst out of the tunnel, then orbit the year
  const orb=eio(p(t,A.pred-.25,.8));const list=[];
  for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;const out=eb(p(t,-.12+i*.035,.55));const ex=CX+Math.cos(a)*lerp(0,350,out),ey=980+Math.sin(a)*lerp(0,430,out),er=lerp(40,150,out)*(1+.07*Math.sin(t*9+i*2));
    const oa=i/5*TAU+t*2.1;const ox=CX+Math.cos(oa)*450,oy=1260+Math.sin(oa)*170+Math.cos(oa)*50,or_=90+46*Math.sin(oa);
    list.push({k:FIVE[i],c:FC[i],x:lerp(ex,ox,orb),y:lerp(ey,oy,orb),r:lerp(er,or_,orb),z:orb>.5?Math.sin(oa):1,i})}
  list.sort((a,b)=>a.z-b.z);const draw=o=>coin3(o.k,o.x,o.y,o.r,orb>0?Math.sin(t*3+o.i)*.7*orb:(1-eo(p(t,0,.7)))*2*TAU/2.2,o.c);
  list.filter(o=>o.z<0).forEach(draw);
  if(yr>0){const y=Math.min(2029,2026+Math.floor(eio(p(t,A.tw-.15,A.nine-A.tw+.2))*3.999));const s=eb(yr);const fin=p(t,A.nine,.4);chroma(String(y),820,(330+40*fin)*s,fin>0?YL:'#fff',cl(yr*3),1+.14*Math.sin(Math.PI*fin),y<2029?26:30*(1-eo(fin)));if(fin>0){shock(CX,820,p(t,A.nine,.7),YL,900);burst(CX,820,p(t,A.nine,.9),YL,40,760)}}
  list.filter(o=>o.z>=0).forEach(draw);
  if(t<A.pred-.1){viewfinder(t,-.1);chroma('SCREENSHOT',185,205,'#fff',1,lerp(1.7,1,eb(p(t,-.1,.5))),(1-eo(p(t,-.15,.5)))*22);chroma('THIS',1770,230,YL,p(t,.18,.1),lerp(2,1,eb(p(t,.18,.4))),0)}
  else slam('MY PREDICTIONS',360,150,'#fff',t,A.pred-.1);
  flashW(p(t,-.05,.4),'#fff',.38);flashW(p(t,A.shot+.3,.35),'#fff',.95);
  vignette()}
// ---------- K1 bitcoin: rocket launch
function K1(t){const go=p(t,A.target,A.tho-A.target+.15),k=eio(go),hit=p(t,A.tho,.5);bg(t,hit>0?'#ff9d00':BC);
  const alt=k*1.0;
  // speed lines & parallax candles rushing down
  for(let i=0;i<46;i++){const sp=(120+R(i)*300)*(1+9*Math.sin(Math.PI*cl(go*.92)));const yy=((R(i+9)*2400+t*sp)%2400)-300;x.save();x.globalAlpha=.18+.35*R(i+2);const up=R(i+5)>.3;x.fillStyle=up?OK:NO;const w=8+R(i+1)*18,h=40+R(i+3)*120*(1+k*2);const xx=R(i+4)*1300-110;x.fillRect(xx,yy,w,h);x.fillRect(xx+w/2-1.5,yy-30,3,h+60);x.restore()}
  const inq=eb(p(t,B1,.6));const shake=Math.sin(t*70)*7*p(t,A.target,.2)*(1-hit);
  const cy=lerp(-100,960,inq)+(go>0?lerp(40,-170,k)*Math.min(1,go*5):0)+Math.sin(t*3)*10*(1-go);const cx=CX+shake;
  if(go>0){const s=Math.min(1,go*4)*(1-.35*hit);x.save();x.translate(cx,cy+170);x.scale(1,-1);flame(0,0,340*s,t,3,1);flame(-105,10,220*s,t,7,.9);flame(105,10,220*s,t,11,.9);x.restore();
    for(let i=0;i<26;i++){const u=(t*1.8+R(i))%1;dot(cx+(R(i+3)-.5)*(120+500*u),cy+260+u*700,24+60*u,'#9a9aa8',(1-u)*.22*s,0)}}
  coin3('btc',cx,cy,230*(1+.1*Math.sin(Math.PI*p(t,A.tho,.35))),(1-eo(p(t,B1,.9)))*11+(go>0?Math.sin(k*TAU*2)*.5*(1-hit):Math.sin(t*2)*.3),BC);
  if(hit>0){rays(cx,cy,t,YL,.7,22);shock(cx,cy,hit,'#fff',950);shock(cx,cy,p(t,A.tho+.18,.6),BC,800);burst(cx,cy,p(t,A.tho,1.1),YL,46,800,18);coin3('btc',cx,cy,230,Math.sin(t*2)*.3,BC);confetti(t,A.tho,CX,1500,70)}
  if(go<=0){const s=count(0,59000,t,A.under-.2,.8,'$');chroma(s,1470,230,'#fff',p(t,A.under-.15,.15),1+.05*Math.sin(Math.PI*p(t,A.today,.4)),0);slam('TODAY',420,170,'#fff',t,A.today-.2);if(t<A.today-.2)slam('BITCOIN',420,210,BC,t,B1+.15)}
  else{const s=count(59000,220000,t,A.target,A.tho-A.target,'$');chroma(s,1500,250+40*eb(hit)*(hit>0?1:0),hit>0?YL:'#fff',1,1+.1*Math.sin(Math.PI*hit),(1-hit)*14);slam('TARGET 2029',420,170,YL,t,A.target-.05)}
  badge('3.7X',860,690,OK,t,A.tho+.35);
  flashW(p(t,A.tho,.35),'#fff',.7);vignette()}
// ---------- K2 ethereum: true 3d crystal
function crystal(cx,cy,s,ry,rx,split=0,a=1){if(a<=0||s<=0)return;const P=(v)=>{let[X,Y,Z]=v;let c_=Math.cos(ry),sn=Math.sin(ry);[X,Z]=[X*c_+Z*sn,-X*sn+Z*c_];c_=Math.cos(rx);sn=Math.sin(rx);[Y,Z]=[Y*c_-Z*sn,Y*sn+Z*c_];const f=5/(5+Z);return[cx+X*s*f,cy+Y*s*f,Z]};
  const faces=[];const ring4=(y,r)=>[[r,y,0],[0,y,r],[-r,y,0],[0,y,-r]];const g=split*.5;
  const up=ring4(.12-g,1),lo=ring4(.42+g,1),top=[0,-1.55-g,0],bot=[0,1.65+g,0],mid1=[0,.5-g,0],mid2=[0,.8+g,0];
  for(let i=0;i<4;i++){const j=(i+1)%4;faces.push([top,up[i],up[j]],[up[j],up[i],mid1],[mid2,lo[i],lo[j]],[bot,lo[j],lo[i]])}
  const pr=faces.map((f,i)=>{const q=f.map(P);return{q,z:(q[0][2]+q[1][2]+q[2][2])/3,i}}).sort((m,n)=>n.z-m.z);
  x.save();x.globalAlpha=cl(a);x.lineJoin='round';for(const f of pr){const[a0,a1,a2]=f.q;const mx=(a0[0]+a1[0]+a2[0])/3-cx;const lit=cl(.5-mx/(s*2.4)-f.z*.28);const col=`rgb(${Math.round(20+lit*lit*230)},${Math.round(30+lit*lit*220)},${Math.round(110+lit*145)})`;
    x.beginPath();x.moveTo(a0[0],a0[1]);x.lineTo(a1[0],a1[1]);x.lineTo(a2[0],a2[1]);x.closePath();x.fillStyle=col;x.shadowColor=EC;x.shadowBlur=18;x.fill();x.shadowBlur=0;x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=3;x.stroke()}x.restore()}
function K2(t){const hit=p(t,A.elev,.5);bg(t,EC);
  // perspective floor grid rushing forward
  x.save();x.strokeStyle=hexa(EC,.5);x.lineWidth=3;gl(EC,16);for(let i=-9;i<=9;i++){x.beginPath();x.moveTo(CX+i*34,1330);x.lineTo(CX+i*330,2300);x.stroke()}for(let j=0;j<12;j++){const u=((j/12+t*.35)%1);const y=1330+u*u*970;x.globalAlpha=u;x.beginPath();x.moveTo(-400,y);x.lineTo(1480,y);x.stroke()}x.restore();
  const inq=eb(p(t,B2,.7));const up=eio(p(t,A.sev+.5,A.ten-A.sev-.4));
  const six=p(t,A.elev+.25,.9);
  rays(CX,880,-t*.6,'#b9c4ff',.25+.4*hit,14);
  // beam
  if(up>0){const g=x.createLinearGradient(CX-220,0,CX+220,0);g.addColorStop(0,hexa(EC,0));g.addColorStop(.5,hexa('#c9d2ff',.55*up));g.addColorStop(1,hexa(EC,0));x.fillStyle=g;x.fillRect(CX-220,-300,440,1750)}
  const orbit=eb(six);const sats=[];for(let i=0;i<5;i++){const a=i/5*TAU+t*1.8;sats.push({x:CX+Math.cos(a)*440*orbit,y:880+Math.sin(a)*150*orbit,z:Math.sin(a),i})}
  if(orbit>0)sats.filter(o=>o.z<0).forEach(o=>crystal(o.x,o.y,60+22*o.z,t*3+o.i,.2,0,cl(six*3)));
  crystal(CX,880+Math.sin(t*2.4)*16-(1-inq)*900,235*(1+.1*Math.sin(Math.PI*p(t,A.ten,.4))),t*1.5+(1-eo(p(t,B2,1)))*8+up*3,.18,Math.sin(Math.PI*p(t,A.ten-.1,1.1))*.55);
  if(orbit>0)sats.filter(o=>o.z>=0).forEach(o=>crystal(o.x,o.y,60+22*o.z,t*3+o.i,.2,0,cl(six*3)));
  coin3('eth',CX,1220,0,0,EC);
  if(t>A.ten-.1){shock(CX,880,p(t,A.ten,.7),'#fff',850);burst(CX,880,p(t,A.ten,1),'#c9d2ff',36,700)}
  if(t<A.sev-.15)slam('ETHEREUM',420,200,EC,t,B2+.15);
  else if(t<A.ten-.15){slam('TODAY',420,170,'#fff',t,A.sev-.15);chroma(count(900,1670,t,A.sev-.15,.7,'$'),1430,220,'#fff',1,1,0)}
  else{slam('TARGET 2029',420,170,YL,t,A.ten-.15);if(t<A.elev-.1)slam('$10K',1440,300,'#fff',t,A.ten-.05);else slam('$10K – $11K',1440,220,YL,t,A.elev-.1)}
  badge('6X',880,640,OK,t,A.elev+.35);
  flashW(p(t,A.ten,.3),'#c9d2ff',.6);vignette()}
// ---------- K3 sui: rising water
function water(t,y,amp,col,al,phase,k=1){x.save();x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.moveTo(-300,2400);for(let X=-300;X<=1380;X+=24)x.lineTo(X,y+Math.sin(X*.012*k+t*4+phase)*amp+Math.sin(X*.027+t*6.5+phase*2)*amp*.4);x.lineTo(1380,2400);x.closePath();x.fill();x.restore()}
function drop(cx,cy,s,col,a=1){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);gl(col,30);x.fillStyle=col;x.beginPath();x.moveTo(0,-s*1.5);x.bezierCurveTo(s*.4,-s*.8,s,-s*.4,s,0);x.arc(0,0,s,0,Math.PI);x.bezierCurveTo(-s,-s*.4,-s*.4,-s*.8,0,-s*1.5);x.fill();x.restore()}
function K3(t){bg(t,SC_);const fill=eio(p(t,A.see,A.ten2-A.see+.35));const splash=p(t,A.sui+.25,.8);
  const lvl=lerp(1480,1130,fill)-Math.sin(Math.PI*p(t,A.ten2,.6))*60;
  rays(CX,lvl-100,t*.4,SC_,.25+.3*fill);
  water(t,lvl+30,34+60*Math.exp(-Math.max(0,t-A.sui-.25)*3)*(splash>0?1:0),'#1b4f9c',.9,2,.8);
  const fall=ei(p(t,B3-.05,.42));
  if(t<A.sui+.25)drop(CX,lerp(-200,1330,fall),90,SC_);
  else{const cy=lvl-120+Math.sin(t*3.2)*20-eb(p(t,A.sui+.25,.7))*40+(1-eo(p(t,A.sui+.25,.5)))*230;coin3('sui',CX,cy,185*(1+.12*Math.sin(Math.PI*p(t,A.ten2,.4))),(1-eo(p(t,A.sui+.25,1)))*10+Math.sin(t*2.2)*.25,SC_)}
  water(t,lvl+80,26+90*Math.exp(-Math.max(0,t-A.sui-.25)*3)*(splash>0?1:0),'#2f7fe0',.82,0);
  if(splash>0&&splash<1)for(let i=0;i<34;i++){const a=-Math.PI/2+(R(i)-.5)*2.4,v=300+R(i+2)*700;drop(CX+Math.cos(a)*v*splash,lvl+60+Math.sin(a)*v*splash+900*splash*splash,10+R(i+3)*16,'#9fd0ff',1-splash)}
  for(let i=0;i<36;i++){const u=(t*(.25+R(i)*.35)+R(i+8))%1;const by=lerp(2000,lvl+110,u);ring(R(i+2)*1200-60+Math.sin(t*3+i)*14,by,8+R(i+5)*18,0,1,'#cfe6ff',4,.55*(1-u*.4),8)}
  const fx=p(t,A.fif-.05,1);if(fx>0)for(let i=0;i<15;i++){const q=eb(p(t,A.fif+i*.05,.35));if(q<=0)continue;const col_=i%5,row=Math.floor(i/5);drop(CX-340+col_*170,1390+row*115+Math.sin(t*5+i)*10,34*q,'#fff',.95)}
  if(t<A.see-.15){slam('SUI',420,260,SC_,t,B3+.2);slam('$0.67',640,230,'#fff',t,A.cents-.55)}
  else{slam('TARGET 2029',420,170,YL,t,A.see-.15);const s=t<A.ten2-.05?count(.67,10,t,A.see,A.ten2-A.see,'$',2):'$10';chroma(s,655,t<A.ten2?200:270,t<A.ten2?'#fff':YL,1,1+.18*Math.sin(Math.PI*p(t,A.ten2,.4)),(1-p(t,A.ten2,.4))*10)}
  if(t>A.ten2){shock(CX,630,p(t,A.ten2,.7),'#fff',800);burst(CX,630,p(t,A.ten2,1),YL,34,650)}
  badge('15X',890,850,OK,t,A.fif);
  vignette()}
// ---------- K4 hyperliquid
const MK=chartPts(34,-80,1160,760,1500,41,45),HY=[[50,1450],[100,1390],[160,1430],[240,1300],[330,1340],[430,1180],[520,1240],[610,1050],[700,1100],[780,900],[850,960],[930,740],[990,690]];
// glossy metaball liquid (scene area -180..1260 x -300..2260)
const MS=3.2,MW=450,MH=800,MC=document.createElement('canvas');MC.width=MW;MC.height=MH;
const MX=MC.getContext('2d'),MI=MX.createImageData(MW,MH),MF=new Float32Array(MW*MH);
function liquidDraw(balls,rgb,a=1,glow='#50e3c2'){if(a<=0)return;MF.fill(0);
  for(const[bx,by,br]of balls){if(br<2)continue;const cx=(bx+180)/MS,cy=(by+300)/MS,R_=br*2/MS,i0=Math.max(0,Math.floor(cx-R_)),i1=Math.min(MW-1,Math.ceil(cx+R_)),j0=Math.max(0,Math.floor(cy-R_)),j1=Math.min(MH-1,Math.ceil(cy+R_)),iR=1/(R_*R_);
    for(let j=j0;j<=j1;j++){const dy=(j-cy)*(j-cy);for(let i=i0;i<=i1;i++){const q=1-((i-cx)*(i-cx)+dy)*iR;if(q>0)MF[j*MW+i]+=q*q}}}
  const d=MI.data,TH=.5625;for(let j=1;j<MH-1;j++)for(let i=1;i<MW-1;i++){const k=j*MW+i,f=MF[k],o=k*4;const al=(f-TH+.04)/.08;if(al<=0){d[o+3]=0;continue}
    const gx=MF[k+1]-MF[k-1],gy=MF[k+MW]-MF[k-MW];const rim=Math.max(0,1-(f-TH)*3.2);const lit=(gx+gy)*7;const dep=Math.min(1,(f-TH)*.9);
    const sh=1.05-dep*.42;let r=rgb[0]*sh,g=rgb[1]*sh,b=rgb[2]*sh;const hl=Math.max(0,lit)*rim*.95+rim*rim*.22;r+=(255-r)*Math.min(1,hl);g+=(255-g)*Math.min(1,hl);b+=(255-b)*Math.min(1,hl);const sd=Math.max(0,-lit)*.55;r*=1-Math.min(.55,sd);g*=1-Math.min(.55,sd);b*=1-Math.min(.55,sd);
    d[o]=r;d[o+1]=g;d[o+2]=b;d[o+3]=255*Math.min(1,al)}
  MX.putImageData(MI,0,0);x.save();x.globalAlpha=cl(a);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';gl(glow,40);x.drawImage(MC,-180,-300,MW*MS,MH*MS);x.restore()}
const MINT=[56,214,180],BLOOD=[190,30,55];
const GL=document.createElement('canvas');GL.width=1080;GL.height=460;
function liquidText(txt_,cy,level,t,a=1){if(a<=0)return;const g=GL.getContext('2d');g.globalCompositeOperation='source-over';g.clearRect(0,0,1080,460);g.font='330px Anton';g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';g.fillText(txt_,540,240);
  g.globalCompositeOperation='source-in';g.fillStyle='#0f2a26';g.fillRect(0,0,1080,460);g.globalCompositeOperation='source-atop';
  const base=lerp(430,95,level);for(const[off,col,amp]of[[2.2,'#1d8f78',26],[0,'#50e3c2',20]]){g.fillStyle=col;g.beginPath();g.moveTo(0,460);for(let X=0;X<=1080;X+=15)g.lineTo(X,base+off*8+Math.sin(X*.016+t*6+off)*amp+Math.sin(X*.041-t*9+off)*amp*.4);g.lineTo(1080,460);g.fill()}
  for(let i=0;i<26;i++){const u=(t*(.5+R(i)*.6)+R(i+3))%1,by=lerp(450,base+25,u);g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=3;g.beginPath();g.arc(120+R(i+9)*840+Math.sin(t*4+i)*8,by,4+R(i+5)*9,0,7);g.stroke()}
  g.globalCompositeOperation='source-over';
  x.save();x.globalAlpha=cl(a);gl(HC,40);x.drawImage(GL,0,cy-240);x.shadowBlur=0;x.font='330px Anton';x.textAlign='center';x.textBaseline='middle';x.strokeStyle='#bffff0';x.lineWidth=7;x.strokeText(txt_,540,cy);x.restore()}
function pathAt(P,u){const n=(P.length-1)*cl(u),i=Math.min(P.length-2,Math.floor(n)),f=n-i;return[lerp(P[i][0],P[i+1][0],f),lerp(P[i][1],P[i+1][1],f)]}
function K4(t){bg(t,HC);const q4=eio(p(t,A.this2-.3,.55));
  // slow background droplets rising and falling
  for(let i=0;i<16;i++){const u=(t*(.12+R(i)*.2)+R(i+2))%1;drop(R(i+5)*1240-80,lerp(-250,2100,u),8+R(i+7)*18,HC,.28)}
  if(t<A.bear+.05){// droplets pour in and merge into the logo shape
    const m=eio(p(t,B4,.62)),melt=ei(p(t,A.bear-.3,.4));const w=Math.sin(t*7);
    const target=[[-215,0,128],[-150,25,105],[-75,5,66],[0,0,55],[75,-5,80],[165,-20,150],[220,25,140]];
    const balls=target.map(([dx,dy,r],i)=>{const sx=CX+(i%2?1:-1)*(520+R(i)*200),sy=-220+R(i+3)*500+(i>3?1300:0);return[lerp(sx,CX+dx,m)+Math.sin(t*6+i)*9,lerp(sy,850+dy,m)+Math.cos(t*5+i*2)*9+melt*(500+R(i)*400),r*(1+.07*Math.sin(t*8+i))]});
    for(let i=0;i<14;i++){const a=i/14*TAU+t*2.4,rd=lerp(720,330,m)+Math.sin(t*5+i)*60;balls.push([CX+Math.cos(a)*rd,850+Math.sin(a)*rd*.62+melt*700,26+R(i)*30])}
    for(let i=0;i<9;i++){const u=(t*1.1+i/9)%1;balls.push([CX-360+i*90,-260+u*u*900,34*(1-u*.5)]);balls.push([CX-360+i*90,-290,62+w*8])}
    liquidDraw(balls,MINT);const em=eb(p(t,B4+.5,.45));coin3('hype',CX,850+Math.sin(t*4)*10,215*em*(1-melt),(1-eo(p(t,B4+.5,.7)))*9,HC);shock(CX,850,p(t,B4+.55,.6),'#bffff0',700);slam('HYPERLIQUID',420,170,HC,t,B4+.2)}
  else if(q4<1){const hp_=eio(p(t,A.bear+.2,A.hun-A.bear-.15));x.save();x.globalAlpha=1-q4;
    // red market liquid draining away
    const dr=eio(p(t,A.bear-.05,A.hun-A.bear+.2));const lv=lerp(980,1700,dr);
    water(t,lv,36,'#5c0a18',.9,1.7,.8);water(t,lv+45,28,'#a3142c',.85,0);
    const red=[];for(let i=0;i<12;i++){const u=(t*.75+R(i))%1;red.push([R(i+4)*1100-10,lv+30+u*u*600,34*(1-u*.4)])}liquidDraw(red,BLOOD,1-q4,NO);
    // mint jet shooting up
    const balls=[];for(let i=0;i<=70;i++){const u=i/70;if(u>hp_)break;const[px,py]=pathAt(HY,u);balls.push([px+Math.sin(t*9-i*.45)*5,py+Math.cos(t*8-i*.5)*7,24+14*u+7*Math.sin(t*11-i*.6)])}
    const[hx,hy]=pathAt(HY,hp_);balls.push([hx,hy,92+10*Math.sin(t*10)]);
    for(let i=0;i<22;i++){const u=(t*1.3+R(i+11))%1;const[px,py]=pathAt(HY,hp_*R(i+20));balls.push([px+(R(i)-.5)*60,py+30+u*u*420,20*(1-u)+5])}
    for(let i=0;i<12;i++)balls.push([i*150-240,1890+Math.sin(t*4+i)*30,150]);
    const sp=p(t,A.hun-.05,.9);if(sp>0&&sp<1)for(let i=0;i<24;i++){const a=i/24*TAU+R(i)*.3,v=eo(sp)*(230+R(i+2)*260);balls.push([990+Math.cos(a)*v,690+Math.sin(a)*v+520*sp*sp,40*(1-sp)+7])}
    liquidDraw(balls,MINT,1-q4);
    coin3('hype',hx,hy,70,Math.sin(t*4)*.45,HC,1-q4);x.restore();
    if(t<A.hun-.15)slam('BEAR MARKET',420,170,NO,t,A.bear-.1,CX,1-q4);else{slam('$98',470,330,'#fff',t,A.hun-.1,CX,1-q4);slam('ALL TIME HIGH',690,100,HC,t,A.hun+.1,CX,1-q4);shock(990,690,p(t,A.hun,.7),'#fff',500)}}
  if(q4>0){// "$???" fills up with liquid
    const fill=eio(p(t,A.this2-.05,A.num-A.this2+.45));const z=eb(p(t,A.this2-.2,.55));
    const balls=[];for(let i=0;i<8;i++){const u=(t*1.5+i/8)%1;balls.push([CX+Math.sin(t*3)*16,700+u*u*420,34-u*10]);}balls.push([CX,690,72+8*Math.sin(t*9)]);
    for(let i=0;i<12;i++){balls.push([i*150-280,1900-fill*170+Math.sin(t*4+i*1.4)*40,155])}
    for(let i=0;i<14;i++){const u=(t*(.5+R(i)*.4)+R(i+6))%1;balls.push([R(i+8)*1100-10,1800-fill*170-u*420,18+30*(1-u)])}
    liquidDraw(balls,MINT,q4);
    coin3('hype',CX,670+Math.sin(t*3)*10,140*z,Math.sin(t*2.4)*.55,HC);
    x.save();x.translate(CX,1130);x.scale(z*(1+.04*Math.sin(Math.PI*p(t,A.num,.4))),z);x.translate(-CX,-1130);liquidText('$???',1130,fill,t,q4);x.restore();
    slam('YOUR NUMBER?',420,170,YL,t,A.this2-.05);
    const sp=p(t,A.num+.1,.9);if(sp>0&&sp<1){const b=[];for(let i=0;i<26;i++){const a=-Math.PI*(i/25),v=eo(sp)*(430+R(i)*200);b.push([CX+Math.cos(a)*v*1.2,1030+Math.sin(a)*v+700*sp*sp,34*(1-sp)+8])}liquidDraw(b,MINT)}
    shock(CX,1130,p(t,A.num+.1,.7),'#bffff0',750)}
  vignette()}
// ---------- K5 xrp circus
function wig(cx,cy,r,t,q){if(q<=0)return;const cols=['#ff2d55','#ff9500','#ffd60a','#34c759','#0a84ff','#bf5af2'];x.save();x.translate(cx,cy);const wob=Math.sin(t*9)*.03+Math.sin(Math.max(0,t-WIG-.25)*22)*.14*Math.exp(-Math.max(0,t-WIG-.25)*4);x.rotate(wob);
  const puffs=[];for(let i=0;i<=16;i++){const a=Math.PI*(.9+1.2*i/16);puffs.push([Math.cos(a)*r*1.12,Math.sin(a)*r*1.1,r*.3,i])}for(let i=0;i<=11;i++){const a=Math.PI*(1.05+.9*i/11);puffs.push([Math.cos(a)*r*1.38,Math.sin(a)*r*1.34,r*.26,i+2])}for(const s of[-1,1])for(const[dx,dy,rr_,i]of[[1.17,-.12,.3,1],[1.38,.12,.25,3],[1.14,.3,.22,5],[1.34,-.3,.24,4]])puffs.push([s*dx*r,dy*r,rr_*r,i]);
  puffs.forEach(([px,py,pr_,i],n)=>{const col=cols[(i+Math.floor(n/3))%6];const bob=Math.sin(t*7+n)*r*.018;x.save();x.translate(px,py+bob);const g=x.createRadialGradient(-pr_*.35,-pr_*.35,pr_*.1,0,0,pr_);g.addColorStop(0,'#fff');g.addColorStop(.25,col);g.addColorStop(1,col);x.fillStyle=g;x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=14;
    x.beginPath();for(let k=0;k<=24;k++){const a=k/24*TAU,rr_=pr_*(1+.09*(k%2));k?x.lineTo(Math.cos(a)*rr_,Math.sin(a)*rr_):x.moveTo(Math.cos(a)*rr_,Math.sin(a)*rr_)}x.closePath();x.fill();x.shadowBlur=0;x.strokeStyle='rgba(0,0,0,.22)';x.lineWidth=3;for(let k=0;k<3;k++){x.beginPath();x.arc(Math.cos(k*2.1+n)*pr_*.3,Math.sin(k*2.1+n)*pr_*.3,pr_*.32,k,k+4.2);x.stroke()}x.restore()});x.restore()}
function clownNose(cx,cy,r,t,q){if(q<=0)return;const honk=Math.sin(Math.max(0,t-NOSE)*26)*.22*Math.exp(-Math.max(0,t-NOSE)*4.5)+Math.sin(Math.max(0,t-A.five)*26)*.2*Math.exp(-Math.max(0,t-A.five)*4.5)*(t>A.five?1:0);const s=r*eb(q);x.save();x.translate(cx,cy);x.scale(1+honk,1-honk);const g=x.createRadialGradient(-s*.35,-s*.4,s*.05,0,0,s);g.addColorStop(0,'#ffb3b3');g.addColorStop(.3,'#ff2a2a');g.addColorStop(1,'#9c0010');x.fillStyle=g;x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=26;x.shadowOffsetY=10;x.beginPath();x.arc(0,0,s,0,TAU);x.fill();x.shadowColor='transparent';x.fillStyle='rgba(255,255,255,.85)';x.beginPath();x.ellipse(-s*.34,-s*.4,s*.2,s*.13,-.6,0,TAU);x.fill();x.restore()}
function clownXRP(cx,cy,r,t,wq,nq){coin3('xrp',cx,cy,r,0,XC_);if(wq>0)wig(cx,cy-(1-ei(cl(wq)))*900,r,t,1);clownNose(cx,cy,r*.27,t,nq)}
function balloon(t,t0,pop,cx,cy,col,label){if(t<t0)return;const q=eb(p(t,t0,.45));if(q<=0)return;if(t<pop){const by=cy+(1-q)*900+Math.sin(t*4+cx)*18;const sw=1+.18*p(t,pop-.2,.2);x.save();x.translate(cx,by);x.rotate(Math.sin(t*3+cx)*.07);x.strokeStyle='#ddd';x.lineWidth=4;x.beginPath();x.moveTo(0,170);x.quadraticCurveTo(40,260,-10,360);x.stroke();x.scale(sw,sw);const g=x.createRadialGradient(-70,-80,20,0,0,220);g.addColorStop(0,'#fff');g.addColorStop(.22,col);g.addColorStop(1,col);gl(col,30);x.fillStyle=g;x.beginPath();x.ellipse(0,0,190,170,0,0,TAU);x.fill();x.beginPath();x.moveTo(-20,166);x.lineTo(20,166);x.lineTo(0,190);x.fill();x.restore();T(label,by,label.length>5?100:130,'#101012',1,sw,0,cx);T(label,by-3,label.length>5?100:130,'#fff',1,sw,0,cx)}
  else{const u=p(t,pop,.6);if(u<1){burst(cx,cy,u,col,30,420,24);shock(cx,cy,u,'#fff',420);shards(cx,cy,u,col)}x.save();x.translate(0,ei(p(t,pop,.7))*900);T(label,cy,label.length>5?100:130,NO,1-p(t,pop+.2,.3),1,p(t,pop,.7)*1.4,cx);x.restore()}}
function curtain(t,open){for(const s of[-1,1]){x.save();const edge=lerp(540,-40,open);for(let i=0;i<8;i++){const w=130;const x0=s<0?edge-(i+1)*w+Math.sin(t*3+i)*6:1080-edge+i*w+Math.sin(t*3+i+2)*6;const g=x.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,'#4d0510');g.addColorStop(.5,'#c01a30');g.addColorStop(1,'#4d0510');x.fillStyle=g;x.fillRect(x0,-320,w+2,2700)}x.restore()}}
function spot(t,sx,a){x.save();x.globalCompositeOperation='lighter';const tx=CX+Math.sin(t*2.2+sx)*110;const g=x.createLinearGradient(sx,-200,tx,1300);g.addColorStop(0,`rgba(255,240,190,${.3*a})`);g.addColorStop(1,`rgba(255,240,190,${.04*a})`);x.fillStyle=g;x.beginPath();x.moveTo(sx-30,-300);x.lineTo(sx+30,-300);x.lineTo(tx+280,1400);x.lineTo(tx-280,1400);x.closePath();x.fill();x.restore()}
function K5(t){const fv=p(t,A.five,.5);bg(t,fv>0?YL:'#c01a30');spot(t,-60,1);spot(t,1140,1);
  const wq=p(t,WIG-.05,.35),nq=p(t,NOSE-.05,.3);const drop_=eb(p(t,B5+.02,.55));
  const small=eio(p(t,A.not1-.3,.45))-eio(p(t,A.five-.35,.4));
  const cy=lerp(-300,960,drop_)+small*330+Math.sin(t*3.4)*10;const r=225*(1-.3*small)*(1+.12*Math.sin(Math.PI*fv));
  const jump=Math.sin(Math.PI*p(t,WIG+.28,.35))*-40;
  // podium
  x.save();x.fillStyle='#1a1a22';x.strokeStyle=YL;x.lineWidth=8;gl(YL,24);x.beginPath();x.ellipse(CX,1480,330,60,0,0,TAU);x.fill();x.stroke();x.restore();
  for(let i=0;i<14;i++){const a=i/14*TAU;dot(CX+Math.cos(a)*330,1480+Math.sin(a)*60,12,(Math.floor(t*6)+i)%2?'#fff':YL,1,18)}
  if(fv>0){rays(CX,cy,t,YL,.8,24);shock(CX,cy,fv,'#fff',900);confetti(t,A.five,CX,1450,110,1.15)}
  clownXRP(CX,cy+jump,r,t,wq,nq);
  if(t>NOSE&&t<NOSE+.7){const u=p(t,NOSE,.7);T('HONK',cy-380-u*80,150,YL,1-u*u,.6+.6*eb(cl(u*2)),-.18,CX+270)}
  confetti(t,NOSE,CX,1300,60,.9);
  balloon(t,A.not1-.1,POP1,CX-200,640,NO,'$100');balloon(t,A.not2-.1,POP2,CX+190,640,'#0a84ff','$10,000');
  if(t<A.sorry-.15){if(t>A.xrp-.15)slam('XRP',400,250,'#fff',t,A.xrp-.1)}
  else if(t<A.not1-.15)slam('SORRY, ARMY',400,170,'#fff',t,A.sorry-.1);
  if(fv>0){slam('$5',460,420,'#fff',t,A.five-.05);badge('5X',880,720,OK,t,A.five2)}
  curtain(t,eio(p(t,B5+.05,.75)));
  flashW(p(t,A.five,.35),'#fff',.75);vignette()}
// ---------- K6 recap card
const RC=[['btc','$220,000',BC],['eth','$10K – $11K',EC],['sui','$10',SC_],['hype','YOUR CALL?',HC],['xrp','$5',XC_]];
function K6(t){bg(t,YL);warp(t,CX,980,.35,.35,[YL,'#fff']);
  const lo=Math.sin(Math.PI*p(t,A.low,.8)),hi=Math.sin(Math.PI*p(t,A.high,.8));
  RC.forEach(([k,v,c],i)=>{const q=eb(p(t,B6+i*.09,.5));if(q<=0)return;const y=610+i*196;const dx=(1-q)*(i%2?900:-900);x.save();x.translate(dx,hi*-26*Math.sin(i+t*30)*.3+lo*Math.sin(t*34+i)*5);
    const g=x.createLinearGradient(40,0,1040,0);g.addColorStop(0,hexa(c,.5));g.addColorStop(1,hexa(c,0));x.fillStyle=g;x.fillRect(40,y-82,1000,164);
    const sh=((t*.9-i*.13)%1.6);if(sh<1){x.globalAlpha=.25*Math.sin(Math.PI*sh);x.fillStyle='#fff';x.beginPath();const sx=40+sh*1000;x.moveTo(sx,y-82);x.lineTo(sx+90,y-82);x.lineTo(sx+40,y+82);x.lineTo(sx-50,y+82);x.fill();x.globalAlpha=1}
    if(k==='xrp')clownXRP(190,y+16,66,t,1,1);else coin3(k,190,y,76,Math.sin(t*2.6+i*1.3)*.55,c);
    T(v,y+4,v.length>8?118:142,k==='hype'?HC:'#fff',1,1+(k==='hype'?.07*Math.sin(t*9):0),0,650);x.restore()});
  slam('MY 2029',400,200,YL,t,B6);
  if(t>A.low-.1&&t<A.tell-.15){slam('TOO LOW?',1630,150,OK,t,A.low-.1,t<A.high-.4?CX:CX-260);if(t>A.high-.25)slam('TOO HIGH?',1630,130,NO,t,A.high-.2,CX+270)}
  if(t>A.tell-.2)commentBox(t,A.tell-.15,1650);
  confetti(t,B6+.25,CX,1900,50,1.2);
  vignette()}
const TRK={1:'flash',2:'whip',3:'drop',4:'zoom',5:'flash',6:'spin'};
const SCN=[[0,B1,K0],[B1,B2,K1],[B2,B3,K2],[B3,B4,K3],[B4,B5,K4],[B5,B6,K5],[B6,99,K6]];
const LOGOS=['btc','eth','sui','hype','xrp'];
