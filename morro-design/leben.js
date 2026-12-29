// Blickkontakt und Berührung: Augen folgen, Haut gibt nach, Modell federt, deine Hand bleibt davor sichtbar
import * as THREE from 'three';
import {feineHaut} from './haut.js';
import {lidlage} from './sprechen.js';
import {einstellungen} from './einstellungen.js';
import {griffe,GRIFFVERT} from './griffe.js';
const RAUM=(e=>({uRaum:{value:e.an?1:0},uRaumV:{value:new THREE.Color(e.vorn)},uRaumM:{value:new THREE.Color(e.mitte)},uRaumR:{value:new THREE.Color(e.rachen)},uRaumG:{value:new THREE.Vector2(e.glanz,e.zahnhelle)}}))(einstellungen.mundraum);
import {licht,randLicht,AUGNASS} from './licht.js';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(x,a,b)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)},NK=4;
// Lippen: wo der Finger durch die Lippenebene geht, weichen Ober- und Unterlippe bis an seinen Rand aus, Mundwinkel zur Seite, die Haut ringsum folgt weich
const LIPPEN=`vec3 lippe(vec3 w,float anteil){vec3 q=(w-uLip.xyz)/uLip.w,re=cross(uHoch,uVorn);float x=dot(q,re),y=dot(q,uHoch),z=dot(q,uVorn);
float nah=anteil*(1.-smoothstep(.040,.062,length(vec2(x,y*1.05))))*smoothstep(-.052,-.034,z);if(nah<=0.)return vec3(0.);
float bg=max(1.-x*x/(.0232*.0232),0.),un=uRand.x*bg,ob=uRand.y*bg,du=0.,dob=0.;vec2 zu=vec2(0.);
for(int i=0;i<2;i++){float g=uFin[i].w;if(g<=0.)continue;float r=uFin[i].z,dx=x-uFin[i].x,bf=max(1.-uFin[i].x*uFin[i].x/(.0232*.0232),0.),br=exp(-pow(dx*dx/(.0135*.0135),1.2));
float a=uRand.x*bf-(uFin[i].y-r),b=uFin[i].y+r-uRand.y*bf;du=max(du,g*br*.0125*(1.-exp(-.5*(a+sqrt(a*a+1.2e-6))/.0105)));dob=max(dob,g*br*.0115*(1.-exp(-.5*(b+sqrt(b*b+1.2e-6))/.0095)));
float s=sign(uFin[i].x),e=max(abs(uFin[i].x)+r-.0225,0.);vec2 c=vec2(x-s*.0225,y-uRand.x*.4);zu.x+=g*s*min(e,.012)*exp(-dot(c,c)/(.013*.013));
vec2 f=vec2(dx,y-uFin[i].y);zu+=uZug[i].xy*exp(-dot(f,f)/(r*r*6.));}
float ecke=smoothstep(0.,.62,bg);ecke=mix(ecke,sqrt(ecke),.5);float unten=1.-smoothstep(.45,.55,(y-un)/max(ob-un,1e-4));
float dy=mix(dob*(1.-smoothstep(0.,.026,y-ob)),-du*(1.-smoothstep(0.,.030,un-y)),unten)*ecke;
return (re*zu.x+uHoch*(dy+zu.y)+uVorn*.12*abs(dy))*nah*uLip.w;}`;
const VERT=`uniform vec4 uOrt[${NK}];uniform vec3 uDruck[${NK}];uniform float uWeit;varying vec3 vWelt;uniform vec4 uFin[2];uniform vec2 uRand;uniform vec3 uZug[2];uniform vec4 uLip;uniform vec3 uHoch;uniform vec3 uVorn;`+LIPPEN,FRAG=`uniform vec4 uOrt[${NK}];uniform float uWeit;varying vec3 vWelt;`;

// Zähne, Zahnfleisch und Zunge: Wölbung im Licht und feuchter Glanz
const NASS=`varying vec3 vNm;varying vec3 vOrt;uniform vec4 uDach;uniform vec3 uHoch;uniform vec3 uVorn;uniform float uRaum;uniform vec3 uRaumV;uniform vec3 uRaumM;uniform vec3 uRaumR;uniform vec2 uRaumG;
float rz(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rz(i),rz(i+vec2(1,0)),f.x),mix(rz(i+vec2(0,1)),rz(i+vec2(1,1)),f.x),f.y);}
// Schleimhaut: dunkelrot, nach hinten weich ins Dunkle, feuchter Glanz an Gaumen und Wangen
vec3 raum(vec3 c,float reihe,vec3 w,vec3 K,vec3 L){vec3 p=vOrt*1000.;float tief=smoothstep(-2.,58.,99.-p.z),oben=smoothstep(-9.,12.,p.y-uDach.y*1000.+4.);
vec3 f=mix(uRaumV,uRaumM,smoothstep(.10,.42,tief));f=mix(f,uRaumR,smoothstep(.42,.98,tief));f=mix(f,uRaumR*.42,smoothstep(.50,1.,reihe));
float falte=oben*sin(p.z*1.9+rn(p.xz*.35)*3.)*(1.-smoothstep(.45,.8,tief)),fl=rn(p.xy*.45+p.z*.3)*.6+rn(p.xy*1.3+p.z)*.4;f*=.80+.34*fl+.10*falte;
vec3 N=normalize(cross(dFdx(w),dFdy(w)));if(dot(N,K)<0.)N=-N;N=normalize(N+(vec3(rn(p.yz*.8),rn(p.zx*.8+7.),rn(p.xy*.8+3.))-.5)*.55+uHoch*falte*.12);
float auf=clamp(dot(N,L)*.5+.62,0.,1.),nh=max(dot(N,normalize(L+K)),0.);f*=.55+.75*auf;
f+=uRaumG.x*(1.-smoothstep(.35,.95,tief))*vec3(1.,.86,.83)*(pow(nh,42.)*.16+pow(nh,9.)*.022);
return mix(c,f,smoothstep(.02,.16,reihe));}
vec3 nass(vec3 c,vec2 uv,vec3 w){vec2 tp=uv*2048.;float zahn=1.-step(796.,tp.y),zunge=step(1216.,tp.y)*(1.-step(1072.,tp.x)),haut=1.-zahn-zunge;vec3 K=normalize(cameraPosition-w),N=normalize(vNm);if(dot(N,K)<0.)N=-N;
vec3 re=cross(uHoch,uVorn),L=normalize(uHoch*.55+uVorn*.90+re*.30),q=normalize(cross(uHoch,N)+1e-4),b=cross(N,q);
float h0=textureLod(map,uv,1.).r,hx=textureLod(map,uv+vec2(1.5/2048.,0.),1.).r-h0,hy=textureLod(map,uv+vec2(0.,1.5/2048.),1.).r-h0;vec3 M=normalize(N-(q*hx-b*hy)*(zahn*.8+zunge*7.+haut*3.));
float innen=uRaum*haut*step(1202.,tp.y)*step(tp.y,1396.)*step(1090.,tp.x)*step(tp.x,1710.);if(innen>.5){c=raum(c,(tp.y-1206.)/190.,w,K,L);float u=vOrt.x/uDach.w,y=uDach.y+(uDach.z-uDach.x)*.5*u+((uDach.x+uDach.z)*.5-uDach.y)*u*u;return c*mix(.55,1.,smoothstep(-.001,.007,y-vOrt.y));}
if(uRaum>.5&&zahn>.5){float se=abs(vOrt.x)*1000.;c*=uRaumG.y*vec3(1.,.955,.885)*mix(1.,.84,smoothstep(8.,23.,se))*mix(1.,1.34,step(398.,tp.y));}
float hell=clamp(dot(c,vec3(.33))*3.2,0.,1.),d=dot(M,L),nh=max(dot(M,normalize(L+K)),0.),nv=max(dot(M,K),0.);
c*=mix(vec3(1.),vec3(.70,.66,.64)+vec3(.42,.45,.47)*smoothstep(-.25,.95,d),zahn*.95+zunge*.9+haut*.6);
c*=1.-zahn*.30*pow(1.-nv,2.5);
c+=hell*zahn*(vec3(1.,.99,.97)*(pow(nh,150.)*.95+pow(nh,24.)*.13));
c+=hell*(zunge*(pow(nh,48.)*.34+pow(nh,9.)*.055)+haut*(pow(nh,60.)*.22+pow(nh,10.)*.03))*vec3(1.,.95,.93);
// Schatten der Oberlippe
float u=vOrt.x/uDach.w,y=uDach.y+(uDach.z-uDach.x)*.5*u+((uDach.x+uDach.z)*.5-uDach.y)*u*u,t=smoothstep(-.0005,.0052,y-vOrt.y);return c*mix(vec3(.26,.20,.18),vec3(1.),t);}`;

export class Leben{
  constructor(){this.blickAn=true;this.fuehlAn=true;this.da=false;this.g={uOrt:{value:Array.from({length:NK},()=>new THREE.Vector4(0,-99,0,0))},uDruck:{value:Array.from({length:NK},()=>V())},uWeit:{value:.016},uFin:{value:[new THREE.Vector4(),new THREE.Vector4()]},uRand:{value:new THREE.Vector2()},uZug:{value:[V(),V()]},uLip:{value:new THREE.Vector4(0,-99,0,.03)},uHoch:{value:V(0,1,0)},uVorn:{value:V(0,0,1)}};
    this.auge={uBlick:{value:[new THREE.Vector2(),new THREE.Vector2()]},uPup:{value:1}};this.rot=V();this.dreh=V();this.w={};this.neig=V();this.ziel=V();this.sprung=0;this.weg=4;this.wegZiel=V();this.sperre=0;this.schreck=0;this.kontakte=[];this.spitzen=new Map;this.zeit=0;this.blick=[V(),V()];this.beruehrt=''}
  modell(scene,half){
    this.wurzel=scene;this.half=half;this.da=true;this.info=null;let bild=null;const pts=[];scene.updateMatrixWorld(true);
    scene.traverse(o=>{if(o.userData?.morro)this.info=o.userData.morro;if(o.isMesh&&o.name==='Blick'){bild=o.material.map;o.visible=false}});
    const inv=scene.matrixWorld.clone().invert(),m=new THREE.Matrix4(),nm=new THREE.Matrix3(),zelle=Math.max(half.x,half.y,half.z)/31,voll=new Set;
    scene.traverse(o=>{if(!o.isMesh||!o.visible)return;const a=o.geometry.attributes.position,n=o.geometry.attributes.normal;if(!a)return;
      const zart=[o.material].flat().every(q=>q.transparent);m.multiplyMatrices(inv,o.matrixWorld);nm.getNormalMatrix(m);
      if(!zart&&n&&!/Mundinneres|Augen/.test(o.name)){const p=V(),q=V();for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i).applyMatrix4(m);const k=Math.round(p.x/zelle)+','+Math.round(p.y/zelle)+','+Math.round(p.z/zelle);if(voll.has(k))continue;voll.add(k);q.fromBufferAttribute(n,i).applyMatrix3(nm).normalize();pts.push(p.x,p.y,p.z,q.x,q.y,q.z)}}
      for(const q of[o.material].flat())this.weich(q,/Augen/.test(o.name)&&bild&&this.info?bild:null,/Mundinneres/.test(o.name)?'mund':/haar|Wimpern/i.test(o.name)&&zart?'haar':'')});
    this.punkte=new Float32Array(pts);this.rand=zelle*8;this.kante=zelle*6;this.gitter=new Map;for(let i=0;i<pts.length;i+=6){const k=this.fach(pts[i],pts[i+1],pts[i+2]);(this.gitter.get(k)||this.gitter.set(k,[]).get(k)).push(i)}
    this.grob=[];for(let i=0;i<pts.length;i+=6*14)this.grob.push(i);this.kannBlick=!!(bild&&this.info);if(bild){bild.anisotropy=8}
    this.mitte=scene.position.clone().negate()        // Mitte des Modells in seinen eigenen Koordinaten
  }
  // Material: gibt unter dem Finger nach und wird dort dunkler, Augen drehen sich
  weich(q,bild,art){
    if(q.userData.weich)return;q.userData.weich=true;const g=this.g,A=this.auge,I=this.info,fein=!bild&&!art&&I&&q.map&&/^(Gesicht|Haare_Ohren_Hals)$/.test(q.name);const gr=art==='mund'||q.name==='Gesicht';q.customProgramCacheKey=()=>bild?'morro-auge':'morro-haut'+art+(fein?'-fein':'')+(gr?'-griff':'');
    q.onBeforeCompile=s=>{
      Object.assign(s.uniforms,g);if(gr){Object.assign(s.uniforms,griffe);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+GRIFFVERT).replace('#include <skinning_vertex>','transformed+=griff();\n#include <skinning_vertex>')}s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VERT+(bild?'varying vec3 vRoh;':'')).replace('#include <project_vertex>',`#include <project_vertex>
        vec4 mWelt=modelMatrix*vec4(transformed,1.);${bild?'vRoh=position;':`vec3 nach=vec3(0.);for(int i=0;i<${NK};i++){float a=distance(mWelt.xyz,uOrt[i].xyz)/uWeit;nach+=uDruck[i]*exp(-a*a);}${art==='haar'?'':art==='mund'?'vec2 tp=vMapUv*2048.;nach+=lippe(mWelt.xyz,step(1090.,tp.x)*step(1190.,tp.y)*step(tp.y,1410.)*(1.-smoothstep(1212.,1290.,tp.y)));':'nach+=lippe(mWelt.xyz,1.);'}mvPosition.xyz+=(viewMatrix*vec4(nach,0.)).xyz;gl_Position=projectionMatrix*mvPosition;`}vWelt=mWelt.xyz;${art==='mund'?`vec3 nZ=normal;${gr?'if(aGriff.z<-.002){float th=1.6*uZunge.w*smoothstep(.36,.95,-aGriff.z),cz=cos(th),sz=sin(th);nZ=vec3(nZ.x,nZ.y*cz-nZ.z*sz,nZ.y*sz+nZ.z*cz);}':''}vNm=mat3(modelMatrix)*nZ;vOrt=transformed;`:''}`);if(art==='mund')s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vNm;varying vec3 vOrt;');
      let f=s.fragmentShader.replace('#include <common>','#include <common>\n'+FRAG+(bild?AUGNASS+AUGE:''));if(art==='mund'){s.uniforms.uDach=q.userData.uDach??={value:new THREE.Vector4(9,9,9,.0116)};s.uniforms.uHoch=g.uHoch;s.uniforms.uVorn=g.uVorn;Object.assign(s.uniforms,RAUM)}if(art==='mund')f=f.replace('void main() {',NASS+'\nvoid main() {');
      if(bild){Object.assign(s.uniforms,licht);s.uniforms.uBild={value:bild};s.uniforms.uBlick=A.uBlick;s.uniforms.uPup=A.uPup;s.uniforms.uLid=lidlage;s.uniforms.uMitte={value:I.augen.map(a=>new THREE.Vector4(a.m[0],a.m[1],a.i[0],a.i[1]))};s.uniforms.uMass={value:V(I.k,I.y0,I.d0)}}
      s.fragmentShader=f.replace('#include <map_fragment>','#include <map_fragment>\n'+(bild?'diffuseColor.rgb=augeFarbe(diffuseColor.rgb);':art==='mund'?'diffuseColor.rgb=nass(diffuseColor.rgb,vMapUv,vWelt);':'')+`float dkl=0.,wlb=0.;for(int i=0;i<${NK};i++){vec3 d=(vWelt-uOrt[i].xyz)/uWeit;float g=exp(-dot(d,d)*.9)*uOrt[i].w;dkl=max(dkl,g);wlb+=g*d.y;}diffuseColor.rgb*=vec3(1.-dkl*.62,1.-dkl,1.-dkl)*(1.-wlb*.55);`);if(fein)feineHaut(s,q.name==='Gesicht',I.nase,I.mund);if(fein||art==='haar')randLicht(s,art==='haar');this.ueb?.einsetzen(s,bild||art==='mund')};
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
    this.g.uWeit.value=.0125*m;const neu=new Map,amMund=[];
    if(this.fuehlAn&&!ruhig)for(const s of spitzen){
      const q=s.p.clone().applyMatrix4(inv),alt=this.spitzen.get(s.id),r=(s.r||.008)/m;let v=alt?q.distanceTo(alt.q)/Math.max(dt,.004):0;v=alt?alt.v+(v-alt.v)*.4:0;neu.set(s.id,{q,v,an:false,p:s.p.clone()});
      const h=this.haut(q);if(!h)continue;if(h.weit<nahD){nahD=h.weit;nah=s.p}
      if(I){                                    // Augen, Nase, Mund
        const M=V(...I.mund),d=q.clone().sub(M),nahe=1-ss(d.length(),20*mm,42*mm);mundNah=Math.max(mundNah,nahe);const drin=Math.abs(d.x)<27*mm&&d.y<14*mm&&d.y>-32*mm&&d.z<-3*mm&&d.z>-75*mm;if(drin)imMund=true;
        if(nahe>.12||drin)amMund.push({s,d,drin,r,weg:alt?s.p.clone().sub(alt.p):V(),nahe:drin?2:nahe});
        naseW=Math.max(naseW,1-ss(q.distanceTo(V(...I.nase)),13*mm,26*mm));const e=I.augen.map(a=>1-ss(q.distanceTo(V(...a.p)),19*mm,42*mm));lidR=Math.max(lidR,e[0],e[1]*.45);lidL=Math.max(lidL,e[1],e[0]*.45);
        if(alt&&v>.75&&nahe<.05&&h.weit<.13&&q.distanceTo(V(...I.nase))<alt.q.distanceTo(V(...I.nase)))this.schreck=Math.max(this.schreck,clamp((v-.75)/1.2,.35,1))}
      const beiLippe=amMund.some(a=>a.s===s);const tief=r-h.ab;if(h.weit>.05||tief<-.03)continue;const an=tief>0&&h.ab>-.045;
      const wo=an?q.clone().addScaledVector(h.n,-h.ab):q;K.push({welt:wo.clone().applyMatrix4(S.matrixWorld),n:h.n.clone().transformDirection(S.matrixWorld),tief:an&&!(beiLippe&&imMund)?Math.min(tief,beiLippe?.0035:.015)*(I?Math.min(...I.augen.map(a=>ss(q.distanceTo(V(...a.p)),20*mm,36*mm))):1):0,schatten:an?.40:.30*(1-ss(-tief,0,.025)),id:s.id});
      if(an&&!beiLippe){neu.get(s.id).an=true;const F=h.n.clone().multiplyScalar(-Math.min(tief,.02)),arm=wo.clone().sub(this.mitte);arm.y+=this.half.y;druck.add(arm.cross(F));if(!alt?.an){stoss=Math.max(stoss,clamp(v/1.1,.12,1));s.puls?.(clamp(.25+v*.5,.25,.9),35)}else if(T-(this.pulsT||0)>.09&&tief>.003){this.pulsT=T;s.puls?.(clamp(tief*22,.05,.35),14)}}
    }
    this.spitzen=neu;K.sort((a,b)=>b.schatten+b.tief*40-a.schatten-a.tief*40);
    for(let i=0;i<NK;i++){const k=K[i],o=this.g.uOrt.value[i],d=this.g.uDruck.value[i];if(k){o.set(k.welt.x,k.welt.y,k.welt.z,k.schatten);d.copy(k.n).multiplyScalar(-k.tief*.92*m)}else{o.w*=Math.exp(-dt*18);d.multiplyScalar(Math.exp(-dt*16))}}
    // Mund: öffnet sich so weit wie nötig und bleibt offen, die Lippen legen sich um den Finger
    amMund.sort((a,b)=>b.nahe-a.nahe);const g=this.g,F=g.uFin.value,M0=I?V(...I.mund):V();if(I){const M=M0.clone().applyMatrix4(S.matrixWorld);g.uLip.value.set(M.x,M.y,M.z,m);g.uHoch.value.set(0,1,0).transformDirection(S.matrixWorld);g.uVorn.value.set(0,0,1).transformDirection(S.matrixWorld);const o=this.offen||0;g.uRand.value.set(-.0012-o*.0235,.0014+o*.0014)}
    let auf=0;for(let i=0;i<2;i++){const a=amMund[i],z=g.uZug.value[i],f=F[i];if(a){
        const A=a.d,B=a.s.b?a.s.b.clone().applyMatrix4(inv).sub(M0):A.clone().add(V(0,0,.045)),t=Math.abs(B.z-A.z)>1e-4?clamp((.003-A.z)/(B.z-A.z)):0,x=A.x+(B.x-A.x)*t,y=A.y+(B.y-A.y)*t,an=a.drin&&A.z<-.004;
        if(an){f.x=x;f.y=y;f.z=a.r*1.05}f.w+=((an?ss(-A.z,.004,.012):0)-f.w)*(1-Math.exp(-dt*20));
        const fest=a.drin||A.z<a.r+3*mm,w=a.weg.clone().applyQuaternion(S.getWorldQuaternion(new THREE.Quaternion).invert()).divideScalar(m);if(fest)z.add(w.setZ(0).multiplyScalar(a.drin?.3:.7)).clampLength(0,.0055);z.multiplyScalar(Math.exp(-dt*(fest?1.1:8)));auf=Math.max(auf,a.drin?.26+clamp(-y/.03,0,1)*.24:a.nahe*.10)}
      else{f.w*=Math.exp(-dt*12);if(f.w<.004)f.w=0;z.multiplyScalar(Math.exp(-dt*8))}}
    if(amMund.length>1&&amMund[1].drin)auf=Math.min(.75,auf+Math.abs(amMund[0].d.y-amMund[1].d.y)*14+.06);
    if(imMund)this.sperre=1.6;else this.sperre=Math.max(0,this.sperre-dt);this.offen=auf>=(this.offen||0)?(this.offen||0)+(auf-(this.offen||0))*(1-Math.exp(-dt*16)):Math.max(auf,(this.offen||0)*(this.sperre>0?1:Math.exp(-dt*2.2)));W.jawOpen=this.offen;W.mouthUpperUp=imMund?.22:0;
    W.browInnerUp=Math.max(naseW*.35,this.schreck*.9);W.mouthUpperUp=Math.max(W.mouthUpperUp,naseW*.85);
    this.schreck*=Math.exp(-dt*3.2);const zu=Math.max(ss(this.schreck,.25,.6),naseW*.30);W.eyeBlinkLeft=Math.max(lidL,zu);W.eyeBlinkRight=Math.max(lidR,zu);
    // Federung: Drehung um den unteren Rand
    const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n,w0=13.5,D=.42;const soll=V(this.wegZiel.x-this.schreck*.09,this.wegZiel.y,0),kraft=druck.multiplyScalar(2.1e4);kraft.clampLength(0,34);
    if(stoss)this.dreh.addScaledVector(druck.clone().normalize(),stoss*.85);
    for(let i=0;i<n;i++){this.dreh.addScaledVector(this.rot.clone().sub(soll).multiplyScalar(-w0*w0).add(kraft).addScaledVector(this.dreh,-2*D*w0),h);this.rot.addScaledVector(this.dreh,h)}
    this.rot.clampLength(0,.3);
    this.beruehrt=imMund?'mund':mundNah>.5?'lippen':naseW>.4?'nase':Math.max(lidL,lidR)>.5?'auge':K.some(k=>k.tief>0)?'haut':'';
    this.augen(dt,nahD<.22&&nahD>.055&&this.fuehlAn?nah:null,auge,inv,W);this.w=W;
  }
  augen(dt,finger,auge,inv,W){
    if(!this.kannBlick)return;const I=this.info,an=this.blickAn&&auge;let gier=0,hoch=0,ab=0;
    this.sprung-=dt;if(this.sprung<0){this.sprung=.25+Math.random()*.9;this.zucken=V((Math.random()-.5)*.022,(Math.random()-.5)*.016,0)}
    this.abseits??=V();this.ziel2??=V();this.weg-=dt;const wechsel=(x,y)=>{const mit=!this.folgt&&Math.random()<.7;if(mit)W.blinzeln=1;this.ziel2.set(x,y,0);this.sprungAb=mit?.095:0;this.dreh2Ab=this.sprungAb+.15+Math.random()*.15;this.dreh2An=x!==0&&this.weit?1:0};
    if(this.folgt&&!this.warWeg)this.weg=Math.max(this.weg,2);if(this.weg<0&&!this.warWeg){this.warWeg=true;this.weit=Math.random()<.34?1:0;this.dauer=this.weit?1.1+Math.random()*.6:.6+Math.random()*.5;const s=Math.random()<.5?-1:1;this.weit?wechsel(s*(.32+Math.random()*.10),.01-Math.random()*.05):wechsel(s*(.16+Math.random()*.14),-.03-Math.random()*.1)}
    else if(this.warWeg&&(this.weg>0||!(this.weg>-this.dauer))){this.warWeg=false;if(this.weg<=0)this.weg=5+Math.random()*7;wechsel(0,0);this.weit=0}
    if(this.sprungAb!=null&&(this.sprungAb-=dt)<=0){this.abseits.copy(this.ziel2);this.sprungAb=null}
    if(this.dreh2Ab!=null&&(this.dreh2Ab-=dt)<=0){this.dreh2Ziel=this.dreh2An?this.ziel2.x:0;this.dreh2Ab=null}
    const da2=an&&!finger,seit=da2&&Math.abs(this.abseits.x)>.31?1:0;this.seit=(this.seit||0)+(seit-(this.seit||0))*(1-Math.exp(-dt/.10));if(this.seit>.01){W.browInnerUp=Math.max(W.browInnerUp||0,.22*this.seit);W.browOuterUp=Math.max(W.browOuterUp||0,.18*this.seit);W.eyeWide=Math.max(W.eyeWide||0,.25*this.seit)}
    this.dreh2Seit=(this.dreh2Seit||0)+((da2?this.dreh2Ziel||0:0)-(this.dreh2Seit||0))*(1-Math.exp(-dt/.16));
    const z=(finger||auge);for(let i=0;i<2;i++){let y=0,p=0;if(an){const d=z.clone().applyMatrix4(inv).sub(V(...I.augen[i].p));y=Math.atan2(d.x,d.z);p=Math.atan2(d.y,Math.hypot(d.x,d.z));const weit=Math.abs(y);if(!i){gier=y;hoch=p}const da=finger?1:1-ss(weit,1.15,1.6);y*=da;p*=da;if(!finger){y+=this.abseits.x;p+=this.abseits.y}y+=this.zucken.x;p+=this.zucken.y}
      this.roh??=[V(),V()];this.roh[i].set(y,p,0)}
    const my=(this.roh[0].x+this.roh[1].x)/2,mp=(this.roh[0].y+this.roh[1].y)/2,vg=clamp((this.roh[0].x-this.roh[1].x)/2,0,.07);for(let i=0;i<2;i++){const y=my+(i?-vg:vg),p=Math.max(mp,-.2),b=this.blick[i],k=1-Math.exp(-dt/.020);b.x+=(clamp(y,-.46,.46)-b.x)*k;b.y+=(clamp(p,-.30,.26)-b.y)*k;this.auge.uBlick.value[i].set(b.x,b.y);ab=Math.min(ab,b.y)}
    // schaut jemand von der Seite, dreht sich das Modell etwas mit
    const zg=(this.dreh2Seit||0)*.36+(an&&!finger&&!this.folgt&&Math.abs(gier)<1.5?clamp(gier-Math.sign(gier)*Math.min(Math.abs(gier),.22),-.24,.24):0);const zh=an&&!finger&&!this.folgt&&Math.abs(gier)<1.5?clamp(hoch-Math.sign(hoch)*Math.min(Math.abs(hoch),.10),-.12,.16):0,kz=1-Math.exp(-dt*(1.6+2.2*Math.min(1,Math.abs(this.dreh2Seit||0)/.25)));this.wegZiel.y+=(zg-this.wegZiel.y)*kz;this.wegZiel.x+=(-zh-this.wegZiel.x)*kz;
    const l=ss(-ab,.05,.32)*.34;W.eyeBlinkLeft=Math.max(W.eyeBlinkLeft||0,l);W.eyeBlinkRight=Math.max(W.eyeBlinkRight||0,l);
  }
}
const AUGE=`uniform sampler2D uBild;uniform vec2 uBlick[2];uniform float uPup;uniform vec2 uLid;uniform vec4 uMitte[2];uniform vec3 uMass;varying vec3 vRoh;
vec3 zuG(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));}vec3 zuL(vec3 c){c=max(c,0.);return mix(c/12.92,pow((c+.055)/1.055,vec3(2.4)),step(.04045,c));}
vec3 augeFarbe(vec3 alt){vec2 p=vec2(vRoh.x/uMass.x,uMass.y-vRoh.y/uMass.x);float d=uMass.z-vRoh.z/uMass.x;if(d>2125.||abs(p.y-376.)>17.||abs(abs(p.x)-86.)>42.)return alt;
int i=p.x>0.?1:0;vec4 M=i==1?uMitte[1]:uMitte[0];vec2 g=i==1?uBlick[1]:uBlick[0],q=p-M.xy;vec2 t0=vec2(i==1?1032.:8.,8.)+(q+vec2(42.,17.))*12.;vec3 S=zuG(texture2D(uBild,t0/vec2(2048.,1024.)).rgb);
vec2 t1=vec2(896.,i==1?636.:424.)+(q+vec2(42.,17.))*6.;vec3 w=zuG(texture2D(uBild,t1/vec2(2048.,1024.)).rgb);
vec2 x=p-M.zw;float R=32.,r=min(length(x),31.4);vec3 n=vec3(x.x,-x.y,sqrt(R*R-r*r));float a=cos(g.y),b=sin(g.y),c=cos(g.x),s=sin(g.x);
n=vec3(n.x*c-n.z*s,n.y,n.x*s+n.z*c);n=vec3(n.x,n.y*a-n.z*b,n.y*b+n.z*a);float l=length(n.xy),pr=5.55*uPup,f=l<pr?l/uPup:5.55+(l-pr)*(16.4-5.55)/(16.4-pr);vec2 u=vec2(n.x,-n.y)*f/max(l,1e-4);
vec2 t2=vec2(i==1?664.:224.,640.)+clamp(u,-17.6,17.6)*12.;vec3 J=zuG(texture2D(uBild,t2/vec2(2048.,1024.)).rgb)*w.r;float al=(1.-smoothstep(15.7,17.,l))*w.b*step(0.,n.z);

float lg=i==1?uLid.y:uLid.x,bo=1.-min(q.x*q.x/1100.,1.),oben=-8.8*bo+2.*(1.-bo)+lg*bo,aus=smoothstep(6.,7.5,l),sch=smoothstep(-1.5,6.5,q.y-oben),an=smoothstep(.4,5.,lg),weit=smoothstep(-.5,-4.,lg);
S=mix(S,max(S,vec3(.60,.52,.50)*(.62+.38*sch)),weit*smoothstep(-5.,-10.,q.y));vec3 F=mix(S,mix(J,max(J,vec3(.20,.21,.17)*sch),weit*.6*aus),al)*mix(1.,mix(.46,1.,sch),an);
float nassF=0.,maltW=1.;if(uFeucht>0.){float ca=cos(g.y),sa=sin(g.y),cb=cos(g.x),sb=sin(g.x);vec3 G=vec3(ca*sb,sa,ca*cb),nn=augNass(vec3(x.x,-x.y,sqrt(R*R-r*r))/R,G,l);
// weicher Schatten von Oberlid, Wimpern und Augenwinkeln, auch bei offenem Auge
float tief=smoothstep(-1.,8.5,q.y-oben),eck=smoothstep(20.,38.,abs(q.x));F*=mix(vec3(1.),mix(vec3(.50,.45,.45),vec3(1.),tief)*mix(vec3(1.),vec3(.80,.72,.70),eck),uFeucht*(1.-.5*an));
float frei=smoothstep(.5,4.5,q.y-oben);nassF=uFeucht*frei*(nn.x+nn.y*mix(.05,.035,nn.z));maltW=1.-.85*uFeucht;}
float un=10.9-3.*(1.-bo),saum=exp(-pow((q.y-un)/.55,2.))*bo;F+=saum*vec3(.16,.15,.15)*(1.+uFeucht*(.35+.9*exp(-pow((q.x+6.)/9.,2.))));F+=nassF*vec3(.96,.98,1.)*(1.-F*.5);
return zuL(F+maltW*w.g*(.3+.7*al)*(1.-.75*an*(1.-sch))*vec3(.93,.97,1.02));}`;

// unsichtbare Hand: hält den Bereich vor dem Modell frei, damit man die echte Hand sieht
const KNOCHEN=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[8,9],[0,10],[10,11],[11,12],[12,13],[13,14],[0,15],[15,16],[16,17],[17,18],[18,19],[0,20],[20,21],[21,22],[22,23],[23,24],[5,10],[10,15],[15,20],[6,11],[11,16],[16,21]];
export class Handmaske{
  constructor(scene){const m=new THREE.MeshBasicMaterial({colorWrite:false});this.r=new THREE.InstancedMesh(new THREE.CylinderGeometry(1,1,1,10,1,true),m,KNOCHEN.length*2);this.k=new THREE.InstancedMesh(new THREE.SphereGeometry(1,12,8),m,50);for(const x of[this.r,this.k]){x.frustumCulled=false;x.renderOrder=-10;x.count=0;x.instanceMatrix.setUsage(THREE.DynamicDrawUsage);scene.add(x)}this.m=new THREE.Matrix4;this.q=new THREE.Quaternion;this.o=V(0,1,0)}
  zeig(haende){let a=0,b=0;const{m,q,o}=this;for(const J of haende){for(let i=0;i<25;i++){const j=J[i];if(!j)continue;const r=j.r*1.08;this.k.setMatrixAt(b++,m.makeScale(r,r,r).setPosition(j.p))}
      for(const[i,j]of KNOCHEN){const A=J[i],B=J[j];if(!A||!B)continue;const d=B.p.clone().sub(A.p),l=d.length();if(l<1e-4)continue;const r=(A.r+B.r)*.54;q.setFromUnitVectors(o,d.divideScalar(l));this.r.setMatrixAt(a++,m.compose(A.p.clone().add(B.p).multiplyScalar(.5),q,V(r,l,r)))}}
    this.r.count=a;this.k.count=b;this.r.visible=a>0;this.k.visible=b>0;this.r.instanceMatrix.needsUpdate=this.k.instanceMatrix.needsUpdate=true}
}
export const GELENKE=['wrist','thumb-metacarpal','thumb-phalanx-proximal','thumb-phalanx-distal','thumb-tip',...['index','middle','ring','pinky'].flatMap(f=>['metacarpal','phalanx-proximal','phalanx-intermediate','phalanx-distal','tip'].map(k=>f+'-finger-'+k))],SPITZEN=[4,9,14,19,24];
