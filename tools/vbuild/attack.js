const A={what:at('what'),us:at('america'),cn:at('china'),destroy:at('destroy'),lets:at('lets'),gov:at('governments'),seize:at('seize'),soil:at('soil'),night:at('overnight'),forty:at('forty'),not:at('not'),enough:at('enough'),so:at('so'),plug:at('plug'),cross:at('cross'),line_:at('line'),fifty:at('fifty'),now:at('now'),block:at('block'),rew:at('rewrite'),spend:at('spend'),twice:at('twice'),but:at('but'),steal:at('steal'),no1:at('no'),print:at('print'),no2:at('no',2),net:at('network'),fight:at('fight'),change:at('change'),algo:at('algorithm'),mach:at('machines',2),scrap:at('scrap'),but2:at('but',2),twist:at('twist'),both2:at('both',2),rep:at('reportedly'),half:at('half'),would:at('would'),burn:at('burning'),money:at('money'),so2:at('so',2),kill:at('kill'),yes:at('yes'),never:at('never'),tell:at('tell'),end:WD[WD.length-1][0]+.75};
const SHK=[[.45,40],[A.destroy,22],[A.seize,12],[A.enough,16],[A.fifty,36],[A.rew+.3,18],[A.no1,22],[A.no2,22],[A.scrap,20],[A.twist,16],[A.burn,18]];
const UB='#3d7bff',CR='#ff3344',BC='#f7931a',OK='#18d47b';
function mkFlag(k){const c=document.createElement('canvas');c.width=600;c.height=400;const f=c.getContext('2d');
  const star=(cx,cy,r,rot=0)=>{f.beginPath();for(let i=0;i<10;i++){const a=rot-Math.PI/2+i*Math.PI/5,q=i%2?r*.38:r;f.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}f.closePath();f.fill()};
  if(k==='us'){for(let i=0;i<13;i++){f.fillStyle=i%2?'#fff':'#b22234';f.fillRect(0,i*400/13,600,400/13+1)}f.fillStyle='#3c3b6e';f.fillRect(0,0,260,215);f.fillStyle='#fff';for(let r=0;r<9;r++)for(let i=0;i<(r%2?5:6);i++)star(22+i*43+(r%2?21.5:0),18+r*22.4,10)}
  else{f.fillStyle='#de2910';f.fillRect(0,0,600,400);f.fillStyle='#ffde00';star(100,100,60);[[200,40],[240,80],[240,140],[200,180]].forEach(p_=>star(p_[0],p_[1],20,Math.atan2(100-p_[1],100-p_[0])+Math.PI/2))}return c}
const FUS=mkFlag('us'),FCN=mkFlag('cn');
function flag(img,cx,cy,w,t,a=1,rot=0){if(a<=0||w<=0)return;const h=w*2/3;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.shadowColor=img===FUS?UB:CR;x.shadowBlur=44;x.fillStyle='#000';x.fillRect(-w/2,-h/2+8,w,h-16);x.shadowBlur=0;
  const n=24,sw=600/n,dw=w/n;for(let i=0;i<n;i++){const dy=Math.sin(i*.35-t*6)*h*.035*(i/n+.3);x.drawImage(img,i*sw,0,sw,400,-w/2+i*dw,-h/2+dy,dw+1,h)}x.restore()}
function rig(cx,cy,s,col,t,a=1,rot=0,dead=false){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);x.rotate(rot);x.scale(s/100,s/100);gl(col,dead?0:22);x.fillStyle='#1c1c24';x.strokeStyle=col;x.lineWidth=6;x.beginPath();x.roundRect(-60,-40,120,80,12);x.fill();x.stroke();
  for(const d of[-27,27]){x.beginPath();x.arc(d,0,22,0,7);x.stroke();for(let i=0;i<3;i++){const a_=(dead?d:t*14)+i*2.09;x.beginPath();x.moveTo(d,0);x.lineTo(d+Math.cos(a_)*19,Math.sin(a_)*19);x.stroke()}}x.restore()}
function flame(cx,cy,s,t,seed,a=1){if(a<=0||s<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);for(const[k,col]of[[1,'#ff3a1f'],[.66,'#ff9d00'],[.36,'#ffe45c']]){const h=s*k*(1+.18*Math.sin(t*17+seed+k*5)),w=s*.42*k;gl(col,34);x.fillStyle=col;x.beginPath();x.moveTo(-w,0);x.quadraticCurveTo(-w*1.1,-h*.5,Math.sin(t*11+seed)*w*.5,-h);x.quadraticCurveTo(w*1.1,-h*.5,w,0);x.quadraticCurveTo(0,w*.8,-w,0);x.fill()}x.restore()}
// two-colour power ring with the 51% mark
function power(t,usF,cnF,extra,a=1){const cx=CX,cy=930,r=300;ring(cx,cy,r,0,1,'#2a2a33',70,a,0);const tot=usF+cnF+extra;
  const seg=(s,e,col)=>{if(e<=s||a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=70;gl(col,36);x.beginPath();x.arc(cx,cy,r,-Math.PI/2+s*6.283,-Math.PI/2+e*6.283);x.stroke();x.restore()};
  seg(0,usF,UB);seg(usF,usF+cnF,CR);seg(usF+cnF,tot,'#ffd60a');
  const m=-Math.PI/2+.51*6.283;line(cx+Math.cos(m)*(r-75),cy+Math.sin(m)*(r-75),cx+Math.cos(m)*(r+75),cy+Math.sin(m)*(r+75),'#fff',14,a);return tot}
// K1 hook: two flags slam into bitcoin
function K1(t){bg(t,CR);const u=t-.15;const g=x.createLinearGradient(0,0,CX,0);g.addColorStop(0,hexa(UB,.45));g.addColorStop(1,hexa(UB,0));x.fillStyle=g;x.fillRect(-W,-H,W+CX,3*H);
  rays(CX,960,t,'#ffd60a',.35);const q=ei(p(u,-.2,.62));const hit=p(u,.42,.6);const back=eb(hit)*60;
  const sq=1-.28*Math.sin(Math.PI*p(u,.42,.35));
  x.save();x.translate(CX,960);x.scale(sq,2-sq);x.translate(-CX,-960);L('btc',CX,960,150*(1+.05*Math.sin(t*10)),1,BC,Math.sin(t*30)*.08*p(u,.42,.1));x.restore();
  flag(FUS,lerp(40,CX-300,q)-back,960,lerp(700,360,q),t,1,lerp(-.35,-.06,q));flag(FCN,lerp(1040,CX+300,q)+back,960,lerp(700,360,q),t,1,lerp(.35,.06,q));
  if(u>.42){flashW(p(u,.42,.25),'#fff',.8);shock(CX,960,p(u,.42,.6),'#fff',900);burst(CX,960,p(u,.42,.8),'#ffd60a',34,600);cracks(CX,960,p(u,.42,.3),'#fff',420)}
  if(t>A.destroy-.2){const z=eb(p(t,A.destroy-.2,.45));icon('target',CX,960,lerp(900,420,z)*(1+.03*Math.sin(t*12)),CR,cl(z))}
  slam('WHAT IF?',430,260,'#fff',t,.1);
  T('USA + CHINA',1380,120,'#ffd60a',p(t,A.us,.25),1+.2*(1-eo(p(t,A.us,.4))));
  vignette()}
// K2 scenario: seize the farms
function K2(t){bg(t,'#8b5cff');
  flag(FUS,CX-300,640+Math.sin(t*3)*8,300*eb(p(t,A.lets-.2,.45)),t);flag(FCN,CX+300,640+Math.sin(t*3+2)*8,300*eb(p(t,A.lets-.05,.45)),t);
  for(let i=0;i<30;i++){const c=i%6,r=Math.floor(i/6);const px=CX-400+c*160,py=900+r*130;const left=c<3;const st=A.seize-.1+r*.16+(left?c:5-c)*.1;const s=eb(p(t,A.lets+i*.025,.35));const on=p(t,st,.2);
    rig(px,py+Math.sin(t*5+i)*4,105*s*(1+.25*Math.sin(Math.PI*p(t,st,.35))),on>0?(left?UB:CR):'#9a9aa8',t,1);if(on>0&&on<1)shock(px,py,on,left?UB:CR,150)}
  if(t<A.gov+.1){slam("LET'S PLAY IT OUT",420,140,'#ffd60a',t,A.lets-.15)}else slam('FARMS SEIZED',420,170,'#fff',t,A.seize-.1);
  vignette()}
// K3 47 percent: not enough
function K3(t){const no=p(t,A.not-.1,.3);bg(t,no>0?'#ffd60a':UB);
  const k=eio(p(t,A.night-.15,A.forty-A.night+.7));const usF=Math.min(.356,.47*k),cnF=Math.max(0,.47*k-.356);power(t,usF,cnF,0);
  T(Math.round(47*k)+'%',920,240,'#fff');flag(FUS,CX-110,1060,135*eb(p(t,A.night,.4)),t);flag(FCN,CX+110,1060,135*eb(p(t,A.night+.2,.4)),t);
  const m=-Math.PI/2+.51*6.283;T('51%',930+Math.sin(m)*385,80,'#fff',p(t,A.night+.3,.3),1+.08*Math.sin(t*8),0,CX+Math.cos(m)*385-90);
  if(no<=0)slam('MINING POWER',420,160,'#fff',t,A.night-.1);else stampTxt('NOT ENOUGH',440,'#ffd60a',p(t,A.not-.05,.45));
  vignette()}
// K4 cross the line
function K4(t){const hit=p(t,A.fifty-.1,.5);bg(t,CR);if(hit>0)rays(CX,1000,t,CR,.7);
  const k=eio(p(t,A.plug,A.fifty-A.plug));const ex=.04*k+(hit>0?.0:0);power(t,.356,.114,ex);
  T(Math.round(47+4*k)+'%',920,250+80*eb(hit)*(hit>0?1:0),hit>0?CR:'#fff',1,1+.12*Math.sin(Math.PI*p(t,A.fifty,.4)));
  for(let i=0;i<16;i++){const q=eio(p(t,A.plug-.1+i*.11,.55));if(q<=0||q>=1)continue;const a=i*2.4;rig(CX+Math.cos(a)*lerp(750,330,q),1000+Math.sin(a)*lerp(850,330,q),110,'#ffd60a',t,1-p(q,.85,.15),a*(1-q))}
  if(hit>0){flashW(p(t,A.fifty-.1,.3),CR,.8);shock(CX,1000,hit,'#fff',800);burst(CX,1000,p(t,A.fifty-.1,1),CR,36,700);icon('skull',CX,1090,150*eb(hit),CR,1);slam('ATTACK',430,260,CR,t,A.fifty-.1)}
  else{for(let i=0;i<5;i++)rig(CX-320+i*160,1520-eb(p(t,A.so+i*.1,.35))*60,110,'#ffd60a',t);slam('PLUG IN MORE',420,160,'#ffd60a',t,A.plug-.2)}
  vignette()}
// K5 what they can do
function K5(t){bg(t,CR);codeRain(t,.2,CR);
  const stage=t<A.rew-.2?0:(t<A.spend-.2?1:2);
  const rw=p(t,A.rew+.1,.8);for(let i=0;i<6;i++){const px=((i*200-40));const bad=i>=3&&stage>=1;const q=bad?eio(p(t,A.rew+.1+(i-3)*.2,.5)):0;
    if(bad){shards(px,760,p(t,A.rew+.1+(i-3)*.2,.8),'#9a9aa8')}cube(px,760+Math.sin(t*3+i)*8-(bad?(1-q)*260:0),150*eb(p(t,A.now-.2+i*.07,.35))*(bad?eb(q):1),bad?CR:'#f7931a',1,.18);if(i<5)line(px+70,760,px+130,760,bad?CR:'#fff',8,.6*p(t,A.now,.3))}
  if(stage===0){const q=eio(p(t,A.block-.45,.7));const px=lerp(-80,CX-110,q)+(t>A.block+.25?Math.sin(t*30)*10:0);L('btc',px,1200,100,1,BC,q*5);const b=eb(p(t,A.block-.15,.35));line(CX+30,1200-220*b,CX+30,1200+220*b,CR,34,1);nope(CX+250,1200,100*eb(p(t,A.block+.15,.4)),t);slam('BLOCK PAYMENTS',420,150,'#fff',t,A.block-.25)}
  else if(stage===1){person(CX,1330,1.3,eb(p(t,A.rew-.15,.4)),t,CR,[0,-1],5);slam('REWRITE BLOCKS',420,150,'#fff',t,A.rew-.15)}
  else{const s=eio(p(t,A.spend,A.twice-A.spend+.3));L('btc',CX-s*270,1180+Math.sin(t*5)*10,150,1,BC);L('btc',CX+s*270,1180+Math.sin(t*5+1)*10,150,s,BC);if(s>.5){line(CX-s*270+170,1180,CX+s*270-170,1180,'#fff',8,.5,[18,18],t*60)}T('x2',1480,150,CR,p(t,A.twice,.2),1+.3*(1-eo(p(t,A.twice,.4))));slam('SPEND TWICE',420,180,'#fff',t,A.spend-.15)}
  vignette()}
// K6 what they cannot do
function K6(t){const second=t>A.print+.08;const no=second?p(t,A.no2-.2,.25):p(t,A.no1-.22,.25);bg(t,no>0?OK:CR);
  if(!second){const bounce=p(t,A.no1-.22,.4);L('btc',CX,1000,170*eb(p(t,A.but-.2,.45)),1,BC);const sh=eb(p(t,A.no1-.22,.3));ic(no>0?'lock':'unlock',CX,1290,180,no>0?OK:'#fff',1);
    const q=eio(p(t,A.steal-.3,A.no1-A.steal+.1));const hx=lerp(-150,CX-230,q)-eo(bounce)*500;line(-60,1000,hx,1000,CR,30,1-bounce);icon('target',hx,1000,200,CR,1-bounce);
    if(no>0){ring(CX,1000,260*sh,0,1,OK,24,1,40);shock(CX,1000,no,OK,600)}
    if(no<=0)slam('STEAL YOURS?',420,180,'#fff',t,A.steal-.2);else slam('NO',430,330,OK,t,A.no1-.25)}
  else{const spin=no>0?0:1;for(let i=0;i<18;i++){const u=((t*1.1+i/18)%1);if(spin)L('btc',CX+(R(i)-.5)*600,1250+u*350,52,(1-u)*p(t,A.print,.2),'#8a8a96',u*4)}
    odo('21,000,000',1010,230,'#fff',t,A.print,.6,p(t,A.print,.08));ic('lock',CX,1240,160*eb(p(t,A.no2-.22,.3)),OK,1);
    if(no<=0)slam('PRINT MORE?',420,190,'#fff',t,A.print-.1);else{slam('NO',430,330,OK,t,A.no2-.22);shock(CX,960,no,OK,700)}}
  vignette()}
// K7 network fights back
function K7(t){const sw=p(t,A.change-.1,.4);const dead=t>A.mach-.2;bg(t,dead?'#8a8a96':OK);
  if(!dead){const n=10;for(let i=0;i<n;i++){const a=i/n*6.283+t*.25;const px=CX+Math.cos(a)*400,py=990+Math.sin(a)*420;const o=eb(p(t,A.net-.4+i*.06,.35));line(CX,990,px,py,OK,6,.5*o);const u=(t*1.3+i/n)%1;dot(lerp(px,CX,u),lerp(py,990,u),11,'#fff',o);person(px,py,.5,o,t,OK,[-Math.cos(a),-Math.sin(a)],i)}
    if(sw<=0){L('btc',CX,990,150*(1+.06*Math.sin(t*9)),1,BC);slam('FIGHT BACK',420,200,OK,t,A.fight-.2)}
    else{const k=eio(sw);x.save();gl(OK,34);x.fillStyle=hexa(OK,.25+.75*k);x.strokeStyle='#fff';x.lineWidth=10;x.beginPath();x.roundRect(CX-190,900,380,180,90);x.fill();x.stroke();x.restore();dot(CX-100+200*k,990,70,'#fff',1,30);if(t>A.algo)shock(CX,990,p(t,A.algo,.7),OK,600);slam('NEW ALGORITHM',420,160,'#fff',t,A.change)}}
  else{for(let i=0;i<34;i++){const q=ei(p(t,A.mach-.15+R(i)*.9,.6));const c=i%7;const sx=CX-390+c*130,sy=640+Math.floor(i/7)*150;const ex=CX+(R(i+5)-.5)*820,ey=1430-R(i+9)*220+Math.abs(c-3)*20;
      rig(lerp(sx,ex,q),lerp(sy,ey,q),115,q>.05?'#6a6a76':(i%2?CR:UB),t,1,(R(i+2)-.5)*2.4*q,q>.05)}
    if(t>A.scrap-.15){stampTxt('SCRAP METAL',560,'#fff',p(t,A.scrap-.1,.45));flashW(p(t,A.scrap-.1,.3),'#fff',.5)}}
  vignette()}
// K8 twist: they own bitcoin, would burn their own money
function K8(t){const fire=p(t,A.would,.5);bg(t,fire>0?'#ff6a00':'#ffd60a');
  if(t<A.both2-.2){const q=eb(p(t,A.but2-.15,.5));rays(CX,980,t,'#ffd60a',.5);T('?',1100,560*q*(1+.05*Math.sin(t*8)),'#ffd60a',cl(q),1,Math.sin(t*4)*.12);slam('THE TWIST',430,230,'#fff',t,A.twist-.35)}
  else{flag(FUS,CX-270,720,320*eb(p(t,A.both2-.2,.45)),t);flag(FCN,CX+270,720,320*eb(p(t,A.both2,.45)),t);
    for(let i=0;i<60;i++){const q=ei(p(t,A.both2+.2+i*.028,.55));if(q<=0)continue;const side=i%2?1:-1,k=Math.floor(i/2);const c=k%5,r=Math.floor(k/5);L('btc',CX+side*270+(c-2)*72+(R(i)-.5)*14,lerp(600,1470-r*66,q),38,1,BC,(R(i+3)-.5)*.6)}
    if(fire>0){for(let i=0;i<22;i++){const o=eb(p(t,A.would+R(i)*.9,.35));const c=i%11;flame(CX-440+c*88+(R(i)-.5)*30,1490-(i<11?0:150)+(R(i+4)-.5)*40,(150+R(i+7)*130)*o*(1+.35*p(t,A.burn,.3)),t,i,.9)}
      for(let i=0;i<30;i++){const u=(t*.8+R(i))%1;dot(R(i+1)*W+Math.sin(t*3+i)*20,1500-u*1000,5+R(i+2)*5,'#ffb020',(1-u)*fire)}}
    if(t<A.burn-.2){const v=eio(p(t,A.rep,A.half-A.rep+.7));odo('500,000',420,230,'#ffd60a',t,A.rep-.1,A.half-A.rep+.6,p(t,A.rep-.1,.1));T('BTC IN GOVERNMENT HANDS',560,62,'#fff',p(t,A.rep,.3))}
    else slam('THEIR OWN MONEY',430,150,'#fff',t,A.burn-.1)}
  vignette()}
// K9 vote
function K9(t){versus(t,{l:A.yes,r:A.never,com:A.tell},CR,OK,'YES','NEVER',
  (cx,cy,tt)=>{L('btc',cx,cy,130,1,'#8a8a96');cracks(cx,cy,p(tt,A.yes,.5),CR,230);icon('skull',cx+110,cy-130,110*(1+.08*Math.sin(tt*8)),CR,1)},
  (cx,cy,tt)=>{L('btc',cx,cy,130*(1+.06*Math.sin(tt*6)),1,BC);ring(cx,cy,175+((tt*1.2)%1)*50,0,1,OK,12,1-((tt*1.2)%1),30);ring(cx,cy,170,0,1,OK,16,1,30)});
  slam('KILL BITCOIN?',390,180,'#fff',t,A.kill-.3)}
const TRK={1:'zoom',2:'push',3:'flash',4:'whip',5:'drop',6:'zoom',7:'flash',8:'push'};
const SCN=[[0,A.lets-.25,K1],[A.lets-.25,A.night-.3,K2],[A.night-.3,A.so-.2,K3],[A.so-.2,A.now-.3,K4],[A.now-.3,A.but-.25,K5],[A.but-.25,A.net+.02,K6],[A.net+.02,A.but2-.25,K7],[A.but2-.25,A.so2-.25,K8],[A.so2-.25,99,K9]];
const LOGOS=['btc'];
