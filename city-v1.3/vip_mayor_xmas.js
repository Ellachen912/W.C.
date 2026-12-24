import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, add } from './people.js?v=nb1224d';

const pine='#3e4c32', ivory='#f1dfb7';
const textures=new Map();
function texture(name,draw) {
  if(!textures.has(name)){
    const cv=document.createElement('canvas');
    cv.width=cv.height=256;
    draw(cv.getContext('2d'));
    const tex=new THREE.CanvasTexture(cv);
    tex.userData.vipTag=name==='牛仔褲管'?'legs':'waist';   // 12-17 V6 草裙舞換衣服用
    tex.colorSpace=THREE.SRGBColorSpace;
    textures.set(name,tex);
  }
  return textures.get(name);
}

function snowflake(g,x,y,r){
  g.save();
  g.translate(x,y);
  g.strokeStyle=ivory;
  g.lineWidth=Math.max(2,r*.15);
  g.lineCap='round';
  g.beginPath();
  for(let i=0;i<6;i++){
    g.moveTo(0,0); g.lineTo(0,-r);
    g.moveTo(-r*.28,-r*.69); g.lineTo(0,-r*.45); g.lineTo(r*.28,-r*.69);
    g.rotate(Math.PI/3);
  }
  g.stroke();
  g.restore();
}

export function mayorKnitMaterial(sleeve=false) {
  const map=texture(sleeve?'袖針織':'衣身針織',g=>{
    g.fillStyle=pine; g.fillRect(0,0,256,256);
    const step=sleeve?8:4;
    for(let x=0;x<256;x+=step){
      g.fillStyle=x%(step*4)===0?'#465338':'#34432d';
      g.fillRect(x,0,1,256);
      g.strokeStyle='rgba(201,216,169,.10)';
      g.lineWidth=1;
      g.beginPath();
      for(let y=0;y<256;y+=8){
        g.moveTo(x+1,y+2); g.lineTo(x+step*.5,y+6); g.lineTo(x+step-1,y+2);
      }
      g.stroke();
    }
    if(sleeve){
      for(const x of [32,96,160,224]){
        g.save(); g.translate(x,85); g.scale(.38,1); snowflake(g,0,0,30); g.restore();
      }
    }
  });
  return M('#ffffff',{map,roughness:.87});
}

export function mayorTreePrint(){
  return texture('聖誕樹與雪花',g=>{
    for(const [x,r] of [[29,12],[72,15],[128,20],[184,15],[227,12]]) snowflake(g,x,47,r);
    g.fillStyle='#81613c'; g.fillRect(117,191,22,25);
    for(const [top,w,h,color] of [[145,66,59,'#73874c'],[119,53,58,'#819653'],[96,41,53,'#92a462']]){
      g.fillStyle=color;
      g.beginPath();
      g.moveTo(128,top);
      g.quadraticCurveTo(128-w*.40,top+h*.55,128-w,top+h*.86);
      g.quadraticCurveTo(128,top+h*1.18,128+w,top+h*.86);
      g.quadraticCurveTo(128+w*.40,top+h*.55,128,top);
      g.fill();
    }
    g.fillStyle='#eac270';
    g.beginPath();
    for(let i=0;i<10;i++){
      const a=-Math.PI/2+i*Math.PI/5, r=i%2?7:15;
      const x=128+Math.cos(a)*r,y=90+Math.sin(a)*r;
      if(i===0) g.moveTo(x,y); else g.lineTo(x,y);
    }
    g.closePath(); g.fill();
    for(const [x,y,color] of [[119,126,'#b75649'],[145,142,ivory],[126,162,ivory],[96,183,ivory],[153,178,'#a9473f']]){
      g.fillStyle=color; g.beginPath(); g.arc(x,y,6,0,Math.PI*2); g.fill();
    }
  });
}

export function mayorDenimMaterial(leg=false){
  const map=texture(leg?'牛仔褲管':'牛仔褲腰',g=>{
    const blue=g.createLinearGradient(0,0,256,0);
    for(const [u,color] of [[0,'#536e8b'],[.17,'#415d79'],[.25,'#304964'],[.5,'#425e7b'],[.75,'#304964'],[.83,'#415d79'],[1,'#536e8b']]){
      blue.addColorStop(u,color);
    }
    g.fillStyle=blue; g.fillRect(0,0,256,256);

    // The front of a lathe crosses the UV seam. Paint the same soft wash at both edges.
    if(leg){
      for(const x of [0,256]){
        g.save();
        g.translate(x,115); g.scale(1,1.55);
        const wash=g.createRadialGradient(0,0,0,0,0,45);
        wash.addColorStop(0,'rgba(153,182,205,.30)');
        wash.addColorStop(1,'rgba(153,182,205,0)');
        g.fillStyle=wash; g.fillRect(-45,-45,90,90);
        g.restore();
      }
    }
    for(const [offset,color] of [[0,'rgba(189,208,225,.16)'],[1,'rgba(15,33,58,.19)']]){
      g.strokeStyle=color; g.lineWidth=1;
      g.beginPath();
      for(let x=-256+offset;x<256;x+=4){
        g.moveTo(x,256); g.lineTo(x+256,0);
      }
      g.stroke();
    }
    if(leg){
      g.strokeStyle='rgba(32,47,62,.62)'; g.lineWidth=3;
      for(const x of [64,192]){ g.beginPath();g.moveTo(x,0);g.lineTo(x,256);g.stroke(); }
      g.strokeStyle='#be9b70'; g.lineWidth=1.15; g.setLineDash([4,4]);
      for(const x of [62,66,190,194]){ g.beginPath();g.moveTo(x,0);g.lineTo(x,256);g.stroke(); }
      g.setLineDash([]);
    }
  });
  return M('#ffffff',{map,roughness:.88});
}

export function addMayorWinterLeg(leg,pants,lathe,slim=0){
  const sole=M('#3c2b21',{roughness:.72});
  const leather=M('#684832',{roughness:.7});
  const toe=M('#76543b',{roughness:.68});
  const lace=M('#793d34',{roughness:.86});
  // Blend the trouser surface across the existing knee so it bends without a visible cut.
  const outline=[[0,-.191],[.042,-.191],[.045,-.177],[.048,-.154],[.05,-.132],
    [.052,-.113],[.055,-.092],[.060,-.066],[.064,-.040],[.066,-.012],[.064,.016],[0,.016]].map(([x,y])=>[x*(1-slim*THREE.MathUtils.smoothstep(y,-.17,-.06)),y]);
  const trousers=add(leg,lathe(outline,28),pants,[0,0,0],[0,0,0],[1,1,.90]);
  trousers.userData.noMerge=1;
  const rest=trousers.geometry.attributes.position.array.slice();
  const bootSole=add(leg,new RoundedBoxGeometry(.107,.025,.163,3,.010),sole,[0,-.248,.026]);
  add(leg,new RoundedBoxGeometry(.103,.054,.151,4,.025),leather,[0,-.224,.027]);
  add(leg,new RoundedBoxGeometry(.083,.085,.086,4,.023),leather,[0,-.190,-.004]);
  add(leg,new RoundedBoxGeometry(.096,.038,.065,4,.017),toe,[0,-.224,.067]);
  for(const [j,y,z] of [[0,-.179,.043],[1,-.189,.047],[2,-.197,.054]]){
    const slant=j%2?.004:-.004;
    const curve=new THREE.LineCurve3(new THREE.Vector3(-.025,y+.2+slant,z),new THREE.Vector3(.025,y+.2-slant,z));
    add(leg,new THREE.TubeGeometry(curve,1,.0028,6),lace,[0,-.2,0]);
  }
  let lastAngle=0;
  return function fitKnee(){
    // The sole can sit under an ankle pivot. Denim follows the knee.
    const knee=bootSole.parent.parent===leg ? bootSole.parent : bootSole.parent.parent;
    const angle=knee.quaternion.toArray().join(",");   // 12-17 V6 揮棒：膝蓋可能同時往不同方向轉，改成用完整旋轉（只有前後彎時結果和原本一模一樣）
    if(angle===lastAngle) return;
    lastAngle=angle;
    const {geometry}=trousers, position=geometry.attributes.position;
    const pivot=knee.position.y;
    const v=new THREE.Vector3();
    for(let i=0;i<rest.length;i+=3){
      const y=rest[i+1], z=rest[i+2], dy=y-pivot;
      const weight=1-THREE.MathUtils.smoothstep(y,pivot-.025,pivot+.025);
      v.set(rest[i],dy,z*.90).applyQuaternion(knee.quaternion);position.array[i]=rest[i]+weight*(v.x-rest[i]);position.array[i+1]=y+weight*(v.y-dy);
      position.array[i+2]=z+weight*(v.z/.9-z);
    }
    position.needsUpdate=true;
    geometry.computeVertexNormals();
  };
}
