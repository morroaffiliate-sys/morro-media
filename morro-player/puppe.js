import {mal,dreh,um,richtung,klemm,stufe} from './mathe.js';
// Der Gesicht sitzt auf einem Hals (Puppe, Staender) statt frei vor dem Betrachter.
// Halsrahmen: x = rechts, wenn man ins Gesicht schaut, y = Scheitel, z = Gesicht nach vorn. Ursprung = Halsansatz.
const G=Math.PI/180;
export const RICHTUNG={vorn:[0,0],hinten:[180*G,0],links:[90*G,0],rechts:[-90*G,0],oben:[0,72*G],unten:[0,-60*G]};
export const NAMEN={vorn:'vorne',hinten:'hinten',links:'Seite links',rechts:'Seite rechts',oben:'oben',unten:'unten'};
export const vektor=([w,n])=>[Math.sin(w)*Math.cos(n),Math.sin(n),Math.cos(w)*Math.cos(n)];
const mit=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],kreuz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export const abstand=(a,b)=>Math.acos(klemm(mit(a,b),-1,1));
// Drehung um eine Achse
export function um3(k,w){const c=Math.cos(w),s=Math.sin(w),t=1-c,[x,y,z]=k;return[t*x*x+c,t*x*y+s*z,t*x*z-s*y,0,t*x*y-s*z,t*y*y+c,t*y*z+s*x,0,t*x*z+s*y,t*y*z-s*x,t*z*z+c,0,0,0,0,1]}
// Starre Drehung ohne Massstab und Scherung
export function starr(m){let z=[m[8],m[9],m[10]],y=[m[4],m[5],m[6]],l=Math.hypot(...z)||1;z=z.map(v=>v/l);const d=mit(y,z);y=y.map((v,i)=>v-d*z[i]);l=Math.hypot(...y)||1;y=y.map(v=>v/l);const x=kreuz(y,z);return[...x,0,...y,0,...z,0,0,0,0,1]}
// H: Lage des Halses; aus: Richtung, aus der gefilmt wurde (Halsrahmen); auge: Betrachter. Liefert Drehung und Ort des Bildes
export function sitz(H,aus,auge,masse,gross,frei=22*G){
  const R=starr(H),hoch=(masse[1]+.03)*gross,vor=.085*gross,n=[H[12],H[13],H[14]],mitte=n.map((v,i)=>v+R[4+i]*hoch);
  const l=auge.map((v,i)=>v-mitte[i]),k=Math.hypot(...l)||1,v=richtung(um(R),l.map(x=>x/k)),c=vektor(aus),w=abstand(c,v);
  // Bis etwa 22 Grad traegt die Gesichtsform den Blick von der Seite, darueber dreht sich das Bild weich mit
  let B=dreh(aus[0],-aus[1]);const mehr=w>frei?(w-frei)*(1-stufe(80*G,150*G,w)*.5):0;
  if(mehr>1e-4){let a=kreuz(c,v);const q=Math.hypot(...a);a=q>1e-4?a.map(x=>x/q):[0,1,0];B=mal(um3(a,mehr),B)}
  const D=mal(R,B),p=mitte.map((x,i)=>x+D[8+i]*vor);
  return{R:D,p,blick:v,fern:w}}
// Welcher Teil des Videos passt zum Standort des Betrachters?
export class Szenen{
  constructor(){this.k=null;this.liste=[];this.jetzt=null;this.sicht=1;this.merk=new Map;this.neu=null;this.seit=0;this.stand=0}
  lade(M,dauer=1e9){if(this.k===M&&this.dauer===dauer)return;this.k=M;this.dauer=dauer;this.jetzt=null;this.neu=null;this.merk.clear();this.liste=[];this.lagen=M?.k?.lagen||[];this.ab=M?.k?.start||0;
    const w=M?.k?.winkel;
    if(w?.length)this.liste=w.map(([a,b,n])=>({a,b:Math.min(b,dauer-.05),n})).filter(x=>RICHTUNG[x.n]&&x.b-x.a>.3);
    else{ // keine Angaben: aus der gemessenen Gesichtslage schliessen, nur wenn es wirklich verschiedene Blickwinkel gibt
      let q=null;const L=[];this.lagen.forEach(([d,n,da],i)=>{const g=da<0?null:da<.25?'hinten':this.art([-d,-n]);if(q&&q.n===g)q.b=this.ab+i+1;else{q={a:this.ab+i,b:this.ab+i+1,n:g};L.push(q)}});
      const lang=L.filter(x=>x.n&&x.b-x.a>=4);if(new Set(lang.map(x=>x.n)).size>1)this.liste=lang}
    for(const s of this.liste){s.b=Math.min(s.b,dauer-.05);const z=this.lagen.slice(Math.max(0,Math.floor(s.a-this.ab)),Math.max(1,Math.ceil(s.b-this.ab))).filter(x=>x[2]>.4),m=i=>{const v=z.map(x=>x[i]).sort((a,b)=>a-b);return v[v.length>>1]};
      const g=[-m(0),-m(1)];s.aus=z.length>1&&abstand(vektor(g),vektor(RICHTUNG[s.n]))<65*G?g:RICHTUNG[s.n]}}
  art(r){const v=vektor(r);return Object.keys(RICHTUNG).reduce((a,b)=>abstand(v,vektor(RICHTUNG[a]))<=abstand(v,vektor(RICHTUNG[b]))+(a==='vorn'?.15:0)?a:b)}
  bei(t){return this.liste.find(s=>t>=s.a-.02&&t<s.b)||null}
  // Aus welcher Richtung ist das Bild zur Zeit t gefilmt?
  richtung(t,lang,rollen=0){const s=this.bei(t);if(s)return Math.abs(rollen)>.5?RICHTUNG[s.n]:s.aus;
    // Liegt die Person im Bild, die gemessene Richtung genauso aufrichten wie das Bild
    if(lang&&rollen){const c=Math.cos(rollen),q=Math.sin(rollen);lang=[lang[0]*c-lang[1]*q,lang[0]*q+lang[1]*c]}
    return lang?[klemm(-lang[0],-1.9,1.9),klemm(-lang[1],-1.2,1.2)]:[0,0]}
  // In jedem Anzeigebild. blick: Richtung des Betrachters im Halsrahmen
  schritt(video,t,blick,dt,an,verstecken){
    let ziel=1;
    if(an&&this.liste.length>1&&blick){
      const hier=this.jetzt&&t<this.jetzt.b+.6&&t>this.jetzt.a-.6?this.jetzt:this.bei(t),arten=[...new Set(this.liste.map(s=>s.n))],w=n=>{const q=Math.min(...this.liste.filter(s=>s.n===n).map(s=>abstand(vektor(s.aus),blick)));return n==='vorn'||q<50*G?q:q+40*G};
      const best=arten.reduce((a,b)=>w(a)<=w(b)?a:b);
      if(!hier||best!==hier.n&&w(best)<w(hier.n)-9*G){if(this.neu!==best){this.neu=best;this.seit=0}this.seit+=dt}else this.neu=null;
      if(!this.springt&&this.neu&&(this.seit>.35||!hier||t>=hier.b-.3)){ziel=0;if(this.sicht<.04||!hier){if(hier)this.merk.set(hier.n,t);const m=this.merk.get(this.neu),q=this.liste.filter(s=>s.n===this.neu);this.gehe(video,q.find(s=>m>=s.a&&m<s.b-1)||q[0],m)}}
      else if(!this.springt&&hier&&!video.paused&&t>=hier.b-.05&&t<hier.b+.6){ // Szene zu Ende: naechste aus derselben Richtung, sonst von vorn
        const q=this.liste.filter(s=>s.n===hier.n);this.gehe(video,q[(q.indexOf(hier)+1)%q.length])}
      else if(hier&&!this.springt)this.jetzt=hier}
    if(this.springt){const s=this.springt;if(!video.seeking&&t>=s.a-.05&&t<s.b||(this.stand+=dt)>4)this.springt=null;else ziel=this.weich?1:0}
    // Fuer diese Richtung gibt es keine Aufnahme: lieber nichts zeigen als ein Gesicht, das nicht sein kann
    if(verstecken&&blick&&!this.springt)ziel=Math.min(ziel,1-stufe(88*G,108*G,abstand(vektor(this.richtung(t,this.lang)),blick)));
    this.sicht+=(ziel-this.sicht)*(1-Math.exp(-dt/(ziel?.09:.06)));return this.sicht}
  // Bilder ausserhalb der gewaehlten Szene nicht uebernehmen, sonst blitzt am Ende die naechste auf
  sperre(t){const s=this.jetzt;return !!s&&(t>=s.b||t<s.a-.03)}
  gehe(video,s,m){this.weich=this.jetzt&&this.jetzt.n===s.n;this.jetzt=this.springt=s;this.neu=null;this.stand=0;video.currentTime=m>=s.a&&m<s.b-1?m:s.a+.02}
}
