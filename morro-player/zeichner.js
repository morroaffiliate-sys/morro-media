const KUGEL=`#version 300 es
in vec2 p;uniform mat4 P,V;uniform vec4 q;uniform vec3 zoom;out vec2 u;
void main(){u=q.xy+p*q.zw;vec2 g=zoom.xy+(u-zoom.xy)*zoom.z;float l=(g.x-.5)*3.14159265,b=clamp((.5-g.y)*3.14159265,-1.57,1.57);
vec4 w=vec4(sin(l)*cos(b)*20.,sin(b)*20.,-cos(l)*cos(b)*20.,1.);gl_Position=P*V*w;gl_Position.z=0.;}`;
const FARBE=`#version 300 es
precision highp float;precision highp sampler2DArray;
in vec2 u;out vec4 f;uniform sampler2D bild;uniform sampler2DArray maske;uniform vec4 t,k0,k1;uniform vec2 lage;uniform float misch,weit,sauber;
float ms(vec4 k,float s,vec2 v){if(k.z<=0.)return 0.;vec2 x=(v-k.xy)/k.zw;if(any(lessThan(x,vec2(0)))||any(greaterThan(x,vec2(1))))return 0.;vec2 r=texture(maske,vec3(x,s)).rg;return mix(r.r,r.g,weit);}
float am(vec2 v){return smoothstep(.06,.94,mix(ms(k0,lage.x,v),ms(k1,lage.y,v),misch));}
vec3 farbe(vec2 v){return texture(bild,(v-t.xy)/t.zw).rgb;}
const vec2 R[8]=vec2[8](vec2(1,0),vec2(.707,.707),vec2(0,1),vec2(-.707,.707),vec2(-1,0),vec2(-.707,-.707),vec2(0,-1),vec2(.707,-.707));
void main(){if(any(lessThan(u,vec2(0)))||any(greaterThan(u,vec2(1))))discard;
float a=am(u);if(a<.004)discard;vec3 c=farbe(u);
if(sauber>0.){vec2 px=(k0.z>0.?k0.zw:k1.zw)/256.;float n=1.;for(int i=0;i<8;i+=2)n=min(n,min(am(u+R[i]*px*7.),am(u+R[i+1]*px*13.)));
if(n<.9){vec3 s=vec3(0),h=vec3(0);float w=0.,wh=0.;
for(int i=0;i<8;i++)for(int j=1;j<4;j++){vec2 v=u+R[i]*px*float(j*j)*1.7;float b=am(v);vec3 q=farbe(v);float g=b*b*b*b/float(j),e=(1.-b)*(1.-b)*(1.-b);s+=q*g;w+=g;h+=q*e;wh+=e;}
if(w>.02){s/=w;const vec3 L=vec3(.2126,.7152,.0722);float y=dot(c,L),z=dot(s,L);
if(wh>.02){h/=wh;vec3 cs=s/(z+.12),ch=h/(dot(h,L)+.12),cc=c/(y+.12),d=cs-ch;float l=dot(d,d),t=dot(cc-ch,d)/max(l,1e-4);
c=mix(c,s*y/max(z,.03),(1.-smoothstep(.45,.95,t))*smoothstep(.004,.03,l)*sauber*smoothstep(.9,.5,n));}
vec3 rein=s*clamp(mix(y,z,.45)/max(z,.03),.35,1.6);c=mix(c,rein,smoothstep(.97,.6,a)*sauber);}
a*=mix(1.,smoothstep(0.,.35,a),sauber*.6);}}
f=vec4(c*a,a);}`;
const TAFEL=[`#version 300 es
in vec2 p;uniform mat4 P,V;out vec2 u;void main(){u=p;gl_Position=P*V*vec4((p.x-.5)*1.1,-.42-p.y*.5,-1.5,1.);gl_Position.z=0.;}`,`#version 300 es
precision mediump float;in vec2 u;out vec4 f;uniform sampler2D bild;void main(){f=texture(bild,u);}`];
export class Zeichner{
  constructor(gl){
    this.gl=gl;this.weit=0;this.sauber=1;this.zoom=[.5,.5,1];this.jetzt=null;
    const bau=(v,f)=>{const p=gl.createProgram();for(const [a,q] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(a);gl.shaderSource(s,q);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));gl.attachShader(p,s)}
      gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u}};
    this.a=bau(KUGEL,FARBE);this.b=bau(...TAFEL);
    const N=40,v=[],i=[];for(let y=0;y<=N;y++)for(let x=0;x<=N;x++)v.push(x/N,y/N);
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const o=y*(N+1)+x;i.push(o,o+1,o+N+1,o+1,o+N+2,o+N+1)}
    this.netz=gl.createVertexArray();gl.bindVertexArray(this.netz);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(v),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(i),gl.STATIC_DRAW);this.n=i.length;
    const tex=(z=gl.TEXTURE_2D)=>{const t=gl.createTexture();gl.bindTexture(z,t);for(const [k,w] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(z,k,w);return t};
    this.voll=tex();this.teil=[tex(),tex()];this.text=tex();this.maske=tex(gl.TEXTURE_2D_ARRAY);this.fach=[-1,-1,-1,-1];
    this.lein=[null,null];this.kasten=[null,null];gl.pixelStorei(gl.UNPACK_ALIGNMENT,1)}
  leeren(fb,w,h){const gl=this.gl;gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.viewport(0,0,w,h);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA)}
  // Videobild und passende Masken gemeinsam uebernehmen
  nimm(video,M,t,art){
    const gl=this.gl,m=M.m,[i,j,misch]=M.stelle(t),q=[[M.hol(i,0),M.hol(j,0)],[M.hol(i,1),M.hol(j,1)]];
    if(q.flat().some(x=>!x))return false;
    gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.maske);
    if(this.m!==m){this.m=m;gl.texImage3D(gl.TEXTURE_2D_ARRAY,0,gl.RG8,m,m,4,0,gl.RG,gl.UNSIGNED_BYTE,null);this.puffer=new Uint8Array(m*m*2);this.fach=[-1,-1,-1,-1]}
    const lege=(n,a,d)=>{const f=a*2+n%2;if(this.fach[f]===n)return f;const o=this.puffer,r=d.r;for(let x=0,l=m*m;x<l;x++){const b=r[x];o[2*x]=(b>>4)*17;o[2*x+1]=(b&15)*17}gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,f,m,m,1,gl.RG,gl.UNSIGNED_BYTE,o);this.fach[f]=n;return f};
    const neu=[0,1].map(a=>({k0:q[a][0].k,k1:q[a][1].k,misch,lage:[lege(i,a,q[a][0]),i===j?a*2+i%2:lege(j,a,q[a][1])]}));
    gl.activeTexture(gl.TEXTURE0);
    if(art===1){gl.bindTexture(gl.TEXTURE_2D,this.voll);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,video);neu[0].tex=neu[1].tex=this.voll;neu[0].t=[0,0,2,1];neu[1].t=[-1,0,2,1]}
    else for(let a=0;a<2;a++){
      const W=video.videoWidth/2,H=video.videoHeight,k=huelle(q[a][0].k,q[a][1].k);neu[a].tex=this.teil[a];
      if(!k){neu[a].t=[0,0,1,1];continue}
      const s=Math.min(2048,Math.ceil(Math.max(k[2]*W,k[3]*H)*1.1/128)*128);let l=this.lein[a];
      if(!l||l.canvas.width<s||l.canvas.width>s*1.6){l=this.lein[a]=new OffscreenCanvas(s,s).getContext('2d',{alpha:false,desynchronized:true});l.imageSmoothingQuality='medium'}
      const c=l.canvas.width;l.drawImage(video,(a+k[0])*W,k[1]*H,k[2]*W,k[3]*H,0,0,c,c);
      gl.bindTexture(gl.TEXTURE_2D,this.teil[a]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,l.canvas);neu[a].t=k}
    this.jetzt=neu;return true}
  auge(a,P,V){
    const gl=this.gl,d=this.jetzt&&this.jetzt[a];if(!d)return;const k=huelle(d.k0,d.k1);if(!k)return;
    const {p,u}=this.a;gl.useProgram(p);gl.bindVertexArray(this.netz);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D_ARRAY,this.maske);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,d.tex);
    gl.uniform1i(u.bild,0);gl.uniform1i(u.maske,1);gl.uniformMatrix4fv(u.P,false,P);gl.uniformMatrix4fv(u.V,false,V);gl.uniform4fv(u.q,k);gl.uniform4fv(u.t,d.t);gl.uniform4fv(u.k0,d.k0);gl.uniform4fv(u.k1,d.k1);gl.uniform2fv(u.lage,d.lage);gl.uniform1f(u.misch,d.misch);gl.uniform1f(u.weit,this.weit);gl.uniform1f(u.sauber,this.sauber);gl.uniform3fv(u.zoom,this.zoom);
    gl.drawElements(gl.TRIANGLES,this.n,gl.UNSIGNED_SHORT,0)}
  schrift(t){
    if(this.alt===t)return;this.alt=t;const gl=this.gl,c=this.tc||(this.tc=new OffscreenCanvas(1408,640)),x=c.getContext('2d');x.clearRect(0,0,1408,640);x.font='34px system-ui,sans-serif';
    const z=[];for(const a of t.split('\n')){let s='';for(const w of a.split(' ')){if(x.measureText(s+w).width>1320){z.push(s);s=''}s+=w+' '}z.push(s)}
    x.fillStyle='rgba(20,23,26,.86)';x.beginPath();x.roundRect(0,0,1408,Math.min(640,z.length*46+50),28);x.fill();x.fillStyle='#eceff1';z.forEach((s,i)=>x.fillText(s,44,60+i*46));
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.text);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)}
  tafel(P,V){const gl=this.gl,{p,u}=this.b;gl.useProgram(p);gl.bindVertexArray(this.netz);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.text);gl.uniform1i(u.bild,0);gl.uniformMatrix4fv(u.P,false,P);gl.uniformMatrix4fv(u.V,false,V);gl.drawElements(gl.TRIANGLES,this.n,gl.UNSIGNED_SHORT,0)}
}
// gemeinsamer Ausschnitt zweier Zeitpunkte, auf das Auge begrenzt
function huelle(a,b){if(a[2]<=0)a=b;if(b[2]<=0)b=a;if(a[2]<=0)return null;
  const x=Math.max(0,Math.min(a[0],b[0])),y=Math.max(0,Math.min(a[1],b[1])),r=Math.min(1,Math.max(a[0]+a[2],b[0]+b[2])),u=Math.min(1,Math.max(a[1]+a[3],b[1]+b[3]));return r>x&&u>y?[x,y,r-x,u-y]:null}
