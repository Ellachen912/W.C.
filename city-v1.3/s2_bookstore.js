import * as THREE from 'three';
import { ROOT, add, canvasTex, cyl, mat, rbox, stoneTex, texMat } from './lib.js';
import { kit } from './s1_kit.js';
import { stoneBollard } from './street-bollard.js';

const radius=3.90;
const front=radius*Math.sqrt(3)/2;
const paving=texMat('bookstore-court',stoneTex('#dbcbb5','#c4b398'),1,1);
const walk=texMat('bookstore-walk',stoneTex('#eee1cc','#c7b69d'),1,1);
const garden='#a6b383';

function surface(points,y,material){
  const shape=new THREE.Shape(points.map(([x,z])=>new THREE.Vector2(x,-z)));
  const geo=new THREE.ShapeGeometry(shape);
  geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position,uv=geo.attributes.uv;
  for(let i=0;i<pos.count;i++) uv.setXY(i,pos.getX(i)*.86,pos.getZ(i)*.86);
  const mesh=add(new THREE.Mesh(geo,material?.isMaterial?material:mat(material)));
  mesh.position.y=y; mesh.castShadow=false;
}

const foliage=new THREE.IcosahedronGeometry(1,0);
function goldenTree(x,z,height){
  cyl(.16,.17,.043,'#c8b695',x,.109,z,8);
  cyl(.034,.049,height*.73,'#82604a',x,.13,z,7);
  for(const [dx,dz,y,scale,color] of [
    [-.19,.01,.77,.23,'#d6a64a'],[.15,.085,.81,.24,'#e9ba53'],
    [.00,-.12,.91,.24,'#eaca69'],[-.06,.08,1.02,.21,'#f2cf69'],
  ]){
    const leaf=add(new THREE.Mesh(foliage,mat(color,{flatShading:true})));
    leaf.position.set(x+dx*height,.13+y*height,z+dz*height);
    leaf.scale.set(scale*height,scale*height*1.19,scale*height);
  }
}

const mobileSign=canvasTex((g,s)=>{
  g.fillStyle='#824353'; g.fillRect(0,0,s,s);
  g.fillStyle='#f5dfb9'; g.textAlign='center'; g.textBaseline='middle';
  g.translate(s/2,s/2); g.scale(1,3.4);
  g.font='bold 55px "PingFang TC","Noto Sans CJK TC",sans-serif';
  g.fillText('行動書車',0,0);
});
const mobileSignMaterial=new THREE.MeshStandardMaterial({map:mobileSign,roughness:.8});
function bookmobile(x,z){
  const g=new THREE.Group();
  g.position.set(x,.106,z); g.rotation.y=.67;
  ROOT.add(g);
  const wine='#824353', cream='#f5dfb9', wood='#a47153', dark='#4b4241';
  const box=(w,h,d,c,x0,y,z0)=>rbox(w,h,d,c,x0,y,z0,.005,g);
  box(1.33,.13,.49,wine,0,.085,0);
  box(.39,.34,.47,cream,-.46,.20,0);
  box(.034,.165,.35,'#8babb0',-.662,.312,0);
  for(const f of [-1,1]) box(.23,.153,.018,'#8babb0',-.469,.326,f*.24);
  box(.96,.43,.035,wine,.19,.208,-.247);
  box(.035,.43,.48,cream,.665,.208,0);
  box(.96,.052,.50,cream,.19,.635,0);
  box(.97,.035,.25,cream,.19,.623,.351).rotation.x=-.16;
  box(.95,.023,.025,wine,.19,.622,.47);
  for(const z0 of [-.239,.239]) for(const x0 of [-.45,.44]){
    const wheel=cyl(.102,.102,.053,dark,0,0,0,8,g);
    wheel.rotation.x=Math.PI/2; wheel.position.set(x0,.112,z0);
    const hub=cyl(.041,.041,.055,'#bea18a',0,0,0,8,g);
    hub.rotation.x=Math.PI/2; hub.position.set(x0,.112,z0);
  }
  const books=['#ab6462','#d3a561','#719680','#a28aa6','#ead1a5'];
  for(let row=0;row<2;row++){
    const h=.236+row*.18;
    box(.90,.027,.24,wood,.18,h,.04);
    for(let i=0;i<8;i++) box(.074,.086+(i%3)*.017,.10,books[(i+row)%5],-.19+i*.10,h+.026,.113);
  }
  const label=add(new THREE.Mesh(new THREE.PlaneGeometry(.76,.097),mobileSignMaterial),g);
  label.position.set(.18,.573,.249);
}

function bookstore(){
  // 與地圖分區面使用同一個六角半徑，外側公共人行道照原地圖。
  surface(Array.from({length:6},(_,i)=>[radius*Math.cos(i*Math.PI/3),radius*Math.sin(i*Math.PI/3)]),.104,paving);
  surface([[-.64,1.38],[.64,1.38],[.73,front],[-.73,front]],.110,walk);
  for(const side of [-1,1]){
    surface([[2.04,-1.55],[2.71,-1.22],[3.18,-.4],[2.69,1.12],[2.16,1.38]].map(([x,z])=>[side*x,z]),.109,garden);
    stoneBollard(side*.93,3.02);
  }

  rbox(.61,.055,.225,'#8d6150',-1.77,.315,2.45,.01);
  rbox(.61,.105,.041,'#8d6150',-1.77,.415,2.38,.008);
  for(const x of [-2.0,-1.54]) rbox(.049,.205,.16,'#69766a',x,.11,2.45,.005);
  bookmobile(1.76,2.10);
  goldenTree(-2.32,1.32,.93);
  goldenTree(1.16,-2.42,1.14);
  goldenTree(-1.52,-2.32,.98);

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
