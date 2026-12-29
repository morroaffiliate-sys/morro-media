import {um,punkt,richtung} from './mathe.js';
// Bedientafel im Raum: wird nur neu gezeichnet, wenn sich etwas aendert
const W=1200,H=1482,Z=88,R=22;
export class Tafel{
  constructor(){this.c=new OffscreenCanvas(W,H);this.auf=false;this.m=null;this.b=.62;this.h=this.b*H/W;this.felder=[];this.bild='';this.neu=true;this.punkt=null}
  zeichne(reihen,titel){
    const s=JSON.stringify([reihen.map(r=>[r.t,r.k.map(k=>[k.t,k.an])]),titel,this.ueber]);if(s===this.bild)return false;this.bild=s;
    const x=this.c.getContext('2d');x.clearRect(0,0,W,H);x.fillStyle='rgba(20,23,26,.94)';x.beginPath();x.roundRect(0,0,W,110+reihen.length*Z,40);x.fill();
    x.textBaseline='middle';x.textAlign='left';x.font='600 36px system-ui,sans-serif';x.fillStyle='#eceff1';x.fillText(titel,44,52);this.felder=[];let y=96;
    for(const r of reihen){let l=44;if(r.t){x.font='32px system-ui,sans-serif';x.textAlign='left';x.fillStyle='#aab4bb';x.fillText(r.t,44,y+Z/2);l=330}
      const b=(W-44-l-14*(r.k.length-1))/r.k.length;
      for(const k of r.k){const u=this.ueber===r.t+k.t;x.fillStyle=k.an?'#e8b04a':u?'#46515a':'#2b3238';x.beginPath();x.roundRect(l,y,b,Z-14,R);x.fill();if(u&&k.an){x.lineWidth=5;x.strokeStyle='#fff';x.stroke()}
        x.fillStyle=k.an?'#17130a':'#eceff1';x.textAlign='center';let f=32;do{x.font=`600 ${f}px system-ui,sans-serif`;f-=2}while(x.measureText(k.t).width>b-16&&f>18);x.fillText(k.t,l+b/2,y+(Z-14)/2+2);
        this.felder.push({x:l,y,b,h:Z-14,id:r.t+k.t,tu:k.tu});l+=b+14}
      y+=Z}
    return true}
  // Strahl gegen die Tafel: liefert das Feld und merkt sich den Punkt
  treffer(strahl){
    if(!this.auf||!this.m)return null;const i=um(this.m),o=punkt(i,[strahl[12],strahl[13],strahl[14]]),d=richtung(i,[-strahl[8],-strahl[9],-strahl[10]]);
    if(d[2]>-1e-4||o[2]<0)return null;const t=-o[2]/d[2],x=o[0]+d[0]*t,y=o[1]+d[1]*t;
    if(Math.abs(x)>this.b/2||Math.abs(y)>this.h/2)return null;
    const px=(x/this.b+.5)*W,py=(.5-y/this.h)*H;return{x,y,f:this.felder.find(f=>px>=f.x-7&&px<=f.x+f.b+7&&py>=f.y-7&&py<=f.y+f.h+7)||null}}
}
