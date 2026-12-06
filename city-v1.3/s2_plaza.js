/* Winston City：市民廣場｜自由之光
   全新構想：一體成形的雙片石牆，中央負形留出上收的光隙。
   取石材層次與清水混凝土幾何的精神，不複製特定建築。
   格子中心為原點，主入口朝 +z，構件控制在單格六角範圍內。 */
import * as THREE from 'three';
import { ROOT, add, rbox, mat, tree, bench, hexPad } from './lib.js';

const STONE='#e7e6df', JOINT='#c9c9c2', GREEN='#83ae75';
function makeBlade(){
  const s=new THREE.Shape();
  s.moveTo(-.58,0);s.lineTo(-.78,1.72);s.lineTo(-.10,4);s.lineTo(-.015,4);
  s.lineTo(-.11,1.72);s.lineTo(-.02,.18);s.closePath();
  return new THREE.ExtrudeGeometry(s,{depth:.18,bevelEnabled:false,steps:1});
}
function monument(){
  const stone=mat(STONE,{roughness:.88,side:THREE.DoubleSide});
  const body=new THREE.Group();body.position.set(0,.26,-.08);ROOT.add(body);
  const geo=makeBlade();
  const left=add(new THREE.Mesh(geo,stone),body);
  const right=add(new THREE.Mesh(geo,stone),body);right.scale.x=-1;
  /* 淺刻水平石材層縫，沿著兩片牆的輪廓收窄 */
  const joint=mat(JOINT,{roughness:1});
  for(const y of [.55,1.1,1.65,2.2,2.75,3.3,3.75]){
    let outer,inner;
    if(y<=1.72){outer=.58+.20*y/1.72;inner=.02+.09*y/1.72;}
    else{outer=.78-.68*(y-1.72)/2.28;inner=.11-.095*(y-1.72)/2.28;}
    const w=outer-inner;
    for(const side of [-1,1]){
      const seam=add(new THREE.Mesh(new THREE.BoxGeometry(w,.012,.008),joint),body);
      seam.position.set(side*(inner+w/2),y,.185);
    }
  }
  /* 低矮石座直接托住雙片牆；淺水池貼地包住石座 */
  const plinth=rbox(1.46,.18,1.3,STONE,0,.09,-.08,.015);
  const waterMat=mat('#91a9ab',{roughness:.2,metalness:.06});
  const basin=add(new THREE.Mesh(new THREE.BoxGeometry(2.4,.035,2.55),waterMat));
  basin.position.set(0,.115,-.08);
  return {left,right,plinth,basin};
}
function plaque(){
  const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');
  g.fillStyle='#596367';g.font='48px "PingFang TC","Noto Sans TC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('自由・民主',256,48);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=2;
  const m=add(new THREE.Mesh(new THREE.PlaneGeometry(.52,.095),new THREE.MeshBasicMaterial({map:t,transparent:true})));
  m.position.set(0,.19,.59);
}
export function plazaModel(){
  hexPad('#e5e4de',.42,.09,0);
  /* 入口軸線：大尺寸淺色鋪石，直達反射水池 */
  const pathMat=mat('#cfcec8',{roughness:.92});
  const path=add(new THREE.Mesh(new THREE.BoxGeometry(.42,.018,2.35),pathMat));
  path.position.set(0,.103,1.62);path.castShadow=false;
  monument();plaque();
  /* 留白優先：兩側石椅、後方少量樹木，不圍住紀念物 */
  bench(-1.8,1.45);bench(1.8,1.45);
  tree(-2.75,-1.1,.48,GREEN);tree(2.75,-1.1,.48,GREEN);
}
export const PLAZA_LV=[['plaza','市民廣場 Lv1 自由之光',plazaModel,'whole']];
export const PLAZA_TOP=[0,4.28];
