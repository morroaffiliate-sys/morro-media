// Lädt ein verschlüsseltes Modell und merkt sich Dateien auf der Brille
const DB='morro-design-ipad';
const db=()=>new Promise((ok,no)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore('d');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
export async function merken(k,v){try{const d=await db();await new Promise((ok,no)=>{const t=d.transaction('d','readwrite');t.objectStore('d').put(v,k);t.oncomplete=ok;t.onerror=()=>no(t.error)});d.close();return true}catch(e){console.warn('merken',e);return false}}
export async function holen(k){try{const d=await db();const v=await new Promise((ok,no)=>{const r=d.transaction('d').objectStore('d').get(k);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});d.close();return v}catch{return null}}
const b64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export async function plan(){try{const r=await fetch('daten/plan.json',{cache:'no-cache'});return r.ok?await r.json():null}catch{return null}}
export async function oeffnen(p,code,fort){
  code=code.toLowerCase().replace(/[^a-z0-9]/g,'');
  const raw=await crypto.subtle.importKey('raw',new TextEncoder().encode(code),'PBKDF2',false,['deriveKey']);
  const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:b64(p.salt),iterations:p.runden},raw,{name:'AES-GCM',length:256},false,['decrypt']);
  const auf=async(iv,buf)=>new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv:b64(iv)},key,buf));
  try{await auf(p.probe.iv,b64(p.probe.d))}catch{throw new Error('Der Code stimmt nicht.')}
  const out=new Uint8Array(p.bytes);let at=0,got=0;
  for(const t of p.teile){
    const r=await fetch('daten/'+t.name);if(!r.ok)throw new Error('Das Modell konnte nicht geladen werden.');
    const rd=r.body.getReader(),parts=[];for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);got+=value.length;fort?.(got/p.gesamt)}
    const d=await auf(t.iv,await new Blob(parts).arrayBuffer());out.set(d,at);at+=d.length;
  }
  return new File([out],p.datei,{type:'model/gltf-binary'});
}
