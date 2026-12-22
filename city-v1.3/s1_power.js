/* Winston City 1 發電廠：家長 2026-11-11 12:41 改成 3 級。
   新 Lv1＝舊 Lv2（兩根煙囪、屋頂太陽能板、控制室）；新 Lv2＝舊 Lv4（冷卻塔、風車、儲能電池、海上風機）；新 Lv3＝舊 Lv5（木星觀景塔、浮動太陽能板、海浪發電、能源教室）。
   煙囪、電塔、變電場、風車、電池、海上的東西在 stage1.js 的 power(lv,hall)；主廠房、控制室、能源教室是這裡的 12-22 新版。
   12-22 家長：上一版改得不明顯 → 主廠房改成鋸齒屋頂（斜面鋪太陽能板、直面是玻璃）、正面大玻璃看得到兩台會轉的黃色發電機、
   前面高高的閃電塔；控制室改成圓形玻璃塔；能源教室改成圓玻璃亭；加草地、步道、花籬。門和居民走的路位置不變。 */
import * as THREE from 'three';
import { power2, power4, power5, win, door, bolt, rotors, POWER } from './stage1.js';
import { ROOT, add, rbox, cyl, sphere, mat, glassMat, wallMat, lamp } from './lib.js';
import { corners, lintel, hood, plinth } from './trim_kit.js?v=1222';
import { bed, flowerHedge } from './flowers.js?v=1222f';
import { pavilion, meadow, walk, ringRail, CLEAR } from './plant_kit.js?v=1222f';
const Y=POWER.main, G=POWER.roof, W='#fbfaf6', D='#8f8a7d';
function turbineSet(x,z){                // 發電機：黃色圓筒＋會轉的葉輪
  rbox(.44,.12,.5,'#6d7482',x,.2,z,.006); const b=add(new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.42,22),mat(Y,{roughness:.35}))); b.rotation.x=Math.PI/2; b.position.set(x,.5,z-.04);
  for(const o of [-.14,.06]){ const r=add(new THREE.Mesh(new THREE.TorusGeometry(.192,.018,6,24),mat('#ffffff'))); r.position.set(x,.5,z-.04+o); }
  const f=new THREE.Group(); f.position.set(x,.5,z+.19); ROOT.add(f); rotors.push(f); const d=add(new THREE.Mesh(new THREE.CircleGeometry(.165,24),mat('#3f4653')),f); void d; for(let k=0;k<6;k++){ const a=new THREE.Group(); a.rotation.z=k*Math.PI/3; f.add(a); rbox(.05,.14,.012,'#f7f7f4',.012,.02,.012,.004,a); } sphere(.04,Y,0,0,.02,{},f); }
function main(lv){ const cx=-.45, cz=-.55, w=2.4, d=1.6, H=1.25, zf=cz+d/2, T=.16+H;
  rbox(w+.18,.16,d+.18,'#cfcabd',cx,0,cz,.03); 
  // 牆：後面、兩側實牆；正面左邊鐵捲門、右邊大玻璃（所以正面的牆分三塊）
  const WM=wallMat(POWER.wall,w,H); rbox(w,H,.08,WM,cx,.16,cz-d/2+.04,.006); for(const s of [-1,1]) rbox(.08,H,d-.02,WM,cx+s*(w/2-.04),.16,cz,.006);
  rbox(1.4,H,.08,WM,-.95,.16,zf-.04,.006); rbox(1.02,.2,.08,WM,.24,.16+H-.2,zf-.04,.006); rbox(1.02,.14,.08,'#8f8a7d',.24,.16,zf-.04,.006); rbox(w-.1,.03,d-.1,'#d9d4c8',cx,.16,cz,.005); rbox(w-.1,.03,d-.1,'#cfcabd',cx,T-.03,cz,.005);
  { const g=rbox(.98,H-.34,.03,glassMat,.24,.3,zf-.03,.005); g.material=CLEAR('#cfeefa',.3); g.castShadow=false; for(const x of [-.24,.24,.73]) rbox(.045,H-.32,.09,W,x,.29,zf-.02,.008); for(const y of [.29,.86,1.2]) rbox(1.02,.035,.09,W,.24,y,zf-.02,.006); }
  turbineSet(0,-.12); turbineSet(.48,-.12); rbox(.95,.02,.05,mat('#fff3c4',{emissive:new THREE.Color('#ffd98a'),emissiveIntensity:.8}),.24,1.33,-.05,.004);
  rbox(w+.05,.1,d+.05,D,cx,.16,cz,.006); corners(cx,cz,w,d,.16,H,'#f7f4ec',.13);
  // 鐵捲門（黃黑警示邊）
  rbox(.76,.8,.05,'#b9bcc6',-1.17,.16,zf+.005,.006); for(let i=1;i<7;i++) rbox(.74,.018,.02,'#9fa3b0',-1.17,.16+i*.11,zf+.035,.004); for(const s of [-1,1]) for(let i=0;i<6;i++) rbox(.06,.135,.03,i%2?'#4a4f5a':Y,-1.17+s*.4,.16+i*.135,zf+.015,.004); rbox(.9,.09,.16,Y,-1.17,.97,zf+.05,.006);
  rbox(w+.16,.11,d+.16,Y,cx,T,cz,.02); rbox(w+.2,.04,d+.2,W,cx,T+.11,cz,.006);
  for(const x of [-1.25,-.45,.35]){ win(x,.5,cz-d/2-.01,.36,.46,Math.PI); lintel(x,1.0,cz-d/2-.01,.36,W,Math.PI); } for(const s of [-1,1]) win(cx+s*(w/2+.01),.5,cz-.2,.4,.46,s*Math.PI/2);
  // 鋸齒屋頂三道：斜面朝前鋪太陽能板，直面朝後是玻璃
  const R0=T+.15, n=3, td=d/n, th=.42;
  for(let i=0;i<n;i++){ const z1=cz+d/2-i*td, z0=z1-td, sh=new THREE.Shape(); sh.moveTo(0,0); sh.lineTo(td,0); sh.lineTo(td,th); sh.closePath(); const e=new THREE.ExtrudeGeometry(sh,{depth:w,bevelEnabled:false}); e.rotateY(Math.PI/2); const m=add(new THREE.Mesh(e,mat('#eceae3'))); m.position.set(cx-w/2,R0,z1);
    const a=Math.atan2(th,td), L=Math.hypot(th,td), g=new THREE.Group(); g.position.set(cx,R0+th/2,(z0+z1)/2); g.rotation.x=a; ROOT.add(g); rbox(w+.06,.035,L+.05,G,0,0,0,.006,g);
    for(let k=0;k<5;k++){ rbox(.42,.022,L-.1,mat('#2f4f8f',{roughness:.22,metalness:.35}),-.94+k*.47,.034,0,.004,g); for(const q of [-.1,.1]) rbox(.42,.006,.012,'#b9cbee',-.94+k*.47,.055,q,.002,g); rbox(.012,.006,L-.1,'#b9cbee',-.94+k*.47,.055,0,.002,g); }
    rbox(w-.1,th-.12,.02,glassMat,cx,R0+.05,z0-.008,.004); for(let k=0;k<=6;k++) rbox(.035,th-.06,.03,W,cx-w/2+.06+k*(w-.12)/6,R0+.02,z0-.012,.004); rbox(w+.08,.05,.07,Y,cx,R0+th-.02,z0,.006); }
  // 正面閃電塔：比屋頂高，黃色大閃電（Lv2 起發光）
  { const x=-.47, z=zf, h=lv>=4?2.75:2.45; rbox(.5,h,.3,wallMat('#f7f4ec',.5,h),x,.16,z+.06,.03); rbox(.54,.12,.34,D,x,.16,z+.06,.006); for(const s of [-1,1]) rbox(.05,h,.32,Y,x+s*.25,.16,z+.06,.006); rbox(.6,.09,.4,Y,x,.16+h,z+.06,.02); rbox(.4,.08,.24,G,x,.25+h,z+.06,.006);
    const b=add(new THREE.Mesh(bolt(1.35),mat(Y,lv>=4?{emissive:0xffc21a,emissiveIntensity:.6,roughness:.4}:{metalness:.2,roughness:.4}))); b.position.set(x,.16+h*.63,z+.225); const o=add(new THREE.Mesh(bolt(1.62),mat('#5a6070'))); o.position.set(x-.005,.16+h*.63,z+.19); o.scale.z=.6; }
  if(lv>=2) control(lv); ground(lv); return T; }
/* 圓形控制室：白色圓樓、一圈玻璃、黃色圓盤屋頂、天線 */
function control(lv){ const x=-1.5, z=.93, r=.46; cyl(r+.08,r+.1,.16,'#cfcabd',x,0,z,32); cyl(r,r,.62,wallMat(POWER.wall,2,1),x,.16,z,32); cyl(r+.015,r+.015,.1,D,x,.16,z,32); cyl(r+.06,r+.02,.07,Y,x,.78,z,32); cyl(r-.02,r-.02,.36,mat('#9fd6ea',{roughness:.12,transparent:true,opacity:.72}),x,.85,z,32); for(let k=0;k<12;k++){ const a=k/12*Math.PI*2+.13; cyl(.018,.018,.36,W,x+Math.cos(a)*r,.85,z+Math.sin(a)*r,6); }
  cyl(r+.16,r+.08,.07,W,x,1.21,z,36); cyl(r+.18,r+.18,.05,Y,x,1.28,z,36); cyl(r-.1,r+.02,.06,G,x,1.33,z,32); cyl(.015,.015,.42,'#8d93a3',x,1.38,z,6); sphere(.04,'#ff6b6b',x,1.82,z,{emissive:0xff4040,emissiveIntensity:.5}); const q=add(new THREE.Mesh(new THREE.SphereGeometry(.13,18,8,0,Math.PI*2,0,1.2),mat('#ffffff',{side:THREE.DoubleSide}))); q.rotation.x=2.2; q.position.set(x+.2,1.52,z-.02); cyl(.012,.012,.1,'#8d93a3',x+.2,1.38,z,6);
  const a=-.53, dx=x+Math.sin(a)*r, dz=z+Math.cos(a)*r; door(dx,.16,dz,.28,.5,G,a*.6); hood(dx,.7,dz,.3,Y,a*.6,null,.2); win(x+.2,.36,z+r-.03,.22,.26,.42); }
function ground(lv){ const b=bed(5); meadow([[-3.1,-.9],[-2.0,-1.3],[-1.95,.4],[-2.15,1.4],[-2.5,2.0],[-3.0,.9]]); meadow([[-1.35,1.75],[-.95,1.45],[-.95,.55],[.45,.5],[.5,1.25],[-.35,1.3],[-.75,1.75]]);
  walk([[-1.7,3.1],[-1.7,2.2],[-1.74,1.42]],.36,'#f3eeda','#dcc36a'); walk([[1.6,3.15],[1.6,1.85]],.5,'#f3eeda','#dcc36a'); flowerHedge(b,-.92,.5,.38,.5,['#ffd166','#ffffff']); flowerHedge(b,2.2,-.9,2.2,-.55,['#ffd166','#ffffff']); b.done(); }
function classroom(x,z){ const y=pavilion(x,z,.54,Y,'能源教室','#fbfaf6','#4a4335'); for(let k=0;k<6;k++){ const g=new THREE.Group(); g.position.set(x,y+.16,z); g.rotation.y=k*Math.PI/3; ROOT.add(g); const p=rbox(.15,.018,.26,mat('#2f4f8f',{roughness:.25,metalness:.3}),0,.03,.2,.004,g); p.rotation.x=-.3; } cyl(.02,.03,.2,'#8d93a3',x,y,z,8); sphere(.07,'#ffd84a',x,y+.2,z,{emissive:0xffc21a,emissiveIntensity:.5});   /* 屋頂上一朵太陽能花 */
  for(const [dx,c] of [[-.25,'#5bc46a'],[.05,'#3d9ad1'],[.28,'#f2c230']]) rbox(.16,.22,.12,c,x+dx,.12,z+.1,.02); }
/* 12-22 家長「全部改」：能源教室像白盒子 → 加橘黃收邊屋頂、轉角柱、字牌；主廠房和控制室補背面窗、轉角壁柱、深色牆腳（只加零件，原本的不動） */
function trims(){ const W='#fbfaf6', D='#8f8a7d';
  plinth(-.45,-.55,2.4,1.6,.16,D,.1); corners(-.45,-.55,2.4,1.6,.16,1.2,'#f1eee6',.12);
  for(const x of [-1.2,-.45,.3]){ win(x,.5,-1.36,.34,.38,Math.PI); lintel(x,.92,-1.36,.34,W,Math.PI); } for(const x of [.1,.55]) lintel(x,.92,.26,.34,W);
  plinth(-1.5,.95,1.0,.75,.16,D,.08); corners(-1.5,.95,1.0,.75,.16,.7,'#f1eee6',.09); hood(-1.75,.7,1.33,.28,POWER.main,0,null,.18); }
const HALL={main,classroom}, V1=fn=>()=>{ fn(); trims(); };   // 12-22 家長：Lv1、Lv2 用第一版（原本的廠房＋收邊），Lv3 才換新版，升級才有新鮮感
export const POWER_MAP=[0,2,4,5];          // 新等級 → 舊 power(lv)
export const POWER_LV=[['power','發電廠 Lv1',V1(power2),'whole'],['power2','發電廠 Lv2',V1(power4),'whole'],['power3','發電廠 Lv3',()=>power5(HALL),'whole']];
