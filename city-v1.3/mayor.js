/* Winston City 市長的家 M1–M5：西西里島海岸別墅（配色 B：粉橘牆、赤陶瓦，門窗和屋頂同色系）。
   拱形門窗、鑄鐵陽台、黃色彩磚、九重葛、檸檬樹；門口有一層的噴水池，越升越華麗。座標：大門朝 +z。 */
import * as THREE from 'three';
import { petRoutes, patrol } from './mayor_pets.js?v=n1210';
import { waterJets } from './water-fx.js?v=w1';
import { mayorChristmasActive, addMayorChristmas, sleighPose } from './festival_mayor_xmas.js?v=n1210';
import { yardDog } from './dog_life.js?v=n1210';
import { blockers, ROOT, setRoot, add, rbox, cyl, sphere, mat, hip, archWin, archDoor, GOLDM, column, palm, stoneTex, texMat, anims, tiledHip, tiledCone, ionicCol } from './lib.js';

let LOW=null, HONEY='#e8be72', PLINTH='#d3ab6a', TRIM='#fbf1d9', TERRA='#cf6a3e', TERRA2='#bd5a33', BLUE='#2d6cb5', YEL='#f5c93a';
export const PALETTES={
  A:{name:'奶油白牆＋青綠門＋赤陶瓦',wall:'#f3e6c8',plinth:'#d9c8a0',trim:'#ffffff',roof:'#d4733f',roof2:'#bd5a33',door:'#2a9d8f',tile:'#f4b942'},
  B:{name:'粉橘牆＋同色系門窗＋赤陶瓦（淺色版）',wall:'#f7d5b8',plinth:'#e6c3a2',trim:'#fffaf0',roof:'#d9765a',roof2:'#c45f43',door:'#c45f43',tile:'#f9de8c'},
  C:{name:'白牆＋藍屋頂＋藍門（地中海白藍）',wall:'#fbf8f0',plinth:'#dcd6c8',trim:'#ffffff',roof:'#3f78c4',roof2:'#2f5f9f',door:'#2f78c4',tile:'#f5c93a'},
  E:{name:'蜜桃牆＋黑色火山石一樓＋木門窗＋赤陶瓦',wall:'#f0b88a',low:'#6f6a72',plinth:'#55515a',trim:'#fff4e0',roof:'#c4633a',roof2:'#a9502d',door:'#6b4a33',tile:'#e9a23b'},
  F:{name:'陽光黃牆＋綠色百葉窗＋紅瓦（波西塔諾）',wall:'#f4cf63',plinth:'#d9ae55',trim:'#ffffff',roof:'#d0553a',roof2:'#b24229',door:'#4f8a5b',tile:'#e8603a'},
  D:{name:'淡黃牆＋橄欖綠門窗＋深棕瓦',wall:'#f1dc9a',plinth:'#cfb36f',trim:'#fffaf0',roof:'#9a5a3a',roof2:'#7f4529',door:'#5d8a4a',tile:'#e8803a'},
};
export function setPalette(k){ const p=PALETTES[k]; if(!p) return; LOW=p.low||null; HONEY=p.wall; PLINTH=p.plinth; TRIM=p.trim; TERRA=p.roof; TERRA2=p.roof2; BLUE=p.roof2; YEL=p.tile; }
const IRON='#38384a', BOUG='#d93a93', BOUG2='#f06bb4', LEMON='#ffd93a', LEAF='#5fae4e', STONE='#eadbb8', WHITE='#f7f3ea';
const hMat=(w,h,c)=>texMat('honey'+(c||HONEY),stoneTex(c||HONEY,c?'rgba(20,20,30,.45)':'rgba(110,80,40,.28)'),Math.max(1,Math.round(w*2)),Math.max(1,Math.round(h*2)));
const waterMat=()=>mat('#7fd0ea',{roughness:.1,metalness:.1,emissive:0x2a8fb0,emissiveIntensity:.25});

/* 牆：底座＋蜂蜜黃石牆身＋白色飾帶，回傳牆頂高度 */
let WALLN=0;
function wall(cx,cz,w,d,h,y0=0){ const e=(WALLN++%4)*.006;   // 每面牆的牆腳、飾帶高度錯開一點點，疊在一起的地方才不會閃（家長 11-18 23:45）
  rbox(w+.14+e,.16+e,d+.14+e,PLINTH,cx,y0,cz,.04);
  rbox(w,h,d,hMat(w,h,LOW),cx,y0+.16,cz,.04);
  rbox(w+.14+e,.1+e,d+.14+e,TRIM,cx,y0+.16+h-e/2,cz,.03);
  return y0+.26+h;
}
const roof=(cx,cz,w,d,y,h=.55)=>tiledHip(w+.3,d+.3,h,TERRA,cx,y,cz);   // 有瓦片質地的屋頂（家長 11-18 23:28）
/* 有百葉窗的拱形窗（百葉窗和門同色） */
function sWin(x,y,z,rot=0,h=.46){
  const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=rot; ROOT.add(g);
  const pane=archWin(.26,h,g,0,0,0,0,TRIM);
  for(const part of pane.children) if(part.position.z>0) part.position.z+=.025;
  rbox(.09,h+.14,.03,BLUE,-.24,-.04,.02,.01,g); rbox(.09,h+.14,.03,BLUE,.24,-.04,.02,.01,g);
}
/* 彩磚飾帶 */
function tileBand(cx,y,z,w,skip=0){
  const n=Math.floor(w/.14);
  for(let i=0;i<n;i++){ const x=cx-w/2+(i+.5)*w/n; if(Math.abs(x-cx)<skip) continue; rbox(.115,.115,.025,i%2?YEL:BLUE,x,y,z,.01); }
}
/* 彩磚花盆＋檸檬小樹 */
function potLemon(x,z,s=1){
  cyl(.11*s,.08*s,.2*s,'#d98a4a',x,0,z,12); cyl(.115*s,.115*s,.04*s,BLUE,x,.12*s,z,12); cyl(.113*s,.113*s,.025*s,YEL,x,.17*s,z,12);
  const c=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.17*s,1),mat(LEAF,{flatShading:true,roughness:.9}))); c.position.set(x,.38*s,z);
  for(const [dx,dy,dz] of [[.1,.4,.08],[-.09,.33,.1],[.02,.5,-.05]]) sphere(.035*s,LEMON,x+dx*s,dy*s,z+dz*s);
}
function lemonTree(x,z,s=1){
  cyl(.06*s,.09*s,.5*s,'#a8744f',x,0,z,10);
  const f=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.45*s,1),mat(LEAF,{flatShading:true,roughness:.9}))); f.position.set(x,.88*s,z);
  const f2=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.3*s,1),mat('#6fbd5a',{flatShading:true,roughness:.9}))); f2.position.set(x+.12*s,1.2*s,z+.05*s);
  for(const [dx,dy,dz] of [[.3,.85,.2],[-.28,.95,.15],[.05,.75,.42],[-.1,1.15,-.3],[.28,1.1,-.15],[-.3,.7,-.12],[.15,1.28,.1]]) sphere(.06*s,LEMON,x+dx*s,dy*s,z+dz*s);
}
/* 九重葛：貼在牆上的一團團桃紅花 */
function bloom(r,c,x,y,z,up=false){
 const g=new THREE.Group();g.position.set(x,y,z);if(up)g.rotation.x=-Math.PI/2;ROOT.add(g);
 const geo=new THREE.SphereGeometry(1,7,5), pm=mat(c);
 for(let j=0;j<5;j++){const a=j*Math.PI*2/5;const p=new THREE.Mesh(geo,pm);p.position.set(Math.cos(a)*r*.57,Math.sin(a)*r*.57,0);p.scale.set(r*.68,r*.40,r*.24);p.rotation.z=a;g.add(p);}
 const core=new THREE.Mesh(geo,mat('#ffe5a0'));core.scale.set(r*.28,r*.28,r*.24);core.position.z=r*.17;g.add(core);
}
function boug(x,y,z,n,sx,sy){
  for(let i=0;i<n;i++){ const a=(i*2.399)%1, b=(i*1.618)%1;
    bloom(.065,i%3?BOUG:BOUG2,x+(a-.5)*sx,y+b*sy,z+((i*0.37)%1)*.05); if(i%2) sphere(.06,LEAF,x+(b-.5)*sx,y+a*sy,z-.01,{flatShading:true}); }
}
/* 鑄鐵欄杆：沿 x 或 z 方向 */
function rail(x0,z0,len,alongX,y=0,hh=.3){
  const n=Math.max(2,Math.round(len/.12));
  for(let i=0;i<=n;i++){ const t=i/n*len, px=alongX?x0+t:x0, pz=alongX?z0:z0+t; cyl(.012,.012,hh,IRON,px,y,pz,6); }
  if(alongX){ rbox(len+.03,.025,.03,IRON,x0+len/2,y+hh,z0,.01); rbox(len,.02,.02,IRON,x0+len/2,y+.02,z0,.005); }
  else { rbox(.03,.025,len+.03,IRON,x0,y+hh,z0+len/2,.01); rbox(.02,.02,len,IRON,x0,y+.02,z0+len/2,.005); }
}
function railRect(cx,cz,w,d,y,hh=.3){ rail(cx-w/2,cz-d/2,w,true,y,hh); rail(cx-w/2,cz+d/2,w,true,y,hh); rail(cx-w/2,cz-d/2,d,false,y,hh); rail(cx+w/2,cz-d/2,d,false,y,hh); }
function lantern(x,y,z){ rbox(.03,.03,.12,IRON,x,y+.1,z-.05,.01); sphere(.06,'#fff3c4',x,y+.05,z+.02,{emissive:0xffcf5a,emissiveIntensity:.5}); }
function lampPost(x,z){ cyl(.03,.04,.9,IRON,x,0,z,10); sphere(.075,'#fff3c4',x,.98,z,{emissive:0xffcf5a,emissiveIntensity:.45}); const c=add(new THREE.Mesh(new THREE.ConeGeometry(.09,.09,10),mat(IRON))); c.position.set(x,1.1,z); }
function archTop(x,y,z,r,c=TRIM,rot=0){ const m=add(new THREE.Mesh(new THREE.TorusGeometry(r,.05,8,18,Math.PI),mat(c))); m.position.set(x,y,z); m.rotation.y=rot; return m; }

/* 門口噴水池（只有一層）：Lv2 小石盆 → Lv3 加大、鑲彩磚 → Lv4 中央水盤和噴水 → Lv5 鍍金寶珠、一圈噴水、花圃 */
function fountain(lv,x,z){
  const r0=[0,0,.5,.62,.7,.8][lv];
  cyl(r0,r0+.04,.24,texMat('fstone',stoneTex(STONE,'rgba(120,90,50,.4)'),Math.round(r0*14),1),x,0,z,36);   // 池牆有石塊紋（家長 23:38）
  const wt=add(new THREE.Mesh(new THREE.CylinderGeometry(r0-.06,r0-.06,.012,36),waterMat())); wt.position.set(x,.245,z); wt.receiveShadow=false;   // 水面在盆口（原本在實心石盆裡看不到）
  { const rim=add(new THREE.Mesh(new THREE.TorusGeometry(r0-.03,.035,8,40),mat(STONE))); rim.rotation.x=Math.PI/2; rim.position.set(x,.25,z); }
  const jets=(n,rA,yA,rB,yB)=>{ const cs=[]; for(let k=0;k<n;k++){ const a=k/n*Math.PI*2+.3, c=Math.cos(a), s=Math.sin(a);
    cs.push(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x+c*rA,yA,z+s*rA),new THREE.Vector3(x+c*(rA+rB)/2,yA+.12,z+s*(rA+rB)/2),new THREE.Vector3(x+c*rB,Math.max(yB,.25),z+s*rB))); }
    waterJets(cs,{per:n>10?20:26}); };   /* 家長 12-07：水改成水滴串＋水花＋漣漪（water-fx.js） */
  if(lv>=3){ const n=lv>=5?18:14; for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; rbox(.12,.05,.09,i%2?YEL:BLUE,x+Math.cos(a)*(r0+.01),.24,z+Math.sin(a)*(r0+.01),.012).rotation.y=-a; } }
  if(lv===2){ cyl(.07,.09,.3,STONE,x,.2,z,14); cyl(.17,.08,.07,STONE,x,.5,z,20); sphere(.04,'#bfeefa',x,.62,z,{emissive:0x5bbfe0,emissiveIntensity:.4}); jets(5,.1,.58,r0-.12,.22); return; }
  cyl(.08,.11,.42,STONE,x,.2,z,16);
  const rb=r0*.38; cyl(rb,.1,.09,STONE,x,.58,z,24);
  const wl=add(new THREE.Mesh(new THREE.CylinderGeometry(rb-.03,rb-.03,.01,24),waterMat())); wl.position.set(x,.675,z); wl.receiveShadow=false;
  if(lv===3){ sphere(.05,GOLDM(),x,.78,z); jets(7,rb*.5,.7,r0-.1,.22); }
  if(lv===4){ cyl(.03,.05,.28,STONE,x,.66,z,10); sphere(.055,'#bfeefa',x,.98,z,{emissive:0x5bbfe0,emissiveIntensity:.4}); jets(8,.07,.9,r0-.1,.22); jets(8,rb,.64,r0-.08,.22); }
  if(lv>=5){ cyl(.03,.05,.34,STONE,x,.66,z,10); sphere(.09,GOLDM(),x,1.06,z); jets(10,.08,1.0,r0-.1,.22); jets(12,rb,.64,r0-.06,.22); }
}
function path(z0,z1,w=.7){ rbox(w,.04,z1-z0,'#efe0bd',0,0,(z0+z1)/2,.015); for(let z=z0+.15;z<z1-.1;z+=.3) rbox(w-.08,.045,.02,'#e2cf9f',0,0,z,.005); }

/* 望遠鏡：白色鏡筒、深色鏡頭和遮光罩、黑色目鏡、旁邊的小尋星鏡，三腳架 */
function telescope(x,y,z){
  const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=-.5; ROOT.add(g);
  const dark=mat('#3a3d4a',{roughness:.6}), white=mat('#f4f4f2',{roughness:.35}), lens=mat('#243a5e',{roughness:.1,metalness:.3});
  const part=(geo,m,px,py,pz,parent)=>{ const o=new THREE.Mesh(geo,m); o.position.set(px,py,pz); o.castShadow=true; o.receiveShadow=true; (parent||g).add(o); return o; };
  for(let k=0;k<3;k++){ const a=k/3*Math.PI*2+.4; const leg=part(new THREE.CylinderGeometry(.014,.018,.5,6),dark,Math.cos(a)*.1,.22,Math.sin(a)*.1); leg.rotation.z=Math.cos(a)*.38; leg.rotation.x=-Math.sin(a)*.38; }
  part(new THREE.CylinderGeometry(.04,.05,.07,10),dark,0,.46,0);
  part(new THREE.BoxGeometry(.12,.05,.06),dark,0,.51,0);
  const t=new THREE.Group(); t.position.set(0,.56,0); t.rotation.z=.95; g.add(t);
  part(new THREE.CylinderGeometry(.055,.055,.62,18),white,0,.22,0,t);        // 鏡筒
  part(new THREE.CylinderGeometry(.075,.075,.14,18),white,0,.58,0,t);        // 遮光罩
  part(new THREE.CylinderGeometry(.06,.06,.02,18),lens,0,.65,0,t);            // 鏡頭
  part(new THREE.CylinderGeometry(.03,.03,.14,10),dark,0,-.18,0,t);          // 目鏡
  part(new THREE.CylinderGeometry(.045,.045,.03,10),dark,0,-.26,0,t);
  const f=part(new THREE.CylinderGeometry(.018,.018,.24,8),dark,.085,.3,0,t); // 尋星鏡
}
/* ---------- 一個函式畫出 Lv1–5（每一級都是上一級加東西） ---------- */
function villa(lv){
  const W=lv>=5?2.8:2.4, D=1.7, cz=-.9, front=cz+D/2;
  path(front-.02,2.7);
  /* 12-10 家長：放棄原本的貓和狗，只留自己做的小狗（dog_life.js：自己玩、迎接市長和 Avery、跟著走、握手、繞圈跑） */
  // 主樓
  const top1=wall(0,cz,W,D,1.0);
  let topM=top1;
  if(lv>=3){ // 二樓
    const w2=W-.3, d2=1.5; rbox(w2,.8,d2,hMat(w2,.8),0,top1,cz,.04); rbox(w2+.14,.1,d2+.14,TRIM,0,top1+.8,cz,.03); topM=top1+.9;
    sWin(-.62,top1+.28,cz+d2/2+.005,0,.4); sWin(.62,top1+.28,cz+d2/2+.005,0,.4);
    sWin(-w2/2-.005,top1+.28,cz,-Math.PI/2,.4); sWin(w2/2+.005,top1+.28,cz,Math.PI/2,.4);
    // 鑄鐵陽台＋拱形落地門
    rbox(1.2,.07,.42,TRIM,0,top1,front+.12,.02); rail(-.58,front+.31,1.16,true,top1+.07,.3); rail(-.58,front-.08,.39,false,top1+.07,.3); rail(.58,front-.08,.39,false,top1+.07,.3);
    archDoor(.34,.6,BLUE,null,0,top1+.07,cz+d2/2+.01);
    boug(-1.0,.3,front+.07,34,.75,1.1); boug(-.45,top1+.08,front+.31,7,.8,.1);
  }
  roof(0,cz,lv>=3?W-.3:W,lv>=3?1.5:D,topM,.55);
  rbox(.2,.5,.2,PLINTH,W/2-.5,topM+.12,cz-.2,.02); rbox(.26,.06,.26,TRIM,W/2-.5,topM+.62,cz-.2,.02);
  // 大門＋窗＋彩磚
  archDoor(.46,.78,BLUE,null,0,.16,front+.005);
  for(const sx of [-1,1]) { sWin(sx*.78,.4,front+.005,0); if(lv>=5) sWin(sx*1.12,.4,front+.005,0); }
  tileBand(0,.23,front+.015,W-.1,.34);
  sWin(-W/2-.005,.4,cz,-Math.PI/2); sWin(W/2+.005,.4,cz,Math.PI/2);
  rbox(.9,.06,.4,TRIM,0,0,front+.2,.02); rbox(.7,.06,.3,'#f2e6c6',0,.06,front+.17,.02);
  if(lv>=3){ lantern(-.45,.62,front+.01); lantern(.45,.62,front+.01); }
  potLemon(-.62,front+.3,1); potLemon(.62,front+.3,1);
  if(lv<2) lemonTree(2.0,front+.9,1.05);
  if(lv>=4){ for(const sx of [-1,1]) ionicCol(sx*.55,0,front+.4,.95,.06); /* 羅馬柱（家長 23:38） */ rbox(1.4,.1,.5,TRIM,0,.95,front+.2,.03); rbox(1.5,.05,.6,TERRA2,0,1.05,front+.2,.02); }

  // 左翼＋拱廊（Lv2 起）；Lv4 屋頂變露台
  if(lv>=2){
    const wx=-(W/2+.55), wz=-.75, topW=wall(wx,wz,1.3,1.3,.8);
    if(lv>=4){ rbox(1.5,.1,1.5,TERRA2,wx,topW,wz,.03); railRect(wx,wz,1.45,1.45,topW+.1,.3); cyl(.03,.03,.7,IRON,wx-.2,topW+.1,wz,8);
      const um=add(new THREE.Mesh(new THREE.ConeGeometry(.42,.22,12),mat(BLUE))); um.position.set(wx-.2,topW+.92,wz); cyl(.12,.12,.03,TRIM,wx+.25,topW+.1,wz+.2,10); }
    else roof(wx,wz,1.3,1.3,topW,.45);
    sWin(wx,.3,wz+.655,0);
    sWin(wx-.655,.3,wz,-Math.PI/2);
    // 拱廊：四根柱、三個拱、彩磚地
    const ax0=wx-.65, ax1=wx+.65, ap=4;
    rbox(1.4,.04,.75,'#efe0bd',wx,0,.3,.01);
    for(let i=0;i<5;i++) for(let j=0;j<3;j++) rbox(.12,.012,.12,(i+j)%2?YEL:BLUE,wx-.54+i*.27,.04,.1+j*.2,.004);
    for(let i=0;i<ap;i++) ionicCol(ax0+.1+i*(ax1-ax0-.2)/(ap-1),0,.62,.78,.05);
    for(let i=0;i<ap-1;i++){ const xa=ax0+.1+(i+.5)*(ax1-ax0-.2)/(ap-1); archTop(xa,.78,.62,.17); }
    rbox(1.4,.12,.2,TRIM,wx,.95,.62,.03);
    const lr=rbox(1.5,.07,.85,TERRA,wx,1.03,.3,.02); lr.rotation.x=-.12;
    potLemon(wx-.45,.98,.9); potLemon(wx+.45,.98,.9);
    fountain(lv,0,2.0);   // 水池往外移，離房子遠一點（家長 11-19 00:20）
  }
  // 右翼（Lv5）
  if(lv>=5){
    const wx=W/2+.55, wz=-.75, topW=wall(wx,wz,1.3,1.3,.8); roof(wx,wz,1.3,1.3,topW,.45);
    sWin(wx,.3,wz+.655,0); sWin(wx+.655,.3,wz,Math.PI/2);
    boug(wx,.3,wz+.67,12,1.0,.6);
  }
  // 塔樓（Lv4 起，後方右側）
  if(lv>=4){
    const tx=W/2-.1, tz=-1.95, th=lv>=5?2.75:2.45, ts=.85;
    rbox(ts+.17,.175,ts+.17,PLINTH,tx,0,tz,.04); rbox(ts,th,ts,hMat(ts,th),tx,.16,tz,.04); rbox(ts+.14,.1,ts+.14,TRIM,tx,.16+th,tz,.03);
    for(const k of [.65,1.35,2.0]) { if(k<th-.2){ sWin(tx,k,tz+ts/2+.005,0,.34); sWin(tx+ts/2+.005,k,tz,Math.PI/2,.34); sWin(tx-ts/2-.005,k,tz,-Math.PI/2,.34); } }
    // 遮陽棚（藍白條紋）
    for(let i=0;i<5;i++){ const s=rbox(.14,.04,.4,i%2?'#ffffff':BLUE,tx-.28+i*.14,1.55,tz+ts/2+.2,.01); s.rotation.x=.35; }
    if(lv>=5){ railRect(tx,tz,ts+.1,ts+.1,.26+th,.28); const topY=.26+th;
      telescope(tx,topY+.05,tz);
    } else { tiledHip(ts+.3,ts+.3,.75,TERRA,tx,.26+th,tz); sphere(.06,GOLDM(),tx,.26+th+.78,tz); }
  }
  // 檸檬園（Lv4 起）、其他樹
  if(lv>=4){ lemonTree(W/2+.8,front+.7,1); lemonTree(W/2+1.15,front+1.45,.85); if(lv>=5) lemonTree(W/2+.45,front+1.95,.9); }
  if(lv>=5){ palm(W/2+.3,-1.6,.85); palm(-W/2-.85,-1.7,.95); palm(W/2+1.15,-.2,.95);
    // 涼亭
    const gx=-2.1, gz2=1.6; cyl(.58,.6,.07,'#efe0bd',gx,0,gz2,16);   /* 涼亭往內收，不超出六角格（家長 11-13）；之前註解吃掉了涼亭地板，補回 */
    for(const [dx,dz] of [[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]]) ionicCol(gx+dx,.07,gz2+dz,1.0,.05);
    cyl(.62,.62,.08,TRIM,gx,1.07,gz2,8);                                         // 柱頂一圈橫樑
    tiledCone(.72,.45,8,TERRA,gx,1.15+.225,gz2); sphere(.06,GOLDM(),gx,1.62,gz2);   // 涼亭屋頂貼在柱子上（原本飄在上面）
    /* 涼亭裡的白色羅馬風雙人石椅（移交 11-26，取自戶外互動 V2）：座面、椅背、兩側渦卷扶手。市長和 Avery 會一起坐這裡（座位 x±.17，見 life.js COURT） */
    { const bx=gx, bz=1.48, SC='#f5f0e4'; rbox(.78,.055,.24,SC,bx,.2,bz,.025); rbox(.78,.19,.045,SC,bx,.255,bz-.105,.018);   // 在 onGround(+.06) 裡：座面頂 = .315（和 V2 相同）
      for(const d of [-.29,.29]){ cyl(.055,.075,.18,SC,bx+d,.07,bz,12); rbox(.15,.035,.24,SC,bx+d,.035,bz,.012); rbox(.15,.035,.24,SC,bx+d,.165,bz,.012); } }
    // 噴水旁的花圃
    for(const s of [-1,1]){ rbox(.5,.1,.5,STONE,s*1.55,0,1.9,.03); rbox(.42,.06,.42,'#7a5a3a',s*1.55,.1,1.9,.02);
      const cols=[BOUG,YEL,BOUG2,'#ff8f5a']; for(let i=0;i<4;i++) for(let j=0;j<4;j++) bloom(.043,cols[(i+j)%4],s*1.55-.15+i*.1,.2,1.9-.15+j*.1,true); }
  }
  if(lv===2||lv===3){ lemonTree(W/2+.9,front+.9,1.05); }
  backHedge(3.62);
  walkDog(lv,W,front);   /* 12-10 家長：像市政廳一樣用樹籬隔開空間，只做六角形後面三面（前面不做，院子比較寬）；離房子、側翼、塔樓都留空隙 */
  if(mayorChristmasActive()) addMayorChristmas(lv);   /* 12-09 聖誕跨年：積雪、雪橇、燈串（festival_mayor_xmas.js） */
}

/* 樹籬：和市政廳（buildings.js 的 hedge）同一種做法——一叢叢低多邊形灌木沿著邊排，深淺綠交錯，偶爾一朵小黃花 */
function hedgeRow(x1,z1,x2,z2,h=.34,t=.28){
  const length=Math.hypot(x2-x1,z2-z1), n=Math.max(2,Math.ceil(length/(t*.67))), colors=['#618e52','#557d47','#639754','#739e5f'];
  for(let i=0;i<=n;i++){ const u=i/n, px=x1+(x2-x1)*u, pz=z1+(z2-z1)*u, phase=i*2.39996+x1;
    const b=add(new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),mat(colors[i%4],{flatShading:true,roughness:.94})));
    b.position.set(px+Math.sin(phase)*t*.14,h*.48+Math.cos(phase)*h*.10,pz+Math.sin(phase*.83)*t*.14);
    b.scale.set(t*(.55+(i%3)*.07),h*(.46+(i%4)*.04),t*(.56+(i%2)*.1)); b.rotation.y=phase;
    if(i%4===1) sphere(.025,'#ffd166',px+.045,h*.85,pz+.055); } }
function backHedge(Rh){ for(let i=3;i<6;i++){ const a1=i*Math.PI/3, a2=(i+1)*Math.PI/3; hedgeRow(Rh*Math.cos(a1),Rh*Math.sin(a1),Rh*Math.cos(a2),Rh*Math.sin(a2)); } }   // i=3 左後、4 正後、5 右後

function walkDog(lv,W,front){
  const xmas=mayorChristmasActive(), O=[];   // 要繞開的東西：[x,z,半徑]
  if(lv>=2) O.push([0,2.0,[0,0,.5,.62,.7,.8][lv]+.16]);                                   // 噴水池
  const trees=lv<2?[[2.0,front+.9]]:lv<=3?[[W/2+.9,front+.9]]:[[W/2+.8,front+.7],[W/2+1.15,front+1.45],...(lv>=5?[[W/2+.45,front+1.95]]:[])];
  for(const [x,z] of trees) O.push([x,z,.28]);                                              // 檸檬樹幹
  for(const sx of [-1,1]) O.push([sx*.62,front+.3,.2]);                                     // 門口兩盆檸檬
  if(lv>=2) for(const x of [-1.25,-1.8,-2.3]) O.push([x,.45,.42]);                         // 左邊拱廊
  if(lv>=5){ for(const x of [1.25,1.8,2.3]) O.push([x,.45,.42]); O.push([-2.1,1.6,.78]); for(const s of [-1,1]) O.push([s*1.55,1.9,.45]); }   // 右邊側翼、涼亭、花圃
  if(xmas){ const [sx,sz,sr]=sleighPose(lv), dx=Math.cos(sr), dz=-Math.sin(sr); for(let t=-.55;t<=1.95;t+=.3) O.push([sx+dx*t,sz+dz*t,.42]); }   // 聖誕雪橇隊
  yardDog(ROOT,anims,.40,{route:petRoutes(lv,xmas).dog,obstacles:O,zMin:front+.45,door:[-.5,front+1.1]});
}

function onGround(fn){ const prev=ROOT, g=new THREE.Group(); g.position.y=.06; prev.add(g); setRoot(g); WALLN=0; fn(); setRoot(prev); }   // 抬到各區地面上（原本陷進地面，家長 23:45）
const M1=()=>onGround(()=>villa(1)), M2=()=>onGround(()=>villa(2)), M3=()=>onGround(()=>villa(3)), M4=()=>onGround(()=>villa(4)), M5=()=>onGround(()=>villa(5));

export const MAYOR={name:'市長的家', theme:'西西里海岸別墅：粉橘牆、赤陶瓦屋頂和同色系門窗、拱形窗、鑄鐵陽台、黃色彩磚', levels:[
  {lv:1, stage:'第 1 級', desc:'粉橘色牆的一層樓小別墅，赤陶色的大門和百葉窗，門前一棵檸檬樹', fn:M1, cam:[1.3,1]},
  {lv:2, stage:'第 2 級', desc:'加蓋側翼和拱廊中庭，彩磚花盆，門口出現一座小石頭水池', fn:M2, cam:[1.3,1]},
  {lv:3, stage:'第 3 級', desc:'加蓋二樓和鑄鐵陽台，牆上開滿九重葛，門口燈籠，水池加大、邊緣鑲黃藍彩磚', fn:M3, cam:[1.5,1.05]},
  {lv:4, stage:'第 4 級', desc:'屋頂露台和遮陽傘、帶遮陽棚的小塔樓，門口有柱子門廊，檸檬園，水池中央多了水盤和高高的噴水', fn:M4, cam:[1.8,1.14]},
  {lv:5, stage:'第 5 級', desc:'整座莊園：兩側翼樓、棕櫚花園、涼亭，塔樓頂有木星望遠鏡，水池頂上是一顆金色寶珠，噴出一圈水柱，旁邊有花圃', fn:M5, cam:[2.1,1.4], ground:5.4},
]};

setPalette('B');
