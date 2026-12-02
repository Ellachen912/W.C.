import * as THREE from 'three';
import { add, anims, hexPad, rbox } from './lib.js';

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

function drone(){
  const body=new THREE.Group();
  add(body);body.userData.moving=1;
  box(.25,.09,.19,ivory,0,0,0,body);
  box(.08,.050,.23,'#6bd8bc',0,.08,0,body);
  const rotors=[];
  for(const x of [-.18,.18]) for(const z of [-.12,.12]){
    box(.18,.024,.035,trim,x*.65,.046,z,body);
    const rotor=box(.18,.015,.028,frame,x,.105,z,body);
    rotors.push(rotor);
  }
  anims.push(t=>{
    body.position.set(-.52+2.04*Math.cos(t*.63),4.66+.10*Math.sin(t*1.9),-.68+1.48*Math.sin(t*.63));
    body.rotation.y=-t*.63;
    for(const rotor of rotors) rotor.rotation.y=t*28;
  });
}

function build(level){
  const advanced=level===2;
  hexPad('#c6d29a');
  blenderModel(level);
  box(1.10,.045,1.28,'#e4dcc2',-.62,.06,1.52);
  if(advanced) drone();
}

export const AGRI_LV=[1,2].map(level=>['agri','農產加工廠',()=>build(level),'whole']);
export const AGRI_TOP=[0,2.05,4.95];
