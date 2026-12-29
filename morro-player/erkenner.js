// Laeuft neben der Anzeige her: trennt Haar und Gesicht vom Rest, direkt auf dem Geraet
const b=new URL('./seh/',self.location.href).href,N=256;let S=null,F=null,D=null,art='',V=null;
// je Baustein eine eigene Adresse, sonst laedt der Browser das Programm kein zweites Mal
let lade=0;const wege=()=>({wasmLoaderPath:b+'vision_wasm_module_internal.js?'+(++lade),wasmBinaryPath:b+'vision_wasm_module_internal.wasm'});
let nur=null;const bau=async(K,o)=>{for(const delegate of nur?[nur]:['GPU','CPU'])try{const c=delegate==='GPU'?{canvas:new OffscreenCanvas(N,N)}:{};const x=await K.createFromOptions(wege(),{...o,...c,baseOptions:{...o.baseOptions,delegate}});return[x,delegate]}catch(e){if(delegate==='CPU')throw e}};
onmessage=async e=>{const m=e.data;
  try{
    if(m.art==='start'){nur=m.nur||null;V=await import(b+'vision_bundle.mjs');
      [S,art]=await bau(V.ImageSegmenter,{baseOptions:{modelAssetPath:b+'haut.tflite'},runningMode:'IMAGE',outputConfidenceMasks:true,outputCategoryMask:false});
      // Probelauf: manche Geraete nehmen den Grafikchip an und liefern dann nichts
      const c=new OffscreenCanvas(N,N);c.getContext('2d').fillRect(0,0,N,N);let gut=true;try{S.segment(c,r=>{gut=r.confidenceMasks?.length===6&&r.confidenceMasks[0].getAsFloat32Array()[0]>=0})}catch{gut=false}
      if(!gut&&art==='GPU'){S.close();S=await V.ImageSegmenter.createFromOptions(wege(),{baseOptions:{modelAssetPath:b+'haut.tflite',delegate:'CPU'},runningMode:'IMAGE',outputConfidenceMasks:true,outputCategoryMask:false});art='CPU'}
      D=await V.FaceDetector.createFromOptions(wege(),{baseOptions:{modelAssetPath:b+'gesicht.tflite',delegate:'CPU'},runningMode:'IMAGE',minDetectionConfidence:.5});
      postMessage({art:'bereit',weg:art});return}
    const t0=performance.now();
    if(m.art==='suche'){postMessage({art:'suche',nr:m.nr,a:m.a,f:suche(m.bild,m.nicht)||(m.nicht?suche(m.bild):null)});m.bild.close?.();return}
    const aus=[];for(let i=0;i<m.bilder.length;i++)aus.push(eins(m.bilder[i]));
    let g=null;if(m.punkte){if(!F)F=await V.FaceLandmarker.createFromOptions(wege(),{baseOptions:{modelAssetPath:b+'mimik.task',delegate:'CPU'},runningMode:'VIDEO',numFaces:1,outputFacialTransformationMatrixes:true});g=punkte(m.bilder[0],m.zeit*1000)}
    for(const x of m.bilder)x.close?.();
    postMessage({art:'maske',nr:m.nr,aus,g,ms:performance.now()-t0},aus.filter(Boolean).map(x=>x.r.buffer))
  }catch(x){postMessage({art:'fehler',nr:m.nr,text:String(x?.message||x),wo:m.art})}};
// Ganzes Videoauge in ueberlappenden Kacheln absuchen, Gesichter sind bei VR180 klein
function suche(bild,nicht){const W=bild.width,H=bild.height,c=new OffscreenCanvas(N,N),x=c.getContext('2d');let best=null;
  for(const k of[1,.55,.34]){const s=W*k,n=Math.max(1,Math.ceil((W-s)/(s*.5))+1);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const u=n>1?(W-s)*i/(n-1):0,v=n>1?(H-s)*j/(n-1):0;x.drawImage(bild,u,v,s,s,0,0,N,N);
      for(const d of D.detect(c).detections){const q=d.boundingBox,w=q.width/N*s;if(w<W*.02)continue;const mx=(u+(q.originX+q.width/2)/N*s)/W,my=(v+(q.originY+q.height/2)/N*s)/H;if(nicht&&Math.hypot(mx-nicht[0],my-nicht[1])<nicht[2]*.3)continue;const p=d.categories[0].score*Math.sqrt(w/W)*(1-.5*Math.hypot((u+(q.originX+q.width/2)/N*s)/W-.5,(v+(q.originY+q.height/2)/N*s)/H-.5));if(!best||p>best.p)best={p,x:(u+(q.originX+q.width/2)/N*s)/W,y:(v+(q.originY+q.height/2)/N*s)/H,h:q.height/N*s/H}}}
    if(best)break}
  return best&&[best.x,best.y,best.h*.62]}
const flut=new Uint8Array(64*64),stapel=new Int32Array(64*64);
function eins(bild){let r=null;
  S.segment(bild,q=>{const m=q.confidenceMasks,H=m[1].getAsFloat32Array(),A=m[3].getAsFloat32Array(),K=m[2].getAsFloat32Array();
    // Lage des Gesichts aus der Gesichtshaut, dann nur das zusammenhaengende Stueck behalten
    let n=0,sx=0,sy=0;for(let y=0;y<N;y+=4)for(let x=0;x<N;x+=4)if(A[y*N+x]>.5){n++;sx+=x;sy+=y}
    // Von hinten: kein Gesicht, aber Haare in der Mitte. Dann gilt die Mitte der Haare
    const hinten=n<25;if(hinten){n=sx=sy=0;for(let y=24;y<N-24;y+=4)for(let x=24;x<N-24;x+=4)if(H[y*N+x]>.5){n++;sx+=x;sy+=y}if(n<130){m.forEach(x=>x.close());return}}
    const cx=sx/n,cy=sy/n;let vx=0,vy=0;for(let y=0;y<N;y+=4)for(let x=0;x<N;x+=4)if(A[y*N+x]>.5){vx+=(x-cx)**2;vy+=(y-cy)**2}
    const hw=hinten?N*.17:Math.sqrt(vx/n)*2,hh=hinten?N*.225:Math.sqrt(vy/n)*2;
    flut.fill(0);let p=0;const g=(x,y)=>{const i=y*N*4+x*4;return Math.max(H[i],A[i],H[i+2],A[i+2],H[i+N*2],A[i+N*2])};
    for(let y=0;y<64;y++)for(let x=0;x<64;x++)if(((x*4-cx)/hw)**2+((y*4-cy)/hh)**2<.5&&g(x,y)>.4){flut[y*64+x]=1;stapel[p++]=y*64+x}
    while(p){const i=stapel[--p],x=i&63,y=i>>6;for(const [u,v] of[[x+1,y],[x-1,y],[x,y+1],[x,y-1]])if(u>=0&&v>=0&&u<64&&v<64&&!flut[v*64+u]&&g(u,v)>.35){flut[v*64+u]=1;stapel[p++]=v*64+u}}
    const o=new Uint8Array(N*N);let l=0,re=0,ob=0,un=0;
    for(let y=0;y<N;y++){const Y=y>>2,hals=y<cy+hh*2?1:Math.max(0,1-(y-cy-hh*2)/(hh*.35));
      for(let x=0;x<N;x++){const i=y*N+x,X=x>>2;let k=H[i]+A[i];
        if(k>.03&&!(flut[Y*64+X]||X&&flut[Y*64+X-1]||X<63&&flut[Y*64+X+1]||Y&&flut[Y*64-64+X]||Y<63&&flut[Y*64+64+X]))k=0;
        const w=Math.min(1,k+K[i]*hals*(Math.abs(x-cx)<hw*1.25?1:Math.max(0,1-(Math.abs(x-cx)-hw*1.25)/(hw*.4))));
        o[i]=(Math.round(Math.min(1,k)*15)<<4)|Math.round(w*15);if(k>.5){if(x<2)l++;if(x>N-3)re++;if(y<2)ob++;if(y>N-3)un++}}}
    r={r:o,f:[cx/N,cy/N,hw/N,hh/N],rand:[l,re,ob,un],hinten};m.forEach(x=>x.close())});
  return r}
// Zeitstempel muessen immer steigen, sonst verweigert die Bibliothek fuer immer die Arbeit
let stempel=0;function punkte(bild,t){stempel=Math.max(stempel+1,Math.round(t));const q=F.detectForVideo(bild,stempel),L=q.faceLandmarks[0],M=q.facialTransformationMatrixes?.[0]?.data;if(!L||!M)return null;
  const o=new Float32Array(22),d=(a,b)=>Math.hypot(L[a].x-L[b].x,L[a].y-L[b].y),l=Math.hypot(M[8],M[9],M[10]);
  o[0]=1;o[1]=(L[234].x+L[454].x+L[10].x+L[152].x)/4;o[2]=(L[234].y+L[454].y+L[10].y+L[152].y)/4;o[3]=d(234,454)/2;o[4]=d(10,152)/2;
  o[5]=Math.atan2(M[8],M[10]);o[6]=Math.asin(M[9]/l);o[7]=-Math.atan2(M[1],M[0]);
  [[8,33,133,[[160,144],[159,145],[158,153]],468],[15,362,263,[[387,373],[386,374],[385,380]],473]].forEach(([i,a,b,v,k])=>{const h=d(a,b)/2;o[i]=(L[a].x+L[b].x)/2;o[i+1]=(L[a].y+L[b].y)/2;o[i+2]=h;o[i+3]=v.reduce((s,[x,y])=>s+d(x,y),0)/3/(2*h);o[i+4]=L[k].x;o[i+5]=L[k].y;o[i+6]=[1,2,3,4].reduce((s,j)=>s+d(k,k+j),0)/4});
  return o}
