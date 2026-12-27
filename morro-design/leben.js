// Blickkontakt und Berührung: Augen folgen, Haut gibt nach, Modell federt, deine Hand bleibt davor sichtbar
import * as THREE from 'three';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},NK=4;
const VERT=`uniform vec4 uOrt[${NK}];uniform vec3 uDruck[${NK}];uniform float uWeit;varying vec3 vWelt;`,FRAG=`uniform vec4 uOrt[${NK}];uniform float uWeit;varying vec3 vWelt;`;

export class Leben{
  constructor(){this.blickAn=true;this.fuehlAn=true;this.da=false;this.g={uOrt:{value:Array.from({length:NK},()=>new THREE.Vector4(0,-99,0,0))},uDruck:{value:Array.from({length:NK},()=>V())},uWeit:{value:.016}};
    this.auge={uBlick:{value:[new THREE.Vector2(),new THREE.Vector2()]},uPup:{value:1}};this.rot=V();this.dreh=V();this.w={};this.neig=V();this.ziel=V();this.sprung=0;this.weg=0;this.wegZiel=V();this.imMund=0;this.sperre=0;this.schuetteln=0;this.schreck=0;this.kontakte=[];this.spitzen=new Map;this.zeit=0;this.blick=[V(),V()];this.beruehrt=''}
  modell(scene,half){
    this.wurzel=scene;this.half=half;this.da=true;this.info=null;let bild=null;const pts=[];scene.updateMatrixWorld(true);
    scene.traverse(o=>{if(o.userData?.morro)this.info=o.userData.morro;if(o.isMesh&&o.name==='Blick'){bild=o.material.map;o.visible=false}});
    const inv=scene.matrixWorld.clone().invert(),m=new THREE.Matrix4(),nm=new THREE.Matrix3(),zelle=Math.max(half.x,half.y,half.z)/31,voll=new Set;
    scene.traverse(o=>{if(!o.isMesh||!o.visible)return;const a=o.geometry.attributes.position,n=o.geometry.attributes.normal;if(!a)return;
      const zart=[o.material].flat().every(q=>q.transparent);m.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(m);
      if(!zart&&n&&!/Mundinneres|Augen/.test(o.name)){const p=V(),q=V();for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i).applyMatrix4(m);const k=Math.round(p.x/zelle)+','+Math.round(p.y/zelle)+','+Math.round(p.z/zelle);if(voll.has(k))continue;voll.add(k);q.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();pts.push(p.x,p.y,p.z,q.x,q.y,q.z)}}
      for(const q of[o.material].flat())this.weich(q,/Augen/.test(o.name)&&bild&&this.info?bild:null)});
    this.punkte=new Float32Array(pts);this.rand=zelle*8;this.kante=zelle*6;this.gitter=new Map;for(let i=0;i<pts.length;i+=6){const k=this.fach(pts[i],pts[i+1],pts[i+2]);(this.gitter.get(k)||this.gitter.set(k,[]).get(k)).push(i)}
    this.grob=[];for(let i=0;i<pts.length;i+=6*14)this.grob.push(i);this.kannBlick=!!(bild&&this.info);if(bild){bild.anisotropy=8}
    this.mitte=scene.position.clone().negate()        // Mitte des Modells in seinen eigenen Koordinaten
  }
  // Material: gibt unter dem Finger nach und wird dort dunkler, Augen drehen sich
  weich(q,bild){
    if(q.userData.weich)return;q.userData.weich=true;const g=this.g,A=this.auge,I=this.info;q.customProgramCacheKey=()=>bild?'morro-auge':'morro-haut';
    q.onBeforeCompile=s=>{
      Object.assign(s.uniforms,g);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VERT+(bild?'varying vec3 vRoh;':'')).replace('#include <project_vertex>',`#include <project_vertex>
        vec4 mWelt=modelMatrix*vec4(transformed,1.);${bild?'vRoh=position;':`vec3 nach=vec3(0.);for(int i=0;i<${NK};i++){float a=distance(mWelt.xyz,uOrt[i].xyz)/uWeit;nach+=uDruck[i]*exp(-a*a);}mvPosition.xyz+=(viewMatrix*vec4(nach,0.)).xyz;gl_Position=projectionMatrix*mvPosition;`}vWelt=mWelt.xyz;`);
      let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+FRAG+(bild?AUGE:''));
      if(bild){s.uniforms.uBild={value:bild};s.uniforms.uBlick=A.uBlick;s.uniforms.uPup=A.uPup;s.uniforms.uMitte={value:I.augen.map(a=>new THREE.Vector4(a.m[0],a.m[1],a.i[0],a.i[1]))};s.uniforms.uMass={value:V(I.k,I.y0,I.d0)}}
      s.fragmentShader=f.replace('#include <map_fragment>','#include <map_fragment>\n'+(bild?'diffuseColor.rgb=augeFarbe(diffuseColor.rgb);':'')+`float dkl=0.,wlb=0.;for(int i=0;i<${NK};i++){vec3 d=(vWelt-uOrt[i].xyz)/uWeit;float g=exp(-dot(d,d)*.9)*uOrt[i].w;dkl=max(dkl,g);wlb+=g*d.y;}diffuseColor.rgb*=vec3(1.-dkl*.62,1.-dkl,1.-dkl)*(1.-wlb*.55);`)};
    q.needsUpdate=true}
  fach(x,y,z,a=0,b=0,c=0){const k=this.kante;return(Math.floor(x/k)+a+512)*1048576+(Math.floor(y/k)+b+512)*1024+Math.floor(z/k)+c+512}
  // Abstand einer Fingerspitze zur Haut (Koordinaten des Modells)
  haut(p){
    const P=this.punkte,n=P.length,h=this.half,r=this.rand,c=this.mitte;if(!n||Math.abs(p.x-c.x)>h.x+r||Math.abs(p.y-c.y)>h.y+r||Math.abs(p.z-c.z)>h.z+r)return null;
    let b0=1e9,b1=1e9,b2=1e9,i0=0,i1=0,i2=0,L=[];for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const f=this.gitter.get(this.fach(p.x,p.y,p.z,a,b,c));if(f)L.push(f)}if(!L.length)L=[this.grob];
    for(const f of L)for(const i of f){const x=P[i]-p.x,y=P[i+1]-p.y,z=P[i+2]-p.z,d=x*x+y*y+z*z;if(d<b0){b2=b1;i2=i1;b1=b0;i1=i0;b0=d;i0=i}else if(d<b1){b2=b1;i2=i1;b1=d;i1=i}else if(d<b2){b2=d;i2=i}}
    let s=0,ab=0;const N=V();for(const[i,d]of[[i0,b0],[i1,b1],[i2,b2]]){const w=1/(d+1e-6);s+=w;ab+=w*((p.x-P[i])*P[i+3]+(p.y-P[i+1])*P[i+4]+(p.z-P[i+2])*P[i+5]);N.x+=w*P[i+3];N.y+=w*P[i+4];N.z+=w*P[i+5]}
    return{ab:Math.abs(ab/s)>Math.sqrt(b0)?Math.sign(ab)*Math.sqrt(b0):ab/s,weit:Math.sqrt(b0),n:N.normalize()}
  }
  // spitzen: [{id,p (Welt),r,src}], auge: Weltpunkt der Brille
  frame(dt,spitzen,auge,maßstab=1,ruhig=false){
    if(!this.da||!this.wurzel)return;const S=this.wurzel;S.updateWorldMatrix(true,false);const I=this.info,W={},m=maßstab,inv=S.matrixWorld.clone().invert(),K=this.kontakte;K.length=0;this.zeit+=dt;const T=this.zeit,mm=.001;let nah=null,nahD=1e9,mundNah=0,imMund=false,naseW=0,lidL=0,lidR=0,druck=V(),stoss=0;
    this.g.uWeit.value=.0125*m;const neu=new Map;
    if(this.fuehlAn&&!ruhig)for(const s of spitzen){
      const q=s.p.clone().applyMatrix4(inv),alt=this.spitzen.get(s.id),r=(s.r||.008)/m;let v=alt?q.distanceTo(alt.q)/Math.max(dt,.004):0;v=alt?alt.v+(v-alt.v)*.4:0;neu.set(s.id,{q,v,an:false});
      const h=this.haut(q);if(!h)continue;if(h.weit<nahD){nahD=h.weit;nah=s.p}
      if(I){                                    // Augen, Nase, Mund
        const M=V(...I.mund),d=q.clone().sub(M);mundNah=Math.max(mundNah,1-ss(d.length(),20*mm,42*mm));if(Math.abs(d.x)<25*mm&&d.y<13*mm&&d.y>-26*mm&&d.z<-4*mm&&d.z>-75*mm)imMund=true;
        naseW=Math.max(naseW,1-ss(q.distanceTo(V(...I.nase)),13*mm,26*mm));const e=I.augen.map(a=>1-ss(q.distanceTo(V(...a.p)),19*mm,42*mm));lidR=Math.max(lidR,e[0],e[1]*.45);lidL=Math.max(lidL,e[1],e[0]*.45);
        if(alt&&v>.75&&h.weit<.13&&q.distanceTo(V(...I.nase))<alt.q.distanceTo(V(...I.nase)))this.schreck=Math.max(this.schreck,clamp((v-.75)/1.2,.35,1))}
      const tief=r-h.ab;if(h.weit>.05||tief<-.03)continue;const an=tief>0&&h.ab>-.045;
      const wo=an?q.clone().addScaledVector(h.n,-h.ab):q;K.push({welt:wo.clone().applyMatrix4(S.matrixWorld),n:h.n.clone().transformDirection(S.matrixWorld),tief:an&&!imMund?Math.min(tief,.015)*(I?Math.min(...I.augen.map(a=>ss(q.distanceTo(V(...a.p)),20*mm,36*mm))):1):0,schatten:an?.40:.30*(1-ss(-tief,0,.025)),id:s.id});
      if(an){neu.get(s.id).an=true;const F=h.n.clone().multiplyScalar(-Math.min(tief,.02)),arm=wo.clone().sub(this.mitte);arm.y+=this.half.y;druck.add(arm.cross(F));if(!alt?.an){stoss=Math.max(stoss,clamp(v/1.1,.12,1));s.puls?.(clamp(.25+v*.5,.25,.9),35)}else if(T-(this.pulsT||0)>.09&&tief>.003){this.pulsT=T;s.puls?.(clamp(tief*22,.05,.35),14)}}
    }
    this.spitzen=neu;K.sort((a,b)=>b.schatten+b.tief*40-a.schatten-a.tief*40);
    for(let i=0;i<NK;i++){const k=K[i],o=this.g.uOrt.value[i],d=this.g.uDruck.value[i];if(k){o.set(k.welt.x,k.welt.y,k.welt.z,k.schatten);d.copy(k.n).multiplyScalar(-k.tief*.92*m)}else{o.w*=Math.exp(-dt*18);d.multiplyScalar(Math.exp(-dt*16))}}
    // Mund: vor dem Finger gehen die Lippen zu. Fasst man hinein, weicht das Modell zurück, schüttelt sich und macht den Mund wieder zu
    if(imMund){this.imMund+=dt;this.sperre=.8}else{if(this.imMund>.06&&this.sperre>.75)this.schuetteln=1;this.imMund=Math.max(0,this.imMund-dt*3);this.sperre=Math.max(0,this.sperre-dt)}
    const zuviel=ss(this.imMund,.03,.35);W.jawOpen=imMund?.30:0;W.mouthClose=imMund?0:Math.max(mundNah*.95,ss(this.sperre,0,.3)*.95);W.mouthUpperUp=0;
    W.browInnerUp=Math.max(zuviel*.9,naseW*.35,this.schreck*.9);W.mouthUpperUp=Math.max(W.mouthUpperUp,naseW*.85);
    this.schreck*=Math.exp(-dt*3.2);const zu=Math.max(ss(this.schreck,.25,.6),naseW*.30,ss(this.imMund,.02,.10)*(1-ss(this.imMund,.16,.26)));W.eyeBlinkLeft=Math.max(lidL,zu);W.eyeBlinkRight=Math.max(lidR,zu);
    this.schuetteln*=Math.exp(-dt*1.7);if(this.schuetteln<.02)this.schuetteln=0;
    // Federung: Drehung um den unteren Rand
    const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n,w0=13.5,D=.42;const soll=V(this.wegZiel.x-zuviel*.21-this.schreck*.09,this.wegZiel.y+Math.sin(T*15)*.085*this.schuetteln,0),kraft=druck.multiplyScalar(2.1e4);kraft.clampLength(0,34);
    if(stoss)this.dreh.addScaledVector(druck.clone().normalize(),stoss*.85);
    for(let i=0;i<n;i++){this.dreh.addScaledVector(this.rot.clone().sub(soll).multiplyScalar(-w0*w0).add(kraft).addScaledVector(this.dreh,-2*D*w0),h);this.rot.addScaledVector(this.dreh,h)}
    this.rot.clampLength(0,.3);
    this.beruehrt=imMund?'mund':mundNah>.5?'lippen':naseW>.4?'nase':Math.max(lidL,lidR)>.5?'auge':K.some(k=>k.tief>0)?'haut':'';
    this.augen(dt,nahD<.22&&nahD>.055&&this.fuehlAn?nah:null,auge,inv,W);this.w=W;
  }
  augen(dt,finger,auge,inv,W){
    if(!this.kannBlick)return;const I=this.info,an=this.blickAn&&auge;let gier=0,hoch=0,ab=0;
    this.sprung-=dt;if(this.sprung<0){this.sprung=.25+Math.random()*.9;this.zucken=V((Math.random()-.5)*.022,(Math.random()-.5)*.016,0)}
    this.weg-=dt;if(this.weg<-.7){this.weg=5+Math.random()*7}this.abseits??=V();if(this.weg<0&&!this.warWeg)this.abseits.set((Math.random()<.5?-1:1)*(.16+Math.random()*.14),-.03-Math.random()*.1,0);this.warWeg=this.weg<0;
    const z=(finger||auge);for(let i=0;i<2;i++){let y=0,p=0;if(an){const d=z.clone().applyMatrix4(inv).sub(V(...I.augen[i].p));y=Math.atan2(d.x,d.z);p=Math.atan2(d.y,Math.hypot(d.x,d.z));const weit=Math.abs(y);if(!i){gier=y;hoch=p}const da=finger?1:1-ss(weit,1.15,1.6);y*=da;p*=da;if(this.weg<0&&!finger){y+=this.abseits.x;p+=this.abseits.y}y+=this.zucken.x;p+=this.zucken.y}
      this.roh??=[V(),V()];this.roh[i].set(y,p,0)}
    const my=(this.roh[0].x+this.roh[1].x)/2,mp=(this.roh[0].y+this.roh[1].y)/2,vg=clamp((this.roh[0].x-this.roh[1].x)/2,0,.07);for(let i=0;i<2;i++){const y=my+(i?-vg:vg),p=Math.max(mp,-.2),b=this.blick[i],k=1-Math.exp(-dt/.035);b.x+=(clamp(y,-.46,.46)-b.x)*k;b.y+=(clamp(p,-.30,.26)-b.y)*k;this.auge.uBlick.value[i].set(b.x,b.y);ab=Math.min(ab,b.y)}
    // schaut jemand von der Seite, dreht sich das Modell etwas mit
    const zg=an&&!finger&&Math.abs(gier)<1.5?clamp(gier-Math.sign(gier)*Math.min(Math.abs(gier),.22),-.24,.24):0;const zh=an&&!finger&&Math.abs(gier)<1.5?clamp(hoch-Math.sign(hoch)*Math.min(Math.abs(hoch),.10),-.12,.16):0,kz=1-Math.exp(-dt*1.6);this.wegZiel.y+=(zg-this.wegZiel.y)*kz;this.wegZiel.x+=(-zh-this.wegZiel.x)*kz;
    const l=ss(-ab,.05,.32)*.34;W.eyeBlinkLeft=Math.max(W.eyeBlinkLeft||0,l);W.eyeBlinkRight=Math.max(W.eyeBlinkRight||0,l);
  }
}
const AUGE=`uniform sampler2D uBild;uniform vec2 uBlick[2];uniform float uPup;uniform vec4 uMitte[2];uniform vec3 uMass;varying vec3 vRoh;
vec3 zuG(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));}vec3 zuL(vec3 c){c=max(c,0.);return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
vec3 augeFarbe(vec3 alt){vec2 p=vec2(vRoh.x/uMass.x,uMass.y-vRoh.y/uMass.x);float d=uMass.z-vRoh.z/uMass.x;if(d>2125.||abs(p.y-376.)>17.||abs(abs(p.x)-86.)>42.)return alt;
int i=p.x>0.?1:0;vec4 M=i==1?uMitte[1]:uMitte[0];vec2 g=i==1?uBlick[1]:uBlick[0],q=p-M.xy;vec2 t0=vec2(i==1?1032.:8.,8.)+(q+vec2(42.,17.))*12.;vec3 S=zuG(texture2D(uBild,t0/vec2(2048.,1024.)).rgb);
vec2 t1=vec2(896.,i==1?636.:424.)+(q+vec2(42.,17.))*6.;vec3 w=zuG(texture2D(uBild,t1/vec2(2048.,1024.)).rgb);
vec2 x=p-M.zw;float R=32.,r=min(length(x),31.4);vec3 n=vec3(x.x,-x.y,sqrt(R*R-r*r));float a=cos(g.y),b=sin(g.y),c=cos(g.x),s=sin(g.x);
n=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);n=vec3(n.x,n.y*a-n.z*b,n.y*b+n.z*a);float l=length(n.xy),pr=5.55*uPup,f=l<pr?l/uPup:5.55+(l-pr)*(16.4-5.55)/(16.4-pr);vec2 u=vec2(n.x,-n.y)*f/max(l,1e-4);
vec2 t2=vec2(i==1?664.:224.,640.)+clamp(u,-17.6,17.6)*12.;vec3 J=zuG(texture2D(uBild,t2/vec2(2048.,1024.)).rgb)*w.r;float al=(1.-smoothstep(15.7,17.,l))*w.b*step(0.,n.z);
return zuL(mix(S,J,al)+w.g*(.3+.7*al)*vec3(.93,.97,1.02));}`;

// unsichtbare Hand: hält den Bereich vor dem Modell frei, damit man die echte Hand sieht
const KNOCHEN=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[8,9],[0,10],[10,11],[11,12],[12,13],[13,14],[0,15],[15,16],[16,17],[17,18],[18,19],[0,20],[20,21],[21,22],[22,23],[23,24],[5,10],[10,15],[15,20],[6,11],[11,16],[16,21]];
export class Handmaske{
  constructor(scene){const m=new THREE.MeshBasicMaterial({colorWrite:false});this.r=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,10,1,true),m,KNOCHEN.length*2);this.k=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),m,50);for(const x of[this.r,this.k]){x.frustumCulled=false;x.renderOrder=-10;x.count=0;x.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(x)}this.m=new THREE.Matrix4;this.q=new THREE.Quaternion;this.o=V(0,1,0)}
  zeig(haende){let a=0,b=0;const{m,q,o}=this;for(const J of haende){for(let i=0;i<25;i++){const j=J[i];if(!j)continue;const r=j.r*1.08;this.k.setMatrixAt(b++,m.makeScale(r,r,r).setPosition(j.p))}
      for(const[i,j]of KNOCHEN){const A=J[i],B=J[j];if(!A||!B)continue;const d=B.p.clone().sub(A.p),l=d.length();if(l<1e-4)continue;const r=(A.r+B.r)*.54;q.setFromUnitVectors(o,d.divideScalar(l));this.r.setMatrixAt(a++,m.compose(A.p.clone().add(B.p).multiplyScalar(.5),q,V(r,l,r)))}}
    this.r.count=a;this.k.count=b;this.r.visible=a>0;this.k.visible=b>0;this.r.instanceMatrix.needsUpdate=this.k.instanceMatrix.needsUpdate=true}
}
export const GELENKE=['wrist','thumb-metacarpal','thumb-phalanx-proximal','thumb-phalanx-distal','thumb-tip',...['index','middle','ring','pinky'].flatMap(f=>['metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip'].map(k=>f+'-finger-'+k))],SPITZEN=[4,9,14,19,24];
