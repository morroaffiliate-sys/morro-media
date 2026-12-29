// Liest die Maskendatei stueckweise, damit auch lange Videos nicht in den Speicher muessen
export class Maske{
  static async passt(f){return new TextDecoder().decode(await f.slice(0,6).arrayBuffer())==='MASKE1'}
  static async oeffnen(f){
    const o=new Maske;o.f=f;
    const a=new DataView(await f.slice(8,12).arrayBuffer()).getUint32(0,true);
    o.k=JSON.parse(await f.slice(12,12+a).text());
    const e=new DataView(await f.slice(f.size-16).arrayBuffer());
    if(e.getUint32(12,false)!==0x454e4445)throw new Error('Die Maske ist unvollständig. Bitte noch einmal kopieren.');
    const n=e.getUint32(8,true),p=e.getUint32(0,true)+e.getUint32(4,true)*2**32,t=new DataView(await f.slice(p,p+n*12).arrayBuffer());
    o.tab=[];for(let i=0;i<n;i++)o.tab.push([t.getUint32(i*12,true)+t.getUint32(i*12+4,true)*2**32,t.getUint32(i*12+8,true)]);
    o.m=o.k.m;o.je=30;o.dauer=o.k.n*o.k.takt;o.bild=1/(o.k.fps||60);o.b=new Map;o.leer=new Uint8Array(o.m*o.m*2);
    o.x=o.k.extra||0;o.aus=o.k.aus||[];
    // Masken vom Mac beziehen sich auf Breite und Hoehe des Auges. Ist das Bild nicht quadratisch, auf ein Quadrat umrechnen, sonst verzerrt sich alles
    const A=o.k.art,ew=/^(sbs|lr)$/.test(A)?o.k.w/2:o.k.w,eh=/^(ou|tb)$/.test(A)?o.k.h/2:o.k.h,S=Math.max(ew,eh);o.q=o.k.quadrat||Math.abs(ew/eh-1)<.02?null:[ew/S,eh/S];if(o.q)o.k.quadrat=1;
    o.auge=16+o.m*o.m+4*o.x;o.eins=(o.k.augen===1?1:2)*o.auge;await o.laden(0);return o}
  laden(i){
    if(i<0||i>=this.tab.length)return null;
    let q=this.b.get(i);if(q)return q.p;
    q={d:null};this.b.set(i,q);const [a,l]=this.tab[i];
    q.p=new Response(this.f.slice(a,a+l).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer().then(d=>{q.d=d});
    if(this.b.size>6)for(const k of this.b.keys())if(k!==i&&k!==0&&this.b.size>6&&Math.abs(k-i)>1)this.b.delete(k);
    return q.p}
  // Zwei Zeitpunkte um t herum und das Mischverhaeltnis
  stelle(t){const Z=this.k.zeiten;if(Z){let a=0,b=Z.length-1;while(a<b){const m=(a+b+1)>>1;if(Z[m]<=t+.001)a=m;else b=m-1}const j=Math.min(Z.length-1,a+1);return[a,j,j>a?Math.max(0,Math.min(1,(t-Z[a])/(Z[j]-Z[a]))):0]}
    const x=Math.max(0,Math.min(this.k.n-1,(t-(this.k.start||0))/this.k.takt+1e-3)),i=Math.floor(x);return[i,Math.min(this.k.n-1,i+1),Math.max(0,x-i-1e-3)]}
  // Gesichtslage und Augen zum Zeitpunkt t, zwischen zwei Messungen gemischt
  gesicht(t,auge){
    if(this.x<22)return null;const [i,j,f]=this.stelle(t),lies=n=>{const q=this.b.get(Math.floor(n/this.je));if(!q||!q.d)return null;const p=(n%this.je)*this.eins+(this.k.augen===1?0:auge)*this.auge+16+this.m*this.m,d=new DataView(q.d,p,88),o=[];for(let k=0;k<22;k++)o.push(d.getFloat32(k*4,true));if(this.q){const [X,Y]=this.q;for(const k of[1,8,12,15,19])o[k]=(o[k]-.5)*X+.5;for(const k of[2,9,13,16,20])o[k]=(o[k]-.5)*Y+.5;for(const k of[3,10,14,17,21])o[k]*=X;o[4]*=Y}return o[0]>.3?o:null};
    const a=lies(i),b=lies(j);if(!a||!b)return a||b;return a.map((v,k)=>v+(b[k]-v)*f)}
  hol(i,auge){
    const n=Math.floor(i/this.je);this.laden(n);this.laden(n+1<this.tab.length?n+1:0);
    const q=this.b.get(n);if(!q||!q.d)return null;
    const p=(i-n*this.je)*this.eins+(this.k.augen===1?0:auge)*this.auge,d=new DataView(q.d,p,16);
    const k=[0,4,8,12].map(z=>d.getFloat32(z,true)),Q=this.q;return{k:Q?[(k[0]-.5)*Q[0]+.5,(k[1]-.5)*Q[1]+.5,k[2]*Q[0],k[3]*Q[1]]:k,r:new Uint8Array(q.d,p+16,this.m*this.m)}}
}
