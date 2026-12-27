// Findet den ausgedruckten Marker in den Kamerabildern der Quest und rechnet aus, wo er im Raum ist.
import {createReferenceCamera,solveSingleTagPose,cvToGL,product,poseAt,matToQuat,quatSlerp,quatAngle,composeRigid,vectorRigid,diversity} from './lib/tag/src/index.mjs';

// Kantenlänge des schwarzen Quadrats in Millimetern
export const MARKER={0:160,1:80,2:45};
const KEY='morro-design/kamera/v1';
const H=[[-1,-1],[1,-1],[1,1],[-1,1]];

export class Marker{
  constructor(video){
    this.video=video;this.history=[];this.rows=[];this.queue=[];this.pose=null;this.lastSeen=-1e9;this.error=null;this.count=0;
    this.phase='aus';            // aus · sucht · misst · rechnet · bereit
    this.progress=0;this.quality=null;this.cal=this.load();this.f={p:null,q:null,t:0,v:[0,0,0],bad:0};this.onchange=()=>{};
  }
  load(){try{const c=JSON.parse(localStorage.getItem(KEY));return c&&c.X?.length===16&&c.fx>0?c:null}catch{return null}}
  async start(){
    this.error=null;
    if(!this.cam){
      const geometry=await (await fetch(new URL('./lib/tag/rigs/ms-qr-main-l.json',import.meta.url))).json();
      this.cam=createReferenceCamera({video:this.video,geometry,getContext:()=>({}),
        getSettings:()=>({horizontalFovDeg:73,printScale:1,maxLongEdge:1280,maxHz:30,detectMode:'two-stage',decimate:this.near?2:1.5,solveUnassigned:false}),
        onObservation:(o,s)=>this.observe(o,s),onError:e=>{this.error=e.message;this.onchange()}});
    }
    const ok=await this.cam.start();
    if(!ok&&!this.cam.isRunning()){this.phase='aus';this.error=this.error||'Kamera nicht verfügbar';this.onchange();return false}
    this.phase=this.cal?'sucht':'misst';this.rows=[];this.onchange();return true;
  }
  stop(){this.cam?.stop();this.phase='aus';this.pose=null;this.onchange()}
  recalibrate(){this.cal=null;this.rows=[];this.progress=0;this.pose=null;this.f.p=null;this.phase='misst';this.onchange()}
  get running(){return !!this.cam?.isRunning()}
  visible(now){return now-this.lastSeen<450}
  reset(){this.history=[];this.rows=[];this.queue=[];this.f.p=null;this.pose=null}

  observe(o,s){
    this.count++;
    const m=s.videoFrameMetadata||{},cap=Number.isFinite(m.captureTime)?m.captureTime:(m.callbackAtPerformanceMs??s.submittedAtPerformanceMs)-45;
    let best=null;
    for(const d of o.unassignedDetections||[]){
      const mm=MARKER[d.id];if(!mm||d.corners?.length!==4)continue;
      const e=Math.min(...d.corners.map((p,i)=>Math.hypot(p.x-d.corners[(i+1)&3].x,p.y-d.corners[(i+1)&3].y)));
      if(!best||e>best.e)best={id:d.id,mm,e,corners:d.corners.map(p=>({x:p.x,y:p.y}))};
    }
    if(!best)return;
    this.size=s.imageSize;this.near=best.e>90;this.queue.push({cap,...best});if(this.queue.length>8)this.queue.shift();
  }

  // jede Bildwiederholung der Brille
  frame(time,viewer,dt){
    const now=performance.now();
    if(viewer)this.history.push({scope:'a',xrRafTimeMs:time,worldFromViewer:Array.from(viewer)});
    const keep=this.phase==='misst'||this.phase==='rechnet'?9000:360;if(this.history.length>keep)this.history.splice(0,this.history.length-keep);
    const off=this.cal?.dt??0,last=this.history.at(-1)?.xrRafTimeMs??0;
    while(this.queue.length&&this.queue[0].cap+Math.max(off,0)<=last-1){
      const d=this.queue.shift();this.lastSeen=now;
      if(this.phase==='misst')this.collect(d);
      else if(this.cal)this.measure(d);
    }
    // zwischen zwei Kamerabildern weich weiterführen
    const f=this.f;if(!f.p||!this.cal)return;
    const speed=Math.hypot(...f.v),sicher=Math.min(1,Math.max(0,(speed-.05)/.07)),lead=this.visible(now)?sicher*Math.min(.19,Math.max(0,(time-f.t)/1000)+1/(2*Math.PI*(1.1+30*speed))+1/30):0;
    const goal=f.p.map((v,i)=>v+f.v[i]*lead),k=1-Math.exp(-dt*(12+18*sicher));
    this.sp=this.sp?this.sp.map((v,i)=>v+(goal[i]-v)*k):goal;this.sq=this.sq?quatSlerp(this.sq,f.q,k):f.q;
    if(Math.hypot(...goal.map((v,i)=>v-this.sp[i]))>.35){this.sp=goal;this.sq=f.q}
    this.pose=composeRigid(this.sp,this.sq);
  }

  K(size=this.size){const s=size[0]/this.cal.w,fx=this.cal.fx*s;return{width:size[0],height:size[1],fx,fy:fx,cx:size[0]/2,cy:size[1]/2,k1:0}}
  measure(d){
    const s=solveSingleTagPose(d,this.K(),{edgeMm:d.mm,minEdgePx:11,maxRmsPx:3});if(!s)return;
    const head=poseAt(this.history,d.cap+this.cal.dt);if(!head)return;
    const W=product(head,this.cal.X,cvToGL(s.pose)),p=[W[12],W[13],W[14]],q=matToQuat(W),f=this.f,t=d.cap+this.cal.dt;
    if(!f.p||t-f.t>1500){Object.assign(f,{p,q,t,v:[0,0,0],bad:0});this.phase='bereit';this.onchange();return}
    const h=Math.max(.008,(t-f.t)/1000),jump=Math.hypot(...p.map((v,i)=>v-f.p[i])),turn=quatAngle(q,f.q);
    // ein flacher Marker kann aus der Ferne kurz „umkippen“: solche Einzelbilder verwerfen
    if((turn>.55&&jump<.12||jump>.5)&&f.bad<6){f.bad++;return}
    f.bad=0;const raw=p.map((v,i)=>(v-f.p[i])/h),kv=.35;f.v=f.v.map((v,i)=>v+(raw[i]-v)*kv);
    const sp=Math.hypot(...f.v),a=c=>{const r=2*Math.PI*c*h;return r/(r+1)},ap=a(1.1+30*sp),aq=a(.9+5*turn/h*.25+9*sp);
    f.p=f.p.map((v,i)=>v+(p[i]-v)*ap);f.q=quatSlerp(f.q,q,aq);f.t=t;
    if(sp<.03)f.v=f.v.map(v=>v*.8);
    if(this.phase!=='bereit'){this.phase='bereit';this.onchange()}
  }

  // Einmessen: der Marker liegt still, die Brille bewegt sich
  collect(d){
    if(d.e<34)return;const h=poseAt(this.history,d.cap);if(!h)return;
    const l=this.lastRow;
    if(l){const mv=Math.hypot(h[12]-l[12],h[13]-l[13],h[14]-l[14]),tn=quatAngle(matToQuat(h),matToQuat(l));if(mv<.018&&tn<.04)return}
    this.lastRow=h;const r=d.mm/2000;
    this.rows.push({scope:'a',captureTime:d.cap,tags:[{id:d.id,points:H.map(c=>[c[0]*r,c[1]*r]),pixels:d.corners}]});
    if(this.rows.length>170)this.rows.splice(0,20);
    const v=this.rows.length>8?diversity(this.rows,this.history,this.size):null;
    const part=v?Math.min(1,(v.maxAngleDeg||0)/22)*.3+Math.min(1,(v.translationSpanM||0)/.45)*.3:0;
    this.progress=Math.min(.99,Math.min(1,this.rows.length/70)*.4+part);this.onchange();
    if(this.rows.length>=(this.next||64)&&v?.ok&&part>.5)setTimeout(()=>this.solve(),320);
  }
  solve(){
    if(this.phase!=='misst')return;this.phase='rechnet';this.onchange();
    const first=this.history[0]?.xrRafTimeMs+251,end=this.history.at(-1).xrRafTimeMs-251,rows=this.rows.filter(r=>r.captureTime>=first&&r.captureTime<=end),size=this.size.slice();
    const w=new Worker(new URL('./lib/tag/src/calibration-worker.mjs',import.meta.url),{type:'module'}),done=()=>{w.terminate();clearTimeout(to)};
    const again=()=>{this.next=rows.length+22;this.phase='misst';this.onchange()},to=setTimeout(()=>{done();again()},45000);
    w.onerror=()=>{done();again()};
    w.onmessage=({data})=>{
      if(data.type==='progress')return;done();
      if(data.type==='error')return again();
      const r=data.result,v=r.validation;this.report=v;
      const good=v.passed,fair=v.positionP95Mm<22&&v.angleP95Deg<3&&v.translationSafe&&v.offsetSafe;
      if(!good&&!(fair&&rows.length>105))return again();
      this.cal={w:size[0],fx:r.K.fx,X:r.viewerFromCameraGL,dt:r.timeOffsetMs,mm:v.positionP95Mm};this.quality=v.positionP95Mm;this.next=0;
      try{localStorage.setItem(KEY,JSON.stringify(this.cal))}catch{}
      this.f.p=null;this.sp=null;this.phase='sucht';this.rows=[];this.progress=1;this.onchange('fertig');
    };
    w.postMessage({id:1,payload:{rows,history:this.history.slice(),imageSize:size,model:'centered-square'}});
  }
}
