import {Kopie} from './szene.js';
import {Schau} from './schau.js';
import {dreh,lage,um,klemm} from './mathe.js';
// Nur das Gesicht auf schwarzem Grund, bildschirmfuellend. Das Gesicht bleibt in der Mitte und laesst sich drehen
export class Buehne{
  constructor(teile){Object.assign(this,teile);this.an=false;this.gier=this.nick=0;this.nah=1;this.O={dreh:'fest',neig:'bleibt',ruhig:1,relief:1,augen:1,gross:1,halt:'raum',puppe:0,auf:1,stereo:0,nah:1};this.weit=0;this.S=new Schau;
    const b=this.kasten=document.createElement('div');b.id='buehne';b.hidden=true;document.body.append(b);
    this.leiste=document.createElement('div');this.leiste.id='blende';this.knoepfe=document.createElement('div');this.knoepfe.className='reihe';this.leiste.append(this.knoepfe);
    this.mir=this.knopf('Zu mir schauen',()=>this.schauen());this.hinweis=document.createElement('p');this.hinweis.id='hinweis';this.hinweis.hidden=true;
    this.knopf('Kleiner',()=>this.groesser(1/1.15));this.knopf('Größer',()=>this.groesser(1.15));this.hals=this.knopf('Mit Hals',()=>{this.weit=this.weit?0:1;this.hals.textContent=this.weit?'Ohne Hals':'Mit Hals'});
    this.knopf('Gerade',()=>{this.gier=this.nick=0;this.nah=1;this.S.gerade()});this.knopf('Schließen',()=>this.zu());
    b.append(this.leiste,this.hinweis);
    b.onpointermove=()=>this.wach();addEventListener('keydown',e=>{if(!this.an)return;if(e.key==='Escape')this.zu();else if(e.key===' '&&!/^(BUTTON|SELECT|INPUT)$/.test(e.target.tagName)){e.preventDefault();this.video.paused?this.video.play():this.video.pause()}this.wach()});
    document.addEventListener('fullscreenchange',()=>{if(!this.an||!this.voll||document.fullscreenElement)return;this.voll=false;if(!this.fragt)this.zu()})}
  knopf(t,tu){const k=document.createElement('button');k.type='button';k.textContent=t;k.onclick=()=>{tu();this.wach()};this.knoepfe.append(k);return k}
  sagen(t,ms=0){this.hinweis.textContent=t;this.hinweis.hidden=!t;clearTimeout(this.weg);if(t&&ms)this.weg=setTimeout(()=>this.sagen(''),ms)}
  async schauen(){
    if(this.S.an){this.S.stop();this.zeichen();this.sagen('');return}if(this.fragt)return;
    this.fragt=true;this.sagen('Kamera startet ... Die Kamerabilder bleiben auf diesem Gerät.');
    try{await this.S.start();if(!this.an)this.S.stop();else this.sagen('Setz dich gerade vor den Bildschirm. Das Gesicht schaut gleich zu dir.',4500)}
    catch(e){this.sagen(/NotAllowed|Permission/i.test(e.name)?'Die Kamera wurde nicht erlaubt. Klick links neben der Adresse auf das Symbol und erlaube sie.':/NotFound/i.test(e.name)?'Keine Kamera gefunden.':'Die Kamera geht gerade nicht: '+(e.message||e),8000)}
    this.fragt=false;this.zeichen()}
  zeichen(){this.mir.classList.toggle('h',this.S.an);this.mir.textContent=this.S.an?'Schaut zu mir':'Zu mir schauen'}
  groesser(f){this.nah=klemm(this.nah*f,.35,3)}
  wach(){this.kasten.classList.remove('ruhe');clearTimeout(this.schlaf);this.schlaf=setTimeout(()=>{if(!this.leiste.matches(':hover')&&!this.video.paused)this.kasten.classList.add('ruhe')},2600)}
  auf(z){
    const c=this.bild;this.an=true;this.z=z;this.K=new Kopie(this.O);this.K.setzen({p:[0,0,0],w:0});this.heim=[c.parentNode,c.nextSibling,this.steuer.parentNode,this.steuer.nextSibling];
    this.kasten.prepend(c);this.leiste.prepend(this.steuer);c.style.display='block';this.kasten.hidden=false;document.body.style.overflow='hidden';
    this.voll=false;this.kasten.requestFullscreen?.().then(()=>{this.voll=true}).catch(()=>{});
    let p=null;c.onpointerdown=e=>{p=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>p=null;
    c.onpointermove=e=>{if(!p)return;this.gier=klemm(this.gier+(e.clientX-p[0])*.004,-.75,.75);this.nick=klemm(this.nick-(e.clientY-p[1])*.004,-.5,.5);p=[e.clientX,e.clientY]};
    c.onwheel=e=>{e.preventDefault();this.groesser(Math.exp(-e.deltaY*.0012))};this.letzt=performance.now();this.wach()}
  zu(){
    if(!this.an)return;this.an=false;this.S.stop();this.zeichen();this.sagen('');clearTimeout(this.schlaf);const [a,b,c,d]=this.heim;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    c.insertBefore(this.steuer,d);a.insertBefore(this.bild,b);this.bild.onwheel=null;this.bild.style.display='none';this.kasten.hidden=true;document.body.style.overflow='';this.video.pause();this.ende?.()}
  // Wohin soll das Gesicht schauen? 0,0 = gerade aus dem Bildschirm
  ziel(dt){const s=[...this.S.schritt(dt)];
    // Schaut die Person im Video dauerhaft zur Seite, das Gesicht zusaetzlich zum Zuschauer drehen
    const l=this.K.s?.nl,k=this.zu_=(this.zu_||0)+((this.S.sieht&&l?1:0)-(this.zu_||0))*(1-Math.exp(-dt/.5));if(l){s[0]+=klemm(-l[0]*.7,-.35,.35)*k;s[1]+=klemm(-l[1]*.7,-.25,.25)*k}
    return[klemm(this.gier+s[0],-.8,.8),klemm(this.nick+s[1],-.55,.55)]}
  male(maske,zeit){
    const c=this.bild,z=this.z,f=Math.min(2,window.devicePixelRatio||1),W=Math.min(2560,Math.round(c.clientWidth*f)),H=Math.round(W*c.clientHeight/Math.max(1,c.clientWidth)),now=performance.now(),dt=Math.min(.1,(now-this.letzt)/1000);this.letzt=now;
    if(W<2||H<2)return;if(c.width!==W||c.height!==H){c.width=W;c.height=H}
    z.leeren(null,W,H);const d=.95,[g,n]=this.ziel(dt),K=this.K;z.weit=this.weit;K.welt=Float32Array.from(lage(dreh(g,-n),[0,0,0]));
    const D=K.bild(z,maske,zeit,[0,0,d],dt);if(!D)return;
    // Die Augen schauen weiter zum Betrachter, auch wenn sich das Gesicht dreht
    const [bx,by]=this.S.auge;K.auge=[Math.sin(bx)*Math.cos(by)*d,Math.sin(by)*d,Math.cos(bx)*Math.cos(by)*d];z.gesicht=K.augen(maske,zeit,D,dt);z.fern=null;z.hals=null;z.oval=null;z.haut=null;z.sicht2=1;z.schatten=0;z.luft=0;
    const e=3.1*this.nah*Math.min(1,W/H*1.15);z.auge(0,[e*H/W,0,0,0,0,e,0,0,0,0,-1,-1,0,0,-.02,0],um(lage(dreh(0,0),[0,-.015,d])),D)}
}
