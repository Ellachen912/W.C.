/* Winston City 市民廣場：沿用遊戲自己的六角地面，花台間留出六向入口。 */
import * as THREE from 'three';
import { ROOT, mat, rbox, sphere, cyl, anims } from './lib.js';
import { kit } from './s1_kit.js';

const stone=mat('#e9e3d8',{roughness:.88});
const soil=mat('#78956a',{roughness:.95});
const leaf=mat('#65834e',{roughness:.9});
const blooms=[mat('#f0e5d2',{roughness:.72}),mat('#d99b90',{roughness:.72}),mat('#e3c67a',{roughness:.74})];
const flowerCenter=mat('#d5aa58',{roughness:.72});
function makePetalGeometry(){
  // 狹窄花根、外展後收尖，避免花朵看起來像一圈圓球。
  const rings=[[0,.012],[.035,.031],[.082,.044],[.125,.029],[.158,.003]], sides=8;
  const vertices=[], indices=[];
  for(let i=0;i<rings.length;i++){
    const [x,w]=rings[i];
    for(let j=0;j<sides;j++){
      const a=j*2*Math.PI/sides;
      vertices.push(x,Math.cos(a)*w*.48,Math.sin(a)*w);
    }
  }
  for(let i=0;i<rings.length-1;i++) for(let j=0;j<sides;j++){
    const a=i*sides+j,b=i*sides+(j+1)%sides,c=(i+1)*sides+j,d=(i+1)*sides+(j+1)%sides;
    indices.push(a,b,c,b,d,c);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(indices); geo.computeVertexNormals();
  return geo;
}
const petalGeometry=makePetalGeometry();
const R=3.9; // 遊戲地面六角半徑：4.2 - 0.3

function planter(parent,x,z,yaw){
  const g=new THREE.Group(); g.position.set(x,.035,z); g.rotation.y=yaw; parent.add(g);
  rbox(1.02,.24,.42,stone,0,0,0,.055,g);
  // 綠色地被藏住裸土色，花梗、葉片和花瓣清楚分層。
  rbox(.88,.055,.30,soil,0,.24,0,.02,g);
  for(let i=0;i<3;i++){
    const x0=-.29+i*.29, h=.30+(i%2)*.035, fy=.27+h*.82;
    const stem=cyl(.016,.022,h,leaf,x0,.27,0,8,g);
    stem.rotation.z=(i%2?-.08:.08);
    for(const side of [-1,1]){
      const l=sphere(.058,leaf,x0+side*.055,.34,side*.045,{},g);
      l.scale.set(1.9,.32,.58);
      l.rotation.z=side*.22; l.rotation.y=side*.3;
    }
    const petal=blooms[(i+1)%blooms.length];
    for(let p=0;p<6;p++){
      const a=p*Math.PI/3;
      const q=new THREE.Mesh(petalGeometry,petal);
      q.position.set(x0,fy,.01); q.rotation.y=-a; g.add(q);
    }
    sphere(.035,flowerCenter,x0,fy+.005,.01,{},g);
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
      planter(parent,nx*radial+tx*along,nz*radial+tz*along,yaw);
    }
  }
}
function installSculpture(){
  let mixer=null;
  // 先登記更新函式；buildLot 同步擷取地塊動畫清單，模型完成載入後再接上 Blender 動畫。
  anims.push((_,dt)=>{if(mixer)mixer.update(dt);});
  kit('models/civic/plaza-orbit.glb',0,0,{h:7.4,y0:.045,then:(model,gltf)=>{
    if(!gltf.animations?.length) return;
    mixer=new THREE.AnimationMixer(model);
    for(const clip of gltf.animations){
      mixer.clipAction(clip).play();
      for(const track of clip.tracks){
        const name=track.name.split('.')[0].replace(/\[.*\]$/,'');
        const node=model.getObjectByName(name);
        if(node) node.traverse(o=>{o.userData.moving=true;});
      }
    }
  }});
}
function plaza(){
  const g=new THREE.Group(); ROOT.add(g);
  flowerBorder(g);
  installSculpture();
}
export const PLAZA_LV=[['plaza','市民廣場｜行星軌道雕塑',plaza,'whole']];
export const PLAZA_TOP=[0,7.4];
