// Randlicht auf Schwarz und feuchte Augen. Jede Stärke hat einen Regler, 0 lässt das Bild unverändert
import * as THREE from 'three';
export const licht={uRandL:{value:0},uFeucht:{value:0}};
const VAR='varying vec3 vLn;varying vec3 vLp;';
const RAND='uniform float uRandL;uniform vec3 uHoch;uniform vec3 uVorn;'+VAR+`
vec3 randLicht(vec3 c,float art){if(uRandL<=0.)return c;vec3 K=normalize(cameraPosition-vWelt),N=normalize(vLn);if(art>.5&&dot(N,K)<0.)N=-N;
float nv=clamp(dot(N,K),0.,1.),re=dot(N,vec3(1.,0.,0.)),ho=dot(N,vec3(0.,1.,0.)),hi=-dot(N,vec3(0.,0.,1.));
// zwei Streiflichter von schräg hinten oben: rechts kräftig und kühl, links schwächer und neutral
float a=smoothstep(.05,.95,re*.80+ho*.45+hi*.40),b=smoothstep(.05,.95,-re*.80+ho*.45+hi*.40);
float saum=art>.5?pow(1.-nv,2.3)*.75:pow(1.-nv,2.9);
// Nase, Lippen und Kinn liegen vorn und bekommen wenig, sonst leuchten sie mitten im Gesicht
float vorn=mix(1.,.22,smoothstep(.070,.100,vLp.z));
vec3 l=(vec3(.72,.86,1.)*a+vec3(1.,.93,.88)*b*.50)*saum*vorn*uRandL;
return c+l*(art>.5?.07+c*6.5:.06+c*1.05);}`;
// art: 0 Haut, 1 Haar
export function randLicht(s,art){
  Object.assign(s.uniforms,licht);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VAR).replace('#include <project_vertex>','#include <project_vertex>\nvLn=mat3(modelMatrix)*normal;vLp=position;');
  const doppelt=s.fragmentShader.includes('uniform vec3 uHoch;');let t=RAND;if(doppelt)t=t.replace('uniform vec3 uHoch;uniform vec3 uVorn;','');
  s.fragmentShader=s.fragmentShader.replace('void main() {',t+'\nvoid main() {').replace('#include <opaque_fragment>',`outgoingLight=randLicht(outgoingLight,${art?'1.':'0.'});\n#include <opaque_fragment>`);
}
// Auge: Glanz einer nassen Hornhaut, der mit Betrachter und Blick wandert. e: Augapfel ohne Blick, G: Blickrichtung, beides in Achsen des Modells
export const AUGNASS=`uniform float uFeucht;uniform vec3 uHoch;uniform vec3 uVorn;
float fensterL(vec3 R,vec3 L,vec2 g){vec3 q=normalize(cross(vec3(0.,1.,0.),L)),o=cross(L,q);vec2 d=vec2(dot(R,q),dot(R,o))/g;float k=pow(dot(d*d,d*d),.25);return(1.-smoothstep(.55,1.2,k))*(.78+.22*d.y)*step(0.,dot(R,L));}
vec3 augNass(vec3 e,vec3 G,float l){vec3 K=normalize(cameraPosition-vWelt),re=cross(uHoch,uVorn);K=vec3(dot(K,re),dot(K,uHoch),dot(K,uVorn));
float horn=1.-smoothstep(13.,18.5,l);vec3 N=normalize(e+(e-G)*horn*1.1),R=reflect(-K,N);
mat3 M=mat3(re,uHoch,uVorn);vec3 L1=normalize(vec3(-.42,.62,.95))*M,L2=normalize(vec3(.75,.10,.80))*M;
float gross=fensterL(R,L1,vec2(.15,.19)),klein=fensterL(R,L2,vec2(.06,.24)),weich=pow(max(dot(R,L1),0.),14.);
return vec3(gross*mix(.10,.62,horn)+klein*mix(.03,.16,horn),weich,horn);}`;
