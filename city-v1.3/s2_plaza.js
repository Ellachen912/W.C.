/* Winston City：市民廣場（住宅區，整格，一級）
   現代主義紀念盃：以少量幾何形體和乾淨直線呈現自由與民主；不加裝飾性構件。
   座標：格子中心為原點，正門朝 +z；構件控制在單格六角範圍內。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, mat, tree, bench, hexPad } from './lib.js';

const CONCRETE='#f0efea', EDGE='#d7d6d0', SHADE='#686d70', GREEN='#83ae75';
function monument(){
  const stone=mat(CONCRETE,{roughness:.88});
  const joint=mat('#d4d3cd',{roughness:1});
  const plinth=rbox(.92,.14,.92,EDGE,0,.09,-.12,.015);
  /* 四面收斂的直立柱身 */
  const shaft=add(new THREE.Mesh(new THREE.CylinderGeometry(.145,.34,1.92,4,1),stone));
  shaft.rotation.y=Math.PI/4;shaft.position.set(0,1.19,-.12);
  /* 淡灰細縫把柱身分成大型石板，無花紋、無裝飾 */
  const joints=new THREE.Group();joints.position.copy(shaft.position);joints.rotation.y=shaft.rotation.y;ROOT.add(joints);
  for(const t of [.25,.5,.75]){const y=-.96+1.92*t,r=.34+(.145-.34)*t;
    for(let f=0;f<4;f++){const seam=add(new THREE.Mesh(new THREE.BoxGeometry(r*1.38,.012,.008),joint),joints);seam.position.set(0,y,r*.707+.003);seam.rotation.y=f*Math.PI/2;}}
  /* 柱腳貼合底座，承重接地 */
  /* 極簡盃口：四面外張、薄口沿、內收至杯底 */
  const section=[[.12,0],[.15,.12],[.58,.49],[.61,.54],[.49,.54],[.45,.48],[.14,.16],[.12,0]].map(([r,y])=>new THREE.Vector2(r,y));
  const cup=add(new THREE.Mesh(new THREE.LatheGeometry(section,4),stone));
  cup.rotation.y=Math.PI/4;cup.position.set(0,2.15,-.12);
  /* 細長尖塔從杯心升起，構成單一清楚的垂直軸 */
  const neck=add(new THREE.Mesh(new THREE.CylinderGeometry(.055,.075,.22,4),stone));
  neck.rotation.y=Math.PI/4;neck.position.set(0,2.80,-.12);
  const point=add(new THREE.Mesh(new THREE.ConeGeometry(.075,1.15,4),stone));
  point.rotation.y=Math.PI/4;point.position.set(0,3.485,-.12);
  /* 杯前一塊低調銘牌 */
  rbox(.62,.13,.025,SHADE,0,.16,.36,.004);
  return {plinth,shaft,cup,neck,point};
}
function plaqueText(){
  const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');
  g.fillStyle='#686d70';g.font='48px "PingFang TC","Noto Sans TC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('自由・民主',256,48);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=2;
  const m=add(new THREE.Mesh(new THREE.PlaneGeometry(.52,.095),new THREE.MeshBasicMaterial({map:t,transparent:true})));
  m.position.set(0,.184,.375);
}
export function plazaModel(){
  hexPad('#e5e4de',.42,.09,0);
  /* 一條直線步道直接指向紀念盃 */
  const path=rbox(.16,.022,2.12,'#cecec7',0,.105,1.48,.004);
  path.castShadow=false;
  monument();plaqueText();
  /* 保留空曠中心；兩側只有簡潔座椅和少量綠意 */
  bench(-1.65,1.55,0);bench(1.65,1.55,0);
  tree(-2.75,-.7,.5);tree(2.75,-.7,.5,GREEN);
}
export const PLAZA_LV=[['plaza','市民廣場 Lv1 自由廣場',plazaModel,'whole']];
export const PLAZA_TOP=[0,4.08];
