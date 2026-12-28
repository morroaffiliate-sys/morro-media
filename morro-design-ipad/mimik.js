// Überträgt die Mimik der Person vor der Kamera auf die Bewegungsformen des Modells
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(x,a,b)=>{x=klemm((x-a)/(b-a));return x*x*(3-2*x)};
const url=new URL('./lib/seh/',import.meta.url).href;
export class Mimik{
  constructor(){this.neu();this.staerke=1;this.spiegel=true;this.dreh={x:0,y:0,z:0};this.soll={x:0,y:0,z:0};this.m=0;this.z={};this.alt={};this.ms=0;this.laeuft=false;this.fehler=''}
  neu(){this.ruhe=null;this.sammel=[];this.t0=0}            // Ruhegesicht neu messen
  async laden(){return this.bereit??=new Promise((ok,no)=>{const fertig=()=>{this.laeuft=true;ok()};
    const selbst=async()=>{try{const{FaceLandmarker}=await import(url+'vision_bundle.mjs');this.F=await FaceLandmarker.createFromOptions({wasmLoaderPath:url+'vision_wasm_internal.js',wasmBinaryPath:url+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:url+'mimik.task',delegate:'CPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true});fertig()}catch(e){this.bereit=null;no(e)}};
    try{const w=new Worker(new URL('./seher.js',import.meta.url),{type:'module'}),uhr=setTimeout(()=>{w.terminate();selbst()},25000);
      w.onerror=e=>{clearTimeout(uhr);w.terminate();if(!this.laeuft)selbst()};w.onmessage=e=>{const d=e.data;if(d.art==='bereit'){clearTimeout(uhr);this.arbeiter=w;fertig()}else if(d.art==='fehler'){clearTimeout(uhr);console.warn(d.text);w.terminate();selbst()}else{this.wartet=false;this.ms+=(d.ms-this.ms)*.2;this.fertig?.(d.g)}};w.postMessage({art:'start'})}catch{selbst()}})}
  // schickt ein Kamerabild los; das Ergebnis kommt über this.fertig
  schicken(v,t){if(!this.laeuft||this.wartet)return;this.wartet=true;
    if(this.arbeiter)createImageBitmap(v).then(b=>this.arbeiter.postMessage({bild:b,t},[b])).catch(()=>this.wartet=false);
    else{const t0=performance.now();let g=null;try{const r=this.F.detectForVideo(v,t),L=r.faceLandmarks[0];if(L){const W={};for(const c of r.faceBlendshapes[0].categories)W[c.categoryName]=c.score;g={W,L:[468,473,13,14,10,152,234,454,33,133,263,362].map(i=>[L[i].x,L[i].y,L[i].z]),M:[...r.facialTransformationMatrixes[0].data]}}}catch{}this.ms+=(performance.now()-t0-this.ms)*.2;this.wartet=false;this.fertig?.(g)}}
  nehmen(g,w,h,t){
    if(!g){if(t-(this.da||0)>400)this.sichtbar=false;return}this.da=t;this.sichtbar=true;const W=g.W,L=g.L,d=(a,b)=>Math.hypot((L[a][0]-L[b][0])*w,(L[a][1]-L[b][1])*h),M=g.M;
    W.spalt=d(2,3)/Math.max(1,d(4,5));const haupt={x:Math.atan2(-M[9],M[10]),y:Math.asin(klemm(M[8],-1,1)),z:Math.atan2(-M[4],M[0])};haupt.y=Math.atan2(M[8],M[10]);
    // Ruhegesicht: ruhigste Werte der ersten Sekunde, danach wandern sie ganz langsam nach unten mit
    if(!this.ruhe){this.t0||=t;this.sammel.push({...W,_x:haupt.x,_y:haupt.y,_z:haupt.z});if(t-this.t0<900||this.sammel.length<8)return;const R={};for(const k in this.sammel[0]){const a=this.sammel.map(s=>s[k]).sort((a,b)=>a-b);R[k]=a[Math.floor(a.length*(k[0]==='_'?.5:.4))]}for(const k in R)if(k[0]!=='_')R[k]=Math.min(R[k],k.startsWith('eyeBlink')?.45:.5);this.ruhe=R;this.sammel=[]}
    const R=this.ruhe,dtm=Math.min(.2,(t-(this.vorher||t))/1000);this.vorher=t;for(const k of['x','y','z']){const w=haupt[k]-R['_'+k];R['_'+k]+=w*(1-Math.exp(-dtm/(Math.abs(w)>.12?6:14)))}for(const k in W)if(W[k]<R[k])R[k]+=(W[k]-R[k])*.03;
    const v=(k,g=1,tot=.05)=>klemm((W[k]-R[k]-tot)/Math.max(.25,1-R[k]-tot)*g*this.staerke,0,1),m=(k,g,tot)=>(v(k+'Left',g,tot)+v(k+'Right',g,tot))/2,z={},S=this.spiegel?{Left:'Right',Right:'Left'}:{Left:'Left',Right:'Right'};
    const paar=(ziel,k,g,tot)=>{for(const s in S)z[ziel+S[s]]=v(k+s,g,tot)};
    // Lider: voll zu, sobald die Person sie schließt; kleine Unterschiede zwischen den Augen sind nur Messfehler
    const lid=s=>ss(W['eyeBlink'+s]-R['eyeBlink'+s]-.35*Math.max(0,W['eyeLookDown'+s]-R['eyeLookDown'+s]),.14,.42);let bl=lid('Left'),br=lid('Right');if(Math.abs(bl-br)<.55)bl=br=Math.max(bl,br)>.9?1:(bl+br)/2;z['eyeBlink'+S.Left]=bl;z['eyeBlink'+S.Right]=br;
    paar('eyeWide','eyeWide',1.3);paar('eyeSquint','eyeSquint',.8,.08);paar('browDown','browDown',1.25);paar('browOuterUp','browOuterUp',1.05);z.browInnerUp=v('browInnerUp',1.25);paar('noseSneer','noseSneer',1.4);
    // Lächeln und Lachen nutzen die gelernten Formen, Unterschiede links/rechts kommen dazu
    const sp=Math.max(0,W.spalt-Math.min(R.spalt,.03)),sl=v('mouthSmileLeft',1.15),sr=v('mouthSmileRight',1.15),s=Math.min(sl,sr),auf=ss(sp,.045,.15),lach=s*auf;
    z.lachen=lach*.92;z.laecheln=Math.min(1,s*(1-lach)*1.05);z['mouthSmile'+S.Left]=(sl-s)*.8;z['mouthSmile'+S.Right]=(sr-s)*.8;const cs=s*.45;z.cheekSquintLeft=z.cheekSquintRight=cs;
    // Kiefer nach der wirklichen Mundöffnung, geschlossene Lippen auch beim Modell schließen
    const rund=Math.max(v('mouthPucker',.85,.08),v('mouthFunnel',.8,.08));z.jawOpen=klemm(sp*3.1*(1+.6*rund),0,.72)*(1-.85*lach);z.mouthClose=(1-ss(sp,.004,.022))*.85*(1-.5*s);
    z.mouthPucker=v('mouthPucker',.8,.08)*(1-s);z.mouthFunnel=v('mouthFunnel',.75,.08)*(1-.8*s);z.mouthStretch=m('mouthStretch',.9);paar('mouthFrown','mouthFrown',1.7,.03);paar('mouthPress','mouthPress',.7,.08);
    z.mouthRollLower=v('mouthRollLower',.8,.08);z.mouthShrugLower=v('mouthShrugLower',.8,.08);z.mouthUpperUp=m('mouthUpperUp',.7,.08)*(1-s)*(1-rund);paar('mouthLowerDown','mouthLowerDown',.6,.08);for(const q of['Left','Right'])z['mouthLowerDown'+q]*=1-s;
    this.z=z;const f=this.spiegel?-1:1;this.soll={x:klemm((haupt.x-R._x)*.75,-.24,.24),y:klemm((haupt.y-R._y)*.6*f,-.34,.34),z:klemm((haupt.z-R._z)*.8*f,-.28,.28)}
  }
  // jedes Bild: weich zwischen den Messungen, ruhige Werte stärker geglättet als schnelle
  tick(dt,an){
    const ziel=an&&this.sichtbar&&this.ruhe?1:0;this.m+=(ziel-this.m)*(1-Math.exp(-dt/(ziel?.25:.5)));if(this.m<.002&&!ziel){this.m=0;return null}
    for(const k in this.z){const c=this.alt[k]||0,t=this.z[k],w=Math.abs(t-c),tau=k.startsWith('eyeBlink')?.018:.03+.09*(1-ss(w,.02,.20));this.alt[k]=c+(t-c)*(1-Math.exp(-dt/tau))}
    for(const k of['x','y','z'])this.dreh[k]+=(this.soll[k]*this.m-this.dreh[k])*(1-Math.exp(-dt/.09));return this.alt}
}
