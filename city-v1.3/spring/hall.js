import { recessedEntryWall, visitorArchDoor } from '../visit-doors.js?v=foyer1';
import * as THREE from 'three'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const {Vector3,Vector2,BoxGeometry,MathUtils,BufferGeometry,Float32BufferAttribute}=THREE
export default function create({level,yuan,dog,map,root,update}){
const kind='index',window={},location={search:'?lv='+level,hash:''}
let onresize,cb
const requestAnimationFrame=f=>cb=f
const document=globalThis.document.createElement('div')
document.createElement=globalThis.document.createElement.bind(globalThis.document)
document.body=document
document.innerHTML="<img hidden><canvas id=cv></canvas><header><div class=\"switch\"><a href=\"plaza.html\">市民廣場</a><a class=\"sel\" href=\"index.html\">市政廳</a><a href=\"house.html\">市長家</a></div><small>WINSTON CITY　 /　 LV. 5</small><h2>市政廳・桃花迎春</h2><nav></nav></header><footer><p id=info>正在準備市政廳…</p><button class=on>全景</button><button>桃花</button><button>門廊</button><button>動線</button><button>夜景</button><br><button>小朋友拜年</button><button>郵筒</button><button>Avery 拜年</button><button>居民拜年</button><br><button hidden>市長家春聯</button><button>金桔樹</button><a id=\"plain\" href=\"normal.html\">Lv.4 日常版</a></footer>"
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
function lowPetals(x,y,z,r,c,phase=0,tilt=.87){
 const g=new THREE.Group();ROOT.add(g);g.position.set(x,y,z);g.rotation.x=tilt
 for(let i=0;i<5;i++){let a=phase+i*Math.PI*.4;const m=sphere(r,c,.88*r*Math.sin(a),0,.88*r*Math.cos(a),{},g);m.scale.set(.71,.43,1);m.rotation.y=a}
 sphere(r*.49,'#ffbc4e',0,r*.34,0,{},g)
}
function flowerBed(x,z,w,d){ rbox(w,.12,d,'#d8cfbf',x,0,z,.03); rbox(w-.08,.06,d-.08,'#7a5a3a',x,.12,z,.02);
  const cols=['#ff91a3','#ffe9c7','#c7a2ea','#fff6ed'];
  for(let i=0;i<4;i++)for(let j=0;j<2;j++)lowPetals(x+(i-1.5)*.124,.203,z+(j-.5)*.146,.031,cols[(i+j)%4],i*.56+j); }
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
function stoneHall(cx,cz,w,d,h,{floors=1,skip=0,sideWins=true,gold=false,entry=null}={}){
  const stone=texMat('cream',creamStone,Math.max(1,Math.round(w*1.4)),Math.max(1,Math.round(h*1.4)));
  rbox(w+.2,.2,d+.2,'#d9d0bf',cx,0,cz,.04);
  recessedEntryWall(rbox,cx,.2,cz,w,h,d,stone,entry);
  rbox(w+.16,.14,d+.16,STONE_TRIM,cx,.2+h,cz,.04);
  let top=.34+h;
  /* 12-07 家長：收邊原則（建築風格文件「二之一」）：簷口下面加一層往外凸的線腳＋一排齒飾，牆腳台基上加一條腰線 */
  rbox(w+.08,.05,d+.08,STONE_TRIM,cx,.2+h-.05,cz,.015);
  { const dm=mat(STONE_TRIM), nF=Math.max(4,Math.round(w/.13)), nS=Math.max(3,Math.round(d/.13));
    for(let i=0;i<nF;i++){ const x=cx-w/2+.06+i*(w-.12)/(nF-1); rbox(.05,.05,.04,dm,x,.2+h-.1,cz+d/2+.02,.006); rbox(.05,.05,.04,dm,x,.2+h-.1,cz-d/2-.02,.006); }
    for(let j=0;j<nS;j++){ const z=cz-d/2+.06+j*(d-.12)/(nS-1); for(const sx of [-1,1]) rbox(.04,.05,.05,dm,cx+sx*(w/2+.02),.2+h-.1,z,.006); } }
  if(entry){
    const opening=entry.width+.48, flank=(w+.04-opening)/2;
    for(const side of [-1,1]){
      rbox(flank,.05,d+.04,'#e7dcc7',cx+side*(opening+flank)/2,.2,cz,.012);
    }
  }else rbox(w+.04,.05,d+.04,'#e7dcc7',cx,.2,cz,.015);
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
  const top=stoneHall(0,-.45,2.2,1.4,1.15,{skip:.55,entry:{width:.4,height:.72}});
  portico(1.2,.25,4,.95,{depth:.5});
  visitorArchDoor(ROOT,rbox,mat,sphere,GOLDM,{y:.2,z:.255,width:.4,height:.72,color:'#3f8f86',frame:STONE_TRIM});
  civicDome(0,-.45,top,.42,{drumH:.25,top:'finial'});
  flag(-1.35,1.25,2.0,'city');
  lamp(.75,1.35);
  tree(-1.8,-1.7,.85); tree(1.8,-1.75,.85,'#6fc463'); tree(1.75,.55,.7,'#5aaf50');
  bush(-1.6,.45,.8); bush(1.2,1.6,.8,'#ffd166');
  if (!addHallChristmasTree(ROOT, 1)) bush(-.9,1.75,.75);
}
function H2(){
  plaza('#f3ede1','#e8dfcf',10,3,-1.7,1.15);
  const top=stoneHall(0,-.5,2.7,1.5,1.35,{skip:.75,entry:{width:.44,height:.8}});
  portico(1.7,.25,4,1.12,{depth:.58});
  visitorArchDoor(ROOT,rbox,mat,sphere,GOLDM,{y:.2,z:.255,width:.44,height:.8,color:'#3f8f86',frame:STONE_TRIM});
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
  const top=stoneHall(0,-.55,3.0,1.6,1.4,{skip:1.0,entry:{width:.48,height:.85}});
  for(const s of [-1,1]){ stoneHall(s*1.8,-.45,.7,1.3,1.05,{sideWins:false,skip:9}); archWin(.22,.42,null,s*1.8,.5,.205,0,STONE_TRIM); }
  portico(2.1,.25,5,1.2,{depth:.62});
  visitorArchDoor(ROOT,rbox,mat,sphere,GOLDM,{y:.2,z:.255,width:.48,height:.85,color:'#3f8f86',frame:STONE_TRIM});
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
  const top=stoneHall(0,-.6,3.0,1.6,2.0,{floors:2,skip:1.05,gold:true,entry:{width:.5,height:.95}});
  for(const s of [-1,1]){ stoneHall(s*1.8,-.5,.7,1.4,1.6,{floors:2,sideWins:false,skip:9,gold:true}); for(const wy of [.45,1.25]) archWin(.22,.36,null,s*1.8,wy,.205,0,STONE_TRIM); }
  portico(2.2,.2,6,1.75,{depth:.64,gold:true});
  visitorArchDoor(ROOT,rbox,mat,sphere,GOLDM,{y:.2,z:.205,width:.5,height:.95,color:'#3f8f86',frame:STONE_TRIM});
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
  for(const dx of [-.28,.28]){
    const X=x+dx,Z=z-d/2+.18;bush(X,Z,.6,null)
    for(const [u,v] of [[-.086,.061],[.062,.09],[.039,-.059]])lowPetals(X+u,.192,Z+v,.018,'#ffe08b',u*10,v>0?.92:.38)
  }
  for(let i=0;i<6;i++)lowPetals(x+(i-2.5)*(w-.286)/5,.141,z+d/2-.143,.033,['#ff8fa3','#c89ae9','#fff6ee'][i%3],i*.67);
}
function H5(){
  // 地基加大到 5.2（其他等級 4.4），前面放得下雙層噴水池和草皮
  plaza('#f7f3ea','#ebe4d6',14,4,-2.38,1.0);
  const top=stoneHall(0,-.9,3.1,1.7,2.2,{floors:2,skip:1.1,gold:true,entry:{width:.56,height:1.05}});
  for(const s of [-1,1]){ const wt=stoneHall(s*1.8,-.8,.72,1.45,1.8,{floors:2,sideWins:false,skip:9,gold:true}); for(const wy of [.5,1.4]) archWin(.22,.4,null,s*1.8,wy,-.07,0,STONE_TRIM); flag(s*1.8,-.8,.9,'city',wt); }
  portico(2.3,-.05,6,1.95,{depth:.66,gold:true});
  visitorArchDoor(ROOT,rbox,mat,sphere,GOLDM,{y:.2,z:-.045,width:.56,height:1.05,color:'#c99a3a',frame:STONE_TRIM});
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

;const visits=(()=>{const hallChristmasActive=()=>false;/* buildings.js H1–H5. The three treads are .08, .16, .22 high.
   The west benches at Lv2/3/5 use the existing life.js COURT.hall seats and approach. */


function benchVisit(x,z,yaw){
  const fx=Math.sin(yaw), fz=Math.cos(yaw);
  const seats=[-.14,.14].map(offset=>[x+Math.cos(yaw)*offset,z-fx*offset]);
  const approach=seats.map(([sx,sz])=>[sx+fx*.45,sz+fz*.45]);
  const lead=[
    [[approach[0][0]*.55,3.35],approach[0]],
    [[(approach[1][0]-.2)/2,(approach[1][1]+3.25)/2],approach[1]],
  ];
  return {who:['市長','Avery'],max:2,door:[-.20,3.42],in:[],out:[],
    stay:seats.map(([sx,sz],i)=>({at:[sx,sz],seat:.21,act:'sit',pair:'hall-west-bench',
      face:[sx+fx,sz+fz],stand:approach[i],go:lead[i],sec:[10,10]}))};
}

function floor({approach,steps,entry,meeting,bench,driver=false}){
  const door=[0,3.42];
  const way=[...approach,...steps,...entry];
  const inside={inside:true,stairs:true,door,in:way,out:way.slice(0,-1).reverse()};
  const [a,b]=meeting;
  // Two facing spots stay usable for a future handshake without occupying the steps.
  const plaza={door,in:[[(a[0]+b[0])/2,a[1]+.32]],out:[[(a[0]+b[0])/2,a[1]+.32]]};
  const groups = {
    visitors:{...inside,who:['大人'],no:['市長','Avery','郵差','公車司機'],max:1,sec:[8,16]},
    mayorOffice:{...inside,who:['市長'],max:1,sec:[30,60]},
    service:{...plaza,who:driver?['郵差','公車司機']:['郵差'],max:1,sec:[6,12],
      stay:[{at:b,act:'stand',face:a}]},
    mayorGreeting:{...plaza,who:['市長'],max:1,sec:[6,12],
      stay:[{at:a,act:'proud',face:b}]},
    vipPlaza:{...plaza,who:['市長','Avery'],max:2,sec:[8,15],
      stay:[{at:a,act:'stand',face:b},{at:b,act:'stand',face:a}]},
    ...(bench?{vipBench:benchVisit(...bench)}:{}),
  };
  if (!bench) return { groups };
  const { vipBench, ...outdoor } = groups;
  return { get groups() { return hallChristmasActive() ? outdoor : groups; } };
}

return {t:'hall',lv:{
  1:floor({approach:[[0,2.38],[0,1.42]],steps:[[0,1.06],[0,.96],[0,.86]],
    entry:[[0,.48],[0,.08]],meeting:[[-.43,2.42],[.43,2.42]]}),
  2:floor({approach:[[0,2.43],[0,1.56]],steps:[[0,1.14],[0,1.04],[0,.94]],
    entry:[[0,.48],[0,.08]],meeting:[[-.43,2.61],[.43,2.61]],bench:[-1.2,1.95,0]}),
  3:floor({approach:[[0,2.78],[0,2.26],[0,1.58]],steps:[[.23,1.18],[.23,1.08],[.23,.98]],
    entry:[[.23,.52],[0,.44],[0,.08]],meeting:[[-.43,2.65],[.43,2.65]],bench:[-1.1,1.75,0],driver:true}),
  4:floor({approach:[[0,2.94],[.67,2.44],[.66,1.55],[.39,1.28]],
    steps:[[0,1.15],[0,1.05],[0,.95]],entry:[[0,.48],[0,.02]],
    meeting:[[-.40,2.55],[.40,2.55]],driver:true}),
  5:floor({approach:[[0,3.03],[.98,2.72],[1.01,1.60],[.60,1.08]],
    steps:[[0,.92],[0,.82],[0,.72]],entry:[[0,.36],[0,-.23]],
    meeting:[[-.43,2.76],[.43,2.76]],bench:[-1.55,2.2,.35],driver:true}),
}};})();const {BoxGeometry}=THREE;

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
const [tx,ty,tz,sc,ex,ey,ez,wx,wz,wh,kx,kz,ks]=[
[-1.55,0,2.02,.64,.36,1.17,.77,.30,.305,.66,1.02,.75,.68],
[-2.02,0,.52,.69,.57,1.34,.85,.34,.305,.74,1.21,.75,.76],
[-2.41,0,.77,.73,.70,1.42,.89,.36,.305,.79,1.49,.73,.77],
[-1.34,0,2.43,.74,.77,1.97,.86,.39,.255,.9,2.14,.72,.92],
[-1.82,.052,1.54,1,.81,2.17,.64,.41,.005,1,2.56,.48,1]
][lv-1]
document.querySelector('small').textContent='WINSTON CITY　 /　 LV. '+lv
const levelNav=document.querySelector('nav')
for(let n=1;n<=5;n++){let a=document.createElement('a');a.href='?lv='+n;a.textContent='Lv.'+n;a.className=n===lv?'chosen':'';levelNav.append(a)}
setRoot(scene);[H1,H2,H3,H4,H5][lv-1]()
cyl(3.55,3.58,.14,'#90bd7d',0,-.14,0,6).rotation.y=Math.PI/6
cyl(3.58,3.48,.24,'#ceaa80',0,-.38,0,6).rotation.y=Math.PI/6
const sun=new T.DirectionalLight(0xffefd6,2),sky=new T.HemisphereLight(0xfffaff,0xffe2cc,1.8);sun.position.set(-4,8,5);if(!map)scene.add(sky,sun)
renderer.shadowMap.enabled=true;sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-5,right:5,top:5,bottom:-5});sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.007;renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true
const peach=new T.Group();scene.add(peach);peach.position.set(tx,ty,tz);peach.scale.setScalar(sc);setRoot(peach)
let seed=85;const rnd=()=> (seed=seed*16807%2147483647)/2147483647,V=(...a)=>new Vector3(...a),gold='#e9b455',red='#cf4936',wood='#734634'
function rod(a,b,r,s,c=wood){let m=cyl(s,r,a.distanceTo(b),c,0,0,0,8);m.position.lerpVectors(a,b,.5);m.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());return m}
cyl(.36,.29,.23,'#fff0d5',0,0,0,16);cyl(.375,.375,.025,gold,0,.2,0,16);cyl(.35,.35,.04,'#95ad61',0,.23,0)
let base=V(0,.22,0),bend=V(-.1,.72,.02),fork=V(.04,1.1,.01)
rod(base,bend,.126,.088);rod(bend,fork,.095,.067)
let petals=[],lights=new T.MeshStandardMaterial({color:0xffda85,emissive:0xffb64c,emissiveIntensity:.2})
for(let i=0;i<11;i++){
let a=i*2.4,r=i<8?.52+rnd()*.25:.25,h=1.45+i*.082+rnd()*.14,b=V(Math.cos(a)*r,h,Math.sin(a)*r*.46+.19),mid=V(b.x*.6,h-.39,b.z*.55)
rod(i<3?bend:fork,mid,.054,.032);rod(mid,b,.034,.014)
for(let j=0;j<5;j++){
let end=b.clone().add(V(rnd()*.52-.26,rnd()*.31-.1,rnd()*.30-.15));rod(b,end,.017,.006)
for(let k=0;k<6;k++){
let pt=end.clone().add(V(rnd()*.25-.125,rnd()*.22-.11,rnd()*.25-.125)),size=.045+rnd()*.053,col=['#fc9cad','#ffcfce','#f57694','#ffa6b7','#ffe3d7'][Math.floor(rnd()*5)]
let q=new T.Quaternion().setFromEuler(new T.Euler(-rnd()*1.7,rnd()*4-2,rnd()*6))
for(let n=0;n<5;n++){let t=n*1.2566,p=V(Math.cos(t),Math.sin(t),0).multiplyScalar(size*.55).applyQuaternion(q).add(pt);petals.push([p,size,col,q])}
petals.push([pt,size*.42,gold,q])
}}
sphere(.034,lights,...b)
if(i<8){let y=b.y-.37;rod(b,V(b.x,y,b.z),.006,.006,red);rbox(.126,.19,.035,i%3?red:'#edb972',b.x,y-.18,b.z,.012);sphere(.032,gold,b.x,y-.08,b.z+.019).scale.z=.26;rod(V(b.x,y-.18,b.z),V(b.x,y-.255,b.z),.012,.008,gold)}
}
let blooms=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshStandardMaterial({roughness:.86}),petals.length)
petals.forEach(([p,s,c,q],i)=>{blooms.setMatrixAt(i,new T.Matrix4().compose(p,q,V(s*.57,s*.55,s*.34)));blooms.setColorAt(i,new T.Color(c))});peach.add(blooms)
setRoot(scene)
let paper=new T.MeshStandardMaterial({color:0xd94c36,emissive:0xff521e,emissiveIntensity:.12}),lamps=[]
const milk=new T.MeshStandardMaterial({color:'#ffe1ae',emissive:0xffab54,emissiveIntensity:.1})
function lantern(x,y,z,s,c){
let obj=new T.Group();scene.add(obj);obj.position.set(x,y,z);obj.scale.setScalar(s);setRoot(obj)
sphere(.158,c,0,0,0).scale.y=1.12
for(let h of [-.17,.15])cyl(.083,.083,.029,gold,0,h,0)
for(let i=0;i<6;i++){let ring=add(new T.Mesh(new T.TorusGeometry(.159,.003,4,24),mat('#f69950')));ring.scale.y=1.12;ring.rotation.y=i*Math.PI/6;ring.position.set(0,0,0)}
sphere(.028,gold,0,-.2,0);cyl(.018,.032,.12,red,0,-.34,0);setRoot(scene)
}
let L=[.51,.66,.73,.87,1][lv-1]
let samplePot;for(let side of [-1,1]){
let x=side*ex
cyl(.009,.009,.16*L,gold,x,ey-.16*L,ez);lantern(x,ey-.32*L,ez,L,paper)
let l=new T.PointLight(0xffb877,0,1.85);l.position.set(x,ey-.38*L,ez+.24);lamps.push(l);scene.add(l)
let scroll=document.createElement('canvas');scroll.width=128;scroll.height=960;let ctx=scroll.getContext('2d')
ctx.fillStyle='#ad3429';ctx.fillRect(0,0,128,960);ctx.strokeStyle='#e7ac57';ctx.lineWidth=5;ctx.strokeRect(7,8,114,944)
ctx.fillStyle='#ffdf95';ctx.textAlign='center';ctx.font='bold 98px "Noto Serif CJK TC",serif'
Array.from(side===1?'星河映照千家暖':'春色點亮一座城').forEach((char,i)=>ctx.fillText(char,64,126+i*120))
let map=new T.CanvasTexture(scroll);map.colorSpace=T.SRGBColorSpace
let panel=add(new T.Mesh(new T.PlaneGeometry(wh*.135,wh),new T.MeshBasicMaterial({map})));panel.position.set(wx*side,.26+wh/2,wz)
let pot=new T.Group();pot.position.set(side*kx,0,kz);scene.add(pot);setRoot(pot);pot.scale.setScalar(ks)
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
if(side===1)samplePot=pot
setRoot(scene)
}
let last,n=lv<=2?4:6
for(let i=0;i<=n*2;i++){let f=i/(2*n),q=V((2*f-1)*(ex+.13),ey+.137-.084*Math.sin(Math.PI*f),ez+.055)
if(last)rod(last,q,.006,.006,gold);last=q
if(i%2)lantern(q.x,q.y-.058*L,q.z,.31*L,i%4===1?milk:paper)}
setRoot(peach)
let prev
for(let j=0;j<=48;j++){let a=j*.31,h=1.28+.019*j+.075*Math.sin(a*3),r=.49+.11*Math.sin(j/48*Math.PI),p=V(Math.cos(a)*r,h,.13+Math.sin(a)*r*.57)
if(prev)rod(prev,p,.005,.005,'#bc8c43');prev=p
if(j%2===0)sphere(.026,lights,...p)}
setRoot(scene)
const wash=new T.PointLight(0xffd79b,0,4.5);wash.position.set(0,1.75,2.12);scene.add(wash)
const pink=new T.PointLight(0xffcaad,0,2.8);pink.position.set(tx,1.3*sc,tz+.82);scene.add(pink)
const routes=new T.Group();scene.add(routes);routes.visible=false
const [mx,mz]=[[1.23,2.25],[1.62,2.38],[1.52,2.39],[1.33,2.46],[1.51,2.72]][lv-1]
let mailD=99,mind=99,potDist=99
function path(list,c){
let m=new T.MeshBasicMaterial({color:c,depthTest:false})
list.forEach(([x,z],i)=>{let p=V(x,.18,z),o=new T.Mesh(new T.SphereGeometry(.057,8,6),m);o.position.copy(p);o.renderOrder=20;routes.add(o)
if(i){let [u,v]=list[i-1],a=V(u,.18,v),l=new T.Mesh(new T.TubeGeometry(new T.LineCurve3(a,p),1,.024,6),m);routes.add(l);l.renderOrder=19;for(let k=0;k<=100;k++){let b=a.clone().lerp(p,k/100);mailD=Math.min(mailD,Math.hypot(b.x-mx,b.z-mz));mind=Math.min(mind,Math.hypot(b.x-tx,b.z-tz));potDist=Math.min(potDist,Math.hypot(Math.abs(b.x)-kx,b.z-kz))}}})}
let g=visits.lv[lv].groups
path([g.visitors.door,...g.visitors.in],0x049ba9)
if(g.vipBench)for(let s of g.vipBench.stay)path([g.vipBench.door,...s.go,s.stand,s.at],0x7844bd)
for(let s of g.vipPlaza.stay)path([g.vipPlaza.door,...g.vipPlaza.in,s.at],0x7844bd)
if(lv===2||lv===3)path([[-.6,2.6],[.6,2.6],[1.2,2.8]],0x7844bd);if(lv===5)path([...Array.from({length:21},(_,k)=>[Math.cos(Math.PI-k*Math.PI*.04),1.82+.9*Math.sin(Math.PI-k*Math.PI*.04)]),[1.05,2.75]],0x7844bd)
console.log('clearances',lv,mind-.375*sc,potDist-.2*ks)
const hanging=[]
if(lv===3)for(let side of [-1,1]){
let x=side*1.95
rod(V(x,1.70,2.05),V(x,1.70,2.31),.016,.016,gold)
let group=new T.Group();scene.add(group);group.position.set(x,1.70,2.31);hanging.push(group)
lantern(0,-.18,0,.66,paper);group.add(scene.children.at(-1));setRoot(group)
rod(V(0,0,0),V(0,-.76,0),.006,.006,red)
for(let j=0;j<5;j++)sphere(.037,gold,.051*Math.cos(j*1.257),-.50+.051*Math.sin(j*1.257),0).scale.z=.56
for(let h of [-.04,-.42,-.61,-.69])sphere(.024,gold,0,h,0)
sphere(.027,red,0,-.5,.016);cyl(.021,.041,.15,red,0,-.86,0);setRoot(scene)}
console.log("post",mailD-.183)
const post=new T.Group();post.position.set(mx,0,mz);post.rotation.y=-.34;scene.add(post);setRoot(post)
let brick='#b34837',forest='#214c45',brass='#d8aa60'
cyl(.163,.183,.052,forest,0,0,0);cyl(.126,.158,.06,forest,0,.05,0)
cyl(.129,.128,.422,brick,0,.11,0)
for(let y of [.11,.136,.391,.509])cyl(.132,.132,.009,brass,0,y,0)
cyl(.168,.168,.026,brass,0,.533,0)
sphere(.172,brick,0,.56,0).scale.y=.5;sphere(.031,brass,0,.658,0)
rbox(.219,.077,.044,brass,0,.412,.119,.012);rbox(.196,.054,.014,'#3b2723',0,.423,.142,.006)
const flap=new T.Group();post.add(flap);flap.position.set(0,.478,.15)
rbox(.197,.044,.008,brick,0,-.043,0,.004,flap)
sphere(.054,brass,0,.324,.13).scale.z=.48
let halo=add(new T.Mesh(new T.TorusGeometry(.077,.006,6,30),mat(gold)));halo.position.set(0,.324,.157);halo.scale.y=.34;halo.rotation.z=.31
function printFace(parent,w,h,x,y,z,paint){
let el=document.createElement('canvas');el.width=768;el.height=Math.round(768*h/w);let c=el.getContext('2d');paint(c,el.width,el.height)
let map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace
let f=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,side:T.DoubleSide}));parent.add(f);f.position.set(x,y,z);return f}
printFace(post,.125,.046,0,.219,.132,(c,w,h)=>{c.fillStyle='#ffedc9';c.fillRect(0,0,w,h);c.fillStyle='#44352b';c.font='bold 104px serif';c.textAlign='center';c.fillText('收信時間',384,116);c.fillText('09:00   16:00',384,242)})
for(let y of [.20,.34])cyl(.009,.009,.043,brass,-.097,y,.087,10)
sphere(.012,forest,0,.17,.129)
rod(V(.118,.284,.06),V(.194,.508,.035),.008,.004,wood)
for(let j=0;j<3;j++){let x=.147+j*.023,y=.38+.062*j;for(let i=0;i<5;i++)sphere(.017,'#ffb8ba',x+.021*Math.cos(i*1.257),y+.021*Math.sin(i*1.257),.063);sphere(.01,gold,x,y,.073)}
rod(V(.179,.442,.059),V(.203,.336,.059),.004,.004,red);sphere(.029,gold,.203,.328,.059)
setRoot(scene)
const [bless,reading,ink]=[[["平安健康，", "天天開心！"], ["喜氣洋洋，", "好運來！"], ["新春如意，", "笑口常開！"], ["願你的夢想", "如星星閃耀！"], ["木星市祝你", "新年快樂！"]], {"木": "ㄇㄨˋ", "星": "ㄒㄧㄥ", "市": "ㄕˋ", "新": "ㄒㄧㄣ", "春": "ㄔㄨㄣ", "賀": "ㄏㄜˋ", "卡": "ㄎㄚˇ", "平": "ㄆㄧㄥˊ", "安": "ㄢ", "健": "ㄐㄧㄢˋ", "康": "ㄎㄤ", "天": "ㄊㄧㄢ", "開": "ㄎㄞ", "心": "ㄒㄧㄣ", "喜": "ㄒㄧˇ", "氣": "ㄑㄧˋ", "洋": "ㄧㄤˊ", "好": "ㄏㄠˇ", "運": "ㄩㄣˋ", "來": "ㄌㄞˊ", "如": "ㄖㄨˊ", "意": "ㄧˋ", "笑": "ㄒㄧㄠˋ", "口": "ㄎㄡˇ", "常": "ㄔㄤˊ", "願": "ㄩㄢˋ", "你": "ㄋㄧˇ", "的": "˙ㄉㄜ", "夢": "ㄇㄥˋ", "想": "ㄒㄧㄤˇ", "閃": "ㄕㄢˇ", "耀": "ㄧㄠˋ", "祝": "ㄓㄨˋ", "年": "ㄋㄧㄢˊ", "快": "ㄎㄨㄞˋ", "樂": "ㄌㄜˋ"}, {"ˇ": "M584 819 301 398 16 820H167L300 604L426 819Z", "ˊ": "M503 777 194 452 97 555 437 853Z", "ˋ": "M511 524 435 447 98 747 197 842Z", "˙": "M252 280C193 281 149 328 149 381C149 437 188 487 251 487C314 487 351 438 351 381C351 327 314 281 252 280Z", "ㄆ": "M238 374C300 326 369 270 437 212C334 133 210 76 76 43C101 17 130 -33 144 -66C288 -23 421 40 532 129C612 58 683 -12 728 -67L834 24C784 80 709 147 627 216C715 310 784 426 828 568L741 610L720 604H330C354 662 378 733 389 796L260 824C250 742 221 657 212 635C202 611 188 595 174 590C188 558 209 502 216 475C226 484 271 490 315 490H662C629 417 584 352 530 295C461 350 392 403 332 448Z", "ㄇ": "M129 754V-37H256V632H746V-37H879V754Z", "ㄉ": "M196 462C205 472 251 477 299 477H421C379 251 273 112 65 39C90 16 133 -34 148 -60C373 36 493 202 548 477H737C718 228 694 113 663 85C650 72 637 69 617 69C590 69 532 70 470 75C493 42 510 -11 512 -46C571 -48 631 -49 666 -44C710 -39 739 -29 769 6C814 55 839 192 863 536C865 551 867 590 867 590H302C329 651 357 726 371 793L239 827C229 740 201 651 191 627C181 601 167 584 153 579C167 547 188 488 196 462Z", "ㄊ": "M73 606V488H359C311 356 263 249 240 209C201 135 177 93 144 82C162 47 187 -17 194 -42C242 -20 306 -13 735 43C761 1 783 -38 799 -71L913 -5C863 86 765 227 681 336L573 284C602 244 634 198 665 152L328 113C386 224 445 352 497 488H925V606H541C563 670 584 736 603 802L466 836C448 759 425 681 401 606Z", "ㄋ": "M388 361C397 371 439 376 479 376H757C728 204 693 109 655 81C639 69 622 68 598 68C564 68 482 69 408 76C432 42 449 -9 452 -44C522 -48 592 -49 632 -45C686 -42 720 -32 754 1C811 52 852 174 891 437C895 454 897 491 897 491H533C597 557 663 638 720 721L641 779L612 768H145V653H529C484 591 439 540 421 522C394 494 363 470 340 464C356 437 380 385 388 361Z", "ㄌ": "M484 826C477 740 468 661 454 589H281C302 649 323 723 333 789L213 822C205 735 177 643 168 619C158 593 146 576 132 571C145 541 164 487 172 462C181 471 230 477 281 477H428C370 271 263 130 62 45C87 20 129 -34 143 -60C368 51 488 224 553 477H748C728 229 702 115 670 86C656 72 644 70 624 70C597 70 539 71 479 76C502 42 517 -10 520 -46C579 -49 638 -49 673 -44C716 -39 745 -29 775 6C822 56 849 193 876 535C878 551 880 589 880 589H577C590 659 600 735 607 816Z", "ㄎ": "M250 348C260 358 302 363 343 363H673C652 194 625 103 591 77C576 66 558 65 533 65C497 65 409 66 326 73C351 40 369 -10 372 -44C448 -48 524 -49 568 -46C624 -42 659 -32 694 1C744 49 775 165 805 424C807 439 809 476 809 476H376C414 527 452 586 483 644H922V763H82V644H336C308 584 276 533 263 516C244 490 227 474 208 468C222 435 244 374 250 348Z", "ㄏ": "M161 729V453C161 313 151 125 34 -2C63 -16 116 -51 138 -72C262 68 283 293 283 453V614H906V729Z", "ㄐ": "M229 104C267 128 320 149 651 236V-58H774V815H651V348L348 277V779H230V304C230 262 197 233 173 220C194 191 220 136 229 104Z", "ㄑ": "M597 823C521 714 365 539 230 404C397 243 557 59 634 -64L760 8C681 118 532 276 391 405C504 519 635 642 724 768Z", "ㄒ": "M86 750V632H435V-48H566V632H915V750Z", "ㄓ": "M150 716V248H437V99H63V-19H935V99H558V248H862V716H734V365H558V809H437V365H271V716Z", "ㄔ": "M598 848C508 740 321 624 145 562C167 537 201 490 218 462C404 535 594 659 717 793ZM763 708C616 520 361 363 108 277C130 250 167 193 182 165C282 205 385 256 482 316V-57H606V399C708 473 800 557 874 648Z", "ㄕ": "M183 481V368C183 268 166 101 23 -5C53 -21 101 -59 123 -81C284 40 308 240 308 364H882V770H145V654H760V481Z", "ㄖ": "M354 504C417 413 494 287 530 209L639 270C599 346 523 464 457 555ZM172 774V772H143V194C143 146 110 103 87 85C107 61 147 3 162 -27C208 -12 273 -16 728 3V-52H862V774ZM270 106V653H728V120Z", "ㄚ": "M791 807C717 714 609 609 511 529C424 613 302 719 199 803L108 722C218 627 353 499 439 407V-30H567V419C674 503 799 619 899 729Z", "ㄜ": "M884 155 794 239C718 154 615 105 456 105C319 105 246 156 246 231C246 318 363 365 584 332V559H905V675H584V801H458V675H93V559H458V442C267 448 127 367 127 221C127 82 267 -14 470 -14C645 -15 789 35 884 155Z", "ㄞ": "M96 779V661H479C470 578 457 503 437 437H258C281 490 303 552 315 610L199 640C186 560 153 479 144 457C133 434 119 418 106 414C118 384 137 333 144 309C153 319 202 324 253 324H394C332 194 232 105 74 47C100 23 142 -28 156 -52C341 29 454 148 523 324H734C714 205 682 74 639 -14L754 -55C818 72 859 244 885 395L891 415L783 453L759 437H560C577 505 590 579 600 661H907V779Z", "ㄠ": "M171 298C200 310 242 320 459 346C377 259 304 193 267 165C202 111 164 83 126 74C143 41 166 -16 174 -40C222 -18 287 -10 763 56C785 9 803 -36 816 -72L934 -13C898 78 826 215 764 323L653 273C673 237 694 197 715 156L378 114C525 239 676 391 806 566L706 645C662 582 614 521 565 464L332 442C420 532 508 640 578 750L471 819C391 671 265 521 224 482C185 443 160 421 130 414C144 381 165 322 171 298Z", "ㄡ": "M241 466C314 409 393 344 468 275C355 173 219 94 77 46C104 21 137 -31 153 -65C304 -7 444 77 563 187C654 98 733 11 782 -61L887 32C833 105 748 192 652 279C753 395 833 534 884 697L796 740L775 734H152V614H716C676 522 621 438 555 364C480 428 403 489 332 542Z", "ㄢ": "M135 759V646H670C651 571 625 481 601 402H313C342 462 371 535 388 600L262 634C247 547 211 457 199 433C187 408 173 390 157 386C172 355 191 299 199 273C208 282 255 288 305 288H745C713 179 663 61 619 -7C648 -22 692 -50 716 -68C786 35 860 198 898 361L810 408L787 402H727C762 514 799 642 822 747L730 764L710 759Z", "ㄣ": "M171 344C181 354 229 359 281 359H755C722 232 668 89 617 6C647 -9 690 -42 713 -61C788 60 862 250 900 434L815 477L794 472H290C338 562 388 674 421 784L288 808C260 685 205 555 186 521C167 485 152 464 131 458C145 426 165 368 171 344Z", "ㄤ": "M407 814V632H79V517H402C384 351 313 168 50 40C72 19 111 -34 123 -60C326 39 430 184 482 330V141C482 14 520 -29 654 -29C677 -29 796 -29 826 -29C868 -29 916 -27 938 -19C934 10 929 64 926 96C902 91 857 88 826 88C794 88 675 88 648 88C613 88 606 101 606 138V422H508C515 454 520 486 523 517H916V632H529V814Z", "ㄥ": "M146 -22C202 -5 284 -11 908 15C904 41 899 98 902 131L275 112C391 287 511 513 600 753L465 792C386 544 247 282 200 216C157 149 130 110 96 100C114 66 139 2 146 -22Z", "ㄧ": "M114 444V313H882V444Z", "ㄨ": "M164 638C257 556 360 460 458 362C354 239 233 137 97 62C124 37 171 -14 189 -42C321 39 441 145 547 270C653 158 747 49 804 -39L911 68C847 159 745 269 631 379C714 495 785 623 843 761L719 800C670 680 610 568 539 467C442 557 342 645 254 721Z", "ㄩ": "M747 776V127L267 114V777H150V189C150 141 120 101 97 82C117 61 153 9 167 -20C213 -5 279 -8 747 11V-55H871V776Z", "你": "M423 402C400 291 358 177 301 106C330 92 381 60 403 41C460 123 511 250 540 378ZM743 376C791 273 834 134 845 45L960 85C945 175 902 309 850 412ZM451 846C417 707 356 569 280 484C308 466 356 426 377 405C411 447 443 500 472 559H588V46C588 33 583 29 571 29C557 29 514 29 472 30C490 -2 508 -56 513 -90C578 -90 626 -86 661 -67C698 -47 707 -13 707 44V559H841C836 515 830 473 825 442L927 423C941 483 959 576 971 658L886 674L867 670H521C539 718 556 769 569 819ZM237 846C186 703 100 560 9 470C29 441 62 375 73 345C96 369 119 396 141 426V-88H255V604C292 671 324 741 350 810Z", "來": "M701 601C682 506 638 416 575 359L560 382V607H938V724H560V849H433V724H68V607H433V375C346 240 190 114 26 51C53 26 92 -22 111 -53C230 3 343 91 433 196V-90H560V202C650 94 764 4 885 -52C905 -18 944 33 974 58C824 114 681 220 591 337C618 322 651 301 668 288C692 312 715 341 735 374C785 332 836 288 865 258L948 340C911 376 842 428 784 472C798 506 809 543 818 580ZM230 601C202 479 141 373 52 309C79 292 125 252 145 231C189 267 227 314 260 368C287 342 313 317 328 298L408 383C386 407 347 440 311 471C325 505 336 541 346 579Z", "健": "M291 370C291 380 307 392 324 402H414C406 332 394 270 377 216C360 249 346 286 335 330L252 303C273 223 300 160 331 110C303 59 267 18 224 -13V628C249 691 271 755 288 818L180 848C146 709 88 570 20 478C38 447 66 377 74 348C90 369 105 391 120 416V-88H224V-21C246 -36 281 -70 297 -89C337 -60 371 -21 401 27C488 -51 600 -71 734 -71H935C941 -42 957 7 972 31C920 30 781 30 740 30C626 30 523 46 446 120C484 214 508 334 521 482L459 495L440 493H406C448 569 491 661 525 754L457 799L425 786H280V685H387C357 608 324 542 311 520C292 489 264 459 244 453C259 433 283 390 291 370ZM544 775V692H653V644H504V557H653V504H544V421H653V373H538V283H653V236H517V143H653V51H751V143H940V236H751V283H914V373H751V421H910V557H971V644H910V775H751V842H653V775ZM751 557H820V504H751ZM751 644V692H820V644Z", "卡": "M409 850V496H46V377H414V-89H542V196C644 153 783 91 851 54L919 162C840 200 683 261 584 298L542 236V377H957V496H536V616H861V731H536V850Z", "口": "M106 752V-70H231V12H765V-68H896V752ZM231 135V630H765V135Z", "喜": "M301 473H702V422H301ZM167 159V-90H285V-63H720V-89H843V159ZM285 18V79H720V18ZM435 851V790H75V705H435V664H143V581H867V664H558V705H927V790H558V851ZM187 547V349H292L247 338C256 323 264 304 271 286H40V195H959V286H726C739 304 753 325 767 348L760 349H823V547ZM396 286C390 305 379 329 367 349H628C621 329 611 306 602 286Z", "夢": "M656 562H763V496H656ZM449 562H556V496H449ZM246 562H349V496H246ZM140 639V418H875V639ZM52 796V695H323V659H442V850H323V796ZM557 850V659H676V696H947V796H676V850ZM59 384V205H171V293H390C344 253 267 218 157 195C180 177 213 137 227 110C251 117 274 125 295 133C326 114 360 88 387 63C295 38 192 23 87 15C105 -11 127 -58 136 -87C415 -56 681 22 803 213L726 258L705 253H493L516 277L442 293H825V205H943V384ZM493 99C468 122 432 150 396 172H621C586 144 542 120 493 99Z", "天": "M64 481V358H401C360 231 261 100 29 19C55 -5 92 -55 108 -84C334 -1 447 126 503 259C586 94 709 -22 897 -82C915 -48 951 4 980 30C784 81 656 197 585 358H936V481H553C554 507 555 532 555 556V659H897V783H101V659H429V558C429 534 428 508 426 481Z", "好": "M644 532V437H432V323H644V42C644 27 639 23 622 23C606 23 547 23 497 24C514 -7 532 -57 538 -90C617 -90 673 -88 714 -70C756 -52 769 -21 769 40V323H970V437H769V512C840 578 906 663 954 736L873 795L845 788H472V680H766C732 627 687 570 644 532ZM28 632 39 518 95 522C81 440 64 364 48 304C93 263 146 216 197 168C158 105 103 45 28 -8C55 -27 95 -67 113 -92C186 -39 242 21 284 84C325 43 361 5 386 -27L465 72C435 107 392 149 343 194C395 315 409 439 412 542L466 546L467 654L413 651V708H301V645L229 641C240 710 248 778 254 842L136 848C132 781 123 708 113 635ZM174 341C187 399 200 463 211 529L300 535C297 457 285 366 251 275Z", "如": "M528 747V-63H641V12H801V-47H920V747ZM641 125V633H801V125ZM25 663 37 544 110 549C93 457 72 371 52 304C101 261 159 210 214 159C168 103 106 49 24 4C52 -16 92 -60 110 -87C192 -40 256 15 305 74C347 32 385 -7 411 -39L500 52C469 87 424 130 374 175C450 312 466 457 469 572L503 575L504 687L469 685V726H351V679L255 674C264 730 272 785 278 837L150 844C146 788 139 728 130 668ZM187 336C203 403 220 478 235 556L350 564C347 474 333 364 279 258Z", "安": "M173 211C253 186 341 154 428 118C338 70 218 43 60 29C85 -1 122 -60 133 -92C324 -65 465 -21 570 58C682 7 784 -46 851 -91L940 15C870 58 771 106 663 151C702 203 733 265 757 338H944V451H787L799 517H925V742H587C573 778 552 824 535 860L399 829C410 802 423 771 433 742H78V517H199V630H797V533L653 542C650 510 646 479 642 451H466C487 494 506 538 521 580L382 606C364 557 341 504 315 451H59V338H254C227 291 199 247 173 211ZM613 338C594 285 568 240 536 203C478 225 420 245 365 264L408 338Z", "市": "M395 824C412 791 431 750 446 714H43V596H434V485H128V14H249V367H434V-84H559V367H759V147C759 135 753 130 737 130C721 130 662 130 612 132C628 100 647 49 652 14C730 14 787 16 830 34C871 53 884 87 884 145V485H559V596H961V714H588C572 754 539 815 514 861Z", "常": "M348 477H647V414H348ZM137 270V-45H259V163H449V-90H573V163H753V66C753 54 749 51 733 51C719 51 666 51 621 53C637 22 654 -24 660 -56C731 -56 785 -56 826 -39C866 -21 877 9 877 64V270H573V330H769V561H233V330H449V270ZM735 842C719 810 688 763 663 732L717 713H561V850H437V713H280L332 736C318 767 289 812 260 844L150 801C170 775 191 741 206 713H71V471H186V609H814V471H934V713H782C807 738 836 770 865 804Z", "平": "M159 604C192 537 223 449 233 395L350 432C338 488 303 572 269 637ZM729 640C710 574 674 486 642 428L747 397C781 449 822 530 858 607ZM46 364V243H437V-89H562V243H957V364H562V669H899V788H99V669H437V364Z", "年": "M40 240V125H493V-90H617V125H960V240H617V391H882V503H617V624H906V740H338C350 767 361 794 371 822L248 854C205 723 127 595 37 518C67 500 118 461 141 440C189 488 236 552 278 624H493V503H199V240ZM319 240V391H493V240Z", "康": "M766 409V355H632V409ZM766 493H632V545H766ZM460 831 490 772H110V481C110 332 103 123 21 -21C47 -32 98 -66 118 -86C209 70 224 317 224 481V667H510V625H283V545H510V493H242V409H510V355H272V274H293L245 224C288 197 346 159 379 133C311 107 248 84 201 68L245 -29C323 5 417 48 510 92V26C510 11 504 5 486 5C470 4 408 4 359 6C374 -21 390 -63 395 -92C480 -92 537 -91 578 -76C618 -60 632 -34 632 25V89C731 45 843 -9 903 -45L958 39C915 63 847 94 778 125C824 149 875 180 921 211L842 274H879V401H967V503H879V625H632V667H957V772H629C615 801 597 834 580 860ZM510 274V185L400 142L453 200C426 220 378 250 336 274ZM632 274H823C784 239 724 196 676 168L632 186Z", "心": "M294 563V98C294 -30 331 -70 461 -70C487 -70 601 -70 629 -70C752 -70 785 -10 799 180C766 188 714 210 686 231C679 74 670 42 619 42C593 42 499 42 476 42C428 42 420 49 420 98V563ZM113 505C101 370 72 220 36 114L158 64C192 178 217 352 231 482ZM737 491C790 373 841 214 857 112L979 162C958 266 906 418 849 537ZM329 753C422 690 546 594 601 532L689 626C629 688 502 777 410 834Z", "快": "M667 235C732 133 820 -5 859 -86L968 -24C924 56 832 188 767 285ZM152 850V-89H271V588C291 539 308 488 316 452L403 493C390 543 357 623 326 684L271 661V850ZM65 652C58 569 41 457 17 389L106 358C130 434 147 553 152 640ZM782 403H679C681 434 682 465 682 495V587H782ZM561 850V698H387V587H561V495C561 465 561 434 558 403H342V289H541C514 179 449 72 296 -2C324 -24 365 -69 382 -95C556 5 632 146 663 289H962V403H899V698H682V850Z", "想": "M261 206V69C261 -36 296 -69 432 -69C460 -69 585 -69 614 -69C724 -69 757 -34 772 109C739 116 689 133 664 152C658 51 651 37 605 37C572 37 469 37 444 37C389 37 380 41 380 70V206ZM743 192C783 126 839 37 863 -17L975 41C947 93 889 178 848 240ZM118 227C100 156 67 74 30 20L140 -34C175 24 205 114 225 185ZM617 559H802V500H617ZM617 412H802V352H617ZM617 705H802V647H617ZM508 799V267L488 285L406 219C450 177 510 116 538 79L625 153C601 182 556 223 517 259H917V799ZM213 848V707H48V605H195C154 517 89 431 23 382C47 362 83 324 100 298C140 334 179 385 213 442V247H327V455C363 423 401 387 423 362L486 458C461 477 365 546 327 568V605H468V707H327V848Z", "意": "M286 151V45C286 -50 316 -79 443 -79C469 -79 578 -79 606 -79C699 -79 731 -51 744 62C713 68 666 83 642 99C637 28 631 17 594 17C566 17 477 17 457 17C411 17 402 20 402 47V151ZM728 132C775 76 825 -1 843 -51L947 -4C925 48 872 121 824 174ZM163 165C137 105 90 37 39 -6L138 -65C191 -16 232 57 263 121ZM294 313H709V270H294ZM294 426H709V384H294ZM180 501V195H436L394 155C450 129 519 86 552 56L625 130C600 150 560 175 519 195H828V501ZM370 701H630C624 680 613 654 603 631H398C392 652 381 679 370 701ZM424 840 441 794H115V701H331L257 686C264 670 272 650 277 631H67V538H936V631H725L757 686L675 701H883V794H571C563 817 552 842 541 862Z", "新": "M114 220C94 157 60 88 26 41C48 29 87 2 105 -13C140 39 181 122 206 192ZM368 188C396 142 430 78 446 38L518 82C507 47 492 14 473 -16C498 -28 546 -66 566 -87C652 41 665 249 665 396V408H758V-85H874V408H968V519H665V676C763 694 867 720 950 752L858 841C785 807 663 774 553 754V396C553 305 550 195 523 99C505 137 474 190 446 231ZM203 653H351C341 616 323 564 308 527H161L235 548C230 576 217 619 203 653ZM195 830C205 806 216 777 225 750H53V653H189L106 633C118 600 130 558 135 527H38V429H231V352H44V251H231V-82H347V251H503V352H347V429H520V527H415C429 559 445 598 460 637L374 653H504V750H360C348 784 330 827 315 859Z", "星": "M274 586H718V532H274ZM274 723H718V671H274ZM156 814V441H203C166 363 103 286 36 236C65 220 114 183 137 162C167 189 199 224 229 262H442V201H183V107H442V39H59V-64H944V39H566V107H835V201H566V262H880V362H566V423H442V362H296C307 380 316 399 325 417L242 441H842V814Z", "春": "M420 850C418 828 415 805 411 783H98V683H389L375 639H135V544H335C326 528 317 512 308 496H46V394H231C177 335 109 283 25 240C53 220 92 173 107 142C147 164 184 189 218 215V-88H343V-47H648V-84H780V215C816 187 855 163 896 144C913 175 951 221 978 244C892 275 811 330 752 394H956V496H448L471 544H870V639H506L518 683H900V783H540L549 838ZM388 394H617C628 377 639 361 651 345H351C364 361 377 377 388 394ZM343 108H648V53H343ZM343 195V248H648V195Z", "木": "M436 849V616H61V497H384C302 339 164 188 15 107C43 83 84 35 105 5C234 85 348 212 436 359V-90H564V364C653 218 768 90 894 9C914 42 955 89 984 113C838 193 696 343 612 497H941V616H564V849Z", "樂": "M462 525H537V456H462ZM462 675H537V607H462ZM308 169C248 110 132 61 19 38C45 15 80 -31 98 -61C218 -27 336 46 406 132ZM614 106C704 57 822 -18 878 -68L956 17C895 66 773 136 686 181ZM444 346V297H46V199H444V-86H564V199H953V297H564V346ZM458 857C456 831 450 795 442 763H360V369H642V763H535L566 839ZM680 333C698 342 727 348 877 364L883 325L963 347C955 393 939 465 922 520L846 501L861 440L783 433C849 502 913 587 964 669L876 718C864 692 849 665 833 639L766 633C802 685 837 750 863 811L766 839C743 761 699 681 684 660C670 638 657 623 642 620C653 595 668 550 673 531C686 537 706 542 775 552C749 516 726 488 715 476C690 448 670 429 649 424C660 399 675 352 680 333ZM75 340C93 349 122 356 269 376L275 334L355 354C349 402 335 475 319 532L243 514L256 450L178 442C241 511 304 595 351 677L267 725C254 696 238 667 221 639L169 634C203 685 238 747 263 806L171 838C148 762 104 683 90 662C76 641 62 626 48 623C58 599 73 555 78 536C90 543 108 548 166 555C141 520 120 493 109 481C85 452 66 433 45 428C56 404 71 359 75 340Z", "氣": "M231 143C192 85 115 27 41 -2C65 -23 99 -62 116 -88C195 -48 275 32 320 110ZM450 81C511 36 593 -30 631 -72L704 1C662 43 579 105 518 146ZM248 849C202 736 118 630 24 565C49 542 91 492 107 467L143 498V417H685C689 124 712 -87 863 -87C938 -87 961 -33 969 97C945 114 915 144 892 173C891 88 886 32 871 32C812 32 802 235 805 508H154C191 543 226 583 258 627V548H845V635H264L290 674H932V764H342L365 814ZM537 393C522 356 492 303 468 268L524 246H438V397H326V246H203L289 280C279 314 250 361 222 397L132 361C157 326 183 279 192 246H77V156H326V-87H438V156H672V246H551C578 276 611 319 643 361Z", "洋": "M73 747C137 710 221 653 260 615L336 708C293 745 206 797 143 830ZM27 492C92 458 179 404 219 367L291 463C247 499 158 548 94 578ZM48 7 156 -65C208 35 261 153 305 263L210 335C160 215 95 86 48 7ZM775 851C756 795 723 721 694 667H545L597 688C582 736 543 802 506 852L400 810C429 767 459 711 475 667H355V554H584V452H388V340H584V236H323V122H584V-90H708V122H969V236H708V340H912V452H708V554H949V667H814C839 712 867 766 892 817Z", "的": "M536 406C585 333 647 234 675 173L777 235C746 294 679 390 630 459ZM585 849C556 730 508 609 450 523V687H295C312 729 330 781 346 831L216 850C212 802 200 737 187 687H73V-60H182V14H450V484C477 467 511 442 528 426C559 469 589 524 616 585H831C821 231 808 80 777 48C765 34 754 31 734 31C708 31 648 31 584 37C605 4 621 -47 623 -80C682 -82 743 -83 781 -78C822 -71 850 -60 877 -22C919 31 930 191 943 641C944 655 944 695 944 695H661C676 737 690 780 701 822ZM182 583H342V420H182ZM182 119V316H342V119Z", "祝": "M536 681H801V473H536ZM423 788V366H517C508 196 484 75 322 2C349 -20 382 -66 396 -96C586 -2 622 156 633 366H691V55C691 -48 711 -82 800 -82C817 -82 852 -82 870 -82C944 -82 970 -39 980 107C950 115 903 134 880 153C877 39 874 17 858 17C851 17 829 17 823 17C809 17 806 22 806 55V366H920V788ZM130 789C157 758 184 716 203 682H45V574H256C201 466 114 366 23 309C38 284 62 217 70 183C105 208 139 238 173 273V-89H288V298C315 264 341 228 357 203L431 300C411 321 337 397 298 432C340 498 376 569 402 642L339 686L317 682H256L311 719C294 756 257 808 221 846Z", "笑": "M669 632C698 605 736 568 762 540C588 508 339 489 119 484C131 458 144 413 146 383C238 384 337 388 435 395C431 364 426 334 420 306H51V201H379C330 118 237 51 47 10C71 -15 101 -60 111 -90C333 -35 445 53 504 165C587 34 709 -51 887 -91C903 -59 936 -11 962 14C804 42 687 106 613 201H955V306H554C561 338 566 371 571 406C685 417 794 432 885 453L820 552L808 549L854 592C835 612 803 642 773 668H956V770H680C688 791 695 811 701 832L591 859C566 765 519 670 462 610C488 595 533 560 553 541C582 575 611 619 636 668H710ZM228 626C268 589 324 538 351 507L424 580C401 603 360 638 325 668H490V770H268L292 827L179 859C147 767 90 673 27 614C51 593 94 550 112 528C147 565 183 614 215 668H273Z", "耀": "M38 756C54 684 72 588 78 525L159 545C152 607 134 700 115 774ZM671 564 717 494C762 523 810 556 857 589L838 649C774 615 714 583 671 564ZM240 -28C256 -10 286 10 438 90C429 112 418 152 412 180L328 140V394H407V505H266V833H168V505H30V394H102C100 221 89 87 25 3C50 -15 82 -52 96 -78C179 26 195 189 198 394H232V124C232 82 216 62 199 52C214 33 233 -6 240 -28ZM409 816V763L325 780C314 709 291 607 271 544L339 526C362 583 387 674 409 752V735H452L407 689C439 668 481 639 503 621C463 602 426 585 396 574L440 502C484 528 530 558 577 587L559 647L508 624L553 674C531 691 489 717 458 735H581V532C581 523 578 521 568 521C559 520 528 520 499 521C506 505 513 485 516 467L497 473C467 399 413 325 353 278C373 258 407 216 420 196C431 205 441 216 452 227V-89H557V-57H970V27H790V74H937V152H790V199H937V277H790V322H957V404H783C773 429 758 460 745 484L655 454L677 404H574L593 445L539 461C581 460 614 462 635 470C661 480 669 495 669 532V816ZM689 199V152H557V199ZM689 277H557V322H689ZM689 74V27H557V74ZM684 816V735H718L681 688C718 670 766 643 791 625L834 685C812 699 773 719 739 735H859V532C859 523 856 521 847 520C837 519 807 519 777 521C786 500 793 474 796 453C848 453 888 453 913 464C939 475 946 493 946 531V816Z", "賀": "M668 713H803V614H668ZM559 803V524H918V803ZM287 305H722V263H287ZM287 195H722V151H287ZM287 416H722V373H287ZM210 850 205 789H56V694H184C161 631 117 584 25 552C48 532 78 491 89 464C218 514 274 591 300 694H406C402 647 397 626 390 618C382 611 375 610 361 610C346 609 312 610 275 613C290 589 301 549 303 521C348 519 390 519 414 523C441 525 462 533 480 552C501 577 509 632 514 752C515 765 516 789 516 789H317L322 850ZM556 27C660 -10 766 -58 825 -91L955 -32C887 0 773 44 671 80H843V487H171V80H320C250 44 140 13 42 -5C68 -26 110 -69 131 -93C233 -65 362 -15 444 38L352 80H640Z", "運": "M66 796C109 746 163 676 187 634L281 698C254 739 202 802 157 850ZM471 367H569V327H471ZM685 367H788V327H685ZM471 475H569V435H471ZM685 475H788V435H685ZM331 211V123H569V57H685V123H939V211H685V253H890V548H685V585H853V624H928V818H320V624H402V585H569V548H373V253H569V211ZM569 703V668H429V731H813V668H685V703ZM61 265C70 274 99 280 123 280H193C164 145 105 45 21 -13C44 -29 84 -69 99 -93C145 -59 186 -11 219 49C296 -54 412 -73 596 -73C713 -73 841 -70 945 -64C951 -31 966 23 983 47C870 36 705 30 598 30C433 31 322 44 262 147C283 208 300 277 310 356L260 376L242 373H176C228 441 291 533 328 589L256 621L238 614H42V519H169C133 466 92 411 75 394C56 374 39 366 23 362C33 341 55 290 61 265Z", "閃": "M442 421C425 297 389 173 203 107C226 86 257 44 269 16C386 64 454 133 495 213C568 158 641 90 678 40L759 115C713 175 615 254 531 309C540 346 547 383 552 421ZM352 585V528H199V585ZM352 666H199V720H352ZM805 585V526H646V585ZM805 666H646V720H805ZM870 811H532V436H805V56C805 37 799 31 780 31C760 30 692 29 633 33C651 1 670 -56 674 -90C767 -90 829 -87 872 -67C913 -47 927 -13 927 54V811ZM80 811V-90H199V437H465V811Z", "開": "M542 310V234H450V310ZM242 234V136H343C333 85 306 20 241 -20C265 -36 301 -68 318 -89C403 -31 437 67 447 136H542V-71H648V136H759V234H648V310H742V404H257V310H347V234ZM354 597V542H196V597ZM354 675H196V726H354ZM808 597V539H645V597ZM808 675H645V726H808ZM870 811H531V453H808V51C808 37 803 31 788 31C772 30 722 30 678 32C694 1 710 -54 714 -86C791 -87 842 -84 879 -64C916 -44 926 -11 926 50V811ZM79 811V-90H196V456H466V811Z", "願": "M214 224C203 156 184 85 154 38C176 28 216 8 234 -6C264 47 290 128 303 206ZM420 200C442 149 466 80 474 38L555 70C545 111 520 177 496 227ZM303 410H423V348H303ZM303 547H423V487H303ZM661 406H832V342H661ZM661 260H832V194H661ZM661 552H832V488H661ZM637 103C601 62 532 9 471 -18C494 -38 527 -70 545 -91C607 -61 684 -6 730 45ZM761 46C807 6 867 -52 894 -89L984 -28C954 9 892 64 847 101ZM211 630V265H316V12C316 3 313 0 303 0C294 0 267 0 238 1C251 -24 265 -63 268 -89C317 -89 351 -88 379 -73C407 -58 412 -33 412 10V265H518V630H401L424 707H515V810H72V421C72 285 68 106 16 -16C39 -27 84 -60 101 -78C163 57 174 272 174 422V707H310C308 682 304 655 301 630ZM561 639V107H938V639H784L805 710H960V810H533V710H688L679 639Z", "！": "M449 257H551L578 599L583 748H417L422 599ZM500 -9C550 -9 588 27 588 79C588 132 550 168 500 168C450 168 412 132 412 79C412 27 449 -9 500 -9Z", "，": "M416 161C540 197 613 290 613 403C613 487 576 540 505 540C452 540 407 506 407 450C407 393 452 361 502 361L513 362C507 309 462 266 384 241Z"}] 
function readLine(c,line,cx,y,size,color){
const glyph=(ch,x,h,sz,paint)=>{c.save();c.fillStyle=paint;c.translate(x-sz*.5,h+sz*.38);c.scale(sz/1000,-sz/1000);c.fill(new Path2D(ink[ch]));c.restore()}
const span=ch=>reading[ch]?1.68:.55
let x=cx-size*Array.from(line).reduce((a,ch)=>a+span(ch),0)/2
for(const ch of line){
 const r=reading[ch];glyph(ch,x+size*(r?.5:.3),y,size,color)
 if(r){
 const parts=Array.from(r).filter(v=>!('˙ˊˇˋ'.includes(v))),tone=r.match(/[˙ˊˇˋ]/)?.[0]
 let X=x+size*1.17
 parts.forEach((v,i)=>glyph(v,X,y+(i-(parts.length-1)/2)*size*.37,size*.334,'#344644'))
 if(tone){
 c.save();c.translate(X,y);c.scale(size,size);c.strokeStyle=c.fillStyle='#344644';c.lineWidth=.042;c.lineCap='round';c.lineJoin='round';c.beginPath()
 if(tone==='˙'){c.arc(0,-.435,.036,0,7);c.fill()}
 else{c.translate(.275,.077);let sign=tone==='ˋ'?-1:1;c.moveTo(-.061,sign*.075)
 if(tone==='ˇ'){c.moveTo(-.075,-.058);c.lineTo(0,.052);c.lineTo(.075,-.058)}else c.lineTo(.061,-sign*.075)
 c.stroke()}c.restore()}
 }
 x+=size*span(ch)
}}
let stamp=-20,wi=-1,letter
function openMail(now){
stamp=now;wi=(wi+1+Math.floor(Math.random()*(wi<0?5:4)))%5
if(letter){letter.material.map.dispose();letter.geometry.dispose();letter.material.dispose();post.remove(letter)}
letter=printFace(post,.93,.517,0,.46,.155,(c,w,h)=>{
c.fillStyle='#fff4d8';c.fillRect(0,0,w,h);c.strokeStyle='#c58943';c.lineWidth=5;c.strokeRect(14,14,w-28,h-28)
readLine(c,'木星市',211,68,42,'#a44936');readLine(c,'新春賀卡',474,68,42,'#a44936')
c.fillStyle='#efc073';c.beginPath();c.arc(666,83,35,0,7);c.fill();c.beginPath();c.ellipse(666,83,57,12,-.35,0,7);c.stroke()
bless[wi].forEach((line,i)=>readLine(c,line,384,163+110*i,75,'#245049'))
c.fillStyle='#af4733';c.font='bold 25px serif';c.fillText('W I N S T O N   C I T Y',384,363)})
}
const sparks=Array.from({length:14},(_,i)=>{const m=new T.Group();post.add(m);if(i%2){for(let j=0;j<5;j++)sphere(.012,'#ffa6b2',.016*Math.cos(j*1.257),.016*Math.sin(j*1.257),0,{},m)}else{for(let j of [0,1])sphere(.026,gold,0,0,0,{},m).scale.set(j?1:.29,j?.29:1,.25)}return m})
function mailTick(t){
hanging.forEach((m,i)=>m.rotation.z=.075*Math.sin(t*1.7+i))
let a=t-stamp,s=(x,d)=>T.MathUtils.smoothstep(a,x,x+d),k=s(.28,.85)-s(9.85,.68)
flap.rotation.x=-1.62*(s(0,.3)-s(10.52,.3))
if(letter){letter.visible=k>0;letter.position.set(.21*k,.452+.161*k,.158+.44*Math.sqrt(k));letter.scale.set(.22+.78*k,.048+.952*k,1);letter.rotation.y=.34*k;letter.rotation.x=-.11*k}
sparks.forEach((m,i)=>{let u=(a-.75-i*.03)/1.58;m.visible=u>0&&u<1;if(m.visible){m.position.set(.21+Math.cos(i*2.4)*(.24+.31*u),.61+Math.sin(i*2.4)*(.18+.28*u),.61);m.rotation.z=u*3;m.scale.setScalar(Math.sin(u*Math.PI))}})
}

const require=()=>THREE;
var Cast=(()=>{var cr=Object.create;var to=Object.defineProperty;var lr=Object.getOwnPropertyDescriptor;var ur=Object.getOwnPropertyNames;var fr=Object.getPrototypeOf,hr=Object.prototype.hasOwnProperty;var _e=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,o)=>(typeof require<"u"?require:t)[o]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var Er=(e,t)=>{for(var o in t)to(e,o,{get:t[o],enumerable:!0})},cn=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of ur(t))!hr.call(e,r)&&r!==o&&to(e,r,{get:()=>t[r],enumerable:!(n=lr(t,r))||n.enumerable});return e};var ot=(e,t,o)=>(o=e!=null?cr(fr(e)):{},cn(t||!e||!e.__esModule?to(o,"default",{value:e,enumerable:!0}):o,e)),pr=e=>cn(to({},"__esModule",{value:!0}),e);var P0={};Er(P0,{aimResidentHand:()=>lo,makeAvery:()=>sr,makeMayor:()=>Xn,spawnDoll:()=>Sn});var Ie=ot(_e("three"));var ae=ot(_e("three"));var Te=ot(_e("three"));var Gt=_e("three"),Yt=new Gt.Vector3;function pt(e,t,o,n,r,s){let a=2*Math.PI*r/4,u=Math.max(s-2*r,0),l=Math.PI/4;Yt.copy(t),Yt[n]=0,Yt.normalize();let E=.5*a/(a+u),p=1-Yt.angleTo(e)/l;return Math.sign(Yt[o])===1?p*E:u/(a+u)+E+E*(1-p)}var me=class extends Gt.BoxGeometry{constructor(t=1,o=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(t/2,o/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let u=new Gt.Vector3,l=new Gt.Vector3,E=new Gt.Vector3(t,o,n).divideScalar(2).subScalar(s),p=this.attributes.position.array,h=this.attributes.normal.array,y=this.attributes.uv.array,g=p.length/6,x=new Gt.Vector3,G=.5/r;for(let I=0,q=0;I<p.length;I+=3,q+=2)switch(u.fromArray(p,I),l.copy(u),l.x-=Math.sign(l.x)*G,l.y-=Math.sign(l.y)*G,l.z-=Math.sign(l.z)*G,l.normalize(),p[I+0]=E.x*Math.sign(u.x)+l.x*s,p[I+1]=E.y*Math.sign(u.y)+l.y*s,p[I+2]=E.z*Math.sign(u.z)+l.z*s,h[I+0]=l.x,h[I+1]=l.y,h[I+2]=l.z,Math.floor(I/g)){case 0:x.set(1,0,0),y[q+0]=pt(x,l,"z","y",s,n),y[q+1]=1-pt(x,l,"y","z",s,o);break;case 1:x.set(-1,0,0),y[q+0]=1-pt(x,l,"z","y",s,n),y[q+1]=1-pt(x,l,"y","z",s,o);break;case 2:x.set(0,1,0),y[q+0]=1-pt(x,l,"x","z",s,t),y[q+1]=pt(x,l,"z","x",s,n);break;case 3:x.set(0,-1,0),y[q+0]=1-pt(x,l,"x","z",s,t),y[q+1]=1-pt(x,l,"z","x",s,n);break;case 4:x.set(0,0,1),y[q+0]=1-pt(x,l,"x","y",s,t),y[q+1]=1-pt(x,l,"y","x",s,o);break;case 5:x.set(0,0,-1),y[q+0]=pt(x,l,"x","y",s,t),y[q+1]=1-pt(x,l,"y","x",s,o);break}}};var mr=null;var ln={};function Mt(e,t={}){let o=e+JSON.stringify(t);return ln[o]||(ln[o]=new Te.MeshStandardMaterial({color:e,roughness:.78,metalness:0,...t}))}function Ct(e,t){return e.castShadow=!0,e.receiveShadow=!0,(t||mr).add(e),e}function Go(e,t=256){let o=document.createElement("canvas");o.width=o.height=t,e(o.getContext("2d"),t);let n=new Te.CanvasTexture(o);return n.colorSpace=Te.SRGBColorSpace,n.wrapS=n.wrapT=Te.RepeatWrapping,n.anisotropy=4,n}var A0=Go((e,t)=>{e.fillStyle="#e9d6c4",e.fillRect(0,0,t,t);let o=t/8,n=t/4;for(let r=0;r<8;r++)for(let s=-1;s<5;s++){let a=s*n+(r%2?n/2:0),u=(r*7+s*13)%5;e.fillStyle=["#d9785e","#d26f56","#de8266","#cf6b52","#d97b60"][(u+5)%5],e.beginPath(),e.roundRect(a+2,r*o+2,n-4,o-4,3),e.fill()}});function dr(e,t){return Go((o,n)=>{o.fillStyle=e,o.fillRect(0,0,n,n),o.strokeStyle=t,o.lineWidth=2;let r=n/4,s=n/2;for(let a=0;a<4;a++){o.beginPath(),o.moveTo(0,a*r),o.lineTo(n,a*r),o.stroke();for(let u=0;u<3;u++){let l=u*s+(a%2?s/2:0);o.beginPath(),o.moveTo(l,a*r),o.lineTo(l,a*r+r),o.stroke()}}})}var B0=dr("#f1e2c4","rgba(170,140,100,.35)"),V0=Go((e,t)=>{let n=t/4;for(let r=0;r<4;r++)for(let s=0;s<4;s++)e.fillStyle=(r+s)%2?"#8fd06a":"#9ad874",e.fillRect(r*n,s*n,n,n);for(let r=0;r<260;r++)e.fillStyle=r%3?"rgba(70,140,50,.18)":"rgba(255,255,255,.18)",e.fillRect(r*97%t,r*61%t,2,3)});var Tr="#a8dcf0";var D0=Mt(Tr,{roughness:.15,metalness:.1,emissive:1919580,emissiveIntensity:.15});var Rr="#7cc8f0";function wr(e,t,o,n){e.save(),e.beginPath(),e.arc(t,o,n,0,Math.PI*2),e.clip();let r=[["#f4e4c4",0],["#d9a36a",.16],["#f0d6ab",.27],["#c98a55",.38],["#f6e8cc",.5],["#d39a62",.62],["#ecd0a3",.72],["#c7884f",.82],["#f1dcb5",.9]];r.forEach(([a,u],l)=>{let E=o-n+u*2*n,p=o-n+(r[l+1]||[0,1])[1]*2*n;e.fillStyle=a,e.beginPath(),e.moveTo(t-n,E);for(let h=0;h<=2*n;h+=8)e.lineTo(t-n+h,E+Math.sin(h*.05+l)*3);e.lineTo(t+n,p+4),e.lineTo(t-n,p+4),e.closePath(),e.fill()}),e.fillStyle="#c4573d",e.beginPath(),e.ellipse(t+n*.32,o+n*.3,n*.22,n*.12,-.08,0,Math.PI*2),e.fill(),e.fillStyle="#e48a6c",e.beginPath(),e.ellipse(t+n*.3,o+n*.29,n*.12,n*.06,-.08,0,Math.PI*2),e.fill();let s=e.createRadialGradient(t-n*.4,o-n*.45,n*.1,t,o,n*1.05);s.addColorStop(0,"rgba(255,255,255,.35)"),s.addColorStop(.6,"rgba(255,255,255,0)"),s.addColorStop(1,"rgba(90,50,30,.35)"),e.fillStyle=s,e.fillRect(t-n,o-n,2*n,2*n),e.restore(),e.beginPath(),e.arc(t,o,n,0,Math.PI*2),e.lineWidth=10,e.strokeStyle="#ffffff",e.stroke()}var yr=(()=>{let e=document.createElement("canvas");e.width=550,e.height=340;let t=e.getContext("2d");t.fillStyle=Rr,t.fillRect(0,0,550,340),t.strokeStyle="#ffffff",t.lineWidth=14,t.strokeRect(7,7,536,326),wr(t,275,170,112);let o=new Te.CanvasTexture(e);return o.colorSpace=Te.SRGBColorSpace,o.anisotropy=4,o})(),q0=(()=>{let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d"),o=[["#f4e4c4",0],["#d9a36a",.14],["#f0d6ab",.26],["#c98a55",.37],["#f6e8cc",.48],["#d39a62",.6],["#ecd0a3",.71],["#c7884f",.81],["#f1dcb5",.9]];o.forEach(([r,s],a)=>{let u=s*256,l=(o[a+1]||[0,1])[1]*256;t.fillStyle=r,t.beginPath(),t.moveTo(0,u);for(let E=0;E<=512;E+=8)t.lineTo(E,u+Math.sin(E*.04+a*1.7)*3);t.lineTo(512,l+4),t.lineTo(0,l+4),t.closePath(),t.fill()}),t.fillStyle="#c4573d",t.beginPath(),t.ellipse(330,168,34,16,0,0,Math.PI*2),t.fill(),t.fillStyle="#e48a6c",t.beginPath(),t.ellipse(328,167,18,8,0,0,Math.PI*2),t.fill();let n=new Te.CanvasTexture(e);return n.colorSpace=Te.SRGBColorSpace,n.anisotropy=4,n})();var N0=new Te.MeshStandardMaterial({map:yr,side:Te.DoubleSide,roughness:.8});var ko={dino:"#e98561",aquarium:"#509fb4",zoo:"#e7ad58"},hn={dino:[.051,-.118],aquarium:[-.029,-.119],zoo:[.038,-.121]};function Nt(e,t,o,n,r,s,a,u,l){let E=Ct(new ae.Mesh(new ae.SphereGeometry(1,12,8),Mt(t,l)),e);return E.position.set(o,n,r),E.scale.set(s,a,u),E}var Po=.38,Io=.49,En=-.19,pn=-.16,vt={roughness:.3,metalness:.13},un,Co,fn;function mn(e,[t,o,n,r]){let s=new ae.ExtrudeGeometry(e,{curveSegments:8,depth:.037,bevelEnabled:!0,bevelSegments:3,bevelSize:.012,bevelThickness:.025,steps:1});s.translate(0,0,-.0185);let a=s.getAttribute("position"),u=s.getAttribute("uv");for(let l=0;l<a.count;l++)u.setXY(l,(a.getX(l)-t)/n,(a.getY(l)-o)/r);return s}function gt(e,t,o){e.fillStyle=t,e.beginPath(),o(e),e.closePath(),e.fill()}function Lt(e,t,o,n,r,s){gt(e,t,a=>a.ellipse(o,n,r,s,0,0,Math.PI*2))}function br([e,t,o,n],r,s){let a=document.createElement("canvas");a.width=384,a.height=320;let u=a.getContext("2d");u.fillStyle=r,u.fillRect(0,0,a.width,a.height),u.translate(-e*a.width/o,a.height+t*a.height/n),u.scale(a.width/o,-a.height/n),s(u);let l=new ae.CanvasTexture(a);return l.colorSpace=ae.SRGBColorSpace,new ae.MeshStandardMaterial({map:l,...vt})}function dn(e,t,o,n){return[mn(e,t),br(t,o,n)]}var Hr={};function Mr(){let e=new ae.Shape;return e.moveTo(-.218,.045),e.bezierCurveTo(-.164,.025,-.131,.053,-.084,.065),e.quadraticCurveTo(-.028,.093,.014,.076),e.quadraticCurveTo(.039,.093,.054,.126),e.quadraticCurveTo(.078,.159,.129,.151),e.quadraticCurveTo(.145,.151,.151,.141),e.bezierCurveTo(.192,.143,.219,.137,.22,.107),e.quadraticCurveTo(.226,.082,.206,.074),e.quadraticCurveTo(.221,.064,.202,.052),e.quadraticCurveTo(.168,.033,.123,.044),e.quadraticCurveTo(.1,.045,.093,.013),e.lineTo(.128,-.007),e.quadraticCurveTo(.145,-.026,.119,-.026),e.lineTo(.07,-.015),e.quadraticCurveTo(.062,-.039,.041,-.05),e.lineTo(.059,-.088),e.quadraticCurveTo(.091,-.095,.083,-.109),e.quadraticCurveTo(.066,-.126,.034,-.114),e.lineTo(.009,-.089),e.lineTo(-.005,-.062),e.lineTo(-.037,-.087),e.quadraticCurveTo(-.016,-.098,-.025,-.109),e.quadraticCurveTo(-.046,-.123,-.076,-.108),e.quadraticCurveTo(-.088,-.1,-.079,-.082),e.lineTo(-.061,-.035),e.quadraticCurveTo(-.089,-.021,-.093,.002),e.quadraticCurveTo(-.151,-.009,-.219,.028),e.quadraticCurveTo(-.233,.037,-.218,.045),dn(e,[-.25,-.145,.5,.33],ko.dino,t=>{gt(t,"#ffbc7e",o=>{o.moveTo(-.081,.008),o.bezierCurveTo(-.032,-.016,.064,.001,.107,.051),o.bezierCurveTo(.128,.038,.147,.036,.169,.038),o.bezierCurveTo(.125,.03,.097,.023,.083,-.008),o.bezierCurveTo(.057,-.056,-.01,-.071,-.062,-.037)});for(let[o,n,r]of[[-.146,.033,.01],[-.11,.044,.012],[-.072,.06,.015],[-.036,.072,.018],[.001,.07,.016]])gt(t,"#ab4e40",s=>{s.moveTo(o-r,n+.012),s.quadraticCurveTo(o,n-.031,o+r,n+.01),s.quadraticCurveTo(o,n+.02,o-r,n+.012)});gt(t,"#663841",o=>{o.moveTo(.208,.088),o.quadraticCurveTo(.16,.079,.128,.064),o.quadraticCurveTo(.164,.042,.207,.069),o.quadraticCurveTo(.212,.076,.208,.088)});for(let[o,n]of[[.158,.072],[.175,.077],[.192,.081]])gt(t,"#fff0c6",r=>{r.moveTo(o-.007,n),r.lineTo(o+.006,n+.004),r.lineTo(o+.003,n-.01)});Lt(t,"#fff0c6",.133,.109,.017,.015),Lt(t,"#452f36",.138,.109,.01,.011),Lt(t,"#fff6e3",.141,.113,.003,.003),Lt(t,"#8e4540",.197,.109,.006,.004),gt(t,"#bc5542",o=>{o.moveTo(.021,-.004),o.quadraticCurveTo(.034,-.023,.062,-.016),o.quadraticCurveTo(.074,-.025,.062,-.03),o.quadraticCurveTo(.031,-.034,.021,-.004)})})}function vr(){let e=new ae.Shape;return e.moveTo(.215,.045),e.bezierCurveTo(.221,.005,.184,-.03,.132,-.053),e.quadraticCurveTo(.095,-.068,.056,-.064),e.quadraticCurveTo(.02,-.102,-.02,-.112),e.quadraticCurveTo(-.055,-.121,-.048,-.101),e.quadraticCurveTo(-.047,-.081,-.017,-.057),e.bezierCurveTo(-.079,-.048,-.134,-.02,-.16,.017),e.quadraticCurveTo(-.205,.019,-.229,.049),e.quadraticCurveTo(-.235,.062,-.214,.059),e.quadraticCurveTo(-.176,.054,-.159,.059),e.quadraticCurveTo(-.155,.082,-.117,.105),e.quadraticCurveTo(-.096,.116,-.104,.096),e.quadraticCurveTo(-.106,.064,-.129,.038),e.bezierCurveTo(-.081,.005,-.044,.021,-.018,.044),e.quadraticCurveTo(-.012,.061,-.026,.076),e.quadraticCurveTo(-.012,.085,.013,.063),e.bezierCurveTo(.08,.098,.208,.104,.215,.045),dn(e,[-.25,-.15,.5,.29],ko.aquarium,t=>{gt(t,"#bde7df",o=>{o.moveTo(-.183,.023),o.bezierCurveTo(-.11,-.022,.012,-.041,.089,-.036),o.quadraticCurveTo(.17,-.033,.217,.024),o.lineTo(.231,-.134),o.lineTo(-.183,-.135)}),gt(t,"#277184",o=>{o.moveTo(.085,-.03),o.quadraticCurveTo(.054,-.086,-.027,-.112),o.quadraticCurveTo(-.067,-.125,-.041,-.089),o.quadraticCurveTo(-.017,-.049,.044,-.025),o.quadraticCurveTo(.066,-.017,.085,-.03)}),gt(t,"#7ac8d4",o=>{o.moveTo(.015,.04),o.quadraticCurveTo(.095,.093,.174,.058),o.quadraticCurveTo(.194,.048,.185,.042),o.quadraticCurveTo(.1,.068,.015,.04)}),t.strokeStyle="#286778",t.lineWidth=.004,t.lineCap="round",t.beginPath(),t.moveTo(.202,.016),t.quadraticCurveTo(.158,-.019,.105,-.007),t.stroke(),Lt(t,"#224d5e",.126,.024,.01,.012),Lt(t,"#ecf9ec",.13,.028,.003,.004)})}function gr(){let e=new ae.Shape;return e.moveTo(-.151,.027),e.quadraticCurveTo(-.17,.073,-.126,.088),e.bezierCurveTo(-.086,.106,-.043,.077,-.004,.087),e.bezierCurveTo(.028,.098,.039,.176,.052,.227),e.quadraticCurveTo(.057,.246,.071,.253),e.quadraticCurveTo(.054,.291,.087,.278),e.quadraticCurveTo(.099,.273,.104,.26),e.quadraticCurveTo(.139,.27,.144,.249),e.quadraticCurveTo(.169,.251,.174,.23),e.quadraticCurveTo(.179,.206,.145,.202),e.quadraticCurveTo(.127,.196,.106,.207),e.bezierCurveTo(.096,.161,.074,.079,.062,.034),e.quadraticCurveTo(.057,.009,.054,-.017),e.lineTo(.058,-.108),e.quadraticCurveTo(.039,-.125,.018,-.112),e.lineTo(.005,-.025),e.quadraticCurveTo(-.035,-.039,-.078,-.027),e.lineTo(-.097,-.111),e.quadraticCurveTo(-.116,-.125,-.135,-.11),e.lineTo(-.125,-.018),e.quadraticCurveTo(-.146,-.006,-.151,.027),mn(e,[En,pn,Po,Io])}function xr(){let e=document.createElement("canvas");e.width=256,e.height=320;let t=e.getContext("2d");t.fillStyle="#ffc65e",t.fillRect(0,0,256,320),t.save(),t.translate(-En*256/Po,320+pn*320/Io),t.scale(256/Po,-320/Io),t.fillStyle="#a75d38";for(let[r,[s,a,u,l]]of[[-.119,.053,.023,.019],[-.067,.064,.021,.017],[-.022,.053,.019,.015],[-.09,.022,.025,.017],[-.043,.015,.018,.019],[.006,.012,.019,.016],[.035,.059,.015,.019],[.05,.099,.015,.018],[.065,.131,.014,.017],[.074,.172,.015,.019],[.083,.2,.012,.012],[-.113,-.054,.01,.017],[.03,-.054,.011,.017],[-.125,.014,.015,.013]].entries()){let E=Array.from({length:6},(p,h)=>{let y=(h+r*.13)*Math.PI/3,g=.82+.16*Math.sin(h*4.21+r*1.3);return[s+u*Math.cos(y)*g,a+l*Math.sin(y)*g]});t.beginPath();for(let p=0;p<E.length;p++){let[h,y]=E[p],[g,x]=E[(p+1)%E.length];if(p===0){let G=E.at(-1);t.moveTo((h+G[0])/2,(y+G[1])/2)}t.quadraticCurveTo(h,y,(h+g)/2,(y+x)/2)}t.fill()}let o=(r,s,a,u,l)=>{t.fillStyle=r,t.beginPath(),t.ellipse(s,a,u,l,0,0,Math.PI*2),t.fill()};o("#ffe3a4",.154,.223,.023,.014),o("#52372d",.12,.244,.008,.009),o("#fff6d7",.122,.247,.0027,.003),o("#a05f43",.165,.225,.0037,.0028),t.restore();let n=new ae.CanvasTexture(e);return n.colorSpace=ae.SRGBColorSpace,new ae.MeshStandardMaterial({map:n,...vt})}function Sr(e){un??=gr(),Co??=xr(),Ct(new ae.Mesh(un,[Co,Co]),e);let t="#e9a84b",o="#9b5c3a";for(let[r,s,a]of[[-.069,-.057,-.07],[-.011,-.057,.11]]){let u=Nt(e,t,r,s,-.036,.016,.06,.019,vt);u.rotation.z=a,Nt(e,o,r,-.111,-.036,.019,.014,.02,vt)}for(let r of[-.117,.038])Nt(e,o,r,-.109,.002,.02,.014,.026,vt);for(let[r,s,a]of[[.108,.271,.02],[.13,.267,-.021]])Nt(e,t,r,s+.012,a,.009,.024,.01,vt),Nt(e,o,r,s+.031,a,.01,.01,.011,vt);let n=new ae.CatmullRomCurve3([new ae.Vector3(-.137,.052,0),new ae.Vector3(-.166,.034,0),new ae.Vector3(-.177,-.004,0)]);Ct(new ae.Mesh(new ae.TubeGeometry(n,7,.007,5,!1),Mt(t,vt)),e),Nt(e,o,-.177,-.004,0,.011,.016,.01,vt)}function Gr(e,t){fn??=new ae.TubeGeometry(new ae.CatmullRomCurve3([new ae.Vector3(0,0,0),new ae.Vector3(.022,.25,.012),new ae.Vector3(-.017,.57,-.014),new ae.Vector3(.009,.84,.008),new ae.Vector3(0,1,0)]),11,.0033,5,!1);let o=new ae.Mesh(fn,Mt("#f3e6c8",{roughness:.88}));return o.scale.set(t,e,t),o}function Cr(e){let t=new ae.Group;if(e==="zoo")Sr(t);else{let[s,a]=Hr[e]??=e==="aquarium"?vr():Mr();Ct(new ae.Mesh(s,[a,a]),t)}let o=Ct(new ae.Mesh(new ae.ConeGeometry(.015,.026,6),Mt(ko[e])),t),[n,r]=hn[e];return o.position.set(n,r,0),t.traverse(s=>{s.castShadow=!1,s.receiveShadow=!1,s.userData.noRay=!0}),t}function oo(e,t=1){let o=new ae.Group,[n,r]=hn[e],s=Gr(.57+r-.013,.83);o.add(s),s.castShadow=!1;let a=Cr(e);return a.position.set(-n,.57,0),o.add(a),o.position.z=.025,o.scale.setScalar(t),o}function Tn(e){let t=new ae.Group,o=Ct(new ae.Mesh(new ae.TorusGeometry(e,.018,7,22,Math.PI*.91),Mt("#aa785b")),t);o.rotation.z=.045*Math.PI,o.position.z=.018;let n=Mt("#8a6043"),r=Mt("#ad825c");for(let s of[-1,1]){let a=(l,E,p)=>new ae.Vector3(s*l*e,E*e,p*e),u=(l,E,p)=>{let h=new ae.CatmullRomCurve3(l.map(y=>a(...y)));Ct(new ae.Mesh(new ae.TubeGeometry(h,7,E*e,5,!1),p),t)};u([[.47,.88,.07],[.7,1.17,.01],[.86,1.48,-.13],[.88,1.79,-.17]],.087,n),u([[.72,1.23,.01],[1.03,1.3,-.07],[1.16,1.51,-.12]],.064,r),u([[.83,1.43,-.08],[.6,1.53,-.13],[.56,1.73,-.17]],.058,r)}return t.traverse(s=>{s.castShadow=!1,s.receiveShadow=!1}),t}var wt=ot(_e("three"));function Rn(e,t,o){let n=new wt.Group;n.name="\u98FC\u80B2\u54E1\u5DE5\u4F5C\u5E3D",n.scale.setScalar(t/.15),e.add(n);function r(u,l){let E=new wt.Mesh(u,o(l));return E.castShadow=!0,n.add(E),E}let s=[[0,.093],[.138,.093],[.158,.073],[.181,.045],[.189,.048],[.19,.053],[.172,.078],[.147,.106],[.141,.143],[.126,.177],[.12,.182],[.092,.185],[0,.185]],a=r(new wt.LatheGeometry(s.map(u=>new wt.Vector2(...u)),48),"#825537");a.scale.z=.98;for(let[u,l]of[[.166,.085],[.179,.069]]){let E=r(new wt.TorusGeometry(u,.00135,5,48),"#a07453");E.rotation.x=-Math.PI/2,E.position.y=l,E.scale.y=.98}return n}var i=ot(_e("three"));var yt=()=>"cny";var mt=_e("three");function yn(e,t=!1){let o=e[0].index!==null,n=new Set(Object.keys(e[0].attributes)),r=new Set(Object.keys(e[0].morphAttributes)),s={},a={},u=e[0].morphTargetsRelative,l=new mt.BufferGeometry,E=0;for(let p=0;p<e.length;++p){let h=e[p],y=0;if(o!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in h.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),y++}if(y!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(u!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g])}if(t){let g;if(o)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;l.addGroup(E,g,p),E+=g}}if(o){let p=0,h=[];for(let y=0;y<e.length;++y){let g=e[y].index;for(let x=0;x<g.count;++x)h.push(g.getX(x)+p);p+=e[y].attributes.position.count}l.setIndex(h)}for(let p in s){let h=wn(s[p]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;l.setAttribute(p,h)}for(let p in a){let h=a[p][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[p]=[];for(let y=0;y<h;++y){let g=[];for(let G=0;G<a[p].length;++G)g.push(a[p][G][y]);let x=wn(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;l.morphAttributes[p].push(x)}}return l}function wn(e){let t,o,n,r=-1,s=0;for(let E=0;E<e.length;++E){let p=e[E];if(p.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(o===void 0&&(o=p.itemSize),o!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=p.gpuType),r!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=p.array.length}let a=new t(s),u=0;for(let E=0;E<e.length;++E)a.set(e[E].array,u),u+=e[E].array.length;let l=new mt.BufferAttribute(a,o,n);return r!==void 0&&(l.gpuType=r),l}var m=(e,t={})=>new i.MeshStandardMaterial({color:e,roughness:.8,metalness:0,...t});function c(e,t,o,n=[0,0,0],r=[0,0,0],s=[1,1,1]){let a=new i.Mesh(t,o);return a.position.set(...n),a.rotation.set(...r),a.scale.set(...s),a.castShadow=!0,a.receiveShadow=!0,e.add(a),a}var no={skin:["#f2c4a2","#e8b48e","#d9a27c"],hair:["#2a2329","#5b3a2a","#8a5a36"],top:["#e5544b","#f2a33a","#4fae6a","#3f86d6","#9a6fd1","#f07aa6","#2fb3a8"],bottom:["#3a4a7a","#6b5444","#2f3a4a","#c9b38f"]},ro=e=>e[Math.floor(Math.random()*e.length)],so=(e,t=.55)=>m(e,{roughness:t}),Pr=new i.MeshBasicMaterial({color:"#77382e",side:i.DoubleSide}),ao=m("#22202a",{roughness:.3}),Ir=m("#f7a0a0",{transparent:!0,opacity:.35}),kr=m("#b5533f"),zr=so("#3b3036",.5),Xt=(e,t=18)=>new i.LatheGeometry(e.map(([o,n])=>new i.Vector2(o,n)),t),bn=(e,t,o)=>{let n=Math.min(1,Math.max(0,(o-e)/(t-e)));return n*n*(3-2*n)};function st(e,t,{front:o=.32,side:n=-.62,faceW:r=1.25,puff:s=1.08,ear:a=0,ys:u=1.1,tilt:l=0}={}){let E=e*s,p=48,h=12,y=[],g=[];for(let I=0;I<=p;I++){let q=-Math.PI+2*Math.PI*I/p,W=1-bn(r-.35,r+.35,Math.abs(q)),z=W*(o+.12*Math.cos(q*1.8)+l*Math.sin(q))+(1-W)*(n+a*Math.exp(-Math.pow((Math.abs(q)-1.57)/.28,2)));for(let N=0;N<=h;N++){let Y=Math.PI/2+(z-Math.PI/2)*N/h,$=N/h,he,se,ne;if(Y>=0){let P=E*(1+.02*$);he=Math.sin(q)*P*Math.cos(Y),se=P*Math.sin(Y),ne=Math.cos(q)*P*Math.cos(Y)}else{let P=E*(1+.02*$)-.012*bn(-.45,-.62,Y);he=Math.sin(q)*P,se=E*Math.sin(Y)*u,ne=Math.cos(q)*P}y.push(he,se,ne)}}for(let I=0;I<p;I++)for(let q=0;q<h;q++){let W=I*(h+1)+q,z=W+h+1;g.push(W,z,W+1,z,z+1,W+1)}let x=new i.BufferGeometry;x.setAttribute("position",new i.Float32BufferAttribute(y,3)),x.setIndex(g),x.computeVertexNormals();let G=new i.Mesh(x,t);return G.castShadow=!0,G}function Ar(e){let t={\u963F\u59E8:{top:"#e5544b",bottom:"#3a4a7a",hair:"#2a2329",skin:"#f2c4a2"},\u53D4\u53D4:{top:"#4fae6a",bottom:"#6b5444",hair:"#2a2329",skin:"#f2c4a2"},\u5C0F\u5B69:{top:"#f2a33a",bottom:"#3f86d6",hair:"#5b3a2a",skin:"#f2c4a2"},\u5C0F\u5973\u5B69:{top:"#f7c6d9",bottom:"#e8619a",hair:"#2a2329",skin:"#f2c4a2"},\u5976\u5976:{top:"#b07aa1",bottom:"#4d4a5c",hair:"#e9e7e2",skin:"#f2c4a2"},\u723A\u723A:{top:"#7f97b3",bottom:"#5d5a55",hair:"#e9e7e2",skin:"#f2c4a2"}}[e],o=so(t.skin),n=m(t.hair,{roughness:.5,side:i.DoubleSide}),r=so(t.top),s=so(t.bottom),a=e==="\u53D4\u53D4"||e==="\u723A\u723A",u=e==="\u5C0F\u5B69"||e==="\u5C0F\u5973\u5B69",l=e==="\u723A\u723A"||e==="\u5976\u5976",E=a?1.12:1,p=a?1.1:1,h=E,y=new i.Group;u&&y.scale.setScalar(.72);let g=a||e==="\u5C0F\u5B69",x=g?.13:.085,G=new i.Group;G.position.y=x,y.add(G);let I=new i.Group;G.add(I),a?c(I,Xt([[0,.1],[.112*h,.1],[.126*h,.11],[.13*h,.125],[.13*h,.16*p],[0,.16*p]]),s):g?c(I,Xt([[0,.035],[.09*h,.035],[.122*h,.05],[.136*h,.09],[.14*h,.13*p],[.135*h,.16*p],[0,.16*p]]),s):c(I,Xt([[0,0],[.1*h,0],[.128*h,.012],[.14*h,.04],[.142*h,.13*p],[.135*h,.16*p],[0,.16*p]]),s).userData.skirt=1;let q=!g&&!u?c(I,Xt([[0,.1],[.112*h,.1],[.126*h,.11],[.13*h,.125],[.13*h,.16*p],[0,.16*p]]),s):null;q&&(q.visible=!1),c(I,Xt([[0,.155*p],[.136*h,.155*p],[.13*h,.24*p],[.11*h,.3*p],[.08*h,.335*p],[.05,.35*p],[0,.35*p]]),r),c(I,new i.TorusGeometry(.137*h,.009,4,20),r,[0,.158*p,0],[Math.PI/2,0,0]),a&&c(I,new i.TorusGeometry(.056,.01,4,12),r,[0,.345*p,0],[Math.PI/2,0,0]),c(I,new i.CylinderGeometry(.04,.045,.04,8),o,[0,.36*p,0]);let W=[],z=u?.17:.15,N=new i.Group;N.position.set(0,.35*p+z*.97,0),I.add(N),c(N,new i.SphereGeometry(z,20,14),o);let Y=(D,oe,O=z)=>new i.Vector3(Math.sin(D)*Math.cos(oe),Math.sin(oe),Math.cos(D)*Math.cos(oe)).multiplyScalar(O),$=(D,oe,O,Se=z)=>{let ve=Y(oe,O,Se);return D.position.copy(ve),D.quaternion.setFromUnitVectors(new i.Vector3(0,0,1),ve.clone().normalize()),N.add(D),D},he=[],se=[],ne=[],P=z/.15;for(let D of[-1,1]){let oe=new i.Mesh(new i.SphereGeometry(1,8,6),ao);oe.scale.set(.016*P,.021*P,.01),$(oe,D*.33,u?-.1:-.05,z*.995),he.push(oe);let O=new i.Mesh(new i.SphereGeometry(1,8,6),Ir);O.scale.set(.03*P,.018*P,.005),$(O,D*.58,-.26,z*.994),se.push(O);let Se=new i.QuadraticBezierCurve3(new i.Vector3(-.017*P,0,0),new i.Vector3(0,.027*P,.002),new i.Vector3(.017*P,0,0)),ve=new i.Mesh(new i.TubeGeometry(Se,8,.0038*P,4,!1),ao);if($(ve,D*.33,u?-.1:-.05,z*1.015),ve.visible=!1,ve.userData.keep=ve.userData.noMerge=1,ne.push(ve),a){let Ue=new i.Mesh(new i.CapsuleGeometry(.007,.03,4,8),l?n:ao);Ue.rotation.z=Math.PI/2;let Fe=new i.Group;Fe.add(Ue),$(Fe,D*.33,.15,z*.997)}a&&c(N,new i.SphereGeometry(1,8,6),o,[D*z*.99,-.02,0],[0,0,0],[.018,.03,.024])}let J=Math.PI*.6,f=new i.Mesh(new i.TorusGeometry(.03*P,.0048*P,4,10,J),kr);f.rotation.z=Math.PI+(Math.PI-J)/2,f.userData.noMerge=1;let d=new i.Group;d.add(f),$(d,0,u?-.36:-.3,z*.993);let R=new i.Shape;R.moveTo(-.029*P,.002*P),R.quadraticCurveTo(0,-.008*P,.029*P,.002*P),R.quadraticCurveTo(.024*P,-.033*P,0,-.033*P),R.quadraticCurveTo(-.024*P,-.033*P,-.029*P,.002*P);let w=new i.Mesh(new i.ShapeGeometry(R,8),Pr);$(w,0,u?-.43:-.37,z*1.012),w.visible=!1,w.userData.keep=w.userData.noMerge=1;let T=[],S=D=>(N.add(D),T.push(D),D);if(e==="\u963F\u59E8"&&S(st(z,n)),a&&S(st(z,n,{front:.5,side:-.42,faceW:1.3,puff:1.06,ear:.45})),u){S(st(z,n,{front:.42,side:-.2,faceW:1.35,puff:1.07}));for(let D of[-1,1]){let oe=new i.Mesh(new i.SphereGeometry(.05,8,6),n);oe.position.set(D*.12,.12,-.03),N.add(oe),W.push(oe),T.push(oe)}}if(e==="\u5C0F\u5973\u5B69"&&(S(st(z,n,{front:.42,side:-.55,faceW:1.3,puff:1.07})),S(c(N,new i.SphereGeometry(1,8,6),m("#f06292",{roughness:.4}),[z*.62,z*.62,z*.48],[0,0,.5],[.03,.016,.012]))),e==="\u5976\u5976"){S(st(z,n,{front:.5,side:-.3,faceW:1.3,puff:1.05,ear:.4}));let D=c(N,new i.SphereGeometry(z*.44,9,7),n,[0,z*.9,-z*.6]);W.push(D),T.push(D)}e==="\u723A\u723A"&&S(st(z,n,{front:.85,side:-.42,faceW:1.45,puff:1.04,ear:.5}));let k=new i.Group;N.add(k);let F=m("#1d1b22",{roughness:.35});{let D=u?-.1:-.05;for(let oe of[-1,1]){let O=new i.Mesh(new i.TorusGeometry(.03*P,.0055*P,4,12),F);$(O,oe*.33,D,z*1.045),k.add(O),k.add(new i.Mesh(new i.TubeGeometry(new i.CatmullRomCurve3([Y(oe*.55,D+.02,z*1.04),Y(oe*1,D+.06,z*1.035),Y(oe*1.42,D+.07,z*1)]),10,.004,6,!1),F))}k.add(new i.Mesh(new i.TubeGeometry(new i.CatmullRomCurve3([Y(-.13,D+.02,z*1.05),Y(0,D+.05,z*1.06),Y(.13,D+.02,z*1.05)]),8,.0045,6,!1),F))}let Ee={man:[.1,.19,.05,.044],kidp:[.06,.15,.05,.044],skirt:[.02,.07,.036,.034]},K=(D,oe)=>{let[O,Se,ve,Ue]=Ee[oe],Fe=oe!=="skirt",je=new i.Group;return je.position.set(D,O,0),G.add(je),je.userData.L=Se,je.userData.rt=ve*E,je.userData.rb=Ue*E,c(je,new i.CylinderGeometry(ve*E,Ue*E,Se,8),s,[0,-Se/2-.005,0]),Fe&&c(je,new i.SphereGeometry(.05*E,8,6),s,[0,0,0],[0,0,0],[1,.6,1]),c(je,new i.SphereGeometry(1,8,6),zr,[0,-Se-.015,.014],[0,0,0],[.046*E,.03,.064]),je},B=a?"man":g?"kidp":"skirt",V=[],X=[],ce=D=>{let oe=new i.Group;return oe.position.set(D,.3*p,0),oe.rotation.z=D>0?.18:-.18,I.add(oe),V.push(c(oe,new i.SphereGeometry(.033*E,8,6),r)),V.push(c(oe,new i.CapsuleGeometry(.026*E,.08*p,4,10),r,[0,-.055*p,0])),c(oe,new i.SphereGeometry(.03*E,8,6),o,[0,-.12*p,0]),oe},ee={man:a,kid:u,old:l,W:E,glasses:k,mG:F,root:y,hips:G,body:I,head:N,eyes:he,cheeks:se,closedEyes:ne,mouth:d,laugh:w,kind:e,HR:z,B:h,H:p,HB:x,pants:g,sleeves:V,buns:W,orig:T,mHair:n,mats:{mSkin:o,mHair:n,mTop:r,mBot:s},legL:K((g?.062:.055)*E,B),legR:K(-(g?.062:.055)*E,B),HB:x,HB0:x,pantsTop:q,armL:ce(.125*E),armR:ce(-.125*E),ph:Math.random()*6,blink:2+Math.random()*3,ang:0};if(ee.legsN=[ee.legL,ee.legR],ee.legsP=q?[K(.062*E,"man"),K(-.062*E,"man")]:ee.legsN,q)for(let D of ee.legsP)D.visible=!1;ee.skirt=I.children.find(D=>D.userData.skirt),ee.holdL=new i.Group,ee.holdL.position.y=-.125*p,ee.armL.add(ee.holdL);{let D=new i.Group;D.rotation.z=.14,ee.holdL.add(D);let oe=["#e5544b","#3f86d6","#f2c230","#4fae6a","#9a6fd1"][Math.floor(Math.random()*5)];c(D,new i.CylinderGeometry(.006,.006,.6,8),m("#5b4a40"),[0,.28,0]),c(D,new i.SphereGeometry(.23,8,6,0,Math.PI*2,0,1.05),m(oe,{roughness:.5,side:i.DoubleSide,flatShading:!0}),[0,.42,0],[0,0,0],[1,.75,1]),c(D,new i.SphereGeometry(.012,8,6),m("#5b4a40"),[0,.6,0]),ee.umb=D,D.visible=!1}return y.traverse(D=>D.userData.doll=ee),ee}var Hn={\u98FC\u80B2\u54E1:{top:"#527951",bot:"#b29668"},\u8001\u5E2B:{top:"#a7c9df",bot:"#454952"},\u7267\u5834\u4E3B\u4EBA:{top:"#a85b45",bot:"#405778"},\u8FB2\u592B:{top:"#78934d",bot:"#79563b"},\u592A\u7A7A\u4EBA:{top:"#f5f5ef",bot:"#e8e9e7"},\u8239\u9577:{top:"#fffdf4",bot:"#20334d"},\u5217\u8ECA\u9577:{top:"#344a70",bot:"#24334d"},\u756B\u5BB6:{top:"#d9b98a",bot:"#354b69"},\u90F5\u5DEE:{top:"#3e8f4e",bot:"#1f1f24"},\u516C\u8ECA\u53F8\u6A5F:{top:"#a9cdea",bot:"#26304f"},\u5EFA\u7BC9\u5DE5\u4EBA:{top:"#4a5d7e",bot:"#3f4f6b"},\u6E05\u6F54\u968A\u54E1:{top:"#c6e03a",bot:"#2c3a5c"},\u8B66\u5BDF:{top:"#2c4a86",bot:"#1f2c4f"},\u6D88\u9632\u54E1:{top:"#363b48",bot:"#363b48"},\u91AB\u751F:{top:"#bfe0f2",bot:"#3b4a66"},\u8B77\u58EB:{top:"#8fc9e8",bot:"#8fc9e8"},\u5EDA\u5E2B:{top:"#f7f7f4",bot:"#1f1f24"}},zo=m("#f5c234",{roughness:.35}),Br=m("#f27a24",{roughness:.6,side:i.DoubleSide}),Vr=m("#eef3f6",{roughness:.25,metalness:.3}),Dr=m("#e2c98c",{roughness:.9,flatShading:!0}),Mn=m("#b99a5a",{roughness:.9}),Ao=m("#fbfbf8",{roughness:.7}),gn=m("#ffffff",{roughness:.55,side:i.DoubleSide,emissive:"#6a6e72"}),Bo=m("#d9dde2",{roughness:.6}),qr=m("#9aa3ad",{roughness:.4});function Nr(e,t){let o=document.createElement("canvas");o.width=o.height=e,t(o.getContext("2d"),e);let n=new i.CanvasTexture(o);return n.colorSpace=i.SRGBColorSpace,n}function Lr(e){let{head:t,body:o,HR:n,B:r,H:s}=e,a={},u=(f,d)=>{if(d<=f[0][0])return f[0][1];for(let R=1;R<f.length;R++)if(d<=f[R][0]){let[w,T]=f[R-1],[S,k]=f[R];return T+(k-T)*(d-w)/(S-w)}return f[f.length-1][1]},l=[[.155*s,.136*r],[.24*s,.13*r],[.3*s,.11*r],[.335*s,.08*r]],E=[[.165*s,.149*r],[.2*s,.148*r],[.25*s,.143*r],[.29*s,.128*r],[.315*s,.106*r]],p=f=>u(l,f),h=f=>u(E,f),y=(f,d,R,w,T=.0015,S=p)=>c(f,new i.CylinderGeometry(S(d+R/2)+T,S(d-R/2)+T,R,40,1,!0),w,[0,d,0]),g=(f,d)=>{let R=[];for(let w of e.legsP){let{L:T,rt:S,rb:k}=w.userData,F=new i.Group;w.add(F);let Ee=-T*.62,K=S+(k-S)*((-Ee-.005)/T);c(F,new i.CylinderGeometry(K+.0015,K+.0015,.018,12,1,!0),f,[0,Ee,0]),d&&c(F,new i.CylinderGeometry(K+.0025,K+.0025,.006,12,1,!0),d,[0,Ee,0]),R.push(F)}return R},x=(f,d,R,w,T=1)=>{let S=[];for(let k=0;k<=10;k++){let F=k/10,Ee=f+(R-f)*F,K=d+(w-d)*F,B=p(K)+.007;S.push(new i.Vector3(Ee,K,T*Math.sqrt(Math.max(0,B*B-Ee*Ee))))}return new i.CatmullRomCurve3(S)};{let f=new i.Group;f.position.y=n*.05,f.rotation.x=-.08,t.add(f);let d=n*1.16,R=1.32;c(f,new i.SphereGeometry(d,18,9,0,Math.PI*2,0,R),zo);let w=d*Math.cos(R),T=c(f,new i.CylinderGeometry(d*1.08,d*1.1,.012,18),zo,[0,w,.012],[0,0,0],[1,1,1.12]);c(f,new i.TorusGeometry(d*1.005,.011,4,15,Math.PI),zo,[0,0,0],[0,Math.PI/2,0]),c(f,new i.SphereGeometry(1,8,6),m("#ffffff",{roughness:.3}),[0,d*.72,d*.69],[-.8,0,0],[.022,.016,.004]);let S=new i.Group;o.add(S);let k=[[.143*r,.165*s],[.142*r,.2*s],[.137*r,.25*s],[.122*r,.29*s],[.1*r,.315*s]].map(([F,Ee])=>new i.Vector2(F+.006,Ee));c(S,new i.LatheGeometry(k,40),Br);for(let F of[.205,.255])y(S,F*s,.014,Vr,.0075,h);a.\u5DE5\u7A0B\u5E3D=[f,S]}{let f=new i.Group;f.position.y=n*.46,t.add(f),c(f,new i.ConeGeometry(n*1.95,n*.78,18,1,!0),Dr,[0,n*.39,0]),c(f,new i.CircleGeometry(n*1.95,18),Mn,[0,0,0],[Math.PI/2,0,0]);for(let d of[.35,.65])c(f,new i.TorusGeometry(n*1.95*(1-d),.006,5,18),Mn,[0,n*.78*d,0],[Math.PI/2,0,0]);a.\u6597\u7B20=[f]}{let f=new i.Group;f.position.y=n*.72,f.rotation.x=-.06,t.add(f),c(f,new i.CylinderGeometry(n*.86,n*.9,n*.42,14),Ao,[0,n*.15,0]),c(f,new i.SphereGeometry(n*.62,9,7),Ao,[0,n*.62,0],[0,0,0],[1,.85,1]);for(let d=0;d<6;d++){let R=d/6*Math.PI*2;c(f,new i.SphereGeometry(n*.42,8,6),Ao,[Math.cos(R)*n*.52,n*.5,Math.sin(R)*n*.52],[0,0,0],[1,.9,1])}a.\u5EDA\u5E2B\u5E3D=[f]}{let f=new i.Group;f.position.y=n*.52,f.rotation.x=-.12,t.add(f);let d=m("#c4262e",{roughness:.85}),R=m("#f6f1e6",{roughness:.9});c(f,new i.TorusGeometry(n*1,n*.24,10,26),R,[0,0,0],[Math.PI/2,0,0],[1,.92,1]),c(f,new i.CylinderGeometry(n*.55,n*.95,n*.8,18),d,[0,n*.4,0]);let w=new i.Group;w.position.set(0,n*.78,0),w.rotation.z=-.75,f.add(w),c(w,new i.CylinderGeometry(n*.1,n*.55,n*.8,16),d,[0,n*.32,0]),c(w,new i.SphereGeometry(n*.2,10,8),R,[0,n*.76,0]),a.\u8056\u8A95\u5E3D=[f]}{let f=new i.Group;o.add(f);let d=[[.07*r,.34*s],[.105*r,.315*s],[.13*r,.27*s],[.142*r,.2*s],[.146*r,.12],[.152*r,.03],[.156*r,-.035]].map(([w,T])=>new i.Vector2(w+.008,T));c(f,new i.LatheGeometry(d,40),gn),c(f,new i.TorusGeometry(.162*r,.006,4,20),Bo,[0,-.035,0],[Math.PI/2,0,0]);let R=w=>{let T=.15;for(let S=1;S<d.length;S++)if(w>=d[S].y){let k=d[S-1],F=d[S],Ee=(w-F.y)/(k.y-F.y);T=F.x+(k.x-F.x)*Ee;break}return T};c(f,new i.BoxGeometry(.006,.36*s+.035,.004),Bo,[0,(.32*s-.035)/2,R(.15)*1+.002],[-.06,0,0]);for(let w of[.24*s,.16*s])c(f,new i.SphereGeometry(.009,8,6),qr,[.016,w,R(w)+.004]);c(f,new i.BoxGeometry(.05*r,.035,.004),Bo,[-.07*r,.08,R(.08)*.94+.003],[0,-.48,0]),a.\u767D\u888D=[f]}let G=(f,d,R)=>{let w=new i.Group;o.add(w);let T=m(f,{roughness:.6}),S=m(d,{roughness:.6});c(w,new me(.19*R*r,.19*R*s,.08*R,3,.025),T,[0,.235*s,-.17*r]),c(w,new me(.13*R*r,.06*R,.022,2,.01),S,[0,.19*s,-.215*r]);for(let k of[-1,1])c(w,new i.TorusGeometry(.11*r,.011,4,10,Math.PI*1.1),S,[k*.06*r,.24*s,-.02],[0,Math.PI/2,-.1],[1,1.1,1]);return w};{let f=new i.Group;f.position.y=n*.05,t.add(f);let d=n*1.14,R=1.32;c(f,new i.SphereGeometry(d,18,9,0,Math.PI*2,0,R),m("#f7cc2e",{roughness:.6})),c(f,new i.CylinderGeometry(d*1.32,d*1.34,.012,18),m("#f7cc2e",{roughness:.6}),[0,d*Math.cos(R),0]),c(f,new i.TorusGeometry(d*Math.sin(R)*1.01,.008,6,36),m("#e2a91c"),[0,d*Math.cos(R)+.008,0],[Math.PI/2,0,0]),a["\u5C0F\u9EC3\u5E3D\uFF0B\u66F8\u5305"]=[f,G("#e04a3c","#b83a2e",1)]}a.\u80CC\u5305=[G("#35537e","#26405f",1.08)];let I=new i.Group;I.position.y=-.125*s,e.armR.add(I),e.hold=I;{let f=new i.Group;f.scale.setScalar(1.45),f.position.z=.015,I.add(f);let d=m("#c49a5c",{roughness:.9}),R=m("#9b7440",{roughness:.9});c(f,new i.CylinderGeometry(.055,.045,.055,9,1,!0),m("#c49a5c",{roughness:.9,side:i.DoubleSide}),[0,-.06,.01]),c(f,new i.CircleGeometry(.045,18),R,[0,-.087,.01],[-Math.PI/2,0,0]);for(let w of[-.075,-.055,-.04])c(f,new i.TorusGeometry(.052,.003,4,12),R,[0,w,.01],[Math.PI/2,0,0]);c(f,new i.TorusGeometry(.05,.006,4,10,Math.PI),R,[0,-.035,.01]);for(let[w,T,S]of[[-.02,0,"#5aa852"],[.018,.02,"#4c9a45"],[0,0,"#e5543f"]])c(f,new i.SphereGeometry(.024,8,6),m(S,{roughness:.7}),[w,-.034,.01+T]);a.\u83DC\u7C43=[f]}{let f=new i.Group;I.add(f);let d=e.HB+.3*s-.125*s-.005,R=m("#7a5234",{roughness:.6});c(f,new i.CylinderGeometry(.013,.012,d,8),R,[0,-d/2,.03]),c(f,new i.TorusGeometry(.026,.012,4,8,Math.PI),R,[0,0,.004],[0,Math.PI/2,0]),a.\u62D0\u6756=[f]}let q=(f,d,R,w,T=.008)=>c(f,new i.TorusGeometry(d,T,4,20),w,[0,R,0],[Math.PI/2,0,0]),W=(f,d)=>{let R=[];for(let w of[e.legL,e.legR]){let T=w.userData.L,S=new i.Group;w.add(S);let k=(e.pants?.047:.036)*e.B/(e.B/(e.kind==="\u53D4\u53D4"?1.12:1))+.004;q(S,k,-T*.62,f,.0075),d&&q(S,k,-T*.62-.016,d,.006),R.push(S)}return R},z=(f,d,R)=>{let w=new i.Group;return c(w,new i.SphereGeometry(f,18,9,0,Math.PI*2,0,d),R),w},N=(f,d,R,w,T=.15)=>{let k=c(new i.Group,new i.CylinderGeometry(f,f,.011,12,1,!1,-Math.PI/2,Math.PI),d).parent;return k.position.set(0,R,w),k.rotation.x=T,k},Y=m("#e9eef2",{roughness:.25,metalness:.35}),$=m("#f1c24a",{roughness:.3,metalness:.55});{let f=m("#c6e03a",{roughness:.6}),d=[],R=z(n*1.12,1.3,f);R.position.y=n*.05,t.add(R),R.add(N(n*.62,f,n*1.12*Math.cos(1.3),n*1.12*Math.sin(1.3)*.62)),d.push(R);let w=new i.Group;o.add(w),y(w,.205*s,.016,Y),y(w,.25*s,.016,Y),d.push(w,...g(Y));let T=new i.Group;I.add(T);let S=e.HB+.3*s-.125*s,k=m("#8a6a44",{roughness:.7});c(T,new i.CylinderGeometry(.009,.009,S+.02,8),k,[0,-S/2+.01,.045],[.18,0,0]),c(T,new me(.11,.035,.03,2,.01),m("#3f6b3a",{roughness:.8}),[0,-S+.02,.045+S*.09]),c(T,new i.BoxGeometry(.1,.03,.024),m("#e7c86a",{roughness:.95}),[0,-S-.006,.045+S*.09]),d.push(T),a.\u6E05\u6F54\u968A\u54E1=d}{let f=m("#22305a",{roughness:.6}),d=m("#17181d",{roughness:.35}),R=[],w=new i.Group;w.position.y=n*.72,w.rotation.x=-.08,t.add(w),c(w,new i.CylinderGeometry(n*1.17,n*.98,n*.36,16),f,[0,n*.16,0]),c(w,new i.CylinderGeometry(n*1,n*1,n*.12,16),d,[0,-n*.02,0]),w.add(N(n*.6,d,-n*.07,n*.62,.32)),c(w,new i.SphereGeometry(1,8,6),$,[0,n*.2,n*1.07],[0,0,0],[.022,.025,.008]),R.push(w);let T=new i.Group;o.add(T);let S=.13*r+.004;q(T,S,.16*s,d,.009),c(T,new i.BoxGeometry(.026,.02,.008),$,[0,.16*s,S+.006]);let k=c(T,new i.CylinderGeometry(.018,.018,.006,8),$,[.055*r,.265*s,.124*r],[Math.PI/2-.35,0,0]);R.push(T),a.\u8B66\u5BDF=R}{let f=[],d=new i.Group;d.position.set(0,n*1.02,n*.18),d.rotation.x=-.35,t.add(d),c(d,new me(n*1.05,n*.32,n*.5,2,.012),m("#ffffff",{roughness:.6}));let R=m("#e5484d");c(d,new i.BoxGeometry(.044,.012,.005),R,[0,0,n*.255]),c(d,new i.BoxGeometry(.012,.044,.005),R,[0,0,n*.255]),f.push(d);let w=new i.Group;o.add(w);let T=m("#ffffff",{roughness:.5});for(let F of[-1,1])c(w,new i.TubeGeometry(x(F*.06*r,.335*s,0,.275*s),14,.0055,6,!1),T);let S=.235*s,k=p(S)+.003;c(w,new me(.045,.04,.006,2,.003),m("#7fb7d8",{roughness:.6}),[.055*r,S,k-.004],[-.1,0,0]),c(w,new i.CylinderGeometry(.004,.004,.04,8),m("#3f6fd0",{roughness:.4}),[.065*r,S+.02,k-.001]),c(w,new me(.04,.018,.005,2,.003),T,[-.055*r,.255*s,p(.255*s)+.002],[-.15,0,0]),c(w,new i.CylinderGeometry(.012,.012,.005,8),m("#c9ced6",{metalness:.6,roughness:.25}),[-.06*r,.22*s,p(.22*s)+.004],[Math.PI/2-.1,0,0]),f.push(w),a.\u8B77\u58EB=f}{let f=[...a.\u767D\u888D||[]],d=new i.Group;o.add(d);let R=m("#3a3f4a",{roughness:.4});c(d,new i.TorusGeometry(.062,.006,4,12),R,[0,.335*s,.015],[Math.PI/2-.25,0,0]);for(let w of[-1,1]){let T=new i.CatmullRomCurve3([new i.Vector3(w*.05,.33*s,.055),new i.Vector3(w*.04,.27*s,.125*r),new i.Vector3(w*.012,.21*s,.15*r)]);c(d,new i.TubeGeometry(T,6,.005,4,!1),R)}c(d,new i.CylinderGeometry(.016,.016,.008,8),m("#c9ced6",{metalness:.6,roughness:.25}),[0,.205*s,.158*r],[Math.PI/2-.2,0,0]),f.push(d),a.\u91AB\u751F=f}let he=()=>{let f=new i.Group;o.add(f);let d=m("#d93a35",{roughness:.6,side:i.DoubleSide});c(f,new i.LatheGeometry([[.046,.362*s],[.07*r,.35*s],[.088*r,.333*s],[.098*r,.322*s]].map(([B,V])=>new i.Vector2(B+.006,V)),36),d);let R=[],w=[],T=8,S=.33*s,k=.25*s,F=.055*r;for(let B=0;B<=T;B++){let V=S+(k-S)*B/T,X=F*(1-B/T);for(let ce=0;ce<=T;ce++){let ee=-X+2*X*ce/T,D=p(V)+.005;R.push(ee,V,Math.sqrt(Math.max(0,D*D-ee*ee)))}}for(let B=0;B<T;B++)for(let V=0;V<T;V++){let X=B*(T+1)+V;w.push(X,X+T+1,X+1,X+1,X+T+1,X+T+2)}let Ee=new i.BufferGeometry;Ee.setAttribute("position",new i.Float32BufferAttribute(R,3)),Ee.setIndex(w),Ee.computeVertexNormals();let K=new i.Mesh(Ee,d);return K.castShadow=!0,f.add(K),f},se=(f,d,R,w,T,S,k,F)=>{let Ee=[],K=[];for(let ce=0;ce<=6;ce++){let ee=R+(w-R)*ce/6;for(let D=0;D<=2;D++){let oe=d+S*(R-ee)+(D/2-.5)*T,O=p(ee)+F;Ee.push(oe,ee,Math.sqrt(Math.max(0,O*O-oe*oe)))}}for(let ce=0;ce<6;ce++)for(let ee=0;ee<2;ee++){let D=ce*3+ee;K.push(D,D+3,D+1,D+1,D+3,D+4)}let V=new i.BufferGeometry;V.setAttribute("position",new i.Float32BufferAttribute(Ee,3)),V.setIndex(K),V.computeVertexNormals();let X=new i.Mesh(V,k);return X.castShadow=!0,f.add(X),X},ne=()=>{let f=new i.Group;o.add(f);let d=m(["#3f86d6","#e5544b","#f2a33a","#4fae6a","#9a6fd1","#f07aa6","#2fb3a8","#f2c230"][Math.floor(Math.random()*8)],{roughness:.85,side:i.DoubleSide}),R=m("#f4f1ea",{roughness:.85,side:i.DoubleSide}),w=.03*r,T=.322*s;c(f,new i.SphereGeometry(1,8,6),d,[w,T,p(T)+.008],[0,0,0],[.02,.018,.012]);for(let[S,k,F]of[[-.006,.08*s,-.12],[.016,.065*s,.18]])se(f,w+S,T-.008,T-.008-k,.028,F,d,.006),se(f,w+S+F*(k*.75),T-.008-k*.7,T-.008-k*.82,.029,F,R,.0075);return f};a.\u9818\u5DFE=[ne()];{let f=new i.Group;o.add(f);let d=m("#c9ced6",{roughness:.4});for(let R of[-1,1])for(let w of[.2,.24,.28])c(f,new i.SphereGeometry(.008,8,6),d,[R*.035*r,w*s,Math.sqrt(Math.max(0,p(w*s)**2-(.035*r)**2))+.003]);a.\u5EDA\u5E2B=[a.\u5EDA\u5E2B\u5E3D[0],f,he()]}{let f=new i.Group;I.add(f);let d=new i.Group;d.rotation.z=.25,f.add(d),c(d,new i.CylinderGeometry(.002,.002,.55,8),m("#ffffff"),[0,.275,0]);let R=Nr(128,(T,S)=>{T.fillStyle="#e9b777",T.fillRect(0,0,S,S);for(let[k,F,Ee]of[[0,14,"#cf7d45"],[22,10,"#f6dfae"],[38,14,"#d58a4e"],[58,10,"#f6dfae"],[74,14,"#cf7d45"],[94,10,"#f6dfae"],[110,18,"#c47a43"]])T.fillStyle=Ee,T.fillRect(0,k,S,F);T.fillStyle="#c9503a",T.beginPath(),T.ellipse(64,84,20,11,0,0,7),T.fill()}),w=c(d,new i.SphereGeometry(.11,12,9),new i.MeshStandardMaterial({map:R,roughness:.35}),[0,.66,0],[0,-.6,0],[1,1.1,1]);c(d,new i.ConeGeometry(.015,.025,10),m("#cf7d45"),[0,.54,0],[Math.PI,0,0]),f.userData.bob=w,a.\u6C23\u7403=[f]}{let f=m("#f2c230",{roughness:.5}),d=m("#d93a2f",{roughness:.35}),R=[],w=new i.Group;w.position.y=n*.04,t.add(w);let T=n*1.17,S=1.3;c(w,new i.SphereGeometry(T,18,9,0,Math.PI*2,0,S),d),c(w,new i.TorusGeometry(T*1.002,.012,4,15,2.4),d,[0,0,0],[0,Math.PI/2,(Math.PI-2.4)/2]),c(w,new i.CylinderGeometry(T*1.12,T*1.18,.012,18),d,[0,T*Math.cos(S),-.03],[-.12,0,0],[1,1,1.25]),c(w,new me(.075,.07,.012,2,.006),$,[0,T*.7,T*.87],[-.68,0,0]),R.push(w);let k=new i.Group;o.add(k);for(let F of[.205,.255])y(k,F*s,.022,f,.0015),y(k,F*s,.007,Y,.0025);R.push(k,...g(f,Y)),a.\u6D88\u9632\u54E1=R}{let f=m("#3e8f4e",{roughness:.6}),d=m("#2f6b3b",{roughness:.6}),R=[],w=z(n*1.12,1.3,f);w.position.y=n*.05,t.add(w),w.add(N(n*.62,f,n*1.12*Math.cos(1.3),n*1.12*Math.sin(1.3)*.62)),c(w,new i.SphereGeometry(1,8,6),m("#f2c230"),[0,n*.75,n*.8],[-.8,0,0],[.02,.02,.005]),R.push(w);let T=new i.Group;o.add(T),c(T,new i.TubeGeometry(x(.12*r,.2*s,-.07*r,.335*s),20,.007,6,!1),d),c(T,new i.TubeGeometry(x(.12*r,.2*s,-.07*r,.335*s,-1),20,.007,6,!1),d),c(T,new me(.04,.085,.11,2,.012),d,[.158*r,.18*s,.02]),c(T,new me(.012,.04,.09,2,.005),m("#f2c230"),[.18*r,.195*s,.02]),R.push(T),a.\u90F5\u5DEE=R}{let f=m("#26304f",{roughness:.55}),d=m("#17181d",{roughness:.35}),R=[],w=new i.Group;w.position.y=n*.72,w.rotation.x=-.08,t.add(w),c(w,new i.CylinderGeometry(n*1.12,n*.98,n*.32,16),f,[0,n*.14,0]),c(w,new i.CylinderGeometry(n*1,n*1,n*.1,16),m("#f4f4f2",{roughness:.5}),[0,-n*.03,0]),w.add(N(n*.58,d,-n*.08,n*.6,.3)),R.push(w);let T=new i.Group;o.add(T);let S=.27*s;c(T,new me(.024,.085,.008,2,.004),m("#d6453d",{roughness:.5}),[0,S,p(S)+.004],[-.22,0,0]),c(T,new me(.03,.02,.01,2,.004),m("#d6453d",{roughness:.5}),[0,.322*s,p(.322*s)+.002],[-.6,0,0]),R.push(T),a.\u516C\u8ECA\u53F8\u6A5F=R}{let f=m("#7a5234",{roughness:.7}),d=[a.\u5DE5\u7A0B\u5E3D[0],a.\u5DE5\u7A0B\u5E3D[1]],R=new i.Group;o.add(R),y(R,.14*s,.024,f,.004,()=>.13*r);for(let T of[-1,1])c(R,new me(.045,.05,.025,2,.008),m("#8d6340",{roughness:.7}),[T*.09*r,.12*s,.13*r*.85]);d.push(R);let w=new i.Group;I.add(w),c(w,new i.CylinderGeometry(.008,.008,.11,8),f,[0,-.03,.03]),c(w,new me(.06,.025,.025,2,.006),m("#9aa3ad",{roughness:.3,metalness:.6}),[0,.025,.03]),d.push(w),a.\u5EFA\u7BC9\u5DE5\u4EBA=d}{let f=new i.Group;e.root.add(f);let d=m("#3b3f4a",{roughness:.4,metalness:.3}),R=m(["#5b8fd0","#e58fb0","#7cc08a"][Math.floor(Math.random()*3)],{roughness:.6,side:i.DoubleSide}),w=e.HB+.3*s-.054*s,T=.107*s+.01;c(f,new i.CylinderGeometry(.011,.011,.3*e.W,8),d,[0,w,T],[0,0,Math.PI/2]);for(let S of[-1,1]){c(f,new i.TubeGeometry(new i.CatmullRomCurve3([new i.Vector3(S*.13,w,T),new i.Vector3(S*.12,.2,.3),new i.Vector3(S*.11,.045,.46)]),12,.008,6,!1),d),c(f,new i.CylinderGeometry(.008,.008,.24,8),d,[S*.11,.08,.33],[Math.PI/2,0,0]);for(let k of[.24,.46]){let F=c(f,new i.CylinderGeometry(.042,.042,.02,8),m("#26272d",{roughness:.6}),[S*.12,.042,k],[0,0,Math.PI/2]);(e.wheels=e.wheels||[]).push(F)}}c(f,new i.SphereGeometry(.13,10,6,0,Math.PI*2,Math.PI/2,Math.PI/2),R,[0,.21,.36],[0,0,0],[.95,.75,1.25]),c(f,new i.TorusGeometry(.13,.01,4,14),R,[0,.21,.36],[Math.PI/2,0,0],[.95,1.25,1]),c(f,new i.SphereGeometry(.13,10,6,Math.PI*.5,Math.PI,0,Math.PI/2),R,[0,.21,.31],[0,0,0],[.95,.9,1]),c(f,new i.SphereGeometry(.04,8,6),e.mats.mSkin,[0,.235,.4]),a.\u5B30\u5152\u8ECA=[f]}{let f=new i.Group;f.position.set(-.34*e.W,0,.16),e.root.add(f);let d=m("#c98a4b",{roughness:.7}),R=m("#f5ead8",{roughness:.8}),w=m("#5a3a26",{roughness:.7});c(f,new i.CapsuleGeometry(.045,.11,4,12),d,[0,.105,0],[Math.PI/2,0,0]),c(f,new i.SphereGeometry(.038,8,6),R,[0,.1,.065]);let T=new i.Group;T.position.set(0,.165,.095),f.add(T),c(T,new i.SphereGeometry(.05,8,6),d),c(T,new i.SphereGeometry(1,8,6),R,[0,-.012,.042],[0,0,0],[.028,.022,.03]),c(T,new i.SphereGeometry(.009,8,6),m("#2b2433"),[0,-.004,.072]);for(let K of[-1,1])c(T,new i.SphereGeometry(.007,8,6),ao,[K*.02,.012,.042]),c(T,new i.SphereGeometry(1,8,6),w,[K*.042,.005,-.005],[0,0,K*.35],[.016,.036,.012]);c(f,new i.TorusGeometry(.035,.007,4,9),m("#e5544b"),[0,.135,.08],[Math.PI/2-.5,0,0]);let S=[];for(let[K,B]of[[.028,.06],[-.028,.06],[.028,-.06],[-.028,-.06]]){let V=new i.Group;V.position.set(K,.09,B),f.add(V),c(V,new i.CylinderGeometry(.012,.011,.07,8),d,[0,-.04,0]),c(V,new i.SphereGeometry(.014,8,6),R,[0,-.075,.004]),S.push(V)}let k=c(f,new i.CapsuleGeometry(.008,.05,4,6),d,[0,.14,-.1],[-.7,0,0]),F=new i.BufferGeometry().setFromPoints([new i.Vector3,new i.Vector3]),Ee=new i.Line(F,new i.LineBasicMaterial({color:"#d6453d"}));e.root.add(Ee),e.dog={dog:f,legs:S,tail:k,leash:Ee},a.\u905B\u72D7=[f,Ee]}let P=e.mHair,J={};{let f=st(n,P,{front:.5,side:-.3,faceW:1.3,puff:1.06,ear:.4});t.add(f);let d=c(t,new i.TorusGeometry(.03,.011,4,8),m("#e5544b"),[0,n*.15,-n*1.06],[0,0,0]),R=c(t,new i.SphereGeometry(1,8,6),P,[0,-n*.25,-n*1.2],[.35,0,0],[.045,.13,.045]);J.\u99AC\u5C3E=[f,d,R]}{let f=st(n,P,{front:.5,side:-.3,faceW:1.3,puff:1.06,ear:.4});t.add(f);let d=c(t,new i.SphereGeometry(n*.48,9,7),P,[0,n*.95,-n*.55]);d.userData.top=1;let R=c(t,new i.SphereGeometry(n*.42,9,7),P,[0,n*.1,-n*1.1]);R.userData.low=1,J.\u4E38\u5B50\u982D=[f,d,R]}{let f=st(n,P,{front:.6,side:-.35,faceW:1.35,puff:1.025,ear:.5});t.add(f),J.\u5E73\u982D=[f]}J.\u77ED\u9AEE=[st(n,P,{front:.5,side:-.42,faceW:1.3,puff:1.06,ear:.45})],J.\u9577\u9AEE=[st(n,P,{front:.38,side:-1.3,faceW:1.25,puff:1.08,ys:1.6})],J.\u9B91\u4F2F\u982D=[st(n,P)],J.\u5074\u5206=[st(n,P,{front:.5,side:-.45,faceW:1.3,puff:1.06,ear:.4,tilt:.2})];{let f=st(n,P,{front:.55,side:-.35,faceW:1.3,puff:1.03,ear:.4}),d=[f],R=7,w=()=>(R=R*16807%2147483647,R/2147483647);for(let[T,S]of[[1.45,3],[1.15,8],[.85,12],[.55,14],[.25,13],[-.05,10]])for(let k=0;k<S;k++){let F=(k+w()*.5)/S*Math.PI*2-Math.PI;if(Math.abs(F)<1.15&&T<.8||Math.abs(Math.abs(F)-1.57)<.32&&T<.35)continue;let Ee=new i.Mesh(new i.SphereGeometry(n*.21,8,6),P);Ee.castShadow=!0,Ee.position.set(Math.sin(F)*Math.cos(T)*n*1.06,Math.sin(T)*n*1.06,Math.cos(F)*Math.cos(T)*n*1.06),T>.3&&(Ee.userData.top=1),d.push(Ee)}J.\u6372\u9AEE=d}{let f=st(n,P,{front:.5,side:-.3,faceW:1.3,puff:1.05,ear:.4}),d=[f];for(let[R,w,T,S]of[[0,1.02,-.15,.4],[-.8,.68,-.12,.36],[.8,.68,-.12,.36]]){let k=new i.Mesh(new i.SphereGeometry(n*S,8,6),P);k.position.set(R*n,w*n,T*n),k.castShadow=!0,k.userData.top=1,d.push(k)}J.\u4E09\u9846\u4E38\u5B50=d}for(let f of["\u77ED\u9AEE","\u9577\u9AEE","\u9B91\u4F2F\u982D","\u5074\u5206","\u6372\u9AEE","\u4E09\u9846\u4E38\u5B50"])for(let d of J[f])d.parent||t.add(d);e.hairs=J;{let f=m("#f7f7f0"),d=m("#22354e"),R=m("#d6a747"),w=m("#b83c45"),T=m("#282b35"),S=K=>{let B=new i.Group;return K.add(B),B},k=(K,B,V,X,ce,ee,D,oe)=>c(K,new me(B,V,X,2,.006),ce,[ee,D,oe]),F=(K,B,V,X,ce,ee,D,oe)=>c(K,new i.CylinderGeometry(B,V,X,24),ce,[ee,D,oe]),Ee=(K,B,V,X)=>{F(K,.174,.163,.055,B,0,.128,0),F(K,.165,.165,.025,V,0,.09,0),c(K,new i.SphereGeometry(1,20,10),X,[0,.077,.105],[0,0,0],[.15,.012,.105]),c(K,new i.SphereGeometry(.018,12,8),R,[0,.108,.165])};{let K=S(t),B=S(o);c(K,new i.SphereGeometry(.193,32,20),m("#b8e4f4",{transparent:!0,opacity:.18,depthWrite:!1,roughness:.12}),[0,0,0]),c(K,new i.TorusGeometry(.158,.021,8,28),f,[0,-.108,0],[Math.PI/2,0,0]);for(let V of[-1,1])c(K,new i.SphereGeometry(.041,12,8),f,[V*.18,0,0]);k(B,.17,.21,.09,f,0,.235*s,-.14*r);for(let V of[-1,1])F(B,.037,.037,.18,m("#9ba9b7"),V*.07,.23*s,-.19*r);k(B,.105,.07,.025,d,0,.25*s,.13*r);for(let V=0;V<3;V++)k(B,.017,.014,.012,[w,R,f][V],(V-1)*.029,.25*s,.15*r);a.\u592A\u7A7A\u4EBA=[K,B]}{let K=S(t),B=S(o);Ee(K,f,d,T);for(let V of[-1,1]){k(B,.065,.016,.06,d,V*.105*r,.315*s,0);for(let X=0;X<3;X++)k(B,.009,.019,.062,R,V*.105*r+(X-1)*.018,.318*s,0)}for(let V of[-1,1])for(let X=0;X<3;X++)c(B,new i.SphereGeometry(.009,8,6),R,[V*.045,.2*s+X*.036,.137*r-X*.008]);a.\u8239\u9577=[K,B]}{let K=S(t),B=S(o);Ee(K,d,w,T),k(B,.07,.065,.018,f,0,.31*s,.105*r),k(B,.025,.085,.018,w,0,.273*s,.13*r);for(let V=0;V<3;V++)c(B,new i.SphereGeometry(.009,8,6),R,[0,.18*s+V*.025,.14*r]);k(B,.045,.024,.015,R,.07*r,.28*s,.11*r),a.\u5217\u8ECA\u9577=[K,B]}{let K=S(t),B=S(o),V=S(e.armL),X=S(e.armR);c(K,new i.SphereGeometry(1,24,12),m("#8b1826"),[.015,.133,0],[0,0,-.16],[.174,.055,.164]),F(K,.012,.016,.035,m("#8b1826"),.025,.185,0);for(let ce=0;ce<5;ce++)c(B,new i.SphereGeometry(1,8,6),m(["#e55a55","#e6bd3b","#368ec7","#5da56a","#9563bd"][ce]),[(ce%3-1)*.047,.16*s+Math.floor(ce/3)*.065,.13*r],[0,0,ce],[.019,.013,.005]);c(V,new i.SphereGeometry(1,20,12),m("#b68a58"),[0,-.13*s,.055],[0,0,0],[.077,.052,.013]);for(let ce=0;ce<5;ce++){let ee=ce*1.1;c(V,new i.SphereGeometry(.012,8,6),m(["#e55a55","#e6bd3b","#368ec7","#5da56a","#9563bd"][ce]),[.05*Math.cos(ee),-.13*s+.034*Math.sin(ee),.067])}F(X,.005,.006,.13,m("#805333"),0,-.12*s,.035),c(X,new i.ConeGeometry(.013,.035,10),m("#344b80"),[0,-.12*s+.08,.035]),a.\u756B\u5BB6=[K,B,V,X]}}{let f=new i.Group;t.add(f);let d=m("#a97840"),R=m("#573b2b");c(f,new i.SphereGeometry(1,24,12),d,[0,.1,0],[0,0,0],[.225,.025,.19]),c(f,new i.CylinderGeometry(.108,.135,.09,24),d,[0,.155,0]),c(f,new i.CylinderGeometry(.137,.137,.022,24),R,[0,.122,0]);for(let k of[-1,1])c(f,new i.SphereGeometry(1,16,8),d,[k*.16,.125,0],[0,0,k*.28],[.075,.025,.16]);let w=ne();w.traverse(k=>{k.isMesh&&(k.material=k.material.clone(),k.material.color.set("#e9d6a6"))});let T=new i.Group;I.add(T);let S=m("#aab6bc",{metalness:.35});c(T,new i.CylinderGeometry(.058,.043,.095,20,1,!0),m("#aab6bc",{side:i.DoubleSide,metalness:.35}),[0,-.09,.025]),c(T,new i.CircleGeometry(.043,20),S,[0,-.137,.025],[-Math.PI/2,0,0]),c(T,new i.CircleGeometry(.052,20),m("#fff8e8"),[0,-.052,.025],[-Math.PI/2,0,0]),c(T,new i.TorusGeometry(.058,.004,8,20,Math.PI),S,[0,-.043,.025]),a.\u7267\u5834\u4E3B\u4EBA=[f,w,T]}{let f=new i.Group;o.add(f);let d=m("#678a60"),R=m("#3e6144"),w=m("#d3c095");for(let T of[-1,1]){let S=new i.BufferGeometry;S.setAttribute("position",new i.Float32BufferAttribute([T*.024*r,.354*s,.052*r,T*.078*r,.339*s,.068*r,T*.046*r,.299*s,.112*r,T*.011*r,.329*s,.091*r],3)),S.setIndex(T===1?[0,2,1,0,3,2]:[0,1,2,0,2,3]),S.computeVertexNormals(),c(f,S,R);let k=c(f,new me(.056*r,.043*s,.012,1,.003),d,[T*.064*r,.24*s,.118*r]);k.rotation.y=T*.39;let F=c(f,new me(.058*r,.014*s,.012,1,.003),R,[T*.064*r,.261*s,.118*r]);F.rotation.y=T*.39}c(f,new i.CapsuleGeometry(.004,.102*s,3,8),R,[0,.233*s,.134*r],[.15,0,0]);for(let T=0;T<3;T++)c(f,new i.SphereGeometry(.0045,7,5),w,[0,(.197+T*.035)*s,.141*r]);c(f,new me(.048*r,.016*s,.009,1,.003),w,[-.06*r,.283*s,.113*r],[0,-.32,0]),a.\u98FC\u80B2\u54E1=[Rn(t,n,m),f]}a.\u8FB2\u592B=[...a.\u6597\u7B20,...a.\u83DC\u7C43];{let T=function(S,k){let F=new i.BufferGeometry;F.setAttribute("position",new i.Float32BufferAttribute(S.flat(),3)),F.setIndex(S.length===3?[0,1,2]:[0,1,2,0,2,3]),F.computeVertexNormals(),c(d,F,k)},f=new i.Group;I.add(f),c(f,new me(.105,.145,.025,2,.004),m("#f6edda"),[0,-.035,.038]);for(let S of[.021,.055])c(f,new me(.113,.151,.009,2,.003),m("#356c59"),[0,-.035,S]);c(f,new me(.012,.151,.035,2,.003),m("#285343"),[-.051,-.035,.038]),c(f,new me(.061,.027,.003,2,.001),m("#e9c77c"),[.004,-.007,.061]);let d=new i.Group;o.add(d);let R=m("#e8f2f7",{side:i.DoubleSide}),w=m("#80abc8",{side:i.DoubleSide});T([[-.086*r,.268*s,.109*r],[-.041*r,.268*s,.132*r],[-.041*r,.216*s,.14*r],[-.086*r,.216*s,.116*r]],w),c(d,new i.CylinderGeometry(.005,.005,.047*s,10),m("#354a65"),[-.06*r,.272*s,.122*r],[0,0,-.12]),a.\u8001\u5E2B=[f,d]}e.acc=a}function Ur(e,t){(e.kid?["\u7121","\u5C0F\u9EC3\u5E3D\uFF0B\u66F8\u5305","\u9818\u5DFE","\u905B\u72D7","\u6C23\u7403"]:["\u7121","\u83DC\u7C43","\u62D0\u6756","\u80CC\u5305","\u905B\u72D7","\u5B30\u5152\u8ECA","\u9818\u5DFE","\u6E05\u6F54\u968A\u54E1","\u8B66\u5BDF","\u91AB\u751F","\u8B77\u58EB","\u6D88\u9632\u54E1","\u90F5\u5DEE","\u516C\u8ECA\u53F8\u6A5F","\u5EFA\u7BC9\u5DE5\u4EBA","\u5EDA\u5E2B","\u592A\u7A7A\u4EBA","\u8239\u9577","\u5217\u8ECA\u9577","\u756B\u5BB6","\u8FB2\u592B","\u7267\u5834\u4E3B\u4EBA","\u8001\u5E2B","\u98FC\u80B2\u54E1"]).includes(t)||(t="\u7121");let n=new Set(e.acc[t]||[]);for(let u of Object.values(e.acc))for(let l of u)l.visible=n.has(l);if(e.cur=t,e.hat=["\u5C0F\u9EC3\u5E3D\uFF0B\u66F8\u5305","\u6E05\u6F54\u968A\u54E1","\u8B66\u5BDF","\u6D88\u9632\u54E1","\u8B77\u58EB","\u90F5\u5DEE","\u516C\u8ECA\u53F8\u6A5F","\u5EFA\u7BC9\u5DE5\u4EBA","\u5EDA\u5E2B","\u592A\u7A7A\u4EBA","\u8239\u9577","\u5217\u8ECA\u9577","\u756B\u5BB6","\u8FB2\u592B","\u7267\u5834\u4E3B\u4EBA","\u98FC\u80B2\u54E1"].includes(t),yt()==="xmas"&&!e.hat){for(let u of e.acc.\u8056\u8A95\u5E3D)u.visible=!0;e.hat=!0}e.holding=["\u83DC\u7C43","\u62D0\u6756","\u6E05\u6F54\u968A\u54E1","\u905B\u72D7","\u5EFA\u7BC9\u5DE5\u4EBA","\u6C23\u7403","\u8FB2\u592B","\u7267\u5834\u4E3B\u4EBA","\u8001\u5E2B"].includes(t),e.push=t==="\u5B30\u5152\u8ECA";for(let u of e.sleeves)u.material=t==="\u91AB\u751F"?gn:e.mats.mTop;let r=!!Hn[t],s=r||!e.pantsTop?e.legsP:e.legsN;if(e.pantsTop){e.pantsTop.visible=r,e.skirt.visible=!r;for(let u of e.legsN)u.visible=!r;for(let u of e.legsP)u.visible=r;e.HB=r?.13:e.HB0}e.legL=s[0],e.legR=s[1];let a=Hn[t];a?(e.saved||(e.saved=[e.mats.mTop.color.getHex(),e.mats.mBot.color.getHex()]),e.mats.mTop.color.set(a.top),e.mats.mBot.color.set(a.bot)):e.saved&&(e.mats.mTop.color.setHex(e.saved[0]),e.mats.mBot.color.setHex(e.saved[1]),e.saved=null),xn(e,e.hairNow||"\u539F\u672C")}function xn(e,t){e.man&&["\u9577\u9AEE","\u9B91\u4F2F\u982D","\u4E38\u5B50\u982D","\u99AC\u5C3E","\u4E09\u9846\u4E38\u5B50"].includes(t)&&(t="\u539F\u672C"),!e.man&&e.kind!=="\u5C0F\u5B69"&&t==="\u5E73\u982D"&&(t="\u539F\u672C"),e.hairNow=t;for(let o of e.orig)o.visible=t==="\u539F\u672C";for(let o of e.buns)o.visible=t==="\u539F\u672C"&&!e.hat;for(let[o,n]of Object.entries(e.hairs))for(let r of n)r.visible=o===t&&!(r.userData.top&&e.hat)&&!(r.userData.low&&!e.hat)}function Wr(e){let t=e.mats.mHair.color,o=t.r*.3+t.g*.59+t.b*.11;e.mG.color.copy(t).lerp(new i.Color(o>.5?"#8d939b":"#ffffff"),o>.5?.45:.3)}var Fr=new i.MeshStandardMaterial({vertexColors:!0,roughness:.7,side:i.DoubleSide});function Vo(e){let t=[];e.traverse(o=>{o!==e&&!o.visible&&!o.userData.keep&&t.push(o)});for(let o of t)o.parent&&o.parent.remove(o)}function Do(e){let t=[];e.traverse(o=>t.push(o));for(let o of t){let n=o.children.filter(u=>u.isMesh&&!u.isSprite&&!u.userData.noMerge&&!u.children.length&&u.material&&!Array.isArray(u.material)&&!u.material.map&&!u.material.transparent&&u.visible);if(n.length<2)continue;let r=[];for(let u of n){u.updateMatrix();let l=u.geometry.index?u.geometry.toNonIndexed():u.geometry.clone();for(let g of Object.keys(l.attributes))g!=="position"&&g!=="normal"&&l.deleteAttribute(g);l.applyMatrix4(u.matrix);let E=u.material.color,p=u.material.emissive||E,h=l.attributes.position.count,y=new Float32Array(h*3);for(let g=0;g<h;g++)y[g*3]=Math.min(1,E.r+p.r*.5),y[g*3+1]=Math.min(1,E.g+p.g*.5),y[g*3+2]=Math.min(1,E.b+p.b*.5);l.setAttribute("color",new i.BufferAttribute(y,3)),r.push(l)}let s=yn(r,!1);if(!s)continue;for(let u of n)o.remove(u);let a=new i.Mesh(s,Fr);a.castShadow=!0,a.receiveShadow=!0,o.add(a)}}var io=.62;function Sn({kind:e,acc:t="\u7121",hair:o="\u539F\u672C",glasses:n=null,skinColor:r=null,hairColor:s=null}){let a=Ar(e);Lr(a),a.mats.mSkin.color.set(r??ro(no.skin)),a.old||a.mats.mHair.color.set(s??ro(no.hair)),a.mats.mTop.color.set(ro(no.top)),a.mats.mBot.color.set(ro(no.bottom)),Ur(a,t),xn(a,o),a.glasses.visible=t==="\u8001\u5E2B"||(n??a.old),Wr(a),a.umb.userData.keep=1;for(let g of a.eyes)g.userData.noMerge=1;Or(a),Vo(a.root),Do(a.root);let u=new i.Group,l=new i.Group;l.scale.setScalar(io),l.add(a.root),u.add(l),a.root.position.set(0,0,0);let E=(a.kid?.5:.74)*io,p=new i.Mesh(new i.BoxGeometry(E*.6,E,E*.6),new i.MeshBasicMaterial({visible:!1}));p.position.y=E/2,u.add(p),a.ph=Math.random()*6,a.T=0,a.motion={sit:0,act:null,time:0,weight:0,requested:null,spent:!1,cover:0,talk:0,blush:1,yaw:0,target:new i.Vector3,origin:new i.Vector3,rotation:new i.Quaternion,ground:0};let y=(a.HB-Cn(a)+(a.skirt?.visible?0:a.legL.position.y-.032*a.W))*io*a.root.scale.y;return{obj:u,hit:p,h:E,d:a,kind:e,role:a.cur,kid:a.kid,old:a.old,man:a.man,sitDrop:y,get sitK(){return Bt(a.motion.sit)},receiveVisitSouvenir(g){if(!a.kid||a.old||g==="antlers")return!1;a.visitBalloons??=new Map;let x=a.visitBalloons.get(g);return x||(x=oo(g,.76),a.hold.add(x),a.visitBalloons.set(g,x)),a.visitBalloon&&(a.visitBalloon.visible=!1),a.visitBalloon=x,x.visible=!0,a.visitSouvenirLeft=36,a.acc.\u6C23\u7403?.[0]&&(a.acc.\u6C23\u7403[0].visible=!1),!0},canDo:g=>co(a,g,a.umb.visible),anim:(g,x)=>jr(a,g,x)}}function jr(e,t,o={}){e.T+=t;let n=e.T,r=o.walk,s=r?Math.sin(o.ph):0;e.hips.position.y=e.HB+(r?Math.abs(Math.cos(o.ph))*.015:0),e.body.rotation.z=r?Math.sin(o.ph)*.045:Math.sin(n*1.6+e.ph)*.015,e.legL.rotation.x=s*.6,e.legR.rotation.x=-s*.6;let a=!!(o.rain&&!e.push);e.umb.visible=a,e.push||o.pushCart?e.armL.rotation.x=e.armR.rotation.x=-1.1+s*.03:(e.armL.rotation.x=a?-.55+s*.05:-s*.7,e.armR.rotation.x=e.holding?s*.15:s*.7,e.armR.rotation.z=-.18),o.wave&&!e.push&&(e.armR.rotation.x=-.4,e.armR.rotation.z=-2.3+Math.sin(n*9)*.3);for(let l of e.armRigs)l.arm.position.copy(l.shoulder);e.head.position.y=.35*e.H+e.HR*.97,e.armL.rotation.y=e.armR.rotation.y=0,e.armL.rotation.z=.18,e.body.rotation.x=e.body.rotation.y=0,e.head.rotation.x=e.head.rotation.z=0,e.head.rotation.y=r||o.wave?0:Math.sin(n*.7+e.ph)*.25;let u=_r(e,t,o,a);if(e.visitSouvenirLeft>0&&(e.visitSouvenirLeft-=t,e.visitBalloon.rotation.z=.1+Math.sin(n*2)*.08,e.visitSouvenirLeft<=0&&(e.visitBalloon.visible=!1,e.cur==="\u6C23\u7403"&&e.acc.\u6C23\u7403?.[0]&&(e.acc.\u6C23\u7403[0].visible=!0))),(e.visitSouvenirLeft>0||o.balloonReach>0)&&(e.armR.rotation.x=-.53-.45*(o.balloonReach||0)+s*.07,e.armR.rotation.z=-.26),Zr(e,t,o.face,u),e.holdL.quaternion.copy(e.armL.quaternion).invert(),e.hold.quaternion.copy(e.armR.quaternion).invert(),Kr(e,u),e.push&&e.wheels)for(let l of e.wheels)l.rotation.x+=r?t*6:0;if(e.cur==="\u905B\u72D7"){let l=e.dog;l.legs.forEach((x,G)=>x.rotation.x=r?Math.sin(o.ph*1.3+(G%3?0:Math.PI))*.6:0),l.tail.rotation.z=Math.sin(n*9)*.5;let E=e.motion,p=e.root.getWorldPosition(E.origin).y;l.dog.position.y=E.sit>0?(E.ground-p)/(io*e.root.scale.y):0,e.root.updateMatrixWorld(!0);let h=new i.Vector3(0,-.12*e.H,0);e.armR.localToWorld(h),e.root.worldToLocal(h);let y=new i.Vector3(0,.15,.1);l.dog.localToWorld(y),e.root.worldToLocal(y);let g=l.leash.geometry.attributes.position;g.setXYZ(0,h.x,h.y,h.z),g.setXYZ(1,y.x,y.y,y.z),g.needsUpdate=!0}if(e.cur==="\u6C23\u7403"){let l=e.acc.\u6C23\u7403&&e.acc.\u6C23\u7403[0];l&&l.userData.bob&&(l.userData.bob.position.x=Math.sin(n*1.7+e.ph)*.015)}}var Yr=new Set(["stand","look","sit","chat","whisper","pray","sweep","crouch","guard","handshake"]),Xr={pray:4,handshake:1.5},Gn=new Set(["\u62D0\u6756","\u83DC\u7C43","\u6C23\u7403"]),vn=new i.Vector3(0,-1,0),Bt=e=>e*e*(3-2*e),Ut=e=>i.MathUtils.clamp(e,0,1),Cn=e=>e.skirt?.visible?.027:.044;function co(e,t,o){return Yr.has(t)?t==="stand"||t==="look"?!0:o?!1:e.push?t==="chat":e.cur==="\u905B\u72D7"?t==="sit"||t==="chat":e.cur==="\u6E05\u6F54\u968A\u54E1"?t==="sweep"||t==="chat":Gn.has(e.cur)?t==="sit"||t==="chat"||t==="pray":t==="sweep"?!1:t==="guard"?e.cur==="\u8B66\u5BDF":t==="whisper"?e.kid&&!e.holding:e.holding?t==="sit"||t==="chat":!0:!1}function Or(e){let t=new Map;function o(r){let s=r.material;if(!t.has(s)){let a=s.color.clone().add((s.emissive||s.color).clone().multiplyScalar(.5));a.r=Math.min(1,a.r),a.g=Math.min(1,a.g),a.b=Math.min(1,a.b),t.set(s,m(a,{roughness:.7,side:i.DoubleSide}))}r.material=t.get(s),r.userData.noMerge=1}e.armRigs=[e.armL,e.armR].map(r=>{let[,s,a]=r.children;for(let l of[s,a])o(l);let u=c(r,new i.CapsuleGeometry(.023*e.W,.04*e.H,3,8),s.material);return u.visible=!1,u.userData.keep=u.userData.noMerge=1,{arm:r,sleeve:s,hand:a,forearm:u,shoulder:r.position.clone(),sleeveY:s.position.y,handY:a.position.y,start:new i.Vector3,reach:new i.Vector3,elbow:new i.Vector3,down:new i.Vector3,bend:new i.Vector3,dir:new i.Vector3,inverse:new i.Quaternion}});for(let r of[e.legL,e.legR]){let s=r.userData.L,{rt:a,rb:u}=r.userData,l=.51*s,[E,p]=[r.children[0],r.children.find(x=>x.position.y<-s)],h=i.MathUtils.lerp(a,u,.51);E.geometry.dispose(),E.geometry=new i.CylinderGeometry(a,h,l,8),E.position.y=-l/2-.005;let y=new i.Group;y.position.y=-l-.005;let g=r.children.filter(x=>x.isGroup&&x.visible);r.add(y),c(y,new i.CylinderGeometry(h,u,s-l,8),E.material,[0,-(s-l)/2,0]);for(let x of[p,...g])x.position.y-=y.position.y,y.add(x);o(E),r.userData.knee=y}if(e.skirt?.visible){o(e.skirt);let r=e.skirt.geometry,s=r.attributes.position,a=s.clone();for(let u=0;u<s.count;u++){let l=s.getY(u),E=Bt(Ut((.12-l)/.12)),p=s.getZ(u);a.setXYZ(u,s.getX(u)*(1+.05*E),l+.026*E*Math.max(0,p/.13),p+.065*E*Math.max(0,p/.13))}r.morphAttributes.position=[a],e.skirt.updateMorphTargets()}let n=e.acc[e.cur]?.[0];n?.parent===e.hold&&(e.poseProp={obj:n,position:n.position.clone(),rotation:n.rotation.clone()})}function lo(e,t,o){let{arm:n,sleeve:r,hand:s,forearm:a,handY:u,sleeveY:l,start:E,reach:p,elbow:h,down:y,bend:g,dir:x,inverse:G}=e;if(r.position.y=l,r.scale.y=1,s.position.set(0,u,0),a.visible=!!(t&&o>.001),!a.visible)return;E.copy(s.position).applyQuaternion(n.quaternion).add(n.position).lerp(t,o),p.copy(E).sub(n.position);let I=-u,q=i.MathUtils.clamp(p.length(),.035,I*1.21);x.copy(p).normalize(),E.copy(n.position).addScaledVector(x,q),g.set(Math.sign(n.position.x),-.65,.12),g.addScaledVector(x,-g.dot(x)).normalize();let W=q*.5,z=Math.max(I*.605,W+.001);h.copy(x).multiplyScalar(W).addScaledVector(g,Math.sqrt(z*z-W*W)*o),n.quaternion.setFromUnitVectors(vn,y.copy(h).normalize()),G.copy(n.quaternion).invert(),s.position.copy(E).sub(n.position).applyQuaternion(G),h.applyQuaternion(G),p.copy(s.position).sub(h),r.position.y=i.MathUtils.lerp(l,h.y*.55,o),r.scale.y=i.MathUtils.lerp(1,.7,o),a.position.copy(h).addScaledVector(p,.5),a.quaternion.setFromUnitVectors(vn,x.copy(p).normalize()),a.scale.y=p.length()/.086}function _r(e,t,o,n){let r=e.motion,s=!!(o.sit&&co(e,"sit",n));r.sit===0&&(r.ground=e.cur==="\u905B\u72D7"?e.root.getWorldPosition(r.origin).y:0),r.sit=Ut(r.sit+(s?t:-t)/.9);let a=Bt(r.sit),u=!o.walk&&!o.wave&&co(e,o.act,n)&&(!a||o.act==="sit"||o.act==="chat"||o.act==="look")?o.act:null;u!==r.requested&&(r.requested=u,r.spent=!1),!r.act&&u&&!r.spent&&(r.act=u,r.time=0,r.spent=!0),r.act&&(r.time+=t);let l=Xr[r.act]??1/0,E=!!(r.act&&u===r.act&&r.time<l),p=co(e,r.act,n);r.weight=Ut(r.weight+(E?t:-t)/.36),!r.weight&&!E&&(r.act=null);let h=p?Bt(r.weight):0,y=Math.min(r.time,l);r.talk=Ut(r.talk+(o.talk&&!e.push?t:-t)/.23);let g=!e.push&&!n&&!o.walk&&!o.wave;r.cover=Ut(r.cover+(o.cover&&g?t:-t)/.3);let x=Bt(r.talk),G=r.act==="look"||r.act==="chat"||r.act==="whisper"||r.act==="handshake"||r.act==="crouch",I=0;h&&G&&o.look&&(e.root.getWorldPosition(r.origin),e.root.getWorldQuaternion(r.rotation).invert(),r.target.set(o.look.x-r.origin.x,0,o.look.z-r.origin.z).applyQuaternion(r.rotation),r.target.lengthSq()>1e-5&&(I=i.MathUtils.clamp(Math.atan2(r.target.x,r.target.z),-.85,.85))),r.yaw=i.MathUtils.damp(r.yaw,I,7,t),e.head.rotation.y=i.MathUtils.lerp(e.head.rotation.y,r.yaw*.72,h&&G?h:0),h&&G&&!e.push&&(e.body.rotation.y=r.yaw*.23*h);let q=r.act==="crouch"?h:0;e.hips.position.y-=Cn(e)*a+q*(e.legL.userData.L*.24+.012);for(let J of[e.legL,e.legR]){let f=!!e.skirt?.morphTargetInfluences;J.position.z=(f?.026:0)*a,J.rotation.x=i.MathUtils.lerp(J.rotation.x,-1.39,a)-.76*q,J.userData.knee.rotation.x=(f?1.39:1.31)*a+1.46*q}e.skirt?.morphTargetInfluences&&(e.skirt.morphTargetInfluences[0]=Math.max(a,q*.67));let W=null,z=null,N=h,Y=0,$=0,he=.275*e.H,se=(J,f,d)=>new i.Vector3(J,f,d);switch(r.act){case"look":{let J=(y+e.ph%1.8)%(3.25+e.ph%1.65),f=J>2.15&&J<3.15;e.head.rotation.y+=h*(f?0:.18*Math.sin(y*1.45)),f&&(e.head.rotation.x+=h*.29*Math.sin((J-2.15)*Math.PI*2)**2),o.up&&(e.head.rotation.x-=h*o.up);break}case"chat":e.head.rotation.z-=r.yaw*.26*h*(1-x),e.head.rotation.x+=h*x*(.1+.055*Math.sin(y*3.5));break;case"whisper":e.body.rotation.z-=h*r.yaw*.33,e.head.rotation.z-=h*r.yaw*.2,e.head.rotation.x+=.15*h;break;case"pray":{let J=Ut((y-.35)/3.25);e.head.rotation.x+=h*.36*Math.sin(J*3*Math.PI)**2,h&&(e.armL.position.z=e.armR.position.z=.031*h,W=se(.027,he,.142),z=se(-.027,he,.142)),$=Gn.has(e.cur)?h:0;break}case"sweep":Y=h*Math.sin(y*4.6),e.body.rotation.y+=.31*Y,e.body.rotation.x+=.11*h,e.armR.rotation.x-=.31*h,e.armR.rotation.z+=.46*Y;break;case"crouch":e.head.rotation.x+=.19*h,e.body.rotation.x+=.13*h,e.armL.rotation.x-=.49*h,e.armR.rotation.x-=.49*h;break;case"guard":{e.head.rotation.y*=1-h,e.body.rotation.z*=1-h;let J=y%(8+e.ph%4),f=J>.55&&J<1.85?Bt(Math.sin((J-.55)*Math.PI/1.3)):0;f>.001&&(N*=f,e.head.rotation.x+=.26*N,e.head.rotation.z+=.28*N,e.head.position.y-=.027*N,e.armR.position.y+=.062*e.H*N,e.armR.position.z+=.026*N,z=se(-.137*e.W,.51*e.H,.1));break}case"handshake":h&&(z=se(-.105*e.W+.06*r.yaw,he+.024*Math.sin(y*Math.PI*4/1.5),.141));break}let ne=r.act==="whisper"?h:r.act==="chat"&&!e.push?h*x:0,P=Math.max(ne,g?Bt(r.cover):0);if(P>.001){let J=e.holding,f=J?1:-1;e.head.rotation.x+=.13*P,e.head.rotation.z-=f*.06*P;let d=e.head.localToWorld(se(f*e.HR*.63,-e.HR*.78,e.HR*.75));e.body.worldToLocal(d),J?W=d:z=d,N=P}return lo(e.armRigs[0],W,N),lo(e.armRigs[1],z,N),{park:$,sweep:Y,face:E?r.act==="pray"?"calm":["chat","whisper","handshake"].includes(r.act)?"smile":void 0:void 0}}function Kr(e,{park:t,sweep:o}){if(!e.poseProp)return;let{obj:n,position:r,rotation:s}=e.poseProp;if(n.position.copy(r),n.rotation.copy(s),t){let a=e.motion.target.set(-.225*e.W,.174*e.H,.095);e.body.localToWorld(a),e.hold.worldToLocal(a),n.position.lerp(a,t)}o&&(n.rotation.z+=o*.49)}function Zr(e,t,o,{face:n}){let r=o??n??"normal",s=e.motion,a=r==="calm"||r==="laugh";e.mouth.visible=r!=="laugh",e.mouth.scale.x=r==="smile"?1.27:1,e.laugh.visible=r==="laugh",e.blink-=t;let u=e.blink<0&&!a;e.blink<-.12&&(e.blink=2.5+Math.random()*2.5);for(let h of e.eyes)h.visible=!a,h.scale.y=u?.003:e.kid?.021*.17/.15:.021;for(let h of e.closedEyes)h.visible=a,h.rotateZ((r==="calm"?Math.PI:0)-(h.userData.lidAngle||0)),h.userData.lidAngle=r==="calm"?Math.PI:0;let l=r==="laugh"?1.34:r==="smile"?1.17:1,E=t*.34/.2;s.blush+=i.MathUtils.clamp(l-s.blush,-E,E);let p=e.HR/.15*s.blush;for(let h of e.cheeks)h.scale.x=.03*p,h.scale.y=.018*p}var le=ot(_e("three"));function Uo(e,t){let o=document.createElement("canvas");return o.width=o.height=e,t(o.getContext("2d"),e),new le.CanvasTexture(o)}var qo=new Map;function It(e){if(qo.has(e))return qo.get(e);let t=e==="linen",o=e==="sleeve",n=Uo(96,(s,a)=>{s.fillStyle=t?"#e8e8e8":"#c2c2c2",s.fillRect(0,0,a,a);for(let u=0;u<a;u+=8)for(let l=0;l<a;l+=8){s.fillStyle=t?"#d1d1d1":"#909090";let E=(l+(u%16?4:0))%a;s.fillRect(E,u,4,5),s.fillStyle=t?"#fff":"#ddd",s.fillRect(E,u,4,2)}});n.wrapS=n.wrapT=le.RepeatWrapping,n.anisotropy=4,n.repeat.set(t?4:o?5:10,t?4:o?2:3);let r=new le.MeshStandardMaterial({color:t?"#fff0d5":"#a34c59",map:n,bumpMap:n,bumpScale:t?65e-5:.0014,roughness:.95});return qo.set(e,r),r}function kn(){let e=Uo(256,t=>{t.lineCap="round",t.lineJoin="round",t.strokeStyle="#f8ca6a",t.fillStyle="#eeb24e",t.lineWidth=8,t.beginPath(),t.ellipse(111,109,69,58,0,0,2*Math.PI),t.stroke();for(let o of[25,48])t.beginPath(),t.ellipse(111,109,o,58,0,0,2*Math.PI),t.stroke();t.beginPath(),t.arc(111,33,11,0,2*Math.PI),t.stroke();for(let[o,n,r,s]of[[87,45,48,9],[84,167,54,9],[101,178,20,8]])t.fillRect(o,n,r,s);for(let o=-2;o<=2;o++)t.beginPath(),t.moveTo(111+3*o,187),t.lineTo(111+8*o,225),t.stroke();t.beginPath();for(let o=0;o<8;o++){let n=o*Math.PI/4-Math.PI/2,r=o%2?8:23,s=201+Math.cos(n)*r,a=45+Math.sin(n)*r;o?t.lineTo(s,a):t.moveTo(s,a)}t.closePath(),t.fill(),t.fillStyle="#fff0a8";for(let o=0;o<35;o++){let n=o*Math.PI*2/35;t.fillRect(111+69*Math.cos(n),109+58*Math.sin(n),2,2)}});return e.colorSpace=le.SRGBColorSpace,e}var Qr=new le.SphereGeometry(1,14,10),dt=m("#e9a94e",{roughness:.42,metalness:.28}),zn=m("#a62527",{roughness:.8}),Ot=m("#fff2d9",{roughness:1}),Pn=m("#f4c5a5",{roughness:.92}),In=m("#80543b"),No=m("#39231c"),nt=(e,t,o,n)=>c(e,Qr,t,o,[0,0,0],n),Pt=(e,t,o,n,r=Math.max(12,t.length*2))=>c(e,new le.TubeGeometry(new le.CatmullRomCurve3(t.map(s=>new le.Vector3(...s))),r,o,6,!1),n);function Jr(){let e=new le.Group;nt(e,Ot,[0,.032,0],[.049,.05,.036]),nt(e,Ot,[0,.089,.005],[.064,.061,.048]),nt(e,Pn,[0,.085,.045],[.045,.042,.017]);for(let t of[-1,1]){let o=nt(e,Pn,[t*.057,.083,.01],[.025,.013,.018]);o.rotation.z=t*-.35,nt(e,Ot,[t*.051,.111,.024],[.021,.024,.022]),nt(e,No,[t*.016,.087,.059],[.0048,.0065,.003]),nt(e,Ot,[t*.017-.001,.089,.062],[.0018,.0018,.001]),nt(e,m("#df8e82"),[t*.027,.079,.056],[.007,.004,.0025]),nt(e,In,[t*.025,-.01,.012],[.014,.012,.015]),nt(e,In,[t*.045,.025,.016],[.014,.016,.011]);let n=[];for(let r=0;r<=21;r++){let s=r/21,a=.35+s*Math.PI*1.68,u=.022*(1-.78*s);n.push([t*(.049+u*Math.cos(a)),.12+u*Math.sin(a),.019+s*.01])}Pt(e,n,.008,dt)}for(let[t,o,n]of[[-.03,.13,.038],[-.01,.143,.029],[.012,.144,.029],[.033,.131,.038]])nt(e,Ot,[t,o,n],[.018,.018,.016]);nt(e,zn,[0,.028,.015],[.046,.032,.03]),Pt(e,[[0,.005,.041],[0,.041,.046],[0,.054,.039]],.0018,dt);for(let t of[.023,.039]){nt(e,dt,[0,t,.046],[.0055,.003,.0026]);for(let o of[-1,1]){let n=nt(e,dt,[o*.009,t,.045],[.006,.0028,.002]);n.rotation.z=.35*o}}return nt(e,No,[0,.077,.061],[.0032,.0023,.002]),Pt(e,[[-.008,.072,.06],[-.004,.07,.061],[0,.075,.062],[.004,.07,.061],[.008,.072,.06]],.0014,No),e}function uo(){let e=new le.Group;e.name="\u7D05\u8863\u96D9\u7F8A\u9AEE\u7B8D";let t=r=>new le.Vector3(.245*Math.cos(r),.038+.218*Math.sin(r),.074+.012*Math.sin(r)),o=Array.from({length:37},(r,s)=>t(-.2+s*(Math.PI+.4)/36).toArray());Pt(e,o,.015,It("sleeve"));let n=[];for(let r of[-1,1]){let s=t(r<0?2.17:.97),a=new le.Group;a.position.copy(s),a.userData.keep=1,e.add(a);let u=[];for(let h=0;h<=28;h++){let y=h/28,g=y*7*Math.PI;u.push([.011*Math.cos(g)+r*.027*y,.054*y,.011*Math.sin(g)])}Pt(a,u,.0031,dt);let l=Jr();l.position.set(r*.028,.071,0),a.add(l);let E=t(r<0?2.87:.27),p=c(e,new le.CylinderGeometry(.016,.016,.005,14),dt,[E.x,E.y-.014,E.z+.018],[Math.PI/2,0,0]);c(p,new me(.009,.009,.001,1,3e-4),zn,[0,.003,0],[Math.PI/2,0,0]),n.push({pivot:a,s:r})}return e.userData.animate=(r,s)=>{n.forEach(({pivot:a,s:u})=>{a.rotation.z=-u*.19+Math.sin(r*(s?9:3.4)+u*.8)*(s?.14:.038),a.rotation.x=Math.sin(r*4+u)*.047})},e}function Lo(e){let t=Uo(96,(o,n)=>{let r=n/2;if(e==="halo"){let s=o.createRadialGradient(r,r,8,r,r,r);s.addColorStop(0,"rgba(255,201,111,.53)"),s.addColorStop(.42,"rgba(255,177,80,.29)"),s.addColorStop(1,"rgba(255,151,47,0)"),o.fillStyle=s,o.fillRect(0,0,n,n);return}if(o.fillStyle="#ffe5a0",e==="plum"){for(let s=0;s<5;s++){let a=s*Math.PI*2/5-Math.PI/2;o.beginPath(),o.ellipse(r+17*Math.cos(a),r+17*Math.sin(a),17,12,a,0,Math.PI*2),o.fill()}o.fillStyle="#cb7236",o.beginPath(),o.arc(r,r,8,0,Math.PI*2),o.fill()}else{o.beginPath();for(let s=0;s<8;s++){let a=s*Math.PI/4,u=s%2?7:34,l=r+Math.cos(a)*u,E=r+Math.sin(a)*u;s?o.lineTo(l,E):o.moveTo(l,E)}o.closePath(),o.fill()}});return t.colorSpace=le.SRGBColorSpace,t}function An(e,t){let o=new le.Group;o.name="\u4E00\u822C\u6728\u661F\u5149\u5C3E",e.add(o);let n=23,r=(y,g,x)=>{let G=new le.BufferGeometry,I=new Float32Array((n+1)*6),q=[],W=[];for(let $=0;$<=n;$++)if(q.push($/n,0,$/n,1),$<n){let he=$*2;W.push(he,he+2,he+1,he+2,he+3,he+1)}let z=new le.BufferAttribute(I,3).setUsage(le.DynamicDrawUsage);G.setAttribute("position",z),G.setAttribute("uv",new le.Float32BufferAttribute(q,2)),G.setIndex(W);let N=new le.ShaderMaterial({side:le.DoubleSide,transparent:!0,depthWrite:!1,uniforms:{tint:{value:new le.Color(y)}},vertexShader:"varying vec2 trailUV; void main(){trailUV=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 trailUV; uniform vec3 tint; void main(){
        float edge=1.-abs(2.*trailUV.y-1.);
        float alpha=pow(edge,1.5)*pow(1.-trailUV.x,1.45)*smoothstep(0.,.09,trailUV.x);
        gl_FragColor=vec4(tint,alpha);
        #include <colorspace_fragment>
      }`}),Y=new le.Mesh(G,N);return Y.frustumCulled=!1,o.add(Y),{attribute:z,offset:g,width:x}},s=[r("#ffe3a0",.003,.014),r("#df6948",-.013,.019)],a=(y,g=o)=>{let x=new le.Sprite(new le.SpriteMaterial({map:y,transparent:!0,depthWrite:!1,toneMapped:!1}));return g.add(x),x},u=a(Lo("halo"),t);u.scale.setScalar(.29);let l=Lo("star"),E=[a(l),a(l),a(l)],p=a(Lo("plum")),h=Array.from({length:5},()=>a(l));return{root:o,halo:u,tick(y,g,x){for(let{attribute:Y,offset:$,width:he}of s){for(let se=0;se<=n;se++){let ne=se/n,P=y-.84*ne,[J,f,d]=x(P,g-.35*ne),R=he*(1-.87*ne);Y.setXYZ(se*2,J+Math.cos(P)*R,f+$+R*.4,d+Math.sin(P)*R),Y.setXYZ(se*2+1,J-Math.cos(P)*R,f+$-R*.4,d-Math.sin(P)*R)}Y.needsUpdate=!0}E.forEach((Y,$)=>{let[he,se,ne]=x(y-.22-$*.22,g-.13*$);Y.position.set(he,se+.039*Math.sin(g*3+$),ne),Y.scale.setScalar(.026-.004*$),Y.material.opacity=.4+.22*Math.sin(g*4+$*1.8)});let G=(g+1.1)%6.8,I=G<.83;p.visible=I;for(let Y of h)Y.visible=I;if(!I)return;let[q,W,z]=x(y-.47,g-.22),N=Math.sin(Math.PI*G/.83);p.position.set(q,W+.052+G*.033,z),p.scale.setScalar(.051+G*.026),p.material.opacity=.87*N,h.forEach((Y,$)=>{let he=$*Math.PI*2/5,se=.026+G*.082;Y.position.set(q+se*Math.cos(he),W+.053+se*Math.sin(he),z+.012),Y.scale.setScalar(.013),Y.material.opacity=.52*N})}}}function fo({suspension:e=!0}={}){let t=new le.Group;t.name="\u6728\u661F\u4E0B\u7684\u5C0F\u7D05\u71C8\u7C60",t.position.y=-.066;let o=new le.Group;t.add(o);let n=m("#e84229",{roughness:.62,emissive:"#9c2412",emissiveIntensity:.32});e&&Pt(t,[[0,0,0],[0,-.011,0],[0,-.025,0]],.0021,dt),o.position.y=-.024,nt(o,n,[0,-.028,0],[.029,.025,.029]);for(let r of[-.008,-.048])c(o,new le.CylinderGeometry(.015,.015,.006,16),dt,[0,r,0]);for(let r=0;r<8;r++){let s=r*Math.PI/4,a=[];for(let u=0;u<=10;u++){let l=.21*Math.PI+u*.58*Math.PI/10,E=.0295*Math.sin(l);a.push([E*Math.cos(s),-.028+.025*Math.cos(l),E*Math.sin(s)])}Pt(o,a,.00135,dt)}nt(o,dt,[0,-.054,0],[.006,.005,.006]);for(let r=0;r<5;r++){let s=r/5*Math.PI*2;Pt(o,[[.003*Math.cos(s),-.055,.003*Math.sin(s)],[.005*Math.cos(s),-.067,.005*Math.sin(s)]],.0012,dt)}return t}var Vt=m("#f4ca72",{metalness:.25,roughness:.4,emissive:"#ffb844",emissiveIntensity:1.15}),Bn=m("#553420",{roughness:.85});function _t(e,t,o,n=Vt,r=!1){let s=new Ie.CatmullRomCurve3(t.map(a=>new Ie.Vector3(...a)),r);return c(e,new Ie.TubeGeometry(s,Math.max(16,t.length*3),o,6,r),n)}function $r(e,t,o,n){let r={2:[[-.018,.048],[-.016,.062],[0,.068],[.017,.058],[.016,.041],[-.018,.003],[.02,.003]],7:[[-.02,.066],[.022,.066],[.011,.045],[-.011,0]]};if(t===0){let s=Array.from({length:24},(a,u)=>{let l=u*Math.PI/12;return[o+.02*Math.cos(l),n+.034+.034*Math.sin(l),.088]});_t(e,s,.0048,Vt,!0)}else _t(e,r[t].map(([s,a])=>[o+s,n+a,.088]),.0048);_t(e,[[o,n-.003,.085],[o,n-.022,.08]],.0024)}function ho(){let e=new Ie.Group;e.name="2027\u91D1\u661F\u9234\u943A\u9AEE\u7B8D";let t=It("sleeve").clone();t.color.set("#963b4a");let o=E=>[.247*Math.cos(E),.035+.225*Math.sin(E),.074];_t(e,Array.from({length:43},(E,p)=>o(-.18+p*(Math.PI+.36)/42)),.013,t);let n=[];for(let E of[-1,1]){let p=E<0?2.23:.91,h=o(p),y=new Ie.Group;y.position.set(...h),y.userData.keep=1,e.add(y);let g=Array.from({length:37},(I,q)=>{let W=q/36,z=W*Math.PI*8;return[E*.027*W+.009*Math.cos(z),W*.055,.009*Math.sin(z)]});_t(y,g,.0025);let x=new Ie.Shape;for(let I=0;I<10;I++){let q=I*Math.PI/5+Math.PI/2,W=I%2?.021:.045,z=Math.cos(q)*W,N=Math.sin(q)*W;I?x.lineTo(z,N):x.moveTo(z,N)}x.closePath(),c(y,new Ie.ExtrudeGeometry(x,{depth:.009,bevelEnabled:!0,bevelSize:.003,bevelThickness:.003,bevelSegments:1,steps:1}),Vt,[E*.027,.099,-.003]),n.push({pivot:y,side:E});let G=new Ie.Group;G.position.set(...o(E<0?2.91:.23)),e.add(G),c(G,new Ie.TorusGeometry(.007,.002,5,12),Vt,[0,-.017,.009]),c(G,new Ie.SphereGeometry(.017,16,10),Vt,[0,-.04,.009],[0,0,0],[1,1.08,1]),c(G,new Ie.TorusGeometry(.017,.002,5,16),Vt,[0,-.044,.009],[Math.PI/2,0,0]),c(G,new Ie.BoxGeometry(.0025,.012,.001),Bn,[0,-.047,.0255]),c(G,new Ie.SphereGeometry(.0036,8,6),Bn,[0,-.042,.0255])}[2,0,2,7].forEach((E,p)=>$r(e,E,-.086+p*.057,.277-Math.abs(p-1.5)*.005)),e.traverse(E=>{E.isMesh&&E.material===Vt&&(E.userData.noMerge=1)});let r=document.createElement("canvas");r.width=r.height=64;let s=r.getContext("2d"),a=s.createRadialGradient(32,32,2,32,32,32);a.addColorStop(0,"rgba(255,212,116,.33)"),a.addColorStop(.38,"rgba(255,190,69,.13)"),a.addColorStop(1,"rgba(255,176,47,0)"),s.fillStyle=a,s.fillRect(0,0,64,64);let u=new Ie.CanvasTexture(r),l=new Ie.MeshBasicMaterial({map:u,transparent:!0,depthWrite:!1,toneMapped:!1,side:Ie.DoubleSide});for(let{pivot:E,side:p}of n)c(E,new Ie.PlaneGeometry(.145,.145),l,[p*.027,.099,-.013]);for(let E=0;E<4;E++)c(e,new Ie.PlaneGeometry(.09,.11),l,[-.086+E*.057,.307,.072]);return e.userData.animate=(E,p)=>{for(let{pivot:h,side:y}of n)h.rotation.z=-y*.17+Math.sin(E*(p?8:3)+y)*(p?.11:.035),h.rotation.x=Math.sin(E*3.2+y)*.032},e}function Eo(e=new Date){let t=yt(e);if(t==="newyear")return!0;if(t!=="xmas")return!1;if((typeof location>"u"?null:new URLSearchParams(location.search))?.get("countdown")==="2027")return!0;let n=e.getFullYear(),r=e.getMonth(),s=e.getDate();return n===2026&&r===11&&s>=26||n===2027&&r===0&&s===1}var b=ot(_e("three"));var ge=ot(_e("three"));var Fo=.56;function po(e,t,o,n=Fo){Vo(e),Do(e);let r=new ge.Group,s=new ge.Group;s.scale.setScalar(n),s.add(e),r.add(s);let a=o*n,u=new ge.Mesh(new ge.BoxGeometry(a*.55,a,a*.55),new ge.MeshBasicMaterial({visible:!1}));return u.position.y=a/2,r.add(u),{obj:r,hit:u,h:a,...t}}var Dn=e=>e[Math.floor(Math.random()*e.length)];var e0={clap:2.6,handshake:1.5,proud:4,pray:4,pat:6},t0=new Set(["clap","handshake","proud","crouch","pray","waitdoor","dance","pat"]),Vn=new Set(["chat","icecream"]),Wo=e=>e*e*(3-2*e),Wt=ge.MathUtils.clamp;function mo(e,t,o){let n=new Map;function r(s){if(!s.isMesh||s.material.map||s.material.transparent)return;s.userData.noMerge=1;let a=s.material;if(!n.has(a)){let u=a.color.clone().add((a.emissive??a.color).clone().multiplyScalar(.5));u.r=Math.min(1,u.r),u.g=Math.min(1,u.g),u.b=Math.min(1,u.b),n.set(a,m(u,{roughness:.7,side:ge.DoubleSide}))}s.material=n.get(a)}for(let s of e)for(let a of s.children)(a.position.y<-.19||a.geometry?.type==="CapsuleGeometry")&&r(a);for(let s of t)for(let a of s.children)a.position.y<=-.149&&r(a);o&&r(o)}function To(e,{body:t,head:o,arms:n,legs:r,skin:s,avery:a,expressions:u,face:l,radius:E,dress:p,headwear:h}){e.bowBody=t;let y=e.anim,g=new ge.Vector3(0,-1,0),x=(B,V,X)=>new ge.Vector3(B,V,X),G=n.map((B,V)=>{let X=a?-.215:-.222,ce=new ge.Group;ce.name=V===0?"VIP palm +X":"VIP palm -X",ce.position.y=X;let ee=B.children.filter(Se=>Se.position.y<-.19);B.add(ce);for(let Se of ee)Se.position.y-=X,ce.add(Se);let D=B.children.find(Se=>Se.geometry?.type==="CapsuleGeometry"),oe=D?.position.y,O=c(B,new ge.CapsuleGeometry(a?.032:.028,.064,4,12),D?.material??s);return O.visible=!1,{arm:B,palm:ce,handY:X,upper:D,restY:oe,forearm:O,side:V===0?1:-1}}),I=r.map(B=>B.position.clone()),q=new ge.Vector3(0,0,1),W=x(0,I[0].y,0),z=new ge.Quaternion,N=r.map(B=>{let V=new ge.Group;V.position.y=-.12;let X=B.children.filter(ce=>ce.position.y<=-.149);B.add(V);for(let ce of X)ce.position.y+=.12,V.add(ce);return V}),Y=new ge.Group;G[1].palm.add(Y),c(Y,new ge.ConeGeometry(.038,.096,14),m("#bb8268"),[0,.012,.038],[0,0,Math.PI]),c(Y,new ge.SphereGeometry(.043,16,12),m("#ebafbc"),[0,.071,.038]),Y.scale.setScalar(a?.83:1),Y.visible=!1;let $=new ge.Group;G[1].palm.add($);let he=new Map,se,ne,P=0,J=!1;function f(){ne&&(ne.visible=!1,ne===se&&h&&(h.visible=J))}e.receiveVisitSouvenir=B=>{if(f(),B==="antlers")se||(se=Tn(E*(a?1.24:1.16)),o.add(se)),J=h?.visible??!1,h&&(h.visible=!1),ne=se;else{if(!he.has(B)){let V=oo(B,a?1.03:1.13);$.add(V),he.set(B,V)}ne=he.get(B)}return ne.visible=!0,P=36,!0};let d=0,R,w=0,T=0,S,k=0,F=0,Ee=0;function K(B,V,X,ce=!1){let{arm:ee,palm:D,handY:oe,upper:O,restY:Se,forearm:ve,side:Ue}=B;if(D.position.set(0,oe,0),D.quaternion.identity(),O&&(O.position.y=Se,O.scale.y=1),ve.visible=!!(V&&X>.001),!ve.visible)return;let je=D.position.clone().applyQuaternion(ee.quaternion).add(ee.position).lerp(V,X),ct;if(ce){let v=a?.112:.115,A=-oe-v,U=je.clone().sub(ee.position),ue=Wt(U.length(),.025,v+A-.004),ie=U.normalize();je.copy(ee.position).addScaledVector(ie,ue);let Be=x(Ue*.65,-1,.05);Be.addScaledVector(ie,-Be.dot(ie)).normalize();let Ce=(v**2-A**2+ue**2)/(2*ue),Ge=Math.sqrt(Math.max(0,v**2-Ce**2));ct=ee.position.clone().addScaledVector(ie,Ce).addScaledVector(Be,Ge)}else ct=ee.position.clone().lerp(je,.43),ct.x+=Ue*.08*X,ct.y-=.075*X,ct.z+=.04*X;let Ke=ct.clone().sub(ee.position);ee.quaternion.setFromUnitVectors(g,Ke.clone().normalize());let Xe=ee.quaternion.clone().invert(),tt=je.sub(ee.position).applyQuaternion(Xe),rt=Ke.applyQuaternion(Xe),Ze=tt.clone().sub(rt);O&&(O.position.y=ge.MathUtils.lerp(Se,-Ke.length()/2,X),O.scale.y=ge.MathUtils.lerp(1,Ke.length()/.17,X)),ve.position.copy(rt).addScaledVector(Ze,.5),ve.quaternion.setFromUnitVectors(g,Ze.clone().normalize()),ve.scale.y=Ze.length()/.12,D.position.copy(tt),D.quaternion.copy(Xe)}e.canHoldHand=B=>B>0||!(P>0&&ne!==se),e.holdHand=(B,V,X)=>{K(G[B>0?0:1],t.worldToLocal(V.clone()),X,!0)},e.sitDrop=.125,e.sitK=0,e.anim=(B,V)=>{let X=V.act??(V.cheer?"clap":void 0),ee=(t0.has(X)||Vn.has(X))&&(a?!["handshake","proud"].includes(X):X!=="waitdoor")&&!V.walk&&(!V.sit&&d===0||Vn.has(X))?X:void 0;ee!==S&&(S=void 0),!R&&ee&&ee!==S&&(R=ee,S=ee,w=0),R&&(w+=B);let D=e0[R]??1/0,oe=ee===R&&!!R&&w<D;T=Wt(T+(oe?B:-B)/.45,0,1);let O=Wo(T);!oe&&T===0&&(R=void 0);let Se=Math.min(w,D),ve=R==="chat",Ue=V.cover&&!ve,Fe=Ue?"laugh":oe?{clap:"laugh",handshake:"smile",proud:"smile",crouch:"laugh",pat:"laugh",pray:"calm",chat:"smile",dance:"smile"}[R]:void 0;if(u.tick(B,V.wave,V.face,Fe),y(B,V),t.position.x=0,t.rotation.x=t.rotation.y=o.rotation.x=0,r.forEach((v,A)=>{v.position.copy(I[A]),v.rotation.y=v.rotation.z=0}),d=Wt(d+(V.sit?B:-B)/.9,0,1),e.sitK=Wo(d),e.sitK>0){for(let v of r)v.rotation.x=ge.MathUtils.lerp(v.rotation.x,-1.48,e.sitK);t.position.y+=.115*e.sitK;for(let v of n)v.rotation.x-=.35*e.sitK}let je=0;if(!!(V.look&&["chat","handshake","crouch","waitdoor","pat"].includes(R))){let v=e.obj.getWorldPosition(x(0,0,0)),A=e.obj.getWorldQuaternion(new ge.Quaternion).invert(),U=x(V.look.x-v.x,0,V.look.z-v.z).applyQuaternion(A);je=Wt(Math.atan2(U.x,U.z),-.9,.9)}Ee=ge.MathUtils.damp(Ee,je,7,B),t.rotation.y=Ee*.24*O,o.rotation.y+=Ee*.7*O;let Ke,Xe;k=Wt(k+(Ue?B:-B)/.45,0,1),F=Wt(F+(V.talk?B:-B)/.45,0,1);let tt=O,rt=a?.45:.46;for(let v of N)v.rotation.x=0;switch(p&&(p.morphTargetInfluences[0]=R==="crouch"||R==="pat"?O:0),R){case"clap":{let v=.036+.065*(.5+.5*Math.cos(Se*Math.PI*4));Ke=x(v,rt,.207),Xe=x(-v,rt,.207);break}case"handshake":{let v=Math.sin(Se*Math.PI*4/1.5);n[1].rotation.x-=O*(1.05+.14*v),n[1].rotation.z+=O*.16;break}case"proud":Ke=x(.163,.348,.048),Xe=x(-.163,.348,.048),o.rotation.x=-.14*O;break;case"icecream":Xe=x(a?-.16:-.178,.345+.063*(.5+.5*Math.sin(Se*1.5)),.143);break;case"crouch":t.position.y-=.068*O;for(let v of r)v.rotation.x-=.77*O;for(let v of N)v.rotation.x=1.55*O;o.rotation.x=.18*O,Ke=x(.122,.294,.155),Xe=x(-.122,.294,.155);break;case"pat":{t.position.y-=.068*O;for(let v of r)v.rotation.x-=.77*O;for(let v of N)v.rotation.x=1.55*O;o.rotation.x=.26*O,Ke=x(.122,.294,.155),Xe=x(-.07,.25+.03*(.5+.5*Math.sin(Se*6)),.27);break}case"pray":{Ke=x(.035,rt+.044,.175),Xe=x(-.035,rt+.044,.175),o.rotation.x=.27*O*(.5-.5*Math.cos(Se*Math.PI*1.5));break}case"waitdoor":{let v=.5-.5*Math.cos(Se*.68);o.rotation.y+=O*(.42*Math.sin(Se*1.6)*(1-v)+Ee*.25*v);break}case"chat":t.rotation.z+=.026*O*Math.sin(Se*2+(a?Math.PI:0)),o.rotation.z-=Ee*.15*O*(1-F),o.rotation.x=O*(.045+.028*F)*Math.sin(Se*2.6);break;case"dance":{let v=Se*2.55+(a?.34:0),A=O*.23*Math.sin(v),U=t.rotation.z;t.position.add(W.clone().sub(W.clone().applyAxisAngle(q,A)).applyAxisAngle(q,U)),t.rotation.z+=A,z.setFromAxisAngle(q,-A);for(let ie of r)ie.position.sub(W).applyQuaternion(z).add(W),ie.quaternion.premultiply(z);o.rotation.z-=A*.34;let ue=Math.cos(v);n[0].rotation.z+=O*(.25+.17*ue),n[1].rotation.z-=O*(.25-.17*ue),n[0].rotation.x-=O*(.16+.2*ue),n[1].rotation.x-=O*(.16-.2*ue);break}}let Ze=Wo(k);if(Ze>0){o.rotation.x+=Ze*.17,o.rotation.z-=Ze*.07;let v=l.localToWorld(x(-E*.6,-E*.69,E*.78));Xe=t.worldToLocal(v),tt=Ze}if(P>0&&(P-=B,P<=0&&f()),P>0&&ne!==se||V.balloonReach>0){let v=V.balloonReach||0;Xe=x(a?-.147:-.157,.24+.045*v,.105+.085*v),tt=1}K(G[0],Ke,O),K(G[1],Xe,tt,Ze>0),$.quaternion.copy(G[1].arm.quaternion).multiply(G[1].palm.quaternion).invert(),P>0&&ne!==se&&(ne.rotation.z=.12+Math.sin(V.ph||0)*.06),Y.visible=X==="icecream"&&R==="icecream"&&oe}}var Me=ot(_e("three"));function Ro({originalMouth:e,P:t,HR:o,face:n,mInk:r,mouthPitch:s,lashes:a=!1}){let u={\u539F\u7248:e,\u5FAE\u7B11:e,\u9589\u773C:e};function l(G,I,q,W,z=.003){let N=t(G,I),Y=new Me.Quaternion().setFromUnitVectors(new Me.Vector3(0,0,1),N.clone().normalize());return new Me.Vector3(q,W,0).applyQuaternion(Y).add(N).normalize().multiplyScalar(o+z)}function E(G,I,q,W,z){let N=q.map(ne=>new Me.Vector2(...ne));N[0].distanceTo(N.at(-1))<1e-7&&N.pop();let Y=Me.ShapeUtils.triangulateShape(N,[]),$=[];for(let ne of Y){let R=function(w,T){let S=w/d,k=T/d;return l(G,I,P.x+(J.x-P.x)*S+(f.x-P.x)*k,P.y+(J.y-P.y)*S+(f.y-P.y)*k,z).toArray()},[P,J,f]=ne.map(w=>N[w]),d=8;for(let w=0;w<d;w++)for(let T=0;T<d-w;T++)$.push(...R(w,T),...R(w+1,T),...R(w,T+1)),w+T<d-1&&$.push(...R(w+1,T),...R(w+1,T+1),...R(w,T+1))}let he=new Me.BufferGeometry;he.setAttribute("position",new Me.Float32BufferAttribute($,3)),he.computeVertexNormals();let se=new Me.Mesh(he,new Me.MeshBasicMaterial({color:W,side:Me.DoubleSide}));return n.add(se),se}function p(G,I){let q=new Me.Group;n.add(q);let W=E(0,s,G,"#793b2c",.004);if(q.add(W),I){let z=E(0,s,I,"#e77e68",.005);q.add(z)}return q}let h=new Me.Shape;h.moveTo(-.042,-.018),h.quadraticCurveTo(0,-.032,.042,-.018),h.bezierCurveTo(.039,-.052,.022,-.072,0,-.073),h.bezierCurveTo(-.022,-.072,-.039,-.052,-.042,-.018),h.closePath();let y=new Me.Shape;y.moveTo(-.025,-.057),y.quadraticCurveTo(0,-.043,.025,-.057),y.quadraticCurveTo(.015,-.07,0,-.07),y.quadraticCurveTo(-.015,-.07,-.025,-.057),y.closePath(),u.\u958B\u5FC3\u5927\u7B11=p(h.getPoints(24).map(G=>[G.x,G.y]),y.getPoints(24).map(G=>[G.x,G.y]));let g=[];for(let G of[-1,1]){let I=Array.from({length:25},(W,z)=>{let N=(z/24*2-1)*.023;return l(G*.33,-.03,N,.014*(1-(N/.023)**2)-.005,.006)}),q=new Me.Mesh(new Me.TubeGeometry(new Me.CatmullRomCurve3(I),32,.0045,8,!1),r);if(n.add(q),g.push(q),a){let W=[l(G*.33,-.03,G*.021,-.004,.006),l(G*.33,-.03,G*.031,.003,.006),l(G*.33,-.03,G*.036,.009,.006)],z=new Me.Mesh(new Me.TubeGeometry(new Me.CatmullRomCurve3(W),12,.003,8,!1),r);n.add(z),g.push(z)}}let x=[-1,1].map(G=>{let I=Array.from({length:17},(W,z)=>{let N=z/8-1;return l(G*.33,-.03,N*.024,.012*N*N-.009,.007)}),q=new Me.Mesh(new Me.TubeGeometry(new Me.CatmullRomCurve3(I),20,.0038,6,!1),r);return n.add(q),q});return{mouths:u,smileEyes:g,calmEyes:x}}var jo={normal:"\u539F\u7248",smile:"\u5FAE\u7B11",laugh:"\u958B\u5FC3\u5927\u7B11",calm:"\u9589\u773C"};function wo(e){let t="\u539F\u7248",o="\u539F\u7248",n=0;return e(t),{react(r,s=3){Object.values(jo).includes(r)&&(n=Math.max(0,s),o=t=r,e(t))},tick(r,s,a,u){n=Math.max(0,n-r);let l=jo[a]??jo[u]??(s?"\u958B\u5FC3\u5927\u7B11":n>0?o:"\u539F\u7248");l!==t&&(t=l,e(l))}}}var lt=ot(_e("three"));var o0="#3e4c32",yo="#f1dfb7",Yo=new Map;function Xo(e,t){if(!Yo.has(e)){let o=document.createElement("canvas");o.width=o.height=256,t(o.getContext("2d"));let n=new lt.CanvasTexture(o);n.colorSpace=lt.SRGBColorSpace,Yo.set(e,n)}return Yo.get(e)}function qn(e,t,o,n){e.save(),e.translate(t,o),e.strokeStyle=yo,e.lineWidth=Math.max(2,n*.15),e.lineCap="round",e.beginPath();for(let r=0;r<6;r++)e.moveTo(0,0),e.lineTo(0,-n),e.moveTo(-n*.28,-n*.69),e.lineTo(0,-n*.45),e.lineTo(n*.28,-n*.69),e.rotate(Math.PI/3);e.stroke(),e.restore()}function Oo(e=!1){let t=Xo(e?"\u8896\u91DD\u7E54":"\u8863\u8EAB\u91DD\u7E54",o=>{o.fillStyle=o0,o.fillRect(0,0,256,256);let n=e?8:4;for(let r=0;r<256;r+=n){o.fillStyle=r%(n*4)===0?"#465338":"#34432d",o.fillRect(r,0,1,256),o.strokeStyle="rgba(201,216,169,.10)",o.lineWidth=1,o.beginPath();for(let s=0;s<256;s+=8)o.moveTo(r+1,s+2),o.lineTo(r+n*.5,s+6),o.lineTo(r+n-1,s+2);o.stroke()}if(e)for(let r of[32,96,160,224])o.save(),o.translate(r,85),o.scale(.38,1),qn(o,0,0,30),o.restore()});return m("#ffffff",{map:t,roughness:.87})}function Nn(){return Xo("\u8056\u8A95\u6A39\u8207\u96EA\u82B1",e=>{for(let[t,o]of[[29,12],[72,15],[128,20],[184,15],[227,12]])qn(e,t,47,o);e.fillStyle="#81613c",e.fillRect(117,191,22,25);for(let[t,o,n,r]of[[145,66,59,"#73874c"],[119,53,58,"#819653"],[96,41,53,"#92a462"]])e.fillStyle=r,e.beginPath(),e.moveTo(128,t),e.quadraticCurveTo(128-o*.4,t+n*.55,128-o,t+n*.86),e.quadraticCurveTo(128,t+n*1.18,128+o,t+n*.86),e.quadraticCurveTo(128+o*.4,t+n*.55,128,t),e.fill();e.fillStyle="#eac270",e.beginPath();for(let t=0;t<10;t++){let o=-Math.PI/2+t*Math.PI/5,n=t%2?7:15,r=128+Math.cos(o)*n,s=90+Math.sin(o)*n;t===0?e.moveTo(r,s):e.lineTo(r,s)}e.closePath(),e.fill();for(let[t,o,n]of[[119,126,"#b75649"],[145,142,yo],[126,162,yo],[96,183,yo],[153,178,"#a9473f"]])e.fillStyle=n,e.beginPath(),e.arc(t,o,6,0,Math.PI*2),e.fill()})}function _o(e=!1){let t=Xo(e?"\u725B\u4ED4\u8932\u7BA1":"\u725B\u4ED4\u8932\u8170",o=>{let n=o.createLinearGradient(0,0,256,0);for(let[r,s]of[[0,"#536e8b"],[.17,"#415d79"],[.25,"#304964"],[.5,"#425e7b"],[.75,"#304964"],[.83,"#415d79"],[1,"#536e8b"]])n.addColorStop(r,s);if(o.fillStyle=n,o.fillRect(0,0,256,256),e)for(let r of[0,256]){o.save(),o.translate(r,115),o.scale(1,1.55);let s=o.createRadialGradient(0,0,0,0,0,45);s.addColorStop(0,"rgba(153,182,205,.30)"),s.addColorStop(1,"rgba(153,182,205,0)"),o.fillStyle=s,o.fillRect(-45,-45,90,90),o.restore()}for(let[r,s]of[[0,"rgba(189,208,225,.16)"],[1,"rgba(15,33,58,.19)"]]){o.strokeStyle=s,o.lineWidth=1,o.beginPath();for(let a=-256+r;a<256;a+=4)o.moveTo(a,256),o.lineTo(a+256,0);o.stroke()}if(e){o.strokeStyle="rgba(32,47,62,.62)",o.lineWidth=3;for(let r of[64,192])o.beginPath(),o.moveTo(r,0),o.lineTo(r,256),o.stroke();o.strokeStyle="#be9b70",o.lineWidth=1.15,o.setLineDash([4,4]);for(let r of[62,66,190,194])o.beginPath(),o.moveTo(r,0),o.lineTo(r,256),o.stroke();o.setLineDash([])}});return m("#ffffff",{map:t,roughness:.88})}function Ln(e,t,o){let n=m("#3c2b21",{roughness:.72}),r=m("#684832",{roughness:.7}),s=m("#76543b",{roughness:.68}),a=m("#793d34",{roughness:.86}),l=c(e,o([[0,-.191],[.042,-.191],[.045,-.177],[.048,-.154],[.05,-.132],[.052,-.113],[.055,-.092],[.06,-.066],[.064,-.04],[.066,-.012],[.064,.016],[0,.016]],28),t,[0,0,0],[0,0,0],[1,1,.9]);l.userData.noMerge=1;let E=l.geometry.attributes.position.array.slice(),p=c(e,new me(.107,.025,.163,3,.01),n,[0,-.248,.026]);c(e,new me(.103,.054,.151,4,.025),r,[0,-.224,.027]),c(e,new me(.083,.085,.086,4,.023),r,[0,-.19,-.004]),c(e,new me(.096,.038,.065,4,.017),s,[0,-.224,.067]);for(let[y,g,x]of[[0,-.179,.043],[1,-.189,.047],[2,-.197,.054]]){let G=y%2?.004:-.004,I=new lt.LineCurve3(new lt.Vector3(-.025,g+.2+G,x),new lt.Vector3(.025,g+.2-G,x));c(e,new lt.TubeGeometry(I,1,.0028,6),a,[0,-.2,0])}let h=0;return function(){let g=p.parent,x=g.rotation.x;if(x===h)return;h=x;let{geometry:G}=l,I=G.attributes.position,q=g.position.y,W=Math.cos(x),z=Math.sin(x);for(let N=0;N<E.length;N+=3){let Y=E[N+1],$=E[N+2],he=Y-q,se=1-lt.MathUtils.smoothstep(Y,q-.025,q+.025);I.array[N+1]=Y+se*(he*W-$*.9*z-he),I.array[N+2]=$+se*(he*z/.9+$*W-$)}I.needsUpdate=!0,G.computeVertexNormals()}}var ut=ot(_e("three")),Qo={shirt:"#849879",trim:"#f1e5ce"},Kt;function Un(){if(Kt)return Kt;let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d");t.save(),t.translate(128,128),t.beginPath(),t.ellipse(0,0,99,94,0,0,Math.PI*2),t.clip(),t.rotate(-.15),t.fillStyle="#efc99b",t.fillRect(-130,-110,260,220);for(let[o,n,r]of[[-99,26,"#b77a51"],[-76,24,"#f1d6ac"],[-58,23,"#dc9c6b"],[-37,16,"#f7e2bc"],[-23,26,"#ad704d"],[-4,24,"#e9ba89"],[16,16,"#f6dcb2"],[32,25,"#ce8e64"],[57,20,"#f5d9ad"],[75,28,"#b77a51"]])t.fillStyle=r,t.beginPath(),t.moveTo(-120,o),t.bezierCurveTo(-62,o-13,60,o+10,120,o-2),t.lineTo(120,o+n-2),t.bezierCurveTo(60,o+n+10,-62,o+n-13,-120,o+n),t.closePath(),t.fill();for(let[o,n,r,s,a]of[[36,34,32,13,"#f9ddb5"],[39,34,24,10,"#bd6550"],[41,35,14,5,"#d68564"]])t.beginPath(),t.ellipse(o,n,r,s,.07,0,Math.PI*2),t.fillStyle=a,t.fill();return t.restore(),t.strokeStyle="#885638",t.lineWidth=3,t.beginPath(),t.ellipse(128,128,99,94,0,0,Math.PI*2),t.stroke(),Kt=new ut.CanvasTexture(e),Kt.colorSpace=ut.SRGBColorSpace,Kt}var Ko=new Map;function Zo(e,t,o){let n=[e,t,o].join(":");if(Ko.has(n))return Ko.get(n);let r=document.createElement("canvas"),s=96;r.width=r.height=s;let a=r.getContext("2d");if(a.fillStyle="#f4f4f4",a.fillRect(0,0,s,s),e==="twill"){for(let l=-s;l<s;l+=8)a.strokeStyle="rgba(255,255,255,.58)",a.lineWidth=2,a.beginPath(),a.moveTo(l+1,s),a.lineTo(l+s+1,0),a.stroke(),a.strokeStyle="rgba(53,53,53,.14)",a.lineWidth=2,a.beginPath(),a.moveTo(l+4,s),a.lineTo(l+s+4,0),a.stroke();for(let l=2;l<s;l+=4)a.fillStyle="rgba(75,75,75,.09)",a.fillRect(l,0,1,s)}else for(let l=0;l<12;l++)for(let E=0;E<12;E++){let p=E*8,h=l*8,y=(l+E)%2===0;a.fillStyle="rgba(46,46,46,.09)",a.fillRect(p+(y?0:5),h+(y?5:0),y?8:2,y?2:8),a.fillStyle="rgba(255,255,255,.56)",a.fillRect(p+(y?0:2),h+(y?2:0),y?8:2,y?2:8),a.fillStyle="rgba(83,83,83,.07)",a.fillRect(p+6,h+6,1,1)}let u=new ut.CanvasTexture(r);return u.colorSpace=ut.SRGBColorSpace,u.wrapS=u.wrapT=ut.RepeatWrapping,u.repeat.set(t,o),u.anisotropy=4,Ko.set(n,u),u}function Jo(e=!1){let t=e?Zo("cotton",4,1.2):Zo("cotton",11,3.4);return new ut.MeshStandardMaterial({color:Qo.shirt,map:t,bumpMap:t,bumpScale:17e-5,roughness:.84})}function bo(e){let t=Zo("twill",12,8);return new ut.MeshStandardMaterial({color:e,map:t,bumpMap:t,bumpScale:24e-5,roughness:.85,side:ut.DoubleSide})}var Re=ot(_e("three"));var $o=m("#ae292f",{roughness:.88}),Wn=m("#fff0d7",{roughness:.9}),n0=m("#b78158",{roughness:.83}),r0=m("#e7af96",{roughness:.86}),Fn=m("#986543",{roughness:.8}),jn=m("#416d43",{roughness:.79,side:Re.DoubleSide}),s0=m("#bc3038",{roughness:.56}),a0=new Re.SphereGeometry(1,18,12);function Ho(e,t,o,n,r=0){return c(e,a0,t,o,[0,0,r],n)}function Yn(e,t,o,n,r,s=0){let a=new Re.Group;a.position.set(t,o,n),a.scale.setScalar(r),e.add(a);let u=new Re.Shape;u.moveTo(0,0);for(let[E,p]of[[-.2,.15],[-.61,.28],[-.38,.41],[-.62,.63],[-.32,.69],[0,1],[.31,.69],[.59,.62],[.37,.43],[.56,.28],[.19,.15],[0,0]])u.lineTo(E,p);let l=new Re.ExtrudeGeometry(u,{depth:.045,bevelEnabled:!0,bevelThickness:.026,bevelSize:.024,bevelSegments:2});c(a,l,jn,[0,0,0],[0,0,.56+s]),c(a,l,jn,[0,0,0],[0,0,-.82+s],[.91,.87,1]);for(let[E,p]of[[-.16,.01],[.16,.09],[.02,-.2]])Ho(a,s0,[E,p,.13],[.16,.16,.13]);return a}function i0(){let e=new Re.Group;e.name="\u8056\u8A95\u8EDF\u5E3D";let t=[];for(let h=0;h<=44;h++){let y=h/44*Math.PI*2;t.push(new Re.Vector3(.207*Math.cos(y),.122+.012*Math.sin(y),.201*Math.sin(y)))}c(e,new Re.TubeGeometry(new Re.CatmullRomCurve3(t.slice(0,-1),!0),60,.026,12,!0),Wn);let o=[[[0,.124,0],.212,.205,0],[[0,.155,0],.222,.216,0],[[-.005,.201,.003],.216,.206,0],[[-.017,.246,.005],.198,.179,.08],[[-.046,.286,.008],.164,.148,.16],[[-.09,.313,.01],.119,.112,.38],[[-.145,.323,.013],.08,.078,.81],[[-.191,.314,.017],.054,.056,1.4],[[-.229,.285,.024],.038,.043,1.9],[[-.253,.25,.033],.025,.03,2.2],[[-.263,.218,.04],.012,.017,2.38]],n=new Re.CatmullRomCurve3(o.map(([h])=>new Re.Vector3(...h)),!1,"catmullrom"),r=new Re.CatmullRomCurve3(o.map(([,h,y,g])=>new Re.Vector3(h,y,g)),!1,"catmullrom"),s=[],a=[],u=40,l=35;for(let h=0;h<=l;h++){let y=h/l,g=n.getPoint(y),{x,y:G,z:I}=r.getPoint(y),q=new Re.Vector3(Math.cos(I),Math.sin(I),0);for(let W=0;W<u;W++){let z=W/u*Math.PI*2,N=g.clone().addScaledVector(q,x*Math.cos(z));if(N.z+=G*Math.sin(z),s.push(N.x,N.y,N.z),h===0)continue;let Y=(h-1)*u+W,$=(h-1)*u+(W+1)%u;a.push(Y,Y+u,$,$,Y+u,$+u)}}let E=new Re.BufferGeometry;return E.setAttribute("position",new Re.Float32BufferAttribute(s,3)),E.setIndex(a),E.computeVertexNormals(),c(e,E,$o),Ho(e,Wn,[-.269,.2,.044],[.043,.04,.04]),Yn(e,.082,.17,.207,.087,-.17).rotation.set(-.54,.37,0),e}function c0(e,t){let o=new Re.Shape;o.moveTo(.003,-.009),o.bezierCurveTo(.025,-.023,.069,-.012,.098,.012),o.bezierCurveTo(.125,.035,.132,.063,.137,.087),o.bezierCurveTo(.138,.094,.135,.097,.13,.096),o.bezierCurveTo(.108,.091,.083,.091,.054,.074),o.bezierCurveTo(.026,.058,.009,.033,.001,.014),o.bezierCurveTo(-.004,.004,-.003,-.005,.003,-.009);let n=o.getSpacedPoints(32).slice(0,-1),r=new Re.Vector2(.066,.035),s=[[0,-.025],[.65,-.023],[.93,-.011],[1,0],[.91,.01],[.76,.013],[.64,.009],[.38,.001],[0,-.002]],a=[],u=[],l=new Re.BufferGeometry,E=n.length;for(let[h,[y,g]]of s.entries())for(let[x,G]of n.entries()){let I=Re.MathUtils.lerp(r.x,G.x,y),q=Re.MathUtils.lerp(r.y,G.y,y);if(a.push(t*(.199+I),.133+q,.064+g-.16*I+.15*q),h===0)continue;let W=(h-1)*E+x,z=(h-1)*E+(x+1)%E;t>0?u.push(W,z,W+E,z,z+E,W+E):u.push(W,W+E,z,z,W+E,z+E)}let p=5*E*6;l.addGroup(0,p,0),l.addGroup(p,u.length-p,1),l.setAttribute("position",new Re.Float32BufferAttribute(a,3)),l.setIndex(u),l.computeVertexNormals(),c(e,l,[n0,r0])}function l0(){let e=new Re.Group;e.name="\u8056\u8A95\u9E8B\u9E7F\u9AEE\u7B8D";let t=new Re.TorusGeometry(.253,.013,9,44,Math.PI*1.04);c(e,t,$o,[0,.005,.045],[0,0,-.02]);let o=(n,r,s)=>{let a=new Re.CatmullRomCurve3(r.map(([p,h,y])=>new Re.Vector3(n*p,h,y)));c(e,new Re.TubeGeometry(a,9,s,7,!1),Fn);let[u,l,E]=r.at(-1);Ho(e,Fn,[n*u,l,E],[s,s,s])};for(let n of[-1,1])c0(e,n),o(n,[[.145,.188,.042],[.165,.235,.033],[.177,.287,.016],[.17,.34,.005]],.018),o(n,[[.167,.248,.029],[.207,.264,.025],[.225,.292,.022]],.014),o(n,[[.176,.282,.017],[.145,.301,.025],[.137,.327,.027]],.012),Yn(e,n*.16,.18,.068,.054,n*.3),Ho(e,$o,[n*.157,.174,.089],[.026,.009,.009],n*.31);return e}function Mo(e){return e==="reindeer"?l0():i0()}function Zt(e,t,o=new Date){let n=typeof location>"u"?null:new URLSearchParams(location.search).get(e);if(t.includes(n))return n;let r=Date.UTC(o.getFullYear(),o.getMonth(),o.getDate())/864e5;return t[(r%t.length+t.length)%t.length]}var u0=Qo;function Xn({countdown:e=Eo(),newYear:t=["cny","lantern"].includes(yt()),christmas:o=e||yt()==="xmas",christmasHat:n=Zt("mayorHat",["santa","reindeer"])}={}){let r=m("#f6c9ab",{roughness:.82}),s=t?It("pique"):o?Oo():Jo(),a=m(t?"#773d48":o?"#39482f":u0.trim,{roughness:.55}),u=_o(),l=m("#25212a",{roughness:.48}),E=m("#a8523f"),p=new b.Group,h=new b.Group;p.add(h);let y=t?It("sleeve"):o?Oo(!0):Jo(!0),g=_o(!0),x=(H,M=36)=>new b.LatheGeometry(H.map(([C,j])=>new b.Vector2(C,j)),M),G=[[.29,.126],[.32,.136],[.45,.13],[.5,.106],[.525,.06]],I=H=>{for(let M=1;M<G.length;M++){let[C,j]=G[M];if(H<=C){let[_,pe]=G[M-1];return b.MathUtils.lerp(pe,j,(H-_)/(C-_))}}return G.at(-1)[1]},q=x([[0,.29],...G.map(([H,M])=>[M,H]),[0,.525]]);if(t||!o){let{position:H,uv:M}=q.attributes;for(let C=0;C<M.count;C++)M.setY(C,(H.getY(C)-.29)/.235)}c(h,q,s,[0,0,0],[0,0,0],[1,1,.8]),c(h,x([[0,.215],[.086,.216],[.113,.225],[.132,.25],[.136,.3],[0,.3]]),u,[0,0,0],[0,0,0],[1,1,.8]),o&&c(h,x([[.125,.291],[.132,.294],[.134,.306],[.131,.313]]),a,[0,0,0],[0,0,0],[1,1,.8]),c(h,new b.CylinderGeometry(.043,.048,.06,16),r,[0,.535,0]),c(h,new b.TorusGeometry(.054,.009,8,28),a,[0,.521,0],[Math.PI/2,0,0],[1,.85,1]);{let H=t?kn():o?Nn():Un();H.anisotropy=4;let M=new b.MeshStandardMaterial({map:H,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-4}),C=24,j=t?.101:o?.215:.17,_=t?.092:o?.198:.17,pe=t?.406:o?.41:.418,we=[],Z=[],te=[];for(let be=0;be<=C;be++)for(let Q=0;Q<=C;Q++){let re=Q/C,He=be/C,ye=(re-.5)*j+(t?.065:0),Ae=pe+(He-.5)*_,Ve=I(Ae)+.003;we.push(ye,Ae,Math.sqrt(Math.max(0,Ve*Ve-ye*ye))),Z.push(re,He)}for(let be=0;be<C;be++)for(let Q=0;Q<C;Q++){let re=be*(C+1)+Q;te.push(re,re+1,re+C+1,re+1,re+C+2,re+C+1)}let fe=new b.BufferGeometry;fe.setAttribute("position",new b.Float32BufferAttribute(we,3)),fe.setAttribute("uv",new b.Float32BufferAttribute(Z,2)),fe.setIndex(te),fe.computeVertexNormals();let de=new b.Mesh(fe,M);de.scale.set(1,1,.8),h.add(de)}let W=[];function z(H){let M=new b.Group;return M.position.set(H,.26,0),h.add(M),W.push(Ln(M,g,x)),M}let N=z(.064),Y=z(-.064),$=m("#a68053",{roughness:.95});for(let H of[-1,1]){let M=[[.105,.285,.07],[.091,.271,.083],[.075,.258,.091]].map(([C,j,_])=>new b.Vector3(H*C,j,_));c(h,new b.TubeGeometry(new b.CatmullRomCurve3(M),12,.0022,6,!1),$)}function he(H){let M=new b.Group;return M.position.set(H,.482,0),h.add(M),c(M,new b.SphereGeometry(.047,14,10),s),c(M,new b.CylinderGeometry(.047,.05,.08,16),y,[0,-.04,0]),c(M,new b.TorusGeometry(.05,.0075,8,24),a,[0,-.078,0],[Math.PI/2,0,0]),t&&(c(M,new b.CylinderGeometry(.047,.046,.024,20),It("linen"),[0,-.092,0]),c(M,new b.TorusGeometry(.046,.0032,6,20),It("linen"),[0,-.103,0],[Math.PI/2,0,0]),c(M,new b.TorusGeometry(.0505,.0017,5,24),m("#eeb55e"),[0,-.067,0],[Math.PI/2,0,0])),c(M,new b.CapsuleGeometry(.03,.13,4,12),r,[0,-.115,0]),c(M,new b.SphereGeometry(1,14,10),r,[0,-.222,.004],[0,0,0],[.034,.046,.04]),c(M,new b.SphereGeometry(1,10,8),r,[H>0?.02:-.02,-.205,.022],[0,0,0],[.011,.026,.012]),M}let se=he(.138),ne=he(-.138),P=new b.Group;P.position.set(0,.76,0),h.add(P);let J=new b.Group;P.add(J),J.scale.set(1.05,.97,1);let f=.23,d=H=>(H=b.MathUtils.clamp(H,0,1),H*H*(3-2*H)),R=H=>{let M=b.MathUtils.clamp(H.y/f,-1,1),C=d((-M-.02)/.52),j=d((-M-.6)/.3),_=C*(1-j);return H.x*=1+.1*_+.12*j,H.z*=1+.04*_+.05*j,H},w=new b.SphereGeometry(f,48,32),T=w.attributes.position;for(let H=0;H<T.count;H++){let M=R(new b.Vector3(T.getX(H),T.getY(H),T.getZ(H)));T.setXYZ(H,M.x,M.y,M.z)}T.needsUpdate=!0,w.computeVertexNormals(),c(J,w,r);let S=(H,M,C=f)=>R(new b.Vector3(Math.sin(H)*Math.cos(M),Math.sin(M),Math.cos(H)*Math.cos(M)).multiplyScalar(C));function k(H,M,C,j=f){let _=S(M,C,j);return H.position.copy(_),H.quaternion.setFromUnitVectors(new b.Vector3(0,0,1),_.clone().normalize()),J.add(H),H}let F=(H,M=0)=>{let C=new b.Group,j=new b.Group;return j.add(H),j.rotation.z=M,C.add(j),C},Ee=[],K=[],B=new b.MeshBasicMaterial({color:"#302923"}),V=new b.MeshBasicMaterial({color:"#fff9ec"}),X=new b.MeshBasicMaterial({color:"#ffffff"});function ce(H,M,C,j,_,pe,we,Z,te,fe="oval"){let de=S(M,C,1),be=new b.Quaternion().setFromUnitVectors(new b.Vector3(0,0,1),de),Q=de.clone().multiplyScalar(f),re=[],He=[],ye=4,Ae=28;for(let $e=0;$e<=ye;$e++)for(let at=0;at<=Ae;at++){let Oe=at/Ae*Math.PI*2,it=$e/ye,zt=Math.cos(Oe),At=Math.sin(Oe),et=pe+j*it*zt*(fe==="round"?.92+.12*At:1),Et=we+_*it*(fe==="arch"?Math.max(At,-.48):At),Ht=new b.Vector3(et,Et,0).applyQuaternion(be).add(Q).normalize().multiplyScalar(f+te);re.push(Ht.x,Ht.y,Ht.z)}for(let $e=0;$e<ye;$e++)for(let at=0;at<Ae;at++){let Oe=$e*(Ae+1)+at,it=Oe+Ae+1;He.push(Oe,it,Oe+1,Oe+1,it,it+1)}let Ve=new b.BufferGeometry;Ve.setAttribute("position",new b.Float32BufferAttribute(re,3)),Ve.setIndex(He),Ve.computeVertexNormals();let ht=new b.Mesh(Ve,Z);ht.material.side=b.DoubleSide,H.add(ht)}for(let H of[-1,1]){let M=H*.33,C=-.03,j=new b.Group;J.add(j);let _=(re,He,ye,Ae,Ve,ht,$e)=>ce(j,M,C,re,He,ye,Ae,Ve,ht,$e);{let re=new b.MeshBasicMaterial({color:"#49342e"}),He=new b.MeshBasicMaterial({color:"#765342"}),ye=new b.MeshBasicMaterial({color:"#513b32"}),Ae=new b.MeshBasicMaterial({color:"#302629"});_(.027,.033,0,0,re,.0015,"round"),_(.0235,.029,0,0,He,.0023,"round"),_(.019,.024,0,.001,ye,.0031,"round"),_(.014,.019,0,.002,Ae,.0039,"round"),_(.007,.009,-.009,.011,X,.0047),_(.0025,.003,.01,-.014,new b.MeshBasicMaterial({color:"#b08a6e"}),.0047)}let pe=new b.Group;J.add(pe),ce(pe,M,C,.024,.003,0,0,B,.002),K.push({eye:j,lid:pe});let we=new b.Mesh(new b.TorusGeometry(.06,.0085,12,32,Math.PI*.36),m("#51403a",{roughness:.85}));we.rotation.z=Math.PI/2-Math.PI*.18,we.position.y=-.06,we.scale.z=.6,k(F(we,H*.1),H*.33,.19,f*.995);let Z=document.createElement("canvas");Z.width=Z.height=128;let te=Z.getContext("2d"),fe=te.createRadialGradient(64,64,4,64,64,62);fe.addColorStop(0,"rgba(231,122,105,0.36)"),fe.addColorStop(.5,"rgba(231,122,105,0.23)"),fe.addColorStop(1,"rgba(231,122,105,0)"),te.fillStyle=fe,te.fillRect(0,0,128,128);let de=new b.CanvasTexture(Z);de.colorSpace=b.SRGBColorSpace;let be=new b.Mesh(new b.PlaneGeometry(.087,.052),new b.MeshBasicMaterial({map:de,transparent:!0,depthWrite:!1}));k(be,H*.58,-.22,f*1.002);let Q=new b.Group;Q.position.set(H*f*1,-.035,-.004),Q.rotation.y=H*.28,J.add(Q),c(Q,new b.SphereGeometry(1,16,12),r,[H*.004,0,0],[0,0,0],[.016,.05,.04]),c(Q,new b.SphereGeometry(1,12,10),m("#e6b196"),[H*.013,.002,.002],[0,0,0],[.005,.028,.02])}{let H=new b.Shape;H.moveTo(-.016,-.018),H.quadraticCurveTo(-.019,-.018,-.017,-.013),H.lineTo(-.003,.023),H.quadraticCurveTo(0,.028,.003,.023),H.lineTo(.017,-.013),H.quadraticCurveTo(.019,-.018,.014,-.018),H.closePath();let M=new b.ExtrudeGeometry(H,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),C=new b.Mesh(M,m("#dc925e"));k(C,0,-.15,f*.997)}let ee=(()=>{let H=Math.PI*.6,M=new b.Mesh(new b.TorusGeometry(.046,.0055,8,24,H),E);return M.rotation.z=Math.PI+(Math.PI-H)/2,k(F(M,0),0,-.27,f*.994)})(),{mouths:D,smileEyes:oe,calmEyes:O}=Ro({originalMouth:ee,P:S,HR:f,face:J,mInk:l,mouthPitch:-.27,lashes:!1}),Se=f*1.05,ve=(H,M,C)=>{let j=Math.min(1,Math.max(0,(C-H)/(M-H)));return j*j*(3-2*j)};function Ue(H){let M=Math.abs(H),C=[[0,.285],[.65,.29],[1.05,.25],[1.28,.1],[1.52,.23],[1.76,.2],[2,-.03],[2.35,-.36],[2.75,-.5],[Math.PI,-.55]];for(let j=1;j<C.length;j++)if(M<=C[j][0]){let[_,pe]=C[j-1],[we,Z]=C[j];return pe+(Z-pe)*ve(_,we,M)}return-.55}function Fe(H){let M=Math.abs(H),C=1-ve(.8,1.28,M);return Ue(H)+C*(.035*Math.cos(3.4*H-.7)+.024*Math.sin(7*H-.5))}function je(H,M){let C=(M-Fe(H))/(Math.PI/2-Fe(H));return Math.sin(Math.PI*Math.max(0,Math.min(1,C)))*(.009*Math.cos(5*H+2.2*C)+.005*Math.cos(9*H+3*C))}{let C=[],j=[];for(let Z=0;Z<=96;Z++){let te=-Math.PI+2*Math.PI*Z/96,fe=Fe(te);for(let de=0;de<=28;de++){let be=de/28,Q=fe+(Math.PI/2-fe)*be,re=ve(.9,2.4,Math.abs(te)),He=Math.sin(Math.PI*be),ye=f*(1+.014+.067*ve(0,.13,be)+je(te,Q)+He*(re*.055+.014*Math.cos(12*(te+.45*be)))),Ae=S(te,Q,ye);C.push(Ae.x,Ae.y,Ae.z)}}for(let Z=0;Z<96;Z++)for(let te=0;te<28;te++){let fe=Z*29+te,de=fe+28+1;j.push(fe,de,fe+1,de,de+1,fe+1)}let _=new b.BufferGeometry;_.setAttribute("position",new b.Float32BufferAttribute(C,3)),_.setIndex(j),_.computeVertexNormals();let pe=[];for(let Z=0;Z<=96;Z++){let te=-Math.PI+2*Math.PI*Z/96;for(let fe=0;fe<=28;fe++){let de=fe/28,be=.25+.65*Math.sin(Math.PI*de)*(.5+.5*Math.cos(9*(te+.45*de))),Q=new b.Color("#24232a").lerp(new b.Color("#393740"),be);pe.push(Q.r,Q.g,Q.b)}}_.setAttribute("color",new b.Float32BufferAttribute(pe,3));let we=new b.Mesh(_,new b.MeshStandardMaterial({vertexColors:!0,roughness:.85,side:b.DoubleSide}));we.castShadow=!0,we.userData.noMerge=1,J.add(we)}let ct=11,Ke=()=>(ct=ct*16807%2147483647,ct/2147483647),Xe=[];function tt(H,M,C,j,_){let pe=new b.QuadraticBezierCurve3(new b.Vector3(...H),new b.Vector3(...M),new b.Vector3(...C)),we=[],Z=[],te=32,fe=24;for(let Q=0;Q<=te;Q++){let re=Q/te,He=pe.getPoint(re),ye=pe.getTangent(re).normalize(),Ae=new b.Vector3(0,0,1).cross(ye).normalize(),Ve=ye.clone().cross(Ae).normalize(),ht=Math.pow(1-re,.85)*(.85+.35*Math.sin(Math.PI*re));for(let $e=0;$e<=fe;$e++){let at=$e/fe*Math.PI*2,Oe=He.clone().addScaledVector(Ae,Math.cos(at)*j*ht).addScaledVector(Ve,Math.sin(at)*_*ht);we.push(Oe.x,Oe.y,Oe.z)}}for(let Q=0;Q<te;Q++)for(let re=0;re<fe;re++){let He=Q*(fe+1)+re,ye=He+fe+1;Z.push(He,He+1,ye,ye,He+1,ye+1)}let de=new b.BufferGeometry;de.setAttribute("position",new b.Float32BufferAttribute(we,3)),de.setIndex(Z),de.computeVertexNormals();let be=new b.Mesh(de,new b.MeshStandardMaterial({color:"#24232a",roughness:.85,side:b.DoubleSide}));be.castShadow=!0,J.add(be),Xe.push(be)}tt([-.075,.205,.025],[-.085,.251,.016],[-.127,.272,.005],.04,.03),tt([-.012,.224,.005],[-.024,.27,-.002],[-.065,.294,-.015],.038,.027);function rt(H,M){let C=document.createElement("canvas");C.width=C.height=H,M(C.getContext("2d"),H);let j=new b.CanvasTexture(C);return j.colorSpace=b.SRGBColorSpace,j}let Ze=H=>rt(256,(M,C)=>{let j=M.createRadialGradient(C/2,C/2,0,C/2,C/2,C/2);for(let[_,pe]of H)j.addColorStop(_,pe);M.fillStyle=j,M.fillRect(0,0,C,C)}),v=new b.Group;v.position.y=.004,p.add(v);let A=H=>new b.MeshBasicMaterial({map:H,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,toneMapped:!1}),U=new b.Mesh(new b.CircleGeometry(.5,56),A(Ze([[0,"rgba(255,226,120,.95)"],[.4,"rgba(255,200,70,.6)"],[.75,"rgba(255,176,46,.22)"],[1,"rgba(255,170,40,0)"]])));U.rotation.x=-Math.PI/2;let ue=Ze([[0,"rgba(255,200,70,0)"],[.7,"rgba(255,200,70,0)"],[.86,"rgba(255,232,140,.95)"],[.94,"rgba(255,196,64,.5)"],[1,"rgba(255,190,50,0)"]]),ie=[0,1].map(H=>{let M=new b.Mesh(new b.CircleGeometry(.5,56),A(ue.clone()));return M.material.map.needsUpdate=!0,M.rotation.x=-Math.PI/2,M.position.y=.002,M}),Be=rt(64,(H,M)=>{let C=H.createRadialGradient(M/2,M/2,0,M/2,M/2,M/2);C.addColorStop(0,"rgba(255,255,255,1)"),C.addColorStop(.25,"rgba(255,236,150,.9)"),C.addColorStop(1,"rgba(255,200,60,0)"),H.fillStyle=C,H.fillRect(0,0,M,M),H.fillStyle="rgba(255,246,200,.95)";for(let[j,_]of[[3,60],[60,3]])H.beginPath(),H.ellipse(M/2,M/2,j/2,_/2,0,0,7),H.fill()}),Ce=[];for(let H=0;H<8;H++){let M=new b.Sprite(new b.SpriteMaterial({map:Be,transparent:!0,depthWrite:!1,toneMapped:!1}));M.userData={a:Ke()*6.283,r:.24+Ke()*.26,ph:Ke(),sp:.28+Ke()*.25,sz:.035+Ke()*.035},v.add(M),Ce.push(M)}let Ge=new b.Group;p.add(Ge);{let H=document.createElement("canvas");H.width=512,H.height=256;let M=H.getContext("2d");M.fillStyle="#ecc28a",M.fillRect(0,0,512,256);let C=[[0,22,"#b8743d"],[22,18,"#f6e3bd"],[40,26,"#d08a4c"],[66,16,"#faecd0"],[82,26,"#c27a45"],[108,22,"#f6e0b6"],[130,26,"#d9935a"],[156,16,"#faecd0"],[172,26,"#bf7c47"],[198,20,"#f4dcae"],[218,38,"#b5703a"]];for(let[pe,we,Z]of C){M.fillStyle=Z,M.beginPath(),M.moveTo(0,pe);for(let te=0;te<=512;te+=32)M.lineTo(te,pe+Math.sin(te/40+pe)*2.5);M.lineTo(512,pe+we);for(let te=512;te>=0;te-=32)M.lineTo(te,pe+we+Math.sin(te/37+pe)*2.5);M.closePath(),M.fill()}M.fillStyle="#c9503a",M.beginPath(),M.ellipse(330,150,40,17,0,0,7),M.fill(),M.strokeStyle="#f6e3bd",M.lineWidth=5,M.stroke();let j=new b.CanvasTexture(H);j.colorSpace=b.SRGBColorSpace,j.anisotropy=4;let _=new b.Mesh(new b.SphereGeometry(.068,32,20),new b.MeshStandardMaterial({map:j,roughness:.55,emissive:"#5a3410",emissiveIntensity:.25}));_.rotation.z=.05,_.castShadow=!0,Ge.add(_),Ge.userData.ball=_}let qe=An(p,Ge),Pe=t?fo():null;Pe&&Ge.userData.ball.add(Pe),t&&(v.visible=!1);function Le(H){Pe&&(Pe.visible=H==="lantern")}let Ne=0,De=0,We=.44,Qe=.39,Tt=(H,M)=>[Math.cos(H)*We,Qe+Math.sin(M*1.8)*.025+Math.sin(H*2)*.02,Math.sin(H)*We];function bt(H,M,C){De=C?Math.min(1,De+H*2):Math.max(0,De-H),Ne+=H*(2.1+De*4.2),Ge.position.set(...Tt(Ne,M)),Ge.userData.ball.rotation.y+=H*2.2,qe.tick(Ne,M,Tt)}function xt(H){U.scale.setScalar(.9+.07*Math.sin(H*2.4)),U.material.opacity=.85+.15*Math.sin(H*2.4),ie.forEach((M,C)=>{let j=(H*.45+C*.5)%1;M.scale.setScalar(.45+j*.95),M.material.opacity=Math.sin(Math.PI*Math.min(1,j*1.05))*.9});for(let M of Ce){let C=M.userData,j=(H*C.sp+C.ph)%1,_=C.a+H*.5;M.position.set(Math.cos(_)*C.r,.03+j*.62,Math.sin(_)*C.r);let pe=Math.sin(Math.PI*j);M.scale.setScalar(C.sz*(.4+pe)*(1+.25*Math.sin(H*9+C.ph*20))),M.material.opacity=pe}}let Jt=[],Je=new b.Group;J.add(Je),Je.position.set(0,.022,-.008),Je.rotation.x=-.17;{let H=bo("#B7A273"),M=m("#927A50",{roughness:.8}),C=m("#D6C294",{roughness:.82}),j=[bo("#927A50"),bo("#D6C294")],_=f*1.1,pe=1.27,we=_*Math.cos(pe),Z=_*Math.sin(pe),te=new b.SphereGeometry(_,64,24,0,Math.PI*2,0,pe);{let Q=te.attributes.position;for(let re=0;re<Q.count;re++){let He=Q.getZ(re),ye=Q.getY(re);He>0&&Q.setZ(re,He*(1+.05*Math.max(0,ye/_)))}te.computeVertexNormals()}{let Q=te.attributes.position,re=te.index.array,He=[],ye=Math.PI/2-pe,Ae=Ve=>{let ht=Q.getX(Ve),$e=Q.getY(Ve),at=Q.getZ(Ve),Oe=Math.abs(Math.atan2(ht,at)),it=Math.asin(Math.max(-1,Math.min(1,$e/_))),zt=(it-ye)/.36;return zt<1&&Math.PI-Oe<.44*Math.sqrt(Math.max(0,1-zt*zt))};for(let Ve=0;Ve<re.length;Ve+=3)Ae(re[Ve])&&Ae(re[Ve+1])&&Ae(re[Ve+2])||He.push(re[Ve],re[Ve+1],re[Ve+2]);te.setIndex(He)}let fe=new b.Mesh(te,H);fe.castShadow=!0,Je.add(fe);let de=(Q,re,He=_)=>{let ye=S(Q,re,He);return ye.z>0&&(ye.z*=1+.05*Math.max(0,ye.y/_)),ye};for(let Q=0;Q<6;Q++){let re=Math.PI/6+Q*Math.PI/3,He=[];for(let ye=0;ye<=14;ye++)He.push(de(re,Math.PI/2-pe+(pe-.05)*ye/14,_*1.004));c(Je,new b.TubeGeometry(new b.CatmullRomCurve3(He),24,.0026,5,!1),M)}for(let Q=0;Q<6;Q++)qt(Je,new b.Mesh(new b.CircleGeometry(.008,14),C),Q*Math.PI/3,1,_*1.006,de);c(Je,new b.SphereGeometry(1,16,10),H,[0,_,0],[0,0,0],[.022,.012,.022]);{let He=new b.Shape,ye=40,Ae=Math.sqrt(Math.max(0,(Z*Z-.235*.235)/(1-.235*.235/(.41*.41)))),Ve=Math.sqrt(Math.max(0,Z*Z-Ae*Ae)),ht=Math.asin(Math.min(1,Ae/.41));for(let et=0;et<=ye;et++){let Et=ht+(Math.PI-2*ht)*et/ye,Ht=.235*Math.cos(Et),jt=.41*Math.sin(Et);et?He.lineTo(Ht,jt):He.moveTo(Ht,jt)}let $e=Math.atan2(Ae,-Ve),at=Math.atan2(Ae,Ve);for(let et=1;et<ye;et++){let Et=$e+(at-$e)*et/ye;He.lineTo(Z*.985*Math.cos(Et),Z*.985*Math.sin(Et))}He.closePath();let Oe=new b.ExtrudeGeometry(He,{depth:.012,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:8,steps:1});Oe.rotateX(Math.PI/2);let it=Oe.attributes.position,zt=Oe.attributes.uv;for(let et=0;et<it.count;et++){let Et=it.getX(et),Ht=it.getZ(et),jt=Math.max(0,Math.hypot(Et,Ht)-Z*.97);it.setY(et,it.getY(et)-.2*jt-1.2*Et*Et*Math.min(1,jt/.1)),zt.setXY(et,Et*.68+.5,Ht*1.02)}Oe.computeVertexNormals();let At=new b.Mesh(Oe,j);At.position.y=we+.004,At.castShadow=!0,Je.add(At)}{let Q=[];for(let re=0;re<=10;re++)Q.push(de(Math.PI-.42+.84*re/10,Math.PI/2-pe+.045,_*1));c(Je,new b.TubeGeometry(new b.CatmullRomCurve3(Q),20,.011,6,!1),M)}let be=rt(128,(Q,re)=>{Q.clearRect(0,0,re,re),Q.fillStyle="#ffffff",Q.font="900 96px Arial Black, Arial, sans-serif",Q.textAlign="center",Q.textBaseline="middle",Q.fillText("W",re/2,re/2+5)});qt(Je,new b.Mesh(new b.PlaneGeometry(.095,.095),new b.MeshStandardMaterial({map:be,transparent:!0,roughness:.7,polygonOffset:!0,polygonOffsetFactor:-2})),0,.6,_*1.012,de)}function qt(H,M,C,j,_,pe){let we=pe(C,j,_),Z=we.clone().normalize();return M.position.copy(we),M.quaternion.setFromUnitVectors(new b.Vector3(0,0,1),Z),H.add(M),M}let Ft=new b.Group;J.add(Ft);{let C=function(we,Z,te){let fe=new b.Shape,de=we/2,be=we/2*.82;return fe.moveTo(-de+te,Z/2),fe.lineTo(de-te,Z/2),fe.quadraticCurveTo(de,Z/2,de,Z/2-te),fe.lineTo(be,-Z/2+te*1.4),fe.quadraticCurveTo(be*.9,-Z/2,be-te*1.6,-Z/2),fe.lineTo(-be+te*1.6,-Z/2),fe.quadraticCurveTo(-be*.9,-Z/2,-be,-Z/2+te*1.4),fe.lineTo(-de,Z/2-te),fe.quadraticCurveTo(-de,Z/2,-de+te,Z/2),fe},H=m("#14151b",{roughness:.35}),M=new b.MeshStandardMaterial({color:"#1b2233",roughness:.06,metalness:.55}),j=.112,_=.074;for(let we of[-1,1]){let Z=new b.Group;Z.rotation.order="YXZ",Z.rotation.set(.04,we*.34,0),Ft.add(Z);let te=new b.Mesh(new b.ExtrudeGeometry(C(j+.018,_+.016,.018),{depth:.008,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:2}),H);te.position.z=f*1.035,te.castShadow=!0,Z.add(te);let fe=new b.Mesh(new b.ExtrudeGeometry(C(j,_,.014),{depth:.004,bevelEnabled:!0,bevelThickness:.002,bevelSize:.002,bevelSegments:2}),M);fe.position.z=f*1.035+.008,Z.add(fe);let de=new b.Mesh(new b.PlaneGeometry(.014,.07),new b.MeshBasicMaterial({color:"#ffffff",transparent:!0,opacity:.45}));de.rotation.z=-.6,de.position.set(-.018,.006,f*1.035+.0145),Z.add(de);let be=de.clone();be.scale.set(.45,.6,1),be.position.x=.004,Z.add(be);let Q=new b.CatmullRomCurve3([S(we*.59,.07,f*1.04),S(we*.9,.09,f*1.03),S(we*1.2,.09,f*1.012),S(we*1.42,.07,f*.99)]);c(Ft,new b.TubeGeometry(Q,20,.0075,8,!1),H)}let pe=new b.CatmullRomCurve3([S(-.105,.05,f*1.045),S(0,.075,f*1.05),S(.105,.05,f*1.045)]);c(Ft,new b.TubeGeometry(pe,12,.0075,8,!1),H)}let So=e?ho():t?uo():o?Mo(n):Je;Je.visible=!e&&!t&&!o,(e||t||o)&&J.add(So);for(let H of Xe)H.visible=!1;Ft.visible=!1;let ar=[...new Set(Object.values(D)),...oe,...O,...K.flatMap(H=>[H.eye,H.lid])];for(let H of ar)H.userData.keep=1,H.traverse(M=>{M.userData.noMerge=1,M.userData.keep=1});let $t="\u539F\u7248",an=wo(H=>{$t=H;for(let M of O)M.visible=H==="\u9589\u773C";for(let M of new Set(Object.values(D)))M.visible=M===D[H];for(let M of oe)M.visible=H==="\u5FAE\u7B11"||H==="\u958B\u5FC3\u5927\u7B11"}),Rt=0,eo=2;mo([se,ne],[N,Y]);let St=po(p,{mayor:!0},1);St.react=an.react,St.setJupiterStyle=Le,Le(t?"lantern":"classic"),St.anim=(H,M)=>{Rt+=H,xt(Rt);let C=M.walk,j=M.wave,_=C?Math.sin(M.ph)*(M.stride??1):0;bt(H,Rt,j),So.userData.animate?.(Rt,C),N.rotation.x=_*.5,Y.rotation.x=-_*.5,h.position.y=C?(1-Math.cos(M.ph*2))*.007:Math.sin(Rt*2)*.003,h.rotation.z=C?Math.sin(M.ph)*.022:Math.sin(Rt*1.2)*.004,se.rotation.x=-_*.5,se.rotation.z=.18,ne.rotation.x=j?-.5:_*.5,ne.rotation.z=j?-2.2+Math.sin(Rt*9)*.3:-.18,P.rotation.z=j?Math.sin(Rt*4.5)*.05:C?-Math.sin(M.ph)*.012:Math.sin(Rt*.8)*.009,P.rotation.y=C||j?0:Math.sin(Rt*.6)*.12,eo-=H;let pe=eo<0;eo<-.12&&(eo=2.5+Math.random()*2.5);let we=$t==="\u5FAE\u7B11"||$t==="\u958B\u5FC3\u5927\u7B11"||$t==="\u9589\u773C";for(let{eye:Z,lid:te}of K)Z.visible=!we&&!pe,te.visible=!we&&pe},To(St,{body:h,head:P,arms:[se,ne],legs:[N,Y],skin:r,avery:!1,expressions:an,face:J,headwear:So,radius:f});let ir=St.anim;return St.anim=(H,M)=>{ir(H,M);for(let C of W)C()},St.giftArm=ne,St}var L=ot(_e("three"));var Ye=ot(_e("three"));function _n(e,t,o){return new Ye.ExtrudeGeometry(e,{depth:t,bevelEnabled:!0,bevelThickness:o,bevelSize:o,bevelSegments:2,curveSegments:8})}var vo;function f0(){if(vo)return vo;let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle="#bc3443",t.fillRect(0,0,128,128);for(let n=8;n<128;n+=29)t.fillStyle="rgba(107,27,43,.52)",t.fillRect(n,0,11,128),t.fillRect(0,n,128,11),t.fillStyle="rgba(252,172,165,.68)",t.fillRect(n+14,0,2,128),t.fillRect(0,n+14,128,2);let o=new Ye.CanvasTexture(e);return o.colorSpace=Ye.SRGBColorSpace,vo=m("#ffffff",{map:o,roughness:.82}),vo}function On(e){let t=_n(e,.13,.05),o=t.attributes.position,n=t.attributes.uv;for(let r=0;r<o.count;r++)n.setXY(r,(o.getX(r)+1.28)/2.56,(o.getY(r)+.82)/1.54);return t}function h0(){let e=new Ye.Shape;return e.moveTo(-.17,.16),e.bezierCurveTo(-.56,.45,-.37,.86,0,.85),e.bezierCurveTo(.37,.86,.56,.45,.17,.16),e.bezierCurveTo(.39,.14,.65,.25,.66,.02),e.quadraticCurveTo(.66,-.13,.33,-.19),e.quadraticCurveTo(.29,-.24,.44,-.52),e.bezierCurveTo(.55,-.8,.24,-.92,.1,-.68),e.lineTo(0,-.5),e.lineTo(-.1,-.68),e.bezierCurveTo(-.24,-.92,-.55,-.8,-.44,-.52),e.quadraticCurveTo(-.29,-.24,-.33,-.19),e.quadraticCurveTo(-.66,-.13,-.66,.02),e.bezierCurveTo(-.65,.25,-.39,.14,-.17,.16),e}function Kn(){let e=new Ye.Group;e.name="Avery \u8591\u9905\u4EBA\u8774\u8776\u7D50\u9AEE\u593E",e.scale.setScalar(.058);let t=f0(),o=m("#b97945",{roughness:.79}),n=m("#fff0db",{roughness:.82}),r=m("#d58da9",{roughness:.73}),s=new Ye.SphereGeometry(1,12,8);for(let l of[-1,1]){let E=new Ye.Shape;E.moveTo(0,0),E.bezierCurveTo(l*.4,.22,l*.78,.63,l*1.13,.6),E.quadraticCurveTo(l*1.35,.23,l*1.11,-.22),E.quadraticCurveTo(l*.68,-.31,0,0),c(e,On(E),t,[0,0,.16]);let p=new Ye.Shape;p.moveTo(l*.2,.04),p.quadraticCurveTo(l*.72,-.15,l*1,-.62),p.lineTo(l*.7,-.55),p.lineTo(l*.57,-.76),p.quadraticCurveTo(l*.43,-.28,0,-.13),p.closePath(),c(e,On(p),t,[0,0,.09])}let a=new Ye.Group;e.add(a),a.position.set(.01,-.02,.29),a.rotation.z=.1,a.scale.setScalar(.86),c(a,_n(h0(),.13,.045),o);let u=(l,E,p,h)=>c(a,s,h,[l,E,.166],[0,0,0],[p,p,p*.43]);u(-.13,.55,.048,n),u(.13,.55,.048,n),u(0,-.07,.06,r),u(0,-.25,.053,n);for(let l of[[[-.14,.39],[0,.32],[.14,.39]],[[-.53,.09],[-.48,.025],[-.51,-.064]],[[.53,.09],[.48,.025],[.51,-.064]],[[-.4,-.59],[-.31,-.64],[-.22,-.62]],[[.4,-.59],[.31,-.64],[.22,-.62]]]){let E=new Ye.CatmullRomCurve3(l.map(([p,h])=>new Ye.Vector3(p,h,.166)));c(a,new Ye.TubeGeometry(E,9,.024,6),n)}return e}var ke=ot(_e("three"));var ft={shirt:"#bf8eaf",rib:"#aa759c",skirt:"#754461",check:"#54354f",line:"#d19cbd",green:"#495a55",lace:"#dcaede"},en=new Map;function tn(e,t,o,n,r){e.save(),e.translate(t,o),e.strokeStyle=r,e.lineWidth=Math.max(1.3,n*.17),e.lineCap="round",e.beginPath();for(let s=0;s<6;s++)e.moveTo(0,0),e.lineTo(0,-n),e.moveTo(-n*.26,-n*.71),e.lineTo(0,-n*.47),e.lineTo(n*.26,-n*.71),e.rotate(Math.PI/3);e.stroke(),e.restore()}function E0(e){e.fillStyle="#8a5d40",e.fillRect(-7,125,14,18);for(let[t,o,n]of[[92,56,"#536e48"],[70,45,"#617b50"],[48,34,"#708957"]])e.fillStyle=n,e.beginPath(),e.moveTo(0,t),e.quadraticCurveTo(o*.4,t+25,o,t+37),e.quadraticCurveTo(o*.76,t+48,0,t+44),e.quadraticCurveTo(-o*.76,t+48,-o,t+37),e.quadraticCurveTo(-o*.4,t+25,0,t),e.fill(),e.strokeStyle="#f0d4a6",e.lineWidth=2.8,e.setLineDash([2,3]),e.beginPath(),e.moveTo(-o*.66,t+36),e.quadraticCurveTo(0,t+42,o*.63,t+24),e.stroke(),e.setLineDash([]);e.fillStyle="#f2c76e",e.beginPath();for(let t=0;t<10;t++){let o=t*Math.PI/5-Math.PI/2,n=t%2?5.4:11;t===0?e.moveTo(n*Math.cos(o),44+n*Math.sin(o)):e.lineTo(n*Math.cos(o),44+n*Math.sin(o))}e.closePath(),e.fill();for(let[t,o,n]of[[-13,74,"#eaa3af"],[16,91,"#f1c773"],[-23,108,"#dd859b"],[26,124,"#edb6c5"],[-5,130,"#f1c773"]])e.fillStyle=n,e.beginPath(),e.arc(t,o,4.2,0,Math.PI*2),e.fill()}function on(e,t){if(!en.has(e)){let o=document.createElement("canvas");o.width=512,o.height=256,t(o.getContext("2d"));let n=new ke.CanvasTexture(o);n.colorSpace=ke.SRGBColorSpace,n.wrapS=ke.RepeatWrapping,n.anisotropy=4,en.set(e,n)}return m("#ffffff",{map:en.get(e),roughness:.89,side:ke.DoubleSide})}function p0(){return on("shirt",e=>{e.fillStyle=ft.shirt,e.fillRect(0,0,512,256),e.fillStyle=ft.rib,e.fillRect(0,0,512,21),e.fillRect(0,232,512,24);for(let t=2;t<512;t+=6){e.fillStyle="rgba(96,51,67,.08)",e.fillRect(t,0,1,256),e.strokeStyle="rgba(255,239,232,.15)",e.lineWidth=1,e.beginPath();for(let o=24;o<230;o+=7)e.moveTo(t-1,o),e.lineTo(t+1,o+4),e.lineTo(t+3,o);e.stroke()}for(let t of[0,512])e.save(),e.translate(t,28),e.scale(.82,1.12),tn(e,-51,59,13,"#fff1dc"),tn(e,51,59,13,"#fff1dc"),E0(e),e.restore()})}function m0(){return on("skirt",e=>{e.fillStyle=ft.skirt,e.fillRect(0,0,512,256);for(let t=0;t<512;t+=64)e.fillStyle=ft.check,e.fillRect(t,0,24,256),e.fillStyle=ft.green,e.globalAlpha=.76,e.fillRect(t+28,0,9,256),e.globalAlpha=1,e.fillStyle=ft.line,e.fillRect(t+12,0,2,256),e.fillRect(t+48,0,2,256);for(let t=5;t<256;t+=51)e.globalAlpha=.43,e.fillStyle=ft.check,e.fillRect(0,t,512,23),e.fillStyle=ft.green,e.fillRect(0,t+25,512,10),e.globalAlpha=.85,e.fillStyle=ft.line,e.fillRect(0,t+43,512,2),e.fillRect(0,t+48,512,1);e.globalAlpha=1;for(let t=0;t<256;t+=3)e.fillStyle="rgba(250,231,222,.045)",e.fillRect(0,t,512,1)})}function d0(){let e=[],t=[],o=[],r=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],s=[0,.3,.63,.92,1,.57,.15,0];for(let[u,[l,E,p]]of r.entries())for(let h=0;h<=96;h++){let y=h/96*2*Math.PI,g=l+p*s[h%8];if(e.push(g*Math.sin(y),E+.004*s[h%8]*p/.021,.81*g*Math.cos(y)),t.push(h/96,(E-.208)/.184),u===0||h===96)continue;let x=(u-1)*97+h,G=x+96+1;o.push(x,G,x+1,G,G+1,x+1)}let a=new ke.BufferGeometry;return a.setAttribute("position",new ke.Float32BufferAttribute(e,3)),a.setAttribute("uv",new ke.Float32BufferAttribute(t,2)),a.setIndex(o),a.computeVertexNormals(),a}function Zn(){let e=p0(),t=m(ft.rib,{roughness:.88}),o=m(ft.shirt,{roughness:.88}),n=m("#a9754d",{roughness:.74}),r=m("#b98457",{roughness:.7}),s=m("#60422f",{roughness:.82}),a=m(ft.lace,{roughness:.86}),u=on("boot-snowflake",l=>{l.scale(2,1),tn(l,128,128,105,ft.lace)});return u.transparent=!0,u.depthWrite=!1,{torso(l,E){c(l,E([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),e,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",c(l,new ke.TorusGeometry(.053,.006,8,36),t,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let p=c(l,d0(),m0());return p.name="Avery Christmas plaid skirt",p},sleeve(l,E){c(l,E([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),o,[0,0,0],[0,0,0],[1,1,1.04]),c(l,new ke.TorusGeometry(.047,.006,8,22),t,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(l,E){c(l,new me(.111,.021,.147,3,.009),s,[0,-.249,.024]).name="Avery Christmas boots",c(l,new me(.106,.052,.139,4,.025),n,[0,-.224,.024]),c(l,new me(.097,.043,.075,4,.02),r,[0,-.222,.06]),c(l,new me(.087,.088,.088,4,.022),n,[0,-.176,-.004]),c(l,new ke.TorusGeometry(.041,.004,8,24),n,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[p,h]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let y of[-1,1]){let g=new ke.LineCurve3(new ke.Vector3(-.023,-.004*y,0),new ke.Vector3(.023,.004*y,0));c(l,new ke.TubeGeometry(g,1,.0024,6),a,[0,p,h+y*7e-4])}for(let p of[-1,1]){let h=new ke.CatmullRomCurve3([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([y,g,x])=>new ke.Vector3(p*y,g,x)));c(l,new ke.TubeGeometry(h,10,.0025,6),a,[0,-.156,.053])}c(l,new ke.PlaneGeometry(.024,.024),u,[E*.04,-.179,.036],[0,E*.68,0])}}}var xe=ot(_e("three"));var Qt=m("#fff4e7",{roughness:.86}),Jn=m("#a994cb",{roughness:.86}),T0=m("#dd9aaf",{roughness:.72}),R0=m("#aa737e",{roughness:.86}),Qn=m("#edb1c1",{roughness:.58}),w0=m("#c7b5e6",{roughness:.89}),y0=m("#fde5e5",{roughness:.7}),$n=m("#ecc382",{roughness:.55,metalness:.12}),b0=m("#fff0e9",{roughness:.91}),H0=m("#d997aa",{roughness:.94}),kt=new xe.SphereGeometry(1,16,10),go;function M0(e,t,o,n){e.fillStyle="#faf0ee";for(let r=0;r<5;r++){let s=r*Math.PI*2/5;e.beginPath(),e.ellipse(t+Math.cos(s)*n*.51,o+Math.sin(s)*n*.51,n*.45,n*.29,s,0,Math.PI*2),e.fill()}e.fillStyle="#e7ba78",e.beginPath(),e.arc(t,o,n*.25,0,Math.PI*2),e.fill()}function v0(){if(go)return go;let e=document.createElement("canvas");e.width=512,e.height=256;let t=e.getContext("2d");t.fillStyle="#c7b5e6",t.fillRect(0,0,512,256);for(let n=0;n<512;n+=4)t.fillStyle=n%16===0?"rgba(255,255,255,.12)":"rgba(112,80,153,.05)",t.fillRect(n,0,1,256);for(let n=0;n<256;n+=5)t.fillStyle="rgba(253,242,255,.10)",t.fillRect(0,n,512,1);t.fillStyle="#f1e5f4",t.fillRect(0,238,512,18),t.strokeStyle="#9e83bd",t.lineWidth=1.2,t.beginPath(),t.moveTo(0,240),t.lineTo(512,240),t.stroke();for(let n=0;n<=512;n+=16)t.fillStyle="#d0badb",t.beginPath(),t.arc(n,254,2,0,Math.PI*2),t.fill();for(let[n,r,s]of[[14,208,8],[40,190,6],[68,217,7],[103,194,8],[130,216,6],[160,193,7],[186,216,7],[220,192,6],[244,218,8],[276,192,6],[309,215,8],[340,193,7],[368,216,6],[396,192,8],[424,215,7],[453,193,6],[485,215,8]])M0(t,n,r,s);let o=new xe.CanvasTexture(e);return o.colorSpace=xe.SRGBColorSpace,o.wrapS=xe.RepeatWrapping,o.anisotropy=4,go=m("#ffffff",{map:o,roughness:.9,side:xe.DoubleSide}),go}function er(e,t){let n=t([[0,.219],[.165,.219],[.183,.228],[.185,.243],[.168,.286],[.149,.333],[.124,.369],[.118,.386],[.126,.413],[.118,.455],[.107,.49],[.072,.515],[.054,.525],[0,.525]],90),r=n.attributes.position,s=n.attributes.uv;for(let u=0;u<r.count;u++){let l=r.getX(u),E=r.getY(u),p=r.getZ(u),h=Math.atan2(l,p),y=1-xe.MathUtils.smoothstep(E,.228,.378),g=1+y*(.047*Math.cos(10*h)+.011*Math.sin(20*h));r.setXYZ(u,l*g,E+y*.003*Math.cos(10*h),p*.81*g),s.setY(u,(E-.219)/(.525-.219))}n.computeVertexNormals();let a=c(e,n,v0());a.name="Avery daily lavender dress";for(let u of[-1,1])c(a,kt,Qt,[u*.032,.491,.077],[.13,u*.26,u*.28],[.035,.014,.017]);for(let[u,l]of[[.453,.098],[.429,.105]])c(a,kt,$n,[0,u,l],[0,0,0],[.006,.006,.003]);return a}function tr(e){c(e,kt,w0,[0,-.008,0],[0,0,0],[.045,.046,.046]),c(e,new xe.TorusGeometry(.037,.005,7,20),Jn,[0,-.043,0],[Math.PI/2,0,0])}function or(e,t){c(e,new xe.CylinderGeometry(.045,.044,.069,20),Qt,[0,-.181,0]),c(e,new xe.TorusGeometry(.045,.005,8,24),Qt,[0,-.153,0],[Math.PI/2,0,0]);for(let u=0;u<12;u++){let l=Math.PI*2*u/12;c(e,kt,Qt,[.043*Math.cos(l),-.15,.043*Math.sin(l)],[0,0,0],[.006,.006,.006])}let o=new me(.111,.111,.139,4,.035);o.scale(1,.19,1);let n=c(e,o,R0,[0,-.249,.026]);n.name="Avery daily Mary Janes";let r=new me(.106,.106,.131,4,.032);r.scale(1,.46,1),c(e,r,Qn,[0,-.227,.026]),c(e,kt,Qn,[0,-.216,-.018],[0,0,0],[.047,.025,.03]);let s=new xe.CatmullRomCurve3([[-.046,-.214,.031],[-.038,-.197,.037],[0,-.187,.051],[.038,-.197,.037],[.046,-.214,.031]].map(([u,l,E])=>new xe.Vector3(u,l+.195,E)));c(e,new xe.TubeGeometry(s,14,.0065,8),T0,[0,-.195,0]);for(let u=-3;u<=3;u++){let l=u*.009;c(e,kt,y0,[l,-.203-36e-5*u*u,.066-.00105*u*u],[0,0,0],[.0025,.0011,.0011])}let a=new xe.Group;a.position.set(t*.044,-.196,.039),a.rotation.y=t*.63,e.add(a);for(let u=0;u<5;u++){let l=u*Math.PI*2/5;c(a,kt,Qt,[Math.cos(l)*.007,Math.sin(l)*.007,0],[0,0,l],[.006,.004,.0028])}c(a,kt,$n,[0,0,.0025],[0,0,0],[.004,.004,.0026])}function g0(){let e=new xe.Shape;e.moveTo(-.02,0),e.bezierCurveTo(-.04,.039,-.054,.108,-.049,.158),e.bezierCurveTo(-.046,.199,-.025,.238,-.004,.241),e.bezierCurveTo(.022,.248,.046,.219,.052,.178),e.bezierCurveTo(.063,.112,.045,.063,.023,.004),e.quadraticCurveTo(0,-.009,-.02,0);let t=e.getSpacedPoints(36).slice(0,-1),o=[[0,-.03],[.62,-.03],[.91,-.018],[1,-.004],[.95,.012],[.78,.017],[.65,.011],[.38,.002],[0,-.002]],n=[],r=[],s=new xe.BufferGeometry,a=t.length;for(let[l,[E,p]]of o.entries())for(let[h,y]of t.entries()){let g=y.x*E,x=.119+(y.y-.119)*E;if(n.push(g,x,p-.46*x*x+.09*g),l===0)continue;let G=(l-1)*a+h,I=(l-1)*a+(h+1)%a;r.push(G,G+a,I,I,G+a,I+a)}let u=5*a*6;return s.addGroup(0,u,0),s.addGroup(u,r.length-u,1),s.setAttribute("position",new xe.Float32BufferAttribute(n,3)),s.setIndex(r),s.computeVertexNormals(),s}function nr(e){let t=new xe.Group;t.name="Avery daily rabbit ears",t.position.set(0,.002,.057),t.rotation.x=.05;let o=e*1.1;c(t,new xe.TorusGeometry(o,.012,9,44,Math.PI*.96),Jn,[0,0,0],[0,0,Math.PI*.02]);let n=g0(),r=[];for(let s of[-1,1]){let a=new xe.Group;a.position.set(s*.084,Math.sqrt(o*o-.084**2)-.004,0),a.rotation.set(0,s*.1,-s*(s>0?.23:.16)),a.scale.setScalar(s>0?.93:1),c(a,n,[b0,H0]),t.add(a),r.push(a)}return{band:t,ears:r}}var ze=ot(_e("three"));var Dt={shirt:"#d68e9c",rib:"#ba7284",skirt:"#a34c59",check:"#a34c59",line:"#f1cc77",green:"#a34c59",lace:"#a34c59"},nn=new Map;function rn(e,t,o,n,r){e.fillStyle=r,e.beginPath();for(let s=0;s<10;s++){let a=s*Math.PI/5-Math.PI/2,u=s%2?n*.43:n,l=t+Math.cos(a)*u,E=o+Math.sin(a)*u;s?e.lineTo(l,E):e.moveTo(l,E)}e.closePath(),e.fill()}function xo(e,t,o,n,r){e.strokeStyle=r,e.lineWidth=1.5;for(let s=0;s<12;s++){let a=s*Math.PI/6;e.beginPath(),e.moveTo(t+Math.cos(a)*n*.25,o+Math.sin(a)*n*.25),e.lineTo(t+Math.cos(a)*n,o+Math.sin(a)*n),e.stroke()}}function x0(e){xo(e,0,88,33,"#f8d486"),rn(e,-36,135,8,"#f8d486"),rn(e,31,44,7,"#f8d486")}function sn(e,t){if(!nn.has(e)){let o=document.createElement("canvas");o.width=512,o.height=256,t(o.getContext("2d"));let n=new ze.CanvasTexture(o);n.colorSpace=ze.SRGBColorSpace,n.wrapS=ze.RepeatWrapping,n.anisotropy=4,nn.set(e,n)}return m("#ffffff",{map:nn.get(e),roughness:.89,side:ze.DoubleSide})}function S0(){return sn("shirt",e=>{e.fillStyle=Dt.shirt,e.fillRect(0,0,512,256),e.fillStyle=Dt.rib,e.fillRect(0,0,512,21),e.fillRect(0,232,512,24);for(let t=2;t<512;t+=6){e.fillStyle="rgba(96,51,67,.08)",e.fillRect(t,0,1,256),e.strokeStyle="rgba(255,239,232,.15)",e.lineWidth=1,e.beginPath();for(let o=24;o<230;o+=7)e.moveTo(t-1,o),e.lineTo(t+1,o+4),e.lineTo(t+3,o);e.stroke()}for(let t of[0,512])e.save(),e.translate(t,28),e.scale(.82,1.12),xo(e,-51,59,13,"#fff1dc"),xo(e,51,59,13,"#fff1dc"),x0(e),e.restore()})}function G0(){return sn("skirt",e=>{e.fillStyle=Dt.skirt,e.fillRect(0,0,512,256);for(let t=24;t<512;t+=70)for(let o=30;o<235;o+=62)rn(e,t+(o%2?12:0),o,7,"#f2cf80");e.fillStyle="#e9bc67",e.fillRect(0,0,512,8);for(let t=0;t<256;t+=3)e.fillStyle="rgba(250,231,222,.045)",e.fillRect(0,t,512,1)})}function C0(){let e=[],t=[],o=[],r=[[.128,.392,0],[.14,.359,.006],[.154,.325,.011],[.17,.278,.016],[.18,.231,.02],[.182,.21,.021],[.17,.208,.012]],s=[0,.3,.63,.92,1,.57,.15,0];for(let[u,[l,E,p]]of r.entries())for(let h=0;h<=96;h++){let y=h/96*2*Math.PI,g=l+p*s[h%8];if(e.push(g*Math.sin(y),E+.004*s[h%8]*p/.021,.81*g*Math.cos(y)),t.push(h/96,(E-.208)/.184),u===0||h===96)continue;let x=(u-1)*97+h,G=x+96+1;o.push(x,G,x+1,G,G+1,x+1)}let a=new ze.BufferGeometry;return a.setAttribute("position",new ze.Float32BufferAttribute(e,3)),a.setAttribute("uv",new ze.Float32BufferAttribute(t,2)),a.setIndex(o),a.computeVertexNormals(),a}function rr(){let e=S0(),t=m(Dt.rib,{roughness:.88}),o=m(Dt.shirt,{roughness:.88}),n=m("#bd9b7a",{roughness:.74}),r=m("#cbaa88",{roughness:.7}),s=m("#60422f",{roughness:.82}),a=m(Dt.lace,{roughness:.86}),u=sn("boot-snowflake",l=>{l.scale(2,1),xo(l,128,128,105,Dt.lace)});return u.transparent=!0,u.depthWrite=!1,{torso(l,E){c(l,E([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],[.111,.503],[.064,.523],[.048,.524],[0,.523]]),e,[0,0,0],[0,0,0],[1,1,.8]).name="Avery Christmas shirt",c(l,new ze.TorusGeometry(.053,.006,8,36),t,[0,.521,0],[Math.PI/2,0,0],[1,.8,1]);let p=c(l,C0(),G0());return p.name="Avery Christmas plaid skirt",p},sleeve(l,E){c(l,E([[0,-.089],[.047,-.089],[.052,-.08],[.053,-.027],[.047,.013],[.032,.034],[0,.04]],22),o,[0,0,0],[0,0,0],[1,1,1.04]),c(l,new ze.TorusGeometry(.047,.006,8,22),t,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1])},boots(l,E){c(l,new me(.111,.021,.147,3,.009),s,[0,-.249,.024]).name="Avery Christmas boots",c(l,new me(.106,.052,.139,4,.025),n,[0,-.224,.024]),c(l,new me(.097,.043,.075,4,.02),r,[0,-.222,.06]),c(l,new me(.087,.088,.088,4,.022),n,[0,-.176,-.004]),c(l,new ze.TorusGeometry(.041,.004,8,24),n,[0,-.151,-.005],[Math.PI/2,0,0]);for(let[p,h]of[[-.16,.043],[-.172,.044],[-.184,.047],[-.196,.054]])for(let y of[-1,1]){let g=new ze.LineCurve3(new ze.Vector3(-.023,-.004*y,0),new ze.Vector3(.023,.004*y,0));c(l,new ze.TubeGeometry(g,1,.0024,6),a,[0,p,h+y*7e-4])}for(let p of[-1,1]){let h=new ze.CatmullRomCurve3([[0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0]].map(([y,g,x])=>new ze.Vector3(p*y,g,x)));c(l,new ze.TubeGeometry(h,10,.0025,6),a,[0,-.156,.053])}c(l,new ze.PlaneGeometry(.024,.024),u,[E*.04,-.179,.036],[0,E*.68,0])}}}function sr({countdown:e=Eo(),newYear:t=["cny","lantern"].includes(yt()),newYearHeadwear:o=Zt("averyNewYearHeadwear",["clip","band"]),christmas:n=e||yt()==="xmas",christmasHeadwear:r=Zt("averyHeadwear",["bow","reindeer"])}={}){let s=t?rr():n?Zn():null,a=m("#f2c4a2",{roughness:.6}),u=m("#503b32",{roughness:.78,side:L.DoubleSide}),l=m("#22202a",{roughness:.3}),E=m("#c0604f"),p=m("#fdeef2",{roughness:1}),h=m("#f58fa6",{roughness:.9}),y=new L.Group,g=new L.Group;y.add(g);let x=(v,A=36)=>new L.LatheGeometry(v.map(([U,ue])=>new L.Vector2(U,ue)),A),G=s?.torso(g,x)??er(g,x),I=G.geometry.attributes.position,q=I.clone();for(let v=0;v<I.count;v++){let A=I.getY(v),U=L.MathUtils.clamp((.4-A)/.13,0,1),ue=U*U*(3-2*U);q.setXYZ(v,I.getX(v)*(1+.045*ue),A-.078*ue,I.getZ(v)*(1+.13*ue))}G.geometry.morphAttributes.position=[q],G.updateMorphTargets(),c(g,new L.CylinderGeometry(.045,.05,.06,16),a,[0,.535,0]);function W(v){let A=new L.Group;return A.position.set(v,.26,0),g.add(A),c(A,new L.CapsuleGeometry(.042,s?.15:.1,4,14),a,[0,s?-.073:-.09,0]),s?(s.boots(A,Math.sign(v)),A):(or(A,Math.sign(v)),A)}let z=W(.062),N=W(-.062);function Y(v){let A=new L.Group;return A.position.set(v,.485,0),g.add(A),c(A,new L.SphereGeometry(.04,12,10),a),c(A,new L.CapsuleGeometry(.034,.15,4,12),a,[0,-.1,0]),c(A,new L.SphereGeometry(1,14,10),a,[0,-.215,0],[0,0,0],[.036,.044,.04]),s?s.sleeve(A,x):tr(A),A}let $=Y(.118),he=Y(-.118),se=new L.Group;se.position.set(0,.76,0),g.add(se);let ne=new L.Group;se.add(ne),ne.scale.set(1.05,.97,1);let P=.23,J=v=>(v=L.MathUtils.clamp(v,0,1),v*v*(3-2*v)),f=v=>{let A=L.MathUtils.clamp(v.y/P,-1,1),U=J((-A-.02)/.52),ue=J((-A-.6)/.3),ie=U*(1-ue);return v.x*=1+.1*ie+.12*ue,v.z*=1+.04*ie+.05*ue,v},d=new L.SphereGeometry(P,48,32),R=d.attributes.position;for(let v=0;v<R.count;v++){let A=f(new L.Vector3(R.getX(v),R.getY(v),R.getZ(v)));R.setXYZ(v,A.x,A.y,A.z)}R.needsUpdate=!0,d.computeVertexNormals(),c(ne,d,a);let w=(v,A,U=P)=>f(new L.Vector3(Math.sin(v)*Math.cos(A),Math.sin(A),Math.cos(v)*Math.cos(A)).multiplyScalar(U));function T(v,A,U,ue=P){let ie=w(A,U,ue);return v.position.copy(ie),v.quaternion.setFromUnitVectors(new L.Vector3(0,0,1),ie.clone().normalize()),ne.add(v),v}let S=(v,A=0)=>{let U=new L.Group;return U.add(v),U.rotation.z=A,U},k=[],F=[];for(let v of[-1,1]){let A=new L.Mesh(new L.SphereGeometry(1,16,12),m("#4b3430",{roughness:.76}));A.scale.set(.024,.034,.012),T(A,v*.33,-.02,P*.995),k.push(A);for(let[U,ue,ie]of[["#634638",[0,-.1,.75],[.69,.77,.26]],["#302629",[0,.02,.96],[.47,.59,.12]],["#fff9ef",[-.26,.32,1.02],[.19,.15,.1]]]){let Be=new L.Mesh(new L.SphereGeometry(1,24,16),new L.MeshBasicMaterial({color:U}));Be.position.set(...ue),Be.scale.set(...ie),A.add(Be)}{let U=[];for(let ue=0;ue<=16;ue++){let ie=ue/16;U.push(w(v*(.405+.1*ie),.015+.055*ie*ie,P+.006))}F.push(c(ne,new L.TubeGeometry(new L.CatmullRomCurve3(U),20,.0035,8,!1),l))}{let U=[],ue=[];for(let Ge=0;Ge<=48;Ge++){let qe=Ge/48,Pe=(qe-.5)*.054,Le=.009*Math.sin(Math.PI*qe)-.001*qe,Ne=.006*Math.pow(Math.sin(Math.PI*qe),.48)*(1-.43*qe);for(let De=0;De<=8;De++){let We=De/8*2-1,Qe=w(v*.33+v*Pe/P,.21+(Le+Ne*We)/P,P+.004+.0018*(1-We*We));U.push(Qe.x,Qe.y,Qe.z)}}for(let Ge=0;Ge<48;Ge++)for(let qe=0;qe<8;qe++){let Pe=Ge*9+qe,Le=Pe+8+1;ue.push(Pe,Le,Pe+1,Le,Le+1,Pe+1)}let Ce=new L.BufferGeometry;Ce.setAttribute("position",new L.Float32BufferAttribute(U,3)),Ce.setIndex(ue),Ce.computeVertexNormals(),c(ne,Ce,new L.MeshBasicMaterial({color:"#49352e",side:L.DoubleSide}))}{let U=[],ue=[],ie=[];for(let Ne=0;Ne<=12;Ne++){let De=Ne/12;for(let We=0;We<=48;We++){let Qe=We*2*Math.PI/48,Tt=.041*De*Math.cos(Qe),bt=.025*De*Math.sin(Qe),xt=w(v*.55+Tt/P,-.2+bt/P,P+.0015);U.push(xt.x,xt.y,xt.z),ue.push(.5+.5*De*Math.cos(Qe),.5+.5*De*Math.sin(Qe))}}for(let Ne=0;Ne<12;Ne++)for(let De=0;De<48;De++){let We=Ne*49+De,Qe=We+48+1;ie.push(We,Qe,We+1,Qe,Qe+1,We+1)}let Ge=new L.BufferGeometry;Ge.setAttribute("position",new L.Float32BufferAttribute(U,3)),Ge.setAttribute("uv",new L.Float32BufferAttribute(ue,2)),Ge.setIndex(ie);let qe=document.createElement("canvas");qe.width=qe.height=128;let Pe=qe.getContext("2d"),Le=Pe.createRadialGradient(64,64,0,64,64,64);Le.addColorStop(0,"rgba(239,128,133,0.48)"),Le.addColorStop(.45,"rgba(239,128,133,0.30)"),Le.addColorStop(1,"rgba(239,128,133,0)"),Pe.fillStyle=Le,Pe.fillRect(0,0,128,128),c(ne,Ge,new L.MeshBasicMaterial({map:new L.CanvasTexture(qe),transparent:!0,depthWrite:!1,side:L.DoubleSide}))}c(ne,new L.SphereGeometry(1,14,10),a,[v*P*1,-.035,0],[0,0,0],[.028,.046,.036])}{let v=new L.Shape;v.moveTo(-.016,-.018),v.quadraticCurveTo(-.019,-.018,-.017,-.013),v.lineTo(-.003,.023),v.quadraticCurveTo(0,.028,.003,.023),v.lineTo(.017,-.013),v.quadraticCurveTo(.019,-.018,.014,-.018),v.closePath();let A=new L.Mesh(new L.ExtrudeGeometry(v,{depth:.007,bevelEnabled:!0,bevelThickness:.003,bevelSize:.003,bevelSegments:3,steps:1,curveSegments:12}),m("#dc925e"));A.scale.set(.85,.85,.85),T(A,0,-.15,P*.997)}let Ee;{let v=Math.PI*.62,A=new L.Mesh(new L.TorusGeometry(.036,.0052,8,20,v),E);A.rotation.z=Math.PI+(Math.PI-v)/2,Ee=T(S(A),0,-.24,P*.994)}let{mouths:K,smileEyes:B,calmEyes:V}=Ro({originalMouth:Ee,P:w,HR:P,face:ne,mInk:l,mouthPitch:-.24,lashes:!0}),X=v=>(v=Math.max(0,Math.min(1,v)),v*v*(3-2*v));function ce(v){let A=Math.abs(v),U=[[0,.49],[.45,.48],[.72,.43],[.95,.31],[1.18,-.1],[1.5,-.43],[2.2,-.56],[Math.PI,-.58]],ue=-.58;for(let ie=1;ie<U.length;ie++)if(A<=U[ie][0]){ue=U[ie-1][1]+(U[ie][1]-U[ie-1][1])*X((A-U[ie-1][0])/(U[ie][0]-U[ie-1][0]));break}return ue+(1-X(A/1))*(.065*Math.sin(3*v+.4)+.025*Math.cos(7*v))+.045*X((A-1)/.6)*Math.cos(6*v)}{let v=[],A=[];for(let Be=0;Be<=96;Be++){let Ce=-Math.PI+2*Math.PI*Be/96,Ge=ce(Ce);for(let qe=0;qe<=32;qe++){let Pe=qe/32,Le=Ge+(Math.PI/2-Ge)*Pe,Ne=.018+.082*X(Pe/.12),De=.023*Math.sin(Math.PI*Pe)*Math.cos(9*Ce+3*Pe),Qe=X((Math.abs(Ce)-.95)/1.5)*Math.pow(Math.sin(Math.PI*Pe),.8)*(.095+.025*Math.cos(11*Ce+2.4*Pe)),Tt=Ce+.48*Pe,bt=.014*Math.sin(Math.PI*Pe)*Math.cos(18*Tt),Jt=.033*(1-X(Math.abs(Ce)/1.4))*Math.sin(Math.PI*Pe)*Math.cos(5*(Ce+.65*Pe)),Je=P*(1+Ne+De+Qe+bt+Jt),qt=w(Ce,Le,Je);v.push(qt.x,qt.y,qt.z)}}for(let Be=0;Be<96;Be++)for(let Ce=0;Ce<32;Ce++){let Ge=Be*33+Ce,qe=Ge+32+1;A.push(Ge,qe,Ge+1,qe,qe+1,Ge+1)}let ie=new L.BufferGeometry;ie.setAttribute("position",new L.Float32BufferAttribute(v,3)),ie.setIndex(A),ie.computeVertexNormals(),c(ne,ie,u)}function ee(v,A,U,ue,ie){let Be=[],Ce=[];for(let Le=0;Le<=40;Le++){let Ne=Le/40,De=v+(U-v)*Ne,We=A+(ue-A)*Ne,Qe=ie*Math.pow(Math.sin(Math.PI*Ne),.65);for(let Tt=0;Tt<=20;Tt++){let bt=Tt/20*2-1,xt=De+bt*Qe,Jt=P*(1.095+.065*Math.sin(Math.PI*Ne)*Math.sqrt(Math.max(0,1-bt*bt))),Je=w(xt,We,Jt);Be.push(Je.x,Je.y,Je.z)}}for(let Le=0;Le<40;Le++)for(let Ne=0;Ne<20;Ne++){let De=Le*21+Ne,We=De+20+1;Ce.push(De,We,De+1,We,We+1,De+1)}let Pe=new L.BufferGeometry;Pe.setAttribute("position",new L.Float32BufferAttribute(Be,3)),Pe.setIndex(Ce),Pe.computeVertexNormals(),c(ne,Pe,u)}let{band:D,ears:oe}=nr(P);ne.add(D);let O=new L.Group;T(O,.72,.65,P*1.08),O.rotation.z=-.25,c(O,new L.SphereGeometry(1,20,14),p,[0,0,.014],[0,0,0],[.038,.03,.014]);for(let v of[-1,1])c(O,new L.SphereGeometry(1,14,10),p,[v*.017,.037,.012],[0,0,-v*.22],[.012,.027,.009]),c(O,new L.SphereGeometry(1,12,8),h,[v*.017,.038,.02],[0,0,-v*.22],[.006,.017,.004]),c(O,new L.SphereGeometry(.004,10,8),l,[v*.012,.003,.027]);c(O,new L.SphereGeometry(.004,10,8),h,[0,-.009,.028]);let Se=Dn(["\u5154\u593E","\u5154\u8033"]);D.visible=!t&&!n&&Se==="\u5154\u8033",O.visible=!t&&!n&&Se==="\u5154\u593E";let ve=D.visible?D:O,Ue=e?ho():t?uo():null,Fe;if(t){ne.add(Ue),Ue.visible=o==="band",Ue.userData.keep=1,Fe=new L.Group,Fe.userData.keep=1;let v=fo({suspension:!1});v.position.set(-.014,.035,.006),v.scale.set(1.15,1.15,.16),Fe.add(v),c(Fe,new L.BoxGeometry(.082,.009,.006),m("#d8aa56"),[0,0,.006]);let A=new L.Shape;for(let U=0;U<8;U++){let ue=U*Math.PI/4,ie=U%2?.006:.019,Be=.031+Math.cos(ue)*ie,Ce=.005+Math.sin(ue)*ie;U?A.lineTo(Be,Ce):A.moveTo(Be,Ce)}A.closePath(),c(Fe,new L.ExtrudeGeometry(A,{depth:.002,bevelEnabled:!1}),m("#e8b44d"),[0,0,.008]),T(Fe,.72,.83,P*1.105),Fe.visible=o!=="band",ve=o==="band"?Ue:Fe}e&&(ne.add(Ue),D.visible=!1,O.visible=!1,ve=Ue),!e&&!t&&n&&(r==="reindeer"?(ve=Mo("reindeer"),ve.scale.set(1.05,1,1.04),ve.position.set(0,.016,.011),ne.add(ve)):(ve=T(Kn(),.72,.65,P*1.1),ve.rotateZ(-.21)));let je=[...new Set(Object.values(K)),...B,...V,...k,...F];for(let v of je)v.userData.keep=1,v.traverse(A=>{A.userData.noMerge=1,A.userData.keep=1});let ct="\u539F\u7248",Xe=wo(v=>{ct=v;for(let U of V)U.visible=v==="\u9589\u773C";let A=v==="\u5FAE\u7B11"||v==="\u958B\u5FC3\u5927\u7B11";for(let U of new Set(Object.values(K)))U.visible=U===K[v];for(let U of B)U.visible=A&&v!=="\u9589\u773C";for(let U of F)U.visible=!A&&v!=="\u9589\u773C";for(let U of k)U.visible=!A&&v!=="\u9589\u773C"}),tt=0,rt=2;mo([$,he],[z,N],G);let Ze=po(y,{avery:!0},.98,Fo*.8);return Ze.react=Xe.react,Ze.setHeadwear=v=>{t&&(Ue.visible=v==="band",Fe.visible=v!=="band")},Ze.anim=(v,A)=>{tt+=v,Ue?.userData.animate?.(tt,A.walk);let U=A.walk,ue=A.wave,ie=U?Math.sin(A.ph):0;z.rotation.x=ie*.5,N.rotation.x=-ie*.5,g.position.y=U?Math.abs(Math.cos(A.ph))*.02:Math.sin(tt*2)*.004,g.rotation.z=U?Math.sin(A.ph)*.03:0,G.rotation.y=U?Math.sin(A.ph)*.06:0,$.rotation.x=-ie*.45,$.rotation.z=.2,he.rotation.x=ue?-.5:ie*.45,he.rotation.z=ue?-2.2+Math.sin(tt*9)*.3:-.2,se.rotation.z=ue?Math.sin(tt*4.5)*.05:0,se.rotation.y=U||ue?0:Math.sin(tt*.6)*.12;let Be=U?Math.sin(A.ph*2)*.05:Math.sin(tt*2)*.015;oe[0].rotation.x=Be,oe[1].rotation.x=Be*.8,rt-=v;let Ce=rt<0;rt<-.12&&(rt=2.5+Math.random()*2.5);for(let Ge of k)Ge.scale.y=Ce?.004:.034},To(Ze,{body:g,head:se,arms:[$,he],legs:[z,N],skin:a,avery:!0,expressions:Xe,face:ne,headwear:ve,radius:P,dress:G}),Ze}return pr(P0);})();

const host=Cast.makeMayor({newYear:true,countdown:false,christmas:false}),kid=Cast.spawnDoll({kind:'小孩',hair:'原本'})
const show=new T.Group();scene.add(show);show.add(host.obj,kid.obj);show.visible=false;show.traverse(m=>m.castShadow=false)
host.obj.rotation.y=1.52;kid.obj.rotation.y=-1.25
const gift=new T.Group();show.add(gift);setRoot(gift);rbox(.069,.103,.012,'#cc3023',0,-.052,0,.005);sphere(.018,gold,0,.008,.008).scale.z=.2;rbox(.06,.005,.004,gold,0,.033,.008,0);setRoot(scene)
let start=0,prior=0, greeting=null, queuedGreeting=null
const gz=g.vipPlaza.stay[0].at[1]+(lv>=4?.19:.10)
const avery=Cast.makeAvery({newYear:true,newYearHeadwear:'clip'}),pair=[Cast.spawnDoll({kind:'阿姨'}),Cast.spawnDoll({kind:'叔叔'})]
show.add(avery.obj,...pair.map(p=>p.obj));show.traverse(m=>m.castShadow=false)
function salute(p,k,nod){
let body=p.bowBody||p.d.body
body.rotation.x=.24*nod
if(!k)return
if(p.bowBody){
let r=p===host?1:.8
for(let side of [-1,1])p.holdHand(side,p.obj.localToWorld(V(side*.016*r,(.231+side*.011)*r,.095*r)),k)
}else for(let rig of p.d.armRigs){
let y=rig.arm.position.y,sign=Math.sign(rig.arm.position.x)
Cast.aimResidentHand(rig,V(.018*sign,y-.05+.018*sign,.145),k)}
}
function give(t){
if(!greeting)return
let dt=Math.min(.065,Math.max(0,t-prior));prior=t
const kind=greeting, end=kind===8?8.8:14;
let a=Math.max(0,t-start-1.6),s=(x,d)=>T.MathUtils.smoothstep(a,x,x+d),pulse=(x,d)=>Math.sin(Math.PI*s(x,d))
const arrival=T.MathUtils.smoothstep(t-start,0,1.6), exit=s(kind===8?5.5:10.4,2.2);
const friend=kind===7?avery:kid;
for(let p of [host,kid,avery,...pair])p.obj.visible=kind===8?pair.includes(p):p===host||p===friend
gift.visible=false
if(a>=end){
 if(queuedGreeting){
   greeting=queuedGreeting;
   queuedGreeting=null;
   start=t;
 }else if(![5,7,8].includes(mode)){
   greeting=null;
   show.visible=false;
 }
 return;
}
if(kind===8){
pair.forEach((p,i)=>{let k=s(.4+.16*i,.55)-s(3.07+.15*i,.45);p.obj.position.set(g.vipPlaza.stay[i].at[0]+(i?1:-1)*.82*(1-arrival+exit),0,g.vipPlaza.stay[i].at[1]+.30*(1-arrival+exit));p.obj.rotation.y=(i?-1:1)*(1.16-3.1*exit);p.anim(dt,{ph:t*10,walk:arrival<1||exit>0&&exit<1,act:k?'stand':'chat'});salute(p,k,pulse(1+i*.14,.78)+pulse(1.99+.14*i,.78))});return}
host.obj.traverse(o=>{if(o.userData.ball)o.visible=kind!==7})
if(kind===7){
 const enter=s(.1,1.28),close=s(4.02,.77)-s(6.57,.65),leave=s(8.68,1.15)
 const wave=s(7.84,.5)-s(8.6,.4),turn=s(8.19,.94)
 host.obj.position.set(-.21+.055*close-.78*(1-arrival+exit),0,gz+.37*(1-arrival+exit))
 host.obj.rotation.y=1.29+.16*close-2.44*exit
 avery.obj.position.set(.59-.37*enter-.064*close+.37*leave+.72*(1-arrival+exit),0,gz+.35*(1-arrival+exit))
 avery.obj.rotation.y=-1.35+.12*enter-.21*close+2.61*turn
 const moving=close>0&&close<1
 host.anim(dt,{ph:a*9,walk:moving||arrival<1||exit>0&&exit<1,stride:moving?.32:.8,wave:wave>.35,face:'smile'})
 avery.anim(dt,{ph:a*10,walk:moving||arrival<1||enter>0&&enter<1||leave>0&&leave<1||exit>0&&exit<1,stride:moving?.34:.8,face:a>5.83?'laugh':'smile'})
 const thanks=pulse(7.23,.77)
 function clasp(p,h,k,n){
 p.bowBody.rotation.x=.19*n
 const drop=p===avery?s(3.03,.56):s(3.46,.54)
 if(k>0)for(let side of [-1,1]){
 const pt=V(side*(.013+.069*drop)*h,(.249+.012*side-.072*drop)*h,(.115+.013*n)*h)
 p.holdHand(side,p.obj.localToWorld(pt),k)
 }
 }
 clasp(avery,.8,s(1.23,.48)-s(3.22,.54),pulse(1.77,1.02)+thanks)
 clasp(host,1,s(1.84,.55)-s(3.65,.36),pulse(2.47,.94)+.42*pulse(7.46,.62))
 const giveK=s(4.17,.97)-s(6.02,.51),getK=s(4.59,.8)-s(8.04,.61),reach=s(4.65,.65)-s(6.35,.76)
 const mid=V(0,.233,gz+.02)
 for(let side of [-1,1]){
 if(giveK>0)host.holdHand(side,mid.clone().add(V(-.025,.017-.101*s(5.78,.58),-side*(.038+.049*s(5.78,.54)))),giveK)
 if(getK>0)avery.holdHand(side,avery.obj.localToWorld(V(side*.034,.193-.009*thanks,.092+.021*thanks)).lerp(mid.clone().add(V(.024,-.018,side*.036)),reach),getK)
 }
 function palms(p){return p.obj.getObjectByName('VIP palm +X').getWorldPosition(V()).lerp(p.obj.getObjectByName('VIP palm -X').getWorldPosition(V()),.5)}
 gift.position.lerpVectors(palms(host).add(V(.024,-.012,0)),palms(avery).add(V(-.018,.018,0)),s(5.35,.35))
 gift.rotation.set(0,.88-1.69*s(5.19,.76),-.11+.22*thanks)
 gift.scale.setScalar(.86*(s(4.24,.41)-s(8.01,.28)));gift.visible=a>4.24&&a<8.19
 return
}
let near=s(.18,1)-s(8.45,1.45),closer=s(3.64,.8)-s(7.38,.86),step=(near>0&&near<1)||(closer>0&&closer<1)
host.obj.position.set(-.18+.061*closer-.77*(1-arrival+exit),0,gz+.37*(1-arrival+exit));host.obj.rotation.y=1.37+.15*closer-2.43*exit
friend.obj.position.set(.50-.285*near-.098*closer+.72*(1-arrival+exit),0,gz+.34*(1-arrival+exit));friend.obj.rotation.y=-1.28+2.6*s(8.10,.52)
host.anim(dt,{ph:t*10,walk:closer>0&&closer<1||arrival<1||exit>0&&exit<1,wave:a>8.45&&a<10.3})
friend.anim(dt,{ph:t*11,walk:step||arrival<1||exit>0&&exit<1})
salute(friend,s(1,.4)-s(2.46,.48),pulse(1.45,.91)+pulse(6.44,.78))
salute(host,s(2.05,.47)-s(3.37,.48),pulse(2.47,.82))
if(a<3.9||a>8.27)return
let b=s(4.24,.62)-s(7.6,.53),h=s(3.91,.8)-s(5.8,.68)
host.giftArm.rotation.set(-1.22*h,0,-.17+.48*h)
let receive
if(friend===kid){
for(const rig of kid.d.armRigs){let sign=Math.sign(rig.arm.position.x);rig.arm.rotation.set(-1.52*b,0,sign*(.15-.76*b))}
receive=kid.d.armRigs.map(r=>r.hand.getWorldPosition(V(0,0,0))).reduce((x,y)=>x.add(y)).multiplyScalar(.5)
}else{
for(let side of [-1,1])avery.holdHand(side,avery.obj.localToWorld(V(side*.022,.19,.091)),b)
receive=avery.obj.getObjectByName("VIP palm +X").getWorldPosition(V(0,0,0)).lerp(avery.obj.getObjectByName("VIP palm -X").getWorldPosition(V(0,0,0)),.5)}
host.holdHand(-1,receive.clone().add(V(-.054,.018,0)),s(4.58,.52)-s(5.71,.53))
let hand=host.obj.getObjectByName("VIP palm -X").getWorldPosition(V(0,0,0)).add(V(.034,.002,.012))
gift.position.lerpVectors(hand,receive.add(V(-.021,.016,.011)),s(5.21,.22));gift.rotation.y=.55-1.1*s(5.14,.44);gift.visible=true;gift.scale.setScalar(s(3.90,.28)-s(7.96,.3))
}
let villaView,panels=[],verseIndex=0
const verses=[['星光陪我守歲','花香伴你迎春'],['一院星光添笑語','滿窗燈火照團圓'],['小犬搖尾迎春到','稚子開門抱福來']]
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
function createHome(){
villaView=new T.Scene();setRoot(villaView)
let h=new T.HemisphereLight(0xfffaff,0xffe6c9,1.9),d=new T.DirectionalLight(0xffefde,2);d.position.set(-3,4,5);villaView.add(h,d)
villaView.userData.lights=[h,d]
cyl(3.63,3.66,.16,'#98bd79',0,-.1,0,6).rotation.y=Math.PI/6
const mayorChristmasActive=()=>false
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
       // 水池往外移，離房子遠一點（家長 11-19 00:20）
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
  const O=[];   // 活動區裡要繞開的樹幹：[x,z,半徑]
  const trees=lv<=3?[[W/2+.9,front+.9]]:[[W/2+.8,front+.7],[W/2+1.15,front+1.45],...(lv>=5?[[W/2+.45,front+1.95]]:[])];
  for(const [x,z] of trees) O.push([x,z,.28]);
  if(lv>=5) O.push([1.55,1.9,.45]);   // 花圃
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
MAYOR.levels[lv-1].fn()
let kp=samplePot.clone();kp.scale.setScalar(.73);kp.position.set(-.86,.06,.469);villaView.add(kp)
setRoot(scene);changeVerse(0)
}

let mode=0,night=false,buttons=document.querySelectorAll('button')
function view(i,play=false){
if(play&&[5,7,8].includes(i)){
 if(greeting&&performance.now()/1000-start<15.6)queuedGreeting=i;
 else{greeting=i;start=performance.now()/1000;show.visible=true}
}
if(i===4){night=!night;document.body.classList.toggle('dark',night);sky.intensity=night?.75:1.8;sun.intensity=night?.35:2;sky.color.set(night?0x97b7ff:0xfffaff);lights.emissiveIntensity=night?3:.2;paper.emissiveIntensity=night?1.9:.12;wash.intensity=night?2.2:0;pink.intensity=night?1.1:0;milk.emissiveIntensity=night?1.6:.1;lamps.forEach(l=>l.intensity=night?1:0);buttons[4].textContent=night?'白天':'夜景';i=mode}
if(i===9){if(!villaView)createHome();villaView.userData.lights[0].intensity=night?.84:1.9;villaView.userData.lights[1].intensity=night?.49:2}
document.querySelector('h2').textContent=i===9?'市長家・星光迎春':'市政廳・桃花迎春'
scene.children.forEach(m=>{if(m.userData.fountain)m.visible=i!==2});if(i!==6&&mode===6)stamp=-20;mode=i;routes.visible=i===3;buttons.forEach((b,k)=>b.classList.toggle('on',k===i||k===4&&night))
let [x,y,z,dx,dy,dz]=[[0,[1,1.36,1.49,1.65,1.85][lv-1],0,-2.8,7,lv===5?18.8:15.6],[tx,sc*1.28,tz,-2.1*sc,1.7*sc,6.3*sc],[0,ey*.69,ez,0,.48,ex*5.5+1.5],[0,0,.35,0,19,.25],null,[0,.28,gz+.15,.08,.96,2.65],[mx,.445,mz,0,.33,2.54],[0,.30,gz+.15,.08,.94,2.65],[0,.25,g.vipPlaza.stay[0].at[1],0,.49,2.61],[-.18,.60,.05,0,.26,3.82],[kx,ks*.53,kz,(lv===3?-.33:.85)*ks,.85*ks,ks*2.5]][i]
ctrl.target.set(x,y,z);cam.position.copy(ctrl.target).addScaledVector(V(dx,dy,dz),Math.max(1,.81/cam.aspect));ctrl.update()
info.textContent=i===9?""+verses[verseIndex].join("／"):i===6?"點郵筒收賀卡 · 再點換一句祝福":i===7?"Avery 拜年領紅包":i===8?"居民相互拜年":i===5?'市長發紅包 · 小朋友鞠躬拜年':i===3?'青色 ‧ 進出市政廳　紫色 ‧ 長椅、會面與散步':'拖曳旋轉　雙指縮放　點桃花樹落花'
}
buttons.forEach((b,i)=>b.onclick=()=>{view(i,true);if(i===6)openMail(performance.now()/1000)})
onresize=()=>{renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();view(mode)};onresize();if(location.hash==="#avery")view(7,true)
let drop=-9,down,fall=Array.from({length:45},()=>{let m=sphere(.037,'#ffb4bc',0,0,0);m.scale.y=.22;return m})
cv.onpointerdown=e=>down=[e.clientX,e.clientY]
cv.onpointerup=e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>8)return;let ray=new T.Raycaster();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam);if(mode===9){changeVerse(0);info.textContent=""+verses[verseIndex].join("／");return}if(ray.intersectObject(post,true).length){view(6);openMail(performance.now()/1000);return}if(ray.intersectObject(peach,true).length)drop=performance.now()/1000}
function frame(ms){let t=ms/1000;mailTick(t);give(t);anims.forEach(f=>f(t));fall.forEach((m,i)=>{let a=(t-drop-i*.025)/3;m.visible=a>=0&&a<1;if(m.visible){m.position.set(tx+sc*.63*Math.sin(i*3.4)+.27*Math.sin(5*a+i),.11+(1-a)*(sc*(1.5+i%7*.1)),tz+.16+sc*.45*Math.cos(i)+.36*a);m.rotation.set(a*6,i,a*9)}});renderer.render(mode===9?villaView:scene,cam);document.querySelector('img').hidden=true;requestAnimationFrame(frame)}requestAnimationFrame(frame)

scene.children.slice().forEach(m=>{if(map&&m.isLight)scene.remove(m)})
if(map){
 root.add(scene);scene.traverse(m=>{if(m.isMesh)m.castShadow=false})
 /* 12-17 家長：郵筒收賀卡搬進城裡：市長和 Avery 走到郵筒前時，城裡呼叫 mail.open()，郵筒打開、賀卡跳出（照新春場景 openMail／mailTick） */
 let mailT=0;stamp=-20;
 if(root.parent)root.parent.userData.mail={open:()=>openMail(mailT)};
 update((t,dt)=>{
 night=(globalThis.__wcNight||0)>.4
 mailT=t;mailTick(t)
 anims.forEach(f=>f(t))
 })
 return Promise.all([])
}
document.querySelector('header').hidden=true;document.querySelector('#plain')?.remove()
document.querySelectorAll('button').forEach(b=>{if(['動線','市長家春聯','Lv.4 日常版'].includes(b.textContent.trim()))b.hidden=true})

return {document,renderer,ctrl,resize:onresize,step(ms){if(cb)cb(ms)},scene}
}
