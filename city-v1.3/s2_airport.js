/* Winston City 第二階段：機場（2 格，東南邊交通區 HEX-049＋050；家長 2026-12-03 12:12 開始做）
   只有 1 級：木星機場。
   左格：白色航站樓（藍色玻璃帶、橘色腰帶、屋頂招牌「木星機場」）＋空橋＋停機坪上一架停著的客機＋行李車、油罐車
   右格：圓形塔台（玻璃指揮室、頂上會閃的紅燈）、機庫、風向袋、小樹
   後面：一條橫跨兩格的跑道（白色虛線、兩端斑馬線、邊燈）；一架橘白客機會降落、停一下、再起飛飛走，一圈約 24 秒
   主題色：白＋天空藍＋木星橘（和高鐵站同一家族）。
   座標：兩格中間為原點，x 沿著兩格排列的方向（index.html 的 plotPos 會把群組轉過去），正門朝 +z。
   左格中心 (-4.44,0)、右格中心 (4.44,0)，中間隔一條路（同天文台）。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, tree, bush, hexPad, anims, glassMat } from './lib.js';

const CA=-4.44, CB=4.44;
const APRON='#dfe1e8', RUN='#4f535e', WHITE='#f6f7fa', ORG='#f08a24', SKY='#5bb8ec', SKYD='#2f8fcf', GREY='#8d93a0', YEL='#f2c14e';
const RZ=1.45;   // 跑道中線 z（在前面，鏡頭看得到飛機；航站樓、塔台、機庫在後面）
function grp(x,y,z,ry=0,parent){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; (parent||ROOT).add(g); return g; }
function pad(cx){ const g=grp(cx,0,0,Math.PI/6); g.add(hexPad(APRON,.42,.09)); }
function signTex(txt,bg,fg){ const c=document.createElement('canvas'); c.width=512; c.height=128; const g=c.getContext('2d'); g.fillStyle=bg; g.fillRect(0,0,512,128);
  g.fillStyle=fg; const fs=Math.min(78,Math.floor(470/txt.length)); g.font=`bold ${fs}px "PingFang TC","Noto Sans CJK TC","Noto Sans TC",sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,256,68);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; }
function wallSign(txt,w,x,y,z,ry=0,bg=SKYD,fg='#ffffff',parent){ const g=grp(x,y,z,ry,parent); rbox(w+.08,w/4+.08,.05,'#2a4f78',0,-w/8-.04,-.03,.02,g);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshStandardMaterial({map:signTex(txt,bg,fg),roughness:.8})); p.position.z=.0; g.add(p); return g; }

/* ---------- 飛機（機頭朝 +x） ---------- */
function plane(parent,s=1){
  const g=new THREE.Group(); g.scale.setScalar(s); parent.add(g);
  const bodyG=new THREE.CapsuleGeometry(.2,1.5,6,16); bodyG.rotateZ(Math.PI/2);
  const body=add(new THREE.Mesh(bodyG,mat(WHITE,{roughness:.45}))); body.position.set(0,.42,0); g.add(body);
  rbox(1.15,.05,.425,SKYD,.05,.43,0,.01,g).scale.set(1,1,1);                         // 藍色窗帶（略比機身寬一點點）
  const belly=add(new THREE.Mesh(new THREE.CapsuleGeometry(.2,1.5,6,16),mat(ORG)));  // 肚子下面一條橘色
  belly.geometry.rotateZ(Math.PI/2); belly.scale.set(.995,.4,.995); belly.position.set(0,.31,0); g.add(belly);
  const nose=sphere(.205,'#e6e9f0',.93,.42,0,{roughness:.5},g); nose.scale.set(.9,.95,.95);
  for(const sd of [-1,1]){
    const w=rbox(.55,.04,1.35,WHITE,.05,.34,sd*.85,.02,g); w.rotation.y=-sd*.38; w.position.x=-.05;           // 主翼（往後掠）
    const tip=rbox(.18,.2,.03,ORG,-.42,.4,sd*1.5,.01,g); tip.rotation.y=-sd*.38;                                   // 翼尖小翼（橘）
    cyl(.1,.1,.34,GREY,.22,.12,sd*.62,14,g).rotation.z=Math.PI/2;                                                  // 引擎
    cyl(.1,.1,.02,'#33384a',.395,.22,sd*.62,14,g).rotation.z=Math.PI/2;
    const st=rbox(.38,.03,.55,WHITE,-.8,.43,sd*.3,.01,g); st.rotation.y=-sd*.4;                                      // 水平尾翼
  }
  const fin=rbox(.5,.62,.05,ORG,-.78,.5,0,.015,g); fin.rotation.z=.32;                                               // 垂直尾翼（橘）
  rbox(.2,.03,.05,WHITE,-.78,.82,0,.01,g).rotation.z=.32;
  for(const [x,y] of [[.35,0],[-.3,0]]) for(const sd of [-1,1]){ cyl(.04,.04,.18,'#3b3f4c',x,.1,sd*.22,8,g); }     // 起落架
  cyl(.035,.035,.14,'#3b3f4c',.75,.12,0,8,g);
  rbox(.34,.12,.3,'#26324a',.78,.52,0,.03,g);                                                                         // 駕駛艙玻璃
  return g; }

/* ---------- 地面：兩格鋪淺灰色停機坪＋跑道 ---------- */
function ground(){
  pad(CA); pad(CB); rbox(2.0,.09,4.4,APRON,0,0,0.0,.03);
  // 跑道
  rbox(15.4,.03,1.3,RUN,0,.1,RZ,.01);
  for(const sd of [-1,1]) rbox(15.2,.012,.05,WHITE,0,.13,RZ+sd*.58,.002);                              // 邊線
  for(let i=0;i<14;i++) rbox(.55,.012,.08,WHITE,-6.2+i*.95,.13,RZ,.002);                                // 中線虛線
  for(const sx of [-1,1]) for(let k=-2;k<=2;k++) rbox(.55,.012,.07,WHITE,sx*7.0,.13,RZ+k*.2,.002);      // 兩端斑馬線
  for(let i=0;i<9;i++) for(const sd of [-1,1]){ const x=-7.2+i*1.8; sphere(.045,'#ffe08a',x,.17,RZ+sd*.73,{emissive:0xffd35a,emissiveIntensity:.5}); }   // 邊燈
  // 滑行道：跑道連到停機坪（黃線）
  for(const x of [-6.4,-.2,6.6]){ rbox(.9,.02,1.3,'#6a6f7b',x,.1,.55,.01); rbox(.05,.012,1.3,YEL,x,.125,.55,.002); }
  // 停機坪的停機線
  for(const x of [-5.2,-1.9]) rbox(.05,.012,.9,YEL,x,.105,-.05,.002);
}

/* ---------- 航站樓 ---------- */
function terminal(){
  const g=grp(-3.0,.09,-2.0), W=5.4, D=1.1;
  rbox(W,.1,D+.2,'#cfd3dc',0,0,0,.03,g);
  rbox(W,.62,D,WHITE,0,.1,0,.05,g);                                                       // 一樓白牆
  rbox(W-.2,.5,.04,SKY,0,.2,-D/2-.02,.02,g).material=glassMat;                            // 後面（停機坪側）一樓玻璃
  rbox(W,.06,D+.04,ORG,0,.72,0,.02,g);                                                    // 橘色腰帶
  const up=rbox(W-.5,.55,D-.1,WHITE,.0,.78,0,.05,g);                                      // 二樓
  rbox(W-.7,.34,.05,SKY,0,.9,D/2-.02,.02,g).material=glassMat;                            // 二樓玻璃帶（正門側）
  for(let i=0;i<7;i++) rbox(.06,.36,.07,WHITE,-(W-.9)/2+i*(W-.9)/6,.9,D/2-.02,.01,g);    // 窗框
  // 大屋頂：寬寬的白色屋頂往前伸出來
  const roof=rbox(W+.35,.1,D+.35,'#e9ebf2',0,1.33,.05,.04,g); rbox(W+.35,.05,.07,SKYD,0,1.33,D/2+.25,.01,g);
  // 一樓正門玻璃門＋雨棚
  for(const sx of [-1.45,-.2,1.05]) { rbox(.9,.45,.05,SKY,sx,.16,D/2+.005,.02,g).material=glassMat; rbox(.04,.45,.06,WHITE,sx,.16,D/2+.01,.01,g); }
  rbox(4.6,.05,.3,WHITE,0,.7,D/2+.17,.02,g);
  for(const sx of [-2.1,-.95,.2,1.35,2.2]) cyl(.035,.035,.55,GREY,sx,.14,D/2+.3,8,g);
  // 屋頂招牌
  wallSign('木星機場',2.4,0,1.95,D/2+.1,0,SKYD,'#ffffff',g);
  for(const sx of [-1.0,1.0]) cyl(.03,.03,.32,GREY,sx,1.43,D/2+.1,8,g);
  return g; }
function jetBridge(){   // 空橋：從航站樓伸到飛機機頭
  for(const x of [-5.2,-1.9]){ const g=grp(x,.09,-1.2);
    rbox(.34,.3,.62,'#e9ecf2',0,.34,0,.05,g); rbox(.26,.16,.45,SKY,0,.4,0,.03,g).material=glassMat; cyl(.04,.04,.36,GREY,0,0,.2,8,g); } }

/* ---------- 塔台 ---------- */
function tower(){
  const g=grp(1.75,.09,-1.9);
  cyl(.52,.58,.12,'#cfd3dc',0,0,0,24,g); cyl(.34,.42,2.0,WHITE,0,.1,0,24,g);
  cyl(.37,.37,.07,ORG,0,1.05,0,24,g); cyl(.37,.37,.07,ORG,0,1.65,0,24,g);
  for(let i=0;i<5;i++){ const a=i*Math.PI*2/5+.6; rbox(.08,.18,.04,SKYD,Math.sin(a)*.4,.5+(i%2)*.4,Math.cos(a)*.4,.01,g).rotation.y=a; }
  cyl(.68,.5,.1,'#e9ecf2',0,2.1,0,24,g);                                                 // 指揮室底
  const cab=cyl(.62,.62,.52,SKY,0,2.2,0,24,g); cab.material=glassMat;                     // 玻璃指揮室
  cyl(.7,.7,.08,WHITE,0,2.72,0,24,g);                                                    // 屋頂圈
  const roof=add(new THREE.Mesh(new THREE.ConeGeometry(.74,.3,24),mat(ORG))); roof.position.set(0,2.95,0); g.add(roof);
  cyl(.02,.02,.5,GREY,0,3.0,0,6,g);
  const bm=new THREE.MeshStandardMaterial({color:'#ff4a3d',emissive:new THREE.Color('#ff3b30'),emissiveIntensity:.9,roughness:.4});
  const beacon=add(new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),bm)); beacon.position.set(0,3.54,0); g.add(beacon);
  anims.push(t=>{ bm.emissiveIntensity=(Math.sin(t*3.2)>0)?1.0:.12; });
  const dish=grp(0,3.0,0,0,g); const rad=rbox(.5,.04,.08,GREY,0,.2,0,.01,dish); dish.position.set(.18,.0,0); anims.push(t=>{ dish.rotation.y=t*1.4; });
  return g; }

/* ---------- 機庫 ---------- */
function hangar(){
  const g=grp(5.25,.09,-1.8), W=3.1, D=1.3;
  rbox(W,.7,D,'#e9ecf2',0,0,0,.05,g);
  const arch=add(new THREE.Mesh(new THREE.CylinderGeometry(D/2+.02,D/2+.02,W,20,1,false,0,Math.PI),mat('#aab0bd',{roughness:.5,metalness:.2}))); arch.rotation.z=Math.PI/2; arch.rotation.x=Math.PI/2; arch.position.set(0,.7,0); g.add(arch);
  rbox(W-.5,.55,.05,'#b9bfcc',0,.02,D/2+.01,.02,g);
  for(let i=0;i<5;i++) rbox(.04,.55,.06,'#98a0b0',-1.0+i*.5,.02,D/2+.03,.01,g);
  rbox(W,.06,.06,ORG,0,.72,D/2+.01,.01,g);
  wallSign('機庫',.9,0,.95,D/2+.05,0,'#3c6fa8','#ffffff',g);
  return g; }

/* ---------- 風向袋、地勤車、小樹 ---------- */
function windsock(x,z){
  const g=grp(x,.09,z); cyl(.025,.03,.9,GREY,0,0,0,8,g); sphere(.04,GOLDM(),0,.92,0,{},g);
  const sk=grp(0,.82,0,0,g); const segs=[]; for(let i=0;i<4;i++){ const m=add(new THREE.Mesh(new THREE.CylinderGeometry(.11-i*.015,.13-i*.015,.17,10,1,true),new THREE.MeshStandardMaterial({color:i%2?'#ffffff':ORG,roughness:.8,side:THREE.DoubleSide}))); m.rotation.z=Math.PI/2; m.position.x=.1+i*.17; sk.add(m); segs.push(m); }
  anims.push(t=>{ sk.rotation.y=Math.sin(t*.45)*.5; segs.forEach((m,i)=>{ m.position.y=-Math.sin(t*2.2+i*.7)*.012*i-i*.015; }); }); return g; }
const GOLDM=()=>mat('#f2c14e',{metalness:.5,roughness:.3});
function truck(x,z,ry,kind){
  const g=grp(x,.09,z,ry);
  if(kind==='fuel'){ rbox(.5,.22,.26,ORG,.4,.05,0,.04,g); rbox(.2,.24,.26,'#e9ecf2',-.08,.05,0,.04,g);
    const tk=add(new THREE.Mesh(new THREE.CapsuleGeometry(.12,.45,6,14),mat('#f2f3f6',{roughness:.4}))); tk.geometry.rotateZ(Math.PI/2); tk.position.set(.38,.32,0); g.add(tk);
    rbox(.5,.04,.08,ORG,.38,.32,0,.01,g); }
  else { rbox(.26,.2,.22,SKYD,0,.07,0,.04,g); for(let i=0;i<3;i++){ rbox(.34,.1,.24,'#e9ecf2',-.35-i*.4,.1,0,.03,g); rbox(.3,.12,.2,i%2?ORG:SKY,-.35-i*.4,.2,0,.02,g); } }
  for(const [wx,wz] of kind==='fuel'?[[-.1,.13],[-.1,-.13],[.5,.13],[.5,-.13]]:[[0,.12],[0,-.12],[-.4,.12],[-.4,-.12],[-.8,.12],[-.8,-.12],[-1.2,.12],[-1.2,-.12]]) cyl(.06,.06,.05,'#2b2f3a',wx,.0,wz,12,g).rotation.x=Math.PI/2;
  return g; }

/* ---------- 會動的飛機：降落→停一下→起飛飛走，一圈 24 秒 ---------- */
function flyer(){
  const g=grp(0,.1,RZ); const p=plane(g,.78); p.position.y=.04;
  const T=24, ease=k=>k*k*(3-2*k);
  const set=(x,y,tilt)=>{ g.position.set(x,.1+y,RZ); g.rotation.z=tilt; };
  anims.push(t=>{ const u=((t%T)+T)%T; g.visible=true;
    if(u<5){ const k=u/5; set(-13+ (13-6.8)*k, 4.2*(1-k)*(1-k)*(1-k)+.0, -.12*(1-k)); if(k>.995) set(-6.8,0,0); }               // 進場降落（降到跑道上）
    else if(u<10){ const k=(u-5)/5, e=1-(1-k)*(1-k); set(-6.8+7.3*e,0,0); }                                                  // 在跑道上滑行、慢慢停下來（x→0.5）
    else if(u<12.5){ set(.5,0,0); }                                                                                          // 停一下
    else if(u<17){ const k=(u-12.5)/4.5, e=k*k; set(.5+ (7.4)*e,(k>.7?(k-.7)/.3:0)*.25,(k>.7?.06*(k-.7)/.3:0)); }              // 加速滑行、抬頭
    else if(u<21){ const k=(u-17)/4, e=k; set(7.9+5.5*e,.25+4.2*e*e*(3-2*e)*.95,.14*Math.min(1,k*3)); }                          // 爬升離開
    else { g.visible=false; } });
  return g; }

/* ---------- 組合 ---------- */
function airport(){
  ground();
  terminal(); jetBridge();
  for(const x of [-5.2,-1.9]) plane(grp(x,.1,-.08,Math.PI/2),.9);   // 停機坪上停著兩架（機頭朝航站樓）
  tower(); hangar();
  windsock(7.0,-.35); windsock(-7.1,-.35).scale.setScalar(.85);
  truck(-3.55,-.35,Math.PI/2,'fuel'); truck(.2,-.75,Math.PI,'bag');
  flyer();
  // 外圍小樹和花
  tree(CA-2.9,-2.2,.85,'#5aa957'); tree(CB+2.9,-2.0,.85,'#62b955'); tree(CA-3.1,-.9,.75,'#62b955'); bush(CB+3.2,-.9,.8,'#ffd166'); bush(CA-3.2,.2,.8,'#ffd166'); bush(3.1,-.8,.7,'#ffd166'); bush(CA-1.3,-2.6,.7,'#ff8fa3');
}

const LV=(id,name,fn)=>[[id,name,()=>fn(),'double']];
export const AIRPORT_LV=LV('airport','機場',airport);
export const AIRPORT_TOP=[0,4.0];
