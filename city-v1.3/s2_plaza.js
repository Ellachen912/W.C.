/* Winston City：市民廣場｜行星軌道雕塑
   尖形石座、中央原子軌道、四顆獨立行星。
   四顆行星位於同一黃道面，各自自轉並沿同方向繞核心公轉；行星之間不設連桿。 */
import * as THREE from 'three';
import { ROOT, add, mat, tree, bench, hexPad, anims } from './lib.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const IVORY='#e9e6de', DARK='#535d62', GREEN='#83ae75';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const core=V(0,5.78,-.1);
const orbiters=[], electrons=[], coreRings=[];
function orbit(radius,tube,center,normal,material){
  const m=add(new THREE.Mesh(new THREE.TorusGeometry(radius,tube,8,48),material));
  m.position.copy(center);m.quaternion.setFromUnitVectors(V(0,0,1),normal.clone().normalize());return m;
}
function orbiter(x,y,z,r,ringAngle,orbitAxis,speed,spin,shade=IVORY){
  const pivot=new THREE.Group();pivot.position.copy(core);pivot.userData.moving=true;ROOT.add(pivot);
  const g=new THREE.Group();g.position.set(x-core.x,y-core.y,z-core.z);g.userData.moving=true;pivot.add(g);
  const body=new THREE.Group();g.add(body);
  const ringFrame=new THREE.Group();g.add(ringFrame);
  const ball=add(new THREE.Mesh(new THREE.SphereGeometry(r,18,14),mat(shade,{roughness:.43})),body);
  /* 小小的低對比表面斑點，讓自轉能被看見 */
  const mark=add(new THREE.Mesh(new THREE.SphereGeometry(r*.17,8,6),mat('#b7b0a3',{roughness:.7})),body);
  mark.position.set(r*.32,0,r*.91);
  const bandPalette={
    '#81b7c9':['#d8e7e5','#5c8f99'], '#c97055':['#f0c8a8','#974533'],
    '#83b996':['#dce5ce','#568a7d'], '#c99b66':['#f2e2c1','#916b49']
  };
  for(const [i,y] of [-.34,.34].entries()){
    const palette=bandPalette[shade]||['#f1e4cf','#a98b70'];
    const radius=Math.sqrt(Math.max(.01,r*r-y*y))*.95;
    const band=add(new THREE.Mesh(new THREE.TorusGeometry(radius,r*.055,6,28),mat(palette[i],{roughness:.62})),body);
    band.rotation.x=Math.PI/2;band.position.y=y;band.userData.moving=true;
  }
  const ringMat=mat('#45413a',{roughness:.48,metalness:.28});
  const ring=add(new THREE.Mesh(new THREE.TorusGeometry(r*1.55,r*.075,8,48),ringMat),ringFrame);
  ring.quaternion.setFromUnitVectors(V(0,0,1),V(Math.cos(ringAngle)*.78,Math.sin(ringAngle)*.78,.48).normalize());
  orbiters.push({pivot,axis:orbitAxis.clone().normalize(),phase:0,speed,body,spin,ringFrame});
}
function pointOnOrbit(normal,r,phase){
  const n=normal.clone().normalize(),ref=Math.abs(n.y)>.9?V(1,0,0):V(0,1,0);
  const u=n.clone().cross(ref).normalize(),v=n.clone().cross(u).normalize();
  return core.clone().addScaledVector(u,r*Math.cos(phase)).addScaledVector(v,r*Math.sin(phase));
}
function sculptureFallback(){
  const stone=mat(IVORY,{roughness:.84});
  const pedestal=add(new THREE.Mesh(new THREE.CylinderGeometry(.15,.78,5.16,3,1),stone));
  pedestal.rotation.y=Math.PI/6;pedestal.position.set(0,2.67,-.1);pedestal.castShadow=true;pedestal.receiveShadow=true;
  const orbitMat=mat('#c7a25d',{roughness:.38,metalness:.55});
  const specs=[
    {n:V(0,1,.15),phase:0,ringSpeed:.13,beadSpeed:.52},
    {n:V(.82,.22,.42),phase:2.15,ringSpeed:.10,beadSpeed:.43},
    {n:V(-.68,.48,.38),phase:4.2,ringSpeed:.08,beadSpeed:.35}
  ];
  for(const o of specs){
    const pivot=new THREE.Group();pivot.position.copy(core);pivot.userData.moving=true;ROOT.add(pivot);
    const frame=new THREE.Group();frame.quaternion.setFromUnitVectors(V(0,0,1),o.n.clone().normalize());pivot.add(frame);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.68,.018,8,48),orbitMat);ring.userData.moving=true;frame.add(ring);
    const axis=o.n.clone().cross(Math.abs(o.n.y)>.9?V(1,0,0):V(0,1,0)).normalize();
    coreRings.push({pivot,axis,phase:0,speed:o.ringSpeed});
    const beadPath=new THREE.Group();frame.add(beadPath);
    const bead=new THREE.Mesh(new THREE.SphereGeometry(.075,12,10),mat(DARK,{roughness:.42,metalness:.12}));bead.position.set(.68,0,0);bead.userData.moving=true;beadPath.add(bead);
    electrons.push({path:beadPath,phase:o.phase,speed:o.beadSpeed});
  }
  const jupiter=add(new THREE.Mesh(new THREE.SphereGeometry(.23,24,18),mat('#d8bd98',{roughness:.58})));jupiter.position.copy(core);
  jupiter.rotation.z=0;jupiter.userData.moving=true;
  const spot=add(new THREE.Mesh(new THREE.SphereGeometry(1,16,12),mat('#a34b38',{roughness:.62})));
  spot.scale.set(.055,.027,.009);spot.position.set(.045,.09,.195);spot.userData.moving=true;jupiter.add(spot);
  /* 四顆行星位於同一水平面，呈現柔和星體色；行星環仍保留各自傾角 */
  orbiter(-1.18,core.y,-1.02,.13,-.18,V(0,1,0),.105,.68,'#81b7c9');
  orbiter(-1.57,core.y,1.22,.17,-.72,V(0,1,0),.13,-.82,'#c97055');
  orbiter(1.72,core.y,-1.20,.22,-.28,V(0,1,0),.085,.55,'#83b996');
  orbiter(2.17,core.y,1.52,.34,0,V(0,1,0),.065,-.42,'#c99b66');
  anims.push((_,dt)=>{
    for(const o of orbiters){o.phase+=o.speed*dt;o.pivot.quaternion.setFromAxisAngle(o.axis,o.phase);o.ringFrame.quaternion.setFromAxisAngle(o.axis,-o.phase);o.body.rotation.y+=o.spin*dt;}
    for(const r of coreRings){r.phase+=r.speed*dt;r.pivot.quaternion.setFromAxisAngle(r.axis,r.phase);}
    for(const e of electrons){e.phase+=e.speed*dt;e.path.rotation.z=e.phase;}
    jupiter.rotation.z+=dt*.28;
  });
}
function sculpture(){
  const host=ROOT;
  const before=new Set(host.children);
  const fallback=new THREE.Group();fallback.userData.moving=true;host.add(fallback);
  sculptureFallback();
  for(const child of [...host.children]) if(!before.has(child)&&child!==fallback) fallback.attach(child);
  const url=new URL('./models/plaza-planetary-sculpture.glb?v=jupiter-rings-stable-v12',import.meta.url).href;
  new GLTFLoader().load(url,gltf=>{
    if(!host.parent)return;
    const model=gltf.scene;
    model.traverse(o=>{o.userData.moving=true;if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});
    host.add(model);
    fallback.parent?.remove(fallback);
    const mixer=new THREE.AnimationMixer(model);
    for(const clip of gltf.animations)mixer.clipAction(clip).play();
    anims.push((_,dt)=>mixer.update(dt));
  },undefined,error=>console.warn('Blender 行星雕塑載入失敗，改用即時 3D 備援模型',error));
}
export function plazaModel(){
  hexPad('#e5e4de',.42,.09,0);
  const path=add(new THREE.Mesh(new THREE.BoxGeometry(.42,.018,2.35),mat('#cfcec8',{roughness:.92})));
  path.position.set(0,.103,1.62);path.castShadow=false;
  sculpture();bench(-1.8,1.45);bench(1.8,1.45);
  tree(-2.75,-1.1,.48,GREEN);tree(2.75,-1.1,.48,GREEN);
}
export const PLAZA_LV=[['plaza','市民廣場 Lv1 行星軌道雕塑',plazaModel,'whole']];
export const PLAZA_TOP=[0,4.02];
