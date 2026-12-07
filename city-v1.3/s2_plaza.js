/* Winston City 市民廣場：沿用遊戲自己的六角地面，花台間留出六向入口。 */
import * as THREE from 'three';
import { ROOT, mat, rbox, sphere, cyl, anims } from './lib.js';
import { kit } from './s1_kit.js';

const stone=mat('#e9e3d8',{roughness:.88});
const soil=mat('#78956a',{roughness:.95});
const leaf=mat('#65834e',{roughness:.9});
const blooms=[mat('#f0e5d2',{roughness:.72}),mat('#d99b90',{roughness:.72}),mat('#e3c67a',{roughness:.74})];
const flowerCenter=mat('#d5aa58',{roughness:.72});
function makeMarbleTexture(){
  const canvas=document.createElement('canvas'); canvas.width=canvas.height=1024;
  const ctx=canvas.getContext('2d'), size=128, grout='#d8d5ce';
  ctx.fillStyle=grout; ctx.fillRect(0,0,1024,1024);
  const shades=[[246,244,239],[242,240,234],[248,246,241],[240,238,232],[244,242,237]];
  for(let row=0;row<8;row++) for(let col=0;col<8;col++){
    const x=col*size,y=row*size,[r,g,b]=shades[(row*5+col*3)%shades.length];
    const grad=ctx.createLinearGradient(x,y,x+size,y+size);
    grad.addColorStop(0,`rgb(${r+3},${g+3},${b+3})`);
    grad.addColorStop(1,`rgb(${r-2},${g-2},${b-2})`);
    ctx.fillStyle=grad; ctx.fillRect(x+4,y+4,size-8,size-8);
    // 淡暖灰石紋只留在單磚內，亮度接近白底，不做黑白強烈對比。
    ctx.save(); ctx.beginPath(); ctx.rect(x+7,y+7,size-14,size-14); ctx.clip();
    const seed=(row*17+col*29)%13;
    ctx.beginPath(); ctx.moveTo(x+10,y+34+seed);
    ctx.bezierCurveTo(x+42,y+18+seed,x+66,y+94-seed,x+118,y+72-seed);
    ctx.strokeStyle='rgba(177,171,160,.13)'; ctx.lineWidth=1.4; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x+18,y+106-seed);
    ctx.bezierCurveTo(x+48,y+88-seed,x+71,y+44+seed,x+111,y+29+seed);
    ctx.strokeStyle='rgba(205,199,188,.22)'; ctx.lineWidth=.9; ctx.stroke();
    ctx.restore();
  }
  const tex=new THREE.CanvasTexture(canvas);
  tex.colorSpace=THREE.SRGBColorSpace; tex.wrapS=tex.wrapT=THREE.RepeatWrapping;
  tex.repeat.set(.5,.5); tex.needsUpdate=true;
  return tex;
}
const marbleMat=new THREE.MeshStandardMaterial({map:makeMarbleTexture(),roughness:.36,metalness:0});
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

function marbleFloor(parent){
  const shape=new THREE.Shape();
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3, x=R*Math.cos(a), z=R*Math.sin(a);
    if(i) shape.lineTo(x,-z); else shape.moveTo(x,-z);
  }
  shape.closePath();
  const geo=new THREE.ShapeGeometry(shape); geo.rotateX(-Math.PI/2);
  const floor=new THREE.Mesh(geo,marbleMat); floor.position.y=.064;
  floor.receiveShadow=true; floor.userData.noCheck=1; parent.add(floor);
}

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
/* 12-08 家長：廣場上的球體不會轉、軌道線遠看是黑的。
   原因：模型匯出時父子關係全被攤平（61 個零件都直接掛在 Root 下），動畫只動到「空的樞軸」，球體本身沒跟著動。
   → 載入後照名字把父子關係接回去（attach 保留原本的位置）；軌道線改成會微微發光的銀色。 */
const orbitSilver=new THREE.MeshStandardMaterial({color:0xe4e9ef,metalness:.55,roughness:.28,emissive:0xc9d3e0,emissiveIntensity:.6});
function rigSculpture(model){
  const N=n=>model.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(n));
  model.updateMatrixWorld(true);
  const hang=(parent,child)=>{ if(parent&&child){ parent.attach(child); parent.updateMatrixWorld(true); } };
  for(const P of ['遠行星 A','遠行星 B','近行星 C','大型行星 D']){
    const grp=N(P+'｜星體組'), pivot=N(P+'｜自轉樞軸'); if(!grp||!pivot) continue;
    grp.position.copy(pivot.position); grp.updateMatrixWorld(true);       // 星體組的動畫給的是星球中心位置
    hang(grp,pivot); pivot.quaternion.identity(); pivot.updateMatrixWorld(true);
    hang(pivot,N(P+'｜球體')); for(let i=1;i<=3;i++) hang(pivot,N(P+'｜自轉辨識刻點 '+i));
    hang(grp,N(P+'｜傾斜行星環'));
  }
  const core=N('原子核心｜乳白球體'); hang(core,N('木星大紅斑｜淡色外緣')); hang(core,N('木星大紅斑｜赭紅風暴'));
  for(let k=1;k<=3;k++){ const plane=N('木星珠軌'+k+'｜跟隨金環平面'), run=N('木星珠軌'+k+'｜繞行'); if(!plane||!run) continue;
    hang(plane,run); run.quaternion.identity(); run.updateMatrixWorld(true); hang(run,N('電子｜'+k)); }
  model.traverse(o=>{ if(o.isMesh&&/固定公轉橢圓軌道/.test(o.name)) o.material=orbitSilver; });
}
function installSculpture(){
  let mixer=null;
  // 先登記更新函式；buildLot 同步擷取地塊動畫清單，模型完成載入後再接上 Blender 動畫。
  anims.push((_,dt)=>{if(mixer)mixer.update(dt);});
  kit('models/civic/plaza-orbit.glb',0,0,{h:7.4,y0:.045,then:(model,gltf)=>{
    rigSculpture(model);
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
  marbleFloor(g);
  flowerBorder(g);
  installSculpture();
}
export const PLAZA_LV=[['plaza','市民廣場｜行星軌道雕塑',plaza,'whole']];
export const PLAZA_TOP=[0,7.4];
