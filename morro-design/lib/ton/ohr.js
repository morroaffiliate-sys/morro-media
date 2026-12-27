// Lauterkennung im Ton-Thread: 16 kHz, 26 Mel-Bänder, kleines neuronales Netz, 100 Mal pro Sekunde
const SR=16000,WIN=400,HOP=160,NF=512,NB=26,VOR=9;
class Ohr extends AudioWorkletProcessor{
  constructor(o){super();const p=o.processorOptions,w=new Float32Array(p.netz);let i=0;const nimm=n=>w.subarray(i,i+=n),H=p.form;this.H=H;this.nach=p.nach;this.ctxN=VOR+p.nach+1;this.W=[];this.B=[];
    for(let l=0;l<3;l++)this.W.push(nimm(H[l]*H[l+1]));for(let l=0;l<3;l++)this.B.push(nimm(H[l+1]));this.h=H.map(n=>new Float32Array(n));
    this.hann=Float32Array.from({length:WIN},(_,n)=>.5-.5*Math.cos(2*Math.PI*n/WIN));const mel=f=>2595*Math.log10(1+f/700),inv=m=>700*(10**(m/2595)-1),a=mel(80),b=mel(7400),P=Array.from({length:NB+2},(_,k)=>inv(a+(b-a)*k/(NB+1))*NF/SR);
    this.bank=Array.from({length:NB},(_,k)=>{const r=[];for(let j=0;j<=NF/2;j++){const v=Math.min((j-P[k])/(P[k+1]-P[k]),(P[k+2]-j)/(P[k+2]-P[k+1]),1);if(v>0)r.push([j,v])}return r});
    this.re=new Float64Array(NF);this.im=new Float64Array(NF);this.rev=new Uint16Array(NF);for(let j=0;j<NF;j++){let r=0;for(let b=0;b<9;b++)r|=((j>>b)&1)<<(8-b);this.rev[j]=r}
    this.m=new Float32Array(NB).fill(-1.2);this.top=-6;this.flo=-13;this.L=new Float32Array(NB);this.verlauf=[];
    // Umrechnung auf 16 kHz mit Tiefpass
    this.q=sampleRate/SR;this.len=Math.ceil(16*this.q)|1;const fc=.46/this.q;this.fir=Float32Array.from({length:this.len*32},(_,n)=>{const x=(n/32-this.len/2)*1,s=x===0?2*fc:Math.sin(2*Math.PI*fc*x)/(Math.PI*x);return s*(.5-.5*Math.cos(2*Math.PI*n/(this.len*32)))});
    this.ein=new Float32Array(16384);this.nEin=0;this.pos=this.len;this.aus=new Float32Array(WIN);this.n16=0;this.seit=0;this.port.onmessage=e=>{if(e.data==='neu'){this.m.fill(-1.2);this.top=-6;this.flo=-13;this.verlauf=[];this.aus.fill(0)}else if(e.data==='ende')this.weg=true}}
  fft(){const{re,im}=this;for(let s=2;s<=NF;s*=2){const h=s/2,w=-2*Math.PI/s;for(let k=0;k<h;k++){const c=Math.cos(w*k),d=Math.sin(w*k);for(let i=k;i<NF;i+=s){const j=i+h,x=re[j]*c-im[j]*d,y=re[j]*d+im[j]*c;re[j]=re[i]-x;im[j]=im[i]-y;re[i]+=x;im[i]+=y}}}}
  bild(){const{re,im,L}=this;re.fill(0);im.fill(0);for(let i=0;i<WIN;i++)re[this.rev[i]]=this.aus[i]*this.hann[i];this.fft();let e=0;
    for(let b=0;b<NB;b++){let s=0;for(const[j,v]of this.bank[b])s+=v*(re[j]*re[j]+im[j]*im[j]);e+=L[b]=Math.log(s+1e-7)}e/=NB;
    this.top=Math.max(e,this.top-.004,this.flo+3);this.flo=e<this.flo?e:this.flo+(Math.min(e,this.top-2)-this.flo)*.0015;const u=Math.max(this.flo+.8,this.top-7),lev=Math.min(1,Math.max(0,(e-u)/Math.max(this.top-u,1)));
    if(lev>.3)for(let b=0;b<NB;b++)this.m[b]+=(L[b]-this.top-this.m[b])*.004;const o=new Float32Array(NB+1);for(let b=0;b<NB;b++)o[b]=Math.min(3,Math.max(-3,(L[b]-this.top-this.m[b])*.35));o[NB]=lev*2-1;
    const V=this.verlauf;V.push(o);if(V.length>this.ctxN)V.shift();while(V.length<this.ctxN)V.unshift(o);
    const h=this.h;for(let k=0;k<this.ctxN;k++)h[0].set(V[k],k*(NB+1));
    for(let l=0;l<3;l++){const a=h[l],z=h[l+1],W=this.W[l],n=z.length;z.set(this.B[l]);for(let i=0;i<a.length;i++){const x=a[i];if(x!==0)for(let j=0,k=i*n;j<n;j++)z[j]+=x*W[k+j]}if(l<2)for(let j=0;j<n;j++)if(z[j]<0)z[j]=0}
    const z=h[3];let mx=-1e9,s=0;for(const x of z)if(x>mx)mx=x;const p=new Float32Array(z.length);for(let j=0;j<p.length;j++)s+=p[j]=Math.exp(z[j]-mx);for(let j=0;j<p.length;j++)p[j]/=s;
    this.port.postMessage({p,laut:(V[VOR][NB]+1)/2,db:e*4.343,t:currentTime})}
  process(ins){if(this.weg)return false;const c=ins[0];const n=c[0]?.length||128;if(this.nEin+n>this.ein.length){const k=Math.floor(this.pos)-this.len;this.ein.copyWithin(0,k,this.nEin);this.nEin-=k;this.pos-=k}
    if(c.length)for(let i=0;i<n;i++){let s=0;for(const k of c)s+=k[i];this.ein[this.nEin+i]=s/c.length}else this.ein.fill(0,this.nEin,this.nEin+n);this.nEin+=n;
    while(this.pos<this.nEin-1){const i=Math.floor(this.pos),f=this.pos-i;let s=0;for(let k=0;k<this.len;k++){const j=Math.round((k+f)*32);if(j<this.fir.length)s+=this.ein[i-k]*this.fir[j]}this.aus.copyWithin(0,1);this.aus[WIN-1]=s;this.pos+=this.q;if(++this.seit===HOP){this.seit=0;this.bild()}}
    return true}
}
registerProcessor('morro-ohr',Ohr);
