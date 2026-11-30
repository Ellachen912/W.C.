import * as THREE from 'three';
import { add, canvasTex, cyl, mat, rbox, sphere, stoneTex, texMat } from './lib.js';
import { kit } from './s1_kit.js';

const radius=3.90;
const front=radius*Math.sqrt(3)/2;
const paving=texMat('bookstore-court',stoneTex('#dbcbb5','#c4b398'),1,1);
const walk=texMat('bookstore-walk',stoneTex('#eee1cc','#c7b69d'),1,1);
const garden='#a6b383';
const granite=texMat('bookstore-granite',canvasTex((g,s)=>{
  g.fillStyle='#b8b5ae'; g.fillRect(0,0,s,s);
  let seed=19;
  const sample=()=>((seed=seed*16807%2147483647)/2147483647)*s;
  for(let i=0;i<720;i++){
    g.fillStyle=['#96958e','#cecac1','#aba79e'][i%3];
    g.fillRect(sample(),sample(),i%5===0?2:1,1);
  }
},128),1,1);

function surface(points,y,material){
  const shape=new THREE.Shape(points.map(([x,z])=>new THREE.Vector2(x,-z)));
  const geo=new THREE.ShapeGeometry(shape);
  geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<pos.count;i++) uv.setXY(i,pos.getX(i)*.86,pos.getZ(i)*.86);
  const mesh=add(new THREE.Mesh(geo,material?.isMaterial?material:mat(material)));
  mesh.position.y=y; mesh.castShadow=false;
}

function bookstore(){
  // 與地圖分區面使用同一個六角半徑，外側公共人行道照原地圖。
  surface(Array.from({length:6},(_,i)=>[radius*Math.cos(i*Math.PI/3),radius*Math.sin(i*Math.PI/3)]),.104,paving);
  surface([[-.64,1.38],[.64,1.38],[.73,front],[-.73,front]],.110,walk);
  for(const side of [-1,1]){
    surface([[2.04,-1.55],[2.71,-1.22],[3.18,-.4],[2.69,1.12],[2.16,1.38]].map(([x,z])=>[side*x,z]),.109,garden);
    cyl(.14,.16,.036,granite,side*.93,.104,3.02,12);
    const ball=sphere(.14,granite,side*.93,.25,3.02);
    ball.scale.y=.94;
  }

  rbox(.61,.055,.225,'#8d6150',-1.77,.315,2.45,.01);
  rbox(.61,.105,.041,'#8d6150',-1.77,.415,2.38,.008);
  for(const x of [-2.0,-1.54]) rbox(.049,.205,.16,'#69766a',x,.11,2.45,.005);
  rbox(.43,.48,.28,'#8d6150',1.55,.108,2.20,.01);
  rbox(.49,.049,.34,'#a8765c',1.55,.58,2.20,.008);
  for(const [i,c] of ['#a75e58','#648272','#d4a46d'].entries()){
    const book=rbox(.085,.128,.05,c,1.44+i*.11,.629,2.19,.004);
    book.rotation.x=-.24;
  }

  // Blender 地面由整格鋪面接手，保留屋身、盆栽、銀杏和落葉。
  kit('models/bookstore/bookstore.glb',0,0,{w:7.52,y0:-.025,then:model=>{
    const old=[];
    model.traverse(o=>{
      if(o.isMesh && /^(六角底座|縫隙|石板色)/.test(o.name)) old.push(o);
    });
    old.forEach(o=>o.removeFromParent());
  }});
}

export const BOOKSTORE_LV=[['bookstore','書店',bookstore,'whole']];
export const BOOKSTORE_TOP=[0,4.13];
