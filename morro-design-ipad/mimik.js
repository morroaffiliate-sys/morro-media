// Überträgt die Mimik der Person vor der Kamera auf die Bewegungsformen des Modells
import {zunge} from './zunge.js';
import {PKT,Griffe} from './griffe.js';
import {einstellungen} from './einstellungen.js';
const klemm=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(x,a,b)=>{x=klemm((x-a)/(b-a));return x*x*(3-2*x)};
const url=new URL('./lib/seh/',import.meta.url).href;
// Brauenhöhe und Lidöffnung aus den Gesichtspunkten, unabhängig von Abstand und Hauptneigung
function brauen(B,w,h){if(!B)return{};const P=B.map(p=>[p[0]*w,p[1]*h,p[2]*w]),u=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],l=a=>Math.sqrt(d(a,a)),e=a=>{const n=l(a)||1;return a.map(v=>v/n)},mi=(a,b)=>a.map((v,i)=>(v+b[i])/2),x=e(u(P[12],P[5]));let y=u(P[14],P[15]);const k=d(y,x);y=e(y.map((v,i)=>v-k*x[i]));
  const cr=mi(P[5],P[6]),cl=mi(P[12],P[13]),iod=l(u(cr,cl))||1,o={};for(const[s,i,c]of[['Right',0,cr],['Left',7,cl]]){o['qin'+s]=d(u(P[i],c),y)/iod;o['qmi'+s]=d(u(P[i+1],c),y)/iod;o['qau'+s]=d(u(P[i+2],c),y)/iod;o['qauf'+s]=l(u(P[i+3],P[i+4]))/(l(u(P[i+5],P[i+6]))||1)}return o}
// Lidspalte des Modells bei Lidwert 0, .1, .2 bis 1, am gerenderten Gesicht mit derselben Erkennung gemessen
const LID=[.2925,.2815,.2685,.2485,.211,.169,.1275,.0965,.0795,.0705,.0655],lidwert=t=>{if(t>=LID[0])return 0;for(let i=1;i<11;i++)if(t>=LID[i])return(i-1+(LID[i-1]-t)/(LID[i-1]-LID[i]))/10;return 1};
export class Mimik{
  constructor(){this.gitter=new Griffe();this.neu();this.staerke=1;this.spiegel=true;this.dreh={x:0,y:0,z:0};this.soll={x:0,y:0,z:0};this.m=0;this.z={};this.alt={};this.ms=0;this.laeuft=false;this.fehler=''}
  neu(){this.ruhe=null;this.sammel=[];this.t0=0;this.gitter.neu()}            // Ruhegesicht neu messen
  async laden(){return this.bereit??=new Promise((ok,no)=>{const fertig=()=>{this.laeuft=true;ok()};
    const selbst=async()=>{try{const{FaceLandmarker}=await import(url+'vision_bundle.mjs');this.F=await FaceLandmarker.createFromOptions({wasmLoaderPath:url+'vision_wasm_internal.js',wasmBinaryPath:url+'vision_wasm_internal.wasm'},{baseOptions:{modelAssetPath:url+'mimik.task',delegate:'CPU'},runningMode:'VIDEO',numFaces:1,outputFaceBlendshapes:true,outputFacialTransformationMatrixes:true});fertig()}catch(e){this.bereit=null;no(e)}};
    try{const w=new Worker(new URL('./seher.js',import.meta.url),{type:'module'}),uhr=setTimeout(()=>{w.terminate();selbst()},25000);
      w.onerror=e=>{clearTimeout(uhr);w.terminate();if(!this.laeuft)selbst()};w.onmessage=e=>{const d=e.data;if(d.art==='bereit'){clearTimeout(uhr);this.arbeiter=w;fertig()}else if(d.art==='fehler'){clearTimeout(uhr);console.warn(d.text);w.terminate();selbst()}else{this.wartet=false;this.ms+=(d.ms-this.ms)*.2;this.fertig?.(d.g)}};w.postMessage({art:'start'})}catch{selbst()}})}
  // schickt ein Kamerabild los; das Ergebnis kommt über this.fertig
  schicken(v,t){if(!this.laeuft||this.wartet)return;this.wartet=true;
    if(this.arbeiter)createImageBitmap(v).then(b=>this.arbeiter.postMessage({bild:b,t},[b])).catch(()=>this.wartet=false);
    else{const t0=performance.now();let g=null;try{const r=this.F.detectForVideo(v,t),L=r.faceLandmarks[0];if(L){const W={};for(const c of r.faceBlendshapes[0].categories)W[c.categoryName]=c.score;Object.assign(W,zunge(v,L,v.videoWidth,v.videoHeight,t));g={W,L:[468,473,13,14,10,152,234,454,33,133,263,362,61,291,78,308,0,17].map(i=>[L[i].x,L[i].y,L[i].z]),B:[107,105,70,159,145,33,133,336,334,300,386,374,263,362,10,152].map(i=>[L[i].x,L[i].y,L[i].z]),P:PKT.map(i=>[L[i].x,L[i].y,L[i].z]),M:[...r.facialTransformationMatrixes[0].data]}}}catch{}this.ms+=(performance.now()-t0-this.ms)*.2;this.wartet=false;this.fertig?.(g)}}
  nehmen(g,w,h,t){
    if(!g){if(t-(this.da||0)>400)this.sichtbar=false;return}this.da=t;this.sichtbar=true;const W=g.W,L=g.L,d=(a,b)=>Math.hypot((L[a][0]-L[b][0])*w,(L[a][1]-L[b][1])*h),M=g.M;
    W.spalt=d(2,3)/Math.max(1,d(4,5));const haupt={x:Math.atan2(-M[9],M[10]),y:Math.asin(klemm(M[8],-1,1)),z:Math.atan2(-M[4],M[0])};haupt.y=Math.atan2(M[8],M[10]);
    Object.assign(W,brauen(g.B,w,h));const dun=W.dunkel,zah=W.zahn;delete W.dunkel;delete W.zahn;
    // Ruhegesicht: ruhigste Werte der ersten Sekunde, danach wandern sie ganz langsam nach unten mit
    if(!this.ruhe){this.t0||=t;this.sammel.push({...W,_x:haupt.x,_y:haupt.y,_z:haupt.z});this.gitter.spiegel=this.spiegel;this.gitter.nehmen(g.P,w,h,false);if(t-this.t0<900||this.sammel.length<8)return;const R={};for(const k in this.sammel[0]){const a=this.sammel.map(s=>s[k]).sort((a,b)=>a-b);R[k]=a[Math.floor(a.length*(k[0]==='_'||k[0]==='q'?.5:.4))]}R.qaufLeft=klemm(R.qaufLeft,.2,.45);R.qaufRight=klemm(R.qaufRight,.2,.45);for(const k in R)if(k[0]!=='_'&&k[0]!=='q')R[k]=Math.min(R[k],k.startsWith('eyeBlink')?.45:.5);this.ruhe=R;this.sammel=[]}
    this.gitter.spiegel=this.spiegel;this.gitter.staerke=this.staerke;this.gitter.nehmen(g.P,w,h,true,haupt.y-this.ruhe._y,haupt.x-this.ruhe._x);
    const R=this.ruhe,dtm=Math.min(.2,(t-(this.vorher||t))/1000);this.vorher=t;for(const k of['x','y','z']){const w=haupt[k]-R['_'+k];R['_'+k]+=w*(1-Math.exp(-dtm/(Math.abs(w)>.12?6:14)))}for(const k in W)if(k[0]!=='q'&&W[k]<R[k])R[k]+=(W[k]-R[k])*.03;
    // Brauenhöhe und Lidöffnung in Ruhe wandern langsam mit, weite Ausschläge kaum
    for(const k in W)if(k[0]==='q'){const d=W[k]-R[k],au=k.startsWith('qauf');if(!au||d>-.09)R[k]+=d*(1-Math.exp(-dtm/(au&&d>0?(this.hoch>.4?25:5):au?(d<-.04?240:20):Math.abs(d)>.045?40:14)))}
    const v=(k,g=1,tot=.05)=>klemm((W[k]-R[k]-tot)/Math.max(.25,1-R[k]-tot)*g*this.staerke,0,1),m=(k,g,tot)=>(v(k+'Left',g,tot)+v(k+'Right',g,tot))/2,z={},S=this.spiegel?{Left:'Right',Right:'Left'}:{Left:'Left',Right:'Right'};
    const paar=(ziel,k,g,tot)=>{for(const s in S)z[ziel+S[s]]=v(k+s,g,tot)};
    // Lider: voll zu, sobald die Person sie schließt; kleine Unterschiede zwischen den Augen sind nur Messfehler
    const SE=['Left','Right'],zuL={},spalt={},sq={},wei={},bi={},ba={},bd={};for(const s of SE){const a=W['qauf'+s],a0=R['qauf'+s],ab=.05*Math.max(0,W['eyeLookDown'+s]-R['eyeLookDown'+s]);spalt[s]=klemm((a+ab-.07)/Math.max(.10,a0-.07)/.88);sq[s]=v('eyeSquint'+s,.8,.10);wei[s]=klemm(.3+(a-a0-.012)/.05*this.staerke,0,1.3);
      const di=W['qin'+s]-R['qin'+s],da=(W['qmi'+s]-R['qmi'+s])*.4+(W['qau'+s]-R['qau'+s])*.6,tot=(x,t)=>Math.sign(x)*Math.max(0,Math.abs(x)-t);ba[s]=klemm((.8*tot(da,.008)/.066+.2*v('browOuterUp'+s,1.05))*this.staerke,0,1.15);bi[s]=(.85*(tot(di,.008)-.026*ba[s])/.048+.15*v('browInnerUp',1.2))*this.staerke;ba[s]*=1.3;bi[s]*=1.25;bd[s]=klemm((Math.max(0,-tot(di+.35*Math.max(0,.7-spalt[s])*.08,.012))/.07*.7+.55*v('browDown'+s,1.25))*this.staerke*(1-klemm(ba[s]-.5)),0,1.1)}
    // das gelernte Lachen hebt Brauen und kneift Lider schon selbst
    const lw=Math.min(v('mouthSmileLeft',1.15),v('mouthSmileRight',1.15))*ss(W.spalt,.06,.16);for(const s of SE){ba[s]*=1-.55*lw}
    this.hoch=(ba.Left+ba.Right)/2+Math.max(0,bi.Left+bi.Right)/2;
    // beide Seiten gleich, solange kein klares einseitiges Signal da ist
    // Lidspalte 1:1: so weit offen wie bei der Person, erst wirklich geschlossene oder zugekniffene Augen gehen ganz zu
    {const d=Math.abs(spalt.Left-spalt.Right),k=ss(d,.10,.20),mi=(spalt.Left+spalt.Right)/2,g=[spalt.Left,spalt.Right];for(const s of SE){const p=mi+(spalt[s]-mi)*k,o=s==='Left'?g[1]:g[0],bl=W['eyeBlink'+s],zu=Math.max(1-ss(p,.07,.17),ss(bl,.48,.62)*(1-ss(p,.28,.42)),ss(o-p,.28,.48)*(1-ss(p,.30,.45)));sq[s]=Math.min(sq[s],Math.max(0,1-p)/.26*.8);const t=(.0655+.227*p)/(1-.26*sq[s]);zuL[s]=lidwert(t);zuL[s]+=(1-zuL[s])*zu}}
    const eins=(o,g)=>{const m=(o.Left+o.Right)/2,k=ss(Math.abs(o.Left-o.Right),g,g*1.9);for(const s of SE)o[s]=m+(o[s]-m)*k};eins(wei,.3);eins(ba,.28);eins(bd,.25);
    for(const s of SE){z['eyeBlink'+S[s]]=zuL[s];z['eyeWide'+S[s]]=Math.max(wei[s],.6*v('eyeWide'+s,1.3))*(1-zuL[s]);z['eyeSquint'+S[s]]=sq[s]*(1-ss(zuL[s],.7,.95));z['browOuterUp'+S[s]]=ba[s];z['browDown'+S[s]]=bd[s]}z.browInnerUp=klemm((bi.Left+bi.Right)/2,0,1.5);paar('noseSneer','noseSneer',1.4);
    // Lächeln und Lachen nutzen die gelernten Formen, Unterschiede links/rechts kommen dazu
    const sp=Math.max(0,W.spalt-Math.min(R.spalt,.03)),sl=v('mouthSmileLeft',1.15),sr=v('mouthSmileRight',1.15),sm=Math.min(sl,sr),schrei=ss(W.jawOpen,.28,.50)*(1-ss(sm,.80,.98)),s=sm*(1-.75*schrei),auf=ss(sp,.02,.10),lach=s*auf;
    // Zähne aufeinander oder Kiefer offen: entscheidet, wie viel Dunkles zwischen den Lippen zu sehen ist
    const bz=dun==null?this.bz||0:(1-ss(dun,.10,.34))*ss(zah,.25,.50)*(1-ss(W.jawOpen,.10,.25));this.bz=(this.bz||0)+(bz-(this.bz||0))*.4;const biss=this.bz*ss(sp,.015,.05),kief=sp*(1-.92*biss);
    z.grinsen=lach*1.1;z.biss=biss;z.laecheln=Math.min(1,s*(1-lach)*1.05);z['mouthSmile'+S.Left]=(sl-s)*.8;z['mouthSmile'+S.Right]=(sr-s)*.8;const cs=s*.45;z.cheekSquintLeft=z.cheekSquintRight=cs;
    // Kiefer nach der wirklichen Mundöffnung, geschlossene Lippen auch beim Modell schließen
    // Mundbreite im Verhältnis zum Augenabstand sagt, wie stark die Lippen gerundet sind
    const d3=(a,b)=>Math.hypot((L[a][0]-L[b][0])*w,(L[a][1]-L[b][1])*h,(L[a][2]-L[b][2])*w),mb=d3(12,13)/Math.max(1,d3(8,10));if(this.brR!==R){this.brR=R;this.br0=klemm(mb,.50,.66)}this.br0+=(klemm(mb,.50,.66)-this.br0)*(1-Math.exp(-dtm/25));
    const schmal=klemm((1-mb/this.br0)/.36),rund=Math.max(v('mouthPucker',.85,.08),v('mouthFunnel',.8,.08)),kr=klemm(Math.max(schmal*ss(rund,.08,.30)*1.05,rund*.55*ss(schmal,.05,.30)))*(1-.7*s),offen=ss(sp,.008,.040);
    z.rund=kr*offen*klemm(.35+sp*9);z.spitz=kr*(1-offen);
    // Kussmund: gespitzt und fast zu. Der Übergang zum U und O richtet sich nach dem wirklichen Lippenspalt
    // Mundwinkel im Verhältnis zur Lippenmitte: unter der Mitte heißt traurig oder angespannt
    {const D=this.gitter.D;if(D){const c=(D[0][1]+D[10][1])/2-(D[16][1]+D[26][1])/2,t=ss(c,3,13)*(1-ss(sm,.1,.3))*(1-kr)*.9;for(const q of['Left','Right'])z['mouthFrown'+q]=Math.max(z['mouthFrown'+q]||0,t)}}
    const lsp=this.gitter.spalt,ku=lsp==null?0:ss(kr,.45,.75)*(1-ss(lsp,5,14))*(1-ss(W.jawOpen,.12,.25));z.kuss=kr*ku;z.rund*=1-ku;z.spitz*=1-ku;
    z.jawOpen=klemm((kief-.075*z.rund-.045*lach)*5,0,1.3)*(1-.4*z.rund);z.mouthClose=(1-ss(sp,.003,.030))*einstellungen.live.schliessen*(1-.5*s)*(1-kr);
    z.mouthPucker=v('mouthPucker',.5,.08)*(1-s)*(1-kr);z.mouthFunnel=v('mouthFunnel',.5,.08)*(1-.8*s)*(1-kr);z.mouthStretch=Math.max(m('mouthStretch',1.3),.9*biss*(1-s));paar('mouthFrown','mouthFrown',1.7,.03);paar('mouthPress','mouthPress',1,.08);
    z.mouthRollLower=v('mouthRollLower',.8,.08);z.mouthShrugLower=v('mouthShrugLower',.8,.08);z.mouthUpperUp=m('mouthUpperUp',1.05,.08)*(1-s)*(1-rund);paar('mouthLowerDown','mouthLowerDown',1.1,.06);for(const q of['Left','Right'])z['mouthLowerDown'+q]=Math.max(z['mouthLowerDown'+q]*(1-.6*s*(1-biss)),biss*klemm((sp-.05*lach-.02)*14,0,1.35));
    // F und V: obere Zähne sichtbar, der Kiefer bleibt aber fast zu. Beim S steht er etwas offen, beim Lächeln und Zähnefletschen ziehen die Winkel
    {const e=einstellungen.live,ki=W.jawOpen-R.jawOpen,ob=m('mouthUpperUp',1,0),zug=Math.max(v('mouthStretchLeft',1,0),v('mouthStretchRight',1,0)),bi_=zah==null?ss(v('mouthRollLower',1,.05),.12,.35)*(1-ss(sp,.02,.05)):ss(zah,.15,.30)*(1-ss(zah,.74,.90))*ss(sp,.018,.042);
      const f=e.fv*bi_*(1-ss(ki,e.fvKiefer[0],e.fvKiefer[1]))*(1-ss(sp,.085,.12))*(1-ss(sm,.15,.40))*(1-ss(zug,.08,.20))*ss(ob,.05,.15)*(1-ss(ob,.48,.68))*(1-kr);this.fvRoh=f;this.fv=(this.fv||0)+(f-(this.fv||0))*.65;const q=this.fv<.12?0:this.fv;
      if(q){z.mouthRollLower=Math.max(z.mouthRollLower,q);z.mouthClose*=1-q;z.biss*=1-q;z.mouthStretch*=1-.8*q;z.mouthLowerDownLeft*=1-q;z.mouthLowerDownRight*=1-q;z.mouthShrugLower*=1-q;z.jawOpen*=1-.6*q}}
    const zr=W.zungeRaus||0,zg=(W.zunge||0)*(1-ss(zr,0,.4)),zi=(W.zungeInnen||0)*(1-ss(zr,0,.4)),za=Math.max(zg,zi);z.tongueVor=zg;z.tongueUp=zi*.9;if(za>0){z.jawOpen=Math.max(z.jawOpen,.24*za);z.mouthClose*=1-za}
    // Zunge raus: Lippen und Kiefer machen Platz. Die Lippenpunkte liegen dann auf der Zunge und taugen nicht als Maß
    z.zungeRaus=zr;z.zungeSeite=(W.zungeX||0)*(this.spiegel?-1:1);this.gitter.zunge=zr>0?1:0;if(zr>0){z.mouthClose=0;z.biss=0;z.mouthRollLower=0;z.mouthShrugLower=0;z.mouthPucker*=.3;z.mouthFunnel*=.3;z.rund=0;z.spitz=0}
    // Kiefer aus der wirklichen Bewegung des Kinns, die Mundöffnung hilft nur noch mit
    {const k=this.gitter.kiefer;if(k!=null&&einstellungen.live.gitter.an){const u=this.gitter.D?this.gitter.D[26][1]:0,ul=klemm((u-4)/56,0,1.2)*(1-biss)*(1-.6*lach);{const roh=z.jawOpen,mk=.4*(1-klemm(lach*1.4))*(1-ss(roh,.3,.6));z.jawOpen=Math.max(ul*.62*(1-lach),Math.min(roh*1.15+.04,roh*(1-mk)+k*mk))}z.jawOpen*=(1-.6*(this.fv<.12?0:this.fv))}}
    if(zr>0)z.jawOpen=klemm(z.jawOpen,.40,.56);
    // Gerundet: der Kiefer öffnet nur so weit, wie die Lippen der Person wirklich auseinander sind
    else if(lsp!=null&&kr>.25){const soll=klemm((lsp-26*z.rund-10*z.spitz-4)/40,0,1),q=ss(kr,.25,.6);z.jawOpen+=(Math.min(z.jawOpen,soll)-z.jawOpen)*q;z.mouthClose*=1-ku}
    // Nase rümpfen und Augen zukneifen: die Erkennung meldet es nicht, es zeigt sich an Lidern und gesenkten Brauen
    {const sL=v('eyeSquintLeft',1,0),sR=v('eyeSquintRight',1,0),b=(z.browDownLeft+z.browDownRight)/2,ziel=ss((sL+sR)/2,.20,.42)*ss(b,.06,.28)*(1-ss(sm,.2,.5));this.knf=(this.knf||0)+(ziel-(this.knf||0))*.5;const k=this.knf;for(const s of['Left','Right']){z['noseSneer'+s]=Math.max(z['noseSneer'+s]||0,1.1*k);z['browDown'+s]=Math.max(z['browDown'+s],Math.min(1.1,z['browDown'+s]+.7*k));z.browInnerUp*=1-.5*k;z['browOuterUp'+s]*=1-.7*k;z['cheekSquint'+s]=Math.max(z['cheekSquint'+s]||0,.8*k);const p=spalt[s==='Left'?S.Left:S.Right],q=k*(1-ss(p,.27,.42));z['eyeBlink'+s]+=(1-z['eyeBlink'+s])*q}}
    this.z=z;const f=this.spiegel?-1:1;this.soll={x:klemm((haupt.x-R._x)*.9,-.32,.32),y:klemm((haupt.y-R._y)*.85*f,-.50,.50),z:klemm((haupt.z-R._z)*.95*f,-.36,.36)}
  }
  // jedes Bild: weich zwischen den Messungen, ruhige Werte stärker geglättet als schnelle
  tick(dt,an){
    const ziel=an&&this.sichtbar&&this.ruhe?1:0;this.m+=(ziel-this.m)*(1-Math.exp(-dt/(ziel?.25:.5)));if(this.m<.002&&!ziel){this.m=0;return null}
    for(const k in this.z){const c=this.alt[k]||0,t=this.z[k],w=Math.abs(t-c),tau=k.startsWith('eyeBlink')?(t>c?.010:.042):k.startsWith('brow')?.045+.12*(1-ss(w,.03,.22)):/^(jaw|mouth|rund|spitz|la|gri|biss)/.test(k)?.020+(.055+.05*((this.gitter.neig||1)-1))*(1-ss(w,.02+.012*((this.gitter.neig||1)-1),.16+.03*((this.gitter.neig||1)-1))):.03+.09*(1-ss(w,.02,.20));this.alt[k]=c+(t-c)*(1-Math.exp(-dt/(tau*einstellungen.live.traegheit)))}
    // Weg der Zunge: erst flach zwischen die Zähne, dann über die Lippe
    {const a=this.alt,z=this.zungeW=(this.zungeW||0)+((this.z.zungeRaus||0)-(this.zungeW||0))*(1-Math.exp(-dt/.055)),x=this.zungeX=(this.zungeX||0)+((this.z.zungeSeite||0)-(this.zungeX||0))*(1-Math.exp(-dt/.06)),q=ss(z,.28,.9);if(z>.004){a.tongueVor=Math.max((this.z.tongueVor||0)*(1-q),ss(z,.02,.32)*(1-q));a.tongueOut=q*Math.min(1,.25+z);a.tongueUp=(a.tongueUp||0)*(1-ss(z,0,.2));a.jawOpen=Math.max(a.jawOpen||0,.34*ss(z,.0,.25));a.mouthClose=(a.mouthClose||0)*(1-ss(z,0,.2))}else a.tongueOut=0;this.zungeQ=q}
    for(const k of['x','y','z'])this.dreh[k]+=(this.soll[k]*this.m-this.dreh[k])*(1-Math.exp(-dt/.09));return this.alt}
}
