// Bedienfeld im Raum: eine Zeichenfläche mit Knöpfen, die man mit Strahl oder Fingertipp trifft
import * as THREE from 'three';
export const INK='#2a1216',PEACH='#ffd3bd',LIFT='#4b272c',RED='#ff5a45';
const W=960;
export class Panel{
  constructor(breite=.44){this.b=breite;           // Breite in Metern
    this.c=document.createElement('canvas');this.c.width=W;this.c.height=1200;this.g=this.c.getContext('2d');
    this.t=new THREE.CanvasTexture(this.c);this.t.colorSpace=THREE.SRGBColorSpace;this.t.anisotropy=8;
    this.mesh=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:this.t,transparent:true,toneMapped:false,depthTest:false,depthWrite:false}));
    this.mesh.renderOrder=50;this.mesh.visible=false;this.hot=null;this.items=[];this.key='';
  }
  text(s,x,y,size,color=PEACH,weight=500,align='left',max=W-120){
    const g=this.g;g.font=`${weight} ${size}px Gabarito, sans-serif`;g.fillStyle=color;g.textAlign=align;g.textBaseline='alphabetic';
    if(align!=='left'){g.fillText(s,x,y);return y}
    let line='';for(const w of s.split(' ')){const t=line?line+' '+w:w;if(g.measureText(t).width>max&&line){g.fillText(line,x,y);y+=size*1.22;line=w}else line=t}
    g.fillText(line,x,y);return y;
  }
  // rows: [{h, items:[{id,label,on,big,w}]}] oder {text}/{bar}
  draw(view){
    const key=JSON.stringify(view)+this.hot;if(key===this.key)return;this.key=key;
    const g=this.g;this.items=[];
    for(const pass of[0,1]){                 // erst messen, dann malen
      let y=0;if(pass){this.c.height=this.h;g.clearRect(0,0,W,this.h);g.fillStyle=INK;g.beginPath();g.roundRect(0,0,W,this.h,56);g.fill()}
      this.items=[];y=this.text(view.title,60,104,64,PEACH,800)+26;
      if(view.note)y=this.text(view.note,60,y+36,38,'#ffe9de',500)+18;
      if(view.bar!=null){y+=26;g.fillStyle=LIFT;g.beginPath();g.roundRect(60,y,W-120,34,17);g.fill();g.fillStyle=RED;g.beginPath();g.roundRect(60,y,Math.max(34,(W-120)*view.bar),34,17);g.fill();y+=50}
      for(const r of view.rows||[]){
        if(r.head){y=this.text(r.head,60,y+56,38,'#ffb79c',500)+6;continue}
        y+=18;const h=r.h||108,gap=18,sum=r.items.reduce((s,i)=>s+(i.w||1),0),u=(W-120-gap*(r.items.length-1))/sum;let x=60;
        for(const i of r.items){
          const w=u*(i.w||1),hot=this.hot===i.id;
          if(!i.plain){g.fillStyle=i.on?PEACH:hot?'#7a3d42':LIFT;g.beginPath();g.roundRect(x,y,w,h,28);g.fill();if(i.on&&hot){g.lineWidth=6;g.strokeStyle=RED;g.stroke()}}
          this.text(i.label,x+w/2,y+h/2+(i.size||42)*.34,i.size||42,i.on?INK:i.red?'#ff9a88':'#fff4ee',i.on||i.plain?800:500,'center');
          if(!i.plain)this.items.push({id:i.id,x,y,w,h});x+=w+gap;
        }
        y+=h;
      }
      this.h=Math.ceil(y+54);
    }
    this.mesh.scale.set(this.b,this.b*this.h/W,1);this.t.dispose();this.t.needsUpdate=true;
  }
  // Schnittpunkt eines Strahls mit dem Feld
  hit(o,d){
    if(!this.mesh.visible)return null;const inv=new THREE.Matrix4().copy(this.mesh.matrixWorld).invert(),a=o.clone().applyMatrix4(inv),b=o.clone().add(d).applyMatrix4(inv).sub(a);
    if(Math.abs(b.z)<1e-6)return null;const t=-a.z/b.z;if(t<0||t>6)return null;const x=a.x+b.x*t,y=a.y+b.y*t;if(Math.abs(x)>.5||Math.abs(y)>.5)return null;
    const px=(x+.5)*W,py=(.5-y)*this.h,i=this.items.find(i=>px>=i.x-6&&px<=i.x+i.w+6&&py>=i.y-6&&py<=i.y+i.h+6);
    return{t,id:i?.id||null,point:o.clone().addScaledVector(d,t)};
  }
}
