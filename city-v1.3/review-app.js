import './review.js?v=onlyAwards1';

import * as THREE from 'three';
import './light_cull.js?v=1';   /* 12-24 優化：投射燈照不到的地方不算 */
import { AIRPORT_LV, AIRPORT_TOP, airportTap, airportCamPull } from './s2_airport.js?v=campull1';
import { MALL_LV, MALL_TOP } from './s2_mall.js?v=fd5';
import { MUSIC_LV, MUSIC_TOP, unlockMusic, updateMusic, toggleMusic, muteHiddenMusic } from './s2_music.js?v=musicSign3';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createPrewarm } from './prewarm.js?v=1226';
import { guardTouches } from './touch_guard.js?v=1226';
import * as L from './lib.js';
import { AGRI_LV, AGRI_TOP } from './s2_agri.js?v=cityReview1';
import { BUILDINGS } from './buildings.js?v=fd5';
import { S, ZONES, GRID, SPLIT, PLOTS, TILE, TYPES, TEST_LAYOUT, EXTRA_TILES, SB, canPlace, occupied, shownName, legacyTempleHalf, artLv } from './data.js?v=m1211';
import { backHedge } from './half-lot-hedge.js';
import { initUI } from './ui.js?v=fashion1228';
import * as AMB from './ambient.js?v=sl1';
import { rotors, POWER_LV } from './s1_power_all.js?v=1222g';
import { WATER_LV, blinkers } from './s1_water.js?v=1222g';
import { SEWAGE_LV, sewBlink } from './s1_sewage.js?v=1222g';
import { TRASH_LV, trashBlink } from './s1_trash.js?v=clip1';
import { HOME_LV } from './s1_home.js?v=fd5';
import { GARDEN_LV, RANCH_LV } from './s1_farm.js?v=garden1230';
import { binLids, animBinLids } from './s1_trash.js?v=clip1';
import { addVisitBalloonStand } from './visit-balloon.js?v=cityReview1';
import { initLife } from './life.js?v=chat1220';
import { createActView, whereIs, closeUp, CLOSE, createCine } from './act_view.js?v=ray1';
import { initNewYear } from './newyear_event.js?v=fd5';
import { WALK_ADD } from './road-net.js?v=road1';   /* 12-22 單行道、人行道加寬 */
import { compactBakedVertices } from './exact-batches.js';
import { bakeLot, countMeshes } from './perf.js?v=batch1';
let FPSN=0,FPST=performance.now(),FPSBOX=null;
if(new URLSearchParams(location.search).get('fps')==='1'){ FPSBOX=document.createElement('div'); FPSBOX.style.cssText='position:fixed;left:8px;bottom:70px;z-index:99999;background:rgba(0,0,0,.65);color:#fff;font:600 13px/1.3 monospace;padding:4px 8px;border-radius:8px;pointer-events:none'; document.body.appendChild(FPSBOX); }
import { drawAquarium, disposeAquariums } from './s2_aquarium.js?v=n1210';
// Keep rendering museums placed before they were moved to the separate preview.
import { drawDinosaurMuseum } from './s2_dino.js';
import { buildZoo } from '../zoo-test/site.js?v=4';
import { buildDinosaurPair } from './dinosaur-park.js?v=exact1';
import { pendingLen, pendingFrom } from './s1_kit.js';   // 11-25：等模型載好再合併
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';   // 家長 11-25：把不會動的小零件合併，畫得更快
import { ASTRO_LV, ASTRO_TOP, astroTap } from './s2_astro.js?v=1223big';
import { PIER_LV, PIER_TOP, pierTap, pierCamPull } from './s2_pier.js?v=batch1';
import { STATION_LV, STATION_TOP, STN, buildRail, railDist, buildTrench } from './s2_station.js?v=1222a';
import { FIRE_LV, FIRE_TOP } from './s2_fire.js';
import { BOOKSTORE_LV, BOOKSTORE_TOP } from './s2_bookstore.js';
import { FIRE_HQ_LV, FIRE_HQ_TOP, heliTap, heliCamPull } from './s2_fire_hq.js';
import { POLICE_HQ_LV, POLICE_HQ_TOP } from './s2_police_hq.js';
import { ICE_LV, BURGER_LV, JP_LV, FOOD2_TOP } from './s2_food.js';
import { JAPANESE_LV, JAPANESE_TOP } from './s2_japanese.js?v=shop1214';
import { BUBBLETEA_LV, BUBBLETEA_TOP } from './s2_bubbletea.js?v=shop1214';
import { HOTPOT_LV, HOTPOT_TOP } from './s2_hotpot.js?v=bh1229live';
import { DONUT_LV, DONUT_TOP } from './s2_donut.js?v=fd5';
import { ICECREAM_LV, ICECREAM_TOP } from './s2_icecream.js?v=fd5';
import { BAKERY_LV, BAKERY_TOP } from './s2_bakery.js?v=shop1214';
import { SHOE_LV, SHOE_TOP, CLOTH_LV, CLOTH_TOP } from './s2_fashion.js?v=fashion1228';
import { FASTFOOD_LV, FASTFOOD_TOP } from './s2_fastfood.js?v=shoprear1';
import { TEA_LV, TEA_TOP } from './s2_farm2.js?v=farm1230';
import { ORCHARD_LV, ORCHARD_TOP } from './s2_orchard.js?v=farm1230';
import { BANK_LV, BANK_TOP } from './s2_civic.js?v=water1';
import { PLAZA_LV, PLAZA_TOP } from './s2_plaza.js?v=bed1225b';
import './festival_xmas.js?v=xm1223';
import { initSleighFlight } from './sleigh_fly.js?v=gpu1';
import './festival_cny.js?v=s19';
import { christmasLights } from './christmas_lights.js?v=19';
import { registerLot, markLot, tickNightGlow } from './night_glow.js?v=fashion1228';
import { activeFestival, forceFestival, festivalForced, FESTIVALS } from './festival.js?v=1ef';
import { ART_LV, ART_TOP } from './s2_art.js?v=jets3';   // 11-19 美術館改成現代風格
import { GYM_LV, GYM_TOP } from './s3_gym.js?v=1222i';   // 11-27 運動中心（2 格）
import { POLICE_LV, POLICE_TOP, TEMPLE_LV, TEMPLE_TOP, STATIONERY_LV, STATIONERY_TOP } from './s2_other.js?v=fd5';
import { LIBRARY_LV, CLINIC_LV, HOSPITAL_LV, BREAKFAST_LV, MARKET_LV, CONV_LV, PARK_LV } from './s1_more.js?v=fd5';

/* 11-25：車子等模型的貼圖檔放在 textures/（小寫），模型裡寫的是 Textures/（大寫）。電腦上沒差，網站伺服器分大小寫會找不到 → 統一改成小寫 */
THREE.DefaultLoadingManager.setURLModifier(u=>u.replace('/Textures/','/textures/'));
const canvas=document.getElementById('c');
let renderer;
try{ renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true}); }
catch(e){ document.getElementById('err').style.display='block'; throw e; }
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));   /* 家長 11-25 速度優化：iPad 原本用 2 倍畫素畫，改 1.5 倍（要畫的點少了快一半） */
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;   /* 11-25：影子不用每一格都重算：城市改變時馬上算，平常每 2 格算 1 次（走路的人、車子影子照樣跟著動） */
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.15;

const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0xd6f0fb,150,320);       // 遠方的海慢慢融進天空
const camera=new THREE.PerspectiveCamera(32,1,1,420);
const HOME={target:new THREE.Vector3(0,0,2), pos:new THREE.Vector3(36,86,110)};
camera.position.copy(HOME.pos);
guardTouches(canvas); const controls=new OrbitControls(camera,canvas);
controls.target.copy(HOME.target);
Object.assign(controls,{enableDamping:true,screenSpacePanning:false,minDistance:1.2,maxDistance:150,minPolarAngle:.35,maxPolarAngle:1.25});
/* 家長 11-26 14:18：一指拖曳＝旋轉；兩指＝縮放（也能移動）；按住不動半秒再拖＝平移 */
controls.touches={ONE:THREE.TOUCH.ROTATE,TWO:THREE.TOUCH.DOLLY_PAN}; controls.mouseButtons={LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};

/* 光：和建築樣張一樣——天空半球光＋左上方暖陽 */
const hemi=new THREE.HemisphereLight(0xdff4ff,0x8fb070,1.5); scene.add(hemi);
const sun=new THREE.DirectionalLight(0xfff1d6,2.6);
sun.position.set(-16,34,22); sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);   /* 11-25：影子貼圖 4096→2048，手機省很多力 */
Object.assign(sun.shadow.camera,{left:-56,right:56,top:56,bottom:-56,near:1,far:160});
sun.shadow.bias=-.0004; sun.shadow.normalBias=.03;
scene.add(sun);


/* ---------- 六角形街區：像蜂巢一樣邊對邊黏在一起，六角形的邊就是道路 ---------- */
const R=4.2, H=Math.sqrt(3)*R, STEP=1.5*R;
/* 家長 12-22：馬路改成單行道（車道 1.3）、人行道加寬；GAP 和格子大小都不變。
   家長 11-13：道路拓寬成雙向＋兩邊人行道。六角格大小不變，格子之間空出 GAP 當馬路（整張地圖跟著變大）。
   RR＝馬路中線那一圈的半徑（三條路交會的路口就在 RR 的頂點）；K＝格子中心距離放大的倍數 */
const GAP=1.6, K=(H+GAP)/H, RR=R+GAP/Math.sqrt(3), RA=R+2*GAP/Math.sqrt(3);
function hexShape(r){ const s=new THREE.Shape(); for(let i=0;i<6;i++){ const a=i*Math.PI/3, x=r*Math.cos(a), y=r*Math.sin(a); if(i) s.lineTo(x,y); else s.moveTo(x,y); } s.closePath(); return s; }
function slab(shape,depth,y,material,bevel=0,x=0,z=0){
  const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,curveSegments:12});
  g.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(g,material); m.position.set(x,y,z); m.receiveShadow=true; return m;
}
function rrect(x0,z0,x1,z1,r){
  const s=new THREE.Shape(), Y0=-z1, Y1=-z0;
  s.moveTo(x0+r,Y0); s.lineTo(x1-r,Y0); s.quadraticCurveTo(x1,Y0,x1,Y0+r); s.lineTo(x1,Y1-r); s.quadraticCurveTo(x1,Y1,x1-r,Y1);
  s.lineTo(x0+r,Y1); s.quadraticCurveTo(x0,Y1,x0,Y1-r); s.lineTo(x0,Y0+r); s.quadraticCurveTo(x0,Y0,x0+r,Y0); return s;
}
/* ZONES（各區名稱、地面顏色）和 GRID（10×5 格的分區）放在 data.js，土地編號也在那裡算 */
const hexes=[];
GRID.forEach((row,r)=>row.forEach((key,c)=>hexes.push({r,c,key,x:(c-4.5)*STEP*K,z:((r-2)*H+(c%2===0?H/2:0)-H/4)*K})));
const hexAt=(r,c)=>hexes.find(h=>h.r===r&&h.c===c);
for(const h of hexes) h.id=TILE[Object.keys(TILE).find(k=>TILE[k].r===h.r&&TILE[k].c===h.c)].id;
/* 家長 11-20 22:56：發電、污水、垃圾往南移一格 → 041、042、043 正南邊多三格（052、053、054），跟一般格子一樣排。
   家長 11-25 16:36：只加這三格，鐵路和海岸都不動 → 鐵路經過這三格底下的那一段改成地下化（隧道，s2_station.js），三格底下補一塊陸地 */
for(const e of EXTRA_TILES) if(e.south){ const c=e.c, r=e.r; hexes.push({r,c,key:e.zone,id:e.id,south:true,x:(c-4.5)*STEP*K,z:((r-2)*H+(c%2===0?H/2:0)-H/4)*K}); }
/* 六角街區外面是一整片平順圓潤的草地，以後要加新區就蓋在這片空地上（現在不畫出六角形） */
const extra=[]; const hexPos=(r,c)=>({x:(c-4.5)*STEP*K,z:((r-2)*H+(c%2===0?H/2:0)-H/4)*K});
const G50=hexes.filter(h=>!h.south), minBack=Math.min(...G50.map(h=>h.z-H/2-GAP)), maxFront=Math.max(...G50.map(h=>h.z+H/2+GAP));   // 鐵路、海岸只照原本 50 格算
const xL=-4.5*STEP*K-RA, xR=4.5*STEP*K+RA;
/* 外圍鐵路：先算出來，因為碼頭那一格要放在鐵軌外面（家長 11-19 23:44 的紅線圖）。
   minBack／maxFront 只用原本 50 格算，碼頭那一格不算進去，鐵路才不會跟著往外跑。 */
const RAIL={x0:xL-7.2,x1:xR+5.6,z0:minBack-2.6,z1:maxFront+3.4,r:12}; STN.rail=RAIL;
/* 鐵路地下化的範圍：南邊鐵軌經過新三格（連同外圍馬路）底下的那一段 */
{ const sx=hexes.filter(h=>h.south).map(h=>h.x); STN.tunnels=sx.length?[[Math.min(...sx)-RA+.3,Math.max(...sx)+RA+.4]]:[];   // 東邊隧道口要在垃圾那格外圍馬路的外面
  /* 家長 11-25 17:14：進隧道前路面要往下陷（引道），出來也一樣。西邊引道接到河上鐵橋前就停（不能卡到河），東邊比較長 */
  STN.trench={w:4.4,e:7.2,d:1.25};   /* 11-26：坡度緩一點（車廂上下坡才不會折太多）：西邊引道加長到 4.4、深度 1.25（車頂還是在地面下） */ }
/* 引道那幾段地面挖空（草地和土層開一個洞，才看得到往下陷的鐵軌） */
function trenchHoles(){ const out=[]; for(const [a,b] of STN.tunnels||[]) for(const [x0,x1] of [[a-STN.trench.w-.1,a+.4],[b-.4,b+STN.trench.e+.1]]){ const z0=RAIL.z1-1.45, z1=RAIL.z1+1.45, h=new THREE.Path();   /* 11-25：洞比引道大 .1（土層邊緣有 .1 的圓角會往內縮），土層的切面才會藏在水泥牆裡面，不會跟牆疊在一起閃 */
    h.moveTo(x0,-z0); h.lineTo(x0,-z1); h.lineTo(x1,-z1); h.lineTo(x1,-z0); h.closePath(); out.push(h); } return out; }
/* 只在洞整個落在這塊陸地裡面時才挖（洞跨出陸地邊緣，地面會畫壞） */
function inPoly(pts,x,y){ let c=false; for(let i=0,j=pts.length-1;i<pts.length;j=i++){ const a=pts[i], b=pts[j]; if(((a.y>y)!==(b.y>y))&&(x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)) c=!c; } return c; }
const holed=sh=>{ const pts=sh.getPoints(); for(const h of trenchHoles()){ const hp=h.getPoints(); if(hp.every(p=>inPoly(pts,p.x,p.y))) sh.holes.push(h); } return sh; };
/* 碼頭專用的格子：接在火車站旁邊那一格（HEX-049）下面、鐵軌外面靠海；bridgeTo 讓人行道穿過鐵軌接過去 */
for(const e of EXTRA_TILES){ if(e.south) continue; const u=hexes.find(h=>h.id===e.under); if(!u) continue;
  hexes.push({r:e.r,c:e.c,key:e.zone,id:e.id,x:u.x,z:RAIL.z1+4.2,bridgeTo:e.under,extra:true}); }
const allHex=[...hexes,...extra];

const SAND='#efe3c4', ROAD='#ece4d4', CURB='#d6ccb8', ASPH='#e6dfd0', WALK='#efe9de';   /* 家長 11-13 13:11：路改成最不明顯的顏色（淡米色，接近原本的路） */
const land=new THREE.Group(); scene.add(land);
const soilM=L.mat('#c4925f'), sandM=L.mat(SAND,{roughness:.95}), roadM=L.mat(ASPH,{roughness:.9}), walkM=L.mat(WALK,{roughness:.95}), curbM=L.mat('#cfc4ae',{roughness:.95});
const quayM=L.mat('#cfc8ba',{roughness:.95}), quayDM=L.mat('#aba497',{roughness:.95});
/* 六角形只留後面（z<=zMax）那一塊；Shape 的 y＝-z */
function hexClip(r,zMax){ const p=[]; for(let i=0;i<6;i++){ const a=i*Math.PI/3; p.push([r*Math.cos(a),-r*Math.sin(a)]); }
  const out=[]; for(let i=0;i<6;i++){ const A=p[i], B=p[(i+1)%6];
    if(A[1]<=zMax) out.push(A);
    if((A[1]-zMax)*(B[1]-zMax)<0){ const t=(zMax-A[1])/(B[1]-A[1]); out.push([A[0]+(B[0]-A[0])*t,zMax]); } }
  const sh=new THREE.Shape(); out.forEach(([x,z],i)=>i?sh.lineTo(x,-z):sh.moveTo(x,-z)); sh.closePath(); return sh; }
for(const h of allHex){
  if(h.extra){   /* 碼頭那一格（家長 11-20 07:26、07:40）：後半是水泥碼頭、前半整個打開就是海，港池和海連成一片 */
    const ZC=.05;
    land.add(slab(hexClip(R+.2,ZC+.4),1.55,-1.6,quayM,.07,h.x,h.z));                 // 水泥碼頭塊（泡在水裡）
    land.add(slab(hexClip(R+.05,ZC+.2),.1,-.12,quayDM,.03,h.x,h.z));                 // 岸壁收邊
    land.add(slab(hexClip(R,ZC),.26,-.26,walkM,.04,h.x,h.z));
    land.add(slab(hexClip(R-.3,ZC),.22,-.2,L.mat(ZONES[h.key].color,{roughness:.92}),.04,h.x,h.z));
    continue; }
  land.add(slab(hexShape(R-.12),1.15,-1.45,soilM,.1,h.x,h.z));                       // 土層
  land.add(slab(hexShape(RA),.3,-.275,roadM,0,h.x,h.z));                              // 馬路（格子之間、外圍一圈）
  { const RW=R+WALK_ADD/Math.cos(Math.PI/6), rim=hexShape(RW), hole=hexShape(RW-.055); rim.holes.push(new THREE.Path(hole.getPoints()));   /* 12-22 家長：人行道往馬路那邊加寬 .15（格子大小不變），外緣一圈路緣石 */
    land.add(slab(hexShape(RW-.055),.3,-.26,walkM,0,h.x,h.z));                          // 人行道（格子邊緣一圈，比馬路高一階）
    land.add(slab(rim,.306,-.26,curbM,0,h.x,h.z)); }                                    // 路緣石
  land.add(slab(hexShape(R-.3),.22,-.2,L.mat(ZONES[h.key].color,{roughness:.92}),.04,h.x,h.z)); // 各區地面
}
/* 碼頭的人行道：從火車站旁邊那一格穿過鐵軌走到碼頭（鐵軌上的平交道在 s2_station.js 畫） */
for(const h of hexes) if(h.extra&&h.bridgeTo){ const u=hexes.find(x=>x.id===h.bridgeTo); if(!u) continue;
  const z0=u.z+RR*.88, z1=h.z-RR*.88, m=new THREE.Mesh(new THREE.BoxGeometry(1.7,.05,z1-z0),walkM);
  m.position.set(u.x,.015,(z0+z1)/2); m.receiveShadow=true; land.add(m);
  for(let z=z0+.4;z<z1-.2;z+=.55){ const d=new THREE.Mesh(new THREE.BoxGeometry(1.4,.012,.14),L.mat('#ffffff',{roughness:.95})); d.position.set(u.x,.045,z); land.add(d); } }

/* 馬路標線（家長 12-22）：改成單行道，不畫分隔線、不畫箭頭；方向由 road-net.js 排 */
/* 後山的山腳地和左邊的河岸：圓弧形的陸地，不是方形 */
function ell(cx,cz,rx,rz){ const sh=new THREE.Shape(); for(let i=0;i<=48;i++){ const t=i/48*Math.PI*2, x=cx+rx*Math.cos(t), y=-(cz+rz*Math.sin(t)); if(i) sh.lineTo(x,y); else sh.moveTo(x,y); } return sh; }
const GREEN=L.mat('#8fd06a',{roughness:.95});
const MZ0=minBack-12, MZ1=minBack+H/2+.4;
const BZ1=hexAt(4,0).z+H/2+.2;
/* 家長 11-25 22:40：南邊新格子那邊的海岸線，改成一整條平順往外鼓的弧線（原本另外疊一塊橢圓，會有凹口、還會閃） */
let BUMP=()=>0;
function sup(cx,cz,rx,rz,n=2.6){ const sh=new THREE.Shape(); for(let i=0;i<=240;i++){ const t=i/240*Math.PI*2, c=Math.cos(t), s2=Math.sin(t); const x=cx+rx*Math.sign(c)*Math.pow(Math.abs(c),2/n); let z=cz+rz*Math.sign(s2)*Math.pow(Math.abs(s2),2/n); if(s2>0) z+=BUMP(x)*Math.min(1,s2*4); if(i) sh.lineTo(x,-z); else sh.moveTo(x,-z); } return sh; }
/* 家長 11-18：外圍要繞一圈鐵路（全部在 50 格外面），整片陸地跟著放大、四角比較方 */
const BL={cx:-1.5,rx:xR+12.5,rz:(maxFront-minBack)/2+12.8,n:4.5}; BL.cz=maxFront+8.3-BL.rz;   // 家長 19:43：陸地比格子大一圈，四周多留草地   // 整片陸地：圓角的大塊，不是六角形鋸齒
const LANDS=[ [0,MZ0+8,xR+8,16] ];
/* 新格子凸到海邊的那一格（垃圾 053）底下補一小塊陸地；寬度收在兩頭引道之間，不碰到引道 */
{ const c0=x=>BL.cz+BL.rz*Math.pow(Math.max(0,1-Math.pow(Math.abs(x-BL.cx)/BL.rx,BL.n)),1/BL.n);
  const far=hexes.filter(h=>h.south&&h.z+H/2+GAP>maxFront+.5);
  if(far.length){ const hc=far.reduce((a,b)=>b.z>a.z?b:a), A=Math.max(...far.map(h=>h.z+H/2+GAP+1.8-c0(h.x))), xc=hc.x;
    const xW=hexAt(0,0).x-5.0-GAP*1.2+3.0, tun=(STN.tunnels||[])[0], xE=tun?tun[1]+STN.trench.e+6:xc+14;   // 西邊從河口旁邊開始、東邊在引道東頭外面收掉
    const sm=u=>{ u=Math.max(0,Math.min(1,u)); return u*u*u*(u*(u*6-15)+10); };
    BUMP=x=>A*(x<xc?sm((x-xW)/(xc-xW)):sm((xE-x)/(xE-xc))); } }   // 第 5 個數字：岸邊白浪圈最寬到多少（不要伸進引道）   // [中心x, 中心z, 半徑x, 半徑z]   /* 家長 11-20 07:26：海岸線不要凸出去，碼頭那一格直接一半在海上 */
for(const [cx,cz,rx,rz] of LANDS){ land.add(slab(holed(ell(cx,cz,rx,rz)),1.0,-1.35,soilM,.1)); land.add(slab(holed(ell(cx,cz,rx,rz)),.2,-.235,GREEN,.03)); }   // 比大塊陸地低一點點，兩層草地不會疊在一起閃
land.add(slab(holed(sup(BL.cx,BL.cz,BL.rx,BL.rz,BL.n)),1.0,-1.35,soilM,.1)); land.add(slab(holed(sup(BL.cx,BL.cz,BL.rx,BL.rz,BL.n)),.2,-.215,GREEN,.03));
/* 把六角街區的石板底蓋回在草地上面（草地比街區高一點點，所以先畫草地、街區再抬高一點） */
land.children.forEach(m=>{});
/* 河：從左後方山上的水庫一路流到左前方入海 */
const riverX=hexAt(0,0).x-3.75;   // 河從自來水廠西邊流過
const coastAt=x=>BL.cz+BL.rz*Math.pow(Math.max(0,1-Math.pow(Math.abs(x-BL.cx)/BL.rx,BL.n)),1/BL.n)+BUMP(x);   // 南邊海岸線在這個 x 的位置
const RZ1=(()=>{ const rx=BL.rx,rz=BL.rz,n=BL.n, xm=hexAt(0,0).x-5.0-GAP*1.2; return BL.cz+rz*Math.pow(Math.max(.05,1-Math.pow(Math.min(.97,Math.abs(xm-BL.cx)/rx),n)),1/n); })();   /* 河口：河道最後的位置剛好碰到海岸（家長 11-18 陸地放大後重算） */
/* 河道彎曲：不壓到格子，照家長畫的紅線做一個平順的大彎（家長 11-13 09:46、09:57） */
const riverPath=z=>{ const h0=hexAt(0,0), z0=h0.z-H/2, tt=Math.min(1,Math.max(0,(z-z0)/(RZ1+.8-z0)));   /* 從第一排格子的北邊開始彎 */ return h0.x-5.0-GAP*1.2-3.2*Math.pow(Math.sin(Math.PI*tt),1.3); };   // 家長 09:57 畫的紅線：一個平順的大彎，中間往西
/* 河口（家長 11-20 08:47）：河只接到出海口為止，外面的海不要畫東西。
   河面高度一路維持 .031（和陸地一樣高），河口那一排的 z 夾在自己那個 x 的海岸線上，
   所以收尾會貼著彎彎的海岸線，不會有一塊綠色露出來，也不會有一截藍色浮在海上。 */
const river=(()=>{ const zA=MZ0, zB=RZ1+3.0, n=Math.ceil((zB-zA)/.4), pos=[], idx=[];
  const sm=u=>{ u=Math.max(0,Math.min(1,u)); return u*u*(3-2*u); };
  const wOf=z=>.7+.62*sm((z-(RZ1-6.0))/6.0);                                  // 快到出海口時稍微變寬一點
  for(let i=0;i<=n;i++){ const z=zA+(zB-zA)*i/n, x=riverPath(z), w=wOf(z);
    const xa=x-w, xb=x+w;
    pos.push(xa,.031,Math.min(z,coastAt(xa)+.02), xb,.031,Math.min(z,coastAt(xb)+.02));
    if(i<n){ const k=i*2; idx.push(k,k+2,k+1, k+1,k+2,k+3); } }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeVertexNormals();
  return new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:0x5cc6ee,roughness:.25,metalness:.05,side:THREE.DoubleSide})); })();
land.add(river);
STN.riverPath=riverPath; STN.riverZ=[MZ0,RZ1+.8]; STN.coastZ=coastAt;
   // 水庫
/* 山脈：一整條圓滑相連的山稜（弧形環繞在城市後方），不是尖錐 */
const mountG=new THREE.Group(); scene.add(mountG);
{ const W=2*(BL.rx+12), D=40, zc0=MZ0+2, PEAKS=[[-34,MZ0+2,6.5,7.5,6],[-23,MZ0-1,9,8.5,6.5],[-11,MZ0,8,8,6.2],[0,MZ0-2,10.5,9,7],[12,MZ0,8.5,8.5,6.5],[23,MZ0-1,9.5,8.5,6.5],[34,MZ0+2,7,7.5,6]], sm=(a,b,x)=>{ const t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); };
  const mg=new THREE.PlaneGeometry(W,D,160,80); mg.rotateX(-Math.PI/2);
  const p=mg.attributes.position, col=new Float32Array(p.count*3), c=new THREE.Color();
  const cLo=new THREE.Color('#7ccb68'), cMid=new THREE.Color('#58a96c'), cHi=new THREE.Color('#a8dca4');
  for(let i=0;i<p.count;i++){
    const x=p.getX(i), z=p.getZ(i)+zc0, cz=zc0+x*x*.0035;
    // 一座一座圓胖的山（家長 19:49：不要扁長的一條），沿著城市後方排成一排、兩邊往前包
    let h=0; for(const [px,pz,ph,sx,sz] of PEAKS){ const dx=(x-px)/sx, dz=(z-(pz+px*px*.0035))/sz; h=Math.max(h,ph*Math.exp(-(dx*dx+dz*dz))); }
    h*=1-sm(xR-2,xR+8,Math.abs(x));
    if(Math.abs(x)<xR+1) h*=1-sm(minBack-10,minBack-.2,z);
    h*=sm(1.4,4.5,railDist(RAIL,x,z));   // 鐵路經過的地方壓平   // 家長 20:12：山不能長到格子底下（建築會陷進去），最後一排格子後面才開始隆起
    const inSup=Math.pow(Math.abs(x-BL.cx)/BL.rx,BL.n)+Math.pow(Math.abs(z-BL.cz)/BL.rz,BL.n)<.985, inEll=Math.pow(x/LANDS[0][2],2)+Math.pow((z-LANDS[0][1])/LANDS[0][3],2)<.985;
    p.setY(i,(inSup||inEll)?Math.max(h,.02):(h<.04?-3:h));   // 陸地上一路平順接到地面，不會有一道牆
    c.copy(cLo).lerp(cMid,Math.min(1,h/5)).lerp(cHi,Math.max(0,Math.min(1,(h-7)/4)));
    col[i*3]=c.r; col[i*3+1]=c.g; col[i*3+2]=c.b;
  }
  mg.setAttribute('color',new THREE.BufferAttribute(col,3)); mg.computeVertexNormals();
  const mm=new THREE.Mesh(mg,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}));
  mm.position.set(0,-.2,zc0); mm.castShadow=true; mm.receiveShadow=true; mountG.add(mm);
}
/* 山腳的茶園梯田 */
L.setRoot(mountG);

/* 遠處的小圓島：像參考圖一樣散在海上 */
for(let [x,z,r,k] of [[-46,12,3.4,'tree'],[46,0,3,'rock'],[-30,40,2.6,'tree'],[34,40,3.2,'palm'],[-50,-14,2.8,'rock']]){ x*=K*1.05; z*=K;   /* 地圖變大，小島跟著往外 */
  const g=new THREE.Group(); g.position.set(x,0,z); scene.add(g);
  for(const [rr,y,h,cc] of [[r+.9,-.62,.5,'#f2deae'],[r,-.2,.4,'#9ad874']]){ const m=new THREE.Mesh(new THREE.CylinderGeometry(rr*.9,rr,h,18),L.mat(cc,{flatShading:true})); m.position.y=y; m.receiveShadow=true; g.add(m); }
  L.setRoot(g); if(k==='tree'){ L.tree(0,0,1.1); L.tree(1.2,.8,.8); } else if(k==='palm'){ L.palm(0,0,1.1); L.palm(-1,.8,.8); } else { const rk=L.sphere(.9,'#b7a99a',0,.2,0,{flatShading:true}); rk.scale.set(1.3,.7,1); }
}

/* ---------- 海：低多邊形的波浪＋淺水區＋岸邊白浪（每格六角形各一圈，疊起來就是整條海岸線） ---------- */
const seaGeo=new THREE.PlaneGeometry(320,320,100,100); seaGeo.rotateX(-Math.PI/2);
const sea=new THREE.Mesh(seaGeo,new THREE.MeshStandardMaterial({color:0x3cb6e2,roughness:.35,metalness:.05,flatShading:true}));
sea.position.y=-.7; sea.receiveShadow=true; scene.add(sea);
const seaBase=seaGeo.attributes.position.array.slice();
/* 引道底下的海面壓低（海面是一整片在陸地下面的平面，挖開地面後會從引道裡露出來） */
const seaDeep=new Uint8Array(seaBase.length/3);
for(const [a,b] of STN.tunnels||[]) for(let i=0;i<seaDeep.length;i++){ const x=seaBase[i*3]+sea.position.x, z=seaBase[i*3+2]+sea.position.z;
  if(x>a-STN.trench.w-3.6&&x<b+STN.trench.e+3.6&&Math.abs(z-RAIL.z1)<1.35+3.6&&z<coastAt(x)-1) seaDeep[i]=1;   /* 只壓陸地底下的，海面上不會凹一個洞 */ }
{ const p=seaGeo.attributes.position.array; for(let i=0;i<seaDeep.length;i++) if(seaDeep[i]) p[i*3+1]=-2.6; seaGeo.attributes.position.needsUpdate=true; }
const shM=new THREE.MeshStandardMaterial({color:0x7fdbee,roughness:.3}), f2M=new THREE.MeshStandardMaterial({color:0xbdeff6,roughness:.5}), fM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.6});
const coast=new THREE.Group(); scene.add(coast);
for(const [pad,y,m] of [[3.2,-.46,shM],[1.4,-.42,f2M],[.55,-.38,fM]]) { for(const [cx,cz,rx,rz,cap] of LANDS) coast.add(slab(holed(ell(cx,cz,cap?Math.min(rx+pad,cap):rx+pad,rz+pad)),.02,y-.012,m)); coast.add(slab(holed(sup(BL.cx,BL.cz,BL.rx+pad,BL.rz+pad,BL.n)),.02,y,m)); }   // 引道的洞也要挖穿岸邊的淺水圈
const foam=fM, foam2=f2M;

/* ---------- 被切成兩半的格子（其他區、美食區）：中間畫一條淡淡的分隔線 ---------- */
L.setRoot(land);
for(const h of hexes) if(TILE[h.id]?.plots.length===2){ const m=new THREE.Mesh(new THREE.BoxGeometry(2*R-1.4,.02,.09),L.mat('#ffffff',{transparent:true,opacity:.7})); m.position.set(h.x,.07,h.z); land.add(m); }   /* 家長 11-13：中線改成上下切的方向（沿 x）。家長 11-12 點半格會閃：各區地面頂在 y .06，中線、亮光、空地標線都要高過它 */
/* 11-25 速度：地面、馬路、黃色虛線都不會動，同顏色的合成一個（原本光虛線就有幾百個） */
/* 家長 11-25 22:57：蓋了火車站才出現地下化的引道。還沒蓋時引道收起來，挖開的洞用草地蓋子蓋住 */
const trenchG=buildTrench(); scene.add(trenchG); trenchG.visible=false; try{ bakeLot(trenchG); }catch(e){}
const lidG=new THREE.Group(); scene.add(lidG);
for(const h of trenchHoles()){ const p=h.getPoints(), xs=p.map(q=>q.x), ys=p.map(q=>-q.y), x0=Math.min(...xs), x1=Math.max(...xs), z0=Math.min(...ys), z1=Math.max(...ys);
  const lid=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,.25,z1-z0),GREEN);   /* 蓋子比草地的洞大一點點（洞邊有圓角），略高 3 毫米，蓋住圓角，不會看到一條線 */ lid.position.set((x0+x1)/2,.018-.125,(z0+z1)/2); lid.receiveShadow=true; lidG.add(lid); }
try{ bakeLot(land); }catch(e){ console.warn('bake land',e); }

/* ---------- 土地（Plot）：每塊地在畫面上的位置，和看不見的「點擊板」 ---------- */
const tilePos=id=>{ const h=hexes.find(x=>x.id===id); return {x:h.x,z:h.z}; };
function plotPos(pid,rec){   // 建築或空地的中心：半格上下切（A 上、B 下），上面那半轉 180 度讓門口對上面的路；整格建築蓋在半格上就放在整格中間；佔 2 格放在兩格中間
  const p=PLOTS[pid], c=tilePos(p.tile), ty=rec&&TYPES[rec.t];
  if(ty&&ty.size===2&&rec.occ&&rec.occ[0]){ const o=tilePos(rec.occ[0]); let dx=o.x-c.x, dz=o.z-c.z; if(dx<0){ dx=-dx; dz=-dz; } return {x:(c.x+o.x)/2,z:(c.z+o.z)/2,rot:Math.atan2(-dz,dx)}; }   /* 佔 2 格：群組轉到兩格排列的方向（建築的 x 沿著兩格，正門朝前） */
  if(p.half&&(ty?.size!=='full'||legacyTempleHalf(pid,rec))) return {x:c.x,z:c.z+p.side*H*.24,rot:p.side<0?Math.PI:0};
  return c;
}
function halfShape(side){ const k=Math.abs(side), sg=Math.sign(side), s=new THREE.Shape(), pts=[[-R*k,0],[-R/2*k,-sg*H/2*k],[R/2*k,-sg*H/2*k],[R*k,0]]; pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y)); s.closePath(); return s; }
const pickG=new THREE.Group(); scene.add(pickG); const pickMat=new THREE.MeshBasicMaterial({visible:false});
for(const pid in PLOTS){ const p=PLOTS[pid], c=tilePos(p.tile);
  const g=new THREE.ShapeGeometry(p.half?halfShape(p.side):hexShape(R-.3)); g.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(g,pickMat); m.position.set(c.x,.05,c.z); m.userData.pid=pid; pickG.add(m); }
const hiMat=new THREE.MeshBasicMaterial({color:0xfff27a,transparent:true,opacity:.5,depthWrite:false});
function plotGlow(pid,mat){ const p=PLOTS[pid], c=tilePos(p.tile), g=new THREE.ShapeGeometry(p.half?halfShape(p.side*.92):hexShape(R-.55)); g.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(g,mat); m.position.set(c.x,.095,c.z+(p.half?p.side*.06:0)); m.renderOrder=2; return m; }

/* ---------- 建築種類 → 怎麼畫、名牌多高 ---------- */
const S1B={ airport:AIRPORT_LV, mall:MALL_LV, music:MUSIC_LV, agri:AGRI_LV, power:POWER_LV, water:WATER_LV, sewage:SEWAGE_LV, trash:TRASH_LV, home:HOME_LV, garden:GARDEN_LV, ranch:RANCH_LV, library:LIBRARY_LV, clinic:CLINIC_LV, hospital:HOSPITAL_LV, breakfast:[BREAKFAST_LV[1]], market:MARKET_LV, conv:CONV_LV, park:PARK_LV, observatory:ASTRO_LV, pier:PIER_LV, train:STATION_LV, firestation:FIRE_LV, policebox:POLICE_LV, firedept:FIRE_HQ_LV, police:POLICE_HQ_LV, bookstore:BOOKSTORE_LV, temple:TEMPLE_LV, stationery:STATIONERY_LV, art:ART_LV, gym:GYM_LV, bank:BANK_LV, plaza:PLAZA_LV, orchard:ORCHARD_LV, tea:TEA_LV, bakery:[BAKERY_LV[1]], shoe:SHOE_LV, clothing:CLOTH_LV, fastfood:FASTFOOD_LV, icecream:ICECREAM_LV, boba:BUBBLETEA_LV, hotpot:HOTPOT_LV, donut:DONUT_LV, burger:FASTFOOD_LV, japanese:JAPANESE_LV };
const S1TOP={ airport:AIRPORT_TOP, mall:MALL_TOP, music:MUSIC_TOP, agri:AGRI_TOP, power:[0,3.4,3.6,3.6], water:[0,2.8,3.0,3.6], sewage:[0,2.0,2.4,4.6], trash:[0,3.2,4.6], home:[0,2.6,2.8,4.8], garden:[0,2.2,3.8], ranch:[0,3.2,3.6], library:[0,3.1,4.2,5.3], clinic:[0,3.0], hospital:[0,4.1,6.2,8.4], breakfast:[0,4.2], market:[0,2.9,2.9,4.0], conv:[0,2.9], park:[0,2.3,2.3], observatory:ASTRO_TOP, pier:PIER_TOP, train:STATION_TOP, firestation:FIRE_TOP, policebox:POLICE_TOP, firedept:FIRE_HQ_TOP, police:POLICE_HQ_TOP, bookstore:BOOKSTORE_TOP, temple:TEMPLE_TOP, stationery:STATIONERY_TOP, art:ART_TOP, gym:GYM_TOP, bank:BANK_TOP, plaza:PLAZA_TOP, orchard:ORCHARD_TOP, tea:TEA_TOP, bakery:[0,BAKERY_TOP[2]], shoe:SHOE_TOP, clothing:CLOTH_TOP, fastfood:FASTFOOD_TOP, icecream:ICECREAM_TOP, boba:BUBBLETEA_TOP, hotpot:HOTPOT_TOP, donut:DONUT_TOP, burger:FASTFOOD_TOP, japanese:JAPANESE_TOP };
const TOPS=[0,3.2,3.6,4.2,5.0,5.5], TOPM=[0,2.4,2.9,3.4,3.9,4.3];
const TOPH=(t,lv0)=>{ const lv=artLv(t,lv0); return TOPH0(t,lv); };
const TOPH0=(t,lv)=>t==='aquarium'?4.6:t==='zoo'?3.3:t==='dino'?3.45:S1B[t]?S1TOP[t][lv]:t==='mayor'?TOPM[lv]:TOPS[lv]*(t==='school'?.85:1);
/* 整格建築的六角底盤（家長 11-13 09:46）：市政廳草地、市長的家淺石板、學校米色、菜園牧場泥土色；四座基礎建設不鋪；一之一 7 棟自己畫 */
const PAD={hall:'#a9d98a',mayor:'#e9e2d3',school:'#e6dccb',garden:'#b9946a',ranch:'#c9a77a'};
/* 底盤很薄，舊建築原本貼地的東西（跑道、廣場）才不會被蓋住 */
function drawType(t,lv,legacyHalf=false){ lv=artLv(t,lv); if(t==='aquarium'){ drawAquarium(); return; } if(t==='dino'){ drawDinosaurMuseum(); return; } if(PAD[t]) L.hexPad(PAD[t],.42,.004,-.005); if(t==='temple') S1B[t][lv-1][2](legacyHalf); else if(S1B[t]) S1B[t][lv-1][2](); else BUILDINGS[t].levels.find(x=>x.lv===lv).fn(); }
/* 測試模式：家長看每一棟逐級長大的樣子、試著蓋在別的格子，不動存檔 */
const TM={on:false,b:{}};
const curB=()=>TM.on?TM.b:S.b;
/* 空地記號：家長 11-20 12:43：木牌「空地」和綠十字全部拿掉（emptyLot 不再呼叫，留著備用）。可以蓋的地只在「建造」選好建築後由 setHi 發亮 */
const pulses=[];
function emptyLot(size){
  const h=size/2-.35;
  /* 家長 11-14：平常不亮（拿掉四角標線和呼吸的淡綠色），選好要蓋的建築後才由 setHi 讓可以蓋的土地發亮；木牌和綠十字保留 */
  for(const dx of [-.32,.32]) L.cyl(.03,.03,.6,'#8b5a3c',dx,0,size/2-.7,8);
  L.textPlate('空地',.7,.3,'#f3ffe8','#3f9a4a',0,.36,size/2-.7);
  const plus=L.rbox(.12,.5,.12,'#5fc46a',0,.95,size/2-.7,.04); const plus2=L.rbox(.5,.12,.12,'#5fc46a',0,1.14,size/2-.7,.04); pulses.push(plus,plus2);
}
const canBuildHere=pid=>Object.keys(TYPES).some(t=>TYPES[t].zone===PLOTS[pid].zone&&!canPlace(S.b,t,pid).why);

/* ---------- 城市：依存檔（或測試模式）畫出每塊地上的建築 ---------- */
let UI=null; const groupOf={}; const lotGroups=[]; const tagsEl=document.getElementById('tags'); const tags=[]; const lotTags=[]; let hiPids=[]; const hiMeshes=[];
/* 家長 11-25 速度優化：原本每次蓋、升級、改名，整座城市所有建築都拆掉重畫一次（建築越多越慢）。
   改成每塊地記住自己畫了什麼（lots），只重畫有變動的那幾塊；每塊地的小動畫、旗子、煙等也記在自己名下，拆掉時一起拿掉。 */
const LISTS=()=>[L.flags,L.anims,L.animals,L.drops,L.spinners,L.puffs,pulses,rotors,blinkers,sewBlink,trashBlink,binLids,christmasLights];
const lots={}; let cityVer=0, shadowDirty=true; const PERF={before:0,after:0};
const SHARED=()=>new Set([...Object.values(L.mats),campusPaving]);
/* 拆掉／重畫一塊地：零件、這棟自己的材質和貼圖都放掉（共用的材質不動）。原本只放掉零件，升級越多次記憶體越多，iPad 會越來越慢 */
function dropLot(id){ const o=lots[id]; if(!o) return; scene.remove(o.g); o.g.userData.disposeDinosaurPair?.(); o.g.userData.disposeZoo?.(); disposeAquariums(o.g); const keep=SHARED(), ms=new Set();
  o.g.traverse(x=>{ if(x.geometry) x.geometry.dispose(); if(x.material) for(const m of [].concat(x.material)) if(!keep.has(m)&&m!==L.glassMat&&m!==L.cityFlagMat) ms.add(m); });
  for(const m of ms){ for(const k of ['map','emissiveMap','normalMap','roughnessMap','alphaMap']) if(m[k]&&m[k].isCanvasTexture&&!m[k].userData.keep) m[k].dispose(); m.dispose(); }
  for(const [arr,items] of o.own){ if(!items.length) continue; const s=new Set(items); for(let i=arr.length-1;i>=0;i--) if(s.has(arr[i])) arr.splice(i,1); }
  const i=lotGroups.indexOf(o.g); if(i>=0) lotGroups.splice(i,1); if(groupOf[id]===o.g) delete groupOf[id]; delete lots[id]; }
function clearLots(){ for(const id of Object.keys(lots)) dropLot(id); for(const t of lotTags){ t.remove(); const i=tags.findIndex(x=>x.el===t); if(i>=0) tags.splice(i,1); } lotTags.length=0; }
/* 畫一塊地：記下畫之前各清單有多長，畫完多出來的就是這塊地的；最後把不會動的零件合併（perf.js） */
function buildLot(id,sig,draw,cx,cz){ const lens=LISTS().map(a=>a.length), pl=pendingLen(), g=draw(), ps=pendingFrom(pl);if(g.userData.springReady){
    g.userData.visitLoading=true;
    ps.push(g.userData.springReady.then(()=>{g.userData.visitLoading=false},()=>{g.userData.visitLoading=false}));
  }
  const own=LISTS().map((a,i)=>[a,a.slice(lens[i])]), mine=own[1][1];
  for(const f of mine) f.__lot=id; for(const fl of own[0][1]) fl.__lot=id;
  const known=[...own[0][1].map(x=>x.m),...own[2][1].map(x=>x.g),...own[3][1].map(x=>x.d),...own[4][1],...own[5][1].map(x=>x.m),...own[6][1],...own[7][1],...own[11][1]];
  const o=lots[id]={sig,g,own,mine,known,c:new THREE.Sphere(new THREE.Vector3(cx,1.5,cz),id==='__rail'?1e4:7)}; shadowDirty=true;
  /* 下載的模型要等載好才合併（不然模型零件一個都沒合到）；載好前先照原樣畫 */
  if(ps.length){ const gd=g.userData, done=()=>{ gd.modelsLoading=false; }; gd.modelsLoading=true; Promise.all(ps).then(done,done);   /* 12-25：模型還沒下載完，地面高度不對，先不要開始動作（visit.js） */
    o.wait=1; Promise.all(ps).then(()=>{ if(lots[id]!==o) return; o.wait=0; bakeQ.push(id); shadowDirty=true; if(bakeQ.length<=3) bakeSome(1e9); }); } else bakeQ.push(id);
  return g; }
/* 合併零件放到之後慢慢做（每一格畫面做一點），一打開遊戲不會因此多等；只蓋一兩棟時馬上做完 */
const bakeQ=[];
function bakeSome(ms){ const t0=performance.now(); while(bakeQ.length&&performance.now()-t0<ms){ const id=bakeQ.shift(), o=lots[id]; if(!o||o.baked) continue; o.baked=1;
  try{ const B=curB(); try{ markLot(o.g,B[id]&&B[id].t); }catch(e3){} const r=bakeLot(o.g,{anims:o.mine,known:o.known,flat:!(B[id]&&B[id].t==='observatory')}); if((springNow()&&['hall','mayor','plaza'].includes(B[id]?.t))||o.g.children.some(island=>island.userData.batchSpring)){
      for(const island of o.g.children) island.userData.batchSpring?.();
      compactBakedVertices(o.g);
    } PERF.before+=r.before; PERF.after+=r.after; o.detail=r.detail?.filter(([mesh])=>mesh.parent)||[]; shadowDirty=true; try{ registerLot(o.g,B[id]&&B[id].t); }catch(e2){ console.warn('night glow',id,e2); } }catch(e){ console.warn('bake',id,e); } } }   /* 12-09：窗戶燈、路燈（night_glow.js） */
let selPid=null;   /* 家長 11-12：建築名牌平常不顯示，點到那棟才出現 */
function addTag(label,sub,cls,p,onclick,pid){ const b=document.createElement('button'); b.type='button'; b.className='tag '+cls; b.innerHTML=`${label}<small>${sub}</small>`; b.onclick=onclick; tagsEl.appendChild(b); tags.push({el:b,p,pid}); return b; }
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* 半格建築：z' = a + k·z，把建物背面收到 z≈-1.25（原本貼到 -1.4～-1.84，跟另一半背靠背）；前面最多到 1.6。數字由各建築量出來的前後範圍算的 */
const HALF_FIT={ shoe:[.13,.96], clothing:[.13,.96], breakfast:[.064,.853], clinic:[.30,1], conv:[.27,.944], firestation:[.095,.934], policebox:[.19,1], temple:[.29,1], stationery:[.15,1], bakery:[.59,1], fastfood:[.19,.87], burger:[.19,.87], icecream:[.30,.953], boba:[.04,.95], hotpot:[.30,.953], donut:[.30,.953] };
const campusPaving=L.mat('#ded6c6',{roughness:.92});
function campusBase(group,halfDistance){
  const edge=H/2,a=halfDistance,r=R;
  const corners=[[-a+edge,r/2],[-a,r],[-a-edge,r/2],[-a-edge,-r/2],[-a,-r],
    [-a+edge,-r/2],[a-edge,-r/2],[a,-r],[a+edge,-r/2],[a+edge,r/2],[a,r],[a-edge,r/2]];
  const shape=new THREE.Shape(corners.map(([x,z])=>new THREE.Vector2(x,-z)));
  const base=slab(shape,.111,-.015,campusPaving);
  base.name='Connected two-hex foundation';
  group.add(base);
}

let musicPid=null;
const musicControls=document.getElementById('musicControls');
const musicSound=document.getElementById('musicSound');
musicSound.onclick=()=>{
  const muted=toggleMusic();
  musicSound.textContent=muted?'開啟音樂':'關閉音樂';
  musicSound.setAttribute('aria-pressed',String(muted));
};
let musicMuted=false; { const mo=musicSound.onclick; musicSound.onclick=()=>{ mo(); musicMuted=!musicMuted; }; }
/* 12-05 家長：右上角喇叭關掉時，音樂廳也一起安靜 */
AMB.mountButton(document.body);
const syncMusicMute=m=>{ if(m!==musicMuted){ musicMuted=toggleMusic(); musicSound.textContent=musicMuted?'開啟音樂':'關閉音樂'; musicSound.setAttribute('aria-pressed',String(musicMuted)); } };
AMB.onMute(syncMusicMute); if(AMB.isMuted()) syncMusicMute(true);
const tryUnlockMusic=()=>{ if(musicPid) unlockMusic(); };
document.addEventListener('pointerup',tryUnlockMusic);
document.addEventListener('keydown',tryUnlockMusic);
document.addEventListener('visibilitychange',muteHiddenMusic);
import { lanternPhase as springLantern } from './festival_lantern.js?v=spring13';
let seasonalKit=null, springModal, springPending=false;
function springNow(){return ['cny','lantern'].includes(activeFestival())}
function springPhase(){return springNow()&&springLantern()}
function ensureSpring(){
 if(!springNow()||springPending||seasonalKit)return
 springPending=true
 Promise.all(['plaza','hall','mayor','visit'].map(n=>import('./spring/'+n+'.js?v='+(n==='visit'?'13':n==='plaza'?'fd5':n==='mayor'?'dogLie1223':'mailCity1')))).then(([p,h,m,v])=>{
 seasonalKit={plaza:p.default,hall:h.default,mayor:m.default,visit:v.visit}
 if(springNow())renderCity()
 }).catch(e=>console.error('新春場景載入失敗',e))
}
const festivalEntry=document.createElement('button')
festivalEntry.style.cssText='position:fixed;top:max(68px,env(safe-area-inset-top));left:50%;transform:translateX(-50%);padding:10px 17px;border-radius:24px;background:#963e32;color:#fff9de;border:2px solid #ebcc8e;font:bold 15px system-ui;z-index:999;white-space:nowrap;cursor:pointer'
festivalEntry.hidden=true;document.body.append(festivalEntry)
let springPid=null
function showSpring(pid){
 /* 12-17 家長：新春按鈕全部拿掉，春節元宵的動作都在城裡自己發生 */
 festivalEntry.hidden=true;springPid=null;return
 const rec=pid&&curB()[pid],ok=!!(rec&&springNow()&&seasonalKit&&['hall','mayor','plaza'].includes(rec.t))
 if(!ok){springPid=null;festivalEntry.hidden=true;return}
 if(springPid===pid)return
 springPid=pid;festivalEntry.hidden=false
 festivalEntry.textContent=rec.t==='hall'?'新春拜年與賀卡':rec.t==='plaza'?(springPhase()?'元宵放天燈':'新春花燈'):(springPhase()&&rec.lv>=4?'元宵庭院・吃湯圓':'新春庭院')
 festivalEntry.onclick=()=>{if(springNow())springModal=seasonalKit.visit(seasonalKit[rec.t],{level:rec.lv,yuan:springPhase(),dog:rec.dog||TM.on,isRaining:()=>LIFE?.weather==='rain'})}
}

function renderCity(){
  ensureSpring();showSpring(null);
  const B=curB(); cityVer++;
  musicPid=Object.keys(B).find(pid=>B[pid].t==='music')??null;
  if(musicPid&&navigator.userActivation?.isActive) unlockMusic();
  for(const t of lotTags){ t.remove(); const i=tags.findIndex(x=>x.el===t); if(i>=0) tags.splice(i,1); } lotTags.length=0;
  /* 碼頭和火車站會互相影響（鐵路、平交道），其中一個變了兩個都重畫 */
  const tp=Object.keys(B).filter(p=>B[p].t==='train'||B[p].t==='pier').map(p=>p+B[p].t+B[p].lv).sort().join();
  const sigOf=pid=>{ const r=B[pid]; return (seasonalKit&&springNow()&&['hall','mayor','plaza'].includes(r.t)?(springPhase()?'yuan|':'spring|'):'')+r.t+'|'+r.lv+'|'+(r.occ||[]).join(',')+(r.t==='train'||r.t==='pier'?'|'+tp:'')+(r.t==='plaza'?'|'+(activeFestival()||''):(r.t==='hall'||r.t==='mayor')&&activeFestival()==='xmas'?'|xmas':'')+(r.t==='mayor'&&r.dog?'|dog:'+r.dog:''); };   /* 12-10：養了小狗（或改名字）要重畫市長的家 */
  for(const id of Object.keys(lots)) if(id!=='__rail'&&(!B[id]||lots[id].sig!==sigOf(id))) dropLot(id);
  for(const pid in B){ const rec=B[pid], pos=plotPos(pid,rec), sig=sigOf(pid); if(rec.t==='mayor') window.__wcMayorDog=rec.dog||(TM.on&&rec.lv>=3&&new URLSearchParams(location.search).get('dog')!=='0'?'小黃':null);   /* 12-10：市長家的小狗（養了才有；測試模式 Lv3 起直接有） */
    if(rec.t==='train') STN.dz=RAIL.z1-pos.z;
    if(!lots[pid]) buildLot(pid,sig,()=>{
      const g=new THREE.Group(); g.position.set(pos.x,0,pos.z); g.rotation.y=pos.rot||0; scene.add(g); lotGroups.push(g); groupOf[pid]=g; g.userData.pid=pid; L.setRoot(g);
      if((rec.t==='dino'||rec.t==='gym')&&rec.occ?.[0]){
        const first=tilePos(PLOTS[pid].tile), second=tilePos(rec.occ[0]);
        g.userData.joinedCampus=true;
        campusBase(g,Math.hypot(first.x-second.x,first.z-second.z)/2);
      }
      if(PLOTS[pid]&&PLOTS[pid].half&&HALF_FIT[rec.t]&&(rec.t!=='temple'||legacyTempleHalf(pid,rec))){   // 半格建築往前收，背面不要和另一半背靠背（家長 11-19 13:08）
        const [a,k]=HALF_FIT[rec.t], inner=new THREE.Group(); inner.position.z=a; inner.scale.z=k; g.add(inner); g.userData.fit=[a,k];   /* 11-27 A-0：人物路線用畫圖座標，換算時要知道往前收了多少 */ L.setRoot(inner); drawType(rec.t,rec.lv,legacyTempleHalf(pid,rec));
        for(const m of [...inner.children]) if(m.isMesh&&m.geometry&&m.geometry.type==='ExtrudeGeometry'){ inner.remove(m); g.add(m); }   // 底盤（半格石板）維持原大小、原位置
        L.setRoot(g); }
      else if(rec.t==='mayor'&&activeFestival()==='xmas'){
        const island=new THREE.Group(),api={};
        // 地塊含倒角的頂面與庭院雪面原本同高（.060），整組抬高避免深度衝突。
        island.position.y=.014;
        g.add(island);g.userData.yard=api;
        const dog=!!window.__wcMayorDog;
        L.anims.push((_,dt)=>api.tick?.(Math.min(dt,.08),window.__life?.()?.walkers));
        g.userData.springReady=import('./xmas_yard.js?v=xm1223').then(({garden})=>
          garden(island,rec.lv,dog,api)
        ).catch(err=>{
          console.error('聖誕庭院',err);
          if(!g.parent)return;
          g.remove(island);delete g.userData.yard;
          const prev=L.ROOT;L.setRoot(g);
          try{drawType(rec.t,rec.lv)}finally{L.setRoot(prev)}
        });
      }
      else if(rec.t==='mayor'&&!springNow()){
        const island=new THREE.Group(),yard={};
        island.position.y=.014;
        g.add(island);
        g.userData.yard=yard;
        let advance;
        L.anims.push((t,dt)=>advance?.(t,dt));
        const dog=!!window.__wcMayorDog;
        g.userData.springReady=import('./spring/mayor.js?v=fd5').then(({default:create})=>
          g.parent&&create({map:true,day:true,level:rec.lv,dog,root:island,yard,update:fn=>{advance=fn;}})
        ).catch(err=>{
          console.error('日常庭院',err);
          if(!g.parent)return;
          g.remove(island);delete g.userData.yard;
          const previous=L.ROOT;L.setRoot(g);
          try{drawType(rec.t,rec.lv)}finally{L.setRoot(previous)}
        });
      }
      else if(rec.t==='zoo'){
        if(rec.occ?.[0]){
          const a=tilePos(PLOTS[pid].tile), b=tilePos(rec.occ[0]);
          const abort=new AbortController();
          const zoo=buildZoo(g,Math.hypot(a.x-b.x,a.z-b.z)/2,{signal:abort.signal});
          addVisitBalloonStand(g,'zoo');
          const motion=matchMedia('(prefers-reduced-motion: reduce)');
          g.userData.zoo='loading';
          g.userData.disposeZoo=()=>abort.abort();
          let time=0; const duty={on:true,t:0};
          L.anims.push((_,dt)=>{
            if(g.userData.zoo!=='ready'||motion.matches) return;
            time+=dt;
            /* 家長 12-04：飼育員是居民。他走進大門上班時，園區裡的飼育員才出現工作；下班出去逛，園區裡就沒有人。城市裡還沒有這位居民（人數不夠）就一直在園區。 */
            { const ws=LIFE?LIFE.walkers.filter(w=>w.key&&w.key.startsWith(pid+':')&&w.key.includes(':飼育員:')):[];
              const on=ws.length===0||ws.some(w=>w.vis&&w.vis.pid===pid&&w.vis.phase==='inside');
              if(on&&!duty.on) duty.t=0; duty.on=on; if(on) duty.t+=dt;       // 飼育員剛上班，園區裡的飼育員從頭開始一輪工作
              zoo.keeper.setDuty(on); }
            zoo.care.settleWeather(!!(LIFE&&LIFE.weather==='rain'));   /* 12-06 家長：下雨時動物走進休息棚 */
            zoo.update(time,duty.t);
          });
          zoo.ready.then(()=>{
            if(!abort.signal.aborted) g.userData.zoo='ready';
          }).catch(error=>{
            if(abort.signal.aborted) return;
            g.userData.zoo='error';
            console.error('Zoo animals failed to load',error);
          });
        }
      }
      else if(rec.t==='dino'&&rec.occ?.[0]){
        const partner=tilePos(rec.occ[0]);
        const anchor=new THREE.Group();
        anchor.rotation.y=-g.rotation.y;
        g.add(anchor);
        anchor.position.set(pos.x-partner.x,0,pos.z-partner.z).applyAxisAngle(THREE.Object3D.DEFAULT_UP,-g.rotation.y);
        const abort=new AbortController();
        const pair=buildDinosaurPair(anchor,2*(partner.x-pos.x),2*(partner.z-pos.z),{signal:abort.signal});
        g.userData.dinosaurPark='loading';
        g.userData.disposeDinosaurPair=()=>{ abort.abort(); pair.stop(); };
        const motion=matchMedia('(prefers-reduced-motion: reduce)');
        L.anims.push((_,dt)=>{ if(!motion.matches) pair.update(dt); });
        pair.ready.then(()=>{
          if(!abort.signal.aborted) g.userData.dinosaurPark='ready';
        }).catch(error=>{
          if(abort.signal.aborted) return;
          g.userData.dinosaurPark='error';
          console.error('Dinosaur exhibit failed to load',error);
        });
      }
      else if(seasonalKit&&springNow()&&['hall','mayor','plaza'].includes(rec.t)){
        const island=new THREE.Group();
        // The spring mayor lot's base and the city terrain both top out at .060.
        if(rec.t==='mayor')island.position.y=.014;
        g.add(island);
        const springYard=rec.t==='mayor'?(g.userData.yard={}):undefined;   /* 12-17：春節元宵也要讓城裡的市長和 Avery 能坐鞦韆、茶座（和平常版一樣的接口） */
        const begin=L.anims.length
        try{
          g.userData.springReady=seasonalKit[rec.t]({map:true,level:rec.lv,yuan:springPhase(),dog:rec.dog||TM.on,root:island,yard:springYard,update:f=>L.anims.push(f)}).catch(err=>console.warn('新春模型',err))
        }catch(e){console.error(e);g.remove(island);L.anims.length=begin;L.setRoot(g);drawType(rec.t,rec.lv)}
      }
      else drawType(rec.t,rec.lv);
      if(PLOTS[pid]&&PLOTS[pid].half&&!['shoe','clothing'].includes(rec.t)&&(TYPES[rec.t]?.size!=='full'||legacyTempleHalf(pid,rec))) backHedge();   // 半格背面和另一半之間：一排矮樹籬＋兩盆小盆栽（家長 11-19 15:05）
      return g; },pos.x,pos.z);
    lotTags.push(addTag(esc(shownName(B,pid)),'Lv'+rec.lv,'',new THREE.Vector3(pos.x,TOPH(rec.t,rec.lv),pos.z),()=>tapBuilding(pid),pid));
  }
  { const st=Object.keys(B).find(p=>B[p].t==='train');   // 蓋了火車站才有外圍鐵路
    trenchG.visible=!!st; lidG.visible=!st;
    const pp=st&&Object.keys(B).find(p=>B[p].t==='pier'), rs=st?st+B[st].lv+'|'+(pp||''):'';
    if(lots.__rail&&lots.__rail.sig!==rs) dropLot('__rail');
    if(st&&!lots.__rail) buildLot('__rail',rs,()=>{ const g=buildRail({lv:artLv('train',B[st].lv),stationX:plotPos(st,B[st]).x,pier:pp?plotPos(pp,B[pp]):null}); scene.add(g); lotGroups.push(g); return g; },0,0); }
  /* 家長 11-20 12:43：空地不再畫木牌「空地」和綠十字（原本每次重畫城市，像按建造、蓋好、升級後，又會冒出來） */
  if(bakeQ.length<=3) bakeSome(1e9);
  setHi(hiPids,hiDim);
  if(UI) UI.refreshTop();
}
/* 「建造」選單選了一種建築：可以蓋的空地亮起來，孩子點一塊就蓋在那裡 */
/* 家長 11-14（11-25 做）：選好要蓋的建築後，能蓋的地發亮、其他空地變暗（暗的部分合成一個，不多花力氣） */
const dimMat=new THREE.MeshBasicMaterial({color:0x2a2540,transparent:true,opacity:.32,depthWrite:false});
let hiDim=false;
function setHi(pids,dim){ hiPids=pids||[]; hiDim=!!dim; for(const m of hiMeshes){ scene.remove(m); m.geometry.dispose(); } hiMeshes.length=0; for(const pid of hiPids){ const m=plotGlow(pid,hiMat); scene.add(m); hiMeshes.push(m); }
  if(dim&&hiPids.length){ const occ=occupied(curB()), on=new Set(hiPids), gs=[];
    for(const pid in PLOTS){ if(on.has(pid)||occ[pid]) continue; const m=plotGlow(pid,dimMat); m.updateMatrix(); const g=m.geometry.clone().applyMatrix4(m.matrix); m.geometry.dispose(); gs.push(g); }
    if(gs.length){ const m=new THREE.Mesh(mergeGeometries(gs,false),dimMat); m.renderOrder=2; scene.add(m); hiMeshes.push(m); gs.forEach(g=>g.dispose()); } } }
function tapBuilding(pid){ if(UI.moveTap&&UI.moveTap(pid)) return; selPid=pid; setHi([]); const B=curB(); if(B[pid].t==='airport'){ if(!window.__planeFlew) AMB.tap('airport'); window.__planeFlew=false; } else if(B[pid].t!=='firedept') AMB.tap(B[pid].t); if(B[pid].t==='observatory') astroTap(B[pid].lv);   /* 12-23：點天文台，圓頂轉 45 度 */
  if(!reduce){
    if(B[pid].t==='firedept'){ heliTap(groupOf[pid]); AMB.duck(20); AMB.playOnce('heli',.6); }
    if(B[pid].t==='pier'){ pierTap(groupOf[pid]); AMB.duck(36); }
  }
  if(LIFE) LIFE.react(B[pid].t,groupOf[pid]); flyTo(plotPos(pid,B[pid]),B[pid].t,pid); if(TM.on) tmPick(pid); UI.openCard(pid); }
function tapPlot(pid){ if(UI.moveTapPlot&&UI.moveTapPlot(pid)) return; if(PLOTS[pid]&&PLOTS[pid].zone==='none'&&!TM.on){ setHi([]); UI.toast&&UI.toast('這塊地還沒決定要蓋什麼喔'); return; }   /* 待定的地（家長 11-20 23:37） */
  selPid=null; const pend=hiPids.includes(pid)?UI.pendingType():null;
  /* 家長 11-27 20:31：點土地不再直接跳出可以蓋什麼；要先按「建造」選建築，再點發亮的土地（測試模式照舊） */
  if(!pend) return;
  setHi([pid]); flyTo(plotPos(pid)); UI.openPlot(pid,pend); }

/* ---------- 拍照（升級前後對照）、彈一下 ---------- */
// 建築圖示只畫該地塊，不把周圍道路、鄰居或天空一起截入。
const iconScene=new THREE.Scene();
iconScene.add(new THREE.HemisphereLight(0xfff7ee,0xaca28d,2.0));
const iconSun=new THREE.DirectionalLight(0xffeed4,2.4);
iconSun.position.set(-4,8,5);
iconScene.add(iconSun);
const iconCamera=new THREE.OrthographicCamera();
function lotIcon(pid,size=260){
  const entry=lots[pid], lot=entry?.g;
  if(!lot?.parent) return '';
  const parent=lot.parent, position=lot.position.clone(), quaternion=lot.quaternion.clone();
  const hidden=(entry.detail||[]).map(item=>item[0]).filter(mesh=>!mesh.visible);
  hidden.forEach(mesh=>{ mesh.visible=true; });
  try{
    iconScene.add(lot);
    lot.position.set(0,0,0); lot.quaternion.identity();
    const bounds=new THREE.Box3().setFromObject(lot);
    if(bounds.isEmpty()) return '';
    const center=bounds.getCenter(new THREE.Vector3());
    const span=Math.max(bounds.getSize(new THREE.Vector3()).length(),.5)*.52;
    const dims=renderer.getDrawingBufferSize(new THREE.Vector2());
    const aspect=dims.x/dims.y;
    const x=span*Math.max(1,aspect), y=span*Math.max(1,1/aspect);
    Object.assign(iconCamera,{left:-x,right:x,top:y,bottom:-y,near:.01,far:100});
    iconCamera.position.copy(center).add(new THREE.Vector3(12,12,21));
    iconCamera.lookAt(center); iconCamera.updateProjectionMatrix();
    renderer.render(iconScene,iconCamera);
    const out=document.createElement('canvas'); out.width=out.height=size;
    const side=Math.min(dims.x,dims.y);
    out.getContext('2d').drawImage(canvas,(dims.x-side)/2,(dims.y-side)/2,side,side,0,0,size,size);
    return out.toDataURL('image/png');
  } finally {
    parent.add(lot);
    lot.position.copy(position); lot.quaternion.copy(quaternion);
    for(const o of hidden) o.visible=false;
  }
}
async function readyLotIcon(pid){
  const lot=lots[pid];
  if(!lot) return '';
  const deadline=performance.now()+2600;
  while(lots[pid]===lot){
    let loading=!!lot.wait, failed=false;
    lot.g.traverse(o=>{
      for(const key of ['aquarium','zoo','dinosaurPark']){
        loading ||= o.userData[key]==='loading';
        failed ||= o.userData[key]==='error';
      }
    });
    if(failed) return '';
    if(!loading) return lotIcon(pid);
    if(performance.now()>=deadline) return '';
    await new Promise(resolve=>setTimeout(resolve,60));
  }
  return '';
}
const bounces=[];
function bounce(pid){ const g=groupOf[pid]; if(g&&!reduceMotion) bounces.push({g,t:0}); }
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
UI=initUI({L,camera,BUILDINGS,renderCity,flyTo,lotIcon,readyLotIcon,bounce,plotPos,setHi,curB,TM});

/* ---------- 測試模式（家長 19:48）：一進去 10 棟全部擺好、Lv1；點建築，名牌右邊出現 −／＋ 升降級；點空地可以試蓋別的 ---------- */
const tmc=document.getElementById('tmc'); let tmSel=null;
function tmPick(pid){ tmSel=pid; const r=TM.b[pid]; if(!r){ tmc.classList.remove('on'); return; } document.getElementById('tmL').textContent='Lv'+r.lv; document.getElementById('tmD').disabled=r.lv<=1; document.getElementById('tmU').disabled=r.lv>=TYPES[r.t].maxLv; tmc.classList.add('on'); }
function tmStep(d){ if(!tmSel||!TM.b[tmSel]) return; const r=TM.b[tmSel]; r.lv=Math.max(1,Math.min(TYPES[r.t].maxLv,r.lv+d)); renderCity(); bounce(tmSel); tmPick(tmSel); }
document.getElementById('tmD').onclick=()=>tmStep(-1); document.getElementById('tmU').onclick=()=>tmStep(1);
document.getElementById('tmX').onclick=()=>{ if(!tmSel) return; delete TM.b[tmSel]; tmSel=null; tmc.classList.remove('on'); renderCity(); };
function tmPlace(pid,t,occ){ TM.b[pid]={t,lv:1}; if(occ&&occ.length) TM.b[pid].occ=occ; setHi([]); renderCity(); bounce(pid); tmPick(pid); }
{ const tmB=document.getElementById('tmB');
  /* 11-27 A-0：人物進建築的測試按鈕（顯示路線、叫人去這棟（先點一棟建築）、表情、聊天） */
  { const V=()=>LIFE&&LIFE.visits, flash=(b,t)=>{ const o=b.dataset.t||(b.dataset.t=b.textContent); b.textContent=t; setTimeout(()=>b.textContent=o,2200); };
    document.getElementById('tmRt').onclick=e=>{ const on=V()&&V().showRoutes(); e.target.classList.toggle('on',!!on); };
    /* 12-05 家長：測試模式一鍵把每一種建築都蓋上去（找第一塊能蓋的地；最高級；放不下的會列出來） */
    document.getElementById('tmAll').onclick=e=>{ if(!SB.on) return flash(e.target,'先進測試模式');
      const B=S.b, have=new Set(Object.values(B).map(r=>r.t)), miss=[];
      const order=Object.keys(TYPES).filter(t=>!TYPES[t].previewOnly&&!TYPES[t].soon&&!have.has(t)).sort((a,b)=>{ const w=t=>TYPES[t].size===2?0:TYPES[t].size==='half'?2:1; return w(a)-w(b); });
      for(const t of order){ const pid=Object.keys(PLOTS).find(pid=>!canPlace(B,t,pid).why); if(!pid){ miss.push(TYPES[t].name); continue; }
        const r=canPlace(B,t,pid); B[pid]={t,lv:TYPES[t].maxLv||1}; if(r.occ&&r.occ.length) B[pid].occ=r.occ; }
      setHi([]); renderCity(); flash(e.target,miss.length?'有 '+miss.length+' 種放不下':'全部蓋好了'); if(miss.length&&UI.toast) UI.toast('放不下：'+miss.join('、')); };
    /* 第五階段：節慶預覽（自動 → 聖誕節 → 不布置） */
    document.getElementById('tmFest').onclick=e=>{ const L=[undefined,...FESTIVALS.map(f=>f.id),'newyear','lantern',null], c=festivalForced(), n=L[(L.indexOf(c)+1)%L.length]; forceFestival(n); const f=FESTIVALS.find(x=>x.id===n); e.target.textContent='節慶：'+(n===undefined?'自動':n===null?'不布置':n==='newyear'?'新年（說話）':n==='lantern'?'元宵（說話）':f?f.name:n); renderCity(); };
    document.getElementById('tmGoB').onclick=e=>{ const pid=tmSel||selPid; flash(e.target,pid&&V()?V().sendTo(pid):'先點一棟建築'); };
    document.getElementById('tmFace').onclick=()=>V()&&V().faceTest();
    document.getElementById('tmChat').onclick=e=>{ const n=V()?V().chatTest():0; flash(e.target,n?n+' 組聊天':'附近沒有人'); }; }
  document.querySelectorAll('#tmW [data-n]').forEach(b=>b.onclick=()=>LIFE&&LIFE.setNight(+b.dataset.n)); document.querySelectorAll('#tmW [data-w]').forEach(b=>b.onclick=()=>LIFE&&LIFE.setWeather(b.dataset.w));
  tmB.onclick=()=>{ TM.on=!TM.on; document.getElementById('tmW').classList.toggle('on',TM.on); if(!TM.on&&LIFE) LIFE.setNight(null); tmB.classList.toggle('on',TM.on); tmB.textContent=TM.on?'離開測試':'測試模式'; if(!TM.on){ tmB.hidden=true; tmB.style.display='none'; } tmSel=null; tmc.classList.remove('on'); setHi([]);
    if(TM.on){ /* 12-05 家長：測試模式直接用正式的建造清單／卡片／移動；暫時換一份測試的城市，木星不限、不管條件、不存檔，離開就換回來 */
      TM.bak=JSON.parse(JSON.stringify(S)); SB.on=true; for(const k of Object.keys(S.b)) delete S.b[k];
      for(const t in TEST_LAYOUT){ const pid=TEST_LAYOUT[t]; S.b[pid]={t,lv:1}; if(PLOTS[pid]&&PLOTS[pid].half&&TYPES[t].size!=='half') S.b[pid].occ=[pid.slice(0,-1)+(pid.endsWith('A')?'B':'A')]; }   /* 12-07 家長：文具店地板閃爍＝測試排版把整格的公園放在半格上沒佔另一半，全部蓋好又把文具店蓋在另一半，兩塊地面疊在一起 */ S.b['HEX-026']={t:'hall',lv:5}; S.stars=9999; TM.b=S.b; UI.closeSheet(); UI.refreshTop(); }
    else if(TM.bak){ SB.on=false; for(const k of Object.keys(S)) delete S[k]; Object.assign(S,TM.bak); TM.bak=null; TM.b={}; UI.cancelMove&&UI.cancelMove(); UI.refreshTop(); }
    renderCity(); flyTo(null); };
}
UI.setTestPlace(tmPlace);
/* 點畫面：先看有沒有點到建築，沒有就看點到哪一塊地 */
const ray=new THREE.Raycaster(), ndc=new THREE.Vector2(); let pd=null;
const touchIds=new Set(); let rot=null, lpTimer=0; const ring=document.getElementById('rotRing');
let multiGesture=false;
const endRot=()=>{ clearTimeout(lpTimer); lpTimer=0; if(rot){ rot=null; controls.enabled=!follow; ring.classList.remove('on'); } };
canvas.addEventListener('pointerdown',e=>{ touchIds.add(e.pointerId); clearTimeout(lpTimer);
  if(touchIds.size===1){ multiGesture=false; pd={x:e.clientX,y:e.clientY,t:e.timeStamp};
    if(follow) followDrag={x:e.clientX,y:e.clientY};   /* 11-27：跟隨模式拖曳＝轉鏡頭 */
    lpTimer=setTimeout(()=>{ lpTimer=0; if(window.__review||!pd||touchIds.size!==1||follow) return;   /* 跟隨模式不平移 */
      stopFollow(); fly=null; rot={x:pd.x,y:pd.y}; pd.rot=true; controls.enabled=false; ring.style.left=pd.x+'px'; ring.style.top=pd.y+'px'; ring.classList.add('on'); },450);
  }else{multiGesture=true;pd=null;endRot();} });
canvas.addEventListener('pointermove',e=>{
  if(pd&&!rot&&Math.hypot(e.clientX-pd.x,e.clientY-pd.y)>8){clearTimeout(lpTimer);lpTimer=0;}
  /* 家長 11-27 20:31：跟隨模式也可以轉鏡頭，轉法跟平常一樣（手指一指拖曳；滑鼠右鍵拖曳），拖曳不會離開跟隨 */
  if(follow&&followDrag&&!followPinch&&!multiGesture&&touchIds.size===1&&(e.pointerType==='touch'||(e.buttons&3))){ const dx=e.clientX-followDrag.x, dy=e.clientY-followDrag.y; followDrag={x:e.clientX,y:e.clientY};
    const H=Math.max(1,canvas.clientHeight); follow.yaw-=2*Math.PI*dx/H*controls.rotateSpeed; follow.elev=THREE.MathUtils.clamp(follow.elev+2*Math.PI*dy/H*controls.rotateSpeed,3*Math.PI/180,60*Math.PI/180); return; }
  if(!rot||multiGesture) return; const dx=e.clientX-rot.x, dy=e.clientY-rot.y; rot.x=e.clientX; rot.y=e.clientY; ring.style.left=e.clientX+'px'; ring.style.top=e.clientY+'px';
  const fwd=controls.target.clone().sub(camera.position);fwd.y=0;fwd.normalize();const right=new THREE.Vector3(-fwd.z,0,fwd.x);
  const scale=2*camera.position.distanceTo(controls.target)*Math.tan(THREE.MathUtils.degToRad(camera.fov/2))/Math.max(1,canvas.clientHeight);
  const next=controls.target.clone().addScaledVector(right,-dx*scale).addScaledVector(fwd,dy*scale);
  next.x=THREE.MathUtils.clamp(next.x,-44,44);next.z=THREE.MathUtils.clamp(next.z,-32,36);
  camera.position.add(next.clone().sub(controls.target));controls.target.copy(next);camera.lookAt(controls.target); });
for(const ev of ['pointerup','pointercancel','pointerleave']) canvas.addEventListener(ev,e=>{touchIds.delete(e.pointerId);if(!touchIds.size)followDrag=null;if(ev!=='pointerup')pd=null;if(!touchIds.size||ev!=='pointerup')endRot();});
canvas.addEventListener('pointerup',e=>{
  if(window.__review){ pd=null; return; }   /* 驗收模式：點建築、點人都不說話、不開卡片 */
  if(followPinch||multiGesture){pd=null;return;} if(!pd) return; const moved=Math.hypot(e.clientX-pd.x,e.clientY-pd.y), dt=e.timeStamp-pd.t, wasRot=pd.rot; pd=null; if(wasRot||moved>6||dt>500) return;
  ndc.set(e.clientX/innerWidth*2-1,-(e.clientY/innerHeight)*2+1); ray.setFromCamera(ndc,camera);
  /* 家長 12-22 23:27：跟隨時按上面的「離開」才離開；點別的地方不離開（點到人照樣換人跟） */
  if(CLEAN) return;
  if(follow){
    const per=LIFE&&LIFE.pick(ray); if(per&&per!==follow.p) followPerson(per); return; }
  { const per=LIFE&&LIFE.pick(ray); if(per){ followPerson(per); return; } }   // 點到路上的人：說一句話，鏡頭拉近跟著他走（家長 11-19 17:18）
  stopFollow();
  const hit=ray.intersectObjects(lotGroups,true)[0];
  if(hit){ let o=hit.object; while(o&&!lotGroups.includes(o)) o=o.parent; const pid=o&&o.userData.pid;
    if(o?.userData.yard){
      let part=hit.object;
      while(part&&part!==o&&!part.userData.gardenAction)part=part.parent;
      if(part?.visible&&part.userData.gardenAction){
        const action=part.userData.gardenAction;
        if(action==='lantern'){
          if(!LIFE?.requestLantern(pid))UI.toast?.('等市長和 Avery 有空再一起放天燈');
        }else LIFE?.trip(pid,action);
        return;
      }
    }
    if(pid && curB()[pid].t==='boba'){let part=hit.object;while(part && !part.userData.stirTea)part=part.parent;if(part){part.userData.stirTea();return;}}
    if(pid){ if(curB()[pid].t==='airport'){ let q=hit.object; while(q&&!q.userData.tapPlane) q=q.parent; window.__planeFlew=false; if(q&&airportTap()){ window.__planeFlew=true; AMB.duck(36); } }   /* 12-04 家長：點到那台飛機才起飛 */
      bounce(pid); if(!TM.on) UI.tapFx(curB()[pid].t,e.clientX,e.clientY); tapBuilding(pid); return; } }
  const ph=ray.intersectObjects(pickG.children,false)[0];
    if(!ph){ selPid=null; return; }   /* 11-26：改成拖曳移動，點草地、海不再移動鏡頭 */
  const pid=ph.object.userData.pid, own=occupied(curB())[pid];
  if(own){ bounce(own); tapBuilding(own); } else tapPlot(pid);
});

/* 點名牌：鏡頭飛過去；「看全城」飛回來 */
let fly=null;
function flyTo(pos,t,pid){ stopFollow();
  controls.enableDamping=false; controls.update(); controls.enableDamping=true;   // 12-26：剛剛轉畫面的餘力先停掉，不然飛到以後角度會再偏一點
  const tg=pos?new THREE.Vector3(pos.x,t==='aquarium'?2.0:t==='mall'?2.4:1.2,pos.z+(t==='school'?-.6:0)):HOME.target.clone();
  const p=pos?tg.clone().add(t==='music'?new THREE.Vector3(2.7,3.2,5.25):t==='aquarium'?new THREE.Vector3(4,4.5,9.2):(t==='dino'||t==='zoo')?new THREE.Vector3(5.1,8.8,canvas.clientWidth<canvas.clientHeight?23:17):t==='school'?new THREE.Vector3(7,15,14):t==='airport'?new THREE.Vector3(3,10,20):new THREE.Vector3(9,12,17)):HOME.pos.clone();
  /* 12-08 家長：半格建築背對鏡頭（上面那半轉了 180 度）→ 鏡頭慢慢繞到它正面，用繞圈的方式轉，不要直直穿過去，比較不會暈 */
  let sph=false;
  if(pos&&pid&&PLOTS[pid]?.half&&Math.abs(pos.rot||0)>1){ p.sub(tg); p.x=-p.x; p.z=-p.z; p.add(tg); sph=true; }   // 12-08 家長：轉到正面後的高度、角度要跟一般正面的建築一樣（之前調高了，只看得到屋頂）
  else if(pos&&pid){ const now=camera.position.clone().sub(controls.target), want=p.clone().sub(tg); if(now.x*want.x+now.z*want.z<0) sph=true; }
  fly={t0:controls.target.clone(),p0:camera.position.clone(),t1:tg,p1:p,k:0,sph,pid}; if(pid) cf=null;   // 12-26：點同一棟第二次也要重新對準，不然角度、遠近會和第一次不一樣
}
const flyS0=new THREE.Spherical(), flyS1=new THREE.Spherical(), flyOff=new THREE.Vector3();
function flyStep(dt){ if(!fly) return;
  if(!fly.sph){ fly.k=Math.min(1,fly.k+dt*1.6); const e=1-Math.pow(1-fly.k,3); controls.target.lerpVectors(fly.t0,fly.t1,e); camera.position.lerpVectors(fly.p0,fly.p1,e); }
  else { fly.k=Math.min(1,fly.k+dt*.75); const k=fly.k, e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;   // 慢慢開始、慢慢停（ease-in-out），繞著建築轉
    flyS0.setFromVector3(flyOff.copy(fly.p0).sub(fly.t0)); flyS1.setFromVector3(flyOff.copy(fly.p1).sub(fly.t1));
    let d=flyS1.theta-flyS0.theta; d=Math.atan2(Math.sin(d),Math.cos(d));
    controls.target.lerpVectors(fly.t0,fly.t1,e);
    flyOff.setFromSphericalCoords(THREE.MathUtils.lerp(flyS0.radius,flyS1.radius,e),THREE.MathUtils.lerp(flyS0.phi,flyS1.phi,e),flyS0.theta+d*e);
    camera.position.copy(controls.target).add(flyOff); }
  if(fly.k>=1) fly=null; }
/* 12-08 家長：卡片打開時，算出「沒被卡片、上面標題、下面按鈕擋到」的空間，把建築整棟放進去（太大就縮小） */
const probe=new THREE.PerspectiveCamera(); let cf=null; const cardPose=new Map(), cfV=new THREE.Vector3();
function lotBox(pid){ const g=groupOf[pid], B=curB(), r=B[pid]; if(!g||!r) return null; const p=plotPos(pid,r), two=TYPES[r.t]&&TYPES[r.t].size===2, R=two?8.6:(PLOTS[pid]?.half&&TYPES[r.t]?.size!=='full'?2.6:4.3);
  const b=new THREE.Box3(), ob=new THREE.Box3(); const parts=[]; g.traverse(o=>{ if(!o.isMesh||!o.visible||o.isSprite) return; ob.setFromObject(o,false); if(ob.max.y-ob.min.y<.25&&ob.max.y<.4) return; b.union(ob); parts.push(ob.clone()); }); b.parts=parts;   // 地面、草皮這種扁平的不算，只框建築本身
  if(b.isEmpty()) b.setFromCenterAndSize(new THREE.Vector3(p.x,1,p.z),new THREE.Vector3(3,2,3));
  b.min.x=Math.max(b.min.x,p.x-R); b.max.x=Math.min(b.max.x,p.x+R); b.min.z=Math.max(b.min.z,p.z-R); b.max.z=Math.min(b.max.z,p.z+R); b.min.y=Math.max(b.min.y,0); b.max.y=Math.min(b.max.y,9.5);
  if(b.parts) for(const q of b.parts) q.intersect(b);   // 每個零件各自的框（比整個大框貼身，建築不會被縮得太小）
  return b; }
window.__lotBox=lotBox;
/* 12-10 家長：卡片打開時縮放、或佔兩格的建築，整棟明顯變形（大 BUG）。
   原因：舊做法每一格用 camera.zoom（最低 .3，等於把鏡頭變成超廣角）和 setViewOffset（偏軸）把建築塞進空位，越縮越像魚眼。
   新做法：鏡頭的視角、比例都不動，只算一次「鏡頭要退多遠、往哪裡挪」讓整棟落在沒被卡片擋住的空間，用原本的飛行慢慢過去；
   之後小朋友縮放、旋轉都是正常的鏡頭，不會再變形。 */
const fitR=new THREE.Vector3(), fitU=new THREE.Vector3(), fitC=new THREE.Vector3(), fitD=new THREE.Vector3();
function cardFreeRect(sh){ const W=innerWidth,H=innerHeight, sr=sh.getBoundingClientRect(), top=document.querySelector('.top').getBoundingClientRect().bottom+8, dock=document.querySelector('.dock').getBoundingClientRect().top-8;
  let fx0,fx1,fy0,fy1;
  if(sh.classList.contains('side')){ fx0=sr.right+14; fx1=W-(TM.on?96:16); fy0=top; fy1=dock; }
  else { fx0=14; fx1=W-14; fy0=top; fy1=sr.top-10; }
  if(fx1-fx0<80||fy1-fy0<80) return null;
  return {nx:(fx0+fx1)/W-1, ny:1-(fy0+fy1)/H, hx:(fx1-fx0)/W*.92, hy:(fy1-fy0)/H*.9}; }   // NDC：中心和半寬、半高（留一點邊）
function cardFitPose(box,dir,fr){ box.getCenter(fitC); fitD.copy(dir).normalize();
  let d=20;   // 12-26 家長：每次點同一棟都要一樣 → 從固定的距離開始算，不看鏡頭現在在哪裡
  probe.fov=camera.fov; probe.aspect=camera.aspect; probe.near=.1; probe.far=2000; probe.zoom=1; probe.clearViewOffset(); probe.updateProjectionMatrix();
  let x0,x1,y0,y1;
  const shoot=()=>{ probe.position.copy(fitC).addScaledVector(fitD,d); probe.lookAt(fitC); probe.updateMatrixWorld();
    x0=1e9;x1=-1e9;y0=1e9;y1=-1e9; const L=box.parts&&box.parts.length?box.parts:[box];
    for(const q of L){ if(q.isEmpty()) continue; for(let i=0;i<8;i++){ cfV.set(i&1?q.max.x:q.min.x,i&2?q.max.y:q.min.y,i&4?q.max.z:q.min.z).project(probe); x0=Math.min(x0,cfV.x); x1=Math.max(x1,cfV.x); y0=Math.min(y0,cfV.y); y1=Math.max(y1,cfV.y); } } };
  for(let it=0;it<5;it++){ shoot(); const s=Math.max((x1-x0)/2/fr.hx,(y1-y0)/2/fr.hy); d=THREE.MathUtils.clamp(d*s,3,controls.maxDistance*.9); if(Math.abs(s-1)<.02) break; }
  shoot();
  // 把整棟的中心挪到空位的中心：鏡頭和注視點一起平移（不偏軸、不變焦）
  const th=Math.tan(THREE.MathUtils.degToRad(probe.fov/2)); fitR.setFromMatrixColumn(probe.matrixWorld,0); fitU.setFromMatrixColumn(probe.matrixWorld,1);
  const dx=fr.nx-(x0+x1)/2, dy=fr.ny-(y0+y1)/2;
  const t=fitC.clone().addScaledVector(fitR,-dx*d*th*probe.aspect).addScaledVector(fitU,-dy*d*th);
  return {t,p:t.clone().addScaledVector(fitD,d)}; }
function cardFrameTick(dt){ const sh=document.getElementById('sheet'); const pid=sh.classList.contains('on')&&sh.dataset.pid;
  showSpring(pid);if(!pid||!groupOf[pid]){ cf=null; return; }
  if(camera.view&&camera.view.enabled){ camera.clearViewOffset(); camera.updateProjectionMatrix(); }   // 建築卡片不用偏軸（會變形）
  if(cf&&cf.pid===pid&&cf.done) return;   // 對準過了：之後鏡頭完全交給小朋友
  if(cf&&cf.pid!==pid) cf=null;
  cf=cf||{pid,wait:0}; if(++cf.wait<2) return;   // 等卡片排版好（一兩格）再量空位
  const B=curB(), fr=cardFreeRect(sh); if(!fr){ cf={pid,done:1}; return; }
  /* 12-26 07:31 家長：介紹打開時，同一棟建築每次都是同一個角度、同樣遠近（打開以後一樣可以自己轉、自己縮放） */
  const wt=cf.wait; if(fly?.pid!==pid) flyTo(plotPos(pid,B[pid]),B[pid].t,pid); cf={pid,wait:wt};
  const key=[pid,B[pid].t,B[pid].lv,...[fr.nx,fr.ny,fr.hx,fr.hy].map(v=>v.toFixed(2)),camera.aspect.toFixed(2)].join(); let pose=cardPose.get(key);
  if(!pose){ const g=groupOf[pid], s=g.scale.clone(); g.scale.set(1,1,1); g.updateWorldMatrix(true,true); const box=lotBox(pid); g.scale.copy(s); if(!box){ cf={pid,done:1}; return; }   // 點下去建築會彈一下，量的時候先放回原本大小
    pose=cardFitPose(box,fly.p1.clone().sub(fly.t1),fr); cardPose.set(key,pose); }
  if(fly){ fly.t1=pose.t.clone(); fly.p1=pose.p.clone(); }   // 正在飛過去：直接改終點，不會飛兩次
  else { stopFollow(); fly={t0:controls.target.clone(),p0:camera.position.clone(),t1:pose.t,p1:pose.p,k:0}; }
  cf={pid,done:1}; }
/* ---------- 點到人物：鏡頭拉近、跟著他走（家長 11-19 17:18）；點別的地方、按「看全城」或箭頭就停 ---------- */
let follow=null, followDrag=null, vipNowT=0;
const followTouches=new Map(); let followPinch=false;
function zoomFollow(factor){if(follow) follow.distance=THREE.MathUtils.clamp(follow.distance*factor,1.2,12);}
canvas.addEventListener('wheel',e=>{if(follow){e.preventDefault();zoomFollow(Math.exp(e.deltaY*(e.deltaMode===1?.04:.002)));}},{passive:false});
canvas.addEventListener('pointerdown',e=>{if(e.pointerType==='touch'){followTouches.set(e.pointerId,[e.clientX,e.clientY]);if(follow&&followTouches.size>=2){followPinch=true;pd=null;clearTimeout(lpTimer);}}});
canvas.addEventListener('pointermove',e=>{if(!followTouches.has(e.pointerId))return;const a=[...followTouches.values()];followTouches.set(e.pointerId,[e.clientX,e.clientY]);const b=[...followTouches.values()];if(follow&&a.length===2){const d=Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]),n=Math.hypot(b[0][0]-b[1][0],b[0][1]-b[1][1]);if(n>5&&d>5)zoomFollow(d/n);}});
for(const ev of ['pointerup','pointercancel','pointerleave'])canvas.addEventListener(ev,e=>{followTouches.delete(e.pointerId);if(!followTouches.size)followPinch=false;});
// Character faces local +Z; its anatomical right is local -X.
const FOLLOW_AZIMUTH=Math.PI/4, FOLLOW_ELEVATION=8*Math.PI/180, FOLLOW_DISTANCE=3.6;   /* 家長 11-27 12:23：跟著小人物的鏡頭低一點、接近平視（原本 25 度） */
const followTarget=new THREE.Vector3(), followOffset=new THREE.Vector3(), followWant=new THREE.Vector3();
window.__wcTapPerson=p=>{ if(p) followPerson(p); };
function followPerson(p){ if(document.querySelector('.sheet.on,.tree')) UI.closeSheet();   /* 一次只開一個介面 */
  fly=null; selPid=null; setHi([]);
  if(!follow) follow={p,enabled:controls.enabled,distance:FOLLOW_DISTANCE,yaw:0,elev:FOLLOW_ELEVATION}; else follow.p=p;
  controls.enabled=false; controls.minDistance=.3; controls.maxPolarAngle=1.46;
  if(UI&&UI.toast) UI.toast('用手指滑可以轉鏡頭');
  leaveB.hidden=false; vipNowT=0;
}
const leaveB=document.getElementById('leaveB'); leaveB.innerHTML=UI.zt('離開');
function stopFollow(){ if(follow){ cine.clear(); controls.enabled=true; follow=null; followDrag=null; controls.minDistance=1.2; controls.maxPolarAngle=1.25; leaveB.hidden=true; vipNowT=0; } }
/* 按「離開」：鏡頭留在原地，太低或太近的時候慢慢抬高、退後一點（不然一動手指畫面會跳一下） */
leaveB.onclick=()=>{ if(!follow) return; stopFollow();
  const t1=controls.target.clone(); t1.x=Math.max(-44,Math.min(44,t1.x)); t1.z=Math.max(-32,Math.min(36,t1.z)); t1.y=Math.max(0,Math.min(2.5,t1.y));
  const sp=new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)); sp.radius=Math.max(sp.radius,5); sp.phi=Math.min(sp.phi,1.2);
  fly={t0:controls.target.clone(),p0:camera.position.clone(),t1,p1:t1.clone().add(new THREE.Vector3().setFromSpherical(sp)),k:0}; };
/* 左上角按市長、Avery 那一列：直接去找他；在建築裡面就飛到那棟建築 */
function findVip(k){ const v=LIFE&&LIFE.vipStatus().find(x=>x.key===k); if(!v){ UI.toast('市長還在準備中，等一下再看'); return; }
  UI.cancelMove(); UI.closeSheet();
  if(!v.inside&&v.P.obj.visible){ followPerson(v.P); return; }
  const B=curB(); if(v.pid&&B[v.pid]){ setHi([]); flyTo(plotPos(v.pid,B[v.pid]),B[v.pid].t); } }
document.getElementById('vnM').onclick=()=>findVip('mayor'); document.getElementById('vnA').onclick=()=>findVip('avery');
/* 12-23 家長：測試頁的實景不要任何遊戲介面 → ?clean=1（要和 ?dev=1 一起）：介面收起來，鏡頭自動對著市長和 Avery，手指一樣可以轉、可以縮放 */
const CLEAN=(q=>q.get('dev')==='1'&&q.get('clean')==='1')(new URLSearchParams(location.search)), cleanMid=new THREE.Vector3();
if(CLEAN) document.body.classList.add('clean');
function cleanTick(){ if(follow||!LIFE) return; const v=LIFE.vipStatus().find(x=>x.key==='mayor'); if(v&&v.P.obj.parent&&v.P.obj.visible) followPerson(v.P); }
/* 12-26 優化：市長、Avery 都不在畫面裡，或小到看不清楚時，裙子、手臂、圍巾這些細節不用每一格重算（動作照樣演） */
const PREWARM=window.__prewarm=createPrewarm({renderer,scene,camera});
const hideP=new THREE.Vector3(); let vipPs=null;
function vipHidden(){ if(follow) return false; if(!vipPs||vipPs.length<2||vipPs.some(P=>!P.obj.parent)) vipPs=LIFE.walkers.filter(w=>w.P.mayor||w.P.avery).map(w=>w.P); if(vipPs.length<2) return false;
  for(const P of vipPs){ P.obj.getWorldPosition(hideP); hideP.y+=.4; const d=hideP.distanceTo(camera.position); if(d<6) return false; if(d>70) continue; hideP.project(camera); if(hideP.z<1&&Math.abs(hideP.x)<1.25&&Math.abs(hideP.y)<1.25) return false; } return true; }
const cine=createCine(), actView=createActView();   // 12-24 家長：做動作時鏡頭不要被擋住（act_view.js）
function followTick(dt){
  cine.pre(camera,controls);   // 12-25 秀東西的時候鏡頭推近（act_view.js）
  if(CLEAN) cleanTick();
  if(!follow) return false;
  const o=follow.p.obj; if(!o.parent){ stopFollow(); return false; }
  /* 家長 12-02：跟隨的人走進建築（開始淡掉、看不見）時，鏡頭停在門外等，不跟著鑽進建築裡（會變黑）；人走出來再繼續跟 */
  let hidden=!o.visible||!!follow.p._fm; for(let q=o.parent;q&&!hidden;q=q.parent) if(!q.visible) hidden=true;
  /* 12-22：人在建築裡面的時候，鏡頭停在門外，但一樣可以轉、可以縮放 */
  if(hidden){ const q=follow.seen||(follow.seen=[follow.yaw,follow.elev,follow.distance]), dy=follow.yaw-q[0], de=follow.elev-q[1], dz=follow.distance/q[2];
    if(dy||de||dz!==1){ q[0]=follow.yaw; q[1]=follow.elev; q[2]=follow.distance; const sp=new THREE.Spherical().setFromVector3(followOffset.copy(camera.position).sub(controls.target));
      sp.theta+=dy; sp.phi=THREE.MathUtils.clamp(sp.phi-de,.5,1.46); if(dz!==1) sp.radius=THREE.MathUtils.clamp(sp.radius*dz,2,20); camera.position.copy(controls.target).add(followOffset.setFromSpherical(sp)); }
    return true; }
  follow.seen=null;
  o.getWorldPosition(followTarget); followTarget.y+=Math.min(.62,(follow.p.h||.8)*.75);   /* 12-06 家長：居民鏡頭壓低：看的高度跟著人的身高（小孩比較矮，原本固定 .62 會從頭上往下看） */
  if(CLEAN){ const a=LIFE.vipStatus().find(x=>x.key==='avery'); if(a&&a.P.obj.visible&&a.P.obj.parent){ a.P.obj.getWorldPosition(cleanMid); cleanMid.y+=.45; if(cleanMid.distanceTo(followTarget)<2.2) followTarget.lerp(cleanMid,.5); } }
  /* 家長 12-02：人走進建築的地（去店裡、上台階、坐椅子）時，鏡頭改站在「建築外面那一側」看著他，
     不再站在他前面（他朝門走的時候，前面就是建築裡面，鏡頭會鑽進牆裡變黑）；也抬高一點看得到門口 */
  const vv=LIFE&&LIFE.visitOf&&LIFE.visitOf(follow.p), inYard=!!vv&&(vv.phase!=='go'||vv.i>=vv.bi), vg=vv&&groupOf[vv.pid]||CLEAN&&Object.values(window.__nlAll||{}).map(p=>groupOf[p]).find(Boolean);   // 測試畫面：走路時也站在房子外側看，不會鑽進房子
  /* 12-24 家長：市長、Avery 做動作時，鏡頭在建築正前方，自動挑沒有東西擋住、看得到臉的角度（原本從 42 度高的地方看，只看到頭頂） */
  const acting=vv&&vv.phase==='stay'&&!CLEAN&&!vv.G.inside&&(follow.p.mayor||follow.p.avery)&&groupOf[vv.pid];
  const fashionAct=!!acting&&(vv.gname==='schoolAwards'||vv.gname==='vipShop'&&['shoe','clothing'].includes(curB()[vv.pid]?.t));
  if(acting){ const S=LIFE.reviewState(), ppl=[S.m,S.a].filter(w=>w?.vis&&w.vis.pid===vv.pid&&w.vis.phase==='stay'&&w.P.obj.visible&&w.P.obj.position.distanceTo(o.position)<1.7).map(w=>({obj:w.P.obj,body:w.P.actBody,mayor:!!w.P.mayor}));
    if(ppl.length){ followTarget.set(0,0,0); for(const q of ppl) followTarget.add(whereIs(q,cleanMid)); followTarget.divideScalar(ppl.length); followTarget.y+=.36; }
    const cu=closeUp(), dist=follow.distance*(1-(cu?cu.k*(1-CLOSE):0)); if(cu&&cu.at.distanceTo(followTarget)<1.5) followTarget.lerp(cu.at,cu.k*.85);
    const st=vv.G.stage, front=groupOf[vv.pid].rotation.y+(st?.[2]||0), near=[groupOf[vv.pid],...Object.values(groupOf).filter(q=>q&&q!==groupOf[vv.pid]&&q.position.distanceTo(followTarget)<7)];
    const w=actView.tick(dt,{groups:near,people:ppl.length?ppl:[{obj:o,body:follow.p.actBody,mayor:!!follow.p.mayor}],at:followTarget,front,dist,id:vv});
    const el=THREE.MathUtils.clamp(w.el+follow.elev-FOLLOW_ELEVATION,8*Math.PI/180,70*Math.PI/180), dir=w.yaw+follow.yaw, hz=dist*Math.cos(el);
    followOffset.set(Math.sin(dir)*hz,dist*Math.sin(el),Math.cos(dir)*hz); follow.vang=null;
  } else if(vg&&(inYard||CLEAN)){
    vg.getWorldPosition(followWant); let ang=Math.atan2(followTarget.x-followWant.x,followTarget.z-followWant.z);
    if(Math.hypot(followTarget.x-followWant.x,followTarget.z-followWant.z)<.4) ang=vg.rotation.y;   // 人在建築正中間時，看正門那一側
    const yard=CLEAN&&!(inYard&&(vv.gname==='yardScope'||curB()[vv.pid]?.t!=='mayor')); if(yard&&inYard) ang=vg.rotation.y;   // 測試畫面：從大門那一側看整個庭院
    if(follow.vang==null) follow.vang=ang; follow.vang+=Math.atan2(Math.sin(ang-follow.vang),Math.cos(ang-follow.vang))*(1-Math.exp(-dt*2));
    const el=yard?Math.max(follow.elev+18*Math.PI/180,20*Math.PI/180):Math.max(follow.elev,42*Math.PI/180), dd=yard?follow.distance:Math.max(follow.distance,5), dir=follow.vang+follow.yaw+(yard?-.08:.35), hz=dd*Math.cos(el);
    followOffset.set(Math.sin(dir)*hz,dd*Math.sin(el),Math.cos(dir)*hz);
  } else {
  follow.vang=null;
  const el=follow.elev, az=FOLLOW_AZIMUTH-follow.yaw,   /* 12-05 家長：左右拖曳的方向要跟大畫面一樣（原本相反） */ horizontal=follow.distance*Math.cos(el);   /* yaw、elev：拖曳轉出來的角度 */
  followOffset.set(-horizontal*Math.sin(az),follow.distance*Math.sin(el),horizontal*Math.cos(az));
  followOffset.applyAxisAngle(THREE.Object3D.DEFAULT_UP,o.rotation.y);
  }
  followWant.copy(followTarget).add(followOffset);
  const k=CLEAN&&(follow.n=(follow.n||0)+1)<4?1:1-Math.exp(-dt*6);   // 測試畫面一開始直接到位，不用等鏡頭飛過去
  controls.target.lerp(followTarget,k); camera.position.lerp(followWant,k);
  cine.post(camera,controls,dt,!!acting&&(fashionAct||!followDrag),fashionAct?Infinity:undefined);
  return true;
}
// 移動範圍限制：不會把城市拖出畫面
/* 左右箭頭：沿著鏡頭的左右方向滑動，距離跟著鏡頭遠近 */
function panBy(dx,dz=0){ stopFollow(); const fwd=new THREE.Vector3().subVectors(controls.target,camera.position); fwd.y=0; fwd.normalize(); const right=new THREE.Vector3(-fwd.z,0,fwd.x);
  const dist=camera.position.distanceTo(controls.target)*.28, t1=controls.target.clone().addScaledVector(right,dist*dx).addScaledVector(fwd,dist*dz);
  t1.x=Math.max(-44,Math.min(44,t1.x)); t1.z=Math.max(-32,Math.min(36,t1.z)); const dv=t1.clone().sub(controls.target);
  fly={t0:controls.target.clone(),p0:camera.position.clone(),t1,p1:camera.position.clone().add(dv),k:0}; }
function glideTo(g){ stopFollow(); const t1=new THREE.Vector3(Math.max(-44,Math.min(44,g.x)),controls.target.y,Math.max(-32,Math.min(36,g.z))), dv=t1.clone().sub(controls.target);
  fly={t0:controls.target.clone(),p0:camera.position.clone(),t1,p1:camera.position.clone().add(dv),k:0}; }
document.getElementById('panL').onclick=()=>panBy(-1); document.getElementById('panR').onclick=()=>panBy(1); document.getElementById('panU').onclick=()=>panBy(0,1); document.getElementById('panD').onclick=()=>panBy(0,-1);
/* 11-26：近平面跟著鏡頭距離調（遠看時深度更精準，比較不會有兩片東西搶著顯示的閃爍；拉近時也不會被切掉） */
let nearNow=1; function fitNear(){ const d=camera.position.distanceTo(controls.target), n=Math.max(.2,Math.min(6,d*.12)); if(Math.abs(n-nearNow)/nearNow>.08){ nearNow=n; camera.near=n; camera.updateProjectionMatrix(); } }
controls.addEventListener('change',()=>{ if(follow) return;   /* 跟著人走的時候不夾範圍，不然人走到邊邊鏡頭會被拉開 */
  const t=controls.target; t.x=Math.max(-44,Math.min(44,t.x)); t.z=Math.max(-32,Math.min(36,t.z)); t.y=Math.max(0,Math.min(2.5,t.y)); });

/* 12-22 家長問畫面會不會被壓扁：一律用畫布「真正顯示的大小」算比例（iPad 轉方向、Safari 工具列縮放時 innerHeight 會慢一拍，那一下畫面可能被拉扁） */
function resize(){ const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight; renderer.setSize(w,h,false); camera.aspect=w/h; camera.fov=w/h<1?44:32; camera.updateProjectionMatrix(); UI.shiftView(); }
addEventListener('resize',resize); resize();
if(window.ResizeObserver) new ResizeObserver(()=>{ const z=renderer.getSize(new THREE.Vector2()); if(Math.abs(z.x-canvas.clientWidth)>1||Math.abs(z.y-canvas.clientHeight)>1) resize(); }).observe(canvas);
const previewAquarium=new URLSearchParams(location.search).get('aquarium')==='1';
if(previewAquarium){
  const pid=TEST_LAYOUT.aquarium, button=document.getElementById('tmB');
  TM.on=true; TM.b={[pid]:{t:'aquarium',lv:1}};
  button.hidden=false; button.style.display=''; button.classList.add('on'); button.textContent='離開測試';
  const pos=plotPos(pid,TM.b[pid]);
  controls.target.set(pos.x,2,pos.z); camera.position.set(pos.x+4,6.5,pos.z+10.8); controls.update();
}
const previewPlaza=new URLSearchParams(location.search).get('plaza')==='1';
const previewHall=new URLSearchParams(location.search).get('hallchristmas')==='1';
const previewMayor=new URLSearchParams(location.search).get('mayorchristmas')==='1';
if(previewPlaza || previewHall || previewMayor){
  const pk=previewMayor?'mayor':previewHall?'hall':null;
  const pid=pk?TEST_LAYOUT[pk]:'HEX-025', button=document.getElementById('tmB');
  const hallLevel = Number(new URLSearchParams(location.search).get(previewMayor?'mayorlv':'halllv'));
  const lv = Number.isInteger(hallLevel) && hallLevel >= 1 && hallLevel <= 5 ? hallLevel : 5;
  const building=pk?{...S.b[pid],t:pk,lv}:{t:'plaza',lv:1};
  TM.on=true; TM.b={...S.b,[pid]:building};
  button.hidden=false; button.style.display=''; button.classList.add('on'); button.textContent='離開測試';
  const pos=plotPos(pid,building);
  controls.target.set(pos.x,pk?2.3:2.1,pos.z); camera.position.set(pos.x+5.2,9.5,pos.z+12.5); controls.update();
}
/* 測試用：?nl=all 把所有建築種類都放出來（每種各一棟）。12-09 夜間投射燈系統（lights.js）已拿掉，改用窗戶燈和路燈 */
if(new URLSearchParams(location.search).get('nl')==='all'){
  const button=document.getElementById('tmB'), want=(new URLSearchParams(location.search).get('types')||'').split(',').filter(Boolean);
  /* 12-26 22:40 家長：全部放進去看看 → full=1：48 種全部、都升到最高級，剩下的空地也蓋滿（測最重的城市） */
  const full=new URLSearchParams(location.search).get('full')==='1', lvq=Number(new URLSearchParams(location.search).get('nllv'))||(full?9:1);
  const B={}; window.__nlAll={};
  (async()=>{
    const D=await import('./data.js?v=m1211');
    let types=want.length?want:Object.keys(D.TYPES);
    /* 照正式版的分區放：指定地點的先放（機場、碼頭⋯），再來佔兩格的；分區對的空地優先，別人指定的地最後才用 */
    const only=D.TILE_ONLY, sure=t=>Object.values(only).some(v=>v.includes(t)), rankT=t=>D.TYPES[t]?.size===2?(sure(t)?0:1):sure(t)?2:3;
    const rankP=(t,pid)=>{ const p=D.PLOTS[pid], o=only[p.tile]; return o?(o.includes(t)?0:3):p.zone===D.TYPES[t].zone?1:2; }, near=k=>Math.abs(parseInt(k.slice(4))-26);
    /* 佔兩格的先放，不然最後找不到相連的空地（動物園、天文台、機場以前都沒放進去） */
    types=[...types].sort((a,b)=>rankT(a)-rankT(b)); if(full) for(let k=1;k<12;k++) for(const t of Object.keys(D.TYPES)) if((D.TYPES[t].max||1)>k&&!want.length) types.push(t);
    for(const t of types){ if(!D.TYPES[t]) continue;
      for(const pid of Object.keys(D.PLOTS).sort((m,n)=>rankP(t,m)-rankP(t,n)||near(m)-near(n))){ if(B[pid]) continue; const c=D.canPlace(B,t,pid,true); if(c.why) continue;
        const rec={t,lv:Math.min(lvq,D.TYPES[t].maxLv||1)}; if(D.TYPES[t].size===2&&c.occ?.length) rec.occ=c.occ; else if(D.TYPES[t].size===2) continue;
        if(D.PLOTS[pid].half&&D.TYPES[t].size!=='half'&&D.TYPES[t].size!==2) continue;
        B[pid]=rec; window.__nlAll[t]=pid; break; } }
    /* 12-26 10:27 家長：試玩網址點建築沒有介紹 → 存檔裡沒有這些建築，卡片打不開。照「測試模式」換一份測試的城市（不存檔） */
    TM.bak=JSON.parse(JSON.stringify(D.S)); D.SB.on=true; for(const k of Object.keys(D.S.b)) delete D.S.b[k]; Object.assign(D.S.b,B); D.S.stars=9999; UI.refreshTop();
    TM.on=true; TM.b=D.S.b; button.hidden=false; button.style.display=''; button.classList.add('on'); button.textContent='離開測試'; renderCity();
  })();
}
/* 夜晚打燈試做用：?nl=1 一次放市政廳（Lv3）、鞋店、服飾店、動物園，看傍晚和晚上的燈 */
if(new URLSearchParams(location.search).get('nl')==='1'){
  const button=document.getElementById('tmB'), lv=Number(new URLSearchParams(location.search).get('nllv'))||3;
  TM.on=true; TM.b={...S.b,'HEX-026':{t:'hall',lv},'HEX-045-A':{t:'shoe',lv:1},'HEX-045-B':{t:'clothing',lv:1},'HEX-011':{t:'zoo',lv:1,occ:['HEX-012']}};
  button.hidden=false; button.style.display=''; button.classList.add('on'); button.textContent='離開測試';
}
renderCity();
let airZ=0, airF=1;
let SLEIGH=null; try{ SLEIGH=initSleighFlight({scene,curB,plotPos,camera}); }catch(e){ console.warn('sleigh init',e); }
const vipRows=[['mayor',document.getElementById('vnM')],['avery',document.getElementById('vnA')]].map(([k,el])=>({k,el,w:el.querySelector('.vw'),a:el.querySelector('.va')}));
const putHTML=(el,h)=>{ if(el._h!==h){ el._h=h; el.innerHTML=h; } };
let LIFE=null; window.__life=()=>LIFE; if(new URLSearchParams(location.search).get('dev')==='1') window.__wc={get anims(){ return L.anims; },hexes,THREE,camera,controls,groupOf,plotPos,TM,renderCity,lotIcon,readyLotIcon,get follow(){ return !!follow; }, followP:p=>followPerson(p), followTick:dt=>followTick(dt), get renderer(){ return renderer; }, lotIcon, readyLotIcon, get UI(){ return UI; }, tapBuilding, tapPlot, flyTo, scene, bakeAll:()=>{ bakeSome(1e9); return {left:bakeQ.length, wait:Object.values(lots).filter(o=>o.wait).length}; }};   /* 11-27：測試用（網址加 ?dev=1 才有） */ try{ LIFE=initLife({scene,hexes,R:RR,riverX,camera,sun,hemi,sea,fog:scene.fog,UI:()=>UI,curB,TM,tagsEl,target:()=>controls.target,ver:()=>cityVer,lotGroup:pid=>groupOf[pid]}); }catch(e){ console.error(e); }


if(new URLSearchParams(location.search).get('handwalk')==='1'){   /* 測試用：走路牽手。等市長的家蓋好、人物排好再開始 */
 let n=0; const iv=setInterval(()=>{ if(++n<200&&!(LIFE&&window.__nlAll?.mayor&&++LIFE._hw>6)){ if(LIFE&&LIFE._hw==null) LIFE._hw=0; return; } clearInterval(iv);
  const leader=LIFE?.previewHandWalk();
  if(leader){ LIFE.setNight(0); followPerson(leader); follow.distance=2.5; follow.elev=.4; follow.yaw=FOLLOW_AZIMUTH; follow.focusHeight=.32; followTick(1); controls.update(); }
 },250);
}
const NY=initNewYear({life:()=>LIFE,UI,scene,camera,controls,renderer,groupOf,curB,stopFollow:()=>{ stopFollow(); fly=null; setHi([]); },flyTo:p=>flyTo(p),busy:()=>!!fly||UI.isMoving()}); if(new URLSearchParams(location.search).get('dev')==='1') window.__ny=NY;
if(FPSBOX) import('./speedtest.js?v=3').then(m=>m.initSpeedTest({renderer,camera,controls,lots,life:()=>LIFE,tap:P=>followPerson(P),home:()=>flyTo(null),setNear:r=>{ nearR=r; nearTick=0; },getNear:()=>nearR,getPR:()=>prNow,setPR:v=>{ prNow=v; renderer.setPixelRatio(v); }}));   /* 測試版專用 */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clk=new THREE.Clock(); const v3=new THREE.Vector3();
/* 11-25：鏡頭看不到的建築，裡面的小動畫、旗子不用動（看得到的照常動） */
const frus=new THREE.Frustum(), pv=new THREE.Matrix4(), lotSeen={}; let shadowTick=0;
function updateSeen(){ pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse); frus.setFromProjectionMatrix(pv); for(const id in lots) lotSeen[id]=frus.intersectsSphere(lots[id].c); }
/* 12-26 23:06 家長：跟著人看的時候只畫附近的建築（iPad 量過：全部畫 48～55，只畫附近 60）。離開跟隨就全部畫回來。
   裡面有燈的建築（廣場、市政廳、市長的家）不藏：燈的數量一變，全部材質要重新準備，反而會停一下 */
let nearR=18, nearTick=0; const nearHid=new Set();
function nearOnly(){ if(!follow||!nearR||window.__bench?.all){ if(nearHid.size){ for(const G of nearHid) G.visible=true; nearHid.clear(); } return; }
  if((nearTick++%10)===0){ const P=follow.p.P?.obj||follow.p.obj; if(!P) return; P.getWorldPosition(dv); const x=dv.x, z=dv.z;
    for(const id in groupOf){ const G=groupOf[id], o=lots[id]; if(!o||!o.baked||o.wait) continue; if(o.lit===undefined){ o.lit=false; G.traverse(q=>{ if(q.isLight) o.lit=true; }); } if(o.lit) continue;
      const d=Math.hypot(o.c.center.x-x,o.c.center.z-z), h=nearHid.has(G); if(!h&&G.visible&&d>nearR+1.5){ G.visible=false; nearHid.add(G); } else if(h&&d<nearR){ G.visible=true; nearHid.delete(G); } }
    for(const G of nearHid) if(!G.parent) nearHid.delete(G); }
  for(const id in groupOf) if(nearHid.has(groupOf[id])) lotSeen[id]=false; }
const seen=o=>!o.__lot||lotSeen[o.__lot]!==false;
let seaTick=0, lvFrame=0, detailTick=0; const dv=new THREE.Vector3(), DETAIL_K=.0022;
let ambTick=0; const ambList=[];
/* 12-05 家長「進行優化」：畫面太卡時自動把解析度調低一點（最低 1 倍），順了再慢慢調回來（最高 1.5 倍）。
   每 2 秒看一次平均一格花多久：超過 1/30 秒就降、低於 1/50 秒就升 */
const PR_MAX=Math.min(devicePixelRatio,1.5), PR_MIN=Math.min(1,PR_MAX); let prNow=PR_MAX, prAcc=0, prN=0, prLast=performance.now();
/* 12-25 家長：玩到後來有點發熱 → 沒在碰螢幕時每秒畫 30 次就好（少一半的力氣）；手指在轉畫面、鏡頭在飛、升級畫面時照樣 60 次。
   網址加 ?cool=0 可以關掉，用來比較 */
const COOL=new URLSearchParams(location.search).get('cool')!=='0'; let touchT=performance.now(), frameT=-1e9, cooled=false;
for(const e of ['pointerdown','pointermove','wheel','keydown']) addEventListener(e,ev=>{ if(e==='pointermove'&&ev.pointerType==='mouse'&&!ev.buttons) return; touchT=performance.now(); },{capture:true,passive:true});
/* 12-26 21:13 家長：看動作的時候還是有點卡 → 省電的「每秒 30 次」不可以用在看動作的時候。
   跟著人、或市長和 Avery 就在鏡頭前面時照樣 60 次；看別的地方、看全城沒碰螢幕才降到 30 次。
   機器真的跑不到 60（忽快忽慢比穩穩的 30 還卡）：先把畫質降一點點，還是不夠就固定 30 次、畫質調回來，10 分鐘後再試 */
let watchOn=false, watchTick=0, slowTill=0, prTop=PR_MAX, prKeep=0;
const watching=()=>{ if((watchTick++%10)===0) watchOn=!!follow||(!!LIFE&&!vipHidden()&&!!vipPs&&vipPs.some(P=>P.obj.visible&&P.obj.getWorldPosition(hideP).distanceTo(camera.position)<16)); return watchOn&&performance.now()>slowTill; };
function watchSlow(avg){ if(avg<=21||!watchOn||performance.now()-touchT<1500) return false; if(prNow>1.25){ prKeep=Math.max(prKeep,prNow); prNow=prTop=Math.max(1.2,prNow-.15); renderer.setPixelRatio(prNow); } else { slowTill=performance.now()+600000; prTop=PR_MAX; if(prKeep){ prNow=prKeep; prKeep=0; renderer.setPixelRatio(prNow); } } return true; }
function skipFrame(ts){ if(window.__bench) return false; const c=COOL&&!window.__review&&!fly&&!watching()&&performance.now()-touchT>1500&&!document.querySelector('.lvup'); if(c!==cooled){ cooled=c; prAcc=0; prN=0; }
  if(ts-frameT<(c?1000/30:1000/60)-4) return true; frameT=ts; return false; }
function adaptPR(){ const now=performance.now(), f=now-prLast; prLast=now; if(window.__bench){ prAcc=0; prN=0; return; } if(f>250||document.hidden) return; prAcc+=f; prN++; if(prAcc<2000) return;
  if(cooled){ const a=prAcc/prN; prAcc=0; prN=0; if(a>45&&prNow>PR_MIN){ prNow=Math.max(PR_MIN,prNow-.15); renderer.setPixelRatio(prNow); } return; }   /* 省電時本來就是一格 1/30 秒，不能當成「太卡」去降畫質 */
  const avg=prAcc/prN; prAcc=0; prN=0; if(COOL&&watchSlow(avg)) return; let next=prNow;
  if(avg>33&&prNow>PR_MIN) next=Math.max(PR_MIN,prNow-.15); else if(avg<20&&prNow<prTop) next=Math.min(prTop,prNow+.1);
  if(next!==prNow){ prNow=next; renderer.setPixelRatio(prNow); } }
window.__prNow=()=>prNow; window.__cool=()=>({watch:watchOn,cooled,pr:prNow,slow:performance.now()<slowTill});
renderer.setAnimationLoop(ts=>{
  if(springModal?.open)return;
  if(skipFrame(ts??performance.now())) return;
  adaptPR(); const BN=window.__bench, bn0=BN?performance.now():0;
  /* 家長 11-20 12:43：「蓋好了／升級」畫面打開時，後面的城市被半透明蓋住，只要每 3 格畫 1 次，手機把力氣留給彩帶和彈出動畫，不會卡 */
  if(document.querySelector('.lvup')){ if((lvFrame++%3)!==0) return; } else lvFrame=0;
  const RV=window.__review; const dt=Math.min(clk.getDelta(),.05)*(RV?.speed??1), t=RV?.clock?RV.clock(dt):clk.elapsedTime;   /* 驗收模式：慢動作、暫停（review.js） */
  followTick(dt);
  flyStep(dt); cardFrameTick(dt); fitNear();
  if(SLEIGH) try{ SLEIGH.update(t,dt); }catch(e){ SLEIGH=null; console.warn('sleigh',e); }   /* 12-12 聖誕飛天雪橇（sleigh_fly.js） */
  const musicNear=updateMusic(camera.position,groupOf[musicPid],controls.target);
  /* 12-05 家長：建築環境音（ambient.js）。音樂廳在響時環境音讓位 */
  if((ambTick++%30)===0){ const B=curB(); ambList.length=0; for(const pid in B){ if(!groupOf[pid]||!AMB.HAS(B[pid].t)) continue; const p=plotPos(pid,B[pid]); const two=TYPES[B[pid].t]&&TYPES[B[pid].t].size===2; ambList.push({key:pid,t:B[pid].t,x:p.x,z:p.z,r:two?8.5:4.4,thr:two?36:32}); } }
  AMB.tick(camera.position,controls.target,ambList,musicNear&&!musicMuted);
  if(musicControls.hidden===musicNear) musicControls.hidden=!musicNear;
  if(!reduce){
    /* 家長 11-25 17:14：海浪平常幾乎看不到（只有一開始看全城時看得到）→ 只有鏡頭拉遠看全城時才動，而且每 3 格才算 1 次 */
    if(camera.position.distanceTo(controls.target)>60&&(seaTick++%3)===0){ const p=seaGeo.attributes.position.array; for(let i=0;i<p.length;i+=3){ if(seaDeep[i/3]) continue; const x=seaBase[i], z=seaBase[i+2]; p[i+1]=Math.sin(x*.33+t*1.1)*.09+Math.cos(z*.41+t*.9)*.08+Math.sin((x+z)*.18+t*.6)*.05; } seaGeo.attributes.position.needsUpdate=true; }
    const f=(Math.sin(t*1.3)+1)/2; foam.color.setRGB(.88+.12*f,.96+.04*f,1); foam2.color.setRGB(.6+.1*f,.92,.95);
    for(const g of pulses){ if(g.material.transparent) g.material.opacity=.18+.22*(Math.sin(t*2.2)+1)/2; else g.position.y+=Math.sin(t*3)*.002; }
    hiMat.opacity=.3+.3*(Math.sin(t*4)+1)/2;
    updateSeen(); nearOnly();
    for(const fl of L.flags){ if(!seen(fl)) continue; const p=fl.m.geometry.attributes.position; for(let i=0;i<p.count;i++){ const x=fl.base[i*3]; p.array[i*3+2]=Math.sin(x*9-t*4)*.04*x/.55; } p.needsUpdate=true; }
    for(const sp of L.spinners) sp.rotation.y+=dt*.35*(LIFE?LIFE.boostOf(sp):1);
    for(const r of rotors) r.rotation.z+=dt*1.6*(LIFE?LIFE.boostOf(r):1);                                         // 風車葉片、抽水機輪子
    blinkers.concat(sewBlink,trashBlink).forEach((b,i)=>{ if(b.material) b.material.emissiveIntensity=Math.sin(t*3+i*1.7)>0?1:.15; });
    for(const d of L.drops) d.d.position.copy(d.curve.getPoint((t*.7+d.o)%1));
    L.animPuffs(t);                                                                    // 煙一團一團往上飄
    for(const f of L.anims) if(seen(f)) f(t,dt);                                                   // 建築裡的小動畫（時鐘、鐘、波紋、蝴蝶、鞦韆…）
    animBinLids(t);                                                                     // 回收桶輪流掀蓋
  } else L.animPuffs(0);
  for(let i=bounces.length-1;i>=0;i--){ const b=bounces[i]; b.t+=dt; const e=Math.sin(Math.PI*Math.min(1,b.t/.7))*Math.exp(-b.t*1.5); b.g.scale.set(1+.04*e,1+.14*e,1+.04*e); if(b.t>.8){ b.g.scale.set(1,1,1); bounces.splice(i,1); } }
  if(bakeQ.length) bakeSome(8);
  /* 家長 11-28 加速：每 6 格檢查一次，鏡頭很遠時小到只剩兩三個點的小零件先不畫（拉近就出現） */
  if((detailTick++%6)===0){ const cp=camera.position; for(const id in lots){ const o=lots[id]; if(!o.detail||lotSeen[id]===false) continue;
    for(const d of o.detail){ const m=d[0]; m.getWorldPosition(dv); const show=d[1]>cp.distanceTo(dv)*DETAIL_K;   /* 12-10 家長：人物快速閃動。原本每 6 格把「被別的程式藏起來的東西」（在建築裡面的人、換掉的髮型）也打開一格 → 只打開自己藏起來的 */
      if(!show&&m.visible){ m.visible=false; d[2]=1; } else if(show&&d[2]){ d[2]=0; m.visible=true; } } } }
  /* 家長 12-03：飛機飛出去繞城市的時候，鏡頭自己稍微拉遠一點，讓小朋友看得到它起飛、降落、繞圈（只在鏡頭離機場不遠、人沒有在跟著小人時才拉） */
  { const A=window.__AIR; const want=(A&&A.fly&&!follow&&!fly&&camera.position.distanceTo(A.pos)<70&&camera.position.distanceTo(controls.target)<42)?1:0;
    airZ+=(want-airZ)*Math.min(1,dt*.7); const f=1+.55*airZ, r=f/airF;
    if(Math.abs(r-1)>.0005){ const off=camera.position.clone().sub(controls.target); const L=off.length(); if(r<1||L*r<95){ off.multiplyScalar(r); camera.position.copy(controls.target).add(off); airF=f; } } }
  if(!NY?.frame(dt)){ RV?.frame?.(dt); controls.update(); }
  /* 家長 11-28 加速：會動的東西（居民、車子、動物、建築裡會動的零件）本來就不投影子，影子只有建築和地形 →
     影子貼圖只在城市改變（蓋好、升級、拆掉、合併完、蓋好時彈一下）時重算，平常不用每 2 格重畫一次整座城 */
  if(bounces.length) shadowDirty=true;
  if(shadowDirty){ renderer.shadowMap.needsUpdate=true; shadowDirty=false; }
  // Adjust framing independently of OrbitControls distance to avoid accumulating zoom.
  const heliZoom=1/(1+(reduce||follow?0:Math.max(.45*heliCamPull(groupOf[selPid]),1.0*pierCamPull(groupOf[selPid]),1.1*(curB()[selPid]&&curB()[selPid].t==='airport'?airportCamPull():0))));   /* 12-04：船出港繞圈時鏡頭拉遠（碼頭拉得比直升機多，因為船會開到外海） */
  const wantZoom=heliZoom;   /* 12-10：卡片不再用 zoom 縮小（會變形），改成鏡頭退後 */
  if(camera.zoom!==wantZoom){ camera.zoom=wantZoom; camera.updateProjectionMatrix(); }
  if(!BN||BN.draw){ const all=renderer.shadowMap.needsUpdate&&nearHid.size; if(all) for(const G of nearHid) G.visible=true;   /* 重算影子的那一格要全部都在，不然遠處的影子會不見 */
    renderer.render(scene,camera); if(all) for(const G of nearHid) G.visible=false; }
  if(BN){ BN.n++; BN.ms+=performance.now()-bn0; }
  if(FPSBOX){ FPSN++; const nw=performance.now(); if(nw-FPST>=1000){ const i=renderer.info.render; FPSBOX.textContent=Math.round(FPSN*1000/(nw-FPST))+' fps · '+i.calls+' 次繪製 · '+Math.round(i.triangles/1000)+'k 三角形'; FPSN=0; FPST=nw; } }   /* 12-09：?fps=1 才有，量真機速度用 */
  const W=innerWidth,H2=innerHeight;
  if(LIFE) globalThis.__vipHide=!window.__review&&!NY?.run&&vipHidden();
  if(NY?.hold()){}   /* 相片還沒點掉：停在那一刻等小朋友看完 */
  else if(LIFE&&RV?.life) RV.life(LIFE,dt,t,v3,W,H2);
  else if(LIFE) LIFE.update(dt,t,v3,W,H2);
  if(activeFestival()==='xmas'&&!window.__review&&!watchOn) PREWARM.tick(dt);   /* 12-26 優化：傍晚的燈先準備好（prewarm.js） */
  NY?.after(dt,t);   /* 12-24 元旦提示卡片、拍照（newyear_event.js） */
  if(t>=vipNowT){ vipNowT=t+.25; const P=follow&&follow.p;
    for(const r of vipRows){ const now=LIFE?LIFE.vipActivity(r.k):'準備中', go=now.startsWith('走去');   /* 「走去」放在小字那一行，大字只寫要做的事，框才不會忽大忽小 */
      putHTML(r.w,(r.k==='mayor'?UI.zt('市長'):'Avery ')+UI.zt(go?'走去':'現在')); putHTML(r.a,UI.zt(go?now.slice(2):now)); r.a.classList.toggle('long',(go?now.length-2:now.length)>5); r.el.classList.toggle('on',!!P&&!!P[r.k]); } }

  window.__xmasSpots=Math.max((window.__wcDusk??0)*.55,window.__wcNight??0,window.__wcRain?.5:0)>.02;   /* 12-24 優化：聖誕投射燈同一刻開關 */
  for(const updateLights of christmasLights) updateLights(window.__wcNight ?? 0);
  tickNightGlow(window.__wcNight ?? 0, window.__wcDusk ?? 0, !!window.__wcRain);
  if(TM.on&&tmSel&&TM.b[tmSel]){ const r=TM.b[tmSel], pos=plotPos(tmSel,r); v3.set(pos.x,TOPH(r.t,r.lv),pos.z).project(camera); tmc.style.left=((v3.x+1)/2*W+62)+'px'; tmc.style.top=((1-v3.y)/2*H2-4)+'px'; }
  for(const tg of tags){ let vis=!tg.pid||tg.pid===selPid; if(vis){ v3.copy(tg.p).project(camera); vis=v3.z<1; }   /* 11-25：沒選到的名牌不用每格算位置 */
    if(tg.vis!==vis){ tg.el.style.display=vis?'flex':'none'; tg.vis=vis; } if(vis){ tg.el.style.left=((v3.x+1)/2*W)+'px'; tg.el.style.top=((1-v3.y)/2*H2)+'px'; } }
});
window.__ready=true;
window.__T=THREE; window.__game={scene,groupOf,camera,controls,perf:()=>({calls:renderer.info.render.calls,tris:renderer.info.render.triangles,geos:renderer.info.memory.geometries,tex:renderer.info.memory.textures,meshes:countMeshes(scene),lots:Object.keys(lots).length,baked:{...PERF}}),TM,S,renderCity,curB,flyTo,plotPos,lotIcon,readyLotIcon,UI:()=>UI,look:(x,z,dx,dy,dz)=>{ fly=null; controls.minDistance=.3; controls.target.set(x,.4,z); camera.position.set(x+dx,dy,z+dz); controls.update(); },cam:(pid,dx,dy,dz,lv)=>{ if(lv){ TM.b[pid].lv=lv; renderCity(); } const p=plotPos(pid,curB()[pid]); fly=null; controls.target.set(p.x,.8,p.z); camera.position.set(p.x+dx,dy,p.z+dz); controls.update(); }};
