/* 12-24 有鏡頭設計的動作（跨年倒數、升旗、大合照）：動作檔寫 shot(t,wide)，這裡把它變成鏡頭位置，遊戲和驗收頁共用。
   shot 回傳 {p:[x,y,z] 鏡頭, at:[x,y,z] 看哪裡} （舞台座標，+z＝正門）。擋在鏡頭和舞台中間的別棟建築先藏起來，演完放回來。 */
import * as THREE from 'three';
const P=new THREE.Vector3(), A=new THREE.Vector3(), hidden=new Set(); let cur=null, k=0;
export const shotOf=show=>show&&show.def.shot?show:null;
export function directorPose(show,camera){ const wide=camera.aspect>1, s=show.def.shot(show.t,wide,camera); show.S.updateWorldMatrix(true,false); P.set(...s.p); A.set(...s.at); show.S.localToWorld(P); show.S.localToWorld(A); return {p:P,at:A}; }
/* 自己演到哪、鏡頭就到哪；剛開始先慢慢飛過去 */
export function directorTick(show,dt,{camera,controls,groupOf,snap}){ if(cur!==show){ restore(); cur=show; k=snap?1:0; hide(show,groupOf); }
  const q=directorPose(show,camera); k=Math.min(1,k+dt*.55); const e=k>=1?1:1-Math.exp(-dt*(1.2+9*k)); controls.target.lerp(q.at,e); camera.position.lerp(q.p,e); }
/* 只藏「在舞台正前方、鏡頭會退到的地方」的建築 */
function hide(show,groupOf){ const o=show.S.localToWorld(new THREE.Vector3(0,0,0)), f=show.S.localToWorld(new THREE.Vector3(0,0,1)).sub(o).normalize(), far=(show.def.shotFar||6)+3.6, c=new THREE.Vector3();
  for(const id in groupOf){ const g=groupOf[id]; if(!g||g===show.lot||!g.visible) continue; g.getWorldPosition(c).sub(o); const z=c.dot(f), x=Math.hypot(c.x-f.x*z,c.z-f.z*z); if(z>1.2&&z<far&&x<5.2){ g.visible=false; hidden.add(g); } } }
export function restore(){ for(const g of hidden) g.visible=true; hidden.clear(); cur=null; }
