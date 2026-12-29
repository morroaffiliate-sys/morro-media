export const mal=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)o[j*4+i]=a[i]*b[j*4]+a[4+i]*b[j*4+1]+a[8+i]*b[j*4+2]+a[12+i]*b[j*4+3];return o};
// Drehung um die Hochachse (w), danach Neigung (n, + hebt die Blickrichtung -z an)
export const dreh=(w,n)=>{const c=Math.cos(w),s=Math.sin(w),d=Math.cos(n),e=Math.sin(n);return[c,0,-s,0,s*e,d,c*e,0,s*d,-e,c*d,0,0,0,0,1]};
export const lage=(r,p,g=1)=>{const o=Float32Array.from(r);for(let i=0;i<11;i++)if(i%4<3)o[i]*=g;o[12]=p[0];o[13]=p[1];o[14]=p[2];o[15]=1;return o};
export const um=m=>{const o=new Float32Array(16);for(let i=0;i<3;i++)for(let j=0;j<3;j++)o[j*4+i]=m[i*4+j];for(let i=0;i<3;i++)o[12+i]=-(o[i]*m[12]+o[4+i]*m[13]+o[8+i]*m[14]);o[15]=1;return o};
export const punkt=(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]+m[12+i]);
export const richtung=(m,p)=>[0,1,2].map(i=>m[i]*p[0]+m[4+i]*p[1]+m[8+i]*p[2]);
export const weg=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
export const quat=m=>{const t=m[0]+m[5]+m[10];let q;if(t>0){const s=Math.sqrt(t+1)*2;q=[(m[6]-m[9])/s,(m[8]-m[2])/s,(m[1]-m[4])/s,s/4]}else if(m[0]>m[5]&&m[0]>m[10]){const s=Math.sqrt(1+m[0]-m[5]-m[10])*2;q=[s/4,(m[4]+m[1])/s,(m[8]+m[2])/s,(m[6]-m[9])/s]}else if(m[5]>m[10]){const s=Math.sqrt(1+m[5]-m[0]-m[10])*2;q=[(m[4]+m[1])/s,s/4,(m[9]+m[6])/s,(m[8]-m[2])/s]}else{const s=Math.sqrt(1+m[10]-m[0]-m[5])*2;q=[(m[8]+m[2])/s,(m[9]+m[6])/s,s/4,(m[1]-m[4])/s]}const l=Math.hypot(...q)||1;return{x:q[0]/l,y:q[1]/l,z:q[2]/l,w:q[3]/l}};
export const klemm=(x,a,b)=>Math.max(a,Math.min(b,x));
export const winkel=x=>Math.atan2(Math.sin(x),Math.cos(x));
export const stufe=(a,b,x)=>{const t=klemm((x-a)/(b-a),0,1);return t*t*(3-2*t)};
