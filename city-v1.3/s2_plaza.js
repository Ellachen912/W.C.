/* Winston City 市民廣場：沿用遊戲自己的六角地面，花台間留出六向入口。 */
import * as THREE from 'three';
import { ROOT, mat, rbox, sphere, cyl, anims } from './lib.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { kit } from './s1_kit.js';
import { brickBeds, bedInner, BED_TOP } from './plaza_brick_beds.js?v=1222';
import { activeFestival, SEASONAL } from './festival.js?v=1ef';

const stone=mat('#e9e3d8',{roughness:.88});
const soil=mat('#78956a',{roughness:.95});
const leaf=mat('#65834e',{roughness:.9});
const blooms=[mat('#f0e5d2',{roughness:.72}),mat('#d99b90',{roughness:.72}),mat('#e3c67a',{roughness:.74})];
const flowerCenter=mat('#d5aa58',{roughness:.72});
/* 12-08 家長：廣場地磚太小、像方格紙 → 照市民廣場常見的鋪法重畫一張整片的地面：
   ・中間：圍著雕塑的同心圓「圓環鋪」（一圈一圈的弧形石，接縫朝中心），外圈一條深色收邊環
   ・往六個入口：六條淺褐色的引導帶（從圓環一路鋪到入口）
   ・其餘：大塊長方形石板「丁字縫」錯縫鋪，每一區石板跟自己那一邊平行
   ・最外圈：一條深色邊框，再一條細的淺色線
   顏色都是淡暖色，不做強烈黑白對比。一張 2048 的圖蓋整個廣場，不重複。 */
const PAVE_PX=2048;
function makePavingTexture(){
  const N=PAVE_PX, c=document.createElement('canvas'); c.width=c.height=N;
  const g=c.getContext('2d'), S=N/(2*R);   // 1 單位 = S 像素，畫布中心＝廣場中心
  const P=(x,z)=>[N/2+x*S,N/2+z*S];
  const hexPath=(r,keep)=>{ if(!keep) g.beginPath(); for(let i=0;i<6;i++){ const a=i*Math.PI/3,[px,py]=P(r*Math.cos(a),-r*Math.sin(a)); i?g.lineTo(px,py):g.moveTo(px,py); } g.closePath(); };
  const grout='#cfc7b9', field=['#efe9de','#ebe4d7','#f2ede4','#e8e1d3'];
  const rnd=k=>{ const x=Math.sin(k*127.1+311.7)*43758.5453; return x-Math.floor(x); };
  g.fillStyle=grout; g.fillRect(0,0,N,N);
  // 六個扇形區：石板跟那一邊平行，丁字縫
  const LW=.78, LH=.46, J=.018;   // 石板 0.78×0.46，縫 0.018
  for(let i=0;i<6;i++){
    const mid=i*Math.PI/3+Math.PI/6;   // 這一區的那一邊（入口）方向
    g.save(); hexPath(R); g.clip();
    g.beginPath(); const [cx,cy]=P(0,0); g.moveTo(cx,cy);
    for(const a of [mid-Math.PI/6-.001,mid+Math.PI/6+.001]){ const [px,py]=P(9*Math.cos(a),-9*Math.sin(a)); g.lineTo(px,py); }
    g.closePath(); g.clip();
    g.translate(cx,cy); g.rotate(-(mid-Math.PI/2)); g.scale(S,S);   // 本地 y 軸朝外（朝入口）
    for(let row=-12;row<12;row++) for(let col=-8;col<8;col++){
      const x=col*LW+(row&1?LW/2:0), y=row*LH, k=i*1000+row*37+col;
      g.fillStyle=field[Math.floor(rnd(k)*field.length)];
      g.fillRect(x+J/2,y+J/2,LW-J,LH-J);
      g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(x+J/2,y+J/2,LW-J,.03);   // 上緣一點亮光，看起來有厚度
    }
    g.restore();
  }
  // 往六個入口的引導帶
  for(let i=0;i<6;i++){
    const mid=i*Math.PI/3+Math.PI/6, [cx,cy]=P(0,0);
    g.save(); hexPath(R-.2); g.clip(); g.translate(cx,cy); g.rotate(-(mid-Math.PI/2)); g.scale(S,S);
    const w=.5; g.fillStyle=grout; g.fillRect(-w/2-.02,1.5,w+.04,3);
    for(let y=1.5;y<4;y+=.32){ g.fillStyle=(Math.round(y/.32)&1)?'#d9c9ad':'#d2c1a3'; g.fillRect(-w/2,y+.01,w,.30); }
    g.fillStyle='#b5a487'; g.fillRect(-w/2-.05,1.5,.05,3); g.fillRect(w/2,1.5,.05,3);
    g.restore();
  }
  // 六個角方向的細分隔帶，把扇形區的石板分開（看起來是有意的六芒星分割，不是亂接）
  for(let i=0;i<6;i++){ const a=i*Math.PI/3, [cx,cy]=P(0,0);
    g.save(); hexPath(R-.17); g.clip(); g.translate(cx,cy); g.rotate(-(a-Math.PI/2)); g.scale(S,S);
    g.fillStyle='#cdbfa9'; g.fillRect(-.06,1.6,.12,3); g.restore(); }
  // 中間的同心圓圓環鋪
  const ring=(r0,r1,seg,colors,k0)=>{ for(let j=0;j<seg;j++){ const a0=j/seg*2*Math.PI+.004, a1=(j+1)/seg*2*Math.PI-.004+(.0); const [cx,cy]=P(0,0);
    g.beginPath(); g.arc(cx,cy,r1*S,a0,a1); g.arc(cx,cy,r0*S+1.5,a1,a0,true); g.closePath(); g.fillStyle=colors[Math.floor(rnd(k0+j)*colors.length)]; g.fill(); } };
  { const [cx,cy]=P(0,0); g.beginPath(); g.arc(cx,cy,1.86*S,0,2*Math.PI); g.fillStyle=grout; g.fill(); }
  ring(1.72,1.86,48,['#a99883','#a2917b'],7000);                 // 深色收邊環
  const sand=['#e6d7bd','#e2d2b5','#eadcc4'], cream=['#f3eee5','#efe8dc','#f5f0e8'];
  let r=.35, n=0;
  while(r<1.70){ const r1=Math.min(1.70,r+.27), seg=Math.max(8,Math.round(2*Math.PI*r1/.42)); ring(r,r1-.016,seg,n&1?sand:cream,800+n*100); r=r1; n++; }
  // 最外圈邊框
  g.save(); hexPath(R); hexPath(R-.17,true); g.fillStyle='#b3a48f'; g.fill('evenodd'); g.restore();
  g.save(); hexPath(R-.22); g.lineWidth=.035*S; g.strokeStyle='#ddd3c3'; g.stroke(); g.restore();
  const tex=new THREE.CanvasTexture(c);
  tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=4; tex.needsUpdate=true;
  return tex;
}
let marbleMat=null;   // 等 R 定義好、第一次蓋廣場時才畫
function makePetalGeometry(){
  // 狹窄花根、外展後收尖，避免花朵看起來像一圈圓球。
  const rings=[[0,.012],[.035,.031],[.082,.044],[.125,.029],[.158,.003]], sides=8;
  const vertices=[], indices=[];
  for(let i=0;i<rings.length;i++){
    const [x,w]=rings[i];
    for(let j=0;j<sides;j++){
      const a=j*2*Math.PI/sides;
      vertices.push(x,Math.cos(a)*w*.48,Math.sin(a)*w);
    }
  }
  for(let i=0;i<rings.length-1;i++) for(let j=0;j<sides;j++){
    const a=i*sides+j,b=i*sides+(j+1)%sides,c=(i+1)*sides+j,d=(i+1)*sides+(j+1)%sides;
    indices.push(a,b,c,b,d,c);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(indices); geo.computeVertexNormals();
  return geo;
}
const petalGeometry=makePetalGeometry();
const R=3.9; // 遊戲地面六角半徑：4.2 - 0.3

function marbleFloor(parent){
  const shape=new THREE.Shape();
  for(let i=0;i<6;i++){
    const a=i*Math.PI/3, x=R*Math.cos(a), z=R*Math.sin(a);
    if(i) shape.lineTo(x,-z); else shape.moveTo(x,-z);
  }
  shape.closePath();
  const geo=new THREE.ShapeGeometry(shape); geo.rotateX(-Math.PI/2);
  { const pos=geo.attributes.position, uv=geo.attributes.uv; for(let i=0;i<pos.count;i++) uv.setXY(i,.5+pos.getX(i)/(2*R),.5-pos.getZ(i)/(2*R)); uv.needsUpdate=true; }   // 整片圖對整個廣場
  if(!marbleMat) marbleMat=new THREE.MeshStandardMaterial({map:makePavingTexture(),roughness:.5,metalness:0});
  const floor=new THREE.Mesh(geo,marbleMat); floor.position.y=.064;
  floor.receiveShadow=true; floor.userData.noCheck=1; parent.add(floor);
}

/* 12-25 家長：平常版的花台比照聖誕版 → 修低、加紅磚（同一套 plaza_brick_beds.js，六個轉角各一個 V 形）。
   花的樣子和顏色照平常版原本的（米白、珊瑚粉、淺黃），花梗變短，不會擋到做動作的人。
   同顏色的花合成一塊，不多佔效能。 */
function flowerBorder(parent){
  brickBeds(parent,{soil,name:'磚花台'});
  const poly=bedInner(.045), inside=(x,z)=>{ let c=false; for(let i=0,j=poly.length-1;i<poly.length;j=i++){ const [a,b]=poly[i],[d,e]=poly[j]; if((b>z)!==(e>z)&&x<(d-a)*(z-b)/(e-b)+a) c=!c; } return c; };
  const rnd=k=>{ const x=Math.sin(k*91.7+17.3)*43758.5453; return x-Math.floor(x); };
  const bag=new Map(), put=(m,g,M)=>{ const q=(g.index?g.toNonIndexed():g.clone()).applyMatrix4(M); if(!bag.has(m)) bag.set(m,[]); bag.get(m).push(q); };
  const M=(x,y,z,rx,ry,rz,sx=1,sy=1,sz=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),new THREE.Vector3(sx,sy,sz));
  const leafG=new THREE.SphereGeometry(.058,7,5), stemG=new THREE.CylinderGeometry(.012,.016,1,5,1,true), eye=new THREE.SphereGeometry(.03,8,5); let n=0;
  const spots=[]; for(let row=0;row<14;row++) for(let col=0;col<14;col++){ const x=.95+col*.205+(row&1?.1:0), z=2.30+row*.125; if(inside(x,z)) spots.push([x,z]); }
  for(const [x,z] of spots){ n++; const h=.075+rnd(n)*.045, y=BED_TOP+h, s=.80+rnd(n+50)*.18, a0=rnd(n+90)*6.28, petal=blooms[n%blooms.length];
    put(leaf,stemG,M(x,BED_TOP+h/2,z,0,0,0,1,h,1));
    for(let k=0;k<3;k++){ const a=a0+k*2.09; put(leaf,leafG,M(x+Math.cos(a)*.065,BED_TOP+.026,z-Math.sin(a)*.065,0,a,.25,1.5,.34,.75)); }
    for(let p=0;p<6;p++) put(petal,petalGeometry,M(x,y,z,0,-(a0+p*Math.PI/3),0,s,s,s));
    put(flowerCenter,eye,M(x,y+.006,z,0,0,0,1,.7,1)); }
  for(const [m,list] of bag){ const one=mergeGeometries(list,false), all=mergeGeometries(Array.from({length:6},(_,k)=>one.clone().rotateY(k*Math.PI/3)),false), o=new THREE.Mesh(all,m); o.castShadow=m!==leaf&&m!==flowerCenter; o.receiveShadow=true; parent.add(o); }
}
/* 12-08 家長：廣場上的球體不會轉、軌道線遠看是黑的。
   原因：模型匯出時父子關係全被攤平（61 個零件都直接掛在 Root 下），動畫只動到「空的樞軸」，球體本身沒跟著動。
   → 載入後照名字把父子關係接回去（attach 保留原本的位置）；軌道線改成會微微發光的銀色。 */
const orbitSilver=new THREE.MeshStandardMaterial({color:0xe4e9ef,metalness:.55,roughness:.28,emissive:0xc9d3e0,emissiveIntensity:.6});
function rigSculpture(model){
  const N=n=>model.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(n));
  model.updateMatrixWorld(true);
  const hang=(parent,child)=>{ if(parent&&child){ parent.attach(child); parent.updateMatrixWorld(true); } };
  for(const P of ['遠行星 A','遠行星 B','近行星 C','大型行星 D']){
    const grp=N(P+'｜星體組'), pivot=N(P+'｜自轉樞軸'); if(!grp||!pivot) continue;
    grp.position.copy(pivot.position); grp.updateMatrixWorld(true);       // 星體組的動畫給的是星球中心位置
    hang(grp,pivot); pivot.quaternion.identity(); pivot.updateMatrixWorld(true);
    hang(pivot,N(P+'｜球體')); for(let i=1;i<=3;i++) hang(pivot,N(P+'｜自轉辨識刻點 '+i));
    hang(grp,N(P+'｜傾斜行星環'));
  }
  const core=N('原子核心｜乳白球體'); hang(core,N('木星大紅斑｜淡色外緣')); hang(core,N('木星大紅斑｜赭紅風暴'));
  for(let k=1;k<=3;k++){ const plane=N('木星珠軌'+k+'｜跟隨金環平面'), run=N('木星珠軌'+k+'｜繞行'); if(!plane||!run) continue;
    hang(plane,run); run.quaternion.identity(); run.updateMatrixWorld(true); hang(run,N('電子｜'+k)); }
  model.traverse(o=>{ if(!o.isMesh) return;
    if(/固定公轉橢圓軌道/.test(o.name)){ o.material=orbitSilver; return; }
    /* 12-08 家長：晚上星體和軌道要發光 → 星球、木星、大紅斑、珠子、行星環用自己的顏色發光，晚上越暗越亮 */
    if(/球體|大紅斑|電子|行星環|核心原子環/.test(o.name)){ const m=o.material.clone(); m.emissive=(m.color||new THREE.Color(1,1,1)).clone(); if(m.map) m.emissiveMap=m.map; m.emissiveIntensity=0; o.material=m; glowMats.push(m); }
  });
}
const glowMats=[];
function nightGlow(){ const k=Math.max(0,Math.min(1,window.__wcNight||0)); for(const m of glowMats) m.emissiveIntensity=k*1.35;   /* 12-10 家長：星球晚上再亮一點（.85→1.35） */ orbitSilver.emissiveIntensity=.6+k*1.9; orbitSilver.emissive.set(k>.3?0xe8f0ff:0xc9d3e0); }
/* 12-22 家長：行星每 10 秒會閃跳一下。原因：模型的動畫只錄了 10.4 秒，多數行星還沒繞完一圈，播完就跳回起點。
   改成用算的：照原本動畫量出來的橢圓軌道（中心都在尖塔頂 y=8.08）、方向和平均速度一直繞，不會跳。
   a、b＝橢圓的長軸、短軸；e＝起點；T＝繞一圈幾秒（負的＝反方向）；其他是自轉，T＝轉一圈幾秒 */
const ORBITS={
  '大型行星 D｜星體組':{a:[1.9097, -0.0, -0.2575],b:[-0.2301, -0.0, -1.7066],e:-0.609,T:20.18},
  '近行星 C｜星體組':{a:[-1.0657, -0.0, 0.027],b:[0.0208, -0.0, 0.8197],e:-0.565,T:14.81},
  '遠行星 A｜星體組':{a:[3.018, 0.0063, 2.1231],b:[-1.49, 2.0194, 2.112],e:0.527,T:-30.36},
  '遠行星 B｜星體組':{a:[-2.0711, 0.0059, 1.9868],b:[-1.4663, 1.3253, -1.5325],e:0.404,T:-29.04}};
const SPINS={'原子核心｜乳白球體':12,'木星珠軌1｜繞行':12,'木星珠軌2｜繞行':6,'木星珠軌3｜繞行':4,'大型行星 D｜自轉樞軸':5,'近行星 C｜自轉樞軸':5,'遠行星 A｜自轉樞軸':5,'遠行星 B｜自轉樞軸':5};
/* 12-08 家長：廣場正面（+z，朝前面的路）要正對三角柱的一個角 → 整座雕塑轉 30 度（三角柱的角原本在 0、120、240 度，轉完一個角朝正前方） */
function installSculpture(){
  let rig=null, time=0;
  // 先登記更新函式；buildLot 同步擷取地塊動畫清單，模型完成載入後再接上。
  const TAU=Math.PI*2, move=()=>{ for(const [o,q] of rig.orbits){ const E=q.e+time*TAU/q.T, c=Math.cos(E), s=Math.sin(E); o.position.set(q.a[0]*c+q.b[0]*s,8.08+q.a[1]*c+q.b[1]*s,q.a[2]*c+q.b[2]*s); }
    for(const [o,T] of rig.spins) o.rotation.set(0,(time/T%1)*TAU,0); };
  anims.push((_,dt)=>{ if(rig){ time+=dt; move(); } nightGlow(); });
  kit('models/civic/plaza-orbit.glb',0,0,{h:7.4,y0:.045,rot:Math.PI/6,then:model=>{
    rigSculpture(model);
    const find=t=>Object.entries(t).map(([n,q])=>[model.getObjectByName(THREE.PropertyBinding.sanitizeNodeName(n)),q]).filter(x=>x[0]);
    rig={orbits:find(ORBITS),spins:find(SPINS)};
    for(const [o] of [...rig.orbits,...rig.spins]) o.traverse(x=>{ x.userData.moving=true; });
    move();
  }});
}
function plaza(){
  const g=new THREE.Group(); ROOT.add(g);
  /* 第五階段：節慶期間（見 festival.js）用登記的節日布置；沒有登記、或不在期間內，就是平常的廣場 */
  const fest=activeFestival(), deco=fest&&SEASONAL[fest];
  if(deco) deco(g,{floor:marbleFloor,planters:flowerBorder,sculpture:installSculpture});
  else { marbleFloor(g); flowerBorder(g); installSculpture(); }
}
export const PLAZA_LV=[['plaza','市民廣場｜行星軌道雕塑',plaza,'whole']];
export const PLAZA_TOP=[0,7.4];
