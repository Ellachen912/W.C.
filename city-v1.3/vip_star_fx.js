/* 變身碎片 starBurst：聖誕老公公變身、打開禮物時四種顏色的小碎片（只有那個動作用）。
   臉旁邊的黃色小星星（黃色星光）在 vip_emotion.js，代號 star。 */
import * as THREE from 'three';
const PI=Math.PI, sm=(a,b,t)=>{ const x=Math.max(0,Math.min(1,(t-a)/(b-a))); return x*x*(3-2*x); };
export const COLORS=[0xffe27a,0xffffff,0xff9f6b,0xaee3ff];
export const BODY={v:.42,g:.35,life:1.1}, SMALL={v:.24,g:.1,life:1.1,up:.1};   // 圍著整個人／從小東西（禮物盒）跳出來
export function puff(parent,n,make){ const g=new THREE.Group(); parent.add(g); const V=(x,y,z)=>new THREE.Vector3(x,y,z), L=Array.from({length:n},(_,i)=>{ const h=n=>{ const x=Math.sin(i*127.1+n*311.7)*43758.5453; return x-Math.floor(x); }; const o=make(g,i), a=h(1)*2*PI, u=h(2)*2-1, r=Math.sqrt(1-u*u); o.dir=V(r*Math.cos(a),u,r*Math.sin(a)); o.k=.3+.7*h(3); o.s0=o.scale.clone(); return o; }); g.visible=false;
  g.at=(age,pos,{v=.3,g:grav=.5,life=1,up=0,size=1,drag=0,sway=0,floor=.004}={})=>{ g.visible=age>0&&age<life; if(!g.visible) return; const e=drag?(1-Math.exp(-drag*age))/drag:age; L.forEach((o,i)=>{ o.position.set(pos.x+o.dir.x*v*o.k*e+sway*Math.sin(age*2.1+i),Math.max(floor,pos.y+(o.dir.y*v*o.k+up)*e-(drag?grav*age:.5*grav*age*age)),pos.z+o.dir.z*v*o.k*e+sway*Math.cos(age*1.7+i*2)); const z=size*sm(0,.08,age)*(1-sm(life*.72,life,age)); o.scale.copy(o.s0).multiplyScalar(Math.max(1e-4,z)); o.rotation.y=age*2+i; }); };
  g.items=L; return g; }
const geo=new THREE.OctahedronGeometry(1,0), mats=COLORS.map(c=>new THREE.MeshBasicMaterial({color:c}));
export function starBurst(parent,n=20,size=.009){ const g=puff(parent,n,(p,i)=>{ const o=new THREE.Mesh(geo,mats[i%4]); o.scale.set(size,size*1.35,size*.6); o.castShadow=false; o.userData.noMerge=o.userData.keep=1; o.raycast=()=>{}; p.add(o); return o; }); g.name='變身星光'; return g; }

