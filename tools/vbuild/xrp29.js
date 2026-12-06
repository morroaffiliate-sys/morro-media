const A={where:at('where'),y29:at('twentynine'),today:at('today'),s74:at('seventyfour'),far:at('far'),ath:at('alltime'),three1:at('three'),if1:at('if'),stalls:at('stalls'),weak:at('weak'),fifty:at('fifty'),if2:at('if',2),cycle:at('cycle'),inst:at('institutions'),three2:at('three',2),table:at('table'),every:at('everything'),lines:at('lines'),eight:at('eight'),last:at('last'),lot:at('lot'),scen:at('scenarios'),prom:at('promises'),have:at('have'),plan:at('plan'),three3:at('three',3),which:at('which'),tell:at('tell'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.3,20],[A.s74,10],[A.fifty,16],[A.three2,12],[A.eight,24],[A.three3,10]];
// P1 time jump to 2029
function P1(t){bg(t,XW);const u=t;for(let i=0;i<40;i++){const z=((t*.6+R(i))%1);const a=R(i+3)*6.283;const r=lerp(30,900,z*z);line(CX+Math.cos(a)*r,980+Math.sin(a)*r,CX+Math.cos(a)*r*1.12,980+Math.sin(a)*r*1.12,'#fff',3,z*.8)}
  const yr=Math.round(lerp(2026,2029,eio(p(u,.3,A.y29-.1))));XL(CX,980,lerp(60,190,eo(p(u,0,.8)))*(1+.04*Math.sin(t*6)),1,'#fff',t*.4);
  ring(CX,980,240,t,1,'#fff',6,.6,30);slam(String(yr),470,230,yr===2029?YL:'#fff',t,.1);if(yr===2029){flashW(p(t,A.y29,.3),YL,.4);burst(CX,470,p(t,A.y29,.8),YL,22,380)}vignette()}
// P2 today vs ATH
function P2(t){bg(t,XW);const q=eo(p(t,A.today-.2,.6));
  const hq=eio(p(t,A.far-.2,1.1));x.save();x.fillStyle=hexa(YL,.85);gl(YL,30);const hh=hq*800;x.fillRect(CX+120,1450-hh,180,hh);x.fillStyle='#fff';gl('#fff',24);const nh=q*180;x.fillRect(CX-300,1450-nh,180,nh);x.restore();
  line(80,1450,1000,1450,'#fff',6,.6);pricetag(CX-210,1450-nh-90,'$0.74','#fff',q,q);if(hq>.8)pricetag(CX+210,650-0,'$3.65',YL,p(hq,.8,.2),1);
  if(hq>.5){line(CX-120,1450-nh-150,CX+110,700,XR,6,p(hq,.5,.3),[18,14],-t*40);T('-80%',1000,100,XR,p(hq,.6,.3),1,-.3,CX)}
  XL(CX-210,1450-nh-230+Math.sin(t*3)*8,60*q,1,'#fff');vignette()}
function scen(t,s0,t0,col,target,ypath){bg(t,col);const k=eio(p(t,s0,t0-s0+.2));
  const pts=[[80,1150],[220,1120],[330,1170],[440,1100]].concat(ypath);lineChart(pts,col,k,1,18,true);const e=pts[pts.length-1];
  if(k>.95){pricetag(e[0]-60,e[1]-110,target,col,1,eb(p(k,.95,.05)));ring(e[0],e[1],50+((t*1.4)%1)*80,0,1,col,5,1-((t*1.4)%1),20)}
  const kk=k*(pts.length-1);const j=Math.min(pts.length-2,Math.floor(kk)),f=kk-j;XL(lerp(pts[j][0],pts[j+1][0],f)-(k>.95?110:0),lerp(pts[j][1],pts[j+1][1],f)+(k>.95?40:-80)+Math.sin(t*4)*8,56,1,col)}
function P3(t){numBG('1',t,A.if1-.3,XR);scen(t,A.if1-.2,A.fifty,XR,'$0.50',[[600,1260],[760,1220],[960,1360]]);slam('BEAR',420,190,XR,t,A.if1-.1);
  if(t>A.stalls-.1){for(let i=0;i<5;i++){const q=p(t,A.stalls-.1+i*.1,.3);ic('cube',200+i*170,620,70,'#9a9aa8',q*.6,Math.sin(t+i)*.2)}nope(CX,620,90,p(t,A.stalls+.3,.4))}vignette()}
function P4(t){numBG('2',t,A.if2-.3,YL);scen(t,A.if2-.2,A.three2,YL,'$3',[[600,900],[720,960],[960,620]]);slam('BASE',420,190,YL,t,A.if2-.1);
  for(let i=0;i<3;i++){const q=eb(p(t,A.inst-.2+i*.15,.4));ic('bank',260+i*280,640+Math.sin(t*2+i)*8,110*q,'#fff',1)}vignette()}
function P5(t){numBG('3',t,A.every-.4,XG);scen(t,A.every-.3,A.eight,XG,'$8',[[560,800],[700,860],[960,420]]);slam('BULL',420,190,XG,t,A.every-.2);if(t>A.eight){fireworks(t,A.eight);flashW(p(t,A.eight,.3),XG,.5)}vignette()}
// P6 whisper: needs a lot to go right; scenarios not promises
function P6(t){bg(t,'#8a8a96');x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-W,-H,3*W,3*H);
  for(let i=0;i<9;i++){const q=eb(p(t,A.lot-.4+i*.08,.35));const c=i%3,r=Math.floor(i/3);x.save();x.translate(CX-260+c*260,700+r*170);x.scale(q,q);card(0,0,220,130,XG,1);check(0,0,40,XG,p(t,A.lot+.2+i*.08,.3));x.restore()}
  const sc=p(t,A.scen-.2,.4);if(sc>0){['$0.50','$3','$8'].forEach((s,i)=>pricetag(CX+(i-1)*300,1330,s,[XR,YL,XG][i],sc*.8,.85));T('NOT PROMISES',1480,80,'#fff',p(t,A.prom-.2,.3))}
  particles(t,'#fff',.3);vignette()}
// P7 plan for all three
function P7(t){bg(t,YL);const tg=[['$0.50',XR],['$3',YL],['$8',XG]];
  tg.forEach(([s,c],i)=>{const q=eb(p(t,A.have-.2+i*.15,.4));const y=720+i*230;pricetag(CX+80,y,s,c,q,1.1);x.save();x.globalAlpha=q;x.strokeStyle='#fff';x.lineWidth=6;x.strokeRect(CX-330,y-45,90,90);x.restore();check(CX-285,y,48,XG,p(t,A.three3-.3+i*.18,.35))});
  slam('PLAN',420,200,YL,t,A.plan-.2);vignette()}
function P8(t){bg(t,'#8a8a96');[['$0.50',XR],['$3',YL],['$8',XG]].forEach(([s,c],i)=>{const q=eb(p(t,A.which-.2+i*.12,.4));const pul=1+.08*Math.max(0,Math.sin(t*4-i*2));pricetag(CX+(i-1)*310,900+Math.sin(t*2+i)*16,s,c,q,q*pul)});
  XL(CX,620,90*eb(p(t,A.which-.3,.4)),1,'#fff',Math.sin(t)*.2);commentBox(t,A.tell-.2,1380);vignette()}
function P9(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'zoom',2:'push',3:'whip',4:'whip',5:'flash',6:'zoom',7:'push',8:'soft'};
const SCN=[[0,A.today-.3,P1],[A.today-.3,A.if1-.3,P2],[A.if1-.3,A.if2-.3,P3],[A.if2-.3,A.every-.4,P4],[A.every-.4,A.last-.3,P5],[A.last-.3,A.have-.3,P6],[A.have-.3,A.which-.3,P7],[A.which-.3,A.fol-.3,P8],[A.fol-.3,99,P9]];
