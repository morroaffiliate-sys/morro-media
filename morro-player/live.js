// Sofort-Modus: gleiche Schnittstelle wie eine Maskendatei, die Masken entstehen aber waehrend des Abspielens
import {klemm} from './mathe.js';
import {feld,hole,FORMEN} from './form.js';
const N=256;
export class Live{
  constructor(){this.form=FORMEN.vr180;this.live=true;this.m=N;this.x=22;this.dauer=0;this.bild=1/60;this.liste=[];this.nr=0;this.kasten=[null,null];this.frei=false;this.weg='';this.ms=0;this.rate=0;this.schub=0;this.punkte=false;this.verloren=0;this.pannen=0;this.sucht=[false,false];this.einzeln=false;this.zuletzt=-1;this.klein=[0,1].map(()=>new OffscreenCanvas(N,N).getContext('2d',{alpha:false}));
    this.w=new Worker(new URL('./erkenner.js',import.meta.url),{type:'module'});
    this.fertig=new Promise((ja,nein)=>{this.w.onmessage=e=>{const d=e.data;if(d.art==='bereit'){this.weg=d.weg;this.frei=true;ja(this)}else if(d.art==='fehler'){this.text=d.text;if(d.wo==='start')nein(new Error(d.text));else{this.frei=true;this.sucht=[false,false];if(++this.pannen>5){this.pannen=0;this.frei=false;this.w.postMessage({art:'start',nur:this.weg})}}}else if(d.art==='suche')this.gefunden(d);else this.maske(d)};this.w.onerror=e=>nein(new Error(e.message||'Erkennung startet nicht'))});
    this.w.postMessage({art:'start',nur:new URLSearchParams(location.search).get('weg')})}
  // naechste Person suchen, die aktuelle dabei auslassen
  wechseln(){if(!this.kasten[0])return;this.nicht=[...this.kasten[0]];this.kasten=[null,null];this.leeren();this.suchzeit=0}
  ende(){this.w.terminate()}
  leeren(){this.liste=[];this.schub++;this.offen=null}
  // anderes Video oder andere Bildform: alles Gemerkte vergessen
  neu(){this.kasten=[null,null];this.einzeln=false;this.nicht=null;this.alt=null;this.weite=1;this.verloren=0;this.suchzeit=0;this.zuletzt=-1;this.leeren()}
  gefunden(d){this.sucht[d.a]=false;this.frei=true;if(d.f){const s=d.f[2]*4.6;this.kasten[d.a]=[d.f[0],d.f[1]+d.f[2]*.1,s];if(!this.kasten[1-d.a])this.kasten[1-d.a]=[...this.kasten[d.a]];this.nicht=null}else this.beiLeer?.(this.zuletzt)}
  // bei jedem neuen Videobild: Erkennung fuettern, wenn sie Zeit hat
  fuettern(video,t){
    const uhr=performance.now()/1000;if(t<this.zuletzt||t-this.zuletzt>.6+1.2*(uhr-(this.uhr||0)))this.leeren();this.zuletzt=t;this.uhr=uhr;
    if(!this.frei)return;const eins=this.form.teile==='eins',beide=!eins&&(!this.einzeln||this.nr%12===0);
    for(const a of[0,1])if(!this.kasten[a]){if(!this.sucht[a]&&(performance.now()-(this.suchzeit||0)>300)){this.suchzeit=performance.now();this.sucht[a]=true;this.frei=false;const c=new OffscreenCanvas(1024,1024);hole(c.getContext('2d'),video,feld(video,this.form,a,true),[0,0,1,1]);const b=c.transferToImageBitmap();this.w.postMessage({art:'suche',nr:0,a,bild:b,nicht:this.nicht},[b])}return}
    this.frei=false;const k=this.kasten.map(q=>[q[0]-q[2]/2,q[1]-q[2]/2,q[2],q[2]]),bilder=[];
    for(const a of beide?[0,1]:[0]){const x=this.klein[a];x.fillStyle='#000';x.fillRect(0,0,N,N);x.imageSmoothingQuality='medium';hole(x,video,feld(video,this.form,a,true),k[a]);bilder.push(x.canvas.transferToImageBitmap())}
    this.offen={nr:++this.nr,t,k,los:performance.now()};this.w.postMessage({art:'maske',nr:this.nr,bilder,zeit:performance.now()/1000,punkte:this.punkte},bilder);return true}
  maske(d){this.frei=true;const o=this.offen;if(!o||o.nr!==d.nr)return;
    const dauer=performance.now()-o.los;this.ms+=(dauer-this.ms)*.15;const z=performance.now();if(this.vorher)this.rate+=(1000/(z-this.vorher)-this.rate)*.1;this.vorher=z;
    if(!d.aus[0]){this.beiLeer?.(o.t);if(++this.verloren>3){this.kasten=[null,null];this.verloren=0;this.liste=[]}return}this.verloren=0;
    // zu langsam fuer zwei Augen: das rechte Auge nur noch ab und zu messen, sonst mit dem linken mitfuehren
    if(!this.einzeln&&!this.gruendlich&&this.zahl>20&&this.ms>95)this.einzeln=true;
    const e=[0,1].map(a=>{const q=d.aus[a]||d.aus[0],k=o.k[a];let x=null;if(d.g){x=Float32Array.from(d.g);for(const i of[1,8,12,15,19])x[i]=k[0]+x[i]*k[2];for(const i of[2,9,13,16,20])x[i]=k[1]+x[i]*k[3];for(const i of[3,10,14,17,21])x[i]*=k[2];x[4]*=k[3];
        if(a&&d.aus[1]){const v=(d.aus[1].f[0]-d.aus[0].f[0])*k[2],w=(d.aus[1].f[1]-d.aus[0].f[1])*k[3];for(const i of[1,8,12,15,19])x[i]+=v;for(const i of[2,9,13,16,20])x[i]+=w}}
      else if(this.alt&&this.alt[a]&&o.t-this.altT<.45&&o.t>=this.altT){ // kurz keine Punkte: letzte Lage mit dem Gesicht mitschieben
        x=Float32Array.from(this.alt[a].x);const p=this.alt[a].f,u=k[0]+q.f[0]*k[2]-p[0],v=k[1]+q.f[1]*k[3]-p[1];for(const i of[1,8,12,15,19])x[i]+=u;for(const i of[2,9,13,16,20])x[i]+=v}
      else{x=new Float32Array(22);x[0]=q.hinten?0:1;x[1]=k[0]+q.f[0]*k[2];x[2]=k[1]+q.f[1]*k[3];x[3]=q.f[2]*k[2]*.98;x[4]=q.f[3]*k[3]*1.05;x[10]=x[17]=.01}
      if(d.g){this.alt=this.alt||[];this.alt[a]={x,f:[k[0]+q.f[0]*k[2],k[1]+q.f[1]*k[3]]};this.altT=o.t}
      return{k,r:q.r,x}});
    // Ausschnitt weich nachfuehren, bei langen Haaren groesser werden
    for(const a of[0,1]){const q=d.aus[a]||(d.aus.length<2?d.aus[0]:null);if(!q)continue;const k=o.k[a],K=this.kasten[a];if(!K)continue;const r=q.rand;let s=Math.max(q.f[3],q.f[2]*1.2)*k[3]*4.4;if(r[0]+r[1]+r[2]+r[3]>8)this.weite=Math.min(1.5,(this.weite||1)*1.03);else this.weite=Math.max(1,(this.weite||1)*.999);s*=this.weite;
      const zx=k[0]+q.f[0]*k[2]+(r[1]>8&&!r[0]?.04:r[0]>8&&!r[1]?-.04:0)*k[2],zy=k[1]+q.f[1]*k[3]+s*.05,f=Math.hypot(zx-K[0],zy-K[1])>.08*K[2]?.6:.25;K[0]+=(zx-K[0])*f;K[1]+=(zy-K[1])*f;if(!q.hinten)K[2]+=(klemm(s,.04,1)-K[2])*.1}
    if(this.liste.length&&this.liste[this.liste.length-1].t>o.t)return;
    this.zahl=(this.zahl||0)+1;this.liste.push({n:this.zahl,t:o.t,e});if(this.liste.length>12)this.liste.shift()}
  // ---- wie Maske
  finde(n){return this.liste.find(q=>q.n===n)}
  stelle(t){const L=this.liste;if(!L.length)return[0,0,0];let i=L.length-1;while(i>0&&L[i].t>t)i--;const a=L[i],b=L[Math.min(L.length-1,i+1)];return[a.n,b.n,b===a?0:klemm((t-a.t)/(b.t-a.t),0,1)]}
  hol(n,a){const q=this.finde(n);return q?q.e[a]:null}
  gesicht(t,a){const [i,j,f]=this.stelle(t),p=this.finde(i),q=this.finde(j);if(!p||!q)return null;const A=p.e[a].x,B=q.e[a].x;if(!A[8]!==!B[8])return Array.from(A[8]?A:B);return Array.from(A,(v,k)=>v+(B[k]-v)*f)}
  // bis wohin gibt es Masken?
  get bis(){const L=this.liste;return L.length?L[L.length-1].t:-1}
}
