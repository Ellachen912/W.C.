/* 畫市民廣場：畫架、畫布、彩色鉛筆和畫的內容（家長 12-18）。
   程式和原本動作庫的 plaza-paint/actions.js 一樣（動作庫 12-19 已刪，以這份為準）（畫架打直、彩色鉛筆畫廣場尖塔），只把建立物件的小工具換成遊戲用的。 */
import * as THREE from 'three';
import { oilPlan, plazaTop } from './paint_styles.js?v=nb1224c';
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
const sky=canvas(660,900), skyMap=printOn(surface,sky); let sent=0; let plan=null, done=[0,0,0,0,0,0], top=-1;
function blank(){ sky.fillStyle='#fffaf0'; sky.fillRect(0,0,660,900); }
/* q：0～6 照順序畫六個部分，6～7 畫尖塔上的行星雕塑 */
function paint(q){ plan??=oilPlan('soft'); let ch=false;
 for(let i=0;i<6;i++){ const L=plan.parts[i], n=Math.floor(L.length*Math.max(0,Math.min(1,q-i))); while(done[i]<n){ plan.draw(sky,L[done[i]++]); ch=true; } }
 const f=Math.max(0,Math.min(1,q-6)); if(f>0&&(f-top>.03||f===1&&top<1)){ plazaTop(sky,f); top=f; ch=true; }
 /* 12-24 每一格都把整張畫送進顯示卡會卡 → 一秒最多送 15 次 */
 dirty||=ch; const now=performance.now(); if(dirty&&(now-sent>66||done.every((n,i)=>n===plan.parts[i].length))){ skyMap.needsUpdate=true; sent=now; dirty=false; } }
let dirty=false; sky.__soft=1;   // 一圈一圈露出來時，雕塑後面的淡光不要越疊越白
/* 12-24 14:48 家長選 1 號：沒有光圈（原本像燈泡），只有五顆行星自己的顏色變明亮，慢慢亮、慢慢暗。另外一層透明的畫，貼在畫布前面一點點 */
const LW=660, LH=330, lc=canvas(LW,LH), lmap=new THREE.CanvasTexture(lc.canvas); lmap.colorSpace=THREE.SRGBColorSpace; lmap.anisotropy=4; let lit=false;
const glow=new THREE.Mesh(new THREE.PlaneGeometry(.26,.354*LH/900),new THREE.MeshBasicMaterial({map:lmap,transparent:true,opacity:0,depthWrite:false})); glow.position.set(0,.347+.177-.177*LH/900,.0215); glow.visible=false; glow.renderOrder=3; stand.add(glow);
function light(){ lc.clearRect(0,0,LW,LH); for(const [x,y,r,c] of [[238,216,22,'#2f9dff'],[330,172,27,'#ffac2e'],[418,108,19,'#ffa01f'],[424,268,26,'#ff5a1c'],[540,146,11,'#22d3e6']]){ lc.save(); lc.beginPath(); lc.arc(x,y,r,0,7); lc.clip(); lc.drawImage(sky.canvas,0,0); lc.globalCompositeOperation='screen'; lc.globalAlpha=.62; const g=lc.createRadialGradient(x-r*.3,y-r*.35,1,x,y,r*1.1); g.addColorStop(0,'#ffe9b0'); g.addColorStop(.3,c); g.addColorStop(1,c+'66'); lc.fillStyle=g; lc.fillRect(x-r,y-r,2*r,2*r); lc.restore(); } lmap.needsUpdate=true; }
function shine(k){ glow.visible=k>.01; glow.material.opacity=k; if(k>.01&&!lit){ light(); lit=true; } if(k<=0) lit=false; }
const {brush2,towel}=paintTools(art,brush);
art.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; });
return {art,stand,brush,brush2,towel,surface,paint,shine,reset(){ done=[0,0,0,0,0,0]; top=-1; blank(); skyMap.needsUpdate=true; }};
}
/* 油畫筆兩枝（一般、最細）和小毛巾 */
function paintTools(art,brush){ const mk=(g,w,c,tip)=>{ g.clear(); cyl(g,c,0,.016,0,.0052*w,.092); cyl(g,0xd9dde2,0,.071,0,.0062*w,.020); oval(g,0xe9d9bd,0,.090,0,.0074*w,.014,.0045*w); oval(g,tip,0,.101,0,.0062*w,.011,.0040*w); return g; };
 mk(brush,1.15,0xb5652f,0x7fb2dd); brush.tip=brush.children.at(-1); brush.tip.material=brush.tip.material.clone(); const b2=mk(group(art),.62,0x2f6f73,0xd9a14a);
 const towel=group(art); box(towel,0xf7f0e2,0,0,0,.050,.052,.007); box(towel,0xe79aa6,0,-.017,.0005,.0504,.007,.0074); box(towel,0xf7f0e2,0,.026,-.011,.050,.006,.024); return {brush2:b2,towel}; }
