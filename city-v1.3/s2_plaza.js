/* Winston City：市民廣場｜行星軌道雕塑
   依照手繪概念：尖形石座、中央原子軌道、上方獨立行星。
   行星間不設連桿；各行星自帶方向不同的環。 */
import * as THREE from 'three';
import { ROOT, add, rbox, mat, tree, bench, hexPad } from './lib.js';

const IVORY='#e9e6de', STONE='#d9d8d1', DARK='#535d62', GREEN='#83ae75';
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function sphere(r,c,x,y,z,material){const m=add(new THREE.Mesh(new THREE.SphereGeometry(r,16,12),material||mat(c,{roughness:.42})));m.position.set(x,y,z);return m;}
function orbit(radius,tube,center,normal,material){const m=add(new THREE.Mesh(new THREE.TorusGeometry(radius,tube,8,48),material));m.position.copy(center);m.quaternion.setFromUnitVectors(V(0,0,1),normal.clone().normalize());return m;}
function ringedPlanet(x,y,z,r,angle,shade=IVORY){
  const center=V(x,y,z), ball=mat(shade,{roughness:.48}), metal=mat('#45413a',{roughness:.48,metalness:.32});
  sphere(r,shade,x,y,z,ball);
  /* 每顆行星環的軸向不同；第二顆採較陡角度 */
  const n=V(Math.cos(angle)*.78,Math.sin(angle)*.78,.48);
  orbit(r*1.55,r*.075,center,n,metal);
}
function sculpture(){
  const stone=mat(IVORY,{roughness:.84});
  const pedestal=add(new THREE.Mesh(new THREE.CylinderGeometry(.15,.78,1.72,3,1),stone));
  pedestal.rotation.y=Math.PI/6;pedestal.position.set(0,.95,-.1);pedestal.castShadow=true;pedestal.receiveShadow=true;
  const core=V(0,2.34,-.1), orbitMat=mat('#49463f',{roughness:.55,metalness:.25});
  /* 三條清楚分開的中央軌道，不額外連接行星 */
  orbit(.68,.018,core,V(0,1,.15),orbitMat);
  orbit(.68,.018,core,V(.82,.22,.42),orbitMat);
  orbit(.68,.018,core,V(-.68,.48,.38),orbitMat);
  sphere(.23,IVORY,core.x,core.y,core.z,mat(IVORY,{roughness:.38}));
  for(const [x,y,z] of [[-.56,2.55,-.1],[.55,2.28,-.1],[-.02,1.68,-.1]]) sphere(.075,DARK,x,y,z,mat(DARK,{roughness:.42,metalness:.15}));
  /* 斜向上三顆獨立小行星，彼此沒有連線 */
  ringedPlanet(-1.18,4.02,-.1,.13,-.18);
  ringedPlanet(-.78,3.38,-.1,.17,-.72);
  ringedPlanet(-.18,2.78,-.1,.22,-.28);
  /* 右上較大的行星，環接近水平 */
  ringedPlanet(1.02,3.02,-.1,.34,0);
  return pedestal;
}
export function plazaModel(){
  hexPad('#e5e4de',.42,.09,0);
  const path=add(new THREE.Mesh(new THREE.BoxGeometry(.42,.018,2.35),mat('#cfcec8',{roughness:.92})));
  path.position.set(0,.103,1.62);path.castShadow=false;
  sculpture();
  bench(-1.8,1.45);bench(1.8,1.45);
  tree(-2.75,-1.1,.48,GREEN);tree(2.75,-1.1,.48,GREEN);
}
export const PLAZA_LV=[['plaza','市民廣場 Lv1 行星軌道雕塑',plazaModel,'whole']];
export const PLAZA_TOP=[0,4.18];
