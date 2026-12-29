// Berechnet die Maske im Geraet vorab: Video langsam abspielen, Masken einsammeln, als Datei zusammensetzen
import {klemm} from './mathe.js';
export async function vorab(video,L,form,melde,halt){
  const teile=[],tab=[],zeiten=[];let block=[],pos=0,n=0,ab=0;
  const packe=async r=>{if(!r.length)return;const b=new Uint8Array(await new Response(new Blob(r).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());tab.push([pos,b.length]);teile.push(new Blob([b]));pos+=b.length};
  const m=L.m;
  const nehmen=q=>{for(const a of[0,1]){const e=q.e[a],o=new Uint8Array(16+m*m+88);new Float32Array(o.buffer,0,4).set(e.k);o.set(e.r,16);new Float32Array(o.buffer,16+m*m,22).set(e.x);block.push(o)}zeiten.push(+q.t.toFixed(4));n++};
  const alt={loop:video.loop,rate:video.playbackRate,stumm:video.muted};video.loop=false;video.muted=true;video.preservesPitch=false;L.form=form;L.punkte=true;L.leeren();L.zuletzt=-1;
  video.pause();video.currentTime=0;await new Promise(r=>{video.onseeked=r;setTimeout(r,1500)});
  L.gruendlich=true;L.einzeln=false;let letzteLeer=-1,letzte=-1,rate=.1,fertig=false,kette=Promise.resolve();const t0=performance.now();
  let leere=0;const voll=()=>{while(block.length>=60){const r=block.splice(0,60);kette=kette.then(()=>packe(r))}};
  const sammeln=()=>{for(const q of L.liste)if(q.t>letzte){if(letzte>=0&&q.t-letzte<.004)continue;letzte=q.t;nehmen(q);voll()}};
  // ohne Gesicht kommt ein leerer Eintrag hinein, sonst wuerde ueber die Luecke hinweg gemischt
  const nichts=()=>({k:[0,0,0,0],r:new Uint8Array(m*m),x:new Float32Array(22)});
  L.beiLeer=t=>{sammeln();if(t<=letzte+.004||t-letzteLeer<.2&&letzteLeer>=letzte)return;letzte=letzteLeer=t;const z=nichts();nehmen({t,e:[z,z]});leere++;voll()};
  await new Promise((ja,nein)=>{
    video.playbackRate=rate;video.onended=()=>{fertig=true};
    let gemeldet=0,frisch=-1;
    const neu=(jetzt,meta)=>{frisch=meta?meta.mediaTime:video.currentTime;if(!fertig)video.requestVideoFrameCallback?.(neu)};video.requestVideoFrameCallback?.(neu);
    const lauf=()=>{
      if(halt()){nein(new Error('abgebrochen'));return}
      if(frisch>=0&&L.frei&&frisch!==ab){ab=frisch;L.fuettern(video,frisch)}
      sammeln();const now=performance.now();
      if(now-gemeldet>700){gemeldet=now;
        // so schnell abspielen, dass etwa 20 Masken je Videosekunde entstehen
        if(L.rate>0&&n>4){const z=klemm(L.rate/20,.07,1);if(Math.abs(z-rate)>rate*.12){rate=z;video.playbackRate=rate}}
        const p=video.currentTime/video.duration;melde(p,p>.01?(now-t0)/1000/p*(1-p):0,n)}
      if(fertig&&L.frei){sammeln();ja();return}
      setTimeout(lauf,4)};
    video.play().then(lauf,nein)}).finally(()=>{L.beiLeer=null;L.gruendlich=false;video.onended=null;video.pause();video.loop=alt.loop;video.playbackRate=alt.rate;video.muted=alt.stumm});
  if(n<=leere)throw new Error('kein Gesicht gefunden');
  await kette;await packe(block);
  const vorspann=new TextEncoder().encode(JSON.stringify({w:video.videoWidth,h:video.videoHeight,fps:60,takt:video.duration/n,n,m,augen:2,art:form.teile,quadrat:1,start:0,extra:22,zeiten})),u=(...x)=>new Uint8Array(new Uint32Array(x).buffer),vorn=12+vorspann.length;
  const t=tab.map(([p,l])=>u((p+vorn)>>>0,Math.floor((p+vorn)/2**32),l)),e=vorn+pos;
  return new File([new TextEncoder().encode('MASKE1\0\0'),u(vorspann.length),vorspann,...teile,...t,u(e>>>0,Math.floor(e/2**32),tab.length),new TextEncoder().encode('ENDE')],'maske.maske')}
