const A={script:at('script'),first:at('first'),denial:at('denial'),dip:at('dip'),then1:at('then'),panic:at('panic'),collapse:at('collapse'),news:at('news'),then2:at('then',2),capit:at('capitulation'),people:at('people'),sell:at('sell'),never:at('never'),then3:at('then',3),silence:at('silence'),nobody:at('nobody'),in_:at('in'),cycles:at('cycles'),s75:at('seventyfive'),e85:at('eightyfive'),later:at('later'),recovered:at('recovered'),that:at('that'),history:at('history'),guarantee:at('guarantee'),question:at('question'),whether:at('whether'),still:at('still'),there:at('there'),which:at('which'),tell:at('tell'),fol:at('follow'),end:WD[WD.length-1][0]+.75};
const SHK=[[.4,14],[A.panic,18],[A.collapse,16],[A.capit,22],[A.e85,12],[A.still,8]];
function page(cx,cy,s,a,rot){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.fillStyle='#e9e4d8';gl('#000',30);x.fillRect(-220,-290,440,580);x.fillStyle='#9a958a';for(let i=0;i<9;i++)x.fillRect(-170,-220+i*52,(i%3==2?220:340),14);x.restore()}
function B1(t){bg(t,BTCC);const q=eb(p(t,.1,.5));for(let i=0;i<3;i++)page(CX+(i-1)*40,1000+i*8,q*.95,1,(i-1)*.08+Math.sin(t+i)*.02);
  const k=eio(p(t,.4,A.script));[[XR,0],['#fff',1],[YL,2]].forEach(([c,i])=>{lineChart([[160,760],[300,860],[420,1160],[560,1240],[700,1080],[920,700]].map(([a,b])=>[a+i*14,b+i*30]),c,k,.8,8,false)});
  L('btc',CX,500+Math.sin(t*3)*10,90*q,1,BTCC);slam('THE SCRIPT',1500,150,'#fff',t,A.script-.3);vignette()}
function B2(t){numBG('1',t,A.first-.3,'#fff');bg(t,'#8a8a96');const k=eio(p(t,A.first-.2,1.2));lineChart([[100,700],[300,620],[460,820],[600,760],[760,880],[960,860]],'#fff',k,1,12,false);
  person(CX,1200,1.3,eb(p(t,A.denial-.3,.4)),t,'#9a9aa8',[.5,-.8],1);if(t>A.dip-.2)bubbleTxt('JUST A DIP',CX+200,980,'#fff',1,eb(p(t,A.dip-.3,.4))*1.3);slam('DENIAL',420,190,'#fff',t,A.denial-.2);vignette()}
function B3(t){numBG('2',t,A.then1-.3,XR);bg(t,XR);const k=eio(p(t,A.panic-.2,1));lineChart([[60,560],[240,620],[380,580],[540,960],[680,900],[1000,1450]],XR,k,1,18,true);
  for(let i=0;i<6;i++){const q=p(t,A.news-.4+i*.1,1.4);if(q<=0||q>=1)continue;x.save();x.translate(lerp(-200,W+200,q)+Math.sin(i)*80,500+R(i)*800);x.rotate(q*4+i);x.globalAlpha=Math.sin(q*Math.PI);x.fillStyle='#e9e4d8';x.fillRect(-90,-60,180,120);x.fillStyle=XR;x.fillRect(-70,-40,140,22);x.restore()}
  slam('PANIC',420,200,XR,t,A.panic-.2);vignette()}
function B4(t){numBG('3',t,A.then2-.3,XR);bg(t,XR);const q=eb(p(t,A.capit-.4,.5));x.save();x.translate(CX+250,1050);x.scale(q,q);x.strokeStyle='#fff';x.lineWidth=10;gl('#fff',24);x.strokeRect(-130,-230,260,460);x.fillStyle='rgba(255,255,255,.15)';x.fillRect(-130,-230,260,460);x.restore();
  for(let i=0;i<4;i++){const wq=eio(p(t,A.people-.2+i*.2,1.1));person(lerp(CX-380,CX+250,wq),1100,.55,(1-p(wq,.85,.15))*eb(p(t,A.people-.3+i*.2,.3)),t,XR,[1,0],i+3)}
  for(let i=0;i<8;i++){const fq=ei(p(t,A.sell-.2+i*.07,.8));L('btc',200+i*90,lerp(800,1700,fq),36,1-p(fq,.8,.2),XR,fq*5)}
  slam('CAPITULATION',420,150,XR,t,A.capit-.25);if(t>A.never-.2)bubbleTxt('NEVER AGAIN',CX-200,860,XR,1,eb(p(t,A.never-.3,.4))*1.2);vignette()}
function B5(t){numBG('4',t,A.then3-.3,'#9a9aa8');bg(t,'#5a5a66');x.fillStyle='rgba(0,0,0,.45)';x.fillRect(-W,-H,3*W,3*H);snow(t,.6);
  line(80,1000,1000,1000+Math.sin(t*2)*4,'#9a9aa8',6,eo(p(t,A.silence-.3,.8)));for(let i=0;i<5;i++){const u=p(t,A.nobody-.4+i*.15,1.2);ic('bubble',220+i*160,lerp(700,600,u),70,'#9a9aa8',.6*(1-u))}
  T('SILENCE',480,170,'#d0d0d8',p(t,A.silence-.2,.6)*.85);vignette()}
function B6(t){bg(t,BTCC);const cyc=[['2014','-85%',.85],['2018','-84%',.84],['2022','-77%',.77]];
  cyc.forEach(([y,l,d],i)=>{const cx=CX+(i-1)*310;const q=eio(p(t,A.cycles-.3+i*.3,.9));const hh=q*d*700;x.save();x.fillStyle=hexa(XR,.85);gl(XR,26);x.fillRect(cx-80,620,160,hh);x.restore();T(y,580,64,'#fff',p(t,A.cycles-.4+i*.3,.3),1,0,cx);if(q>.8)T(l,620+hh+70,64,XR,p(q,.8,.2),1,0,cx);
    const rq=eio(p(t,A.recovered-.4+i*.15,.7));if(rq>0){line(cx,620+hh,cx,lerp(620+hh,520,rq),XG,14,1);dot(cx,lerp(620+hh,520,rq),16,XG)}});
  L('btc',CX,1550+Math.sin(t*3)*8,60*eb(p(t,A.in_-.3,.4)),1,BTCC);vignette()}
function B7(t){const s=p(t,A.question-.3,.4);bg(t,s>0?XG:'#8a8a96');
  if(s<1){x.save();x.globalAlpha=1-s;stampTxt('NO GUARANTEE',880,'#fff',p(t,A.guarantee-.2,.4));T('HISTORY',700,120,'#9a9aa8',p(t,A.history-.2,.3));x.restore()}
  if(s>0){person(CX,1150,1.5,eb(p(t,A.question-.3,.5)),t,XG,[0,-1],7);for(let i=0;i<14;i++){const u=((t*.4+i/14)%1);dot(CX+Math.cos(i)*lerp(200,520,u),1000+Math.sin(i)*lerp(200,520,u),5,XR,.5*(1-u))}
    if(t>A.still-.2){check(CX,620,100,XG,p(t,A.still,.4));slam('STILL HERE?',440,150,XG,t,A.still-.2)}}
  vignette()}
function B8(t){bg(t,'#8a8a96');['DENIAL','PANIC','CAPITULATION','SILENCE'].forEach((w,i)=>{const q=eb(p(t,A.which-.3+i*.12,.4));const pul=1+.06*Math.max(0,Math.sin(t*3-i*1.5));pricetag(CX,580+i*190+Math.sin(t*2+i)*8,(i+1)+'  '+w,['#fff',XR,XR,'#9a9aa8'][i],q,q*pul*.95)});commentBox(t,A.tell-.2,1420);vignette()}
function B9(t){bg(t,YL);particles(t,YL,.5);followEnd(t,A.fol-.25);vignette()}
const TRK={1:'zoom',2:'flash',3:'whip',4:'drop',5:'push',6:'zoom',7:'soft',8:'soft'};
const SCN=[[0,A.first-.3,B1],[A.first-.3,A.then1-.3,B2],[A.then1-.3,A.then2-.3,B3],[A.then2-.3,A.then3-.3,B4],[A.then3-.3,A.in_-.3,B5],[A.in_-.3,A.that-.3,B6],[A.that-.3,A.which-.35,B7],[A.which-.35,A.fol-.3,B8],[A.fol-.3,99,B9]];
