/* Winston City 市民廣場：遊戲原生六角地面作為廣場底板，雕塑不再另疊一塊尺寸不同的六角板。 */
import * as THREE from 'three';
import { ROOT, mat, rbox, sphere, cyl, anims } from './lib.js';
import { kit } from './s1_kit.js';

const stone=mat('#e9e3d8',{roughness:.88});
const soil=mat('#6b5947',{roughness:.98});
const leaf=mat('#789b69',{roughness:.9});
const blooms=[mat('#e7a08c',{roughness:.68}),mat('#e9c879',{roughness:.7}),mat('#f3eee0',{roughness:.72})];
const R=3.9; // index.html 的實際地面半徑：遊戲外圈 4.2，步道面半徑 4.2 - 0.3

function planter(parent,x,z,yaw){
  const g=new THREE.Group(); g.position.set(x,.035,z); g.rotation.y=yaw; parent.add(g);
  rbox(1.02,.24,.42,stone,0,0,0,.055,g);
  rbox(.88,.055,.30,soil,0,.24,0,.02,g);
  for(let i=0;i<5;i++){
    const x0=-.34+i*.17, h=.25+(i%2)*.035;
    const stem=cyl(.018,.022,h*.72,leaf,x0,.27,0,8,g);
    stem.rotation.z=(i%2?-.12:.12);
    sphere(.075,blooms[i%3],x0,.27+h*.72,.008,{},g);
    sphere(.043,leaf,x0-.06,.34,.045,{},g).scale.set(1.6,.55,.8);
    sphere(.043,leaf,x0+.06,.35,-.045,{},g).scale.set(1.5,.55,.8);
  }
}
function flowerBorder(parent){
  const v=Array.from({length:6},(_,i)=>{const a=i*Math.PI/3;return new THREE.Vector2(R*Math.cos(a),-R*Math.sin(a));});
  const apothem=R*Math.cos(Math.PI/6), radial=apothem-.30, offset=1.25;
  for(let i=0;i<6;i++){
    const a=v[i], b=v[(i+1)%6];
    const tx=(b.x-a.x)/R, tz=(b.y-a.y)/R;
    const yaw=Math.atan2(-tz,tx), mid=i*Math.PI/3+Math.PI/6;
    const nx=Math.cos(mid), nz=-Math.sin(mid);
    for(const side of [-1,1]){
      const along=side*offset;
      planter(parent,nx*radial-tz*along,nz*radial+tx*along,yaw);
    }
  }
}
function paths(parent){
  const paver=mat('#f7f2e8',{roughness:.9});
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3+Math.PI/6, x=Math.cos(a), z=-Math.sin(a);
    const m=rbox(1.42,.035,.78,paver,x*2.15,.03,z*2.15,.018,parent);
    m.rotation.y=Math.atan2(-z,x);
  }
}
function installSculpture(){
  // Blender 原作的 16 段自轉／公轉動畫；去掉攝影棚物件和白色六角底板。
  kit('models/civic/plaza-orbit.glb',0,0,{h:7.4,y0:.045,then:(model,gltf)=>{
    if(!gltf.animations?.length) return;
    const mixer=new THREE.AnimationMixer(model);
    for(const clip of gltf.animations){
      mixer.clipAction(clip).play();
      for(const track of clip.tracks){
        const name=track.name.split('.')[0].replace(/\[.*\]$/,'');
        const node=model.getObjectByName(name);
        if(node) node.traverse(o=>{o.userData.moving=true;});
      }
    }
    anims.push((_,dt)=>mixer.update(dt));
  }});
}
function plaza(){
  const g=new THREE.Group(); ROOT.add(g);
  paths(g);
  flowerBorder(g);
  installSculpture();
}
export const PLAZA_LV=[['plaza','市民廣場｜行星軌道雕塑',plaza,'whole']];
export const PLAZA_TOP=[0,7.4];
