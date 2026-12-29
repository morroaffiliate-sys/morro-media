// Findet den ausgedruckten Marker in den Kamerabildern der Quest und rechnet aus, wo er im Raum ist.
import {createReferenceCamera,solveSingleTagPose,poseAt,matToQuat,quatAngle,diversity,det4} from './lib/tag/src/index.mjs';
import {Ruhe,beide} from './ruhe.js';

// Kantenlänge des schwarzen Quadrats in Millimetern, genau wie in marker.pdf (Seite 1: Nr. 0, Seite 2: Nr. 1 und 2), gedruckt mit 100 %
export const MARKER={0:160,1:80,2:45};
const KEY='morro-design/kamera/v1';
// Eine gespeicherte Einmessung ist nur brauchbar, wenn die Kamera starr und nah an der Brille sitzt
const brauchbar=c=>{const X=c?.X;if(!Array.isArray(X)||X.length!==16||!X.every(Number.isFinite)||!(c.w>0)||!(c.fx>c.w*.2&&c.fx<c.w*4)||!(Math.abs(c.dt||0)<=250))return false;
  for(const i of[0,4,8])if(Math.abs(Math.hypot(X[i],X[i+1],X[i+2])-1)>.02)return false;
  return Math.abs(det4(X)-1)<.05&&Math.hypot(X[12],X[13],X[14])<.25};
const H=[[-1,-1],[1,-1],[1,1],[-1,1]];

export class Marker{
  constructor(video){
    this.video=video;this.history=[];this.rows=[];this.queue=[];this.pose=null;this.lastSeen=-1e9;this.error=null;this.count=0;
    this.phase='aus';            // aus · sucht · misst · rechnet · bereit
    this.progress=0;this.quality=null;this.cal=this.load();this.ruhe=new Ruhe;this.gesehen=-1e9;this.kante=0;this.start0=0;this.onchange=()=>{};
  }
  load(){try{const c=JSON.parse(localStorage.getItem(KEY));return brauchbar(c)?c:null}catch{return null}}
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
    this.reset();this.phase=this.cal?'sucht':'misst';this.start0=performance.now();this.gesehen=this.lastSeen=-1e9;this.onchange();return true;
  }
  stop(){this.cam?.stop();this.phase='aus';this.pose=null;this.onchange()}
  recalibrate(){this.cal=null;this.rows=[];this.progress=0;this.pose=null;this.ruhe.leer();this.phase='misst';this.onchange()}
  get running(){return !!this.cam?.isRunning()}
  visible(now){return now-this.lastSeen<450}
  reset(){this.history=[];this.rows=[];this.queue=[];this.ruhe.leer();this.pose=null}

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
    this.gesehen=performance.now();this.kante=best.e/s.imageSize[0];this.size=s.imageSize;this.near=best.e>90;this.queue.push({cap,...best});if(this.queue.length>8)this.queue.shift();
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
    // zwischen zwei Kamerabildern weich weiterführen; verdeckt bleibt die letzte Stelle im Raum stehen
    if(this.cal){const m=this.ruhe.bild(time,dt,this.visible(now));if(m)this.pose=m}
  }

  K(size=this.size){const s=size[0]/this.cal.w,fx=this.cal.fx*s;return{width:size[0],height:size[1],fx,fy:fx,cx:size[0]/2,cy:size[1]/2,k1:0}}
  measure(d){
    const K=this.K(),s=solveSingleTagPose(d,K,{edgeMm:d.mm,minEdgePx:11,maxRmsPx:3});if(!s)return;
    const t=d.cap+this.cal.dt,head=poseAt(this.history,t);if(!head)return;
    // Wie schnell dreht sich die Brille gerade? Dann sind Kamerabild und Blicklage schlechter zugeordnet
    const v=poseAt(this.history,t-25),n=poseAt(this.history,t+25),wackel=v&&n?quatAngle(matToQuat(v),matToQuat(n))/.05:v?quatAngle(matToQuat(v),matToQuat(head))/.025:0;
    if(this.ruhe.messung(beide(s.pose,d,K),head,this.cal.X,K,d,t,wackel)&&this.phase!=='bereit'){this.phase='bereit';this.onchange()}
  }

  /** Kurzer Hinweis für den Nutzer, leer wenn alles gut ist. */
  hinweis(now=performance.now()){
    const weg=now-Math.max(this.gesehen,this.start0),da=now-this.gesehen<700,suche='Halte den Blick auf das ganze schwarze Quadrat, auch der weiße Rand muss frei sein. Am besten aus 40 cm bis 2 m und bei gutem Licht.';
    if(!this.running)return this.phase==='aus'?'Die Kamera ist aus'+(this.error?' ('+this.error+')':'')+'. Tippe im Menü noch einmal auf „Marker“.':'';
    if(this.phase==='rechnet')return'Kamera wird eingemessen. Einen Moment, ich rechne ...';
    if(this.phase==='misst')return'Kamera einmessen, nur beim ersten Mal: '+Math.round(this.progress*100)+' %\n'+(da?this.kante<34/1280?'Geh näher an den Marker heran.':'Lass den Marker still. Geh langsam links und rechts um ihn herum, mal näher, mal weiter weg.':'Ich sehe den Marker nicht. '+suche);
    if(!this.pose)return da?this.kante<14/1280?'Der Marker ist zu weit weg. Geh näher heran.':weg<1&&now-this.start0>6000?'Marker erkannt, aber die Lage ist noch unsicher. Geh etwas näher heran und bleib kurz ruhig.':'':weg>2500?'Marker noch nicht gefunden, das Gesicht bleibt so lange, wo es ist.\n'+suche:'';
    return weg>2500&&weg<9000?'Marker gerade nicht zu sehen. Das Gesicht bleibt an der letzten Stelle stehen.':''}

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
      const cal={w:size[0],h:size[1],fx:r.K.fx,X:r.viewerFromCameraGL,dt:r.timeOffsetMs,mm:v.positionP95Mm};if(!brauchbar(cal))return again();this.cal=cal;this.quality=v.positionP95Mm;this.next=0;
      try{localStorage.setItem(KEY,JSON.stringify(this.cal))}catch{}
      this.ruhe.leer();this.pose=null;this.phase='sucht';this.rows=[];this.progress=1;this.onchange('fertig');
    };
    w.postMessage({id:1,payload:{rows,history:this.history.slice(),imageSize:size,model:'centered-square'}});
  }
}
