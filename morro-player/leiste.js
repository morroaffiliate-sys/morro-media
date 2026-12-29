// Zeitleiste, Springen und Lautstaerke. Alles hier gilt fuer die Tafel in der Brille und fuer die Ansicht auf der Seite
import {klemm} from './mathe.js';

export const uhr=t=>{
  t=Math.max(0,Math.floor(t||0));const h=Math.floor(t/3600),m=Math.floor(t/60)%60,s=String(t%60).padStart(2,'0');
  return h?`${h}:${String(m).padStart(2,'0')}:${s}`:`${m}:${s}`};
const genau=t=>`${uhr(t)},${Math.floor(t*10+1e-6)%10}`;

// ---- Lautstaerke
// Laeuft der Ton ueber WebAudio, regeln dessen Regler, sonst das Video selbst. Nie beides, sonst wird es doppelt leiser
export class Laut{
  constructor(video,lies,merke){
    this.video=video;this.merke=merke;const g=lies('laut',{})||{};
    this.stumm=!!g.stumm;this.wert=Number.isFinite(g.wert)?klemm(g.wert,0,1):1;this.ton=null;this.vomGesicht=false;this.anwenden()}
  get faktor(){return this.stumm?0:this.wert*this.wert}
  get prozent(){return Math.round(this.wert*100)}
  anwenden(){
    const f=this.faktor,T=this.ton;
    if(T){this.video.muted=false;this.video.volume=1;T.gerade.gain.value=this.vomGesicht?0:f;T.ort.gain.value=this.vomGesicht?f:0}
    else{this.video.volume=this.wert*this.wert;this.video.muted=this.stumm}}
  // ton: die WebAudio-Regler {gerade, ort} oder null
  verbinden(ton,vomGesicht){this.ton=ton;this.vomGesicht=!!vomGesicht;this.anwenden()}
  sichern(){this.anwenden();this.merke('laut',{stumm:this.stumm,wert:this.wert})}
  umschalten(){this.stumm=!this.stumm;if(!this.stumm&&this.wert<.05)this.wert=.3;this.sichern()}
  setzen(w){this.wert=klemm(Math.round(w*100)/100,0,1);this.stumm=this.wert===0;this.sichern()}
  // Lauter hebt die Stummschaltung auf, Leiser nicht
  aendern(d){if(!this.stumm)this.setzen(this.wert+d);else if(d>0)this.setzen(Math.max(this.wert,.1))}
}

// ---- Zeitleiste
export const WEITEN=[['1 Bild','bild'],['5 s',5],['15 s',15],['1 min',60],['5 min',300]];
const SZENE={vorn:['Von vorn','#5aa9e6'],hinten:['Von hinten','#b28ae0'],links:['Von links','#5fc08f'],rechts:['Von rechts','#e0935a'],oben:['Von oben','#e67a8c'],unten:['Von unten','#9fb0ba']};
const TEILUNG=[1,2,5,10,15,30,60,120,300,600,900,1800,3600];
const GELB='#e8b04a',PAUSE=250;
export class Leiste{
  // maske() liefert die aktuelle Maske oder null
  constructor(video,maske,lies,merke){
    this.video=video;this.maske=maske;this.merke=merke;const w=lies('weite',15);
    this.weite=WEITEN.some(q=>q[1]===w&&w!=='bild')?w:15;this.vorher=this.weite;
    this.zug=null;this.schwebt=null;this.takt=1/30;this.abstaende=[];
    video.addEventListener('play',()=>{if(this.weite==='bild')this.weite=this.vorher});
    video.addEventListener('emptied',()=>{this.zug=this.schwebt=null;this.abstaende=[];this.takt=1/30});
    // Bildabstand messen, falls die Maske keinen nennt: Mittel der kuerzesten Abstaende, denn Zeitstempel sind oft auf ganze Millisekunden gerundet
    if(video.requestVideoFrameCallback){let alt=-1;const mess=(_,m)=>{const d=m.mediaTime-alt;alt=m.mediaTime;
      if(!video.paused&&d>.007&&d<.11){this.abstaende.push(d);if(this.abstaende.length>30)this.abstaende.shift();if(this.abstaende.length>5){const k=Math.min(...this.abstaende),q=this.abstaende.filter(v=>v<k*1.3);this.takt=q.reduce((a,v)=>a+v,0)/q.length}}
      video.requestVideoFrameCallback(mess)};video.requestVideoFrameCallback(mess)}}
  get dauer(){const d=this.video.duration;return Number.isFinite(d)&&d>0?d:this.maske()?.dauer||0}
  get aus(){return this.maske()?.aus||[]}
  get szenen(){const w=this.maske()?.k?.winkel;return Array.isArray(w)?w.filter(q=>Array.isArray(q)&&q[1]>q[0]&&SZENE[q[2]]):[]}
  // Lief das Video vor dem Ziehen? Dann soll der Knopf weiter "Pause" heissen
  get laeuft(){return !this.video.paused||!!this.zug?.lief}
  // Weite der Lupe in Sekunden, 0: das Video ist kurz genug fuer eine Leiste
  get lupe(){const d=this.dauer;return d>3000?240:d>480?120:0}

  // ---- Springen
  // Nie in einer Stelle landen, die uebersprungen wird: rueckwaerts davor, sonst dahinter
  landen(t,richtung=1){
    const ende=Math.max(0,this.dauer-.1);t=klemm(t,0,ende);const l=this.aus.find(([a,b])=>t>a-.03&&t<b);
    if(l){const vor=l[0]-.1,nach=l[1]+.01;t=(richtung<0&&vor>0)||nach>=ende?Math.max(0,vor):nach}
    return t}
  hin(t,richtung){this.video.currentTime=this.landen(t,richtung)}
  springen(r){
    if(this.zug||!this.dauer)return;
    if(this.weite!=='bild'){
      // Trifft der Sprung eine uebersprungene Stelle, zaehlt sie nicht mit. Sonst kaeme man rueckwaerts nie an ihr vorbei
      let t=this.video.currentTime+r*this.weite;const l=this.aus.find(([a,b])=>t>a-.03&&t<b);if(l)t=r<0?Math.min(l[0]-(l[1]-t),l[0]-1):l[1]+(t-l[0]);
      this.hin(t,r);return}
    this.video.pause();const b=this.maske()?.k?.fps?1/this.maske().k.fps:this.takt,n=Math.floor(this.video.currentTime/b+1e-3);
    // Auf die Mitte des Bildes zielen, dann trifft es auch bei Rundungsfehlern das richtige
    this.hin((n+r+.5)*b,r)}
  waehlen(w){if(w==='bild'){if(this.weite!=='bild')this.vorher=this.weite;this.video.pause()}else this.merke('weite',w);this.weite=w}
  knopf(r){const t=WEITEN.find(q=>q[1]===this.weite)[0];return(r<0?'−':'+')+t}

  // ---- Zeigen und ziehen. ort: {x,y} in den Massen, mit denen zuletzt gemalt wurde
  fenster(){
    const L=this.lupe,d=this.dauer;if(!L)return null;if(this.zug?.teil==='lupe')return this.zug.fenster;
    if(this.schwebt?.teil==='lupe'&&this.fest)return this.fest;
    // beim Ziehen auf der grossen Leiste laeuft die Lupe mit, sonst springt sie nur in halben Weiten
    const z=this.zug?.teil==='leiste'?this.zug.ziel-L/2:Math.floor(this.video.currentTime/(L/2))*(L/2)-L/4,a=klemm(z,0,d-L);
    return this.fest=[a,a+L]}
  zeit(teil,x){const m=this.mass;if(!m)return 0;const [a,b]=teil==='lupe'?this.fenster()||[0,this.dauer]:[0,this.dauer];return klemm(a+(x-m.l)/m.b*(b-a),0,Math.max(0,this.dauer-.1))}
  szeneBei(x){const m=this.mass,t=this.zeit('leiste',x),fern=q=>t<q[0]?q[0]-t:t>q[1]?t-q[1]:0;
    // auch sehr kurze Szenen treffen, aber nicht aus grosser Entfernung
    const s=this.szenen.reduce((a,q)=>!a||fern(q)<fern(a)||fern(q)===fern(a)&&q[1]-q[0]<a[1]-a[0]?q:a,null);return s&&fern(s)<this.dauer*20/m.b?s:null}
  zeigen(teil,ort){
    if(this.zug)return;const s=teil==='szene'?this.szeneBei(ort.x):null;
    this.schwebt=teil==='szene'&&!s?null:{teil,x:ort.x,ziel:s?s[0]:this.landen(this.zeit(teil,ort.x)),s}}
  wegzeigen(){this.schwebt=null}
  druecken(teil,ort){
    if(!this.dauer||this.zug)return false;
    if(teil==='szene'){const s=this.szeneBei(ort.x);if(s)this.hin(s[0]+.01);return false}
    const f=this.fenster();this.zug={teil,fenster:f&&[...f],lief:!this.video.paused,seit:performance.now(),frei:0,spur:[],ziel:0,x:0};
    this.video.pause();this.ziehen(ort);this.zug.erst=this.zug.ziel;return true}
  ziehen(ort){
    const z=this.zug;if(!z)return;const now=performance.now(),m=this.mass;
    // Am Rand der Lupe laeuft das Fenster weiter, je weiter draussen, desto schneller
    if(z.teil==='lupe'){const u=ort.x<m.l?ort.x-m.l:ort.x>m.l+m.b?ort.x-m.l-m.b:0,L=this.lupe;
      if(u){const a=klemm(z.fenster[0]+klemm(u/200,-1,1)*L*.5*Math.min(.1,(now-(z.letzt||now))/1000),0,this.dauer-L);z.fenster=[a,a+L]}}
    z.letzt=now;z.x=klemm(ort.x,m.l,m.l+m.b);z.ziel=this.landen(this.zeit(z.teil,ort.x));z.spur.push([now,z.ziel]);while(z.spur.length>2&&z.spur[1][0]<now-90)z.spur.shift();
    // Vorschau nur, wenn der letzte Sprung fertig ist und danach eine kurze Ruhe war
    if(this.video.seeking){z.frei=0;return}if(!z.frei)z.frei=now;
    if(now-z.seit>200&&now-z.frei>PAUSE&&Math.abs(this.video.currentTime-z.ziel)>this.dauer/m.b){z.frei=0;this.video.currentTime=z.ziel}}
  // Beim Oeffnen der Finger zuckt der Strahl. Deshalb gilt beim Antippen die erste Stelle, beim Ziehen die kurz vor dem Loslassen
  loslassen(){
    const z=this.zug;if(!z)return;const now=performance.now(),t=now-z.seit<250?z.erst:z.spur[0][1];
    this.zug=null;this.schwebt=null;this.video.currentTime=t;if(z.lief)this.video.play().catch(()=>{})}
  verwerfen(){this.zug=this.schwebt=null}

  // ---- Malen
  get hoehe(){return(this.szenen.length?56:0)+94+(this.lupe?98:0)}
  // Aendert sich diese Kennung, muss neu gemalt werden
  zeichen(){const z=this.zug||this.schwebt,m=this.mass,f=this.fenster(),t=this.video.currentTime,fein=(f?f[1]-f[0]:this.dauer)/(m?.b||1000)*2;
    return[Math.round(t/(fein||1)),this.dauer,this.aus.length,this.szenen.length,f&&Math.round(f[0]*2),z&&[z.teil,Math.round(z.x/2),z.ziel.toFixed(1),!!this.zug]].join()}
  // Grosse Zielzeit ueber dem Zeiger. Gibt false zurueck, wenn nichts gezeigt oder gezogen wird
  zeile(x,l,y,b){
    const z=this.zug||this.schwebt;if(!z)return false;
    const s=z.s||this.szenen.find(q=>z.ziel>=q[0]&&z.ziel<q[1]),t=this.lupe&&z.teil!=='lupe'?uhr(z.ziel):genau(z.ziel),n=s?SZENE[s[2]][0]:'';
    x.save();x.textBaseline='middle';x.textAlign='left';x.font='700 64px system-ui,sans-serif';const w=x.measureText(t).width;x.font='600 32px system-ui,sans-serif';const v=n?x.measureText(n).width+20:0,p=klemm(z.x-w/2,l,l+b-w-v);
    x.font='700 64px system-ui,sans-serif';x.fillStyle=GELB;x.fillText(t,p,y);if(n){x.font='600 32px system-ui,sans-serif';x.fillStyle='#eceff1';x.fillText(n,p+w+20,y+6)}
    x.restore();return true}
  balken(x,teil,l,y,b,h,von,bis){
    const px=t=>l+klemm((t-von)/(bis-von),0,1)*b,t=this.video.currentTime,z=this.zug||this.schwebt,Z=this.zug;
    x.save();x.beginPath();x.roundRect(l,y,b,h,14);x.clip();x.fillStyle='#46525b';x.fillRect(l,y,b,h);x.fillStyle='#8a713f';x.fillRect(l,y,px(t)-l,h);
    if(teil==='lupe')for(const [a,e,n] of this.szenen){if(e<von||a>bis)continue;x.fillStyle=SZENE[n][1];x.fillRect(px(a),y,px(e)-px(a),8)}
    for(const [a,e] of this.aus){if(e<von||a>bis)continue;const p=px(a),q=Math.max(1,px(e)-p);x.fillStyle='#14181b';x.fillRect(p,y,q,h);
      if(q>14){x.save();x.beginPath();x.rect(p,y,q,h);x.clip();x.strokeStyle='#39434a';x.lineWidth=3;x.beginPath();for(let i=p-h;i<p+q;i+=18){x.moveTo(i,y+h);x.lineTo(i+h,y)}x.stroke();x.restore()}}
    // Ausschnitt, den die Lupe zeigt
    const f=teil==='leiste'&&this.fenster();if(f){x.strokeStyle='#eceff1';x.lineWidth=4;const p=px(f[0]),q=Math.max(12,px(f[1])-p);x.strokeRect(p,y+2,q,h-4)}
    x.restore();
    if(t>=von&&t<=bis&&!Z){x.fillStyle='#fff';x.beginPath();x.roundRect(px(t)-5,y-6,10,h+12,5);x.fill()}
    if(z&&z.ziel>=von&&z.ziel<=bis){x.fillStyle=GELB;x.beginPath();x.roundRect(px(z.ziel)-(Z?7:4),y-8,Z?14:8,h+16,5);x.fill()}}
  skala(x,l,y,b,von,bis){
    const n=TEILUNG.find(q=>q/(bis-von)*b>=150)||7200;x.font='25px system-ui,sans-serif';x.fillStyle='#aab4bb';x.textBaseline='middle';x.textAlign='center';
    for(let t=Math.ceil(von/n)*n;t<=bis;t+=n){const p=l+(t-von)/(bis-von)*b,w=x.measureText(uhr(t)).width/2;x.fillRect(p-1,y,2,6);x.fillText(uhr(t),klemm(p,l+w,l+b-w),y+20)}}
  // Malt ab y in der Breite b und liefert die Felder zum Treffen
  malen(x,l,y,b){
    this.mass={l,b};const d=this.dauer,felder=[],S=this.szenen;if(!d)return felder;x.save();
    if(S.length){for(const q of S){const p=l+q[0]/d*b,w=Math.max(6,(q[1]-q[0])/d*b-3),[n,f]=SZENE[q[2]],an=this.schwebt?.s===q;
        x.fillStyle=f;x.beginPath();x.roundRect(p,y,w,46,Math.min(10,w/2));x.fill();if(an){x.lineWidth=5;x.strokeStyle='#fff';x.stroke()}
        x.font='600 27px system-ui,sans-serif';x.fillStyle='#101417';x.textAlign='center';x.textBaseline='middle';const kurz=n.replace('Von ','');const s=[n,kurz].find(k=>x.measureText(k).width<w-12);if(s)x.fillText(s,p+w/2,y+24)}
      felder.push({x:l,y,b,h:44,teil:'szene'});y+=56}
    this.balken(x,'leiste',l,y,b,60,0,d);felder.push({x:l,y,b,h:60,teil:'leiste'});this.skala(x,l,y+64,b,0,d);y+=94;
    const f=this.fenster();if(f){y+=8;this.balken(x,'lupe',l,y,b,54,...f);felder.push({x:l,y,b,h:54,teil:'lupe'});this.skala(x,l,y+58,b,...f)}
    x.restore();return felder}
}

// ---- Bedienung unter dem Bild auf der Seite: gleiche Leiste, normale Knoepfe
export function seitenBedienung(ort,L,laut){
  const video=L.video,c=document.createElement('canvas'),x=c.getContext('2d'),reihe=document.createElement('div'),zwei=document.createElement('div'),K=56;
  const knopf=(wo,tu)=>{const b=document.createElement('button');b.type='button';b.onclick=()=>{tu();male(true)};wo.append(b);return b};
  c.tabIndex=0;c.setAttribute('role','slider');c.setAttribute('aria-label','Zeitleiste');c.setAttribute('aria-valuemin','0');
  reihe.className=zwei.className='reihe';ort.append(c,reihe,zwei);
  const minus=knopf(reihe,()=>L.springen(-1)),pause=knopf(reihe,()=>video.paused?video.play().catch(()=>{}):video.pause()),plus=knopf(reihe,()=>L.springen(1)),ton=knopf(zwei,()=>laut.umschalten());
  const regler=document.createElement('input');Object.assign(regler,{type:'range',min:0,max:100,step:5});regler.setAttribute('aria-label','Lautstärke');regler.oninput=()=>{laut.setzen(regler.value/100);male(true)};zwei.append(regler);
  const weite=document.createElement('select');weite.setAttribute('aria-label','Sprungweite');for(const [t,w] of WEITEN){const o=document.createElement('option');o.value=w;o.textContent='± '+t;weite.append(o)}
  weite.onchange=()=>{L.waehlen(weite.value==='bild'?'bild':+weite.value);male(true)};zwei.append(weite);
  let felder=[],alt='',finger=null;
  const wo=e=>{const r=c.getBoundingClientRect(),f=c.logisch/r.width;return{x:(e.clientX-r.left)*f,y:(e.clientY-r.top)*f}};
  const feld=o=>felder.find(f=>o.y>=f.y-7&&o.y<=f.y+f.h+7);
  c.onpointerdown=e=>{const o=wo(e),f=feld(o);if(!f||finger!==null)return;if(L.druecken(f.teil,o)){finger=e.pointerId;c.setPointerCapture(finger)}male(true)};
  c.onpointermove=e=>{const o=wo(e);if(finger===e.pointerId){L.ziehen(o);L.ort=o;return}if(e.pointerType!=='mouse')return;const f=feld(o);if(f)L.zeigen(f.teil,o);else L.wegzeigen()};
  c.onpointerup=c.onpointercancel=e=>{if(finger===e.pointerId){finger=null;L.ort=null;L.loslassen()}};c.onpointerleave=()=>L.wegzeigen();
  c.onkeydown=e=>{const r={ArrowLeft:-1,ArrowRight:1}[e.key];if(r){e.preventDefault();L.springen(r)}};
  function male(jetzt){
    if(ort.hidden)return;
    // auch bei stillem Finger weiterfuehren, sonst kaeme die letzte Vorschau nicht nach
    if(finger!==null&&L.ort)L.ziehen(L.ort);
    const breit=c.clientWidth;if(!breit)return;const s=L.zeichen()+[breit,L.laeuft,laut.stumm,laut.wert,L.weite,L.hoehe];if(s===alt&&!jetzt)return;alt=s;
    const dpr=window.devicePixelRatio||1,f=breit<560?1.7:1.35,B=breit*f,H=K+34+L.hoehe;c.logisch=B;const w=Math.round(breit*dpr),h=Math.round(H/f*dpr);
    if(c.width!==w||c.height!==h){c.width=w;c.height=h;c.style.height=H/f+'px'}
    x.setTransform(dpr/f,0,0,dpr/f,0,0);x.clearRect(0,0,B,H);
    if(!L.zeile(x,8,K/2+6,B-16)){x.font='600 34px system-ui,sans-serif';x.fillStyle='#eceff1';x.textBaseline='middle';x.textAlign='left';x.fillText(`${uhr(video.currentTime)} von ${uhr(L.dauer)}`,8,K/2+6)}
    felder=L.malen(x,8,K+24,B-16);
    c.setAttribute('aria-valuemax',Math.round(L.dauer));c.setAttribute('aria-valuenow',Math.round(video.currentTime));c.setAttribute('aria-valuetext',uhr(video.currentTime));
    minus.textContent=L.knopf(-1);plus.textContent=L.knopf(1);pause.textContent=L.laeuft?'Pause':'Weiter';ton.textContent=laut.stumm?'Ton an':'Ton aus';ton.classList.toggle('h',laut.stumm);regler.value=laut.stumm?0:laut.prozent;weite.value=L.weite}
  return{male,an(){ort.hidden=false;male(true)},aus(){if(finger!==null){finger=null;L.ort=null}L.verwerfen();ort.hidden=true}}}
