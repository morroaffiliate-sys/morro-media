const A={map:at('map'),base:at('base'),f48:at('fortyeight'),broke:at('broke'),f43:at('fortythree'),faster:at('faster'),next:at('next'),t38:at('thirtyeight'),below:at('below'),door:at('door'),thirties:at('thirties'),and:at('and'),max:at('max'),pain:at('pain'),t24:at('twentyfour'),does:at('does'),no:at('no'),but:at('but'),know:at('know'),thats:at('thats'),buy:at('buy'),steps:at('steps'),once:at('once'),plan:at('plan'),panic:at('panic'),where:at('where'),tell:at('tell'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[A.broke,30],[A.f43,14],[A.t38,10],[A.door+.2,12],[A.t24,20],[A.no,16],[A.panic,10]];
const LV=[[48,'$48K'],[43,'$43K'],[38,'$38K'],[32,'$30–34K'],[24,'$24K']];
const MY=v=>lerp(560,1480,(50-v)/27);
function pathPts(){return [[200,MY(50)],[760,MY(48)],[300,MY(43)],[780,MY(38)],[260,MY(32)],[700,MY(24)]]}
// M1: the map unfolds
function M1(t){bg(t,BTCC);const u=t;const un=eio(p(u,.1,1.2));
  x.save();x.globalAlpha=.9;x.translate(CX,1000);x.scale(lerp(.2,1,un),1);x.translate(-CX,-1000);x.fillStyle='rgba(247,147,26,.06)';x.strokeStyle=hexa(BTCC,.5);x.lineWidth=4;x.beginPath();x.roundRect(90,480,900,1060,30);x.fill();x.stroke();x.restore();
  const pts=pathPts();const k=eio(p(u,.6,A.base-.6));for(let i=1;i<pts.length;i++){const q=cl(k*5-(i-1));if(q<=0)break;line(pts[i-1][0],pts[i-1][1],lerp(pts[i-1][0],pts[i][0],q),lerp(pts[i-1][1],pts[i][1],q),'#fff',6,.7,[18,16],-t*40);if(q>=1){dot(pts[i][0],pts[i][1],16,i==5?XR:YL,1,30);T(LV[i-1][1],pts[i][1]+20+(pts[i][0]>CX?0:0),56,i==5?XR:YL,eo(p(k*5-(i-1),1,.6)),1,0,pts[i][0]+(pts[i][0]>CX?-170:170))}}
  L('btc',pts[0][0],pts[0][1],70*eb(p(u,.3,.5)),1,BTCC,t*.5);
  slam('MY BOTTOM MAP',360,150,'#fff',t,.15);vignette()}
// M2: 48K breaks, 43K faster
function M2(t){const br=p(t,A.broke-.1,.3);bg(t,br>0?XR:YL);candlesBG(t,.1);
  const y48=860,y43=1260;const fall=ei(p(t,A.broke,A.f43-A.broke+.1));
  if(br<=0){level(y48,YL,'$48K',eo(p(t,A.base,.5)),t);ring(CX,y48-130,120,0,eo(p(t,A.f48-.2,.6)),YL,10,1,30);T('BASE CASE',500,90,YL,p(t,A.base-.1,.3))}
  else{line(-60,y48,CX-80-br*60,y48+br*40,XR,12,1-p(t,A.f43,.5));line(CX+80+br*60,y48+br*40,W+60,y48,XR,12,1-p(t,A.f43,.5));shards(CX,y48,br,XR);if(br<1)flashW(br,XR,.6);slam('BROKE',480,200,XR,t,A.broke-.1)}
  const cy=lerp(y48-130,y43-130,fall);L('btc',CX,cy+Math.sin(t*7)*(1-br)*6,110,1,BTCC,fall*6);
  if(fall>0&&fall<1)for(let i=0;i<8;i++)line(CX-90+i*26,cy-160-R(i)*120,CX-90+i*26,cy-360-R(i)*160,'#fff',4,.5*Math.sin(fall*Math.PI));
  if(t>A.f43-.15){level(y43,'#fff','$43K',1,t);shock(CX,y43,p(t,A.f43,.6),'#fff',500);slam('FASTER',480,200,XR,t,A.faster-.1)}
  vignette()}
// M3: next 38K, door to low 30s
function M3(t){bg(t,XR);const dq=eio(p(t,A.door-.2,.9));
  const y38=760;level(y38,YL,'$38K',eo(p(t,A.next-.2,.5)),t);icon('target',CX,y38,160*eb(p(t,A.t38-.2,.4))*(1+.05*Math.sin(t*8)),YL,1);ring(CX,y38,100+((t*1.2)%1)*120,0,1,YL,5,1-((t*1.2)%1),24);
  if(t>A.below-.3){const gx=CX,gy=1220;x.save();x.globalAlpha=p(t,A.below-.3,.4);const g=x.createRadialGradient(gx,gy,10,gx,gy,420);g.addColorStop(0,hexa(XR,.55*dq));g.addColorStop(1,hexa(XR,0));x.fillStyle=g;x.fillRect(gx-460,gy-460,920,920);
    x.strokeStyle='#fff';x.lineWidth=8;gl('#fff',24);x.strokeRect(gx-170,gy-260,340,500);x.fillStyle='#1a1a20';x.save();x.translate(gx-170,0);x.scale(1-dq*.85,1);x.fillRect(0,gy-260,340,500);x.restore();x.restore();
    if(dq>.3)T('$30–34K',gy+20,90,XR,p(dq,.3,.4),1,0,gx);for(let i=0;i<10;i++){const u=((t*.7+i/10)%1);dot(gx+(R(i)-.5)*260,gy+240-u*480,4,XR,dq*Math.sin(u*Math.PI))}}
  slam('NEXT',420,160,'#fff',t,A.next-.15);vignette()}
// M4: max pain 24K (whisper)
function M4(t){bg(t,'#5a0d14');x.fillStyle='rgba(0,0,0,.45)';x.fillRect(-W,-H,3*W,3*H);
  const dv=eio(p(t,A.and-.1,A.t24-A.and+.4));for(let i=0;i<5;i++){const y=lerp(500,1700,i/4)-dv*900+400;const v=48-i*6;level(y,hexa('#ffffff',.5),'$'+v+'K',.4,t,140,940,44)}
  const hb=1+.08*Math.max(0,Math.sin(t*7))**8;const q=eb(p(t,A.t24-.25,.5));if(q>0){x.save();x.translate(CX,1080);x.scale(q*hb,q*hb);gl(XR,60);T('$24K',0,280,XR,1,1,0,0);x.restore();level(1260,XR,'',q,t)}
  T('MAX PAIN',560,110,'#fff',p(t,A.max-.1,.4)*(.75+.25*Math.sin(t*3)));particles(t,XR,.35);vignette()}
// M5: does it have to go there? No. But I want a plan
function M5(t){const n=p(t,A.no-.1,.2);bg(t,n>0?XG:'#8a8a96');
  if(t<A.but-.2){for(let i=0;i<3;i++){const q=eb(p(t,A.does+i*.15,.35));T('?',lerp(620,820,i%2)+Math.sin(t*4+i)*20,(i*120+240)*q,'#fff',.7*cl(q)*(1-n),1,Math.sin(t*2+i)*.3,240+i*300)}
    if(n>0){chroma('NO.',820,330,XG,1,lerp(1.6,1,eb(p(t,A.no-.1,.4))),(1-eo(p(t,A.no,.5)))*20)}}
  else{const q=eb(p(t,A.but-.2,.5));person(CX,1060,1.4,q,t,XG,[0,-1],3);for(let i=0;i<3;i++){const cq=p(t,A.know+i*.22,.35);x.save();x.globalAlpha=cq;card(CX,560+i*120,520,96,XG,1);x.restore();check(CX-200,560+i*120,40,XG,p(t,A.know+.15+i*.22,.3));T(['IF 43K','IF 38K','IF 24K'][i],578+i*120,56,'#fff',cq,1,0,CX+40)}}
  vignette()}
// M6: buy spot in steps
function M6(t){bg(t,YL);const sp=eo(p(t,A.steps-.2,.6));
  const ys=[700,880,1060,1240];const lb=['$43K','$38K','$32K','$24K'];
  for(let i=0;i<4;i++){const q=eb(p(t,A.buy-.2+i*.15,.4));if(q<=0)continue;level(ys[i],YL,lb[i],q,t,120,1000,52);const fill=p(t,A.steps+i*.25,.4);x.save();x.translate(260,ys[i]);x.scale(q,q);x.fillStyle='#17171d';x.strokeStyle=YL;x.lineWidth=6;gl(YL,24);x.beginPath();x.roundRect(-110,-48,220,96,20);x.fill();x.stroke();x.fillStyle=YL;x.beginPath();x.roundRect(-104,-42,208*fill,84,16);x.fill();x.restore();T('25%',ys[i]+22,54,fill>.5?'#121214':YL,q,1,0,260)}
  if(t>A.once-.5){const q=eb(p(t,A.once-.5,.4));x.save();x.globalAlpha=q;T('ALL IN',1440,110,XR,1);x.restore();nope(CX,1400,120,p(t,A.once-.2,.4))}
  slam('STEPS',440,190,YL,t,A.steps-.25);vignette()}
// M7: a plan beats panic
function M7(t){const pq=p(t,A.panic-.1,.3);bg(t,pq>0?XG:YL);
  const q=eb(p(t,A.plan-.25,.5));x.save();x.translate(CX-170,980);x.rotate(-.06);x.scale(q,q);card(0,0,300,380,YL,1);for(let i=0;i<4;i++){line(-90,-120+i*80,100,-120+i*80,'#fff',8,.6);check(-120,-120+i*80,26,XG,p(t,A.plan+i*.12,.3))}x.restore();
  const rq=eb(p(t,A.beats-.2,.4));for(let i=0;i<5;i++){const xx=CX+230+(R(i)-.5)*240,yy=900+(R(i+3)-.5)*400;const hit=p(t,A.panic+i*.06,.3);if(hit<.2)bubbleTxt(['SELL','HELP','PANIC','RIP','OUT'][i],xx+Math.sin(t*30+i)*6,yy,XR,rq,1);burst(xx,yy,hit,XR,12,200)}
  slam('PLAN > PANIC',460,170,'#fff',t,A.plan-.2);vignette()}
function M8(t){bg(t,BTCC);const ys=[700,850,1000,1150];const lb=['$43K','$38K','$32K','$24K'];
  for(let i=0;i<4;i++){const q=eb(p(t,A.where-.2+i*.12,.4));pricetag(CX+(i%2?150:-150)+Math.sin(t*2+i)*14,ys[i],lb[i],[YL,YL,XR,XR][i],q,q)}
  L('btc',CX,520+Math.sin(t*3)*12,90*eb(p(t,A.where-.3,.4)),1,BTCC,Math.sin(t)*.2);slam('THE BOTTOM?',380,150,'#fff',t,A.where);commentBox(t,A.tell-.2,1420);vignette()}
function M9(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'zoom',2:'drop',3:'push',4:'flash',5:'whip',6:'zoom',7:'push',8:'soft'};
const SCN=[[0,A.base-.3,M1],[A.base-.3,A.next-.3,M2],[A.next-.3,A.and-.25,M3],[A.and-.25,A.does-.25,M4],[A.does-.25,A.thats-.25,M5],[A.thats-.25,A.plan-.3,M6],[A.plan-.3,A.where-.3,M7],[A.where-.3,A.fol-.3,M8],[A.fol-.3,99,M9]];
