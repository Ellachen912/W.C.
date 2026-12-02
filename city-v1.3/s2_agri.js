import * as THREE from 'three';
import { add, anims, canvasTex, cyl, hexPad, rbox } from './lib.js';

import { kit } from './s1_kit.js';

const frame='#367d6b', trim='#235c56', ivory='#f8efdb';
const box=(w,h,d,c,x,y,z,p)=>rbox(w,h,d,c,x,y,z,.025,p);

function blenderModel(level){
  const url=new URL(`./models/agri/agri-lv${level}.glb`,import.meta.url);
  kit(url.href,0,0,{then:model=>{
    // Blender 的座標已對齊底座，保留匯出的原點。
    model.parent.position.set(0,0,0);
    model.traverse(mesh=>{
      if(!mesh.isMesh) return;
      if(mesh.material.name==='玻璃'){
        mesh.material.transparent=true;
        mesh.material.opacity=.16;
        mesh.material.depthWrite=false;
        mesh.material.side=THREE.DoubleSide;
        mesh.castShadow=false;
      }
    });
  }});
}

const signFace=canvasTex((ctx,size)=>{
  ctx.fillStyle='#ad7946';
  ctx.fillRect(0,0,size,size);
  ctx.strokeStyle='#875c39';
  ctx.lineWidth=4;
  for(const y of [.18,.49,.83]){
    ctx.beginPath();
    ctx.moveTo(0,size*y);
    ctx.bezierCurveTo(size*.3,size*(y-.09),size*.7,size*(y+.07),size,size*(y-.04));
    ctx.stroke();
  }
  ctx.fillStyle='#fff2cf';
  ctx.font='bold 35px "PingFang TC", "Microsoft JhengHei", sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText('木星智慧溫室',size/2,size/2);
});
const signMaterial=new THREE.MeshBasicMaterial({map:signFace});

function woodenSign(level){
  const x=-1.49, z=level===1?2.19:1.55;
  box(.11,.63,.11,'#805436',x,.07,z);
  box(.94,.29,.065,'#9e6a39',x,.53,z);
  const face=add(new THREE.Mesh(new THREE.PlaneGeometry(.88,.23),signMaterial));
  face.position.set(x,.675,z+.034);
  face.castShadow=false;
}

const dropShape=new THREE.OctahedronGeometry(1);
const dropMaterial=new THREE.MeshBasicMaterial({color:'#8ed8ff',transparent:true,opacity:.84,depthWrite:false});

function sprinklers(level, floor, sprays){
  const y=level===1?.95:1.23+floor*1.65;
  const sites=[];
  if(level===1){
    for(const x of [-1.26,-.04]){
      box(.033,.032,1.78,'#7f9ea3',x,y,.40);
      for(const z of [-.25,.38,1.01]) sites.push([x,z]);
    }
  }else{
    for(const z of [-1.25,-.05]){
      box(2.19,.031,.033,'#7f9ea3',-.65,y,z);
      for(const x of [-1.43,-.65,.13]) sites.push([x,z]);
    }
  }
  for(const [x,z] of sites){
    cyl(.034,.042,.05,'#2f696e',x,y-.04,z,8);
    cyl(.036,.036,.013,'#86c6d0',x,y-.05,z,8);
  }
  const count=6;
  const water=add(new THREE.InstancedMesh(dropShape,dropMaterial,sites.length*count));
  water.name='定時灑水 '+(floor+1);
  water.userData.moving=1;
  water.castShadow=false;
  water.receiveShadow=false;
  water.frustumCulled=false;
  water.visible=false;
  water.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  sprays.push({water,sites,y,count,floor});
}

function animateSprinklers(sprays){
  const mark=new THREE.Object3D();
  anims.push(t=>{
    for(const {water,sites,y,count,floor} of sprays){
      const phase=((t+11-floor*2)%13+13)%13;
      water.visible=phase<1.65;
      if(!water.visible) continue;
      sites.forEach(([x,z],i)=>{
        for(let j=0;j<count;j++){
          const life=((phase*2.35+j/count)%1);
          const azimuth=j*2.39996+i;
          const fall=life*life*.28+life*.10;
          const radius=life*.12;
          const size=Math.min(1,life*10,(1-life)*9);
          mark.position.set(x+Math.cos(azimuth)*radius,y-.054-fall,z+Math.sin(azimuth)*radius);
          mark.scale.set(.013*size,.029*size,.013*size);
          mark.updateMatrix();
          water.setMatrixAt(i*count+j,mark.matrix);
        }
      });
      water.instanceMatrix.needsUpdate=true;
    }
  });
}

const perimeter=new THREE.CatmullRomCurve3([
  new THREE.Vector3(-2.75,4.35,2.27),
  new THREE.Vector3(2.37,4.35,2.27),
  new THREE.Vector3(2.63,4.35,-1.93),
  new THREE.Vector3(-2.55,4.35,-2.48),
],true,'centripetal');

function drone(patrol=false){
  const body=new THREE.Group();
  add(body);body.userData.moving=1;
  box(.25,.09,.19,ivory,0,0,0,body);
  body.name=patrol?'外圍巡邏無人機':'屋頂無人機';
  box(.08,.050,.23,patrol?'#f5bb68':'#6bd8bc',0,.08,0,body);
  const rotors=[];
  for(const x of [-.18,.18]) for(const z of [-.12,.12]){
    box(.18,.024,.035,trim,x*.65,.046,z,body);
    const rotor=box(.18,.015,.028,frame,x,.105,z,body);
    rotors.push(rotor);
  }
  const tangent=new THREE.Vector3();
  anims.push(t=>{
    if(patrol){
      const progress=(t/19+.22)%1;
      perimeter.getPointAt(progress,body.position);
      perimeter.getTangentAt(progress,tangent);
      body.rotation.y=Math.atan2(tangent.x,tangent.z);
    }else{
      body.position.set(-.52+2.04*Math.cos(t*.63),4.66+.10*Math.sin(t*1.9),-.68+1.48*Math.sin(t*.63));
      body.rotation.y=-t*.63;
    }
    for(const rotor of rotors) rotor.rotation.y=t*28;
  });
}

function build(level){
  const advanced=level===2;
  hexPad('#c6d29a');
  blenderModel(level);
  box(1.10,.045,1.28,'#e4dcc2',-.62,.06,1.52);
  woodenSign(level);
  const sprays=[];
  sprinklers(level,0,sprays);
  if(advanced){
    sprinklers(level,1,sprays);
    drone();
    drone(true);
  }
  animateSprinklers(sprays);
}

/* 家長 12-02 17:46：農產加工廠只有 1 級，直接用原本的第二級外觀（垂直農場＋兩台無人機） */
export const AGRI_LV=[['agri','農產加工廠',()=>build(2),'whole']];
export const AGRI_TOP=[0,4.95];
