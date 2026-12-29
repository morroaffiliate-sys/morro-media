import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {Panel,PEACH,RED} from './panel.js';
import {Marker} from './marker.js';
import {merken,holen,plan,oeffnen} from './tresor.js';
import {Sprechen,WAHL} from './sprechen.js';
import {Leben,Handmaske,GELENKE,SPITZEN} from './leben.js';
import {Uebergang,BREITEN} from './uebergang.js';

const $=i=>document.getElementById(i),V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),Q=()=>new THREE.Quaternion(),M=()=>new THREE.Matrix4(),UP=V(0,1,0),ONE=V(1,1,1);
const say=(t,bad)=>{$('info').textContent=t;$('info').classList.toggle('bad',!!bad)};

// ---------- Szene
const renderer=new THREE.WebGLRenderer({canvas:$('bild'),antialias:true,alpha:true,powerPreference:'high-performance'});
renderer.setClearColor(0,0);renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local-floor');renderer.xr.setFoveation(.3);
// Schärfe im Raum: Bild größer anlegen, als das Display ist (1,0 wäre kleiner), und je nach Abstand und Tempo davon weniger nutzen
const VOLL=1.5;let fein=1,grenze=1,ruckelt=0,ruhe=0;renderer.xr.setFramebufferScaleFactor(VOLL);
function schaerfe(frame,dt){                          // nah volle Auflösung, weiter weg oder bei Rucklern weniger
  const v=frame?.getViewerPose?.(renderer.xr.getReferenceSpace())?.views;if(!v)return;const s=world.getMaxScaleOnAxis()/orig,d=V().setFromMatrixPosition(world).distanceTo(head.p)-.1*s,nah=d<.6*s;
  if(dt>.0175&&dt<.09){ruckelt+=dt;ruhe=0}else{ruckelt=Math.max(0,ruckelt-dt*.6);ruhe+=dt}
  if(ruckelt>.6){ruckelt=0;grenze=Math.max(.6,grenze-.08)}else if(ruhe>12&&grenze<1){ruhe=4;grenze=Math.min(1,grenze+.04)}
  const z=Math.min(grenze,nah?1:.8);if(Math.abs(z-fein)>.01){fein=z;renderer.xr.setFoveation(nah&&grenze>.85?0:.3)}for(const w of v)w.requestViewportScale?.(fein)}
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(28,1,.02,60);
scene.add(new THREE.HemisphereLight(0xffffff,0xb9a79d,1.6));const sun=new THREE.DirectionalLight(0xffffff,1.4);sun.position.set(1,2,2);scene.add(sun);
const obj=new THREE.Group();obj.matrixAutoUpdate=false;scene.add(obj);           // das, was man greift
let half=V(.12,.16,.13),orig=1,loaded=null;const mund=new Sprechen(),leben=new Leben(),ueb=leben.ueb=new Uebergang(),maske=new Handmaske(scene),film=$('film');mund.zusatz=leben.w;mund.neigung=leben.rot;

const ktx=new KTX2Loader().setTranscoderPath('lib/basis/').detectSupport(renderer);
const loader=new GLTFLoader().setKTX2Loader(ktx).setDRACOLoader(new DRACOLoader().setDecoderPath('lib/draco/')).setMeshoptDecoder(MeshoptDecoder);

// Mehrere Fassungen auf der Brille, zwischen denen man umschalten kann
let liste=[],laedt='';const kurz=n=>n.replace(/\.(glb|gltf)$/i,'').replace(/^(modell|avatar)[ _-]*/i,'').replace(/\s*\(\d+\)$/,'').replace(/_/g,' ').trim()||n;
function wahl(){const w=$('wahl');w.hidden=liste.length<2;w.replaceChildren(...liste.map(n=>{const b=document.createElement('button');b.textContent=kurz(n);b.setAttribute('aria-pressed',n===loaded);b.onclick=()=>wechseln(n);return b}))}
async function wechseln(n){if(laedt||n===loaded)return;laedt=n;try{const d=await holen('m:'+n);if(!d?.blob)throw new Error('Diese Fassung ist nicht mehr gespeichert. Wähle die Datei noch einmal aus.');await laden(new File([d.blob],n),false,!!session)}catch(e){session?flash(e.message,6000):say(e.message,true)}laedt=''}
async function ladenAlle(fs){fs=[...fs];if(fs.length>1){for(const n of liste)await merken('m:'+n,null);liste=[]}      // mehrere auf einmal: neuer Satz ersetzt den alten
  for(let i=1;i<fs.length;i++){const f=fs[i];if(!/\.gl(b|tf)$/i.test(f.name))continue;say(`Datei ${i+1} von ${fs.length} wird gespeichert …`);if(!await merken('m:'+f.name,{name:f.name,blob:new Blob([await f.arrayBuffer()])})){say('Auf der Brille ist nicht genug Platz für alle Dateien.',true);break}if(!liste.includes(f.name))liste.push(f.name)}if(fs.length>1&&!liste.includes(fs[0].name))liste.unshift(fs[0].name);if(fs[0])await laden(fs[0])}
async function laden(file,remember=true,bleib=false){
  if(!bleib)say('Wird geladen …');if(!bleib)$('start').disabled=true;
  try{
    if(/\.(fbx|obj|usdz|stl|blend|zip)$/i.test(file.name||''))throw new Error('Das ist keine GLB-Datei. Die App braucht eine Datei mit der Endung .glb.');
    const buf=await file.arrayBuffer(),magic=new Uint8Array(buf,0,4);
    if(String.fromCharCode(...magic)!=='glTF'&&!/\.gltf$/i.test(file.name||''))throw new Error('Das ist keine GLB-Datei. Die App braucht eine Datei mit der Endung .glb.');
    if(!renderer.extensions.has('WEBGL_compressed_texture_astc')&&new TextDecoder().decode(new Uint8Array(buf,0,Math.min(buf.byteLength,200000))).includes('image/ktx2'))throw new Error('Dieses Gerät kann die Datei nicht anzeigen. Sie läuft auf Quest, iPad und Macs mit Apple-Chip.');
    const g=await loader.parseAsync(buf,'');await zeigen(g.scene,bleib);loaded=file.name||'Objekt';
    $('name').textContent=loaded.replace(/\.(glb|gltf)$/i,'').replace(/_/g,' ');
    if(remember){const o=liste.findIndex(n=>kurz(n)===kurz(loaded));if(o>=0&&liste[o]!==loaded){merken('m:'+liste[o],null);liste.splice(o,1)}if(!liste.includes(loaded))liste.push(loaded);await merken('m:'+loaded,{name:loaded,blob:new Blob([buf])});await merken('liste',liste);await merken('datei',null)}
    store('zuletzt',loaded);wahl();
    $('schloss').hidden=true;say(xrOk===false?'Zum Starten diese Seite im Browser der Quest öffnen.':'');
  }catch(e){console.error(e);if(bleib)throw e;say(e.message||'Die Datei ließ sich nicht öffnen.',true)}
  $('start').disabled=!(loaded&&xrOk);
}
async function zeigen(s,bleib){
  // zu große Bilder verkleinern, sonst stürzt der Quest-Browser ab
  const tex=new Set;let lit=false;s.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;for(const m of[o.material].flat()){if(!m.isMeshBasicMaterial)lit=true;for(const k in m)if(m[k]?.isTexture)tex.add(m[k])}});
  for(const t of tex){t.anisotropy=8;const i=t.image;if(!t.isCompressedTexture&&i?.width>4096){const f=4096/Math.max(i.width,i.height);t.image=await createImageBitmap(i,{resizeWidth:Math.round(i.width*f),resizeHeight:Math.round(i.height*f),resizeQuality:'high'});i.close?.();t.needsUpdate=true}}
  if(lit&&!scene.environment){const p=new THREE.PMREMGenerator(renderer);scene.environment=p.fromScene(new RoomEnvironment(),.04).texture;p.dispose()}
  for(const c of obj.children.slice()){obj.remove(c);c.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(const m of[o.material].flat()){for(const k in m)m[k]?.isTexture&&m[k].dispose();m.dispose()}}})}
  s.traverse(o=>{if(o.isMesh){const g=o.geometry,m=g.morphAttributes;g.morphAttributes={};g.computeBoundingBox();g.computeBoundingSphere();g.morphAttributes=m}});
  const b=new THREE.Box3().setFromObject(s),c=b.getCenter(V());half=b.getSize(V()).multiplyScalar(.5);const big=Math.max(half.x,half.y,half.z)*2||1;
  orig=big>2.5||big<.04?.35/big:1;s.position.sub(c);obj.add(s);mund.modell(s,half);leben.modell(s,half);ueb.modell(s,renderer,orig);mund.wach=leben.kannBlick;$('sprechen').hidden=!mund.kann;knoepfe();if(!bleib)world.compose(V(),Q(),ONE.clone().multiplyScalar(orig));
}

// ---------- Zustand im Raum
const world=M();                    // Lage des Modells im Raum
let session=null,space=null,mode='raum',local=M(),last=0,hadParent=false,firstFrame=false,panelOpen=true,measuring=false,hint='',hintTill=0;
const marker=new Marker($('video')),panel=new Panel();scene.add(panel.mesh);
const puck=new Panel(.17);puck.mesh.renderOrder=51;scene.add(puck.mesh);
const outline=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints([V(-1,-1),V(1,-1),V(1,1),V(-1,1)]),new THREE.LineBasicMaterial({color:RED}));outline.matrixAutoUpdate=false;outline.visible=false;outline.frustumCulled=false;scene.add(outline);
// Leinwand für ein eigenes Video, steht neben dem Modell
const leinwand=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({toneMapped:false}));leinwand.visible=false;scene.add(leinwand);
function filmZeigen(){
  if(!leinwand.material.map){const t=new THREE.VideoTexture(film);t.colorSpace=THREE.SRGBColorSpace;leinwand.material.map=t;leinwand.material.needsUpdate=true}
  const p=V().setFromMatrixPosition(world),d=p.clone().sub(head.p);d.y=0;d.normalize();const r=V(-d.z,0,d.x),b=.62,h=b*(film.videoHeight||9)/(film.videoWidth||16);leinwand.scale.set(b,h,1);leinwand.position.copy(p).addScaledVector(r,half.x*world.getMaxScaleOnAxis()+b/2+.06);leinwand.lookAt(head.p.x,leinwand.position.y,head.p.z)}
const hands=new Map();              // Eingabequelle -> Zustand
const head={p:V(0,1.6,0),q:Q(),m:M()};
const flash=(t,ms=4200)=>{hint=t;hintTill=performance.now()+ms};
const store=(k,v)=>{try{localStorage.setItem('morro-design/'+k,JSON.stringify(v))}catch{}},read=k=>{try{return JSON.parse(localStorage.getItem('morro-design/'+k))}catch{return null}};

function input(src){let h=hands.get(src);if(!h){h={src,ray:{o:V(),d:V(0,0,-1)},F:M(),p:V(),q:Q(),ok:false,grab:null,line:null,down:false};
  h.line=new THREE.Mesh(new THREE.CylinderGeometry(.0012,.0012,1,6).translate(0,.5,0).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:PEACH,transparent:true,opacity:.75,depthTest:false}));h.line.renderOrder=60;h.line.frustumCulled=false;
  h.dot=new THREE.Mesh(new THREE.SphereGeometry(.007,12,8),new THREE.MeshBasicMaterial({color:RED,depthTest:false}));h.dot.renderOrder=61;h.dot.frustumCulled=false;h.line.visible=h.dot.visible=false;scene.add(h.line,h.dot);hands.set(src,h)}return h}
function dropInput(src){const h=hands.get(src);if(!h)return;endGrab(h);scene.remove(h.line,h.dot);hands.delete(src)}
const lockedSide=()=>mode==='links'?'left':mode==='rechts'?'right':null;
const locked=h=>h.src.handedness===lockedSide()&&!h.src.hand;

// ---------- Festhängen
let gelenke=[];let tracked=[];                     // alle verfolgten Quellen dieser Bildwiederholung, auch abgelegte Controller
function parentMatrix(){
  if(mode==='raum')return anchorM||M();
  if(mode==='marker')return marker.pose?M().fromArray(marker.pose):null;
  const side=lockedSide(),t=tracked.find(t=>t.side===side&&!t.hand);return t?t.m.clone():null;
}
const rigid=m=>{const p=V(),q=Q(),s=V();m.decompose(p,q,s);return M().compose(p,q,ONE)};
function bind(){const p=parentMatrix();if(p){local.copy(p).invert().multiply(world);if(mode==='marker'&&marker.pose)store('versatz',local.toArray());if(mode==='links'||mode==='rechts')store('versatzC',local.toArray())}}
async function setMode(m){
  if(m==='marker'){
    mode='marker';panelNote='';hadParent=false;
    if(!marker.running){flash('Kamera startet …',9000);const ok=await marker.start();if(!ok){mode='raum';bind();flash('Die Kamera ist gesperrt. Erlaube sie auf der Startseite mit „Kamera freigeben“.',9000);return}hintTill=0}
    measuring=marker.phase==='misst';return;
  }
  if(marker.running)marker.stop();measuring=false;
  if(m!=='raum'&&!tracked.some(t=>t.side===(m==='links'?'left':'right')&&!t.hand)){flash(`Der ${m==='links'?'linke':'rechte'} Controller ist nicht zu sehen. Nimm ihn kurz in die Hand.`,6000);return}
  mode=m;hadParent=true;hintTill=0;if(m==='raum'){dropAnchor();setAnchor()}bind();
  if(m!=='raum')flash('Das Modell hängt jetzt am Controller. Befestige den Controller am Objekt, seine Tasten sind solange aus.',8000);
}
let panelNote='';

// Anker: hält das Modell im Raum fest, auch beim nächsten Start
let anchor=null,anchorM=null,wantAnchor=false;
function setAnchor(){wantAnchor=true}
function dropAnchor(){try{anchor?.delete?.()}catch{}anchor=null;anchorM=null}
function anchorFrame(frame){
  if(wantAnchor&&mode==='raum'&&!grabbing()){
    wantAnchor=false;const p=V(),q=Q(),s=V();world.decompose(p,q,s);
    if(frame.createAnchor)try{frame.createAnchor(new XRRigidTransform({x:p.x,y:p.y,z:p.z},{x:q.x,y:q.y,z:q.z,w:q.w}),space).then(a=>{
      if(mode!=='raum'||grabbing()){a.delete?.();return}const old=read('anker');dropAnchor();anchor=a;anchorNew=true;
      a.requestPersistentHandle?.().then(id=>{store('anker',{id,s:s.x});if(old?.id)session?.deletePersistentAnchor?.(old.id).catch(()=>{})}).catch(()=>{});
    }).catch(()=>{})}catch{}
  }
  if(anchor&&mode==='raum'){const p=frame.getPose(anchor.anchorSpace,space);if(p){anchorM=M().fromArray(p.transform.matrix);if(anchorNew){anchorNew=false;local.copy(anchorM).invert().multiply(world)}}}
}
let anchorNew=false;

// ---------- Greifen
const grabbing=()=>[...hands.values()].some(h=>h.grab);
function rayBox(o,d){const inv=world.clone().invert(),a=o.clone().applyMatrix4(inv),b=o.clone().add(d).applyMatrix4(inv).sub(a),bx=new THREE.Box3(half.clone().multiplyScalar(-1.06),half.clone().multiplyScalar(1.06));
  if(bx.containsPoint(a))return 0;const p=new THREE.Ray(a,b.clone().normalize()).intersectBox(bx,V());return p?p.applyMatrix4(world).distanceTo(o):null}
function near(h){const a=h.p.clone().applyMatrix4(world.clone().invert()),s=world.getMaxScaleOnAxis();return Math.max(Math.abs(a.x)-half.x,Math.abs(a.y)-half.y,Math.abs(a.z)-half.z)*s<.09}
let two=null;
function startGrab(h){
  if(h.grab)return;const p=V(),q=Q(),s=V();world.decompose(p,q,s);
  h.grab={rel:h.F.clone().invert().multiply(world),far:h.src.hand?Math.max(1,p.distanceTo(h.p)/.45):0,h0:h.p.clone(),hq:h.q.clone(),p,q,s};two=null;
  buzz(h.src,.5,30);
}
function endGrab(h){if(!h.grab)return;h.grab=null;two=null;const r=[...hands.values()].find(x=>x.grab);if(r){r.grab=null;startGrab(r)}else{bind();if(mode==='raum'){dropAnchor();bind();setAnchor()}}}
function buzz(src,a,ms){try{src.gamepad?.hapticActuators?.[0]?.pulse?.(a,ms)}catch{}}
function moveGrab(dt){
  const g=[...hands.values()].filter(h=>h.grab&&h.ok);if(!g.length)return;
  if(g.length>1){
    const[a,b]=g,mid=a.p.clone().add(b.p).multiplyScalar(.5),v=b.p.clone().sub(a.p);
    if(!two){const p=V(),q=Q(),s=V();world.decompose(p,q,s);two={mid,v,p,q,s:s.x};return}
    const k=THREE.MathUtils.clamp(v.length()/Math.max(.02,two.v.length()),.05,20),r=Q().setFromUnitVectors(two.v.clone().normalize(),v.clone().normalize()),s=THREE.MathUtils.clamp(two.s*k,orig*.03,orig*40);
    world.compose(mid.clone().add(two.p.clone().sub(two.mid).applyQuaternion(r).multiplyScalar(s/two.s)),r.multiply(two.q),ONE.clone().multiplyScalar(s));return;
  }
  const h=g[0],G=h.grab,gp=h.src.gamepad,ax=h.src.hand?[]:gp?.axes||[],sx=dead(ax[2]),sy=dead(ax[3]);
  if(h.src.hand){const dq=h.q.clone().multiply(G.hq.clone().invert());world.compose(G.p.clone().add(h.p.clone().sub(G.h0).multiplyScalar(G.far)),dq.multiply(G.q),G.s);return}
  if(sx||sy){                       // Stick beim Greifen: drehen und heranholen
    const p=V(),q=Q(),s=V();M().multiplyMatrices(h.F,G.rel).decompose(p,q,s);const d=p.clone().sub(h.p),l=d.length();
    if(sy)p.copy(h.p).add(d.multiplyScalar(Math.max(.05,l*(1-sy*dt*1.4))/Math.max(l,1e-4)));if(sx)q.premultiply(Q().setFromAxisAngle(UP,sx*dt*2.2));
    G.rel.copy(h.F).invert().multiply(M().compose(p,q,s));
  }
  world.multiplyMatrices(h.F,G.rel);
}
const dead=v=>Math.abs(v||0)<.18?0:v;

// ---------- Knöpfe
function scaleBy(f,abs){const p=V(),q=Q(),s=V();world.decompose(p,q,s);world.compose(p,q,ONE.clone().multiplyScalar(THREE.MathUtils.clamp(abs?abs:s.x*f,orig*.03,orig*40)));bind();if(mode==='raum')setAnchor()}
function inFront(dist=.8){const f=V(0,0,-1).applyQuaternion(head.q);f.y=0;f.normalize();return{p:head.p.clone().addScaledVector(f,dist),yaw:Math.atan2(-f.x,-f.z)}}
function toMe(){const s=world.getMaxScaleOnAxis()||orig,a=inFront(Math.max(.7,half.length()*s*1.8));a.p.y=head.p.y-.08;world.compose(a.p,Q().setFromAxisAngle(UP,a.yaw),ONE.clone().multiplyScalar(s));if(mode!=='raum'){if(marker.running)marker.stop();measuring=false;mode='raum'}dropAnchor();bind();setAnchor()}
function upright(){const p=V(),q=Q(),s=V();world.decompose(p,q,s);const f=V(0,0,1).applyQuaternion(q);f.y=0;if(f.lengthSq()<1e-4)f.set(0,0,1);f.normalize();world.compose(p,Q().setFromAxisAngle(UP,Math.atan2(f.x,f.z)),s);bind();if(mode==='raum')setAnchor()}
function aboveMarker(){            // erster Platz: aufrecht über dem Marker, Vorderseite nach vorn
  const p=V(),q=Q(),s=V(),m=M().fromArray(marker.pose);m.decompose(p,q,s);const k=world.getMaxScaleOnAxis()||orig,n=V(0,0,1).applyQuaternion(q),u=V(0,1,0).applyQuaternion(q);
  let f=n.clone();if(Math.abs(n.y)>.8)f=u.clone().multiplyScalar(-Math.sign(n.y)||1);f.y=0;f.normalize();
  world.compose(p.clone().add(V(0,.13+half.y*k,0)),Q().setFromAxisAngle(UP,Math.atan2(f.x,f.z)),ONE.clone().multiplyScalar(k));
}
const uebSetzen=o=>{ueb.setzen(o);store('uebergang',ueb.z)};
const act={
  raum:()=>setMode('raum'),marker:()=>setMode('marker'),links:()=>setMode('links'),rechts:()=>setMode('rechts'),
  kleiner:()=>scaleBy(1/1.1),groesser:()=>scaleBy(1.1),original:()=>scaleBy(1,orig),holen:toMe,gerade:upright,
  messen:()=>{marker.recalibrate();measuring=true;hadParent=false},abbruch:()=>setMode('raum'),neuplatz:()=>{if(marker.pose){aboveMarker();bind()}},
  stumm:()=>{mund.aus();store('sprechen','aus');knoepfe()},mikro:async()=>{if(await mund.mikro())store('sprechen','mikro');else flash(mund.fehler,7000);knoepfe()},
  datei:async()=>{if(mund.modus==='datei'||mund.modus==='film')mund.aus();else if(film.src){if(session)filmZeigen();if(!await mund.film(film))flash(mund.fehler,6000)}else if(!mund.puffer&&!mund.blob)flash('Wähle zuerst auf der Startseite ein Video oder eine Tonaufnahme aus.',6000);else await mund.abspielen();knoepfe()},
  blick:()=>{leben.blickAn=!leben.blickAn;store('blick',leben.blickAn);mund.wach=leben.kannBlick&&leben.blickAn},fuehlen:()=>{leben.fuehlAn=!leben.fuehlAn;store('fuehlen',leben.fuehlAn)},
  uebAus:()=>uebSetzen({an:false}),uebAn:()=>uebSetzen({an:true}),uebBreit:()=>uebSetzen({breite:(ueb.z.breite+1)%BREITEN.length}),dunkler:()=>uebSetzen({hell:Math.max(-8,ueb.z.hell-1)}),heller:()=>uebSetzen({hell:Math.min(8,ueb.z.hell+1)}),kuehler:()=>uebSetzen({warm:Math.max(-8,ueb.z.warm-1)}),waermer:()=>uebSetzen({warm:Math.min(8,ueb.z.warm+1)}),
  zu:()=>{panelOpen=false;placePuck(true)},auf:()=>{panelOpen=true;placePanel()},ende:()=>session?.end()};
for(const[k]of WAHL)act['wahl_'+k]=()=>{mund.wahl=k;store('ausdruck',k);knoepfe()};
function view(){
  const now=performance.now(),h=now<hintTill?hint:'';
  if(mode==='marker'&&(marker.phase==='misst'||marker.phase==='rechnet')){
    return{title:'Kamera einmessen',note:h||(marker.phase==='rechnet'?'Einen Moment, ich rechne …':marker.visible(now)?'Lass das Objekt still stehen. Geh langsam links und rechts um den Marker herum, mal näher, mal weiter weg.':'Schau den Marker an. Er muss ganz im Bild sein, am besten aus 1 Meter Abstand.'),bar:marker.phase==='rechnet'?1:marker.progress,rows:[{items:[{id:'abbruch',label:'Abbrechen'}]}]};
  }
  const pct=Math.round(world.getMaxScaleOnAxis()/orig*100),on=mode==='marker'?marker.visible(now):mode==='raum'||tracked.some(t=>t.side===lockedSide()&&!t.hand);
  const title={raum:'Modell steht im Raum',marker:on?'Hängt am Marker':'Marker nicht zu sehen',links:'Hängt am linken Controller',rechts:'Hängt am rechten Controller'}[mode];
  const note=h||{raum:'Greif es mit der Grifftaste oder mit zwei Fingern. Mit beiden Händen wird es größer und kleiner.',marker:marker.error||(on?'Greif das Modell und setz es genau an die richtige Stelle. Danach bewegt es sich mit.':'Das Modell bleibt stehen, bis die Brille den Marker wieder sieht.'),
    links:'Setz das Modell mit der anderen Hand an die richtige Stelle.',rechts:'Setz das Modell mit der anderen Hand an die richtige Stelle.'}[mode];
  const b=(id,label,o)=>({id,label,...o}),rows=[{head:'Festhängen'},{items:[b('raum','Im Raum',{on:mode==='raum'}),b('marker','Am Marker',{on:mode==='marker'})]},{items:[b('links','Controller links',{on:mode==='links',size:38}),b('rechts','Controller rechts',{on:mode==='rechts',size:38})]},
    {head:'Größe'},{items:[b('kleiner','–',{size:64,w:.6}),b('x',pct+' %',{plain:true,size:50}),b('groesser','+',{size:60,w:.6}),b('original','Normal',{w:1.1})]},{h:20,items:[]},{items:[b('holen','Zu mir holen'),b('gerade','Gerade stellen')]}];
  const uz=ueb.z,vz=n=>n>0?'+'+n:n<0?'–'+-n:'0';rows.push({head:!uz.an?'Übergang nach unten':ueb.auto?'Übergang: Farbe kommt von der Kamera':`Übergang: Helligkeit ${vz(uz.hell)}, Wärme ${vz(uz.warm)}`},{items:[b('uebAus','Aus',{on:!uz.an,w:.7}),b('uebAn','Weich',{on:uz.an}),...(uz.an?[b('uebBreit',`Breite ${(BREITEN[uz.breite]*100).toFixed(1).replace('.',',')} cm`,{size:36,w:1.3})]:[])]});
  if(uz.an)rows.push({items:[b('dunkler','Dunkler',{size:36}),b('heller','Heller',{size:36}),b('kuehler','Kühler',{size:36}),b('waermer','Wärmer',{size:36})]});
  if(mund.kann){const w=WAHL.map(([k,n])=>b('wahl_'+k,n,{on:mund.wahl===k,size:36}));rows.push({head:'Ausdruck'},{items:w.slice(0,3)},{items:w.slice(3)})}
  if(mode==='marker')rows.push({items:[b('neuplatz','Über den Marker',{size:38}),b('messen','Neu einmessen',{size:38})]});
  const spielt=mund.modus==='datei'||mund.modus==='film';
  if(mund.kann)rows.splice(3,0,{head:mund.modus==='mikro'||mund.modus==='tab'?({nichts:'Sprechen: hört nichts, mach es lauter',Sprache:'Sprechen: hört Sprache','Geräusche':'Sprechen: hört nur Geräusche'})[mund.hoert()]:'Sprechen'},{items:[b('stumm','Aus',{on:mund.modus==='aus',w:.7}),mund.modus==='tab'?b('tab','Anderer Tab',{on:true,w:1.1,size:38}):b('mikro','Mikrofon',{on:mund.modus==='mikro',w:1.1}),b('datei',spielt?'Stoppen':film.src?'Video':'Aufnahme',{on:spielt,w:1.1})]});
  rows.splice(mund.kann?5:3,0,{head:'Reaktionen'},{items:[...(leben.kannBlick?[b('blick','Blickkontakt',{on:leben.blickAn})]:[]),b('fuehlen','Berührung',{on:leben.fuehlAn})]});
  if(liste.length>1){const z=liste.slice(0,6),r=[{head:laedt?kurz(laedt)+' wird geladen …':'Design'}];for(let i=0;i<z.length;i+=z.length===4?2:3)r.push({items:z.slice(i,i+(z.length===4?2:3)).map((n,k)=>b('m'+(i+k),kurz(n).slice(0,16),{on:n===(laedt||loaded),size:38}))});rows.splice(mund.kann?7:5,0,...r)}
  rows.push({items:[b('zu','Menü zuklappen'),b('ende','Beenden',{red:true})]});return{title,note,rows};
}
function placePanel(){const a=inFront(.72),r=V(1,0,0).applyQuaternion(Q().setFromAxisAngle(UP,a.yaw));panel.mesh.position.copy(a.p).addScaledVector(r,-.34);panel.mesh.position.y=head.p.y-.16;faceMe(panel.mesh)}
function placePuck(now){const a=inFront(.6);const t=a.p.clone();t.y=head.p.y-.36;if(now||puck.mesh.position.distanceTo(t)>.55)puck.target=t;if(now)puck.mesh.position.copy(t)}
const faceMe=m=>{m.lookAt(head.p);m.updateMatrixWorld()};
let clicked=0;
function click(id,h){if(performance.now()-clicked<180)return;clicked=performance.now();buzz(h.src,.7,25);/^m\d$/.test(id)?wechseln(liste[+id[1]]):act[id]?.()}

// ---------- jede Bildwiederholung
const tmp=M();
function readInputs(frame,dt){
  tracked=[];gelenke=[];const live=new Set,srcs=[...session.inputSources],extra=session.trackedSources?[...session.trackedSources]:[];
  for(const s of[...srcs,...extra]){if(s.gripSpace){const p=frame.getPose(s.gripSpace,space);if(p)tracked.push({side:s.handedness,hand:!!s.hand,m:M().fromArray(p.transform.matrix)})}}
  for(const s of srcs){
    if(s.targetRayMode!=='tracked-pointer'&&!s.hand&&s.targetRayMode!=='gaze'&&s.targetRayMode!=='transient-pointer')continue;live.add(s);const h=input(s);
    const r=frame.getPose(s.targetRaySpace,space),g=s.gripSpace&&frame.getPose(s.gripSpace,space);h.ok=!!r&&(!!g||!s.gripSpace);if(!h.ok){h.line.visible=h.dot.visible=false;continue}
    tmp.fromArray(r.transform.matrix);const o=V().setFromMatrixPosition(tmp),d=V(0,0,-1).transformDirection(tmp);
    const G=M().fromArray((g||r).transform.matrix),p=V(),q=Q(),sc=V();G.decompose(p,q,sc);
    h.finger=null;if(s.hand){const J=GELENKE.map(n=>{const j=s.hand.get?.(n),q=j&&frame.getJointPose?.(j,space);return q?{p:V(q.transform.position.x,q.transform.position.y,q.transform.position.z),r:q.radius||.008}:null});if(J[9]){gelenke.push(J);h.finger=J}}
    if(s.hand){                     // Hände zittern etwas: glätten und den Punkt zwischen Daumen und Zeigefinger nehmen
      const a=s.hand.get?.('thumb-tip'),b=s.hand.get?.('index-finger-tip'),pa=a&&frame.getJointPose?.(a,space),pb=b&&frame.getJointPose?.(b,space);
      if(pa&&pb)p.set((pa.transform.position.x+pb.transform.position.x)/2,(pa.transform.position.y+pb.transform.position.y)/2,(pa.transform.position.z+pb.transform.position.z)/2);
      const k=h.seen?1-Math.exp(-dt*22):1;h.p.lerp(p,k);h.q.slerp(q,k);h.ray.o.lerp(o,k);h.ray.d.lerp(d,k).normalize();
    }else{h.p.copy(p);h.q.copy(q);h.ray.o.copy(o);h.ray.d.copy(d)}
    h.seen=true;h.F.compose(h.p,h.q,ONE);
  }
  for(const s of[...hands.keys()])if(!live.has(s))dropInput(s);
}
let hover=null;
function pointers(){
  panel.hot=null;puck.hot=null;
  for(const h of hands.values()){
    if(!h.ok||locked(h)){h.line.visible=h.dot.visible=false;h.over=null;continue}
    const a=panel.hit(h.ray.o,h.ray.d),b=puck.hit(h.ray.o,h.ray.d),t=h.grab?null:a||b;h.over=t?{id:t.id,panel:!!a}:null;
    if(t?.id)(a?panel:puck).hot=t.id;
    const len=t?t.t:h.grab?null:rayBox(h.ray.o,h.ray.d);h.on=!t&&len!=null;
    h.line.visible=!h.grab&&(t||len!=null&&len>(h.src.hand?.3:.12));if(h.line.visible){h.line.position.copy(h.ray.o);h.line.quaternion.setFromUnitVectors(V(0,0,-1),h.ray.d);h.line.scale.set(1,1,len)}
    h.dot.visible=!!t;if(t)h.dot.position.copy(t.point);
    const btn=h.src.gamepad?.buttons,ax=!!btn?.[4]?.pressed;if(ax&&!h.ax){panelOpen?act.zu():act.auf()}h.ax=ax;     // A oder X klappt das Menü auf und zu
  }
}
function down(src,kind){
  const h=hands.get(src);if(!h||!h.ok||locked(h))return;pointers();
  if(h.over&&kind==='select'){if(h.over.id)click(h.over.id,h);return}
  if(measuring)return;
  if(kind==='squeeze'&&!src.hand||h.on||near(h)){h.kind=kind;startGrab(h)}
}
// Fingerspitzen und Controllerspitzen, die das Modell berühren können
function tasten(){const r=[];let n=0;for(const h of hands.values()){n++;if(!h.ok||h.grab||locked(h))continue;const id=h.src.handedness+(h.src.hand?'h':'c');
  if(h.finger)for(const i of SPITZEN){const j=h.finger[i];if(j)r.push({id:id+i,p:j.p,b:h.finger[i-2]?.p,r:Math.min(j.r,.009)})}else if(!h.src.hand)r.push({id,p:h.ray.o,b:h.ray.o.clone().addScaledVector(h.ray.d,-.06),r:.011,puls:(a,ms)=>buzz(h.src,a,ms)})}return r}
const up=(src,kind)=>{const h=hands.get(src);if(h?.grab&&h.kind===kind)endGrab(h)};
let slow=0;
renderer.setAnimationLoop((time,frame)=>{
  const dt=Math.min(.1,(time-last)/1000||.011);last=time;if(session&&frame)try{schaerfe(frame,dt)}catch{}
  if(!frame||!session){flat(time);return}
  const vp=frame.getViewerPose(space);
  if(vp){head.m.fromArray(vp.transform.matrix);head.p.setFromMatrixPosition(head.m);head.q.setFromRotationMatrix(head.m)}
  if(firstFrame&&vp){firstFrame=false;const s=read('anker');toMe();if(s?.id&&session.restorePersistentAnchor){wantAnchor=false;session.restorePersistentAnchor(s.id).then(a=>{anchor=a;anchorNew=false;anchorM=null;local.compose(V(),Q(),ONE.clone().multiplyScalar(s.s||orig))}).catch(()=>setAnchor())}placePanel()}
  readInputs(frame,dt);if(marker.running)marker.frame(time,vp&&!vp.emulatedPosition?vp.transform.matrix:null,dt);
  anchorFrame(frame);pointers();
  if(grabbing())moveGrab(dt);
  else{
    const p=parentMatrix();
    if(p){
      if(mode==='marker'&&!hadParent){hadParent=true;measuring=false;const s=read('versatz');if(s?.length===16)local.fromArray(s);else{aboveMarker();bind()}}
      if(!(mode==='raum'&&!anchorM))world.multiplyMatrices(p,local);
    }
    for(const h of hands.values())if(h.ok&&!locked(h)&&!h.src.hand&&!h.over){const a=h.src.gamepad?.axes||[],x=dead(a[2]),y=dead(a[3]);
      if(x||y){const p=V(),q=Q(),s=V();world.decompose(p,q,s);q.premultiply(Q().setFromAxisAngle(UP,x*dt*1.8));world.compose(p,q,s.multiplyScalar(Math.exp(-y*dt*.9)));h.stick=true;const P=parentMatrix();if(P)local.copy(P).invert().multiply(world)}else if(h.stick){h.stick=false;bind();if(mode==='raum'){dropAnchor();bind();setAnchor()}}}
  }
  leinwand.visible=mund.modus==='film';obj.matrix.copy(world);obj.matrixWorldNeedsUpdate=true;leben.frame(dt,tasten(),head.p,world.getMaxScaleOnAxis(),grabbing());ueb.frame(dt,marker,!grabbing()&&marker.visible(performance.now()));mund.zusatz=leben.w;mund.frame(dt);maske.zeig(gelenke);if(mund.modus==='datei'||mund.modus==='film')mund.ort(mund.modus==='film'?leinwand.position:V().setFromMatrixPosition(world),head.p,head.q);
  // Markerrahmen zeigen, solange das Menü offen ist
  outline.visible=mode==='marker'&&!!marker.pose&&panelOpen&&marker.visible(performance.now());if(outline.visible)outline.matrix.fromArray(marker.pose).scale(V(.09,.09,1));
  const showPanel=panelOpen||measuring;panel.mesh.visible=showPanel;puck.mesh.visible=!showPanel;
  if(showPanel){const d=V().copy(panel.mesh.position).sub(head.p),f=V(0,0,-1).applyQuaternion(head.q);
    if(d.length()>1.7||measuring&&d.normalize().dot(f)<.45){const a=inFront(.72);panel.mesh.position.lerp(V(a.p.x,head.p.y-.3,a.p.z),1-Math.exp(-dt*3))}faceMe(panel.mesh);if((slow+=dt)>.08){slow=0}panel.draw(view())}
  else{placePuck();if(puck.target)puck.mesh.position.lerp(puck.target,1-Math.exp(-dt*3));faceMe(puck.mesh);puck.draw({title:'',rows:[{h:150,items:[{id:'auf',label:'Menü öffnen',size:84}]}]})}
  renderer.render(scene,camera);
});

// ---------- flache Startseite
let turn=0,flatT=0;
function flat(t){
  const c=$('bild'),w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const r=Math.min(2,devicePixelRatio||1);
  if(c.width!==Math.round(w*r)||c.height!==Math.round(h*r)){renderer.setPixelRatio(r);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  panel.mesh.visible=puck.mesh.visible=outline.visible=false;obj.visible=!!loaded;
  const fd=Math.min(.1,(t-flatT)/1000||.016);flatT=t;maske.zeig([]);const tipp=stups&&t-stups.t<420?[{id:'maus',p:stups.p.clone().addScaledVector(stups.n,.03-.042*Math.sin(Math.min(1,(t-stups.t)/420)*Math.PI)),r:.009}]:[];leben.frame(fd,tipp,zeiger||camera.position,orig);mund.zusatz=leben.w;mund.frame(fd);leinwand.visible=false;if(mund.modus==='datei'||mund.modus==='film')mund.ort(V(0,0,-.8),V(),Q());if(drag==null&&mund.modus==='aus')turn+=reduced?0:.0035;else if(mund.modus!=='aus')turn*=.96;const s=world.getMaxScaleOnAxis()||1,R=half.length()*orig;
  obj.matrix.compose(V(),Q().setFromAxisAngle(UP,Math.sin(turn)*.75+yaw),ONE.clone().multiplyScalar(orig));obj.matrixWorldNeedsUpdate=true;
  camera.position.set(0,R*.05,R/Math.sin(THREE.MathUtils.degToRad(14))/Math.min(1,camera.aspect*1.15));camera.lookAt(0,0,0);renderer.render(scene,camera);
}
let drag=null,yaw=0,stups=null,zeiger=null,weg=0;const strahl=new THREE.Raycaster();
const aufBild=e=>{const r=$('bild').getBoundingClientRect();strahl.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2),camera)};
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
$('bild').onpointerdown=e=>{drag=e.clientX;weg=0;$('bild').setPointerCapture(e.pointerId)};$('bild').onpointermove=e=>{aufBild(e);zeiger=e.pointerType==='mouse'?strahl.ray.at(camera.position.length()*.55,V()):null;if(drag!=null){weg+=Math.abs(e.clientX-drag);yaw+=(e.clientX-drag)*.01;drag=e.clientX}};$('bild').onpointerup=e=>{drag=null;if(weg<6){aufBild(e);const t=strahl.intersectObject(obj,true).find(t=>t.object.visible&&t.face);if(t)stups={p:t.point,n:strahl.ray.direction.clone().negate(),t:flatT}}};$('bild').onpointercancel=()=>drag=null;$('bild').onpointerleave=()=>zeiger=null;

let xrOk=null;
async function start(){
  $('start').disabled=true;say('');if(mund.kann)mund.wecken().catch(()=>{});
  try{
    const s=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['local-floor'],optionalFeatures:['hand-tracking','anchors','layers']});
    session=s;s.addEventListener('end',()=>{session=null;space=null;marker.stop();measuring=false;for(const k of[...hands.keys()])dropInput(k);anchor=null;anchorM=null;mode='raum';$('start').disabled=false;renderer.setPixelRatio(1);$('bild').width=1;kamera()});
    for(const k of['select','squeeze']){s.addEventListener(k+'start',e=>down(e.inputSource,k));s.addEventListener(k+'end',e=>up(e.inputSource,k))}
    firstFrame=true;panelOpen=true;mode='raum';obj.visible=true;if(mund.kann&&mund.modus==='aus'&&read('sprechen')==='mikro')darfMikro().then(ok=>ok&&act.mikro());
    await renderer.xr.setSession(s);fein=0;grenze=1;ruckelt=ruhe=0;
    space=renderer.xr.getReferenceSpace();space.addEventListener?.('reset',()=>marker.reset());
    if(s.supportedFrameRates?.includes?.(72)||[...(s.supportedFrameRates||[])].includes(72))s.updateTargetFrameRate?.(72).catch(()=>{});
  }catch(e){console.error(e);say(e.name==='NotAllowedError'?'Die Brille hat den Start abgelehnt. Tippe noch einmal auf den Knopf.':'Der Raummodus ließ sich nicht starten: '+e.message,true);$('start').disabled=false}
}
async function kamera(){let st='prompt';try{st=(await navigator.permissions.query({name:'camera'})).state}catch{}$('kamera').hidden=st==='granted';$('kamok').hidden=st!=='granted'}
$('kamera').onclick=async()=>{try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}});s.getTracks().forEach(t=>t.stop());$('kamera').hidden=true;$('kamok').hidden=false}catch(e){say('Die Kamera wurde nicht freigegeben. Das geht in den Einstellungen des Quest-Browsers unter „Berechtigungen“.',true)}};
$('start').onclick=start;
// Sprechen auf der Startseite ausprobieren
async function darfMikro(){try{return(await navigator.permissions.query({name:'microphone'})).state==='granted'}catch{return false}}
function knoepfe(){const spielt=mund.modus==='datei'||mund.modus==='film',name=film.src?film.dataset.name:mund.name;$('mikro').textContent=mund.modus==='mikro'?'Mikrofon ausschalten':'Mikrofon einschalten und mitsprechen lassen';
  $('tab').hidden=!Sprechen.tabGeht;$('tab').textContent=mund.modus==='tab'?'Ton vom anderen Tab trennen':'Ton direkt aus einem anderen Tab nehmen';$('film').hidden=!film.src;
  $('spiel').hidden=!name;$('spiel').textContent=spielt?'Stoppen':'Abspielen: '+name}
const lausch=()=>{const m=mund.modus;$('sinfo').textContent=m==='mikro'||m==='tab'?({nichts:'Ich höre gerade nichts. Mach das Video lauter oder sprich.',Sprache:'Ich höre Sprache.','Geräusche':'Ich höre etwas, aber keine Sprache.'})[mund.hoert()]+' Der Ton bleibt auf diesem Gerät und wird nicht gespeichert.':''};let zuletzt='';setInterval(()=>{if(session)return;lausch();if(zuletzt!==mund.modus){zuletzt=mund.modus;knoepfe()}},400);
$('mikro').onclick=async()=>{if(mund.modus==='mikro')act.stumm();else{await act.mikro();say(mund.fehler||'',!!mund.fehler)}};
$('tab').onclick=async()=>{if(mund.modus==='tab')mund.aus();else{await mund.tab();say(mund.fehler||'',!!mund.fehler)}knoepfe()};
$('spiel').onclick=()=>act.datei();
function filmLaden(blob,name){if(film.src){mund.aus();URL.revokeObjectURL(film.src)}film.src=URL.createObjectURL(blob);film.dataset.name=name;film.load()}
$('ton').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const name=f.name.replace(/\.[^.]+$/,'');try{say('');
  if(f.type.startsWith('video')||/\.(mp4|m4v|mov|webm)$/i.test(f.name)){filmLaden(f,name);merken('film',{name:f.name,blob:f}).catch(()=>{});merken('ton',null).catch(()=>{});await act.datei();if(mund.fehler)say(mund.fehler,true)}
  else{mund.aus();film.removeAttribute('src');await mund.laden(f,name);merken('ton',{name:f.name,blob:f}).catch(()=>{});merken('film',null).catch(()=>{});await mund.abspielen()}}catch(x){say(x.message,true)}knoepfe()};
$('datei').onchange=e=>{const f=[...e.target.files];e.target.value='';if(f.length)ladenAlle(f)};
// Tab gewechselt, zum Beispiel zum Video: Mikrofon danach von selbst wieder an
let pause=false;addEventListener('visibilitychange',async()=>{if(session)return;if(document.hidden){pause||=mund.modus==='mikro';if(mund.modus!=='aus'&&mund.modus!=='tab')mund.aus()}else if(pause){pause=false;await act.mikro()}knoepfe()});
addEventListener('dragover',e=>e.preventDefault());addEventListener('drop',e=>{e.preventDefault();if(e.dataTransfer.files.length)ladenAlle(e.dataTransfer.files)});

// ---------- Start
let P=null;mund.wahl=WAHL.some(([k])=>k===read('ausdruck'))?read('ausdruck'):'auto';leben.blickAn=read('blick')??true;leben.fuehlAn=read('fuehlen')??true;ueb.setzen(read('uebergang')||{});
async function entsperren(code){
  $('auf').disabled=true;say('Modell wird geladen …');
  try{if(!renderer.extensions.has('WEBGL_compressed_texture_astc'))throw new Error('Das mitgelieferte Modell läuft nur auf der Quest und auf neueren Macs. Wähle hier stattdessen deine GLB-Datei aus.');const f=await oeffnen(P,code,x=>say(`Modell wird geladen … ${Math.round(x*100)} %`));store('code',code);await laden(f);}
  catch(e){say(e.message,true)}$('auf').disabled=false;
}
$('schloss').onsubmit=e=>{e.preventDefault();entsperren($('code').value)};
(async()=>{
  try{xrOk=!!(navigator.xr&&await navigator.xr.isSessionSupported('immersive-ar'))}catch{xrOk=false}
  kamera();const vid=await holen('film');if(vid?.blob)filmLaden(vid.blob,vid.name.replace(/\.[^.]+$/,''));const ton=await holen('ton');if(ton?.blob){mund.blob=ton.blob;mund.name=ton.name.replace(/\.[^.]+$/,'')}liste=await holen('liste')||[];let alt=await holen('datei');const neu=!!alt?.blob;if(!neu&&liste.length)alt=await holen('m:'+(liste.includes(read('zuletzt'))?read('zuletzt'):liste[0]));P=await plan();
  if(alt?.blob)await laden(new File([alt.blob],alt.name),neu);
  else if(P){$('schloss').hidden=false;const c=location.hash.slice(1)||read('code');if(c)await entsperren(c)}
  if(!loaded&&!$('info').textContent)say(xrOk?'':'Den Raummodus gibt es nur im Browser der Quest.');
})();
self.app={get s(){return{session,mode,loaded,panelOpen,measuring,world:world.toArray(),marker,tracked,hands,panel,puck,head,half,orig,anchor,hint,mund,leben,ueb,maske,camera,renderer,scene,obj}},act,laden,klick:click,V:THREE.Vector3};
