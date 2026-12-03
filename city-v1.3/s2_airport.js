/* Winston City 第二階段：機場（2 格，東南邊交通區 HEX-049＋050；家長 2026-12-03 12:12 開始做，12:26 改版）
   只有 1 級：木星機場。
   12:26 家長指示：機場周圍（西邊、南邊、東邊、兩格中間）的馬路取消，那塊地劃給機場用 → 地面往外擴，跑道改兩條；
   航站樓入口轉向北邊有路的那一側（後面）；停機坪前面改放地勤車輛，只停 1～2 架飛機；機庫改成又高又大、門打開、飛機停在裡面。
   12-03 18:36 起：航站樓、塔台、機庫、空橋、飛機、地勤車全改用家長給的零件包（models/airport/airport-kit.glb，見下面 K()）；跑道、滑行道、地面、風向袋還是自己畫。
   上網查過的真實機場長相：跑道兩端有白色斑馬線（跑道頭）和號碼、中間白色虛線、兩側白色邊線、瞄準點兩條粗線；
   旁邊有平行的滑行道（黃色中線）、用 90 度接到跑道；航站樓靠停機坪那一側接空橋；
   地勤車：空橋、移動空梯、行李輸送帶車、行李拖車、配餐車、油罐車、電源車、推機拖車、接駁巴士、消防車、引導車、污水車、除冰車。
   座標：兩格中間為原點，x 沿著兩格排列的方向（index.html 的 plotPos 會把群組轉過去），z 負＝後面（有路、入口）、z 正＝前面（停機坪、跑道）。
   左格中心 (-4.44,0)、右格中心 (4.44,0)；兩格都是「尖頂朝前後」的六角形。
   life.js 的 syncAirportStreets：蓋了機場就把這兩格西、南、東邊和中間的馬路、人行道從路網拿掉。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, tree, bush, anims, glassMat } from './lib.js';
import { kit } from './s1_kit.js';

/* 12-03 18:36 家長給的零件包（Sketchfab Airport Pack Total，挑 18 件瘦身成 models/airport/airport-kit.glb）。
   每件的底部中心在原點、y 朝上；下面 HT 是原始高度（公尺），遊戲裡用 f 倍縮小。 */
const KIT=new URL('./models/airport/airport-kit.glb?v=1',import.meta.url).href;
const HT={tower:100.6,stairs:8.0,hangar:24.7,bridge:10.7,term1:32.4,term2:33.1,plane1:17.3,plane2:19.3,plane3:17.3,plane4:13.6,fire:4.0,bus:4.3,tug:4.6,cart1:4.7,cart2:1.2,box1:3.8,box3:3.8,box4:3.8};
function K(name,x,z,f,rot=0,parent=null,y=.09){ return kit(KIT,x,z,{node:name,h:HT[name]*f,rot,y0:y,parent}); }

const CA=-4.44, CB=4.44;
const APRON='#dfe1e8', LOT='#9aa1ae', RUN='#4a4e59', TAXI='#6d727e', WHITE='#f6f7fa', ORG='#f08a24', SKY='#5bb8ec', SKYD='#2f8fcf', GREY='#8d93a0', YEL='#f2c14e', DARK='#2b2f3a', RED='#d9372b';
function grp(x,y,z,ry=0,parent){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; (parent||ROOT).add(g); return g; }
function signTex(txt,bg,fg){ const c=document.createElement('canvas'); c.width=512; c.height=128; const g=c.getContext('2d'); g.fillStyle=bg; g.fillRect(0,0,512,128);
  g.fillStyle=fg; const fs=Math.min(78,Math.floor(470/txt.length)); g.font=`bold ${fs}px "PingFang TC","Noto Sans CJK TC","Noto Sans TC",sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,256,68);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; }
function wallSign(txt,w,x,y,z,ry=0,bg=SKYD,fg='#ffffff',parent){ const g=grp(x,y,z,ry,parent); rbox(w+.08,w/4+.08,.05,'#e9ebf2',0,-w/8-.04,-.03,.02,g);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshStandardMaterial({map:signTex(txt,bg,fg),roughness:.8})); g.add(p); return g; }

/* ---------- 地面：兩格（含取消掉的馬路）合成一整塊機場 ---------- */
const NRM=Array.from({length:6},(_,i)=>[Math.cos(i*Math.PI/3),-Math.sin(i*Math.PI/3)]);   // 六邊形各邊往外的方向（本地座標：x 沿兩格、z 往前）
function clip(poly,n,d,cx){ const out=[]; const f=p=>n[0]*(p[0]-cx)+n[1]*p[1]-d;
  for(let i=0;i<poly.length;i++){ const a=poly[i], b=poly[(i+1)%poly.length], fa=f(a), fb=f(b);
    if(fa<=0) out.push(a); if((fa<0&&fb>0)||(fa>0&&fb<0)){ const t=fa/(fa-fb); out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]); } } return out; }
const KEEP=3.27, OUT=5.2, SHARE=4.6, ZMAX=5.3;
function hexPiece(cx,d){ let p=[[-14,-14],[14,-14],[14,14],[-14,14]]; for(let i=0;i<6;i++) p=clip(p,NRM[i],d[i],cx); return clip(p,[0,1],ZMAX,0); }
function slabOf(poly,color,h,y,bevel=.02){ const s=new THREE.Shape(poly.map(([x,z])=>new THREE.Vector2(x,-z))); s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel*1.5,bevelSegments:1}); g.rotateX(-Math.PI/2);
  const m=add(new THREE.Mesh(g,mat(color))); m.position.y=y; m.receiveShadow=true; m.castShadow=false; m.userData.noCheck=1; return m; }
function ground(){
  /* 左格（049）：東邊是兩格中間，西、西南、南邊取消馬路；右格（050）：西邊是兩格中間，東、南、東南邊取消馬路；北邊兩條路留著 */
  slabOf(hexPiece(CA,[SHARE,KEEP,KEEP,OUT,OUT,OUT]),APRON,.09,0);
  slabOf(hexPiece(CB,[OUT,KEEP,KEEP,SHARE,OUT,OUT]),APRON,.09,0);
  slabOf([[-4.6,1.5],[4.6,1.5],[4.6,ZMAX],[-4.6,ZMAX]],APRON,.09,0);   // 前面兩格中間的缺口補起來
}

/* ---------- 跑道、滑行道 ---------- */
function numTex(txt){ const c=document.createElement('canvas'); c.width=128; c.height=128; const g=c.getContext('2d'); g.fillStyle='#ffffff'; g.font='bold 96px "Noto Sans CJK TC",Arial,sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,64,70); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return t; }
function runway(z,L,w,nA,nB){   // 中心 z、半長 L、寬 w；nA 寫在左端、nB 寫在右端
  const Y=.1; rbox(2*L,.03,w,RUN,0,Y,z,.01);
  for(const sd of [-1,1]) rbox(2*L-.2,.012,.04,WHITE,0,Y+.03,z+sd*(w/2-.05),.002);                                   // 兩側白色邊線
  for(let x=-L+1.9;x<L-1.5;x+=.8) rbox(.4,.012,.05,WHITE,x,Y+.03,z,.002);                                           // 中間白色虛線
  for(const sx of [-1,1]){ const x0=sx*(L-.12);                                                                       // 跑道頭：一排白色斑馬線
    for(let k=-3;k<=3;k++) rbox(.42,.012,.045,WHITE,x0-sx*.21,Y+.03,z+k*(w/8.5),.002);
    for(const sd of [-1,1]) rbox(.32,.012,.09,WHITE,sx*(L-2.6),Y+.03,z+sd*(w*.2),.002); }                              // 瞄準點兩條粗線
  for(const [sx,txt,rot] of [[-1,nA,-Math.PI/2],[1,nB,Math.PI/2]]){ const p=new THREE.Mesh(new THREE.PlaneGeometry(.4,.4),new THREE.MeshBasicMaterial({map:numTex(txt),transparent:true,depthWrite:false,opacity:.95}));
    p.rotation.x=-Math.PI/2; p.rotation.z=rot; p.position.set(sx*(L-1.15),Y+.036,z); ROOT.add(p); }                       // 跑道號碼
  for(let x=-L+.3;x<=L-.2;x+=1.25) for(const sd of [-1,1]) sphere(.035,'#ffe08a',x,Y+.06,z+sd*(w/2+.05),{emissive:0xffd35a,emissiveIntensity:.6}); }   // 邊燈
function taxiway(z,L,w){ rbox(2*L,.02,w,TAXI,0,.1,z,.01); rbox(2*L-.3,.012,.035,YEL,0,.122,z,.002); }
function link(x,z0,z1){ const w=.5; rbox(w,.02,Math.abs(z1-z0),TAXI,x,.1,(z0+z1)/2,.01); rbox(.035,.012,Math.abs(z1-z0),YEL,x,.122,(z0+z1)/2,.002); }   // 用 90 度接到跑道的滑行道

function busStop(x,z){ const g=grp(x,.09,z); cyl(.02,.02,.5,GREY,0,0,0,8,g); rbox(.3,.16,.03,SKYD,0,.4,0,.01,g); rbox(.2,.1,.02,'#ffffff',0,.43,.02,.005,g); return g; }

/* ---------- 航站樓、塔台、機庫、空橋（零件包） ---------- */
const FG=.075;   // 地勤車的縮小倍率（家長 12-03 的城市小車約 0.55 長，消防車差不多大）
function terminal(){ K('term1',-4.44,-1.8,.036,Math.PI/2); }   // 只留一棟，橫著放；北邊（路那一側）是旅客入口，南邊玻璃面朝停機坪、接空橋   // 只留一棟，橫著放（長邊沿著停機坪），玻璃面朝前（停機坪）   // 玻璃大門朝前（停機坪）；後面（朝北）那一頭是旅客入口
function tower(){ K('tower',.9,-.8,.04); }
function hangar(){ const h1=K('hangar',5.2,-1.2,.05,-Math.PI/2); if(h1) h1.scale.x=.72; const h2=K('hangar',2.5,-.885,.05,-Math.PI/2); if(h2) h2.scale.x=.55; }   // 第二座機庫：靠北邊會突出六角形，所以縮短
function jetBridge(){ K('bridge',-3.9,-.345,.046,Math.PI/2); }   // 一頭接航站樓前面，一頭靠在飛機機頭左側的艙門

/* ---------- 飛機和地勤車（零件包） ---------- */
function flyer(name,f,z,off,C=46,H=3,Rt=9){   // 一架飛機一直繞：停一下 → 加速起飛 → 往右繞大半圈城市上空（約半個城市大）→ 從左邊降落 → 滑行 → 停一下；機頭朝 +x
  const g=K(name,-30,z,f,0,null,.14); g.rotation.order='YZX'; const ease=k=>1-(1-k)*(1-k);
  const XR=14, XL=-22, LEN=Math.PI*Rt*2+(XR-XL), T0=10, T1=32;   // 繞圈時間 10~32 秒
  if(!window.__AIR) window.__AIR={fly:0,n:0,pos:new THREE.Vector3()};
  const V=new THREE.Vector3(); let lastT=-1;
  function loopAt(k){ // k 0..1：沿著「右半圓 → 往回直飛 → 左半圓」走；回傳 x,z,航向
    const d=k*LEN, arc=Math.PI*Rt, str=XR-XL;
    if(d<arc){ const a=d/Rt; return [XR+Math.sin(a)*Rt, z-Rt+Math.cos(a)*Rt, -a]; }   // 右轉：往北(-z)繞回來
    if(d<arc+str){ return [XR-(d-arc), z-2*Rt, -Math.PI]; }
    const a=(d-arc-str)/Rt; return [XL-Math.sin(a)*Rt, z-Rt-Math.cos(a)*Rt, -Math.PI-a]; }
  anims.push(t=>{ const u=(t+off)%C; let x=-30,y=.14,pz=z,hd=0,pit=0,roll=0,vis=true,air=false;
    if(u<6){ const k=u/6; x=3+5*k*k; }                                         // 起飛滑行
    else if(u<10){ const k=(u-6)/4; x=8+6*k; y=.14+(H-.14)*k*k; pit=.2*Math.min(1,k*3); }   // 爬升
    else if(u<T1){ const k=(u-T0)/(T1-T0), [lx,lz,h]=loopAt(k); x=lx; pz=lz; hd=h; y=H; air=true;
      roll=(k*LEN<Math.PI*Rt||k*LEN>LEN-Math.PI*Rt)?.28:0; }                      // 轉彎時微微傾斜
    else if(u<39){ const k=(u-T1)/7; x=XL+(-6-XL)*k; y=.14+(H-.14)*(1-k)*(1-k); pit=-.16*(1-k); air=k<.6; }   // 降落
    else if(u<43){ x=-6+9*ease((u-39)/4); }                                    // 滑行
    else x=3;                                                                  // 停一下
    g.visible=vis; g.position.set(x,y,pz); g.rotation.y=hd; g.rotation.z=pit; g.rotation.x=roll;
    if(air){ g.getWorldPosition(V); window.__AIR.pos.copy(V); } if(t!==lastT){ lastT=t; } window.__AIR['f_'+name]=air?1:0; window.__AIR.fly=(window.__AIR.f_plane2||0)|(window.__AIR.f_plane4||0); });
  return g; }
function placeFleet(){
  K('plane1',-3.8,1.095,.036,Math.PI/2);                      // 登機門的客機：機頭朝航站樓（-z），空橋接機頭左側
  K('plane3',5.2,-1.1,.032,-Math.PI/2);                     // 機庫裡的客機：機頭朝前面（+z）
  flyer('plane2',.026,3.2,0,46,3,9); flyer('plane4',.03,4.85,23,46,3.8,8);
  K('stairs',-3.47,1.55,.04,0);   // 後門的客梯：高的那頭貼著機身艙門
  K('tug',-2.0,.55,FG,Math.PI/2); K('cart1',-2.0,1.15,FG,Math.PI/2); K('cart2',-2.0,1.75,FG,Math.PI/2);
  K('box1',-1.35,.8,FG,.3); K('box3',-1.3,1.45,FG,-.2);
  K('bus',3.7,.95,FG,0);
  K('box4',-5.7,1.1,FG,.2); K('box1',-5.5,1.8,FG,-.3);
  K('tug',4.6,.35,FG,-Math.PI/2);
}

/* ---------- 風向袋、停車場 ---------- */
function windsock(x,z){
  const g=grp(x,.09,z); cyl(.025,.03,.9,GREY,0,0,0,8,g); sphere(.04,mat('#f2c14e',{metalness:.5,roughness:.3}),0,.92,0,{},g);
  const sk=grp(0,.82,0,0,g); const segs=[]; for(let i=0;i<4;i++){ const m=add(new THREE.Mesh(new THREE.CylinderGeometry(.11-i*.015,.13-i*.015,.17,10,1,true),new THREE.MeshStandardMaterial({color:i%2?'#ffffff':ORG,roughness:.8,side:THREE.DoubleSide}))); m.rotation.z=Math.PI/2; m.position.x=.1+i*.17; sk.add(m); segs.push(m); }
  anims.push(t=>{ sk.rotation.y=Math.sin(t*.45)*.5; segs.forEach((m,i)=>{ m.position.y=-Math.sin(t*2.2+i*.7)*.012*i-i*.015; }); }); return g; }
function parkedCar(x,z,color,ry=0){ const g=grp(x,.13,z,ry); rbox(.34,.09,.17,color,0,0,0,.03,g); rbox(.19,.08,.15,color,-.01,.085,0,.03,g); rbox(.15,.05,.16,'#cfe6f2',-.01,.1,0,.02,g); return g; }
function landside(){
  // 前庭：航廈北邊（入口）是一塊鋪面廣場，人從北邊的路走進來；旁邊有公車站牌和花壇
  rbox(1.5,.03,.7,'#f6eedd',-4.44,.1,-2.95,.01); for(const sx of [-1,1]) rbox(.7,.03,.6,'#ebdfca',-4.44+sx*1.25,.1,-2.6,.01);
  busStop(-3.0,-3.05); busStop(-5.9,-2.85);
  // 停車場：航廈西邊（旅客進來的這一側），畫格線、停幾台車、一條走道接到航廈
  rbox(2.5,.03,2.5,'#6d717d',-7.7,.1,.5,.02); for(let i=0;i<=4;i++) rbox(.025,.012,.7,WHITE,-8.7+i*.5,.13,-.4,.002);
  for(let i=0;i<=4;i++) rbox(.025,.012,.7,WHITE,-8.7+i*.5,.13,1.4,.002); rbox(2.2,.012,.03,YEL,-7.7,.13,.5,.002);
  const cc=['#d9372b','#2f8fcf','#f2c14e','#ffffff','#5aa957','#8d6ad6'];
  [[-8.45,-.4],[-7.45,-.4],[-6.95,-.4],[-8.45,1.4],[-7.95,1.4],[-6.95,1.4]].forEach(([x,z],i)=>parkedCar(x,z,cc[i],Math.PI/2));
  rbox(.5,.03,2.4,'#f6eedd',-6.0,.1,-.9,.01);                                  // 停車場到航廈的人行走道
}

/* ---------- 組合 ---------- */
function airport(){
  ground();
  // 跑道：靠停機坪的一條長（z=2.85）、前面一條短（z=4.45）；中間一條平行滑行道（黃線），用 90 度接到兩條跑道
  runway(3.2,8.9,1.3,'09','27'); taxiway(4.2,8.2,.3); runway(4.85,6.4,.85,'09','27');
  for(const x of [-5.6,-1.0,5.8]) link(x,3.8,4.6);
  rbox(15.0,.012,.04,YEL,0,.113,2.45,.002);                                      // 停機坪邊緣的黃線
  terminal(); landside(); tower(); hangar();
  jetBridge();
  placeFleet();
  windsock(8.6,1.5); windsock(-9.1,2.1);
  tree(-9.0,-.9,.7,'#5aa957'); tree(-1.2,-1.1,.75,'#62b955'); bush(-5.6,-2.65,.7,'#ffd166'); bush(-3.3,-2.65,.7,'#ff8fa3'); tree(7.4,-1.4,.8,'#5aa957'); tree(1.9,-.2,.7,'#62b955');
}

const LV=(id,name,fn)=>[[id,name,()=>fn(),'double']];
export const AIRPORT_LV=LV('airport','機場',airport);
export const AIRPORT_TOP=[0,4.0];
