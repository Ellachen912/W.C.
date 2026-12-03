/* Winston City 第二階段：機場（2 格，東南邊交通區 HEX-049＋050；家長 2026-12-03 12:12 開始做，12:26 改版）
   只有 1 級：木星機場。
   12:26 家長指示：機場周圍（西邊、南邊、東邊、兩格中間）的馬路取消，那塊地劃給機場用 → 地面往外擴，跑道改兩條；
   航站樓入口轉向北邊有路的那一側（後面）；停機坪前面改放地勤車輛，只停 1～2 架飛機（飛機、車輛 12-03 12:37 起交給別的 AI，見 AIRPORT_SLOTS）；機庫改成又高又大、門打開、飛機停在裡面。
   上網查過的真實機場長相：跑道兩端有白色斑馬線（跑道頭）和號碼、中間白色虛線、兩側白色邊線、瞄準點兩條粗線；
   旁邊有平行的滑行道（黃色中線）、用 90 度接到跑道；航站樓靠停機坪那一側接空橋；
   地勤車：空橋、移動空梯、行李輸送帶車、行李拖車、配餐車、油罐車、電源車、推機拖車、接駁巴士、消防車、引導車、污水車、除冰車。
   座標：兩格中間為原點，x 沿著兩格排列的方向（index.html 的 plotPos 會把群組轉過去），z 負＝後面（有路、入口）、z 正＝前面（停機坪、跑道）。
   左格中心 (-4.44,0)、右格中心 (4.44,0)；兩格都是「尖頂朝前後」的六角形。
   life.js 的 syncAirportStreets：蓋了機場就把這兩格西、南、東邊和中間的馬路、人行道從路網拿掉。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, tree, bush, anims, glassMat } from './lib.js';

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

/* ---------- 航站樓：入口朝後面（有路那一側），停機坪那一側是玻璃＋空橋 ---------- */
function terminal(){
  const g=grp(-4.15,.09,-.5), W=7.0, D=1.3;
  rbox(W+.2,.1,D+.3,'#cfd3dc',0,0,0,.03,g);
  rbox(W,.62,D,WHITE,0,.1,0,.05,g);
  rbox(W,.06,D+.04,ORG,0,.72,0,.02,g);
  rbox(W-.6,.55,D-.1,WHITE,0,.78,0,.05,g);
  for(const sd of [-1,1]){ rbox(W-.8,.34,.05,SKY,0,.9,sd*(D/2-.02),.02,g).material=glassMat; for(let i=0;i<9;i++) rbox(.06,.36,.07,WHITE,-(W-1.0)/2+i*(W-1.0)/8,.9,sd*(D/2-.02),.01,g); }
  rbox(W-.3,.5,.04,SKY,0,.2,D/2+.02,.02,g).material=glassMat;                              // 停機坪那一側：一樓整排玻璃
  rbox(W+.35,.1,D+.5,'#e9ebf2',0,1.33,0,.04,g); rbox(W+.35,.05,.07,SKYD,0,1.33,-D/2-.28,.01,g); rbox(W+.35,.05,.07,SKYD,0,1.33,D/2+.28,.01,g);
  /* 後面（入口）：三組玻璃自動門、長長的雨棚、大招牌「木星機場」 */
  for(const sx of [-2.1,-.3,1.5]){ rbox(1.0,.46,.05,SKY,sx,.16,-D/2-.005,.02,g).material=glassMat; rbox(.04,.46,.06,WHITE,sx,.16,-D/2-.01,.01,g); }
  rbox(5.6,.05,.5,WHITE,0,.72,-D/2-.27,.02,g); for(const sx of [-2.6,-1.3,0,1.3,2.6]) cyl(.035,.035,.62,GREY,sx,.1,-D/2-.5,8,g);
  wallSign('木星機場',2.4,0,1.9,-D/2-.12,Math.PI,SKYD,'#ffffff',g); for(const sx of [-1.15,1.15]) cyl(.03,.03,.5,GREY,sx,1.43,-D/2-.1,8,g);
  wallSign('木星機場',1.8,0,1.66,D/2+.12,0,SKYD,'#ffffff',g); for(const sx of [-.7,.7]) cyl(.03,.03,.26,GREY,sx,1.43,D/2+.1,8,g);   // 停機坪那一側小一點的招牌
  return g; }
function jetBridge(x,z,ry){   // 空橋：從航站樓伸到飛機門口，頭上有圓形接頭
  const g=grp(x,.09,z,ry); rbox(.3,.28,.9,'#e9ecf2',0,.4,0,.05,g); rbox(.24,.14,.7,SKY,0,.47,0,.03,g).material=glassMat; cyl(.06,.06,.4,GREY,0,0,.3,8,g); cyl(.18,.18,.3,'#cfd3dc',0,.32,.55,18,g); }

/* ---------- 塔台 ---------- */
function tower(){
  const g=grp(1.35,.09,-.25);
  cyl(.52,.58,.12,'#cfd3dc',0,0,0,24,g); cyl(.3,.4,2.0,WHITE,0,.1,0,24,g);
  cyl(.35,.35,.07,ORG,0,1.05,0,24,g); cyl(.35,.35,.07,ORG,0,1.65,0,24,g);
  for(let i=0;i<5;i++){ const a=i*Math.PI*2/5+.6; rbox(.08,.18,.04,SKYD,Math.sin(a)*.38,.5+(i%2)*.4,Math.cos(a)*.38,.01,g).rotation.y=a; }
  cyl(.68,.5,.1,'#e9ecf2',0,2.1,0,24,g);
  const cabN=cyl(.62,.62,.52,SKY,0,2.2,0,24,g); cabN.material=glassMat;
  cyl(.7,.7,.08,WHITE,0,2.72,0,24,g);
  const roof=add(new THREE.Mesh(new THREE.ConeGeometry(.74,.3,24),mat(ORG))); roof.position.set(0,2.95,0); g.add(roof);
  cyl(.02,.02,.5,GREY,0,3.0,0,6,g);
  const bm=new THREE.MeshStandardMaterial({color:'#ff4a3d',emissive:new THREE.Color('#ff3b30'),emissiveIntensity:.9,roughness:.4});
  const beacon=add(new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),bm)); beacon.position.set(0,3.54,0); g.add(beacon);
  anims.push(t=>{ bm.emissiveIntensity=(Math.sin(t*3.2)>0)?1.0:.12; });
  const dish=grp(.18,3.0,0,0,g); rbox(.5,.04,.08,GREY,0,.2,0,.01,dish); anims.push(t=>{ dish.rotation.y=t*1.4; });
  return g; }

/* ---------- 機庫：又高又大、大門打開（門板推到兩邊）、飛機停在裡面 ---------- */
function hangar(){
  const g=grp(4.9,.09,-1.0), W=4.6, D=2.3, WH=1.0, RISE=1.05;   // 寬、深、牆高、屋頂拱起高度（總高約 2.05）
  const arch=(s,w,h,r)=>{ s.moveTo(-w/2,0); s.lineTo(w/2,0); s.lineTo(w/2,h); for(let i=1;i<=24;i++){ const a=i/24*Math.PI; s.lineTo(Math.cos(a)*w/2,h+Math.sin(a)*r); } s.lineTo(-w/2,h); s.closePath(); };
  const outer=new THREE.Shape(), inner=new THREE.Path(); arch(outer,W,WH,RISE); arch(inner,W-.16,WH,RISE-.06); outer.holes.push(inner);
  const shell=add(new THREE.Mesh(new THREE.ExtrudeGeometry(outer,{depth:D,bevelEnabled:false}),mat('#c8ceda',{roughness:.55,metalness:.15,side:THREE.DoubleSide}))); shell.position.set(0,.02,-D/2); g.add(shell);   // 殼：往 +z 長（前面打開）
  rbox(W,.04,D,'#b9bfcc',0,0,0,.01,g);                                                                                     // 室內水泥地
  rbox(W-.14,WH+RISE-.08,.08,'#aeb5c4',0,.02,-D/2+.04,.02,g);                                                                // 後牆
  for(const sd of [-1,1]) rbox(.1,WH+.1,.14,ORG,sd*(W/2),0,D/2,.02,g);                                                       // 前面橘色門框
  for(const sd of [-1,1]){ rbox(.8,WH-.05,.07,'#b9bfcc',sd*(W/2-.4),.02,D/2+.12,.01,g); for(let i=1;i<5;i++) rbox(.78,.015,.075,'#8f97a8',sd*(W/2-.4),.02+(WH-.05)*i/5,D/2+.12,.002,g); }   // 兩片門板推到兩邊
  wallSign('機庫',1.1,0,WH+RISE+.15,-D/2+.1,0,'#3c6fa8','#ffffff',g);
  for(const sx of [-1.4,0,1.4]) sphere(.06,'#fff3c4',sx,WH+RISE-.22,-.2,{emissive:0xffe9a0,emissiveIntensity:.7},g);
  return g; }

/* ---------- 風向袋、停車場 ---------- */
function windsock(x,z){
  const g=grp(x,.09,z); cyl(.025,.03,.9,GREY,0,0,0,8,g); sphere(.04,mat('#f2c14e',{metalness:.5,roughness:.3}),0,.92,0,{},g);
  const sk=grp(0,.82,0,0,g); const segs=[]; for(let i=0;i<4;i++){ const m=add(new THREE.Mesh(new THREE.CylinderGeometry(.11-i*.015,.13-i*.015,.17,10,1,true),new THREE.MeshStandardMaterial({color:i%2?'#ffffff':ORG,roughness:.8,side:THREE.DoubleSide}))); m.rotation.z=Math.PI/2; m.position.x=.1+i*.17; sk.add(m); segs.push(m); }
  anims.push(t=>{ sk.rotation.y=Math.sin(t*.45)*.5; segs.forEach((m,i)=>{ m.position.y=-Math.sin(t*2.2+i*.7)*.012*i-i*.015; }); }); return g; }
function landside(){
  /* 入口前面：送客車道（深灰色）、人行道、一小塊停車場（白線＋停好的車）、公車站牌 */
  rbox(7.2,.02,.5,'#7e8492',-4.15,.1,-1.65,.01); for(let x=-7.4;x<-.8;x+=.55) rbox(.3,.012,.04,WHITE,x+.2,.125,-1.65,.002);
  rbox(7.2,.025,.16,'#eae6dc',-4.15,.1,-1.28,.01);
  rbox(4.6,.02,1.15,LOT,-4.0,.1,-2.9,.01);
  for(let r=0;r<2;r++) for(let i=0;i<5;i++){ const x=-5.8+i*.95+(r?.2:0), z=-3.25+r*.62; rbox(.03,.012,.5,WHITE,x-.38,.122,z,.002); }
  busStop(-1.2,-1.35); busStop(-7.1,-1.4);}


/* ============================================================
   交接給其他 AI 的地方（家長 12-03 12:37：飛機、車輛我做得不像，建築、跑道、道路我做，其餘交出去）
   座標＝本檔的本地座標（兩格中間為原點，x 沿兩格、z 負＝後面有路、z 正＝前面跑道；單位同全城，一格六角形半徑 4.2）。
   每個 slot：{kind, x, z, ry, note}。ry＝繞 y 軸轉角（0 時車頭／機頭朝 +x）。y 一律 0.1（地面頂面）。
   placeFleet(root) 在 airport() 最後被呼叫；用 lib.js 的 anims.push(t=>…) 做會動的東西（t＝秒）。
   ============================================================ */
export const AIRPORT_SLOTS=[
  {kind:'jet_gate',     x:-4.2, z:1.3,  ry:Math.PI/2, note:'停在登機門的客機，機頭朝航站樓（-z）；翼展約 2.6、機長約 1.9；空橋在它左前方 (-4.62,0.3)'},
  {kind:'jet_hangar',   x:4.9,  z:-1.1, ry:Math.PI/2, note:'機庫裡的客機，機頭朝前面（+z）；機庫寬 4.6、深 2.3、高約 2.05，門全開'},
  {kind:'flyer_jet',    x:0,    z:2.85, ry:0,         note:'長跑道（z=2.85，x -8.9～8.9）：客機降落→滑行→停→起飛，24 秒一圈；跑道頂面 y=0.13'},
  {kind:'flyer_prop',   x:0,    z:4.45, ry:Math.PI,   note:'短跑道（z=4.45，x -6.4～6.4）：螺旋槳小飛機降落→起飛，往左飛'},
  {kind:'belt_loader',  x:-3.4, z:1.9,  ry:Math.PI/2, note:'行李輸送帶車，靠客機右後貨艙'},
  {kind:'catering',     x:-5.35,z:1.75, ry:0,         note:'配餐車（箱體升高對客艙門）'},
  {kind:'fuel',         x:-5.7, z:1.0,  ry:.2,        note:'油罐車，靠左翼'},
  {kind:'gpu',          x:-3.25,z:.75,  ry:Math.PI/2, note:'電源車'},
  {kind:'stairs',       x:-2.75,z:1.55, ry:Math.PI,   note:'移動空梯'},
  {kind:'pushback_tug', x:-4.2, z:.52,  ry:Math.PI*1.5,note:'推機拖車（客機機頭前面）'},
  {kind:'bag_train',    x:-1.6, z:1.15, ry:Math.PI,   note:'行李拖車（拖車頭＋3 節）'},
  {kind:'water_truck',  x:-3.0, z:2.0,  ry:0,         note:'清水／污水車'},
  {kind:'fire_truck',   x:0.7,  z:1.5,  ry:Math.PI,   note:'機場消防車'},
  {kind:'follow_me',    x:2.0,  z:1.55, ry:Math.PI,   note:'引導車（黃色，車頂黑白格子牌）'},
  {kind:'deicer',       x:3.2,  z:1.7,  ry:0,         note:'除冰車'},
  {kind:'apron_bus',    x:5.1,  z:1.55, ry:Math.PI,   note:'接駁巴士'},
  {kind:'bag_train',    x:0,    z:1.95, ry:Math.PI,   note:'行李拖車（2 節）'},
  {kind:'stairs',       x:6.4,  z:1.55, ry:0,         note:'移動空梯'},
  {kind:'fuel',         x:6.7,  z:.7,   ry:Math.PI*1.5,note:'油罐車'},
  {kind:'gpu',          x:4.9,  z:.35,  ry:Math.PI,   note:'電源車（機庫門口）'},
  {kind:'tow_tug',      x:2.7,  z:.45,  ry:Math.PI/2, note:'拖機車，準備把機庫的客機拖出來'},
  {kind:'parking_car',  x:-4.0, z:-3.0, ry:Math.PI/2, note:'停車場（後面，z -3.5～-2.6、x -6.3～-1.7，已畫好白線，每格約 0.95 寬）：5 格×2 排，放私家車；另有送客車道 z=-1.65 可放計程車、機場巴士'},
];
function placeFleet(root){ /* TODO（其他 AI）：依 AIRPORT_SLOTS 放飛機、地勤車輛、停車場的車；本檔不放任何飛機和車 */ }

/* ---------- 組合 ---------- */
function airport(){
  ground();
  // 跑道：靠停機坪的一條長（z=2.85）、前面一條短（z=4.45）；中間一條平行滑行道（黃線），用 90 度接到兩條跑道
  runway(2.85,8.9,.85,'09','27'); taxiway(3.65,8.2,.4); runway(4.45,6.4,.8,'09','27');
  for(const x of [-5.6,-1.0,5.8]) link(x,3.2,3.9);
  rbox(15.0,.012,.04,YEL,0,.113,2.28,.002);                                      // 停機坪邊緣的黃線
  terminal(); landside(); tower(); hangar();
  jetBridge(-4.62,.3,-.38);
  placeFleet(ROOT);   // 飛機、地勤車輛、停車場的車：交給別的 AI 做（見 AIRPORT_SLOTS）
  windsock(8.6,1.5); windsock(-8.6,.7);
  tree(-7.4,-1.4,.8,'#5aa957'); tree(-1.0,-2.1,.75,'#62b955'); bush(-3.2,-3.6,.7,'#ffd166'); bush(-5.2,-3.6,.7,'#ff8fa3'); tree(7.4,-1.4,.8,'#5aa957'); tree(1.2,-1.55,.7,'#62b955');
}

const LV=(id,name,fn)=>[[id,name,()=>fn(),'double']];
export const AIRPORT_LV=LV('airport','機場',airport);
export const AIRPORT_TOP=[0,4.0];
