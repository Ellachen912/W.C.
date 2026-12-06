/* Winston City：市民廣場（住宅區，整格，一級）
   中央紀念盃象徵自由與民主：現代白石的高挑杯身、香檳金肋線與穿過杯口的尖塔。
   座標：格子中心為原點，正門朝 +z；所有構件控制在單格六角範圍內。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, tree, bush, bench, lamp, hexPad } from './lib.js';

const IVORY='#f4f1e8', IVORY2='#ddd8cc', GOLD='#c5a267', GOLDL='#e6cc91', TEAL='#70aab1', GREEN='#79ad70';

function ring(r,tube,y,color){
  const m=add(new THREE.Mesh(new THREE.TorusGeometry(r,tube,7,40),mat(color,{roughness:.45,metalness:color===GOLD||color===GOLDL?.5:0})));
  m.rotation.x=Math.PI/2; m.position.set(0,y,0); return m;
}
function segment(A,B,r,color){
  const a=new THREE.Vector3(...A), b=new THREE.Vector3(...B), d=b.clone().sub(a);
  const m=add(new THREE.Mesh(new THREE.CylinderGeometry(r,r,d.length(),7),mat(color,{roughness:.45,metalness:.4})));
  m.position.copy(a.add(b).multiplyScalar(.5)); m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); return m;
}
function plaque(){
  rbox(.9,.32,.055,TEAL,0,.1,1.25,.035);
  rbox(.78,.22,.018,IVORY,0,.15,1.286,.01);
  const c=document.createElement('canvas'); c.width=512;c.height=128;
  const g=c.getContext('2d');g.fillStyle=IVORY;g.fillRect(0,0,512,128);g.fillStyle='#3e6268';
  g.textAlign='center';g.textBaseline='middle';g.font='bold 64px "PingFang TC","Noto Sans TC",sans-serif';g.fillText('自由・民主',256,64);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;
  const face=add(new THREE.Mesh(new THREE.PlaneGeometry(.7,.175),new THREE.MeshStandardMaterial({map:t,roughness:.75})));
  face.position.set(0,.26,1.301);
}
export function plazaModel(){
  hexPad('#e8e5dc',.42,.09,0);
  /* 內縮石板圓環和向外的四條細步道 */
  const walk=mat('#d3cfc4',{roughness:.9});
  for(const r of [2.55,2.95]){
    const m=add(new THREE.Mesh(new THREE.RingGeometry(r-.025,r+.025,64),walk));m.rotation.x=-Math.PI/2;m.position.y=.105;
  }
  for(const a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){
    const p=rbox(.09,.025,1.28,walk,0,.105,2.84,.008);p.rotation.y=a;
  }
  /* 高聳的現代紀念盃：分層基座、收腰杯身、外擴杯口和中央尖塔 */
  cyl(.92,.98,.12,IVORY2,0,.1,0,10);
  cyl(.76,.88,.16,IVORY,0,.22,0,10);
  cyl(.43,.68,.13,GOLD,0,.38,0,10);
  cyl(.38,.46,.14,IVORY,0,.51,0,10);
  const profile=[[.25,.05],[.18,.34],[.135,.82],[.15,1.22],[.23,1.49],[.48,1.72],[.67,1.88],[.72,1.98],[.59,1.98],[.46,1.83],[.28,1.66],[.12,1.57],[0,1.57]].map(([r,y])=>new THREE.Vector2(r,y));
  const cup=add(new THREE.Mesh(new THREE.LatheGeometry(profile,16),mat(IVORY,{roughness:.32,side:THREE.DoubleSide})));
  cup.position.y=.56;
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    segment([.17*Math.cos(a),1.05,.17*Math.sin(a)],[.22*Math.cos(a),1.53,.22*Math.sin(a)],.018,GOLDL);
    segment([.22*Math.cos(a),1.53,.22*Math.sin(a)],[.65*Math.cos(a),2.43,.65*Math.sin(a)],.018,GOLDL);
  }
  ring(.67,.025,2.54,GOLD);
  cyl(.055,.11,.3,GOLDL,0,2.49,0,8);
  cyl(.022,.09,.3,GOLDL,0,2.78,0,8);
  const spire=add(new THREE.Mesh(new THREE.ConeGeometry(.09,.9,8),mat(GOLDL,{metalness:.55,roughness:.3})));
  spire.position.set(0,3.38,0);
  /* 三道上升的細弧線，表達共同參與、持續向上的意象 */
  for(let j=0;j<3;j++){
    const pts=[];for(let k=0;k<=18;k++){const u=k/18,a=j*Math.PI*2/3+u*1.1,r=.25+u*.34;pts.push(new THREE.Vector3(Math.cos(a)*r,1.58+u*.8,Math.sin(a)*r))}
    const m=add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.012,5,false),mat(j===1?GOLD:GOLDL,{metalness:.45,roughness:.36})));
    m.castShadow=false;
  }
  plaque();
  /* 矮座椅與植栽留出環繞雕塑的步行空間 */
  bench(-1.65,1.72,.18);bench(1.65,1.72,-.18);
  tree(-2.7,-.35,.52);tree(2.7,-.35,.52);
  for(const x of [-2.45,2.45]) bush(x,1.1,.46,[GREEN,'#92bc7d']);
  lamp(-2.75,1.45);lamp(2.75,1.45);
}
const levels=[['plaza','市民廣場 Lv1 自由廣場',plazaModel,'whole']];
export const PLAZA_LV=levels;
export const PLAZA_TOP=[0,4.15];
