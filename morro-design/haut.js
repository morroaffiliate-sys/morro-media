// Feine Haut in der Nähe: kachelbare Poren mit Relief und Glanz, erst unter 45 cm Abstand sichtbar
import * as THREE from 'three';
const N=512,MM=20;                                  // Kachel: 512 Punkte auf 20 mm Haut
export const haut={uPoren:{value:null},uFein:{value:1},uMund:{value:new THREE.Vector3(0,-9,0)},uNase:{value:new THREE.Vector3(0,.1,.12)}};   // uFein: 0 = aus, 1 = normal
function kachel(){
  let s=7;const zz=()=>(s=(s*16807)%2147483647)/2147483647,h=new Float32Array(N*N),glanz=new Float32Array(N*N),W=i=>(i%N+N)%N,p=N/MM;
  // feine Hautlinien: Grenzen unregelmäßiger Felder
  const Z=34,z=N/Z,P=Array.from({length:Z*Z},()=>[zz(),zz(),zz()]);
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const cx=Math.floor(x/z),cy=Math.floor(y/z);let a=1e9,b=1e9,w=0;
    for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const q=P[((cy+j+Z)%Z)*Z+(cx+i+Z)%Z],dx=(cx+i+q[0])*z-x,dy=((cy+j+q[1])*z-y)*1.25,d=dx*dx+dy*dy;if(d<a){b=a;a=d;w=q[2]}else if(d<b)b=d}
    const k=(Math.sqrt(b)-Math.sqrt(a))/p;h[y*N+x]=-.12*Math.exp(-k*k/.010)*(.35+w)+.12*(w-.5)*Math.min(1,k*4);glanz[y*N+x]=.5+(w-.5)*.6}
  // Poren: 0,12 bis 0,28 mm breit, etwa alle 0,8 mm, unterschiedlich tief
  const G=25,g=N/G;for(let j=0;j<G;j++)for(let i=0;i<G;i++){if(zz()<.12)continue;const x0=(i+zz())*g,y0=(j+zz())*g,r=(.06+.08*zz()*zz()+.02*zz())*p,t=.32+.85*zz()*zz(),st=.75+.5*zz(),R=Math.ceil(r*3.2);
    for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const X=Math.round(x0)+x,Y=Math.round(y0)+y,dx=(X-x0)*st,dy=(Y-y0)/st,d=(dx*dx+dy*dy)/(r*r);h[W(Y)*N+W(X)]+=-t*Math.exp(-d*d*.8)+.16*t*Math.exp(-(d-2.6)*(d-2.6)*.8)}}
  let m=0;for(const v of h)m+=v;m/=N*N;const D=new Uint8Array(N*N*4),k8=v=>Math.max(0,Math.min(255,Math.round(v)));
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,o=i*4;D[o]=k8(128+(h[y*N+W(x-1)]-h[y*N+W(x+1)])*190);D[o+1]=k8(128+(h[W(y-1)*N+x]-h[W(y+1)*N+x])*190);D[o+2]=k8(128+(h[i]-m)*105);D[o+3]=k8(glanz[i]*255)}
  const t=new THREE.DataTexture(D,N,N,THREE.RGBAFormat);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}
const VAR='varying vec3 vNor;varying vec3 vFest;',FRAG=`uniform sampler2D uPoren;uniform float uFein;uniform float uFlach;uniform vec3 uNase;uniform vec3 uMund;uniform vec3 uHoch;uniform vec3 uVorn;`+VAR+`
vec3 feineHaut(vec3 c,vec2 uv){vec3 zK=cameraPosition-vWelt;float ab=length(zK),fern=uFein*(1.-smoothstep(.5,1.1,ab));vec2 gx=dFdx(uv),gy=dFdy(uv);
vec2 pu=uFlach>.5?uv*${(8192/30/MM).toFixed(3)}:vec2(atan(vFest.x,vFest.z+.01)*.062,-vFest.y)*${(1000/MM).toFixed(1)};vec2 px=dFdx(pu),py=dFdy(pu);if(uFlach<.5){px=clamp(px,-.2,.2);py=clamp(py,-.2,.2);}
if(fern<.004)return c;
// Schärfe: feinere Texturstufe plus Kontrast gegen die nächste grobe
vec3 fe=textureGrad(map,uv,gx*.9,gy*.9).rgb,gr=textureGrad(map,uv,gx*4.6,gy*4.6).rgb;c=mix(c,max(fe+clamp((fe-gr)*.16,-fe*.12,fe*.12),0.),fern);
vec3 dm=(vFest-uMund)*vec3(.8,1.3,.6);float rot=(c.r-c.g)/max(c.r,.001),lip=uFlach*fern*(1.-smoothstep(.018,.026,length(dm)))*smoothstep(.50,.66,rot);
if(lip>.01){vec3 nl=normalize(vNor),Ll=normalize(uHoch*.55+uVorn*.8+cross(uHoch,uVorn)*.12),Hl=normalize(Ll+zK/ab);vec2 lu=vec2(vFest.x*210.,vFest.y*46.);float f1=texture2D(uPoren,lu*.42).z-.502,f2=texture2D(uPoren,lu*1.1+.3).z-.502;vec3 ql=normalize(cross(uHoch,nl));nl=normalize(nl+ql*(f1*.9+f2*.45)+uHoch*f2*.25);float nh=max(dot(nl,Hl),0.),hl=.35+1.3*dot(c,vec3(.33));c*=1.+lip*(f1*.22+f2*.10);c+=lip*hl*vec3(1.,.93,.91)*(pow(nh,120.)*.42+pow(nh,26.)*.13+pow(nh,6.)*.030);}
float nah=uFein*(1.-smoothstep(.22,.50,ab)),he=dot(c,vec3(.2126,.7152,.0722));nah*=smoothstep(.025,.16,he)*(1.-.8*smoothstep(.64,.80,(c.r-c.g)/max(c.r,.001)));if(nah<.004)return c;
// Nase und innere Wangen haben größere, tiefere Poren als Stirn und Hals
vec3 dn=(vFest-uNase)*vec3(1.,1.25,.6);float gross=uFlach*exp(-dot(dn,dn)/.0022);
vec4 a=textureGrad(uPoren,pu,px,py),g=textureGrad(uPoren,mat2(.8,.6,-.6,.8)*pu*.60+.37,mat2(.8,.6,-.6,.8)*px*.6,mat2(.8,.6,-.6,.8)*py*.6);
// nur zeigen, was das Display sauber auflöst: Millimeter Haut je Bildpunkt
float fp=max(length(px),length(py))*${MM.toFixed(1)},fa=1.-smoothstep(.055,.13,fp),fg=1.-smoothstep(.10,.24,fp);if(fg<.01)return c;a=mix(vec4(.502),a,fa);g=mix(vec4(.502),g,fg);
g.xy=.502+mat2(.8,-.6,.6,.8)*(g.xy-.502);vec4 t=mix(a,g,.25+.6*gross);t.z=.502+(a.z-.502)*(.85-.35*gross)+(g.z-.502)*(.32+.58*gross);t.xy=.502+(a.xy-.502)*(.85-.35*gross)+(g.xy-.502)*(.32+.58*gross);
vec2 r=t.xy*2.-1.004;float relief=(-r.y*.72+r.x*.18+(t.z-.502)*1.05)*.55;relief*=.85+.3*sin(uv.x*71.+3.*sin(uv.y*53.));relief/=1.+abs(relief)*(relief<0.?1.7:1.9);
vec3 n=normalize(vNor),q=normalize(cross(uHoch,n)),b=cross(n,q),L=normalize(uHoch*.5+uVorn*.85+cross(uHoch,uVorn)*.12),H=normalize(L+zK/ab),nn=normalize(n+(q*r.x-b*r.y)*.34);
float e=mix(16.,34.,t.w),g0=pow(max(dot(n,H),0.),e),g1=pow(max(dot(nn,H),0.),e),w=.25+.75*smoothstep(.28,.62,he);
return max(c*(1.+nah*relief*(relief<0.?vec3(.82,1.,1.08):vec3(1.)))+nah*w*vec3(1.,.95,.90)*((g1-g0)*.11+g0*(t.w-.5)*.04),0.);}`;
// in den Shader der Haut einsetzen; flach: Bildkoordinaten sind gleichmäßig (Gesicht), sonst rund um die Hochachse
export function feineHaut(s,flach,nase,mund){
  if(nase)haut.uNase.value.set(...nase);if(mund)haut.uMund.value.set(...mund);
  haut.uPoren.value??=kachel();Object.assign(s.uniforms,haut);s.uniforms.uFlach={value:flach?1:0};
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VAR).replace('#include <project_vertex>','#include <project_vertex>\nvNor=mat3(modelMatrix)*normal;vFest=position;');
  s.fragmentShader=s.fragmentShader.replace('void main() {',FRAG+'\nvoid main() {').replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=feineHaut(diffuseColor.rgb,vMapUv);');
}
