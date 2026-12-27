// Lässt ein Modell mit Bewegungsformen zum Ton sprechen: Mikrofon oder Tonaufnahme -> Laute -> Mund
const mix=(o,k,v)=>o[k]=(o[k]||0)+v,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),step=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
// Mundstellung je Laut
const LAUT=[
  {jawOpen:.62,mouthStretch:.12},                              // a
  {jawOpen:.38,mouthStretch:.45,mouthUpperUp:.15},             // e ä
  {jawOpen:.17,mouthStretch:.80,mouthUpperUp:.2},              // i j
  {jawOpen:.42,mouthFunnel:.90},                               // o
  {jawOpen:.14,mouthPucker:1},                                 // u ü
  {mouthClose:1},                                              // m b p
  {jawOpen:.05,mouthStretch:.50,mouthUpperUp:.2},              // s z ch
  {jawOpen:.17,tongueUp:.7,mouthStretch:.15},                  // th
  {jawOpen:.17,tongueUp:.85,mouthStretch:.18},                 // d t
  {jawOpen:.03,mouthRollLower:1,mouthUpperUp:.3},              // f w
  {jawOpen:.25,mouthStretch:.15},                              // k g ach
  {jawOpen:.17,tongueUp:.9,mouthStretch:.12},                  // n l
  {jawOpen:.22,mouthFunnel:.25,mouthPucker:.15},               // r
  {jawOpen:.10,mouthFunnel:.95},                               // sch
  {},                                                          // Pause
  {jawOpen:.24,mouthStretch:.10},                              // unbetontes e
  {jawOpen:.28,mouthFunnel:.55,mouthPucker:.2}];               // ö
const NAH=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,1,3];            // Zuordnung für Modelle mit fertigen Laut-Formen
const VIS=['aa','E','I','O','U','PP','SS','TH','DD','FF','kk','nn','RR','CH','sil'].map(k=>'viseme_'+k);
// Namen, unter denen andere Modelle dieselben Bewegungen führen
const AUCH={mouthStretch:['mouthSmileLeft','mouthSmileRight'],mouthUpperUp:['mouthUpperUpLeft','mouthUpperUpRight'],tongueUp:[]};

export class Sprechen{
  constructor(){this.teile=[];this.kann=false;this.modus='aus';this.fehler='';this.puffer=this.blob=null;this.name='';this.uhr=()=>performance.now();this.w={};this.ziel=new Float32Array(17);this.laut=0;this.stand=0;this.blink=2.5;this.zeit=0;this.wurzel=null;this.nick=0;this.betont=0;this.sicher=.42;this.hoch=-90;this.tief=0;this.rede=0;this.zusatz={};this.neigung=null;this.wach=false}
  modell(scene,half){
    this.teile=[];this.wurzel=scene;this.basis=scene.position.clone();this.half=half;const all=new Set;
    scene.traverse(o=>{if(o.isMesh&&o.morphTargetDictionary){this.teile.push(o);for(const k in o.morphTargetDictionary)all.add(k)}});
    this.eigen=VIS.slice(0,14).every(k=>all.has(k));this.kann=this.eigen||all.has('jawOpen');this.mund=[];scene.traverse(o=>{if(o.isMesh&&/Mundinneres/.test(o.name))this.mund.push(o.material)});this.w={};if(!this.kann)this.aus()
  }
  async wecken(){                    // muss aus einem Tippen heraus aufgerufen werden
    this.ctx??=new AudioContext({latencyHint:'interactive'});if(this.ctx.state!=='running')await this.ctx.resume().catch(()=>{});
    this.bereit??=(async()=>{const c=this.ctx,b=new URL('./lib/ton/',import.meta.url).href;await c.audioWorklet.addModule(b+'ohr.js');
      // zwei Netze: eines ohne Verzug fürs Mithören, eines mit Vorausschau für Aufnahmen
      const netz=async f=>{const r=await fetch(b+f);if(!r.ok)throw new Error('Die Lauterkennung fehlt.');const a=await r.arrayBuffer(),k=new Uint32Array(a,0,8),h=new AudioWorkletNode(c,'morro-ohr',{numberOfInputs:1,numberOfOutputs:0,processorOptions:{nach:k[1],vor:k[6],form:[...k.slice(2,2+k[0])],netz:a.slice(32)}});h.port.onmessage=e=>{if(this.ohr===h)this.hoeren(e.data)};return h};
      [this.ohrLive,this.ohrDatei]=await Promise.all([netz('netz_live.bin'),netz('netz.bin')]);
      this.pan=new PannerNode(c,{panningModel:'HRTF',distanceModel:'inverse',refDistance:.9,rolloffFactor:.8});this.pan.connect(c.destination);this.spaet=new DelayNode(c,{delayTime:.12});this.spaet.connect(this.pan);
    })().catch(e=>{this.bereit=null;throw e});
    return this.bereit
  }
  // reine Musik klingt für das Netz unentschlossen, Sprache eindeutig: danach geht der Mund auf oder bleibt ruhig
  hoeren(d){this.hoch=Math.max(d.db,this.hoch-.05);this.tief=Math.min(d.db,this.tief+.02);this.ziel=d.p;const s=1-d.p[14];this.rede+=(s*step(this.sicher,.27,.37)-this.rede)*.008;let m=0;for(let v=0;v<17;v++)if(v!==14&&d.p[v]>m)m=d.p[v];if(s>.05)this.sicher+=(m/s-this.sicher)*.0124*s;this.laut=d.db<-68?0:d.laut;this.gehoert=this.uhr()}
  // was gerade ankommt, damit man sieht, ob das Video laut genug ist
  hoert(){return this.uhr()-(this.gehoert||0)>1500||this.hoch-this.tief<6||this.hoch<-66?'nichts':this.rede>.22?'Sprache':'Geräusche'}
  horch(){this.ohr=this.ohrLive;this.ohr.port.postMessage('neu');this.sicher=.42;this.hoch=-90;this.tief=0;this.rede=0}
  // Ton eines anderen Tabs ohne Umweg über das Mikrofon, wo der Browser das erlaubt
  static get tabGeht(){return!!navigator.mediaDevices?.getDisplayMedia}
  async tab(){
    this.aus();this.fehler='';try{const st=await navigator.mediaDevices.getDisplayMedia({video:true,audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false,suppressLocalAudioPlayback:false},systemAudio:'include',selfBrowserSurface:'exclude',audioSelection:'preferred'});
      if(!st.getAudioTracks().length){st.getTracks().forEach(t=>t.stop());this.fehler='Von dort kam kein Ton mit. Wähle einen Tab aus und schalte „Ton teilen“ ein.';return false}
      await this.wecken();this.strom=st;st.getVideoTracks().forEach(t=>t.enabled=false);st.getAudioTracks()[0].onended=()=>{if(this.strom===st)this.aus()};this.horch();this.quelle=this.ctx.createMediaStreamSource(new MediaStream(st.getAudioTracks()));this.quelle.connect(this.ohr);this.modus='tab';return true}
    catch(e){console.error(e);this.fehler=e.name==='NotAllowedError'?'Die Freigabe wurde abgebrochen.':'Dieser Browser gibt den Ton anderer Tabs nicht her. Nimm das Mikrofon.';this.aus();return false}
  }
  // Video, das in der App selbst läuft: Ton kommt direkt an
  async film(v){this.aus();this.fehler='';await this.wecken();this.filmQ??=this.ctx.createMediaElementSource(v);this.horch();this.quelle=this.filmQ;this.quelle.connect(this.ohr);this.quelle.connect(this.pan);this.video=v;this.modus='film';v.onended=()=>{if(this.modus==='film')this.aus()};if(v.duration&&v.currentTime>v.duration-1)v.currentTime=0;try{await v.play();return true}catch(e){console.error(e);this.fehler='Das Video lässt sich nicht abspielen.';this.aus();return false}}
  async mikro(){
    this.aus();this.fehler='';
    try{await this.wecken();this.strom=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});this.horch();this.quelle=this.ctx.createMediaStreamSource(this.strom);this.quelle.connect(this.ohr);this.modus='mikro';return true}
    catch(e){console.error(e);this.fehler=e.name==='NotAllowedError'?'Das Mikrofon ist gesperrt. Erlaube es auf der Startseite.':e.name==='NotFoundError'?'Es wurde kein Mikrofon gefunden.':'Das Mikrofon ließ sich nicht starten.';this.aus();return false}
  }
  async laden(blob,name){await this.wecken();try{this.puffer=await this.ctx.decodeAudioData(await blob.arrayBuffer())}catch{throw new Error('Diese Tondatei lässt sich nicht lesen. Nimm am besten MP3, M4A oder WAV.')}this.name=name}
  async abspielen(){
    this.aus();if(!this.puffer&&this.blob)await this.laden(this.blob,this.name);if(!this.puffer)return false;await this.wecken();const q=this.quelle=new AudioBufferSourceNode(this.ctx,{buffer:this.puffer});this.ohr=this.ohrDatei;q.connect(this.ohr);q.connect(this.spaet);q.onended=()=>{if(this.quelle===q)this.aus()};q.start();this.ohr.port.postMessage('neu');this.sicher=.42;this.modus='datei';return true
  }
  aus(){if(this.modus==='film')this.video?.pause();const q=this.quelle;this.quelle=null;if(q){q.onended=null;try{q.stop?.()}catch{}q.disconnect()}this.strom?.getTracks().forEach(t=>t.stop());this.strom=null;this.modus='aus';this.laut=0}
  ort(p,ohr,q){                     // Klang kommt von dort, wo das Modell steht
    if(!this.pan)return;const l=this.ctx.listener,s=(a,v)=>{if(a)a.value=v};s(this.pan.positionX,p.x);s(this.pan.positionY,p.y);s(this.pan.positionZ,p.z);
    s(l.positionX,ohr.x);s(l.positionY,ohr.y);s(l.positionZ,ohr.z);const f=ohr.clone().set(0,0,-1).applyQuaternion(q),u=ohr.clone().set(0,1,0).applyQuaternion(q);s(l.forwardX,f.x);s(l.forwardY,f.y);s(l.forwardZ,f.z);s(l.upX,u.x);s(l.upY,u.y);s(l.upZ,u.z);
  }
  frame(dt){
    if(!this.kann)return;const an=this.modus!=='aus',jetzt=this.uhr(),z={},p=this.ziel,laut=an&&jetzt-(this.gehoert||0)<200?this.laut:0;this.zeit+=dt;
    const tor=.06+.94*step(this.sicher,.27,.37);const reden=tor*(laut>0||p[14]<.5&&an&&jetzt-(this.gehoert||0)<200?(1-p[14]*.8):0),zu=clamp((p[5]-.12)*2.1)*reden,lz=clamp((p[9]-.12)*1.7)*reden*(1-zu);
    if(this.eigen)for(let v=0;v<17;v++){if(v!==14)mix(z,VIS[NAH[v]],p[v]*reden)}
    else{for(let v=0;v<17;v++)if(v!==5&&v!==9)for(const k in LAUT[v])mix(z,k,LAUT[v][k]*p[v]*reden*(1-zu)*(k==='jawOpen'?(.58+.46*laut)*(1-.75*lz):k==='tongueUp'?1:1-.6*lz)*1.12);
      z.mouthClose=zu;mix(z,'mouthRollLower',lz);mix(z,'mouthUpperUp',lz*.3)}
    // Augen, Brauen und Haltung, damit es lebendig wirkt
    if(an||this.wach){
      this.blink-=dt;if(this.blink<-.22)this.blink=Math.random()<.14?.12:1.8+Math.random()*3.6;const b=this.blink<0?Math.min(1,-this.blink/.07)*(1-clamp((-this.blink-.10)/.12)):0;z.eyeBlinkLeft=z.eyeBlinkRight=b}
    if(an){
      this.betont+=((laut>.8?1:0)-this.betont)*(1-Math.exp(-dt*2.2));z.browInnerUp=this.betont*.5;
    }else this.betont=0;
    // Berührung und Blick dazumischen
    const x=this.zusatz;for(const k in x){const v=x[k]||0,c=z[k]||0;z[k]=k==='jawOpen'?Math.min(1,c+v*(1-c)):Math.max(c,v)}if(x.mouthClose)z.jawOpen=(z.jawOpen||0)*(1-x.mouthClose);
    const fix=this.modus==='datei'?1:.45,W=this.w;for(const k of new Set([...Object.keys(W),...Object.keys(z)])){
      const t=z[k]||0,c=W[k]||0,auge=k.startsWith('eye'),tau=auge?.012:k==='browInnerUp'?.1:fix*(k==='mouthClose'||k==='mouthRollLower'?(t>c?.028:.05):k==='jawOpen'&&zu>.35?.028:t>c?.045:.07);W[k]=c+(t-c)*(1-Math.exp(-dt/tau));if(W[k]<.0005&&!t)W[k]=0}
    for(const m of this.teile){const d=m.morphTargetDictionary,I=m.morphTargetInfluences;for(const k in W){let v=clamp(W[k],0,1.1);if(k in d)I[d[k]]=v;else{if(d[k+'Left']!=null)I[d[k+'Left']]=v;if(d[k+'Right']!=null)I[d[k+'Right']]=v;for(const a of AUCH[k]||[])if(d[a]!=null)I[d[a]]=v*.6}}}
    for(const m of this.mund)m.color.setScalar(1+.55*clamp(W.jawOpen||0));          // offener Mund: mehr Licht fällt hinein
    // ganz leichte Bewegung um den unteren Rand
    const a=an?1:0;this.nick+=(a-this.nick)*(1-Math.exp(-dt*2));if(this.wurzel&&this.half){const t=this.zeit,g=this.nick,rx=g*(.010*Math.sin(t*.9)+.016*this.betont+.012*(W.jawOpen||0)*Math.sin(t*2.3)),ry=g*.022*Math.sin(t*.53+1),rz=g*.010*Math.sin(t*.71),e=this.neigung,s=this.wurzel,h=this.half.y,p=this.basis;
      s.rotation.set(rx+(e?.x||0),ry+(e?.y||0),rz+(e?.z||0));s.position.set(0,h,0).add(p).applyEuler(s.rotation);s.position.y-=h}
  }
}
