// Ruhige Markerlage: beide Loesungen des flachen Markers, Umklappen unterdruecken, Ausreisser verwerfen, Zittern glaetten.
// Die Lage ist hier immer Ort p plus Einheitsquaternion q, kann also nie verzerren.
import {incrementPose} from './lib/tag/src/rig.mjs';
import {linear,projectResidual} from './lib/tag/src/solver.mjs';
import {cvToGL,product,matToQuat,quatAngle,quatSlerp,quatNormalize,composeRigid} from './lib/tag/src/runtime.mjs';

const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qi=q=>[-q[0],-q[1],-q[2],q[3]];
const logQ=q=>{const s=q[3]<0?-1:1,l=Math.hypot(q[0],q[1],q[2]);return l<1e-9?[0,0,0]:[0,1,2].map(i=>s*q[i]/l*2*Math.atan2(l,s*q[3]))};
const expQ=v=>{const a=Math.hypot(...v);return a<1e-9?[0,0,0,1]:[...v.map(x=>x/a*Math.sin(a/2)),Math.cos(a/2)]};
const stufe=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
const quadrat=r=>r.reduce((s,v)=>s+v*v,0);

// Pose durch kleinste Fehler im Bild verfeinern
function feiner(pose,tags,K){
  let r=projectResidual(pose,tags,K),mu=1e-3;if(!r)return null;let e=quadrat(r);
  for(let n=0;n<12;n++){
    const J=[];for(let j=0;j<6;j++){const d=[0,0,0,0,0,0];d[j]=1e-6;const x=projectResidual(incrementPose(pose,d),tags,K);if(!x)return null;J.push(x.map((v,i)=>(v-r[i])/1e-6))}
    const A=J.map((a,i)=>J.map((b,j)=>a.reduce((s,v,k)=>s+v*b[k],0)*(i===j?1+mu:1))),s=linear(A,J.map(a=>-a.reduce((x,v,k)=>x+v*r[k],0)));if(!s)break;
    const p=incrementPose(pose,s),x=projectResidual(p,tags,K),f=x?quadrat(x):Infinity;
    if(f<e){const fertig=e-f<1e-7;pose=p;r=x;e=f;mu/=5;if(fertig)break}else{mu*=8;if(mu>1e6)break}}
  return{pose,rms:Math.sqrt(e/4)}}

/** Ein flacher Marker hat zwei moegliche Lagen, gespiegelt an der Blicklinie. Beide zurueckgeben, die bessere zuerst. */
export function beide(pose,d,K){
  const h=d.mm/2000,tags=[{points:[[-h,-h],[h,-h],[h,h],[-h,h]],pixels:d.corners}],a=feiner(pose,tags,K);if(!a)return[];
  const t=a.pose.t,l=Math.hypot(...t),v=t.map(x=>x/l),um=r=>{const c=2*(r[0]*v[0]+r[1]*v[1]+r[2]*v[2]);return v.map((x,i)=>c*x-r[i])};
  // halbe Drehung um die Blicklinie, danach halbe Drehung des Markers in seiner Ebene
  const R=a.pose.R.map(um),b=feiner({R:[R[0].map(x=>-x),R[1].map(x=>-x),R[2]],t:t.slice()},tags,K),aus=[a];
  if(b){const w=Math.acos(Math.max(-1,Math.min(1,[0,1,2].reduce((s,i)=>s+a.pose.R[2][i]*b.pose.R[2][i],0))));if(w>.06&&b.pose.t[2]>0)aus.push(b)}
  return aus.sort((x,y)=>x.rms-y.rms)}

export class Ruhe{
  constructor(){this.leer()}
  leer(){this.p=null;this.q=null;this.t=-1e9;this.v=[0,0,0];this.n=0;this.mp=[0,0,0];this.mq=[0,0,0];this.neu=[];this.gegen=0;this.letzte=null;this.rp=this.rq=0;this.sp=this.sq=null;this.weich=0;this.bewegt=0;this.verworfen=0}
  /** Eine Messung. head: Brille im Raum, X: Kamera an der Brille, wahl: Ergebnis von beide(), wackel: Drehtempo der Brille in rad/s. Gibt zurueck, ob eine Lage steht. */
  messung(wahl,head,X,K,d,t,wackel=0){
    const roh=wahl.map(w=>{const W=product(head,X,cvToGL(w.pose));return{p:[W[12],W[13],W[14]],q:matToQuat(W),e:w.rms*w.rms,z:w.pose.t[2]}}).filter(w=>[...w.p,...w.q].every(Number.isFinite)&&w.z>.1&&w.z<6);
    if(!roh.length||!(t>this.t)){this.verworfen++;return!!this.p}
    // Ist die Lage gerade bekannt, gilt die Loesung, die dazu passt. Nur wenn die andere lange deutlich besser ins Bild passt, wird gewechselt
    if(this.p&&t-this.t<2000){
      const s=roh.slice().sort((a,b)=>quatAngle(a.q,this.q)-quatAngle(b.q,this.q)),m=s[0];
      if(s[1]){this.gegen=Math.max(0,this.gegen*.97+Math.max(-1,Math.min(1,(m.e-s[1].e)/.12-.3)));if(this.gegen>12){this.gegen=0;this.neu=[];this.setzen(s[1],t);return true}}
      const sprung=Math.hypot(...m.p.map((x,i)=>x-this.p[i])),dreh=quatAngle(m.q,this.q);
      if(sprung<.22&&dreh<.6&&m.e<6){this.neu=[];if(t-this.t>450){this.weich=1;this.letzte=null}this.folgen(m,K,d,t,wackel);return true}
    }
    // Neu gefunden oder weit gesprungen: erst glauben, wenn mehrere Bilder hintereinander dasselbe sagen
    if(this.neu.length&&t-this.neu.at(-1).t>4000)this.neu=[];
    this.neu.push({t,roh});if(this.neu.length>8)this.neu.shift();const N=this.neu,noetig=t-N[0].t>600?3:this.p?4:5;
    if(N.length>=noetig){
      let best=null;
      for(const a of N.at(-1).roh){let e=a.e,n=1,p=a.p.slice(),q=a.q;
        for(const b of N.slice(0,-1)){const c=b.roh.filter(c=>Math.hypot(...c.p.map((x,i)=>x-a.p[i]))<.12&&quatAngle(c.q,a.q)<.45).sort((x,y)=>quatAngle(x.q,a.q)-quatAngle(y.q,a.q))[0];if(c){n++;e+=c.e;p=p.map((x,i)=>x+(c.p[i]-x)/n);q=quatSlerp(q,c.q,1/n)}}
        // auch die alte Drehung zaehlt: ein Marker an der Puppe klappt nicht um, waehrend er kurz verdeckt ist
        const alt=this.q&&quatAngle(q,this.q)<.6?-.15:0;
        if(n>=noetig&&(!best||e/n+alt<best.g))best={p,q,g:e/n+alt}}
      if(best){this.setzen(best,t);return true}}
    this.verworfen++;return!!this.p}
  setzen(m,t){
    const da=!!this.sp;this.p=m.p.slice();this.q=quatNormalize(m.q);this.t=t;this.v=[0,0,0];this.n=4;this.mp=[0,0,0];this.mq=[0,0,0];this.neu=[];this.gegen=0;this.bewegt=0;this.letzte=null;
    if(da)this.weich=1;else{this.sp=this.p.slice();this.sq=this.q}}
  folgen(m,K,d,t,wackel){
    const h=Math.max(.008,(t-this.t)/1000);
    // erwartetes Rauschen aus Entfernung und Groesse im Bild; dreht sich die Brille schnell, sind die Bilder weniger wert
    const w=1+(wackel/.5)**2;let sp=(.0012+.22*m.z/K.fx+.16*m.z*m.z/(K.fx*d.mm/1000))*Math.sqrt(w),sq=(.006+.5/Math.max(12,d.e))*Math.sqrt(w);
    // Wie stark streuen die Messungen wirklich? Zweite Differenzen, damit gleichmaessige Bewegung nicht als Rauschen zaehlt
    const l=this.letzte,ds=l&&[m.p.map((x,i)=>x-l.p[i]),logQ(qm(m.q,qi(l.q)))];
    if(l?.ds){const f=.12,z=[0,1].map(j=>Math.hypot(...ds[j].map((x,i)=>x-l.ds[j][i]))/Math.sqrt(6));this.rp+=(Math.min(z[0],.06)-this.rp)*f;this.rq+=(Math.min(z[1],.4)-this.rq)*f}
    this.letzte={p:m.p,q:m.q,ds};sp=Math.max(sp,Math.min(this.rp*1.1,sp*4));sq=Math.max(sq,Math.min(this.rq*1.1,sq*10));
    const dp=m.p.map((x,i)=>x-this.p[i]),dq=logQ(qm(m.q,qi(this.q))),k=1-Math.exp(-h/.075);
    this.mp=this.mp.map((x,i)=>x+(dp[i]-x)*k);this.mq=this.mq.map((x,i)=>x+(dq[i]-x)*k);
    // Zeigen die letzten Bilder gemeinsam in eine Richtung, bewegt sich der Marker wirklich; sonst ist es Rauschen
    const bp=stufe(1.3,4,Math.hypot(...this.mp)/sp),bq=stufe(1.3,4,Math.hypot(...this.mq)/sq);
    this.n=Math.min(70,this.n+1/w)*(1-.5*Math.max(bp,bq));this.bewegt=bp;
    const ruhig=1/(this.n+1)/w,a=ruhig+(.62-ruhig)*bp,b=ruhig+(.55-ruhig)*bq,alt=this.p;
    // Einzelne Ausreisser duerfen auch im Stillstand kaum ziehen
    const grenze=(v,s,f)=>{const l=Math.hypot(...v),g=f>.2?1:Math.min(1,3*s/Math.max(l,1e-9));return v.map(x=>x*g)};
    const ep=grenze(dp,sp,bp),eq=grenze(dq,sq,bq);
    this.p=alt.map((x,i)=>x+ep[i]*a);this.q=quatNormalize(qm(expQ(eq.map(x=>x*b)),this.q));
    const kv=1-Math.exp(-h/.09);this.v=this.v.map((x,i)=>(x+((this.p[i]-alt[i])/h-x)*kv)*(bp>.05?1:.6));this.t=t}
  /** Jede Bildwiederholung: weiche Lage. zeit in derselben Uhr wie t, sichtbar: gerade erkannt. */
  bild(zeit,dt,sichtbar){
    if(!this.p)return null;
    const vor=sichtbar?this.bewegt*Math.min(.14,Math.max(0,(zeit-this.t)/1000+.03)):0,z=this.p.map((x,i)=>x+this.v[i]*vor);
    this.weich=Math.max(0,this.weich-dt/.9);
    const k=1-Math.exp(-dt/(.045+.2*this.weich));
    this.sp=this.sp.map((x,i)=>x+(z[i]-x)*k);this.sq=quatSlerp(this.sq,this.q,k);
    return composeRigid(this.sp,this.sq)}
}
