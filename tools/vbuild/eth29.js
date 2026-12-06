const EC='#8c8cff';
const A={y29:at('twentynine'),play:at('play'),right:at('right'),thirteen:at('thirteen'),still:at('still'),stable:at('stablecoins'),token:at('tokenized'),defi:at('decentralized'),but:at('but'),comp:at('competition'),real:at('real'),bear:at('bear'),nine:at('nine'),base:at('base'),five:at('five'),bull:at('bull'),ten:at('ten'),i:at('i'),hold:at('hold'),myself:at('myself'),week:at('week'),cycle:at('cycle'),these:at('these'),prom:at('promises'),only:at('only'),pain:at('pain'),bull2:at('bull',2),bear2:at('bear',2),tell:at('tell'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.5,20],[A.y29,12],[A.thirteen,10],[A.real,14],[A.nine,10],[A.ten,22],[A.pain,12]];
function E1(t){bg(t,EC);const q=eb(p(t,.4,.6));for(let i=0;i<3;i++){x.save();x.translate(CX,980);x.rotate(t*(.4+i*.25)*(i%2?-1:1));x.scale(1,.35);ring(0,0,260+i*90,0,1,EC,5,q*.5,24);x.restore();const a=t*(1.2-i*.3)+i*2;dot(CX+Math.cos(a)*(260+i*90),980+Math.sin(a)*(260+i*90)*.35,10,'#fff',q)}
  L('eth',CX,980+Math.sin(t*3)*10,lerp(40,190,eo(p(t,.4,.7))),1,EC,0);const yr=Math.round(lerp(2026,2029,eio(p(t,.7,A.y29-.6))));slam(String(yr),470,230,yr===2029?YL:'#fff',t,.6);if(t>A.y29)burst(CX,470,p(t,A.y29,.8),YL,22,380);vignette()}
function E2(t){bg(t,XR);candlesBG(t,.12);const k=eio(p(t,A.right-.3,1.3));lineChart([[60,560],[220,640],[360,600],[520,900],[640,860],[900,1250]],XR,k,1,18,true);
  if(k>.9){pricetag(760,1120,'$1,300','#fff',1,eb(p(k,.9,.1)));L('eth',900,1250+Math.sin(t*4)*8,70,1,EC)}vignette()}
function E3(t){bg(t,EC);const q=eb(p(t,A.still-.3,.5));L('eth',CX,940,150*q*(1+.03*Math.sin(t*4)),1,EC,0);ring(CX,940,200,t,1,EC,6,q*.6,30);
  const items=[['usdt',A.stable-.1,0],['usdc',A.stable+.15,1],['goldbar',A.token-.1,2],['house',A.token+.2,3],['bank',A.defi,4],['doc',A.defi+.25,5]];
  items.forEach(([k,t0,i])=>{const iq=eb(p(t,t0,.45));if(iq<=0)return;const a=i/6*6.283+t*.25,r=380;const px=CX+Math.cos(a)*r,py=940+Math.sin(a)*r*.9;line(CX,940,px,py,EC,4,.4*iq,[12,12],-t*60);
    if(['usdt','usdc','goldbar'].includes(k))L(k,px,py,62*iq,1,EC);else ic(k,px,py,110*iq,'#fff',1)});
  for(let i=0;i<6;i++){const u=((t*.8+i/6)%1);const a=i/6*6.283+t*.25;dot(lerp(CX+Math.cos(a)*380,CX,u),lerp(940+Math.sin(a)*342,940,u),6,YL,q*Math.sin(u*Math.PI))}vignette()}
function E4(t){bg(t,XR);const q=eb(p(t,A.comp-.3,.5));const push=Math.sin(t*3)*20;
  L('eth',CX-150+push*.3,960,140*eb(p(t,A.but-.2,.4)),1,EC,0);
  ['sol','sui','ada','bnb'].forEach((k,i)=>{const iq=eb(p(t,A.comp-.2+i*.12,.4));const a=-.9+i*.6;const r=lerp(700,330,iq);L(k,CX-150+Math.cos(a)*r+120,960+Math.sin(a)*r,70*iq,1,XR,0);if(iq>.5)line(CX-150+Math.cos(a)*(r-80)+120,960+Math.sin(a)*(r-80),CX-150+Math.cos(a)*170,960+Math.sin(a)*170,XR,6,.6*(.5+.5*Math.sin(t*10+i)))});
  slam('COMPETITION',420,150,XR,t,A.comp-.1);vignette()}
function E5(t){bg(t,YL);const bars=[[A.nine-.5,'$900',XR,.12,'BEAR'],[A.five-.5,'$5,000',YL,.5,'BASE'],[A.ten-.5,'$10,000',XG,1,'BULL']];
  bars.forEach(([t0,lab,col,h,nm],i)=>{const q=eio(p(t,t0,.8));const cx=CX+(i-1)*300,hh=q*780*h+20;x.save();x.fillStyle=hexa(col,.9);gl(col,30);x.fillRect(cx-90,1450-hh,180,hh);x.restore();if(q>0){pricetag(cx,1450-hh-80,lab,col,eb(p(t,t0+.5,.3)),.82);T(nm,1530,64,col,p(t,t0-.2,.3),1,0,cx)}});
  line(80,1450,1000,1450,'#fff',6,.6);if(t>A.ten)fireworks(t,A.ten);L('eth',CX,520+Math.sin(t*3)*10,70*eb(p(t,A.bear-.4,.4)),1,EC);vignette()}
function E6(t){bg(t,'#8a8a96');x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-W,-H,3*W,3*H);
  const q=eb(p(t,A.hold-.3,.5));ic('wallet',CX,780,340*q,'#fff',1);for(let i=0;i<4;i++){const iq=eb(p(t,A.hold+i*.1,.35));L('eth',CX-120+i*80,700-Math.sin(t*3+i)*10-iq*60,46*iq,1,EC)}
  const w=eb(p(t,A.week-.4,.4));if(w>0){pricetag(CX-230,1220,'1 WEEK','#9a9aa8',w,1);nope(CX-230,1220,100,p(t,A.week,.4))}
  const c=eb(p(t,A.cycle-.4,.4));if(c>0){pricetag(CX+230,1220,'NEXT CYCLE',XG,c,1);check(CX+230,1340,60,XG,p(t,A.cycle,.4))}particles(t,'#fff',.3);vignette()}
function E7(t){const pq=p(t,A.pain-.4,.4);bg(t,pq>0?XR:'#8a8a96');
  ['$900','$5,000','$10,000'].forEach((s,i)=>pricetag(CX+(i-1)*300,560,s,[XR,YL,XG][i],eb(p(t,A.these-.2+i*.1,.4))*(1-p(t,A.only-.2,.3))*.9,.85));if(t<A.only)T('NOT PROMISES',720,90,'#fff',p(t,A.prom-.2,.3)*(1-p(t,A.only-.2,.3)));
  if(t>A.only-.3){const k=t-A.only;const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push([60+u*960,1000+Math.sin(u*30+k*6)*lerp(30,170,pq)*Math.sin(u*Math.PI)])}x.save();x.strokeStyle=XR;x.lineWidth=8;gl(XR,30);x.globalAlpha=p(t,A.only-.3,.3);x.beginPath();pts.forEach((pp,i)=>i?x.lineTo(pp[0],pp[1]):x.moveTo(pp[0],pp[1]));x.stroke();x.restore();
    L('eth',CX,1000,110*eb(p(t,A.only-.2,.4)),1,EC,0);ring(CX,1000,150,t,1,'#fff',6,.6,30);slam('HOLD',1340,170,'#fff',t,A.only)}
  vignette()}
function E8(t){versus(t,{l:A.bull2,r:A.bear2,com:A.tell},XG,XR,'BULL','BEAR',(cx,cy,tt)=>{L('eth',cx,cy,120,1,XG);arrows(tt,XG,1,3,.6,cy+200,.3)},(cx,cy,tt)=>{L('eth',cx,cy,120,1,XR,Math.sin(tt*6)*.1)});slam('ETHEREUM 2029',380,130,'#fff',t,A.bull2-.3)}
function E9(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'zoom',2:'whip',3:'flash',4:'push',5:'zoom',6:'soft',7:'whip',8:'soft'};
const SCN=[[0,A.right-.3,E1],[A.right-.3,A.still-.3,E2],[A.still-.3,A.but-.25,E3],[A.but-.25,A.bear-.3,E4],[A.bear-.3,A.i-.3,E5],[A.i-.3,A.these-.3,E6],[A.these-.3,A.bull2-.5,E7],[A.bull2-.5,A.fol-.3,E8],[A.fol-.3,99,E9]];
