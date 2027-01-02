/* Winston City 第二階段：碼頭（1 格，南邊海邊的交通區；家長 2026-11-18 10:40 同意規劃）
   Lv1 小漁港：木頭棧橋、小漁船、魚箱和漁網、繫船柱、漁具小倉庫
   Lv2 客運碼頭：加紅白燈塔、候船室（招牌「木星碼頭」）、白色渡輪靠岸
   舊模型 Lv3 對應正式版 Lv2：加貨櫃起重機、貨櫃船，以及偶爾經過外海的鐵達尼號。
   主題色：海軍藍＋白，加一點紅（燈塔、救生圈）。
   格子裡：後半是比地面高的碼頭石岸，前半挖成港池（海水），船停在港池裡。座標：格子中心為原點，正門朝 +z（前面）。
   六角格是平頂（左右尖），可用範圍約 ±3.4。 */
import * as THREE from 'three';
import { bakeLot } from './perf.js?v=flk1';
import { ROOT, add, rbox, cyl, sphere, mat, prism, tree, bush, anims, GOLD, glassMat } from './lib.js';

const NAVY='#30598c', NAVYD='#244873', WHITE='#f4f1ea', RED='#d9483b', QUAY='#e3ddd1', QUAYE='#cfc6b6', WOOD='#b9875a', WOODD='#94673f';
const QH=.32;   // 碼頭石岸的高度
const WY=-.37, OPEN_WATER=-.68;   /* 家長 11-20 07:40：港池打開和外面的海連成一片 → 水面就是海平面（index.html 的海在 y=-.7） */

function grp(x,y,z,ry=0,parent){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; (parent||ROOT).add(g); return g; }
function stick(A,B,r,c,parent){ const a=new THREE.Vector3(...A), b=new THREE.Vector3(...B), m=add(new THREE.Mesh(new THREE.CylinderGeometry(r,r,1,8),mat(c)),parent);
  m.position.copy(a).add(b).multiplyScalar(.5); m.scale.y=a.distanceTo(b); m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.clone().sub(a).normalize()); return m; }
function signTex(txt,bg=NAVY){ const c=document.createElement('canvas'); c.width=512; c.height=128; const g=c.getContext('2d'); g.fillStyle=bg; g.fillRect(0,0,512,128);
  g.fillStyle='#ffffff'; const fs=Math.min(76,Math.floor(470/txt.length)); g.font=`bold ${fs}px "PingFang TC","Noto Sans CJK TC","Noto Sans TC",sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(txt,256,68);
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; }
function wallSign(txt,w,x,y,z,ry=0,parent){ const g=grp(x,y,z,ry,parent); rbox(w+.08,w/4+.08,.05,NAVYD,0,-w/8-.04,0,.02,g);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshStandardMaterial({map:signTex(txt),roughness:.8})); p.position.z=.03; g.add(p); return g; }

/* 地面：後半是碼頭石岸（高 QH），前半是港池 */
const R=4.2-.42;
function hexPts(r){ const p=[]; for(let i=0;i<6;i++){ const a=i*Math.PI/3; p.push([r*Math.cos(a),r*Math.sin(a)]); } return p; }
function ground(zEdge){   // zEdge：石岸的前緣（往前是港池）
  /* 港池不再自己畫一片水：前面整個打開，直接用地圖上的海（家長 11-20 07:40） */
  // 外圍一圈矮堤（港池邊）
  const hp1=hexPts(R-.11); for(let i=0;i<6;i++){ if(i>=3) continue;   /* 家長 11-18 12:20：前面三邊的矮堤都拿掉 */   // 前面那一邊不砌堤：港池往外開口（家長 11-18，海獅浮台延伸到格子外）
    const [ax,ay]=hp1[i], [bx,by]=hp1[(i+1)%6], A=[ax,-ay], B=[bx,-by], L=Math.hypot(B[0]-A[0],B[1]-A[1]);
    const m=rbox(L+.12,.2,.22,QUAYE,(A[0]+B[0])/2,0,(A[1]+B[1])/2,.03); m.rotation.y=-Math.atan2(B[1]-A[1],B[0]-A[0]); }
  // 碼頭石岸：六角形後半（z < zEdge）
  const q=new THREE.Shape(); const pts=[]; const hp2=hexPts(R);
  for(let i=0;i<6;i++){ const [x1,y1]=hp2[i], [x2,y2]=hp2[(i+1)%6]; const z1=-y1, z2=-y2;   // Shape 的 y＝-z
    if(z1<=zEdge) pts.push([x1,z1]); if((z1-zEdge)*(z2-zEdge)<0){ const t=(zEdge-z1)/(z2-z1); pts.push([x1+(x2-x1)*t,zEdge]); } }
  pts.forEach(([x,z],i)=>i?q.lineTo(x,-z):q.moveTo(x,-z)); q.closePath();
  const qg=new THREE.ExtrudeGeometry(q,{depth:QH,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:1}); qg.rotateX(-Math.PI/2);
  add(new THREE.Mesh(qg,mat(QUAY)));
  // 岸邊：深色岸壁＋黃色警示線＋橡膠防撞墊
  const xs=pts.filter(p=>Math.abs(p[1]-zEdge)<1e-6).map(p=>p[0]).sort((a,b)=>a-b), x0=xs[0]+.1, x1=xs[1]-.1;
  rbox(x1-x0,.025,.08,'#f2c230',(x0+x1)/2,QH+.02,zEdge-.12,.005);
  for(let x=x0+.3;x<x1-.1;x+=.7) rbox(.16,.2,.08,'#3b3550',x,QH-.24,zEdge+.04,.03);
  return {x0,x1}; }

/* 繫船柱、救生圈、路燈 */
function bollard(x,z){ cyl(.07,.08,.14,NAVYD,x,QH,z,12); cyl(.1,.1,.04,NAVYD,x,QH+.14,z,12); }
function lifeRing(x,z,ry=0){ const g=grp(x,QH,z,ry); rbox(.05,.62,.05,'#9d98ad',0,0,0,.01,g); rbox(.34,.05,.05,'#9d98ad',0,.62,0,.01,g);
  for(let i=0;i<8;i++){ const seg=add(new THREE.Mesh(new THREE.TorusGeometry(.13,.04,8,12,Math.PI/4+.02),mat(i%2?WHITE:RED)),g); seg.position.set(0,.4,.04); seg.rotation.z=i*Math.PI/4; } }
function lampQ(x,z){ cyl(.03,.045,1.0,NAVYD,x,QH,z,10); sphere(.09,'#fff3c4',x,QH+1.08,z,{emissive:0xffe08a,emissiveIntensity:.4}); const c=add(new THREE.Mesh(new THREE.ConeGeometry(.12,.1,12),mat(NAVY))); c.position.set(x,QH+1.2,z); }

/* 船殼：俯視是尖船頭的形狀，往上長；上緣一圈白邊 */
function hullGeom(L,W,H,bowK=.35){ const s=new THREE.Shape(), hl=L/2, hw=W/2, b=L*bowK;
  s.moveTo(-hl,-hw*.85); s.lineTo(hl-b,-hw); s.quadraticCurveTo(hl-b*.15,-hw*.8,hl,0); s.quadraticCurveTo(hl-b*.15,hw*.8,hl-b,hw); s.lineTo(-hl,hw*.85); s.quadraticCurveTo(-hl-.06,0,-hl,-hw*.85);
  const g=new THREE.ExtrudeGeometry(s,{depth:H,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:2}); g.rotateX(-Math.PI/2); return g; }
function hull(L,W,H,c,band,deck,parent){ const g=new THREE.Group(); parent.add(g);
  add(new THREE.Mesh(hullGeom(L,W,H*.55),mat(c)),g).position.y=-H*.25;
  const b=add(new THREE.Mesh(hullGeom(L,W,H*.45),mat(band)),g); b.position.y=H*.3;
  const d=add(new THREE.Mesh(hullGeom(L*.96,W*.9,.02),mat(deck)),g); d.position.set(-L*.01,H*.75+.02,0);
  return g; }
/* 讓船在水上輕輕上下晃 */
function bob(g,amp=.02,sp=1.3,ph=Math.random()*6){ const y0=g.position.y; anims.push(t=>{ g.position.y=y0+Math.sin(t*sp+ph)*amp; g.rotation.z=Math.sin(t*sp*.8+ph)*.025; }); }

/* 魚箱：藍色塑膠箱裡放銀色的魚 */
function fishCrate(x,z,ry=0,stack=1){ const g=grp(x,QH,z,ry); for(let k=0;k<stack;k++){ rbox(.34,.14,.24,'#3d7fd0',0,k*.15,0,.02,g);
  if(k===stack-1) for(let i=0;i<3;i++){ const f=sphere(.05,'#c9d3dc',-.1+i*.1,k*.15+.14,0,{metalness:.4,roughness:.3},g); f.scale.set(1.8,.6,.8); } } }
function netPile(x,z){ const g=grp(x,QH,z); const a=sphere(.22,'#4e8a5f',0,.06,0,{flatShading:true},g); a.scale.set(1.3,.45,1); const b=sphere(.14,'#e9a23b',.18,.08,.05,{flatShading:true},g); b.scale.set(1,.5,1); for(let i=0;i<4;i++) sphere(.035,'#f2c230',-.2+i*.12,.15,.12,{},g); }
/* 漁具小倉庫：白牆、藍色斜屋頂、捲門 */
function gearShed(x,z,ry=0){ const g=grp(x,QH,z,ry);
  rbox(1.1,.7,.8,WHITE,0,0,0,.04,g); prism(1.24,.94,.36,NAVY,0,.7,0,'z',g); rbox(1.26,.05,.08,NAVYD,0,.68,.45,.01,g);
  rbox(.5,.5,.03,'#c3c8d0',-.15,0,.41,.01,g); for(let k=1;k<6;k++) rbox(.5,.012,.035,'#a7adb7',-.15,k*.085,.415,.002,g);
  rbox(.2,.2,.03,'#a8dcf0',.32,.35,.41,.01,g).material=glassMat; rbox(.26,.04,.06,NAVYD,.32,.31,.43,.01,g);
  wallSign('木星漁港',.62,.0,.62,.42,0,g); }
/* 木頭棧橋：從石岸伸進港池 */
function jetty(x,z0,len,w=.5){ for(let i=0;i<Math.round(len/.14);i++) rbox(w,.04,.12,i%2?WOOD:'#c49468',x,QH-.06,z0+.07+i*.14,.01);
  for(let k=0;k<=Math.floor(len/.7);k++) for(const s of [-1,1]) cyl(.04,.04,QH+.14-WY,WOODD,x+s*(w/2-.02),WY-.06,z0+.1+k*.7,8); }   // 橋墩一路插到水裡

/* 紅白燈塔（Lv2 起） */
function lighthouse(x,z,lv){ const g=grp(x,QH,z);
  cyl(.38,.42,.18,QUAYE,0,.025,0,24,g);   // 底座比平台（半徑 .64）小
  const H=2.2; for(let i=0;i<5;i++){ const r0=.3-.05*i/5*2, r1=.3-.05*(i+1)/5*2; cyl(r1,r0,H/5,i%2?WHITE:RED,0,.18+i*H/5,0,24,g); }
  rbox(.14,.24,.03,NAVYD,0,.2,.3,.02,g);
  cyl(.3,.3,.06,NAVYD,0,.18+H,0,24,g); for(let i=0;i<12;i++){ const a=i/12*Math.PI*2; cyl(.012,.012,.16,'#ffffff',Math.cos(a)*.27,.24+H,Math.sin(a)*.27,4,g); } cyl(.28,.28,.02,'#ffffff',0,.4+H,0,24,g);
  const lamp=cyl(.15,.15,.3,'#fff3c4',0,.24+H,0,16,g); lamp.material=mat('#fff3c4',{emissive:0xffd060,emissiveIntensity:lv>=3?.9:.5,transparent:true,opacity:.9});
  const cap=add(new THREE.Mesh(new THREE.ConeGeometry(.24,.26,20),mat(RED)),g); cap.position.y=.54+H+.13; sphere(.04,GOLD,0,.54+H+.3,0,{metalness:.5},g);
  /* 家長 12-04：要像真正的燈塔，光會旋轉。兩道方向相反的細長光束（越遠越淡）繞著燈室掃過；燈本身也跟著閃亮。Lv2 慢、Lv3 快 */
  const bg=new THREE.Group(); bg.position.y=.24+H+.06; g.add(bg);
  const BL=2.6, cv=document.createElement('canvas'); cv.width=4; cv.height=64; { const c=cv.getContext('2d'), gr=c.createLinearGradient(0,0,0,64); gr.addColorStop(0,'#ffffff'); gr.addColorStop(1,'#000000'); c.fillStyle=gr; c.fillRect(0,0,4,64); }
  const aT=new THREE.CanvasTexture(cv), bMat=new THREE.MeshBasicMaterial({color:0xfff0a0,alphaMap:aT,transparent:true,opacity:.75,depthWrite:false,side:THREE.DoubleSide});   // 越遠越淡（alphaMap 沿錐長漸層）
  for(let k=0;k<2;k++){ const geo=new THREE.ConeGeometry(.26,BL,20,1,true); geo.translate(0,-BL/2,0); geo.rotateZ(Math.PI/2);   // 尖端在燈、往 +x 張開
    const beam=new THREE.Mesh(geo,bMat); beam.rotation.y=k*Math.PI; bg.add(beam); }
  const sp=lv>=3?1.3:.9;
  anims.push(t=>{ bg.rotation.y=-t*sp; lamp.material.emissiveIntensity=(lv>=3?.9:.6)+.35*Math.abs(Math.sin(t*sp)); });
  return g; }
/* 候船室（Lv2 起）：白牆、藍色屋頂、大玻璃、時鐘、招牌嵌在牆上；旁邊一道登船橋 */
function terminal(x,z){ const g=grp(x,QH,z);
  rbox(2.0,.95,1.0,WHITE,0,0,0,.05,g); rbox(1.6,.46,.03,'#a8dcf0',0,.22,.5,.02,g).material=glassMat; for(let k=-2;k<=2;k++) rbox(.03,.46,.04,NAVYD,k*.4,.22,.515,.005,g);
  rbox(2.16,.1,1.16,NAVY,0,.95,0,.03,g); const r=prism(2.1,1.1,.42,NAVY,0,1.05,0,'z',g); rbox(.5,.06,.4,NAVYD,0,.72,.68,.02,g); for(const s of [-1,1]) cyl(.025,.025,.72,'#d5d8de',s*.2,0,.86,8,g);
  wallSign('木星碼頭',1.0,0,.84,.52,0,g);
  const ck=add(new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.04,24),mat('#ffffff')),g); ck.rotation.x=Math.PI/2; ck.position.set(0,1.27,.56); const cr=add(new THREE.Mesh(new THREE.TorusGeometry(.16,.025,8,24),mat(GOLD,{metalness:.5})),g); cr.position.set(0,1.27,.57);
  rbox(.015,.1,.01,'#3b3550',0,1.26,.59,.003,g); rbox(.07,.015,.01,'#3b3550',.03,1.27,.59,.003,g);
  cyl(.03,.03,.5,'#9d98ad',.75,1.05,-.2,6,g); const fl=rbox(.3,.18,.01,NAVY,.9,1.38,-.2,.005,g); anims.push(t=>{ fl.rotation.y=Math.sin(t*2.2)*.25; });
  return g; }
/* 白色渡輪（Lv2 起）：兩層船艙、一排圓窗、藍色煙囪 */
function rail(parent,x0,x1,z,y,segments){
  stick([x0,y+.085,z],[x1,y+.085,z],.009,'#dce0dc',parent);
  for(let i=0;i<=segments;i++) rbox(.017,.089,.017,'#e6e7e2',THREE.MathUtils.lerp(x0,x1,i/segments),y,z,.003,parent);
}
function ferry(x,z,ry=0){
  const g=grp(x,WY,z,ry); g.name='Coastal passenger ferry';
  hull(2.4,.77,.49,'#28516c',WHITE,'#d6d6cd',g);
  rbox(1.47,.27,.59,'#f3f3e9',-.18,.36,0,.04,g);
  rbox(1.28,.05,.62,'#d6d8d1',-.17,.635,0,.014,g);
  rbox(.80,.22,.46,'#f2f0e6',-.11,.69,0,.045,g);
  rbox(.87,.052,.52,'#35536a',-.10,.91,0,.02,g);
  for(const side of [-1,1]){
    for(let i=0;i<8;i++) rbox(.105,.087,.012,'#456875',-.77+i*.17,.45,side*.298,.004,g);
    for(let i=0;i<4;i++) rbox(.105,.074,.012,'#395766',-.4+i*.16,.779,side*.234,.004,g);
    rail(g,.56,.87,side*.235,.389,2);
    rail(g,-1.10,-.94,side*.29,.387,1);
    const ring=add(new THREE.Mesh(new THREE.TorusGeometry(.044,.011,5,12),mat('#cd6449')),g);
    ring.position.set(.4,.502,side*.312);
    sphere(.025,side<0?'#bd4e45':'#75a985',.34,.93,side*.22,{},g);
  }
  for(let i=0;i<3;i++) rbox(.012,.07,.098,'#3a5a6d',.293,.79,(i-1)*.126,.004,g);
  cyl(.062,.079,.18,'#547388',-.44,.963,0,12,g);
  cyl(.064,.064,.052,'#29353b',-.44,1.141,0,12,g);
  cyl(.012,.022,.27,'#e6e7dc',.085,.960,0,8,g);
  stick([.084,1.14,-.12],[.084,1.14,.12],.01,'#e6e7dc',g);
  rbox(.16,.03,.045,'#52636c',.085,1.2,0,.004,g);
  rbox(.25,.026,.32,'#a29477',.72,.392,0,.006,g);
  return g;
}
/* 貨櫃的角件、門框、直條肋板和鎖桿。岸上和船上使用同一款。 */
const CC=['#a95549','#3b607b','#c99a4a','#5e815f','#4a8985','#bd8057'];
function container(x,y,z,c,ry=0,parent){
  const g=grp(x,y,z,ry,parent); g.userData.rigid=1;   // 12-05 優化：吊車吊的貨櫃整個一起動或一起出現，裡面的零件可以先合併
  const shadow=new THREE.Color(c).offsetHSL(0,0,-.13);
  rbox(.8,.3,.32,c,0,0,0,.012,g);
  for(let k=-5;k<=5;k++) rbox(.015,.258,.336,shadow.getHex(),k*.061,.023,0,.003,g);
  for(const sx of [-1,1]) for(const sz of [-1,1]){
    rbox(.031,.294,.028,shadow.getHex(),sx*.385,.004,sz*.153,.004,g);
    for(const yy of [.008,.273]) rbox(.039,.023,.034,c,sx*.386,yy,sz*.155,.003,g);
  }
  for(const zz of [-.096,.096]){
    cyl(.006,.006,.254,'#b2b5ac',.412,.024,zz,6,g);
    rbox(.018,.016,.036,'#9ba298',.418,.093,zz+.01,.002,g);
  }
  rbox(.016,.267,.008,shadow.getHex(),.405,.014,0,.002,g);
  return g;
}
function cargoShip(x,z,crane=false){
  const g=grp(x,WY,z); g.name='Container freighter'; g.userData.rigid=1;
  hull(2.75,.81,.54,'#aa493e','#203c53','#778480',g);
  rbox(.50,.22,.45,'#c9d0c9',-.94,.415,0,.023,g);
  rbox(.44,.37,.41,WHITE,-.94,.65,0,.019,g);
  rbox(.51,.067,.46,'#e4e4d8',-.92,1.025,0,.018,g);
  for(const side of [-1,1]){
    for(let i=0;i<3;i++) rbox(.074,.067,.014,'#3e5a69',-1.085+i*.127,.903,side*.21,.004,g);
    rail(g,.83,1.16,side*.236,.424,2);
    rail(g,-1.26,-1.15,side*.255,.42,1);
  }
  for(let i=-1;i<=1;i++) rbox(.012,.074,.084,'#3e5a69',-.714,.899,i*.123,.004,g);
  cyl(.067,.082,.23,'#b58358',-1.02,1.095,0,10,g);
  cyl(.07,.07,.038,'#343b3e',-1.02,1.316,0,10,g);
  cyl(.015,.021,.28,'#dce0db',-.80,1.086,0,6,g);
  stick([-.8,1.28,-.12],[-.8,1.28,.12],.009,'#dce0db',g);
  for(let a=0;a<2;a++) for(let b=0;b<2;b++){
    if(crane&&a===1) continue;   // 12-05 家長：有吊車時，右邊這一疊讓吊車真的吊上來放
    const cell=container(-.29+a*.67,.418,(b-.5)*.285,CC[a*2+b],0,g);
    cell.scale.set(.80,.68,.83);
    if(a===0||b===0){
      const upper=container(-.29+a*.67,.626,(b-.5)*.285,CC[(a+b+3)%CC.length],0,g);
      upper.scale.copy(cell.scale);
    }
  }
  cyl(.055,.055,.048,'#867a5f',.91,.416,0,10,g);
  bob(g,.009,1.0);
  if(crane){   // 吊車要堆上來的兩個貨櫃（下層、上層），平常隱藏，吊車放下去才出現
    g.userData.deck=[0,1].map(k=>{ const c=container(.45,.418+k*.208,0,CC[k?3:2],0,g); c.scale.set(.80,.68,.83); c.visible=false; return c; });
  }
  return g;
}
/* 鐵達尼號（原 Lv3，新制最高級；家長 12-04 23:20：貨輪拿掉，改一艘鐵達尼號在外海繞圈，有時出現、有時消失）。
   上網查的樣子：黑色船殼、水線下紅色、白色上層建築、四根「白星黃」煙囪（黑頂、往後傾）、兩根桅杆、船頭抬高、救生艇一排排掛在船邊、船殼上一圈金色細線。 */
const TITANIC_CYCLE=148, TITANIC_PASS=76;
function titanic(){ const root=grp(-15,OPEN_WATER,12), g=new THREE.Group(); root.add(g); root.name='RMS Titanic'; const L=5.35, W=.67, H=.52;
  hull(L,W,H,'#9e3a2f','#15171c','#b99a6a',g);
  for(const side of [-1,1]){
    rbox(3.69,.014,.012,'#c5a165',-.30,H*.51,side*(W/2+.029),.003,g);
    for(let i=0;i<19;i++){
      rbox(.026,.025,.012,'#8e9288',-2.16+i*.19,H*.40,side*(W/2+.031),.003,g);
    }
    rail(g,1.52,2.10,side*.23,H*.815,5);
    rail(g,-2.54,-1.71,side*.265,H*.80,6);
  }
  rbox(.6,.1,W*.8,'#15171c',L*.5-.55,H*.75,0,.03,g);                                          // 船頭甲板抬高
  rbox(3.4,.18,.57,'#f4f1ea',-.35,H*.75,0,.04,g); rbox(2.74,.16,.49,'#f4f1ea',-.2,H*.75+.18,0,.04,g);   // 兩層白色上層建築
  rbox(.34,.14,.4,'#f4f1ea',1.16,H*.75+.18,0,.03,g); rbox(.1,.04,.5,'#3a4a5a',1.34,H*.75+.3,0,.01,g);   // 前面的駕駛台和兩邊的翼
  for(const side of [-1,1]){
    for(let i=0;i<17;i++) rbox(.083,.033,.012,'#354553',-1.84+i*.188,H*.75+.093,side*.287,.003,g);
    for(let i=0;i<13;i++) rbox(.084,.029,.012,'#354553',-1.43+i*.185,H*.75+.259,side*.248,.003,g);
    for(let i=0;i<8;i++){
      const x=-1.54+i*.327;
      rbox(.169,.038,.054,'#dbc5a0',x,H*.75+.343,side*.263,.014,g);
      for(const k of [-.073,.073]) stick([x+k,H*.75+.305,side*.212],[x+k,H*.75+.401,side*.285],.008,'#eae5d9',g);
    }
  }
  for(const [i,x] of [-1.01,-.39,.23,.85].entries()){
    const f=grp(x,H*.75+.34,0,0,g);
    f.rotation.z=.11;
    const body=cyl(.091,.104,.38,'#d5a967',0,0,0,16,f); body.scale.x=1.16;
    const collar=cyl(.094,.091,.103,'#25292c',0,.38,0,16,f); collar.scale.x=1.16;
    cyl(.067,.067,.009,'#101315',0,.483,0,12,f);
    if(i<3) cyl(.011,.014,.14,'#bc9c73',-.12,.01,.04,6,f);
  }
  for(const [x,h] of [[1.93,.92],[-2.12,.83]]){
    cyl(.012,.020,h,'#b9a27e',x,H*.75,0,8,g);
    stick([x,H*.75+h,0],[x*.81,H*.75+.13,.168],.006,'#a79c86',g);
    stick([x,H*.75+h,0],[x*.81,H*.75+.13,-.168],.006,'#a79c86',g);
    stick([x,H*.75+h*.74,-.12],[x,H*.75+h*.74,.12],.008,'#b9a27e',g);
  }
  root.scale.setScalar(1);
  const wk=[]; for(let i=0;i<6;i++){ const m=new THREE.Mesh(new THREE.CircleGeometry(.1,12),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.y=.06; g.add(m); wk.push(m); }   // 船尾白浪
  try{ bakeLot(g); }catch(e){}   /* 12-05 優化：鐵達尼號 200 多個零件，同色的先合成一塊（船身整個一起動、淡入淡出） */
  const mats=[]; root.traverse(o=>{ if(o.isMesh&&o.material&&!wk.includes(o)){ o.material=o.material.clone(); mats.push(o.material); } });
  root.userData.moving=1; g.userData.moving=1;
  root.visible=false;
  let started;
  anims.push(t=>{
    started??=t;
    const elapsed=(t-started+TITANIC_CYCLE-12)%TITANIC_CYCLE;
    root.visible=elapsed<TITANIC_PASS;
    if(!root.visible) return;
    const u=elapsed/TITANIC_PASS;
    const fade=sm01(elapsed/9)*sm01((TITANIC_PASS-elapsed)/11);
    root.position.set(-15+32*u,OPEN_WATER+Math.sin(t*.9)*.012,11.3+1.8*Math.sin(Math.PI*u));
    g.rotation.y=Math.atan2(-1.8*Math.PI*Math.cos(Math.PI*u),32);
    g.rotation.z=Math.sin(t*.7)*.009;
    for(const m of mats){
      const transparent=fade<.995;
      if(m.transparent!==transparent){ m.transparent=transparent; m.needsUpdate=true; }
      m.opacity=fade;
      m.depthWrite=!transparent;
    }
    wk.forEach((m,i)=>{
      const ph=(t*.5+i/6)%1;
      m.position.set(-L/2-ph*1.4,.04,(i%2?1:-1)*(.05+ph*.35));
      m.scale.setScalar(1+ph*2.6);
      m.material.opacity=(1-ph)*.48*fade;
    });
  });
  return root; }
/* 貨櫃起重機（Lv3）：藍色門形支架、長吊臂伸到港池上方，吊車小車來回移動 */
const ZA=-.45, ZB=.1, zP0=-.15;
function gantry(x,z,ship){ const g=grp(x,QH,z); g.userData.rigid=1; const H=3.4, C=NAVY;
  for(const sx of [-.55,.55]) for(const sz of [-.75,.45]){ rbox(.12,H,.12,C,sx,0,sz,.02,g); rbox(.24,.1,.24,'#3b3550',sx,0,sz,.02,g); }
  for(const sz of [-.75,.45]) rbox(1.22,.12,.12,C,0,H*.45,sz,.02,g);
  for(const sx of [-.55,.55]){ rbox(.12,.12,1.32,C,sx,H*.45,-.15,.02,g); stick([sx,.2,-.75],[sx,H*.45,.45],.03,C,g); }
  rbox(1.3,.18,5.6,C,0,H,1.5,.03,g); rbox(.6,.12,.6,'#f2c230',0,H+.18,-.95,.02,g);                    // 吊臂：加長，一路伸到貨輪上方（家長 12-05）
  stick([0,H+.18,-.9],[0,H+.9,-.6],.03,C,g); stick([0,H+.9,-.6],[0,H+.12,4.1],.015,'#9d98ad',g); stick([0,H+.9,-.6],[0,H+.12,1.6],.015,'#9d98ad',g);
  rbox(.42,.38,.4,WHITE,.45,H-.38,-.6,.03,g); rbox(.42,.12,.02,'#a8dcf0',.45,H-.22,-.39,.01,g).material=glassMat;
  const TY=H-.12, tr=grp(0,TY,zP0,0,g); tr.userData.moving=1; tr.userData.rigid=1; rbox(.5,.14,.4,'#f2c230',0,0,0,.02,tr);
  const cab=[-.12,.12].map(sx=>{ const m=add(new THREE.Mesh(new THREE.BoxGeometry(.02,1,.02),mat('#3b3550')),tr); m.position.x=sx; return m; });
  const hang=new THREE.Group(); tr.add(hang); rbox(.7,.06,.3,'#f2c230',0,0,0,.01,hang);
  const SC=[.80/.72,.68/.72,.83/.72], BH=.3*SC[1];   // 貨櫃縮放成跟船上的一樣大（吊車整體縮了 .72）
  const mk=(c,parent,x,z)=>{ const b=container(x,0,z,c,0,parent); b.scale.set(...SC); b.visible=false; return b; };
  const carry=[mk(CC[2],hang,0,0),mk(CC[3],hang,0,0)]; carry.forEach(b=>b.position.y=-BH);
  const qA=mk(CC[2],g,0,ZA), qB=mk(CC[3],g,0,ZB); qA.visible=qB.visible=true;
  const deck=ship&&ship.userData.deck;
  // 動作表：[秒數, 吊車前後位置 z, 貨櫃底部高度 b, 動作]；b 是貨櫃底部離碼頭地面的高度（吊車座標），HC＝搬運時的安全高度
  const HC=1.9, BL=(WY-QH+.418)/.72, BU=(WY-QH+.626)/.72, ZS=3.39;
  const steps=[[1.2,ZA,0],[0,ZA,0,'g1'],[1.2,ZA,HC],[3,ZS,HC],[1.3,ZS,BL],[0,ZS,BL,'p1'],[1,ZS,HC],
    [3,ZB,HC],[1.2,ZB,0],[0,ZB,0,'g2'],[1.2,ZB,HC],[3,ZS,HC],[1.3,ZS,BU],[0,ZS,BU,'p2'],[1,ZS,HC],[2.5,ZS,HC],
    [1.3,ZS,BU],[0,ZS,BU,'g2s'],[1.2,ZS,HC],[3,ZB,HC],[1.2,ZB,0],[0,ZB,0,'p2q'],[1,ZB,HC],
    [3,ZS,HC],[1.3,ZS,BL],[0,ZS,BL,'g1s'],[1.2,ZS,HC],[3,ZA,HC],[1.2,ZA,0],[0,ZA,0,'p1q'],[1,ZA,HC],[2.5,ZA,HC]];
  let CYC=0; for(const st of steps) CYC+=st[0];
  const ease=u=>u*u*(3-2*u);
  anims.push(t=>{
    let tau=((t%CYC)+CYC)%CYC, z=ZA, b=HC, acc=0; let pz=ZA, pb=HC;
    const f={qA:1,qB:1,dL:0,dU:0,c1:0,c2:0};
    for(const [d,tz,tb,ev] of steps){
      if(d===0){ if(acc<=tau){ if(ev==='g1'){f.qA=0;f.c1=1;} else if(ev==='p1'){f.c1=0;f.dL=1;} else if(ev==='g2'){f.qB=0;f.c2=1;} else if(ev==='p2'){f.c2=0;f.dU=1;}
          else if(ev==='g2s'){f.dU=0;f.c2=1;} else if(ev==='p2q'){f.c2=0;f.qB=1;} else if(ev==='g1s'){f.dL=0;f.c1=1;} else if(ev==='p1q'){f.c1=0;f.qA=1;} } continue; }
      if(tau<acc+d){ const u=ease((tau-acc)/d); z=pz+(tz-pz)*u; b=pb+(tb-pb)*u; acc=-1; break; }
      acc+=d; pz=tz; pb=tb; z=tz; b=tb; }
    tr.position.z=z; const hy=b+BH-TY; hang.position.y=hy; for(const m of cab){ const L=-(hy+.06); m.scale.y=L; m.position.y=-L/2; }
    qA.visible=!!f.qA; qB.visible=!!f.qB; carry[0].visible=!!f.c1; carry[1].visible=!!f.c2; if(deck){ deck[0].visible=!!f.dL; deck[1].visible=!!f.dU; } });
  return g; }

/* 螃蟹圓招牌（家長 11-18：像舊金山漁人碼頭那樣，但圖案自己畫）：藍框白底紅螃蟹，下面一條招牌字 */
function crabTex(){ const c=document.createElement('canvas'); c.width=c.height=512; const g=c.getContext('2d');
  g.fillStyle=NAVY; g.beginPath(); g.arc(256,256,250,0,Math.PI*2); g.fill(); g.fillStyle='#ffffff'; g.beginPath(); g.arc(256,256,212,0,Math.PI*2); g.fill();
  g.strokeStyle='#f2c230'; g.lineWidth=10; g.beginPath(); g.arc(256,256,230,0,Math.PI*2); g.stroke();
  const red='#e0443a', dk='#a8281f'; g.lineCap='round'; g.strokeStyle=red; g.lineWidth=16;
  for(const s of [-1,1]) for(let k=0;k<3;k++){ g.beginPath(); g.moveTo(256+s*60,300+k*22); g.quadraticCurveTo(256+s*(120+k*8),300+k*30,256+s*(150+k*6),350+k*28); g.stroke(); }   // 腳
  for(const s of [-1,1]){ g.beginPath(); g.moveTo(256+s*70,260); g.quadraticCurveTo(256+s*120,200,256+s*120,160); g.stroke();   // 大螯
    g.fillStyle=red; g.beginPath(); g.ellipse(256+s*122,140,34,40,s*.3,0,Math.PI*2); g.fill(); g.fillStyle='#ffffff'; g.beginPath(); g.moveTo(256+s*122,140); g.lineTo(256+s*150,108); g.lineTo(256+s*112,104); g.closePath(); g.fill(); }
  g.fillStyle=red; g.beginPath(); g.ellipse(256,290,98,66,0,0,Math.PI*2); g.fill(); g.fillStyle=dk; g.beginPath(); g.ellipse(256,305,70,36,0,0,Math.PI); g.fill();
  for(const s of [-1,1]){ g.strokeStyle=red; g.lineWidth=8; g.beginPath(); g.moveTo(256+s*22,236); g.lineTo(256+s*28,206); g.stroke(); g.fillStyle='#ffffff'; g.beginPath(); g.arc(256+s*28,200,15,0,Math.PI*2); g.fill(); g.fillStyle='#3b3550'; g.beginPath(); g.arc(256+s*30,202,7,0,Math.PI*2); g.fill(); }
  g.strokeStyle='#ffffff'; g.lineWidth=6; g.beginPath(); g.arc(256,285,26,.2,Math.PI-.2); g.stroke();   // 笑臉
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; }
function crabSign(x,z,txt,big){ const k=big?1:.8, g=grp(x,QH,z); g.scale.setScalar(k);
  for(const s of [-1,1]){ cyl(.05,.06,1.75,NAVYD,s*.55,0,0,10,g); cyl(.08,.08,.06,'#f2c230',s*.55,1.75,0,10,g); }
  const disk=add(new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.07,40),[mat(NAVY),new THREE.MeshStandardMaterial({map:crabTex(),roughness:.7}),mat(NAVY)]),g);
  disk.geometry.groups.length=0; disk.geometry.addGroup(0,Infinity,0); disk.material=mat(NAVY); disk.rotation.x=Math.PI/2; disk.position.set(0,1.85,0);
  const face=new THREE.Mesh(new THREE.CircleGeometry(.6,40),new THREE.MeshStandardMaterial({map:crabTex(),roughness:.7})); face.position.set(0,1.85,.04); g.add(face);
  const back=new THREE.Mesh(new THREE.CircleGeometry(.6,40),new THREE.MeshStandardMaterial({map:crabTex(),roughness:.7})); back.position.set(0,1.85,-.04); back.rotation.y=Math.PI; g.add(back);
  wallSign(txt,1.1,0,1.1,.03,0,g); const b2=wallSign(txt,1.1,0,1.1,-.03,Math.PI,g);
  return g; }
/* 海獅：躺在浮台上，頭會抬起來晃一晃 */
function seaLion(x,y,z,ry,parent,ph=Math.random()*6){
  const g=grp(x,y,z,ry,parent), C='#79624b', C2='#947756';
  sphere(.13,C,0,.095,0,{roughness:.58},g).scale.set(2.0,.79,1);
  sphere(.088,'#a48a6c',.089,.057,0,{},g).scale.set(1.58,.61,1.06);
  const tl=grp(-.20,.067,0,0,g), hg=grp(.17,.125,0,0,g);
  sphere(.072,C,-.06,0,0,{},tl).scale.set(1.6,.66,.94);
  for(const side of [-1,1]){
    const flipper=sphere(.057,C2,-.147,-.011,side*.052,{},tl);
    flipper.scale.set(1.65,.38,.63); flipper.rotation.y=side*.36;
    const fore=sphere(.065,C2,.075,.032,side*.106,{},g);
    fore.scale.set(1.5,.38,.59); fore.rotation.y=side*.46;
  }
  sphere(.084,C,-.013,.06,0,{},hg).scale.set(1,1.42,.85);
  sphere(.078,C2,.062,.143,0,{},hg).scale.set(1.02,.83,.89);
  sphere(.044,'#b19a7a',.124,.113,0,{},hg).scale.set(1.09,.75,1.21);
  sphere(.016,'#403831',.166,.125,0,{},hg).scale.set(1,.68,1.18);
  for(const side of [-1,1]){
    sphere(.013,'#332d27',.097,.157,side*.052,{},hg);
    sphere(.017,C,.009,.155,side*.062,{},hg).scale.set(.79,1.19,.52);
    for(let i=0;i<3;i++) stick([.139,.11+i*.008,side*.035],[.185,.099+i*.017,side*.067],.0029,'#c0ae92',hg);
  }
  anims.push(t=>{
    const lift=g.userData.feed??Math.max(0,Math.sin(t*.9+ph)-.3);
    g.userData.nose=hg;
    hg.rotation.z=lift*.77;
    hg.rotation.y=Math.sin(t*.5+ph)*.23;
    tl.rotation.z=Math.sin(t*8.2)*Math.max(0,Math.sin(t*1.55+ph)-.35)*.25;
  });
  return g;
}
const swims=new WeakMap();
export function pierTap(lot){
  const swim=swims.get(lot);
  if(swim&&performance.now()-swim.started>=4700) swim.started=performance.now();
  const sail=sails.get(lot);
  if(sail&&!sail.active){ sail.active=true; sail.started=performance.now(); sailSound(SAIL_T); }
}
/* 家長 12-04：點碼頭，渡輪（Lv1 是小漁船）開出港、繞一圈再回來；繞的時候鏡頭拉遠，有汽笛、引擎聲、白浪和煙。參考消防總局直升機（s2_fire_hq.js）的點擊／拉遠做法 */
const sails=new WeakMap(), SAIL_T=34;
const sm01=u=>{ u=THREE.MathUtils.clamp(u,0,1); return u*u*(3-2*u); };
export function pierCamPull(lot){
  const s=sails.get(lot); if(!s||!s.active) return 0;
  const t=(performance.now()-s.started)/1000;
  return sm01(t/3.5)*(1-sm01((t-(SAIL_T-5))/5));
}
let actx;
function sailSound(T){ if(window.__wcMuted) return; try{
  actx=actx||new (window.AudioContext||window.webkitAudioContext)(); if(actx.state==='suspended') actx.resume();
  const t0=actx.currentTime+.03, out=actx.createGain(); out.gain.value=.8; out.connect(actx.destination);
  const horn=(at,len)=>{ for(const [f,g] of [[147,.15],[110,.13],[220,.04]]){   // 汽笛：低低的「嗚——」
    const o=actx.createOscillator(), lp=actx.createBiquadFilter(), v=actx.createGain(); o.type='sawtooth'; o.frequency.value=f; lp.type='lowpass'; lp.frequency.value=650;
    v.gain.setValueAtTime(0,t0+at); v.gain.linearRampToValueAtTime(g,t0+at+.12); v.gain.setValueAtTime(g,t0+at+len); v.gain.exponentialRampToValueAtTime(.001,t0+at+len+.5);
    o.connect(lp); lp.connect(v); v.connect(out); o.start(t0+at); o.stop(t0+at+len+.6); } };
  if(window.__wcSfx){ window.__wcSfx('boat-horn',.75,0); window.__wcSfx('boat-horn',.6,T-5.2); return; } else { horn(0,1.0); horn(T-5.2,1.0); }   /* 12-05 家長：舊的合成聲音（引擎、水花）拿掉，只留真的汽笛錄音 */   /* 12-05：汽笛改用真的錄音 */
  const len=actx.sampleRate*2, buf=actx.createBuffer(1,len,actx.sampleRate), d=buf.getChannelData(0); let last=0;
  for(let i=0;i<len;i++){ last=(last+.02*(Math.random()*2-1))/1.02; d[i]=last*3.5; }
  const env=(g,peak)=>{ g.gain.setValueAtTime(0,t0+.6); g.gain.linearRampToValueAtTime(peak,t0+2.2); g.gain.setValueAtTime(peak,t0+T-5); g.gain.linearRampToValueAtTime(0,t0+T-.8); };
  const noise=(type,freq,q,peak)=>{ const n=actx.createBufferSource(); n.buffer=buf; n.loop=true; const f=actx.createBiquadFilter(); f.type=type; f.frequency.value=freq; f.Q.value=q; const g=actx.createGain(); n.connect(f); f.connect(g); g.connect(out); env(g,peak); n.start(t0); n.stop(t0+T); };
  noise('lowpass',190,.7,.55);                // 引擎低低的隆隆聲
  noise('bandpass',1300,.5,.05);              // 水花聲
  const o=actx.createOscillator(), lp=actx.createBiquadFilter(), g=actx.createGain(), lfo=actx.createOscillator(), lg=actx.createGain();   // 引擎「突突突」
  o.type='sawtooth'; o.frequency.value=46; lp.type='lowpass'; lp.frequency.value=150; lfo.frequency.value=7; lg.gain.value=9; lfo.connect(lg); lg.connect(o.frequency);
  o.connect(lp); lp.connect(g); g.connect(out); env(g,.12); o.start(t0); lfo.start(t0); o.stop(t0+T); lfo.stop(t0+T);
}catch(e){} }
const lerpAng=(a,b,k)=>{ const d=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI; return a+d*k; };
/* 12-08 家長：船不能撞到左邊貨櫃船、不能倒退走，要「上網學船怎麼開」。
   真的渡輪離港（unberthing）：先用船頭／船尾側推器把船「橫著」推離碼頭 → 在港池裡原地轉向（雙俥＋側推器可以原地轉）→ 船頭朝外、往前開出港。
   進港反過來：慢慢減速、船頭朝港池開回來 → 停在泊位外原地轉成和碼頭平行 → 側推器把船橫著推回碼頭。全程沒有倒車。 */
const SLIDE=1.0;   // 側推離碼頭的距離（往海那邊）
const PH=[4,7.5,27,30.5,SAIL_T];   // 秒：側推出去｜原地轉向｜出港繞一圈回來｜原地轉向｜側推靠岸
export const SAIL_PATHS={
  ferry:{pts:(x,z)=>[[x,z+SLIDE],[x,z+2.0],[x+.5,3.9],[1.85,5.35],[2.15,6.85],[1.0,7.85],[-.6,7.7],[-1.45,6.4],[-1.15,4.85],[-.35,3.85],[x-.05,z+2.0],[x,z+SLIDE]]}
};
export function sailCurve(mode,dx,dz){ const c=new THREE.CatmullRomCurve3(SAIL_PATHS[mode].pts(dx,dz).map(([x,z])=>new THREE.Vector3(x,0,z)),false,'centripetal'); c.arcLengthDivisions=400; return c; }
const hOf=tn=>Math.atan2(-tn.z,tn.x);   // 船的本地 +x 是船頭
export function sailPose(curve,mode,e,ry0,dx,dz){   // e＝出發後幾秒；回傳位置、船頭方向、和「往前開的速度感」（給白浪用）
  const k=u=>sm01(u), z1=dz+SLIDE, hOut=hOf(curve.getTangentAt(0)), hIn=hOf(curve.getTangentAt(1));
  const toward=(a,b)=>{ let d=((b-a)%(2*Math.PI)+2*Math.PI)%(2*Math.PI); if(d>Math.PI) d-=2*Math.PI; return d; };
  if(e<PH[0]) return {x:dx,z:THREE.MathUtils.lerp(dz,z1,k(e/PH[0])),h:ry0,go:.15};
  if(e<PH[1]) return {x:dx,z:z1,h:ry0+toward(ry0,hOut)*k((e-PH[0])/(PH[1]-PH[0])),go:.2};
  if(e<PH[2]){ const u=k((e-PH[1])/(PH[2]-PH[1])), p=curve.getPointAt(u); return {x:p.x,z:p.z,h:hOf(curve.getTangentAt(u)),go:Math.sqrt(Math.sin(Math.PI*u))}; }
  if(e<PH[3]) return {x:dx,z:z1,h:hIn+toward(hIn,ry0)*k((e-PH[2])/(PH[3]-PH[2])),go:.2};
  return {x:dx,z:THREE.MathUtils.lerp(z1,dz,k((e-PH[3])/(PH[4]-PH[3]))),h:ry0,go:.15};
}
function setupSail(boat,L,dx,dz,ry0,funnel,mode){
  const curve=sailCurve(mode,dx,dz), total=curve.getLength();
  ROOT.userData.pierBoat=boat;
  const sail={active:false,started:0,heading:ry0}; sails.set(ROOT,sail);
  boat.userData.moving=1; boat.userData.rigid=1;   // 告訴 perf.js 這艘船會動，不要把船身零件烤進靜態合併網格（不然船開走了零件還留在原地；Lv1 小漁船原本就因此只剩藍色船殼）
  const wake=new THREE.Group(); boat.add(wake); const fm=[];   // 白浪：船尾拖一串慢慢散開的泡沫
  for(let i=0;i<8;i++){ const m=new THREE.Mesh(new THREE.CircleGeometry(.09,12),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false})); m.rotation.x=-Math.PI/2; wake.add(m); fm.push(m); }
  const pm=[], puffs=new THREE.Group(); boat.add(puffs);
  for(let i=0;i<5;i++){ const m=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:0xe6e6ee,transparent:true,opacity:0,depthWrite:false})); puffs.add(m); pm.push(m); }
  anims.push((t,dt)=>{
    /* 12-08 找到船「倒退走」的真正原因：perf.js 烤模型時用 quaternion 存回船的方向，Euler 變成 (-π,0,-π)；之後只改 rotation.y，
       實際看到的方向會變成 π−heading（左右顛倒）→ 往左開時船尾在前。每一格都把 x、z 擺正，只留 bob 的小小搖晃。 */
    if(Math.abs(boat.rotation.x)>1){ const eu=new THREE.Euler().setFromQuaternion(boat.quaternion,'YXZ'); boat.rotation.set(0,eu.y,0); }
    if(!sail.active){ for(const m of fm) m.material.opacity=0; for(const m of pm) m.material.opacity=0; return; }
    const e=boat.userData.ride??(performance.now()-sail.started)/1000;
    if(e>=SAIL_T){ sail.active=false; boat.position.set(dx,WY,dz); boat.rotation.set(0,ry0,0); return; }
    const q=sailPose(curve,mode,e,ry0,dx,dz);
    boat.position.set(q.x,THREE.MathUtils.lerp(WY,OPEN_WATER,sm01((q.z-1.9)/3.5))+.008*Math.sin(t*1.15),q.z);
    const frame=Math.min(Math.max(dt||1/60,0),.1);
    sail.heading=lerpAng(sail.heading,q.h,1-Math.exp(-frame*12));
    boat.rotation.set(0,sail.heading,Math.abs(boat.rotation.z)>1?0:boat.rotation.z);
    const w=q.go;
    fm.forEach((m,i)=>{ const ph=(t*.9+i/8)%1, side=i%2?1:-1; m.position.set(-L/2-ph*L*.9,.024,side*(.05+ph*.28)); m.scale.setScalar(1+ph*2.4); m.material.opacity=(1-ph)*.6*w; });
    pm.forEach((m,i)=>{ const ph=(t*.7+i/5)%1; m.position.set(funnel[0]-ph*.5,funnel[1]+ph*.6,funnel[2]); m.scale.setScalar(.7+ph*1.8); m.material.opacity=(1-ph)*.45*w; });
  });
  boat.userData.depart=()=>{sail.active=true;sail.started=performance.now();sailSound(SAIL_T)};
  boat.userData.stop=()=>{sail.active=false;delete boat.userData.ride;boat.position.set(dx,WY,dz);boat.rotation.set(0,ry0,0)};
  return sail; }
function animateSwim(lion,edge){
  const home=lion.position.clone(), yaw=lion.rotation.y;
  ROOT.userData.pierLion=lion;
  const swim={started:-Infinity};
  swims.set(ROOT,swim);
  lion.userData.moving=1;
  const waterZ=edge+.42, waterY=-.24, radius=.36;
  anims.push(t=>{
    const elapsed=lion.userData.dive??(performance.now()-swim.started)/1000;
    if(elapsed>=4.7){
      lion.position.copy(home);
      lion.rotation.set(0,yaw,0);
      return;
    }
    if(elapsed>=.85&&elapsed<3.75){
      const angle=(elapsed-.85)/2.9*Math.PI*2;
      lion.position.set(home.x+radius*Math.sin(angle),
        waterY+.025*Math.sin(t*12),waterZ+radius*(1-Math.cos(angle)));
      lion.rotation.set(.12*Math.sin(t*10),-angle,.08*Math.sin(t*12));
      return;
    }
    const returning=elapsed>=3.75;
    const u=returning?(elapsed-3.75)/.95:elapsed/.85;
    const outward=returning?1-u:u;
    lion.position.set(home.x,THREE.MathUtils.lerp(home.y,waterY,outward)+
      .49*Math.sin(Math.PI*u),THREE.MathUtils.lerp(home.z,waterZ,outward));
    const facing=returning?Math.PI/2:-Math.PI/2;
    const turn=Math.sin(Math.PI*u);
    lion.rotation.set(0,THREE.MathUtils.lerp(returning?0:yaw,returning?yaw:0,u)
      +turn*facing,.25*Math.sin(2*Math.PI*u));
  });
}
function sealRaft(x,z,w,d,n,interactive=false){ const g=grp(x,WY,z); g.name='Sea lion raft'; g.userData.rigid=1; rbox(w,.08,d,'#b9875a',0,0,0,.02,g); for(let i=0;i<Math.round(w/.16);i++) rbox(.012,.085,d+.01,WOODD,-w/2+.08+i*.16,0,0,.003,g);
  for(const s of [-1,1]) rbox(w+.04,.06,.08,'#e8e4dc',0,-.03,s*(d/2-.02),.02,g);
  const P=[[-.18,.24,.15],[.2,-.24,Math.PI+.2],[.22,.26,-.3],[-.24,-.22,Math.PI-.25]]; for(let i=0;i<n;i++){ const [px,pz,r]=P[i]; const lion=seaLion(px*w,.08,pz*d,r,g); if(interactive&&i===0) animateSwim(lion,d/2); }   // 分兩排躺，不要擠在一起
  bob(g,.012,1.0); return g; }
/* 海鷗：白身、灰翅膀、黃嘴；停著的、在天上繞圈的 */
function gull(x,y,z,ry=0,parent){ const g=grp(x,y,z,ry,parent); const b=sphere(.045,'#ffffff',0,.05,0,{},g); b.scale.set(1.6,.9,.9);
  sphere(.03,'#ffffff',.06,.09,0,{},g); const bk=add(new THREE.Mesh(new THREE.ConeGeometry(.01,.04,6),mat('#f2b43a')),g); bk.rotation.z=-Math.PI/2; bk.position.set(.1,.09,0);
  for(const s of [-1,1]){ const w=rbox(.08,.012,.04,'#a9b0bc',-.01,.06,s*.035,.004,g); } rbox(.03,.012,.03,'#3b3550',-.07,.055,0,.003,g); return g; }
function flyingGulls(cx,cz,r,h,n){ const ring=grp(cx,h,cz); for(let i=0;i<n;i++){ const a=i/n*Math.PI*2, g=new THREE.Group(); g.position.set(Math.cos(a)*r,Math.sin(i*2)*.15,Math.sin(a)*r); g.rotation.y=-a; ring.add(g);
    const b=sphere(.05,'#ffffff',0,0,0,{},g); b.scale.set(.9,.8,1.6); const ws=[]; for(const s of [-1,1]){ const wg=new THREE.Group(); wg.position.x=s*.03; g.add(wg); rbox(.16,.012,.06,'#c3c8d0',s*.08,0,0,.004,wg); ws.push([wg,s]); }
    anims.push(t=>{ for(const [wg,s] of ws) wg.rotation.z=s*Math.sin(t*6+i)*.5; }); }
  anims.push(t=>{ ring.rotation.y=t*.35; }); }

function pier(lv){
  const zE=-.15;                                // 石岸前緣（後半是石岸，前半是港池）
  ground(zE);
  // ── Lv1 小漁港 ──
  jetty(-1.6,zE,.95,.5);
  for(const x of [-2.4,-.5,.6,1.9]) bollard(x,zE-.25);
  gearShed(-.3,-2.2,0);
  fishCrate(-.95,-.7,0,2); fishCrate(-.55,-.75,.3,1); fishCrate(-.8,-1.15,-.2,1);
  if(lv<3) netPile(-2.35,-.7); else netPile(-1.25,-1.45);
  lifeRing(.2,-.5,0); lampQ(-.05,-1.3); lampQ(2.9,-.45); gull(2.9,QH+1.27,-.45,2);
  tree(-1.55,-2.55,.85,'#5aa957'); tree(1.85,-2.55,.9,'#62b955');
  crabSign(.75,-2.75,lv>=2?'木星碼頭':'木星漁港',lv>=2);   // 螃蟹圓招牌（家長 11-18）
  gull(-.5,QH+.18,zE-.25,.8); gull(1.9,QH+.18,zE-.25,-2.4); gull(-1.83,QH+.09,zE+.6,1.6);   // 12-06：海鷗移到棧橋邊上，不擋路   // 停在繫船柱和棧橋上的海鷗
  flyingGulls(.3,1.4,1.4,lv>=2?3.2:2.4,lv>=2?3:2);
  const left=-5.45;
  sealRaft(left,1.18,1.7,.95,2,lv<2);
  if(lv>=2) sealRaft(left,2.20,1.7,.95,2,true);
  const freighter=cargoShip(-2.79,1.49,lv>=3);
  if(lv>=2){
    terminal(1.55,-1.35);
    const fx=.42, fz=1.40, heading=Math.PI;
    const passengerFerry=ferry(fx,fz,heading);
    setupSail(passengerFerry,2.4,fx,fz,heading,[-.44,1.21,0],'ferry');
    /* 家長 11-25 23:02：燈塔原本放在防波堤尾端外面，底座比堤寬，看起來浮在水上 → 防波堤再往外伸，尾端做一個圓形平台，燈塔放在平台中間，底座比平台小 */
    /* 12-08 家長：燈塔擋到渡輪的路線 → 防波堤和燈塔整組移到碼頭最右邊，防波堤縮短 */
    const LX=3.2, LZ=1.0, BL=LZ-zE;
    rbox(.6,QH,BL,QUAY,LX,0,zE+BL/2,.03); rbox(.62,.025,BL,'#f2c230',LX,QH,zE+BL/2,.005).material=mat(QUAYE);   // 石頭防波堤
    cyl(.58,.62,QH+.36,QUAY,LX,-.36,LZ,28); cyl(.6,.6,.025,QUAYE,LX,QH,LZ,28);   // 尾端圓形平台（泡進水裡）
    lighthouse(LX,LZ,lv);
    for(let i=0;i<8;i++){
      rbox(.35,.036,.144,'#d5d8de',.62,QH-.07-i*.036,zE+.06+i*.142,.01);
    }
    for(const side of [-1,1]){
      stick([.62+side*.175,QH+.12,zE+.02],[.62+side*.175,QH-.125,zE+1.12],.012,'#9d98ad',ROOT);
    }
  }
  // ── Lv3 貨運港 ──
  if(lv>=3){ gantry(-2.34,-.95,freighter).scale.setScalar(.72); titanic();
    [[-2.15,-2.1],[-1.65,-2.78]].forEach(   // 12-06 家長：右邊那疊貨櫃往左移一點，讓出走到棧橋的通道（原本 -1.3）
      ([x,z],i)=>{ for(let a=0;a<2;a++) for(let k=0;k<2-(a&i);k++) container(x,QH+k*.31,z+a*.34,CC[(i*4+a*2+k)%6]); }); }
}

const LV=(id,name,fn,n)=>Array.from({length:n},(_,i)=>[id+(i?i+1:''),name+' Lv'+(i+1),()=>fn(i+1),'whole']);
export const PIER_LV=LV('pier','碼頭',pier,3);
export const PIER_TOP=[0,2.0,3.4,4.6];
