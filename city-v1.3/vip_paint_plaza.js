/* 畫市民廣場：畫架、畫布、彩色鉛筆和畫的內容（家長 12-18）。
   程式和原本動作庫的 plaza-paint/actions.js 一樣（動作庫 12-19 已刪，以這份為準）（畫架打直、彩色鉛筆畫廣場尖塔），只把建立物件的小工具換成遊戲用的。 */
import * as THREE from 'three';
import { oilPlan, plazaTop } from './paint_styles.js?v=g2';
const {sin,cos,PI}=Math, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const sphere=new THREE.SphereGeometry(1,16,12), mats=new Map();
function mat(c){ if(!mats.has(c)) mats.set(c,new THREE.MeshStandardMaterial({color:c})); return mats.get(c); }
function group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; }
function mesh(p,c,geo,x,y,z){ const o=new THREE.Mesh(geo,mat(c)); o.position.set(x,y,z); p.add(o); return o; }
const box=(p,c,x,y,z,w,h,d)=>mesh(p,c,new THREE.BoxGeometry(w,h,d),x,y,z);
const cyl=(p,c,x,y,z,r,h)=>mesh(p,c,new THREE.CylinderGeometry(r,r,h,16),x,y,z);
const oval=(p,c,x,y,z,a,b=a,d=a)=>{ const o=mesh(p,c,sphere,x,y,z); o.scale.set(a,b,d); return o; };
const bar=(g,c,a,b,r)=>{ const d=b.clone().sub(a),o=cyl(g,c,0,0,0,r,d.length()); o.position.copy(a).lerp(b,.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); return o; };
const V=(...p)=>new THREE.Vector3(...p), wood=0xad653b, gold=0xffc24a;
function canvas(w,h){ const el=document.createElement('canvas'); el.width=w; el.height=h; return el.getContext('2d'); }
function printOn(o,c){ const map=new THREE.CanvasTexture(c.canvas); map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=4; o.material=o.material.clone(); o.material.map=map; return map; }

export function makePlazaEasel(parent){
const art=group(parent);
const stand=group(art,0,0,-.09),brush=group(art)
for(let d of [-1,1])bar(stand,wood,V(d*.12,0,0),V(d*.03,.6,0),.011)
bar(stand,wood,V(0,0,-.18),V(0,.53,0),.012)
box(stand,wood,0,.347,0,.283,.38,.026)
const surface=box(stand,0xffffff,0,.347,.016,.26,.354,.009)
box(stand,0xe59e51,0,.152,.018,.31,.022,.05)
box(stand,gold,0,.532,.026,.066,.025,.012)
/* 12-23 家長：畫風改油畫（A2 長長柔柔），一筆一筆畫出來，不洗筆。畫法在 paint_styles.js */
const sky=canvas(660,900), skyMap=printOn(surface,sky); let plan=null, done=[0,0,0,0,0,0], top=-1;
function blank(){ sky.fillStyle='#fffaf0'; sky.fillRect(0,0,660,900); }
/* q：0～6 照順序畫六個部分，6～7 畫尖塔上的行星雕塑 */
function paint(q){ plan??=oilPlan('soft'); let ch=false;
 for(let i=0;i<6;i++){ const L=plan.parts[i], n=Math.floor(L.length*Math.max(0,Math.min(1,q-i))); while(done[i]<n){ plan.draw(sky,L[done[i]++]); ch=true; } }
 const f=Math.max(0,Math.min(1,q-6)); if(f>0&&(f-top>.03||f===1&&top<1)){ plazaTop(sky,f); top=f; ch=true; }
 if(ch) skyMap.needsUpdate=true; }
const {brush2,towel}=paintTools(art,brush);
art.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; });
return {art,stand,brush,brush2,towel,surface,paint,reset(){ done=[0,0,0,0,0,0]; top=-1; blank(); skyMap.needsUpdate=true; }};
}
/* 油畫筆兩枝（一般、最細）和小毛巾 */
function paintTools(art,brush){ const mk=(g,w,c,tip)=>{ g.clear(); cyl(g,c,0,.016,0,.0052*w,.092); cyl(g,0xd9dde2,0,.071,0,.0062*w,.020); oval(g,0xe9d9bd,0,.090,0,.0074*w,.014,.0045*w); oval(g,tip,0,.101,0,.0062*w,.011,.0040*w); return g; };
 mk(brush,1.15,0xb5652f,0x7fb2dd); brush.tip=brush.children.at(-1); brush.tip.material=brush.tip.material.clone(); const b2=mk(group(art),.62,0x2f6f73,0xd9a14a);
 const towel=group(art); box(towel,0xf7f0e2,0,0,0,.050,.052,.007); box(towel,0xe79aa6,0,-.017,.0005,.0504,.007,.0074); box(towel,0xf7f0e2,0,.026,-.011,.050,.006,.024); return {brush2:b2,towel}; }
