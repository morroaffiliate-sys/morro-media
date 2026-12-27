// Lauterkennung im Ton-Thread: 16 kHz, 26 Mel-Bänder, kleines neuronales Netz, 100 Mal pro Sekunde
const SR=16000,WIN=400,HOP=160,NF=512,NB=26;
// Tonlage: Tonhöhe, Lautstärke, Klangfarbe und Bewegung der Stimme, jeweils im Vergleich zur selben Stimme der letzten halben Minute.
// Daraus schätzt ein kleines Netz 50 Mal pro Sekunde: ruhig, froh, traurig, wütend, ängstlich. Gleiche Rechnung wie stimme/ton.py
const NT=1024,FEN=640,LO=32,HI=246,GR=[0,2,4,7,10,13,16,19,22,26],NG=9,NX=12,K1=1/60,K2=1/150,KL=1/1500,T0=60,kl=(x,a,b)=>Math.min(b,Math.max(a,x));
const M0=[0,-6,0,0,0,0,0,0,0,0,0,.75],V0=[14,3,1,1,1,1,1,1,1,1,1,.03];
class Tonlage{
  constructor(b){const n=new Uint32Array(b,0,4),w=new Float32Array(b,16);let i=0;const nimm=k=>w.subarray(i,i+=k);this.n=n;this.mu=nimm(n[0]);this.isd=nimm(n[0]);this.W=[0,1,2].map(l=>nimm(n[l]*n[l+1]));this.B=[0,1,2].map(l=>nimm(n[l+1]));this.h=[...n].map(k=>new Float32Array(k));
    this.hann=Float64Array.from({length:FEN},(_,k)=>.5-.5*Math.cos(2*Math.PI*k/FEN));this.wk=new Float64Array(HI+2);for(let l=0;l<HI+2;l++)for(let k=0;k+l<FEN;k++)this.wk[l]+=this.hann[k]*this.hann[k+l];const o=this.wk[0];for(let l=0;l<HI+2;l++)this.wk[l]/=o;
    this.cos=Float64Array.from({length:NT},(_,k)=>Math.cos(2*Math.PI*k/NT));this.P=new Float64Array(65);this.a=new Float64Array(HI+2);this.O=new Float32Array(36);this.x=new Float64Array(NX);this.neu()}
  neu(){this.top=-6;this.flo=-13;this.kw=new Float64Array(NX);this.km=Float64Array.from(M0);this.kv=Float64Array.from(V0,v=>v*.5);this.lm=Float64Array.from(M0);this.lv=Float64Array.from(V0);this.gm=this.gw=0;this.b=[0,0,0];this.bl=[.35,.35,.45];this.last=this.vv=this.le=this.ge=0}
  hoehe(r,z){                           // Tonhöhe über die Selbstähnlichkeit des Signals, nur Anteile bis 1 kHz
    const{hann,cos,P,a,wk}=this;let m=0;for(let k=0;k<FEN;k++)m+=r[(z+k)&1023];m/=FEN;const y=this.y??=new Float64Array(FEN);for(let k=0;k<FEN;k++)y[k]=(r[(z+k)&1023]-m)*hann[k];
    for(let f=0;f<=64;f++){let c=0,s=0;for(let k=0,j=0;k<FEN;k++,j=(j+f)&1023){c+=y[k]*cos[j];s+=y[k]*cos[(j+256)&1023]}P[f]=c*c+s*s}
    for(let l=0;l<HI+2;l++){if(l&&l<LO-1)continue;let s=P[0];for(let f=1,j=l;f<=64;f++,j=(j+l)&1023)s+=2*P[f]*cos[j];a[l]=s/NT}const n=a[0]+1e-9;for(let l=LO-1;l<HI+2;l++)a[l]/=n*wk[l];
    let g=0;for(let k=LO;k<=HI;k++)if(a[k]>g&&a[k]>=a[k-1]&&a[k]>=a[k+1])g=a[k];if(g<=0)return[0,0];let k=LO;for(;k<HI;k++)if(a[k]>=.88*g&&a[k]>=a[k-1]&&a[k]>=a[k+1])break;
    const q=a[k-1]-2*a[k]+a[k+1],d=q<0?.5*(a[k-1]-a[k+1])/q:0;return[12*Math.log2(SR/(k+d)/150),Math.min(a[k],1)]}
  schritt(L,ring,z){
    const[st,r]=this.hoehe(ring,z),{x,O,kw,km,kv,lm,lv,b,bl}=this;let e=0;for(let i=0;i<NB;i++)e+=L[i];e/=NB;this.top=Math.max(e,this.top-.008,this.flo+3);this.flo=e<this.flo?e:this.flo+(Math.min(e,this.top-2)-this.flo)*.003;
    const u=Math.max(this.flo+.8,this.top-7),lev=kl((e-u)/Math.max(this.top-u,1),0,1);x[0]=st;x[1]=e;for(let g=0;g<NG;g++){let s=0;for(let i=GR[g];i<GR[g+1];i++)s+=L[i];x[2+g]=s/(GR[g+1]-GR[g])-e}x[NX-1]=r;
    const sp=lev>.25,vo=sp&&r>.55;if(sp)this.ge++;
    for(let i=0;i<NX;i++){if(!(i?sp:vo))continue;kw[i]++;let a=Math.max(K1,1/(kw[i]+8)),d=x[i]-km[i];km[i]+=a*d;kv[i]+=a*(d*(x[i]-km[i])-kv[i]);a=Math.max(KL,1/(kw[i]+T0));d=x[i]-lm[i];lm[i]+=a*d;lv[i]+=a*(d*(x[i]-lm[i])-lv[i]);if(!i){this.gw+=K2*(1-this.gw);this.gm+=K2*(st-this.gm)}}
    if(sp){const a=Math.max(KL,1/(this.ge+T0)),z=(i,d)=>{b[i]+=K1*(d-b[i]);bl[i]+=a*(d-bl[i])};z(2,vo?1:0);if(vo&&this.vv)z(0,Math.min(Math.abs(st-this.last),4));z(1,Math.min(Math.abs(e-this.le),4))}
    this.last=st;this.vv=vo;this.le=e;let k=0;for(let i=0;i<NX;i++){O[k++]=kl((km[i]-lm[i])/Math.sqrt(Math.max(lv[i],1e-4)),-4,4);O[k++]=kl(Math.log((kv[i]+.02*V0[i])/(lv[i]+.02*V0[i])),-3,3)}for(let i=0;i<3;i++){O[k++]=kl(Math.log((b[i]+.05)/(bl[i]+.05)),-3,3);O[k++]=b[i]}
    k+=5;O[k]=kl((this.gm/Math.max(this.gw,.01)-lm[0])/Math.sqrt(Math.max(lv[0],1e-4)),-4,4);
    const h=this.h,n=this.n;for(let i=0;i<n[0];i++)h[0][i]=(O[i]-this.mu[i])*this.isd[i];for(let l=0;l<3;l++){const a=h[l],c=h[l+1],W=this.W[l],m=c.length;c.set(this.B[l]);for(let i=0;i<a.length;i++){const v=a[i];if(v)for(let j=0,q=i*m;j<m;j++)c[j]+=v*W[q+j]}if(l<2)for(let j=0;j<m;j++)if(c[j]<0)c[j]=0}
    const y=h[3],mx=Math.max(...y),p=Float32Array.from(y,v=>Math.exp(v-mx)),s=p.reduce((a,v)=>a+v,0);for(let j=0;j<p.length;j++)p[j]/=s;
    const sd=i=>Math.sqrt(Math.max(lv[i],1e-4));return{p,hoch:vo?kl((st-lm[0])/Math.max(sd(0),1.2),-3,3):0,kraft:sp?kl((e-lm[1])/Math.max(sd(1),.6),-3,3):-3,stimme:vo,spricht:sp,gehoert:this.ge/50}}
}
class Ohr extends AudioWorkletProcessor{
  constructor(o){super();const p=o.processorOptions;this.lage=p.stimmung?new Tonlage(p.stimmung):null;this.ring=new Float32Array(NT);this.rp=0;this.zwei=0;const w=new Float32Array(p.netz);let i=0;const nimm=n=>w.subarray(i,i+=n),H=p.form;this.H=H;this.vor=p.vor;this.ctxN=p.vor+p.nach+1;this.W=[];this.B=[];
    for(let l=0;l<3;l++)this.W.push(nimm(H[l]*H[l+1]));for(let l=0;l<3;l++)this.B.push(nimm(H[l+1]));this.h=H.map(n=>new Float32Array(n));
    this.hann=Float32Array.from({length:WIN},(_,n)=>.5-.5*Math.cos(2*Math.PI*n/WIN));const mel=f=>2595*Math.log10(1+f/700),inv=m=>700*(10**(m/2595)-1),a=mel(80),b=mel(7400),P=Array.from({length:NB+2},(_,k)=>inv(a+(b-a)*k/(NB+1))*NF/SR);
    this.bank=Array.from({length:NB},(_,k)=>{const r=[];for(let j=0;j<=NF/2;j++){const v=Math.min((j-P[k])/(P[k+1]-P[k]),(P[k+2]-j)/(P[k+2]-P[k+1]),1);if(v>0)r.push([j,v])}return r});
    this.re=new Float64Array(NF);this.im=new Float64Array(NF);this.rev=new Uint16Array(NF);for(let j=0;j<NF;j++){let r=0;for(let b=0;b<9;b++)r|=((j>>b)&1)<<(8-b);this.rev[j]=r}
    this.m=new Float32Array(NB).fill(-1.2);this.top=-6;this.flo=-13;this.L=new Float32Array(NB);this.verlauf=[];
    // Umrechnung auf 16 kHz mit Tiefpass
    this.q=sampleRate/SR;this.len=Math.ceil(16*this.q)|1;const fc=.46/this.q;this.fir=Float32Array.from({length:this.len*32},(_,n)=>{const x=(n/32-this.len/2)*1,s=x===0?2*fc:Math.sin(2*Math.PI*fc*x)/(Math.PI*x);return s*(.5-.5*Math.cos(2*Math.PI*n/(this.len*32)))});
    this.ein=new Float32Array(16384);this.nEin=0;this.pos=this.len;this.aus=new Float32Array(WIN);this.n16=0;this.seit=0;this.port.onmessage=e=>{if(e.data==='neu'){this.lage?.neu();this.m.fill(-1.2);this.top=-6;this.flo=-13;this.verlauf=[];this.aus.fill(0)}else if(e.data==='ende')this.weg=true}}
  fft(){const{re,im}=this;for(let s=2;s<=NF;s*=2){const h=s/2,w=-2*Math.PI/s;for(let k=0;k<h;k++){const c=Math.cos(w*k),d=Math.sin(w*k);for(let i=k;i<NF;i+=s){const j=i+h,x=re[j]*c-im[j]*d,y=re[j]*d+im[j]*c;re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y}}}}
  bild(){const{re,im,L}=this;re.fill(0);im.fill(0);for(let i=0;i<WIN;i++)re[this.rev[i]]=this.aus[i]*this.hann[i];this.fft();let e=0;
    for(let b=0;b<NB;b++){let s=0;for(const[j,v]of this.bank[b])s+=v*(re[j]*re[j]+im[j]*im[j]);e+=L[b]=Math.log(s+1e-7)}e/=NB;
    this.top=Math.max(e,this.top-.004,this.flo+3);this.flo=e<this.flo?e:this.flo+(Math.min(e,this.top-2)-this.flo)*.0015;const u=Math.max(this.flo+.8,this.top-7),lev=Math.min(1,Math.max(0,(e-u)/Math.max(this.top-u,1)));
    if(lev>.3)for(let b=0;b<NB;b++)this.m[b]+=(L[b]-this.top-this.m[b])*.004;const o=new Float32Array(NB+1);for(let b=0;b<NB;b++)o[b]=Math.min(3,Math.max(-3,(L[b]-this.top-this.m[b])*.35));o[NB]=lev*2-1;
    const V=this.verlauf;V.push(o);if(V.length>this.ctxN)V.shift();while(V.length<this.ctxN)V.unshift(o);
    const h=this.h;for(let k=0;k<this.ctxN;k++)h[0].set(V[k],k*(NB+1));
    for(let l=0;l<3;l++){const a=h[l],z=h[l+1],W=this.W[l],n=z.length;z.set(this.B[l]);for(let i=0;i<a.length;i++){const x=a[i];if(x!==0)for(let j=0,k=i*n;j<n;j++)z[j]+=x*W[k+j]}if(l<2)for(let j=0;j<n;j++)if(z[j]<0)z[j]=0}
    const z=h[3];let mx=-1e9,s=0;for(const x of z)if(x>mx)mx=x;const p=new Float32Array(z.length);for(let j=0;j<p.length;j++)s+=p[j]=Math.exp(z[j]-mx);for(let j=0;j<p.length;j++)p[j]/=s;
    const ton=this.lage&&(this.zwei^=1)?this.lage.schritt(L,this.ring,(this.rp-FEN)&1023):null;this.port.postMessage({p,laut:(V[this.vor][NB]+1)/2,db:e*4.343,t:currentTime,ton})}
  process(ins){if(this.weg)return false;const c=ins[0];const n=c[0]?.length||128;if(this.nEin+n>this.ein.length){const k=Math.floor(this.pos)-this.len;this.ein.copyWithin(0,k,this.nEin);this.nEin-=k;this.pos-=k}
    if(c.length)for(let i=0;i<n;i++){let s=0;for(const k of c)s+=k[i];this.ein[this.nEin+i]=s/c.length}else this.ein.fill(0,this.nEin,this.nEin+n);this.nEin+=n;
    while(this.pos<this.nEin-1){const i=Math.floor(this.pos),f=this.pos-i;let s=0;for(let k=0;k<this.len;k++){const j=Math.round((k+f)*32);if(j<this.fir.length)s+=this.ein[i-k]*this.fir[j]}this.aus.copyWithin(0,1);this.aus[WIN-1]=s;this.ring[this.rp]=s;this.rp=(this.rp+1)&1023;this.pos+=this.q;if(++this.seit===HOP){this.seit=0;this.bild()}}
    return true}
}
registerProcessor('morro-ohr',Ohr);
