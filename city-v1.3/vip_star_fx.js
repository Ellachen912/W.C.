/* 變身碎片 starBurst：聖誕老公公變身、打開禮物時四種顏色的小碎片（只有那個動作用）。
   黃色星光 goldStars：12-23 06:46 家長要獨立出來的是這個——市長扮聖誕老公公時身邊那種金黃色、會發光的星光（和 vip_mayor.js 腳邊的小星光同一種樣子）。
   從腳邊慢慢飄上來、一閃一閃，圍著整個人。市長、Avery 都能用：out.reaction('gold', 開始後幾秒)，一次 3 秒。 */
import * as THREE from 'three';
const PI=Math.PI, sm=(a,b,t)=>{ const x=Math.max(0,Math.min(1,(t-a)/(b-a))); return x*x*(3-2*x); };
export const COLORS=[0xffe27a,0xffffff,0xff9f6b,0xaee3ff];
export const BODY={v:.42,g:.35,life:1.1}, SMALL={v:.24,g:.1,life:1.1,up:.1};   // 圍著整個人／從小東西（禮物盒）跳出來
export function puff(parent,n,make){ const g=new THREE.Group(); parent.add(g); const V=(x,y,z)=>new THREE.Vector3(x,y,z), L=Array.from({length:n},(_,i)=>{ const h=n=>{ const x=Math.sin(i*127.1+n*311.7)*43758.5453; return x-Math.floor(x); }; const o=make(g,i), a=h(1)*2*PI, u=h(2)*2-1, r=Math.sqrt(1-u*u); o.dir=V(r*Math.cos(a),u,r*Math.sin(a)); o.k=.3+.7*h(3); o.s0=o.scale.clone(); return o; }); g.visible=false;
  g.at=(age,pos,{v=.3,g:grav=.5,life=1,up=0,size=1,drag=0,sway=0,floor=.004}={})=>{ g.visible=age>0&&age<life; if(!g.visible) return; const e=drag?(1-Math.exp(-drag*age))/drag:age; L.forEach((o,i)=>{ o.position.set(pos.x+o.dir.x*v*o.k*e+sway*Math.sin(age*2.1+i),Math.max(floor,pos.y+(o.dir.y*v*o.k+up)*e-(drag?grav*age:.5*grav*age*age)),pos.z+o.dir.z*v*o.k*e+sway*Math.cos(age*1.7+i*2)); const z=size*sm(0,.08,age)*(1-sm(life*.72,life,age)); o.scale.copy(o.s0).multiplyScalar(Math.max(1e-4,z)); o.rotation.y=age*2+i; }); };
  g.items=L; return g; }
const geo=new THREE.OctahedronGeometry(1,0), mats=COLORS.map(c=>new THREE.MeshBasicMaterial({color:c}));
export function starBurst(parent,n=20,size=.009){ const g=puff(parent,n,(p,i)=>{ const o=new THREE.Mesh(geo,mats[i%4]); o.scale.set(size,size*1.35,size*.6); o.castShadow=false; o.userData.noMerge=o.userData.keep=1; o.raycast=()=>{}; p.add(o); return o; }); g.name='變身星光'; return g; }

let goldMap=null; const goldTex=()=>{ if(goldMap) return goldMap; const c=document.createElement('canvas'), n=128; c.width=c.height=n; const g=c.getContext('2d'), gr=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2); gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.25,'rgba(255,236,150,.9)'); gr.addColorStop(1,'rgba(255,200,60,0)'); g.fillStyle=gr; g.fillRect(0,0,n,n); g.fillStyle='rgba(255,246,200,.95)'; for(const [w,h] of [[6,120],[120,6]]){ g.beginPath(); g.ellipse(n/2,n/2,w/2,h/2,0,0,7); g.fill(); } goldMap=new THREE.CanvasTexture(c); goldMap.colorSpace=THREE.SRGBColorSpace; return goldMap; };
export const GOLD=3.0;
/* 掛在頭上（頭的座標：地板約 -1.02），頭點頭、轉頭時不跟著歪 */
export function goldStars(head){ const g=new THREE.Group(); g.name='黃色星光'; head.add(g); const h=(i,n)=>{ const x=Math.sin(i*127.1+n*311.7)*43758.5453; return x-Math.floor(x); };
  const L=Array.from({length:22},(_,i)=>{ const o=new THREE.Sprite(new THREE.SpriteMaterial({map:goldTex(),transparent:true,depthWrite:false,toneMapped:false})); o.userData.keep=o.userData.noMerge=1; o.raycast=()=>{}; g.add(o); return o; }); g.visible=false;
  return u=>{ g.visible=u>0&&u<GOLD; if(!g.visible) return; g.quaternion.copy(head.quaternion).invert(); L.forEach((o,i)=>{ const t0=i*.068, life=1.45, k=(u-t0)/life; o.visible=k>0&&k<1; if(!o.visible) return; const a=i*2.4, r=.32+.20*h(i,1); o.position.set(Math.cos(a)*r,-.98+.10*h(i,2)+k*(Math.sin(a)>.1?.48:.85+.55*h(i,3)),Math.sin(a)*r); const f=Math.sin(PI*k); o.scale.setScalar((.115+.075*h(i,5))*(.4+.6*f)*(1+.25*Math.sin(u*9+i*3))); o.material.opacity=f; }); }; }
