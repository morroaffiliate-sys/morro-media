import {Maske} from './maske.js';
import {Zeichner,huelle} from './zeichner.js';
import {Tafel} from './tafel.js';
import {Kopie} from './szene.js';
import {Live} from './live.js';
import {Zimmer} from './zimmer.js';
import {FORMEN,rate} from './form.js';
import {vorab} from './vorab.js';
import {Szenen,NAMEN,starr,um3} from './puppe.js';
import {Haut} from './haut.js';
import {Buehne} from './buehne.js';
import {Leiste,Laut,WEITEN,uhr,seitenBedienung} from './leiste.js';
import {versatzOk} from './starr.js';
import {mal,dreh,lage,um,punkt,richtung,weg,klemm,winkel,quat} from './mathe.js';
const $=i=>document.getElementById(i),stand=t=>{$('stand').textContent=t};
const video=document.createElement('video');
video.loop=true;video.playsInline=true;video.preload='auto';
let rechnet=false,abbruch=false,laufnr=0,maske=null,videoName='',z=null,sitzung=null,ergebnis='';
window.onerror=(m)=>stand('Fehler: '+m);
window.onunhandledrejection=e=>stand('Fehler: '+(e.reason&&e.reason.message||e.reason));

const liste=new Map,stamm=n=>n.replace(/\.[^.]+$/,'').replace(/[_ -]*(LR|SBS|3DH|180|VR180|TB)(?=[_ -]|$)/gi,'').toLowerCase();
$('datei').onchange=async e=>{
  if(rechnet){abbruch=true;while(rechnet)await new Promise(r=>setTimeout(r,50))}
  const da=[...e.target.files];let filme=[],masken=[];for(const f of da)(await Maske.passt(f)?masken:filme).push(f);
  for(const f of[...filme,...masken]){const k=stamm(f.name),q=liste.get(k)||{};q[filme.includes(f)?'film':'maske']=f;liste.set(k,q)}
  // Ein einzelnes Paar gehoert zusammen, auch wenn die Namen nicht passen
  if(filme.length+masken.length<=2){const f=filme[0],m=masken[0];await nimm(f,m||(f&&liste.get(stamm(f.name))?.maske))}else{const erst=[...liste.values()].find(q=>q.film&&q.maske)||{film:filme[0],maske:masken[0]};await nimm(erst.film,erst.maske)}
  e.target.value=''};
async function nimm(film,neueMaske){
  laufnr++;
  if(neueMaske){const m=await Maske.oeffnen(neueMaske);maske?.live&&maske.ende();maske=m}
  else if(film&&videoName&&maske&&!maske.live)maske=null; // die alte Maske gehoert zum alten Video
  if(z)z.jetzt=null;
  if(film){const f=film;
    if(video.src)URL.revokeObjectURL(video.src);
    videoName='';video.src=URL.createObjectURL(f);
    const ok=await new Promise(r=>{video.onloadeddata=()=>r(true);video.onerror=()=>r(false)});
    if(!ok){stand('Dieses Video kann der Browser nicht abspielen.');return}
    videoName=f.name;if(!neueMaske)$('sichern').hidden=true;letzteZeit=-1;$('form').value=rate(f.name,video.videoWidth,video.videoHeight);if(maske?.live)maske.neu()}
  zeige()}
const paare=()=>[...liste.values()].filter(q=>q.film&&q.maske);
async function weiter(d){const p=paare(),i=p.findIndex(q=>q.film.name===videoName);if(p.length<2)return;const q=p[(i+d+p.length)%p.length];await nimm(q.film,q.maske);await video.play()}
async function zeige(){
  const ar=navigator.xr&&await navigator.xr.isSessionSupported('immersive-ar').catch(()=>false),da=!!(maske&&videoName);
  $('ar').disabled=$('messen').disabled=!da||!ar;$('vor').disabled=$('schwarz').disabled=!da;$('sofort').hidden=!videoName||!!(maske&&!maske.live);$('sofort').disabled=!!maske;$('vorab').hidden=!videoName||!!(maske&&!maske.live);$('formzeile').hidden=!videoName;
  stand((videoName?`Video geladen: ${video.videoWidth} x ${video.videoHeight}`:'Video fehlt noch.')+'\n'+(maske?maske.live?`Ohne Maske: Erkennung läuft live (${maske.weg==='GPU'?'Grafikchip':'Prozessor'}).`:`Maske: ${Math.round(maske.dauer)} Sekunden`:'Maske fehlt noch.')+(paare().length>1?`\n${paare().length} Videos mit Maske, im Menü kannst du weiterschalten.`:'')+(da&&!ar?'\nIm Zimmer starten geht nur mit der Brille.':'')+(ergebnis?'\n\n'+ergebnis:''))}

let laedt=false;
$('sofort').onclick=async()=>{if(laedt||rechnet)return;laedt=true;const nr=laufnr;$('sofort').disabled=$('vorab').disabled=true;stand('Erkennung lädt, einmalig etwa 35 MB ...');const L=new Live;
  try{await L.fertig;if(nr===laufnr||!maske){maske=L;letzteZeit=-1}else L.ende();zeige()}
  catch(e){L.ende();zeige();stand('Die Live-Erkennung startet hier nicht: '+e.message)}
  laedt=false;$('vorab').disabled=false};
for(const [k,f] of Object.entries(FORMEN)){const o=document.createElement('option');o.value=k;o.textContent=f.name;$('form').append(o)}
$('form').onchange=()=>{letzteZeit=-1;if(z)z.jetzt=null;if(maske?.live)maske.neu()};

$('vorab').onclick=async()=>{
  if(rechnet){abbruch=true;return}if(laedt)return;
  rechnet=true;abbruch=false;$('vorab').textContent='Abbrechen';$('ar').disabled=$('vor').disabled=$('schwarz').disabled=$('messen').disabled=$('sofort').disabled=true;$('bild').style.display='none';z=null;let L=maske?.live?maske:null;
  try{
    if(!L){stand('Erkennung lädt, einmalig etwa 35 MB ...');L=await new Live().fertig}
    const f=await vorab(video,L,FORMEN[$('form').value],(p,rest,n)=>stand(`Maske wird berechnet: ${Math.round(p*100)} %, noch etwa ${rest>90?Math.round(rest/60)+' Minuten':Math.round(rest)+' Sekunden'}.\nLass die Seite so lange offen.`),()=>abbruch);
    L.ende();maske=await Maske.oeffnen(f);const a=$('sichern');if(a.href)URL.revokeObjectURL(a.href);a.href=URL.createObjectURL(f);a.download=videoName.replace(/\.[^.]+$/,'')+'.maske';a.hidden=false;video.currentTime=0;letzteZeit=-1;zeige()}
  catch(e){L?.ende();maske=null;zeige();stand(abbruch?'Abgebrochen.':'Das hat nicht geklappt: '+e.message)}
  rechnet=false;$('vorab').textContent='Maske hier vorab berechnen (ruckelfrei, dauert länger)'};
// ---- Bild holen: genau dann, wenn der Browser ein neues Videobild meldet
const ART=['Ausschnitt','Ganzes Bild'];
let art=0,rueck=0,letzteRueck=0,letzteLager=-1,hinkt=.12,zeitBild=0,holzeit=0,holzahl=0,letzteZeit=-1,verzug=.12;
// Stellen, die der Schnitt weglassen wollte, die aber noch in der Datei stecken: ueberspringen und nie zeigen
const luecke0=t=>maske?.aus?.find(([a,b])=>t>a-.3*maske.bild&&t<b-.5*maske.bild);
function auslassen(t){const l=luecke0(t);if(!l)return false;if(!video.seeking&&(l[1]-l[0]>.12||video.paused))video.currentTime=Math.min(l[1]+.2*maske.bild,video.duration);return true}
// Unter Last zeigt das Video manchmal schon das naechste Bild, wenn die Bildmeldung ankommt. Die Maske muss zum wirklich geholten Bild passen
let sperre=null,echtGeht=typeof VideoFrame==='function',versetzt=0;
function echt(t){if(!echtGeht)return t;try{const f=new VideoFrame(video),e=f.timestamp/1e6;f.close();if(e!==t&&Math.abs(e-t)<.1){if(Math.abs(e-t)>.004)versetzt++;return e}}catch{echtGeht=false}return t}
function holen(t,sicher=false){
  if(z&&maske&&!maske.live&&!rechnet&&!sicher)t=echt(t);
  if(rechnet||!z||!maske||Math.abs(t-letzteZeit)<1e-4||auslassen(t)||sperre&&sperre(t))return;
  const a=performance.now();z.form=FORMEN[$('form').value]||FORMEN.vr180;if(maske.live)maske.form=z.form;
  if(maske.live){const L=maske;L.punkte=!!(window.pruef?.O&&(pruef.O.augen||pruef.O.halt!=='blick'));
    // Ist die Erkennung langsam, wird nur jedes zweite Bild aufgehoben oder nur das, das gerade geprueft wird
    const los=L.fuettern(video,t);if(los||L.ms<250&&(L.ms<90||Math.abs(t-letzteLager)>.026)){z.lagern(video,L,t);letzteLager=t}letzteZeit=t;
    // so weit hinterher zeigen, dass zu jedem Bild schon die Maske da ist
    const spaet=t-L.bis;verzug=spaet<0||spaet>1?.12:Math.max(spaet+.004,verzug-.0006);verzug=Math.min(verzug,.42);if(L.ms>=250||video.paused)verzug=0;
    zeigeBis(Math.min(t-verzug,L.bis));
    holzeit+=performance.now()-a;return}
  if(!z.nimm(video,maske,t,art))return;
  letzteZeit=t;zeitBild=t;holzeit+=performance.now()-a;holzahl++}
function zeigeBis(t){const L=maske,p=z.plaetze(L).filter(p=>p.t>=0&&p.t<=t+.002).reduce((a,b)=>!a||b.t>a.t?b:a,null);
  if(p&&(p.t!==zeitBild||!z.jetzt)&&z.nimm(video,L,p.t,0,p)){zeitBild=p.t;holzahl++;return true}return false}
function melden(jetzt,meta){rueck++;letzteRueck=performance.now();holen(meta.mediaTime,letzteRueck-jetzt<6);video.requestVideoFrameCallback(melden)}
if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(melden);
// In jedem Anzeigebild: nachfassen, falls keine Bildmeldung kam oder die Maske noch nicht bereit war
let versuch=0,versuchT=-1,versuche=0;
function notfalls(dt=.016){
  if(!z||!maske||rechnet||video.paused&&video.readyState>1&&auslassen(video.currentTime))return;const now=performance.now(),t=video.currentTime;
  if(!video.paused){versuche=0;if(now-letzteRueck>400&&video.readyState>1)holen(t)}
  else if(!video.seeking&&video.readyState>1&&(Math.abs(zeitBild-t)>.045||!z.jetzt)){
    if(maske.live&&Math.abs(maske.bis-t)<.045)zeigeBis(maske.bis);
    else if(now-versuch>60&&(!maske.live||maske.frei)){versuch=now;if(Math.abs(t-versuchT)>.01||!maske.kasten?.[0]&&versuche===1){versuchT=t;versuche=0}if(versuche++<40){letzteZeit=-1;holen(t)}}}
  // ist niemand mehr da, weich ausblenden statt das letzte Bild stehen zu lassen
  if(maske.live){const alt=t-zeitBild,da=z.jetzt&&maske.verloren<2&&maske.kasten[0]&&alt<Math.max(.7,maske.ms/250)&&alt>-.3||video.seeking;z.sicht+=((da?1:0)-z.sicht)*(1-Math.exp(-dt/.12));if(!da&&z.sicht<.02)z.jetzt=null;if(!z.jetzt)z.sicht=Math.min(z.sicht,.02)}else z.sicht=1;
  // Ton so weit verzoegern, wie das Bild tatsaechlich hinterherhinkt
  if(ton){const d=maske.live&&!video.paused?klemm(t-zeitBild,0,.95):maske.live?hinkt:0;hinkt+=(d-hinkt)*(1-Math.exp(-dt/.5));ton.v.delayTime.setTargetAtTime(hinkt<.01?0:hinkt,ton.a.currentTime,.2);if(ton.a.state==='suspended'&&!video.paused)ton.a.resume().catch(()=>{})}}

// ---- Ansicht auf der Seite
let seitenZ=null,seitenNr=0;
const seitenZeichner=()=>{const c=$('bild');z=seitenZ=seitenZ||new Zeichner(c.getContext('webgl2',{alpha:true,premultipliedAlpha:true}));z.jetzt=null;z.fern=z.hals=z.haut=null;z.mono=false;z.sicht2=1;z.weit=0;letzteZeit=-1;return z};
const buehne=new Buehne({video,bild:$('bild'),steuer:$('steuer'),ende(){seitenLeiste.aus();seitenNr++;zeige()}});
$('schwarz').onclick=async()=>{const nr=++seitenNr;seitenZeichner();const meins=z;buehne.auf(z);seitenLeiste.an();
  const lauf=()=>{if(nr!==seitenNr)return;if(z!==meins){buehne.zu();return}notfalls();seitenLeiste.male();buehne.male(maske,zeitBild);requestAnimationFrame(lauf)};lauf();await video.play().catch(()=>{})};
$('vor').onclick=async()=>{const nr=++seitenNr;
  const c=$('bild');c.style.display='block';c.width=1280;c.height=800;
  seitenZeichner();
  let gier=0,nick=0,p=null;
  c.onpointerdown=e=>{p=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointerup=()=>p=null;
  c.onpointermove=e=>{if(!p)return;gier+=(e.clientX-p[0])*.003;nick+=(e.clientY-p[1])*.003;p=[e.clientX,e.clientY]};
  seitenLeiste.an();await video.play();
  const meins=z,f=1/Math.tan(.6),s=1.6;
  const lauf=()=>{if(nr!==seitenNr)return;if(z!==meins){if(z!==seitenZ)seitenLeiste.aus();return}notfalls();seitenLeiste.male();z.leeren(null,1280,800);
    const cy=Math.cos(gier),sy=Math.sin(gier),cx=Math.cos(nick),sx=Math.sin(nick);
    const blick=[cy,sx*sy,-cx*sy,0,0,cx,sx,0,sy,-sx*cy,cx*cy,0,0,0,0,1];
    z.auge(0,[f/s,0,0,0,0,f,0,0,0,0,-1,-1,0,0,-.2,0],blick);requestAnimationFrame(lauf)};lauf()};

// ---- Brille
const lies=(k,v)=>{try{return JSON.parse(localStorage.getItem('morro-player/'+k))??v}catch{return v}},merke=(k,v)=>{try{localStorage.setItem('morro-player/'+k,JSON.stringify(v))}catch{}};
// ---- Zeitleiste und Lautstaerke, fuer Brille und Seite (leiste.js)
const LL=new Leiste(video,()=>maske,lies,merke),laut=new Laut(video,lies,merke);
// Springt man bei Pause nur um ein Bild, kommt nicht immer eine Bildmeldung, und live ist die Maske erst spaeter fertig: dann selbst nachfassen
let nachfass=0;
video.addEventListener('seeked',()=>{const nr=++nachfass;let rest=maske?.live?20:1;
  const pruefe=()=>{const t=video.currentTime,weit=(maske?.live?LL.takt:maske?.bild)*.95;if(nr!==nachfass||!z||!maske||rechnet||!video.paused||video.seeking||t-zeitBild<weit&&t>=zeitBild-.002)return;
    if(maske.live&&Math.abs(maske.bis-t)<weit)zeigeBis(maske.bis);else if(!maske.live||maske.frei){letzteZeit=-1;holen(t)}
    if(maske.live&&!maske.frei||--rest>0)setTimeout(pruefe,150)};
  setTimeout(pruefe,120)});
const seitenLeiste=seitenBedienung($('steuer'),LL,laut);
// Dateinamen werden nicht gespeichert, nur eine Kennung daraus
const kennung=n=>{let a=5381,b=52711;for(const c of n){const k=c.codePointAt(0);a=Math.imul(a,33)^k;b=Math.imul(b,31)+k|0}return '#'+(a>>>0).toString(36)+(b>>>0).toString(36)};
try{for(const k of Object.keys(localStorage))if(k.startsWith('morro-player/stelle/')&&!k.startsWith('morro-player/stelle/#'))localStorage.removeItem(k)}catch{}
const HILFE='Lang drücken oder Taste A / X: Menü mit allen Einstellungen.\nKurz drücken: Pause. Halten und ziehen: verschieben. Mit beiden Händen: Größe.\nStick links/rechts: springen, Taste B / Y: Gesicht wieder nach vorn.';
const WERK={halt:'blick',dreh:'zu mir',neig:'folgt',augen:0,ruhig:1,relief:1,weit:0,sauber:1,hell:1,ton:0,gross:1,davor:0,auf:1,licht:0,nah:1,puppe:0,szene:1,rueck:0,stereo:2,zimmer:0,hautton:null,hautregler:null};
let ton=null;
$('kamera').onclick=async()=>{try{(await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}})).getTracks().forEach(t=>t.stop());$('kamera').textContent='Kamera ist erlaubt'}catch{$('kamera').textContent='Kamera wurde nicht erlaubt. Das geht in den Browser-Einstellungen unter Berechtigungen.'}};
$('ar').onclick=()=>brille(false);$('messen').onclick=()=>brille(true);
let startet=false;
async function brille(messen){
  if(sitzung||startet)return;startet=true;const h={};
  try{await starten(messen,h)}
  catch(e){sitzung=null;z=null;video.pause();if(h.s&&!h.aus)h.s.end().catch(()=>{});await zeige();if(!h.aus)stand('Der Start hat nicht geklappt: '+(e.message||e)+'\nTippe noch einmal auf den Knopf.')}
  startet=false}
async function starten(messen,halter){
  const O={...WERK,...lies('wahl',{})};const amStart=O.puppe&&/^(links|rechts)$/.test(O.halt)?O.halt:null;if(O.halt!=='blick')O.halt='raum';if(messen)O.halt='blick';
  const merk=()=>'stelle/'+kennung(videoName),alt0=lies(merk(),0);if(!messen&&alt0>5&&alt0<video.duration-5)video.currentTime=alt0;
  await video.play();
  const wunsch={optionalFeatures:['local-floor','hand-tracking','anchors']};let s;
  if(O.davor&&!messen)try{s=await navigator.xr.requestSession('immersive-ar',{...wunsch,requiredFeatures:['depth-sensing'],depthSensing:{usagePreference:['gpu-optimized'],dataFormatPreference:['float32','unsigned-short','luminance-alpha']}})}catch{s=null;O.davor=0;merke('wahl',O)}
  s=s||await navigator.xr.requestSession('immersive-ar',wunsch);
  halter.s=s;s.addEventListener('end',()=>{halter.aus=true;if(sitzung===s)sitzung=null});
  sitzung=s;$('bild').style.display='none';
  const c=document.createElement('canvas'),gl=c.getContext('webgl2',{xrCompatible:true,alpha:true,antialias:false});
  await gl.makeXRCompatible();
  z=new Zeichner(gl);letzteZeit=-1;art=0;
  const schicht=new XRWebGLLayer(s,gl,{alpha:true,antialias:false,depth:false});s.updateRenderState({baseLayer:schicht});
  try{const r=[...(s.supportedFrameRates||[])];if(r.length)await s.updateTargetFrameRate(maske.live&&r.includes(90)?90:r.includes(120)?120:Math.max(...r))}catch{}
  const raum=await s.requestReferenceSpace('local');if(halter.aus)throw new Error('beendet');
  let binde=null,tiefeAn=false;try{tiefeAn=O.davor&&s.depthUsage==='gpu-optimized';if(tiefeAn)binde=new XRWebGLBinding(s,gl)}catch{tiefeAn=false}
  const T=new Tafel,K=new Kopie(O),SZ=new Szenen;K.szenen=SZ;sperre=t=>O.puppe&&O.szene&&SZ.liste.length>1&&SZ.sperre(t);
  let mitte=null,nick=0,phase=messen?0:9,t0=0,z0=null,mess=[],text='',bis=0,bilder=0,letztes=0,luecke=0,panelZeit=0,takt=null,langsam=0,stick=0,knopf=[false,false],hinweis=null,anker=null,ankerWill=false,marker=null,warte=false,tippT=0,tippAlt='',zuLangsam=false,gespeichert=0,auge=[0,0,0],blickM=null;
  const griff=new Map,sagen=(t,ms=2500)=>{text=t;bis=performance.now()+ms;panelZeit=0;hinweis=null};
  sagen(messen?'Bitte geradeaus schauen ...':HILFE,messen?1e9:9000);
  const uebernehmen=()=>{z.weit=O.weit?1:0;z.sauber=O.sauber&&!zuLangsam?1:0;if(!messen)merke('wahl',O);laut.verbinden(ton,O.ton)};
  s.onend=()=>{sitzung=null;sperre=null;LL.verwerfen();laut.verbinden(ton,0);merke(merk(),video.currentTime);video.pause();try{marker?.stop()}catch{}ZL.stop();anker?.delete?.();z=null;setTimeout(()=>gl.getExtension('WEBGL_lose_context')?.loseContext(),300);zeige()};
  const tonAn=()=>{if(ton||!O.ton&&!maske.live)return;try{const a=new AudioContext,q=a.createMediaElementSource(video),g=a.createGain(),h=a.createGain(),p=new PannerNode(a,{panningModel:'HRTF',distanceModel:'inverse',refDistance:1.2,rolloffFactor:.6});const v=a.createDelay(1);q.connect(v);v.connect(g).connect(a.destination);v.connect(h).connect(p).connect(a.destination);ton={a,gerade:g,ort:h,p,v};laut.verbinden(ton,O.ton);a.resume()}catch(e){O.ton=0;sagen('Ton aus Richtung geht hier nicht.')}};

  // ---- Festmachen
  const vorn=(d=1.15,tief=.05)=>{const m=blickM||dreh(0,0),w=Math.atan2(m[8],m[10]);return{p:[auge[0]-Math.sin(w)*d,auge[1]-tief,auge[2]-Math.cos(w)*d],w}};
  let verdeckt=0,dtBild=.01,echtPos=false;
  const loesen=()=>{anker?.delete?.();anker=null;ankerWill=false};
  let haltNr=0;raum.addEventListener?.('reset',()=>marker?.reset());
  async function halt(h){
    if(h===O.halt&&h!=='blick'&&!(h==='marker'&&marker&&!marker.running)){if(h==='raum'){K.setzen(vorn());loesen();ankerWill=true}return}
    const nr=++haltNr;if(marker&&h!=='marker'){try{marker.stop()}catch{}}
    const vorher=O.halt,ausBlick=vorher==='blick'||warte;loesen();if(bis-performance.now()>1e6)bis=0;tippAlt='';if(h!=='marker')warte=false;
    if(h==='blick'){O.halt=h;mitte=null;nick=0;z.zoom=[.5,.5,1];uebernehmen();return}
    if(h!=='marker'&&(ausBlick||!K.welt))K.setzen(vorn());
    if(h==='marker'){
      sagen('Kamera startet ...',1e9);
      try{if(!marker){const {Marker}=await import('../morro-design/marker.js');const v=document.createElement('video');v.playsInline=true;v.muted=true;marker=new Marker(v)}
        const gut=await marker.start();if(sitzung!==s||nr!==haltNr){marker.stop();return}if(!gut)throw new Error(marker.error||'Kamera nicht verfügbar')}
      catch(e){if(nr!==haltNr)return;sagen('Der Marker geht gerade nicht: '+(e.message||e)+'. Die Kamera musst du dieser Seite einmal erlauben.',9000);if(vorher==='marker')O.halt=warte?'blick':'raum';warte=false;ankerWill=O.halt==='raum';uebernehmen();return}
      // Bis der Marker gefunden ist, bleibt alles, wie es war: das Original als Original, sonst am bisherigen Ort
      O.halt=h;K.frei();K.anHand=false;const v=lies('versatz2',null);K.rel=versatzOk(v);if(v&&!K.rel)merke('versatz2',null);
      if(ausBlick){warte=true;K.welt=null}else K.gleiten();sagen('Schau den Marker an.',4000);tippT=0;tippAlt=''}
    else{O.halt=h;K.frei();if(h==='raum')ankerWill=true;const hand=h==='links'||h==='rechts';K.anHand=hand&&!O.puppe;K.gleit=null;verdeckt=0;
      // Controller an der Puppe: gespeicherter Sitz, sonst bleibt das Gesicht dort, wo es gerade ist, und haengt ab jetzt am Controller
      if(hand&&O.puppe){const v=versatzOk(lies('griff/'+h,null));if(v){K.gleiten();K.rel=v}sagen(v?'Das Gesicht sitzt wieder wie beim letzten Mal am Controller.':'Das Gesicht hängt jetzt am Controller. Setz es mit dem anderen Controller genau auf den Hals.',6000)}}
    uebernehmen()}
  const traeger=fr=>{ // Woran haengt es gerade? null: nicht zu sehen
    if(O.halt==='marker')return marker&&marker.pose||null;
    const seite=O.halt==='links'?'left':'right';for(const q of s.inputSources)if(q.handedness===seite&&q.gripSpace){const p=fr.getPose(q.gripSpace,raum);if(p&&!p.emulatedPosition)echtPos=true;if(p&&!(O.puppe&&echtPos&&p.emulatedPosition)){if(verdeckt>.4&&O.puppe)K.gleiten();verdeckt=0;return p.transform.matrix}}
    // Verdeckt: die geschaetzte Lage driftet schnell weg, darum bleibt das Gesicht an der letzten Stelle
    verdeckt+=dtBild;return null};
  // Der Controller an der Puppe bedient nichts, solange ein anderer da ist
  const amKoerper=q=>O.puppe&&(O.halt==='links'&&q.handedness==='left'||O.halt==='rechts'&&q.handedness==='right')&&[...s.inputSources].some(w=>w!==q&&w.targetRayMode==='tracked-pointer'&&w.handedness!==q.handedness);

  // ---- Menue
  const wahl=(t,f,l)=>({t,k:l.map(([n,v])=>({t:n,an:O[f]===v?1:0,tu:()=>{O[f]=v;if(f==='ton')tonAn();uebernehmen()}}))});
  const feste=(t,f,l,tu)=>({t,k:l.map(([n,v])=>({t:n,an:O[f]===v?1:0,tu:()=>tu(v)}))});
  let seite=0;
  // Gesicht auf dem Hals einer Puppe ausrichten. Alles gilt relativ zum Marker (oder Ort im Raum) und wandert mit
  const sichern=()=>{K.neu();if(O.halt==='marker'&&K.rel)merke('versatz2',K.rel);else if(O.puppe&&K.rel&&/^(links|rechts)$/.test(O.halt))merke('griff/'+O.halt,K.rel);else if(O.halt==='raum'){loesen();ankerWill=true}};
  const ruecke=(x,y,h)=>{if(!K.welt)return;const R=starr(K.welt);for(let i=0;i<3;i++)K.welt[12+i]+=R[i]*x+R[4+i]*y+R[8+i]*h;sichern()};
  const drehe=(achse,g)=>{if(!K.welt)return;const p=[...K.welt.slice(12,15)];K.welt=lage(mal(starr(K.welt),um3(achse,g*Math.PI/180)),p);sichern()};
  const stelle=liegt=>{if(!O.puppe)puppe(1);if(!K.welt)return;const p=[...K.welt.slice(12,15)],w=Math.atan2(auge[0]-p[0],auge[2]-p[2]),v=[Math.sin(w),0,Math.cos(w)];
    // steht: Gesicht zu mir. liegt auf dem Ruecken: Gesicht nach oben, Scheitel von mir weg (ich stehe an den Fuessen)
    const y=liegt?v.map(a=>-a):[0,1,0],h=liegt?[0,1,0]:v,x=[y[1]*h[2]-y[2]*h[1],y[2]*h[0]-y[0]*h[2],y[0]*h[1]-y[1]*h[0]];K.welt=lage([...x,0,...y,0,...h,0,0,0,0,1],p);sichern()};
  const puppe=v=>{if(O.puppe===v&&!(v&&O.halt==='blick'))return;O.puppe=v;if(v&&O.halt==='blick')halt('raum').then(()=>stelle(false));else if(K.welt)ruecke(0,v?-.13:.13,0);uebernehmen()};
  // Hautton: im Kamerabild der Brille abnehmen oder von Hand einstellen
  const HT=new Haut,regler=(i,d)=>{const r=[...O.hautregler||[0,0,0]];r[i]=klemm(r[i]+d,-8,8);O.hautregler=r;uebernehmen()};
  const abnehmen=async()=>{
    if(maske.live){sagen('Das geht nur mit einer berechneten Maske.',4000);return}T.auf=false;const eigen=!(marker&&marker.running)&&!ZL.an;
    try{if(eigen)await ZL.start()}catch{sagen('Dafür braucht die Seite die Kamera. Beende einmal und tippe auf der Seite unter „Weitere Werkzeuge“ auf „Kamera erlauben“.',8000);return}
    for(let i=4;i>0;i--){sagen('Geh nah heran und schau genau auf die Haut der Puppe, am besten auf den Hals ... '+i,1500);await new Promise(r=>setTimeout(r,1000));if(sitzung!==s)return}
    const p=Haut.puppe(marker&&marker.running?marker.video:ZL.v);if(eigen&&!O.licht)ZL.stop();HT.messen(z,maske,zeitBild,videoName);
    if(!p||!HT.farbe||HT.von!==videoName){sagen(p?'Im Video ist gerade keine Haut zu erkennen. Versuch es an einer Stelle, an der das Gesicht von vorn zu sehen ist.':'Die Kamera hat kein Bild geliefert. Versuch es noch einmal.',6000);return}
    O.hautton=Haut.ziel(p,HT.farbe);O.hautregler=null;uebernehmen();sagen('Der Hautton ist angepasst. Feiner geht es auf der Seite „Hautton“.',4000)};
  const zahl=i=>{const v=O.hautregler?.[i]||0;return v?(v>0?'+':'−')+Math.abs(v):'0'};
  const hautseite=()=>[
    {t:'',k:[{t:'Von der Puppe abnehmen',br:2,wichtig:1,tu:abnehmen},{t:'Zurücksetzen',tu:()=>{O.hautton=O.hautregler=null;uebernehmen()}}]},
    ...[['Helligkeit','Dunkler','Heller'],['Wärme','Kühler','Wärmer'],['Röte','Blasser','Rosiger']].map(([t,a,b],i)=>({t,k:[{t:a,tu:()=>regler(i,-1)},{t:zahl(i),tu:()=>regler(i,-(O.hautregler?.[i]||0))},{t:b,tu:()=>regler(i,1)}]})),
    wahl('Ausschnitt','weit',[['Eng',0],['Mit Hals',1],['Hals weich',2]])];
  // Vorlagen: Sitz, Groesse und Hautton fuer mehrere Puppen merken
  let speichert=false;const FELDER=['gross','puppe','weit','hautton','hautregler','szene','rueck'];
  const vorlage=i=>{
    if(speichert){speichert=false;merke('vorlage/'+i,{...Object.fromEntries(FELDER.map(f=>[f,O[f]])),rel:O.halt!=='raum'&&O.halt!=='blick'&&K.rel?[...K.rel]:null,an:O.halt,dreh:K.welt?starr(K.welt):null});sagen('Vorlage '+i+' ist gespeichert.',2500);return}
    const v=lies('vorlage/'+i,null);if(!v){sagen('Vorlage '+i+' ist noch leer. Erst „Speichern“, dann die Nummer.',4000);return}
    for(const f of FELDER)if(f in v)O[f]=v[f];
    if(v.rel&&O.halt!=='raum'&&O.halt!=='blick'&&(v.an||'marker')===O.halt&&versatzOk(v.rel)){K.gleiten();K.rel=[...v.rel];merke(O.halt==='marker'?'versatz2':'griff/'+O.halt,K.rel)}
    else if(K.welt&&Array.isArray(v.dreh)&&v.dreh.length===16&&v.dreh.every(Number.isFinite)){K.welt=lage(starr(v.dreh),[...K.welt.slice(12,15)]);sichern()}
    uebernehmen();sagen('Vorlage '+i+' geladen.',2000)};
  const puppenseite=()=>[
    {t:'Vorlage',k:[...[1,2,3].map(i=>({t:lies('vorlage/'+i,null)?String(i):i+' (leer)',tu:()=>vorlage(i)})),{t:speichert?'Nummer wählen':'Speichern',an:speichert?1:0,tu:()=>{speichert=!speichert}}]},
    feste('Gesicht sitzt','puppe',[['Frei',0],['Auf der Puppe',1]],puppe),
    feste('Hängt fest','halt',[['Im Raum','raum'],['Controller L','links'],['Controller R','rechts']],halt),
    {t:'Puppe steht',k:[{t:'Ich stehe vor ihr: ausrichten',tu:()=>stelle(false)}]},
    {t:'Puppe liegt',k:[{t:'Ich stehe an den Füßen: ausrichten',tu:()=>stelle(true)}]},
    {t:'Sitz am Hals',k:[{t:'Höher',tu:()=>ruecke(0,.01,0)},{t:'Tiefer',tu:()=>ruecke(0,-.01,0)},{t:'Vor',tu:()=>ruecke(0,0,.01)},{t:'Zurück',tu:()=>ruecke(0,0,-.01)}]},
    {t:'Drehen',k:[{t:'Links',tu:()=>drehe([0,1,0],-6)},{t:'Rechts',tu:()=>drehe([0,1,0],6)},{t:'Kinn hoch',tu:()=>drehe([1,0,0],-5)},{t:'Kinn tief',tu:()=>drehe([1,0,0],5)}]},
    {t:'Neigen',k:[{t:'Nach links',tu:()=>drehe([0,0,1],5)},{t:'Nach rechts',tu:()=>drehe([0,0,1],-5)}]},
    wahl('Szene','szene',[['Nach Blickwinkel',1],['Läuft durch',0]]),
    wahl('Ohne Aufnahme','rueck',[['Ausblenden',0],['Trotzdem zeigen',1]])];
  const schalter=(n,f)=>({t:n,an:O[f]?1:0,tu:()=>{O[f]=O[f]?0:1;if(f==='sauber')zuLangsam=false;uebernehmen()}});
  const reihen=()=>[
    // Oben steht auf jeder Seite dasselbe: Zeitleiste und die haeufigsten Knoepfe
    {leiste:LL},
    {t:'',k:[{t:LL.knopf(-1),tu:()=>springen(-1)},{t:LL.laeuft?'Pause':'Weiter',tu:()=>video.paused?video.play():video.pause()},{t:LL.knopf(1),tu:()=>springen(1)},{t:laut.stumm?'Ton an':'Ton aus',an:laut.stumm?1:0,tu:()=>laut.umschalten()},{t:'Schließen',tu:()=>{T.auf=false}}]},
    {t:'',k:[['Das Wichtigste',0],['Puppe',2],['Hautton',3],['Mehr',1]].map(([n,v])=>({t:n,an:seite===v?1:0,tu:()=>{seite=v}}))},
    ...(seite===0?[
      {t:'',k:[{t:'Perspektive zurücksetzen',br:2,wichtig:1,tu:perspektive},{t:'Kleiner',tu:()=>groesse(1/1.12)},{t:'Größer',tu:()=>groesse(1.12)}]},
      {t:'Sprungweite',k:WEITEN.map(([n,v])=>({t:n,an:LL.weite===v?1:0,tu:()=>LL.waehlen(v)}))},
      feste('Festmachen','halt',[['Original','blick'],['Im Raum','raum'],['Marker','marker']],halt),
      feste('An der Hand','halt',[['Links','links'],['Rechts','rechts']],halt),
      wahl('Drehung','dreh',[['Zu mir','zu mir'],['Fest','fest']]),wahl('Von oben/unten','neig',[['Folgt mir','folgt'],['Bleibt','bleibt'],['Umgekehrt','umgekehrt']]),
      wahl('Augenkontakt','augen',[['Aus',0],['Sanft',.6],['Stark',1]]),
      wahl('Ausschnitt','weit',[['Eng',0],['Mit Hals',1],['Hals weich',2]]),
      ...(O.halt==='marker'&&marker?[{t:'Marker',k:[{t:'Neu aufsetzen',tu:()=>{K.gleiten();K.rel=null;merke('versatz2',null)}},{t:'Kamera neu einmessen',tu:()=>{marker.recalibrate();K.gleiten();T.auf=false;tippT=0;tippAlt=''}}]}]:[])]
    :seite===2?puppenseite():seite===3?hautseite():[{t:'Lautstärke',k:[{t:'Leiser',tu:()=>laut.aendern(-.1)},{t:laut.stumm?'Stumm':laut.prozent+' %',tu:()=>laut.setzen(1)},{t:'Lauter',tu:()=>laut.aendern(.1)}]},
      wahl('Ton kommt','ton',[['Normal',0],['Vom Gesicht',1]]),
      {t:'Helligkeit',k:[{t:'Dunkler',tu:()=>{O.hell=klemm(O.hell-.08,.3,1.8);uebernehmen()}},{t:Math.round(O.hell*100)+' %',tu:()=>{O.hell=1;uebernehmen()}},{t:'Heller',tu:()=>{O.hell=klemm(O.hell+.08,.3,1.8);uebernehmen()}}]},
      feste('Licht','licht',[['Original',0],['Wie im Zimmer',1]],licht),
      wahl('Mein Zimmer','zimmer',[['Normal',0],['Heller',.045],['Hell',.09],['Sehr hell',.15]]),
      wahl('Tiefe','relief',[['Flach',0],['Leicht',1],['Stark',2]]),
      wahl('Stereo','stereo',[['Aus',0],['Automatisch',2],['Immer an',1]]),
      wahl('Ganz nah','nah',[['Wie gefilmt',0],['Angenehm',1]]),
      feste('Dinge davor','davor',[['Aus',0],['Verdecken',1]],v=>{O.davor=v;uebernehmen();if(v&&!tiefeAn){T.auf=false;sagen('Gilt ab dem nächsten Start: einmal beenden und wieder starten.',5000)}}),
      {t:'An / Aus',k:[schalter('Ruhig halten','ruhig'),schalter('Aufrichten','auf'),schalter('Haarrand säubern','sauber')]},
      ...(maske.live||paare().length>1?[{t:'',k:[...(maske.live?[{t:'Andere Person',tu:()=>maske.wechseln()}]:[]),...(paare().length>1?[{t:'Voriges Video',tu:()=>weiter(-1)},{t:'Nächstes Video',tu:()=>weiter(1)}]:[])]}]:[]),
      {t:'',k:[{t:'Alles zurücksetzen',tu:()=>{Object.assign(O,WERK,{halt:O.halt});ZL.stop();zuLangsam=false;merke('versatz2',null);laut.wert=1;laut.sichern();zurueck();uebernehmen()}}]}])];
  const titelzeile=()=>`${uhr(video.currentTime)} von ${uhr(video.duration||0)}`+(maske.live?`   live: ${maske.rate.toFixed(0)} Masken/s, ${maske.ms.toFixed(0)} ms`:seite===2&&O.puppe?`   ${SZ.liste.length>1?'Szene von '+(NAMEN[SZ.jetzt?.n]||'?'):'nur ein Blickwinkel im Video'}${verdeckt>.5&&/^(links|rechts)$/.test(O.halt)?'   Controller verdeckt':''}`:O.augen&&!maske.x?'   (Augenkontakt braucht eine neue Maske)':O.halt==='marker'&&marker?`   ${{misst:'Marker einmessen '+Math.round(marker.progress*100)+' %',rechnet:'rechnet ...',sucht:'Marker suchen',bereit:marker.visible(performance.now())?'Marker gefunden':'Marker verdeckt'}[marker.phase]||''}`:'');
  const ZL=new Zimmer;
  async function licht(v){O.licht=v;uebernehmen();if(!v){ZL.stop();return}if(ZL.an)return;try{await ZL.start();if(sitzung!==s||!O.licht)ZL.stop()}catch{O.licht=0;uebernehmen();T.auf=false;sagen('Dafür braucht die Seite die Kamera. Beende einmal und tippe auf der Seite unter „Weitere Werkzeuge“ auf „Kamera erlauben“.',8000)}}
  const menue=()=>{T.auf=!T.auf;bis=0;if(T.auf){const m=blickM||dreh(0,0),w=Math.atan2(m[8],m[10])-.6;T.m=lage(dreh(w,-.22),[auge[0]-Math.sin(w)*.85,auge[1]-.2,auge[2]-Math.cos(w)*.85])}};
  const springen=r=>{LL.springen(r);if(!T.auf)sagen(uhr(video.currentTime)+' von '+uhr(video.duration))};
  const zurueck=()=>{z.zoom=[.5,.5,1];nick=0;mitte=null;O.gross=1;if(O.halt!=='blick'){if(O.halt==='raum'){K.setzen(vorn());loesen();ankerWill=true}else{K.rel=null;if(O.halt==='marker')merke('versatz2',null)}}};
  // Nur die Lage wird normal, Licht, Ton und Ausschnitt bleiben. Von Marker und Hand geht es in den Raum, damit das Gesicht sicher vor einem steht
  const perspektive=()=>{Object.assign(O,{gross:WERK.gross,dreh:WERK.dreh,neig:WERK.neig,puppe:0});merke('versatz2',null);if(O.halt!=='blick'&&O.halt!=='raum')halt('raum');zurueck();K.frei();uebernehmen()};
  const mittelpunkt=()=>{const j=z.jetzt&&z.jetzt[0],k=j&&(j.k0[2]>0?j.k0:j.k1);return k&&k[2]>0?[k[0]+k[2]/2,k[1]+k[3]/2]:[.5,.5]};
  const groesse=f=>{
    if(O.halt!=='blick'&&!warte){O.gross=klemm(O.gross*f,.15,8);return}
    const v=z.zoom[2],n=klemm(v*f,.4,2.5),p=mittelpunkt();
    const [x,y]=z.zoom,g=[x+(p[0]-x)*v,y+(p[1]-y)*v];z.zoom=Math.abs(n-1)<1e-4?[p[0],p[1],n]:[(g[0]-p[0]*n)/(1-n),(g[1]-p[1]*n)/(1-n),n]};

  // ---- Hände und Controller
  const strahl=(fr,q)=>{const p=fr.getPose(q.targetRaySpace,raum);return p&&p.transform.matrix};
  const zuletzt=new Map,frueh=new Map;
  const an=(e,fest)=>{if(amKoerper(e.inputSource))return;const g={t:performance.now(),q:null,zug:!!fest,fest};g.gut=g.t-(frueh.get(e.inputSource)??-1e9)<30;
    if(!fest&&T.auf){const m=strahl(e.frame,e.inputSource),h=m&&T.treffer(m);if(h){g.tafel=true;const f=h.f;if(f?.leiste)g.zieht=f.leiste.druecken(f.teil,h.ort);else g.klick=f}}
    griff.set(e.inputSource,g)};
  s.onselectstart=e=>an(e,false);s.onsqueezestart=e=>an(e,true);
  const los=e=>{const g=griff.get(e.inputSource);griff.delete(e.inputSource);if(g)zuletzt.set(e.inputSource,g);for(const h of griff.values()){h.q=null;h.rel=null}
    if(!g)return;if(g.zieht){LL.loslassen();return}g.dauer=performance.now()-g.t;
    if(!g.zug||g.tafel){setTimeout(()=>{if(g.gut&&sitzung===s)druecken(g)},0);return} // erst wenn auch select kam: Hand verloren ist kein Druecken
    if(g.zug){if(O.halt==='raum'){loesen();ankerWill=true}else if(O.halt==='marker'&&K.rel&&marker?.pose)merke('versatz2',K.rel);else if(O.puppe&&K.rel&&/^(links|rechts)$/.test(O.halt))merke('griff/'+O.halt,K.rel);if(O.halt!=='blick')merke('wahl',O)}};
  const druecken=g=>{
    if(g.tafel){if(g.klick&&g.dauer<1500){try{g.klick.tu()}catch(x){sagen('Fehler: '+x.message)}}return}
    if(phase<9)return;
    if(g.dauer>600)menue();
    else if(video.paused){video.play();sagen('Weiter '+uhr(video.currentTime),1200)}else{video.pause();sagen('Pause '+uhr(video.currentTime)+' von '+uhr(video.duration),4000)}};
  s.onselect=e=>{const g=griff.get(e.inputSource)||zuletzt.get(e.inputSource);if(g)g.gut=true;frueh.set(e.inputSource,performance.now())};
  s.onselectend=los;s.onsqueezeend=los;
  let zeiger=[],schiebt=false;
  function bedienen(fr,dt){
    zeiger=[];T.ueber='';LL.wegzeigen();
    for(const [q,g] of griff)if(g.zieht){if(!T.auf){LL.loslassen();g.zieht=false;continue}const m=strahl(fr,q),h=m&&T.treffer(m,true);if(h)LL.ziehen(h.ort)}
    if(T.auf)for(const q of s.inputSources){if(amKoerper(q))continue;const m=strahl(fr,q),h=m&&T.treffer(m);if(h){zeiger.push(h);if(h.f){T.ueber=h.f.id;h.f.leiste?.zeigen(h.f.teil,h.ort)}}}
    const da=[];for(const [q,g] of griff){if(g.tafel)continue;const m=strahl(fr,q);if(!m)continue;const h=q.gripSpace&&fr.getPose(q.gripSpace,raum),G=h?h.transform.matrix:m;da.push([g,Math.atan2(m[8],m[10]),Math.asin(klemm(-m[9],-1,1)),[G[12],G[13],G[14]],G])}
    const ding=O.halt!=='blick'&&!warte;
    if(da.length>1){const [a,b]=da,d=weg(a[3],b[3]),mi=[0,1,2].map(i=>(a[3][i]+b[3][i])/2);
      if(a[0].paar&&a[0].q===null&&b[0].q===null&&d>.02){groesse(d/a[0].paar);if(ding&&a[0].mi)K.schieben(mi.map((v,i)=>v-a[0].mi[i]))}
      a[0].paar=d;a[0].mi=mi;for(const x of da){x[0].zug=true;x[0].q=null;x[0].rel=null}}
    else if(da.length){const [g,w,n,p,G]=da[0];g.paar=0;
      if(!g.zug){if(!g.q)g.q=[w,n,p];else if(Math.hypot(winkel(w-g.q[0]),n-g.q[1])>.07||weg(p,g.q[2])>.035){g.zug=true;g.q=null}}
      if(g.zug){
        if(ding&&K.welt){if(!g.rel)g.rel=mal(um(G),K.welt);else K.greifen(mal(G,g.rel))}
        else if(!ding){if(g.q){mitte+=winkel(w-g.q[0]);nick=klemm(nick+n-g.q[1],-1.4,1.4)}g.q=[w,n]}}}
    let x=0,y=0,k=[false,false];for(const q of s.inputSources){const a=q.gamepad;if(!a||amKoerper(q))continue;if(Math.abs(a.axes[2]||0)>Math.abs(x))x=a.axes[2];if(Math.abs(a.axes[3]||0)>Math.abs(y))y=a.axes[3];for(const i of[0,1])k[i]=k[i]||!!(a.buttons[4+i]&&a.buttons[4+i].pressed)}
    if(Math.abs(x)>.7&&!stick){stick=1;springen(Math.sign(x))}
    if(Math.abs(x)<.3)stick=0;
    if(Math.abs(y)>.4&&Math.abs(x)<.5){if(ding&&K.welt&&O.halt==='raum'){K.entfernen(auge,y*dt*1.2);loesen();K.frei();schiebt=true}else groesse(Math.exp(-y*dt*.9))}
    else if(schiebt){schiebt=false;ankerWill=O.halt==='raum'}
    if(k[0]&&!knopf[0])menue();if(k[1]&&!knopf[1]){zurueck();sagen('Zurückgesetzt',1200)}knopf=k}

  // ---- Tempo messen
  const zaehler=()=>{const q=video.getVideoPlaybackQuality?video.getVideoPlaybackQuality():{};return{t:performance.now(),b:bilder,h:holzahl,hz:holzeit,weg:q.droppedVideoFrames||0,r:rueck}};
  const auswerten=(a,b)=>{const d=(b.t-a.t)/1000;return{brille:(b.b-a.b)/d,video:(b.h-a.h)/d,weg:b.weg-a.weg,ms:(b.hz-a.hz)/Math.max(1,b.h-a.h),luecke,rueck:b.r>a.r}};
  const zeile=(n,m)=>`${n}: Video ${m.video.toFixed(0)}/s, Brille ${m.brille.toFixed(0)}/s, ausgelassen ${m.weg}, längster Hänger ${m.luecke.toFixed(0)} ms, Holen ${m.ms.toFixed(1)} ms${m.rueck?'':' (ohne Bildmeldung)'}`;
  const schritt=n=>{phase=n;t0=performance.now();luecke=0;z0=zaehler()};schritt(phase);
  const messung=alt=>{
    if(phase===0&&alt>2500){sagen('Test 1 von 2 läuft: Original ...',1e9);schritt(1)}
    else if(phase===1&&alt>7000){mess[0]=auswerten(z0,zaehler());O.halt='raum';O.relief=1;K.setzen(vorn());sagen('Test 2 von 2 läuft: im Raum ...',1e9);schritt(2)}
    else if(phase===2&&alt>2000)schritt(3);
    else if(phase===3&&alt>7000){mess[1]=auswerten(z0,zaehler());
      ergebnis=`${maske.live?`Live-Erkennung (${maske.weg==='GPU'?'Grafikchip':'Prozessor'}): ${maske.rate.toFixed(0)} Masken/s, ${maske.ms.toFixed(0)} ms je Bild${maske.einzeln?', nur ein Auge':''}\n`:''}${zeile('Original',mess[0])}\n${zeile('Im Raum',mess[1])}\n${navigator.userAgent.match(/Quest[^;)]*/)?.[0]||''}`;sagen(ergebnis+'\n\nDie Werte stehen nachher auch auf der Seite.',20000);schritt(9)}};

  uebernehmen();tonAn();if(O.licht)licht(1);if(amStart&&!messen){K.setzen(vorn());halt(amStart)}
  if(O.halt==='raum'&&!messen&&s.restorePersistentAnchor){const id=lies('platz',null);if(id)s.restorePersistentAnchor(id).then(a=>{if(anker||O.halt!=='raum'){return}anker=a;ankerWill=false;K.rel=[...lage(dreh(0,0),[0,0,0])]}).catch(()=>{ankerWill=true});else ankerWill=true}else if(O.halt==='raum')ankerWill=true;
  const bild=(zeit,fr)=>{
    if(s!==sitzung)return;s.requestAnimationFrame(bild);
    const now=performance.now(),dt=letztes?Math.min(.1,(now-letztes)/1000):.01;if(letztes)luecke=Math.max(luecke,now-letztes);letztes=now;bilder++;
    notfalls(dt);
    const pose=fr.getViewerPose(raum);z.leeren(schicht.framebuffer,schicht.framebufferWidth,schicht.framebufferHeight,O.zimmer||0);
    if(!pose)return;
    blickM=pose.transform.matrix;auge=[blickM[12],blickM[13],blickM[14]];
    if(mitte===null)mitte=Math.atan2(blickM[8],blickM[10]);
    if(phase<9)messung(now-t0);
    if(!takt)takt=[now,bilder];else if(now-takt[0]>3000){const f=(bilder-takt[1])*1000/(now-takt[0]);langsam=f<70?langsam+1:0;if(langsam>1&&z.sauber){zuLangsam=true;z.sauber=0;ergebnis+=(ergebnis?'\n':'')+'Haarränder säubern wurde abgeschaltet, sonst ruckelt es.'}takt=[now,bilder]}
    if(marker&&O.halt==='marker')marker.frame(zeit,pose.emulatedPosition?null:blickM,dt);
    if(O.halt!=='blick'&&!K.welt&&!warte)K.setzen(vorn());
    if(O.halt==='raum'){
      if(anker){const p=fr.getPose(anker.anchorSpace,raum);if(p)K.traeger(p.transform.matrix)}
      else if(ankerWill&&K.welt&&!griff.size&&fr.createAnchor){ankerWill=false;const w=K.welt;fr.createAnchor(new XRRigidTransform({x:w[12],y:w[13],z:w[14]},quat(w)),raum).then(a=>{if(O.halt!=='raum'||griff.size||ankerWill){a.delete?.();if(!griff.size)ankerWill=true;return}anker=a;K.frei();if(a.requestPersistentHandle){const alt=lies('platz',null);a.requestPersistentHandle().then(id=>{merke('platz',id);if(alt&&alt!==id)s.deletePersistentAnchor?.(alt).catch(()=>{})}).catch(()=>{})}}).catch(()=>{})}}
    else if(O.halt!=='blick'){K.auge=auge;dtBild=dt;const t=traeger(fr);if(t){K.traeger(t,dt);if(K.welt)warte=false}}
    if(O.halt==='marker'&&marker&&!messen&&now-tippT>400){tippT=now;const t=marker.hinweis(now);if(t!==tippAlt){if(t){const neu=t.split('\n')[1]!==tippAlt.split('\n')[1]||bis<now,h=hinweis;sagen(t,1e9);if(!neu)hinweis=h}else if(tippAlt){if(marker.pose&&marker.visible(now))sagen('Marker gefunden.',1200);else bis=0}tippAlt=t}}
    bedienen(fr,dt);
    SZ.lade(maske.live?null:maske,video.duration||1e9);SZ.lang=K.s?.nl;z.hell=ZL.schritt(dt).map(v=>v*O.hell);
    const D=O.halt==='blick'||warte?null:K.bild(z,maske,zeitBild,auge,dt);
    const s2=SZ.schritt(video,zeitBild,O.puppe&&D?K.blick:null,dt,O.puppe&&O.szene&&phase>8,O.puppe&&!O.rueck);z.sicht2=O.puppe&&D?s2:1;
    z.fern=O.halt==='blick'||warte?K.original(z,maske,zeitBild,dt):null;z.mono=(O.halt==='blick'||warte)&&K.eins;
    z.schatten=O.puppe?.38:0;z.luft=O.puppe?.07:0;
    // Hautton: Farbe im Video ab und zu nachmessen, sonst nur anwenden
    if((O.hautton||O.hautregler)&&!maske.live){if(HT.farbe===null||HT.von!==videoName||now-HT.t>4000&&!video.paused){HT.t=now;HT.messen(z,maske,zeitBild,videoName)}z.hautfarbe=HT.von===videoName?HT.farbe:null;z.haut=HT.faktor(O)}else z.haut=null;
    z.hals=O.weit===2&&K.s?[0,1].map(a=>[K.s.mi[0]+(a?1:-1)*K.s.de[0],K.s.mi[1]+(a?1:-1)*K.s.de[1],K.s.h[1],K.s.rl]):null;
    z.oval=K.s?[0,1].map(a=>[K.s.mi[0]+(a?1:-1)*K.s.de[0],K.s.mi[1]+(a?1:-1)*K.s.de[1],K.s.h[0]*1.06,K.s.h[1]*1.08,K.s.rl]):null;
    z.gesicht=K.augen(maske,zeitBild,D,dt);
    if(now-gespeichert>5000){gespeichert=now;merke(merk(),video.currentTime)}
    if(ton&&O.ton){const L=ton.a.listener,f=richtung(blickM,[0,0,-1]),u=richtung(blickM,[0,1,0]);
      let p=D?[D.M[12],D.M[13],D.M[14]]:null;if(!p){const m=mittelpunkt(),r=richtung(dreh(mitte,nick),[Math.sin((m[0]-.5)*z.form.skala),Math.sin((.5-m[1])*z.form.skala),-Math.cos((m[0]-.5)*z.form.skala)]);p=auge.map((v,i)=>v+r[i]*1.2)}
      if(L.positionX){[L.positionX,L.positionY,L.positionZ].forEach((q,i)=>q.value=auge[i]);[L.forwardX,L.forwardY,L.forwardZ].forEach((q,i)=>q.value=f[i]);[L.upX,L.upY,L.upZ].forEach((q,i)=>q.value=u[i])}else{L.setPosition(...auge);L.setOrientation(...f,...u)}
      [ton.p.positionX,ton.p.positionY,ton.p.positionZ].forEach((q,i)=>q.value=p[i])}
    const M=dreh(mitte??0,nick),zeigen=now<bis&&!T.auf;
    if(zeigen&&!hinweis){const w=Math.atan2(blickM[8],blickM[10]);hinweis=lage(dreh(w,-.25),[auge[0]-Math.sin(w)*1.4,auge[1]-.5,auge[2]-Math.cos(w)*1.4])}
    if(zeigen&&now-panelZeit>500){panelZeit=now;z.schrift(text)}
    if(T.auf&&T.zeichne(reihen(),titelzeile()))z.lade(T.c);
    if(D&&tiefeAn&&O.davor){D.real=[];pose.views.forEach((v,i)=>{try{const t=binde.getDepthInformation(v),p=schicht.getViewport(v);if(t&&t.texture&&t.isValid!==false&&(t.textureType||'texture-array')==='texture-array'){const m=!t.depthNear,n=m?t.rawValueToMeters||1:t.depthNear,f=t.depthFar||1e4;D.real[v.eye==='right'?1:0]={tex:t.texture,nf:[n,Math.min(f,1e4),m?2:1,t.imageIndex??i],fenster:[p.x,p.y,p.width,p.height]}}}catch{}})}
    for(const v of pose.views){const p=schicht.getViewport(v);if(!p||!p.width)continue;gl.viewport(p.x,p.y,p.width,p.height);
      const b=v.transform.inverse.matrix,r=Float32Array.from(b),e=v.eye==='right'?1:0;r[12]=r[13]=r[14]=0;
      if(D)z.auge(e,v.projectionMatrix,b,D);else z.auge(e,v.projectionMatrix,mal(r,M));
      if(zeigen&&hinweis)z.flaeche(v.projectionMatrix,mal(b,hinweis),[0,0,1.1,.5],z.text);
      if(T.auf){const m=mal(b,T.m);z.flaeche(v.projectionMatrix,m,[0,0,T.b,T.h],z.menue);for(const q of zeiger)z.flaeche(v.projectionMatrix,m,[q.x,q.y,.016,.016],null)}}};
  s.requestAnimationFrame(bild);
  if(window.pruef)Object.assign(window.pruef,{O,K,T,marker:()=>marker,ZL,SZ,HT,abnehmen,vorlage,speichern:()=>{speichert=true},puppe,stelle,ruecke,drehe,perspektive,licht,halt,menue,tonwert:()=>ton&&{zustand:ton.a.state,verzug:+ton.v.delayTime.value.toFixed(3),gerade:ton.gerade.gain.value,ort:ton.ort.gain.value},lage:()=>({mitte,nick,zoom:[...z.zoom],...O,tafel:performance.now()<bis,menue:T.auf,text,anker:!!anker,ort:K.welt?[...K.welt.slice(12,15)]:null,fehler:gl.getError()})})}
window.pruef={video,LL,laut,buehne,get sitzung(){return sitzung},get verzug(){return verzug},get z(){return z},get maske(){return maske},holen,setArt:a=>{art=a},get stat(){return{rueck,holzahl,holzeit,versetzt,echtGeht}},get zeit(){return zeitBild}};
