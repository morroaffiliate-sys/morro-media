// Weicher Übergang: der untere Rand läuft durchsichtig aus und nimmt die Farbe des echten Gegenstands darunter an
import * as THREE from 'three';
import {poseAt} from './lib/tag/src/index.mjs';
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z),klemm=(x,a,b)=>Math.min(b,Math.max(a,x)),hellig=c=>c.x*.2126+c.y*.7152+c.z*.0722,lin=v=>v<.04045?v/12.92:((v+.055)/1.055)**2.4;
export const BREITEN=[.015,.025,.035,.05];
const VERT='attribute float aRand;varying vec4 vRand;',FRAG=`varying vec4 vRand;uniform vec2 uUeb;uniform vec3 uUebNah;uniform vec3 uUebFern;
float uzz(vec3 p){p=fract(p*.3183+vec3(.1,.17,.13));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ura(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(uzz(i),uzz(i+vec3(1,0,0)),f.x),mix(uzz(i+vec3(0,1,0)),uzz(i+vec3(1,1,0)),f.x),f.y),mix(mix(uzz(i+vec3(0,0,1)),uzz(i+vec3(1,0,1)),f.x),mix(uzz(i+vec3(0,1,1)),uzz(i+vec3(1,1,1)),f.x),f.y),f.z);}
float uebDeck(){if(uUeb.x<.5||vRand.w>.12)return 1.;if(!gl_FrontFacing&&vRand.w<.07)return 0.;float b=uUeb.y,d=vRand.w;if(d>b*1.4)return 1.;
float n=ura(vRand.xyz*70.)*.65+ura(vRand.xyz*190.)*.35-.5;return smoothstep(.10,1.,d/b+n*.55)*smoothstep(.02,.22,d/b);}`;

export class Uebergang{
  constructor(){this.z={an:false,breite:1,hell:0,warm:0};this.g={uUeb:{value:new THREE.Vector2(0,.025)},uUebNah:{value:V(1,1,1)},uUebFern:{value:V(1,1,1)}};
    this.rand=[];this.eigen=null;this.ziel=null;this.auto=false;this.t=0;this.probe=null;this.wartet=false;this.fremd=0;this.gut=-1e9}
  setzen(o){Object.assign(this.z,o);this.z.breite=klemm(this.z.breite|0,0,BREITEN.length-1);this.farbe()}
  // einmal je Modell: untere offene Kante suchen und jedem Punkt seinen Abstand dazu mitgeben
  modell(wurzel,renderer,mass=1){
    this.wurzel=wurzel;this.rand=[];this.eigen=this.ziel=null;this.auto=false;this.fremd=0;wurzel.updateMatrixWorld(true);const inv=wurzel.matrixWorld.clone().invert(),teile=[],nr=new Map,ort=[],E=new Map;let lo=1e9,hi=-1e9;
    wurzel.traverse(o=>{if(!o.isMesh)return;const a=o.geometry.attributes.position,m=inv.clone().multiply(o.matrixWorld),P=new Float32Array(a.count*3),p=V();for(let i=0;i<a.count;i++){p.fromBufferAttribute(a,i).applyMatrix4(m);P[i*3]=p.x;P[i*3+1]=p.y;P[i*3+2]=p.z;if(o.visible){lo=Math.min(lo,p.y);hi=Math.max(hi,p.y)}}teile.push({o,P})});
    const grenze=lo+(hi-lo)*.3,fein=(hi-lo)*2e-5;
    for(const{o,P}of teile){if(!o.visible||[o.material].flat().every(q=>q.transparent))continue;const I=o.geometry.index,n=I?I.count:P.length/3,id=new Int32Array(P.length/3).fill(-1);
      const w=i=>{if(id[i]<0){const k=Math.round(P[i*3]/fein)+','+Math.round(P[i*3+1]/fein)+','+Math.round(P[i*3+2]/fein);let e=nr.get(k);if(e===undefined){e=ort.length/3;nr.set(k,e);ort.push(P[i*3],P[i*3+1],P[i*3+2])}id[i]=e}return id[i]};
      for(let i=0;i<n;i+=3){const q=[0,1,2].map(k=>I?I.getX(i+k):i+k);if(q.every(k=>P[k*3+1]>grenze))continue;const e=q.map(w);for(let k=0;k<3;k++){const a=e[k],b=e[(k+1)%3];if(a===b)continue;const s=a<b?a*4194304+b:b*4194304+a;E.set(s,(E.get(s)||0)+1)}}}
    // zusammenhängende Kanten, davon der tiefste große Ring
    const nach=new Map;for(const[s,c]of E){if(c!==1)continue;const b=s%4194304,a=(s-b)/4194304;if(Math.max(ort[a*3+1],ort[b*3+1])>grenze)continue;for(const[x,y]of[[a,b],[b,a]])(nach.get(x)||nach.set(x,[]).get(x)).push(y)}
    const fertig=new Set;let best=null;for(const s of nach.keys()){if(fertig.has(s))continue;const L=[],st=[s];fertig.add(s);const bx=new THREE.Box3();while(st.length){const a=st.pop(),p=V(ort[a*3],ort[a*3+1],ort[a*3+2]);L.push(p);bx.expandByPoint(p);for(const b of nach.get(a))if(!fertig.has(b)){fertig.add(b);st.push(b)}}
      const g=bx.getSize(V());if(Math.hypot(g.x,g.z)<(hi-lo)*.2)continue;const y=bx.getCenter(V()).y;if(!best||y<best.y)best={L,y}}
    let R=best?.L;if(!R){const F=new Map;for(const{o,P}of teile)if(o.visible)for(let i=0;i<P.length;i+=3){const k=Math.round(Math.atan2(P[i],P[i+2])*10),e=F.get(k);if(P[i+1]<grenze&&(!e||P[i+1]<e.y))F.set(k,V(P[i],P[i+1],P[i+2]))}R=[...F.values()]}   // geschlossenes Modell: tiefster Punkt je Richtung
    if(!R.length)return;const st=Math.max(1,Math.floor(R.length/200));R=R.filter((_,i)=>i%st===0);this.mitte=R.reduce((a,p)=>a.add(p),V()).divideScalar(R.length);this.rand=R;
    const weit=.13/mass,r=new Float32Array(R.flatMap(p=>[p.x,p.y,p.z])),oben=Math.max(...R.map(p=>p.y))+weit;
    for(const{o,P}of teile){const D=new Float32Array(P.length/3);for(let i=0;i<D.length;i++){const x=P[i*3],y=P[i*3+1],z=P[i*3+2];if(y>oben){D[i]=.13;continue}let d=1e9;for(let k=0;k<r.length;k+=3){const a=x-r[k],b=y-r[k+1],c=z-r[k+2],e=a*a+b*b+c*c;if(e<d)d=e}D[i]=Math.sqrt(d)*mass}
      o.geometry.setAttribute('aRand',new THREE.BufferAttribute(D,1))}
    try{this.eigenFarbe(teile,renderer)}catch(e){console.error(e)}this.farbe();
  }
  // Farbe der Haut am Rand aus dem Bild des Modells lesen, geht auch bei komprimierten Bildern
  eigenFarbe(teile,renderer){
    const N=16,ziel=new THREE.WebGLRenderTarget(N,N,{depthBuffer:false}),cam=new THREE.Camera(),xr=renderer.xr.enabled,alt=renderer.getRenderTarget(),cc=renderer.getClearColor(new THREE.Color()),ca=renderer.getClearAlpha(),S=V();let n=0;renderer.xr.enabled=false;renderer.setClearColor(0,0);
    for(const{o}of teile){const q=[o.material].flat()[0],uv=o.geometry.attributes.uv,D=o.geometry.attributes.aRand;if(!o.visible||q.transparent||!q.map||!uv)continue;const w=[];for(let i=0;i<D.count;i++)if(D.getX(i)<.03&&D.getX(i)>.004)w.push(i);if(!w.length)continue;
      const m=Math.min(N*N,w.length),p=new Float32Array(m*3),u=new Float32Array(m*2);for(let k=0;k<m;k++){const i=w[Math.floor(k*w.length/m)];p[k*3]=(k%N+.5)/N*2-1;p[k*3+1]=(Math.floor(k/N)+.5)/N*2-1;u[k*2]=uv.getX(i);u[k*2+1]=uv.getY(i)}
      const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('uv',new THREE.BufferAttribute(u,2));
      const mat=new THREE.ShaderMaterial({uniforms:{b:{value:q.map}},depthTest:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position,1.);gl_PointSize=1.;}',fragmentShader:'varying vec2 u;uniform sampler2D b;void main(){gl_FragColor=vec4(sqrt(textureLod(b,u,3.).rgb),1.);}'}),pt=new THREE.Points(g,mat);pt.frustumCulled=false;
      const sc=new THREE.Scene();sc.add(pt);renderer.setRenderTarget(ziel);renderer.clear();renderer.render(sc,cam);const B=new Uint8Array(N*N*4);renderer.readRenderTargetPixels(ziel,0,0,N,N,B);for(let k=0;k<m;k++){S.x+=(B[k*4]/255)**2;S.y+=(B[k*4+1]/255)**2;S.z+=(B[k*4+2]/255)**2;n++}g.dispose();mat.dispose()}
    renderer.setRenderTarget(alt);renderer.setClearColor(cc,ca);renderer.xr.enabled=xr;ziel.dispose();if(n)this.eigen=S.divideScalar(n);
  }
  // in den Shader jedes Materials einsetzen
  einsetzen(s,art){
    if(art)return;                        // Augen und Mundinneres liegen weit über dem Rand
    Object.assign(s.uniforms,this.g);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VERT).replace('#include <project_vertex>','#include <project_vertex>\nvRand=vec4(position,aRand);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+FRAG)
      .replace('#include <color_fragment>','#include <color_fragment>\nif(uUeb.x>.5)diffuseColor.rgb*=mix(uUebNah,uUebFern,smoothstep(uUeb.y*.5,uUeb.y*.5+.055,vRand.w));')
      // undurchsichtige Teile überschreiben das Bild samt Tiefe: vorne deckt hinten ab, nur der echte Raum scheint durch
      .replace('#include <premultiplied_alpha_fragment>','float uDk=uebDeck();\n#ifdef OPAQUE\ngl_FragColor=vec4(gl_FragColor.rgb*uDk,uDk);\n#else\ngl_FragColor.a*=uDk;\n#endif\n#include <premultiplied_alpha_fragment>');
  }
  farbe(){
    const z=this.z,k=1.09**z.hell,w=1.035**z.warm,f=V(k*w,k,k/w/w**.4),a=V(1,1,1);if(this.auto&&this.ziel&&this.eigen){a.copy(this.ziel).divide(this.eigen);const h=klemm(hellig(this.ziel)/hellig(this.eigen),.3,2.6);a.divideScalar(hellig(this.ziel)/hellig(this.eigen));for(const c of'xyz')a[c]=klemm(a[c],.65,1.5)*h}
    a.multiply(f);const h=hellig(a),q=klemm(h**.25,.82,1.18);this.g.uUebNah.value.copy(a);this.g.uUebFern.value.set(q*(a.x/h)**.2,q*(a.y/h)**.2,q*(a.z/h)**.2);this.g.uUeb.value.set(z.an?1:0,BREITEN[z.breite]);
  }
  // läuft die Markerkamera ohnehin, liest sie alle 0,4 s die Farbe knapp unter dem Rand
  frame(dt,marker,sichtbar=true){
    const an=this.z.an&&marker?.running&&marker.cal&&this.rand.length&&this.eigen,now=performance.now();if(!an){if(this.auto&&!(marker?.running)){this.auto=false;this.ziel=null;this.farbe()}this.probe=null;return}
    if(this.probe){const off=marker.cal.dt||0,last=marker.history.at(-1)?.xrRafTimeMs??0;if(this.probe.cap+Math.max(off,0)<=last-1){const p=this.probe;this.probe=null;const h=poseAt(marker.history,p.cap+off);if(h&&sichtbar)this.nimm(this.lesen(p,h,marker))}}
    if(this.auto&&this.neu){const k=1-Math.exp(-dt/2.5);this.ziel.lerp(this.neu,k);this.farbe()}
    if(now-this.t<400||this.probe||this.wartet)return;const v=marker.video;if(!v||v.readyState<2||!v.videoWidth)return;this.t=now;
    const hol=(t,m)=>{this.wartet=false;try{const b=320,h=Math.round(b*v.videoHeight/v.videoWidth);if(!this.c){this.c=document.createElement('canvas');this.x=this.c.getContext('2d',{willReadFrequently:true})}if(this.c.width!==b||this.c.height!==h){this.c.width=b;this.c.height=h}this.x.drawImage(v,0,0,b,h);this.probe={cap:Number.isFinite(m?.captureTime)?m.captureTime:t-45,b,h,d:this.x.getImageData(0,0,b,h).data}}catch{}};
    if(v.requestVideoFrameCallback){this.wartet=true;const bis=setTimeout(()=>this.wartet=false,1500);v.requestVideoFrameCallback((t,m)=>{clearTimeout(bis);hol(t,m)})}else hol(now)
  }
  lesen(p,brille,marker){
    const C=new THREE.Matrix4().fromArray(brille).multiply(new THREE.Matrix4().fromArray(marker.cal.X)),inv=C.clone().invert(),W=this.wurzel.matrixWorld,auge=V().setFromMatrixPosition(C),f=marker.cal.fx/marker.cal.w*p.b,mw=this.mitte.clone().applyMatrix4(W),ab=V(0,-1,0).transformDirection(W),mk=marker.pose&&V(marker.pose[12],marker.pose[13],marker.pose[14]),F=[],st=Math.max(1,Math.floor(this.rand.length/40));
    for(let i=0;i<this.rand.length;i+=st){const r=this.rand[i].clone().applyMatrix4(W),n=r.clone().sub(mw).addScaledVector(ab,-r.clone().sub(mw).dot(ab)).normalize();if(auge.clone().sub(r).normalize().dot(n)<.35)continue;
      for(const t of[.008,.017,.028]){const q=r.clone().addScaledVector(ab,t).addScaledVector(n,t*.25);if(mk&&q.distanceTo(mk)<.06)continue;q.applyMatrix4(inv);if(q.z>-.1)continue;const x=Math.round(p.b/2-f*q.x/q.z),y=Math.round(p.h/2+f*q.y/q.z);if(x<2||y<2||x>p.b-3||y>p.h-3)continue;
        const c=V();for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const o=((y+a)*p.b+x+b)*4;c.x+=lin(p.d[o]/255)/9;c.y+=lin(p.d[o+1]/255)/9;c.z+=lin(p.d[o+2]/255)/9}F.push(c)}}
    const gesamt=F.length,G=F.filter(c=>Math.max(c.x,c.y,c.z)<.93&&hellig(c)>.012);if(gesamt<9||G.length<gesamt*.5)return null;
    const med=a=>a.sort((x,y)=>x-y)[a.length>>1],l=med(G.map(c=>Math.log(hellig(c)))),u=med(G.map(c=>Math.log((c.x+.01)/(c.z+.01)))),v=med(G.map(c=>Math.log((c.x+.01)/(c.y+.01))));
    const ok=G.filter(c=>Math.abs(Math.log(hellig(c))-l)<.45&&Math.abs(Math.log((c.x+.01)/(c.z+.01))-u)<.4&&Math.abs(Math.log((c.x+.01)/(c.y+.01))-v)<.25);if(ok.length<Math.max(8,gesamt*.4))return null;
    const m=ok.reduce((a,c)=>a.add(c),V()).divideScalar(ok.length),haut=m.x>m.y*1.04&&m.y>m.z*.95&&m.x<m.y*4;      // kein Hautton: Helligkeit ganz, Farbstich nur zu einem Drittel übernehmen
    if(!haut){const e=this.eigen,h=hellig(m)/hellig(e);m.lerp(e.clone().multiplyScalar(h),.65)}return m;
  }
  nimm(m){
    if(!m)return;this.gut=performance.now();if(!this.auto){this.auto=true;this.ziel=this.eigen.clone();this.neu=m;return}
    if(Math.abs(Math.log(hellig(m)/hellig(this.neu)))>.3&&++this.fremd<6)return;this.fremd=0;this.neu.lerp(m,.3);       // kurze Ausreißer, zum Beispiel eine Hand davor
  }
}
