import {Maske} from './maske.js';
import {Zeichner} from './zeichner.js';
const $=i=>document.getElementById(i),stand=t=>{$('stand').textContent=t};
const video=document.createElement('video');
video.loop=true;video.playsInline=true;video.preload='auto';
let maske=null,videoName='',z=null,sitzung=null,ergebnis='';
window.onerror=(m)=>stand('Fehler: '+m);
window.onunhandledrejection=e=>stand('Fehler: '+(e.reason&&e.reason.message||e.reason));

$('datei').onchange=async e=>{
  for(const f of e.target.files){
    if(await Maske.passt(f)){maske=await Maske.oeffnen(f);continue}
    if(video.src)URL.revokeObjectURL(video.src);
    videoName='';video.src=URL.createObjectURL(f);
    const ok=await new Promise(r=>{video.onloadeddata=()=>r(true);video.onerror=()=>r(false)});
    if(!ok){stand('Dieses Video kann der Browser nicht abspielen: '+f.name);return}
    videoName=f.name}
  e.target.value='';zeige()};
async function zeige(){
  const ar=navigator.xr&&await navigator.xr.isSessionSupported('immersive-ar').catch(()=>false),da=!!(maske&&videoName);
  $('ar').disabled=!da||!ar;$('vor').disabled=!da;
  stand((videoName?`Video: ${videoName}, ${video.videoWidth} x ${video.videoHeight}`:'Video fehlt noch.')+'\n'+(maske?`Maske: ${Math.round(maske.dauer)} Sekunden`:'Maske fehlt noch.')+(da&&!ar?'\nIm Zimmer starten geht nur mit der Brille.':'')+(ergebnis?'\n\n'+ergebnis:''))}

// ---- Bild holen: genau dann, wenn der Browser ein neues Videobild meldet
const ART=['Ausschnitt','Ganzes Bild'];
let art=0,rueck=0,letzteRueck=0,zeitBild=0,holzeit=0,holzahl=0,letzteZeit=-1;
function holen(t){
  if(!z||!maske||Math.abs(t-letzteZeit)<1e-4)return;
  const a=performance.now();
  if(!z.nimm(video,maske,t,art))return;
  letzteZeit=t;zeitBild=t;holzeit+=performance.now()-a;holzahl++}
function melden(jetzt,meta){rueck++;letzteRueck=performance.now();holen(meta.mediaTime);video.requestVideoFrameCallback(melden)}
if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(melden);
function notfalls(){if(performance.now()-letzteRueck>400&&!video.paused&&video.readyState>1)holen(video.currentTime)}

// ---- Ansicht auf der Seite
$('vor').onclick=async()=>{
  const c=$('bild');c.style.display='block';c.width=1280;c.height=800;
  z=new Zeichner(c.getContext('webgl2',{alpha:true,premultipliedAlpha:true}));letzteZeit=-1;
  let gier=0,nick=0,p=null;
  c.onpointerdown=e=>{p=[e.clientX,e.clientY];c.setPointerCapture(e.pointerId)};c.onpointerup=()=>p=null;
  c.onpointermove=e=>{if(!p)return;gier+=(e.clientX-p[0])*.003;nick+=(e.clientY-p[1])*.003;p=[e.clientX,e.clientY]};
  await video.play();
  const meins=z,f=1/Math.tan(.6),s=1.6;
  const lauf=()=>{if(z!==meins)return;notfalls();z.leeren(null,1280,800);
    const cy=Math.cos(gier),sy=Math.sin(gier),cx=Math.cos(nick),sx=Math.sin(nick);
    const blick=[cy,sx*sy,-cx*sy,0,0,cx,sx,0,sy,-sx*cy,cx*cy,0,0,0,0,1];
    z.auge(0,[f/s,0,0,0,0,f,0,0,0,0,-1,-1,0,0,-.2,0],blick);requestAnimationFrame(lauf)};lauf()};

// ---- Brille
$('ar').onclick=async()=>{
  if(sitzung)return;
  await video.play();
  const s=await navigator.xr.requestSession('immersive-ar',{optionalFeatures:['local-floor','hand-tracking']});
  sitzung=s;$('bild').style.display='none';
  const c=document.createElement('canvas'),gl=c.getContext('webgl2',{xrCompatible:true,alpha:true,antialias:false});
  await gl.makeXRCompatible();
  z=new Zeichner(gl);letzteZeit=-1;ergebnis='';
  const schicht=new XRWebGLLayer(s,gl,{alpha:true,antialias:false,depth:false});s.updateRenderState({baseLayer:schicht});
  try{const r=[...(s.supportedFrameRates||[])];if(r.length)await s.updateTargetFrameRate(r.includes(120)?120:Math.max(...r))}catch{}
  const raum=await s.requestReferenceSpace('local');
  let mitte=null,druck=0,phase=0,t0=0,z0=null,mess=[],text='Bitte geradeaus schauen ...',bilder=0,letztes=0,luecke=0,panelZeit=0;
  s.onend=()=>{sitzung=null;video.pause();z=null;zeige()};
  s.onselectstart=()=>{druck=performance.now()};
  s.onselectend=()=>{if(performance.now()-druck>600)z.weit=z.weit?0:1;else if(phase>4)video.paused?video.play():video.pause()};
  const zaehler=()=>{const q=video.getVideoPlaybackQuality?video.getVideoPlaybackQuality():{};return{t:performance.now(),b:bilder,h:holzahl,hz:holzeit,weg:q.droppedVideoFrames||0,r:rueck}};
  const auswerten=(a,b)=>{const d=(b.t-a.t)/1000;return{brille:(b.b-a.b)/d,video:(b.h-a.h)/d,weg:b.weg-a.weg,ms:(b.hz-a.hz)/Math.max(1,b.h-a.h),luecke,rueck:b.r>a.r}};
  const zeile=(n,m)=>`${n}: Video ${m.video.toFixed(0)}/s, Brille ${m.brille.toFixed(0)}/s, ausgelassen ${m.weg}, längster Hänger ${m.luecke.toFixed(0)} ms, Holen ${m.ms.toFixed(1)} ms${m.rueck?'':' (ohne Bildmeldung)'}`;
  // Ablauf: 0 warten, 1 messen A, 2 warten, 3 messen B, 4 Wahl, 5 frei
  const schritt=n=>{phase=n;t0=performance.now();luecke=0;z0=zaehler()};schritt(0);
  const bild=(zeit,fr)=>{
    if(s!==sitzung)return;s.requestAnimationFrame(bild);
    const now=performance.now();if(letztes)luecke=Math.max(luecke,now-letztes);letztes=now;bilder++;
    notfalls();
    const pose=fr.getViewerPose(raum);z.leeren(schicht.framebuffer,schicht.framebufferWidth,schicht.framebufferHeight);
    if(!pose)return;
    if(mitte===null){const m=pose.transform.matrix;mitte=Math.atan2(m[8],m[10])}
    const alt=now-t0;
    if(phase===0&&alt>2500){text='Test 1 von 2 läuft ...';schritt(1)}
    else if(phase===1&&alt>7000){mess[0]=auswerten(z0,zaehler());art=1;text='Test 2 von 2 läuft ...';schritt(2)}
    else if(phase===2&&alt>2000)schritt(3);
    else if(phase===3&&alt>7000){mess[1]=auswerten(z0,zaehler());
      const w=m=>Math.min(m.video,video.playbackRate*(1/maske.bild))*2+Math.min(m.brille,90);art=w(mess[1])>w(mess[0])*1.03?1:0;
      ergebnis=`${zeile(ART[0],mess[0])}\n${zeile(ART[1],mess[1])}\nGewählt: ${ART[art]}, Brille ${navigator.userAgent.match(/Quest[^;)]*/)?.[0]||'?'}`;
      text=ergebnis+'\n\nFertig. Mach ein Foto davon oder beende: die Werte stehen dann auf der Seite.\nKurz drücken: Pause. Lang drücken: eng / weit.';schritt(5)}
    for(const v of pose.views){const p=schicht.getViewport(v);if(!p||!p.width)continue;gl.viewport(p.x,p.y,p.width,p.height);
      const b=Float32Array.from(v.transform.inverse.matrix);b[12]=b[13]=b[14]=0;
      z.auge(v.eye==='right'?1:0,v.projectionMatrix,drehen(b,mitte))}
    if(now-panelZeit>500){panelZeit=now;z.schrift(text)}
    for(const v of pose.views){const p=schicht.getViewport(v);if(!p||!p.width)continue;gl.viewport(p.x,p.y,p.width,p.height);z.tafel(v.projectionMatrix,drehen(Float32Array.from(v.transform.inverse.matrix),mitte))}};
  s.requestAnimationFrame(bild)};
function drehen(b,w){const c=Math.cos(w),s=Math.sin(w),o=Float32Array.from(b);
  for(let i=0;i<4;i++){o[i]=b[i]*c-b[8+i]*s;o[8+i]=b[i]*s+b[8+i]*c}return o}
window.pruef={video,get z(){return z},get maske(){return maske},get zeit(){return zeitBild},holen,setArt:a=>{art=a},get stat(){return{rueck,holzahl,holzeit}},drehen};
