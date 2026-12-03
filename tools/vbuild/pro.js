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
function confetti(t,t0,cx,cy,n=90,pow=1){const u=t-t0;if(u<0||u>3)return;const cols=[YL,NO,OK,'#4da2ff','#ff6ec7','#fff'];for(let i=0;i<n;i++){const a=-Math.PI/2+(R(i+1)-.5)*2.6,v=(500+R(i+2)*1100)*pow;const px=cx+Math.cos(a)*v*(1-Math.exp(-u*2.4))/2.4*1.6,py=cy+Math.sin(a)*v*(1-Math.exp(-u*2.4))/2.4*1.6+330*u*u;x.save();x.globalAlpha=1-p(u,2.2,.8);x.translate(px,py);x.rotate(u*(R(i+4)-.5)*14);x.scale(1,Math.cos(u*9+i));x.fillStyle=cols[i%cols.length];x.fillRect(-11,-17,22,34);x.restore()}}
function water(t,y,amp,col,al,phase,k=1){x.save();x.globalAlpha=al;x.fillStyle=col;x.beginPath();x.moveTo(-300,2400);for(let X=-300;X<=1380;X+=24)x.lineTo(X,y+Math.sin(X*.012*k+t*4+phase)*amp+Math.sin(X*.027+t*6.5+phase*2)*amp*.4);x.lineTo(1380,2400);x.closePath();x.fill();x.restore()}
function drop(cx,cy,s,col,a=1){if(a<=0)return;x.save();x.globalAlpha=cl(a);x.translate(cx,cy);gl(col,30);x.fillStyle=col;x.beginPath();x.moveTo(0,-s*1.5);x.bezierCurveTo(s*.4,-s*.8,s,-s*.4,s,0);x.arc(0,0,s,0,Math.PI);x.bezierCurveTo(-s,-s*.4,-s*.4,-s*.8,0,-s*1.5);x.fill();x.restore()}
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
function curtain(t,open){for(const s of[-1,1]){x.save();const edge=lerp(540,-40,open);for(let i=0;i<8;i++){const w=130;const x0=s<0?edge-(i+1)*w+Math.sin(t*3+i)*6:1080-edge+i*w+Math.sin(t*3+i+2)*6;const g=x.createLinearGradient(x0,0,x0+w,0);g.addColorStop(0,'#4d0510');g.addColorStop(.5,'#c01a30');g.addColorStop(1,'#4d0510');x.fillStyle=g;x.fillRect(x0,-320,w+2,2700)}x.restore()}}
function spot(t,sx,a){x.save();x.globalCompositeOperation='lighter';const tx=CX+Math.sin(t*2.2+sx)*110;const g=x.createLinearGradient(sx,-200,tx,1300);g.addColorStop(0,`rgba(255,240,190,${.3*a})`);g.addColorStop(1,`rgba(255,240,190,${.04*a})`);x.fillStyle=g;x.beginPath();x.moveTo(sx-30,-300);x.lineTo(sx+30,-300);x.lineTo(tx+280,1400);x.lineTo(tx-280,1400);x.closePath();x.fill();x.restore()}
const OK='#18d47b',NO='#ff3b4e',YL='#ffd60a',XC_='#e8eef7';
