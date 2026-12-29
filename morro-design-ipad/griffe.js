// Lippengitter: führt den Mund des Modells direkt den Lippenpunkten der Person nach
import {einstellungen} from './einstellungen.js';
export const LIPPEN=[61, 185, 40, 39, 37, 0, 267, 269, 270, 409, 291, 78, 191, 80, 81, 82, 13, 312, 311, 310, 415, 308, 95, 88, 178, 87, 14, 317, 402, 318, 324, 146, 91, 181, 84, 17, 314, 405, 321, 375],FEST=[33, 133, 362, 263, 168, 6, 197, 195, 10, 151, 9, 127, 356, 234, 454, 193, 417],KINN=[152,200,148,377],PKT=[...LIPPEN,...FEST,...KINN];
// dieselben Punkte am Modell, in seinen eigenen Einheiten (0,34 mm)
const MP=[[-66.03, 546.36, 2060.95], [-61.02, 539.24, 2051.29], [-52.43, 531.33, 2035.92], [-39.39, 524.57, 2022.91], [-20.92, 517.19, 2010.54], [-0.18, 520.23, 2003.47], [20.04, 516.02, 2010.28], [39.54, 523.29, 2023.2], [53.04, 530.59, 2036.32], [60.89, 537.58, 2049.36], [67.5, 545.18, 2060.87], [-58.83, 547.39, 2060.04], [-48.74, 545.77, 2049.08], [-40.61, 543.38, 2039.52], [-29.41, 541.01, 2031.56], [-15.06, 540.51, 2024.56], [-0.86, 540.46, 2021.35], [16.53, 540.01, 2025.12], [29.87, 540.22, 2031.84], [41.07, 542.22, 2039.87], [50.93, 545.26, 2051.24], [61.42, 546.82, 2062.67], [-48.14, 554.35, 2051.68], [-41.52, 554.5, 2046.92], [-29.96, 553.91, 2040.59], [-15.62, 553.98, 2035.13], [0.83, 554.45, 2032.46], [17.31, 553.42, 2035.64], [28.19, 553.1, 2039.79], [39.82, 552.3, 2045.89], [50.18, 551.26, 2053.52], [-60.19, 557.59, 2059.66], [-50.76, 569.44, 2047.68], [-38.4, 582.21, 2040.37], [-20.67, 589.48, 2036.97], [1.04, 592.86, 2033.13], [22.58, 589.75, 2037.29], [40.12, 581.48, 2040.08], [52.7, 568.7, 2048.34], [62.53, 556.24, 2060.9]],MF=[[-115.1, 378.4, 26.3], [-47.1, 386.9, 9.5], [47.3, 386.8, 5.7], [116.4, 377.7, 17.9], [-0.1, 376.3, -38.2], [-0.2, 395.8, -48.5], [-0.8, 412.3, -61.0], [-0.8, 426.4, -74.8], [1.7, 249.6, -32.7], [0.9, 288.5, -40.5], [0.2, 331.5, -45.6], [-166.4, 388.9, 161.6], [176.8, 388.0, 148.9], [-167.5, 423.9, 175.6], [175.6, 423.3, 163.2], [-17.5, 378.6, -25.8], [17.7, 378.5, -27.4]];
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(x,a,b)=>{x=klemm((x-a)/(b-a));return x*x*(3-2*x)};
export const griffe={uGriff:{value:Array.from({length:20},()=>[0,0]).flat()},uKieferX:{value:0},uZunge:{value:[0,0,0,0]}};
griffe.uGriff.value=new Float32Array(40);
export const GRIFFVERT=`attribute vec4 aGriff;uniform vec2 uGriff[20];uniform float uKieferX;uniform vec4 uZunge;
vec2 griffReihe(int r,float c){float f=floor(min(c,3.999)),t=c-f;int i=int(f),a=max(i-1,0),b=i,d=min(i+1,4),e=min(i+2,4);vec2 A=uGriff[r*5+a],B=uGriff[r*5+b],D=uGriff[r*5+d],E=uGriff[r*5+e];
return .5*(2.*B+(D-A)*t+(2.*A-5.*B+4.*D-E)*t*t+(3.*B-A-3.*D+E)*t*t*t);}
vec3 griff(){vec2 v=vec2(uKieferX*aGriff.w,0.);if(aGriff.z<-.002){float a=-aGriff.z,l=smoothstep(.06,.34,a);return vec3(v.x+uZunge.x*a,uZunge.y*l,uZunge.z*l);}if(aGriff.z>.002){float r=aGriff.y;int u=r<1.5?0:2;v+=aGriff.z*mix(griffReihe(u,aGriff.x),griffReihe(u+1,aGriff.x),clamp(r-float(u),0.,1.));}return vec3(v,0.);}`;
// Drehung, Größe und Lage zwischen zwei Punktwolken (Horn)
function lage(A,B){const n=A.length,ma=[0,0,0],mb=[0,0,0];for(let i=0;i<n;i++)for(let k=0;k<3;k++){ma[k]+=A[i][k]/n;mb[k]+=B[i][k]/n}
  const S=[[0,0,0],[0,0,0],[0,0,0]];let va=0;for(let i=0;i<n;i++){for(let k=0;k<3;k++){const a=A[i][k]-ma[k];va+=a*a;for(let l=0;l<3;l++)S[k][l]+=a*(B[i][l]-mb[l])}}
  const[[a,b,c],[d,e,f],[g,h,k]]=S,N=[[a+e+k,f-h,g-c,b-d],[f-h,a-e-k,b+d,g+c],[g-c,b+d,-a+e-k,f+h],[b-d,g+c,f+h,-a-e+k]];let nr=0;for(const r of N)nr=Math.max(nr,r.reduce((x,y)=>x+Math.abs(y),0));let q=[1,.01,.01,.01];
  for(let i=0;i<60;i++){const w=N.map((r,j)=>r.reduce((x,y,l)=>x+y*q[l],0)+nr*q[j]),l=Math.hypot(...w);q=w.map(x=>x/l)}
  const[w,x,y,z]=q,R=[[1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y)],[2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x)],[2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)]];
  let sp=0;for(let i=0;i<n;i++)for(let r=0;r<3;r++){let v=0;for(let l=0;l<3;l++)v+=R[r][l]*(A[i][l]-ma[l]);sp+=v*(B[i][r]-mb[r])}const s=sp/(va||1);
  return p=>[0,1,2].map(r=>{let v=0;for(let l=0;l<3;l++)v+=R[r][l]*(p[l]-ma[l]);return v*s+mb[r]})}
const X0=66.5,SP=c=>klemm((c+X0)/(X0/2),0,4);
function spline(c){const f=Math.floor(Math.min(c,3.999)),t=c-f,w=[0,0,0,0,0],i=[Math.max(f-1,0),f,Math.min(f+1,4),Math.min(f+2,4)],g=[.5*(-t+2*t*t-t*t*t),.5*(2-5*t*t+3*t*t*t),.5*(t+4*t*t-3*t*t*t),.5*(-t*t+t*t*t)];g.forEach((x,k)=>w[i[k]]+=x);return w}
const reiheVon=i=>i<11?0:i<22?1:i<31?2:3,knoten=(r,k)=>k===0?0:k===4?1:2+r*3+(k-1);
export class Griffe{
  constructor(){this.kann=false;this.neu();this.H=new Float32Array(40);this.kx=0;this.staerke=1;this.spiegel=true}
  neu(){this.sammel=[];this.N=null;this.D=null;this.kinn=null;this.kinnAlt=null}
  modell(scene,info){
    this.kann=false;this.neu();if(!info?.k)return;const K=info.k,y0=info.y0,d0=info.d0;let ge=null,mu=null;scene.traverse(o=>{if(o.isMesh&&o.name==='Gesicht')ge=o;if(o.isMesh&&o.name==='Mundinneres')mu=o});if(!ge||!mu)return;this.ge=ge;
    // Linien der Lippen in Ruhe, als Funktion der Breite
    const linie=(a,b)=>{const q=MP.slice(a,b).map(p=>[p[0],p[1]]);return x=>{if(x<=q[0][0])return q[0][1];for(let i=1;i<q.length;i++)if(x<=q[i][0]){const t=(x-q[i-1][0])/((q[i][0]-q[i-1][0])||1);return q[i-1][1]+t*(q[i][1]-q[i-1][1])}return q[q.length-1][1]}};
    const ecke=[MP[0],MP[10]],mitR=(a,b)=>{const q=[MP[11],...MP.slice(a,b),MP[21]].sort((u,v)=>u[0]-v[0]);const f=q.map(p=>[p[0],p[1]]);return x=>{if(x<=f[0][0])return f[0][1];for(let i=1;i<f.length;i++)if(x<=f[i][0]){const t=(x-f[i-1][0])/((f[i][0]-f[i-1][0])||1);return f[i-1][1]+t*(f[i][1]-f[i-1][1])}return f[f.length-1][1]}};
    const oa=linie(0,11),oi=mitR(12,21),ui=mitR(22,31),uaq=[MP[0],...MP.slice(31,40),MP[10]],ua=x=>{const f=uaq;if(x<=f[0][0])return f[0][1];for(let i=1;i<f.length;i++)if(x<=f[i][0]){const t=(x-f[i-1][0])/((f[i][0]-f[i-1][0])||1);return f[i-1][1]+t*(f[i][1]-f[i-1][1])}return f[f.length-1][1]};
    for(const o of[ge,mu]){const p=o.geometry.attributes.position,uv=o.geometry.attributes.uv,n=p.count,A=new Float32Array(n*4),j=o.geometry.morphAttributes.position?.[o.morphTargetDictionary?.jawOpen];let jm=1e-6;if(j)for(let i=0;i<n;i++)jm=Math.max(jm,Math.hypot(j.getX(i),j.getY(i),j.getZ(i)));
      for(let i=0;i<n;i++){const x=p.getX(i)/K,y=y0-p.getY(i)/K,d=d0-p.getZ(i)/K,mi=(oi(x)+ui(x))/2,oben=y<mi;A[i*4]=SP(x);A[i*4+3]=j?Math.min(1,Math.hypot(j.getX(i),j.getY(i),j.getZ(i))/jm):0;
        if(o===mu){const tx=uv.getX(i)*2048,ty=uv.getY(i)*2048;if(ty>1216&&tx<1072){A[i*4+2]=-((1-klemm((ty-1230)/800))**1.6);continue}if(!(ty>1200&&ty<1396&&tx>1090&&tx<1710))continue}
        if(d>2150){continue}const a=oa(x),b=oi(x),c=ui(x),e=ua(x),ax=Math.max(0,Math.abs(x)-X0);let r,w;if(oben){r=klemm((y-a)/Math.max(2,b-a));w=Math.exp(-((Math.max(0,a-y)/17)**2))}else{r=2+klemm((y-c)/Math.max(2,e-c));w=Math.exp(-((Math.max(0,y-e)/30)**2))}
        w*=Math.exp(-((ax/27)**2))*(1-ss(d,2105,2145));if(o===mu)r=oben?1:2;A[i*4+1]=r;A[i*4+2]=w}
      o.geometry.setAttribute('aGriff',new ge.geometry.attributes.position.constructor(A,4))}
    // Punkte am Netz und wie jede Bewegungsform sie verschiebt
    const p=ge.geometry.attributes.position,mo=ge.geometry.morphAttributes.position,naechst=q=>{let b=1e9,k=0;for(let i=0;i<p.count;i++){const e=(p.getX(i)/K-q[0])**2+(y0-p.getY(i)/K-q[1])**2+(d0-p.getZ(i)/K-q[2])**2;if(e<b){b=e;k=i}}return k};
    const ix=MP.map(naechst),kn=[[0,672,2060]].map(naechst);{const A=ge.geometry.attributes.aGriff;this.kw=ix.map(i=>A.getW(i))}this.J=mo.map(a=>ix.map(i=>[a.getX(i)/K,-a.getY(i)/K]));this.JZ=mo.map(a=>[26,35].map(k=>-a.getZ(ix[k])/K));this.JK=mo.map(a=>-a.getY(kn[0])/K);this.D_=ge.morphTargetDictionary;const zu=this.D_.mouthClose;this.basis=MP.map((q,i)=>[q[0]+(this.J[zu]?.[i][0]||0),q[1]+(this.J[zu]?.[i][1]||0)]);
    // Ausgleichsrechnung: 40 Punkte auf 14 Griffe
    const Z=MP.map((q,i)=>{const w=spline(SP(q[0])),z=new Float64Array(14),r=reiheVon(i);w.forEach((x,k)=>z[knoten(r,k)]+=x);return z}),Q=Array.from({length:14},(_,i)=>Array.from({length:28},(_,j)=>j<14?Z.reduce((s,z)=>s+z[i]*z[j],0)+(i===j?.12:0):j-14===i?1:0));
    for(let i=0;i<14;i++){let m=i;for(let r=i+1;r<14;r++)if(Math.abs(Q[r][i])>Math.abs(Q[m][i]))m=r;[Q[i],Q[m]]=[Q[m],Q[i]];const d=Q[i][i];for(let j=0;j<28;j++)Q[i][j]/=d;for(let r=0;r<14;r++)if(r!==i){const f=Q[r][i];if(f)for(let j=0;j<28;j++)Q[r][j]-=f*Q[i][j]}}
    this.L=Array.from({length:14},(_,i)=>Z.map(z=>{let s=0;for(let j=0;j<14;j++)s+=Q[i][14+j]*z[j];return s}));this.K=K;this.kann=true}
  // neue Messung: Punkte der Person, Bildmaß; ruhig = Ruhegesicht steht
  nehmen(P,w,h,ruhig,gier=0,nick=0){
    if(!this.kann||!P)return;const f=this.spiegel?-1:1,q=P.map(p=>[p[0]*w*f,p[1]*h,p[2]*w]);
    // im Spiegelbild tauschen rechte und linke Punkte die Plätze
    const o=this.spiegel?SPIEGEL.map(i=>q[i]):q,li=o.slice(0,40),fe=o.slice(40,40+FEST.length),ki=o.slice(40+FEST.length);
    if(!this.N){this.sammel.push([li,fe,ki]);if(this.sammel.length>40)this.sammel.shift();if(!ruhig||this.sammel.length<8)return;const mit=k=>this.sammel[0][k].map((_,i)=>[0,1,2].map(a=>{const s=this.sammel.map(m=>{const T=m.T||(m.T=lage(m[1],MF));return T(m[k][i])[a]}).sort((x,y)=>x-y);return s[s.length>>1]}));
      this.N={li:mit(0),fe:mit(1),ki:mit(2)};this.sammel=[];const br=this.N.li[10][0]-this.N.li[0][0];this.mass=klemm(133/Math.max(60,br),.8,1.3)}
    const T=lage(fe,this.N.fe),D=li.map((p,i)=>{const a=T(p);return[(a[0]-this.N.li[i][0])*this.mass,(a[1]-this.N.li[i][1])*this.mass]});
    // Dreht sich das Gesicht, verschiebt sich der Mund scheinbar als Ganzes. Dieser gemeinsame Anteil wird mit der Drehung herausgenommen
    {const kx=.9*ss(Math.abs(gier),.10,.38),ky=.75*ss(Math.abs(nick),.12,.40);let a=0,b=0;for(const d of D){a+=d[0]/40;b+=d[1]/40}const zu=1-ss(Math.abs(D[26][1]-D[16][1]),8,24);for(const d of D){d[0]-=a*kx;d[1]-=b*ky*zu}this.gierK=1-kx;this.gier=ss(Math.abs(gier),.12,.45)}
    // Ruhig halten: kleine Sprünge der Messpunkte sind Rauschen, große sind Bewegung. Bei geneigtem Gesicht rauschen die Punkte stärker
    {const n=1+3*ss(Math.max(Math.abs(nick),Math.abs(gier)*.8),.08,.35),V=this.D;this.neig=n;if(V){let ma=0,mb=0;for(let i=0;i<40;i++){ma+=(D[i][0]-V[i][0])/40;mb+=(D[i][1]-V[i][1])/40}const kg=.12+.88*ss(Math.hypot(ma,mb),.7*n,2.6*n);for(let i=0;i<40;i++){const a=D[i][0]-V[i][0]-ma,b=D[i][1]-V[i][1]-mb,k=.15+.85*ss(Math.hypot(a,b),.8*n,3*n);D[i]=[V[i][0]+ma*kg+a*k,V[i][1]+mb*kg+b*k]}}}
    this.D=D;
    const k=ki.map((p,i)=>{const a=T(p);return[a[0]-this.N.ki[i][0],a[1]-this.N.ki[i][1]]});this.kinn=[k.reduce((s,v)=>s+v[0],0)/k.length*this.mass*this.gierK,k.reduce((s,v)=>s+v[1],0)/k.length*this.mass];
    {const n=this.neig||1,V=this.kinnAlt;if(V)for(let l=0;l<2;l++){const d=this.kinn[l]-V[l];this.kinn[l]=V[l]+d*(.12+.88*ss(Math.abs(d),.7*n,2.8*n))}this.kinnAlt=[...this.kinn]}
    // Ruhelage wandert langsam mit, solange der Mund still ist
    const max=Math.max(...D.map(d=>Math.hypot(d[0],d[1])));if(max<5)for(let i=0;i<40;i++){const a=T(li[i]);for(let l=0;l<3;l++)this.N.li[i][l]+=(a[l]-this.N.li[i][l])*.01}}
  // Lage der 40 Punkte am Modell mit allen Formen und Griffen, zum Prüfen
  punkte(){const I=this.ge.morphTargetInfluences,U=griffe.uGriff.value;return MP.map((q,i)=>{let x=q[0],y=q[1];for(let k=0;k<I.length;k++)if(I[k]){x+=I[k]*this.J[k][i][0];y+=I[k]*this.J[k][i][1]}const w=spline(SP(q[0])),r=reiheVon(i);w.forEach((v,k)=>{x+=v*U[(r*5+k)*2]/this.K;y-=v*U[(r*5+k)*2+1]/this.K});return[x+griffe.uKieferX.value/this.K*this.kw[i],y]})}
  // Lippenspalt der Person in Einheiten des Modells
  get spalt(){return this.D?Math.max(0,this.D[26][1]-this.D[16][1]):null}
  // Kieferöffnung aus dem Kinn, 0 bis gut 1
  get kiefer(){return this.kinn&&this.jawJ?klemm((this.kinn[1]-1.2)/this.jawJ,0,1.3):null}
  get jawJ(){return this.kann?this.JK[this.D_.jawOpen]||0:0}
  // Zunge liegt immer auf der Unterlippe, auch wenn das Lachen sie hebt oder vorschiebt
  zungeLegen(x,q){const Z=griffe.uZunge.value;Z[0]=x*q*.0125;Z[3]=q;if(!this.kann||q<.002){Z[1]=Z[2]=0;return}const I=this.ge.morphTargetInfluences,jo=this.D_.jawOpen;let dy=0,dz=0;for(let k=0;k<I.length;k++){const w=I[k]-(k===jo?.45:0);if(!w)continue;dy+=w*(this.J[k][26][1]-(k===jo?this.J[k][26][1]:0));dz+=w*(this.JZ[k][0]*.5+this.JZ[k][1]*.5-(k===jo?this.JZ[k][0]:0))}
    Z[1]=-klemm(dy-2,-34,8)*this.K*q;Z[2]=-klemm(dz-7,-34,2)*this.K*q}
  // jedes Bild nach dem Setzen der Bewegungsformen: Rest zwischen Person und Modell mit den Griffen schließen
  frame(dt,m,fv=0){
    const g=einstellungen.live.gitter,H=this.H,U=griffe.uGriff.value;let ziel=null,kx=0;
    if(this.kann&&this.D&&m>.002&&g.an){const I=this.ge.morphTargetInfluences,st=this.staerke*g.staerke,R=MP.map((q,i)=>{let x=q[0],y=q[1];for(let k=0;k<I.length;k++)if(I[k]){x+=I[k]*this.J[k][i][0];y+=I[k]*this.J[k][i][1]}return[this.basis[i][0]+this.D[i][0]*st-x,this.basis[i][1]+this.D[i][1]*st-y]});
      // Rest zerlegen: schief und seitlich folgt voll, die Lippenform selbst kommt vor allem aus den Bewegungsformen
      {const i=n=>I[this.D_[n]]||0,lach=klemm((i('mouthSmileLeft')+i('mouthSmileRight'))*.8+(i('grinsen')+i('lachen')+i('laecheln'))*1.3),auf=ss(i('jawOpen'),.12,.45),sf=Math.min(1,g.form*(1+1.1*klemm(i('biss')*1.4-.2)))*(1-.75*lach)*(1-.65*auf)*(1-.7*klemm(i('kuss'))),sh=(1-.85*lach)*(1-.8*auf),sq=1-.55*(this.gier||0),mx=ss(Math.max(lach,auf),.2,.8);
      const M=R.map((_,j)=>R[SPIEGEL[j]]),S=R.map((r,j)=>[(r[0]-M[j][0])/2,(r[1]+M[j][1])/2]),A=R.map((r,j)=>[(r[0]+M[j][0])/2,(r[1]-M[j][1])/2]);let sy=0;for(const s of S)sy+=s[1]/40;let ax=0;for(const s of A)ax+=s[0]/40;
      for(let j=0;j<40;j++){R[j][0]=S[j][0]*sf+(ax+(A[j][0]-ax)*(1-.7*mx))*sq;R[j][1]=(S[j][1]-sy)*sf+sy*sh+A[j][1]*(1-.6*mx)*sq}}
      kx=klemm(this.kinn[0]*st*.9,-g.grenze,g.grenze);kx=Math.sign(kx)*Math.max(0,Math.abs(kx)-1);const quer=R.reduce((a,_,i)=>a+this.D[i][0],0)/40*st*(g.quer-1);const lat=i=>i>=22?kx*(this.kw?.[i]||0):0;ziel=new Float32Array(28);for(let i=0;i<14;i++){let a=0,b=0;for(let j=0;j<40;j++){const f=j>=22?(1-.85*fv)*(1-(this.zunge||0)):1;a+=this.L[i][j]*(R[j][0]+quer-lat(j))*(this.zunge?.35:1);b+=this.L[i][j]*R[j][1]*f}ziel[i*2]=klemm(a,-g.grenze,g.grenze);ziel[i*2+1]=klemm(b,-g.grenze,g.grenze)}}
    const tr=einstellungen.live.traegheit;for(let r=0;r<4;r++)for(let k=0;k<5;k++)for(let a=0;a<2;a++){const j=(r*5+k)*2+a,t=ziel?ziel[knoten(r,k)*2+a]*m:0,w=Math.abs(t-H[j]),tau=(.018+.075*(1-ss(w,.8,5)))*tr;H[j]+=(t-H[j])*(1-Math.exp(-dt/tau));U[j]=H[j]*(this.K||0)*(a?-1:1)}
    this.kx+=(kx*m-this.kx)*(1-Math.exp(-dt/(.045*tr)));griffe.uKieferX.value=this.kx*(this.K||0)}
}
const SPIEGEL=[10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 21, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 30, 29, 28, 27, 26, 25, 24, 23, 22, 39, 38, 37, 36, 35, 34, 33, 32, 31, 43, 42, 41, 40, 44, 45, 46, 47, 48, 49, 50, 52, 51, 54, 53, 56, 55, 57, 58, 60, 59];
