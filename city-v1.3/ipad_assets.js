import * as THREE from 'three';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import { afterKit } from './s1_kit.js';

const folder='models/ipad-pets/';
const forward=new THREE.Quaternion();
const adjustment=new THREE.Quaternion();
const axis=new THREE.Vector3();

/* 12-10 家長：原本的柴犬模型太寫實、和遊戲風格不搭 → 換成自己做的玩具感小狗（blender/sdf_dog.py 產生：
   距離場平滑融合的身體、另外貼上的眼鼻項圈、掃出來的捲尾巴；四條腿各自一塊，原點在髖關節）。 */
function addToyDog(parent,height){
  let move=()=>{};
  afterKit(folder+'toy-dog.glb?v=dogProfile2',({scene})=>{
    const model=scene.clone(true), pivot=new THREE.Group(); pivot.add(model);
    const box=new THREE.Box3().setFromObject(model,true), k=height/(box.max.y-box.min.y);
    pivot.scale.setScalar(k); pivot.position.y=-box.min.y*k; parent.add(pivot);
    const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});
    model.traverse(o=>{ if(o.isMesh){ o.material=mat; o.castShadow=true; o.receiveShadow=true; } });
    const leg=n=>model.getObjectByName(n), legs=[[leg('legFL'),1],[leg('legBR'),1],[leg('legFR'),-1],[leg('legBL'),-1]].filter(a=>a[0]);
    const tail=model.getObjectByName('tail'), body=model.getObjectByName('body');
    move=(time,stride)=>{
      for(const [o,side] of legs) o.rotation.x=side*stride*.42;                   // 對角的兩條腿一起往前擺
      if(tail) tail.rotation.z=Math.sin(time*(stride?9:5))*(stride?.32:.22);      // 尾巴一直搖，走路時搖快一點
      if(body) body.position.y=Math.abs(stride)*.012;                            // 走路時身體輕輕一顛一顛
    };
  });
  return (time,stride=0)=>move(time,stride);
}

export function addYardPet(parent,kind,height){
  if(kind==='dog') return addToyDog(parent,height);
  let move=()=>{};
  afterKit(folder+(kind==='cat'?'solid-cat.glb':'red-shiba.glb'),({scene})=>{
    const model=clone(scene);
    const pivot=new THREE.Group();
    pivot.rotation.y=kind==='cat'?-Math.PI/2:0;
    pivot.add(model);
    pivot.updateMatrixWorld(true);
    const box=new THREE.Box3().setFromObject(pivot,true);
    const size=height/(box.max.y-box.min.y);
    const center=box.getCenter(new THREE.Vector3());
    pivot.scale.setScalar(size);
    pivot.position.set(-center.x*size,-box.min.y*size,-center.z*size);
    parent.add(pivot);
    model.traverse(o=>{
      if(!o.isMesh)return;
      o.castShadow=true;
      o.receiveShadow=true;
      // The yard already animates the pet. Avoid invalid static culling bounds on posed limbs.
      if(o.isSkinnedMesh)o.frustumCulled=false;
    });

    const rigs=[];
    parent.getWorldQuaternion(forward);
    const rig=(prefix,x,y,z,fn)=>{
      let joint;
      model.traverse(o=>{ if(o.isBone&&o.name.startsWith(prefix))joint=o; });
      if(!joint)return;
      axis.set(x,y,z).applyQuaternion(forward);
      joint.getWorldQuaternion(adjustment);
      axis.applyQuaternion(adjustment.invert());
      rigs.push({joint,base:joint.quaternion.clone(),axis:axis.clone(),fn});
    };
    if(kind==='cat'){
      rig('j_tail_1_',0,1,0,t=>Math.sin(t*1.65)*.25);
      rig('j_tail_3_',0,1,0,t=>Math.sin(t*1.65-.55)*.23);
      rig('j_head_',0,1,0,t=>Math.sin(t*.48)*.14);
    }else{
      for(const [name,side] of [['L_shoulder',1],['R_shoulder',-1],['L_hip',-1],['R_hip',1]]){
        rig(name,1,0,0,(t,stride)=>side*stride*.18);
      }
      rig('tail_1_',0,1,0,t=>Math.sin(t*6)*.26);
      rig('head_jnt',1,0,0,(t,stride)=>stride*.04);
    }
    move=(time,stride)=>{
      for(const pose of rigs){
        adjustment.setFromAxisAngle(pose.axis,pose.fn(time,stride));
        pose.joint.quaternion.copy(pose.base).multiply(adjustment);
      }
    };
  });
  return (time,stride=0)=>move(time,stride);
}

const fruitBatches=new WeakMap();

export function addFruitInstances(root,kind,placements){
  if(!placements.length)return;
  if(!fruitBatches.has(root))fruitBatches.set(root,new Map());
  const batches=fruitBatches.get(root);
  if(batches.has(kind)){ batches.get(kind).push(...placements); return; }
  const batch=placements.slice();
  batches.set(kind,batch);
  afterKit(folder+'fruit.glb',({scene})=>{
    batches.delete(kind);
    const fruit=scene.getObjectByName(kind);
    const instances=new THREE.InstancedMesh(fruit.geometry,fruit.material,batch.length);
    instances.name='Fruit: '+kind;
    const pose=new THREE.Object3D();
    for(const [i,[x,y,z,size,yaw,tilt=0]] of batch.entries()){
      pose.position.set(x,y,z);
      pose.scale.setScalar(size);
      pose.rotation.set(tilt,yaw,0);
      pose.updateMatrix();
      instances.setMatrixAt(i,pose.matrix);
    }
    instances.computeBoundingSphere();
    root.add(instances);
  });
}
