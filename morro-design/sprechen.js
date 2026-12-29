// Lässt ein Modell mit Bewegungsformen zum Ton sprechen: Mikrofon oder Tonaufnahme -> Laute -> Mund
const mix=(o,k,v)=>o[k]=(o[k]||0)+v,clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),step=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
import {einstellungen} from './einstellungen.js';
// F und V: kleinste Kieferöffnung, bei der die Unterlippe an der Zahnkante anliegt. Geschlossene, gepresste Lippen zählen nicht
export const fvKontakt=(rolle,zu=0)=>{const e=einstellungen.fv,r=clamp(rolle||0)*(1-clamp(zu||0));return e.an?Math.max(0,r*e.steigung+e.versatz-e.druck*step(r,.2,.6)):0};
// Mundstellung je Laut
const LAUT='a e i o u mbp s th dt f k nl r sch pause schwa oe'.split(' ').map(k=>einstellungen.laute[k]||{});
// Ausdruck je Stimmung bei voller Stärke; m = Teile des Mundes, die beim Lautebilden zurücktreten
const AUSDRUCK={
  froh:{m:{mouthSmileLeft:.95,mouthSmileRight:.84,mouthUpperUp:.12},cheekSquint:.95,eyeSquint:.42,browOuterUp:.42,browDown:.24},
  traurig:{m:{mouthFrownLeft:.92,mouthFrownRight:.84,mouthShrugLower:.60},browInnerUp:1.55,browDown:.12,eyeSquint:.25,eyeBlinkLeft:.18,eyeBlinkRight:.18},
  wuetend:{m:{mouthFrown:.35,mouthLowerDown:.32},browDownLeft:1.1,browDownRight:1.05,noseSneer:.60,eyeSquint:.32,cheekSquint:.2},
  angst:{m:{mouthStretch:.42,mouthFrown:.25},browInnerUp:1.3,browOuterUp:.75,browDown:.15,eyeWide:1},
  besorgt:{m:{mouthFrownLeft:.34,mouthFrownRight:.30,mouthShrugLower:.18},browInnerUp:.85,browDown:.22,eyeSquint:.12},
  // gewaehlte Ausdruecke, wenn das Modell die gelernten Formen hat (von einer 3D-Vorlage und dem Video)
  lachen:{m:{mouthSmileLeft:1.05,mouthSmileRight:.95,mouthUpperUp:.38,mouthLowerDown:.12},cheekSquint:1.1,eyeSquint:.75,browOuterUp:.30,browInnerUp:.15},
  ueberrascht:{m:{mouthFunnel:.12},browInnerUp:.75,browOuterUp:1,eyeWide:1},
  lebhaft:{m:{mouthSmile:.15},browOuterUpLeft:.62,browOuterUpRight:.48,browInnerUp:.25,browDown:.12,eyeWide:.42,cheekSquint:.15}};
const GELERNT={froh:{laecheln:1,browOuterUp:.12,cheekSquint:.25,zu:.25},ueberrascht:{ueberrascht:1,jawOpen:.12},traurig:{traurig:1,zu:.85},wuetend:{wuetend:1,zu:.85,mouthPress:.4},angst:{angst:1}};
export const lidlage={value:[0,0]};      // wie weit das Oberlid gerade unten ist (rechts, links), fuer den Schatten auf dem Auge
export const WAHL=[['auto','Automatisch'],['froh','Freundlich'],['ueberrascht','Überrascht'],['traurig','Traurig'],['wuetend','Wütend'],['angst','Ängstlich']];
const STIMMEN=['ruhig','froh','traurig','wuetend','angst'],WORT={ruhig:'ruhig',froh:'fröhlich',traurig:'traurig',wuetend:'wütend',angst:'ängstlich oder überrascht',lebhaft:'lebhaft',lachen:'lacht',besorgt:'ernst',ueberrascht:'überrascht'};
// Vorsicht: ein falsches wütendes Gesicht stört mehr als ein ausbleibendes
const GEWICHT=[1,1.1,.9,.7,1];
// Lachen: kleines Rechenmodell über Laute, Lautstärketakt (3 bis 6,5 je Sekunde) und Tonhöhe
const LACH={"mu":[0.0918,0.0557,0.0722,0.0345,0.0567,0.0804,0.0477,0.0289,0.0772,0.0472,0.0446,0.0692,0.041,0.0162,0.1682,0.0408,0.01,0.3932,0.2557,0.3338,0.0453,0.4309,0.0538,-0.8733,0.1872,0.1564,0.1308,0.1031],"sd":[0.0647,0.038,0.0394,0.0309,0.0304,0.0312,0.0373,0.0139,0.0389,0.0218,0.0264,0.0317,0.0239,0.0213,0.1435,0.0178,0.0072,0.1764,0.0741,0.0677,0.0225,0.2113,0.2932,0.9797,0.1122,0.0929,0.0807,0.0667],"w":[0.2099,-0.2618,-0.3891,-0.9414,0.3621,0.4829,-1.113,0.4389,-0.7127,-0.0399,0.4327,-0.7893,-0.1291,-0.1533,-0.9478,0.8064,-0.1929,-0.5211,-0.1952,0.1967,-1.4236,0.2616,0.9335,0.4849,0.1476,-0.0244,0.2047,0.1661],"b":-2.0762},TAKT=[3,4,5,6.5];
const NAH=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,1,3];            // Zuordnung für Modelle mit fertigen Laut-Formen
const VIS=['aa','E','I','O','U','PP','SS','TH','DD','FF','kk','nn','RR','CH','sil'].map(k=>'viseme_'+k);
// Namen, unter denen andere Modelle dieselben Bewegungen führen
const AUCH={mouthStretch:['mouthSmileLeft','mouthSmileRight'],mouthUpperUp:['mouthUpperUpLeft','mouthUpperUpRight'],tongueUp:[],grinsen:['lachen'],rund:['mouthFunnel'],spitz:['mouthPucker']};

const rausch=(t,s)=>{const i=Math.floor(t),f=t-i,h=n=>{const x=Math.sin(n*127.1+s*311.7)*43758.5453;return(x-Math.floor(x))*2-1},u=f*f*f*(f*(f*6-15)+10);return h(i)+(h(i+1)-h(i))*u};
const weich=x=>{x=clamp(x);return x*x*(3-2*x)},lidAuf=t=>t<=0?0:t<.09?weich(t/.09):t<.165?1:Math.pow(1-clamp((t-.165)/.16),1.7);
export class Sprechen{
  constructor(){this.teile=[];this.kann=false;this.modus='aus';this.fehler='';this.puffer=this.blob=null;this.name='';this.uhr=()=>performance.now();this.w={};this.ziel=new Float32Array(17);this.laut=0;this.stand=0;this.blink=2.5;this.zeit=0;this.wurzel=null;this.nick=0;this.betont=0;this.sicher=.42;this.hoch=-90;this.tief=0;this.rede=0;this.zusatz={};this.neigung=null;this.wach=false;this.mimik=1;this.wahl='auto';this.stark={froh:0,traurig:0,wuetend:0,angst:0,lebhaft:0,lachen:0,ueberrascht:0,besorgt:0};this.stille()}
  stille(){this.sl=[0,-1.5,-1.5,-1.5,-1.5];this.halt=0;this.ton=null;this.still=0;this.erregt=0;this.schlag=this.stoss=0;this.stossBis=this.stossAb=0;this.soll={froh:0,traurig:0,wuetend:0,angst:0,lebhaft:0,lachen:0,ueberrascht:0,besorgt:0};this.le=new Float64Array(32);this.lp=new Float32Array(17);this.ll=0;this.ln=0;this.lach=0;this.mittel=.5;this.staun=0}
  // erkannte Stimmung als Wort, zum Anzeigen
  get stimmung(){let n='ruhig',m=.25;for(const k in this.stark)if(this.stark[k]>m){m=this.stark[k];n=k}return this.modus==='aus'?'':WORT[n]}
  modell(scene,half){
    this.teile=[];this.gesicht=null;this.wurzel=scene;this.basis=scene.position.clone();this.half=half;const all=new Set;
    scene.traverse(o=>{if(o.isMesh&&o.morphTargetDictionary){this.teile.push(o);for(const k in o.morphTargetDictionary)all.add(k)}});
    this.eigen=VIS.slice(0,14).every(k=>all.has(k));this.kann=this.eigen||all.has('jawOpen');this.mund=[];scene.traverse(o=>{if(o.isMesh&&/Mundinneres/.test(o.name))this.mund.push(o.material)});this.w={};this.lippe=null;scene.traverse(o=>{if(o.userData?.morro?.lippe)this.lippe=o.userData.morro.lippe});if(!this.kann)this.aus()
  }
  async wecken(){                    // muss aus einem Tippen heraus aufgerufen werden
    this.ctx??=new AudioContext({latencyHint:'interactive'});if(this.ctx.state!=='running')await this.ctx.resume().catch(()=>{});
    this.bereit??=(async()=>{const c=this.ctx,b=new URL('./lib/ton/',import.meta.url).href;await c.audioWorklet.addModule(b+'ohr.js');
      // zwei Netze: eines ohne Verzug fürs Mithören, eines mit Vorausschau für Aufnahmen
      const lage=await fetch(b+'stimmung.bin').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);const netz=async f=>{const r=await fetch(b+f);if(!r.ok)throw new Error('Die Lauterkennung fehlt.');const a=await r.arrayBuffer(),k=new Uint32Array(a,0,8),h=new AudioWorkletNode(c,'morro-ohr',{numberOfInputs:1,numberOfOutputs:0,processorOptions:{nach:k[1],vor:k[6],form:[...k.slice(2,2+k[0])],netz:a.slice(32),stimmung:lage}});h.port.onmessage=e=>{if(this.ohr===h)this.hoeren(e.data)};return h};
      [this.ohrLive,this.ohrDatei]=await Promise.all([netz('netz_live.bin'),netz('netz.bin')]);
      this.pan=new PannerNode(c,{panningModel:'HRTF',distanceModel:'inverse',refDistance:.9,rolloffFactor:.8});this.pan.connect(c.destination);this.spaet=new DelayNode(c,{delayTime:.12});this.spaet.connect(this.pan);
    })().catch(e=>{this.bereit=null;throw e});
    return this.bereit
  }
  // reine Musik klingt für das Netz unentschlossen, Sprache eindeutig: danach geht der Mund auf oder bleibt ruhig
  hoeren(d){this.hoch=Math.max(d.db,this.hoch-.05);this.tief=Math.min(d.db,this.tief+.02);this.ziel=d.p;const s=1-d.p[14];this.rede+=(s*step(this.sicher,.27,.37)-this.rede)*.008;let m=0;for(let v=0;v<17;v++)if(v!==14&&d.p[v]>m)m=d.p[v];if(s>.05)this.sicher+=(m/s-this.sicher)*.0124*s;this.laut=d.db<-68?0:d.laut;this.gehoert=this.uhr();if(d.ton)this.lage(d.ton);if(this.ln!=null)this.lachend(d);if(this.laut>.1)this.mittel+=(this.laut-this.mittel)*.004}
  // Lachen erkennen, 100 Mal je Sekunde mit gut einer halben Sekunde Gedächtnis
  lachend(d){const e=this.le,L=LACH,p=d.p,l=d.laut,t=this.ton,A=.016,x=this.ln++/100*2*Math.PI;let k=0,dp=0;const nimm=v=>{e[k]+=A*(v-e[k]);k++};for(let i=0;i<17;i++){dp+=Math.abs(p[i]-this.lp[i]);this.lp[i]=p[i]}
    for(let i=0;i<17;i++)nimm(p[i]);nimm(l);nimm(l*l);nimm(dp);nimm(Math.abs(l-this.ll));nimm(t?.stimme?1:0);nimm(t?.stimme?t.hoch:0);nimm(t?t.kraft:0);for(const f of TAKT)nimm(l*Math.cos(f*x));for(const f of TAKT)nimm(l*Math.sin(f*x));this.ll=l;
    const s=Math.max(e[18]-e[17]*e[17],0),n=Math.sqrt(s+.01);let z=L.b;for(let i=0;i<28;i++){const v=i<18?e[i]:i===18?Math.sqrt(s):i<24?e[i]:Math.hypot(e[i],e[i+4])/n;z+=L.w[i]*clamp((v-L.mu[i])/L.sd[i],-4,4)}
    const q=this.ln>60&&e[17]>.12?1/(1+Math.exp(-z)):0;this.lach+=((q>(+globalThis.LQ||.93)-(this.soll.lachen>.4?.2:0)?1:0)-this.lach)*.02;this.soll.lachen=step(this.lach,.62,.85)}
  // Tonlage -> Stimmung, 50 Mal je Sekunde: über eine gute halbe Sekunde gemittelt, gezeigt wird nur die stärkste, wütend erst bei deutlichem Vorsprung
  lage(t){
    this.ton=t;if(!t.spricht){if(++this.still>75)for(let i=0;i<5;i++)this.sl[i]+=((i?-1.5:0)-this.sl[i])*.008}
    else{this.still=0;for(let i=0;i<5;i++)this.sl[i]+=(Math.log(t.p[i]*GEWICHT[i]+.01)-this.sl[i])*.036}
    const h=this.sl.map((v,i)=>v+(i===this.halt?.22:0)+(i?0:.06)),m=Math.max(...h);this.halt=h.indexOf(m);const q=this.sl.map(v=>Math.exp(v-m)),s=q.reduce((a,v)=>a+v,0),warm=clamp((t.gehoert-1)/3)*step(this.rede,.08,.25),z=this.soll;for(let i=0;i<5;i++)q[i]/=s;
    const e=q[1]+q[3]+q[4];let f=1;for(const[i,a,b]of[[1,.27,.43],[2,.27,.46],[3,.38,.58],[4,.27,.41]]){const v=step(q[i],a,b)*step(h[i]-m,-.3,-.02)*warm;z[STIMMEN[i]]=v;f-=v}
    if(this.lach>.3){const w=1-step(this.lach,.3,.6);for(const n of['traurig','wuetend','angst'])z[n]*=w}
    this.erregt+=(e*warm-this.erregt)*.03;z.lebhaft=step(e,.52,.85)*Math.max(0,f)*warm;
    // Betonung: Stimme springt nach oben oder wird deutlich lauter
    const j=this.uhr(),k=Math.max(t.hoch*.8,(t.hoch+t.kraft)*.55);if(t.stimme&&k>.85&&j>this.stossAb){this.stoss=clamp((k-.5)/1.5,.3,1);this.stossBis=j+130;this.stossAb=j+420+Math.random()*500;if(t.gehoert>5&&k>1.9&&t.hoch>1.6&&this.lach<.25&&j>(this.staunAb||0)){this.staun=j+650;this.staunAb=j+4000}if(this.blink>.15&&Math.random()<.18)this.blink=.05}}
  // was gerade ankommt, damit man sieht, ob das Video laut genug ist
  hoert(){return this.uhr()-(this.gehoert||0)>1500||this.hoch-this.tief<6||this.hoch<-66?'nichts':this.rede>.22?'Sprache':'Geräusche'}
  horch(){this.ohr=this.ohrLive;this.ohr.port.postMessage('neu');this.sicher=.42;this.hoch=-90;this.tief=0;this.rede=0;this.stille()}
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
    this.aus();if(!this.puffer&&this.blob)await this.laden(this.blob,this.name);if(!this.puffer)return false;await this.wecken();const q=this.quelle=new AudioBufferSourceNode(this.ctx,{buffer:this.puffer});this.ohr=this.ohrDatei;q.connect(this.ohr);q.connect(this.spaet);q.onended=()=>{if(this.quelle===q)this.aus()};q.start();this.ohr.port.postMessage('neu');this.sicher=.42;this.rede=0;this.stille();this.modus='datei';return true
  }
  aus(){if(this.modus==='film')this.video?.pause();const q=this.quelle;this.quelle=null;if(q){q.onended=null;try{q.stop?.()}catch{}q.disconnect()}this.strom?.getTracks().forEach(t=>t.stop());this.strom=null;this.modus='aus';this.laut=0}
  ort(p,ohr,q){                     // Klang kommt von dort, wo das Modell steht
    if(!this.pan)return;const l=this.ctx.listener,s=(a,v)=>{if(a)a.value=v};s(this.pan.positionX,p.x);s(this.pan.positionY,p.y);s(this.pan.positionZ,p.z);
    s(l.positionX,ohr.x);s(l.positionY,ohr.y);s(l.positionZ,ohr.z);const f=ohr.clone().set(0,0,-1).applyQuaternion(q),u=ohr.clone().set(0,1,0).applyQuaternion(q);s(l.forwardX,f.x);s(l.forwardY,f.y);s(l.forwardZ,f.z);s(l.upX,u.x);s(l.upY,u.y);s(l.upZ,u.z);
  }
  frame(dt){
    if(!this.kann)return;const an=this.modus!=='aus',jetzt=this.uhr(),z={},p=this.ziel,laut=an&&jetzt-(this.gehoert||0)<200?this.laut:0;this.zeit+=dt;
    const hell=this.erregt,kante=new Float32Array(17);{let s=0;for(let v=0;v<17;v++)s+=kante[v]=p[v]**1.35;for(let v=0;v<17;v++)kante[v]/=s||1}
    const tor=.06+.94*step(this.sicher,.27,.37);const reden=tor*(laut>0||p[14]<.5&&an&&jetzt-(this.gehoert||0)<200?(1-p[14]*.8):0),zu=clamp((p[5]-.12)*2.1)*reden,lz=clamp((p[9]-.12)*1.7)*reden*(1-zu);
    if(this.eigen)for(let v=0;v<17;v++){if(v!==14)mix(z,VIS[NAH[v]],p[v]*reden)}
    else{for(let v=0;v<17;v++)if(v!==5&&v!==9)for(const k in LAUT[v])mix(z,k,LAUT[v][k]*kante[v]*reden*(1-zu)*(k==='jawOpen'?(.50+.32*laut)*(1-.75*lz):k.startsWith('tongue')||k==='biss'?1-lz:(1-.6*lz)*(.75+.35*laut+.12*hell))*1.12);
      z.mouthClose=zu;mix(z,'mouthPress',.35*step(zu,.6,1));mix(z,'mouthRollLower',lz);mix(z,'mouthUpperUp',lz*.3);
      const echt=this.teile.some(m=>'lachen'in m.morphTargetDictionary);if(this.stark.lachen){if(echt)z.jawOpen=(z.jawOpen||0)*(1-Math.max(.9*this.stark.lachen,.5*(this.laechelt||0)));else mix(z,'jawOpen',.34*laut*this.stark.lachen)}const g=.40+.10*hell+.14*this.schlag+.16*(this.stark.lachen||0);z.jawOpen=g*Math.tanh((z.jawOpen||0)/g)}      // weiche Obergrenze: Reden öffnet gut ein Drittel, erst Lachen und Betonung mehr
    // Augen, Brauen und Haltung, damit es lebendig wirkt
    if(an||this.wach){
      this.redet=(this.redet||0)+((laut>.1?1:0)-(this.redet||0))*(1-Math.exp(-dt/1.5));if(this.zusatz.blinzeln&&this.blink>0)this.blink=0;this.blink-=dt;if(this.blink<-.34)this.blink=Math.random()<.13?.05+Math.random()*.09:(2+4*Math.pow(Math.random(),1.25))*(1-.30*this.redet);
      const r=lidAuf(-this.blink),l=lidAuf(-this.blink-.008);z.eyeBlinkRight=r;z.eyeBlinkLeft=l;this.lid=r;if(r){mix(z,'browDown',.07*r);mix(z,'cheekSquint',.06*r)}}
    // Betonung hebt Brauen und Lider kurz an, die Stimmung liegt weich darunter
    const G=this.stark,da=an&&this.ton&&jetzt-(this.gehoert||0)<1500,ls=da?this.soll.lachen*this.mimik:0,kannLach=this.teile.some(m=>'lachen'in m.morphTargetDictionary);this.lautW=(this.lautW||0)+(laut-(this.lautW||0))*(1-Math.exp(-dt/.07));
    if(ls>.05){this.lachZeit=(this.lachZeit||0)+dt;this.lachHalt=.75}else{this.lachHalt=Math.max(0,(this.lachHalt||0)-dt);if(!this.lachHalt)this.lachZeit=0}
    const lz1=ls>.05?ls:this.lachHalt?this.laechelt||0:0,lz2=ls>.05&&this.lachZeit>.25?ls:0,zieh=(n,t,auf,zu)=>{const v=n+'V',c=this[n]||0,m=this[v]=(this[v]??c)+(t-(this[v]??c))*(1-Math.exp(-dt/(t>c?auf:zu)));this[n]=c+(m-c)*(1-Math.exp(-dt/(t>c?auf:zu)));if(this[n]<.001&&!t)this[n]=this[v]=0};zieh('laechelt',lz1,.075,.26);zieh('lachAuf',lz2,.085,.16);
    for(const k in G){if(k==='lachen'&&kannLach){G.lachen=this.lachAuf;continue}const t=k===this.wahl?this.mimik*(1-.8*(kannLach?this.laechelt:0)):k==='besorgt'?(this.wahl==='auto'&&(an||this.wach)?this.mimik*(1-Math.max(da?this.soll.lachen:0,kannLach?this.laechelt:0)):0):k==='lachen'&&da?this.soll.lachen*this.mimik:0,flott=k==='ueberrascht'?.09:k==='lachen'?.24:.5;G[k]+=(t-G[k])*(1-Math.exp(-dt/(t>G[k]?flott:k==='ueberrascht'?.5:.8)));if(G[k]<.001)G[k]=0}
    const st=an&&jetzt<this.stossBis?this.stoss:0;this.schlag+=(st-this.schlag)*(1-Math.exp(-dt/(st>this.schlag?.07:.26)));
    if(an){this.betont+=((laut>.8?1:0)-this.betont)*(1-Math.exp(-dt*2.2));const h=this.schlag*(1-.7*G.wuetend);mix(z,'browInnerUp',h*.55+(this.ton?0:this.betont*.5));mix(z,'browOuterUp',h*.6);mix(z,'eyeWide',h*.28);mix(z,'browDown',this.schlag*.25*G.wuetend);mix(z,'cheekSquint',.12*(z.jawOpen||0))}else this.betont=0;
    const rund=clamp((z.mouthPucker||0)+(z.mouthFunnel||0)+(z.rund||0)+(z.spitz||0)),frei=(1-.8*zu)*(1-.6*rund)*(1-.5*lz),n=this.zeit;let nr=0;
    const da_=k=>this.teile.some(m=>k in m.morphTargetDictionary);
    for(const k in AUSDRUCK){nr++;const g=G[k];if(!g&&!(k==='lachen'&&kannLach&&this.laechelt))continue;
      if(GELERNT[k]&&da_(k==='froh'?'laecheln':k)){const l=g*(1+.06*rausch(n*.45,20+nr)),A=GELERNT[k],ruhig=(1-step(laut,.03,.18))*(this.zusatz.jawOpen>.02?0:1);for(const j in A){if(j==='zu')z.mouthClose=Math.max(z.mouthClose||0,A.zu*g*ruhig*(1-Math.min(1,z.jawOpen||0)));else if(j==='mouthPress'||j==='jawOpen')mix(z,j,A[j]*l*ruhig);else z[j]=(z[j]||0)+A[j]*l*(j in GELERNT||j==='laecheln'?1-.35*Math.min(1,(z.jawOpen||0)+zu*.5):1)}continue}
      if(k==='lachen'&&kannLach){z.lachen=g*(.50+.30*this.lautW+.03*rausch(n*1.3,11))*(1-.5*zu);z.laecheln=Math.max(z.laecheln||0,.85*this.laechelt)*(1-z.lachen)*(1-.35*zu);const s=.12*g;mix(z,'cheekSquint',.55*g);mix(z,'eyeSquint',.40*g);z.eyeBlinkLeft=Math.max(z.eyeBlinkLeft||0,s);z.eyeBlinkRight=Math.max(z.eyeBlinkRight||0,s);continue}      // Lachen aus dem Video gelernt
      const l=g*(1+.10*Math.sin(n*.83+nr*2)+.07*Math.sin(n*1.9+nr)),A=AUSDRUCK[k];for(const j in A.m)mix(z,j,A.m[j]*l*frei);for(const j in A)if(j!=='m')mix(z,j,A[j]*l)}
    if(G.wuetend>.2&&laut<.1)mix(z,'mouthPress',.45*G.wuetend);
    // Berührung und Blick dazumischen
    if(this.vorgabe){const m=this.vorgabeM;for(const k of new Set([...Object.keys(z),...Object.keys(this.vorgabe)]))z[k]=(z[k]||0)*(1-m)+(this.vorgabe[k]||0)*m;
      // Kamera zeigt Vokale und Öffnung, das eigene Mikrofon die Laute, die man kaum sieht. Widerspricht das Bild, gewinnt das Bild
      const t=einstellungen.live.ton*m*(this.modus==='mikro'?1:0);if(t>0&&!this.eigen){const j=z.jawOpen||0,eng=1-step(j,.28,.60),max=(k,v)=>{if(v>(z[k]||0))z[k]=v},n=reden*(1-zu)*(1-lz),f=lz*eng*t,b=zu*(1-step(j,.12,.35))*t,ss_=clamp(kante[6]*1.4)*n*(1-step(j,.42,.70))*t,sch=clamp(kante[13]*1.4)*n*(1-step(j,.42,.70))*t;
        max('mouthRollLower',f);max('mouthUpperUp',.30*f);if(f>0)z.mouthClose=(z.mouthClose||0)*(1-f);max('mouthClose',b);
        max('biss',Math.max(.8*ss_,.7*sch));max('mouthLowerDown',.40*ss_*(1-(z.mouthLowerDownLeft||0)));max('mouthFunnel',.7*sch*(1-(z.rund||0)-(z.spitz||0)));if(ss_+sch>0){const q=clamp(ss_+sch);z.mouthClose=(z.mouthClose||0)*(1-q);z.jawOpen=(z.jawOpen||0)*(1-.8*q)}
        const zu_=Math.max((LAUT[8].tongueUp||0)*kante[8],(LAUT[11].tongueUp||0)*kante[11])*1.3*n*t;max('tongueUp',zu_);if(zu_>.05)max('jawOpen',.12*clamp(zu_*3))}}
    const x=this.zusatz;for(const k in x){if(k==='blinzeln')continue;const v=x[k]||0,c=z[k]||0;z[k]=k==='jawOpen'?(c>=1?c:Math.min(1,c+v*(1-c))):Math.max(c,v)}if(x.mouthClose)z.jawOpen=(z.jawOpen||0)*(1-x.mouthClose);
    // Nicht überdehnen: Obergrenzen je Form, gerundete Lippen ziehen nicht in die Breite, Mundwinkel teilen sich eine Gesamtbreite
    {const live=this.vorgabeM>=.5,g=live?einstellungen.live.grenzen:einstellungen.grenzen,ru=clamp((z.rund||0)+(z.spitz||0)+.7*(z.mouthFunnel||0));for(const k in g)if(k!=='breite'&&z[k]>g[k])z[k]=g[k];
      for(const k of['mouthStretch','mouthSmile','mouthSmileLeft','mouthSmileRight'])if(z[k])z[k]*=1-(live?.45:.85)*ru;
      const la=Math.max(z.laecheln||0,z.grinsen||0,z.lachen||0),sm=(z.mouthSmile||0)+Math.max(z.mouthSmileLeft||0,z.mouthSmileRight||0),b=(z.mouthStretch||0)+sm,frei=Math.max(0,g.breite-la);if(b>frei&&b>0)for(const k of['mouthStretch','mouthSmile','mouthSmileLeft','mouthSmileRight'])if(z[k])z[k]*=frei/b;
      if(z.rund+z.spitz>1.05){const q=1.05/(z.rund+z.spitz);z.rund*=q;z.spitz*=q}}
    // Ruhe: Mund ganz schließen, sobald es länger still ist. Finger am Mund, Staunen und Lachen dürfen ihn offen halten
    {const r=einstellungen.ruhe,still=reden<.12||p[14]>.8||laut<.02;this.stillSeit=still?(this.stillSeit||0)+dt:0;const s=this.stark,offen=clamp(Math.max((this.zusatz.jawOpen||0)*12,this.vorgabeM>=.5?1:this.vorgabeM||0,(s.ueberrascht||0)*1.2,(s.lachen||0)*1.4)),soll=this.stillSeit>r.nach?r.schliessen*(1-offen):0;
      this.ruheZu=(this.ruheZu||0)+(soll-(this.ruheZu||0))*(1-Math.exp(-dt/((soll?r.dauer:.05)*.5)));const q=this.ruheZu;if(q>.002){z.mouthClose=Math.max(z.mouthClose||0,q);for(const k of['jawOpen','mouthUpperUp','mouthLowerDown','mouthStretch','mouthFunnel'])if(z[k])z[k]*=1-q}}
    // F und V: nicht weiter öffnen als bis kurz hinter den Kontakt. Beim Nachmachen gilt der Kiefer der Person
    if(einstellungen.fv.an){const g=step(z.mouthRollLower||0,.45,.85)*(this.vorgabeM>=.5?1-step(z.jawOpen||0,.25,.45):1)*(1-clamp(z.mouthClose||0)),o=fvKontakt(z.mouthRollLower,z.mouthClose)+einstellungen.fv.spiel;if((z.jawOpen||0)>o)z.jawOpen+=(o-z.jawOpen)*g}
    const fvJetzt=einstellungen.fv.an&&(z.mouthRollLower||0)>.45&&(z.mouthRollLower||0)>(z.mouthClose||0);
    const gl=einstellungen.glaettung,fix=this.modus==='datei'?1:.45,W=this.w;for(const k of new Set([...Object.keys(W),...Object.keys(z)])){
      const t=z[k]||0,c=W[k]||0,auge=k.startsWith('eyeBlink'),tau=auge||this.vorgabeM>.5?.012:/^eye(Wide|Squint)/.test(k)?.07:/^(brow|cheek|nose|mouth(Smile|Frown)(L|R))/.test(k)?.08:fix*(k==='mouthClose'||k==='mouthRollLower'?gl.verschluss[t>c?0:1]:k==='rund'||k==='spitz'?gl.rundung[t>c?0:1]:k==='lachen'?.09:k.startsWith('tongue')||k==='biss'?gl.zunge[t>c?0:1]/fix:k==='jawOpen'?(zu>.35||fvJetzt?.03:gl.kiefer[t>c?0:1]*(1-.35*(this.stark.lachen||0))):gl.lippen[t>c?0:1]);W[k]=c+(t-c)*(1-Math.exp(-dt/tau));if(W[k]<.0005&&!t)W[k]=0}
    // Mindestwert nach der Glättung, damit der Kiefer auch bei schnellem F nicht hinterherhinkt
    if(fvJetzt)W.mouthClose=Math.min(W.mouthClose||0,1-clamp(W.mouthRollLower||0));      // nach M, B, P gibt die Lippe den Verschluss ans F ab
    {const m=fvKontakt(W.mouthRollLower,W.mouthClose);if(m>(W.jawOpen||0))W.jawOpen=m}
    for(const s of['Left','Right']){const b=clamp(W['eyeBlink'+s]||0);W['eyeHalf'+s]=4*b*(1-b);lidlage.value[s==='Right'?0:1]=b*15.5-5.6*(W['eyeWide'+s]||W.eyeWide||0)*(1-b)+2.6*(W['eyeSquint'+s]||W.eyeSquint||0)*(1-b)}
    delete W.zungeRaus;delete W.zungeSeite;
    const lid=1-clamp(Math.max(W.eyeBlinkLeft||0,W.eyeBlinkRight||0)*1.15);
    for(const m of this.teile){const d=m.morphTargetDictionary,I=m.morphTargetInfluences,Z=this.sum??=new Map;Z.clear();const leg=(i,v)=>Z.set(i,(Z.get(i)||0)+v);
      for(const k in W){let v=W[k];if(/^eye(Wide|Squint)/.test(k))v*=lid;if(k in d)leg(d[k],v);else{const l=d[k+'Left'],r=d[k+'Right'];if(l!=null)leg(l,v);if(r!=null)leg(r,v);if(l==null&&r==null)for(const a of AUCH[k]||[])if(d[a]!=null)leg(d[a],v*.6)}}
      for(const[i,v]of Z)I[i]=clamp(v,0,i===d.browInnerUp?1.6:i===d.eyeWideLeft||i===d.eyeWideRight?1.7:i===d.jawOpen?1.35:i===d.browOuterUpLeft||i===d.browOuterUpRight?1.5:i===d.mouthLowerDownLeft||i===d.mouthLowerDownRight?1.4:1.1)}
    const lp=this.lippe,ge=this.gesicht??=this.teile.find(m=>m.name==='Gesicht');if(lp&&ge){const y=[...lp.y],D=ge.morphTargetDictionary,I=ge.morphTargetInfluences;for(const k in lp.d){const v=I[D[k]]||0;if(v)for(let i=0;i<3;i++)y[i]+=v*lp.d[k][i]}for(const m of this.mund)m.userData.uDach?.value.set(y[0],y[1],y[2],lp.x)}
    for(const m of this.mund)m.color.setScalar(1+.15*clamp(W.jawOpen||0));          // offener Mund: mehr Licht fällt hinein
    // ganz leichte Bewegung um den unteren Rand
    const a=an?1:this.wach?.45:0;this.nick+=(a-this.nick)*(1-Math.exp(-dt*2));if(this.wurzel&&this.half){const t=this.zeit,g=this.nick,G=this.stark,u=.75+.7*this.erregt,lg=this.lachAuf||0,rx=g*(u*(.013*rausch(t*.34,1)+.005*rausch(t*.93,2))+.0035*Math.sin(t*1.5+.5*rausch(t*.2,3))+.045*this.schlag+(this.ton?0:.016*this.betont)+.012*(W.jawOpen||0)*rausch(t*1.7,4)+lg*(.030*((this.lautW||0)-.45)-.018)+.050*G.traurig+.022*G.wuetend-.020*G.angst-.012*G.froh),ry=g*u*(.024*rausch(t*.27+5,5)+.008*rausch(t*.8,6)),rz=g*(u*(.013*rausch(t*.23,7)+.004*rausch(t*.7,8))+.018*G.traurig+.012*G.froh*rausch(t*.3,9)+.014*lg*rausch(t*.6,10)),e=this.neigung,s=this.wurzel,h=this.half.y,p=this.basis;
      s.rotation.set(rx+(e?.x||0),ry+(e?.y||0),rz+(e?.z||0));s.position.set(0,h,0).add(p).applyEuler(s.rotation);s.position.y-=h}
  }
}
