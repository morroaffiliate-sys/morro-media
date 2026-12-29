import {mal,dreh,lage,um,punkt,richtung,klemm,stufe,winkel} from './mathe.js';
import {halb,streckung} from './form.js';
import {sitz} from './puppe.js';
import {starr,aufsetzen,begrenzen} from './starr.js';
const EIN=dreh(0,0);
// Das Gesicht als Gegenstand im Raum: Ort, Drehung zum Betrachter, Ruhighalten, Augen
export class Kopie{
  constructor(O){this.O=O;this.welt=null;this.t=null;this.rel=null;this.s=null;this.a=[null,null];this.da=[0,0]}
  setzen({p,w}){this.welt=lage(dreh(w,0),p);this.rel=null}
  frei(){this.rel=null;this.t=null}
  // Traeger (Anker, Hand, Marker) hat sich bewegt
  traeger(roh,dt=0){const t=starr(roh);if(!t)return;this.t=t;const M=this.O.halt==='marker';
    if(!this.rel){if(M)this.rel=[...mal(um(t),aufsetzen(t,this.auge,this.O.puppe?.1:.2))];
      else if(this.anHand){this.rel=[...mal(um(t),lage(this.welt||EIN,[t[12],t[13]+.2,t[14]-.02]))];this.anHand=false}
      else this.rel=[...mal(um(t),this.welt)]}
    const w=starr(mal(t,this.rel));if(!w){this.rel=null;return}
    // Vom bisherigen Ort weich zum Marker gleiten statt springen
    if(this.gleit&&this.welt){this.gleit.t+=dt/.6;const f=stufe(0,1,this.gleit.t),v=this.gleit.von;if(f<1){const m=w.map((x,i)=>v[i]+(x-v[i])*f);this.welt=starr(m)||w;return}}
    this.gleit=null;this.welt=w}
  gleiten(){this.gleit=this.welt?{von:Float32Array.from(this.welt),t:0}:null}
  neu(){this.gleit=null;if(this.t)this.rel=[...mal(um(this.t),this.welt)]}
  // Zeigt das Gesicht ohnehin zum Betrachter, bleibt die unsichtbare Drehung beim Greifen, wie sie war. Sonst stuende es bei "Fest" ploetzlich schief
  greifen(m){const w=starr(m);if(!w)return;if(this.O.dreh==='zu mir'&&!this.O.puppe&&this.welt)for(let i=0;i<11;i++)w[i]=this.welt[i];this.welt=w;this.neu()}
  schieben(d){if(!this.welt)return;for(let i=0;i<3;i++)this.welt[12+i]+=d[i];this.neu()}
  entfernen(auge,d){const w=this.welt,r=[w[12]-auge[0],w[13]-auge[1],w[14]-auge[2]],l=Math.hypot(...r)||1,n=klemm(l-d,.25,8);this.schieben(r.map(v=>v/l*n-v))}
  // Mitte und Groesse des Gesichts im Video, beide Augen
  messen(z,M,t,dt){
    const g=[M.gesicht(t,0),M.gesicht(t,1)];let c=[null,null],h=null,n=[0,-.1],rl=0,ng=null;
    for(const a of[0,1]){if(g[a]){c[a]=[g[a][1],g[a][2]];rl=g[a][7]||rl;ng=[g[a][5],g[a][6]];h=[g[a][3],g[a][4]];const x=klemm(g[a][5],-1,1)*.8,y=klemm(g[a][6],-1,1)*.8*g[a][4]/g[a][3],C=Math.cos(rl),S=Math.sin(rl);n=[x*C-y*S,x*S+y*C-.12]}
      else{const j=z.jetzt&&z.jetzt[a],k=j&&(j.k0[2]>0?j.k0:j.k1);if(k&&k[2]>0)c[a]=[k[0]+k[2]/2,k[1]+k[3]*.47]}}
    c[0]=c[0]||c[1];c[1]=c[1]||c[0];if(!c[0])return this.s;
    if(!h){const j=z.jetzt[0],k=j.k0[2]>0?j.k0:j.k1;h=this.s?this.s.h:[k[2]*.16,k[2]*.22]}
    const mi=[(c[0][0]+c[1][0])/2,(c[0][1]+c[1][1])/2],de=[(c[1][0]-c[0][0])/2,(c[1][1]-c[0][1])/2],s=this.s;
    if(!s||Math.abs(t-this.letzt)>.6||t<this.letzt||Math.hypot(mi[0]-s.roh[0],mi[1]-s.roh[1])>.08)this.s={mi,de,h,n,rl,lang:rl,roh:mi,nl:ng};
    else{const k=T=>1-Math.exp(-dt/T),m=(a,b,f)=>a.map((v,i)=>v+(b[i]-v)*f),r=this.O.ruhig;
      this.s={mi:m(s.mi,mi,k(r?.07:9)),de:m(s.de,de,k(.4)),h:m(s.h,h,k(r?.5:9)),n:m(s.n,n,k(.1)),rl:s.rl+winkel(rl-s.rl)*k(.08),lang:s.lang+winkel(rl-s.lang)*k(2.5),roh:mi,nl:ng?s.nl?m(s.nl,ng,k(2.5)):ng:s.nl}}
    this.letzt=t;return this.s}
  // Die beiden Augen des Gesichts, wie sie linkes und rechtes Videobild sehen. Nur wo beide Bilder einzeln vermessen sind
  augpaar(M,t,dt){
    const g=M.live||M.k?.augen===1||!M.x?[]:[M.gesicht(t,0),M.gesicht(t,1)],gut=g[0]&&g[1]&&g[0][8]&&g[1][8]&&g[0][0]>.5&&g[1][0]>.5;
    this.pa=klemm((this.pa||0)+(gut?dt:-dt)/.25,0,1);if(!gut)return this.pp;
    const roh=[8,15].map(i=>[g[0][i],g[0][i+1],g[1][i],g[1][i+1]]),v=this.pp;
    if(!v||Math.abs(t-this.pt)>.4||t<this.pt||Math.hypot(roh[0][0]-v[0][0],roh[0][1]-v[0][1])>.06)this.pp=roh;
    else{const f=1-Math.exp(-dt/.045),d=1-Math.exp(-dt/.14);this.pp=v.map((a,i)=>{const n=roh[i],mi=[0,1].map(j=>{const x=(a[j]+a[j+2])/2;return x+((n[j]+n[j+2])/2-x)*f}),un=[0,1].map(j=>{const x=(a[j]-a[j+2])/2;return x+((n[j]-n[j+2])/2-x)*d});return[mi[0]+un[0],mi[1]+un[1],mi[0]-un[0],mi[1]-un[1]]})}
    this.pt=t;return this.pp}
  // Original: kommt das Gesicht naeher als etwa 45 cm, schaffen die Augen es nicht mehr, beide Bilder zu verschmelzen. Dann ruecken die Bilder etwas zusammen
  original(z,M,t,dt){
    const s=this.messen(z,M,t,dt);if(!s){this.eins=false;return null}const eng=this.quer=streckung(z.form,s.mi);this.einfach(.074/Math.tan(klemm(halb(z.form,s.mi,s.h)[0],.01,1.2)));if(!this.O.nah&&!this.eins)return null;const p=this.augpaar(M,t,dt),w=p?this.pa:0;
    const h=[0,1].map(i=>s.de[i]*(1-w)+(p?((p[0][2+i]+p[1][2+i])-(p[0][i]+p[1][i]))/4*w:0)),weit=2*Math.abs(h[0])*z.form.skala*eng,f=1-Math.min(1,.142/Math.max(weit,1e-4));
    if(this.eins){const k=this.O.nah?1-f:1;return[[-h[0]*(1-k),-h[1]],[-h[0]*(1+k),-h[1]]]}
    return[[-h[0]*f,-h[1]],[h[0]*f,h[1]]]}
  // Stereo aus: beide Augen bekommen dasselbe Bild, dann kann nichts doppelt sein. Automatisch nur, wenn jemand sehr nah an der Kamera war
  einfach(D){const m=this.O.stereo;this.eins=m===0||m===2&&D<(this.eins?.62:.5);return this.eins}
  bild(z,M,t,auge,dt){
    this.auge=auge;    const s=this.messen(z,M,t,dt);if(!s||!this.welt)return null;const O=this.O,w=this.welt,p=[w[12],w[13],w[14]],d=[auge[0]-p[0],auge[1]-p[1],auge[2]-p[2]];
    const n=Math.atan2(d[1],Math.hypot(d[0],d[2])),k={folgt:1,bleibt:0,umgekehrt:-.3}[O.neig];
    let R,ort=p;const hb0=.074,hw=halb(z.form,s.mi,s.h),ms=[hb0,hb0*Math.tan(hw[1])/Math.tan(hw[0])];this.quer=streckung(z.form,s.mi);this.blick=null;
    if(O.puppe){const q=sitz(w,this.szenen?this.szenen.richtung(t,s.nl,O.auf?s.lang:0):[0,0],auge,ms,O.gross);R=q.R;ort=q.p;this.blick=q.blick}
    else if(O.dreh==='zu mir')R=dreh(Math.atan2(d[0],d[2]),-klemm(n*k,-1.25,1.25));
    else{// feste Drehung aus der Lage im Raum, Neigung je nach Wahl dazu
      const l=Math.hypot(w[0],w[1],w[2])||1,B=lage([...w],[0,0,0],1);for(let i=0;i<11;i++)B[i]=w[i]/l;
      if(k){const q=richtung(um(B),d),e=Math.atan2(q[1],Math.hypot(q[0],q[2]));R=mal(B,dreh(0,-klemm(e*k,-1,1)))}else R=B;if(O.halt==='marker')R=begrenzen(R,d)}
    // Aufrichten: nur die dauerhafte Lage ausgleichen, kurze Bewegungen bleiben
    if(O.auf&&s.lang){const c=Math.cos(s.lang),q=Math.sin(s.lang);R=mal(R,[c,q,0,0,-q,c,0,0,0,0,1,0,0,0,0,1])}
    const D=.074/Math.tan(klemm(hw[0],.01,1.2));
    const mitte=[[s.mi[0]-s.de[0],s.mi[1]-s.de[1]],[s.mi[0]+s.de[0],s.mi[1]+s.de[1]]],ap=this.augpaar(M,t,dt);
    const paar=ap&&[0,1].map(a=>ap.flatMap(q=>{const l=[q[0]-mitte[0][0],q[1]-mitte[0][1]],r=[q[2]-mitte[1][0],q[3]-mitte[1][1]];return[(l[0]+r[0])/2,(l[1]+r[1])/2,...(a?r:l)]}));
    return{mono:this.einfach(D),M:lage(R,ort,O.gross>0?O.gross:1),paar,eins:this.pa,relief:[0,.6,1][O.relief],D,mitte,masse:ms,nase:s.n,kipp:s.rl}}
  // Augenkontakt: wie weit muss die Iris wandern?
  augen(M,t,ding,dt){
    const O=this.O;if(!O.augen||!M.x){this.a=[null,null];return[null,null]}
    let w=[0,0];if(ding&&this.auge){const q=richtung(um(lage(ding.M,[0,0,0],1/(O.gross||1))),this.auge.map((v,i)=>v-ding.M[12+i]));w=[Math.atan2(q[0],q[2]),Math.atan2(q[1],Math.hypot(q[0],q[2]))]}
    const quer=ding||this.O.halt==='blick'?this.quer||1:1;
    return[0,1].map(a=>{const g=M.gesicht(t,a);if(g&&quer!==1)for(const i of[8,10,12,14,15,17,19,21])g[i]*=quer;if(!g||!g[8]){this.a[a]=null;this.da[a]=0;return null}this.da[a]=Math.min(1,this.da[a]+dt/.25);
      const o=[8,15],ab=o.map(i=>[(g[i+4]-g[i])/g[i+2],(g[i+5]-g[i+1])/g[i+2]]),mi=[(ab[0][0]+ab[1][0])/2,(ab[0][1]+ab[1][1])/2];
      // Blick = Gesichtsdrehung plus Stellung der Iris im Auge
      const ist=[g[5]+Math.asin(klemm(mi[0]*1.2,-.9,.9)),g[6]-Math.asin(klemm((mi[1]+.04)*1.2,-.9,.9))],fehlt=[w[0]-ist[0],w[1]-ist[1]];
      const nah=1-stufe(.45,.8,Math.hypot(fehlt[0],fehlt[1]*1.2)),ziel=[klemm(fehlt[0],-.34,.34)*nah,klemm(fehlt[1],-.13,.17)*nah];
      const f=1-Math.exp(-dt/.09),v=this.a[a]||[0,0];this.a[a]=v.map((x,i)=>x+(ziel[i]-x)*f);if(a&&this.a[0]&&!M.live){const m=this.a[0].map((x,i)=>(x+this.a[1][i])/2);this.a[1]=m}
      const b=[];o.forEach(i=>{const auf=O.augen*this.da[a]*(1-stufe(.42,.6,Math.abs(g[5])))*stufe(.13,.3,g[i+3])*stufe(.3,.6,g[0]);b.push(this.a[a][0]*.8*g[i+2]*auf,-this.a[a][1]*.8*g[i+2]*auf,auf>.02?g[i+6]:0)});
      return{aug:[g[8],g[9],g[10],g[11],g[15],g[16],g[17],g[18]],blick:b,iris:[g[12],g[13],g[19],g[20]],roll:g[7],quer}})}
}
