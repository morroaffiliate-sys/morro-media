// Modell im Vollbild: Bildschirm als Fenster, Augen folgen dem Gesicht vor der Frontkamera
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {merken,holen} from './tresor.js';
import {Sprechen,WAHL} from './sprechen.js';
import {Leben} from './leben.js';
import {Uebergang} from './uebergang.js';
import {licht} from './licht.js';
import {Sehen} from './sehen.js';
import {Mimik} from './mimik.js';

const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),klemm=(x,a,b)=>Math.min(b,Math.max(a,x));
const say=(t,bad)=>{$('info').textContent=t;$('info').classList.toggle('bad',!!bad)};
const store=(k,v)=>{try{localStorage.setItem('morro-design-ipad/'+k,JSON.stringify(v))}catch{}},read=k=>{try{return JSON.parse(localStorage.getItem('morro-design-ipad/'+k))}catch{return null}};
const renderer=new THREE.WebGLRenderer({canvas:$('bild'),antialias:true,powerPreference:'high-performance'});renderer.setClearColor(0,1);
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(),obj=new THREE.Group();camera.matrixAutoUpdate=true;scene.add(obj);
scene.add(new THREE.HemisphereLight(0xffffff,0xb9a79d,1.6));const sonne=new THREE.DirectionalLight(0xffffff,1.4);sonne.position.set(1,2,2);scene.add(sonne);
const mund=new Sprechen(),leben=new Leben(),ueb=leben.ueb=new Uebergang(),sehen=new Sehen($('video'));mund.zusatz=leben.w;mund.neigung=leben.rot;ueb.setzen({an:true,breite:3});
const mimik=sehen.mimik=new Mimik(),neig=mund.neigung={x:0,y:0,z:0};mimik.staerke=read('staerke')??1;mimik.fertig=g=>{const t=performance.now();if(!sehen.an||!sehen.nachmachen)return;sehen.ausPunkten(g,t);mimik.nehmen(g,sehen.v.videoWidth,sehen.v.videoHeight,t)};
const loader=new GLTFLoader().setKTX2Loader(new KTX2Loader().setTranscoderPath('lib/basis/').detectSupport(renderer)).setDRACOLoader(new DRACOLoader().setDecoderPath('lib/draco/')).setMeshoptDecoder(MeshoptDecoder);
let half=V(.12,.16,.13),geladen=null,laeuft=false,tiefe=read('tiefe')??true,null0=read('ausgleich')||[0,0],kamAn=read('kamera')??true;

async function laden(file,neu=true){
  $('start').disabled=true;say('Wird geladen …');
  try{const buf=await file.arrayBuffer();if(String.fromCharCode(...new Uint8Array(buf,0,4))!=='glTF')throw new Error('Das ist keine GLB-Datei. Die App braucht eine Datei mit der Endung .glb.');
    if(!renderer.extensions.has('WEBGL_compressed_texture_astc')&&new TextDecoder().decode(new Uint8Array(buf,0,Math.min(buf.byteLength,200000))).includes('image/ktx2'))throw new Error('Diese Datei ist für Quest, iPad und neuere Macs gemacht. Nimm auf diesem Gerät die normale GLB-Datei.');
    const s=(await loader.parseAsync(buf,'')).scene,tex=new Set;
    s.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;for(const m of[o.material].flat())for(const k in m)if(m[k]?.isTexture)tex.add(m[k])});
    for(const t of tex){t.anisotropy=8;const i=t.image;if(!t.isCompressedTexture&&i?.width>4096){const f=4096/Math.max(i.width,i.height);t.image=await createImageBitmap(i,{resizeWidth:Math.round(i.width*f),resizeHeight:Math.round(i.height*f),resizeQuality:'high'});i.close?.();t.needsUpdate=true}}
    for(const c of obj.children.slice()){obj.remove(c);c.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of[o.material].flat()){for(const k in m)m[k]?.isTexture&&m[k].dispose();m.dispose()}}})}
    s.traverse(o=>{if(o.isMesh){const g=o.geometry,m=g.morphAttributes;g.morphAttributes={};g.computeBoundingBox();g.computeBoundingSphere();g.morphAttributes=m}});
    const b=new THREE.Box3().setFromObject(s),c=b.getCenter(V());half=b.getSize(V()).multiplyScalar(.5);s.position.sub(c);obj.add(s);mund.modell(s,half);leben.modell(s,half);mimik.gitter.modell(s,leben.info);ueb.modell(s,renderer,1);mund.wach=true;
    geladen=file.name;$('name').textContent='Bereit';say(leben.kannBlick?'':'Dieses Modell hat keine beweglichen Augen. Es dreht sich, aber der Blick folgt nicht.');$('start').disabled=false;
    if(neu&&!await merken('datei',{name:file.name,blob:new Blob([buf])}))say('Die Datei läuft, konnte aber nicht gespeichert werden. Beim nächsten Mal wählst du sie neu aus.',true)
  }catch(e){console.error(e);say(e.message||'Die Datei ließ sich nicht öffnen.',true);$('start').disabled=!geladen}}

// ---------- Bildschirm als Fenster: Maße in Metern, Betrachter davor
const auge=V(0,0,.5),ziel=V(0,0,.5),blick=V(0,0,.5);let mass={w:.16,h:.22,s:.8},dpr=0,lahm=0,gut=0,grenze=2;
function groesse(){
  const w=innerWidth,h=innerHeight,r=Math.min(grenze,devicePixelRatio||1),c=renderer.domElement,m=.0254/132;
  if(dpr!==r||mass.pw!==w||mass.ph!==h){dpr=r;renderer.setPixelRatio(r);renderer.setSize(w,h,false);mass={pw:w,ph:h,w:w*m,h:h*m}}
  // so groß wie möglich, das Gesicht bleibt ganz im Bild
  const s=Math.min(mass.w*.90/(half.x*2),mass.h*.95/(half.y*2));mass.s=klemm(s,.2,1.6);
}
function fenster(p){                  // schiefe Projektion: zeigt genau das, was man von p aus durch den Bildschirm sähe
  const n=.05,f=6,z=Math.max(.16,p.z),k=n/z;camera.position.set(p.x,p.y,z);camera.rotation.set(0,0,0);camera.projectionMatrix.makePerspective((-mass.w/2-p.x)*k,(mass.w/2-p.x)*k,(mass.h/2-p.y)*k,(-mass.h/2-p.y)*k,n,f);camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert()}
// Kamera sitzt am Rand des iPads: im Hochformat oben. Den Rest gleicht „Blick ausrichten“ aus
const roh=V();let warDa=false,suche=0,suchX=0,suchY=0,letzte=0;
function schauen(t,dt){
  sehen.tick(t);
  if(sehen.da){const w=sehen.wahl;roh.set(w.x+null0[0]*w.z,w.y+null0[1]*w.z,w.z);
    const neu=!warDa||letzte!==w.id;if(neu&&!warDa)leben.gruss=1;letzte=w.id;warDa=true;ziel.copy(roh);const weit=blick.distanceTo(roh);if(neu||weit>.05)blick.lerp(roh,1-Math.exp(-dt*26));else blick.lerp(roh,1-Math.exp(-dt*9));suche=0}
  else{suche+=dt;warDa=warDa&&suche<1.2;if(suche>1.5&&suche>(schauen.ab||0)){schauen.ab=suche+1.6+Math.random()*2.6;const mitte=Math.random()<.45;suchX=mitte||!sehen.an?0:(Math.random()-.5)*.34;suchY=mitte||!sehen.an?0:(Math.random()-.5)*.10}if(suche<1.5)schauen.ab=0;
    if(suche>1.5){ziel.set(0,0,.5);blick.lerp(V(suchX,suchY,.5),1-Math.exp(-dt*14))}}
  const p=tiefe?V(klemm(ziel.x,-.32,.32)*.85,klemm(ziel.y,-.22,.22)*.85,klemm(ziel.z,.28,.9)):V(0,0,.55);auge.lerp(p,1-Math.exp(-dt*5));
}
// ---------- Berührung
const finger=new Map,strahl=new THREE.Raycaster();
function strahlVon(e){strahl.ray.origin.copy(camera.position);strahl.ray.direction.set((e.x/innerWidth-.5)*mass.w-camera.position.x,(.5-e.y/innerHeight)*mass.h-camera.position.y,-camera.position.z).normalize()}
function tasten(t){const r=[];for(const[id,f]of finger){if(f.neu){strahlVon(f);const h=strahl.intersectObject(obj,true).find(h=>h.object.visible&&h.face&&!/haar|Wimpern/i.test(h.object.name));f.p=h?h.point:null;f.neu=false}if(!f.p)continue;f.d=Math.min(1,(f.d||0)+.12);r.push({id:'f'+id,p:f.p.clone().addScaledVector(strahl.ray.direction,(-.012+.010*f.d)*mass.s),r:.009*mass.s})}return r}
$('bild').onpointerdown=e=>{if(!laeuft)return;$('bild').setPointerCapture(e.pointerId);finger.set(e.pointerId,{x:e.clientX,y:e.clientY,neu:true});zeigen()};
$('bild').onpointermove=e=>{const f=finger.get(e.pointerId);if(f){f.x=e.clientX;f.y=e.clientY;f.neu=true}};$('bild').onpointerup=$('bild').onpointercancel=e=>finger.delete(e.pointerId);

// ---------- jedes Bild
let last=0;
function bild(t){
  const dt=Math.min(.1,(t-last)/1000||.016);last=t;if(!geladen||!laeuft)return;groesse();
  if(dt>.024){lahm+=dt;gut=0}else{lahm=Math.max(0,lahm-dt*.6);gut+=dt}if(lahm>1.5&&grenze>1.6){lahm=0;grenze-=.2}
  schauen(t,dt);fenster(auge);const s=mass.s;obj.scale.setScalar(s);obj.position.set(0,-half.y*s*.01,-half.z*s*.55);obj.updateMatrixWorld(true);
  const Z=blick.clone();Z.z=Math.max(.25,Z.z);leben.frame(dt,tasten(t),Z,s);
  if(leben.gruss>0&&!leben.folgt){const g=Math.sin(Math.PI*(1-leben.gruss));leben.w.browInnerUp=Math.max(leben.w.browInnerUp||0,.28*g);leben.w.browOuterUp=Math.max(leben.w.browOuterUp||0,.32*g);leben.gruss-=dt/.9}
  const vor=mimik.tick(dt,sehen.an&&sehen.nachmachen&&mund.modus!=='datei');mund.vorgabe=vor;mund.vorgabeM=vor?mimik.m:0;leben.folgt=!!vor;neig.x=leben.rot.x+(vor?mimik.dreh.x:0);neig.y=leben.rot.y+(vor?mimik.dreh.y:0);neig.z=leben.rot.z+(vor?mimik.dreh.z:0);if(vor){delete leben.w.blinzeln;if(leben.gruss>0)leben.gruss=0}
  ueb.frame(dt,null,false);mund.zusatz=leben.w;mund.frame(dt);mimik.gitter.zungeLegen(mimik.zungeX||0,vor?(mimik.zungeQ||0)*mimik.m:0);mimik.gitter.frame(dt,mund.vorgabeM||0,mund.vorgabe?.mouthRollLower||0);if(mund.modus==='datei')mund.ort(V(0,0,-.5),V(),new THREE.Quaternion());renderer.render(scene,camera)}
renderer.setAnimationLoop(bild);

// ---------- Vollbild, Bildschirm wach halten, Menü
let wach=null;const wachen=async()=>{try{wach=await navigator.wakeLock?.request('screen')}catch{}};
const eigen=()=>navigator.standalone||matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches;
async function voll(){const e=document.documentElement;if(eigen()||document.fullscreenElement||document.webkitFullscreenElement)return;try{await(e.requestFullscreen?.({navigationUI:'hide'})??e.webkitRequestFullscreen?.())}catch{}}
async function kamera(an){if(an){const ok=await sehen.start();kamAn=ok||kamAn;if(!ok){$('leiste').hidden=false}}else sehen.aus();knoepfe()}
$('start').onclick=async()=>{voll();laeuft=true;$('tor').hidden=true;$('mehr').hidden=false;zeigen();wachen();if(mund.kann)mund.wecken().catch(()=>{});if(kamAn)await kamera(true);if(read('nachmachen')&&!mimik.laeuft&&sehen.an)nachmachen(true)};
let zeigT=0;function zeigen(){$('mehr').classList.remove('weg');clearTimeout(zeigT);zeigT=setTimeout(()=>$('mehr').classList.add('weg'),3500)}
$('mehr').onclick=()=>{$('leiste').hidden=false;$('mehr').hidden=true;knoepfe()};$('zu').onclick=()=>{$('leiste').hidden=true;$('mehr').hidden=false;zeigen();voll()};
$('ende').onclick=()=>{laeuft=false;sehen.aus();mund.aus();wach?.release?.().catch(()=>{});wach=null;$('leiste').hidden=$('mehr').hidden=true;$('tor').hidden=false;if(document.fullscreenElement)document.exitFullscreen?.();else if(document.webkitFullscreenElement)document.webkitExitFullscreen?.()};
$('kamera').onclick=async()=>{const an=!sehen.an;kamAn=an;store('kamera',an);await kamera(an)};
async function nachmachen(an){sehen.nachmachen=an;store('nachmachen',an);mimik.neu();if(an&&!sehen.an){kamAn=true;store('kamera',true);await kamera(true)}if(an&&!mimik.laeuft){melde('Mimik-Erkennung wird geladen …',30000);try{await mimik.laden();mimik.neu();melde('Schau kurz neutral, dann mach etwas mit deinem Gesicht.')}catch(e){console.error(e);sehen.nachmachen=false;melde('Die Mimik-Erkennung ließ sich auf diesem Gerät nicht starten.',7000)}}else if(an)melde('Schau kurz neutral, dann mach etwas mit deinem Gesicht.');knoepfe()}
$('nach').onclick=()=>nachmachen(!sehen.nachmachen);$('neutral').onclick=()=>{mimik.neu();melde('Schau eine Sekunde neutral in die Kamera.',2500)};
const STAERKE=[.75,1,1.35],SWORT=['dezent','normal','kräftig'];$('stark').onclick=()=>{mimik.staerke=STAERKE[(STAERKE.indexOf(mimik.staerke)+1)%3];store('staerke',mimik.staerke);knoepfe()};
$('tiefe').onclick=()=>{tiefe=!tiefe;store('tiefe',tiefe);knoepfe()};
let meldung='',meldBis=0;const melde=(m,ms=4500)=>{meldung=m;meldBis=performance.now()+ms;knoepfe()};
$('richten').onclick=()=>{if(!sehen.da){melde('Ich sehe dich gerade nicht. Schau in die Frontkamera und versuch es noch einmal.');return}const w=sehen.wahl;null0=[klemm(-w.x/w.z,-.6,.6),klemm(-w.y/w.z,-.6,.6)];store('ausgleich',null0);melde('Gemerkt. Von dieser Stelle aus schaut dich das Modell jetzt genau an.')};
for(const[k,n]of WAHL){const b=document.createElement('button');b.textContent=n;b.dataset.k=k;b.onclick=()=>{mund.wahl=k;store('ausdruck',k);knoepfe()};$('ausdruck').append(b)}
$('mikro').onclick=async()=>{if(mund.modus==='mikro')mund.aus();else{await mund.mikro();if(mund.fehler)melde(mund.fehler,7000);if(kamAn&&!sehen.lebt)await kamera(true)}knoepfe()};
$('ton').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{mund.aus();await mund.laden(f,f.name);await mund.abspielen()}catch(x){melde(x.message,7000)}knoepfe()};$('stopp').onclick=()=>{mund.aus();knoepfe()};
function knoepfe(){const N=!!sehen.nachmachen;$('nach').setAttribute('aria-pressed',N);$('nach').textContent=N?'Macht dich nach':'Mimik nachmachen';$('neutral').hidden=$('stark').hidden=!N;$('stark').textContent='Stärke: '+SWORT[Math.max(0,STAERKE.indexOf(mimik.staerke))];$('ausdruck').hidden=N;const P=(i,a)=>$(i).setAttribute('aria-pressed',!!a);P('kamera',sehen.an);$('kamera').textContent=sehen.an?'Kamera an':'Kamera aus';P('tiefe',tiefe);P('mikro',mund.modus==='mikro');$('stopp').hidden=mund.modus!=='datei';for(const b of $('ausdruck').children)b.setAttribute('aria-pressed',b.dataset.k===mund.wahl);status()}
function status(){const n=sehen.leute.length;$('sicht').textContent=performance.now()<meldBis?meldung:sehen.fehler?sehen.fehler:!sehen.an?'Die Kamera ist aus. Das Modell schaut geradeaus.':n>1?`Ich sehe ${n} Gesichter und schaue abwechselnd hin.`:n?(sehen.nachmachen&&mimik.m>.5?'Ich mache dein Gesicht nach.':'Ich sehe dich.'):'Ich sehe gerade kein Gesicht.'}
Object.defineProperty(Sehen.prototype,'lebt',{get(){const t=this.strom?.getVideoTracks()[0];return!!t&&t.readyState==='live'&&!t.muted}});
// iPadOS hält die Kamera im Hintergrund an, manchmal auch beim Einschalten des Mikrofons
let tot=0;setInterval(()=>{if(!$('leiste').hidden)knoepfe();if(!laeuft||document.hidden||!kamAn||!sehen.strom&&!sehen.weg)return;tot=sehen.lebt?0:tot+1;if(tot>=4){tot=0;kamera(true)}},500);
addEventListener('visibilitychange',()=>{if(!document.hidden&&laeuft){wachen();last=performance.now()}});
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer.files[0])laden(e.dataTransfer.files[0])});for(const n of['gesturestart','contextmenu'])addEventListener(n,e=>e.preventDefault());
$('datei').onchange=e=>{const f=e.target.files[0];e.target.value='';if(f)laden(f)};
$('tipp').hidden=eigen();mund.wahl=WAHL.some(([k])=>k===read('ausdruck'))?read('ausdruck'):'auto';
(async()=>{const d=await holen('datei');if(d?.blob)await laden(new File([d.blob],d.name),false);else if(!geladen&&!$('info').textContent)say('Wähle zuerst dein Modell aus. Es bleibt auf diesem Gerät.')})();
licht.uRandL.value=1;licht.uFeucht.value=1;     // nur auf Schwarz, also hier; die Brille lässt das Randlicht aus
self.app={licht,mimik,nachmachen,sehen,leben,mund,ueb,obj,camera,renderer,scene,laden,auge,ziel,blick,bild,get mass(){return mass},get laeuft(){return laeuft}};
