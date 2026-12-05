/* Winston City 第二階段：機場（2 格，東南邊交通區 HEX-049＋050；家長 2026-12-03 12:12 開始做，12:26 改版）
   只有 1 級：木星機場。
   12:26 家長指示：機場周圍（西邊、南邊、東邊、兩格中間）的馬路取消，那塊地劃給機場用 → 地面往外擴，跑道改兩條；
   航站樓入口轉向北邊有路的那一側（後面）；停機坪前面改放地勤車輛，只停 1～2 架飛機；機庫改成又高又大、門打開、飛機停在裡面。
   12-03 18:36 起：塔台、機庫、飛機、地勤車沿用家長給的零件包（models/airport/airport-kit.glb，見下面 K()）；跑道、滑行道、地面、風向袋還是自己畫。
   上網查過的真實機場長相：跑道兩端有白色斑馬線（跑道頭）和號碼、中間白色虛線、兩側白色邊線、瞄準點兩條粗線；
   旁邊有平行的滑行道（黃色中線）、用 90 度接到跑道；停機坪的客機使用登機階梯；
   地勤車：空橋、移動空梯、行李輸送帶車、行李拖車、配餐車、油罐車、電源車、推機拖車、接駁巴士、消防車、引導車、污水車、除冰車。
   座標：兩格中間為原點，x 沿著兩格排列的方向（index.html 的 plotPos 會把群組轉過去），z 負＝後面（有路、入口）、z 正＝前面（停機坪、跑道）。
   左格中心 (-4.44,0)、右格中心 (4.44,0)；兩格都是「尖頂朝前後」的六角形。
   life.js 的 syncAirportStreets：蓋了機場就把這兩格西、南、東邊和中間的馬路、人行道從路網拿掉。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, tree, anims } from './lib.js';
import { kit } from './s1_kit.js';
import { sampleFlight, START_X, FLIGHT_END } from './airport-flight.js';
import { createAirportSound } from './airport-sound.js';

/* 12-03 18:36 家長給的零件包（Sketchfab Airport Pack Total，挑 18 件瘦身成 models/airport/airport-kit.glb）。
   每件的底部中心在原點、y 朝上；下面 HT 是原始高度（公尺），遊戲裡用 f 倍縮小。 */
const KIT=new URL('./models/airport/airport-kit.glb?v=1',import.meta.url).href;
const HT={tower:100.6,stairs:8.0,hangar:24.7,bridge:10.7,term1:32.4,term2:33.1,plane1:17.3,plane2:19.3,plane3:17.3,plane4:13.6,fire:4.0,bus:4.3,tug:4.6,cart1:4.7,cart2:1.2,box1:3.8,box3:3.8,box4:3.8};
function K(name,x,z,f,rot=0,parent=null,y=.09){ return kit(KIT,x,z,{node:name,h:HT[name]*f,rot,y0:y,parent}); }

const CA=-4.44, CB=4.44;
const APRON='#dfe1e8', LOT='#8b96a2', RUN='#4a4e59', TAXI='#6d727e', WHITE='#f6f7fa', ORG='#f08a24', SKY='#5bb8ec', SKYD='#2f8fcf', GREY='#8d93a0', YEL='#f2c14e', DARK='#2b2f3a', RED='#d9372b';
function grp(x,y,z,ry=0,parent){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; (parent||ROOT).add(g); return g; }
function signTex(txt,bg,fg,aspect){
  const canvas=document.createElement('canvas');
  canvas.width=Math.round(128*aspect);
  canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=bg;
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle=fg;
  ctx.font='bold 68px Arial, sans-serif';
  ctx.textAlign='center';
  ctx.textBaseline='middle';
  ctx.fillText(txt,canvas.width/2,66,canvas.width*.9);
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=4;
  return texture;
}
function wallSign(txt,w,x,y,z,ry=0,bg=SKYD,fg='#ffffff',parent,h=w/4){ const g=grp(x,y,z,ry,parent); rbox(w+.06,h+.05,.035,'#e9ebf2',0,-h/2-.025,-.024,.014,g);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:signTex(txt,bg,fg,w/h),roughness:.8})); g.add(p); return g; }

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
  slabOf(hexPiece(CB,[OUT,KEEP,KEEP,SHARE,OUT,OUT]),APRON,.089,0);
  slabOf([[-4.6,1.5],[4.6,1.5],[4.6,ZMAX],[-4.6,ZMAX]],APRON,.088,0);   // 前面兩格中間的缺口補起來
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

/* ---------- 航廈、塔台、機庫 ---------- */
const facilities=new WeakMap();
export const airportFacilities=lot=>facilities.get(lot);

export const SMALL_AIRCRAFT_APRON={x:-2.62,z:1.42,yaw:Math.PI/2};
const FG=.075;   // 地勤車的縮小倍率（家長 12-03 的城市小車約 0.55 長，消防車差不多大）
// The long glass hall faces the north road. Its shallow roof is arched across the hall.
const HALL_X=-4.92, HALL_Z=-.37, HALL_W=5.65;
const metal='#e8edf1', trim='#364c64', bronze='#cba468', stone='#e4dfd3';
function roofShell(hall){
  const vertices=[], triangles=[];
  const sections=16;
  const roofHeight=(x,u)=>1.51+.29*Math.sin(Math.PI*u)+.10*(1-u)+.13*(Math.abs(x)/3.03)**4;
  for(const x of [-3.03,-2.86,-1.6,0,1.6,2.86,3.03]){
    for(let i=0;i<=sections;i++){
      const u=i/sections, z=-1.06+1.98*u;
      const y=roofHeight(x,u);
      vertices.push(x,y,z);
    }
  }
  for(let row=0;row<6;row++) for(let i=0;i<sections;i++){
    const j=row*(sections+1)+i, k=j+sections+1;
    triangles.push(j,j+1,k,j+1,k+1,k);
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  geo.setIndex(triangles); geo.computeVertexNormals();
  add(new THREE.Mesh(geo,mat(metal,{side:THREE.DoubleSide,roughness:.52})),hall);
  for(const x of [-2.60,-1.87,-1.12,-.37,.37,1.12,1.87,2.60]){
    const points=Array.from({length:sections+1},(_,i)=>{
      const u=i/sections;
      return new THREE.Vector3(x,roofHeight(x,u)+.008,-1.06+1.98*u);
    });
    const rib=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),sections,.010,3);
    add(new THREE.Mesh(rib,mat('#cbd5dd')),hall);
  }
  for(const z of [-1.06,.92]){
    rbox(5.84,.038,.065,trim,0,z<0?1.61:1.51,z,.015,hall);
    rbox(5.45,.016,.038,mat('#fff2cc',{emissive:0xffc57a,emissiveIntensity:.42}),0,z<0?1.596:1.497,z,.007,hall);
  }
}
function beamBetween(start,end,radius,color,parent){
  const a=new THREE.Vector3(...start), b=new THREE.Vector3(...end);
  const direction=b.clone().sub(a);
  const mesh=add(new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,direction.length(),8),mat(color)),parent);
  mesh.position.copy(a).lerp(b,.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
}
function entryCanopy(hall){
  // A thin folded canopy projects over the pedestrian forecourt up to the curb.
  const rear=[[-2.32,1.36,-.67],[-1.02,1.45,-.70],[.82,1.44,-.70],[2.44,1.36,-.67]];
  const nose=[[-2.62,1.39,-1.13],[-1.51,1.62,-1.51],[.96,1.56,-1.47],[2.68,1.38,-1.11]];
  const createPanel=(offset,color)=>{
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute([...rear,...nose].flatMap(([x,y,z])=>[x,y+offset,z]),3));
    geo.setIndex([0,4,1,1,4,5,1,5,2,2,5,6,2,6,3,3,6,7]);
    geo.computeVertexNormals();
    add(new THREE.Mesh(geo,mat(color,{side:THREE.DoubleSide})),hall);
  };
  createPanel(0,'#e9eff5');
  createPanel(-.045,'#b89b79');
  for(let i=1;i<nose.length;i++) beamBetween(nose[i-1],nose[i],.028,'#263b50',hall);
  for(const i of [0,3]) beamBetween(rear[i],nose[i],.027,'#263b50',hall);
  for(const x of [-1.57,1.57]){
    const foot=[x,.045,-1.02];
    beamBetween(foot,[x-.27,1.46,-1.30],.027,'#506777',hall);
    beamBetween(foot,[x+.23,1.47,-.76],.023,'#506777',hall);
  }
  const light=mat('#fff2d3',{emissive:0xffc88c,emissiveIntensity:.65});
  for(const x of [-1.05,0,1.05]) rbox(.78,.015,.034,light,x,1.468,-1.30,.003,hall);
}
function terminal(){
  const hall=grp(HALL_X,.092,HALL_Z);
  const glass=mat('#75a7b5',{transparent:true,opacity:.63,roughness:.31,metalness:.12});
  rbox(HALL_W,.065,1.41,stone,0,0,0,.033,hall);
  rbox(HALL_W,.105,1.35,trim,0,1.39,0,.025,hall);
  for(const x of [-2.82,2.82]){
    rbox(.059,1.32,1.30,glass,x,.077,0,.015,hall);
    for(const z of [-.66,0,.66]) rbox(.055,1.39,.043,trim,x,.066,z,.012,hall);
  }
  for(const facing of [-1,1]){
    const z=facing*.667;
    for(let i=0;i<14;i++){
      const x=-2.62+i*.402;
      const central=i===6||i===7;
      rbox(.382,central?.91:1.21,.025,glass,x,.091,z,.006,hall);
      rbox(.041,1.32,.040,trim,x-.201,.073,z,.009,hall);
      if(central) rbox(.018,.16,.025,bronze,x+(i===6?.117:-.117),.39,z+facing*.025,.006,hall);
    }
    rbox(HALL_W,.043,.04,trim,0,.99,z,.006,hall);
    rbox(HALL_W,.025,.04,bronze,0,1.36,z,.006,hall);
  }
  for(const x of [-2.46,-1.58,1.58,2.46]){
    rbox(.58,.065,.20,'#817d76',x*.81,.09,.34,.020,hall);
    rbox(.58,.052,.045,'#b58656',x*.81,.162,.42,.012,hall);
  }
  for(const x of [-1.78,1.78]){
    rbox(1.07,.026,.025,mat('#fff5d6',{emissive:0xffd29a,emissiveIntensity:.5}),x,1.29,-.27,.007,hall);
  }
  wallSign('JUPITER INTERNATIONAL AIRPORT',2.38,0,1.195,-.714,Math.PI,trim,'#fff5e2',hall,.27);
  wallSign('DEPARTURES',.87,0,.943,-.715,Math.PI,trim,'#ffffff',hall,.15);
  entryCanopy(hall);
  roofShell(hall);
}
function tower(){
  const windows=[];
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=256;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#000';
  ctx.fillRect(0,0,256,256);
  ctx.fillStyle='#fff';
  ctx.fillRect(212,180,9,9);
  const mask=new THREE.CanvasTexture(canvas);
  mask.flipY=false;
  kit(KIT,.87,-.68,{node:'tower',h:HT.tower*.04,y0:.09,then:model=>{
    model.traverse(mesh=>{
      if(!mesh.isMesh) return;
      mesh.material=mesh.material.clone();
      mesh.material.emissive.set('#ffd58d');
      mesh.material.emissiveMap=mask;
      mesh.material.emissiveIntensity=windows.night?1.5:0;
      windows.push(mesh.material);
    });
  }});
  return night=>{
    windows.night=night;
    for(const material of windows) material.emissiveIntensity=night?1.5:0;
  };
}
function hangar(){
  const main=K('hangar',5.45,-.31,.05,-Math.PI/2);
  main.scale.x=.72;
  const annex=K('hangar',2.81,-.22,.043,-Math.PI/2);
  annex.scale.x=.58;
}

/* ---------- 飛機和地勤車（零件包） ---------- */
function paintGreenJet(jet){
  const canvas=document.createElement('canvas');
  canvas.width=96;
  canvas.height=256;
  const ctx=canvas.getContext('2d');
  for(const [i,color] of ['#1b2226','#f4f8f6','#00734f'].entries()){
    ctx.fillStyle=color;
    ctx.fillRect(i*32,0,32,256);
  }
  ctx.fillStyle='#ee8b36';
  ctx.fillRect(64,121,32,14);
  const map=new THREE.CanvasTexture(canvas);
  map.colorSpace=THREE.SRGBColorSpace;
  jet.traverse(mesh=>{
    if(!mesh.isMesh) return;
    const geometry=mesh.geometry.clone();
    const source=geometry.getAttribute('uv');
    const pos=geometry.getAttribute('position');
    const uv=new Float32Array(source.count*2);
    for(let i=0;i<source.count;i++){
      // The kit uses atlas swatches for windows/landing gear, white panels and purple paint.
      const dark=source.getX(i)<.56;
      const tail=pos.getX(i)<-.62&&pos.getY(i)>.035&&Math.abs(pos.getZ(i))<.12;
      const column=dark?0:!tail&&source.getY(i)>.8?1:2;
      uv[2*i]=(column+.5)/3;
      uv[2*i+1]=THREE.MathUtils.clamp(.5+(pos.getY(i)+.081)*2.5,.04,.96);
    }
    geometry.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    mesh.geometry=geometry;
    mesh.material=new THREE.MeshStandardMaterial({map,roughness:.66,metalness:.04});
  });
}
function placeFleet(){
  K('plane1',-4.5,1.44,.028,Math.PI/2);                      // 近端停機坪與登機階梯
  K('plane3',5.45,-.12,.030,-Math.PI/2);                     // 機庫裡的客機：機頭朝前面（+z）
  const plane=kit(KIT,START_X,RUNWAYS[0].z,{node:'plane2',h:HT.plane2*.026,y0:.14,then:paintGreenJet});
  plane.userData.moving=1; plane.userData.tapPlane=true;
  plane.rotation.order='YZX';
  const {x,z,yaw}=SMALL_AIRCRAFT_APRON;
  K('plane4',x,z,.03,yaw,null,.105);
  K('stairs',-4.21,1.02,.038,Math.PI/2);   // 客梯由停機坪側靠向艙門
  K('tug',.10,1.40,FG,Math.PI); K('cart2',-.40,1.40,FG*.77,Math.PI); K('cart2',-.88,1.40,FG*.77,Math.PI);
  K('box1',-.83,.85,FG,.3); K('box3',-.37,.85,FG,-.2);
  K('bus',.92,1.93,FG,0);
  K('fire',6.82,1.55,FG,0);
  K('box4',-5.7,1.1,FG,.2); K('box1',-5.5,1.8,FG,-.3);
  K('tug',3.59,1.71,FG,0);
  return plane;
}

/* ---------- 風向袋、停車場 ---------- */
function windsock(x,z){
  const g=grp(x,.09,z); cyl(.025,.03,.9,GREY,0,0,0,8,g); sphere(.04,mat('#f2c14e',{metalness:.5,roughness:.3}),0,.92,0,{},g);
  const sk=grp(0,.82,0,0,g); const segs=[]; for(let i=0;i<4;i++){ const m=add(new THREE.Mesh(new THREE.CylinderGeometry(.11-i*.015,.13-i*.015,.17,10,1,true),new THREE.MeshStandardMaterial({color:i%2?'#ffffff':ORG,roughness:.8,side:THREE.DoubleSide}))); m.rotation.z=Math.PI/2; m.position.x=.1+i*.17; sk.add(m); segs.push(m); }
  anims.push(t=>{ sk.rotation.y=Math.sin(t*.45)*.5; segs.forEach((m,i)=>{ m.position.y=-Math.sin(t*2.2+i*.7)*.012*i-i*.015; }); }); return g; }
function landside(){
  // North curb loop: two road connections, a median, and a marked crossing to the doors.
  const outer=[[-6.95,-2.05],[-6.59,-2.37],[-2.78,-2.37],[-2.40,-2.05],[-2.40,-1.60],[-2.75,-1.34],[-6.60,-1.34],[-6.95,-1.60]];
  slabOf(outer,LOT,.016,.109,0);
  const median=[[-6.52,-1.91],[-6.29,-2.05],[-3.07,-2.05],[-2.83,-1.91],[-3.05,-1.69],[-6.30,-1.69]];
  slabOf(median,'#d4cab6',.021,.126,.005);
  rbox(.92,.03,.78,stone,HALL_X,.104,-1.15,.016);
  for(const [x,end] of [[-5.42,-4.84],[-3.39,-4.10]]){
    const edgeZ=at=>-(KEEP-Math.abs(at-CA)*.5)/Math.sqrt(.75)+.012;
    slabOf([[x-.27,-2.24],[x+.27,-2.24],[end+.25,edgeZ(end+.25)],[end-.25,edgeZ(end-.25)]],LOT,.016,.109,0);
    for(let i=0;i<5;i++) rbox(.07,.007,.32,WHITE,x-.2+i*.1,.127,-2.49,.002);
  }
  for(let i=0;i<7;i++) rbox(.061,.008,.31,WHITE,HALL_X-.27+i*.09,.127,-1.51,.002);
  for(const x of [-6.03,-3.45]) rbox(.58,.008,.024,WHITE,x,.127,-1.37,.002);
  for(const [x,label] of [[-5.79,'DROP-OFF'],[-3.87,'EXIT']]){
    cyl(.021,.028,.47,'#526575',x,.15,-1.88,8);
    wallSign(label,.53,x,.64,-1.91,Math.PI,'#263b50','#ffffff');
  }
  for(const x of [-5.65,-5.42,-4.36,-4.12]){
    cyl(.025,.032,.16,'#73889a',x,.143,-1.30,8);
  }
  for(const x of [-5.79,-3.87]){
    rbox(.56,.075,.26,stone,x,.142,-1.88,.022);
    for(const [dx,h,c] of [[-.16,.076,'#57886b'],[0,.113,'#74a884'],[.15,.084,'#669a72']]){
      const plant=sphere(h,c,x+dx,.23,-1.88);
      plant.scale.set(1.13,.69,.83);
    }
  }
}

const RUNWAYS=[{z:2.94,halfLength:8.4},{z:4.59,halfLength:5.6}];
const RUNWAY_WIDTH=1.3;

/* ---------- 組合 ---------- */
function airport(){
  ground();
  for(const {z,halfLength} of RUNWAYS) runway(z,halfLength,RUNWAY_WIDTH,'09','27');
  taxiway(3.77,6.55,.26);
  for(const x of [-5,-1,5]) link(x,3.57,3.96);
  rbox(15.0,.012,.04,YEL,0,.113,2.23,.002);
  terminal(); landside(); hangar();
  const night=tower(), plane=placeFleet();
  facilities.set(ROOT,{plane,night,place(t){
    const {x,y,z,yaw,pitch,bank}=sampleFlight(t);
    plane.position.set(x,y,z);
    plane.rotation.set(bank,yaw,pitch);
  }});
  /* 遊戲裡：點機場，飛機才起飛（34 秒飛一圈再降落，停回原位）；預覽頁自己用 facilities.place 控制 */
  if(!window.__AIR_PREVIEW){ const F=facilities.get(ROOT); FL.F=F; FL.on=false; anims.push(t=>{ FL.t=t; if(!FL.on) return; const e=t-FL.t0; if(e>=FLIGHT_END){ FL.on=false; F.place(0); } else F.place(e); }); }
  windsock(8.6,1.5); windsock(-9.1,2.1);
  tree(-9.0,-.9,.7,'#5aa957'); tree(-1.2,-1.1,.75,'#62b955');  tree(7.4,-1.4,.8,'#5aa957'); tree(1.9,-.2,.7,'#62b955');
}

/* 家長 12-04：點機場，飛機才會動（起飛、繞城市一圈、降落）。index.html 的 tapBuilding 呼叫 airportTap()。 */
const FL={F:null,on:false,t:0,t0:0}; let snd=null;
/* 12-05 家長：點飛機起飛時鏡頭自己拉遠（跟碼頭開船一樣），降落前慢慢拉回來 */
const sm01=x=>{ x=Math.min(1,Math.max(0,x)); return x*x*(3-2*x); };
export function airportCamPull(){ if(!FL.on) return 0; const e=FL.t-FL.t0; return sm01(e/4)*(1-sm01((e-(FLIGHT_END-6))/5)); }
export function airportTap(){ if(!FL.F||FL.on) return false; FL.on=true; FL.t0=FL.t; if(window.__wcSfx){ window.__wcSfx('airplane-takeoff',.8,0); window.__wcSfx('airplane-landing',.7,FLIGHT_END-8); }   /* 12-05：起飛、降落改用真的錄音 */
  else if(!window.__wcMuted) try{ (snd??=createAirportSound()).start(); }catch(e){} return true; }
const LV=(id,name,fn)=>[[id,name,()=>fn(),'double']];
export const AIRPORT_LV=LV('airport','機場',airport);
export const AIRPORT_TOP=[0,4.0];
