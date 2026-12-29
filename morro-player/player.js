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
  $('ar').disabled=$('messen').disabled=!da||!ar;$('vor').disabled=!da;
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
const mal=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)o[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return o};
const dreh=(w,n)=>{const c=Math.cos(w),s=Math.sin(w),d=Math.cos(n),e=Math.sin(n);return[c,0,-s,0,s*e,d,c*e,0,s*d,-e,c*d,0,0,0,0,1]};
const uhr=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
const HILFE='Halten und ziehen: verschieben. Mit beiden Händen: größer oder kleiner.\nKurz drücken: Pause. Lang drücken: eng oder weit.\nStick links/rechts: 10 Sekunden springen. Stick hoch/runter: Größe. Taste B oder Y: zurücksetzen.';
$('ar').onclick=()=>brille(false);$('messen').onclick=()=>brille(true);
async function brille(messen){
  if(sitzung)return;
  await video.play();
  const s=await navigator.xr.requestSession('immersive-ar',{optionalFeatures:['local-floor','hand-tracking']});
  sitzung=s;$('bild').style.display='none';
  const c=document.createElement('canvas'),gl=c.getContext('webgl2',{xrCompatible:true,alpha:true,antialias:false});
  await gl.makeXRCompatible();
  z=new Zeichner(gl);letzteZeit=-1;art=0;
  const schicht=new XRWebGLLayer(s,gl,{alpha:true,antialias:false,depth:false});s.updateRenderState({baseLayer:schicht});
  try{const r=[...(s.supportedFrameRates||[])];if(r.length)await s.updateTargetFrameRate(r.includes(120)?120:Math.max(...r))}catch{}
  const raum=await s.requestReferenceSpace('local');
  let mitte=null,start=0,nick=0,phase=messen?0:9,t0=0,z0=null,mess=[],text='',bis=0,bilder=0,letztes=0,luecke=0,panelZeit=0,takt=null,langsam=0,stick=0,knopf=false;
  const griff=new Map,sagen=(t,ms=2500)=>{text=t;bis=performance.now()+ms;panelZeit=0};
  sagen(messen?'Bitte geradeaus schauen ...':HILFE,messen?1e9:9000);
  s.onend=()=>{sitzung=null;video.pause();z=null;zeige()};
  s.onselectstart=e=>griff.set(e.inputSource,{t:performance.now(),q:null,zug:false});
  s.onsqueezestart=e=>griff.set(e.inputSource,{t:performance.now(),q:null,zug:true,fest:true});
  const los=e=>{const g=griff.get(e.inputSource);griff.delete(e.inputSource);for(const h of griff.values())h.q=null;
    if(!g||g.fest||g.zug||phase<9)return;
    if(performance.now()-g.t>600){z.weit=z.weit?0:1;sagen(z.weit?'Weit':'Eng')}
    else if(video.paused){video.play();sagen('Weiter '+uhr(video.currentTime),1200)}else{video.pause();sagen('Pause '+uhr(video.currentTime)+' von '+uhr(video.duration),4000)}};
  s.onselectend=los;s.onsqueezeend=los;
  const mittelpunkt=()=>{const j=z.jetzt&&z.jetzt[0],k=j&&(j.k0[2]>0?j.k0:j.k1);return k&&k[2]>0?[k[0]+k[2]/2,k[1]+k[3]/2]:[.5,.5]};
  const groesse=f=>{const v=z.zoom[2],n=Math.max(.4,Math.min(2.5,v*f)),p=mittelpunkt();
    // der Punkt in der Mitte bleibt beim Vergroessern stehen
    const [x,y]=z.zoom,g=[x+(p[0]-x)*v,y+(p[1]-y)*v];z.zoom=Math.abs(n-1)<1e-4?[p[0],p[1],n]:[(g[0]-p[0]*n)/(1-n),(g[1]-p[1]*n)/(1-n),n]};
  function bedienen(fr){
    const da=[];for(const [q,g] of griff){const p=fr.getPose(q.targetRaySpace,raum);if(!p)continue;const m=p.transform.matrix,h=q.gripSpace&&fr.getPose(q.gripSpace,raum),o=(h||p).transform.position;da.push([g,Math.atan2(m[8],m[10]),Math.asin(Math.max(-1,Math.min(1,-m[9]))),o])}
    if(da.length>1){const [a,b]=da,d=Math.hypot(a[3].x-b[3].x,a[3].y-b[3].y,a[3].z-b[3].z);
      if(a[0].paar&&a[0].q===null&&b[0].q===null&&d>.02)groesse(d/a[0].paar);a[0].paar=d;for(const x of da){x[0].zug=true;x[0].q=null}}
    else if(da.length){const [g,w,n]=da[0];g.paar=0;
      if(g.q){let dw=w-g.q[0];dw=Math.atan2(Math.sin(dw),Math.cos(dw));const dn=n-g.q[1];
        if(!g.zug&&Math.hypot(dw,dn)<.07)return;
        if(!g.zug){g.zug=true;g.q=[w,n];return}
        mitte+=dw;nick=Math.max(-1.4,Math.min(1.4,nick+dn))}
      if(!g.q||g.zug)g.q=[w,n]}
    let x=0,y=0,k=false;for(const q of s.inputSources){const a=q.gamepad;if(!a)continue;if(Math.abs(a.axes[2]||0)>Math.abs(x))x=a.axes[2];if(Math.abs(a.axes[3]||0)>Math.abs(y))y=a.axes[3];k=k||!!(a.buttons[5]&&a.buttons[5].pressed)}
    if(Math.abs(x)>.7&&!stick){stick=1;video.currentTime=Math.max(0,Math.min(video.duration-.1,video.currentTime+Math.sign(x)*10));sagen(uhr(video.currentTime)+' von '+uhr(video.duration))}
    if(Math.abs(x)<.3)stick=0;
    if(Math.abs(y)>.5&&Math.abs(x)<.5)groesse(1-y*.008);
    if(k&&!knopf){z.zoom=[.5,.5,1];nick=0;mitte=null;sagen('Zurückgesetzt',1200)}knopf=k}
  const zaehler=()=>{const q=video.getVideoPlaybackQuality?video.getVideoPlaybackQuality():{};return{t:performance.now(),b:bilder,h:holzahl,hz:holzeit,weg:q.droppedVideoFrames||0,r:rueck}};
  const auswerten=(a,b)=>{const d=(b.t-a.t)/1000;return{brille:(b.b-a.b)/d,video:(b.h-a.h)/d,weg:b.weg-a.weg,ms:(b.hz-a.hz)/Math.max(1,b.h-a.h),luecke,rueck:b.r>a.r}};
  const zeile=(n,m)=>`${n}: Video ${m.video.toFixed(0)}/s, Brille ${m.brille.toFixed(0)}/s, ausgelassen ${m.weg}, längster Hänger ${m.luecke.toFixed(0)} ms, Holen ${m.ms.toFixed(1)} ms${m.rueck?'':' (ohne Bildmeldung)'}`;
  const schritt=n=>{phase=n;t0=performance.now();luecke=0;z0=zaehler()};schritt(phase);
  const bild=(zeit,fr)=>{
    if(s!==sitzung)return;s.requestAnimationFrame(bild);
    const now=performance.now();if(letztes)luecke=Math.max(luecke,now-letztes);letztes=now;bilder++;
    notfalls();
    const pose=fr.getViewerPose(raum);z.leeren(schicht.framebuffer,schicht.framebufferWidth,schicht.framebufferHeight);
    if(!pose)return;
    if(mitte===null){const m=pose.transform.matrix;mitte=start=Math.atan2(m[8],m[10])}
    const alt=now-t0;
    if(phase===0&&alt>2500){sagen('Test 1 von 2 läuft ...',1e9);schritt(1)}
    else if(phase===1&&alt>7000){mess[0]=auswerten(z0,zaehler());art=1;sagen('Test 2 von 2 läuft ...',1e9);schritt(2)}
    else if(phase===2&&alt>2000)schritt(3);
    else if(phase===3&&alt>7000){mess[1]=auswerten(z0,zaehler());art=0;
      ergebnis=`${zeile(ART[0],mess[0])}\n${zeile(ART[1],mess[1])}\n${navigator.userAgent.match(/Quest[^;)]*/)?.[0]||''}`;sagen(ergebnis+'\n\nDie Werte stehen nachher auch auf der Seite.',20000);schritt(9)}
    if(!takt)takt=[now,bilder];else if(now-takt[0]>3000){const f=(bilder-takt[1])*1000/(now-takt[0]);langsam=f<70?langsam+1:0;if(langsam>1&&z.sauber){z.sauber=0;ergebnis+=(ergebnis?'\n':'')+'Haarränder säubern wurde abgeschaltet, sonst ruckelt es.'}takt=[now,bilder]}
    bedienen(fr);if(mitte===null)return;
    const M=dreh(mitte,nick),S=dreh(start,0),zeigen=now<bis;
    if(zeigen&&now-panelZeit>500){panelZeit=now;z.schrift(text)}
    for(const v of pose.views){const p=schicht.getViewport(v);if(!p||!p.width)continue;gl.viewport(p.x,p.y,p.width,p.height);
      const b=Float32Array.from(v.transform.inverse.matrix),r=b.slice();r[12]=r[13]=r[14]=0;
      z.auge(v.eye==='right'?1:0,v.projectionMatrix,mal(r,M));if(zeigen)z.tafel(v.projectionMatrix,mal(b,S))}};
  s.requestAnimationFrame(bild);
  if(window.pruef)window.pruef.lage=()=>({mitte,nick,zoom:[...z.zoom],weit:z.weit,tafel:performance.now()<bis,text})}
window.pruef={video,get z(){return z},get maske(){return maske},holen,setArt:a=>{art=a},get stat(){return{rueck,holzahl,holzeit}}};
