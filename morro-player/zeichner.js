import {feld,hole,FORMEN} from './form.js';
const KUGEL=`#version 300 es
in vec2 p;uniform mat4 P,V,M;uniform vec4 q;uniform vec3 zoom;uniform float ding,seite,relief,D;uniform vec2 mitte,masse,nase;uniform float kipp;uniform vec4 paar[2];uniform float eins;uniform vec2 fern2;out vec2 u;out float fern;
uniform vec2 form;
// Blickrichtung eines Bildpunkts, je nach Bildform
vec3 punkt(vec2 g){vec2 e=(g-.5)*vec2(1.,-1.);if(form.x<.5){float l=e.x*form.y,b=clamp(e.y*form.y,-1.57,1.57);return vec3(sin(l)*cos(b),sin(b),-cos(l)*cos(b));}
if(form.x<1.5){float r=length(e),w=r*form.y;return vec3(e/max(r,1e-5)*sin(w),-cos(w));}return normalize(vec3(e*2.*tan(form.y*.5),-1.));}
vec3 strahl(vec2 w){return vec3(sin(w.x)*cos(w.y),sin(w.y),-cos(w.x)*cos(w.y));}
vec2 winkel(vec3 v){return vec2(atan(v.x,-v.z),asin(clamp(v.y/length(v),-1.,1.)));}
// Umkehrung: Bildpunkt zu einer Blickrichtung
vec2 stelle(vec3 v){v=normalize(v);vec2 e;if(form.x<.5)e=vec2(atan(v.x,-v.z),asin(clamp(v.y,-1.,1.)))/form.y;else if(form.x<1.5){float r=length(v.xy);e=v.xy/max(r,1e-5)*acos(clamp(-v.z,-1.,1.))/form.y;}else e=v.xy/max(-v.z,.05)/(2.*tan(form.y*.5));return e*vec2(1.,-1.)+.5;}
// Eigene Blickrichtung fuer eine Stelle im Bild: Mitte geradeaus, oben im Bild ist oben. So bleibt ein Gesicht auch weit unten oder seitlich unverzerrt
mat3 rahmen(vec2 g){vec3 z=-punkt(g),y=punkt(g-vec2(0.,.002))-punkt(g+vec2(0.,.002));y=normalize(y-z*dot(y,z));return mat3(cross(y,z),y,z);}
// Punkt der Gesichtsform zu einer Richtung, und wo das Auge der Kamera ihn gesehen hat
vec3 flaeche(vec3 s){float t=length(s.xy);if(-s.z<.36){s=vec3(s.xy/max(t,1e-4)*.933,-.36);}
// Gesichtsform: vorn gewoelbt, Nase etwas weiter vorn, Haare aussen weiter hinten
vec2 x=mat2(cos(kipp),sin(kipp),-sin(kipp),cos(kipp))*(s.xy/-s.z*D);float r=1.-min(1.,dot(x/(masse*vec2(1.18,1.25)),x/(masse*vec2(1.18,1.25))));vec2 n=(x-nase*masse.x)/(masse*vec2(.24,.3));
float z=relief*masse.x*(1.15*(pow(r,.6)-.62)+.26*exp(-dot(n,n)));return s/-s.z*(D-z);}
vec3 gesehen(vec3 a){vec3 k=vec3(seite*.032,0.,0.);return strahl(winkel(a-k)-winkel(vec3(0.,0.,-D)-k));}
void main(){fern=0.;u=q.xy+p*q.zw;
if(ding<.5){vec3 r=punkt(u-fern2);if(abs(zoom.z-1.)>1e-3){mat3 B=rahmen(zoom.xy);vec3 l=r*B;float t=length(l.xy),w=min(3.,atan(t,-l.z)*zoom.z);r=B*vec3(l.xy/max(t,1e-5)*sin(w),-cos(w));}gl_Position=P*V*vec4(r*20.,1.);}
else{mat3 B=rahmen(mitte);vec2 o=u-mitte;vec3 a=flaeche(punkt(u)*B);u=stelle(B*gesehen(a));
// Beide Augen des Gesichts muessen fuer linkes und rechtes Bild auf derselben Stelle liegen, sonst sieht man sie doppelt
if(eins>0.){vec2 c0=mitte+paar[0].zw-stelle(B*gesehen(flaeche(punkt(mitte+paar[0].xy)*B))),c1=mitte+paar[1].zw-stelle(B*gesehen(flaeche(punkt(mitte+paar[1].xy)*B))),m=(c0+c1)*.5,e=paar[0].xy-paar[1].xy;float b=.245*dot(e,e);
u+=eins*(m+(c0-m)*exp(-dot(o-paar[0].xy,o-paar[0].xy)/b)+(c1-m)*exp(-dot(o-paar[1].xy,o-paar[1].xy)/b));}
vec4 e=V*M*vec4(a+vec3(0.,0.,D),1.);fern=-e.z;gl_Position=P*e;}
gl_Position.z=0.;}`;
const FARBE=`#version 300 es
precision highp float;precision highp sampler2DArray;
in vec2 u;in float fern;out vec4 f;uniform sampler2D bild;uniform sampler2DArray maske,tiefe;uniform vec4 fenster;uniform vec4 nahfern;uniform vec4 t,k0,k1;uniform vec2 lage;uniform float misch,weit,sauber;uniform vec3 hell;uniform float sicht;uniform vec4 aug[2];uniform vec3 blick[2];uniform vec2 iris[2];uniform float roll;uniform vec4 hals;uniform float schatten,luft;uniform vec3 haut,hautfarbe;uniform vec2 hals0;
// 1 im Gesicht und am Hals, 0 bei den Haaren aussen
uniform vec4 oval;float gebiet(vec2 v){vec2 h=(v-oval.xy),x=vec2(dot(h,vec2(cos(hals0.x),sin(hals0.x))),dot(h,vec2(-sin(hals0.x),cos(hals0.x))))/oval.zw;return 1.-smoothstep(.84,1.14,length(vec2(x.x,x.y>0.?max(0.,x.y-.75)*.6:x.y)));}
float ms(vec4 k,float s,vec2 v){if(k.z<=0.)return 0.;vec2 x=(v-k.xy)/k.zw;if(any(lessThan(x,vec2(0)))||any(greaterThan(x,vec2(1))))return 0.;vec2 r=texture(maske,vec3(x,s)).rg;return mix(r.r,r.g,weit);}
float am(vec2 v){return smoothstep(.06,.94,mix(ms(k0,lage.x,v),ms(k1,lage.y,v),misch));}
vec3 farbe(vec2 v){return texture(bild,(v-t.xy)/t.zw).rgb;}
// Die Iris wandert als runde Scheibe, die freie Stelle bekommt Augenweiss, die Lider bleiben stehen
float spalt(vec2 v,vec4 g,mat2 m){vec2 e=m*(v-g.xy)/(g.z*vec2(1.02,max(.2,g.w*1.02)));return 1.-smoothstep(.62,1.05,dot(e,e));}
// quer: am Rand der Kugel ist das Bild waagerecht gestreckt, hier wird gleichmaessig gerechnet
uniform float quer;vec3 fk(vec2 v){return farbe(vec2(v.x/quer,v.y));}
vec3 schau(vec2 v){vec3 c=farbe(v);v.x*=quer;mat2 m=mat2(cos(roll),-sin(roll),sin(roll),cos(roll));
for(int i=0;i<2;i++){float R0=blick[i].z;if(R0<=0.)continue;vec4 g=aug[i];float o=spalt(v,g,m);if(o<=0.)continue;
vec2 S=blick[i].xy,I=iris[i],p=v-S,q=v-I;float da=length(q)/R0;
vec2 ax=vec2(cos(roll),sin(roll));vec4 W=vec4(0);for(int k=0;k<6;k++){float h=(k<3?-1.:1.)*(1.4+.3*float(k%3));vec2 w=I+ax*h*R0;float b=spalt(w,g,m);vec3 f=fk(w);W+=vec4(f,1.)*(b*b*pow(dot(f,vec3(.33)),3.)+1e-6);}vec2 e=m*(v-g.xy)/(g.z*vec2(1.02,max(.2,g.w*1.02)));vec3 weiss=W.rgb/W.a*mix(.84,1.,o)*mix(.70,1.02,smoothstep(-.95,-.1,e.y));float l=smoothstep(.02,.22,length(S)/R0);vec3 n=mix(c,weiss,(1.-smoothstep(1.1,1.4,da))*l);
vec2 k=m*(p-I);k.y=-k.y;vec2 spiegel=I+k*m;float unter=1.-smoothstep(.4,1.,spalt(p,g,m));
vec3 is=mix(fk(p),fk(spiegel),unter*spalt(spiegel,g,m));n=mix(n,is,1.-smoothstep(.88,1.06,length(p-I)/R0));
c=mix(c,n,smoothstep(.25,1.,o));}return c;}
const vec2 R[8]=vec2[8](vec2(1,0),vec2(.707,.707),vec2(0,1),vec2(-.707,.707),vec2(-1,0),vec2(-.707,-.707),vec2(0,-1),vec2(.707,-.707));
void main(){if(any(lessThan(u,vec2(0)))||any(greaterThan(u,vec2(1))))discard;
float a=am(u),sh=0.,ht=0.;
// Weicher Schatten unter dem Kinn: der echte Hals wird dort etwas dunkler, so wirkt das Gesicht aufgesetzt statt davorgeschwebt
if(hals.z>0.){vec2 h=(u-hals.xy)/hals.z,x=vec2(dot(h,vec2(cos(hals.w),sin(hals.w))),dot(h,vec2(-sin(hals.w),cos(hals.w))));ht=x.y;sh=schatten*smoothstep(.75,1.05,x.y)*(1.-smoothstep(1.1,1.75,x.y))*(1.-smoothstep(.22,.55,abs(x.x)))*sicht;}
if(a<.004){if(sh<.004)discard;f=vec4(0.,0.,0.,sh);return;}vec3 c=schau(u);
if(sauber>0.){vec2 px=(k0.z>0.?k0.zw:k1.zw)/256.;float n=1.;for(int i=0;i<8;i+=2)n=min(n,min(am(u+R[i]*px*7.),am(u+R[i+1]*px*13.)));
if(n<.9){vec3 s=vec3(0),h=vec3(0);float w=0.,wh=0.;
for(int i=0;i<8;i++)for(int j=1;j<4;j++){vec2 v=u+R[i]*px*float(j*j)*1.7;float b=am(v);vec3 q=farbe(v);float g=b*b*b*b/float(j),e=(1.-b)*(1.-b)*(1.-b);s+=q*g;w+=g;h+=q*e;wh+=e;}
if(w>.02){s/=w;const vec3 L=vec3(.2126,.7152,.0722);float y=dot(c,L),z=dot(s,L);
if(wh>.02){h/=wh;vec3 cs=s/(z+.12),ch=h/(dot(h,L)+.12),cc=c/(y+.12),d=cs-ch;float l=dot(d,d),t=dot(cc-ch,d)/max(l,1e-4);
c=mix(c,s*y/max(z,.03),(1.-smoothstep(.45,.95,t))*smoothstep(.004,.03,l)*sauber*smoothstep(.9,.5,n));}
vec3 rein=s*clamp(mix(y,z,.45)/max(z,.03),.35,1.6);c=mix(c,rein,smoothstep(.97,.6,a)*sauber);}
a*=mix(1.,smoothstep(0.,.35,a),sauber*.6);}}
// Was in Wirklichkeit davor ist (Hand, Tasse, Tuer), verdeckt das Gesicht
if(nahfern.z>.5){vec2 w=(gl_FragCoord.xy-fenster.xy)/fenster.zw;float s=0.;for(int i=0;i<4;i++){float d=texture(tiefe,vec3(w+R[i*2]*.006,nahfern.w)).r;float m=nahfern.z>1.5?d*nahfern.x:nahfern.x*nahfern.y/max(nahfern.y-d*(nahfern.y-nahfern.x),1e-5);s+=smoothstep(-.03,.03,m-fern+luft);}a*=s*.25;if(a<.004)discard;}
if(hals.z>0.)a*=1.-smoothstep(1.06,1.75,ht);a*=sicht;
// Nur Hautfarbenes an die Puppe angleichen, Augen, Lippen und Haare bleiben weitgehend
if(hautfarbe.x>0.){const vec3 Y=vec3(.2126,.7152,.0722);vec3 d=c/(dot(c,Y)+.04)-hautfarbe/(dot(hautfarbe,Y)+.04);c*=mix(vec3(1.),haut,(1.-smoothstep(.05,.3,dot(d,d)))*gebiet(u));}
c=clamp(c*hell,0.,1.);f=vec4(c*a,a+(1.-a)*sh);}`;
const TAFEL=[`#version 300 es
in vec2 p;uniform mat4 P,V;uniform vec4 o;out vec2 u;void main(){u=p;gl_Position=P*V*vec4(o.x+(p.x-.5)*o.z,o.y+(.5-p.y)*o.w,0.,1.);gl_Position.z=0.;}`,`#version 300 es
precision mediump float;in vec2 u;out vec4 f;uniform sampler2D bild;uniform float rund;void main(){if(rund>.5){float d=length(u-.5)*2.;float a=1.-smoothstep(.75,1.,d);f=vec4(vec3(mix(1.,.1,smoothstep(.45,.6,d)))*a,a);}else f=texture(bild,u);}`];
const LEER=new Float32Array(6);
export class Zeichner{
  constructor(gl){
    this.gl=gl;this.weit=0;this.sauber=1;this.sicht=1;this.ring=[];this.platz=null;this.hell=[1,1,1];this.gesicht=[null,null];this.form=FORMEN.vr180;this.zoom=[.5,.5,1];this.jetzt=null;this.fern=null;
    const bau=(v,f)=>{const p=gl.createProgram();for(const [a,q] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(a);gl.shaderSource(s,q);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
      gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name.replace('[0]','');u[n]=gl.getUniformLocation(p,n)}return{p,u}};
    this.a=bau(KUGEL,FARBE);this.b=bau(...TAFEL);
    const N=40,v=[],i=[];for(let y=0;y<=N;y++)for(let x=0;x<=N;x++)v.push(x/N,y/N);
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=y*(N+1)+x;i.push(o,o+1,o+N+1,o+1,o+N+2,o+N+1)}
    this.netz=gl.createVertexArray();gl.bindVertexArray(this.netz);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(i),gl.STATIC_DRAW);this.n=i.length;
    const tex=(z=gl.TEXTURE_2D)=>{const t=gl.createTexture();gl.bindTexture(z,t);for(const [k,w] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(z,k,w);return t};
    this.neueTex=tex;this.voll=tex();this.teil=[tex(),tex()];this.text=tex();this.menue=tex();this.maske=tex(gl.TEXTURE_2D_ARRAY);this.fach=[-1,-1,-1,-1];
    this.lein=[null,null];this.kasten=[null,null];gl.pixelStorei(gl.UNPACK_ALIGNMENT,1)}
  // heller: Licht ohne Deckkraft. Es wird zum Bild der echten Umgebung addiert
  leeren(fb,w,h,heller=0){const gl=this.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,w,h);gl.clearColor(heller,heller*.97,heller*.9,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
  plaetze(L){if(this.schub!==L.schub||this.vonL!==L){this.schub=L.schub;this.vonL=L;for(const r of this.ring)r.t=-1}return this.ring}
  // Sofort-Modus: Videobild zwischenlagern, bis seine Maske da ist
  lagern(video,L,t){
    const gl=this.gl,K=L.kasten;if(!K[0]||!K[1])return;
    // der gezeigte Platz und der gerade gepruefte bleiben stehen
    const R=this.plaetze(L);let p=R.length<14?null:R.filter(q=>q!==this.platz&&!(L.offen&&q.t===L.offen.t)).reduce((a,b)=>a.t<b.t?a:b);if(!p){p={tex:[this.neueTex(),this.neueTex()],k:[null,null],t:-1};R.push(p)}
    gl.activeTexture(gl.TEXTURE0);
    for(const a of[0,1]){const s=Math.min(1,K[a][2]*1.14),x=Math.max(0,Math.min(1-s,K[a][0]-s/2)),y=Math.max(0,Math.min(1-s,K[a][1]-s/2)),n=Math.min(1024,Math.max(256,Math.ceil(s*feld(video,this.form,a,true)[3]/128)*128));let l=this.lein[a];
      if(!l||l.canvas.width<n||l.canvas.width>n*1.6)l=this.lein[a]=new OffscreenCanvas(n,n).getContext('2d',{alpha:false,desynchronized:true});
      const c=l.canvas.width;hole(l,video,feld(video,this.form,a,true),[x,y,s,s]);gl.bindTexture(gl.TEXTURE_2D,p.tex[a]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,l.canvas);p.k[a]=[x,y,s,s]}
    p.t=t}
  // Videobild und passende Masken gemeinsam uebernehmen
  nimm(video,M,t,art,platz=null){
    const gl=this.gl,m=M.m,[i,j,misch]=M.stelle(t),q=[[M.hol(i,0),M.hol(j,0)],[M.hol(i,1),M.hol(j,1)]];
    if(q.flat().some(x=>!x))return false;
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.maske);
    if(this.M!==M){this.M=M;this.fach=[-1,-1,-1,-1]}
    if(this.m!==m){this.m=m;gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RG8,m,m,4,0,gl.RG,gl.UNSIGNED_BYTE,null);this.puffer=new Uint8Array(m*m*2);this.fach=[-1,-1,-1,-1]}
    const lege=(n,a,d)=>{const f=a*2+n%2;if(this.fach[f]===n)return f;const o=this.puffer,r=d.r;for(let x=0,l=m*m;x<l;x++){const b=r[x];o[2*x]=(b>>4)*17;o[2*x+1]=(b&15)*17}gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,f,m,m,1,gl.RG,gl.UNSIGNED_BYTE,o);this.fach[f]=n;return f};
    const neu=[0,1].map(a=>({k0:q[a][0].k,k1:q[a][1].k,misch,lage:[lege(i,a,q[a][0]),i===j?a*2+i%2:lege(j,a,q[a][1])]}));
    if(platz){neu[0].tex=platz.tex[0];neu[1].tex=platz.tex[1];neu[0].t=platz.k[0];neu[1].t=platz.k[1];this.jetzt=neu;this.platz=platz;return true}
    gl.activeTexture(gl.TEXTURE0);
    if(art===1){gl.bindTexture(gl.TEXTURE_2D,this.voll);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video);neu[0].tex=neu[1].tex=this.voll;neu[0].t=[0,0,2,1];neu[1].t=[-1,0,2,1]}
    else for(let a=0;a<2;a++){
      const E=feld(video,this.form,a,!!M.k?.quadrat),W=E[2],H=E[3],k=huelle(q[a][0].k,q[a][1].k);neu[a].tex=this.teil[a];
      if(!k){neu[a].t=[0,0,1,1];continue}
      const s=Math.min(2048,Math.ceil(Math.max(k[2]*W,k[3]*H)*1.1/128)*128);let l=this.lein[a];
      if(!l||l.canvas.width<s||l.canvas.width>s*1.6){l=this.lein[a]=new OffscreenCanvas(s,s).getContext('2d',{alpha:false,desynchronized:true});l.imageSmoothingQuality='medium'}
      const c=l.canvas.width;hole(l,video,E,k);
      gl.bindTexture(gl.TEXTURE_2D,this.teil[a]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,l.canvas);neu[a].t=k}
    this.jetzt=neu;return true}
  auge(a,P,V,ding=null){
    const b=(ding?ding.mono:this.mono)?0:a,gl=this.gl,d=this.jetzt&&this.jetzt[b];if(!d)return;const k=huelle(d.k0,d.k1);if(!k)return;
    const {p,u}=this.a;gl.useProgram(p);gl.bindVertexArray(this.netz);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.maske);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,d.tex);
    gl.uniform1i(u.bild,0);gl.uniform1i(u.maske,1);gl.activeTexture(gl.TEXTURE2);const r=ding&&ding.real&&ding.real[a];gl.bindTexture(gl.TEXTURE_2D_ARRAY,r?r.tex:this.maske);gl.uniform1i(u.tiefe,2);gl.uniform4fv(u.nahfern,r?r.nf:[0,0,0,0]);if(r)gl.uniform4fv(u.fenster,r.fenster);gl.activeTexture(gl.TEXTURE0);gl.uniformMatrix4fv(u.P,false,P);gl.uniformMatrix4fv(u.V,false,V);gl.uniform4fv(u.q,k);gl.uniform4fv(u.t,d.t);gl.uniform4fv(u.k0,d.k0);gl.uniform4fv(u.k1,d.k1);gl.uniform2fv(u.lage,d.lage);gl.uniform1f(u.misch,d.misch);gl.uniform1f(u.weit,this.weit);gl.uniform1f(u.sauber,this.sauber);gl.uniform3fv(u.zoom,this.zoom);gl.uniform3fv(u.hell,this.hell);gl.uniform1f(u.sicht,this.sicht*(this.sicht2??1));gl.uniform1f(u.schatten,this.schatten||0);gl.uniform1f(u.luft,this.luft||0);gl.uniform3fv(u.haut,this.haut||[1,1,1]);const ov=this.oval&&this.oval[b];gl.uniform4fv(u.oval,ov?ov.slice(0,4):[.5,.5,1,1]);gl.uniform2fv(u.hals0,ov?[ov[4],0]:[0,0]);gl.uniform3fv(u.hautfarbe,this.haut&&this.hautfarbe||[0,0,0]);gl.uniform4fv(u.hals,this.hals&&this.hals[b]||[0,0,0,0]);
    const g=this.gesicht[b];if(g){gl.uniform4fv(u.aug,g.aug);gl.uniform3fv(u.blick,g.blick);gl.uniform2fv(u.iris,g.iris);gl.uniform1f(u.roll,g.roll);gl.uniform1f(u.quer,g.quer||1)}else gl.uniform3fv(u.blick,LEER);
    gl.uniform2f(u.form,this.form.typ,this.form.skala);gl.uniform1f(u.ding,ding?1:0);if(ding){gl.uniformMatrix4fv(u.M,false,ding.M);gl.uniform1f(u.seite,b?1:-1);gl.uniform1f(u.relief,ding.relief);gl.uniform1f(u.D,ding.D);gl.uniform2fv(u.mitte,ding.mitte[b]);gl.uniform2fv(u.masse,ding.masse);gl.uniform2fv(u.nase,ding.nase);gl.uniform1f(u.kipp,ding.kipp||0);const q=!ding.mono&&ding.paar&&ding.paar[b];gl.uniform1f(u.eins,q?ding.eins:0);if(q)gl.uniform4fv(u.paar,q)}else gl.uniform2fv(u.fern2,this.fern?this.fern[a]:[0,0]);
    gl.drawElements(gl.TRIANGLES,this.n,gl.UNSIGNED_SHORT,0)}
  schrift(t){
    if(this.alt===t)return;this.alt=t;const gl=this.gl,c=this.tc||(this.tc=new OffscreenCanvas(1408,640)),x=c.getContext('2d');x.clearRect(0,0,1408,640);x.font='34px system-ui,sans-serif';
    const z=[];for(const a of t.split('\n')){let s='';for(const w of a.split(' ')){if(x.measureText(s+w).width>1320){z.push(s);s=''}s+=w+' '}z.push(s)}
    x.fillStyle='rgba(20,23,26,.86)';x.beginPath();x.roundRect(0,0,1408,Math.min(640,z.length*46+50),28);x.fill();x.fillStyle='#eceff1';z.forEach((s,i)=>x.fillText(s,44,60+i*46));
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.text);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}
  lade(c){const gl=this.gl;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.menue);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}
  // o: Mitte x,y und Breite, Hoehe in Metern; t: Textur oder null fuer den Zeigepunkt
  flaeche(P,V,o,t){const gl=this.gl,{p,u}=this.b;gl.useProgram(p);gl.bindVertexArray(this.netz);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t||this.text);gl.uniform1i(u.bild,0);gl.uniform1f(u.rund,t?0:1);gl.uniform4fv(u.o,o);gl.uniformMatrix4fv(u.P,false,P);gl.uniformMatrix4fv(u.V,false,V);gl.drawElements(gl.TRIANGLES,this.n,gl.UNSIGNED_SHORT,0)}
}
// gemeinsamer Ausschnitt zweier Zeitpunkte, auf das Auge begrenzt
export function huelle(a,b){if(a[2]<=0)a=b;if(b[2]<=0)b=a;if(a[2]<=0)return null;
  const x=Math.max(0,Math.min(a[0],b[0])),y=Math.max(0,Math.min(a[1],b[1])),r=Math.min(1,Math.max(a[0]+a[2],b[0]+b[2])),u=Math.min(1,Math.max(a[1]+a[3],b[1]+b[3]));return r>x&&u>y?[x,y,r-x,u-y]:null}
