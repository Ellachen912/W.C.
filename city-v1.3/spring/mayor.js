import {dogHome} from '../dog-home.js?v=sleep1222';
import {DOG_BOWL, yardDogObstacles, createDogYield, createDogWalk} from '../dog-yield.js?v=dogWalk1220c';
import {dogGames,playingDog,chaseTail,plantPaws} from '../dog-games.js';
import { recessedEntryWall, visitorArchDoor, approachVisitDoor, updateVisitDoors, visitDoorFor } from '../visit-doors.js?v=foyer1';
import { mergeDecorations } from '../exact-batches.js';
import * as THREE from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const {Vector3,Vector2,BoxGeometry,MathUtils,BufferGeometry,Float32BufferAttribute}=THREE
export default function create({level,yuan,dog,map,root,update,day=false,yard,isRaining=()=>false}){
const kind='house',window={},location={search:'?lv='+level,hash:''}
let onresize,cb
const requestAnimationFrame=f=>cb=f
const document=globalThis.document.createElement('div')
document.createElement=globalThis.document.createElement.bind(globalThis.document)
document.body=document
document.innerHTML="<img hidden><canvas id=cv></canvas><header><div class=\"switch\"><a href=\"plaza.html\">市民廣場</a><a href=\"index.html\">市政廳</a><a class=\"sel\" href=\"house.html\">市長家</a></div><h2>市長家・家庭花園</h2><nav></nav></header><footer><p id=info>點舞獅看拜年</p><button>全景</button><button>玄關</button><button>舞獅</button><button>動線</button><button>茶座</button><button>鞦韆</button><button>夜景</button></footer>"
const cv=document.querySelector('canvas'),info=document.querySelector('#info')
const usePhotos=()=>{info.textContent='載入失敗，請關閉後再試'}
let ROOT=null;
function setRoot(g){ ROOT=g; }
const mats={};
function mat(c,o={}){ const k=c+JSON.stringify(o); return mats[k]||(mats[k]=new THREE.MeshStandardMaterial({color:c,roughness:.78,metalness:0,...o})); }
const M=c=> c.isMaterial?c:mat(c);
function add(mesh,parent){ mesh.castShadow=true; mesh.receiveShadow=true; (parent||ROOT).add(mesh); return mesh; }
// 圓角方塊：(x,z) 是中心，y 是底部
/* 第三階段加速（家長 11-28 08:33）：圓角盒子、圓柱、球照大小決定要切幾刀——
   小東西切太細看不出來，卻佔了全城大半的三角形（一個圓角盒子原本 588 個三角形）。
   很小的盒子用一般盒子（12）；中等的圓角切 1 刀（108）；大的切 2 刀（300）。 */
const rboxGeo=(w,h,d,r)=>{ const m=Math.max(w,h,d), rr=Math.min(r,w/2-.001,h/2-.001,d/2-.001);
  if(m<.1||rr<.008) return new THREE.BoxGeometry(w,h,d);
  return new RoundedBoxGeometry(w,h,d,m<.7?1:2,rr); };
function rbox(w,h,d,c,x,y,z,r=.05,parent){ const m=add(new THREE.Mesh(rboxGeo(w,h,d,r),M(c)),parent); m.position.set(x,y+h/2,z); return m; }
function cyl(rt,rb,h,c,x,y,z,seg=24,parent){ const R=Math.max(rt,rb); if(seg===24) seg=R<.05?10:R<.18?16:24;   // 細的柱子不用切 24 邊
  const m=add(new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg),M(c)),parent); m.position.set(x,y+h/2,z); return m; }
function sphere(r,c,x,y,z,o={},parent){ const [a,b]=r<.05?[10,8]:r<.18?[16,12]:[24,16];   // 小球不用切那麼細
  const m=add(new THREE.Mesh(new THREE.SphereGeometry(r,a,b),c.isMaterial?c:mat(c,o)),parent); m.position.set(x,y,z); return m; }
const GOLDM=()=>mat('#f2c14e',{metalness:.5,roughness:.3});
// 四坡屋頂（hip roof），w 沿 x、d 沿 z
function hipGeom(w,d,h){
  const hw=w/2,hd=d/2, r=Math.min(hw,hd);
  const A=[-hw,0,-hd],B=[hw,0,-hd],C=[hw,0,hd],D=[-hw,0,hd];
  const R1=[-hw+r,h,0], R2=[hw-r,h,0];
  const tris=[D,C,R2, D,R2,R1, B,A,R1, B,R1,R2, C,B,R2, A,D,R1];
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(tris.flat(),3)); g.computeVertexNormals(); return g;
}
function hip(w,d,h,c,x,y,z,parent){ const m=add(new THREE.Mesh(c.isMaterial?hipGeom(w,d,h):roofUV(hipGeom(w,d,h)),c.isMaterial?c:tileMat(c)),parent); m.position.set(x,y,z); return m; }   // 斜屋頂一律有瓦片（家長 11-18 23:28）
// 三角柱（山牆）：屋脊沿 z，三角形朝前（+z）
function gableGeom(w,d,h,axis='z'){
  const hw=w/2,hd=d/2;
  const A=[-hw,0,-hd],B=[hw,0,-hd],C=[hw,0,hd],D=[-hw,0,hd],R1=[0,h,-hd],R2=[0,h,hd];
  const tris=[D,C,R2, B,A,R1, A,D,R2, A,R2,R1, C,B,R1, C,R1,R2];
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(tris.flat(),3)); g.computeVertexNormals(); return g;
}
function prism(w,d,h,c,x,y,z,axis='z',parent){   // 山牆屋頂：兩個斜面有瓦片、前後三角形是素色（家長 11-18 23:28）；很薄的（山牆裝飾板）照舊
  if(c.isMaterial||w<.15||d<.15){ const m=add(new THREE.Mesh(gableGeom(w,d,h,axis),c.isMaterial?c:mat(c,{flatShading:true})),parent); m.position.set(x,y,z); return m; }
  const g=roofUV(gableGeom(w,d,h,axis)); g.clearGroups(); g.addGroup(0,6,1); g.addGroup(6,12,0);
  const m=add(new THREE.Mesh(g,[tileMat(c),mat(c,{flatShading:true})]),parent); m.position.set(x,y,z); return m; }

/* 程式畫的材質 */
function canvasTex(draw,size=256){ const cv=document.createElement('canvas'); cv.width=cv.height=size; draw(cv.getContext('2d'),size); const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=4; return t; }
const texCache={};
function texMat(key,tex,rx,ry){ const k=key+rx+'x'+ry; if(texCache[k]) return texCache[k]; const t=tex.clone(); t.needsUpdate=true; t.repeat.set(rx,ry); return texCache[k]=new THREE.MeshStandardMaterial({map:t,roughness:.85}); }
const brickTex=canvasTex((g,s)=>{ g.fillStyle='#e9d6c4'; g.fillRect(0,0,s,s); const bh=s/8,bw=s/4;
  for(let r=0;r<8;r++) for(let c=-1;c<5;c++){ const x=c*bw+(r%2?bw/2:0); const v=(r*7+c*13)%5; g.fillStyle=['#d9785e','#d26f56','#de8266','#cf6b52','#d97b60'][(v+5)%5]; g.beginPath(); g.roundRect(x+2,r*bh+2,bw-4,bh-4,3); g.fill(); } });
function stoneTex(base,line){ return canvasTex((g,s)=>{ g.fillStyle=base; g.fillRect(0,0,s,s); g.strokeStyle=line; g.lineWidth=2; const bh=s/4,bw=s/2;
  for(let r=0;r<4;r++){ g.beginPath(); g.moveTo(0,r*bh); g.lineTo(s,r*bh); g.stroke(); for(let c=0;c<3;c++){ const x=c*bw+(r%2?bw/2:0); g.beginPath(); g.moveTo(x,r*bh); g.lineTo(x,r*bh+bh); g.stroke(); } } }); }
const creamStone=stoneTex('#f1e2c4','rgba(170,140,100,.35)');
const grassTex=canvasTex((g,s)=>{ const n=4,q=s/n; for(let i=0;i<n;i++)for(let j=0;j<n;j++){ g.fillStyle=(i+j)%2?'#8fd06a':'#9ad874'; g.fillRect(i*q,j*q,q,q); }
  for(let k=0;k<260;k++){ g.fillStyle=k%3?'rgba(70,140,50,.18)':'rgba(255,255,255,.18)'; g.fillRect((k*97)%s,(k*61)%s,2,3); } });

const CREAM='#f7ecd8', ROOF='#5b8fd0', ROOF2='#4f83c4', GOLD='#f2c14e', GLASS='#a8dcf0', DOOR='#7a4a33';
const glassMat=mat(GLASS,{roughness:.15,metalness:.1,emissive:0x1d4a5c,emissiveIntensity:.15});

/* 牆上的拱形窗：group 朝 +z，放在牆面上 */
function archWin(w,h,parent,x,y,z,rotY=0,frame=CREAM){
  const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=rotY; (parent||ROOT).add(g);
  rbox(w+.1,h+.06,.06,frame,0,-.03,0,.02,g);
  const top=new THREE.Mesh(new THREE.CircleGeometry(w/2+.05,20,0,Math.PI),mat(frame)); top.position.set(0,h,.031); g.add(top);
  const top2=new THREE.Mesh(new THREE.CircleGeometry(w/2,20,0,Math.PI),glassMat); top2.position.set(0,h,.035); g.add(top2);
  const gl=new THREE.Mesh(new THREE.PlaneGeometry(w,h),glassMat); gl.position.set(0,h/2,.035); g.add(gl);
  rbox(.035,h+w/2,.03,frame,0,0,.04,.01,g); rbox(w,.035,.03,frame,0,h*.5,.04,.01,g);
  rbox(w+.16,.05,.1,frame,0,-.06,.03,.02,g);
  return g;
}
function archDoor(w,h,c,parent,x,y,z,rotY=0,frame=CREAM){
  const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=rotY; (parent||ROOT).add(g);
  rbox(w+.12,h+.02,.06,frame,0,0,0,.02,g);
  const t=new THREE.Mesh(new THREE.CircleGeometry(w/2+.06,20,0,Math.PI),mat(frame)); t.position.set(0,h,.031); g.add(t);
  rbox(w,h,.08,c,0,0,.0,.02,g);
  const t2=new THREE.Mesh(new THREE.CircleGeometry(w/2,20,0,Math.PI),mat(c)); t2.position.set(0,h,.041); g.add(t2);
  rbox(.02,h,.09,new THREE.Color(c).offsetHSL(0,0,-.12).getStyle(),0,0,.0,.005,g);
  sphere(.03,GOLDM(),.07,h*.5,.06,{},g); sphere(.03,GOLDM(),-.07,h*.5,.06,{},g);
  return g;
}
function clock(r,parent,x,y,z,rotY=0){
  const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=rotY; (parent||ROOT).add(g);
  const face=add(new THREE.Mesh(new THREE.CylinderGeometry(r,r,.05,40),mat('#fffaf0')),g); face.rotation.x=Math.PI/2;
  const rim=add(new THREE.Mesh(new THREE.TorusGeometry(r,.035,10,40),GOLDM()),g); rim.position.z=.02;
  for(let k=0;k<12;k++){ const a=k/12*Math.PI*2; const m=new THREE.Mesh(new THREE.BoxGeometry(.025,.06,.01),mat('#3b3550')); m.position.set(Math.sin(a)*r*.8,Math.cos(a)*r*.8,.03); m.rotation.z=-a; g.add(m); }
  const hg=new THREE.Group(); hg.position.z=.04; g.add(hg); const hh=new THREE.Mesh(new THREE.BoxGeometry(.035,r*.5,.015),mat('#3b3550')); hh.position.y=r*.2; hg.add(hh);
  const mg=new THREE.Group(); mg.position.z=.045; g.add(mg); const mh=new THREE.Mesh(new THREE.BoxGeometry(.025,r*.75,.015),mat('#3b3550')); mh.position.y=r*.33; mg.add(mh);
  anims.push(()=>{ const d=new Date(), m=d.getMinutes()+d.getSeconds()/60, h=d.getHours()%12+m/60; mg.rotation.z=-m/60*Math.PI*2; hg.rotation.z=-h/12*Math.PI*2; });   // 時鐘指針照真的時間走
  sphere(.03,GOLDM(),0,0,.05,{},g);
  return g;
}
function shade(c,l){ return new THREE.Color(c).offsetHSL(0,0,l).getStyle(); }
function tree(x,z,s=1,c='#62b955'){
  cyl(.06*s,.09*s,.45*s,'#a8744f',x,0,z,10);
  const f1=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.42*s,1),mat(c,{flatShading:true,roughness:.9}))); f1.position.set(x,.75*s,z);
  const f2=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.3*s,1),mat(shade(c,.06),{flatShading:true,roughness:.9}))); f2.position.set(x+.08*s,1.08*s,z+.04*s);
}
function bush(x,z,s=1,flower='#ff8fa3'){
  const b=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.24*s,1),mat('#5fb35a',{flatShading:true,roughness:.9}))); b.position.set(x,.16*s,z); b.scale.set(1.3,.8,1.1);
  if(flower) for(const [dx,dz] of [[.12,.18],[-.15,.12],[.2,-.05]]) sphere(.035*s,flower,x+dx*s,.3*s,z+dz*s);
}
function lamp(x,z){
  cyl(.03,.04,1.1,'#4d4a63',x,0,z,10);
  sphere(.09,'#fff3c4',x,1.17,z,{emissive:0xffe08a,emissiveIntensity:.35});
  const cap=add(new THREE.Mesh(new THREE.ConeGeometry(.11,.1,12),mat('#4d4a63'))); cap.position.set(x,1.29,z);
}
function bench(x,z,rotY=0){
  const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=rotY; ROOT.add(g);
  rbox(.6,.05,.2,'#c98d55',0,.16,0,.02,g); rbox(.6,.16,.04,'#c98d55',0,.22,-.09,.02,g);
  rbox(.05,.16,.16,'#6d6a7d',-.24,0,0,.01,g); rbox(.05,.16,.16,'#6d6a7d',.24,0,0,.01,g);
}
const flags=[], drops=[];
const animals=[];   // 會動的動物：{g, kind, x0, z0, r}（life.js 讓牠們走動）
/* Winston City 市旗：淺藍底色，中間一顆木星（木星是這座城市的主題） */
const CITY_BLUE='#7cc8f0';
function drawJupiter(g,cx,cy,R){
  g.save(); g.beginPath(); g.arc(cx,cy,R,0,Math.PI*2); g.clip();
  const bands=[['#f4e4c4',.0],['#d9a36a',.16],['#f0d6ab',.27],['#c98a55',.38],['#f6e8cc',.5],['#d39a62',.62],['#ecd0a3',.72],['#c7884f',.82],['#f1dcb5',.9]];
  bands.forEach(([c,t],i)=>{ const y0=cy-R+t*2*R; const y1=cy-R+((bands[i+1]||[0,1])[1])*2*R; g.fillStyle=c; g.beginPath(); g.moveTo(cx-R,y0);
    for(let x=0;x<=2*R;x+=8) g.lineTo(cx-R+x,y0+Math.sin(x*.05+i)*3); g.lineTo(cx+R,y1+4); g.lineTo(cx-R,y1+4); g.closePath(); g.fill(); });
  g.fillStyle='#c4573d'; g.beginPath(); g.ellipse(cx+R*.32,cy+R*.3,R*.22,R*.12,-.08,0,Math.PI*2); g.fill();
  g.fillStyle='#e48a6c'; g.beginPath(); g.ellipse(cx+R*.3,cy+R*.29,R*.12,R*.06,-.08,0,Math.PI*2); g.fill();
  const sh=g.createRadialGradient(cx-R*.4,cy-R*.45,R*.1,cx,cy,R*1.05); sh.addColorStop(0,'rgba(255,255,255,.35)'); sh.addColorStop(.6,'rgba(255,255,255,0)'); sh.addColorStop(1,'rgba(90,50,30,.35)');
  g.fillStyle=sh; g.fillRect(cx-R,cy-R,2*R,2*R); g.restore();
  g.beginPath(); g.arc(cx,cy,R,0,Math.PI*2); g.lineWidth=10; g.strokeStyle='#ffffff'; g.stroke();
}
const cityFlagTex=(()=>{ const cv=document.createElement('canvas'); cv.width=550; cv.height=340; const g=cv.getContext('2d');
  g.fillStyle=CITY_BLUE; g.fillRect(0,0,550,340);
  g.strokeStyle='#ffffff'; g.lineWidth=14; g.strokeRect(7,7,536,326);
  drawJupiter(g,275,170,112);
  const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; })();
const jupiterTex=(()=>{ const cv=document.createElement('canvas'); cv.width=512; cv.height=256; const g=cv.getContext('2d');
  const bands=[['#f4e4c4',0],['#d9a36a',.14],['#f0d6ab',.26],['#c98a55',.37],['#f6e8cc',.48],['#d39a62',.6],['#ecd0a3',.71],['#c7884f',.81],['#f1dcb5',.9]];
  bands.forEach(([c,t],i)=>{ const y0=t*256, y1=((bands[i+1]||[0,1])[1])*256; g.fillStyle=c; g.beginPath(); g.moveTo(0,y0);
    for(let x=0;x<=512;x+=8) g.lineTo(x,y0+Math.sin(x*.04+i*1.7)*3); g.lineTo(512,y1+4); g.lineTo(0,y1+4); g.closePath(); g.fill(); });
  g.fillStyle='#c4573d'; g.beginPath(); g.ellipse(330,168,34,16,0,0,Math.PI*2); g.fill();
  g.fillStyle='#e48a6c'; g.beginPath(); g.ellipse(328,167,18,8,0,0,Math.PI*2); g.fill();
  const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; })();
const spinners=[];
const blockers=[];   /* 移交 11-26：市長、Avery 的位置（Vector3）；市長家的狗走到他們旁邊會停下來讓路 */
const NIGHT={k:0,dusk:0};   /* 夜晚程度 0~1，life.js 每格更新，節慶燈串等會發光的東西讀它 */
const anims=[];   /* 家長 11-13 17:46：建築裡會動的小東西，每一格畫面呼叫 f(t,dt) */
const cityFlagMat=new THREE.MeshStandardMaterial({map:cityFlagTex,side:THREE.DoubleSide,roughness:.8});
function flag(x,z,h,c,y0=0){
  cyl(.025,.03,h,'#8c8aa0',x,y0,z,10); sphere(.05,GOLDM(),x,y0+h+.03,z);
  const geo=new THREE.PlaneGeometry(.55,.34,12,2); geo.translate(.275,0,0);
  const m=add(new THREE.Mesh(geo,c==='city'?cityFlagMat:mat(c,{side:THREE.DoubleSide}))); m.position.set(x+.02,y0+h-.2,z); // 'city' = 市旗
  flags.push({m,base:geo.attributes.position.array.slice()});
}
/* 彩旗串：兩點之間下垂的繩子掛三角小旗 */
function bunting(a,b,n,sag=.35){
  const A=new THREE.Vector3(...a),B=new THREE.Vector3(...b),Mid=A.clone().add(B).multiplyScalar(.5); Mid.y-=sag;
  const curve=new THREE.QuadraticBezierCurve3(A,Mid,B);
  add(new THREE.Mesh(new THREE.TubeGeometry(curve,20,.008,5),mat('#7d7a92')));
  const cols=['#ff6b6b','#ffd166','#4ecdc4','#5b8def','#c77dff'];
  const tri=new THREE.BufferGeometry(); tri.setAttribute('position',new THREE.Float32BufferAttribute([-.07,0,0, .07,0,0, 0,-.16,0],3)); tri.computeVertexNormals();
  const ang=Math.atan2(B.z-A.z,B.x-A.x);
  for(let i=1;i<n;i++){ const p=curve.getPoint(i/n); const m=add(new THREE.Mesh(tri,mat(cols[i%5],{side:THREE.DoubleSide}))); m.position.copy(p); m.rotation.y=-ang; }
}
/* 廣場鋪石 */
function plaza(c1,c2,nx=10,nz=4,x0=-1.7,z0=.85,s=.34){
  for(let i=0;i<nx;i++) for(let j=0;j<nz;j++) rbox(s-.03,.05,s-.03,(i+j)%2?c1:c2,x0+s*i+s/2,0,z0+s*j+s/2,.03);
}
function textPlate(text,w,h,bg,fg,x,y,z){
  const cv=document.createElement('canvas'); cv.width=512; cv.height=Math.round(512*h/w);
  const g=cv.getContext('2d'); g.fillStyle=bg; g.fillRect(0,0,cv.width,cv.height); g.fillStyle=fg;
  g.font=`bold ${Math.round(cv.height*.72)}px "PingFang TC","Noto Sans TC",sans-serif`; g.textAlign='center'; g.textBaseline='middle'; g.fillText(text,cv.width/2,cv.height/2+4);
  const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace;
  rbox(w+.06,h+.06,.05,'#8b5a3c',x,y-.03,z,.02);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.9})); p.position.set(x,y+h/2,z+.03); ROOT.add(p);
}
function bell(x,y,z){
  const pts=[[0,0],[.17,0],[.16,.04],[.12,.12],[.1,.22],[.07,.28],[0,.29]].map(([a,b])=>new THREE.Vector2(a,b));
  const g=new THREE.Group(); g.position.set(x,y+.29,z); ROOT.add(g);                 // 掛點在鐘頂，整個鐘左右搖
  const m=add(new THREE.Mesh(new THREE.LatheGeometry(pts,24),mat(GOLD,{metalness:.55,roughness:.3,side:THREE.DoubleSide})),g); m.position.y=-.29;
  sphere(.04,'#c9962a',0,-.31,0,{},g);
  anims.push(t=>{ const k=t%9; g.rotation.z=k<2.6?Math.sin(k*7)*.38*(1-k/2.6):0; });   // 每 9 秒噹噹搖一陣
}
function column(x,z,h,c='#fffaf0',r=.085,y0=.22){
  rbox(r*2.6,.06,r*2.6,c,x,y0,z,.02);
  cyl(r*.92,r,h-.12,c,x,y0+.06,z,16);
  rbox(r*2.6,.06,r*2.6,c,x,y0+h-.06,z,.02);
}

function palm(x,z,s=1){
  let px=x,py=0;
  for(let i=0;i<7;i++){ cyl(.07*s,.085*s,.25*s,i%2?'#b98a5a':'#c79a68',px,py,z,8); py+=.23*s; px+=.025*s*i; }
  const top=new THREE.Group(); top.position.set(px,py+.02,z); ROOT.add(top);
  for(let k=0;k<7;k++){ const arm=new THREE.Group(); arm.rotation.y=k/7*Math.PI*2+.3; top.add(arm);
    const leaf=rbox(.16*s,.02,.75*s,k%2?'#4fae4f':'#5cbc58',0,0,.3*s,.01,arm); leaf.rotation.x=.5; leaf.position.y=-.1*s; }
  for(let k=0;k<3;k++){ const a=k/3*Math.PI*2; sphere(.07*s,'#7a5232',px+Math.cos(a)*.09*s,py-.06*s,z+Math.sin(a)*.09*s); }
}
/* 會動的煙（家長 2026-11-11 20:11）：一團一團從煙囪口冒出來，往上飄、變大、變淡，消失後下一團接著冒 */
const puffs=[];
function puff(x,y,z,{color='#ffffff',op=.75,r=.18,rise=1.1,drift=.35,n=4,speed=.32,sy=1}={},parent){
  for(let i=0;i<n;i++){ const m=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshStandardMaterial({color,transparent:true,opacity:op,roughness:1,depthWrite:false}));
    m.position.set(x,y,z); (parent||ROOT).add(m); puffs.push({m,x,y,z,r,rise,drift,op,ph:i/n,speed,sy}); }
}
function animPuffs(t){ for(const p of puffs){ const k=(t*p.speed+p.ph)%1, s=p.r*(.55+1.1*k);
  p.m.position.set(p.x+p.drift*k,p.y+p.rise*k,p.z); p.m.scale.set(s,s*p.sy,s); p.m.material.opacity=p.op*Math.min(1,k*5)*(1-k); } }

/* 整格底盤：貼合六角格（內縮 inset），在放大前的世界座標畫 */
function hexPad(color,inset=.42,h=.09,y=0){ const R=4.2-inset, s=new THREE.Shape(); for(let i=0;i<6;i++){ const a=i*Math.PI/3; i?s.lineTo(R*Math.cos(a),R*Math.sin(a)):s.moveTo(R*Math.cos(a),R*Math.sin(a)); } s.closePath();
  const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.02,bevelSize:.03,bevelSegments:2}); g.rotateX(-Math.PI/2);
  const m=add(new THREE.Mesh(g,color&&color.isMaterial?color:mat(color))); m.position.y=y; m.receiveShadow=true; m.userData.noCheck=1; return m; }

/* 水面波紋：一圈一圈往外擴散、變淡（自來水廠淨水池） */
function ripples(x,y,z,r,parent){ const ms=[];
  for(let i=0;i<3;i++){ const m=new THREE.Mesh(new THREE.RingGeometry(.88,1,48),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false})); m.rotation.x=-Math.PI/2; m.position.set(x,y,z); m.userData.noCheck=1; (parent||ROOT).add(m); ms.push(m); }
  anims.push(t=>ms.forEach((m,i)=>{ const k=(t*.3+i/3)%1, s=r*(.15+.85*k); m.scale.set(s,s,1); m.material.opacity=.5*(1-k)*Math.min(1,k*5); })); }
/* 蝴蝶：在空中畫 8 字飛，翅膀一直拍（空中的東西不會有「在地上滑」的問題） */
function butterfly(x,y,z,{c='#f6a8c9',c2='#ffffff',r=.6,sp=.55,ph=Math.random()*6}={},parent){
  const g=new THREE.Group(); (parent||ROOT).add(g); const s=new THREE.Shape(); s.moveTo(0,0); s.bezierCurveTo(.05,.09,.12,.08,.11,.02); s.bezierCurveTo(.12,-.03,.07,-.08,0,0);
  const wm=new THREE.MeshStandardMaterial({color:c,side:THREE.DoubleSide,roughness:.7}), dot=new THREE.MeshStandardMaterial({color:c2,side:THREE.DoubleSide});
  const wings=[]; for(const sd of [-1,1]){ const pv=new THREE.Group(); g.add(pv); const w=new THREE.Mesh(new THREE.ShapeGeometry(s),wm); w.rotation.x=-Math.PI/2; w.scale.x=sd; pv.add(w);
    const d=new THREE.Mesh(new THREE.CircleGeometry(.018,10),dot); d.rotation.x=-Math.PI/2; d.position.set(sd*.07,.002,-.03); pv.add(d); wings.push([pv,sd]); }
  const b=new THREE.Mesh(new THREE.CapsuleGeometry(.012,.07,4,8),mat('#3b3550')); b.rotation.x=Math.PI/2; g.add(b);
  anims.push(t=>{ const a=t*sp+ph, px=x+Math.cos(a)*r, pz=z+Math.sin(2*a)*r*.5, nx=-Math.sin(a), nz=Math.cos(2*a);
    g.position.set(px,y+Math.sin(t*1.7+ph)*.12,pz); g.rotation.y=Math.atan2(nx,nz);
    const f=.15+1.0*Math.abs(Math.sin(t*13+ph)); for(const [pv,sd] of wings) pv.rotation.z=sd*f; });
  return g; }

/* ===== 家長 11-18 23:28 的規則：斜屋頂要有磚瓦質地、柱子要羅馬柱（共用） ===== */
/* 瓦片貼圖：一排排有圓弧下緣的筒瓦，深淺略有不同；每 0.5 單位 4×4 片 */
const _tileTex={};
function roofTileTex(base){ if(_tileTex[base]) return _tileTex[base]; const c=new THREE.Color(base);
  const sh=(k)=>{ const t=c.clone(); t.offsetHSL(0,0,k); return '#'+t.getHexString(); };
  return _tileTex[base]=canvasTex((g,s)=>{ g.fillStyle=sh(-.12); g.fillRect(0,0,s,s); const n=4, q=s/n;
    for(let j=0;j<n;j++) for(let i=-1;i<=n;i++){ const x=i*q+(j%2?q/2:0), y=j*q;
      g.fillStyle=sh([0,.03,-.03,.05,-.05][(i*7+j*3+20)%5]); g.beginPath(); g.moveTo(x+2,y); g.lineTo(x+q-2,y); g.lineTo(x+q-2,y+q*.72); g.quadraticCurveTo(x+q/2,y+q*1.02,x+2,y+q*.72); g.closePath(); g.fill();
      g.fillStyle='rgba(255,255,255,.16)'; g.fillRect(x+q*.22,y+2,q*.14,q*.6);                       // 筒瓦亮面
      g.fillStyle='rgba(0,0,0,.18)'; g.fillRect(x+q-5,y,3,q*.75); }                                   // 瓦縫
  },256); }
const _tileMat={};
function tileMat(base){ return _tileMat[base]||(_tileMat[base]=new THREE.MeshStandardMaterial({map:roofTileTex(base),roughness:.75,flatShading:true})); }
/* 幾何加瓦片 UV：每個三角形依朝向，u＝沿屋簷方向、v＝往上（每 0.5 單位重複一次） */
function roofUV(geo,k=2){ geo=geo.index?geo.toNonIndexed():geo; const p=geo.attributes.position, uv=new Float32Array(p.count*2), a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3();
  for(let i=0;i<p.count;i+=3){ a.fromBufferAttribute(p,i); b.fromBufferAttribute(p,i+1); c.fromBufferAttribute(p,i+2); n.subVectors(c,b).cross(new THREE.Vector3().subVectors(a,b)).normalize();
    const hz=Math.hypot(n.x,n.z)||1, sl=Math.max(.3,hz);
    for(let j=0;j<3;j++){ const v=[a,b,c][j]; const u=Math.abs(n.z)>=Math.abs(n.x)?v.x*Math.sign(n.z||1):-v.z*Math.sign(n.x||1); uv[(i+j)*2]=u*k; uv[(i+j)*2+1]=-(v.y/sl)*k; } }
  geo.setAttribute('uv',new THREE.BufferAttribute(uv,2)); geo.computeVertexNormals(); return geo; }
function tiledHip(w,d,h,c,x,y,z,parent){ const m=add(new THREE.Mesh(roofUV(hipGeom(w,d,h)),tileMat(c)),parent); m.position.set(x,y,z); return m; }
function tiledGable(w,d,h,c,x,y,z,parent){ return prism(w,d,h,c,x,y,z,'z',parent); }
function tiledCone(r,h,seg,c,x,y,z,parent){ const g=roofUV(new THREE.ConeGeometry(r,h,seg).toNonIndexed(),2); const m=add(new THREE.Mesh(g,tileMat(c)),parent); m.position.set(x,y,z); return m; }
/* 愛奧尼克式羅馬柱（跟銀行同一種）：方形柱礎＋兩圈圓環＋16 條凹槽柱身＋柱頭渦卷＋頂板。高度 h 從 y 算起 */
function ionicCol(x,y,z,h,r=.08,parent,{c1='#fbf5e8',c2='#efe5cf',c3='#dccfb2'}={}){ const g=new THREE.Group(); g.position.set(x,y,z); (parent||ROOT).add(g);
  const k=Math.min(1,r/.1), b0=.06*k, t1y=.09*k, t2y=.15*k, s0=.17*k, sh=Math.max(.1,h-s0-.16*k);
  rbox(r*2.8,b0,r*2.8,c2,0,0,0,.008,g);
  const T1=add(new THREE.Mesh(new THREE.TorusGeometry(r*1.15,r*.22,8,20),mat(c1)),g); T1.rotation.x=Math.PI/2; T1.position.y=t1y;
  const T2=add(new THREE.Mesh(new THREE.TorusGeometry(r*1.05,r*.16,8,20),mat(c1)),g); T2.rotation.x=Math.PI/2; T2.position.y=t2y;
  cyl(r*.92,r,sh,c1,0,s0,0,20,g);
  const fm=mat(c3); for(let i=0;i<16;i++){ const a=i/16*Math.PI*2, f=add(new THREE.Mesh(new THREE.BoxGeometry(r*.1,sh*.94,r*.12),fm),g); f.position.set(Math.cos(a)*r*.93,s0+sh/2,Math.sin(a)*r*.93); f.rotation.y=-a; }
  const ec=add(new THREE.Mesh(new THREE.TorusGeometry(r*.95,r*.18,8,20),mat(c1)),g); ec.rotation.x=Math.PI/2; ec.position.y=s0+sh+.02*k;
  rbox(r*2.3,.07*k,r*1.4,c1,0,s0+sh+.03*k,0,.006,g);
  for(const s of [-1,1]) for(const zz of [-1,1]){ const v=add(new THREE.Mesh(new THREE.TorusGeometry(r*.32,r*.12,8,14),mat(c2)),g); v.position.set(s*r*1.05,s0+sh+.02*k,zz*r*.62); }
  rbox(r*2.7,.06*k,r*2.7,c2,0,s0+sh+.1*k,0,.006,g); return g; }
/* 牆面紋路（家長 11-18 23:28：牆面盡量要有紋路）：用牆的顏色做「二丁掛」小磁磚（台灣常見），磚縫淡淡的、磚面深淺略不同 */
const _wallTex={};
function wallTileTex(base){ if(_wallTex[base]) return _wallTex[base]; const c=new THREE.Color(base);
  const sh=k=>{ const t=c.clone(); t.offsetHSL(0,0,k); return '#'+t.getHexString(); };
  return _wallTex[base]=canvasTex((g,s)=>{ g.fillStyle=sh(-.06); g.fillRect(0,0,s,s); const rows=8, bh=s/rows, bw=s/4;
    for(let j=0;j<rows;j++) for(let i=-1;i<=4;i++){ const x=i*bw+(j%2?bw/2:0); g.fillStyle=sh([0,.015,-.015,.025,-.01][(i*3+j*7+20)%5]); g.fillRect(x+1.5,j*bh+1.5,bw-3,bh-3); } },256); }
const _wallMat={};
function wallMat(base,w,h){ const k=base+'|'+Math.round(w*2)+'x'+Math.round(h*2); if(_wallMat[k]) return _wallMat[k];
  const t=wallTileTex(base).clone(); t.needsUpdate=true; t.repeat.set(Math.max(1,Math.round(w*1.5)),Math.max(1,Math.round(h*1.5))); return _wallMat[k]=new THREE.MeshStandardMaterial({map:t,roughness:.85}); }/* 噴泉的水（家長 12-07：噴出來的水不像真的）
   原本是一根根透明的實心水管＋一顆水珠在上面滑，看起來像玻璃管。
   改成：很淡的細水柱（只當底）＋一串串會往前跑的小水滴（越往下越散開、越淡），
   落水的地方有水花往上彈、一圈圈漣漪往外擴散。
   全部水滴共用一個 Points（一個噴泉只多一次繪製），iPad 也跑得動。 */



let dotTex;
function dot(){
  if(dotTex) return dotTex;
  const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d');
  const gr=g.createRadialGradient(32,32,0,32,32,32);
  gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(.35,'rgba(235,250,255,.9)'); gr.addColorStop(.7,'rgba(190,235,250,.35)'); gr.addColorStop(1,'rgba(190,235,250,0)');
  g.fillStyle=gr; g.fillRect(0,0,64,64);
  dotTex=new THREE.CanvasTexture(c); dotTex.colorSpace=THREE.SRGBColorSpace; return dotTex;
}
let ringTex;
function ring(){
  if(ringTex) return ringTex;
  const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d');
  const gr=g.createRadialGradient(64,64,0,64,64,64);
  gr.addColorStop(0,'rgba(255,255,255,0)'); gr.addColorStop(.62,'rgba(255,255,255,0)'); gr.addColorStop(.8,'rgba(255,255,255,.85)'); gr.addColorStop(.9,'rgba(225,248,255,.4)'); gr.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=gr; g.fillRect(0,0,128,128);
  ringTex=new THREE.CanvasTexture(c); ringTex.colorSpace=THREE.SRGBColorSpace; return ringTex;
}

// 一個噴泉：curves 是每一道水的路線（QuadraticBezierCurve3），opt.size 是水滴大小
function waterJets(curves,{size=.042,per=30,speed=.8,spray=5,ripple=true,core=true,width=.009}={}){
  const coreMat=new THREE.MeshBasicMaterial({color:'#e9f9ff',transparent:true,opacity:.38,depthWrite:false});
  if(core) for(const c of curves){ const m=add(new THREE.Mesh(new THREE.TubeGeometry(c,16,width,6),coreMat)); m.userData.noBake=1; m.castShadow=false; }
  const NJ=curves.length, ND=NJ*per, NS=NJ*spray, N=ND+NS;
  const pos=new Float32Array(N*3), alpha=new Float32Array(N), sz=new Float32Array(N);
  const seed=[]; for(let i=0;i<N;i++) seed.push([Math.random(),Math.random()*2-1,Math.random()*2-1,Math.random()]);
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setAttribute('alpha',new THREE.BufferAttribute(alpha,1)); geo.setAttribute('sz',new THREE.BufferAttribute(sz,1));
  const mt=new THREE.ShaderMaterial({transparent:true,depthWrite:false,
    uniforms:{map:{value:dot()},scale:{value:600},ortho:{value:0}},
    vertexShader:`attribute float alpha; attribute float sz; varying float vA; uniform float scale; uniform float ortho;
      void main(){ vA=alpha; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=ortho>.5?sz*scale:sz*scale/-mv.z; gl_Position=projectionMatrix*mv; }`,
    fragmentShader:`uniform sampler2D map; varying float vA; void main(){ vec4 c=texture2D(map,gl_PointCoord); gl_FragColor=vec4(c.rgb,c.a*vA); }`});
  const pts=new THREE.Points(geo,mt);
  pts.onBeforeRender=(r,_s,cam)=>{ const H=r.getRenderTarget()?.height??r.domElement.height; if(cam.isOrthographicCamera){ mt.uniforms.ortho.value=1; mt.uniforms.scale.value=H*cam.zoom/(cam.top-cam.bottom); } else { mt.uniforms.ortho.value=0; mt.uniforms.scale.value=H/(2*Math.tan(cam.fov*Math.PI/360)); } }; pts.frustumCulled=false; pts.userData.noBake=1; ROOT.add(pts);
  // 落點的漣漪
  const ripples=[];
  if(ripple){ const rm=new THREE.MeshBasicMaterial({map:ring(),transparent:true,depthWrite:false});
    curves.forEach((c,j)=>{ const e=c.getPoint(1); for(let r=0;r<2;r++){ const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),rm.clone()); m.rotation.x=-Math.PI/2; m.position.set(e.x,e.y+.004,e.z); m.userData.noBake=1; ROOT.add(m); ripples.push([m,(j*.37+r*.5)%1]); } }); }
  const tmp=new THREE.Vector3(), side=new THREE.Vector3(), up=new THREE.Vector3(0,1,0);
  const ends=curves.map(c=>c.getPoint(1)), dirs=curves.map(c=>{ const s=c.getPoint(0), e=c.getPoint(1); return new THREE.Vector3(e.x-s.x,0,e.z-s.z).normalize(); });
  anims.push(t=>{
    let i=0;
    for(let j=0;j<NJ;j++){ const c=curves[j];
      side.set(-dirs[j].z,0,dirs[j].x);
      for(let k=0;k<per;k++,i++){ const s=seed[i]; const u=(t*speed+k/per+s[0]*.04)%1;
        c.getPoint(u,tmp); const spread=.012+.03*u*u;   // 越往下越散
        tmp.addScaledVector(side,s[1]*spread); tmp.y+=s[2]*spread*.6;
        pos[i*3]=tmp.x; pos[i*3+1]=tmp.y; pos[i*3+2]=tmp.z;
        alpha[i]=.9*(1-.45*u)*Math.min(1,u*12); sz[i]=size*(1-.35*u)*(.75+.5*s[3]); } }
    // 水花：從落點往上、往外彈一下
    for(let j=0;j<NJ;j++) for(let k=0;k<spray;k++,i++){ const s=seed[i]; const u=(t*1.6+k/spray+s[0])%1, e=ends[j];
      const h=.07*(.6+.6*s[3]); pos[i*3]=e.x+s[1]*.07*u; pos[i*3+2]=e.z+s[2]*.07*u; pos[i*3+1]=e.y+.01+h*4*u*(1-u);
      alpha[i]=.75*(1-u); sz[i]=size*.55; }
    geo.attributes.position.needsUpdate=true; geo.attributes.alpha.needsUpdate=true; geo.attributes.sz.needsUpdate=true;
    for(const [m,o] of ripples){ const k=(t*.7+o)%1, r=.05+.17*k; m.scale.set(r,r,1); m.material.opacity=.7*(1-k)*Math.min(1,k*6); }
  });
  return pts;
}

// 直直往上噴、再落回原地的水柱（美術館那排）
function waterColumn(x,y,z,h,{size=.05,n=30}={}){
  const c=new THREE.QuadraticBezierCurve3(new THREE.Vector3(x,y,z),new THREE.Vector3(x,y+h*2,z),new THREE.Vector3(x+.001,y,z+.001));
  return waterJets([c],{size,per:n,speed:.7,spray:3,core:false});
}/* Winston City 建築模型：市政廳 H1–H5、學校 S1–S3。每棟建築一組自己的零件，升級重複使用。 */





/* ---------- 學校共用零件：紅磚牆＋米白飾帶＋藍色四坡屋頂（學校主題色），每一級都看得出是同一棟長大 ---------- */
function brickHall(cx,cz,w,d,h,{floors=1,roofH=.7,over=.3,skip=0,sideWins=true}={}){
  const brick=texMat('brick',brickTex,Math.max(1,Math.round(w*2)),Math.max(1,Math.round(h*2)));
  rbox(w+.2,.18,d+.2,'#d8cfbf',cx,0,cz,.04);
  rbox(w,h,d,brick,cx,.18,cz,.04);
  rbox(w+.12,.12,d+.12,CREAM,cx,.18+h,cz,.04);
  tiledHip(w+over,d+over,roofH,ROOF,cx,.3+h,cz);
  const fh=h/floors;
  for(let f=0;f<floors;f++){
    const y=.18+f*fh, wh=Math.min(.48,fh*.42), wy=y+fh*.3;
    if(f>0) rbox(w+.06,.06,d+.06,CREAM,cx,y-.03,cz,.02);
    const n=Math.max(1,Math.round(w/.42));
    for(let i=0;i<n;i++){ const x=cx-w/2+(i+.5)*w/n; if(Math.abs(x)<skip) continue; archWin(.24,wh,null,x,wy,cz+d/2+.005); }
    if(sideWins){ const m=Math.max(1,Math.round(d/.6));
      for(let j=0;j<m;j++){ const z=cz-d/2+(j+.5)*d/m; archWin(.24,wh,null,cx+w/2+.005,wy,z,Math.PI/2); archWin(.24,wh,null,cx-w/2-.005,wy,z,-Math.PI/2); } }
  }
}
/* 學校鐘樓：紅磚塔身、兩面金框時鐘、藍色尖頂 */
function clockTower(x,z,s,h,clockR=.3){
  const brick=texMat('brick',brickTex,2,Math.round(h*2));
  rbox(s+.12,.2,s+.12,'#d8cfbf',x,0,z,.04);
  rbox(s,h,s,brick,x,.2,z,.04);
  const ch=.2+h-clockR-.32;
  rbox(s+.12,.1,s+.12,CREAM,x,ch-clockR-.22,z,.03);
  rbox(s+.16,.14,s+.16,CREAM,x,.2+h-.02,z,.03);
  clock(clockR,null,x,ch,z+s/2+.01); clock(clockR,null,x+s/2+.01,ch,z,Math.PI/2);
  archDoor(.46,.76,DOOR,null,x,.2,z+s/2+.01);
  for(let wy=1.2; wy<ch-clockR-.75; wy+=.75) archWin(.26,.34,null,x,wy,z+s/2+.01);
  rbox(.86,.08,.3,'#ebe5d8',x,0,z+s/2+.2,.02); rbox(.7,.08,.18,'#f2ede2',x,.08,z+s/2+.12,.02);
  const ty=.2+h+.12;
  tiledHip(s+.3,s+.3,1.0,ROOF2,x,ty,z); sphere(.08,GOLDM(),x,ty+1.05,z); return ty+1.1;
}
function flowerBed(x,z,w,d){ rbox(w,.12,d,'#d8cfbf',x,0,z,.03); rbox(w-.08,.06,d-.08,'#7a5a3a',x,.12,z,.02);
  const cols=['#ff8fa3','#ffd166','#c77dff','#ff6b6b'];
  for(let i=0;i<Math.round(w/.14);i++) for(let j=0;j<Math.round(d/.14);j++) sphere(.045,cols[(i+j)%4],x-w/2+.1+i*.14,.21,z-d/2+.1+j*.14); }
// 市政廳的水面靠環境光，保留水滴與水花。
/* 12-10 家長：市政廳噴水池水底看起來白白亮亮的，不要 → 改成跟市長的家一樣的藍色水池（同一種材質，霧面、不反白光） */
const hallFountainWater = () => mat('#7fd0ea', { roughness: .1, metalness: .1, emissive: 0x2a8fb0, emissiveIntensity: .25 });
const hallFountainJets = { size: .030, ripple: false, core: false };

function smallFountain(x,z,r=.42){
  cyl(r,r+.02,.2,'#f1ede4',x,0,z,40);
  const water=add(new THREE.Mesh(new THREE.CylinderGeometry(r-.06,r-.06,.02,40),hallFountainWater())); water.position.set(x,.205,z); water.receiveShadow=false;   /* 水面放到盆口（原本在實心石盆裡看不到，家長 11-18 23:45） */
  cyl(.06,.08,.4,'#f8f5ee',x,.18,z,16); cyl(.18,.08,.08,'#f1ede4',x,.58,z,24); sphere(.045,GOLDM(),x,.7,z);
  const curves=[]; for(let k=0;k<6;k++){ const a=k/6*Math.PI*2, c=Math.cos(a), sn=Math.sin(a);
    curves.push(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x+c*.16,.65,z+sn*.16),new THREE.Vector3(x+c*.3,.68,z+sn*.3),new THREE.Vector3(x+c*(r-.08),.21,z+sn*(r-.08)))); }
  waterJets(curves, hallFountainJets);
}

/* ===== 市政廳：米白石牆＋青綠圓頂和山牆＋白柱門廊（高等級加金邊）；升級＝柱子變多、圓頂變大、加翼樓和樓層 ===== */
const STONE_TRIM='#fff6e6', TEAL='#3fb0a3';
function stoneHall(cx,cz,w,d,h,{floors=1,skip=0,sideWins=true,gold=false}={}){
  const stone=texMat('cream',creamStone,Math.max(1,Math.round(w*1.4)),Math.max(1,Math.round(h*1.4)));
  rbox(w+.2,.2,d+.2,'#d9d0bf',cx,0,cz,.04);
  rbox(w,h,d,stone,cx,.2,cz,.04);
  rbox(w+.16,.14,d+.16,STONE_TRIM,cx,.2+h,cz,.04);
  let top=.34+h;
  /* 12-07 家長：收邊原則（建築風格文件「二之一」）：簷口下面加一層往外凸的線腳＋一排齒飾，牆腳台基上加一條腰線 */
  rbox(w+.08,.05,d+.08,STONE_TRIM,cx,.2+h-.05,cz,.015);
  { const dm=mat(STONE_TRIM), nF=Math.max(4,Math.round(w/.13)), nS=Math.max(3,Math.round(d/.13));
    for(let i=0;i<nF;i++){ const x=cx-w/2+.06+i*(w-.12)/(nF-1); rbox(.05,.05,.04,dm,x,.2+h-.1,cz+d/2+.02,.006); rbox(.05,.05,.04,dm,x,.2+h-.1,cz-d/2-.02,.006); }
    for(let j=0;j<nS;j++){ const z=cz-d/2+.06+j*(d-.12)/(nS-1); for(const sx of [-1,1]) rbox(.04,.05,.05,dm,cx+sx*(w/2+.02),.2+h-.1,z,.006); } }
  rbox(w+.04,.05,d+.04,'#e7dcc7',cx,.2,cz,.015);
  if(gold) rbox(w+.05,.07,d+.05,GOLDM(),cx,.2+h-.17,cz,.02);   // 金邊藏在屋簷下方，屋頂不會變金色
  const fh=h/floors;
  for(let f=0;f<floors;f++){
    const y=.2+f*fh, wh=Math.min(.55,fh*.45), wy=y+fh*.28;
    if(f>0) rbox(w+.06,.06,d+.06,STONE_TRIM,cx,y-.03,cz,.02);
    const n=Math.max(1,Math.round(w/.4));
    for(let i=0;i<n;i++){ const x=cx-w/2+(i+.5)*w/n; if(Math.abs(x)<skip) continue; archWin(.22,wh,null,x,wy,cz+d/2+.005,0,STONE_TRIM); rbox(.32,.04,.07,STONE_TRIM,x,wy-.06,cz+d/2+.03,.01); }   // 窗台
    if(sideWins){ const m=Math.max(1,Math.round(d/.55));
      for(let j=0;j<m;j++){ const z=cz-d/2+(j+.5)*d/m; archWin(.22,wh,null,cx+w/2+.005,wy,z,Math.PI/2,STONE_TRIM); archWin(.22,wh,null,cx-w/2-.005,wy,z,-Math.PI/2,STONE_TRIM); for(const sx of [-1,1]) rbox(.07,.04,.32,STONE_TRIM,cx+sx*(w/2+.03),wy-.06,z,.01); } }
  }
  return top;
}
// 正面柱廊：台階、n 根白柱、橫樑、青綠三角山牆＋金色徽章
function portico(w,zWall,n,colH,{depth=.6,gold=false}={}){
  rbox(w+.3,.08,depth+.35,'#ebe5d8',0,0,zWall+(depth+.35)/2,.02);
  rbox(w+.2,.08,depth+.25,'#f2ede2',0,.08,zWall+(depth+.25)/2,.02);
  rbox(w+.1,.06,depth+.15,'#f7f3ea',0,.16,zWall+(depth+.15)/2,.02);
  const zc=zWall+depth-.12;
  for(let i=0;i<n;i++){ if(n%2===1&&i===(n-1)/2) continue; if(n%2===0&&(i===n/2-1||i===n/2)) continue; ionicCol(-w/2+.12+i*(w-.24)/(n-1),.22,zc,colH,.085); }   // 羅馬柱（家長 11-18 23:38：市政廳柱子要像銀行；12-05：偶數根時正中間兩根擋門，也拿掉）
  const ey=.22+colH;
  rbox(w+.06,.16,depth+.06,STONE_TRIM,0,ey,zWall+depth/2,.03);
  let py=ey+.16;
  if(gold){ rbox(w+.08,.04,depth+.08,GOLDM(),0,py,zWall+depth/2,.02); py+=.04; }
  const ph=.18+w*.12;
  tiledGable(w+.16,depth+.04,ph,TEAL,0,py,zWall+depth/2);   // 門廊屋頂斜面也有瓦片（家長 23:28）
  prism(w-.04,depth+.08,ph*.8,mat(STONE_TRIM,{flatShading:true}),0,py+.01,zWall+depth/2+.01);
  const em=add(new THREE.Mesh(new THREE.CylinderGeometry(.06+w*.025,.06+w*.025,.03,24),GOLDM())); em.rotation.x=Math.PI/2; em.position.set(0,py+ph*.33,zWall+depth+.07);
}
// 屋頂圓頂：鼓座＋青綠圓頂；top='finial' 金球、'flag' 頂上小亭加市旗、'jupiter' 頂上小亭加自轉木星
function civicDome(x,z,y,r,{drumH=.4,ribs=0,colRing=false,top='flag',goldRibs=false}={}){
  cyl(r+.05,r+.07,.1,STONE_TRIM,x,y,z,40);
  const dy=y+.1;
  cyl(r,r,drumH,'#f6ead2',x,dy,z,40);
  if(colRing){ for(let k=0;k<16;k++){ const a=k/16*Math.PI*2; cyl(.03,.03,drumH,STONE_TRIM,x+Math.sin(a)*(r+.04),dy,z+Math.cos(a)*(r+.04),8); } }
  else { const nw=Math.max(6,Math.round(r*12)); for(let k=0;k<nw;k++){ const a=k/nw*Math.PI*2; const w=add(new THREE.Mesh(new THREE.CircleGeometry(Math.min(.07,drumH*.25),16),glassMat)); w.position.set(x+Math.sin(a)*(r+.005),dy+drumH/2,z+Math.cos(a)*(r+.005)); w.rotation.y=a; } }
  const ring=add(new THREE.Mesh(new THREE.TorusGeometry(r+.02,.035,8,48),GOLDM())); ring.rotation.x=Math.PI/2; ring.position.set(x,dy+drumH,z);
  const dome=add(new THREE.Mesh(new THREE.SphereGeometry(r-.02,40,20,0,Math.PI*2,0,Math.PI/2),mat(TEAL,{roughness:.55}))); dome.position.set(x,dy+drumH,z); dome.scale.y=1.05;
  for(let k=0;k<ribs;k++){ const rib=add(new THREE.Mesh(new THREE.TorusGeometry(r-.01,goldRibs?.015:.012,6,24,Math.PI/2),goldRibs?GOLDM():mat(shade(TEAL,-.08)))); rib.position.set(x,dy+drumH,z); rib.rotation.y=k/ribs*Math.PI*2; rib.scale.y=1.05; }
  let t=dy+drumH+(r-.02)*1.05;
  if(top==='finial'){ cyl(.03,.05,.12,GOLDM(),x,t-.02,z,10); sphere(.07,GOLDM(),x,t+.15,z); return t+.22; }
  cyl(.12+r*.04,.12+r*.04,.26,STONE_TRIM,x,t-.04,z,16);
  const sd=add(new THREE.Mesh(new THREE.SphereGeometry(.15+r*.04,20,10,0,Math.PI*2,0,Math.PI/2),GOLDM())); sd.position.set(x,t+.22,z);
  t+=.22+.15+r*.04;
  if(top==='flag'){ flag(x,z,.7,'city',t-.02); return t+.7; }
  cyl(.05,.09,.36,GOLDM(),x,t-.04,z,16);
  const jy=t+.32+.36;
  const J=add(new THREE.Mesh(new THREE.SphereGeometry(.36,48,32),new THREE.MeshStandardMaterial({map:jupiterTex,roughness:.7}))); J.position.set(x,jy,z);
  J.userData.moving=1;
  anims.push(t=>{ J.rotation.y=t*1.2; });   // 12-05 家長：木星要轉得看得出來（原本 .44 太慢）
  const orbit=add(new THREE.Mesh(new THREE.TorusGeometry(.54,.018,8,64),GOLDM())); orbit.position.set(x,jy,z); orbit.rotation.x=Math.PI/2-.35;
  for(const a of [0,2.1,4.2]) sphere(.04,'#fff3c4',x+Math.cos(a)*.54,jy+Math.sin(a)*.54*Math.sin(.35),z+Math.sin(a)*.54*Math.cos(.35),{emissive:0xffe08a,emissiveIntensity:.4});
  return jy+.4;
}

function H1(){
  for(let i=0;i<4;i++) for(const s of [-1,1]) rbox(.36,.05,.32,(i+(s>0?1:0))%2?'#f0eadc':'#e4dccc',s*.19,0,1.0+i*.34,.03);
  const top=stoneHall(0,-.45,2.2,1.4,1.15,{skip:.55});
  portico(1.2,.25,4,.95,{depth:.5});
  archDoor(.4,.72,'#3f8f86',null,0,.2,.255,0,STONE_TRIM);
  civicDome(0,-.45,top,.42,{drumH:.25,top:'finial'});
  flag(-1.35,1.25,2.0,'city');
  lamp(.75,1.35);
  tree(-1.8,-1.7,.85); tree(1.8,-1.75,.85,'#6fc463'); tree(1.75,.55,.7,'#5aaf50');
  bush(-1.6,.45,.8); bush(1.2,1.6,.8,'#ffd166');
  if (!addHallChristmasTree(ROOT, 1)) bush(-.9,1.75,.75);
}
function H2(){
  plaza('#f3ede1','#e8dfcf',10,3,-1.7,1.15);
  const top=stoneHall(0,-.5,2.7,1.5,1.35,{skip:.75});
  portico(1.7,.25,4,1.12,{depth:.58});
  archDoor(.44,.8,'#3f8f86',null,0,.2,.255,0,STONE_TRIM);
  civicDome(0,-.5,top,.6,{drumH:.35,top:'flag'});
  lamp(-1.1,1.3); lamp(1.1,1.3);
  if (!addHallChristmasTree(ROOT, 2)) bench(-1.2,1.95);
  bench(1.2,1.95);
  flag(-1.95,1.3,1.9,'city');
  bush(1.85,1.3,.8);
  tree(-1.9,-1.8,.85); tree(1.9,-1.8,.85,'#6fc463'); tree(1.95,.3,.7,'#5aaf50');
}
function H3(){
  plaza('#f3ede1','#e8dfcf',10,3,-1.7,1.15);
  const top=stoneHall(0,-.55,3.0,1.6,1.4,{skip:1.0});
  for(const s of [-1,1]){ stoneHall(s*1.8,-.45,.7,1.3,1.05,{sideWins:false,skip:9}); archWin(.22,.42,null,s*1.8,.5,.205,0,STONE_TRIM); }
  portico(2.1,.25,5,1.2,{depth:.62});
  archDoor(.48,.85,'#3f8f86',null,0,.2,.255,0,STONE_TRIM);
  civicDome(0,-.6,top,.75,{drumH:.45,ribs:8,top:'flag'});
  const P=[[-1.95,1.25],[-1.95,2.05],[1.95,1.25],[1.95,2.05]];
  P.forEach(([x,z],i)=>i%2?cyl(.025,.03,1.75,'#8c8aa0',x,0,z,10):flag(x,z,1.75,'city'));
  const H=1.7;
  if (!addHallChristmasTree(ROOT, 3)) {
    bench(-1.1,1.75);
  }
  bench(1.1,1.75);
  bush(-.5,1.95,.75,'#ffd166'); bush(.5,1.95,.75);
  tree(-1.9,-1.85,.8); tree(1.9,-1.85,.8,'#6fc463');
}
/* 草叢圍牆（市政廳 Lv4 起）：圓角綠色樹籬＋一顆顆葉團＋小花；只做橫向或縱向的直線 */
function hedge(x1,z1,x2,z2,{h=.34,t=.28,flower='#ffd166'}={}){
  const length=Math.hypot(x2-x1,z2-z1), n=Math.max(2,Math.ceil(length/(t*.67)));
  const colors=['#618e52','#557d47','#639754','#739e5f'];
  for(let i=0;i<=n;i++){
    const u=i/n, px=x1+(x2-x1)*u, pz=z1+(z2-z1)*u;
    const phase=i*2.39996+x1;
    const b=add(new THREE.Mesh(new THREE.IcosahedronGeometry(1,1),mat(colors[i%4],{flatShading:true,roughness:.94})));
    b.position.set(px+Math.sin(phase)*t*.14,h*.48+Math.cos(phase)*h*.10,pz+Math.sin(phase*.83)*t*.14);
    b.scale.set(t*(.55+(i%3)*.07),h*(.46+(i%4)*.04),t*(.56+(i%2)*.1));
    b.rotation.y=phase;
    if(flower&&i%4===1) sphere(.025,flower,px+.045,h*.85,pz+.055);
  }
}
/* 六角形樹籬：沿著六角格內縮的邊排，前面（+z）中間留大門（家長 11-13：底盤要貼合六角格） */
function hexHedge(Rh,gate,o={}){ const h=o.h||.34, t=o.t||.28;
  for(let i=0;i<6;i++){ const a1=i*Math.PI/3, a2=(i+1)*Math.PI/3, p1=[Rh*Math.cos(a1),Rh*Math.sin(a1)], p2=[Rh*Math.cos(a2),Rh*Math.sin(a2)];
    const segs=(i===1)?[[p1,[gate,p1[1]]],[[-gate,p1[1]],p2]]:[[p1,p2]];                // i=1 是前面那條邊（60°～120°）
    for(const [A,B] of segs) hedge(A[0],A[1],B[0],B[1],{h,t,flower:o.flower||null});
  }
}
function gatePost(x,z,tall=.55,gold=false){ rbox(.22,tall,.22,STONE_TRIM,x,0,z,.04); rbox(.28,.06,.28,'#ebe5d8',x,tall,z,.02); sphere(.07,gold?GOLDM():'#fff3c4',x,tall+.12,z,gold?{}:{emissive:0xffe08a,emissiveIntensity:.35}); }
function H4(){
  plaza('#f5f0e6','#e9e1d2',12,3,-2.04,1.15);
  const top=stoneHall(0,-.6,3.0,1.6,2.0,{floors:2,skip:1.05,gold:true});
  for(const s of [-1,1]){ stoneHall(s*1.8,-.5,.7,1.4,1.6,{floors:2,sideWins:false,skip:9,gold:true}); for(const wy of [.45,1.25]) archWin(.22,.36,null,s*1.8,wy,.205,0,STONE_TRIM); }
  portico(2.2,.2,6,1.75,{depth:.64,gold:true});
  archDoor(.5,.95,'#3f8f86',null,0,.2,.205,0,STONE_TRIM);
  civicDome(0,-.65,top,.78,{drumH:.5,ribs:12,colRing:true,goldRibs:true,top:'flag'});
  smallFountain(0,1.8,.42);
  lamp(1.0,1.35);
  if (addHallChristmasTree(ROOT, 4)) lamp(-1.60,2.67);
  else {
    lamp(-1.0,1.35);
    flowerBed(-1.49,.72,.6,.4);
  }
  flowerBed(1.49,.72,.6,.4);
  flag(-1.95,1.25,1.9,'city'); flag(1.95,1.25,1.9,'city');
  tree(-1.95,-1.9,.75); tree(1.95,-1.9,.75,'#6fc463');
  hexHedge(3.45,.95); const gz=3.45*Math.sin(Math.PI/3); gatePost(-.85,gz); gatePost(.85,gz);
}
// 雙層噴水池：大水池＋中層水盤＋頂層小水盤，水從上往下一層一層流
function grandFountain(x,z,r=.68){
  cyl(r,r+.03,.26,'#f3efe6',x,0,z,48);
  const rim=add(new THREE.Mesh(new THREE.TorusGeometry(r,.035,8,48),GOLDM())); rim.rotation.x=Math.PI/2; rim.position.set(x,.26,z);
  const wm=hallFountainWater();
  const w1=add(new THREE.Mesh(new THREE.CylinderGeometry(r-.04,r-.04,.01,48),wm)); w1.position.set(x,.262,z); w1.receiveShadow=false;
  cyl(.1,.14,.5,'#f8f5ee',x,.24,z,20);
  cyl(.42,.16,.14,'#f3efe6',x,.74,z,32);
  const rim2=add(new THREE.Mesh(new THREE.TorusGeometry(.42,.025,8,40),GOLDM())); rim2.rotation.x=Math.PI/2; rim2.position.set(x,.88,z);
  const w2=add(new THREE.Mesh(new THREE.CylinderGeometry(.39,.39,.01,32),wm)); w2.position.set(x,.882,z); w2.receiveShadow=false;
  cyl(.06,.09,.32,'#f8f5ee',x,.87,z,16);
  cyl(.2,.08,.08,'#f3efe6',x,1.19,z,24);
  const w3=add(new THREE.Mesh(new THREE.CylinderGeometry(.185,.185,.01,24),wm)); w3.position.set(x,1.272,z); w3.receiveShadow=false;
  sphere(.06,GOLDM(),x,1.33,z);
  const jets=(n,r0,y0,rm,ym,r1,y1,off)=>{ const cs=[]; for(let k=0;k<n;k++){ const a=k/n*Math.PI*2+off, c=Math.cos(a), sn=Math.sin(a);
    cs.push(new THREE.QuadraticBezierCurve3(new THREE.Vector3(x+c*r0,y0,z+sn*r0),new THREE.Vector3(x+c*rm,ym,z+sn*rm),new THREE.Vector3(x+c*r1,y1,z+sn*r1))); } return cs; };
  waterJets(jets(6,.04,1.38,.2,1.52,.3,.885,0), hallFountainJets); // 頂層往中層噴
  waterJets(jets(10,.42,.88,.52,.86,.58,.265,.3),{...hallFountainJets,per:22});  // 中層邊緣流到大水池
}
function lawn(x,z,w,d){                         // 市政廳前面的小草皮：石邊框＋草地＋矮樹籬
  rbox(w,.08,d,'#e5e0d6',x,0,z,.03);
  rbox(w-.1,.1,d-.1,new THREE.MeshStandardMaterial({map:grassTex,roughness:.95}),x,.02,z,.03);
  for(const [dx,dz] of [[-w/2+.2,-d/2+.18],[w/2-.2,-d/2+.18]]) bush(x+dx,z+dz,.6,'#ffd166');
  for(let i=0;i<Math.round(w/.18);i++) sphere(.035,['#ff8fa3','#c77dff','#ffffff'][i%3],x-w/2+.14+i*.18,.15,z+d/2-.12);
}
function H5(){
  // 地基加大到 5.2（其他等級 4.4），前面放得下雙層噴水池和草皮
  plaza('#f7f3ea','#ebe4d6',14,4,-2.38,1.0);
  const top=stoneHall(0,-.9,3.1,1.7,2.2,{floors:2,skip:1.1,gold:true});
  for(const s of [-1,1]){ const wt=stoneHall(s*1.8,-.8,.72,1.45,1.8,{floors:2,sideWins:false,skip:9,gold:true}); for(const wy of [.5,1.4]) archWin(.22,.4,null,s*1.8,wy,-.07,0,STONE_TRIM); flag(s*1.8,-.8,.9,'city',wt); }
  portico(2.3,-.05,6,1.95,{depth:.66,gold:true});
  archDoor(.56,1.05,'#c99a3a',null,0,.2,-.045,0,STONE_TRIM);
  civicDome(0,-.95,top,.8,{drumH:.55,ribs:12,colRing:true,goldRibs:true,top:'jupiter'});
  lawn(-1.75,.48,1.0,.72); lawn(1.75,.48,1.0,.72);
  const before=ROOT.children.length;grandFountain(0,1.72,.68);ROOT.children.slice(before).forEach(m=>m.userData.fountain=true);
  lamp(1.25,1.2);
  if (addHallChristmasTree(ROOT)) {
    lamp(-1.57,2.52);
  } else {
    lamp(-1.25,1.2);
    bench(-1.55,2.2,.35); bench(1.55,2.2,-.35);
  }
  flag(-2.35,1.2,2.0,'city'); flag(2.35,1.2,2.0,'city');
  tree(-2.2,-2.0,.8); tree(2.2,-2.0,.8,'#6fc463');
  const o={h:.42,t:.26,flower:'#ff8fa3'};
  hexHedge(3.45,1.95,o); { const gz=3.45*Math.sin(Math.PI/3); gatePost(-1.85,gz,.7,true); gatePost(1.85,gz,.7,true); }
}

;const {BoxGeometry}=THREE;

const _tempNormal = new Vector3();

function getUv( faceDirVector, normal, uvAxis, projectionAxis, radius, sideLength ) {

	const totArcLength = 2 * Math.PI * radius / 4;

	// length of the planes between the arcs on each axis
	const centerLength = Math.max( sideLength - 2 * radius, 0 );
	const halfArc = Math.PI / 4;

	// Get the vector projected onto the Y plane
	_tempNormal.copy( normal );
	_tempNormal[ projectionAxis ] = 0;
	_tempNormal.normalize();

	// total amount of UV space alloted to a single arc
	const arcUvRatio = 0.5 * totArcLength / ( totArcLength + centerLength );

	// the distance along one arc the point is at
	const arcAngleRatio = 1.0 - ( _tempNormal.angleTo( faceDirVector ) / halfArc );

	if ( Math.sign( _tempNormal[ uvAxis ] ) === 1 ) {

		return arcAngleRatio * arcUvRatio;

	} else {

		// total amount of UV space alloted to the plane between the arcs
		const lenUv = centerLength / ( totArcLength + centerLength );
		return lenUv + arcUvRatio + arcUvRatio * ( 1.0 - arcAngleRatio );

	}

}

class RoundedBoxGeometry extends BoxGeometry {

	constructor( width = 1, height = 1, depth = 1, segments = 2, radius = 0.1 ) {

		// ensure segments is odd so we have a plane connecting the rounded corners
		segments = segments * 2 + 1;

		// ensure radius isn't bigger than shortest side
		radius = Math.min( width / 2, height / 2, depth / 2, radius );

		super( 1, 1, 1, segments, segments, segments );

		// if we just have one segment we're the same as a regular box
		if ( segments === 1 ) return;

		const geometry2 = this.toNonIndexed();

		this.index = null;
		this.attributes.position = geometry2.attributes.position;
		this.attributes.normal = geometry2.attributes.normal;
		this.attributes.uv = geometry2.attributes.uv;

		//

		const position = new Vector3();
		const normal = new Vector3();

		const box = new Vector3( width, height, depth ).divideScalar( 2 ).subScalar( radius );

		const positions = this.attributes.position.array;
		const normals = this.attributes.normal.array;
		const uvs = this.attributes.uv.array;

		const faceTris = positions.length / 6;
		const faceDirVector = new Vector3();
		const halfSegmentSize = 0.5 / segments;

		for ( let i = 0, j = 0; i < positions.length; i += 3, j += 2 ) {

			position.fromArray( positions, i );
			normal.copy( position );
			normal.x -= Math.sign( normal.x ) * halfSegmentSize;
			normal.y -= Math.sign( normal.y ) * halfSegmentSize;
			normal.z -= Math.sign( normal.z ) * halfSegmentSize;
			normal.normalize();

			positions[ i + 0 ] = box.x * Math.sign( position.x ) + normal.x * radius;
			positions[ i + 1 ] = box.y * Math.sign( position.y ) + normal.y * radius;
			positions[ i + 2 ] = box.z * Math.sign( position.z ) + normal.z * radius;

			normals[ i + 0 ] = normal.x;
			normals[ i + 1 ] = normal.y;
			normals[ i + 2 ] = normal.z;

			const side = Math.floor( i / faceTris );

			switch ( side ) {

				case 0: // right

					// generate UVs along Z then Y
					faceDirVector.set( 1, 0, 0 );
					uvs[ j + 0 ] = getUv( faceDirVector, normal, 'z', 'y', radius, depth );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'z', radius, height );
					break;

				case 1: // left

					// generate UVs along Z then Y
					faceDirVector.set( - 1, 0, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'z', 'y', radius, depth );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'z', radius, height );
					break;

				case 2: // top

					// generate UVs along X then Z
					faceDirVector.set( 0, 1, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'z', radius, width );
					uvs[ j + 1 ] = getUv( faceDirVector, normal, 'z', 'x', radius, depth );
					break;

				case 3: // bottom

					// generate UVs along X then Z
					faceDirVector.set( 0, - 1, 0 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'z', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'z', 'x', radius, depth );
					break;

				case 4: // front

					// generate UVs along X then Y
					faceDirVector.set( 0, 0, 1 );
					uvs[ j + 0 ] = 1.0 - getUv( faceDirVector, normal, 'x', 'y', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'x', radius, height );
					break;

				case 5: // back

					// generate UVs along X then Y
					faceDirVector.set( 0, 0, - 1 );
					uvs[ j + 0 ] = getUv( faceDirVector, normal, 'x', 'y', radius, width );
					uvs[ j + 1 ] = 1.0 - getUv( faceDirVector, normal, 'y', 'x', radius, height );
					break;

			}

		}

	}

}

const addHallChristmasTree=()=>false,T=THREE,scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.05,90),renderer=map?{setPixelRatio(){},setSize(){},setClearColor(){},shadowMap:{},render(){}}:new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true}),ctrl=map?{target:new T.Vector3(),update(){}}:new OrbitControls(cam,cv)
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));ctrl.maxPolarAngle=1.51;ctrl.minDistance=1;ctrl.maxDistance=33
const opts=new URLSearchParams(location.search),lv=[1,2,3,4,5].includes(+opts.get('lv'))?+opts.get('lv'):5
let seed=85;const rnd=()=> (seed=seed*16807%2147483647)/2147483647,V=(...a)=>new Vector3(...a),gold='#e9b455',red='#cf4936',wood='#734634'
function rod(a,b,r,s,c=wood){let m=cyl(s,r,a.distanceTo(b),c,0,0,0,8);m.position.lerpVectors(a,b,.5);m.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return m}
let paper=new T.MeshStandardMaterial({color:0xd94c36,emissive:0xff521e,emissiveIntensity:.12}),lamps=[]
const milk=new T.MeshStandardMaterial({color:'#ffe1ae',emissive:0xffab54,emissiveIntensity:.1})
function lantern(x,y,z,s,c){
let obj=new T.Group();scene.add(obj);obj.position.set(x,y,z);obj.scale.setScalar(s);setRoot(obj)
sphere(.158,c,0,0,0).scale.y=1.12
for(let h of [-.17,.15])cyl(.083,.083,.029,gold,0,h,0)
for(let i=0;i<6;i++){let ring=add(new T.Mesh(new T.TorusGeometry(.159,.003,4,24),mat('#f69950')));ring.scale.y=1.12;ring.rotation.y=i*Math.PI/6;ring.position.set(0,0,0)}
sphere(.028,gold,0,-.2,0);cyl(.018,.032,.12,red,0,-.34,0);setRoot(scene)
}
function printFace(parent,w,h,x,y,z,paint){
let el=document.createElement('canvas');el.width=768;el.height=Math.round(768*h/w);let c=el.getContext('2d');paint(c,el.width,el.height)
let map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace
let f=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}));parent.add(f);f.position.set(x,y,z);return f}
const require=()=>THREE;
var Cast=(()=>{var Er=Object.create;var Eo=Object.defineProperty;var mr=Object.getOwnPropertyDescriptor;var Tr=Object.getOwnPropertyNames;var Rr=Object.getPrototypeOf,wr=Object.prototype.hasOwnProperty;var Xe=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,o)=>(typeof require<"u"?require:t)[o]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var yr=(e,t)=>{for(var o in t)Eo(e,o,{get:t[o],enumerable:!0})},es=(e,t,o,s)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of Tr(t))!wr.call(e,n)&&n!==o&&Eo(e,n,{get:()=>t[n],enumerable:!(s=mr(t,n))||s.enumerable});return e};var st=(e,t,o)=>(o=e!=null?Er(Rr(e)):{},es(t||!e||!e.__esModule?Eo(o,"default",{value:e,enumerable:!0}):o,e)),br=e=>es(Eo({},"__esModule",{value:!0}),e);var ra={};yr(ra,{GLTFLoader:()=>Vo,aimResidentHand:()=>Ho,dressSheep:()=>hr,makeAvery:()=>Qs,makeMayor:()=>Ds,spawnDoll:()=>ws});var Be=st(Xe("three"));var le=st(Xe("three"));var we=st(Xe("three"));var Bt=Xe("three"),oo=new Bt.Vector3;function yt(e,t,o,s,n,r){let a=2*Math.PI*n/4,c=Math.max(r-2*n,0),i=Math.PI/4;oo.copy(t),oo[s]=0,oo.normalize();let l=.5*a/(a+c),f=1-oo.angleTo(e)/i;return Math.sign(oo[o])===1?f*l:c/(a+c)+l+l*(1-f)}var Te=class extends Bt.BoxGeometry{constructor(t=1,o=1,s=1,n=2,r=.1){if(n=n*2+1,r=Math.min(t/2,o/2,s/2,r),super(1,1,1,n,n,n),n===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new Bt.Vector3,i=new Bt.Vector3,l=new Bt.Vector3(t,o,s).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,R=new Bt.Vector3,A=.5/n;for(let C=0,S=0;C<f.length;C+=3,S+=2)switch(c.fromArray(f,C),i.copy(c),i.x-=Math.sign(i.x)*A,i.y-=Math.sign(i.y)*A,i.z-=Math.sign(i.z)*A,i.normalize(),f[C+0]=l.x*Math.sign(c.x)+i.x*r,f[C+1]=l.y*Math.sign(c.y)+i.y*r,f[C+2]=l.z*Math.sign(c.z)+i.z*r,u[C+0]=i.x,u[C+1]=i.y,u[C+2]=i.z,Math.floor(C/m)){case 0:R.set(1,0,0),d[S+0]=yt(R,i,"z","y",r,s),d[S+1]=1-yt(R,i,"y","z",r,o);break;case 1:R.set(-1,0,0),d[S+0]=1-yt(R,i,"z","y",r,s),d[S+1]=1-yt(R,i,"y","z",r,o);break;case 2:R.set(0,1,0),d[S+0]=1-yt(R,i,"x","z",r,t),d[S+1]=yt(R,i,"z","x",r,s);break;case 3:R.set(0,-1,0),d[S+0]=1-yt(R,i,"x","z",r,t),d[S+1]=1-yt(R,i,"z","x",r,s);break;case 4:R.set(0,0,1),d[S+0]=1-yt(R,i,"x","y",r,t),d[S+1]=1-yt(R,i,"y","x",r,o);break;case 5:R.set(0,0,-1),d[S+0]=yt(R,i,"x","y",r,t),d[S+1]=1-yt(R,i,"y","x",r,o);break}}};var Mr=null;var ts={};function Gt(e,t={}){let o=e+JSON.stringify(t);return ts[o]||(ts[o]=new we.MeshStandardMaterial({color:e,roughness:.78,metalness:0,...t}))}function Nt(e,t){return e.castShadow=!0,e.receiveShadow=!0,(t||Mr).add(e),e}function qo(e,t=256){let o=document.createElement("canvas");o.width=o.height=t,e(o.getContext("2d"),t);let s=new we.CanvasTexture(o);return s.colorSpace=we.SRGBColorSpace,s.wrapS=s.wrapT=we.RepeatWrapping,s.anisotropy=4,s}var la=qo((e,t)=>{e.fillStyle="#e9d6c4",e.fillRect(0,0,t,t);let o=t/8,s=t/4;for(let n=0;n<8;n++)for(let r=-1;r<5;r++){let a=r*s+(n%2?s/2:0),c=(n*7+r*13)%5;e.fillStyle=["#d9785e","#d26f56","#de8266","#cf6b52","#d97b60"][(c+5)%5],e.beginPath(),e.roundRect(a+2,n*o+2,s-4,o-4,3),e.fill()}});function Hr(e,t){return qo((o,s)=>{o.fillStyle=e,o.fillRect(0,0,s,s),o.strokeStyle=t,o.lineWidth=2;let n=s/4,r=s/2;for(let a=0;a<4;a++){o.beginPath(),o.moveTo(0,a*n),o.lineTo(s,a*n),o.stroke();for(let c=0;c<3;c++){let i=c*r+(a%2?r/2:0);o.beginPath(),o.moveTo(i,a*n),o.lineTo(i,a*n+n),o.stroke()}}})}var ua=Hr("#f1e2c4","rgba(170,140,100,.35)"),fa=qo((e,t)=>{let s=t/4;for(let n=0;n<4;n++)for(let r=0;r<4;r++)e.fillStyle=(n+r)%2?"#8fd06a":"#9ad874",e.fillRect(n*s,r*s,s,s);for(let n=0;n<260;n++)e.fillStyle=n%3?"rgba(70,140,50,.18)":"rgba(255,255,255,.18)",e.fillRect(n*97%t,n*61%t,2,3)});var gr="#a8dcf0";var ha=Gt(gr,{roughness:.15,metalness:.1,emissive:1919580,emissiveIntensity:.15});var xr="#7cc8f0";function Sr(e,t,o,s){e.save(),e.beginPath(),e.arc(t,o,s,0,Math.PI*2),e.clip();let n=[["#f4e4c4",0],["#d9a36a",.16],["#f0d6ab",.27],["#c98a55",.38],["#f6e8cc",.5],["#d39a62",.62],["#ecd0a3",.72],["#c7884f",.82],["#f1dcb5",.9]];n.forEach(([a,c],i)=>{let l=o-s+c*2*s,f=o-s+(n[i+1]||[0,1])[1]*2*s;e.fillStyle=a,e.beginPath(),e.moveTo(t-s,l);for(let u=0;u<=2*s;u+=8)e.lineTo(t-s+u,l+Math.sin(u*.05+i)*3);e.lineTo(t+s,f+4),e.lineTo(t-s,f+4),e.closePath(),e.fill()}),e.fillStyle="#c4573d",e.beginPath(),e.ellipse(t+s*.32,o+s*.3,s*.22,s*.12,-.08,0,Math.PI*2),e.fill(),e.fillStyle="#e48a6c",e.beginPath(),e.ellipse(t+s*.3,o+s*.29,s*.12,s*.06,-.08,0,Math.PI*2),e.fill();let r=e.createRadialGradient(t-s*.4,o-s*.45,s*.1,t,o,s*1.05);r.addColorStop(0,"rgba(255,255,255,.35)"),r.addColorStop(.6,"rgba(255,255,255,0)"),r.addColorStop(1,"rgba(90,50,30,.35)"),e.fillStyle=r,e.fillRect(t-s,o-s,2*s,2*s),e.restore(),e.beginPath(),e.arc(t,o,s,0,Math.PI*2),e.lineWidth=10,e.strokeStyle="#ffffff",e.stroke()}var vr=(()=>{let e=document.createElement("canvas");e.width=550,e.height=340;let t=e.getContext("2d");t.fillStyle=xr,t.fillRect(0,0,550,340),t.strokeStyle="#ffffff",t.lineWidth=14,t.strokeRect(7,7,536,326),Sr(t,275,170,112);let o=new we.CanvasTexture(e);return o.colorSpace=we.SRGBColorSpace,o.anisotropy=4,o})(),pa=(()=>{let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),o=[["#f4e4c4",0],["#d9a36a",.14],["#f0d6ab",.26],["#c98a55",.37],["#f6e8cc",.48],["#d39a62",.6],["#ecd0a3",.71],["#c7884f",.81],["#f1dcb5",.9]];o.forEach(([n,r],a)=>{let c=r*256,i=(o[a+1]||[0,1])[1]*256;t.fillStyle=n,t.beginPath(),t.moveTo(0,c);for(let l=0;l<=512;l+=8)t.lineTo(l,c+Math.sin(l*.04+a*1.7)*3);t.lineTo(512,i+4),t.lineTo(0,i+4),t.closePath(),t.fill()}),t.fillStyle="#c4573d",t.beginPath(),t.ellipse(330,168,34,16,0,0,Math.PI*2),t.fill(),t.fillStyle="#e48a6c",t.beginPath(),t.ellipse(328,167,18,8,0,0,Math.PI*2),t.fill();let s=new we.CanvasTexture(e);return s.colorSpace=we.SRGBColorSpace,s.anisotropy=4,s})();var da=new we.MeshStandardMaterial({map:vr,side:we.DoubleSide,roughness:.8});var Xo={dino:"#e98561",aquarium:"#509fb4",zoo:"#e7ad58"},ss={dino:[.051,-.118],aquarium:[-.029,-.119],zoo:[.038,-.121]};function Xt(e,t,o,s,n,r,a,c,i){let l=Nt(new le.Mesh(new le.SphereGeometry(1,12,8),Gt(t,i)),e);return l.position.set(o,s,n),l.scale.set(r,a,c),l}var Ko=.38,Wo=.49,rs=-.19,as=-.16,Ct={roughness:.3,metalness:.13},os,jo,ns;function is(e,[t,o,s,n]){let r=new le.ExtrudeGeometry(e,{curveSegments:8,depth:.037,bevelEnabled:!0,bevelSegments:3,bevelSize:.012,bevelThickness:.025,steps:1});r.translate(0,0,-.0185);let a=r.getAttribute("position"),c=r.getAttribute("uv");for(let i=0;i<a.count;i++)c.setXY(i,(a.getX(i)-t)/s,(a.getY(i)-o)/n);return r}function Pt(e,t,o){e.fillStyle=t,e.beginPath(),o(e),e.closePath(),e.fill()}function Yt(e,t,o,s,n,r){Pt(e,t,a=>a.ellipse(o,s,n,r,0,0,Math.PI*2))}function Ar([e,t,o,s],n,r){let a=document.createElement("canvas");a.width=384,a.height=320;let c=a.getContext("2d");c.fillStyle=n,c.fillRect(0,0,a.width,a.height),c.translate(-e*a.width/o,a.height+t*a.height/s),c.scale(a.width/o,-a.height/s),r(c);let i=new le.CanvasTexture(a);return i.colorSpace=le.SRGBColorSpace,new le.MeshStandardMaterial({map:i,...Ct})}function cs(e,t,o,s){return[is(e,t),Ar(t,o,s)]}var Gr={};function Cr(){let e=new le.Shape;return e.moveTo(-.218,.045),e.bezierCurveTo(-.164,.025,-.131,.053,-.084,.065),e.quadraticCurveTo(-.028,.093,.014,.076),e.quadraticCurveTo(.039,.093,.054,.126),e.quadraticCurveTo(.078,.159,.129,.151),e.quadraticCurveTo(.145,.151,.151,.141),e.bezierCurveTo(.192,.143,.219,.137,.22,.107),e.quadraticCurveTo(.226,.082,.206,.074),e.quadraticCurveTo(.221,.064,.202,.052),e.quadraticCurveTo(.168,.033,.123,.044),e.quadraticCurveTo(.1,.045,.093,.013),e.lineTo(.128,-.007),e.quadraticCurveTo(.145,-.026,.119,-.026),e.lineTo(.07,-.015),e.quadraticCurveTo(.062,-.039,.041,-.05),e.lineTo(.059,-.088),e.quadraticCurveTo(.091,-.095,.083,-.109),e.quadraticCurveTo(.066,-.126,.034,-.114),e.lineTo(.009,-.089),e.lineTo(-.005,-.062),e.lineTo(-.037,-.087),e.quadraticCurveTo(-.016,-.098,-.025,-.109),e.quadraticCurveTo(-.046,-.123,-.076,-.108),e.quadraticCurveTo(-.088,-.1,-.079,-.082),e.lineTo(-.061,-.035),e.quadraticCurveTo(-.089,-.021,-.093,.002),e.quadraticCurveTo(-.151,-.009,-.219,.028),e.quadraticCurveTo(-.233,.037,-.218,.045),cs(e,[-.25,-.145,.5,.33],Xo.dino,t=>{Pt(t,"#ffbc7e",o=>{o.moveTo(-.081,.008),o.bezierCurveTo(-.032,-.016,.064,.001,.107,.051),o.bezierCurveTo(.128,.038,.147,.036,.169,.038),o.bezierCurveTo(.125,.03,.097,.023,.083,-.008),o.bezierCurveTo(.057,-.056,-.01,-.071,-.062,-.037)});for(let[o,s,n]of[[-.146,.033,.01],[-.11,.044,.012],[-.072,.06,.015],[-.036,.072,.018],[.001,.07,.016]])Pt(t,"#ab4e40",r=>{r.moveTo(o-n,s+.012),r.quadraticCurveTo(o,s-.031,o+n,s+.01),r.quadraticCurveTo(o,s+.02,o-n,s+.012)});Pt(t,"#663841",o=>{o.moveTo(.208,.088),o.quadraticCurveTo(.16,.079,.128,.064),o.quadraticCurveTo(.164,.042,.207,.069),o.quadraticCurveTo(.212,.076,.208,.088)});for(let[o,s]of[[.158,.072],[.175,.077],[.192,.081]])Pt(t,"#fff0c6",n=>{n.moveTo(o-.007,s),n.lineTo(o+.006,s+.004),n.lineTo(o+.003,s-.01)});Yt(t,"#fff0c6",.133,.109,.017,.015),Yt(t,"#452f36",.138,.109,.01,.011),Yt(t,"#fff6e3",.141,.113,.003,.003),Yt(t,"#8e4540",.197,.109,.006,.004),Pt(t,"#bc5542",o=>{o.moveTo(.021,-.004),o.quadraticCurveTo(.034,-.023,.062,-.016),o.quadraticCurveTo(.074,-.025,.062,-.03),o.quadraticCurveTo(.031,-.034,.021,-.004)})})}function Pr(){let e=new le.Shape;return e.moveTo(.215,.045),e.bezierCurveTo(.221,.005,.184,-.03,.132,-.053),e.quadraticCurveTo(.095,-.068,.056,-.064),e.quadraticCurveTo(.02,-.102,-.02,-.112),e.quadraticCurveTo(-.055,-.121,-.048,-.101),e.quadraticCurveTo(-.047,-.081,-.017,-.057),e.bezierCurveTo(-.079,-.048,-.134,-.02,-.16,.017),e.quadraticCurveTo(-.205,.019,-.229,.049),e.quadraticCurveTo(-.235,.062,-.214,.059),e.quadraticCurveTo(-.176,.054,-.159,.059),e.quadraticCurveTo(-.155,.082,-.117,.105),e.quadraticCurveTo(-.096,.116,-.104,.096),e.quadraticCurveTo(-.106,.064,-.129,.038),e.bezierCurveTo(-.081,.005,-.044,.021,-.018,.044),e.quadraticCurveTo(-.012,.061,-.026,.076),e.quadraticCurveTo(-.012,.085,.013,.063),e.bezierCurveTo(.08,.098,.208,.104,.215,.045),cs(e,[-.25,-.15,.5,.29],Xo.aquarium,t=>{Pt(t,"#bde7df",o=>{o.moveTo(-.183,.023),o.bezierCurveTo(-.11,-.022,.012,-.041,.089,-.036),o.quadraticCurveTo(.17,-.033,.217,.024),o.lineTo(.231,-.134),o.lineTo(-.183,-.135)}),Pt(t,"#277184",o=>{o.moveTo(.085,-.03),o.quadraticCurveTo(.054,-.086,-.027,-.112),o.quadraticCurveTo(-.067,-.125,-.041,-.089),o.quadraticCurveTo(-.017,-.049,.044,-.025),o.quadraticCurveTo(.066,-.017,.085,-.03)}),Pt(t,"#7ac8d4",o=>{o.moveTo(.015,.04),o.quadraticCurveTo(.095,.093,.174,.058),o.quadraticCurveTo(.194,.048,.185,.042),o.quadraticCurveTo(.1,.068,.015,.04)}),t.strokeStyle="#286778",t.lineWidth=.004,t.lineCap="round",t.beginPath(),t.moveTo(.202,.016),t.quadraticCurveTo(.158,-.019,.105,-.007),t.stroke(),Yt(t,"#224d5e",.126,.024,.01,.012),Yt(t,"#ecf9ec",.13,.028,.003,.004)})}function Ir(){let e=new le.Shape;return e.moveTo(-.151,.027),e.quadraticCurveTo(-.17,.073,-.126,.088),e.bezierCurveTo(-.086,.106,-.043,.077,-.004,.087),e.bezierCurveTo(.028,.098,.039,.176,.052,.227),e.quadraticCurveTo(.057,.246,.071,.253),e.quadraticCurveTo(.054,.291,.087,.278),e.quadraticCurveTo(.099,.273,.104,.26),e.quadraticCurveTo(.139,.27,.144,.249),e.quadraticCurveTo(.169,.251,.174,.23),e.quadraticCurveTo(.179,.206,.145,.202),e.quadraticCurveTo(.127,.196,.106,.207),e.bezierCurveTo(.096,.161,.074,.079,.062,.034),e.quadraticCurveTo(.057,.009,.054,-.017),e.lineTo(.058,-.108),e.quadraticCurveTo(.039,-.125,.018,-.112),e.lineTo(.005,-.025),e.quadraticCurveTo(-.035,-.039,-.078,-.027),e.lineTo(-.097,-.111),e.quadraticCurveTo(-.116,-.125,-.135,-.11),e.lineTo(-.125,-.018),e.quadraticCurveTo(-.146,-.006,-.151,.027),is(e,[rs,as,Ko,Wo])}function kr(){let e=document.createElement("canvas");e.width=256,e.height=320;let t=e.getContext("2d");t.fillStyle="#ffc65e",t.fillRect(0,0,256,320),t.save(),t.translate(-rs*256/Ko,320+as*320/Wo),t.scale(256/Ko,-320/Wo),t.fillStyle="#a75d38";for(let[n,[r,a,c,i]]of[[-.119,.053,.023,.019],[-.067,.064,.021,.017],[-.022,.053,.019,.015],[-.09,.022,.025,.017],[-.043,.015,.018,.019],[.006,.012,.019,.016],[.035,.059,.015,.019],[.05,.099,.015,.018],[.065,.131,.014,.017],[.074,.172,.015,.019],[.083,.2,.012,.012],[-.113,-.054,.01,.017],[.03,-.054,.011,.017],[-.125,.014,.015,.013]].entries()){let l=Array.from({length:6},(f,u)=>{let d=(u+n*.13)*Math.PI/3,m=.82+.16*Math.sin(u*4.21+n*1.3);return[r+c*Math.cos(d)*m,a+i*Math.sin(d)*m]});t.beginPath();for(let f=0;f<l.length;f++){let[u,d]=l[f],[m,R]=l[(f+1)%l.length];if(f===0){let A=l.at(-1);t.moveTo((u+A[0])/2,(d+A[1])/2)}t.quadraticCurveTo(u,d,(u+m)/2,(d+R)/2)}t.fill()}let o=(n,r,a,c,i)=>{t.fillStyle=n,t.beginPath(),t.ellipse(r,a,c,i,0,0,Math.PI*2),t.fill()};o("#ffe3a4",.154,.223,.023,.014),o("#52372d",.12,.244,.008,.009),o("#fff6d7",.122,.247,.0027,.003),o("#a05f43",.165,.225,.0037,.0028),t.restore();let s=new le.CanvasTexture(e);return s.colorSpace=le.SRGBColorSpace,new le.MeshStandardMaterial({map:s,...Ct})}function Br(e){os??=Ir(),jo??=kr(),Nt(new le.Mesh(os,[jo,jo]),e);let t="#e9a84b",o="#9b5c3a";for(let[n,r,a]of[[-.069,-.057,-.07],[-.011,-.057,.11]]){let c=Xt(e,t,n,r,-.036,.016,.06,.019,Ct);c.rotation.z=a,Xt(e,o,n,-.111,-.036,.019,.014,.02,Ct)}for(let n of[-.117,.038])Xt(e,o,n,-.109,.002,.02,.014,.026,Ct);for(let[n,r,a]of[[.108,.271,.02],[.13,.267,-.021]])Xt(e,t,n,r+.012,a,.009,.024,.01,Ct),Xt(e,o,n,r+.031,a,.01,.01,.011,Ct);let s=new le.CatmullRomCurve3([new le.Vector3(-.137,.052,0),new le.Vector3(-.166,.034,0),new le.Vector3(-.177,-.004,0)]);Nt(new le.Mesh(new le.TubeGeometry(s,7,.007,5,!1),Gt(t,Ct)),e),Xt(e,o,-.177,-.004,0,.011,.016,.01,Ct)}function Nr(e,t){ns??=new le.TubeGeometry(new le.CatmullRomCurve3([new le.Vector3(0,0,0),new le.Vector3(.022,.25,.012),new le.Vector3(-.017,.57,-.014),new le.Vector3(.009,.84,.008),new le.Vector3(0,1,0)]),11,.0033,5,!1);let o=new le.Mesh(ns,Gt("#f3e6c8",{roughness:.88}));return o.scale.set(t,e,t),o}function Lr(e){let t=new le.Group;if(e==="zoo")Br(t);else{let[r,a]=Gr[e]??=e==="aquarium"?Pr():Cr();Nt(new le.Mesh(r,[a,a]),t)}let o=Nt(new le.Mesh(new le.ConeGeometry(.015,.026,6),Gt(Xo[e])),t),[s,n]=ss[e];return o.position.set(s,n,0),t.traverse(r=>{r.castShadow=!1,r.receiveShadow=!1,r.userData.noRay=!0}),t}function mo(e,t=1){let o=new le.Group,[s,n]=ss[e],r=Nr(.57+n-.013,.83);o.add(r),r.castShadow=!1;let a=Lr(e);return a.position.set(-s,.57,0),o.add(a),o.position.z=.025,o.scale.setScalar(t),o}function ls(e){let t=new le.Group,o=Nt(new le.Mesh(new le.TorusGeometry(e,.018,7,22,Math.PI*.91),Gt("#aa785b")),t);o.rotation.z=.045*Math.PI,o.position.z=.018;let s=Gt("#8a6043"),n=Gt("#ad825c");for(let r of[-1,1]){let a=(i,l,f)=>new le.Vector3(r*i*e,l*e,f*e),c=(i,l,f)=>{let u=new le.CatmullRomCurve3(i.map(d=>a(...d)));Nt(new le.Mesh(new le.TubeGeometry(u,7,l*e,5,!1),f),t)};c([[.47,.88,.07],[.7,1.17,.01],[.86,1.48,-.13],[.88,1.79,-.17]],.087,s),c([[.72,1.23,.01],[1.03,1.3,-.07],[1.16,1.51,-.12]],.064,n),c([[.83,1.43,-.08],[.6,1.53,-.13],[.56,1.73,-.17]],.058,n)}return t.traverse(r=>{r.castShadow=!1,r.receiveShadow=!1}),t}var xt=st(Xe("three"));function us(e,t,o){let s=new xt.Group;s.name="\u98FC\u80B2\u54E1\u5DE5\u4F5C\u5E3D",s.scale.setScalar(t/.15),e.add(s);function n(c,i){let l=new xt.Mesh(c,o(i));return l.castShadow=!0,s.add(l),l}let r=[[0,.093],[.138,.093],[.158,.073],[.181,.045],[.189,.048],[.19,.053],[.172,.078],[.147,.106],[.141,.143],[.126,.177],[.12,.182],[.092,.185],[0,.185]],a=n(new xt.LatheGeometry(r.map(c=>new xt.Vector2(...c)),48),"#825537");a.scale.z=.98;for(let[c,i]of[[.166,.085],[.179,.069]]){let l=n(new xt.TorusGeometry(c,.00135,5,48),"#a07453");l.rotation.x=-Math.PI/2,l.position.y=i,l.scale.y=.98}return s}var h=st(Xe("three"));var St=()=>"cny";var lt=Xe("three");function hs(e,t=!1){let o=e[0].index!==null,s=new Set(Object.keys(e[0].attributes)),n=new Set(Object.keys(e[0].morphAttributes)),r={},a={},c=e[0].morphTargetsRelative,i=new lt.BufferGeometry,l=0;for(let f=0;f<e.length;++f){let u=e[f],d=0;if(o!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(c!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m])}if(t){let m;if(o)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;i.addGroup(l,m,f),l+=m}}if(o){let f=0,u=[];for(let d=0;d<e.length;++d){let m=e[d].index;for(let R=0;R<m.count;++R)u.push(m.getX(R)+f);f+=e[d].attributes.position.count}i.setIndex(u)}for(let f in r){let u=fs(r[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;i.setAttribute(f,u)}for(let f in a){let u=a[f][0].length;if(u===0)break;i.morphAttributes=i.morphAttributes||{},i.morphAttributes[f]=[];for(let d=0;d<u;++d){let m=[];for(let A=0;A<a[f].length;++A)m.push(a[f][A][d]);let R=fs(m);if(!R)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;i.morphAttributes[f].push(R)}}return i}function fs(e){let t,o,s,n=-1,r=0;for(let l=0;l<e.length;++l){let f=e[l];if(f.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=f.itemSize),o!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(s===void 0&&(s=f.normalized),s!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=f.gpuType),n!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.array.length}let a=new t(r),c=0;for(let l=0;l<e.length;++l)a.set(e[l].array,c),c+=e[l].array.length;let i=new lt.BufferAttribute(a,o,s);return n!==void 0&&(i.gpuType=n),i}function Yo(e,t){if(t===lt.TrianglesDrawMode)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),e;if(t===lt.TriangleFanDrawMode||t===lt.TriangleStripDrawMode){let o=e.getIndex();if(o===null){let a=[],c=e.getAttribute("position");if(c!==void 0){for(let i=0;i<c.count;i++)a.push(i);e.setIndex(a),o=e.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),e}let s=o.count-2,n=[];if(t===lt.TriangleFanDrawMode)for(let a=1;a<=s;a++)n.push(o.getX(0)),n.push(o.getX(a)),n.push(o.getX(a+1));else for(let a=0;a<s;a++)a%2===0?(n.push(o.getX(a)),n.push(o.getX(a+1)),n.push(o.getX(a+2))):(n.push(o.getX(a+2)),n.push(o.getX(a+1)),n.push(o.getX(a)));n.length/3!==s&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=e.clone();return r.setIndex(n),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),e}var T=(e,t={})=>new h.MeshStandardMaterial({color:e,roughness:.8,metalness:0,...t});function p(e,t,o,s=[0,0,0],n=[0,0,0],r=[1,1,1]){let a=new h.Mesh(t,o);return a.position.set(...s),a.rotation.set(...n),a.scale.set(...r),a.castShadow=!0,a.receiveShadow=!0,e.add(a),a}var To={skin:["#f2c4a2","#e8b48e","#d9a27c"],hair:["#2a2329","#5b3a2a","#8a5a36"],top:["#e5544b","#f2a33a","#4fae6a","#3f86d6","#9a6fd1","#f07aa6","#2fb3a8"],bottom:["#3a4a7a","#6b5444","#2f3a4a","#c9b38f"]},Ro=e=>e[Math.floor(Math.random()*e.length)],wo=(e,t=.55)=>T(e,{roughness:t}),zr=new h.MeshBasicMaterial({color:"#77382e",side:h.DoubleSide}),yo=T("#22202a",{roughness:.3}),Dr=T("#f7a0a0",{transparent:!0,opacity:.35}),_r=T("#b5533f"),Vr=wo("#3b3036",.5),no=(e,t=18)=>new h.LatheGeometry(e.map(([o,s])=>new h.Vector2(o,s)),t),ps=(e,t,o)=>{let s=Math.min(1,Math.max(0,(o-e)/(t-e)));return s*s*(3-2*s)};function ut(e,t,{front:o=.32,side:s=-.62,faceW:n=1.25,puff:r=1.08,ear:a=0,ys:c=1.1,tilt:i=0}={}){let l=e*r,f=48,u=12,d=[],m=[];for(let C=0;C<=f;C++){let S=-Math.PI+2*Math.PI*C/f,k=1-ps(n-.35,n+.35,Math.abs(S)),P=k*(o+.12*Math.cos(S*1.8)+i*Math.sin(S))+(1-k)*(s+a*Math.exp(-Math.pow((Math.abs(S)-1.57)/.28,2)));for(let B=0;B<=u;B++){let U=Math.PI/2+(P-Math.PI/2)*B/u,K=B/u,ne,se,J;if(U>=0){let N=l*(1+.02*K);ne=Math.sin(S)*N*Math.cos(U),se=N*Math.sin(U),J=Math.cos(S)*N*Math.cos(U)}else{let N=l*(1+.02*K)-.012*ps(-.45,-.62,U);ne=Math.sin(S)*N,se=l*Math.sin(U)*c,J=Math.cos(S)*N}d.push(ne,se,J)}}for(let C=0;C<f;C++)for(let S=0;S<u;S++){let k=C*(u+1)+S,P=k+u+1;m.push(k,P,k+1,P,P+1,k+1)}let R=new h.BufferGeometry;R.setAttribute("position",new h.Float32BufferAttribute(d,3)),R.setIndex(m),R.computeVertexNormals();let A=new h.Mesh(R,t);return A.castShadow=!0,A}function Or(e){let t={\u963F\u59E8:{top:"#e5544b",bottom:"#3a4a7a",hair:"#2a2329",skin:"#f2c4a2"},\u53D4\u53D4:{top:"#4fae6a",bottom:"#6b5444",hair:"#2a2329",skin:"#f2c4a2"},\u5C0F\u5B69:{top:"#f2a33a",bottom:"#3f86d6",hair:"#5b3a2a",skin:"#f2c4a2"},\u5C0F\u5973\u5B69:{top:"#f7c6d9",bottom:"#e8619a",hair:"#2a2329",skin:"#f2c4a2"},\u5976\u5976:{top:"#b07aa1",bottom:"#4d4a5c",hair:"#e9e7e2",skin:"#f2c4a2"},\u723A\u723A:{top:"#7f97b3",bottom:"#5d5a55",hair:"#e9e7e2",skin:"#f2c4a2"}}[e],o=wo(t.skin),s=T(t.hair,{roughness:.5,side:h.DoubleSide}),n=wo(t.top),r=wo(t.bottom),a=e==="\u53D4\u53D4"||e==="\u723A\u723A",c=e==="\u5C0F\u5B69"||e==="\u5C0F\u5973\u5B69",i=e==="\u723A\u723A"||e==="\u5976\u5976",l=a?1.12:1,f=a?1.1:1,u=l,d=new h.Group;c&&d.scale.setScalar(.72);let m=a||e==="\u5C0F\u5B69",R=m?.13:.085,A=new h.Group;A.position.y=R,d.add(A);let C=new h.Group;A.add(C),a?p(C,no([[0,.1],[.112*u,.1],[.126*u,.11],[.13*u,.125],[.13*u,.16*f],[0,.16*f]]),r):m?p(C,no([[0,.035],[.09*u,.035],[.122*u,.05],[.136*u,.09],[.14*u,.13*f],[.135*u,.16*f],[0,.16*f]]),r):p(C,no([[0,0],[.1*u,0],[.128*u,.012],[.14*u,.04],[.142*u,.13*f],[.135*u,.16*f],[0,.16*f]]),r).userData.skirt=1;let S=!m&&!c?p(C,no([[0,.1],[.112*u,.1],[.126*u,.11],[.13*u,.125],[.13*u,.16*f],[0,.16*f]]),r):null;S&&(S.visible=!1),p(C,no([[0,.155*f],[.136*u,.155*f],[.13*u,.24*f],[.11*u,.3*f],[.08*u,.335*f],[.05,.35*f],[0,.35*f]]),n),p(C,new h.TorusGeometry(.137*u,.009,4,20),n,[0,.158*f,0],[Math.PI/2,0,0]),a&&p(C,new h.TorusGeometry(.056,.01,4,12),n,[0,.345*f,0],[Math.PI/2,0,0]),p(C,new h.CylinderGeometry(.04,.045,.04,8),o,[0,.36*f,0]);let k=[],P=c?.17:.15,B=new h.Group;B.position.set(0,.35*f+P*.97,0),C.add(B),p(B,new h.SphereGeometry(P,20,14),o);let U=(O,ie,Z=P)=>new h.Vector3(Math.sin(O)*Math.cos(ie),Math.sin(ie),Math.cos(O)*Math.cos(ie)).multiplyScalar(Z),K=(O,ie,Z,Ce=P)=>{let ve=U(ie,Z,Ce);return O.position.copy(ve),O.quaternion.setFromUnitVectors(new h.Vector3(0,0,1),ve.clone().normalize()),B.add(O),O},ne=[],se=[],J=[],N=P/.15;for(let O of[-1,1]){let ie=new h.Mesh(new h.SphereGeometry(1,8,6),yo);ie.scale.set(.016*N,.021*N,.01),K(ie,O*.33,c?-.1:-.05,P*.995),ne.push(ie);let Z=new h.Mesh(new h.SphereGeometry(1,8,6),Dr);Z.scale.set(.03*N,.018*N,.005),K(Z,O*.58,-.26,P*.994),se.push(Z);let Ce=new h.QuadraticBezierCurve3(new h.Vector3(-.017*N,0,0),new h.Vector3(0,.027*N,.002),new h.Vector3(.017*N,0,0)),ve=new h.Mesh(new h.TubeGeometry(Ce,8,.0038*N,4,!1),yo);if(K(ve,O*.33,c?-.1:-.05,P*1.015),ve.visible=!1,ve.userData.keep=ve.userData.noMerge=1,J.push(ve),a){let qe=new h.Mesh(new h.CapsuleGeometry(.007,.03,4,8),i?s:yo);qe.rotation.z=Math.PI/2;let Ke=new h.Group;Ke.add(qe),K(Ke,O*.33,.15,P*.997)}a&&p(B,new h.SphereGeometry(1,8,6),o,[O*P*.99,-.02,0],[0,0,0],[.018,.03,.024])}let oe=Math.PI*.6,E=new h.Mesh(new h.TorusGeometry(.03*N,.0048*N,4,10,oe),_r);E.rotation.z=Math.PI+(Math.PI-oe)/2,E.userData.noMerge=1;let y=new h.Group;y.add(E),K(y,0,c?-.36:-.3,P*.993);let M=new h.Shape;M.moveTo(-.029*N,.002*N),M.quadraticCurveTo(0,-.008*N,.029*N,.002*N),M.quadraticCurveTo(.024*N,-.033*N,0,-.033*N),M.quadraticCurveTo(-.024*N,-.033*N,-.029*N,.002*N);let H=new h.Mesh(new h.ShapeGeometry(M,8),zr);K(H,0,c?-.43:-.37,P*1.012),H.visible=!1,H.userData.keep=H.userData.noMerge=1;let b=[],I=O=>(B.add(O),b.push(O),O);if(e==="\u963F\u59E8"&&I(ut(P,s)),a&&I(ut(P,s,{front:.5,side:-.42,faceW:1.3,puff:1.06,ear:.45})),c){I(ut(P,s,{front:.42,side:-.2,faceW:1.35,puff:1.07}));for(let O of[-1,1]){let ie=new h.Mesh(new h.SphereGeometry(.05,8,6),s);ie.position.set(O*.12,.12,-.03),B.add(ie),k.push(ie),b.push(ie)}}if(e==="\u5C0F\u5973\u5B69"&&(I(ut(P,s,{front:.42,side:-.55,faceW:1.3,puff:1.07})),I(p(B,new h.SphereGeometry(1,8,6),T("#f06292",{roughness:.4}),[P*.62,P*.62,P*.48],[0,0,.5],[.03,.016,.012]))),e==="\u5976\u5976"){I(ut(P,s,{front:.5,side:-.3,faceW:1.3,puff:1.05,ear:.4}));let O=p(B,new h.SphereGeometry(P*.44,9,7),s,[0,P*.9,-P*.6]);k.push(O),b.push(O)}e==="\u723A\u723A"&&I(ut(P,s,{front:.85,side:-.42,faceW:1.45,puff:1.04,ear:.5}));let z=new h.Group;B.add(z);let W=T("#1d1b22",{roughness:.35});{let O=c?-.1:-.05;for(let ie of[-1,1]){let Z=new h.Mesh(new h.TorusGeometry(.03*N,.0055*N,4,12),W);K(Z,ie*.33,O,P*1.045),z.add(Z),z.add(new h.Mesh(new h.TubeGeometry(new h.CatmullRomCurve3([U(ie*.55,O+.02,P*1.04),U(ie*1,O+.06,P*1.035),U(ie*1.42,O+.07,P*1)]),10,.004,6,!1),W))}z.add(new h.Mesh(new h.TubeGeometry(new h.CatmullRomCurve3([U(-.13,O+.02,P*1.05),U(0,O+.05,P*1.06),U(.13,O+.02,P*1.05)]),8,.0045,6,!1),W))}let Ee={man:[.1,.19,.05,.044],kidp:[.06,.15,.05,.044],skirt:[.02,.07,.036,.034]},$=(O,ie)=>{let[Z,Ce,ve,qe]=Ee[ie],Ke=ie!=="skirt",We=new h.Group;return We.position.set(O,Z,0),A.add(We),We.userData.L=Ce,We.userData.rt=ve*l,We.userData.rb=qe*l,p(We,new h.CylinderGeometry(ve*l,qe*l,Ce,8),r,[0,-Ce/2-.005,0]),Ke&&p(We,new h.SphereGeometry(.05*l,8,6),r,[0,0,0],[0,0,0],[1,.6,1]),p(We,new h.SphereGeometry(1,8,6),Vr,[0,-Ce-.015,.014],[0,0,0],[.046*l,.03,.064]),We},_=a?"man":m?"kidp":"skirt",V=[],Y=[],fe=O=>{let ie=new h.Group;return ie.position.set(O,.3*f,0),ie.rotation.z=O>0?.18:-.18,C.add(ie),V.push(p(ie,new h.SphereGeometry(.033*l,8,6),n)),V.push(p(ie,new h.CapsuleGeometry(.026*l,.08*f,4,10),n,[0,-.055*f,0])),p(ie,new h.SphereGeometry(.03*l,8,6),o,[0,-.12*f,0]),ie},re={man:a,kid:c,old:i,W:l,glasses:z,mG:W,root:d,hips:A,body:C,head:B,eyes:ne,cheeks:se,closedEyes:J,mouth:y,laugh:H,kind:e,HR:P,B:u,H:f,HB:R,pants:m,sleeves:V,buns:k,orig:b,mHair:s,mats:{mSkin:o,mHair:s,mTop:n,mBot:r},legL:$((m?.062:.055)*l,_),legR:$(-(m?.062:.055)*l,_),HB:R,HB0:R,pantsTop:S,armL:fe(.125*l),armR:fe(-.125*l),ph:Math.random()*6,blink:2+Math.random()*3,ang:0};if(re.legsN=[re.legL,re.legR],re.legsP=S?[$(.062*l,"man"),$(-.062*l,"man")]:re.legsN,S)for(let O of re.legsP)O.visible=!1;re.skirt=C.children.find(O=>O.userData.skirt),re.holdL=new h.Group,re.holdL.position.y=-.125*f,re.armL.add(re.holdL);{let O=new h.Group;O.rotation.z=.14,re.holdL.add(O);let ie=["#e5544b","#3f86d6","#f2c230","#4fae6a","#9a6fd1"][Math.floor(Math.random()*5)];p(O,new h.CylinderGeometry(.006,.006,.6,8),T("#5b4a40"),[0,.28,0]),p(O,new h.SphereGeometry(.23,8,6,0,Math.PI*2,0,1.05),T(ie,{roughness:.5,side:h.DoubleSide,flatShading:!0}),[0,.42,0],[0,0,0],[1,.75,1]),p(O,new h.SphereGeometry(.012,8,6),T("#5b4a40"),[0,.6,0]),re.umb=O,O.visible=!1}return d.traverse(O=>O.userData.doll=re),re}var ds={\u98FC\u80B2\u54E1:{top:"#527951",bot:"#b29668"},\u8001\u5E2B:{top:"#a7c9df",bot:"#454952"},\u7267\u5834\u4E3B\u4EBA:{top:"#a85b45",bot:"#405778"},\u8FB2\u592B:{top:"#78934d",bot:"#79563b"},\u592A\u7A7A\u4EBA:{top:"#f5f5ef",bot:"#e8e9e7"},\u8239\u9577:{top:"#fffdf4",bot:"#20334d"},\u5217\u8ECA\u9577:{top:"#344a70",bot:"#24334d"},\u756B\u5BB6:{top:"#d9b98a",bot:"#354b69"},\u90F5\u5DEE:{top:"#3e8f4e",bot:"#1f1f24"},\u516C\u8ECA\u53F8\u6A5F:{top:"#a9cdea",bot:"#26304f"},\u5EFA\u7BC9\u5DE5\u4EBA:{top:"#4a5d7e",bot:"#3f4f6b"},\u6E05\u6F54\u968A\u54E1:{top:"#c6e03a",bot:"#2c3a5c"},\u8B66\u5BDF:{top:"#2c4a86",bot:"#1f2c4f"},\u6D88\u9632\u54E1:{top:"#363b48",bot:"#363b48"},\u91AB\u751F:{top:"#bfe0f2",bot:"#3b4a66"},\u8B77\u58EB:{top:"#8fc9e8",bot:"#8fc9e8"},\u5EDA\u5E2B:{top:"#f7f7f4",bot:"#1f1f24"}},Zo=T("#f5c234",{roughness:.35}),Ur=T("#f27a24",{roughness:.6,side:h.DoubleSide}),Fr=T("#eef3f6",{roughness:.25,metalness:.3}),qr=T("#e2c98c",{roughness:.9,flatShading:!0}),Es=T("#b99a5a",{roughness:.9}),Qo=T("#fbfbf8",{roughness:.7}),Ts=T("#ffffff",{roughness:.55,side:h.DoubleSide,emissive:"#6a6e72"}),Jo=T("#d9dde2",{roughness:.6}),jr=T("#9aa3ad",{roughness:.4});function Kr(e,t){let o=document.createElement("canvas");o.width=o.height=e,t(o.getContext("2d"),e);let s=new h.CanvasTexture(o);return s.colorSpace=h.SRGBColorSpace,s}function Wr(e){let{head:t,body:o,HR:s,B:n,H:r}=e,a={},c=(E,y)=>{if(y<=E[0][0])return E[0][1];for(let M=1;M<E.length;M++)if(y<=E[M][0]){let[H,b]=E[M-1],[I,z]=E[M];return b+(z-b)*(y-H)/(I-H)}return E[E.length-1][1]},i=[[.155*r,.136*n],[.24*r,.13*n],[.3*r,.11*n],[.335*r,.08*n]],l=[[.165*r,.149*n],[.2*r,.148*n],[.25*r,.143*n],[.29*r,.128*n],[.315*r,.106*n]],f=E=>c(i,E),u=E=>c(l,E),d=(E,y,M,H,b=.0015,I=f)=>p(E,new h.CylinderGeometry(I(y+M/2)+b,I(y-M/2)+b,M,40,1,!0),H,[0,y,0]),m=(E,y)=>{let M=[];for(let H of e.legsP){let{L:b,rt:I,rb:z}=H.userData,W=new h.Group;H.add(W);let Ee=-b*.62,$=I+(z-I)*((-Ee-.005)/b);p(W,new h.CylinderGeometry($+.0015,$+.0015,.018,12,1,!0),E,[0,Ee,0]),y&&p(W,new h.CylinderGeometry($+.0025,$+.0025,.006,12,1,!0),y,[0,Ee,0]),M.push(W)}return M},R=(E,y,M,H,b=1)=>{let I=[];for(let z=0;z<=10;z++){let W=z/10,Ee=E+(M-E)*W,$=y+(H-y)*W,_=f($)+.007;I.push(new h.Vector3(Ee,$,b*Math.sqrt(Math.max(0,_*_-Ee*Ee))))}return new h.CatmullRomCurve3(I)};{let E=new h.Group;E.position.y=s*.05,E.rotation.x=-.08,t.add(E);let y=s*1.16,M=1.32;p(E,new h.SphereGeometry(y,18,9,0,Math.PI*2,0,M),Zo);let H=y*Math.cos(M),b=p(E,new h.CylinderGeometry(y*1.08,y*1.1,.012,18),Zo,[0,H,.012],[0,0,0],[1,1,1.12]);p(E,new h.TorusGeometry(y*1.005,.011,4,15,Math.PI),Zo,[0,0,0],[0,Math.PI/2,0]),p(E,new h.SphereGeometry(1,8,6),T("#ffffff",{roughness:.3}),[0,y*.72,y*.69],[-.8,0,0],[.022,.016,.004]);let I=new h.Group;o.add(I);let z=[[.143*n,.165*r],[.142*n,.2*r],[.137*n,.25*r],[.122*n,.29*r],[.1*n,.315*r]].map(([W,Ee])=>new h.Vector2(W+.006,Ee));p(I,new h.LatheGeometry(z,40),Ur);for(let W of[.205,.255])d(I,W*r,.014,Fr,.0075,u);a.\u5DE5\u7A0B\u5E3D=[E,I]}{let E=new h.Group;E.position.y=s*.46,t.add(E),p(E,new h.ConeGeometry(s*1.95,s*.78,18,1,!0),qr,[0,s*.39,0]),p(E,new h.CircleGeometry(s*1.95,18),Es,[0,0,0],[Math.PI/2,0,0]);for(let y of[.35,.65])p(E,new h.TorusGeometry(s*1.95*(1-y),.006,5,18),Es,[0,s*.78*y,0],[Math.PI/2,0,0]);a.\u6597\u7B20=[E]}{let E=new h.Group;E.position.y=s*.72,E.rotation.x=-.06,t.add(E),p(E,new h.CylinderGeometry(s*.86,s*.9,s*.42,14),Qo,[0,s*.15,0]),p(E,new h.SphereGeometry(s*.62,9,7),Qo,[0,s*.62,0],[0,0,0],[1,.85,1]);for(let y=0;y<6;y++){let M=y/6*Math.PI*2;p(E,new h.SphereGeometry(s*.42,8,6),Qo,[Math.cos(M)*s*.52,s*.5,Math.sin(M)*s*.52],[0,0,0],[1,.9,1])}a.\u5EDA\u5E2B\u5E3D=[E]}{let E=new h.Group;E.position.y=s*.52,E.rotation.x=-.12,t.add(E);let y=T("#c4262e",{roughness:.85}),M=T("#f6f1e6",{roughness:.9});p(E,new h.TorusGeometry(s*1,s*.24,10,26),M,[0,0,0],[Math.PI/2,0,0],[1,.92,1]),p(E,new h.CylinderGeometry(s*.55,s*.95,s*.8,18),y,[0,s*.4,0]);let H=new h.Group;H.position.set(0,s*.78,0),H.rotation.z=-.75,E.add(H),p(H,new h.CylinderGeometry(s*.1,s*.55,s*.8,16),y,[0,s*.32,0]),p(H,new h.SphereGeometry(s*.2,10,8),M,[0,s*.76,0]),a.\u8056\u8A95\u5E3D=[E]}{let E=new h.Group;o.add(E);let y=[[.07*n,.34*r],[.105*n,.315*r],[.13*n,.27*r],[.142*n,.2*r],[.146*n,.12],[.152*n,.03],[.156*n,-.035]].map(([H,b])=>new h.Vector2(H+.008,b));p(E,new h.LatheGeometry(y,40),Ts),p(E,new h.TorusGeometry(.162*n,.006,4,20),Jo,[0,-.035,0],[Math.PI/2,0,0]);let M=H=>{let b=.15;for(let I=1;I<y.length;I++)if(H>=y[I].y){let z=y[I-1],W=y[I],Ee=(H-W.y)/(z.y-W.y);b=W.x+(z.x-W.x)*Ee;break}return b};p(E,new h.BoxGeometry(.006,.36*r+.035,.004),Jo,[0,(.32*r-.035)/2,M(.15)*1+.002],[-.06,0,0]);for(let H of[.24*r,.16*r])p(E,new h.SphereGeometry(.009,8,6),jr,[.016,H,M(H)+.004]);p(E,new h.BoxGeometry(.05*n,.035,.004),Jo,[-.07*n,.08,M(.08)*.94+.003],[0,-.48,0]),a.\u767D\u888D=[E]}let A=(E,y,M)=>{let H=new h.Group;o.add(H);let b=T(E,{roughness:.6}),I=T(y,{roughness:.6});p(H,new Te(.19*M*n,.19*M*r,.08*M,3,.025),b,[0,.235*r,-.17*n]),p(H,new Te(.13*M*n,.06*M,.022,2,.01),I,[0,.19*r,-.215*n]);for(let z of[-1,1])p(H,new h.TorusGeometry(.11*n,.011,4,10,Math.PI*1.1),I,[z*.06*n,.24*r,-.02],[0,Math.PI/2,-.1],[1,1.1,1]);return H};{let E=new h.Group;E.position.y=s*.05,t.add(E);let y=s*1.14,M=1.32;p(E,new h.SphereGeometry(y,18,9,0,Math.PI*2,0,M),T("#f7cc2e",{roughness:.6})),p(E,new h.CylinderGeometry(y*1.32,y*1.34,.012,18),T("#f7cc2e",{roughness:.6}),[0,y*Math.cos(M),0]),p(E,new h.TorusGeometry(y*Math.sin(M)*1.01,.008,6,36),T("#e2a91c"),[0,y*Math.cos(M)+.008,0],[Math.PI/2,0,0]),a["\u5C0F\u9EC3\u5E3D\uFF0B\u66F8\u5305"]=[E,A("#e04a3c","#b83a2e",1)]}a.\u80CC\u5305=[A("#35537e","#26405f",1.08)];let C=new h.Group;C.position.y=-.125*r,e.armR.add(C),e.hold=C;{let E=new h.Group;E.scale.setScalar(1.45),E.position.z=.015,C.add(E);let y=T("#c49a5c",{roughness:.9}),M=T("#9b7440",{roughness:.9});p(E,new h.CylinderGeometry(.055,.045,.055,9,1,!0),T("#c49a5c",{roughness:.9,side:h.DoubleSide}),[0,-.06,.01]),p(E,new h.CircleGeometry(.045,18),M,[0,-.087,.01],[-Math.PI/2,0,0]);for(let H of[-.075,-.055,-.04])p(E,new h.TorusGeometry(.052,.003,4,12),M,[0,H,.01],[Math.PI/2,0,0]);p(E,new h.TorusGeometry(.05,.006,4,10,Math.PI),M,[0,-.035,.01]);for(let[H,b,I]of[[-.02,0,"#5aa852"],[.018,.02,"#4c9a45"],[0,0,"#e5543f"]])p(E,new h.SphereGeometry(.024,8,6),T(I,{roughness:.7}),[H,-.034,.01+b]);a.\u83DC\u7C43=[E]}{let E=new h.Group;C.add(E);let y=e.HB+.3*r-.125*r-.005,M=T("#7a5234",{roughness:.6});p(E,new h.CylinderGeometry(.013,.012,y,8),M,[0,-y/2,.03]),p(E,new h.TorusGeometry(.026,.012,4,8,Math.PI),M,[0,0,.004],[0,Math.PI/2,0]),a.\u62D0\u6756=[E]}let S=(E,y,M,H,b=.008)=>p(E,new h.TorusGeometry(y,b,4,20),H,[0,M,0],[Math.PI/2,0,0]),k=(E,y)=>{let M=[];for(let H of[e.legL,e.legR]){let b=H.userData.L,I=new h.Group;H.add(I);let z=(e.pants?.047:.036)*e.B/(e.B/(e.kind==="\u53D4\u53D4"?1.12:1))+.004;S(I,z,-b*.62,E,.0075),y&&S(I,z,-b*.62-.016,y,.006),M.push(I)}return M},P=(E,y,M)=>{let H=new h.Group;return p(H,new h.SphereGeometry(E,18,9,0,Math.PI*2,0,y),M),H},B=(E,y,M,H,b=.15)=>{let z=p(new h.Group,new h.CylinderGeometry(E,E,.011,12,1,!1,-Math.PI/2,Math.PI),y).parent;return z.position.set(0,M,H),z.rotation.x=b,z},U=T("#e9eef2",{roughness:.25,metalness:.35}),K=T("#f1c24a",{roughness:.3,metalness:.55});{let E=T("#c6e03a",{roughness:.6}),y=[],M=P(s*1.12,1.3,E);M.position.y=s*.05,t.add(M),M.add(B(s*.62,E,s*1.12*Math.cos(1.3),s*1.12*Math.sin(1.3)*.62)),y.push(M);let H=new h.Group;o.add(H),d(H,.205*r,.016,U),d(H,.25*r,.016,U),y.push(H,...m(U));let b=new h.Group;C.add(b);let I=e.HB+.3*r-.125*r,z=T("#8a6a44",{roughness:.7});p(b,new h.CylinderGeometry(.009,.009,I+.02,8),z,[0,-I/2+.01,.045],[.18,0,0]),p(b,new Te(.11,.035,.03,2,.01),T("#3f6b3a",{roughness:.8}),[0,-I+.02,.045+I*.09]),p(b,new h.BoxGeometry(.1,.03,.024),T("#e7c86a",{roughness:.95}),[0,-I-.006,.045+I*.09]),y.push(b),a.\u6E05\u6F54\u968A\u54E1=y}{let E=T("#22305a",{roughness:.6}),y=T("#17181d",{roughness:.35}),M=[],H=new h.Group;H.position.y=s*.72,H.rotation.x=-.08,t.add(H),p(H,new h.CylinderGeometry(s*1.17,s*.98,s*.36,16),E,[0,s*.16,0]),p(H,new h.CylinderGeometry(s*1,s*1,s*.12,16),y,[0,-s*.02,0]),H.add(B(s*.6,y,-s*.07,s*.62,.32)),p(H,new h.SphereGeometry(1,8,6),K,[0,s*.2,s*1.07],[0,0,0],[.022,.025,.008]),M.push(H);let b=new h.Group;o.add(b);let I=.13*n+.004;S(b,I,.16*r,y,.009),p(b,new h.BoxGeometry(.026,.02,.008),K,[0,.16*r,I+.006]);let z=p(b,new h.CylinderGeometry(.018,.018,.006,8),K,[.055*n,.265*r,.124*n],[Math.PI/2-.35,0,0]);M.push(b),a.\u8B66\u5BDF=M}{let E=[],y=new h.Group;y.position.set(0,s*1.02,s*.18),y.rotation.x=-.35,t.add(y),p(y,new Te(s*1.05,s*.32,s*.5,2,.012),T("#ffffff",{roughness:.6}));let M=T("#e5484d");p(y,new h.BoxGeometry(.044,.012,.005),M,[0,0,s*.255]),p(y,new h.BoxGeometry(.012,.044,.005),M,[0,0,s*.255]),E.push(y);let H=new h.Group;o.add(H);let b=T("#ffffff",{roughness:.5});for(let W of[-1,1])p(H,new h.TubeGeometry(R(W*.06*n,.335*r,0,.275*r),14,.0055,6,!1),b);let I=.235*r,z=f(I)+.003;p(H,new Te(.045,.04,.006,2,.003),T("#7fb7d8",{roughness:.6}),[.055*n,I,z-.004],[-.1,0,0]),p(H,new h.CylinderGeometry(.004,.004,.04,8),T("#3f6fd0",{roughness:.4}),[.065*n,I+.02,z-.001]),p(H,new Te(.04,.018,.005,2,.003),b,[-.055*n,.255*r,f(.255*r)+.002],[-.15,0,0]),p(H,new h.CylinderGeometry(.012,.012,.005,8),T("#c9ced6",{metalness:.6,roughness:.25}),[-.06*n,.22*r,f(.22*r)+.004],[Math.PI/2-.1,0,0]),E.push(H),a.\u8B77\u58EB=E}{let E=[...a.\u767D\u888D||[]],y=new h.Group;o.add(y);let M=T("#3a3f4a",{roughness:.4});p(y,new h.TorusGeometry(.062,.006,4,12),M,[0,.335*r,.015],[Math.PI/2-.25,0,0]);for(let H of[-1,1]){let b=new h.CatmullRomCurve3([new h.Vector3(H*.05,.33*r,.055),new h.Vector3(H*.04,.27*r,.125*n),new h.Vector3(H*.012,.21*r,.15*n)]);p(y,new h.TubeGeometry(b,6,.005,4,!1),M)}p(y,new h.CylinderGeometry(.016,.016,.008,8),T("#c9ced6",{metalness:.6,roughness:.25}),[0,.205*r,.158*n],[Math.PI/2-.2,0,0]),E.push(y),a.\u91AB\u751F=E}let ne=()=>{let E=new h.Group;o.add(E);let y=T("#d93a35",{roughness:.6,side:h.DoubleSide});p(E,new h.LatheGeometry([[.046,.362*r],[.07*n,.35*r],[.088*n,.333*r],[.098*n,.322*r]].map(([_,V])=>new h.Vector2(_+.006,V)),36),y);let M=[],H=[],b=8,I=.33*r,z=.25*r,W=.055*n;for(let _=0;_<=b;_++){let V=I+(z-I)*_/b,Y=W*(1-_/b);for(let fe=0;fe<=b;fe++){let re=-Y+2*Y*fe/b,O=f(V)+.005;M.push(re,V,Math.sqrt(Math.max(0,O*O-re*re)))}}for(let _=0;_<b;_++)for(let V=0;V<b;V++){let Y=_*(b+1)+V;H.push(Y,Y+b+1,Y+1,Y+1,Y+b+1,Y+b+2)}let Ee=new h.BufferGeometry;Ee.setAttribute("position",new h.Float32BufferAttribute(M,3)),Ee.setIndex(H),Ee.computeVertexNormals();let $=new h.Mesh(Ee,y);return $.castShadow=!0,E.add($),E},se=(E,y,M,H,b,I,z,W)=>{let Ee=[],$=[];for(let fe=0;fe<=6;fe++){let re=M+(H-M)*fe/6;for(let O=0;O<=2;O++){let ie=y+I*(M-re)+(O/2-.5)*b,Z=f(re)+W;Ee.push(ie,re,Math.sqrt(Math.max(0,Z*Z-ie*ie)))}}for(let fe=0;fe<6;fe++)for(let re=0;re<2;re++){let O=fe*3+re;$.push(O,O+3,O+1,O+1,O+3,O+4)}let V=new h.BufferGeometry;V.setAttribute("position",new h.Float32BufferAttribute(Ee,3)),V.setIndex($),V.computeVertexNormals();let Y=new h.Mesh(V,z);return Y.castShadow=!0,E.add(Y),Y},J=()=>{let E=new h.Group;o.add(E);let y=T(["#3f86d6","#e5544b","#f2a33a","#4fae6a","#9a6fd1","#f07aa6","#2fb3a8","#f2c230"][Math.floor(Math.random()*8)],{roughness:.85,side:h.DoubleSide}),M=T("#f4f1ea",{roughness:.85,side:h.DoubleSide}),H=.03*n,b=.322*r;p(E,new h.SphereGeometry(1,8,6),y,[H,b,f(b)+.008],[0,0,0],[.02,.018,.012]);for(let[I,z,W]of[[-.006,.08*r,-.12],[.016,.065*r,.18]])se(E,H+I,b-.008,b-.008-z,.028,W,y,.006),se(E,H+I+W*(z*.75),b-.008-z*.7,b-.008-z*.82,.029,W,M,.0075);return E};a.\u9818\u5DFE=[J()];{let E=new h.Group;o.add(E);let y=T("#c9ced6",{roughness:.4});for(let M of[-1,1])for(let H of[.2,.24,.28])p(E,new h.SphereGeometry(.008,8,6),y,[M*.035*n,H*r,Math.sqrt(Math.max(0,f(H*r)**2-(.035*n)**2))+.003]);a.\u5EDA\u5E2B=[a.\u5EDA\u5E2B\u5E3D[0],E,ne()]}{let E=new h.Group;C.add(E);let y=new h.Group;y.rotation.z=.25,E.add(y),p(y,new h.CylinderGeometry(.002,.002,.55,8),T("#ffffff"),[0,.275,0]);let M=Kr(128,(b,I)=>{b.fillStyle="#e9b777",b.fillRect(0,0,I,I);for(let[z,W,Ee]of[[0,14,"#cf7d45"],[22,10,"#f6dfae"],[38,14,"#d58a4e"],[58,10,"#f6dfae"],[74,14,"#cf7d45"],[94,10,"#f6dfae"],[110,18,"#c47a43"]])b.fillStyle=Ee,b.fillRect(0,z,I,W);b.fillStyle="#c9503a",b.beginPath(),b.ellipse(64,84,20,11,0,0,7),b.fill()}),H=p(y,new h.SphereGeometry(.11,12,9),new h.MeshStandardMaterial({map:M,roughness:.35}),[0,.66,0],[0,-.6,0],[1,1.1,1]);p(y,new h.ConeGeometry(.015,.025,10),T("#cf7d45"),[0,.54,0],[Math.PI,0,0]),E.userData.bob=H,a.\u6C23\u7403=[E]}{let E=T("#f2c230",{roughness:.5}),y=T("#d93a2f",{roughness:.35}),M=[],H=new h.Group;H.position.y=s*.04,t.add(H);let b=s*1.17,I=1.3;p(H,new h.SphereGeometry(b,18,9,0,Math.PI*2,0,I),y),p(H,new h.TorusGeometry(b*1.002,.012,4,15,2.4),y,[0,0,0],[0,Math.PI/2,(Math.PI-2.4)/2]),p(H,new h.CylinderGeometry(b*1.12,b*1.18,.012,18),y,[0,b*Math.cos(I),-.03],[-.12,0,0],[1,1,1.25]),p(H,new Te(.075,.07,.012,2,.006),K,[0,b*.7,b*.87],[-.68,0,0]),M.push(H);let z=new h.Group;o.add(z);for(let W of[.205,.255])d(z,W*r,.022,E,.0015),d(z,W*r,.007,U,.0025);M.push(z,...m(E,U)),a.\u6D88\u9632\u54E1=M}{let E=T("#3e8f4e",{roughness:.6}),y=T("#2f6b3b",{roughness:.6}),M=[],H=P(s*1.12,1.3,E);H.position.y=s*.05,t.add(H),H.add(B(s*.62,E,s*1.12*Math.cos(1.3),s*1.12*Math.sin(1.3)*.62)),p(H,new h.SphereGeometry(1,8,6),T("#f2c230"),[0,s*.75,s*.8],[-.8,0,0],[.02,.02,.005]),M.push(H);let b=new h.Group;o.add(b),p(b,new h.TubeGeometry(R(.12*n,.2*r,-.07*n,.335*r),20,.007,6,!1),y),p(b,new h.TubeGeometry(R(.12*n,.2*r,-.07*n,.335*r,-1),20,.007,6,!1),y),p(b,new Te(.04,.085,.11,2,.012),y,[.158*n,.18*r,.02]),p(b,new Te(.012,.04,.09,2,.005),T("#f2c230"),[.18*n,.195*r,.02]),M.push(b),a.\u90F5\u5DEE=M}{let E=T("#26304f",{roughness:.55}),y=T("#17181d",{roughness:.35}),M=[],H=new h.Group;H.position.y=s*.72,H.rotation.x=-.08,t.add(H),p(H,new h.CylinderGeometry(s*1.12,s*.98,s*.32,16),E,[0,s*.14,0]),p(H,new h.CylinderGeometry(s*1,s*1,s*.1,16),T("#f4f4f2",{roughness:.5}),[0,-s*.03,0]),H.add(B(s*.58,y,-s*.08,s*.6,.3)),M.push(H);let b=new h.Group;o.add(b);let I=.27*r;p(b,new Te(.024,.085,.008,2,.004),T("#d6453d",{roughness:.5}),[0,I,f(I)+.004],[-.22,0,0]),p(b,new Te(.03,.02,.01,2,.004),T("#d6453d",{roughness:.5}),[0,.322*r,f(.322*r)+.002],[-.6,0,0]),M.push(b),a.\u516C\u8ECA\u53F8\u6A5F=M}{let E=T("#7a5234",{roughness:.7}),y=[a.\u5DE5\u7A0B\u5E3D[0],a.\u5DE5\u7A0B\u5E3D[1]],M=new h.Group;o.add(M),d(M,.14*r,.024,E,.004,()=>.13*n);for(let b of[-1,1])p(M,new Te(.045,.05,.025,2,.008),T("#8d6340",{roughness:.7}),[b*.09*n,.12*r,.13*n*.85]);y.push(M);let H=new h.Group;C.add(H),p(H,new h.CylinderGeometry(.008,.008,.11,8),E,[0,-.03,.03]),p(H,new Te(.06,.025,.025,2,.006),T("#9aa3ad",{roughness:.3,metalness:.6}),[0,.025,.03]),y.push(H),a.\u5EFA\u7BC9\u5DE5\u4EBA=y}{let E=new h.Group;e.root.add(E);let y=T("#3b3f4a",{roughness:.4,metalness:.3}),M=T(["#5b8fd0","#e58fb0","#7cc08a"][Math.floor(Math.random()*3)],{roughness:.6,side:h.DoubleSide}),H=e.HB+.3*r-.054*r,b=.107*r+.01;p(E,new h.CylinderGeometry(.011,.011,.3*e.W,8),y,[0,H,b],[0,0,Math.PI/2]);for(let I of[-1,1]){p(E,new h.TubeGeometry(new h.CatmullRomCurve3([new h.Vector3(I*.13,H,b),new h.Vector3(I*.12,.2,.3),new h.Vector3(I*.11,.045,.46)]),12,.008,6,!1),y),p(E,new h.CylinderGeometry(.008,.008,.24,8),y,[I*.11,.08,.33],[Math.PI/2,0,0]);for(let z of[.24,.46]){let W=p(E,new h.CylinderGeometry(.042,.042,.02,8),T("#26272d",{roughness:.6}),[I*.12,.042,z],[0,0,Math.PI/2]);(e.wheels=e.wheels||[]).push(W)}}p(E,new h.SphereGeometry(.13,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),M,[0,.21,.36],[0,0,0],[.95,.75,1.25]),p(E,new h.TorusGeometry(.13,.01,4,14),M,[0,.21,.36],[Math.PI/2,0,0],[.95,1.25,1]),p(E,new h.SphereGeometry(.13,10,6,Math.PI*.5,Math.PI,0,Math.PI/2),M,[0,.21,.31],[0,0,0],[.95,.9,1]),p(E,new h.SphereGeometry(.04,8,6),e.mats.mSkin,[0,.235,.4]),a.\u5B30\u5152\u8ECA=[E]}{let E=new h.Group;E.position.set(-.34*e.W,0,.16),e.root.add(E);let y=T("#c98a4b",{roughness:.7}),M=T("#f5ead8",{roughness:.8}),H=T("#5a3a26",{roughness:.7});p(E,new h.CapsuleGeometry(.045,.11,4,12),y,[0,.105,0],[Math.PI/2,0,0]),p(E,new h.SphereGeometry(.038,8,6),M,[0,.1,.065]);let b=new h.Group;b.position.set(0,.165,.095),E.add(b),p(b,new h.SphereGeometry(.05,8,6),y),p(b,new h.SphereGeometry(1,8,6),M,[0,-.012,.042],[0,0,0],[.028,.022,.03]),p(b,new h.SphereGeometry(.009,8,6),T("#2b2433"),[0,-.004,.072]);for(let $ of[-1,1])p(b,new h.SphereGeometry(.007,8,6),yo,[$*.02,.012,.042]),p(b,new h.SphereGeometry(1,8,6),H,[$*.042,.005,-.005],[0,0,$*.35],[.016,.036,.012]);p(E,new h.TorusGeometry(.035,.007,4,9),T("#e5544b"),[0,.135,.08],[Math.PI/2-.5,0,0]);let I=[];for(let[$,_]of[[.028,.06],[-.028,.06],[.028,-.06],[-.028,-.06]]){let V=new h.Group;V.position.set($,.09,_),E.add(V),p(V,new h.CylinderGeometry(.012,.011,.07,8),y,[0,-.04,0]),p(V,new h.SphereGeometry(.014,8,6),M,[0,-.075,.004]),I.push(V)}let z=p(E,new h.CapsuleGeometry(.008,.05,4,6),y,[0,.14,-.1],[-.7,0,0]),W=new h.BufferGeometry().setFromPoints([new h.Vector3,new h.Vector3]),Ee=new h.Line(W,new h.LineBasicMaterial({color:"#d6453d"}));e.root.add(Ee),e.dog={dog:E,legs:I,tail:z,leash:Ee},a.\u905B\u72D7=[E,Ee]}let N=e.mHair,oe={};{let E=ut(s,N,{front:.5,side:-.3,faceW:1.3,puff:1.06,ear:.4});t.add(E);let y=p(t,new h.TorusGeometry(.03,.011,4,8),T("#e5544b"),[0,s*.15,-s*1.06],[0,0,0]),M=p(t,new h.SphereGeometry(1,8,6),N,[0,-s*.25,-s*1.2],[.35,0,0],[.045,.13,.045]);oe.\u99AC\u5C3E=[E,y,M]}{let E=ut(s,N,{front:.5,side:-.3,faceW:1.3,puff:1.06,ear:.4});t.add(E);let y=p(t,new h.SphereGeometry(s*.48,9,7),N,[0,s*.95,-s*.55]);y.userData.top=1;let M=p(t,new h.SphereGeometry(s*.42,9,7),N,[0,s*.1,-s*1.1]);M.userData.low=1,oe.\u4E38\u5B50\u982D=[E,y,M]}{let E=ut(s,N,{front:.6,side:-.35,faceW:1.35,puff:1.025,ear:.5});t.add(E),oe.\u5E73\u982D=[E]}oe.\u77ED\u9AEE=[ut(s,N,{front:.5,side:-.42,faceW:1.3,puff:1.06,ear:.45})],oe.\u9577\u9AEE=[ut(s,N,{front:.38,side:-1.3,faceW:1.25,puff:1.08,ys:1.6})],oe.\u9B91\u4F2F\u982D=[ut(s,N)],oe.\u5074\u5206=[ut(s,N,{front:.5,side:-.45,faceW:1.3,puff:1.06,ear:.4,tilt:.2})];{let E=ut(s,N,{front:.55,side:-.35,faceW:1.3,puff:1.03,ear:.4}),y=[E],M=7,H=()=>(M=M*16807%2147483647,M/2147483647);for(let[b,I]of[[1.45,3],[1.15,8],[.85,12],[.55,14],[.25,13],[-.05,10]])for(let z=0;z<I;z++){let W=(z+H()*.5)/I*Math.PI*2-Math.PI;if(Math.abs(W)<1.15&&b<.8||Math.abs(Math.abs(W)-1.57)<.32&&b<.35)continue;let Ee=new h.Mesh(new h.SphereGeometry(s*.21,8,6),N);Ee.castShadow=!0,Ee.position.set(Math.sin(W)*Math.cos(b)*s*1.06,Math.sin(b)*s*1.06,Math.cos(W)*Math.cos(b)*s*1.06),b>.3&&(Ee.userData.top=1),y.push(Ee)}oe.\u6372\u9AEE=y}{let E=ut(s,N,{front:.5,side:-.3,faceW:1.3,puff:1.05,ear:.4}),y=[E];for(let[M,H,b,I]of[[0,1.02,-.15,.4],[-.8,.68,-.12,.36],[.8,.68,-.12,.36]]){let z=new h.Mesh(new h.SphereGeometry(s*I,8,6),N);z.position.set(M*s,H*s,b*s),z.castShadow=!0,z.userData.top=1,y.push(z)}oe.\u4E09\u9846\u4E38\u5B50=y}for(let E of["\u77ED\u9AEE","\u9577\u9AEE","\u9B91\u4F2F\u982D","\u5074\u5206","\u6372\u9AEE","\u4E09\u9846\u4E38\u5B50"])for(let y of oe[E])y.parent||t.add(y);e.hairs=oe;{let E=T("#f7f7f0"),y=T("#22354e"),M=T("#d6a747"),H=T("#b83c45"),b=T("#282b35"),I=$=>{let _=new h.Group;return $.add(_),_},z=($,_,V,Y,fe,re,O,ie)=>p($,new Te(_,V,Y,2,.006),fe,[re,O,ie]),W=($,_,V,Y,fe,re,O,ie)=>p($,new h.CylinderGeometry(_,V,Y,24),fe,[re,O,ie]),Ee=($,_,V,Y)=>{W($,.174,.163,.055,_,0,.128,0),W($,.165,.165,.025,V,0,.09,0),p($,new h.SphereGeometry(1,20,10),Y,[0,.077,.105],[0,0,0],[.15,.012,.105]),p($,new h.SphereGeometry(.018,12,8),M,[0,.108,.165])};{let $=I(t),_=I(o);p($,new h.SphereGeometry(.193,32,20),T("#b8e4f4",{transparent:!0,opacity:.18,depthWrite:!1,roughness:.12}),[0,0,0]),p($,new h.TorusGeometry(.158,.021,8,28),E,[0,-.108,0],[Math.PI/2,0,0]);for(let V of[-1,1])p($,new h.SphereGeometry(.041,12,8),E,[V*.18,0,0]);z(_,.17,.21,.09,E,0,.235*r,-.14*n);for(let V of[-1,1])W(_,.037,.037,.18,T("#9ba9b7"),V*.07,.23*r,-.19*n);z(_,.105,.07,.025,y,0,.25*r,.13*n);for(let V=0;V<3;V++)z(_,.017,.014,.012,[H,M,E][V],(V-1)*.029,.25*r,.15*n);a.\u592A\u7A7A\u4EBA=[$,_]}{let $=I(t),_=I(o);Ee($,E,y,b);for(let V of[-1,1]){z(_,.065,.016,.06,y,V*.105*n,.315*r,0);for(let Y=0;Y<3;Y++)z(_,.009,.019,.062,M,V*.105*n+(Y-1)*.018,.318*r,0)}for(let V of[-1,1])for(let Y=0;Y<3;Y++)p(_,new h.SphereGeometry(.009,8,6),M,[V*.045,.2*r+Y*.036,.137*n-Y*.008]);a.\u8239\u9577=[$,_]}{let $=I(t),_=I(o);Ee($,y,H,b),z(_,.07,.065,.018,E,0,.31*r,.105*n),z(_,.025,.085,.018,H,0,.273*r,.13*n);for(let V=0;V<3;V++)p(_,new h.SphereGeometry(.009,8,6),M,[0,.18*r+V*.025,.14*n]);z(_,.045,.024,.015,M,.07*n,.28*r,.11*n),a.\u5217\u8ECA\u9577=[$,_]}{let $=I(t),_=I(o),V=I(e.armL),Y=I(e.armR);p($,new h.SphereGeometry(1,24,12),T("#8b1826"),[.015,.133,0],[0,0,-.16],[.174,.055,.164]),W($,.012,.016,.035,T("#8b1826"),.025,.185,0);for(let fe=0;fe<5;fe++)p(_,new h.SphereGeometry(1,8,6),T(["#e55a55","#e6bd3b","#368ec7","#5da56a","#9563bd"][fe]),[(fe%3-1)*.047,.16*r+Math.floor(fe/3)*.065,.13*n],[0,0,fe],[.019,.013,.005]);p(V,new h.SphereGeometry(1,20,12),T("#b68a58"),[0,-.13*r,.055],[0,0,0],[.077,.052,.013]);for(let fe=0;fe<5;fe++){let re=fe*1.1;p(V,new h.SphereGeometry(.012,8,6),T(["#e55a55","#e6bd3b","#368ec7","#5da56a","#9563bd"][fe]),[.05*Math.cos(re),-.13*r+.034*Math.sin(re),.067])}W(Y,.005,.006,.13,T("#805333"),0,-.12*r,.035),p(Y,new h.ConeGeometry(.013,.035,10),T("#344b80"),[0,-.12*r+.08,.035]),a.\u756B\u5BB6=[$,_,V,Y]}}{let E=new h.Group;t.add(E);let y=T("#a97840"),M=T("#573b2b");p(E,new h.SphereGeometry(1,24,12),y,[0,.1,0],[0,0,0],[.225,.025,.19]),p(E,new h.CylinderGeometry(.108,.135,.09,24),y,[0,.155,0]),p(E,new h.CylinderGeometry(.137,.137,.022,24),M,[0,.122,0]);for(let z of[-1,1])p(E,new h.SphereGeometry(1,16,8),y,[z*.16,.125,0],[0,0,z*.28],[.075,.025,.16]);let H=J();H.traverse(z=>{z.isMesh&&(z.material=z.material.clone(),z.material.color.set("#e9d6a6"))});let b=new h.Group;C.add(b);let I=T("#aab6bc",{metalness:.35});p(b,new h.CylinderGeometry(.058,.043,.095,20,1,!0),T("#aab6bc",{side:h.DoubleSide,metalness:.35}),[0,-.09,.025]),p(b,new h.CircleGeometry(.043,20),I,[0,-.137,.025],[-Math.PI/2,0,0]),p(b,new h.CircleGeometry(.052,20),T("#fff8e8"),[0,-.052,.025],[-Math.PI/2,0,0]),p(b,new h.TorusGeometry(.058,.004,8,20,Math.PI),I,[0,-.043,.025]),a.\u7267\u5834\u4E3B\u4EBA=[E,H,b]}{let E=new h.Group;o.add(E);let y=T("#678a60"),M=T("#3e6144"),H=T("#d3c095");for(let b of[-1,1]){let I=new h.BufferGeometry;I.setAttribute("position",new h.Float32BufferAttribute([b*.024*n,.354*r,.052*n,b*.078*n,.339*r,.068*n,b*.046*n,.299*r,.112*n,b*.011*n,.329*r,.091*n],3)),I.setIndex(b===1?[0,2,1,0,3,2]:[0,1,2,0,2,3]),I.computeVertexNormals(),p(E,I,M);let z=p(E,new Te(.056*n,.043*r,.012,1,.003),y,[b*.064*n,.24*r,.118*n]);z.rotation.y=b*.39;let W=p(E,new Te(.058*n,.014*r,.012,1,.003),M,[b*.064*n,.261*r,.118*n]);W.rotation.y=b*.39}p(E,new h.CapsuleGeometry(.004,.102*r,3,8),M,[0,.233*r,.134*n],[.15,0,0]);for(let b=0;b<3;b++)p(E,new h.SphereGeometry(.0045,7,5),H,[0,(.197+b*.035)*r,.141*n]);p(E,new Te(.048*n,.016*r,.009,1,.003),H,[-.06*n,.283*r,.113*n],[0,-.32,0]),a.\u98FC\u80B2\u54E1=[us(t,s,T),E]}a.\u8FB2\u592B=[...a.\u6597\u7B20,...a.\u83DC\u7C43];{let b=function(I,z){let W=new h.BufferGeometry;W.setAttribute("position",new h.Float32BufferAttribute(I.flat(),3)),W.setIndex(I.length===3?[0,1,2]:[0,1,2,0,2,3]),W.computeVertexNormals(),p(y,W,z)},E=new h.Group;C.add(E),p(E,new Te(.105,.145,.025,2,.004),T("#f6edda"),[0,-.035,.038]);for(let I of[.021,.055])p(E,new Te(.113,.151,.009,2,.003),T("#356c59"),[0,-.035,I]);p(E,new Te(.012,.151,.035,2,.003),T("#285343"),[-.051,-.035,.038]),p(E,new Te(.061,.027,.003,2,.001),T("#e9c77c"),[.004,-.007,.061]);let y=new h.Group;o.add(y);let M=T("#e8f2f7",{side:h.DoubleSide}),H=T("#80abc8",{side:h.DoubleSide});b([[-.086*n,.268*r,.109*n],[-.041*n,.268*r,.132*n],[-.041*n,.216*r,.14*n],[-.086*n,.216*r,.116*n]],H),p(y,new h.CylinderGeometry(.005,.005,.047*r,10),T("#354a65"),[-.06*n,.272*r,.122*n],[0,0,-.12]),a.\u8001\u5E2B=[E,y]}e.acc=a}function Xr(e,t){(e.kid?["\u7121","\u5C0F\u9EC3\u5E3D\uFF0B\u66F8\u5305","\u9818\u5DFE","\u905B\u72D7","\u6C23\u7403"]:["\u7121","\u83DC\u7C43","\u62D0\u6756","\u80CC\u5305","\u905B\u72D7","\u5B30\u5152\u8ECA","\u9818\u5DFE","\u6E05\u6F54\u968A\u54E1","\u8B66\u5BDF","\u91AB\u751F","\u8B77\u58EB","\u6D88\u9632\u54E1","\u90F5\u5DEE","\u516C\u8ECA\u53F8\u6A5F","\u5EFA\u7BC9\u5DE5\u4EBA","\u5EDA\u5E2B","\u592A\u7A7A\u4EBA","\u8239\u9577","\u5217\u8ECA\u9577","\u756B\u5BB6","\u8FB2\u592B","\u7267\u5834\u4E3B\u4EBA","\u8001\u5E2B","\u98FC\u80B2\u54E1"]).includes(t)||(t="\u7121");let s=new Set(e.acc[t]||[]);for(let c of Object.values(e.acc))for(let i of c)i.visible=s.has(i);if(e.cur=t,e.hat=["\u5C0F\u9EC3\u5E3D\uFF0B\u66F8\u5305","\u6E05\u6F54\u968A\u54E1","\u8B66\u5BDF","\u6D88\u9632\u54E1","\u8B77\u58EB","\u90F5\u5DEE","\u516C\u8ECA\u53F8\u6A5F","\u5EFA\u7BC9\u5DE5\u4EBA","\u5EDA\u5E2B","\u592A\u7A7A\u4EBA","\u8239\u9577","\u5217\u8ECA\u9577","\u756B\u5BB6","\u8FB2\u592B","\u7267\u5834\u4E3B\u4EBA","\u98FC\u80B2\u54E1"].includes(t),St()==="xmas"&&!e.hat){for(let c of e.acc.\u8056\u8A95\u5E3D)c.visible=!0;e.hat=!0}e.holding=["\u83DC\u7C43","\u62D0\u6756","\u6E05\u6F54\u968A\u54E1","\u905B\u72D7","\u5EFA\u7BC9\u5DE5\u4EBA","\u6C23\u7403","\u8FB2\u592B","\u7267\u5834\u4E3B\u4EBA","\u8001\u5E2B"].includes(t),e.push=t==="\u5B30\u5152\u8ECA";for(let c of e.sleeves)c.material=t==="\u91AB\u751F"?Ts:e.mats.mTop;let n=!!ds[t],r=n||!e.pantsTop?e.legsP:e.legsN;if(e.pantsTop){e.pantsTop.visible=n,e.skirt.visible=!n;for(let c of e.legsN)c.visible=!n;for(let c of e.legsP)c.visible=n;e.HB=n?.13:e.HB0}e.legL=r[0],e.legR=r[1];let a=ds[t];a?(e.saved||(e.saved=[e.mats.mTop.color.getHex(),e.mats.mBot.color.getHex()]),e.mats.mTop.color.set(a.top),e.mats.mBot.color.set(a.bot)):e.saved&&(e.mats.mTop.color.setHex(e.saved[0]),e.mats.mBot.color.setHex(e.saved[1]),e.saved=null),Rs(e,e.hairNow||"\u539F\u672C")}function Rs(e,t){e.man&&["\u9577\u9AEE","\u9B91\u4F2F\u982D","\u4E38\u5B50\u982D","\u99AC\u5C3E","\u4E09\u9846\u4E38\u5B50"].includes(t)&&(t="\u539F\u672C"),!e.man&&e.kind!=="\u5C0F\u5B69"&&t==="\u5E73\u982D"&&(t="\u539F\u672C"),e.hairNow=t;for(let o of e.orig)o.visible=t==="\u539F\u672C";for(let o of e.buns)o.visible=t==="\u539F\u672C"&&!e.hat;for(let[o,s]of Object.entries(e.hairs))for(let n of s)n.visible=o===t&&!(n.userData.top&&e.hat)&&!(n.userData.low&&!e.hat)}function Yr(e){let t=e.mats.mHair.color,o=t.r*.3+t.g*.59+t.b*.11;e.mG.color.copy(t).lerp(new h.Color(o>.5?"#8d939b":"#ffffff"),o>.5?.45:.3)}var Zr=new h.MeshStandardMaterial({vertexColors:!0,roughness:.7,side:h.DoubleSide});function $o(e){let t=[];e.traverse(o=>{o!==e&&!o.visible&&!o.userData.keep&&t.push(o)});for(let o of t)o.parent&&o.parent.remove(o)}function en(e){let t=[];e.traverse(o=>t.push(o));for(let o of t){let s=o.children.filter(c=>c.isMesh&&!c.isSprite&&!c.userData.noMerge&&!c.children.length&&c.material&&!Array.isArray(c.material)&&!c.material.map&&!c.material.transparent&&c.visible);if(s.length<2)continue;let n=[];for(let c of s){c.updateMatrix();let i=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();for(let m of Object.keys(i.attributes))m!=="position"&&m!=="normal"&&i.deleteAttribute(m);i.applyMatrix4(c.matrix);let l=c.material.color,f=c.material.emissive||l,u=i.attributes.position.count,d=new Float32Array(u*3);for(let m=0;m<u;m++)d[m*3]=Math.min(1,l.r+f.r*.5),d[m*3+1]=Math.min(1,l.g+f.g*.5),d[m*3+2]=Math.min(1,l.b+f.b*.5);i.setAttribute("color",new h.BufferAttribute(d,3)),n.push(i)}let r=hs(n,!1);if(!r)continue;for(let c of s)o.remove(c);let a=new h.Mesh(r,Zr);a.castShadow=!0,a.receiveShadow=!0,o.add(a)}}var bo=.62;function ws({kind:e,acc:t="\u7121",hair:o="\u539F\u672C",glasses:s=null,skinColor:n=null,hairColor:r=null}){let a=Or(e);Wr(a),a.mats.mSkin.color.set(n??Ro(To.skin)),a.old||a.mats.mHair.color.set(r??Ro(To.hair)),a.mats.mTop.color.set(Ro(To.top)),a.mats.mBot.color.set(Ro(To.bottom)),Xr(a,t),Rs(a,o),a.glasses.visible=t==="\u8001\u5E2B"||(s??a.old),Yr(a),a.umb.userData.keep=1;for(let m of a.eyes)m.userData.noMerge=1;e0(a),$o(a.root),en(a.root);let c=new h.Group,i=new h.Group;i.scale.setScalar(bo),i.add(a.root),c.add(i),a.root.position.set(0,0,0);let l=(a.kid?.5:.74)*bo,f=new h.Mesh(new h.BoxGeometry(l*.6,l,l*.6),new h.MeshBasicMaterial({visible:!1}));f.position.y=l/2,c.add(f),a.ph=Math.random()*6,a.T=0,a.motion={sit:0,act:null,time:0,weight:0,requested:null,spent:!1,cover:0,talk:0,blush:1,yaw:0,target:new h.Vector3,origin:new h.Vector3,rotation:new h.Quaternion,ground:0};let d=(a.HB-bs(a)+(a.skirt?.visible?0:a.legL.position.y-.032*a.W))*bo*a.root.scale.y;return{obj:c,hit:f,h:l,d:a,kind:e,role:a.cur,kid:a.kid,old:a.old,man:a.man,sitDrop:d,get sitK(){return Ft(a.motion.sit)},receiveVisitSouvenir(m){if(!a.kid||a.old||m==="antlers")return!1;a.visitBalloons??=new Map;let R=a.visitBalloons.get(m);return R||(R=mo(m,.76),a.hold.add(R),a.visitBalloons.set(m,R)),a.visitBalloon&&(a.visitBalloon.visible=!1),a.visitBalloon=R,R.visible=!0,a.visitSouvenirLeft=36,a.acc.\u6C23\u7403?.[0]&&(a.acc.\u6C23\u7403[0].visible=!1),!0},canDo:m=>Mo(a,m,a.umb.visible),anim:(m,R)=>Qr(a,m,R)}}function Qr(e,t,o={}){e.T+=t;let s=e.T,n=o.walk,r=n?Math.sin(o.ph):0;e.hips.position.y=e.HB+(n?Math.abs(Math.cos(o.ph))*.015:0),e.body.rotation.z=n?Math.sin(o.ph)*.045:Math.sin(s*1.6+e.ph)*.015,e.legL.rotation.x=r*.6,e.legR.rotation.x=-r*.6;let a=!!(o.rain&&!e.push);e.umb.visible=a,e.push||o.pushCart?e.armL.rotation.x=e.armR.rotation.x=-1.1+r*.03:(e.armL.rotation.x=a?-.55+r*.05:-r*.7,e.armR.rotation.x=e.holding?r*.15:r*.7,e.armR.rotation.z=-.18),o.wave&&!e.push&&(e.armR.rotation.x=-.4,e.armR.rotation.z=-2.3+Math.sin(s*9)*.3);for(let i of e.armRigs)i.arm.position.copy(i.shoulder);e.head.position.y=.35*e.H+e.HR*.97,e.armL.rotation.y=e.armR.rotation.y=0,e.armL.rotation.z=.18,e.body.rotation.x=e.body.rotation.y=0,e.head.rotation.x=e.head.rotation.z=0,e.head.rotation.y=n||o.wave?0:Math.sin(s*.7+e.ph)*.25;let c=t0(e,t,o,a);if(e.visitSouvenirLeft>0&&(e.visitSouvenirLeft-=t,e.visitBalloon.rotation.z=.1+Math.sin(s*2)*.08,e.visitSouvenirLeft<=0&&(e.visitBalloon.visible=!1,e.cur==="\u6C23\u7403"&&e.acc.\u6C23\u7403?.[0]&&(e.acc.\u6C23\u7403[0].visible=!0))),(e.visitSouvenirLeft>0||o.balloonReach>0)&&(e.armR.rotation.x=-.53-.45*(o.balloonReach||0)+r*.07,e.armR.rotation.z=-.26),n0(e,t,o.face,c),e.holdL.quaternion.copy(e.armL.quaternion).invert(),e.hold.quaternion.copy(e.armR.quaternion).invert(),o0(e,c),e.push&&e.wheels)for(let i of e.wheels)i.rotation.x+=n?t*6:0;if(e.cur==="\u905B\u72D7"){let i=e.dog;i.legs.forEach((R,A)=>R.rotation.x=n?Math.sin(o.ph*1.3+(A%3?0:Math.PI))*.6:0),i.tail.rotation.z=Math.sin(s*9)*.5;let l=e.motion,f=e.root.getWorldPosition(l.origin).y;i.dog.position.y=l.sit>0?(l.ground-f)/(bo*e.root.scale.y):0,e.root.updateMatrixWorld(!0);let u=new h.Vector3(0,-.12*e.H,0);e.armR.localToWorld(u),e.root.worldToLocal(u);let d=new h.Vector3(0,.15,.1);i.dog.localToWorld(d),e.root.worldToLocal(d);let m=i.leash.geometry.attributes.position;m.setXYZ(0,u.x,u.y,u.z),m.setXYZ(1,d.x,d.y,d.z),m.needsUpdate=!0}if(e.cur==="\u6C23\u7403"){let i=e.acc.\u6C23\u7403&&e.acc.\u6C23\u7403[0];i&&i.userData.bob&&(i.userData.bob.position.x=Math.sin(s*1.7+e.ph)*.015)}}var Jr=new Set(["stand","look","sit","chat","whisper","pray","sweep","crouch","guard","handshake"]),$r={pray:4,handshake:1.5},ys=new Set(["\u62D0\u6756","\u83DC\u7C43","\u6C23\u7403"]),ms=new h.Vector3(0,-1,0),Ft=e=>e*e*(3-2*e),Zt=e=>h.MathUtils.clamp(e,0,1),bs=e=>e.skirt?.visible?.027:.044;function Mo(e,t,o){return Jr.has(t)?t==="stand"||t==="look"?!0:o?!1:e.push?t==="chat":e.cur==="\u905B\u72D7"?t==="sit"||t==="chat":e.cur==="\u6E05\u6F54\u968A\u54E1"?t==="sweep"||t==="chat":ys.has(e.cur)?t==="sit"||t==="chat"||t==="pray":t==="sweep"?!1:t==="guard"?e.cur==="\u8B66\u5BDF":t==="whisper"?e.kid&&!e.holding:e.holding?t==="sit"||t==="chat":!0:!1}function e0(e){let t=new Map;function o(n){let r=n.material;if(!t.has(r)){let a=r.color.clone().add((r.emissive||r.color).clone().multiplyScalar(.5));a.r=Math.min(1,a.r),a.g=Math.min(1,a.g),a.b=Math.min(1,a.b),t.set(r,T(a,{roughness:.7,side:h.DoubleSide}))}n.material=t.get(r),n.userData.noMerge=1}e.armRigs=[e.armL,e.armR].map(n=>{let[,r,a]=n.children;for(let i of[r,a])o(i);let c=p(n,new h.CapsuleGeometry(.023*e.W,.04*e.H,3,8),r.material);return c.visible=!1,c.userData.keep=c.userData.noMerge=1,{arm:n,sleeve:r,hand:a,forearm:c,shoulder:n.position.clone(),sleeveY:r.position.y,handY:a.position.y,start:new h.Vector3,reach:new h.Vector3,elbow:new h.Vector3,down:new h.Vector3,bend:new h.Vector3,dir:new h.Vector3,inverse:new h.Quaternion}});for(let n of[e.legL,e.legR]){let r=n.userData.L,{rt:a,rb:c}=n.userData,i=.51*r,[l,f]=[n.children[0],n.children.find(R=>R.position.y<-r)],u=h.MathUtils.lerp(a,c,.51);l.geometry.dispose(),l.geometry=new h.CylinderGeometry(a,u,i,8),l.position.y=-i/2-.005;let d=new h.Group;d.position.y=-i-.005;let m=n.children.filter(R=>R.isGroup&&R.visible);n.add(d),p(d,new h.CylinderGeometry(u,c,r-i,8),l.material,[0,-(r-i)/2,0]);for(let R of[f,...m])R.position.y-=d.position.y,d.add(R);o(l),n.userData.knee=d}if(e.skirt?.visible){o(e.skirt);let n=e.skirt.geometry,r=n.attributes.position,a=r.clone();for(let c=0;c<r.count;c++){let i=r.getY(c),l=Ft(Zt((.12-i)/.12)),f=r.getZ(c);a.setXYZ(c,r.getX(c)*(1+.05*l),i+.026*l*Math.max(0,f/.13),f+.065*l*Math.max(0,f/.13))}n.morphAttributes.position=[a],e.skirt.updateMorphTargets()}let s=e.acc[e.cur]?.[0];s?.parent===e.hold&&(e.poseProp={obj:s,position:s.position.clone(),rotation:s.rotation.clone()})}function Ho(e,t,o){let{arm:s,sleeve:n,hand:r,forearm:a,handY:c,sleeveY:i,start:l,reach:f,elbow:u,down:d,bend:m,dir:R,inverse:A}=e;if(n.position.y=i,n.scale.y=1,r.position.set(0,c,0),a.visible=!!(t&&o>.001),!a.visible)return;l.copy(r.position).applyQuaternion(s.quaternion).add(s.position).lerp(t,o),f.copy(l).sub(s.position);let C=-c,S=h.MathUtils.clamp(f.length(),.035,C*1.21);R.copy(f).normalize(),l.copy(s.position).addScaledVector(R,S),m.set(Math.sign(s.position.x),-.65,.12),m.addScaledVector(R,-m.dot(R)).normalize();let k=S*.5,P=Math.max(C*.605,k+.001);u.copy(R).multiplyScalar(k).addScaledVector(m,Math.sqrt(P*P-k*k)*o),s.quaternion.setFromUnitVectors(ms,d.copy(u).normalize()),A.copy(s.quaternion).invert(),r.position.copy(l).sub(s.position).applyQuaternion(A),u.applyQuaternion(A),f.copy(r.position).sub(u),n.position.y=h.MathUtils.lerp(i,u.y*.55,o),n.scale.y=h.MathUtils.lerp(1,.7,o),a.position.copy(u).addScaledVector(f,.5),a.quaternion.setFromUnitVectors(ms,R.copy(f).normalize()),a.scale.y=f.length()/.086}function t0(e,t,o,s){let n=e.motion,r=!!(o.sit&&Mo(e,"sit",s));n.sit===0&&(n.ground=e.cur==="\u905B\u72D7"?e.root.getWorldPosition(n.origin).y:0),n.sit=Zt(n.sit+(r?t:-t)/.9);let a=Ft(n.sit),c=!o.walk&&!o.wave&&Mo(e,o.act,s)&&(!a||o.act==="sit"||o.act==="chat"||o.act==="look")?o.act:null;c!==n.requested&&(n.requested=c,n.spent=!1),!n.act&&c&&!n.spent&&(n.act=c,n.time=0,n.spent=!0),n.act&&(n.time+=t);let i=$r[n.act]??1/0,l=!!(n.act&&c===n.act&&n.time<i),f=Mo(e,n.act,s);n.weight=Zt(n.weight+(l?t:-t)/.36),!n.weight&&!l&&(n.act=null);let u=f?Ft(n.weight):0,d=Math.min(n.time,i);n.talk=Zt(n.talk+(o.talk&&!e.push?t:-t)/.23);let m=!e.push&&!s&&!o.walk&&!o.wave;n.cover=Zt(n.cover+(o.cover&&m?t:-t)/.3);let R=Ft(n.talk),A=n.act==="look"||n.act==="chat"||n.act==="whisper"||n.act==="handshake"||n.act==="crouch",C=0;u&&A&&o.look&&(e.root.getWorldPosition(n.origin),e.root.getWorldQuaternion(n.rotation).invert(),n.target.set(o.look.x-n.origin.x,0,o.look.z-n.origin.z).applyQuaternion(n.rotation),n.target.lengthSq()>1e-5&&(C=h.MathUtils.clamp(Math.atan2(n.target.x,n.target.z),-.85,.85))),n.yaw=h.MathUtils.damp(n.yaw,C,7,t),e.head.rotation.y=h.MathUtils.lerp(e.head.rotation.y,n.yaw*.72,u&&A?u:0),u&&A&&!e.push&&(e.body.rotation.y=n.yaw*.23*u);let S=n.act==="crouch"?u:0;e.hips.position.y-=bs(e)*a+S*(e.legL.userData.L*.24+.012);for(let oe of[e.legL,e.legR]){let E=!!e.skirt?.morphTargetInfluences;oe.position.z=(E?.026:0)*a,oe.rotation.x=h.MathUtils.lerp(oe.rotation.x,-1.39,a)-.76*S,oe.userData.knee.rotation.x=(E?1.39:1.31)*a+1.46*S}e.skirt?.morphTargetInfluences&&(e.skirt.morphTargetInfluences[0]=Math.max(a,S*.67));let k=null,P=null,B=u,U=0,K=0,ne=.275*e.H,se=(oe,E,y)=>new h.Vector3(oe,E,y);switch(n.act){case"look":{let oe=(d+e.ph%1.8)%(3.25+e.ph%1.65),E=oe>2.15&&oe<3.15;e.head.rotation.y+=u*(E?0:.18*Math.sin(d*1.45)),E&&(e.head.rotation.x+=u*.29*Math.sin((oe-2.15)*Math.PI*2)**2),o.up&&(e.head.rotation.x-=u*o.up);break}case"chat":e.head.rotation.z-=n.yaw*.26*u*(1-R),e.head.rotation.x+=u*R*(.1+.055*Math.sin(d*3.5));break;case"whisper":e.body.rotation.z-=u*n.yaw*.33,e.head.rotation.z-=u*n.yaw*.2,e.head.rotation.x+=.15*u;break;case"pray":{let oe=Zt((d-.35)/3.25);e.head.rotation.x+=u*.36*Math.sin(oe*3*Math.PI)**2,u&&(e.armL.position.z=e.armR.position.z=.031*u,k=se(.027,ne,.142),P=se(-.027,ne,.142)),K=ys.has(e.cur)?u:0;break}case"sweep":U=u*Math.sin(d*4.6),e.body.rotation.y+=.31*U,e.body.rotation.x+=.11*u,e.armR.rotation.x-=.31*u,e.armR.rotation.z+=.46*U;break;case"crouch":e.head.rotation.x+=.19*u,e.body.rotation.x+=.13*u,e.armL.rotation.x-=.49*u,e.armR.rotation.x-=.49*u;break;case"guard":{e.head.rotation.y*=1-u,e.body.rotation.z*=1-u;let oe=d%(8+e.ph%4),E=oe>.55&&oe<1.85?Ft(Math.sin((oe-.55)*Math.PI/1.3)):0;E>.001&&(B*=E,e.head.rotation.x+=.26*B,e.head.rotation.z+=.28*B,e.head.position.y-=.027*B,e.armR.position.y+=.062*e.H*B,e.armR.position.z+=.026*B,P=se(-.137*e.W,.51*e.H,.1));break}case"handshake":u&&(P=se(-.105*e.W+.06*n.yaw,ne+.024*Math.sin(d*Math.PI*4/1.5),.141));break}let J=n.act==="whisper"?u:n.act==="chat"&&!e.push?u*R:0,N=Math.max(J,m?Ft(n.cover):0);if(N>.001){let oe=e.holding,E=oe?1:-1;e.head.rotation.x+=.13*N,e.head.rotation.z-=E*.06*N;let y=e.head.localToWorld(se(E*e.HR*.63,-e.HR*.78,e.HR*.75));e.body.worldToLocal(y),oe?k=y:P=y,B=N}return Ho(e.armRigs[0],k,B),Ho(e.armRigs[1],P,B),{park:K,sweep:U,face:l?n.act==="pray"?"calm":["chat","whisper","handshake"].includes(n.act)?"smile":void 0:void 0}}function o0(e,{park:t,sweep:o}){if(!e.poseProp)return;let{obj:s,position:n,rotation:r}=e.poseProp;if(s.position.copy(n),s.rotation.copy(r),t){let a=e.motion.target.set(-.225*e.W,.174*e.H,.095);e.body.localToWorld(a),e.hold.worldToLocal(a),s.position.lerp(a,t)}o&&(s.rotation.z+=o*.49)}function n0(e,t,o,{face:s}){let n=o??s??"normal",r=e.motion,a=n==="calm"||n==="laugh";e.mouth.visible=n!=="laugh",e.mouth.scale.x=n==="smile"?1.27:1,e.laugh.visible=n==="laugh",e.blink-=t;let c=e.blink<0&&!a;e.blink<-.12&&(e.blink=2.5+Math.random()*2.5);for(let u of e.eyes)u.visible=!a,u.scale.y=c?.003:e.kid?.021*.17/.15:.021;for(let u of e.closedEyes)u.visible=a,u.rotateZ((n==="calm"?Math.PI:0)-(u.userData.lidAngle||0)),u.userData.lidAngle=n==="calm"?Math.PI:0;let i=n==="laugh"?1.34:n==="smile"?1.17:1,l=t*.34/.2;r.blush+=h.MathUtils.clamp(i-r.blush,-l,l);let f=e.HR/.15*r.blush;for(let u of e.cheeks)u.scale.x=.03*f,u.scale.y=.018*f}var he=st(Xe("three"));function sn(e,t){let o=document.createElement("canvas");return o.width=o.height=e,t(o.getContext("2d"),e),new he.CanvasTexture(o)}var tn=new Map;function zt(e){if(tn.has(e))return tn.get(e);let t=e==="linen",o=e==="sleeve",s=sn(96,(r,a)=>{r.fillStyle=t?"#e8e8e8":"#c2c2c2",r.fillRect(0,0,a,a);for(let c=0;c<a;c+=8)for(let i=0;i<a;i+=8){r.fillStyle=t?"#d1d1d1":"#909090";let l=(i+(c%16?4:0))%a;r.fillRect(l,c,4,5),r.fillStyle=t?"#fff":"#ddd",r.fillRect(l,c,4,2)}});s.wrapS=s.wrapT=he.RepeatWrapping,s.anisotropy=4,s.repeat.set(t?4:o?5:10,t?4:o?2:3);let n=new he.MeshStandardMaterial({color:t?"#fff0d5":"#a34c59",map:s,bumpMap:s,bumpScale:t?65e-5:.0014,roughness:.95});return tn.set(e,n),n}function gs(){let e=sn(256,t=>{t.lineCap="round",t.lineJoin="round",t.strokeStyle="#f8ca6a",t.fillStyle="#eeb24e",t.lineWidth=8,t.beginPath(),t.ellipse(111,109,69,58,0,0,2*Math.PI),t.stroke();for(let o of[25,48])t.beginPath(),t.ellipse(111,109,o,58,0,0,2*Math.PI),t.stroke();t.beginPath(),t.arc(111,33,11,0,2*Math.PI),t.stroke();for(let[o,s,n,r]of[[87,45,48,9],[84,167,54,9],[101,178,20,8]])t.fillRect(o,s,n,r);for(let o=-2;o<=2;o++)t.beginPath(),t.moveTo(111+3*o,187),t.lineTo(111+8*o,225),t.stroke();t.beginPath();for(let o=0;o<8;o++){let s=o*Math.PI/4-Math.PI/2,n=o%2?8:23,r=201+Math.cos(s)*n,a=45+Math.sin(s)*n;o?t.lineTo(r,a):t.moveTo(r,a)}t.closePath(),t.fill(),t.fillStyle="#fff0a8";for(let o=0;o<35;o++){let s=o*Math.PI*2/35;t.fillRect(111+69*Math.cos(s),109+58*Math.sin(s),2,2)}});return e.colorSpace=he.SRGBColorSpace,e}var s0=new he.SphereGeometry(1,14,10),Mt=T("#e9a94e",{roughness:.42,metalness:.28}),xs=T("#a62527",{roughness:.8}),so=T("#fff2d9",{roughness:1}),Ms=T("#f4c5a5",{roughness:.92}),Hs=T("#80543b"),on=T("#39231c"),it=(e,t,o,s)=>p(e,s0,t,o,[0,0,0],s),Lt=(e,t,o,s,n=Math.max(12,t.length*2))=>p(e,new he.TubeGeometry(new he.CatmullRomCurve3(t.map(r=>new he.Vector3(...r))),n,o,6,!1),s);function r0(){let e=new he.Group;it(e,so,[0,.032,0],[.049,.05,.036]),it(e,so,[0,.089,.005],[.064,.061,.048]),it(e,Ms,[0,.085,.045],[.045,.042,.017]);for(let t of[-1,1]){let o=it(e,Ms,[t*.057,.083,.01],[.025,.013,.018]);o.rotation.z=t*-.35,it(e,so,[t*.051,.111,.024],[.021,.024,.022]),it(e,on,[t*.016,.087,.059],[.0048,.0065,.003]),it(e,so,[t*.017-.001,.089,.062],[.0018,.0018,.001]),it(e,T("#df8e82"),[t*.027,.079,.056],[.007,.004,.0025]),it(e,Hs,[t*.025,-.01,.012],[.014,.012,.015]),it(e,Hs,[t*.045,.025,.016],[.014,.016,.011]);let s=[];for(let n=0;n<=21;n++){let r=n/21,a=.35+r*Math.PI*1.68,c=.022*(1-.78*r);s.push([t*(.049+c*Math.cos(a)),.12+c*Math.sin(a),.019+r*.01])}Lt(e,s,.008,Mt)}for(let[t,o,s]of[[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]])it(e,so,[t,o,s],[.018,.018,.016]);it(e,xs,[0,.028,.015],[.046,.032,.03]),Lt(e,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,Mt);for(let t of[.023,.039]){it(e,Mt,[0,t,.046],[.0055,.003,.0026]);for(let o of[-1,1]){let s=it(e,Mt,[o*.009,t,.045],[.006,.0028,.002]);s.rotation.z=.35*o}}return it(e,on,[0,.077,.061],[.0032,.0023,.002]),Lt(e,[[-.008,.072,.06],[-.004,.07,.061],[0,.075,.062],[.004,.07,.061],[.008,.072,.06]],.0014,on),e}function go(){let e=new he.Group;e.name="\u7D05\u8863\u96D9\u7F8A\u9AEE\u7B8D";let t=n=>new he.Vector3(.245*Math.cos(n),.038+.218*Math.sin(n),.074+.012*Math.sin(n)),o=Array.from({length:37},(n,r)=>t(-.2+r*(Math.PI+.4)/36).toArray());Lt(e,o,.015,zt("sleeve"));let s=[];for(let n of[-1,1]){let r=t(n<0?2.17:.97),a=new he.Group;a.position.copy(r),a.userData.keep=1,e.add(a);let c=[];for(let u=0;u<=28;u++){let d=u/28,m=d*7*Math.PI;c.push([.011*Math.cos(m)+n*.027*d,.054*d,.011*Math.sin(m)])}Lt(a,c,.0031,Mt);let i=r0();i.position.set(n*.028,.071,0),a.add(i);let l=t(n<0?2.87:.27),f=p(e,new he.CylinderGeometry(.016,.016,.005,14),Mt,[l.x,l.y-.014,l.z+.018],[Math.PI/2,0,0]);p(f,new Te(.009,.009,.001,1,3e-4),xs,[0,.003,0],[Math.PI/2,0,0]),s.push({pivot:a,s:n})}return e.userData.animate=(n,r)=>{s.forEach(({pivot:a,s:c})=>{a.rotation.z=-c*.19+Math.sin(n*(r?9:3.4)+c*.8)*(r?.14:.038),a.rotation.x=Math.sin(n*4+c)*.047})},e}function nn(e){let t=sn(96,(o,s)=>{let n=s/2;if(e==="halo"){let r=o.createRadialGradient(n,n,8,n,n,n);r.addColorStop(0,"rgba(255,201,111,.53)"),r.addColorStop(.42,"rgba(255,177,80,.29)"),r.addColorStop(1,"rgba(255,151,47,0)"),o.fillStyle=r,o.fillRect(0,0,s,s);return}if(o.fillStyle="#ffe5a0",e==="plum"){for(let r=0;r<5;r++){let a=r*Math.PI*2/5-Math.PI/2;o.beginPath(),o.ellipse(n+17*Math.cos(a),n+17*Math.sin(a),17,12,a,0,Math.PI*2),o.fill()}o.fillStyle="#cb7236",o.beginPath(),o.arc(n,n,8,0,Math.PI*2),o.fill()}else{o.beginPath();for(let r=0;r<8;r++){let a=r*Math.PI/4,c=r%2?7:34,i=n+Math.cos(a)*c,l=n+Math.sin(a)*c;r?o.lineTo(i,l):o.moveTo(i,l)}o.closePath(),o.fill()}});return t.colorSpace=he.SRGBColorSpace,t}function Ss(e,t){let o=new he.Group;o.name="\u4E00\u822C\u6728\u661F\u5149\u5C3E",e.add(o);let s=23,n=(d,m,R)=>{let A=new he.BufferGeometry,C=new Float32Array((s+1)*6),S=[],k=[];for(let K=0;K<=s;K++)if(S.push(K/s,0,K/s,1),K<s){let ne=K*2;k.push(ne,ne+2,ne+1,ne+2,ne+3,ne+1)}let P=new he.BufferAttribute(C,3).setUsage(he.DynamicDrawUsage);A.setAttribute("position",P),A.setAttribute("uv",new he.Float32BufferAttribute(S,2)),A.setIndex(k);let B=new he.ShaderMaterial({side:he.DoubleSide,transparent:!0,depthWrite:!1,uniforms:{tint:{value:new he.Color(d)}},vertexShader:"varying vec2 trailUV; void main(){trailUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 trailUV; uniform vec3 tint; void main(){
        float edge=1.-abs(2.*trailUV.y-1.);
        float alpha=pow(edge,1.5)*pow(1.-trailUV.x,1.45)*smoothstep(0.,.09,trailUV.x);
        gl_FragColor=vec4(tint,alpha);
        #include <colorspace_fragment>
      }`}),U=new he.Mesh(A,B);return U.frustumCulled=!1,o.add(U),{attribute:P,offset:m,width:R}},r=[n("#ffe3a0",.003,.014),n("#df6948",-.013,.019)],a=(d,m=o)=>{let R=new he.Sprite(new he.SpriteMaterial({map:d,transparent:!0,depthWrite:!1,toneMapped:!1}));return m.add(R),R},c=a(nn("halo"),t);c.scale.setScalar(.29);let i=nn("star"),l=[a(i),a(i),a(i)],f=a(nn("plum")),u=Array.from({length:5},()=>a(i));return{root:o,halo:c,tick(d,m,R){for(let{attribute:U,offset:K,width:ne}of r){for(let se=0;se<=s;se++){let J=se/s,N=d-.84*J,[oe,E,y]=R(N,m-.35*J),M=ne*(1-.87*J);U.setXYZ(se*2,oe+Math.cos(N)*M,E+K+M*.4,y+Math.sin(N)*M),U.setXYZ(se*2+1,oe-Math.cos(N)*M,E+K-M*.4,y-Math.sin(N)*M)}U.needsUpdate=!0}l.forEach((U,K)=>{let[ne,se,J]=R(d-.22-K*.22,m-.13*K);U.position.set(ne,se+.039*Math.sin(m*3+K),J),U.scale.setScalar(.026-.004*K),U.material.opacity=.4+.22*Math.sin(m*4+K*1.8)});let A=(m+1.1)%6.8,C=A<.83;f.visible=C;for(let U of u)U.visible=C;if(!C)return;let[S,k,P]=R(d-.47,m-.22),B=Math.sin(Math.PI*A/.83);f.position.set(S,k+.052+A*.033,P),f.scale.setScalar(.051+A*.026),f.material.opacity=.87*B,u.forEach((U,K)=>{let ne=K*Math.PI*2/5,se=.026+A*.082;U.position.set(S+se*Math.cos(ne),k+.053+se*Math.sin(ne),P+.012),U.scale.setScalar(.013),U.material.opacity=.52*B})}}}function xo({suspension:e=!0}={}){let t=new he.Group;t.name="\u6728\u661F\u4E0B\u7684\u5C0F\u7D05\u71C8\u7C60",t.position.y=-.066;let o=new he.Group;t.add(o);let s=T("#e84229",{roughness:.62,emissive:"#9c2412",emissiveIntensity:.32});e&&Lt(t,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,Mt),o.position.y=-.024,it(o,s,[0,-.028,0],[.029,.025,.029]);for(let n of[-.008,-.048])p(o,new he.CylinderGeometry(.015,.015,.006,16),Mt,[0,n,0]);for(let n=0;n<8;n++){let r=n*Math.PI/4,a=[];for(let c=0;c<=10;c++){let i=.21*Math.PI+c*.58*Math.PI/10,l=.0295*Math.sin(i);a.push([l*Math.cos(r),-.028+.025*Math.cos(i),l*Math.sin(r)])}Lt(o,a,.00135,Mt)}it(o,Mt,[0,-.054,0],[.006,.005,.006]);for(let n=0;n<5;n++){let r=n/5*Math.PI*2;Lt(o,[[.003*Math.cos(r),-.055,.003*Math.sin(r)],[.005*Math.cos(r),-.067,.005*Math.sin(r)]],.0012,Mt)}return t}var qt=T("#f4ca72",{metalness:.25,roughness:.4,emissive:"#ffb844",emissiveIntensity:1.15}),vs=T("#553420",{roughness:.85});function ro(e,t,o,s=qt,n=!1){let r=new Be.CatmullRomCurve3(t.map(a=>new Be.Vector3(...a)),n);return p(e,new Be.TubeGeometry(r,Math.max(16,t.length*3),o,6,n),s)}function a0(e,t,o,s){let n={2:[[-.018,.048],[-.016,.062],[0,.068],[.017,.058],[.016,.041],[-.018,.003],[.02,.003]],7:[[-.02,.066],[.022,.066],[.011,.045],[-.011,0]]};if(t===0){let r=Array.from({length:24},(a,c)=>{let i=c*Math.PI/12;return[o+.02*Math.cos(i),s+.034+.034*Math.sin(i),.088]});ro(e,r,.0048,qt,!0)}else ro(e,n[t].map(([r,a])=>[o+r,s+a,.088]),.0048);ro(e,[[o,s-.003,.085],[o,s-.022,.08]],.0024)}function So(){let e=new Be.Group;e.name="2027\u91D1\u661F\u9234\u943A\u9AEE\u7B8D";let t=zt("sleeve").clone();t.color.set("#963b4a");let o=l=>[.247*Math.cos(l),.035+.225*Math.sin(l),.074];ro(e,Array.from({length:43},(l,f)=>o(-.18+f*(Math.PI+.36)/42)),.013,t);let s=[];for(let l of[-1,1]){let f=l<0?2.23:.91,u=o(f),d=new Be.Group;d.position.set(...u),d.userData.keep=1,e.add(d);let m=Array.from({length:37},(C,S)=>{let k=S/36,P=k*Math.PI*8;return[l*.027*k+.009*Math.cos(P),k*.055,.009*Math.sin(P)]});ro(d,m,.0025);let R=new Be.Shape;for(let C=0;C<10;C++){let S=C*Math.PI/5+Math.PI/2,k=C%2?.021:.045,P=Math.cos(S)*k,B=Math.sin(S)*k;C?R.lineTo(P,B):R.moveTo(P,B)}R.closePath(),p(d,new Be.ExtrudeGeometry(R,{depth:.009,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1,steps:1}),qt,[l*.027,.099,-.003]),s.push({pivot:d,side:l});let A=new Be.Group;A.position.set(...o(l<0?2.91:.23)),e.add(A),p(A,new Be.TorusGeometry(.007,.002,5,12),qt,[0,-.017,.009]),p(A,new Be.SphereGeometry(.017,16,10),qt,[0,-.04,.009],[0,0,0],[1,1.08,1]),p(A,new Be.TorusGeometry(.017,.002,5,16),qt,[0,-.044,.009],[Math.PI/2,0,0]),p(A,new Be.BoxGeometry(.0025,.012,.001),vs,[0,-.047,.0255]),p(A,new Be.SphereGeometry(.0036,8,6),vs,[0,-.042,.0255])}[2,0,2,7].forEach((l,f)=>a0(e,l,-.086+f*.057,.277-Math.abs(f-1.5)*.005)),e.traverse(l=>{l.isMesh&&l.material===qt&&(l.userData.noMerge=1)});let n=document.createElement("canvas");n.width=n.height=64;let r=n.getContext("2d"),a=r.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(255,212,116,.33)"),a.addColorStop(.38,"rgba(255,190,69,.13)"),a.addColorStop(1,"rgba(255,176,47,0)"),r.fillStyle=a,r.fillRect(0,0,64,64);let c=new Be.CanvasTexture(n),i=new Be.MeshBasicMaterial({map:c,transparent:!0,depthWrite:!1,toneMapped:!1,side:Be.DoubleSide});for(let{pivot:l,side:f}of s)p(l,new Be.PlaneGeometry(.145,.145),i,[f*.027,.099,-.013]);for(let l=0;l<4;l++)p(e,new Be.PlaneGeometry(.09,.11),i,[-.086+l*.057,.307,.072]);return e.userData.animate=(l,f)=>{for(let{pivot:u,side:d}of s)u.rotation.z=-d*.17+Math.sin(l*(f?8:3)+d)*(f?.11:.035),u.rotation.x=Math.sin(l*3.2+d)*.032},e}function vo(e=new Date){let t=St(e);if(t==="newyear")return!0;if(t!=="xmas")return!1;if((typeof location>"u"?null:new URLSearchParams(location.search))?.get("countdown")==="2027")return!0;let s=e.getFullYear(),n=e.getMonth(),r=e.getDate();return s===2026&&n===11&&r>=26||s===2027&&n===0&&r===1}var g=st(Xe("three"));var Ae=st(Xe("three"));var an=.56;function Ao(e,t,o,s=an){$o(e),en(e);let n=new Ae.Group,r=new Ae.Group;r.scale.setScalar(s),r.add(e),n.add(r);let a=o*s,c=new Ae.Mesh(new Ae.BoxGeometry(a*.55,a,a*.55),new Ae.MeshBasicMaterial({visible:!1}));return c.position.y=a/2,n.add(c),{obj:n,hit:c,h:a,...t}}var Gs=e=>e[Math.floor(Math.random()*e.length)];var i0={clap:2.6,handshake:1.5,proud:4,pray:4,pat:6},c0=new Set(["clap","handshake","proud","crouch","pray","waitdoor","dance","pat"]),As=new Set(["chat","icecream"]),rn=e=>e*e*(3-2*e),Qt=Ae.MathUtils.clamp;function Go(e,t,o){let s=new Map;function n(r){if(!r.isMesh||r.material.map||r.material.transparent)return;r.userData.noMerge=1;let a=r.material;if(!s.has(a)){let c=a.color.clone().add((a.emissive??a.color).clone().multiplyScalar(.5));c.r=Math.min(1,c.r),c.g=Math.min(1,c.g),c.b=Math.min(1,c.b),s.set(a,T(c,{roughness:.7,side:Ae.DoubleSide}))}r.material=s.get(a)}for(let r of e)for(let a of r.children)(a.position.y<-.19||a.geometry?.type==="CapsuleGeometry")&&n(a);for(let r of t)for(let a of r.children)a.position.y<=-.149&&n(a);o&&n(o)}function Co(e,{body:t,head:o,arms:s,legs:n,skin:r,avery:a,expressions:c,face:i,radius:l,dress:f,headwear:u}){e.bowBody=t;let d=e.anim,m=new Ae.Vector3(0,-1,0),R=(_,V,Y)=>new Ae.Vector3(_,V,Y),A=s.map((_,V)=>{let Y=a?-.215:-.222,fe=new Ae.Group;fe.name=V===0?"VIP palm +X":"VIP palm -X",fe.position.y=Y;let re=_.children.filter(Ce=>Ce.position.y<-.19);_.add(fe);for(let Ce of re)Ce.position.y-=Y,fe.add(Ce);let O=_.children.find(Ce=>Ce.geometry?.type==="CapsuleGeometry"),ie=O?.position.y,Z=p(_,new Ae.CapsuleGeometry(a?.032:.028,.064,4,12),O?.material??r);return Z.visible=!1,{arm:_,palm:fe,handY:Y,upper:O,restY:ie,forearm:Z,side:V===0?1:-1}}),C=n.map(_=>_.position.clone()),S=new Ae.Vector3(0,0,1),k=R(0,C[0].y,0),P=new Ae.Quaternion,B=n.map(_=>{let V=new Ae.Group;V.position.y=-.12;let Y=_.children.filter(fe=>fe.position.y<=-.149);_.add(V);for(let fe of Y)fe.position.y+=.12,V.add(fe);return V}),U=new Ae.Group;A[1].palm.add(U),p(U,new Ae.ConeGeometry(.038,.096,14),T("#bb8268"),[0,.012,.038],[0,0,Math.PI]),p(U,new Ae.SphereGeometry(.043,16,12),T("#ebafbc"),[0,.071,.038]),U.scale.setScalar(a?.83:1),U.visible=!1;let K=new Ae.Group;A[1].palm.add(K);let ne=new Map,se,J,N=0,oe=!1;function E(){J&&(J.visible=!1,J===se&&u&&(u.visible=oe))}e.receiveVisitSouvenir=_=>{if(E(),_==="antlers")se||(se=ls(l*(a?1.24:1.16)),o.add(se)),oe=u?.visible??!1,u&&(u.visible=!1),J=se;else{if(!ne.has(_)){let V=mo(_,a?1.03:1.13);K.add(V),ne.set(_,V)}J=ne.get(_)}return J.visible=!0,N=36,!0};let y=0,M,H=0,b=0,I,z=0,W=0,Ee=0;function $(_,V,Y,fe=!1){let{arm:re,palm:O,handY:ie,upper:Z,restY:Ce,forearm:ve,side:qe}=_;if(O.position.set(0,ie,0),O.quaternion.identity(),Z&&(Z.position.y=Ce,Z.scale.y=1),ve.visible=!!(V&&Y>.001),!ve.visible)return;let We=O.position.clone().applyQuaternion(re.quaternion).add(re.position).lerp(V,Y),dt;if(fe){let G=a?.112:.115,D=-ie-G,j=We.clone().sub(re.position),pe=Qt(j.length(),.025,G+D-.004),ue=j.normalize();We.copy(re.position).addScaledVector(ue,pe);let De=R(qe*.65,-1,.05);De.addScaledVector(ue,-De.dot(ue)).normalize();let Ie=(G**2-D**2+pe**2)/(2*pe),Pe=Math.sqrt(Math.max(0,G**2-Ie**2));dt=re.position.clone().addScaledVector(ue,Ie).addScaledVector(De,Pe)}else dt=re.position.clone().lerp(We,.43),dt.x+=qe*.08*Y,dt.y-=.075*Y,dt.z+=.04*Y;let Je=dt.clone().sub(re.position);re.quaternion.setFromUnitVectors(m,Je.clone().normalize());let Ze=re.quaternion.clone().invert(),at=We.sub(re.position).applyQuaternion(Ze),ct=Je.applyQuaternion(Ze),$e=at.clone().sub(ct);Z&&(Z.position.y=Ae.MathUtils.lerp(Ce,-Je.length()/2,fe?1:Y),Z.scale.y=Ae.MathUtils.lerp(1,Je.length()/.17,fe?1:Y)),ve.position.copy(ct).addScaledVector($e,.5),ve.quaternion.setFromUnitVectors(m,$e.clone().normalize()),ve.scale.y=$e.length()/.12,O.position.copy(at),O.quaternion.copy(Ze)}e.canHoldHand=_=>_>0||!(N>0&&J!==se),e.holdHand=(_,V,Y)=>{$(A[_>0?0:1],t.worldToLocal(V.clone()),Y,!0)},e.sitDrop=.125,e.sitK=0,e.anim=(_,V)=>{let Y=V.act??(V.cheer?"clap":void 0),re=(c0.has(Y)||As.has(Y))&&(a?!["handshake","proud"].includes(Y):Y!=="waitdoor")&&!V.walk&&(!V.sit&&y===0||As.has(Y))?Y:void 0;re!==I&&(I=void 0),!M&&re&&re!==I&&(M=re,I=re,H=0),M&&(H+=_);let O=i0[M]??1/0,ie=re===M&&!!M&&H<O;b=Qt(b+(ie?_:-_)/.45,0,1);let Z=rn(b);!ie&&b===0&&(M=void 0);let Ce=Math.min(H,O),ve=M==="chat",qe=V.cover&&!ve,Ke=qe?"laugh":ie?{clap:"laugh",handshake:"smile",proud:"smile",crouch:"laugh",pat:"laugh",pray:"calm",chat:"smile",dance:"smile"}[M]:void 0;if(c.tick(_,V.wave,V.face,Ke),d(_,V),t.position.x=0,t.rotation.x=t.rotation.y=o.rotation.x=0,n.forEach((G,D)=>{G.position.copy(C[D]),G.rotation.y=G.rotation.z=0}),y=Qt(y+(V.sit?_:-_)/.9,0,1),e.sitK=V.seatBlend??rn(y),e.sitK>0){for(let G of n)G.rotation.x=Ae.MathUtils.lerp(G.rotation.x,-1.48,e.sitK);t.position.y+=.115*e.sitK;for(let G of s)G.rotation.x-=.35*e.sitK}let We=0;if(!!(V.look&&["chat","handshake","crouch","waitdoor","pat"].includes(M))){let G=e.obj.getWorldPosition(R(0,0,0)),D=e.obj.getWorldQuaternion(new Ae.Quaternion).invert(),j=R(V.look.x-G.x,0,V.look.z-G.z).applyQuaternion(D);We=Qt(Math.atan2(j.x,j.z),-.9,.9)}Ee=Ae.MathUtils.damp(Ee,We,7,_),t.rotation.y=Ee*.24*Z,o.rotation.y+=Ee*.7*Z;let Je,Ze;z=Qt(z+(qe?_:-_)/.45,0,1),W=Qt(W+(V.talk?_:-_)/.45,0,1);let at=Z,ct=a?.45:.46;for(let G of B)G.rotation.x=0;switch(f&&(f.morphTargetInfluences[0]=M==="crouch"||M==="pat"?Z:0),M){case"clap":{let G=.036+.065*(.5+.5*Math.cos(Ce*Math.PI*4));Je=R(G,ct,.207),Ze=R(-G,ct,.207);break}case"handshake":{let G=Math.sin(Ce*Math.PI*4/1.5);s[1].rotation.x-=Z*(1.05+.14*G),s[1].rotation.z+=Z*.16;break}case"proud":Je=R(.163,.348,.048),Ze=R(-.163,.348,.048),o.rotation.x=-.14*Z;break;case"icecream":Ze=R(a?-.16:-.178,.345+.063*(.5+.5*Math.sin(Ce*1.5)),.143);break;case"crouch":t.position.y-=.068*Z;for(let G of n)G.rotation.x-=.77*Z;for(let G of B)G.rotation.x=1.55*Z;o.rotation.x=.18*Z,Je=R(.122,.294,.155),Ze=R(-.122,.294,.155);break;case"pat":{t.position.y-=.068*Z;for(let G of n)G.rotation.x-=.77*Z;for(let G of B)G.rotation.x=1.55*Z;o.rotation.x=.26*Z,Je=R(.122,.294,.155),Ze=R(-.07,.25+.03*(.5+.5*Math.sin(Ce*6)),.27);break}case"pray":{Je=R(.035,ct+.044,.175),Ze=R(-.035,ct+.044,.175),o.rotation.x=.27*Z*(.5-.5*Math.cos(Ce*Math.PI*1.5));break}case"waitdoor":{let G=.5-.5*Math.cos(Ce*.68);o.rotation.y+=Z*(.42*Math.sin(Ce*1.6)*(1-G)+Ee*.25*G);break}case"chat":t.rotation.z+=.026*Z*Math.sin(Ce*2+(a?Math.PI:0)),o.rotation.z-=Ee*.15*Z*(1-W),o.rotation.x=Z*(.045+.028*W)*Math.sin(Ce*2.6);break;case"dance":{let G=Ce*2.55+(a?.34:0),D=Z*.23*Math.sin(G),j=t.rotation.z;t.position.add(k.clone().sub(k.clone().applyAxisAngle(S,D)).applyAxisAngle(S,j)),t.rotation.z+=D,P.setFromAxisAngle(S,-D);for(let ue of n)ue.position.sub(k).applyQuaternion(P).add(k),ue.quaternion.premultiply(P);o.rotation.z-=D*.34;let pe=Math.cos(G);s[0].rotation.z+=Z*(.25+.17*pe),s[1].rotation.z-=Z*(.25-.17*pe),s[0].rotation.x-=Z*(.16+.2*pe),s[1].rotation.x-=Z*(.16-.2*pe);break}}let $e=rn(z);if($e>0){o.rotation.x+=$e*.17,o.rotation.z-=$e*.07;let G=i.localToWorld(R(-l*.6,-l*.69,l*.78));Ze=t.worldToLocal(G),at=$e}if(N>0&&(N-=_,N<=0&&E()),N>0&&J!==se||V.balloonReach>0){let G=V.balloonReach||0;Ze=R(a?-.147:-.157,.24+.045*G,.105+.085*G),at=1}$(A[0],Je,Z),$(A[1],Ze,at,$e>0),K.quaternion.copy(A[1].arm.quaternion).multiply(A[1].palm.quaternion).invert(),N>0&&J!==se&&(J.rotation.z=.12+Math.sin(V.ph||0)*.06),U.visible=Y==="icecream"&&M==="icecream"&&ie}}var Se=st(Xe("three"));function Po({originalMouth:e,P:t,HR:o,face:s,mInk:n,mouthPitch:r,lashes:a=!1}){let c={\u539F\u7248:e,\u5FAE\u7B11:e,\u9589\u773C:e};function i(A,C,S,k,P=.003){let B=t(A,C),U=new Se.Quaternion().setFromUnitVectors(new Se.Vector3(0,0,1),B.clone().normalize());return new Se.Vector3(S,k,0).applyQuaternion(U).add(B).normalize().multiplyScalar(o+P)}function l(A,C,S,k,P){let B=S.map(J=>new Se.Vector2(...J));B[0].distanceTo(B.at(-1))<1e-7&&B.pop();let U=Se.ShapeUtils.triangulateShape(B,[]),K=[];for(let J of U){let M=function(H,b){let I=H/y,z=b/y;return i(A,C,N.x+(oe.x-N.x)*I+(E.x-N.x)*z,N.y+(oe.y-N.y)*I+(E.y-N.y)*z,P).toArray()},[N,oe,E]=J.map(H=>B[H]),y=8;for(let H=0;H<y;H++)for(let b=0;b<y-H;b++)K.push(...M(H,b),...M(H+1,b),...M(H,b+1)),H+b<y-1&&K.push(...M(H+1,b),...M(H+1,b+1),...M(H,b+1))}let ne=new Se.BufferGeometry;ne.setAttribute("position",new Se.Float32BufferAttribute(K,3)),ne.computeVertexNormals();let se=new Se.Mesh(ne,new Se.MeshBasicMaterial({color:k,side:Se.DoubleSide}));return s.add(se),se}function f(A,C){let S=new Se.Group;s.add(S);let k=l(0,r,A,"#793b2c",.004);if(S.add(k),C){let P=l(0,r,C,"#e77e68",.005);S.add(P)}return S}let u=new Se.Shape;u.moveTo(-.042,-.018),u.quadraticCurveTo(0,-.032,.042,-.018),u.bezierCurveTo(.039,-.052,.022,-.072,0,-.073),u.bezierCurveTo(-.022,-.072,-.039,-.052,-.042,-.018),u.closePath();let d=new Se.Shape;d.moveTo(-.025,-.057),d.quadraticCurveTo(0,-.043,.025,-.057),d.quadraticCurveTo(.015,-.07,0,-.07),d.quadraticCurveTo(-.015,-.07,-.025,-.057),d.closePath(),c.\u958B\u5FC3\u5927\u7B11=f(u.getPoints(24).map(A=>[A.x,A.y]),d.getPoints(24).map(A=>[A.x,A.y]));let m=[];for(let A of[-1,1]){let C=Array.from({length:25},(k,P)=>{let B=(P/24*2-1)*.023;return i(A*.33,-.03,B,.014*(1-(B/.023)**2)-.005,.006)}),S=new Se.Mesh(new Se.TubeGeometry(new Se.CatmullRomCurve3(C),32,.0045,8,!1),n);if(s.add(S),m.push(S),a){let k=[i(A*.33,-.03,A*.021,-.004,.006),i(A*.33,-.03,A*.031,.003,.006),i(A*.33,-.03,A*.036,.009,.006)],P=new Se.Mesh(new Se.TubeGeometry(new Se.CatmullRomCurve3(k),12,.003,8,!1),n);s.add(P),m.push(P)}}let R=[-1,1].map(A=>{let C=Array.from({length:17},(k,P)=>{let B=P/8-1;return i(A*.33,-.03,B*.024,.012*B*B-.009,.007)}),S=new Se.Mesh(new Se.TubeGeometry(new Se.CatmullRomCurve3(C),20,.0038,6,!1),n);return s.add(S),S});return{mouths:c,smileEyes:m,calmEyes:R}}var cn={normal:"\u539F\u7248",smile:"\u5FAE\u7B11",laugh:"\u958B\u5FC3\u5927\u7B11",calm:"\u9589\u773C"};function Io(e){let t="\u539F\u7248",o="\u539F\u7248",s=0;return e(t),{react(n,r=3){Object.values(cn).includes(n)&&(s=Math.max(0,r),o=t=n,e(t))},tick(n,r,a,c){s=Math.max(0,s-n);let i=cn[a]??cn[c]??(r?"\u958B\u5FC3\u5927\u7B11":s>0?o:"\u539F\u7248");i!==t&&(t=i,e(i))}}}var Et=st(Xe("three"));var l0="#3e4c32",ko="#f1dfb7",ln=new Map;function un(e,t){if(!ln.has(e)){let o=document.createElement("canvas");o.width=o.height=256,t(o.getContext("2d"));let s=new Et.CanvasTexture(o);s.colorSpace=Et.SRGBColorSpace,ln.set(e,s)}return ln.get(e)}function Cs(e,t,o,s){e.save(),e.translate(t,o),e.strokeStyle=ko,e.lineWidth=Math.max(2,s*.15),e.lineCap="round",e.beginPath();for(let n=0;n<6;n++)e.moveTo(0,0),e.lineTo(0,-s),e.moveTo(-s*.28,-s*.69),e.lineTo(0,-s*.45),e.lineTo(s*.28,-s*.69),e.rotate(Math.PI/3);e.stroke(),e.restore()}function fn(e=!1){let t=un(e?"\u8896\u91DD\u7E54":"\u8863\u8EAB\u91DD\u7E54",o=>{o.fillStyle=l0,o.fillRect(0,0,256,256);let s=e?8:4;for(let n=0;n<256;n+=s){o.fillStyle=n%(s*4)===0?"#465338":"#34432d",o.fillRect(n,0,1,256),o.strokeStyle="rgba(201,216,169,.10)",o.lineWidth=1,o.beginPath();for(let r=0;r<256;r+=8)o.moveTo(n+1,r+2),o.lineTo(n+s*.5,r+6),o.lineTo(n+s-1,r+2);o.stroke()}if(e)for(let n of[32,96,160,224])o.save(),o.translate(n,85),o.scale(.38,1),Cs(o,0,0,30),o.restore()});return T("#ffffff",{map:t,roughness:.87})}function Ps(){return un("\u8056\u8A95\u6A39\u8207\u96EA\u82B1",e=>{for(let[t,o]of[[29,12],[72,15],[128,20],[184,15],[227,12]])Cs(e,t,47,o);e.fillStyle="#81613c",e.fillRect(117,191,22,25);for(let[t,o,s,n]of[[145,66,59,"#73874c"],[119,53,58,"#819653"],[96,41,53,"#92a462"]])e.fillStyle=n,e.beginPath(),e.moveTo(128,t),e.quadraticCurveTo(128-o*.4,t+s*.55,128-o,t+s*.86),e.quadraticCurveTo(128,t+s*1.18,128+o,t+s*.86),e.quadraticCurveTo(128+o*.4,t+s*.55,128,t),e.fill();e.fillStyle="#eac270",e.beginPath();for(let t=0;t<10;t++){let o=-Math.PI/2+t*Math.PI/5,s=t%2?7:15,n=128+Math.cos(o)*s,r=90+Math.sin(o)*s;t===0?e.moveTo(n,r):e.lineTo(n,r)}e.closePath(),e.fill();for(let[t,o,s]of[[119,126,"#b75649"],[145,142,ko],[126,162,ko],[96,183,ko],[153,178,"#a9473f"]])e.fillStyle=s,e.beginPath(),e.arc(t,o,6,0,Math.PI*2),e.fill()})}function hn(e=!1){let t=un(e?"\u725B\u4ED4\u8932\u7BA1":"\u725B\u4ED4\u8932\u8170",o=>{let s=o.createLinearGradient(0,0,256,0);for(let[n,r]of[[0,"#536e8b"],[.17,"#415d79"],[.25,"#304964"],[.5,"#425e7b"],[.75,"#304964"],[.83,"#415d79"],[1,"#536e8b"]])s.addColorStop(n,r);if(o.fillStyle=s,o.fillRect(0,0,256,256),e)for(let n of[0,256]){o.save(),o.translate(n,115),o.scale(1,1.55);let r=o.createRadialGradient(0,0,0,0,0,45);r.addColorStop(0,"rgba(153,182,205,.30)"),r.addColorStop(1,"rgba(153,182,205,0)"),o.fillStyle=r,o.fillRect(-45,-45,90,90),o.restore()}for(let[n,r]of[[0,"rgba(189,208,225,.16)"],[1,"rgba(15,33,58,.19)"]]){o.strokeStyle=r,o.lineWidth=1,o.beginPath();for(let a=-256+n;a<256;a+=4)o.moveTo(a,256),o.lineTo(a+256,0);o.stroke()}if(e){o.strokeStyle="rgba(32,47,62,.62)",o.lineWidth=3;for(let n of[64,192])o.beginPath(),o.moveTo(n,0),o.lineTo(n,256),o.stroke();o.strokeStyle="#be9b70",o.lineWidth=1.15,o.setLineDash([4,4]);for(let n of[62,66,190,194])o.beginPath(),o.moveTo(n,0),o.lineTo(n,256),o.stroke();o.setLineDash([])}});return T("#ffffff",{map:t,roughness:.88})}function Is(e,t,o){let s=T("#3c2b21",{roughness:.72}),n=T("#684832",{roughness:.7}),r=T("#76543b",{roughness:.68}),a=T("#793d34",{roughness:.86}),i=p(e,o([[0,-.191],[.042,-.191],[.045,-.177],[.048,-.154],[.05,-.132],[.052,-.113],[.055,-.092],[.06,-.066],[.064,-.04],[.066,-.012],[.064,.016],[0,.016]],28),t,[0,0,0],[0,0,0],[1,1,.9]);i.userData.noMerge=1;let l=i.geometry.attributes.position.array.slice(),f=p(e,new Te(.107,.025,.163,3,.01),s,[0,-.248,.026]);p(e,new Te(.103,.054,.151,4,.025),n,[0,-.224,.027]),p(e,new Te(.083,.085,.086,4,.023),n,[0,-.19,-.004]),p(e,new Te(.096,.038,.065,4,.017),r,[0,-.224,.067]);for(let[d,m,R]of[[0,-.179,.043],[1,-.189,.047],[2,-.197,.054]]){let A=d%2?.004:-.004,C=new Et.LineCurve3(new Et.Vector3(-.025,m+.2+A,R),new Et.Vector3(.025,m+.2-A,R));p(e,new Et.TubeGeometry(C,1,.0028,6),a,[0,-.2,0])}let u=0;return function(){let m=f.parent,R=m.rotation.x;if(R===u)return;u=R;let{geometry:A}=i,C=A.attributes.position,S=m.position.y,k=Math.cos(R),P=Math.sin(R);for(let B=0;B<l.length;B+=3){let U=l[B+1],K=l[B+2],ne=U-S,se=1-Et.MathUtils.smoothstep(U,S-.025,S+.025);C.array[B+1]=U+se*(ne*k-K*.9*P-ne),C.array[B+2]=K+se*(ne*P/.9+K*k-K)}C.needsUpdate=!0,A.computeVertexNormals()}}var mt=st(Xe("three")),En={shirt:"#849879",trim:"#f1e5ce"},ao;function ks(){if(ao)return ao;let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.save(),t.translate(128,128),t.beginPath(),t.ellipse(0,0,99,94,0,0,Math.PI*2),t.clip(),t.rotate(-.15),t.fillStyle="#efc99b",t.fillRect(-130,-110,260,220);for(let[o,s,n]of[[-99,26,"#b77a51"],[-76,24,"#f1d6ac"],[-58,23,"#dc9c6b"],[-37,16,"#f7e2bc"],[-23,26,"#ad704d"],[-4,24,"#e9ba89"],[16,16,"#f6dcb2"],[32,25,"#ce8e64"],[57,20,"#f5d9ad"],[75,28,"#b77a51"]])t.fillStyle=n,t.beginPath(),t.moveTo(-120,o),t.bezierCurveTo(-62,o-13,60,o+10,120,o-2),t.lineTo(120,o+s-2),t.bezierCurveTo(60,o+s+10,-62,o+s-13,-120,o+s),t.closePath(),t.fill();for(let[o,s,n,r,a]of[[36,34,32,13,"#f9ddb5"],[39,34,24,10,"#bd6550"],[41,35,14,5,"#d68564"]])t.beginPath(),t.ellipse(o,s,n,r,.07,0,Math.PI*2),t.fillStyle=a,t.fill();return t.restore(),t.strokeStyle="#885638",t.lineWidth=3,t.beginPath(),t.ellipse(128,128,99,94,0,0,Math.PI*2),t.stroke(),ao=new mt.CanvasTexture(e),ao.colorSpace=mt.SRGBColorSpace,ao}var pn=new Map;function dn(e,t,o){let s=[e,t,o].join(":");if(pn.has(s))return pn.get(s);let n=document.createElement("canvas"),r=96;n.width=n.height=r;let a=n.getContext("2d");if(a.fillStyle="#f4f4f4",a.fillRect(0,0,r,r),e==="twill"){for(let i=-r;i<r;i+=8)a.strokeStyle="rgba(255,255,255,.58)",a.lineWidth=2,a.beginPath(),a.moveTo(i+1,r),a.lineTo(i+r+1,0),a.stroke(),a.strokeStyle="rgba(53,53,53,.14)",a.lineWidth=2,a.beginPath(),a.moveTo(i+4,r),a.lineTo(i+r+4,0),a.stroke();for(let i=2;i<r;i+=4)a.fillStyle="rgba(75,75,75,.09)",a.fillRect(i,0,1,r)}else for(let i=0;i<12;i++)for(let l=0;l<12;l++){let f=l*8,u=i*8,d=(i+l)%2===0;a.fillStyle="rgba(46,46,46,.09)",a.fillRect(f+(d?0:5),u+(d?5:0),d?8:2,d?2:8),a.fillStyle="rgba(255,255,255,.56)",a.fillRect(f+(d?0:2),u+(d?2:0),d?8:2,d?2:8),a.fillStyle="rgba(83,83,83,.07)",a.fillRect(f+6,u+6,1,1)}let c=new mt.CanvasTexture(n);return c.colorSpace=mt.SRGBColorSpace,c.wrapS=c.wrapT=mt.RepeatWrapping,c.repeat.set(t,o),c.anisotropy=4,pn.set(s,c),c}function mn(e=!1){let t=e?dn("cotton",4,1.2):dn("cotton",11,3.4);return new mt.MeshStandardMaterial({color:En.shirt,map:t,bumpMap:t,bumpScale:17e-5,roughness:.84})}function Bo(e){let t=dn("twill",12,8);return new mt.MeshStandardMaterial({color:e,map:t,bumpMap:t,bumpScale:24e-5,roughness:.85,side:mt.DoubleSide})}var ye=st(Xe("three"));var Tn=T("#ae292f",{roughness:.88}),Bs=T("#fff0d7",{roughness:.9}),u0=T("#b78158",{roughness:.83}),f0=T("#e7af96",{roughness:.86}),Ns=T("#986543",{roughness:.8}),Ls=T("#416d43",{roughness:.79,side:ye.DoubleSide}),h0=T("#bc3038",{roughness:.56}),p0=new ye.SphereGeometry(1,18,12);function No(e,t,o,s,n=0){return p(e,p0,t,o,[0,0,n],s)}function zs(e,t,o,s,n,r=0){let a=new ye.Group;a.position.set(t,o,s),a.scale.setScalar(n),e.add(a);let c=new ye.Shape;c.moveTo(0,0);for(let[l,f]of[[-.2,.15],[-.61,.28],[-.38,.41],[-.62,.63],[-.32,.69],[0,1],[.31,.69],[.59,.62],[.37,.43],[.56,.28],[.19,.15],[0,0]])c.lineTo(l,f);let i=new ye.ExtrudeGeometry(c,{depth:.045,bevelEnabled:!0,bevelThickness:.026,bevelSize:.024,bevelSegments:2});p(a,i,Ls,[0,0,0],[0,0,.56+r]),p(a,i,Ls,[0,0,0],[0,0,-.82+r],[.91,.87,1]);for(let[l,f]of[[-.16,.01],[.16,.09],[.02,-.2]])No(a,h0,[l,f,.13],[.16,.16,.13]);return a}function d0(){let e=new ye.Group;e.name="\u8056\u8A95\u8EDF\u5E3D";let t=[];for(let u=0;u<=44;u++){let d=u/44*Math.PI*2;t.push(new ye.Vector3(.207*Math.cos(d),.122+.012*Math.sin(d),.201*Math.sin(d)))}p(e,new ye.TubeGeometry(new ye.CatmullRomCurve3(t.slice(0,-1),!0),60,.026,12,!0),Bs);let o=[[[0,.124,0],.212,.205,0],[[0,.155,0],.222,.216,0],[[-.005,.201,.003],.216,.206,0],[[-.017,.246,.005],.198,.179,.08],[[-.046,.286,.008],.164,.148,.16],[[-.09,.313,.01],.119,.112,.38],[[-.145,.323,.013],.08,.078,.81],[[-.191,.314,.017],.054,.056,1.4],[[-.229,.285,.024],.038,.043,1.9],[[-.253,.25,.033],.025,.03,2.2],[[-.263,.218,.04],.012,.017,2.38]],s=new ye.CatmullRomCurve3(o.map(([u])=>new ye.Vector3(...u)),!1,"catmullrom"),n=new ye.CatmullRomCurve3(o.map(([,u,d,m])=>new ye.Vector3(u,d,m)),!1,"catmullrom"),r=[],a=[],c=40,i=35;for(let u=0;u<=i;u++){let d=u/i,m=s.getPoint(d),{x:R,y:A,z:C}=n.getPoint(d),S=new ye.Vector3(Math.cos(C),Math.sin(C),0);for(let k=0;k<c;k++){let P=k/c*Math.PI*2,B=m.clone().addScaledVector(S,R*Math.cos(P));if(B.z+=A*Math.sin(P),r.push(B.x,B.y,B.z),u===0)continue;let U=(u-1)*c+k,K=(u-1)*c+(k+1)%c;a.push(U,U+c,K,K,U+c,K+c)}}let l=new ye.BufferGeometry;return l.setAttribute("position",new ye.Float32BufferAttribute(r,3)),l.setIndex(a),l.computeVertexNormals(),p(e,l,Tn),No(e,Bs,[-.269,.2,.044],[.043,.04,.04]),zs(e,.082,.17,.207,.087,-.17).rotation.set(-.54,.37,0),e}function E0(e,t){let o=new ye.Shape;o.moveTo(.003,-.009),o.bezierCurveTo(.025,-.023,.069,-.012,.098,.012),o.bezierCurveTo(.125,.035,.132,.063,.137,.087),o.bezierCurveTo(.138,.094,.135,.097,.13,.096),o.bezierCurveTo(.108,.091,.083,.091,.054,.074),o.bezierCurveTo(.026,.058,.009,.033,.001,.014),o.bezierCurveTo(-.004,.004,-.003,-.005,.003,-.009);let s=o.getSpacedPoints(32).slice(0,-1),n=new ye.Vector2(.066,.035),r=[[0,-.025],[.65,-.023],[.93,-.011],[1,0],[.91,.01],[.76,.013],[.64,.009],[.38,.001],[0,-.002]],a=[],c=[],i=new ye.BufferGeometry,l=s.length;for(let[u,[d,m]]of r.entries())for(let[R,A]of s.entries()){let C=ye.MathUtils.lerp(n.x,A.x,d),S=ye.MathUtils.lerp(n.y,A.y,d);if(a.push(t*(.199+C),.133+S,.064+m-.16*C+.15*S),u===0)continue;let k=(u-1)*l+R,P=(u-1)*l+(R+1)%l;t>0?c.push(k,P,k+l,P,P+l,k+l):c.push(k,k+l,P,P,k+l,P+l)}let f=5*l*6;i.addGroup(0,f,0),i.addGroup(f,c.length-f,1),i.setAttribute("position",new ye.Float32BufferAttribute(a,3)),i.setIndex(c),i.computeVertexNormals(),p(e,i,[u0,f0])}function m0(){let e=new ye.Group;e.name="\u8056\u8A95\u9E8B\u9E7F\u9AEE\u7B8D";let t=new ye.TorusGeometry(.253,.013,9,44,Math.PI*1.04);p(e,t,Tn,[0,.005,.045],[0,0,-.02]);let o=(s,n,r)=>{let a=new ye.CatmullRomCurve3(n.map(([f,u,d])=>new ye.Vector3(s*f,u,d)));p(e,new ye.TubeGeometry(a,9,r,7,!1),Ns);let[c,i,l]=n.at(-1);No(e,Ns,[s*c,i,l],[r,r,r])};for(let s of[-1,1])E0(e,s),o(s,[[.145,.188,.042],[.165,.235,.033],[.177,.287,.016],[.17,.34,.005]],.018),o(s,[[.167,.248,.029],[.207,.264,.025],[.225,.292,.022]],.014),o(s,[[.176,.282,.017],[.145,.301,.025],[.137,.327,.027]],.012),zs(e,s*.16,.18,.068,.054,s*.3),No(e,Tn,[s*.157,.174,.089],[.026,.009,.009],s*.31);return e}function Lo(e){return e==="reindeer"?m0():d0()}function io(e,t,o=new Date){let s=typeof location>"u"?null:new URLSearchParams(location.search).get(e);if(t.includes(s))return s;let n=Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/864e5;return t[(n%t.length+t.length)%t.length]}var T0=En;function Ds({countdown:e=vo(),newYear:t=["cny","lantern"].includes(St()),christmas:o=e||St()==="xmas",christmasHat:s=io("mayorHat",["santa","reindeer"])}={}){let n=T("#f6c9ab",{roughness:.82}),r=t?zt("pique"):o?fn():mn(),a=T(t?"#773d48":o?"#39482f":T0.trim,{roughness:.55}),c=hn(),i=T("#25212a",{roughness:.48}),l=T("#a8523f"),f=new g.Group,u=new g.Group;f.add(u);let d=t?zt("sleeve"):o?fn(!0):mn(!0),m=hn(!0),R=(x,v=36)=>new g.LatheGeometry(x.map(([L,X])=>new g.Vector2(L,X)),v),A=[[.29,.126],[.32,.136],[.45,.13],[.5,.106],[.525,.06]],C=x=>{for(let v=1;v<A.length;v++){let[L,X]=A[v];if(x<=L){let[Q,me]=A[v-1];return g.MathUtils.lerp(me,X,(x-Q)/(L-Q))}}return A.at(-1)[1]},S=R([[0,.29],...A.map(([x,v])=>[v,x]),[0,.525]]);if(t||!o){let{position:x,uv:v}=S.attributes;for(let L=0;L<v.count;L++)v.setY(L,(x.getY(L)-.29)/.235)}p(u,S,r,[0,0,0],[0,0,0],[1,1,.8]),p(u,R([[0,.215],[.086,.216],[.113,.225],[.132,.25],[.136,.3],[0,.3]]),c,[0,0,0],[0,0,0],[1,1,.8]),o&&p(u,R([[.125,.291],[.132,.294],[.134,.306],[.131,.313]]),a,[0,0,0],[0,0,0],[1,1,.8]),p(u,new g.CylinderGeometry(.043,.048,.06,16),n,[0,.535,0]),p(u,new g.TorusGeometry(.054,.009,8,28),a,[0,.521,0],[Math.PI/2,0,0],[1,.85,1]);{let x=t?gs():o?Ps():ks();x.anisotropy=4;let v=new g.MeshStandardMaterial({map:x,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4}),L=24,X=t?.101:o?.215:.17,Q=t?.092:o?.198:.17,me=t?.406:o?.41:.418,be=[],ee=[],ae=[];for(let ge=0;ge<=L;ge++)for(let te=0;te<=L;te++){let ce=te/L,xe=ge/L,Me=(ce-.5)*X+(t?.065:0),ze=me+(xe-.5)*Q,_e=C(ze)+.003;be.push(Me,ze,Math.sqrt(Math.max(0,_e*_e-Me*Me))),ee.push(ce,xe)}for(let ge=0;ge<L;ge++)for(let te=0;te<L;te++){let ce=ge*(L+1)+te;ae.push(ce,ce+1,ce+L+1,ce+1,ce+L+2,ce+L+1)}let de=new g.BufferGeometry;de.setAttribute("position",new g.Float32BufferAttribute(be,3)),de.setAttribute("uv",new g.Float32BufferAttribute(ee,2)),de.setIndex(ae),de.computeVertexNormals();let Re=new g.Mesh(de,v);Re.scale.set(1,1,.8),u.add(Re)}let k=[];function P(x){let v=new g.Group;return v.position.set(x,.26,0),u.add(v),k.push(Is(v,m,R)),v}let B=P(.064),U=P(-.064),K=T("#a68053",{roughness:.95});for(let x of[-1,1]){let v=[[.105,.285,.07],[.091,.271,.083],[.075,.258,.091]].map(([L,X,Q])=>new g.Vector3(x*L,X,Q));p(u,new g.TubeGeometry(new g.CatmullRomCurve3(v),12,.0022,6,!1),K)}function ne(x){let v=new g.Group;return v.position.set(x,.482,0),u.add(v),p(v,new g.SphereGeometry(.047,14,10),r),p(v,new g.CylinderGeometry(.047,.05,.08,16),d,[0,-.04,0]),p(v,new g.TorusGeometry(.05,.0075,8,24),a,[0,-.078,0],[Math.PI/2,0,0]),t&&(p(v,new g.CylinderGeometry(.047,.046,.024,20),zt("linen"),[0,-.092,0]),p(v,new g.TorusGeometry(.046,.0032,6,20),zt("linen"),[0,-.103,0],[Math.PI/2,0,0]),p(v,new g.TorusGeometry(.0505,.0017,5,24),T("#eeb55e"),[0,-.067,0],[Math.PI/2,0,0])),p(v,new g.CapsuleGeometry(.03,.13,4,12),n,[0,-.115,0]),p(v,new g.SphereGeometry(1,14,10),n,[0,-.222,.004],[0,0,0],[.034,.046,.04]),p(v,new g.SphereGeometry(1,10,8),n,[x>0?.02:-.02,-.205,.022],[0,0,0],[.011,.026,.012]),v}let se=ne(.138),J=ne(-.138),N=new g.Group;N.position.set(0,.76,0),u.add(N);let oe=new g.Group;N.add(oe),oe.scale.set(1.05,.97,1);let E=.23,y=x=>(x=g.MathUtils.clamp(x,0,1),x*x*(3-2*x)),M=x=>{let v=g.MathUtils.clamp(x.y/E,-1,1),L=y((-v-.02)/.52),X=y((-v-.6)/.3),Q=L*(1-X);return x.x*=1+.1*Q+.12*X,x.z*=1+.04*Q+.05*X,x},H=new g.SphereGeometry(E,48,32),b=H.attributes.position;for(let x=0;x<b.count;x++){let v=M(new g.Vector3(b.getX(x),b.getY(x),b.getZ(x)));b.setXYZ(x,v.x,v.y,v.z)}b.needsUpdate=!0,H.computeVertexNormals(),p(oe,H,n);let I=(x,v,L=E)=>M(new g.Vector3(Math.sin(x)*Math.cos(v),Math.sin(v),Math.cos(x)*Math.cos(v)).multiplyScalar(L));function z(x,v,L,X=E){let Q=I(v,L,X);return x.position.copy(Q),x.quaternion.setFromUnitVectors(new g.Vector3(0,0,1),Q.clone().normalize()),oe.add(x),x}let W=(x,v=0)=>{let L=new g.Group,X=new g.Group;return X.add(x),X.rotation.z=v,L.add(X),L},Ee=[],$=[],_=new g.MeshBasicMaterial({color:"#302923"}),V=new g.MeshBasicMaterial({color:"#fff9ec"}),Y=new g.MeshBasicMaterial({color:"#ffffff"});function fe(x,v,L,X,Q,me,be,ee,ae,de="oval"){let Re=I(v,L,1),ge=new g.Quaternion().setFromUnitVectors(new g.Vector3(0,0,1),Re),te=Re.clone().multiplyScalar(E),ce=[],xe=[],Me=4,ze=28;for(let ot=0;ot<=Me;ot++)for(let ft=0;ft<=ze;ft++){let Qe=ft/ze*Math.PI*2,ht=ot/Me,Ot=Math.cos(Qe),Ut=Math.sin(Qe),nt=me+X*ht*Ot*(de==="round"?.92+.12*Ut:1),wt=be+Q*ht*(de==="arch"?Math.max(Ut,-.48):Ut),At=new g.Vector3(nt,wt,0).applyQuaternion(ge).add(te).normalize().multiplyScalar(E+ae);ce.push(At.x,At.y,At.z)}for(let ot=0;ot<Me;ot++)for(let ft=0;ft<ze;ft++){let Qe=ot*(ze+1)+ft,ht=Qe+ze+1;xe.push(Qe,ht,Qe+1,Qe+1,ht,ht+1)}let _e=new g.BufferGeometry;_e.setAttribute("position",new g.Float32BufferAttribute(ce,3)),_e.setIndex(xe),_e.computeVertexNormals();let Rt=new g.Mesh(_e,ee);Rt.material.side=g.DoubleSide,x.add(Rt)}for(let x of[-1,1]){let v=x*.33,L=-.03,X=new g.Group;oe.add(X);let Q=(ce,xe,Me,ze,_e,Rt,ot)=>fe(X,v,L,ce,xe,Me,ze,_e,Rt,ot);{let ce=new g.MeshBasicMaterial({color:"#49342e"}),xe=new g.MeshBasicMaterial({color:"#765342"}),Me=new g.MeshBasicMaterial({color:"#513b32"}),ze=new g.MeshBasicMaterial({color:"#302629"});Q(.027,.033,0,0,ce,.0015,"round"),Q(.0235,.029,0,0,xe,.0023,"round"),Q(.019,.024,0,.001,Me,.0031,"round"),Q(.014,.019,0,.002,ze,.0039,"round"),Q(.007,.009,-.009,.011,Y,.0047),Q(.0025,.003,.01,-.014,new g.MeshBasicMaterial({color:"#b08a6e"}),.0047)}let me=new g.Group;oe.add(me),fe(me,v,L,.024,.003,0,0,_,.002),$.push({eye:X,lid:me});let be=new g.Mesh(new g.TorusGeometry(.06,.0085,12,32,Math.PI*.36),T("#51403a",{roughness:.85}));be.rotation.z=Math.PI/2-Math.PI*.18,be.position.y=-.06,be.scale.z=.6,z(W(be,x*.1),x*.33,.19,E*.995);let ee=document.createElement("canvas");ee.width=ee.height=128;let ae=ee.getContext("2d"),de=ae.createRadialGradient(64,64,4,64,64,62);de.addColorStop(0,"rgba(231,122,105,0.36)"),de.addColorStop(.5,"rgba(231,122,105,0.23)"),de.addColorStop(1,"rgba(231,122,105,0)"),ae.fillStyle=de,ae.fillRect(0,0,128,128);let Re=new g.CanvasTexture(ee);Re.colorSpace=g.SRGBColorSpace;let ge=new g.Mesh(new g.PlaneGeometry(.087,.052),new g.MeshBasicMaterial({map:Re,transparent:!0,depthWrite:!1}));z(ge,x*.58,-.22,E*1.002);let te=new g.Group;te.position.set(x*E*1,-.035,-.004),te.rotation.y=x*.28,oe.add(te),p(te,new g.SphereGeometry(1,16,12),n,[x*.004,0,0],[0,0,0],[.016,.05,.04]),p(te,new g.SphereGeometry(1,12,10),T("#e6b196"),[x*.013,.002,.002],[0,0,0],[.005,.028,.02])}{let x=new g.Shape;x.moveTo(-.016,-.018),x.quadraticCurveTo(-.019,-.018,-.017,-.013),x.lineTo(-.003,.023),x.quadraticCurveTo(0,.028,.003,.023),x.lineTo(.017,-.013),x.quadraticCurveTo(.019,-.018,.014,-.018),x.closePath();let v=new g.ExtrudeGeometry(x,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),L=new g.Mesh(v,T("#dc925e"));z(L,0,-.15,E*.997)}let re=(()=>{let x=Math.PI*.6,v=new g.Mesh(new g.TorusGeometry(.046,.0055,8,24,x),l);return v.rotation.z=Math.PI+(Math.PI-x)/2,z(W(v,0),0,-.27,E*.994)})(),{mouths:O,smileEyes:ie,calmEyes:Z}=Po({originalMouth:re,P:I,HR:E,face:oe,mInk:i,mouthPitch:-.27,lashes:!1}),Ce=E*1.05,ve=(x,v,L)=>{let X=Math.min(1,Math.max(0,(L-x)/(v-x)));return X*X*(3-2*X)};function qe(x){let v=Math.abs(x),L=[[0,.285],[.65,.29],[1.05,.25],[1.28,.1],[1.52,.23],[1.76,.2],[2,-.03],[2.35,-.36],[2.75,-.5],[Math.PI,-.55]];for(let X=1;X<L.length;X++)if(v<=L[X][0]){let[Q,me]=L[X-1],[be,ee]=L[X];return me+(ee-me)*ve(Q,be,v)}return-.55}function Ke(x){let v=Math.abs(x),L=1-ve(.8,1.28,v);return qe(x)+L*(.035*Math.cos(3.4*x-.7)+.024*Math.sin(7*x-.5))}function We(x,v){let L=(v-Ke(x))/(Math.PI/2-Ke(x));return Math.sin(Math.PI*Math.max(0,Math.min(1,L)))*(.009*Math.cos(5*x+2.2*L)+.005*Math.cos(9*x+3*L))}{let L=[],X=[];for(let ee=0;ee<=96;ee++){let ae=-Math.PI+2*Math.PI*ee/96,de=Ke(ae);for(let Re=0;Re<=28;Re++){let ge=Re/28,te=de+(Math.PI/2-de)*ge,ce=ve(.9,2.4,Math.abs(ae)),xe=Math.sin(Math.PI*ge),Me=E*(1+.014+.067*ve(0,.13,ge)+We(ae,te)+xe*(ce*.055+.014*Math.cos(12*(ae+.45*ge)))),ze=I(ae,te,Me);L.push(ze.x,ze.y,ze.z)}}for(let ee=0;ee<96;ee++)for(let ae=0;ae<28;ae++){let de=ee*29+ae,Re=de+28+1;X.push(de,Re,de+1,Re,Re+1,de+1)}let Q=new g.BufferGeometry;Q.setAttribute("position",new g.Float32BufferAttribute(L,3)),Q.setIndex(X),Q.computeVertexNormals();let me=[];for(let ee=0;ee<=96;ee++){let ae=-Math.PI+2*Math.PI*ee/96;for(let de=0;de<=28;de++){let Re=de/28,ge=.25+.65*Math.sin(Math.PI*Re)*(.5+.5*Math.cos(9*(ae+.45*Re))),te=new g.Color("#24232a").lerp(new g.Color("#393740"),ge);me.push(te.r,te.g,te.b)}}Q.setAttribute("color",new g.Float32BufferAttribute(me,3));let be=new g.Mesh(Q,new g.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:g.DoubleSide}));be.castShadow=!0,be.userData.noMerge=1,oe.add(be)}let dt=11,Je=()=>(dt=dt*16807%2147483647,dt/2147483647),Ze=[];function at(x,v,L,X,Q){let me=new g.QuadraticBezierCurve3(new g.Vector3(...x),new g.Vector3(...v),new g.Vector3(...L)),be=[],ee=[],ae=32,de=24;for(let te=0;te<=ae;te++){let ce=te/ae,xe=me.getPoint(ce),Me=me.getTangent(ce).normalize(),ze=new g.Vector3(0,0,1).cross(Me).normalize(),_e=Me.clone().cross(ze).normalize(),Rt=Math.pow(1-ce,.85)*(.85+.35*Math.sin(Math.PI*ce));for(let ot=0;ot<=de;ot++){let ft=ot/de*Math.PI*2,Qe=xe.clone().addScaledVector(ze,Math.cos(ft)*X*Rt).addScaledVector(_e,Math.sin(ft)*Q*Rt);be.push(Qe.x,Qe.y,Qe.z)}}for(let te=0;te<ae;te++)for(let ce=0;ce<de;ce++){let xe=te*(de+1)+ce,Me=xe+de+1;ee.push(xe,xe+1,Me,Me,xe+1,Me+1)}let Re=new g.BufferGeometry;Re.setAttribute("position",new g.Float32BufferAttribute(be,3)),Re.setIndex(ee),Re.computeVertexNormals();let ge=new g.Mesh(Re,new g.MeshStandardMaterial({color:"#24232a",roughness:.85,side:g.DoubleSide}));ge.castShadow=!0,oe.add(ge),Ze.push(ge)}at([-.075,.205,.025],[-.085,.251,.016],[-.127,.272,.005],.04,.03),at([-.012,.224,.005],[-.024,.27,-.002],[-.065,.294,-.015],.038,.027);function ct(x,v){let L=document.createElement("canvas");L.width=L.height=x,v(L.getContext("2d"),x);let X=new g.CanvasTexture(L);return X.colorSpace=g.SRGBColorSpace,X}let $e=x=>ct(256,(v,L)=>{let X=v.createRadialGradient(L/2,L/2,0,L/2,L/2,L/2);for(let[Q,me]of x)X.addColorStop(Q,me);v.fillStyle=X,v.fillRect(0,0,L,L)}),G=new g.Group;G.position.y=.004,f.add(G);let D=x=>new g.MeshBasicMaterial({map:x,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),j=new g.Mesh(new g.CircleGeometry(.5,56),D($e([[0,"rgba(255,226,120,.95)"],[.4,"rgba(255,200,70,.6)"],[.75,"rgba(255,176,46,.22)"],[1,"rgba(255,170,40,0)"]])));j.rotation.x=-Math.PI/2;let pe=$e([[0,"rgba(255,200,70,0)"],[.7,"rgba(255,200,70,0)"],[.86,"rgba(255,232,140,.95)"],[.94,"rgba(255,196,64,.5)"],[1,"rgba(255,190,50,0)"]]),ue=[0,1].map(x=>{let v=new g.Mesh(new g.CircleGeometry(.5,56),D(pe.clone()));return v.material.map.needsUpdate=!0,v.rotation.x=-Math.PI/2,v.position.y=.002,v}),De=ct(64,(x,v)=>{let L=x.createRadialGradient(v/2,v/2,0,v/2,v/2,v/2);L.addColorStop(0,"rgba(255,255,255,1)"),L.addColorStop(.25,"rgba(255,236,150,.9)"),L.addColorStop(1,"rgba(255,200,60,0)"),x.fillStyle=L,x.fillRect(0,0,v,v),x.fillStyle="rgba(255,246,200,.95)";for(let[X,Q]of[[3,60],[60,3]])x.beginPath(),x.ellipse(v/2,v/2,X/2,Q/2,0,0,7),x.fill()}),Ie=[];for(let x=0;x<8;x++){let v=new g.Sprite(new g.SpriteMaterial({map:De,transparent:!0,depthWrite:!1,toneMapped:!1}));v.userData={a:Je()*6.283,r:.24+Je()*.26,ph:Je(),sp:.28+Je()*.25,sz:.035+Je()*.035},G.add(v),Ie.push(v)}let Pe=new g.Group;f.add(Pe);{let x=document.createElement("canvas");x.width=512,x.height=256;let v=x.getContext("2d");v.fillStyle="#ecc28a",v.fillRect(0,0,512,256);let L=[[0,22,"#b8743d"],[22,18,"#f6e3bd"],[40,26,"#d08a4c"],[66,16,"#faecd0"],[82,26,"#c27a45"],[108,22,"#f6e0b6"],[130,26,"#d9935a"],[156,16,"#faecd0"],[172,26,"#bf7c47"],[198,20,"#f4dcae"],[218,38,"#b5703a"]];for(let[me,be,ee]of L){v.fillStyle=ee,v.beginPath(),v.moveTo(0,me);for(let ae=0;ae<=512;ae+=32)v.lineTo(ae,me+Math.sin(ae/40+me)*2.5);v.lineTo(512,me+be);for(let ae=512;ae>=0;ae-=32)v.lineTo(ae,me+be+Math.sin(ae/37+me)*2.5);v.closePath(),v.fill()}v.fillStyle="#c9503a",v.beginPath(),v.ellipse(330,150,40,17,0,0,7),v.fill(),v.strokeStyle="#f6e3bd",v.lineWidth=5,v.stroke();let X=new g.CanvasTexture(x);X.colorSpace=g.SRGBColorSpace,X.anisotropy=4;let Q=new g.Mesh(new g.SphereGeometry(.068,32,20),new g.MeshStandardMaterial({map:X,roughness:.55,emissive:"#5a3410",emissiveIntensity:.25}));Q.rotation.z=.05,Q.castShadow=!0,Pe.add(Q),Pe.userData.ball=Q}let Oe=Ss(f,Pe),ke=t?xo():null;ke&&Pe.userData.ball.add(ke),t&&(G.visible=!1);function Fe(x){ke&&(ke.visible=x==="lantern")}let Ue=0,Ve=0,je=.44,et=t?.39:.712,Ht=(x,v)=>[Math.cos(x)*je,et+Math.sin(v*1.8)*.025+Math.sin(x*2)*.02,Math.sin(x)*je];function vt(x,v,L){Ve=L?Math.min(1,Ve+x*2):Math.max(0,Ve-x),Ue+=x*(2.1+Ve*4.2),Pe.position.set(...Ht(Ue,v)),Pe.userData.ball.rotation.y+=x*2.2,Oe.tick(Ue,v,Ht)}function It(x){j.scale.setScalar(.9+.07*Math.sin(x*2.4)),j.material.opacity=.85+.15*Math.sin(x*2.4),ue.forEach((v,L)=>{let X=(x*.45+L*.5)%1;v.scale.setScalar(.45+X*.95),v.material.opacity=Math.sin(Math.PI*Math.min(1,X*1.05))*.9});for(let v of Ie){let L=v.userData,X=(x*L.sp+L.ph)%1,Q=L.a+x*.5;v.position.set(Math.cos(Q)*L.r,.03+X*.62,Math.sin(Q)*L.r);let me=Math.sin(Math.PI*X);v.scale.setScalar(L.sz*(.4+me)*(1+.25*Math.sin(x*9+L.ph*20))),v.material.opacity=me}}let fo=[],tt=new g.Group;oe.add(tt),tt.position.set(0,.022,-.008),tt.rotation.x=-.17;{let x=Bo("#B7A273"),v=T("#927A50",{roughness:.8}),L=T("#D6C294",{roughness:.82}),X=[Bo("#927A50"),Bo("#D6C294")],Q=E*1.1,me=1.27,be=Q*Math.cos(me),ee=Q*Math.sin(me),ae=new g.SphereGeometry(Q,64,24,0,Math.PI*2,0,me);{let te=ae.attributes.position;for(let ce=0;ce<te.count;ce++){let xe=te.getZ(ce),Me=te.getY(ce);xe>0&&te.setZ(ce,xe*(1+.05*Math.max(0,Me/Q)))}ae.computeVertexNormals()}{let te=ae.attributes.position,ce=ae.index.array,xe=[],Me=Math.PI/2-me,ze=_e=>{let Rt=te.getX(_e),ot=te.getY(_e),ft=te.getZ(_e),Qe=Math.abs(Math.atan2(Rt,ft)),ht=Math.asin(Math.max(-1,Math.min(1,ot/Q))),Ot=(ht-Me)/.36;return Ot<1&&Math.PI-Qe<.44*Math.sqrt(Math.max(0,1-Ot*Ot))};for(let _e=0;_e<ce.length;_e+=3)ze(ce[_e])&&ze(ce[_e+1])&&ze(ce[_e+2])||xe.push(ce[_e],ce[_e+1],ce[_e+2]);ae.setIndex(xe)}let de=new g.Mesh(ae,x);de.castShadow=!0,tt.add(de);let Re=(te,ce,xe=Q)=>{let Me=I(te,ce,xe);return Me.z>0&&(Me.z*=1+.05*Math.max(0,Me.y/Q)),Me};for(let te=0;te<6;te++){let ce=Math.PI/6+te*Math.PI/3,xe=[];for(let Me=0;Me<=14;Me++)xe.push(Re(ce,Math.PI/2-me+(me-.05)*Me/14,Q*1.004));p(tt,new g.TubeGeometry(new g.CatmullRomCurve3(xe),24,.0026,5,!1),v)}for(let te=0;te<6;te++)Wt(tt,new g.Mesh(new g.CircleGeometry(.008,14),L),te*Math.PI/3,1,Q*1.006,Re);p(tt,new g.SphereGeometry(1,16,10),x,[0,Q,0],[0,0,0],[.022,.012,.022]);{let xe=new g.Shape,Me=40,ze=Math.sqrt(Math.max(0,(ee*ee-.235*.235)/(1-.235*.235/(.41*.41)))),_e=Math.sqrt(Math.max(0,ee*ee-ze*ze)),Rt=Math.asin(Math.min(1,ze/.41));for(let nt=0;nt<=Me;nt++){let wt=Rt+(Math.PI-2*Rt)*nt/Me,At=.235*Math.cos(wt),to=.41*Math.sin(wt);nt?xe.lineTo(At,to):xe.moveTo(At,to)}let ot=Math.atan2(ze,-_e),ft=Math.atan2(ze,_e);for(let nt=1;nt<Me;nt++){let wt=ot+(ft-ot)*nt/Me;xe.lineTo(ee*.985*Math.cos(wt),ee*.985*Math.sin(wt))}xe.closePath();let Qe=new g.ExtrudeGeometry(xe,{depth:.012,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:8,steps:1});Qe.rotateX(Math.PI/2);let ht=Qe.attributes.position,Ot=Qe.attributes.uv;for(let nt=0;nt<ht.count;nt++){let wt=ht.getX(nt),At=ht.getZ(nt),to=Math.max(0,Math.hypot(wt,At)-ee*.97);ht.setY(nt,ht.getY(nt)-.2*to-1.2*wt*wt*Math.min(1,to/.1)),Ot.setXY(nt,wt*.68+.5,At*1.02)}Qe.computeVertexNormals();let Ut=new g.Mesh(Qe,X);Ut.position.y=be+.004,Ut.castShadow=!0,tt.add(Ut)}{let te=[];for(let ce=0;ce<=10;ce++)te.push(Re(Math.PI-.42+.84*ce/10,Math.PI/2-me+.045,Q*1));p(tt,new g.TubeGeometry(new g.CatmullRomCurve3(te),20,.011,6,!1),v)}let ge=ct(128,(te,ce)=>{te.clearRect(0,0,ce,ce),te.fillStyle="#ffffff",te.font="900 96px Arial Black, Arial, sans-serif",te.textAlign="center",te.textBaseline="middle",te.fillText("W",ce/2,ce/2+5)});Wt(tt,new g.Mesh(new g.PlaneGeometry(.095,.095),new g.MeshStandardMaterial({map:ge,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})),0,.6,Q*1.012,Re)}function Wt(x,v,L,X,Q,me){let be=me(L,X,Q),ee=be.clone().normalize();return v.position.copy(be),v.quaternion.setFromUnitVectors(new g.Vector3(0,0,1),ee),x.add(v),v}let eo=new g.Group;oe.add(eo);{let L=function(be,ee,ae){let de=new g.Shape,Re=be/2,ge=be/2*.82;return de.moveTo(-Re+ae,ee/2),de.lineTo(Re-ae,ee/2),de.quadraticCurveTo(Re,ee/2,Re,ee/2-ae),de.lineTo(ge,-ee/2+ae*1.4),de.quadraticCurveTo(ge*.9,-ee/2,ge-ae*1.6,-ee/2),de.lineTo(-ge+ae*1.6,-ee/2),de.quadraticCurveTo(-ge*.9,-ee/2,-ge,-ee/2+ae*1.4),de.lineTo(-Re,ee/2-ae),de.quadraticCurveTo(-Re,ee/2,-Re+ae,ee/2),de},x=T("#14151b",{roughness:.35}),v=new g.MeshStandardMaterial({color:"#1b2233",roughness:.06,metalness:.55}),X=.112,Q=.074;for(let be of[-1,1]){let ee=new g.Group;ee.rotation.order="YXZ",ee.rotation.set(.04,be*.34,0),eo.add(ee);let ae=new g.Mesh(new g.ExtrudeGeometry(L(X+.018,Q+.016,.018),{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),x);ae.position.z=E*1.035,ae.castShadow=!0,ee.add(ae);let de=new g.Mesh(new g.ExtrudeGeometry(L(X,Q,.014),{depth:.004,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2}),v);de.position.z=E*1.035+.008,ee.add(de);let Re=new g.Mesh(new g.PlaneGeometry(.014,.07),new g.MeshBasicMaterial({color:"#ffffff",transparent:!0,opacity:.45}));Re.rotation.z=-.6,Re.position.set(-.018,.006,E*1.035+.0145),ee.add(Re);let ge=Re.clone();ge.scale.set(.45,.6,1),ge.position.x=.004,ee.add(ge);let te=new g.CatmullRomCurve3([I(be*.59,.07,E*1.04),I(be*.9,.09,E*1.03),I(be*1.2,.09,E*1.012),I(be*1.42,.07,E*.99)]);p(eo,new g.TubeGeometry(te,20,.0075,8,!1),x)}let me=new g.CatmullRomCurve3([I(-.105,.05,E*1.045),I(0,.075,E*1.05),I(.105,.05,E*1.045)]);p(eo,new g.TubeGeometry(me,12,.0075,8,!1),x)}let Fo=e?So():t?go():o?Lo(s):tt;tt.visible=!e&&!t&&!o,(e||t||o)&&oe.add(Fo);for(let x of Ze)x.visible=!1;eo.visible=!1;let pr=[...new Set(Object.values(O)),...ie,...Z,...$.flatMap(x=>[x.eye,x.lid])];for(let x of pr)x.userData.keep=1,x.traverse(v=>{v.userData.noMerge=1,v.userData.keep=1});let ho="\u539F\u7248",$n=Io(x=>{ho=x;for(let v of Z)v.visible=x==="\u9589\u773C";for(let v of new Set(Object.values(O)))v.visible=v===O[x];for(let v of ie)v.visible=x==="\u5FAE\u7B11"||x==="\u958B\u5FC3\u5927\u7B11"}),gt=0,po=2;Go([se,J],[B,U]);let kt=Ao(f,{mayor:!0},1);kt.react=$n.react,kt.setJupiterStyle=Fe,Fe(t?"lantern":"classic"),kt.anim=(x,v)=>{gt+=x,It(gt);let L=v.walk,X=v.wave,Q=L?Math.sin(v.ph)*(v.stride??1):0;vt(x,gt,X),Fo.userData.animate?.(gt,L),B.rotation.x=Q*.5,U.rotation.x=-Q*.5,u.position.y=L?(1-Math.cos(v.ph*2))*.007:Math.sin(gt*2)*.003,u.rotation.z=L?Math.sin(v.ph)*.022:Math.sin(gt*1.2)*.004,se.rotation.x=-Q*.5,se.rotation.z=.18,J.rotation.x=X?-.5:Q*.5,J.rotation.z=X?-2.2+Math.sin(gt*9)*.3:-.18,N.rotation.z=X?Math.sin(gt*4.5)*.05:L?-Math.sin(v.ph)*.012:Math.sin(gt*.8)*.009,N.rotation.y=L||X?0:Math.sin(gt*.6)*.12,po-=x;let me=po<0;po<-.12&&(po=2.5+Math.random()*2.5);let be=ho==="\u5FAE\u7B11"||ho==="\u958B\u5FC3\u5927\u7B11"||ho==="\u9589\u773C";for(let{eye:ee,lid:ae}of $)ee.visible=!be&&!me,ae.visible=!be&&me},Co(kt,{body:u,head:N,arms:[se,J],legs:[B,U],skin:n,avery:!1,expressions:$n,face:oe,headwear:Fo,radius:E});let dr=kt.anim;return kt.anim=(x,v)=>{dr(x,v);for(let L of k)L()},kt.giftArm=J,kt}var F=st(Xe("three"));var Ye=st(Xe("three"));function Vs(e,t,o){return new Ye.ExtrudeGeometry(e,{depth:t,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:8})}var zo;function R0(){if(zo)return zo;let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#bc3443",t.fillRect(0,0,128,128);for(let s=8;s<128;s+=29)t.fillStyle="rgba(107,27,43,.52)",t.fillRect(s,0,11,128),t.fillRect(0,s,128,11),t.fillStyle="rgba(252,172,165,.68)",t.fillRect(s+14,0,2,128),t.fillRect(0,s+14,128,2);let o=new Ye.CanvasTexture(e);return o.colorSpace=Ye.SRGBColorSpace,zo=T("#ffffff",{map:o,roughness:.82}),zo}function _s(e){let t=Vs(e,.13,.05),o=t.attributes.position,s=t.attributes.uv;for(let n=0;n<o.count;n++)s.setXY(n,(o.getX(n)+1.28)/2.56,(o.getY(n)+.82)/1.54);return t}function w0(){let e=new Ye.Shape;return e.moveTo(-.17,.16),e.bezierCurveTo(-.56,.45,-.37,.86,0,.85),e.bezierCurveTo(.37,.86,.56,.45,.17,.16),e.bezierCurveTo(.39,.14,.65,.25,.66,.02),e.quadraticCurveTo(.66,-.13,.33,-.19),e.quadraticCurveTo(.29,-.24,.44,-.52),e.bezierCurveTo(.55,-.8,.24,-.92,.1,-.68),e.lineTo(0,-.5),e.lineTo(-.1,-.68),e.bezierCurveTo(-.24,-.92,-.55,-.8,-.44,-.52),e.quadraticCurveTo(-.29,-.24,-.33,-.19),e.quadraticCurveTo(-.66,-.13,-.66,.02),e.bezierCurveTo(-.65,.25,-.39,.14,-.17,.16),e}function Os(){let e=new Ye.Group;e.name="Avery \u8591\u9905\u4EBA\u8774\u8776\u7D50\u9AEE\u593E",e.scale.setScalar(.058);let t=R0(),o=T("#b97945",{roughness:.79}),s=T("#fff0db",{roughness:.82}),n=T("#d58da9",{roughness:.73}),r=new Ye.SphereGeometry(1,12,8);for(let i of[-1,1]){let l=new Ye.Shape;l.moveTo(0,0),l.bezierCurveTo(i*.4,.22,i*.78,.63,i*1.13,.6),l.quadraticCurveTo(i*1.35,.23,i*1.11,-.22),l.quadraticCurveTo(i*.68,-.31,0,0),p(e,_s(l),t,[0,0,.16]);let f=new Ye.Shape;f.moveTo(i*.2,.04),f.quadraticCurveTo(i*.72,-.15,i*1,-.62),f.lineTo(i*.7,-.55),f.lineTo(i*.57,-.76),f.quadraticCurveTo(i*.43,-.28,0,-.13),f.closePath(),p(e,_s(f),t,[0,0,.09])}let a=new Ye.Group;e.add(a),a.position.set(.01,-.02,.29),a.rotation.z=.1,a.scale.setScalar(.86),p(a,Vs(w0(),.13,.045),o);let c=(i,l,f,u)=>p(a,r,u,[i,l,.166],[0,0,0],[f,f,f*.43]);c(-.13,.55,.048,s),c(.13,.55,.048,s),c(0,-.07,.06,n),c(0,-.25,.053,s);for(let i of[[[-.14,.39],[0,.32],[.14,.39]],[[-.53,.09],[-.48,.025],[-.51,-.064]],[[.53,.09],[.48,.025],[.51,-.064]],[[-.4,-.59],[-.31,-.64],[-.22,-.62]],[[.4,-.59],[.31,-.64],[.22,-.62]]]){let l=new Ye.CatmullRomCurve3(i.map(([f,u])=>new Ye.Vector3(f,u,.166)));p(a,new Ye.TubeGeometry(l,9,.024,6),s)}return e}var Ne=st(Xe("three"));var Tt={shirt:"#bf8eaf",rib:"#aa759c",skirt:"#754461",check:"#54354f",line:"#d19cbd",green:"#495a55",lace:"#dcaede"},Rn=new Map;function wn(e,t,o,s,n){e.save(),e.translate(t,o),e.strokeStyle=n,e.lineWidth=Math.max(1.3,s*.17),e.lineCap="round",e.beginPath();for(let r=0;r<6;r++)e.moveTo(0,0),e.lineTo(0,-s),e.moveTo(-s*.26,-s*.71),e.lineTo(0,-s*.47),e.lineTo(s*.26,-s*.71),e.rotate(Math.PI/3);e.stroke(),e.restore()}function y0(e){e.fillStyle="#8a5d40",e.fillRect(-7,125,14,18);for(let[t,o,s]of[[92,56,"#536e48"],[70,45,"#617b50"],[48,34,"#708957"]])e.fillStyle=s,e.beginPath(),e.moveTo(0,t),e.quadraticCurveTo(o*.4,t+25,o,t+37),e.quadraticCurveTo(o*.76,t+48,0,t+44),e.quadraticCurveTo(-o*.76,t+48,-o,t+37),e.quadraticCurveTo(-o*.4,t+25,0,t),e.fill(),e.strokeStyle="#f0d4a6",e.lineWidth=2.8,e.setLineDash([2,3]),e.beginPath(),e.moveTo(-o*.66,t+36),e.quadraticCurveTo(0,t+42,o*.63,t+24),e.stroke(),e.setLineDash([]);e.fillStyle="#f2c76e",e.beginPath();for(let t=0;t<10;t++){let o=t*Math.PI/5-Math.PI/2,s=t%2?5.4:11;t===0?e.moveTo(s*Math.cos(o),44+s*Math.sin(o)):e.lineTo(s*Math.cos(o),44+s*Math.sin(o))}e.closePath(),e.fill();for(let[t,o,s]of[[-13,74,"#eaa3af"],[16,91,"#f1c773"],[-23,108,"#dd859b"],[26,124,"#edb6c5"],[-5,130,"#f1c773"]])e.fillStyle=s,e.beginPath(),e.arc(t,o,4.2,0,Math.PI*2),e.fill()}function yn(e,t){if(!Rn.has(e)){let o=document.createElement("canvas");o.width=512,o.height=256,t(o.getContext("2d"));let s=new Ne.CanvasTexture(o);s.colorSpace=Ne.SRGBColorSpace,s.wrapS=Ne.RepeatWrapping,s.anisotropy=4,Rn.set(e,s)}return T("#ffffff",{map:Rn.get(e),roughness:.89,side:Ne.DoubleSide})}function b0(){return yn("shirt",e=>{e.fillStyle=Tt.shirt,e.fillRect(0,0,512,256),e.fillStyle=Tt.rib,e.fillRect(0,0,512,21),e.fillRect(0,232,512,24);for(let t=2;t<512;t+=6){e.fillStyle="rgba(96,51,67,.08)",e.fillRect(t,0,1,256),e.strokeStyle="rgba(255,239,232,.15)",e.lineWidth=1,e.beginPath();for(let o=24;o<230;o+=7)e.moveTo(t-1,o),e.lineTo(t+1,o+4),e.lineTo(t+3,o);e.stroke()}for(let t of[0,512])e.save(),e.translate(t,28),e.scale(.82,1.12),wn(e,-51,59,13,"#fff1dc"),wn(e,51,59,13,"#fff1dc"),y0(e),e.restore()})}function M0(){return yn("skirt",e=>{e.fillStyle=Tt.skirt,e.fillRect(0,0,512,256);for(let t=0;t<512;t+=64)e.fillStyle=Tt.check,e.fillRect(t,0,24,256),e.fillStyle=Tt.green,e.globalAlpha=.76,e.fillRect(t+28,0,9,256),e.globalAlpha=1,e.fillStyle=Tt.line,e.fillRect(t+12,0,2,256),e.fillRect(t+48,0,2,256);for(let t=5;t<256;t+=51)e.globalAlpha=.43,e.fillStyle=Tt.check,e.fillRect(0,t,512,23),e.fillStyle=Tt.green,e.fillRect(0,t+25,512,10),e.globalAlpha=.85,e.fillStyle=Tt.line,e.fillRect(0,t+43,512,2),e.fillRect(0,t+48,512,1);e.globalAlpha=1;for(let t=0;t<256;t+=3)e.fillStyle="rgba(250,231,222,.045)",e.fillRect(0,t,512,1)})}function H0(){let e=[],t=[],o=[],n=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],r=[0,.3,.63,.92,1,.57,.15,0];for(let[c,[i,l,f]]of n.entries())for(let u=0;u<=96;u++){let d=u/96*2*Math.PI,m=i+f*r[u%8];if(e.push(m*Math.sin(d),l+.004*r[u%8]*f/.021,.81*m*Math.cos(d)),t.push(u/96,(l-.208)/.184),c===0||u===96)continue;let R=(c-1)*97+u,A=R+96+1;o.push(R,A,R+1,A,A+1,R+1)}let a=new Ne.BufferGeometry;return a.setAttribute("position",new Ne.Float32BufferAttribute(e,3)),a.setAttribute("uv",new Ne.Float32BufferAttribute(t,2)),a.setIndex(o),a.computeVertexNormals(),a}function Us(){let e=b0(),t=T(Tt.rib,{roughness:.88}),o=T(Tt.shirt,{roughness:.88}),s=T("#a9754d",{roughness:.74}),n=T("#b98457",{roughness:.7}),r=T("#60422f",{roughness:.82}),a=T(Tt.lace,{roughness:.86}),c=yn("boot-snowflake",i=>{i.scale(2,1),wn(i,128,128,105,Tt.lace)});return c.transparent=!0,c.depthWrite=!1,{torso(i,l){p(i,l([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),e,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",p(i,new Ne.TorusGeometry(.053,.006,8,36),t,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let f=p(i,H0(),M0());return f.name="Avery Christmas plaid skirt",f},sleeve(i,l){p(i,l([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),o,[0,0,0],[0,0,0],[1,1,1.04]),p(i,new Ne.TorusGeometry(.047,.006,8,22),t,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(i,l){p(i,new Te(.111,.021,.147,3,.009),r,[0,-.249,.024]).name="Avery Christmas boots",p(i,new Te(.106,.052,.139,4,.025),s,[0,-.224,.024]),p(i,new Te(.097,.043,.075,4,.02),n,[0,-.222,.06]),p(i,new Te(.087,.088,.088,4,.022),s,[0,-.176,-.004]),p(i,new Ne.TorusGeometry(.041,.004,8,24),s,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[f,u]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let d of[-1,1]){let m=new Ne.LineCurve3(new Ne.Vector3(-.023,-.004*d,0),new Ne.Vector3(.023,.004*d,0));p(i,new Ne.TubeGeometry(m,1,.0024,6),a,[0,f,u+d*7e-4])}for(let f of[-1,1]){let u=new Ne.CatmullRomCurve3([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([d,m,R])=>new Ne.Vector3(f*d,m,R)));p(i,new Ne.TubeGeometry(u,10,.0025,6),a,[0,-.156,.053])}p(i,new Ne.PlaneGeometry(.024,.024),c,[l*.04,-.179,.036],[0,l*.68,0])}}}var Ge=st(Xe("three"));var co=T("#fff4e7",{roughness:.86}),qs=T("#a994cb",{roughness:.86}),g0=T("#dd9aaf",{roughness:.72}),x0=T("#aa737e",{roughness:.86}),Fs=T("#edb1c1",{roughness:.58}),S0=T("#c7b5e6",{roughness:.89}),v0=T("#fde5e5",{roughness:.7}),js=T("#ecc382",{roughness:.55,metalness:.12}),A0=T("#fff0e9",{roughness:.91}),G0=T("#d997aa",{roughness:.94}),Dt=new Ge.SphereGeometry(1,16,10),Do;function C0(e,t,o,s){e.fillStyle="#faf0ee";for(let n=0;n<5;n++){let r=n*Math.PI*2/5;e.beginPath(),e.ellipse(t+Math.cos(r)*s*.51,o+Math.sin(r)*s*.51,s*.45,s*.29,r,0,Math.PI*2),e.fill()}e.fillStyle="#e7ba78",e.beginPath(),e.arc(t,o,s*.25,0,Math.PI*2),e.fill()}function P0(){if(Do)return Do;let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");t.fillStyle="#c7b5e6",t.fillRect(0,0,512,256);for(let s=0;s<512;s+=4)t.fillStyle=s%16===0?"rgba(255,255,255,.12)":"rgba(112,80,153,.05)",t.fillRect(s,0,1,256);for(let s=0;s<256;s+=5)t.fillStyle="rgba(253,242,255,.10)",t.fillRect(0,s,512,1);t.fillStyle="#f1e5f4",t.fillRect(0,238,512,18),t.strokeStyle="#9e83bd",t.lineWidth=1.2,t.beginPath(),t.moveTo(0,240),t.lineTo(512,240),t.stroke();for(let s=0;s<=512;s+=16)t.fillStyle="#d0badb",t.beginPath(),t.arc(s,254,2,0,Math.PI*2),t.fill();for(let[s,n,r]of[[14,208,8],[40,190,6],[68,217,7],[103,194,8],[130,216,6],[160,193,7],[186,216,7],[220,192,6],[244,218,8],[276,192,6],[309,215,8],[340,193,7],[368,216,6],[396,192,8],[424,215,7],[453,193,6],[485,215,8]])C0(t,s,n,r);let o=new Ge.CanvasTexture(e);return o.colorSpace=Ge.SRGBColorSpace,o.wrapS=Ge.RepeatWrapping,o.anisotropy=4,Do=T("#ffffff",{map:o,roughness:.9,side:Ge.DoubleSide}),Do}function Ks(e,t){let s=t([[0,.219],[.165,.219],[.183,.228],[.185,.243],[.168,.286],[.149,.333],[.124,.369],[.118,.386],[.126,.413],[.118,.455],[.107,.49],[.072,.515],[.054,.525],[0,.525]],90),n=s.attributes.position,r=s.attributes.uv;for(let c=0;c<n.count;c++){let i=n.getX(c),l=n.getY(c),f=n.getZ(c),u=Math.atan2(i,f),d=1-Ge.MathUtils.smoothstep(l,.228,.378),m=1+d*(.047*Math.cos(10*u)+.011*Math.sin(20*u));n.setXYZ(c,i*m,l+d*.003*Math.cos(10*u),f*.81*m),r.setY(c,(l-.219)/(.525-.219))}s.computeVertexNormals();let a=p(e,s,P0());a.name="Avery daily lavender dress";for(let c of[-1,1])p(a,Dt,co,[c*.032,.491,.077],[.13,c*.26,c*.28],[.035,.014,.017]);for(let[c,i]of[[.453,.098],[.429,.105]])p(a,Dt,js,[0,c,i],[0,0,0],[.006,.006,.003]);return a}function Ws(e){p(e,Dt,S0,[0,-.008,0],[0,0,0],[.045,.046,.046]),p(e,new Ge.TorusGeometry(.037,.005,7,20),qs,[0,-.043,0],[Math.PI/2,0,0])}function Xs(e,t){p(e,new Ge.CylinderGeometry(.045,.044,.069,20),co,[0,-.181,0]),p(e,new Ge.TorusGeometry(.045,.005,8,24),co,[0,-.153,0],[Math.PI/2,0,0]);for(let c=0;c<12;c++){let i=Math.PI*2*c/12;p(e,Dt,co,[.043*Math.cos(i),-.15,.043*Math.sin(i)],[0,0,0],[.006,.006,.006])}let o=new Te(.111,.111,.139,4,.035);o.scale(1,.19,1);let s=p(e,o,x0,[0,-.249,.026]);s.name="Avery daily Mary Janes";let n=new Te(.106,.106,.131,4,.032);n.scale(1,.46,1),p(e,n,Fs,[0,-.227,.026]),p(e,Dt,Fs,[0,-.216,-.018],[0,0,0],[.047,.025,.03]);let r=new Ge.CatmullRomCurve3([[-.046,-.214,.031],[-.038,-.197,.037],[0,-.187,.051],[.038,-.197,.037],[.046,-.214,.031]].map(([c,i,l])=>new Ge.Vector3(c,i+.195,l)));p(e,new Ge.TubeGeometry(r,14,.0065,8),g0,[0,-.195,0]);for(let c=-3;c<=3;c++){let i=c*.009;p(e,Dt,v0,[i,-.203-36e-5*c*c,.066-.00105*c*c],[0,0,0],[.0025,.0011,.0011])}let a=new Ge.Group;a.position.set(t*.044,-.196,.039),a.rotation.y=t*.63,e.add(a);for(let c=0;c<5;c++){let i=c*Math.PI*2/5;p(a,Dt,co,[Math.cos(i)*.007,Math.sin(i)*.007,0],[0,0,i],[.006,.004,.0028])}p(a,Dt,js,[0,0,.0025],[0,0,0],[.004,.004,.0026])}function I0(){let e=new Ge.Shape;e.moveTo(-.02,0),e.bezierCurveTo(-.04,.039,-.054,.108,-.049,.158),e.bezierCurveTo(-.046,.199,-.025,.238,-.004,.241),e.bezierCurveTo(.022,.248,.046,.219,.052,.178),e.bezierCurveTo(.063,.112,.045,.063,.023,.004),e.quadraticCurveTo(0,-.009,-.02,0);let t=e.getSpacedPoints(36).slice(0,-1),o=[[0,-.03],[.62,-.03],[.91,-.018],[1,-.004],[.95,.012],[.78,.017],[.65,.011],[.38,.002],[0,-.002]],s=[],n=[],r=new Ge.BufferGeometry,a=t.length;for(let[i,[l,f]]of o.entries())for(let[u,d]of t.entries()){let m=d.x*l,R=.119+(d.y-.119)*l;if(s.push(m,R,f-.46*R*R+.09*m),i===0)continue;let A=(i-1)*a+u,C=(i-1)*a+(u+1)%a;n.push(A,A+a,C,C,A+a,C+a)}let c=5*a*6;return r.addGroup(0,c,0),r.addGroup(c,n.length-c,1),r.setAttribute("position",new Ge.Float32BufferAttribute(s,3)),r.setIndex(n),r.computeVertexNormals(),r}function Ys(e){let t=new Ge.Group;t.name="Avery daily rabbit ears",t.position.set(0,.002,.057),t.rotation.x=.05;let o=e*1.1;p(t,new Ge.TorusGeometry(o,.012,9,44,Math.PI*.96),qs,[0,0,0],[0,0,Math.PI*.02]);let s=I0(),n=[];for(let r of[-1,1]){let a=new Ge.Group;a.position.set(r*.084,Math.sqrt(o*o-.084**2)-.004,0),a.rotation.set(0,r*.1,-r*(r>0?.23:.16)),a.scale.setScalar(r>0?.93:1),p(a,s,[A0,G0]),t.add(a),n.push(a)}return{band:t,ears:n}}var Le=st(Xe("three"));var jt={shirt:"#d68e9c",rib:"#ba7284",skirt:"#a34c59",check:"#a34c59",line:"#f1cc77",green:"#a34c59",lace:"#a34c59"},bn=new Map;function Mn(e,t,o,s,n){e.fillStyle=n,e.beginPath();for(let r=0;r<10;r++){let a=r*Math.PI/5-Math.PI/2,c=r%2?s*.43:s,i=t+Math.cos(a)*c,l=o+Math.sin(a)*c;r?e.lineTo(i,l):e.moveTo(i,l)}e.closePath(),e.fill()}function _o(e,t,o,s,n){e.strokeStyle=n,e.lineWidth=1.5;for(let r=0;r<12;r++){let a=r*Math.PI/6;e.beginPath(),e.moveTo(t+Math.cos(a)*s*.25,o+Math.sin(a)*s*.25),e.lineTo(t+Math.cos(a)*s,o+Math.sin(a)*s),e.stroke()}}function k0(e){_o(e,0,88,33,"#f8d486"),Mn(e,-36,135,8,"#f8d486"),Mn(e,31,44,7,"#f8d486")}function Hn(e,t){if(!bn.has(e)){let o=document.createElement("canvas");o.width=512,o.height=256,t(o.getContext("2d"));let s=new Le.CanvasTexture(o);s.colorSpace=Le.SRGBColorSpace,s.wrapS=Le.RepeatWrapping,s.anisotropy=4,bn.set(e,s)}return T("#ffffff",{map:bn.get(e),roughness:.89,side:Le.DoubleSide})}function B0(){return Hn("shirt",e=>{e.fillStyle=jt.shirt,e.fillRect(0,0,512,256),e.fillStyle=jt.rib,e.fillRect(0,0,512,21),e.fillRect(0,232,512,24);for(let t=2;t<512;t+=6){e.fillStyle="rgba(96,51,67,.08)",e.fillRect(t,0,1,256),e.strokeStyle="rgba(255,239,232,.15)",e.lineWidth=1,e.beginPath();for(let o=24;o<230;o+=7)e.moveTo(t-1,o),e.lineTo(t+1,o+4),e.lineTo(t+3,o);e.stroke()}for(let t of[0,512])e.save(),e.translate(t,28),e.scale(.82,1.12),_o(e,-51,59,13,"#fff1dc"),_o(e,51,59,13,"#fff1dc"),k0(e),e.restore()})}function N0(){return Hn("skirt",e=>{e.fillStyle=jt.skirt,e.fillRect(0,0,512,256);for(let t=24;t<512;t+=70)for(let o=30;o<235;o+=62)Mn(e,t+(o%2?12:0),o,7,"#f2cf80");e.fillStyle="#e9bc67",e.fillRect(0,0,512,8);for(let t=0;t<256;t+=3)e.fillStyle="rgba(250,231,222,.045)",e.fillRect(0,t,512,1)})}function L0(){let e=[],t=[],o=[],n=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],r=[0,.3,.63,.92,1,.57,.15,0];for(let[c,[i,l,f]]of n.entries())for(let u=0;u<=96;u++){let d=u/96*2*Math.PI,m=i+f*r[u%8];if(e.push(m*Math.sin(d),l+.004*r[u%8]*f/.021,.81*m*Math.cos(d)),t.push(u/96,(l-.208)/.184),c===0||u===96)continue;let R=(c-1)*97+u,A=R+96+1;o.push(R,A,R+1,A,A+1,R+1)}let a=new Le.BufferGeometry;return a.setAttribute("position",new Le.Float32BufferAttribute(e,3)),a.setAttribute("uv",new Le.Float32BufferAttribute(t,2)),a.setIndex(o),a.computeVertexNormals(),a}function Zs(){let e=B0(),t=T(jt.rib,{roughness:.88}),o=T(jt.shirt,{roughness:.88}),s=T("#bd9b7a",{roughness:.74}),n=T("#cbaa88",{roughness:.7}),r=T("#60422f",{roughness:.82}),a=T(jt.lace,{roughness:.86}),c=Hn("boot-snowflake",i=>{i.scale(2,1),_o(i,128,128,105,jt.lace)});return c.transparent=!0,c.depthWrite=!1,{torso(i,l){p(i,l([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),e,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",p(i,new Le.TorusGeometry(.053,.006,8,36),t,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let f=p(i,L0(),N0());return f.name="Avery Christmas plaid skirt",f},sleeve(i,l){p(i,l([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),o,[0,0,0],[0,0,0],[1,1,1.04]),p(i,new Le.TorusGeometry(.047,.006,8,22),t,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(i,l){p(i,new Te(.111,.021,.147,3,.009),r,[0,-.249,.024]).name="Avery Christmas boots",p(i,new Te(.106,.052,.139,4,.025),s,[0,-.224,.024]),p(i,new Te(.097,.043,.075,4,.02),n,[0,-.222,.06]),p(i,new Te(.087,.088,.088,4,.022),s,[0,-.176,-.004]),p(i,new Le.TorusGeometry(.041,.004,8,24),s,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[f,u]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let d of[-1,1]){let m=new Le.LineCurve3(new Le.Vector3(-.023,-.004*d,0),new Le.Vector3(.023,.004*d,0));p(i,new Le.TubeGeometry(m,1,.0024,6),a,[0,f,u+d*7e-4])}for(let f of[-1,1]){let u=new Le.CatmullRomCurve3([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([d,m,R])=>new Le.Vector3(f*d,m,R)));p(i,new Le.TubeGeometry(u,10,.0025,6),a,[0,-.156,.053])}p(i,new Le.PlaneGeometry(.024,.024),c,[l*.04,-.179,.036],[0,l*.68,0])}}}function Qs({countdown:e=vo(),newYear:t=["cny","lantern"].includes(St()),newYearHeadwear:o=io("averyNewYearHeadwear",["clip","band"]),christmas:s=e||St()==="xmas",christmasHeadwear:n=io("averyHeadwear",["bow","reindeer"])}={}){let r=t?Zs():s?Us():null,a=T("#f2c4a2",{roughness:.6}),c=T("#503b32",{roughness:.78,side:F.DoubleSide}),i=T("#22202a",{roughness:.3}),l=T("#c0604f"),f=T("#fdeef2",{roughness:1}),u=T("#f58fa6",{roughness:.9}),d=new F.Group,m=new F.Group;d.add(m);let R=(G,D=36)=>new F.LatheGeometry(G.map(([j,pe])=>new F.Vector2(j,pe)),D),A=r?.torso(m,R)??Ks(m,R),C=A.geometry.attributes.position,S=C.clone();for(let G=0;G<C.count;G++){let D=C.getY(G),j=F.MathUtils.clamp((.4-D)/.13,0,1),pe=j*j*(3-2*j);S.setXYZ(G,C.getX(G)*(1+.045*pe),D-.078*pe,C.getZ(G)*(1+.13*pe))}A.geometry.morphAttributes.position=[S],A.updateMorphTargets(),p(m,new F.CylinderGeometry(.045,.05,.06,16),a,[0,.535,0]);function k(G){let D=new F.Group;return D.position.set(G,.26,0),m.add(D),p(D,new F.CapsuleGeometry(.042,r?.15:.1,4,14),a,[0,r?-.073:-.09,0]),r?(r.boots(D,Math.sign(G)),D):(Xs(D,Math.sign(G)),D)}let P=k(.062),B=k(-.062);function U(G){let D=new F.Group;return D.position.set(G,.485,0),m.add(D),p(D,new F.SphereGeometry(.04,12,10),a),p(D,new F.CapsuleGeometry(.034,.15,4,12),a,[0,-.1,0]),p(D,new F.SphereGeometry(1,14,10),a,[0,-.215,0],[0,0,0],[.036,.044,.04]),r?r.sleeve(D,R):Ws(D),D}let K=U(.118),ne=U(-.118),se=new F.Group;se.position.set(0,.76,0),m.add(se);let J=new F.Group;se.add(J),J.scale.set(1.05,.97,1);let N=.23,oe=G=>(G=F.MathUtils.clamp(G,0,1),G*G*(3-2*G)),E=G=>{let D=F.MathUtils.clamp(G.y/N,-1,1),j=oe((-D-.02)/.52),pe=oe((-D-.6)/.3),ue=j*(1-pe);return G.x*=1+.1*ue+.12*pe,G.z*=1+.04*ue+.05*pe,G},y=new F.SphereGeometry(N,48,32),M=y.attributes.position;for(let G=0;G<M.count;G++){let D=E(new F.Vector3(M.getX(G),M.getY(G),M.getZ(G)));M.setXYZ(G,D.x,D.y,D.z)}M.needsUpdate=!0,y.computeVertexNormals(),p(J,y,a);let H=(G,D,j=N)=>E(new F.Vector3(Math.sin(G)*Math.cos(D),Math.sin(D),Math.cos(G)*Math.cos(D)).multiplyScalar(j));function b(G,D,j,pe=N){let ue=H(D,j,pe);return G.position.copy(ue),G.quaternion.setFromUnitVectors(new F.Vector3(0,0,1),ue.clone().normalize()),J.add(G),G}let I=(G,D=0)=>{let j=new F.Group;return j.add(G),j.rotation.z=D,j},z=[],W=[];for(let G of[-1,1]){let D=new F.Mesh(new F.SphereGeometry(1,16,12),T("#4b3430",{roughness:.76}));D.scale.set(.024,.034,.012),b(D,G*.33,-.02,N*.995),z.push(D);for(let[j,pe,ue]of[["#634638",[0,-.1,.75],[.69,.77,.26]],["#302629",[0,.02,.96],[.47,.59,.12]],["#fff9ef",[-.26,.32,1.02],[.19,.15,.1]]]){let De=new F.Mesh(new F.SphereGeometry(1,24,16),new F.MeshBasicMaterial({color:j}));De.position.set(...pe),De.scale.set(...ue),D.add(De)}{let j=[];for(let pe=0;pe<=16;pe++){let ue=pe/16;j.push(H(G*(.405+.1*ue),.015+.055*ue*ue,N+.006))}W.push(p(J,new F.TubeGeometry(new F.CatmullRomCurve3(j),20,.0035,8,!1),i))}{let j=[],pe=[];for(let Pe=0;Pe<=48;Pe++){let Oe=Pe/48,ke=(Oe-.5)*.054,Fe=.009*Math.sin(Math.PI*Oe)-.001*Oe,Ue=.006*Math.pow(Math.sin(Math.PI*Oe),.48)*(1-.43*Oe);for(let Ve=0;Ve<=8;Ve++){let je=Ve/8*2-1,et=H(G*.33+G*ke/N,.21+(Fe+Ue*je)/N,N+.004+.0018*(1-je*je));j.push(et.x,et.y,et.z)}}for(let Pe=0;Pe<48;Pe++)for(let Oe=0;Oe<8;Oe++){let ke=Pe*9+Oe,Fe=ke+8+1;pe.push(ke,Fe,ke+1,Fe,Fe+1,ke+1)}let Ie=new F.BufferGeometry;Ie.setAttribute("position",new F.Float32BufferAttribute(j,3)),Ie.setIndex(pe),Ie.computeVertexNormals(),p(J,Ie,new F.MeshBasicMaterial({color:"#49352e",side:F.DoubleSide}))}{let j=[],pe=[],ue=[];for(let Ue=0;Ue<=12;Ue++){let Ve=Ue/12;for(let je=0;je<=48;je++){let et=je*2*Math.PI/48,Ht=.041*Ve*Math.cos(et),vt=.025*Ve*Math.sin(et),It=H(G*.55+Ht/N,-.2+vt/N,N+.0015);j.push(It.x,It.y,It.z),pe.push(.5+.5*Ve*Math.cos(et),.5+.5*Ve*Math.sin(et))}}for(let Ue=0;Ue<12;Ue++)for(let Ve=0;Ve<48;Ve++){let je=Ue*49+Ve,et=je+48+1;ue.push(je,et,je+1,et,et+1,je+1)}let Pe=new F.BufferGeometry;Pe.setAttribute("position",new F.Float32BufferAttribute(j,3)),Pe.setAttribute("uv",new F.Float32BufferAttribute(pe,2)),Pe.setIndex(ue);let Oe=document.createElement("canvas");Oe.width=Oe.height=128;let ke=Oe.getContext("2d"),Fe=ke.createRadialGradient(64,64,0,64,64,64);Fe.addColorStop(0,"rgba(239,128,133,0.48)"),Fe.addColorStop(.45,"rgba(239,128,133,0.30)"),Fe.addColorStop(1,"rgba(239,128,133,0)"),ke.fillStyle=Fe,ke.fillRect(0,0,128,128),p(J,Pe,new F.MeshBasicMaterial({map:new F.CanvasTexture(Oe),transparent:!0,depthWrite:!1,side:F.DoubleSide}))}p(J,new F.SphereGeometry(1,14,10),a,[G*N*1,-.035,0],[0,0,0],[.028,.046,.036])}{let G=new F.Shape;G.moveTo(-.016,-.018),G.quadraticCurveTo(-.019,-.018,-.017,-.013),G.lineTo(-.003,.023),G.quadraticCurveTo(0,.028,.003,.023),G.lineTo(.017,-.013),G.quadraticCurveTo(.019,-.018,.014,-.018),G.closePath();let D=new F.Mesh(new F.ExtrudeGeometry(G,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),T("#dc925e"));D.scale.set(.85,.85,.85),b(D,0,-.15,N*.997)}let Ee;{let G=Math.PI*.62,D=new F.Mesh(new F.TorusGeometry(.036,.0052,8,20,G),l);D.rotation.z=Math.PI+(Math.PI-G)/2,Ee=b(I(D),0,-.24,N*.994)}let{mouths:$,smileEyes:_,calmEyes:V}=Po({originalMouth:Ee,P:H,HR:N,face:J,mInk:i,mouthPitch:-.24,lashes:!0}),Y=G=>(G=Math.max(0,Math.min(1,G)),G*G*(3-2*G));function fe(G){let D=Math.abs(G),j=[[0,.49],[.45,.48],[.72,.43],[.95,.31],[1.18,-.1],[1.5,-.43],[2.2,-.56],[Math.PI,-.58]],pe=-.58;for(let ue=1;ue<j.length;ue++)if(D<=j[ue][0]){pe=j[ue-1][1]+(j[ue][1]-j[ue-1][1])*Y((D-j[ue-1][0])/(j[ue][0]-j[ue-1][0]));break}return pe+(1-Y(D/1))*(.065*Math.sin(3*G+.4)+.025*Math.cos(7*G))+.045*Y((D-1)/.6)*Math.cos(6*G)}{let G=[],D=[];for(let De=0;De<=96;De++){let Ie=-Math.PI+2*Math.PI*De/96,Pe=fe(Ie);for(let Oe=0;Oe<=32;Oe++){let ke=Oe/32,Fe=Pe+(Math.PI/2-Pe)*ke,Ue=.018+.082*Y(ke/.12),Ve=.023*Math.sin(Math.PI*ke)*Math.cos(9*Ie+3*ke),et=Y((Math.abs(Ie)-.95)/1.5)*Math.pow(Math.sin(Math.PI*ke),.8)*(.095+.025*Math.cos(11*Ie+2.4*ke)),Ht=Ie+.48*ke,vt=.014*Math.sin(Math.PI*ke)*Math.cos(18*Ht),fo=.033*(1-Y(Math.abs(Ie)/1.4))*Math.sin(Math.PI*ke)*Math.cos(5*(Ie+.65*ke)),tt=N*(1+Ue+Ve+et+vt+fo),Wt=H(Ie,Fe,tt);G.push(Wt.x,Wt.y,Wt.z)}}for(let De=0;De<96;De++)for(let Ie=0;Ie<32;Ie++){let Pe=De*33+Ie,Oe=Pe+32+1;D.push(Pe,Oe,Pe+1,Oe,Oe+1,Pe+1)}let ue=new F.BufferGeometry;ue.setAttribute("position",new F.Float32BufferAttribute(G,3)),ue.setIndex(D),ue.computeVertexNormals(),p(J,ue,c)}function re(G,D,j,pe,ue){let De=[],Ie=[];for(let Fe=0;Fe<=40;Fe++){let Ue=Fe/40,Ve=G+(j-G)*Ue,je=D+(pe-D)*Ue,et=ue*Math.pow(Math.sin(Math.PI*Ue),.65);for(let Ht=0;Ht<=20;Ht++){let vt=Ht/20*2-1,It=Ve+vt*et,fo=N*(1.095+.065*Math.sin(Math.PI*Ue)*Math.sqrt(Math.max(0,1-vt*vt))),tt=H(It,je,fo);De.push(tt.x,tt.y,tt.z)}}for(let Fe=0;Fe<40;Fe++)for(let Ue=0;Ue<20;Ue++){let Ve=Fe*21+Ue,je=Ve+20+1;Ie.push(Ve,je,Ve+1,je,je+1,Ve+1)}let ke=new F.BufferGeometry;ke.setAttribute("position",new F.Float32BufferAttribute(De,3)),ke.setIndex(Ie),ke.computeVertexNormals(),p(J,ke,c)}let{band:O,ears:ie}=Ys(N);J.add(O);let Z=new F.Group;b(Z,.72,.65,N*1.08),Z.rotation.z=-.25,p(Z,new F.SphereGeometry(1,20,14),f,[0,0,.014],[0,0,0],[.038,.03,.014]);for(let G of[-1,1])p(Z,new F.SphereGeometry(1,14,10),f,[G*.017,.037,.012],[0,0,-G*.22],[.012,.027,.009]),p(Z,new F.SphereGeometry(1,12,8),u,[G*.017,.038,.02],[0,0,-G*.22],[.006,.017,.004]),p(Z,new F.SphereGeometry(.004,10,8),i,[G*.012,.003,.027]);p(Z,new F.SphereGeometry(.004,10,8),u,[0,-.009,.028]);let Ce=Gs(["\u5154\u593E","\u5154\u8033"]);O.visible=!t&&!s&&Ce==="\u5154\u8033",Z.visible=!t&&!s&&Ce==="\u5154\u593E";let ve=O.visible?O:Z,qe=e?So():t?go():null,Ke;if(t){J.add(qe),qe.visible=o==="band",qe.userData.keep=1,Ke=new F.Group,Ke.userData.keep=1;let G=xo({suspension:!1});G.position.set(-.014,.035,.006),G.scale.set(1.15,1.15,.16),Ke.add(G),p(Ke,new F.BoxGeometry(.082,.009,.006),T("#d8aa56"),[0,0,.006]);let D=new F.Shape;for(let j=0;j<8;j++){let pe=j*Math.PI/4,ue=j%2?.006:.019,De=.031+Math.cos(pe)*ue,Ie=.005+Math.sin(pe)*ue;j?D.lineTo(De,Ie):D.moveTo(De,Ie)}D.closePath(),p(Ke,new F.ExtrudeGeometry(D,{depth:.002,bevelEnabled:!1}),T("#e8b44d"),[0,0,.008]),b(Ke,.72,.83,N*1.105),Ke.visible=o!=="band",ve=o==="band"?qe:Ke}e&&(J.add(qe),O.visible=!1,Z.visible=!1,ve=qe),!e&&!t&&s&&(n==="reindeer"?(ve=Lo("reindeer"),ve.scale.set(1.05,1,1.04),ve.position.set(0,.016,.011),J.add(ve)):(ve=b(Os(),.72,.65,N*1.1),ve.rotateZ(-.21)));let We=[...new Set(Object.values($)),..._,...V,...z,...W];for(let G of We)G.userData.keep=1,G.traverse(D=>{D.userData.noMerge=1,D.userData.keep=1});let dt="\u539F\u7248",Ze=Io(G=>{dt=G;for(let j of V)j.visible=G==="\u9589\u773C";let D=G==="\u5FAE\u7B11"||G==="\u958B\u5FC3\u5927\u7B11";for(let j of new Set(Object.values($)))j.visible=j===$[G];for(let j of _)j.visible=D&&G!=="\u9589\u773C";for(let j of W)j.visible=!D&&G!=="\u9589\u773C";for(let j of z)j.visible=!D&&G!=="\u9589\u773C"}),at=0,ct=2;Go([K,ne],[P,B],A);let $e=Ao(d,{avery:!0},.98,an*.8);return $e.react=Ze.react,$e.setHeadwear=G=>{t&&(qe.visible=G==="band",Ke.visible=G!=="band")},$e.anim=(G,D)=>{at+=G,qe?.userData.animate?.(at,D.walk);let j=D.walk,pe=D.wave,ue=j?Math.sin(D.ph):0;P.rotation.x=ue*.5,B.rotation.x=-ue*.5,m.position.y=j?Math.abs(Math.cos(D.ph))*.02:Math.sin(at*2)*.004,m.rotation.z=j?Math.sin(D.ph)*.03:0,A.rotation.y=j?Math.sin(D.ph)*.06:0,K.rotation.x=-ue*.45,K.rotation.z=.2,ne.rotation.x=pe?-.5:ue*.45,ne.rotation.z=pe?-2.2+Math.sin(at*9)*.3:-.2,se.rotation.z=pe?Math.sin(at*4.5)*.05:0,se.rotation.y=j||pe?0:Math.sin(at*.6)*.12;let De=j?Math.sin(D.ph*2)*.05:Math.sin(at*2)*.015;ie[0].rotation.x=De,ie[1].rotation.x=De*.8,ct-=G;let Ie=ct<0;ct<-.12&&(ct=2.5+Math.random()*2.5);for(let Pe of z)Pe.scale.y=Ie?.004:.034},Co($e,{body:m,head:se,arms:[K,ne],legs:[P,B],skin:a,avery:!0,expressions:Ze,face:J,headwear:ve,radius:N,dress:A}),$e}var w=Xe("three");var Vo=class extends w.Loader{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(o){return new Cn(o)}),this.register(function(o){return new _n(o)}),this.register(function(o){return new Vn(o)}),this.register(function(o){return new On(o)}),this.register(function(o){return new In(o)}),this.register(function(o){return new kn(o)}),this.register(function(o){return new Bn(o)}),this.register(function(o){return new Nn(o)}),this.register(function(o){return new Gn(o)}),this.register(function(o){return new Ln(o)}),this.register(function(o){return new Pn(o)}),this.register(function(o){return new Dn(o)}),this.register(function(o){return new zn(o)}),this.register(function(o){return new vn(o)}),this.register(function(o){return new Un(o)}),this.register(function(o){return new Fn(o)})}load(t,o,s,n){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=w.LoaderUtils.extractUrlBase(t);a=w.LoaderUtils.resolveURL(l,this.path)}else a=w.LoaderUtils.extractUrlBase(t);this.manager.itemStart(t);let c=function(l){n?n(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},i=new w.FileLoader(this.manager);i.setPath(this.path),i.setResponseType("arraybuffer"),i.setRequestHeader(this.requestHeader),i.setWithCredentials(this.withCredentials),i.load(t,function(l){try{r.parse(l,a,function(f){o(f),r.manager.itemEnd(t)},c)}catch(f){c(f)}},s,c)}setDRACOLoader(t){return this.dracoLoader=t,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,o,s,n){let r,a={},c={},i=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(i.decode(new Uint8Array(t,0,4))===or){try{a[He.KHR_BINARY_GLTF]=new qn(t)}catch(u){n&&n(u);return}r=JSON.parse(a[He.KHR_BINARY_GLTF].content)}else r=JSON.parse(i.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Qn(r,{path:o||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let f=0;f<this.pluginCallbacks.length;f++){let u=this.pluginCallbacks[f](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),c[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let f=0;f<r.extensionsUsed.length;++f){let u=r.extensionsUsed[f],d=r.extensionsRequired||[];switch(u){case He.KHR_MATERIALS_UNLIT:a[u]=new An;break;case He.KHR_DRACO_MESH_COMPRESSION:a[u]=new jn(r,this.dracoLoader);break;case He.KHR_TEXTURE_TRANSFORM:a[u]=new Kn;break;case He.KHR_MESH_QUANTIZATION:a[u]=new Wn;break;default:d.indexOf(u)>=0&&c[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(c),l.parse(s,n)}parseAsync(t,o){let s=this;return new Promise(function(n,r){s.parse(t,o,n,r)})}};function z0(){let e={};return{get:function(t){return e[t]},add:function(t,o){e[t]=o},remove:function(t){delete e[t]},removeAll:function(){e={}}}}var He={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},vn=class{constructor(t){this.parser=t,this.name=He.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,o=this.parser.json.nodes||[];for(let s=0,n=o.length;s<n;s++){let r=o[s];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let o=this.parser,s="light:"+t,n=o.cache.get(s);if(n)return n;let r=o.json,i=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,f=new w.Color(16777215);i.color!==void 0&&f.setRGB(i.color[0],i.color[1],i.color[2],w.LinearSRGBColorSpace);let u=i.range!==void 0?i.range:0;switch(i.type){case"directional":l=new w.DirectionalLight(f),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new w.PointLight(f),l.distance=u;break;case"spot":l=new w.SpotLight(f),l.distance=u,i.spot=i.spot||{},i.spot.innerConeAngle=i.spot.innerConeAngle!==void 0?i.spot.innerConeAngle:0,i.spot.outerConeAngle=i.spot.outerConeAngle!==void 0?i.spot.outerConeAngle:Math.PI/4,l.angle=i.spot.outerConeAngle,l.penumbra=1-i.spot.innerConeAngle/i.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+i.type)}return l.position.set(0,0,0),l.decay=2,Vt(l,i),i.intensity!==void 0&&(l.intensity=i.intensity),l.name=o.createUniqueName(i.name||"light_"+t),n=Promise.resolve(l),o.cache.add(s,n),n}getDependency(t,o){if(t==="light")return this._loadLight(o)}createNodeAttachment(t){let o=this,s=this.parser,r=s.json.nodes[t],c=(r.extensions&&r.extensions[this.name]||{}).light;return c===void 0?null:this._loadLight(c).then(function(i){return s._getNodeRef(o.cache,c,i)})}},An=class{constructor(){this.name=He.KHR_MATERIALS_UNLIT}getMaterialType(){return w.MeshBasicMaterial}extendParams(t,o,s){let n=[];t.color=new w.Color(1,1,1),t.opacity=1;let r=o.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],w.LinearSRGBColorSpace),t.opacity=a[3]}r.baseColorTexture!==void 0&&n.push(s.assignTexture(t,"map",r.baseColorTexture,w.SRGBColorSpace))}return Promise.all(n)}},Gn=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,o){let n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name].emissiveStrength;return r!==void 0&&(o.emissiveIntensity=r),Promise.resolve()}},Cn=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let s=this.parser,n=s.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];if(a.clearcoatFactor!==void 0&&(o.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(s.assignTexture(o,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(o.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(s.assignTexture(o,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(s.assignTexture(o,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let c=a.clearcoatNormalTexture.scale;o.clearcoatNormalScale=new w.Vector2(c,c)}return Promise.all(r)}},Pn=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let s=this.parser,n=s.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];return a.iridescenceFactor!==void 0&&(o.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(s.assignTexture(o,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(o.iridescenceIOR=a.iridescenceIor),o.iridescenceThicknessRange===void 0&&(o.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(o.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(o.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(s.assignTexture(o,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},In=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_SHEEN}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let s=this.parser,n=s.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[];o.sheenColor=new w.Color(0,0,0),o.sheenRoughness=0,o.sheen=1;let a=n.extensions[this.name];if(a.sheenColorFactor!==void 0){let c=a.sheenColorFactor;o.sheenColor.setRGB(c[0],c[1],c[2],w.LinearSRGBColorSpace)}return a.sheenRoughnessFactor!==void 0&&(o.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(s.assignTexture(o,"sheenColorMap",a.sheenColorTexture,w.SRGBColorSpace)),a.sheenRoughnessTexture!==void 0&&r.push(s.assignTexture(o,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},kn=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let s=this.parser,n=s.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];return a.transmissionFactor!==void 0&&(o.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(s.assignTexture(o,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Bn=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_VOLUME}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let s=this.parser,n=s.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];o.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(s.assignTexture(o,"thicknessMap",a.thicknessTexture)),o.attenuationDistance=a.attenuationDistance||1/0;let c=a.attenuationColor||[1,1,1];return o.attenuationColor=new w.Color().setRGB(c[0],c[1],c[2],w.LinearSRGBColorSpace),Promise.all(r)}},Nn=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_IOR}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=n.extensions[this.name];return o.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Ln=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_SPECULAR}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let s=this.parser,n=s.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];o.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(s.assignTexture(o,"specularIntensityMap",a.specularTexture));let c=a.specularColorFactor||[1,1,1];return o.specularColor=new w.Color().setRGB(c[0],c[1],c[2],w.LinearSRGBColorSpace),a.specularColorTexture!==void 0&&r.push(s.assignTexture(o,"specularColorMap",a.specularColorTexture,w.SRGBColorSpace)),Promise.all(r)}},zn=class{constructor(t){this.parser=t,this.name=He.EXT_MATERIALS_BUMP}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let s=this.parser,n=s.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];return o.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(s.assignTexture(o,"bumpMap",a.bumpTexture)),Promise.all(r)}},Dn=class{constructor(t){this.parser=t,this.name=He.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){let s=this.parser.json.materials[t];return!s.extensions||!s.extensions[this.name]?null:w.MeshPhysicalMaterial}extendMaterialParams(t,o){let s=this.parser,n=s.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();let r=[],a=n.extensions[this.name];return a.anisotropyStrength!==void 0&&(o.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(o.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(s.assignTexture(o,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},_n=class{constructor(t){this.parser=t,this.name=He.KHR_TEXTURE_BASISU}loadTexture(t){let o=this.parser,s=o.json,n=s.textures[t];if(!n.extensions||!n.extensions[this.name])return null;let r=n.extensions[this.name],a=o.options.ktx2Loader;if(!a){if(s.extensionsRequired&&s.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return o.loadTextureImage(t,r.source,a)}},Vn=class{constructor(t){this.parser=t,this.name=He.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){let o=this.name,s=this.parser,n=s.json,r=n.textures[t];if(!r.extensions||!r.extensions[o])return null;let a=r.extensions[o],c=n.images[a.source],i=s.textureLoader;if(c.uri){let l=s.options.manager.getHandler(c.uri);l!==null&&(i=l)}return this.detectSupport().then(function(l){if(l)return s.loadTextureImage(t,a.source,i);if(n.extensionsRequired&&n.extensionsRequired.indexOf(o)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let o=new Image;o.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",o.onload=o.onerror=function(){t(o.height===1)}})),this.isSupported}},On=class{constructor(t){this.parser=t,this.name=He.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){let o=this.name,s=this.parser,n=s.json,r=n.textures[t];if(!r.extensions||!r.extensions[o])return null;let a=r.extensions[o],c=n.images[a.source],i=s.textureLoader;if(c.uri){let l=s.options.manager.getHandler(c.uri);l!==null&&(i=l)}return this.detectSupport().then(function(l){if(l)return s.loadTextureImage(t,a.source,i);if(n.extensionsRequired&&n.extensionsRequired.indexOf(o)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return s.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){let o=new Image;o.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",o.onload=o.onerror=function(){t(o.height===1)}})),this.isSupported}},Un=class{constructor(t){this.name=He.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){let o=this.parser.json,s=o.bufferViews[t];if(s.extensions&&s.extensions[this.name]){let n=s.extensions[this.name],r=this.parser.getDependency("buffer",n.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(o.extensionsRequired&&o.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(c){let i=n.byteOffset||0,l=n.byteLength||0,f=n.count,u=n.byteStride,d=new Uint8Array(c,i,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(f,u,d,n.mode,n.filter).then(function(m){return m.buffer}):a.ready.then(function(){let m=new ArrayBuffer(f*u);return a.decodeGltfBuffer(new Uint8Array(m),f,u,d,n.mode,n.filter),m})})}else return null}},Fn=class{constructor(t){this.name=He.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let o=this.parser.json,s=o.nodes[t];if(!s.extensions||!s.extensions[this.name]||s.mesh===void 0)return null;let n=o.meshes[s.mesh];for(let l of n.primitives)if(l.mode!==bt.TRIANGLES&&l.mode!==bt.TRIANGLE_STRIP&&l.mode!==bt.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=s.extensions[this.name].attributes,c=[],i={};for(let l in a)c.push(this.parser.getDependency("accessor",a[l]).then(f=>(i[l]=f,i[l])));return c.length<1?null:(c.push(this.parser.createNodeMesh(t)),Promise.all(c).then(l=>{let f=l.pop(),u=f.isGroup?f.children:[f],d=l[0].count,m=[];for(let R of u){let A=new w.Matrix4,C=new w.Vector3,S=new w.Quaternion,k=new w.Vector3(1,1,1),P=new w.InstancedMesh(R.geometry,R.material,d);for(let B=0;B<d;B++)i.TRANSLATION&&C.fromBufferAttribute(i.TRANSLATION,B),i.ROTATION&&S.fromBufferAttribute(i.ROTATION,B),i.SCALE&&k.fromBufferAttribute(i.SCALE,B),P.setMatrixAt(B,A.compose(C,S,k));for(let B in i)if(B==="_COLOR_0"){let U=i[B];P.instanceColor=new w.InstancedBufferAttribute(U.array,U.itemSize,U.normalized)}else B!=="TRANSLATION"&&B!=="ROTATION"&&B!=="SCALE"&&R.geometry.setAttribute(B,i[B]);w.Object3D.prototype.copy.call(P,R),this.parser.assignFinalMaterial(P),m.push(P)}return f.isGroup?(f.clear(),f.add(...m),f):m[0]}))}},or="glTF",lo=12,Js={JSON:1313821514,BIN:5130562},qn=class{constructor(t){this.name=He.KHR_BINARY_GLTF,this.content=null,this.body=null;let o=new DataView(t,0,lo),s=new TextDecoder;if(this.header={magic:s.decode(new Uint8Array(t.slice(0,4))),version:o.getUint32(4,!0),length:o.getUint32(8,!0)},this.header.magic!==or)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let n=this.header.length-lo,r=new DataView(t,lo),a=0;for(;a<n;){let c=r.getUint32(a,!0);a+=4;let i=r.getUint32(a,!0);if(a+=4,i===Js.JSON){let l=new Uint8Array(t,lo+a,c);this.content=s.decode(l)}else if(i===Js.BIN){let l=lo+a;this.body=t.slice(l,l+c)}a+=c}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},jn=class{constructor(t,o){if(!o)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=He.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=o,this.dracoLoader.preload()}decodePrimitive(t,o){let s=this.json,n=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,c={},i={},l={};for(let f in a){let u=Yn[f]||f.toLowerCase();c[u]=a[f]}for(let f in t.attributes){let u=Yn[f]||f.toLowerCase();if(a[f]!==void 0){let d=s.accessors[t.attributes[f]],m=Jt[d.componentType];l[u]=m.name,i[u]=d.normalized===!0}}return o.getDependency("bufferView",r).then(function(f){return new Promise(function(u,d){n.decodeDracoFile(f,function(m){for(let R in m.attributes){let A=m.attributes[R],C=i[R];C!==void 0&&(A.normalized=C)}u(m)},c,l,w.LinearSRGBColorSpace,d)})})}},Kn=class{constructor(){this.name=He.KHR_TEXTURE_TRANSFORM}extendTexture(t,o){return(o.texCoord===void 0||o.texCoord===t.channel)&&o.offset===void 0&&o.rotation===void 0&&o.scale===void 0||(t=t.clone(),o.texCoord!==void 0&&(t.channel=o.texCoord),o.offset!==void 0&&t.offset.fromArray(o.offset),o.rotation!==void 0&&(t.rotation=o.rotation),o.scale!==void 0&&t.repeat.fromArray(o.scale),t.needsUpdate=!0),t}},Wn=class{constructor(){this.name=He.KHR_MESH_QUANTIZATION}},Oo=class extends w.Interpolant{constructor(t,o,s,n){super(t,o,s,n)}copySampleValue_(t){let o=this.resultBuffer,s=this.sampleValues,n=this.valueSize,r=t*n*3+n;for(let a=0;a!==n;a++)o[a]=s[r+a];return o}interpolate_(t,o,s,n){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,i=c*2,l=c*3,f=n-o,u=(s-o)/f,d=u*u,m=d*u,R=t*l,A=R-l,C=-2*m+3*d,S=m-d,k=1-C,P=S-d+u;for(let B=0;B!==c;B++){let U=a[A+B+c],K=a[A+B+i]*f,ne=a[R+B+c],se=a[R+B]*f;r[B]=k*U+P*K+C*ne+S*se}return r}},D0=new w.Quaternion,Xn=class extends Oo{interpolate_(t,o,s,n){let r=super.interpolate_(t,o,s,n);return D0.fromArray(r).normalize().toArray(r),r}},bt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Jt={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},$s={9728:w.NearestFilter,9729:w.LinearFilter,9984:w.NearestMipmapNearestFilter,9985:w.LinearMipmapNearestFilter,9986:w.NearestMipmapLinearFilter,9987:w.LinearMipmapLinearFilter},er={33071:w.ClampToEdgeWrapping,33648:w.MirroredRepeatWrapping,10497:w.RepeatWrapping},gn={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yn={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},_t={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_0={CUBICSPLINE:void 0,LINEAR:w.InterpolateLinear,STEP:w.InterpolateDiscrete},xn={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function V0(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new w.MeshStandardMaterial({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:w.FrontSide})),e.DefaultMaterial}function Kt(e,t,o){for(let s in o.extensions)e[s]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[s]=o.extensions[s])}function Vt(e,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(e.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function O0(e,t,o){let s=!1,n=!1,r=!1;for(let l=0,f=t.length;l<f;l++){let u=t[l];if(u.POSITION!==void 0&&(s=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(r=!0),s&&n&&r)break}if(!s&&!n&&!r)return Promise.resolve(e);let a=[],c=[],i=[];for(let l=0,f=t.length;l<f;l++){let u=t[l];if(s){let d=u.POSITION!==void 0?o.getDependency("accessor",u.POSITION):e.attributes.position;a.push(d)}if(n){let d=u.NORMAL!==void 0?o.getDependency("accessor",u.NORMAL):e.attributes.normal;c.push(d)}if(r){let d=u.COLOR_0!==void 0?o.getDependency("accessor",u.COLOR_0):e.attributes.color;i.push(d)}}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(i)]).then(function(l){let f=l[0],u=l[1],d=l[2];return s&&(e.morphAttributes.position=f),n&&(e.morphAttributes.normal=u),r&&(e.morphAttributes.color=d),e.morphTargetsRelative=!0,e})}function U0(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let o=0,s=t.weights.length;o<s;o++)e.morphTargetInfluences[o]=t.weights[o];if(t.extras&&Array.isArray(t.extras.targetNames)){let o=t.extras.targetNames;if(e.morphTargetInfluences.length===o.length){e.morphTargetDictionary={};for(let s=0,n=o.length;s<n;s++)e.morphTargetDictionary[o[s]]=s}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function F0(e){let t,o=e.extensions&&e.extensions[He.KHR_DRACO_MESH_COMPRESSION];if(o?t="draco:"+o.bufferView+":"+o.indices+":"+Sn(o.attributes):t=e.indices+":"+Sn(e.attributes)+":"+e.mode,e.targets!==void 0)for(let s=0,n=e.targets.length;s<n;s++)t+=":"+Sn(e.targets[s]);return t}function Sn(e){let t="",o=Object.keys(e).sort();for(let s=0,n=o.length;s<n;s++)t+=o[s]+":"+e[o[s]]+";";return t}function Zn(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function q0(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?"image/jpeg":e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var j0=new w.Matrix4,Qn=class{constructor(t={},o={}){this.json=t,this.extensions={},this.plugins={},this.options=o,this.cache=new z0,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let s=!1,n=!1,r=-1;typeof navigator<"u"&&(s=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,n=navigator.userAgent.indexOf("Firefox")>-1,r=n?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||s||n&&r<98?this.textureLoader=new w.TextureLoader(this.options.manager):this.textureLoader=new w.ImageBitmapLoader(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new w.FileLoader(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,o){let s=this,n=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([s.getDependencies("scene"),s.getDependencies("animation"),s.getDependencies("camera")])}).then(function(a){let c={scene:a[0][n.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:n.asset,parser:s,userData:{}};return Kt(r,c,n),Vt(c,n),Promise.all(s._invokeAll(function(i){return i.afterRoot&&i.afterRoot(c)})).then(function(){t(c)})}).catch(o)}_markDefs(){let t=this.json.nodes||[],o=this.json.skins||[],s=this.json.meshes||[];for(let n=0,r=o.length;n<r;n++){let a=o[n].joints;for(let c=0,i=a.length;c<i;c++)t[a[c]].isBone=!0}for(let n=0,r=t.length;n<r;n++){let a=t[n];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(s[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,o){o!==void 0&&(t.refs[o]===void 0&&(t.refs[o]=t.uses[o]=0),t.refs[o]++)}_getNodeRef(t,o,s){if(t.refs[o]<=1)return s;let n=s.clone(),r=(a,c)=>{let i=this.associations.get(a);i!=null&&this.associations.set(c,i);for(let[l,f]of a.children.entries())r(f,c.children[l])};return r(s,n),n.name+="_instance_"+t.uses[o]++,n}_invokeOne(t){let o=Object.values(this.plugins);o.push(this);for(let s=0;s<o.length;s++){let n=t(o[s]);if(n)return n}return null}_invokeAll(t){let o=Object.values(this.plugins);o.unshift(this);let s=[];for(let n=0;n<o.length;n++){let r=t(o[n]);r&&s.push(r)}return s}getDependency(t,o){let s=t+":"+o,n=this.cache.get(s);if(!n){switch(t){case"scene":n=this.loadScene(o);break;case"node":n=this._invokeOne(function(r){return r.loadNode&&r.loadNode(o)});break;case"mesh":n=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(o)});break;case"accessor":n=this.loadAccessor(o);break;case"bufferView":n=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(o)});break;case"buffer":n=this.loadBuffer(o);break;case"material":n=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(o)});break;case"texture":n=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(o)});break;case"skin":n=this.loadSkin(o);break;case"animation":n=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(o)});break;case"camera":n=this.loadCamera(o);break;default:if(n=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,o)}),!n)throw new Error("Unknown type: "+t);break}this.cache.add(s,n)}return n}getDependencies(t){let o=this.cache.get(t);if(!o){let s=this,n=this.json[t+(t==="mesh"?"es":"s")]||[];o=Promise.all(n.map(function(r,a){return s.getDependency(t,a)})),this.cache.add(t,o)}return o}loadBuffer(t){let o=this.json.buffers[t],s=this.fileLoader;if(o.type&&o.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+o.type+" buffer type is not supported.");if(o.uri===void 0&&t===0)return Promise.resolve(this.extensions[He.KHR_BINARY_GLTF].body);let n=this.options;return new Promise(function(r,a){s.load(w.LoaderUtils.resolveURL(o.uri,n.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+o.uri+'".'))})})}loadBufferView(t){let o=this.json.bufferViews[t];return this.getDependency("buffer",o.buffer).then(function(s){let n=o.byteLength||0,r=o.byteOffset||0;return s.slice(r,r+n)})}loadAccessor(t){let o=this,s=this.json,n=this.json.accessors[t];if(n.bufferView===void 0&&n.sparse===void 0){let a=gn[n.type],c=Jt[n.componentType],i=n.normalized===!0,l=new c(n.count*a);return Promise.resolve(new w.BufferAttribute(l,a,i))}let r=[];return n.bufferView!==void 0?r.push(this.getDependency("bufferView",n.bufferView)):r.push(null),n.sparse!==void 0&&(r.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(r).then(function(a){let c=a[0],i=gn[n.type],l=Jt[n.componentType],f=l.BYTES_PER_ELEMENT,u=f*i,d=n.byteOffset||0,m=n.bufferView!==void 0?s.bufferViews[n.bufferView].byteStride:void 0,R=n.normalized===!0,A,C;if(m&&m!==u){let S=Math.floor(d/m),k="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+S+":"+n.count,P=o.cache.get(k);P||(A=new l(c,S*m,n.count*m/f),P=new w.InterleavedBuffer(A,m/f),o.cache.add(k,P)),C=new w.InterleavedBufferAttribute(P,i,d%m/f,R)}else c===null?A=new l(n.count*i):A=new l(c,d,n.count*i),C=new w.BufferAttribute(A,i,R);if(n.sparse!==void 0){let S=gn.SCALAR,k=Jt[n.sparse.indices.componentType],P=n.sparse.indices.byteOffset||0,B=n.sparse.values.byteOffset||0,U=new k(a[1],P,n.sparse.count*S),K=new l(a[2],B,n.sparse.count*i);c!==null&&(C=new w.BufferAttribute(C.array.slice(),C.itemSize,C.normalized));for(let ne=0,se=U.length;ne<se;ne++){let J=U[ne];if(C.setX(J,K[ne*i]),i>=2&&C.setY(J,K[ne*i+1]),i>=3&&C.setZ(J,K[ne*i+2]),i>=4&&C.setW(J,K[ne*i+3]),i>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return C})}loadTexture(t){let o=this.json,s=this.options,r=o.textures[t].source,a=o.images[r],c=this.textureLoader;if(a.uri){let i=s.manager.getHandler(a.uri);i!==null&&(c=i)}return this.loadTextureImage(t,r,c)}loadTextureImage(t,o,s){let n=this,r=this.json,a=r.textures[t],c=r.images[o],i=(c.uri||c.bufferView)+":"+a.sampler;if(this.textureCache[i])return this.textureCache[i];let l=this.loadImageSource(o,s).then(function(f){f.flipY=!1,f.name=a.name||c.name||"",f.name===""&&typeof c.uri=="string"&&c.uri.startsWith("data:image/")===!1&&(f.name=c.uri);let d=(r.samplers||{})[a.sampler]||{};return f.magFilter=$s[d.magFilter]||w.LinearFilter,f.minFilter=$s[d.minFilter]||w.LinearMipmapLinearFilter,f.wrapS=er[d.wrapS]||w.RepeatWrapping,f.wrapT=er[d.wrapT]||w.RepeatWrapping,n.associations.set(f,{textures:t}),f}).catch(function(){return null});return this.textureCache[i]=l,l}loadImageSource(t,o){let s=this,n=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());let a=n.images[t],c=self.URL||self.webkitURL,i=a.uri||"",l=!1;if(a.bufferView!==void 0)i=s.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let d=new Blob([u],{type:a.mimeType});return i=c.createObjectURL(d),i});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");let f=Promise.resolve(i).then(function(u){return new Promise(function(d,m){let R=d;o.isImageBitmapLoader===!0&&(R=function(A){let C=new w.Texture(A);C.needsUpdate=!0,d(C)}),o.load(w.LoaderUtils.resolveURL(u,r.path),R,void 0,m)})}).then(function(u){return l===!0&&c.revokeObjectURL(i),u.userData.mimeType=a.mimeType||q0(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",i),u});return this.sourceCache[t]=f,f}assignTexture(t,o,s,n){let r=this;return this.getDependency("texture",s.index).then(function(a){if(!a)return null;if(s.texCoord!==void 0&&s.texCoord>0&&(a=a.clone(),a.channel=s.texCoord),r.extensions[He.KHR_TEXTURE_TRANSFORM]){let c=s.extensions!==void 0?s.extensions[He.KHR_TEXTURE_TRANSFORM]:void 0;if(c){let i=r.associations.get(a);a=r.extensions[He.KHR_TEXTURE_TRANSFORM].extendTexture(a,c),r.associations.set(a,i)}}return n!==void 0&&(a.colorSpace=n),t[o]=a,a})}assignFinalMaterial(t){let o=t.geometry,s=t.material,n=o.attributes.tangent===void 0,r=o.attributes.color!==void 0,a=o.attributes.normal===void 0;if(t.isPoints){let c="PointsMaterial:"+s.uuid,i=this.cache.get(c);i||(i=new w.PointsMaterial,w.Material.prototype.copy.call(i,s),i.color.copy(s.color),i.map=s.map,i.sizeAttenuation=!1,this.cache.add(c,i)),s=i}else if(t.isLine){let c="LineBasicMaterial:"+s.uuid,i=this.cache.get(c);i||(i=new w.LineBasicMaterial,w.Material.prototype.copy.call(i,s),i.color.copy(s.color),i.map=s.map,this.cache.add(c,i)),s=i}if(n||r||a){let c="ClonedMaterial:"+s.uuid+":";n&&(c+="derivative-tangents:"),r&&(c+="vertex-colors:"),a&&(c+="flat-shading:");let i=this.cache.get(c);i||(i=s.clone(),r&&(i.vertexColors=!0),a&&(i.flatShading=!0),n&&(i.normalScale&&(i.normalScale.y*=-1),i.clearcoatNormalScale&&(i.clearcoatNormalScale.y*=-1)),this.cache.add(c,i),this.associations.set(i,this.associations.get(s))),s=i}t.material=s}getMaterialType(){return w.MeshStandardMaterial}loadMaterial(t){let o=this,s=this.json,n=this.extensions,r=s.materials[t],a,c={},i=r.extensions||{},l=[];if(i[He.KHR_MATERIALS_UNLIT]){let u=n[He.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(c,r,o))}else{let u=r.pbrMetallicRoughness||{};if(c.color=new w.Color(1,1,1),c.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;c.color.setRGB(d[0],d[1],d[2],w.LinearSRGBColorSpace),c.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(o.assignTexture(c,"map",u.baseColorTexture,w.SRGBColorSpace)),c.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,c.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(o.assignTexture(c,"metalnessMap",u.metallicRoughnessTexture)),l.push(o.assignTexture(c,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,c)})))}r.doubleSided===!0&&(c.side=w.DoubleSide);let f=r.alphaMode||xn.OPAQUE;if(f===xn.BLEND?(c.transparent=!0,c.depthWrite=!1):(c.transparent=!1,f===xn.MASK&&(c.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==w.MeshBasicMaterial&&(l.push(o.assignTexture(c,"normalMap",r.normalTexture)),c.normalScale=new w.Vector2(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;c.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==w.MeshBasicMaterial&&(l.push(o.assignTexture(c,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(c.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==w.MeshBasicMaterial){let u=r.emissiveFactor;c.emissive=new w.Color().setRGB(u[0],u[1],u[2],w.LinearSRGBColorSpace)}return r.emissiveTexture!==void 0&&a!==w.MeshBasicMaterial&&l.push(o.assignTexture(c,"emissiveMap",r.emissiveTexture,w.SRGBColorSpace)),Promise.all(l).then(function(){let u=new a(c);return r.name&&(u.name=r.name),Vt(u,r),o.associations.set(u,{materials:t}),r.extensions&&Kt(n,u,r),u})}createUniqueName(t){let o=w.PropertyBinding.sanitizeNodeName(t||"");return o in this.nodeNamesUsed?o+"_"+ ++this.nodeNamesUsed[o]:(this.nodeNamesUsed[o]=0,o)}loadGeometries(t){let o=this,s=this.extensions,n=this.primitiveCache;function r(c){return s[He.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(c,o).then(function(i){return tr(i,c,o)})}let a=[];for(let c=0,i=t.length;c<i;c++){let l=t[c],f=F0(l),u=n[f];if(u)a.push(u.promise);else{let d;l.extensions&&l.extensions[He.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=tr(new w.BufferGeometry,l,o),n[f]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){let o=this,s=this.json,n=this.extensions,r=s.meshes[t],a=r.primitives,c=[];for(let i=0,l=a.length;i<l;i++){let f=a[i].material===void 0?V0(this.cache):this.getDependency("material",a[i].material);c.push(f)}return c.push(o.loadGeometries(a)),Promise.all(c).then(function(i){let l=i.slice(0,i.length-1),f=i[i.length-1],u=[];for(let m=0,R=f.length;m<R;m++){let A=f[m],C=a[m],S,k=l[m];if(C.mode===bt.TRIANGLES||C.mode===bt.TRIANGLE_STRIP||C.mode===bt.TRIANGLE_FAN||C.mode===void 0)S=r.isSkinnedMesh===!0?new w.SkinnedMesh(A,k):new w.Mesh(A,k),S.isSkinnedMesh===!0&&S.normalizeSkinWeights(),C.mode===bt.TRIANGLE_STRIP?S.geometry=Yo(S.geometry,w.TriangleStripDrawMode):C.mode===bt.TRIANGLE_FAN&&(S.geometry=Yo(S.geometry,w.TriangleFanDrawMode));else if(C.mode===bt.LINES)S=new w.LineSegments(A,k);else if(C.mode===bt.LINE_STRIP)S=new w.Line(A,k);else if(C.mode===bt.LINE_LOOP)S=new w.LineLoop(A,k);else if(C.mode===bt.POINTS)S=new w.Points(A,k);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+C.mode);Object.keys(S.geometry.morphAttributes).length>0&&U0(S,r),S.name=o.createUniqueName(r.name||"mesh_"+t),Vt(S,r),C.extensions&&Kt(n,S,C),o.assignFinalMaterial(S),u.push(S)}for(let m=0,R=u.length;m<R;m++)o.associations.set(u[m],{meshes:t,primitives:m});if(u.length===1)return r.extensions&&Kt(n,u[0],r),u[0];let d=new w.Group;r.extensions&&Kt(n,d,r),o.associations.set(d,{meshes:t});for(let m=0,R=u.length;m<R;m++)d.add(u[m]);return d})}loadCamera(t){let o,s=this.json.cameras[t],n=s[s.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return s.type==="perspective"?o=new w.PerspectiveCamera(w.MathUtils.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):s.type==="orthographic"&&(o=new w.OrthographicCamera(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),s.name&&(o.name=this.createUniqueName(s.name)),Vt(o,s),Promise.resolve(o)}loadSkin(t){let o=this.json.skins[t],s=[];for(let n=0,r=o.joints.length;n<r;n++)s.push(this._loadNodeShallow(o.joints[n]));return o.inverseBindMatrices!==void 0?s.push(this.getDependency("accessor",o.inverseBindMatrices)):s.push(null),Promise.all(s).then(function(n){let r=n.pop(),a=n,c=[],i=[];for(let l=0,f=a.length;l<f;l++){let u=a[l];if(u){c.push(u);let d=new w.Matrix4;r!==null&&d.fromArray(r.array,l*16),i.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',o.joints[l])}return new w.Skeleton(c,i)})}loadAnimation(t){let o=this.json,s=this,n=o.animations[t],r=n.name?n.name:"animation_"+t,a=[],c=[],i=[],l=[],f=[];for(let u=0,d=n.channels.length;u<d;u++){let m=n.channels[u],R=n.samplers[m.sampler],A=m.target,C=A.node,S=n.parameters!==void 0?n.parameters[R.input]:R.input,k=n.parameters!==void 0?n.parameters[R.output]:R.output;A.node!==void 0&&(a.push(this.getDependency("node",C)),c.push(this.getDependency("accessor",S)),i.push(this.getDependency("accessor",k)),l.push(R),f.push(A))}return Promise.all([Promise.all(a),Promise.all(c),Promise.all(i),Promise.all(l),Promise.all(f)]).then(function(u){let d=u[0],m=u[1],R=u[2],A=u[3],C=u[4],S=[];for(let k=0,P=d.length;k<P;k++){let B=d[k],U=m[k],K=R[k],ne=A[k],se=C[k];if(B===void 0)continue;B.updateMatrix&&B.updateMatrix();let J=s._createAnimationTracks(B,U,K,ne,se);if(J)for(let N=0;N<J.length;N++)S.push(J[N])}return new w.AnimationClip(r,void 0,S)})}createNodeMesh(t){let o=this.json,s=this,n=o.nodes[t];return n.mesh===void 0?null:s.getDependency("mesh",n.mesh).then(function(r){let a=s._getNodeRef(s.meshCache,n.mesh,r);return n.weights!==void 0&&a.traverse(function(c){if(c.isMesh)for(let i=0,l=n.weights.length;i<l;i++)c.morphTargetInfluences[i]=n.weights[i]}),a})}loadNode(t){let o=this.json,s=this,n=o.nodes[t],r=s._loadNodeShallow(t),a=[],c=n.children||[];for(let l=0,f=c.length;l<f;l++)a.push(s.getDependency("node",c[l]));let i=n.skin===void 0?Promise.resolve(null):s.getDependency("skin",n.skin);return Promise.all([r,Promise.all(a),i]).then(function(l){let f=l[0],u=l[1],d=l[2];d!==null&&f.traverse(function(m){m.isSkinnedMesh&&m.bind(d,j0)});for(let m=0,R=u.length;m<R;m++)f.add(u[m]);return f})}_loadNodeShallow(t){let o=this.json,s=this.extensions,n=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=o.nodes[t],a=r.name?n.createUniqueName(r.name):"",c=[],i=n._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return i&&c.push(i),r.camera!==void 0&&c.push(n.getDependency("camera",r.camera).then(function(l){return n._getNodeRef(n.cameraCache,r.camera,l)})),n._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){c.push(l)}),this.nodeCache[t]=Promise.all(c).then(function(l){let f;if(r.isBone===!0?f=new w.Bone:l.length>1?f=new w.Group:l.length===1?f=l[0]:f=new w.Object3D,f!==l[0])for(let u=0,d=l.length;u<d;u++)f.add(l[u]);if(r.name&&(f.userData.name=r.name,f.name=a),Vt(f,r),r.extensions&&Kt(s,f,r),r.matrix!==void 0){let u=new w.Matrix4;u.fromArray(r.matrix),f.applyMatrix4(u)}else r.translation!==void 0&&f.position.fromArray(r.translation),r.rotation!==void 0&&f.quaternion.fromArray(r.rotation),r.scale!==void 0&&f.scale.fromArray(r.scale);return n.associations.has(f)||n.associations.set(f,{}),n.associations.get(f).nodes=t,f}),this.nodeCache[t]}loadScene(t){let o=this.extensions,s=this.json.scenes[t],n=this,r=new w.Group;s.name&&(r.name=n.createUniqueName(s.name)),Vt(r,s),s.extensions&&Kt(o,r,s);let a=s.nodes||[],c=[];for(let i=0,l=a.length;i<l;i++)c.push(n.getDependency("node",a[i]));return Promise.all(c).then(function(i){for(let f=0,u=i.length;f<u;f++)r.add(i[f]);let l=f=>{let u=new Map;for(let[d,m]of n.associations)(d instanceof w.Material||d instanceof w.Texture)&&u.set(d,m);return f.traverse(d=>{let m=n.associations.get(d);m!=null&&u.set(d,m)}),u};return n.associations=l(r),r})}_createAnimationTracks(t,o,s,n,r){let a=[],c=t.name?t.name:t.uuid,i=[];_t[r.path]===_t.weights?t.traverse(function(d){d.morphTargetInfluences&&i.push(d.name?d.name:d.uuid)}):i.push(c);let l;switch(_t[r.path]){case _t.weights:l=w.NumberKeyframeTrack;break;case _t.rotation:l=w.QuaternionKeyframeTrack;break;case _t.position:case _t.scale:l=w.VectorKeyframeTrack;break;default:s.itemSize===1?l=w.NumberKeyframeTrack:l=w.VectorKeyframeTrack;break}let f=n.interpolation!==void 0?_0[n.interpolation]:w.InterpolateLinear,u=this._getArrayFromAccessor(s);for(let d=0,m=i.length;d<m;d++){let R=new l(i[d]+"."+_t[r.path],o.array,u,f);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(R),a.push(R)}return a}_getArrayFromAccessor(t){let o=t.array;if(t.normalized){let s=Zn(o.constructor),n=new Float32Array(o.length);for(let r=0,a=o.length;r<a;r++)n[r]=o[r]*s;o=n}return o}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(s){let n=this instanceof w.QuaternionKeyframeTrack?Xn:Oo;return new n(this.times,this.values,this.getValueSize()/3,s)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function K0(e,t,o){let s=t.attributes,n=new w.Box3;if(s.POSITION!==void 0){let c=o.json.accessors[s.POSITION],i=c.min,l=c.max;if(i!==void 0&&l!==void 0){if(n.set(new w.Vector3(i[0],i[1],i[2]),new w.Vector3(l[0],l[1],l[2])),c.normalized){let f=Zn(Jt[c.componentType]);n.min.multiplyScalar(f),n.max.multiplyScalar(f)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let c=new w.Vector3,i=new w.Vector3;for(let l=0,f=r.length;l<f;l++){let u=r[l];if(u.POSITION!==void 0){let d=o.json.accessors[u.POSITION],m=d.min,R=d.max;if(m!==void 0&&R!==void 0){if(i.setX(Math.max(Math.abs(m[0]),Math.abs(R[0]))),i.setY(Math.max(Math.abs(m[1]),Math.abs(R[1]))),i.setZ(Math.max(Math.abs(m[2]),Math.abs(R[2]))),d.normalized){let A=Zn(Jt[d.componentType]);i.multiplyScalar(A)}c.max(i)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(c)}e.boundingBox=n;let a=new w.Sphere;n.getCenter(a.center),a.radius=n.min.distanceTo(n.max)/2,e.boundingSphere=a}function tr(e,t,o){let s=t.attributes,n=[];function r(a,c){return o.getDependency("accessor",a).then(function(i){e.setAttribute(c,i)})}for(let a in s){let c=Yn[a]||a.toLowerCase();c in e.attributes||n.push(r(s[a],c))}if(t.indices!==void 0&&!e.index){let a=o.getDependency("accessor",t.indices).then(function(c){e.setIndex(c)});n.push(a)}return w.ColorManagement.workingColorSpace!==w.LinearSRGBColorSpace&&"COLOR_0"in s&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${w.ColorManagement.workingColorSpace}" not supported.`),Vt(e,t),K0(e,t,o),Promise.all(n).then(function(){return t.targets!==void 0?O0(e,t.targets,o):e})}var q=st(Xe("three"));var Jn={outer:[[-.01249,-.25421],[-.04635,-.25446],[-.08548,-.24762],[-.12137,-.23523],[-.14742,-.21875],[-.15945,-.19975],[-.16873,-.19294],[-.1717,-.18558],[-.16972,-.17054],[-.16307,-.15445],[-.16791,-.14039],[-.17741,-.12588],[-.17486,-.107],[-.17917,-.08499],[-.19891,-.053],[-.21346,-.04686],[-.2288,-.03473],[-.2745,-.04507],[-.29377,-.05224],[-.31526,-.07328],[-.32113,-.09039],[-.32024,-.10881],[-.31536,-.12577],[-.30969,-.13275],[-.29646,-.14244],[-.29125,-.14209],[-.28836,-.13787],[-.29848,-.11125],[-.29436,-.09417],[-.27753,-.07308],[-.26329,-.06663],[-.23312,-.06997],[-.21626,-.0761],[-.20332,-.09075],[-.18886,-.12317],[-.19314,-.14252],[-.20072,-.15908],[-.2174,-.17408],[-.22607,-.17103],[-.23235,-.17228],[-.23598,-.1813],[-.24522,-.187],[-.2607,-.20358],[-.26469,-.2158],[-.27226,-.22087],[-.27979,-.22217],[-.29144,-.22024],[-.30633,-.21186],[-.31336,-.21312],[-.32473,-.22013],[-.34308,-.22016],[-.34757,-.21402],[-.34143,-.20356],[-.34143,-.19885],[-.36531,-.17113],[-.37411,-.17076],[-.38794,-.18092],[-.40157,-.17275],[-.41714,-.17944],[-.43613,-.17987],[-.4562,-.16824],[-.44967,-.13859],[-.45084,-.13582],[-.46079,-.13465],[-.47047,-.14335],[-.48289,-.14606],[-.49529,-.14018],[-.50118,-.12678],[-.50037,-.12147],[-.49398,-.11332],[-.46113,-.11701],[-.44922,-.10483],[-.43072,-.09258],[-.43092,-.08933],[-.44122,-.08496],[-.44466,-.07878],[-.43691,-.06198],[-.42724,-.05555],[-.41085,-.03171],[-.39608,.00754],[-.3938,.034],[-.3903,.04774],[-.37393,.07044],[-.36197,.08263],[-.34205,.09719],[-.32712,.1041],[-.30625,.1084],[-.27829,.1044],[-.27252,.09638],[-.27032,.07674],[-.25497,.04381],[-.23654,.02431],[-.21531,.00991],[-.20317,.0048],[-.18337,.00288],[-.16729,.00606],[-.15631,.00109],[-.139,-0],[-.12881,.00694],[-.10575,.01492],[-.07309,.03283],[-.05346,.06492],[-.0496,.08061],[-.05009,.09696],[-.07497,.14795],[-.09218,.15717],[-.10347,.16615],[-.12241,.16376],[-.13585,.15306],[-.14754,.14751],[-.16249,.13142],[-.16591,.1222],[-.17386,.11521],[-.1757,.10905],[-.17388,.09618],[-.16991,.0926],[-.15623,.10678],[-.14214,.11682],[-.12615,.11746],[-.1072,.11227],[-.1031,.09352],[-.09485,.09315],[-.09036,.08773],[-.08852,.06894],[-.09087,.05865],[-.10077,.04212],[-.10892,.03303],[-.12761,.02413],[-.15133,.02026],[-.165,.02114],[-.18763,.03299],[-.21251,.0426],[-.22447,.06397],[-.23386,.07527],[-.23876,.09451],[-.23905,.11028],[-.23647,.14678],[-.23314,.16299],[-.2175,.19103],[-.20507,.20619],[-.16774,.23552],[-.10954,.25318],[-.09944,.25446],[-.08732,.25284],[-.08225,.248],[-.08662,.24061],[-.09831,.23851],[-.11525,.23934],[-.11925,.23773],[-.12078,.23461],[-.11787,.22804],[-.10729,.22597],[-.0934,.21457],[-.08694,.21341],[-.07715,.21734],[-.05149,.24341],[-.04314,.24617],[-.03508,.24186],[-.02358,.22808],[-.01763,.20643],[-.01698,.18979],[-.01237,.18949],[-.00567,.19874],[.00678,.19981],[.02509,.18594],[.03149,.17739],[.05964,.16767],[.06791,.16884],[.09802,.18816],[.10739,.19142],[.11624,.19201],[.13779,.18716],[.1411,.18327],[.13266,.16414],[.13315,.16043],[.14164,.15192],[.14948,.14826],[.1592,.14688],[.17283,.1486],[.18309,.14624],[.21242,.12614],[.22942,.10521],[.23419,.09504],[.24279,.06341],[.25987,.04141],[.28614,.0217],[.31643,.01406],[.34093,.00178],[.35072,-.00682],[.37844,-.00784],[.4053,-.01431],[.43476,-.01295],[.46158,-.00414],[.48919,.01537],[.497,.0171],[.50118,.0141],[.50004,.00107],[.48318,-.02918],[.47433,-.03413],[.46776,-.04124],[.44676,-.04012],[.43647,-.04337],[.43493,-.04818],[.44751,-.0548],[.44851,-.06018],[.42394,-.07914],[.4047,-.09094],[.35915,-.10056],[.33151,-.09615],[.28317,-.09606],[.26001,-.11062],[.24866,-.12455],[.22872,-.1368],[.19458,-.14633],[.17869,-.15458],[.17094,-.15551],[.16467,-.15119],[.16641,-.13883],[.17376,-.13359],[.19396,-.12847],[.20194,-.11921],[.21202,-.11205],[.21517,-.10467],[.21124,-.09457],[.20108,-.09203],[.15575,-.10521],[.14459,-.1049],[.11518,-.09753],[.09721,-.09597],[.07996,-.08448],[.07164,-.07096],[.06417,-.06348],[.05986,-.04253],[.06207,-.02647],[.07363,-.00929],[.09287,.0048],[.11,.01066],[.12735,.01004],[.13608,.00269],[.13762,-.0023],[.13618,-.01207],[.1287,-.02967],[.13461,-.03557],[.14503,-.03472],[.1591,-.02235],[.16366,-.01427],[.16878,.00244],[.16643,.02039],[.15519,.03673],[.13779,.04922],[.11818,.05719],[.09819,.06134],[.0834,.07517],[.07525,.07414],[.06521,.06464],[.06035,.04652],[.05087,.03651],[.03406,.03717],[.02011,.03273],[.01414,.0272],[.011,.01886],[.01106,.01099],[.01409,.00483],[.02144,74e-5],[.02214,-.00393],[.01801,-.00999],[.01037,-.01414],[.00519,-.01378],[.00153,-.01765],[-.00295,-.02927],[-.00393,-.04539],[.00354,-.0586],[.01556,-.066],[.01783,-.07515],[.01707,-.08454],[.02051,-.0922],[.02953,-.09583],[.08712,-.13363],[.12779,-.1493],[.13193,-.15578],[.1174,-.16916],[.11227,-.18587],[.0946,-.20613],[.06644,-.22279],[.04989,-.23613],[.01767,-.24873]],under:[[-.01249,-.25421],[-.06102,-.25305],[-.10352,-.24267],[-.12137,-.23523],[-.14744,-.21877],[-.15476,-.20656],[-.16822,-.19358],[-.18051,-.17598],[-.18748,-.17145],[-.19578,-.16952],[-.20882,-.17053],[-.23295,-.17973],[-.25341,-.1972],[-.26518,-.21646],[-.27141,-.22058],[-.28078,-.22211],[-.30849,-.2172],[-.32959,-.22102],[-.34137,-.22075],[-.34719,-.21634],[-.3513,-.19619],[-.36337,-.18412],[-.37096,-.18138],[-.3877,-.18117],[-.40226,-.17741],[-.4299,-.18073],[-.43781,-.17925],[-.45442,-.17058],[-.46217,-.15879],[-.47115,-.15053],[-.49411,-.14131],[-.50123,-.12683],[-.50075,-.1222],[-.49464,-.11365],[-.46586,-.11233],[-.457,-.1074],[-.44989,-.09957],[-.44665,-.09246],[-.44474,-.07884],[-.43693,-.06196],[-.42362,-.04883],[-.41103,-.03153],[-.39722,.00639],[-.39133,.04532],[-.37236,.07233],[-.34346,.0963],[-.32541,.10469],[-.3052,.1084],[-.26547,.10374],[-.25611,.1055],[-.24895,.10984],[-.23944,.12217],[-.23441,.15966],[-.21804,.19043],[-.20335,.20792],[-.16774,.23552],[-.15382,.24114],[-.10267,.25436],[-.08644,.25257],[-.07534,.24528],[-.06824,.2432],[-.05586,.2432],[-.04388,.24636],[-.03633,.24291],[-.02707,.23378],[-.01878,.21563],[-.01078,.20639],[-.00363,.20205],[.01004,.19848],[.03305,.17895],[.04663,.17185],[.05793,.17021],[.06835,.17185],[.09874,.18858],[.11023,.19201],[.13779,.18716],[.14145,.18361],[.14478,.16655],[.15296,.15634],[.16157,.15116],[.18536,.14506],[.21065,.12782],[.22121,.11655],[.23326,.09756],[.24287,.06349],[.26385,.03849],[.28788,.02114],[.31563,.01441],[.35239,-.00515],[.37844,-.00784],[.40663,-.01413],[.42329,-.01413],[.44015,-.01144],[.4608,-.00451],[.49084,.016],[.49764,.01699],[.50118,.0141],[.50004,.00107],[.4832,-.02921],[.4581,-.04779],[.44689,-.06186],[.4047,-.09094],[.36025,-.10051],[.32579,-.09615],[.28174,-.09787],[.26163,-.10994],[.24737,-.12557],[.22323,-.13935],[.19543,-.14604],[.175,-.15546],[.15207,-.15066],[.1389,-.15273],[.12083,-.16684],[.11184,-.18659],[.09653,-.20461],[.0659,-.2234],[.05212,-.23491],[.01767,-.24873]]};var ar="#c63831",W0="#9c211e",ir="#efc45f",pt=new q.MeshStandardMaterial({color:ir,metalness:.42,roughness:.36}),cr=new q.MeshStandardMaterial({color:"#fbf6ec",roughness:1}),ki=new q.MeshStandardMaterial({color:ar,roughness:.6});function Uo(e,t,o,s){let n=document.createElement("canvas");n.width=e,n.height=t,o(n.getContext("2d"),e,t);let r=new q.CanvasTexture(n);return r.colorSpace=q.SRGBColorSpace,r.anisotropy=4,s&&(r.wrapS=r.wrapT=q.RepeatWrapping,r.repeat.set(...s)),r}var rt=(e,t,o=[0,0,0],s=[0,0,0],n=[1,1,1])=>{let r=new q.Mesh(e,t);return r.position.set(...o),r.rotation.set(...s),r.scale.set(...n),r},$t=(e,t,o,s=!1,n)=>rt(new q.TubeGeometry(new q.CatmullRomCurve3(e.map(r=>new q.Vector3(...r)),s),n||Math.max(16,e.length*4),t,6,s),o);function X0(){return Uo(1024,512,(t,o,s)=>{t.fillStyle=ar,t.fillRect(0,0,o,s);for(let a=0;a<s;a+=4)t.fillStyle=a%8?"rgba(255,255,255,.035)":"rgba(0,0,0,.05)",t.fillRect(0,a,o,2);let n=64;for(let a=-n;a<s+n;a+=n)for(let c=-n;c<o+n;c+=n){let i=c+(a/n%2?n/2:0),l=t.createRadialGradient(i-5,a-8,1,i,a,38);l.addColorStop(0,"rgba(255,192,157,.16)"),l.addColorStop(1,"rgba(105,0,0,.08)"),t.fillStyle=l,t.beginPath(),t.moveTo(i,a-32),t.lineTo(i+32,a),t.lineTo(i,a+32),t.lineTo(i-32,a),t.closePath(),t.fill()}t.strokeStyle=W0,t.lineWidth=2.2,t.lineCap="round";let r=64;for(let a=-s;a<o+s;a+=r)t.beginPath(),t.moveTo(a,0),t.lineTo(a+s,s),t.stroke(),t.beginPath(),t.moveTo(a,s),t.lineTo(a+s,0),t.stroke();t.strokeStyle="rgba(255,230,200,.18)",t.lineWidth=1.5;for(let a=-s;a<o+s;a+=r)t.beginPath(),t.moveTo(a+3,0),t.lineTo(a+s+3,s),t.stroke(),t.beginPath(),t.moveTo(a+3,s),t.lineTo(a+s+3,0),t.stroke()})}var lr=.237,Y0=.292,Z0=.226,Q0=.3,ur=-.03,J0=2.5;function uo(e,t){let o=(t-ur)/Q0,s=Math.pow(Math.max(1-Math.pow(Math.abs(o),4),0),.25),n=Math.cos(e),r=Math.sin(e),a=2/J0;return new q.Vector3(Y0*s*Math.sign(n)*Math.pow(Math.abs(n),a),lr+Z0*s*Math.sign(r)*Math.pow(Math.abs(r),a),t)}var Bi=Math.PI+.22;var nr=.082,sr=e=>new q.Shape(e.map(([o,s])=>new q.Vector2(o*nr,s*nr))),$0=new q.MeshStandardMaterial({color:"#9a6f24",roughness:.55,metalness:.3}),Li=new q.MeshStandardMaterial({color:"#b8862b",roughness:.5,metalness:.3});function ea(){let e=new q.Group;e.add(rt(new q.ExtrudeGeometry(sr(Jn.under),{depth:.0012,bevelEnabled:!1}),$0));let t=rt(new q.ExtrudeGeometry(sr(Jn.outer),{depth:.0026,bevelEnabled:!0,bevelSize:.0014,bevelThickness:.0016,bevelSegments:2}),pt);return t.position.z=.0014,e.add(t),e}function ta(e,t,o,s,n=1,r=0){t.position.copy(o).addScaledVector(s,.0045),t.scale.setScalar(n),t.up.set(0,Math.abs(s.y)>.85?0:1,Math.abs(s.y)>.85?-1:0),t.lookAt(t.position.clone().add(s)),t.rotateZ(r),e.add(t)}function rr(e,t){let s=uo(e,t),n=uo(e+.002,t).sub(s),r=uo(e,t+.002).sub(s),a=new q.Vector3().crossVectors(n,r).normalize();return a.dot(s.clone().sub(new q.Vector3(0,lr,ur)))<0?a.negate():a}function oa(){let e=new q.Group,t=new q.Shape;t.moveTo(-.034,.008),t.bezierCurveTo(-.04,.014,-.044,.022,-.04,.028),t.lineTo(-.024,.014),t.lineTo(.024,.014),t.lineTo(.04,.028),t.bezierCurveTo(.044,.022,.04,.014,.034,.008),t.lineTo(.024,-.01),t.lineTo(-.024,-.01),t.closePath();let o=new q.ExtrudeGeometry(t,{depth:.022,bevelEnabled:!0,bevelSize:.004,bevelThickness:.004,bevelSegments:3});return o.translate(0,0,-.011),e.add(rt(o,pt)),e.add(rt(new q.SphereGeometry(.014,16,10,0,Math.PI*2,0,Math.PI/2),pt,[0,.014,0],[0,0,0],[1.4,.8,1])),e}function na(e=.014){let t=new q.Group;return t.add(rt(new q.SphereGeometry(e,18,12),pt,[0,0,0],[0,0,0],[1,1.06,1])),t.add(rt(new q.TorusGeometry(e,.0016,6,20),pt,[0,-.003,0],[Math.PI/2,0,0])),t.add(rt(new q.BoxGeometry(.0022,.008,.001),new q.MeshStandardMaterial({color:"#553420"}),[0,-e*.8,e*.99])),t.add(rt(new q.TorusGeometry(.0042,.0012,5,12),pt,[0,e*1.1,0])),t}function fr(e=.05,t=.009){let o=new q.Group,s=new q.MeshStandardMaterial({color:"#d63a34",roughness:.8});o.add(rt(new q.CylinderGeometry(t*.7,t*.8,.008,10),pt,[0,-.004,0])),o.add(rt(new q.SphereGeometry(t*.75,10,8),s,[0,-.012,0]));for(let n=0;n<9;n++){let r=(n-4)*t*.22;o.add($t([[r*.4,-.012,0],[r*.8,-e*.5,0],[r,-e,0]],.0017,s))}return o}function sa(){let e=new q.Group,t=.056,o=.048,s=Uo(512,256,(l,f,u)=>{l.fillStyle="#d23a33",l.fillRect(0,0,f,u);for(let d=0;d<u;d+=3)l.fillStyle=d%6?"rgba(255,255,255,.05)":"rgba(0,0,0,.05)",l.fillRect(0,d,f,1.5);l.strokeStyle=ir,l.lineWidth=3;for(let d=0;d<=6;d++)l.beginPath(),l.moveTo(d*f/6,0),l.lineTo(d*f/6,u),l.stroke();l.strokeStyle="#e9b04a",l.fillStyle="#e9b04a",l.lineWidth=2;for(let d=0;d<6;d++){let m=(d+.5)*f/6,R=u*.55;l.beginPath(),l.arc(m,R,12,0,6.3),l.stroke(),l.beginPath(),l.arc(m,R,4,0,6.3),l.fill();for(let A=0;A<8;A++){let C=A*Math.PI/4;l.beginPath(),l.moveTo(m+Math.cos(C)*5,R+Math.sin(C)*5),l.lineTo(m+Math.cos(C)*11,R+Math.sin(C)*11),l.stroke()}}}),n=[];for(let l=0;l<=14;l++){let f=l/14*Math.PI/2;n.push(new q.Vector2(t*Math.cos(f),o*Math.sin(f)))}let r=rt(new q.LatheGeometry(n,48),new q.MeshStandardMaterial({map:s,roughness:.5,metalness:.08,side:q.DoubleSide}));r.position.y=.006,e.add(r);let a=Uo(256,32,(l,f,u)=>{l.fillStyle="#e8b64a",l.fillRect(0,0,f,u),l.fillStyle="#c98f2a";for(let d=0;d<f;d+=16)l.fillRect(d,4,8,3),l.fillRect(d+8,u-7,8,3)});e.add(rt(new q.CylinderGeometry(t*1.02,t*1.1,.015,48,1,!0),new q.MeshStandardMaterial({map:a,metalness:.4,roughness:.38,side:q.DoubleSide}),[0,.0075,0])),e.add(rt(new q.TorusGeometry(t*1.06,.0024,6,48),pt,[0,8e-4,0],[Math.PI/2,0,0])),e.add(rt(new q.TorusGeometry(t*1.02,.0024,6,48),pt,[0,.0152,0],[Math.PI/2,0,0])),e.add(rt(new q.SphereGeometry(.0185,20,14),cr,[0,o+.014,0]));let c=new q.Group;c.position.set(t*.98,.017,.012),c.rotation.z=-.12,c.add(rt(new q.SphereGeometry(.0058,10,8),pt));let i=fr(.042,.008);return i.position.y=-.004,i.children.forEach(l=>l.material===pt||null),c.add(i),e.add(c),e}function hr(e){let t=new q.Group;t.name="\u65B0\u5E74\u88DD\u626E",e.add(t);let o=(S,k)=>{let P=.28+(Math.PI-.56)*S,B=-.28+.45*k,U=uo(P,B),K=rr(P,B);U.addScaledVector(K,.018);let ne=Math.pow(Math.abs(2*S-1),3)*.018;return U.x+=Math.sign(U.x)*ne,U},s=48,n=30,r=[],a=[],c=[];for(let S=0;S<=n;S++)for(let k=0;k<=s;k++){let P=o(k/s,S/n);r.push(P.x,P.y,P.z),a.push(k/s*1.6,S/n)}for(let S=0;S<n;S++)for(let k=0;k<s;k++){let P=S*(s+1)+k,B=P+s+1;c.push(P,P+1,B,P+1,B+1,B)}let i=new q.BufferGeometry;i.setAttribute("position",new q.Float32BufferAttribute(r,3)),i.setAttribute("uv",new q.Float32BufferAttribute(a,2)),i.setIndex(c),i.computeVertexNormals();let l=rt(i,new q.MeshStandardMaterial({map:X0(),roughness:.78,side:q.DoubleSide}));l.name="\u7D05\u8272\u65B0\u5E74\u6597\u7BF7",t.add(l);for(let S of[0,1]){let k=[];for(let P=0;P<=30;P++)k.push(o(S,P/30).toArray());t.add($t(k,.011,cr)),t.add($t(k,.0026,pt))}for(let S of[0,1]){let k=[];for(let P=0;P<=40;P++)k.push(o(P/40,S).toArray());t.add($t(k,.0028,pt))}for(let S of[.42,Math.PI-.42]){let P=uo(S,-.07),B=rr(S,-.07);P.addScaledVector(B,.02),ta(t,ea(),P,B,.85)}let f=Uo(128,16,(S,k,P)=>{S.fillStyle="#c8352f",S.fillRect(0,0,k,P),S.strokeStyle="#8f1f1b",S.lineWidth=3;for(let B=-16;B<k+16;B+=12)S.beginPath(),S.moveTo(B,P),S.lineTo(B+12,0),S.stroke()},[14,1]),u=[];for(let S=0;S<=20;S++){let k=S/20,P=1-(2*k-1)**2;u.push([(k-.5)*.3,.352-.045*P,.165+.075*P])}t.add($t(u,.0075,new q.MeshStandardMaterial({map:f,roughness:.7})));let d=new q.Group;d.position.set(0,.318,.262),t.add(d),d.add(oa());let m=$t([[0,-.012,0],[0,-.026,.002]],.0016,pt);d.add(m);let R=na(.0145);R.position.set(0,-.043,.002),d.add(R);let A=fr(.05,.009);A.position.set(0,-.062,.002),d.add(A);let C=sa();return C.position.set(.038,.742,.098),C.rotation.set(.1,0,-.2),t.add(C),t}return br(ra);})();

const hang=lantern;
let night=false,mode=0,tick=()=>{},cityPend=[],spotlights=[],press=()=>{},waiting=[],loader=new Cast.GLTFLoader(),memo={}
function load(name){return memo[name]??=loader.loadAsync(new URL('./models/'+name+'.glb',import.meta.url).href)}
function kit(name,x,z,{h,rot,y0,then}){
let obj=new T.Group();scene.add(obj);obj.position.set(x,y0,z)
waiting.push(load(name.includes('orbit')?'orbit':name).then(gl=>{
let w=new T.Group(),o=gl.scene.clone(true);w.add(o);w.rotation.y=rot;let b=new T.Box3().setFromObject(w);w.scale.setScalar(h/(b.max.y-b.min.y));b.setFromObject(w);let c=b.getCenter(V(0,0,0));w.position.set(-c.x,-b.min.y,-c.z);obj.add(w);then(o,gl)
}));return obj}
const spot=(x,y,z,p)=>{let l=new T.PointLight(0xffcd8f,0,3.65);l.position.set(x,y,z);scene.add(l);spotlights.push([l,p])}
setRoot(scene)
const sky=new T.HemisphereLight(0xfffafa,0xffe1bb,1.83),sun=new T.DirectionalLight(0xffedcd,2.05);sun.position.set(-4,7,5);if(!map)scene.add(sky,sun)
const festive=!day&&opts.get("season")!=="day",activeFestival=()=>festive?"cny":null
const views=build()
let btns=document.querySelectorAll('button')
function view(i){
if(i===views.length){night=!night;i=mode}
mode=i
sky.intensity=night?.72:1.83;sky.color.set(night?0x91aff8:0xfffafa);sun.intensity=night?.36:2.05
paper.emissiveIntensity=night?1.52:.09;milk.emissiveIntensity=night?1.46:.08;spotlights.forEach(([l,p])=>l.intensity=night?p:0)
document.body.classList.toggle('dark',night);renderer.setClearColor(night?0x192844:0xeff4eb,1)
btns.forEach((b,k)=>b.classList.toggle('on',k===i||k===views.length&&night));btns[views.length].textContent=night?'白天':'夜景'
let [x,y,z,a,b,c]=views[i];ctrl.target.set(x,y,z);cam.position.copy(ctrl.target).addScaledVector(V(a,b,c),Math.max(1,(i===0?.83:.87)/cam.aspect));ctrl.update()
}
let last=0
function frame(ms){let t=ms*.001,dt=Math.min(.07,t-last);last=t;tick(t,dt);anims.forEach(f=>f(t,dt));renderer.render(scene,cam);requestAnimationFrame(frame)}
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);view(mode)}
onresize()
btns.forEach((b,i)=>b.onclick=()=>{view(i);if(i<views.length)press(i)})
if(!map&&lv===5){
 const observe=document.createElement('button');
 observe.textContent='望遠鏡';
 observe.onclick=()=>{view(0);press('scope')};
 document.querySelector('footer').append(observe);
}
let tapAt;cv.addEventListener("pointerdown",e=>tapAt=[e.clientX,e.clientY]);cv.onclick=e=>{if(tapAt&&Math.hypot(e.clientX-tapAt[0],e.clientY-tapAt[1])>6)return;let r=new T.Raycaster();r.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);press(-1,r)}
if(!map)window.ready=Promise.all(waiting).then(()=>{document.querySelector('img').hidden=true;document.body.dataset.ready='ok';if(location.hash==='#tea'&&level>=4){view(4);press(4)}frame(performance.now())}).catch(e=>{console.error(e);cv.hidden=true;usePhotos()})

function build(){
let panels=[],verseIndex=0;const verses=[['星光陪我守歲','花香伴你迎春'],['一院星光添笑語','滿窗燈火照團圓'],['小犬搖尾迎春到','稚子開門抱福來']]
function changeVerse(n){
verseIndex=n%3
for(let p of panels){p.parent.remove(p);p.material.map.dispose();p.material.dispose();p.geometry.dispose()}
panels=verses[verseIndex].map((line,i)=>printFace(villaView,.104,.71,i?-.346:.346,.618,.009,(c,w,h)=>{
c.scale(w/120,h/820);c.fillStyle='#ad3f33';c.fillRect(0,0,120,820);c.strokeStyle='#d99557';c.lineWidth=2;c.strokeRect(6,6,108,808)
c.font='bold 87px "Noto Serif CJK TC",serif';c.textAlign='center';c.fillStyle='#ffe3a3'
Array.from(line).forEach((v,j)=>c.fillText(v,60,86+(j+.5)*675/line.length))
c.beginPath();c.arc(60,766,18,0,7);c.fill();c.beginPath();c.ellipse(60,766,34,8,-.32,0,7);c.stroke()
}))
}

const DOG_ZONE={3:[1.18,1.94,2.17,2.83],4:[1.18,1.94,2.17,2.83],5:[1.18,1.94,2.17,2.83]};const DOG_PLAY={3:{at:[1.15,2.1],face:[1.75,2.1],go:[[.91,2.62]]},4:{at:[1.17,2.3],face:[1.7,2.3],go:[[1.01,2.65]]},5:{at:[1.22,2.75],face:[1.7,2.75],go:[[1.08,2.67]]}};const homeRoutes=(()=>{const frontDoor=[0,3.43];
/* mayor.js M1–M5: use the villa front door. Lv2+ paths go around
   the fountain; Lv5 also keeps the original white gazebo bench. */


/* 12-10 家長：小狗只在右邊靠樹的空地活動；市長、Avery 要跟小狗玩就走到那邊站著（小狗會跑過來跳、握手、繞圈跑），比較不會跟其他人衝突。養了小狗（Lv3 起）才有這條。 */
const dogPlay=lv=>{ const p=DOG_PLAY[lv]; return {family:'dog',pool:'special',who:['市長','Avery'],max:1,door:frontDoor,in:[],out:[],stay:[{at:p.at,act:'pat',face:p.face,go:p.go,sec:[12,18]}]}; };   // 蹲下來摸小狗的頭（vip_common.js 的 pat）
const withDog=(lv,base)=>({ get groups(){ const g=base.groups; return window.__wcMayorDog?{...g,dogPlay:dogPlay(lv)}:g; } });
const steps=[[0,.31],[0,.24],[0,.12],[0,-.23]];
function home(approach,withBench=false){
  const porch=[...approach,[0,.72]];
  const inside={door:frontDoor,in:[...porch,...steps],
    out:[...porch,...steps.slice(0,-1)].reverse(),stairs:true,inside:true,max:1};
  const common={door:frontDoor,in:porch,out:[...porch].reverse(),max:1};
  return {groups:{
    vipHome:{...inside,who:['市長','Avery'],sec:[15,30]},
    averyDoor:{...common,who:['Avery'],sec:[7,14],stay:[{at:[-.24,.76],act:'waitdoor',face:[-.24,2.76]}]},
    mail:{...common,who:['郵差'],sec:[4,8],stay:[{at:[.25,.85],act:'stand',face:[0,.16]}]},
    ...(withBench?{vipBench:{who:['市長','Avery'],max:2,door:[-.22,3.43],in:[],out:[],
      stay:[
        {at:[-2.27,1.48],act:'sit',seat:.315,face:[-2.27,2.1],pair:'gazebo',stand:[-2.27,2.04],
          go:[[-.9,3.2],[-1.9,2.62],[-2.24,2.24],[-2.27,2.04]],sec:[10,10]},
        {at:[-1.93,1.48],act:'sit',seat:.315,face:[-1.93,2.1],pair:'gazebo',stand:[-1.93,2.04],
          go:[[-.72,2.95],[-1.72,2.45],[-1.96,2.24],[-1.93,2.04]],sec:[10,10]},
      ]}}:{}),
  }};
}

return {t:'mayor',lv:{
  1:home([[0,2.77],[0,1.65]]),
  2:home([[0,2.95],[.82,2.57],[.86,1.49],[.49,1.02]]),
  3:withDog(3,home([[0,3.00],[.91,2.62],[.93,1.46],[.51,1.02]])),
  4:withDog(4,home([[0,3.05],[1.01,2.65],[1.02,1.45],[.51,1.03]])),
  /* 12-09：聖誕期間 Lv5 的雪橇和麋鹿放在前院左前方，剛好擋住「大門→涼亭」的路，所以聖誕期間不去涼亭（和市政廳聖誕期間不坐長椅同樣做法） */
  5:(()=>{ const pts=[[0,3.10],[1.08,2.67],[1.11,1.88],[.96,1.29],[.50,1.01]], withBench=home(pts,true), plain=home(pts,false);
    return withDog(5,{ get groups(){ return activeFestival()==='xmas'?plain.groups:withBench.groups; } }); })(),
}};})();const yardDog=(()=>{/* 市長家的小狗（12-10 家長：放棄原本的貓和狗，專心做新的狗；小狗只在「右邊靠樹的空地」活動，市長、Avery 要跟牠玩就走過去那邊）。
   模型：models/ipad-pets/toy-dog.glb（blender/sdf_dog.py 產生；身體、頭、尾巴、四條腿各自一塊）。
   ─ 自己玩：在活動區裡走走停停；停下來隨機坐下、趴下、低頭聞地上、伏地邀玩、歪頭。
   ─ 市長或 Avery 在院子裡（離活動區遠）：小狗跑到活動區靠他那一邊，坐著看他、搖尾巴，不跑出活動區。
   ─ 市長或 Avery 走到活動區旁邊（visits/mayor.js 的 dogPlay 會讓他們過來站著陪牠）：小狗跑過去，跳一跳、轉一圈，他們開心大笑；
     接著坐在面前抬頭看，市長輪流餵零食或丟球，Avery 餵零食（都在活動區裡），一直玩到他們離開。
   ─ 蓋好、升級（wc-cheer）：小狗原地開心地跳。
   座標都是市長家的地塊座標（大門朝 +z）。不用球疊（照《建築風格與做法》二之六）。 */




const V = new THREE.Vector3(), Q = new THREE.Vector3();
const rnd = (a, b) => a + Math.random() * (b - a);
const ang = a => Math.atan2(Math.sin(a), Math.cos(a));
const HEX = (x, z) => Math.min(3.78 - Math.abs(z) / Math.sqrt(3) - Math.abs(x), 3.45 - Math.abs(z));   // 離地塊邊緣多遠（<0 在外面）

/* opts：zone（活動區 [x0,x1,z0,z1]）、obstacles（[[x,z,r],…] 要繞開的東西，例如樹幹） */
// 12-10 家長：跑步時前兩腳一起、後兩腳一起（像兔子跳那樣的「彈跳步」），走路才是四腳交替
// gait 0 站、1 走（對角交替）、2 跑（前後成對）；負的角度＝腳往前伸
function gaitLegs(gait, ph) {
  const g = Math.min(1, gait), r = Math.max(0, Math.min(1, gait - 1)), w = Math.sin(ph) * .42 * g * (1 - r);
  const fA = -Math.sin(ph) * .7 * r, bA = Math.sin(ph - .55) * .75 * r;
  return { FL: w + fA, FR: -w + fA, BL: -w + bA, BR: w + bA,
    rock: Math.sin(ph - 1.6) * .12 * r, lift: Math.abs(Math.sin(ph)) * .012 * g * (1 - r) + Math.max(0, Math.sin(ph - .3)) * .045 * r };
}

function yardDog(root, anims, height, opts) {
  const pet = new THREE.Group(); pet.name = '市長家的小狗'; pet.userData.moving = true; root.add(pet);   // moving：perf.js 不要把小狗合併成不會動的一塊
  const Z = opts.zone, fixed = opts.obstacles || [], obs = fixed.map(([x,z,r])=>[x,z,r+.15]);   // Z＝活動區 [x0,x1,z0,z1]
  const inZ = (x, z, m = 0) => [Math.min(Z[1] - m, Math.max(Z[0] + m, x)), Math.min(Z[3] - m, Math.max(Z[2] + m, z))];
  const zDist = (x, z) => { const [cx, cz] = inZ(x, z); return Math.hypot(x - cx, z - cz); };
  const rndZ = () => {for(let i=0;i<20;i++){const p=[rnd(Z[0]+.08,Z[1]-.08),rnd(Z[2]+.08,Z[3]-.08)];if(obs.every(([x,z,r])=>Math.hypot(p[0]-x,p[1]-z)>r+.025))return p;}return [1.40,2.35];};
  const st = { x: (Z[0] + Z[1]) / 2, z: (Z[2] + Z[3]) / 2, yaw: 0, goal: rndZ(), mode: 'patrol', t: 0, idle: null, idleT: 0, wait: rnd(1, 3), vip: null, greeted: new Set(), trick: 0 };
  pet.position.set(st.x, 0, st.z);
  // 姿勢參數（每一格往目標慢慢靠近，動作才順）
  const P = { gait: 0, ph: 0, sit: 0, lie: 0, bow: 0, paw: 0, hop: 0, spin: 0, hp: 0, ht: 0, hy: 0, wag: .22, wagF: 5 }, T = { ...P };
  let rig = null;

  afterKit('models/ipad-pets/toy-dog.glb?v=dogProfile2', ({ scene }) => {
    const model = scene.clone(true), box = new THREE.Box3().setFromObject(model, true), k = height / (box.max.y - box.min.y);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 });   // 12-10 家長：取消毛茸茸
    model.traverse(o => { if (o.isMesh) { o.material = mat; o.castShadow = true; o.receiveShadow = true; o.userData.noRay = true; o.userData.noBake = true; } });
    const scaler = new THREE.Group(); scaler.scale.setScalar(k); scaler.position.y = -box.min.y * k; pet.add(scaler); scaler.add(model);
    const n = s => model.getObjectByName(s);
    rig = { model, head: n('head'), tail: n('tail'), body: n('body'), FL: n('legFL'), FR: n('legFR'), BL: n('legBL'), BR: n('legBR') };
    // 聖誕跨年期間（家長 12-11）：小狗戴聖誕帽、脖子圍紅綠格紋圍巾＋金鈴鐺；都掛在頭上，跟著頭一起動
    if(festive&&rig.head){
const scarf=new THREE.MeshStandardMaterial({color:0xb63329,roughness:.95,side:THREE.DoubleSide})
const wrap=new THREE.Mesh(new THREE.TorusGeometry(.144,.025,8,24),scarf);wrap.rotation.x=Math.PI/2;wrap.position.set(0,-.022,-.018);rig.head.add(wrap)
const fabric=new THREE.BufferGeometry();fabric.setAttribute('position',new THREE.Float32BufferAttribute([-.111,-.03,.103,0,-.03,.153,0,-.155,.163,0,-.03,.153,.111,-.03,.103,0,-.155,.163],3));fabric.computeVertexNormals();rig.head.add(new THREE.Mesh(fabric,scarf))
const pin=new THREE.Mesh(new THREE.SphereGeometry(.023,12,8),new THREE.MeshStandardMaterial({color:0xffd17b}));pin.position.set(0,-.079,.162);rig.head.add(pin)
const band=new THREE.Mesh(new THREE.TorusGeometry(.033,.004,5,18),pin.material);band.scale.y=.39;band.position.set(0,-.079,.179);band.rotation.z=.38;rig.head.add(band)
}
if (activeFestival() === 'xmas' && rig.head) {
      const H = rig.head, red = new THREE.MeshStandardMaterial({ color: '#c4262e', roughness: .85 }), wh = new THREE.MeshStandardMaterial({ color: '#f6f1e6', roughness: .9 });
      const hat = new THREE.Group(); hat.name = '小狗聖誕帽'; hat.position.set(0, .285, .0); hat.rotation.x = -.18; H.add(hat);
      const mk = (g, m, p, r = [0, 0, 0], sc = [1, 1, 1]) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.rotation.set(...r); o.scale.set(...sc); o.userData.noBake = true; hat.add(o); return o; };
      mk(new THREE.TorusGeometry(.115, .034, 10, 24), wh, [0, 0, 0], [Math.PI / 2, 0, 0], [1, .92, 1]);
      mk(new THREE.CylinderGeometry(.06, .105, .15, 18), red, [0, .075, 0]);
      const tip = new THREE.Group(); tip.position.set(0, .145, 0); tip.rotation.z = -.8; hat.add(tip);
      const t1 = new THREE.Mesh(new THREE.CylinderGeometry(.012, .06, .14, 14), red); t1.position.y = .055; tip.add(t1);
      const pom = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), wh); pom.position.y = .125; tip.add(pom);
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d'); c.fillStyle = '#c4262e'; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(30,110,60,.85)'; c.fillRect(0, 16, 64, 12); c.fillRect(16, 0, 12, 64); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(0, 44, 64, 3); c.fillRect(44, 0, 3, 64);
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(5, 1);
      const sc = new THREE.Mesh(new THREE.TorusGeometry(.125, .036, 10, 28), new THREE.MeshStandardMaterial({ map: tx, roughness: .95 }));
      sc.name = '小狗圍巾'; sc.position.set(0, .0, -.02); sc.rotation.x = Math.PI / 2; sc.scale.set(1, 1, 1); sc.userData.noBake = true; H.add(sc);
      const bell = new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 8), new THREE.MeshStandardMaterial({ color: '#e8b53a', metalness: .5, roughness: .35 })); bell.position.set(0, -.04, .115); bell.userData.noBake = true; H.add(bell);
    }
    for (const key of ['head', 'tail', 'FL', 'FR', 'BL', 'BR']) if (rig[key]) rig[key].userData.base = rig[key].position.clone();
  });

  /* ---------- 互動：找市長、Avery ---------- */
  const vips = () => { const L = map ? globalThis.__life?.() : window.__life?.(); const out = []; if (!L) return window.__dogFakeVips || out;
    for (const w of L.walkers || []) if (w.P && (w.P.mayor || w.P.avery)) out.push(w); if (window.__dogFakeVips) out.push(...window.__dogFakeVips); return out; };   // __dogFakeVips：測試用
  const local = obj => { obj.getWorldPosition(V); root.worldToLocal(Q.copy(V)); return [Q.x, Q.z]; };
  const visible = w => { let o = w.P.obj; for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const inYard = (x, z) => HEX(x, z) > -.2 && z > -.4;
  const happy = (w, wave) => { try { w.P.react?.('開心大笑', 2.6); } catch (e) { }
    if (wave && !w.vis && !(w.cheer > 0)) { pet.getWorldPosition(V); w.face = V.clone(); w.wave = 2.2; } };
  addEventListener('wc-cheer', () => { if (st.mode === 'patrol' || st.mode === 'watch') { st.mode = 'joy'; st.t = 2.2; st.vip = null; } });

  /* ---------- 移動：往目標走，繞開障礙物，不出院子、不進房子 ---------- */
  /* 直直走會撞到東西（噴水池、雪橇）：先走到那個東西旁邊的繞行點 */
  function detour(tx, tz) {
    const dx = tx - st.x, dz = tz - st.z, L = Math.hypot(dx, dz); if (L < 1e-3) return [tx, tz];
    let best = null;
    for (const [ox, oz, r] of obs) { const u = ((ox - st.x) * dx + (oz - st.z) * dz) / (L * L); if (u <= 0 || u >= 1) continue;
      const cx = st.x + dx * u, cz = st.z + dz * u, e = Math.hypot(cx - ox, cz - oz); if (e > r + .04) continue;
      if (!best || u < best.u) best = { u, ox, oz, r, cx, cz, e }; }
    if (!best) return [tx, tz];
    let sx = best.cx - best.ox, sz = best.cz - best.oz; if (best.e < 1e-3) { sx = -dz; sz = dx; } const k = Math.hypot(sx, sz) || 1;
    return [best.ox + sx / k * (best.r + .22), best.oz + sz / k * (best.r + .22)];
  }
  function stepTo(tx0, tz0, speed, dt, out = 0) {
    const [tx, tz] = detour(tx0, tz0), dx = tx - st.x, dz = tz - st.z, d = Math.hypot(dx, dz);
    const D0 = Math.hypot(tx0 - st.x, tz0 - st.z);
    if (D0 < .03) return true;
    if(d<1e-6)return false;
    const s = Math.min(d, speed * dt); let nx = st.x + dx / d * s, nz = st.z + dz / d * s;
    for (const [ox, oz, r] of obs) { const ex = nx - ox, ez = nz - oz, e = Math.hypot(ex, ez); if (e < r) { nx = ox + ex / (e || 1) * r; nz = oz + ez / (e || 1) * r; } }   // 碰到就沿著邊滑過去
    [nx, nz] = inZ(nx, nz, -out);   // 回到活動區時逐步走，不因避讓暫時離區而瞬移
    {const l=Math.hypot(nx-st.x,nz-st.z);if(l>s&&l>1e-6){nx=st.x+(nx-st.x)*s/l;nz=st.z+(nz-st.z)*s/l;}}
    const mx = nx - st.x, mz = nz - st.z; if (Math.hypot(mx, mz) > 1e-4) st.yaw += ang(Math.atan2(mx, mz) - st.yaw) * Math.min(1, dt * 8);
    st.x = nx; st.z = nz; return D0 < .06;
  }
  const face = (x, z, dt) => { st.yaw += ang(Math.atan2(x - st.x, z - st.z) - st.yaw) * Math.min(1, dt * 6); };

  /* ---------- 自己玩：停下來時的小動作 ---------- */
  const homeTick=dogHome(root,pet,st);
  const yielding=createDogYield(st,fixed), samples=new Map();
  const casual=map?createDogWalk(st,fixed):null;
  let casualMode='',watchAt=null,settled=false,blockedFor=0,casualAttempt=false;
  function casualStep(mode,dt,actor){
    if(casualMode!==mode || (actor&&(!watchAt||Math.hypot(actor[0]-watchAt[0],actor[1]-watchAt[1])>.34))){
      casual.reset();casualMode=mode;settled=false;watchAt=actor||null;blockedFor=0;
    }
    if(settled)return {done:true,moved:false};
    if(!casual.hasGoal()&&!casual.plan(mode,actor)){settled=true;return {done:true,moved:false};}
    casualAttempt=true;
    const result=casual.step(mode==='watch'?.45:.17,dt);
    if(result.done)settled=true;
    return result;
  }
  function nearbyActors(dt){const result=[];for(const p of vips()){
    if(!p.P?.obj||!visible(p)){samples.delete(p);continue;}
    const [x,z]=local(p.P.obj);const old=samples.get(p),rawX=old?(x-old.x)/dt:0,rawZ=old?(z-old.z)/dt:0;
    const speed=Math.hypot(rawX,rawZ),valid=speed<2.2;const vx=valid?(old?.vx||0)*.45+rawX*.55:0,vz=valid?(old?.vz||0)*.45+rawZ*.55:0;
    samples.set(p,{x,z,vx,vz});
    if(Q.y>.55||Q.y<-.15||!inYard(x,z)|| (p===st.vip&&playingDog(p)))continue;
    result.push({x,z,vx,vz});
  }return result;}
  const game=dogGames(root,pet,st,Z,obs,stepTo,face);
  const IDLES = ['tail','sit', 'lie', 'sniff', 'bow', 'tilt', 'sit', 'sniff'];
  function pickIdle() { st.idle = IDLES[Math.floor(Math.random() * IDLES.length)]; if(st.idle==='tail') st.wait=4.4; st.idleT = { tail:4.4, sit: rnd(4, 7), lie: rnd(6, 10), sniff: rnd(2, 3.5), bow: 1.6, tilt: 2.2 }[st.idle]; }

  let tick = 0, near = null, tailPh = 0;
  anims.push((time, dt) => {
    dt = Math.min(dt || 0, .1); if (!dt) return;
    if (window.__dogTS) dt *= window.__dogTS;   // 測試用：加快時間
    if (window.__dogFakeTick) window.__dogFakeTick(dt);   // 測試用：假的市長/Avery 跟著遊戲時間走
    // 每 .3 秒找最近的市長／Avery
    if ((tick -= dt) <= 0) { tick = .3; near = null; st.expectPlay=false; let best = 1e9;
      for (const w of vips()) { if (!visible(w)) continue;
        if(w.vis?.gname==='dogPlay'){
          if(w.vis.phase==='go'||w.vis.phase==='stay')st.expectPlay=true;
          if(w.vis.phase==='stay' && rig?.head)w.P.yardDogHead=rig.head;
          if(w.vis.dogReady!==undefined && (!w.vis.dogReady || !playingDog(w)))continue;
        }
        if(w.vis && w.vis.phase!=='stay')continue;
        const [x, z] = local(w.P.obj); if (!inYard(x, z)) continue;
        const d = zDist(x, z); const rank=d-(playingDog(w)?4:w===st.vip&&d<1.5?1.6:0); if (rank < best) { best = rank; near = { w, x, z, d }; } }
      for (const w of [...st.greeted]) if (!near || near.w !== w) st.greeted.delete(w);   // 離開了，下次再來還會迎接
      { let mine = false; for (let o = root; o; o = o.parent) if (o.userData && o.userData.pid) { mine = o; break; }
        st.napWanted = vips().some(w => w.vis && w.vis.G && w.vis.G.inside && w.vis.phase === 'inside' && (!mine || w.vis.g === mine));
        const V=vips(), dark=(window.__wcNight||0)>.5; st.asleepNow = V.some(w => w.vis?.asleep); if (dark && !V.some(w => w.vis?.gname === 'dogPlay')) st.napWanted = true; }   // 12-22 家長：晚上小狗一定在狗屋睡覺，不用等市長和 Avery 走到家   // 12-19 22:28：市長、Avery 在這棟屋子裡休息 → 小狗回狗屋睡
      if(near && near.w.vis?.gname==='yardTea' && !yuan && near.w.vis.phase==='stay')st.teaVisit=near.w.vis;else st.teaVisit=null;
      if (near && ['patrol', 'watch'].includes(st.mode)) {
        if (playingDog(near.w) && near.d < 1.0 && (!st.greeted.has(near.w) || (playingDog(near.w) && st.lastDogVisit!==near.w.vis))) { if(playingDog(near.w))st.lastDogVisit=near.w.vis; st.mode = 'run'; st.vip = near.w; st.t = 5; st.idle = null; }
        else if (!playingDog(near.w) && near.d >= 1.0 && st.mode === 'patrol' && Math.random() < .5) { st.mode = 'watch'; st.t = rnd(4, 8); st.idle = null; } }
      if (st.vip && (!near || near.w !== st.vip || near.d > 1.5) && ['run', 'joy', 'play', 'bowplay', 'zoom'].includes(st.mode)) { st.mode = 'watch'; st.t = 3; st.vip = null; } }
    for (const k in T) T[k] = 0; T.wag = .22; T.wagF = 5; let moving = 0;
    const w = st.vip, vp = w && near && near.w === w ? [near.x, near.z] : null;
    const actors=map?nearbyActors(dt):[];
    const protectedHome=st.mode==='home'&&['enter','turn','sleep','exit'].includes(st.homePhase);
    casualAttempt=false;
    if(casual&&(!['watch','patrol'].includes(st.mode)||casualMode!==st.mode)){casual.reset();casualMode='';settled=false;blockedFor=0;}
    const before=[st.x,st.z], avoidGait=map&&rig?yielding.tick(dt,actors,protectedHome,P):null;
    const gameGait=avoidGait===null?game(dt,T,w,vp,rig):null;
    const homeGait=avoidGait===null&&gameGait===null&&rig?homeTick(dt,T,near):null;
    if(avoidGait!==null){moving=avoidGait;T.wag=.18;if(casual){casual.reset();settled=false;blockedFor=0;}}
    else if(homeGait!==null)moving=homeGait;
    else if(gameGait!==null) moving=gameGait;
    else switch (st.mode) {
      case 'patrol': {
        if (st.wait > 0) { st.wait -= dt; if (st.idle) { st.idleT -= dt; const I = st.idle;
            if(I==='tail') moving=chaseTail(st,T,dt); else if (I === 'sit') { T.sit = 1; T.hp = -.15; } else if (I === 'lie') { T.lie = 1; T.wag = .1; T.wagF = 2; } else if (I === 'sniff') { T.hp = .55; T.hy = .25 * Math.sin(time * 2); }
            else if (I === 'bow') { T.bow = 1; T.wag = .4; T.wagF = 11; } else if (I === 'tilt') { T.ht = .35 * Math.sign(Math.sin(time * .9)); }
            if (st.idleT <= 0) st.idle = null; } break; }
        if(casual){
          const r=casualStep('patrol',dt);moving=r.moved?1:0;
          if(r.done){settled=false;casual.reset();st.wait=rnd(2,5);pickIdle();}
        }else{
          moving = 1;
          if (stepTo(st.goal[0], st.goal[1], .17, dt)) { st.goal = rndZ(); if (Math.random() < .6) { st.wait = rnd(3, 7); pickIdle(); } }
        }
        break; }
      case 'watch': {   // 市長／Avery 在院子別處：跑到活動區靠他那邊，坐著看他、搖尾巴
        if (!near) { st.mode = 'patrol'; break; }
        const [gx, gz] = inZ(near.x, near.z, .1);
        const r=casual?casualStep('watch',dt,[near.x,near.z]):{done:stepTo(gx,gz,.45,dt),moved:true};
        if (!r.done) { moving = r.moved?2:0; T.wag = .35; T.wagF = 10; }
        else { face(near.x, near.z, dt); T.sit = 1; T.hp = -.3; T.wag = .32; T.wagF = 9; }
        if ((st.t -= dt) <= 0) { st.mode = 'patrol'; st.wait = rnd(1, 3); }
        break; }
      case 'run': {   // 他走到活動區旁邊：跑過去迎接
        if (!vp || (st.t -= dt) <= 0) { st.mode = 'patrol'; st.vip = null; break; }
        const [gx, gz] = inZ(vp[0], vp[1], .05); moving = 2; T.wag = .35; T.wagF = 12;
        if (Math.hypot(st.x-vp[0],st.z-vp[1])<.5 || stepTo(gx,gz,.62,dt)) { if(playingDog(w)&&!w.vis.greetOnly){
            if(Math.hypot(st.x-vp[0]-.40,st.z-vp[1])>.03001){moving=1;stepTo(vp[0]+.40,vp[1],.46,dt,.2);break;}
            st.mode='play';st.trick=w.vis.patDog?5.9:3.5;face(...vp,dt);
          }else{st.mode='joy';st.t=2.6;happy(w,true);} st.greeted.add(w); }
        break; }
      case 'joy': {   // 開心：跳兩三下、轉一圈、尾巴搖很快
        if (vp) {
          if(playingDog(w) && st.t>1.65 && Math.hypot(st.x-vp[0]-.40,st.z-vp[1])>.012){
            moving=1; stepTo(vp[0]+.40,vp[1],.44,dt,.2);
          }
          face(vp[0], vp[1], dt);
        }
        T.hop = Math.max(0, Math.sin(time * 9)) * .09; T.wag = .35; T.wagF = 13; T.hp = -.25; T.spin = st.t > .72 && st.t < 1.60 ? 1 : 0;
        if ((st.t -= dt) <= 0) { st.mode = st.vip ? 'play' : 'patrol'; st.trick = rnd(3, 5); }
        break; }
      case 'play': {   // 坐在他面前抬頭看；過一下就表演（市長邀玩、Avery 繞圈跑）
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        const cx = (Z[0] + Z[1]) / 2, cz = (Z[2] + Z[3]) / 2, dd = Math.hypot(cx - vp[0], cz - vp[1]) || 1, gx = vp[0] + (playingDog(w) ? (w.vis.patDog?.292:.39) : (cx - vp[0]) / dd * .3), gz = vp[1] + (playingDog(w) ? 0 : (cz - vp[1]) / dd * .3);   // 坐在他面前（讓他摸得到頭）
        if (Math.hypot(gx - st.x, gz - st.z) > (w.vis?.patDog?.031:.1)) { moving = 1; stepTo(gx, gz, .35, dt, .2); }
        else { face(vp[0], vp[1], dt); T.sit = w.vis?.patDog?.13:1; T.hp = -.4; T.ht = .12 * Math.sin(time * 1.3); T.wag = .3; T.wagF = 8; }   // 坐著抬頭給他摸，頭輕輕蹭
        if ((st.trick -= dt) <= 0) { if (w.P.avery) { st.mode = 'zoom'; st.t = 3.2; const c = inZ(vp[0], vp[1], .32); st.cz = c; st.a0 = Math.atan2(st.x - c[0], st.z - c[1]); } else { st.mode = 'bowplay'; st.t = 2.6; } }
        break; }
      case 'bowplay': {   // 跟市長玩：伏地邀玩（前低後高）再跳一下（12-10 家長：握手太小看不清楚，拿掉）
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        face(vp[0], vp[1], dt); if (st.t > 1.0) { T.bow = 1; T.wag = .35; T.wagF = 12; } else { T.hop = Math.max(0, Math.sin(time * 9)) * .08; T.wag = .35; T.wagF = 12; T.hp = -.25; }
        if (Math.abs(st.t - 1.0) < dt) happy(w, false);
        if ((st.t -= dt) <= 0) { st.mode = 'play'; st.trick = rnd(7, 11); }
        break; }
      case 'zoom': {   // 在活動區裡繞一小圈跑給 Avery 看
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        st.a0 += dt * 2.6; const r = .28, gx = st.cz[0] + Math.sin(st.a0) * r, gz = st.cz[1] + Math.cos(st.a0) * r;
        moving = 2; stepTo(gx, gz, 1.2, dt); T.wag = .35; T.wagF = 13;
        if (Math.abs(st.t - 2.0) < dt) happy(w, false);
        if ((st.t -= dt) <= 0) { st.mode = 'play'; st.trick = rnd(6, 10); }
        break; }
    }
    if(map&&avoidGait===null&&!yielding.guard(before,[st.x,st.z],actors,protectedHome)){st.x=before[0];st.z=before[1];moving=0;}
    if(casual&&casualAttempt){
      const displacement=Math.hypot(st.x-before[0],st.z-before[1]);
      if(displacement<.001&&!settled){moving=0;blockedFor+=dt;}else blockedFor=0;
      if(blockedFor>=1){
        casual.reset();casualMode='';settled=false;blockedFor=0;
        st.mode='patrol';st.wait=.35;st.idle=null;moving=0;
      }
    }
    if (!map&&window.__dogPose) { Object.assign(T, window.__dogPose); moving = T.gait || 0; }   // 測試用：直接指定姿勢
    if(avoidGait===null)game.track(w,rig,T); if(avoidGait===null && st.mode==="play" && w?.vis?.patDog){if(typeof DOG_PREVIEW==='undefined'||!DOG_PREVIEW)w.vis.patAge=(w.vis.patAge||0)+dt;
      const a=w.vis.patAge||0;
      const k=THREE.MathUtils.smoothstep(a,0,.72)-THREE.MathUtils.smoothstep(a,4.55,5.22);
      T.sit=1;T.bow=(w.P.avery?1.12:.92)*k;T.hp=THREE.MathUtils.lerp(-.32,.84+.035*Math.sin(a*5),k);T.ht=.04*k;T.hy=0;T.wag=.24;}
    // 走路的腳步
    T.gait = moving; const f = moving === 2 ? 10.5 : moving === 1 ? 7.5 : 0; P.ph += dt * f;
    for (const k in P) if (k !== 'ph') P[k] += (T[k] - P[k]) * Math.min(1, dt * (k === 'spin' ? 3 : 7));
    pet.position.set(st.x, P.hop, st.z); pet.rotation.y = st.yaw + (st.mode === 'joy' ? THREE.MathUtils.smoothstep(1.60-st.t,0,.88) * Math.PI * 2 : 0);
    if(!map&&pet.userData.visit>0){const u=pet.userData.visit*4,i=Math.min(3,Math.floor(u)),p=pet.userData.patio?[[st.x,st.z],[.82,3.12],[.13,3.25],[-.64,3.255],[-1.56,3.15]]:[[st.x,st.z],[.73,3.13],[-.7,3.22],[-1.79,3.12],[-2.27,2.25]],a=p[i],b=p[i+1];pet.position.set(a[0]+(b[0]-a[0])*(u-i),0,a[1]+(b[1]-a[1])*(u-i));pet.rotation.y=u>=3.99?(pet.userData.patio?-2.93:2.76):Math.atan2(b[0]-a[0],b[1]-a[1])+(pet.userData.returning?Math.PI:0)}
    if (!rig) return;
    const G = gaitLegs(P.gait, P.ph);
    // 身體前後傾：坐（抬頭）、伏地邀玩（前低）、跑步的前後起伏；繞後腳附近轉，後腳踩在地上
    const pitch = -.42 * P.sit + .3 * P.bow, m = rig.model, pv = new THREE.Vector3(0, .12, -.2);
    m.rotation.x = pitch + G.rock; m.position.copy(pv).sub(pv.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), pitch + G.rock)); m.position.y += G.lift - .1 * P.lie;
    const leg = (o, base) => { if (o) o.rotation.x = base; };
    const fr = -pitch * .9 * (1 - P.bow) - .9 * P.bow - 1.35 * P.lie, br = -.95 * P.sit - .25 * P.bow + 1.35 * P.lie;
    leg(rig.FL, G.FL + fr); leg(rig.FR, G.FR + fr); leg(rig.BL, G.BL + br); leg(rig.BR, G.BR + br);
    plantPaws(rig,P,G);
    if (rig.head) { rig.head.rotation.set(P.hp + pitch*.4 - m.rotation.x, P.hy, P.ht); }
    if (rig.tail) { tailPh += dt * (3 + P.wagF * .4); rig.tail.rotation.z = Math.sin(tailPh) * Math.min(P.wag, .35); }   // 12-10 家長：尾巴不要搖太快太大（相位累加，換動作時才不會突然甩很快）
  });
  pet.userData.dog = st; window.__yardDog = { st, pet };
  return pet;
};return yardDog})();
/* Winston City 市長的家 M1–M5：西西里島海岸別墅（配色 B：粉橘牆、赤陶瓦，門窗和屋頂同色系）。
   拱形門窗、鑄鐵陽台、黃色彩磚、九重葛、檸檬樹；門口有一層的噴水池，越升越華麗。座標：大門朝 +z。 */







let LOW=null, HONEY='#e8be72', PLINTH='#d3ab6a', TRIM='#fbf1d9', TERRA='#cf6a3e', TERRA2='#bd5a33', BLUE='#2d6cb5', YEL='#f5c93a';
const PALETTES={
  A:{name:'奶油白牆＋青綠門＋赤陶瓦',wall:'#f3e6c8',plinth:'#d9c8a0',trim:'#ffffff',roof:'#d4733f',roof2:'#bd5a33',door:'#2a9d8f',tile:'#f4b942'},
  B:{name:'粉橘牆＋同色系門窗＋赤陶瓦（淺色版）',wall:'#f7d5b8',plinth:'#e6c3a2',trim:'#fffaf0',roof:'#d9765a',roof2:'#c45f43',door:'#c45f43',tile:'#f9de8c'},
  C:{name:'白牆＋藍屋頂＋藍門（地中海白藍）',wall:'#fbf8f0',plinth:'#dcd6c8',trim:'#ffffff',roof:'#3f78c4',roof2:'#2f5f9f',door:'#2f78c4',tile:'#f5c93a'},
  E:{name:'蜜桃牆＋黑色火山石一樓＋木門窗＋赤陶瓦',wall:'#f0b88a',low:'#6f6a72',plinth:'#55515a',trim:'#fff4e0',roof:'#c4633a',roof2:'#a9502d',door:'#6b4a33',tile:'#e9a23b'},
  F:{name:'陽光黃牆＋綠色百葉窗＋紅瓦（波西塔諾）',wall:'#f4cf63',plinth:'#d9ae55',trim:'#ffffff',roof:'#d0553a',roof2:'#b24229',door:'#4f8a5b',tile:'#e8603a'},
  D:{name:'淡黃牆＋橄欖綠門窗＋深棕瓦',wall:'#f1dc9a',plinth:'#cfb36f',trim:'#fffaf0',roof:'#9a5a3a',roof2:'#7f4529',door:'#5d8a4a',tile:'#e8803a'},
};
function setPalette(k){ const p=PALETTES[k]; if(!p) return; LOW=p.low||null; HONEY=p.wall; PLINTH=p.plinth; TRIM=p.trim; TERRA=p.roof; TERRA2=p.roof2; BLUE=p.roof2; YEL=p.tile; }
const IRON='#38384a', BOUG='#d93a93', BOUG2='#f06bb4', LEMON='#ffd93a', LEAF='#5fae4e', STONE='#eadbb8', WHITE='#f7f3ea';
const hMat=(w,h,c)=>texMat('honey'+(c||HONEY),stoneTex(c||HONEY,c?'rgba(20,20,30,.45)':'rgba(110,80,40,.28)'),Math.max(1,Math.round(w*2)),Math.max(1,Math.round(h*2)));
const waterMat=()=>mat('#7fd0ea',{roughness:.1,metalness:.1,emissive:0x2a8fb0,emissiveIntensity:.25});

/* 牆：底座＋蜂蜜黃石牆身＋白色飾帶，回傳牆頂高度 */
let WALLN=0;
function wall(cx,cz,w,d,h,y0=0,entry=null){ const e=(WALLN++%4)*.006;   // 每面牆的牆腳、飾帶高度錯開一點點，疊在一起的地方才不會閃（家長 11-18 23:45）
  rbox(w+.14+e,.16+e,d+.14+e,PLINTH,cx,y0,cz,.04);
  recessedEntryWall(rbox,cx,y0+.16,cz,w,h,d,hMat(w,h,LOW),entry);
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
let scopeModel;
function telescope(x,y,z){
  const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=-.5; ROOT.add(g);scopeModel=g;g.name="Mayor telescope";g.scale.set(1.19,1.05,1.19);
  const dark=mat('#3a3d4a',{roughness:.6}), white=mat('#f4f4f2',{roughness:.35}), lens=mat('#243a5e',{roughness:.1,metalness:.3});
  const part=(geo,m,px,py,pz,parent)=>{ const o=new THREE.Mesh(geo,m); o.position.set(px,py,pz); o.castShadow=true; o.receiveShadow=true; (parent||g).add(o); return o; };
  for(let k=0;k<3;k++){ const a=k/3*Math.PI*2+.4; const leg=part(new THREE.CylinderGeometry(.014,.018,.5,6),dark,Math.cos(a)*.1,.22,Math.sin(a)*.1); leg.rotation.z=Math.cos(a)*.38; leg.rotation.x=-Math.sin(a)*.38; }
  part(new THREE.CylinderGeometry(.04,.05,.07,10),dark,0,.46,0);
  part(new THREE.BoxGeometry(.12,.05,.06),dark,0,.51,0);
  const t=new THREE.Group(); t.position.set(0,.56,0); t.rotation.z=.887;t.scale.set(1.13,1.1,1.13); g.add(t);
  part(new THREE.CylinderGeometry(.055,.055,.62,18),white,0,.22,0,t);        // 鏡筒
  part(new THREE.CylinderGeometry(.075,.075,.14,18),white,0,.58,0,t);        // 遮光罩
  part(new THREE.CylinderGeometry(.06,.06,.02,18),lens,0,.65,0,t);            // 鏡頭
  part(new THREE.CylinderGeometry(.03,.03,.14,10),dark,0,-.18,0,t);          // 目鏡
  part(new THREE.CylinderGeometry(.045,.045,.03,10),dark,0,-.26,0,t);
  part(new THREE.CylinderGeometry(.048,.031,.079,14),dark,0,-.096,0,t);
  const f=part(new THREE.CylinderGeometry(.018,.018,.24,8),dark,.085,.3,0,t); // 尋星鏡
}
/* ---------- 一個函式畫出 Lv1–5（每一級都是上一級加東西） ---------- */
const HOUSE_BACK=-.35;
function villa(lv){
  const W=lv>=5?2.8:2.4, D=1.7, cz=-.9, front=cz+D/2;
  const __n0=ROOT.children.length;
  if(!festive){potLemon(-.62,front+.27,.86);potLemon(.62,front+.27,.86)}
  /* 12-10 家長：放棄原本的貓和狗，只留自己做的小狗（dog_life.js：自己玩、迎接市長和 Avery、跟著走、握手、繞圈跑） */
  // 主樓
  const top1=wall(0,cz,W,D,1.0,0,{width:.46,height:.78});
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
  visitorArchDoor(ROOT,rbox,mat,sphere,GOLDM,{y:.16,z:front+.005,width:.46,height:.78,color:BLUE,frame:CREAM});
  for(const sx of [-1,1]) { sWin(sx*.78,.4,front+.005,0); if(lv>=5) sWin(sx*1.12,.4,front+.005,0); }
  tileBand(0,.23,front+.015,W-.1,.34);
  sWin(-W/2-.005,.4,cz,-Math.PI/2); sWin(W/2+.005,.4,cz,Math.PI/2);
  rbox(.9,.06,.4,TRIM,0,0,front+.2,.02); rbox(.7,.06,.3,'#f2e6c6',0,.06,front+.17,.02);
  if(!festive&&lv>=3){ lantern(-.45,.62,front+.01); lantern(.45,.62,front+.01); }
  
  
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
       {let n=ROOT.children.length;let bowl=new THREE.Group();ROOT.add(bowl);const prev=ROOT;setRoot(bowl);fountain(lv,0,0);setRoot(prev);bowl.position.z=1.68;bowl.scale.setScalar(.81);porchWater=ROOT.children.slice(n)} // 水池往外移，離房子遠一點（家長 11-19 00:20）
  }
  // 右翼（Lv5）
  if(lv>=5){
    const wx=W/2+.55, wz=-.75, topW=wall(wx,wz,1.3,1.3,.8); roof(wx,wz,1.3,1.3,topW,.45);
    sWin(wx,.3,wz+.655,0); sWin(wx+.655,.3,wz,Math.PI/2);
    boug(wx,.3,wz+.67,12,1.0,.6);
  }
  const __t0=ROOT.children.length;
  // 塔樓（Lv4 起，後方右側）
  if(lv>=4){
    const tx=W/2-.1, tz=-1.95, th=lv>=5?2.75:2.45, ts=.85;
    rbox(ts+.17,.175,ts+.17,PLINTH,tx,0,tz,.04); rbox(ts,th,ts,hMat(ts,th),tx,.16,tz,.04); rbox(ts+.14,.1,ts+.14,TRIM,tx,.16+th,tz,.03);
    for(const k of [.65,1.35,2.0]) { if(k<th-.2){ sWin(tx,k,tz+ts/2+.005,0,.34); sWin(tx+ts/2+.005,k,tz,Math.PI/2,.34); sWin(tx-ts/2-.005,k,tz,-Math.PI/2,.34); } }
    // 遮陽棚（藍白條紋）
    for(let i=0;i<5;i++){ const s=rbox(.14,.04,.4,i%2?'#ffffff':BLUE,tx-.28+i*.14,1.55,tz+ts/2+.2,.01); s.rotation.x=.35; }
    if(lv>=5){ railRect(tx,tz,ts+.1,ts+.1,.26+th,.28); const topY=.26+th;
      telescope(tx-.15,topY+.008,tz);
      if(festive&&!map){
        rbox(.30,.025,.27,TRIM,1.59,topY,-2.19,.02);
        rbox(.242,.004,.21,'#745648',1.59,topY+.025,-2.19,.012);
      }
    } else { tiledHip(ts+.3,ts+.3,.75,TERRA,tx,.26+th,tz); sphere(.06,GOLDM(),tx,.26+th+.78,tz); }
  }
  {/* 12-18 家長：Lv4、Lv5 房子往後挪 0.35，前院才不擠（塔樓貼著後面樹籬，不動；噴水池不動）。只在城裡（map）挪，新春／聖誕彈出場景照舊。 */
   const __t1=ROOT.children.length, dz=(map&&lv>=3)?HOUSE_BACK:0; if(dz) ROOT.children.slice(__n0).forEach((o,i)=>{ const k=__n0+i; if(k>=__t0&&k<__t1) return; if(!(porchWater||[]).includes(o)) o.position.z+=dz; });}
  if(lv>=5){palm(-1.98,-2.35,.7);palm(2.81,-1.06,.78)}
  if(lv>=4&&!map)lemonTree(3.04,-.28,.79)
  if(lv>=2)lemonTree(-2.83,.56,.74)
  backHedge(3.62);
  if(lv>=3&&window.__wcMayorDog) walkDog(lv,W,front);   /* 12-10 家長：Lv3 起、小朋友「養小狗」之後才有小狗 */   /* 12-10 家長：像市政廳一樣用樹籬隔開空間，只做六角形後面三面（前面不做，院子比較寬）；離房子、側翼、塔樓都留空隙 */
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
  const O=map?yardDogObstacles(lv):[];   // 遊戲實際庭院障礙物，所有節慶共用
  const dog=yardDog(ROOT,anims,.40,{zone:DOG_ZONE[lv],obstacles:O}); dog.userData.dogName=window.__wcMayorDog;
}

function onGround(fn){ const prev=ROOT, g=new THREE.Group(); g.position.y=.06; prev.add(g); setRoot(g); WALLN=0; fn(); setRoot(prev); }   // 抬到各區地面上（原本陷進地面，家長 23:45）
const M1=()=>onGround(()=>villa(1)), M2=()=>onGround(()=>villa(2)), M3=()=>onGround(()=>villa(3)), M4=()=>onGround(()=>villa(4)), M5=()=>onGround(()=>villa(5));

const MAYOR={name:'市長的家', theme:'西西里海岸別墅：粉橘牆、赤陶瓦屋頂和同色系門窗、拱形窗、鑄鐵陽台、黃色彩磚', levels:[
  {lv:1, stage:'第 1 級', desc:'粉橘色牆的一層樓小別墅，赤陶色的大門和百葉窗，門前一棵檸檬樹', fn:M1, cam:[1.3,1]},
  {lv:2, stage:'第 2 級', desc:'加蓋側翼和拱廊中庭，彩磚花盆，門口出現一座小石頭水池', fn:M2, cam:[1.3,1]},
  {lv:3, stage:'第 3 級', desc:'加蓋二樓和鑄鐵陽台，牆上開滿九重葛，門口燈籠，水池加大、邊緣鑲黃藍彩磚', fn:M3, cam:[1.5,1.05]},
  {lv:4, stage:'第 4 級', desc:'屋頂露台和遮陽傘、帶遮陽棚的小塔樓，門口有柱子門廊，檸檬園，水池中央多了水盤和高高的噴水', fn:M4, cam:[1.8,1.14]},
  {lv:5, stage:'第 5 級', desc:'整座莊園：兩側翼樓、棕櫚花園、涼亭，塔樓頂有木星望遠鏡，水池頂上是一顆金色寶珠，噴出一圈水柱，旁邊有花圃', fn:M5, cam:[2.1,1.4], ground:5.4},
]};

setPalette('B');
const villaView=scene,mayorChristmasActive=()=>false
const afterKit=(_,fn)=>waiting.push(load('dog').then(fn))
let porchWater=[]
window.__wcMayorDog=lv>=3&&dog
MAYOR.levels[lv-1].fn()
cyl(3.91,3.93,.17,'#95bd75',0,-.11,0,6).rotation.y=Math.PI/6
cyl(3.93,3.86,.19,'#c69c74',0,-.3,0,6).rotation.y=Math.PI/6
if(festive){changeVerse(0)
for(let side of [-1,1]){
let x=side*.62,z=(lv>=4?.66:.31)+(map&&lv>=3?HOUSE_BACK:0)   // 12-18：金桔盆栽跟著房子往後
let pot=new T.Group();pot.position.set(x,.062,z);scene.add(pot);setRoot(pot);pot.scale.setScalar(.65)
cyl(.19,.136,.25,'#fff3db',0,0,0,16);cyl(.2,.2,.026,gold,0,.229,0,16);cyl(.146,.146,.019,gold,0,.023,0,16);cyl(.18,.18,.028,'#799360',0,.25,0)
cyl(.026,.044,.35,wood,0,.25,0,10)
for(let j=0;j<36;j++){let a=j*2.4,u=1-(j+.5)/18,r=Math.sqrt(1-u*u),x=Math.cos(a)*r,z=Math.sin(a)*r
let leaf=add(new T.Mesh(new T.IcosahedronGeometry(.119,0),mat(['#557f47','#82a453','#649454'][j%3])));leaf.position.set(x*.178,.68+u*.245,z*.178);leaf.scale.set(1,1.23,1)
if(j%3!==2){let pos=V(.281*x,.68+u*.344,.281*z);sphere(.052+.014*rnd(),j%2?'#ffac2f':'#f88220',...pos);sphere(.024,'#54773c',pos.x,pos.y+.055,pos.z).scale.y=.34}}
let ribbon=mat('#b53530')
cyl(.198,.198,.032,ribbon,0,.176,0,24)
for(let side of [-1,1]){
let loop=add(new T.Mesh(new T.TorusGeometry(.041,.009,5,16),ribbon));loop.scale.y=.59;loop.rotation.z=.5*side;loop.position.set(.041*side,.204,.2)
rod(V(0,.18,.202),V(.045*side,.094,.202),.009,.013,'#ba3730')}
sphere(.021,gold,0,.19,.214)
for(const [x,y,z] of [[-.179,.74,.24],[.144,.598,.292],[.074,.929,.27]]){
rod(V(x,y,z-.05),V(x,y-.088,z+.036),.005,.005,red)
if(x>.1){sphere(.036,gold,x,y-.112,z+.04);let ring=add(new T.Mesh(new T.TorusGeometry(.051,.005,4,20),mat(gold)));ring.scale.y=.45;ring.rotation.z=.34;ring.position.set(x,y-.113,z+.061)}
else{rbox(.085,.118,.016,ribbon,x,y-.199,z+.04,.007);sphere(.018,gold,x,y-.133,z+.052).scale.z=.22;rod(V(x,y-.2,z+.04),V(x,y-.24,z+.04),.007,.01,red)}}
setRoot(scene);
if(lv>=3){let X=side*.399;rod(V(X,2.065,-.121),V(X,2.065,.107),.012,.012,gold);rod(V(X,2.065,.107),V(X,1.969,.107),.009,.009,gold);hang(X,1.867,.107,.57,paper);continue}let X=side*(lv>=4?.57:.50),Z=lv>=4?.49:.18
rod(V(X,1.02,-.018),V(X,1.02,Z),.012,.012,gold);rod(V(X,1.02,Z),V(X,.94,Z),.008,.008,gold)
hang(X,.845,Z,.56,paper)
}
}
spot(0,1.04,1.1,1.45);spot(-1.82,1.36,1.55,1.85);spot(1.87,1.59,1.58,1.82)
const ivory='#fff4d7',sage='#749a82',blue='#478099',rose='#c5493d',oak='#ac7042',honey='#dda46f',base=.064
function group(parent,x=0,y=0,z=0){let g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
function oval(x,y,z,w,h,d,c){let m=sphere(1,c,x,y,z);m.scale.set(w,h,d);return m}
function loop(x,y,z,r,w,c,vert=false){let o=add(new T.Mesh(new T.TorusGeometry(r,w,6,28),M(c)));o.position.set(x,y,z);if(!vert)o.rotation.x=Math.PI/2;return o}
function bloom5(x,y,z,r,c,flat=false){for(let j=0;j<5;j++){let a=j*1.2566,u=r*Math.sin(a),v=r*Math.cos(a);oval(x+u,y+(flat?0:v),z+(flat?v:0),r*.84,r*(flat?.38:.88),r*(flat?.88:.45),c)}sphere(r*.55,gold,x,y+.002,z+.002)}
function bead(x,y,z,r,c){let m=add(new T.Mesh(new T.IcosahedronGeometry(r,1),M(c)));m.position.set(x,y,z);return m}
function disk(x,y,z,r,c){let o=add(new T.Mesh(new T.CircleGeometry(r,48),M(c)));o.position.set(x,y,z);o.rotation.x=-Math.PI/2;return o}
function printTex(paint){let cv=document.createElement('canvas');cv.width=cv.height=512;paint(cv.getContext('2d'));let m=new T.CanvasTexture(cv);m.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map:m,roughness:.8})}
const woodgrain=printTex(c=>{c.fillStyle='#be8554';c.fillRect(0,0,512,512);for(let j=0;j<80;j++){c.strokeStyle=j%2?'#9f684590':'#edc38b85';c.lineWidth=1+rnd()*3;c.beginPath();for(let i=0;i<=512;i+=8)c.lineTo(j*6.6+4*Math.sin(i*.035+j)+2*rnd(),i);c.stroke()}})
const tile=printTex(c=>{
c.translate(256,256);c.fillStyle='#fff0d1';c.fillRect(-256,-256,512,512)
for(let n=0;n<4;n++){let count=[8,16,24,40][n];for(let j=0;j<count;j++){c.rotate(2*Math.PI/count);c.fillStyle=[['#207785','#2e6388'],['#ecae48','#5baca7'],['#4c90af','#2b7486'],['#23608c','#6aaba9']][n][j%2];c.beginPath();let d=[50,105,161,226][n];c.moveTo(d-32,0);c.quadraticCurveTo(d,30,d+32,0);c.quadraticCurveTo(d,-30,d-32,0);c.fill()}}
for(let r of [18,83,133,197,250]){c.beginPath();c.arc(0,0,r,0,7);c.strokeStyle='#dca564';c.lineWidth=4;c.stroke()}})
const tea=group(scene,-1.94,.067,1.63),swing=group(scene,map&&lv>=3&&lv<5?2.12:1.91,.063,map?(lv===5?.44:lv>=3?.58:.86):1.26)
tea.visible=lv>=4;swing.visible=lv>=3
tea.position.set(-1.76,.067,1.935+(map&&lv>=4?HOUSE_BACK:0))   /* 12-18 家長：茶桌跟著房子往後 */
const stageX=lv<4?-1.28:-.136,stageZ=lv<4?-.963:-.134
swing.rotation.y=map?(lv===5?-.08:-.50):-.22
const route=group(scene)
function trace(pts,col){for(let i=1;i<pts.length;i++){let v=p=>V(p[0],.12,p[1]),m=new T.Mesh(new T.TubeGeometry(new T.LineCurve3(v(pts[i-1]),v(pts[i])),1,.018,6),new T.MeshBasicMaterial({color:col,depthTest:false}));m.renderOrder=90;route.add(m)}}
const approach=lv>1?[[0,3.35],[0,2.94],[.57,2.55],[.92,2.02],[.93,1.44],[.55,1.01],[0,.76],[0,.12]]:[[0,3.35],[0,.12]]
trace(approach,0x19878a)
if(tea.visible)trace([[0,3.35],[-.23,2.91],[-.225,2.52],[-.59,2.32],[-.92,1.86],[-1.38,1.965]],0x9259bb)
if(swing.visible){if(map){const a=swing.rotation.y;for(const dx of [-.16,.16])trace([[1.18,1.9],[swing.position.x+dx*Math.cos(a)+.63*Math.sin(a),swing.position.z-dx*Math.sin(a)+.63*Math.cos(a)]],0x9259bb)}else trace([[.92,2.02],[1.33,1.92],[1.81,1.76]],0x9259bb)}
if(lv>=3)trace([[1.18,2.17],[1.94,2.17],[1.94,2.83],[1.18,2.83],[1.18,2.17]],0xe19721)
const radius=[0,0,.5,.62,.7,.8][lv]*.81
if(lv>1){
let halo=add(new T.Mesh(new T.RingGeometry(radius+.02,radius+.25,56),mat('#e5d4b4')));halo.rotation.x=-Math.PI/2;halo.position.set(0,.072,1.68)
for(let i=0;i<32;i++){let a=i*Math.PI/16;let m=rbox(.127,.016,.192,i%2?'#f4e5ca':'#eddfc4',Math.sin(a)*(radius+.14),.072,1.68+Math.cos(a)*(radius+.14),.011);m.rotation.y=a;m.scale.x=(radius+.14)*1.47}
}
function paving(list){for(let i=0;i<list.length;i++){let [x,z]=list[i];let m=cyl(.163,.178,.022,i%2?'#ede0c0':'#f8e9cd',x,.062,z,9);m.scale.z=.72;m.rotation.y=.09*Math.sin(i)}}
paving([[0,.52],[0,.76],[0,2.59],[0,2.84],[0,3.09]])
if(lv===1)paving(Array.from({length:7},(_,i)=>[.06*Math.sin(i),1+i*.225]))
for(let side of [-1,1]){
if(!map||lv<3)for(let j=0;j<lv+3;j++){let a=(j/(lv+2)-.5)*1.14,x=side*((radius||.35)+.34)*Math.cos(a),z=1.69+.78*Math.sin(a);if(z>1.47&&z<1.99)continue
bead(x,.115,z,.079,'#729963');bloom5(x,.192,z,.025,j%2?ivory:'#ee9e9a',true)}
if(!map||lv<3||side<0){let x=side*1.15;cyl(.024,.032,.29,'#375b54',x,.066,1.10,8);sphere(.062,milk,x,.382,1.10);cyl(.022,.076,.052,'#365453',x,.43,1.10,10)}}
if(lv>=3){
cyl(.098,.079,.048,ivory,DOG_BOWL[0],.065,DOG_BOWL[1],16);disk(DOG_BOWL[0],.114,DOG_BOWL[1],.078,'#86c6cf')
sphere(.059,'#d88251',1.15,.121,2.23);loop(1.15,.12,2.23,.059,.008,ivory)
}
const focusTree=group(scene,map&&lv===5?3.08:2.74,.065,map&&lv>=3?(lv===5?.36:-.25):.603)
setRoot(focusTree)
rod(V(0,0,0),V(-.07,1.14,.01),.11,.069,woodgrain)
for(let i=0;i<6;i++){
let a=i*2.4,x=-.138+Math.cos(a)*.381,z=Math.sin(a)*.313,y=1.31+.11*i
rod(V(-.05,.74,0),V(x,y,z),.054,.025,woodgrain)
let m=bead(x,y,z,.422,['#78ab52','#75a147','#86b455'][i%3]);m.scale.set(1.2,.93,1.02)
for(let j=0;j<4;j++){let t=j*1.57+.31;oval(x+.45*Math.cos(t),y-.09,z+.39*Math.sin(t),.057,.071,.054,'#ffe264')}
}
if(festive&&lv>=3)for(let j=0;j<lv;j++){
let x=-.65+j*.269,z=.46-.22*x*x,h=1.39+.17*Math.sin(j*3.7)
rod(V(x,h+.14,z),V(x,h-.145,z),.005,.005,red);rbox(.09,.135,.02,rose,x,h-.257,z,.01);sphere(.018,gold,x,h-.18,z+.012)}
if(lv>=4)for(let j=0;j<23;j++){let a=j*.314;sphere(.023,milk,.685*Math.cos(a)-.14,1.52+.19*Math.cos(3*a),.641*Math.sin(a))}
setRoot(scene)
if(!map||lv!==5)for(let i=0;i<13;i++){let a=i*2.4;bead(focusTree.position.x-.01+.25*Math.sin(a),.112,focusTree.position.z-.003+.25*Math.cos(a),.077,'#769958');bloom5(focusTree.position.x-.01+.25*Math.sin(a),.191,focusTree.position.z-.003+.25*Math.cos(a),.023,ivory,true)}
setRoot(tea)
const furniture=lv<3?woodgrain:ivory,tableY=.319
/* 12-23 19:17 家長：平常的下午茶，兩張椅子並排放在桌子後面（倒茶、分餅乾、碰杯才真的碰得到）；聖誕、春節、元宵不動。
   桌上的東西照兩個人手碰得到的地方擺，動作在 vip_tea_day.js */
const cosy=map&&!festive&&lv>=4;let potG=null
if(lv>=2){cyl(.71,.721,.026,'#e5ca9e',0,0,0,44);disk(0,.028,0,.69,lv>=3?tile:'#eddabc');loop(0,.033,0,.677,.011,lv>=3?blue:oak)}
else for(let n=0;n<6;n++)cyl(.145,.158,.018,ivory,.54*Math.sin(n*1.047),0,.45*Math.cos(n*1.047),8)
for(let side of [-1,1]){
let chair=cosy?group(tea,side*.17,.026,side>0?-.381:-.403):group(tea,side*.513,.026,-.065);chair.rotation.y=cosy?0:-side*1.34;setRoot(chair)
for(let x of [-.078,.078])for(let z of [-.069,.069])rod(V(x*1.22,0,z*1.22),V(x,.164,z),.012,.011,furniture)
rbox(.251,.034,.216,furniture,0,.15,0,.016)
if(lv>1){
for(let x of [-.106,.106])rod(V(x,.18,-.084),V(x,.361,-.111),.012,.012,furniture)
if(lv===2)rbox(.24,.108,.033,woodgrain,0,.265,-.111,.014)
else{
loop(0,.324,-.111,.107,.012,furniture,true)
for(let j=0;j<6;j++){let a=j*1.047;loop(.045*Math.cos(a),.324+.045*Math.sin(a),-.113,.031,.006,ivory,true)}
rbox(.223,.034,.203,'#a8d2df',0,.183,0,.016)
for(let j=-4;j<=4;j++)rbox(.009,.002,.159,ivory,j*.022,.217,0)}}
}
setRoot(tea)
for(let j=0;j<4;j++){
let a=j*1.57,x=Math.sin(a),z=Math.cos(a);rod(V(x*.162,.035,z*.162),V(0,.17,0),.014,.012,furniture);rod(V(0,.17,0),V(x*.182,.302,z*.182),.012,.014,furniture)}
cyl(.028,.032,.257,furniture,0,.036,0,12)
cyl(.313,.311,.03,furniture,0,tableY-.03,0,48);loop(0,tableY,0,.302,.005,lv<3?honey:gold)
if(lv>=3)for(let j=0;j<24;j++){
let a=j*.2618;loop(.286*Math.sin(a),.29,.286*Math.cos(a),.032,.004,ivory,true).rotation.y=a}
if(festive&&lv>=4){
rbox(.096,.005,.611,"#a74639",0,.319,0)
for(let side of [-1,1]){rbox(.096,.116,.009,"#a74639",0,.208,side*.312);bloom5(0,.266,side*.32,.019,gold);for(let i=-2;i<3;i++)rod(V(i*.018,.211,side*.312),V(i*.018,.184,side*.312),.002,.002,gold)}
for(let x of [-.043,.043])rbox(.005,.003,.6,gold,x,.324,0)}
function citrusFruit(x,y,z){sphere(.031,'#ff9121',x,y,z);oval(x+.012,y+.03,z,.017,.007,.009,'#658448')}
function cookie(x,y,z){
if(festive){bloom5(x,y,z,.015,'#f497a3',true);sphere(.006,gold,x,y+.006,z)}
else{cyl(.026,.026,.012,'#d78a4d',x,y-.006,z,12);for(let i=0;i<3;i++)sphere(.003,'#6c402c',x+.013*Math.sin(i*2.1),y+.006,z+.013*Math.cos(i*2.1))}}
function plate(x,z,r){cyl(r,r*.76,.012,ivory,x,.328,z,24);loop(x,.34,z,r,.003,gold)}
const fx=cosy?-.185:-.133,fz=cosy?-.035:-.105
plate(fx,fz,.074)
for(let i=0;i<3;i++)citrusFruit(fx+.038*Math.cos(i*2.09),.368,fz+.038*Math.sin(i*2.09))
const sets=[]
if(lv>1||!festive){
function sweetBowl(x,z,r){
 const k=r/.075
 cyl(r*.49,r*.45,.012,ivory,x,.329,z,24)
 cyl(r,r*.46,.05*k,'#fef4da',x,.341,z,32)
 const y=.341+.05*k
 loop(x,y,z,r,.0024,gold);loop(x,y-.011,z,r-.006,.002,'#65a99b')
 disk(x,y-.002,z,r-.002,'#eabc82')
 for(let j=0;j<5;j++){
 let a=j*1.25664+.4; sphere(.019*k,j%2?'#ffa6ae':'#fff9ee',x+.042*k*Math.sin(a),y+.002,z+.042*k*Math.cos(a))}
 sphere(.02*k,'#fff9ef',x,y+.005,z)
}
if(yuan){
 for(const h of [1,.8]){
 const bowl=group(tea),spoon=group(tea)
 setRoot(group(bowl,0,-.329,0));sweetBowl(0,0,.068)
 setRoot(spoon);oval(0,0,0,.028,.008,.021,ivory)
 const ball=sphere(.017,'#ffa2ad',0,.016,0)
 const toast=add(new T.Mesh(new T.CylinderGeometry(.005,.006,.08,10),M(ivory)))
 bowl.scale.setScalar(h);spoon.scale.setScalar(h)
 sets.push({bowl,spoon,ball,toast})
 }
 setRoot(tea)
}
else {
const kx=cosy?.19:.144,kz=cosy?-.125:-.096
plate(kx,kz,.074);for(let j=0;j<4;j++)if(!cosy||j!==2)cookie(kx+.042*Math.sin(j*1.57),.354,kz+.042*Math.cos(j*1.57))
}
let jar=festive?ivory:mat('#bee7ed',{opacity:.59,transparent:true})
if(cosy){potG=group(tea,-.076,.328,-.158);potG.rotation.y=Math.PI/2;setRoot(group(potG,0,-.328,.197))}   // 平常版：茶壺是一整組，市長拿得起來
oval(0,.389,-.197,.064,.063,.059,jar)
loop(.059,.392,-.2,.033,.006,jar,true)
rod(V(-.046,.391,-.195),V(-.085,.443,-.195),.016,.009,jar)
cyl(.042,.048,.012,gold,0,.44,-.197,20);sphere(.014,gold,0,.46,-.197)
if(!festive){cyl(.05,.04,.074,'#ffcd4c',0,.342,-.196,18);sphere(.024,'#f6df48',0,.395,-.154)}
else if(lv===5){rod(V(-.035,.365,-.15),V(.021,.409,-.137),.002,.002,oak);bloom5(.015,.406,-.134,.008,rose);bloom5(-.021,.378,-.136,.006,rose)}}
if(cosy)setRoot(group(tea,-.03,0,.155))   // 花瓶往前一點，不擋住兩個人的手
if(!festive&&lv>=3){oval(.015,.365,.018,.031,.046,.029,ivory);for(let i=-1;i<=1;i++){rod(V(.015,.396,.018),V(i*.04,.47+.018*i,0),.002,.002,sage);bloom5(i*.04,.47+.018*i,0,.012,ivory)}}
if(festive){
for(let i=0;i<2;i++){let r=rbox(.068,.004,.108,rose,-.147+i*.043,.328+i*.006,.159,.002);r.rotation.y=i*.21;sphere(.013,gold,r.position.x,.333+i*.006,.159).scale.y=.19}
if(!yuan&&lv>=4){plate(.124,.166,.066);for(let i of [-1,1]){let x=.125+i*.031;cyl(.03,.02,.035,ivory,x,.341,.166,10);for(let j=0;j<3;j++)oval(x+.013*Math.sin(2.09*j),.381,.166+.013*Math.cos(2.09*j),.019,.022,.019,'#f59f9e')}}
}
setRoot(tea)
const box=group(tea,0,.328,.022)

box.visible=festive&&lv>=3;setRoot(box)
cyl(.104,.102,.041,'#aa2926',0,0,0,8);cyl(.105,.105,.004,gold,0,.04,0,8);cyl(.098,.098,.004,'#912f23',0,.044,0,8)
for(let j=0;j<8;j++){let a=j*.7854
rod(V(0,.049,0),V(.097*Math.sin(a),.049,.097*Math.cos(a)),.0025,.0025,gold)
for(let i=0;i<2;i++){
let t=a+.39+.06*Math.sin(j+i),d=.048+i*.029,x=Math.sin(t)*d,z=Math.cos(t)*d
if(j%4===0){cyl(.012,.012,.008,gold,x,.05,z,12);loop(x,.059,z,.009,.0015,honey)}
if(j%4===1){rbox(.019,.014,.023,'#d59b56',x,.05,z,.003).rotation.y=t;sphere(.004,ivory,x,.064,z)}
if(j%4===2){oval(x,.058,z,.011,.009,.013,i?rose:'#f6ab74');for(let dir of [-1,1])oval(x+dir*.013,.058,z,.005,.006,.009,ivory)}
if(j%4===3){oval(x,.056,z,.011,.008,.014,ivory).rotation.y=t;oval(x,.062,z,.006,.005,.009,'#9da85a').rotation.y=t}}}
setRoot(tea)
const cup=group(tea,-.231,.328,.013),bite=group(tea,.219,.349,.059)
const cup2=yuan?null:group(tea,.222,.328,-.015)   // Avery 的杯子：下午茶拿的就是這個（vip_xmas_tea.js）
for(let mug of yuan?[]:[cup,cup2]){
setRoot(mug);cyl(.032,.024,.047,ivory,0,0,0,18);loop(0,.046,0,.031,.0025,gold);disk(0,.048,0,.028,festive?'#ad5923':'#ffd252');loop(.03,.026,0,.015,.003,ivory,true)}
setRoot(bite);if(!yuan){if(festive&&lv===1)citrusFruit(0,0,0);else cookie(0,0,0)}
setRoot(cup)
/* 平常版：方糖碗（家長選 2 號，淡藍玻璃、金邊）、金色小夾子（A）、兩支小湯匙；杯子先是空的，市長倒了才有茶 */
const teaSet=cosy?(()=>{const jar=mat('#bee7ed',{opacity:.59,transparent:true}),S={pot:potG,cubes:[],spoons:[],teaTop:[cup,cup2].map(m=>m.children[2])}
 S.teaTop.forEach((d,i)=>{d.visible=false;setRoot(i?cup2:cup);disk(0,.0474,0,.028,'#ddd0b6')})
 const B=S.bowl=group(tea,.02,.328,-.245);setRoot(B)
 cyl(.034,.018,.028,jar,0,.004,0,20);cyl(.017,.019,.006,'#93cbd6',0,0,0,16);loop(0,.032,0,.034,.0024,gold)
 const cube=(g,x,y,z,r)=>{setRoot(g);const m=rbox(.0155,.0155,.0155,'#ffffff',x,y-.00775,z,.0025);m.rotation.y=r;return m}
 cube(B,-.011,.022,.009,.3);cube(B,.011,.022,.008,-.4);cube(B,0,.021,-.011,.7)
 for(const [x,z,r] of [[.010,-.003,.2],[-.009,.001,-.5]]){const g=group(tea,.02+x,.328+.037,-.245+z);cube(g,0,0,0,r);S.cubes.push(g)}
 const G=S.tongs=group(tea,-.012,.4,-.265);S.legs=[-1,1].map(s=>{const l=group(G,0,.006,0);setRoot(l);const P=[V(0,0,0),V(s*.0125,-.020,0),V(s*.0135,-.040,0),V(s*.0055,-.064,0)];for(let i=0;i<3;i++)rod(P[i],P[i+1],.0028,.0028,gold);sphere(.0036,gold,P[1].x,P[1].y,0);sphere(.0036,gold,P[2].x,P[2].y,0);return l});setRoot(G);sphere(.0055,gold,0,.007,0)
 G.rotation.set(-.42,0,.38)
 for(const [x,z,r] of [[-.112,-.272,.42],[.162,-.243,-.75]]){const g=group(tea,x,.331,z);g.rotation.set(0,r,Math.PI/2);setRoot(g);rod(V(0,-.008,0),V(0,.034,0),.002,.0026,gold);oval(0,-.016,0,.003,.012,.0085,gold);S.spoons.push(g)}
 cup.position.set(-.178,.328,-.215);cup2.position.set(.112,.328,-.245);bite.position.set(.182,.354,-.167)
 setRoot(cup);return S})():null
const CUP0=cup.position.clone(),BITE0=bite.position.clone()
let steam=Array.from({length:3},()=>sphere(.009,mat('#ffffff',{transparent:true,opacity:.53,depthWrite:false}),0,0,0))
setRoot(scene)
setRoot(swing)
const sideRails=[]
const sw=lv===1?.278:.502,span=sw+.104
for(let side of [-1,1]){
let x=side*span
const railStart=swing.children.length
for(let z of [-.32,.32]){rod(V(x,0,z),V(x,1.17,0),.045,.037,woodgrain);cyl(.059,.066,.063,oak,x,0,z,10)}
rod(V(x,.45,-.206),V(x,.45,.206),.025,.025,oak)
rod(V(x,.902,0),V(side*(span-.185),1.144,0),.024,.024,oak)
sphere(.029,gold,x,1.137,.052)
if(side>0)for(const rail of swing.children.slice(railStart))if(rail.isMesh){rail.material=rail.material.clone();rail.material.transparent=true;sideRails.push(rail)}
}
rod(V(-span-.1,1.155,0),V(span+.1,1.155,0),.054,.054,woodgrain)
/* 12-20 家長：鞦韆改低，坐面和長椅一樣高（離地約 .21），用長椅坐法上下；只有遊戲地圖裡（map）變低，架子不動，繩子變長 */
const SWING_LOW=!map?0:!day?.107:(festive||lv>=4)?.077:.025   // 平常版地面比較高、Lv3 沒有椅墊，各自量過，坐面都離地約 .21
const hanger=group(swing,0,1.118,0),seat=group(hanger,0,-.876-SWING_LOW,0)
setRoot(hanger)
for(let side of [-1,1]){
let x=side*(sw-.039)
loop(x,0,0,.042,.009,gold,true)
for(let z of [-.102,.102])rod(V(x,0,0),V(x,-.861-SWING_LOW,z),.011,.011,'#f2deab')
if(festive){for(let j=0;j<4;j++){let a=j*1.57;loop(x+.026*Math.cos(a),-.122+.026*Math.sin(a),.019,.024,.006,rose,true)}sphere(.014,gold,x,-.122,.022);rod(V(x,-.15,.02),V(x,-.225,.025),.008,.014,red)}}
setRoot(seat)

for(let k=-1;k<=1;k++)rbox(sw*2,.043,.088,woodgrain,0,-.022,k*.09,.012)
if(lv>=2){
rbox(sw*2-.062,.19,.042,woodgrain,0,.039,-.115,.017)
rbox(sw*2,.044,.073,honey,0,.218,-.118,.017)
for(let side of [-1,1]){rbox(.04,.155,.04,oak,side*(sw-.058),0,.092);rbox(.06,.033,.227,honey,side*(sw-.058),.149,0,.012)}
if(festive||lv>=4){
rbox(sw*2-.137,.038,.223,festive?rose:sage,0,.019,.016,.017)
rbox(sw*2-.144,.046,.219,ivory,0,.029,.016,.02)
}
if(lv>=3)for(let side of [-1,1]){
let x=side*.351
let p=rbox(.137,.147,.075,festive?(side<0?rose:'#ffe2b2'):(side<0?sage:'#f6d572'),x,.071,-.045,.034);p.rotation.z=side*-.14
if(festive&&side<0)bloom5(x,.144,.001,.021,gold)
if(festive&&side>0){sphere(.03,'#f68825',x,.14,0);oval(x+.011,.174,0,.018,.008,.006,'#728445')}}
if(festive)sphere(.033,gold,0,.188,-.088).scale.z=.21
}
setRoot(swing)
for(let j=0;j<(lv===1?6:15);j++){
let f=j/15,x=-span+.035+j*.042,z=.064+.028*Math.cos(j),h=1.183+.044*Math.sin(j*.86)
if(j)rod(V(x-.042,1.183+.044*Math.sin((j-1)*.86),.066),V(x,h,z),.009,.008,oak)
oval(x,h+.016,z,.038,.016,.02,'#779658').rotation.z=j%2?.7:-.7
if(festive?j%4!==2:j%3===0)bloom5(x,h,z+.027,.021+j%3*.005,festive?(j%2?'#ffacb3':'#ffdbd1'):ivory)}
if(festive){let x=span-.015;rod(V(x,1.15,.086),V(x,1.025,.14),.007,.007,gold);hang(0,0,0,.49,paper);let l=scene.children.at(-1);swing.add(l);l.position.set(x,.946,.135)}
setRoot(scene)
const drift=Array.from({length:festive?6:0},(_,i)=>oval(0,0,0,.022,.006,.015,i%2?'#faaeae':'#ffe2d8'))
const handles=group(seat)
let grips=[]
for(let side of [-1,1]){
let g=group(handles);grips.push(g);setRoot(g)
rod(V(0,.035,.077),V(0,.212,.077),.009,.009,'#d8b679')
rod(V(0,.108,.077),V(0,.175,.077),.014,.014,oak)
}
setRoot(scene)
let lion=festive?kit('lion',-.362+stageX,2.945+stageZ,{h:.605,rot:.14,y0:.064,then:o=>o.traverse(m=>{if(m.isMesh)m.material=new T.MeshStandardMaterial({vertexColors:true,roughness:.76})})}):group(scene)
let drum=new T.Group();drum.position.set(-.932+stageX,.065,2.837+stageZ);scene.add(drum);setRoot(drum)
for(let x of [-.1,.10])for(let s of [-1,1])rod(V(x,.002,s*.113),V(-x,.195,s*.084),.018,.018,'#8d5031')
cyl(.152,.126,.093,'#ae3d31',0,.112,0,20);cyl(.132,.152,.086,'#bb4334',0,.205,0,20)
for(let y of [.116,.268]){cyl(.139,.139,.018,gold,0,y,0);for(let k=0;k<18;k++)sphere(.009,gold,.143*Math.cos(.349*k),y===.116?.147:.252,.143*Math.sin(.349*k))}
cyl(.134,.134,.016,'#ffe1af',0,.285,0,32);setRoot(scene)
let player=Cast.makeMayor({newYear:festive,christmas:false,countdown:false});scene.add(player.obj);player.obj.position.set(-1.601,.063,2.795);player.obj.rotation.y=1.9
let sticks=[-1,1].map(()=>rod(V(0,0,0),V(0,.179,0),.009,.01,'#a36637'))
drum.visible=festive
sticks.forEach(o=>o.visible=festive)
let girl=Cast.makeAvery({newYear:festive,christmas:false,countdown:false,newYearHeadwear:'clip'})
let activity='idle',together=lv>=2, nextActivity=null, performanceStart=0;
const stageDoor=map?null:visitDoorFor(scene);
if(typeof DOG_PREVIEW!=='undefined' && DOG_PREVIEW)yard.previewTea=(on,t)=>{
 activity=on?'tea':'idle';phase=on?'perform':'idle';performanceStart=t;
};
const cast=[player,girl], yardSpots=[V(-.34,.063,3.26),V(.34,.063,3.26)];
const roofSpot=V(1.59,3.066,-2.19), scopeSpot=V(1.51,3.066,-1.725);
const duration={swing:12,tea:yuan?12.8:23,lion:13.7,scope:11.3};
let phase='idle', moves=[], clock=0, moveStart=0, rainPoses=[], rainProps=[], rainSwing=0;
function walkStage(person,points,elapsed,dt,turn){
 let distance=elapsed*.55;
 for(let i=1;i<points.length;i++){
   const from=points[i-1],to=points[i],len=from.distanceTo(to);
   if(distance>=len){distance-=len;continue}
   const pos=from.clone().lerp(to,distance/len);
   const facing=Math.atan2(to.x-from.x,to.z-from.z);
   let yaw=person.obj.rotation.y;
   yaw+=Math.atan2(Math.sin(facing-yaw),Math.cos(facing-yaw))*Math.min(1,dt*10);
   place(person,scene,pos.x,pos.y,pos.z,yaw);
   person.anim(dt,{walk:true,ph:elapsed*11,face:'smile'});
   return false;
 }
 const pos=points.at(-1);
 place(person,scene,pos.x,pos.y,pos.z,turn??person.obj.rotation.y);
 person.anim(dt,{ph:0,face:'smile'});
 return true;
}
function groundStops(action){
 if(action==='lion')return [V(1.51,.063,1.71),V(1.89,.063,1.74)];
 if(action==='swing')return cast.map((_,i)=>{
   const offset=together?(i?.16:-.16):0;
   return swing.localToWorld(V(offset,0,together||i?.48:-.642));
 });
 if(action==='tea')return cast.map((_,i)=>tea.localToWorld(V(i?.52:-.52,0,.49)));
 return yardSpots;
}
function moveCast(stops,waypoints){
 moves=cast.map((p,i)=>[p.obj.getWorldPosition(V()),...(waypoints?.(i)||[]),stops[i]]);
 moveStart=clock;
}
function startDeparture(){
 phase='depart';
 if(activity==='scope'){
   place(player,scene,0,.09,-.15,0);
   view(0);
 }
 moveCast(yardSpots,i=>{
   if(activity==='tea')return [V(-1.45+.31*i,.066,2.58),V(-.67+.26*i,.066,2.91)];
   if(activity==='swing')return [V(1.45+.43*i,.063,2.28),V(1.13+.46*i,.063,2.93)];
   if(activity==='lion')return [V(-.45+.32*i,.063,3.22)];
   if(activity==='scope'&&i===0)return [V(0,.09,.19),V(.48,.066,.69),V(.9,.065,1.85),V(.59,.065,2.53)];
   return [];
 });
}
function retreatOnArrival(){
 const approach=moves;
 const elapsed=(clock-moveStart)*.55;
 phase='depart';
 moveCast(yardSpots,i=>{
   const path=approach[i];
   let distance=elapsed, passed=0;
   for(let j=1;j<path.length;j++){
     const length=path[j-1].distanceTo(path[j]);
     if(distance<length)break;
     distance-=length;
     passed=j;
   }
   return path.slice(1,passed+1).reverse();
 });
}
function startRainStop(){
 const seated=activity==='tea'||activity==='swing';
 rainPoses=cast.map(p=>{
   const from=p.obj.getWorldPosition(V());
   const seatBlend=seated?(p.sitK||0):0;
   const end=from.clone();
   end.y=.066;
   if(seatBlend>.01){
     if(activity==='tea')end.z=Math.max(end.z,tea.position.z+.34);
     else {
       const local=swing.worldToLocal(from.clone());
       local.y=0;
       local.z=Math.max(local.z,.46);
       end.copy(swing.localToWorld(local));
     }
   }
   const yaw=new T.Euler().setFromQuaternion(p.obj.getWorldQuaternion(new T.Quaternion()),'YXZ').y;
   return {from,end,seatBlend,yaw};
 });
 const props=[];
 if(activity==='tea'){
   if(yuan)sets.forEach(({bowl,spoon,ball,toast},i)=>{
     const x=i?.208:-.211,y=i?.395:.408;
     props.push([bowl,V(x,.329,.016)], [spoon,V(x,y,.016)], [toast,V(x-.038,y,.016)]);
     ball.scale.setScalar(0);
   });
   else props.push([cup,V(-.231,.328,.013)],[bite,V(.219,.349,.059)]);
 }
 rainProps=props.map(([prop,end])=>({prop,end,from:prop.position.clone()}));
 rainSwing=hanger.rotation.x;
 phase='rainStop';
 moveStart=clock;
 label();
}
function finishRainStop(t,dt){
 const u=T.MathUtils.smoothstep(t-moveStart,0,.9);
 rainPoses.forEach(({from,end,seatBlend,yaw},i)=>{
   const pos=from.clone().lerp(end,u);
   const p=cast[i];
   place(p,scene,pos.x,pos.y,pos.z,yaw);
   p.anim(dt,{seatBlend:seatBlend*(1-u),ph:0,face:'smile'});
 });
 for(const {prop,end,from} of rainProps)prop.position.lerpVectors(from,end,u);
 if(activity==='swing')hanger.rotation.x=rainSwing*(1-u);
 if(u>=1)startDeparture();
}
function startActivity(action){
 activity=action;
 if(action==='swing')together=nextTogether;
 phase='arrive';
 const stops=groundStops(action);
 moveCast(stops,i=>{
   if(action==='tea')return [V(i?-.27:-.61,.066,2.84),V(stops[i].x,.066,2.56)];
   if(action==='swing'||action==='lion')return [V(i?1.68:1.24,.063,2.78),V(i?2.15:1.38,.063,2.17)];
   if(action==='scope'&&i===0)return [V(.78,.065,2.55),V(.89,.065,1.55),V(.45,.065,.56),V(0,.09,.19)];
   return [];
 });
 if(action==='scope')moves[0][moves[0].length-1]=V(0,.09,-.15);
}
let nextTogether=together;
if(!map)cast.forEach((p,i)=>place(p,scene,...yardSpots[i].toArray(),0));

function place(p,parent,x,y,z,yaw,sit){
if(p.obj.parent!==parent)parent.add(p.obj)
p.obj.position.set(x,y,z);p.obj.rotation.set(0,yaw,0);p.obj.visible=true
}
function label(){
if(isRaining()){info.textContent=phase==='idle'?'下雨了，等雨停再玩':'下雨了，先回庭院步道';return}
if(!festive&&mode!==3&&mode!==4&&mode!==5){info.textContent=mode===2&&lv===5?'市長觀星 · 拖曳旋轉視角':lv<3?'拖曳旋轉 · 雙指縮放':lv===3?'點鞦韆看互動':'點茶座或鞦韆看互動';return}
info.textContent=mode===3?'青色 進屋　紫色 休憩　金色 小狗':mode===4?(yuan?'市長與 Avery 各自端碗吃湯圓':box.visible?'再點茶座看分享桃花糕':'點茶座看兩人一起分享點心'):mode===5?(lv===1?'單人鞦韆 · 市長輕推 Avery':together?'再點鞦韆，換市長推 Avery':'再點鞦韆，兩人一起坐'):mode===2&&festive?'點舞獅重播拜年':lv===5?'點屋頂望遠鏡觀星 · 點舞獅拜年':'點舞獅看拜年'
}
press=(i,ray)=>{
if(!map&&isRaining()){label();return}
const hit=o=>ray&&ray.intersectObject(o,true).length
if(i==='scope'){if(scopeModel&&!map)nextActivity='scope';return}
if(i===-1){

if(scopeModel&&hit(scopeModel)){
 if(!map) nextActivity='scope';
 return;
}
if(swing.visible&&hit(swing)){if(mode!==5)view(5);i=5}
else if(tea.visible&&hit(tea)){if(mode!==4)view(4);i=4}
else if(festive&&(hit(lion)||hit(drum))){view(2);i=2}else return}
if(map)return;
if(i===5&&swing.visible){
 if(lastActivity===5)nextTogether=!nextTogether;
 nextActivity='swing';
}
if(i===4&&tea.visible)nextActivity='tea';
if(i===2&&festive)nextActivity='lion';
if(i===2&&!festive&&lv===5)nextActivity='scope';
lastActivity=i;label()
}
let lastActivity=-1,previousMode=-1,previousRain=false;
function handPos(p,side){return p.obj.getObjectByName('VIP palm '+(side>0?'+':'-')+'X').getWorldPosition(V(0,0,0))}
function carry(item,p,side,pos,k){let w=handPos(p,side);tea.worldToLocal(w);item.position.copy(pos).lerp(w,k);item.position.y+=.017*k}
function lean(p,side,x,y,z,k){
let target=p.obj.localToWorld(V(x,y,z));p.holdHand(side,target,k)
}
function swingTime(t,dt,mount){
let dual=together&&lv>=2,phase=t*2.45
hanger.rotation.x=Math.sin(phase)*(dual?.25:.31)*mount
let cushion=lv>=2&&(festive||lv>=4)?.05:0
for(let [p,x,k] of [[girl,dual?.15:0,.8],[player,-.15,1]]){
if(!dual&&p===player)continue
const sitY=(festive||lv>=4?.04:0)-.116*k;
place(p,seat,x,T.MathUtils.lerp(-.36,sitY,mount),.48*(1-mount),dual?-Math.sign(x)*(.09+.32*Math.max(0,Math.sin(t*1.17))):0,true)
p.anim(dt,{sit:mount>.5,seatBlend:mount,ph:phase,face:p===girl&&Math.cos(phase)>.1?'laugh':'smile'})
for(let side of [-1,1])lean(p,side,side*.091*k,.184*k,.104*k,.8*mount)
p.bowBody.rotation.x=.063*Math.sin(phase+.3);p.bowBody.children.filter(o=>o.isGroup&&o.position.y>.17&&o.position.y<.30).forEach(o=>o.rotation.x=T.MathUtils.lerp(o.rotation.x,-1.39-.11*Math.sin(phase),mount))}
if(!dual){
place(player,swing,0,0,-.642,0);player.anim(player.sitK>0?.92:dt,{ph:0,face:'smile'})
let k=Math.pow(Math.max(0,Math.sin(phase)),6)*mount
player.bowBody.rotation.x=.17*k
for(let side of [-1,1])player.holdHand(side,seat.localToWorld(V(side*.088,.16,-.12)),k)
}}
function eatSoup(t,dt,mount){
 for(const [i,p] of [player,girl].entries()){
  const side=i?1:-1,h=i?.8:1,seat=.239-.128*h
  const phase=(t+(i?2.1:0))%5.8,step=(a,b)=>T.MathUtils.smoothstep(phase,a,b)
  const dip=step(.36,1.18)-step(1.36,2.09),lift=step(1.69,2.92)-step(3.43,4.68)
  const {bowl,spoon,ball,toast}=sets[i]
  place(p,tea,side*.513,seat*mount,T.MathUtils.lerp(.49,-.065,mount),-side*1.34)
  p.anim(dt,{sit:mount>.5,seatBlend:mount,ph:t*4,face:phase>3.56&&phase<4.64?'laugh':'smile'})
  p.bowBody.rotation.x=.025+.052*dip+.036*lift
  const local=(x,y,z)=>tea.worldToLocal(p.obj.localToWorld(V(x*h,y*h,z*h)))
  const c=local(.041,.248+.017*lift,.151)
  bowl.position.copy(V(side*.208,.329,.016)).lerp(c,mount)
  p.holdHand(1,tea.localToWorld(local(.071,.235+.017*lift,.147)),mount)
   
  const tip=local(-.018+.045*dip+.018*lift,.343-.034*dip+.07*lift,.172-.018*dip-.005*lift)
  const grip=tip.clone().add(local(-.081,-.015+.047*dip,.012).sub(local(0,0,0)))
  p.holdHand(-1,tea.localToWorld(grip),mount)
  const actual=tea.worldToLocal(handPos(p,-1))
  spoon.position.copy(bowl.position).add(V(0,.066,0)).lerp(tip,mount)
  const v=actual.sub(tip)
  toast.position.copy(v).multiplyScalar(.56)
  toast.scale.y=v.length()/(.08*h)*1.12
  toast.quaternion.setFromUnitVectors(V(0,1,0),v.normalize())
  ball.scale.setScalar(mount*(step(1.19,1.52)-step(3,3.34)))
 }
}
function teaTime(t,dt){
if(yuan)return eatSoup(t-1.2,dt,T.MathUtils.smoothstep(t,0,1.2)*(1-T.MathUtils.smoothstep(t,11.6,12.8)));
const u=Math.min(t,23),up=(x,d)=>T.MathUtils.smoothstep(u,x,x+d),sip=up(2.42,1.06)-up(4.73,1.1),eat=up(5.99,1.14)-up(7.68,.82)
const rise=up(9.53,.63)-up(20.27,.72),out=up(10.18,3.3)-up(16.79,3.42),pass=up(13.67,.98)-up(15.17,.82),take=up(14.67,.46)
const approachK=1-up(0,1.4),enter=up(1.4,.72)
for(let [person,side] of [[player,-1],[girl,1]]){
const child=side===1,down=up(1.22,.98)*(1-up(21.8,1.2))-(child?up(9.6,.96)-up(20.15,1.05):0)
const leave=child?up(10.54,3.02)-up(16.95,3.18):0
const walkIn=1-up(0,1.21),walkBack=up(16.36,.95),turn=up(12.6,.94)-up(16.36,.95)
const step=1-down
let px=side*(.513-.038*step),pz=-.065+.209*step+.335*walkIn
let angle=-side*(1.34+1.62*walkIn)
if(child){
 px-=.872*leave
 pz+=.112*leave+.268*Math.sin(Math.PI*leave)
 angle-=.2*up(10.5,.56)+1.17*turn
 angle+=3.02*walkBack-2.82*up(19.42,.82)
}else angle-=.94*(up(11,2.45)-up(17.15,1.95))
const walking=walkIn>.001||leave>.001&&leave<.999
let h=child?.8:1
place(person,tea,px,.028+(.211-.128*h)*down+.031*Math.sin(Math.PI*down),pz,angle)
person.anim(dt,{seatBlend:down,sit:down>.5,walk:walking,ph:u*10,face:pass>.3||nibbleMood()?'laugh':'smile'})
function nibbleMood(){return u>15.55&&u<17.22}
person.bowBody.rotation.x=.16*Math.sin(Math.PI*down)+.08*pass+(child?0:.086*(up(15.35,.24)-up(15.59,.32)))
}
lean(player,-1,-.055,.302,.124,sip)
lean(girl,1,.043,.245,.103,eat)
let tray=up(9.12,.45)*(1-take),nibble=up(15.34,.86)-up(16.31,.61)
lean(girl,1,.035,.174,.118,tray)
lean(player,-1,-.109,.195,.087,pass)
lean(player,-1,-.059,.301,.112,nibble)
{
let meet=up(13.55,.95)-up(15.15,.69)
for(let [person,side] of [[girl,1],[player,-1]])person.holdHand(side,tea.localToWorld(V(-.484,.294,.081)),meet)
}
carry(cup,player,-1,V(-.231,.328,.013),sip);cup.rotation.z=.35*sip
carry(bite,girl,1,V(.219,.349,.059),Math.max(eat,tray))
if(u>=14.67&&u<17.05){
let a=tea.worldToLocal(handPos(girl,1)),b=tea.worldToLocal(handPos(player,-1))
bite.position.lerpVectors(a,b,take);bite.position.y+=.019}
bite.scale.setScalar(Math.max(0,1-(up(7.21,.33)-up(8.7,.33))-(up(16.17,.28)-up(21.25,.23))))
}
tick=(t,dt)=>{
const raining=!map&&isRaining();
if(previousMode!==mode||previousRain!==raining){previousMode=mode;previousRain=raining;label()}
route.visible=mode===3;porchWater.forEach(m=>m.visible=mode!==1)
clock=t;
if(raining){
 nextActivity=null;
 if(phase==='arrive')retreatOnArrival();
 else if(phase==='perform'&&activity!=='scope')startRainStop();
 else if(phase==='perform')performanceStart-=dt*2;
}
if(!map&&phase==='idle'&&nextActivity){
 const next=nextActivity;
 nextActivity=null;
 startActivity(next);
}
if(!map&&activity==='scope'){
 approachVisitDoor(stageDoor,player.obj.getWorldPosition(V()));
 updateVisitDoors(dt);
}
if(!map&&phase==='arrive'){
 const arrived=moves.map((path,i)=>walkStage(cast[i],path,t-moveStart,dt));
 if(arrived.every(Boolean)){
   phase='perform';
   performanceStart=t;
   if(activity==='scope'){
     ctrl.target.set(1.42,3.25,-1.95);
     cam.position.copy(ctrl.target).addScaledVector(V(.75,.62,1.78),Math.max(1,.87/cam.aspect));
     ctrl.update();
     info.textContent='市長觀星';
   }
 }
}
let time=t-performanceStart;
let age=Math.max(0,time),a=age-4.6,show=phase==='perform'&&activity==='lion';
let smooth=(start,d)=>T.MathUtils.smoothstep(a,start,start+d),k=show?smooth(0,.38)*(1-smooth(7.1,.5)):0
let jump=show?Math.max(0,1-((a-3.86)/.32)**2):0
if(yuan)sets.forEach(({bowl,spoon,ball,toast},i)=>{
 if(activity!=='tea'){
 bowl.position.set(i?.208:-.211,.329,.016)
 spoon.position.copy(bowl.position);spoon.position.y+=i?.066:.079;ball.scale.setScalar(0);toast.scale.y=1;toast.position.set(i?.04:-.04,0,0);toast.rotation.set(0,0,1.57)
 }
})
steam.forEach((m,i)=>{let u=(t*.68+i/3)%1;m.visible=festive&&!yuan;m.position.set(.013*Math.sin(5*u+i),.057+u*.101,0);m.scale.setScalar(.36+.46*Math.sin(u*3.14))})
drift.forEach((m,i)=>{let u=(t*.14+i/12)%1;m.position.set(1.46+.22*Math.sin(i*27)+u*.8,.068+Math.max(0,1-u*1.37)*1.13,1.31+.43*Math.cos(i*4.5)+.21*u);m.rotation.x=u<.73?u*9:0})
if(map)girl.obj.visible=player.obj.visible=false;
for(const rail of sideRails){let fade=false;rail.material.opacity=fade?.18:1;rail.material.depthWrite=!fade}
if(activity!=='tea'&&!tea.userData.inUse){cup.position.copy(CUP0);cup.rotation.z=0;bite.position.copy(BITE0);bite.scale.setScalar(1)}
handles.visible=false;if(activity!=='swing')hanger.rotation.x=.04*Math.sin(t*2.45)
if(window.__yardDog){
let a=activity==='tea'?(time<23?time%23:2.35+(time-23)%20.65):0
let limit=yuan?0:T.MathUtils.smoothstep(a,2,9)-T.MathUtils.smoothstep(a,14,21)
let dog=window.__yardDog
window.__dogPose=limit>0?(limit>.998?{sit:1,gait:0}:{gait:1,sit:0}):null
dog.pet.userData.patio=true;dog.pet.userData.visit=limit;dog.pet.userData.returning=a>=14
}
if(phase==='rainStop')finishRainStop(t,dt);
else if(show){
const walk=(p,points,duration,look,y)=>{
let u=Math.min(1,age/duration),curve=new T.CatmullRomCurve3(points.map(([x,z])=>V(x,.063,z))),v=curve.getPointAt(u),dir=curve.getTangentAt(u)
let angle=Math.atan2(dir.x,dir.z),turn=T.MathUtils.smoothstep(u,.87,1)
angle+=Math.atan2(Math.sin(look-angle),Math.cos(look-angle))*turn
place(p,scene,v.x,v.y+y,v.z,angle)
p.anim(p.sitK>0?.92:dt,{walk:u<.99,ph:age*11,face:y>0||a>7.3?'laugh':'smile'})
}
let glance=smooth(1.67,.46)-smooth(2.44,.43)+smooth(7.64,.72)
const endX=-1.247+stageX,endZ=2.87+stageZ
const march=lv<4?[[1.51,1.71],[1.06,2.31],[.42,2.78],[-.71,2.82],[-1.65,2.59],[-2.15,2.39],[-2.43,2.18],[endX,endZ]]:[[1.51,1.71],[1.06,2.31],[.55,2.86],[-.14,3.2],[-.91,3.18],[-1.31,3.04],[endX,endZ]]
const watch=lv<4?[[1.89,1.74],[1.15,1.95],[.71,2.34],[-.04,2.47],[-.76,2.38],[.165+stageX,3.144+stageZ]]:[[1.89,1.74],[1.13,1.94],[.78,2.47],[.51,2.86],[.165+stageX,3.144+stageZ]]
walk(player,march,4.35,1.68-.25*smooth(7.61,.75),0)
walk(girl,watch,3.59,-1.96+.197*glance,.091*jump)
let clap=smooth(-.53,.51)*(1-smooth(8.18,.58))
for(let side of [-1,1])lean(girl,side,side*(.016+.055*(1-Math.cos(a*16))*.5),.223+.018*jump,.103,clap)
girl.bowBody.rotation.x=-.07*jump
}
else if(phase==='perform'&&activity==='tea')teaTime(time,dt)
else if(phase==='perform'&&activity==='scope'){
 const emerge=T.MathUtils.smoothstep(time,0,1.4)*(1-T.MathUtils.smoothstep(time,9.9,11.3));
 const approach=T.MathUtils.smoothstep(time,1.5,2.9)*(1-T.MathUtils.smoothstep(time,8.1,9.8));
 const pos=roofSpot.clone().lerp(scopeSpot,approach);
 let u=.012*Math.sin(t*1.3),look=T.MathUtils.smoothstep(time,3,3.85)*(1-T.MathUtils.smoothstep(time,7.3,8.1));
 place(player,scene,pos.x,pos.y-.76*(1-emerge),pos.z,-2.07);
 player.obj.visible=emerge>0;
 player.anim(dt,{walk:approach>0&&approach<1,ph:t*11,face:'smile'});
 player.bowBody.rotation.x=(-.114+u)*look;
 for(let s of [-1,1])if(look)player.holdHand(s,V(1.374+s*.036,3.46+u,-1.83-s*.063),look);
}else if(phase==='perform'&&activity==='swing'){
 const mount=T.MathUtils.smoothstep(time,0,1.2)*(1-T.MathUtils.smoothstep(time,10.3,12));
 swingTime(time,dt,mount);
}
if(phase==='perform'&&time>=duration[activity])startDeparture();
if(phase==='depart'&&moves.map((path,i)=>walkStage(cast[i],path,t-moveStart,dt,0)).every(Boolean)){
 phase='idle';
 activity='idle';
 label();
}
if(festive){
for(let i=0;i<2;i++){let side=i*2-1,beat=(1+Math.sin(a*8+i*Math.PI))*.5
let stick=sticks[i],rest=V(drum.position.x,.378,drum.position.z+side*.043)
let reach=show?smooth(-.22,.38)*(1-smooth(7.56,.52)):0
let lift=beat*k
if(reach>0)player.holdHand(-side,V(drum.position.x-.15,.381+lift*.049,drum.position.z+.01+side*.067),reach)
let palm=reach?handPos(player,-side):rest
let start=rest.clone().add(V(-.065,0,0)).lerp(palm,reach)
start.y=Math.max(.379,start.y)
let dy=T.MathUtils.clamp((.374+.16*lift-start.y)/.155,-.94,.94)*reach
let d=V(Math.sqrt(1-dy*dy),dy,0)
stick.position.copy(start).addScaledVector(d,.0655);stick.quaternion.setFromUnitVectors(V(0,1,0),d)}
lion.rotation.y=k*.29*Math.sin(a*3.7);lion.rotation.x=-k*.21*(.5+.5*Math.cos(a*4));lion.position.y=.064+.113*jump+k*(.05+.049*Math.cos(a*4))}
}
if(map&&yard){   // 12-17：平常版和新春版（春節、元宵）都接
 let swingWeight=0;
 hanger.name='yardSwingHanger'; hanger.userData.seatTop=seat.position.y+(festive||lv>=4?.052:0);   /* 12-20：椅面（或椅墊）頂面在 hanger 裡的高度，visit.js 用來決定坐多高（Lv3 會被合併成一塊，量不到） */
 for(const [group,action] of [[tea,'tea'],[swing,'swing']]){
   if(!group.visible)continue;
   group.userData.gardenAction=action;
   group.userData.moving=true;
 }
 /* 12-17 家長：新春茶座（春節）、Lv5 望遠鏡照新春場景原樣演，演員換成城裡的市長和 Avery（visit.js 在他們到齊後每格呼叫，回傳 'end' 就出門）。
    位置、角度、手、道具全部照 teaTime／scope 段落的數字；道具位置放進 cityPend（tick 之後才套用）。 */
 const wq=new T.Quaternion(),we=new T.Euler();
 const cplace=(P,par,x,y,z,yaw)=>{par.updateWorldMatrix(true,false);const p=par.localToWorld(V(x,y,z));P.obj.parent.worldToLocal(p);P.obj.position.copy(p);par.getWorldQuaternion(wq);we.setFromQuaternion(wq,'YXZ');P.obj.rotation.set(0,yaw+we.y,0);P.obj.updateMatrixWorld(true)};
 const clk={teaCny:0,scope:0};
 yard.script={
  teaCny:(w,dt)=>{
   const P=w.P,child=!!P.avery;
   if(child){ const mw=globalThis.__life?.()?.walkers.find(x=>x.P.mayor); if(!mw?.vis||mw.vis.gname!==w.vis.gname||mw.vis.phase!=='stay') return 'end'; }   // 市長演完就一起結束
   if(!child)clk.teaCny+=dt;
   const u=Math.min(clk.teaCny+1.21,23),up=(x,d)=>T.MathUtils.smoothstep(u,x,x+d);
   if(clk.teaCny+1.21>=23.6){ if(!child)clk.teaCny=0; return 'end'; }
   const sip=up(2.42,1.06)-up(4.73,1.1),eat=up(5.99,1.14)-up(7.68,.82);
   const pass=up(13.67,.98)-up(15.17,.82),take=up(14.67,.46);
   const side=child?1:-1,walkIn=1-up(0,1.21);
   const down=up(1.22,.98)*(1-up(21.8,1.2))-(child?up(9.6,.96)-up(20.15,1.05):0);
   const leave=child?up(10.54,3.02)-up(16.95,3.18):0;
   const walkBack=up(16.36,.95),turn=up(12.6,.94)-up(16.36,.95),step=1-down;
   let px=side*(.513-.038*step),pz=-.065+.209*step+.335*walkIn,angle=-side*(1.34+1.62*walkIn);
   if(child){px-=.872*leave;pz+=.112*leave+.268*Math.sin(Math.PI*leave);angle-=.2*up(10.5,.56)+1.17*turn;angle+=3.02*walkBack-2.82*up(19.42,.82)}
   else angle-=.94*(up(11,2.45)-up(17.15,1.95));
   const walking=walkIn>.001||leave>.001&&leave<.999,h=child?.8:1,nibbleMood=u>15.55&&u<17.22;
   cplace(P,tea,px,.028+(.211-.128*h)*down+.031*Math.sin(Math.PI*down),pz,angle);
   P.anim(dt,{sit:down>.5,walk:walking,ph:u*10,face:pass>.3||nibbleMood?'laugh':'smile'});
   if(P.bowBody)P.bowBody.rotation.x=.16*Math.sin(Math.PI*down)+.08*pass+(child?0:.086*(up(15.35,.24)-up(15.59,.32)));
   const tray=up(9.12,.45)*(1-take),nibble=up(15.34,.86)-up(16.31,.61),meet=up(13.55,.95)-up(15.15,.69);
   if(child){ lean(P,1,.043,.245,.103,eat); lean(P,1,.035,.174,.118,tray); }
   else { lean(P,-1,-.055,.302,.124,sip); lean(P,-1,-.109,.195,.087,pass); lean(P,-1,-.059,.301,.112,nibble); }
   P.holdHand(side,tea.localToWorld(V(-.484,.294,.081)),meet);
   const hp=tea.worldToLocal(handPos(P,side));
   if(child){
    const mw=globalThis.__life?.()?.walkers.find(x=>x.P.mayor),mp=mw?tea.worldToLocal(handPos(mw.P,-1)):null,k=Math.max(eat,tray);
    const bs=Math.max(0,1-(up(7.21,.33)-up(8.7,.33))-(up(16.17,.28)-up(21.25,.23)));
    cityPend.push(()=>{bite.position.copy(V(.219,.349,.059)).lerp(hp,k);bite.position.y+=.017*k;
     if(mp&&u>=14.67&&u<17.05){bite.position.lerpVectors(hp,mp,take);bite.position.y+=.019}
     bite.scale.setScalar(bs)});
   }else cityPend.push(()=>{cup.position.copy(V(-.231,.328,.013)).lerp(hp,sip);cup.position.y+=.017*sip;cup.rotation.z=.35*sip});
   return true;
  },
  scope:(w,dt)=>{
   const P=w.P;
   if(P.avery){ const mw=globalThis.__life?.()?.walkers.find(x=>x.P.mayor); if(!mw?.vis||mw.vis.gname!==w.vis.gname||mw.vis.phase!=='stay') return 'end'; P.obj.visible=false; P.anim(dt,{walk:false}); return true; }   // 12-17 家長：Avery 跟著進屋（兩人一體），市長上屋頂看望遠鏡時她在屋裡
   clk.scope+=dt;const time=clk.scope;
   if(time>=11.6){ clk.scope=0; return 'end'; }
   const emerge=T.MathUtils.smoothstep(time,0,1.4)*(1-T.MathUtils.smoothstep(time,9.9,11.3));
   const approach=T.MathUtils.smoothstep(time,1.5,2.9)*(1-T.MathUtils.smoothstep(time,8.1,9.8));
   const pos=roofSpot.clone().lerp(scopeSpot,approach);
   const u=.012*Math.sin(time*1.3),look=T.MathUtils.smoothstep(time,3,3.85)*(1-T.MathUtils.smoothstep(time,7.3,8.1));
   cplace(P,scene,pos.x,pos.y-.76*(1-emerge),pos.z,-2.07);
   P.obj.visible=emerge>0;
   P.anim(dt,{walk:approach>0&&approach<1,ph:time*11,face:'smile'});
   if(P.bowBody)P.bowBody.rotation.x=(-.114+u)*look;
   if(look)for(const s of [-1,1])P.holdHand(s,scene.localToWorld(V(1.374+s*.036,3.46+u,-1.83-s*.063)),look);
   return true;
  },
 };
 yard.teaMugs=()=>[cup,cup2]; yard.teaSet=()=>teaSet&&{...teaSet,mugs:[cup,cup2],cookie:bite,tea};
 yard.advance=(t,dt)=>{
   /* 12-19 23:37 家長：鞦韆要等兩個人都坐好了才開始盪；要下來之前先慢慢停住，兩人才下來（visit.js 的 swingStop）。有人要來坐、正在爬上去或下來時，鞦韆不動 */
   const riders=(globalThis.__life?.()?.walkers||[]).filter(({vis})=>vis&&vis.g===root.parent&&vis.G.gardenAction==='swing'&&vis.phase!=='out');
   const seated=riders.length>0&&riders.every(w=>w.vis.phase==='stay'&&!w.vis.standing&&!w.vis.swingStop&&w.vis.swingLocal);   // swingLocal：人已經黏在鞦韆上（visit.js）
   swingWeight=T.MathUtils.damp(swingWeight,seated?1:0,2.2,dt); yard.swingIdle=T.MathUtils.damp(yard.swingIdle??1,riders.length?0:1,3,dt);
   const amp=.04*yard.swingIdle+.21*swingWeight; hanger.userData.amp=amp;
   hanger.rotation.x=amp*Math.sin(t*2.45);
   const H=hanger; H.updateMatrixWorld(true); for(const w of riders){ const v=w.vis; if(!v.swingLocal||v.standing) continue; w.P.obj.position.copy(H.localToWorld(v.swingLocal.clone())); w.P.obj.quaternion.copy(H.getWorldQuaternion(new T.Quaternion()).multiply(v.swingQ)); }   // 鞦韆轉完馬上把坐著的人一起擺好（不晚一格）
 };
}
/* 12-17 家長：新春場景的「元宵拿湯匙吃湯圓」「舞獅看拜年」搬進城裡（演出、數字照上面 eatSoup、舞獅段落原樣）。
   人是城裡的市長、Avery 自己走到位置（路線檔 yardTea／yardLion），這裡只負責手、碗、湯匙、獅子、鼓棒、身體。
   手要在人物動作更新「之後」才擺（life.js 結尾呼叫 __wcAfterWalkers），不然會被動作系統蓋回去；
   碗、獅子這些道具則放到下一格的 tick 之後才套用（cityPend），不然會被上面 tick 裡的「回到原位」蓋掉。 */
if(map&&((yuan&&lv>=4)||(festive&&lv>=3))){
 const mnt=[0,0];let yt=0,lt=0;
 globalThis.__wcAfterWalkers=dt=>{
  if(!scene.parent||!root.parent)return;
  const wk=globalThis.__life?.()?.walkers;if(!wk)return;
  const who=[wk.find(w=>w.P.mayor),wk.find(w=>w.P.avery)];
  const act=who.map(w=>w&&w.vis?.phase==='stay'&&w.vis.g===root.parent&&!w.vis.standing?w.vis.G.gardenAction:null);
  tea.updateWorldMatrix(true,false);scene.updateWorldMatrix(true,false);
  /* ---- 元宵吃湯圓 ---- */
  if(yuan&&lv>=4){
   const on=who.map((w,i)=>act[i]==='tea'&&(w.P.sitK||0)>.9);
   if(on.some(Boolean))yt+=dt;else yt=0;
   for(const i of [0,1]){
    mnt[i]=T.MathUtils.damp(mnt[i],on[i]?1:0,on[i]?2.5:6,dt);
    const mount=mnt[i];if(mount<.004||!who[i])continue;
    const p=who[i].P,t=yt-1.2,side=i?1:-1,h=i?.8:1;
    const phase=((t+(i?2.1:0))%5.8+5.8)%5.8,step=(x,d)=>T.MathUtils.smoothstep(phase,x,d);
    const dip=step(.36,1.18)-step(1.36,2.09),lift=step(1.69,2.92)-step(3.43,4.68);
    const {bowl,spoon,ball,toast}=sets[i];
    if(p.bowBody)p.bowBody.rotation.x+=.025+.052*dip+.036*lift;
    const local=(x,y,z)=>tea.worldToLocal(p.obj.localToWorld(V(x*h,y*h,z*h)));
    const c=local(.041,.248+.017*lift,.151);
    const bowlPos=V(side*.208,.329,.016).lerp(c,mount);
    p.holdHand(1,tea.localToWorld(local(.071,.235+.017*lift,.147)),mount);
    const tip=local(-.018+.045*dip+.018*lift,.343-.034*dip+.07*lift,.172-.018*dip-.005*lift);
    const grip=tip.clone().add(local(-.081,-.015+.047*dip,.012).sub(local(0,0,0)));
    p.holdHand(-1,tea.localToWorld(grip),mount);
    const actual=tea.worldToLocal(handPos(p,-1));
    const spoonPos=bowlPos.clone().add(V(0,.066,0)).lerp(tip,mount);
    const vv=actual.sub(tip),tpos=vv.clone().multiplyScalar(.56),tsy=vv.length()/(.08*h)*1.12,tq=new T.Quaternion().setFromUnitVectors(V(0,1,0),vv.clone().normalize());
    const bs=mount*(step(1.19,1.52)-step(3,3.34));
    cityPend.push(()=>{bowl.position.copy(bowlPos);spoon.position.copy(spoonPos);toast.position.copy(tpos);toast.scale.y=tsy;toast.quaternion.copy(tq);ball.scale.setScalar(bs)});
   }
  }
  /* ---- 舞獅看拜年（市長打鼓、Avery 拍手看） ---- */
  if(festive&&lv>=3&&lion){
   const both=act[0]==='lion'&&act[1]==='lion';
   if(both)lt+=dt;else lt=0;
   const a=lt-.6,sm=(x,d)=>T.MathUtils.smoothstep(a,x,x+d);
   const show=both&&a<8.9,k=show?sm(0,.38)*(1-sm(7.1,.5)):0,jump=show?Math.max(0,1-((a-3.86)/.32)**2):0;
   if(show){
    const pl=who[0].P,gl=who[1].P;
    const reach=sm(-.22,.38)*(1-sm(7.56,.52));
    const sp=[];
    for(let i=0;i<2;i++){const side=i*2-1,beat=(1+Math.sin(a*8+i*Math.PI))*.5,rest=V(drum.position.x,.378,drum.position.z+side*.043),lift=beat*k;
     if(reach>0)pl.holdHand(-side,scene.localToWorld(V(drum.position.x-.15,.381+lift*.049,drum.position.z+.01+side*.067)),reach);
     const palm=reach?scene.worldToLocal(handPos(pl,-side)):rest;
     const start=rest.clone().add(V(-.065,0,0)).lerp(palm,reach);start.y=Math.max(.379,start.y);
     const dy=T.MathUtils.clamp((.374+.16*lift-start.y)/.155,-.94,.94)*reach,d=V(Math.sqrt(1-dy*dy),dy,0);
     sp.push([sticks[i],start.clone().addScaledVector(d,.0655),new T.Quaternion().setFromUnitVectors(V(0,1,0),d)]);}
    const clap=sm(-.53,.51)*(1-sm(8.18,.58));
    for(const side of [-1,1])gl.holdHand(side,gl.obj.localToWorld(V(side*(.016+.055*(1-Math.cos(a*16))*.5),.223+.018*jump,.103)),clap);
    if(gl.bowBody)gl.bowBody.rotation.x+=-.07*jump;
    gl.obj.position.y+=.091*jump;
    const ly=k*.29*Math.sin(a*3.7),lx=-k*.21*(.5+.5*Math.cos(a*4)),lyy=.064+.113*jump+k*(.05+.049*Math.cos(a*4));
    cityPend.push(()=>{for(const [st,pos,q] of sp){st.position.copy(pos);st.quaternion.copy(q)}lion.rotation.y=ly;lion.rotation.x=lx;lion.position.y=lyy});
   }
  }
 };
}
if(map) root.userData.batchSpring=()=>{
  if(teaSet)for(const g of [teaSet.pot,...teaSet.legs,...teaSet.spoons])mergeDecorations(g);
  mergeDecorations(tea,[cup,...(cup2?[cup2]:[]),bite,box,...(teaSet?[teaSet.pot,...teaSet.cubes,teaSet.tongs,...teaSet.spoons]:[]),...sets.flatMap(({bowl,spoon,ball,toast})=>[bowl,spoon,ball,toast])]);
  mergeDecorations(swing,[hanger,...sideRails]);
  mergeDecorations(seat,[handles]);
};
return [[0,1.17,.15,-1.1,8,14.2],festive&&lv>=3?[0,1.085,.12,0,.46,5.62]:[0,.626,.24,0,.32,3.76],festive?[-.514+stageX,.374,2.938+stageZ,.072,1.05,3.91]:lv===5?[1.03,3.42,-2.01,-1.54,.66,3.04]:[.1,.55,1.55,1.1,4.65,8.91],[0,0,.16,0,18,.1],[tea.position.x,.416,tea.position.z,...(yuan?[.52,1.6,4.02]:[-1.1,1.85,4.15])],lv===1?[1.96,.51,1.065,3.5,1.08,.97]:[1.48,.62,1.76,-.9,1.46,4.6]]

}
scene.children.slice().forEach(m=>{if(map&&m.isLight)scene.remove(m)})
if(map){
 root.add(scene);scene.traverse(m=>{if(m.isMesh)m.castShadow=false})
 update((t,dt)=>{
 night=(globalThis.__wcNight||0)>.4
 tick(t,dt);anims.forEach(f=>f(t,dt));
 yard?.advance?.(t,dt);
 cityPend.forEach(f=>f());cityPend.length=0
 })
 return Promise.all(waiting)
}
document.querySelector('header').hidden=true;document.querySelector('#plain')?.remove()
document.querySelectorAll('button').forEach(b=>{if(['動線','市長家春聯','Lv.4 日常版'].includes(b.textContent.trim()))b.hidden=true})
if(level<4)btns[4].hidden=true;if(level<3)btns[5].hidden=true
return {document,renderer,ctrl,resize:onresize,step(ms){if(cb)cb(ms)},scene}
}
