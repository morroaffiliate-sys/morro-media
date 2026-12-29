import {um,punkt,richtung} from './mathe.js';
// Bedientafel im Raum: wird nur neu gezeichnet, wenn sich etwas aendert
// H reicht fuer Zeitleiste mit Szenen und Lupe plus 12 Reihen; sind es mehr, ruecken die Reihen zusammen
const W=1200,H=1420,Z=88,R=22,OBEN=96;
export class Tafel{
  constructor(){this.c=new OffscreenCanvas(W,H);this.auf=false;this.m=null;this.b=.68;this.h=this.b*H/W;this.felder=[];this.bild='';this.neu=true;this.punkt=null;this.hoch=H;this.zuletzt=0}
  get mass(){return[W,H]}
  zeichne(reihen,titel){
    // Reihen mit "leiste" malen sich selbst (leiste.js). Bewegt sich nur die Leiste, reichen 14 Bilder pro Sekunde
    const L=reihen.find(r=>r.leiste)?.leiste,s=JSON.stringify([reihen.map(r=>r.leiste?r.leiste.hoehe:[r.t,r.k.map(k=>[k.t,k.an])]),titel,this.ueber]),sl=L?L.zeichen():'',jetzt=performance.now();
    if(s===this.bild&&(sl===this.bildL||jetzt-this.zuletzt<70))return false;this.bild=s;this.bildL=sl;this.zuletzt=jetzt;
    const fest=reihen.reduce((a,r)=>a+(r.leiste?r.leiste.hoehe+14:0),OBEN+14),Z1=Math.min(Z,(H-fest)/reihen.filter(r=>!r.leiste).length);this.hoch=fest+Z1*reihen.filter(r=>!r.leiste).length;
    const x=this.c.getContext('2d');x.clearRect(0,0,W,H);x.fillStyle='rgba(20,23,26,.94)';x.beginPath();x.roundRect(0,0,W,this.hoch,40);x.fill();
    x.textBaseline='middle';x.textAlign='left';this.felder=[];let y=OBEN;
    if(!L?.zeile(x,44,50,W-88)){let f=38;do{x.font=`600 ${f}px system-ui,sans-serif`;f-=2}while(x.measureText(titel).width>W-88&&f>22);x.fillStyle='#eceff1';x.fillText(titel,44,52)}
    for(const r of reihen){let l=44;const Z=Z1;
      if(r.leiste){for(const f of r.leiste.malen(x,44,y,W-88))this.felder.push({...f,id:'leiste '+f.teil,leiste:r.leiste});y+=r.leiste.hoehe+14;continue}
      if(r.t){x.font='32px system-ui,sans-serif';x.textAlign='left';x.fillStyle='#aab4bb';x.fillText(r.t,44,y+Z/2);l=330}
      // br: ein Knopf darf breiter sein als die anderen
      const teil=(W-44-l-14*(r.k.length-1))/r.k.reduce((a,k)=>a+(k.br||1),0);
      for(const k of r.k){const b=teil*(k.br||1);const u=this.ueber===r.t+k.t;x.fillStyle=k.an?'#e8b04a':u?'#46515a':'#2b3238';x.beginPath();x.roundRect(l,y,b,Z-14,R);x.fill();if(u&&k.an){x.lineWidth=5;x.strokeStyle='#fff';x.stroke()}else if(k.wichtig){x.lineWidth=4;x.strokeStyle='#e8b04a';x.stroke()}
        x.fillStyle=k.an?'#17130a':'#eceff1';x.textAlign='center';let f=32;do{x.font=`600 ${f}px system-ui,sans-serif`;f-=2}while(x.measureText(k.t).width>b-16&&f>18);x.fillText(k.t,l+b/2,y+(Z-14)/2+2);
        this.felder.push({x:l,y,b,h:Z-14,id:r.t+k.t,tu:k.tu});l+=b+14}
      y+=Z}
    return true}
  // Strahl gegen die Tafel: liefert das Feld und merkt sich den Punkt
  treffer(strahl,frei=false){
    if(!this.auf||!this.m)return null;const i=um(this.m),o=punkt(i,[strahl[12],strahl[13],strahl[14]]),d=richtung(i,[-strahl[8],-strahl[9],-strahl[10]]);
    if(d[2]>-1e-4||o[2]<0)return null;const t=-o[2]/d[2],x=o[0]+d[0]*t,y=o[1]+d[1]*t;
    const px=(x/this.b+.5)*W,py=(.5-y/this.h)*H;
    // frei: auch neben der Tafel weiter messen, solange gezogen wird
    if(!frei&&(px<0||px>W||py<0||py>this.hoch))return null;return{x,y,ort:{x:px,y:py},f:this.felder.find(f=>px>=f.x-7&&px<=f.x+f.b+7&&py>=f.y-7&&py<=f.y+f.h+7)||null}}
}
