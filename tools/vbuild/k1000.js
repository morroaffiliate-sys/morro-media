const A={what:at('what'),thousand:at('thousand'),bottom:at('bottom'),y15:at('fifteen'),s170:at('seventy'),today:at('today'),f250:at('fifty'),y18:at('eighteen'),t32:at('thirtytwo'),now1:at('now'),t13:at('thirteen'),y22:at('twentytwo'),f15:at('fifteen',2),now2:at('now',2),three:at('three'),crash:at('crash'),catch_:at('catch'),bottoms:at('bottoms'),finished:at('finished'),nobody:at('nobody'),bell:at('bell'),past:at('past'),nothing:at('nothing'),best:at('best'),good:at('good'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.3,16],[A.f250,22],[A.t13,14],[A.three,10],[A.finished,16],[A.good,8]];
const BCH=[[40,700],[120,520],[200,1240],[300,1100],[380,600],[460,420],[540,1180],[640,1000],[720,520],[800,380],[880,1150],[960,1240],[1040,1050]];
function bill(cx,cy,s,a,rot=0){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.fillStyle='#1e3b26';x.strokeStyle=XG;x.lineWidth=5;gl(XG,24);x.beginPath();x.roundRect(-110,-55,220,110,12);x.fill();x.stroke();x.fillStyle=XG;x.font='64px Anton';x.textAlign='center';x.textBaseline='middle';x.fillText('$',0,4);x.restore()}
function K1(t){bg(t,BTCC);const k=eio(p(t,.1,A.bottom));lineChart(BCH,'#fff',k,1,12,false);
  [[200,1240],[540,1180],[960,1240]].forEach(([bx,by],i)=>{const q=p(t,A.bottom-.4+i*.15,.4);if(q<=0)return;ring(bx,by,40+((t*1.3+i*.3)%1)*80,0,1,XR,5,1-((t*1.3+i*.3)%1),20);const dq=ei(p(t,A.bottom-.4+i*.15,.7));bill(bx,lerp(500,by-60,dq),.6,1-p(t,A.bottom+.5+i*.15,.3),Math.sin(t*5+i)*.2)});
  slam('$1,000',420,200,XG,t,A.thousand-.3);vignette()}
function yearSc(t,t0,year,buy,val,tval,col){bg(t,col);const q=eb(p(t,t0-.2,.5));slam(year,420,190,'#fff',t,t0-.2);
  L('btc',CX,800+Math.sin(t*3)*10,110*q,1,BTCC,0);pricetag(CX,980,buy,'#fff',eb(p(t,t0+.6,.4)),1);
  const vq=p(t,tval-.6,1.1);if(vq>0){const v=Math.round(lerp(1000,val,eio(vq)));odo('$'+v.toLocaleString('en-US'),1240,170,col,t,tval-.6,.01,1);for(let i=0;i<8;i++){const u=((t*.7+i/8)%1);bill(R(i)*W,lerp(300,1700,u),.5,.6*p(t,tval-.3,.4),u*6+i)}}
  else bill(CX,1240,.9*q,1,Math.sin(t*2)*.05);vignette()}
function K2(t){yearSc(t,A.y15,'2015','$170',250000,A.f250,XG)}
function K3(t){yearSc(t,A.y18,'2018','$3,200',13000,A.t13,XG)}
function K4(t){yearSc(t,A.y22,'2022','$15,500',3000,A.three,YL);}
function K5(t){bg(t,XR);const q=eb(p(t,A.catch_-.2,.4));
  ['DEAD','OVER','FINISHED'].forEach((w,i)=>{const cq=eb(p(t,A.bottoms-.5+i*.25,.4));if(cq<=0)return;x.save();x.translate(CX+(i-1)*40,620+i*260);x.rotate((i-1)*.06);x.scale(cq,cq);x.fillStyle='#e9e4d8';gl('#000',20);x.fillRect(-380,-100,760,200);x.fillStyle='#121214';x.font='40px Anton';x.textAlign='center';x.fillText(['2015','2018','2022'][i],0,-50);x.font='96px Anton';x.fillText('BITCOIN '+w,0,50);x.restore()});
  slam('THE CATCH',400,150,'#fff',t,A.catch_-.2);vignette()}
function bellShape(cx,cy,s,col,a,rot){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.strokeStyle=col;x.lineWidth=12;gl(col,30);x.beginPath();x.moveTo(-90,60);x.quadraticCurveTo(-80,-110,0,-110);x.quadraticCurveTo(80,-110,90,60);x.lineTo(-90,60);x.stroke();x.beginPath();x.arc(0,85,18,0,7);x.stroke();x.restore()}
function K6(t){bg(t,'#8a8a96');x.fillStyle='rgba(0,0,0,.4)';x.fillRect(-W,-H,3*W,3*H);const q=eb(p(t,A.nobody-.2,.5));
  bellShape(CX,860,1.6*q,'#fff',1,Math.sin(t*1.5)*.05);nope(CX,860,200,p(t,A.bell,.4));
  if(t>A.past-.3){const fq=p(t,A.past-.3,.6);x.save();x.globalAlpha=.7*(1-p(t,A.nothing,.6));lineChart(BCH.map(([a,b])=>[a,b*.5+700]),'#9a9aa8',1,fq,8,false);x.restore();T('NO GUARANTEE',1450,90,'#fff',p(t,A.past,.4))}
  particles(t,'#fff',.25);vignette()}
function K7(t){bg(t,XG);const k=eio(p(t,A.best-.3,1.6));const pts=[[80,700],[220,900],[340,1250],[460,1150],[600,950],[760,800],[960,480]];lineChart(pts,XG,k,1,16,true);
  const mood=k<.35?'#ff4d5e':(k<.6?YL:XG);dot(340,1250,22,XR,p(t,A.best,.3),30);if(t>A.best+.2)ring(340,1250,40+((t*1.3)%1)*90,0,1,XR,5,(1-((t*1.3)%1))*p(t,A.best+.2,.3),20);
  slam('BEST MOMENTS',380,140,'#fff',t,A.best-.2);if(t>A.good-.2)heart(CX+300,700,90,XG,p(t,A.good-.2,.3));vignette()}
function K8(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'zoom',2:'whip',3:'whip',4:'flash',5:'push',6:'zoom',7:'soft'};
const SCN=[[0,A.y15-.3,K1],[A.y15-.3,A.y18-.3,K2],[A.y18-.3,A.y22-.35,K3],[A.y22-.35,A.catch_-.3,K4],[A.catch_-.3,A.nobody-.3,K5],[A.nobody-.3,A.best-.4,K6],[A.best-.4,A.fol-.3,K7],[A.fol-.3,99,K8]];
