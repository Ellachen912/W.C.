/* Winston City 第三階段：甜甜圈店（美食區，半格，一級；12-02 家長：先做火鍋店和甜甜圈店）
   主題色：淡天藍灰泥牆＋巧克力棕門窗＋奶油白線腳；招牌特徵是屋頂上立起來的大甜甜圈（草莓粉糖霜＋彩色糖粒，慢慢轉）。
   造型：單層小店、平屋頂；正面左邊大展示櫥窗（三層架子擺滿不同口味的甜甜圈）、右邊巧克力棕木門（圓窗）；
         藍白條紋波浪遮雨棚、「甜甜圈」招牌、壁燈；門口甜甜圈造型小圓凳＋小桌、菜單立牌、盆栽。
   座標同冰淇淋店的半格：建地中心為原點、正門朝 +z。 */
import { shopSign } from './logos.js';
import { shopEntrance } from './visit-doors.js?v=fd3';
import * as THREE from 'three';
import * as L from './lib.js';
const { add, rbox, cyl, sphere, mat, tree } = L;

const WALL='#cfe4ee', BLUE='#8fbfd6', CHOC='#7a5442', CHOC2='#5e3f32', TRIM='#fbf6ec', DOUGH='#e2ac6c', DARK='#3a3a40';
const GLAZE=['#f4a9bf','#7a4a36','#fbf3e4','#f6d57a','#b9dca8','#c6b2e3'];   // 草莓、巧克力、白糖霜、香草、抹茶、芋頭
const SPRINKLE=['#e5484d','#5b8fe0','#ffd23a','#5bbf6a','#ffffff','#9b6ad1'];
function grp(x,y,z,ry=0){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; L.ROOT.add(g); return g; }
let seed=7; const rnd=()=>((seed=seed*16807%2147483647)/2147483647);

const wallTex=L.canvasTex((g,S)=>{ g.fillStyle=WALL; g.fillRect(0,0,S,S); let r=5; const R=()=>((r=r*16807%2147483647)/2147483647);
  for(let i=0;i<160;i++){ g.fillStyle=R()<.5?`rgba(80,120,150,${R()*.06})`:`rgba(255,255,255,${R()*.15})`; g.beginPath(); g.ellipse(R()*S,R()*S,6+R()*28,4+R()*14,R()*3,0,7); g.fill(); }
  for(let i=0;i<600;i++){ g.fillStyle=`rgba(70,100,120,${R()*.08})`; g.fillRect(R()*S,R()*S,2,2); } });
const wallM=(w,h)=>L.texMat('donutWall',wallTex,Math.max(1,w/1.2),Math.max(1,h/1.2));
/* 地面：米白石板＋淡藍小圓圈（像甜甜圈） */
const paveTex=L.canvasTex((g,S)=>{ g.fillStyle='#c6c0b6'; g.fillRect(0,0,S,S); const C=['#ece6dc','#e3ddd1','#f0ebe2','#dcd5c8'];
  for(let j=0;j<4;j++) for(let i=0;i<4;i++){ g.fillStyle=C[(i*3+j)%4]; g.fillRect(i*64+1.5,j*64+1.5,61,61); }
  g.strokeStyle='rgba(143,191,214,.5)'; g.lineWidth=5; for(let j=0;j<4;j++) for(let i=0;i<4;i++) if((i+j)%2===0){ g.beginPath(); g.arc(i*64+32,j*64+32,9,0,7); g.stroke(); } });
function halfPad(inset=.18,h=.09){ const R=4.2, Hh=Math.sqrt(3)*R, oz=-Hh*.24, s=new THREE.Shape(); const hw=z=>R-(z-oz)/(Hh/2)*(R/2);
  const z0=oz+inset, z1=oz+Hh/2-inset; [[-(hw(z0)-inset),z0],[hw(z0)-inset,z0],[hw(z1)-inset,z1],[-(hw(z1)-inset),z1]].forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z)); s.closePath();
  const geo=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.02,bevelSize:.03,bevelSegments:2}); geo.rotateX(-Math.PI/2);
  const p=geo.attributes.position, uv=geo.attributes.uv; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)*.33,p.getZ(i)*.33);
  const m=add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:paveTex,roughness:.85}))); m.receiveShadow=true; return m; }

/* 平放的小甜甜圈（展示架、桌上用） */
function miniDonut(x,y,z,r,glaze,parent,sprinkles=true){
  const d=add(new THREE.Mesh(new THREE.TorusGeometry(r,r*.48,6,12),mat(DOUGH,{roughness:.7})),parent); d.rotation.x=Math.PI/2; d.position.set(x,y,z); d.scale.z=.8;
  const gl=add(new THREE.Mesh(new THREE.TorusGeometry(r,r*.5,4,12),mat(glaze,{roughness:.45})),parent); gl.rotation.x=Math.PI/2; gl.position.set(x,y+r*.14,z); gl.scale.set(1,1,.55);
  return d; }

/* 屋頂上立起來的大甜甜圈：麵團＋前面一層草莓糖霜（波浪邊）＋糖粒；每 8 秒繞直立軸轉一圈 */
function bigDonut(x,y,z){ const g=grp(x,y,z); g.userData.foodSign=1;   /* 12-10 家長：食物招牌晚上自己亮（night_glow.js） */ 
  rbox(.5,.07,.3,TRIM,0,0,0,.015,g); for(const s of [-1,1]) rbox(.05,.34,.05,CHOC,s*.16,.06,0,.006,g);   // 底座＋兩支腳
  const spin=new THREE.Group(); spin.name='屋頂旋轉甜甜圈'; spin.position.y=.82; g.add(spin);
  const R=.42, T=.2;
  const dough=add(new THREE.Mesh(new THREE.TorusGeometry(R,T,12,28),mat(DOUGH,{roughness:.7})),spin);
  for(const s of [1,-1]){   // 前後兩面都有糖霜
    const gl=add(new THREE.Mesh(new THREE.TorusGeometry(R,T*1.04,8,28),mat(GLAZE[0],{roughness:.4})),spin); gl.scale.z=.55; gl.position.z=s*T*.28;
    // 糖霜邊緣往外滴幾滴
    for(let i=0;i<10;i++){ const a=i/10*Math.PI*2+.2, rr=R+T*(i%2?.95:-.95); const d=sphere(.045,mat(GLAZE[0],{roughness:.4}),Math.cos(a)*rr,Math.sin(a)*rr,s*T*.42,{},spin); d.scale.set(1,1,.5); }
    for(let i=0;i<34;i++){ const a=rnd()*Math.PI*2, rr=R+(rnd()-.5)*T*1.3; const sp=add(new THREE.Mesh(new THREE.CapsuleGeometry(.012,.04,2,4),mat(SPRINKLE[i%6])),spin);
      sp.position.set(Math.cos(a)*rr,Math.sin(a)*rr,s*(T*.85)); sp.rotation.z=rnd()*3; }
  }
  spin.userData.moving=1;
  L.anims.push(t=>{ spin.rotation.y=(t%8)*Math.PI/4; });
  return g; }

/* 展示櫥窗：巧克力框＋三層架子擺滿甜甜圈 */
function showcase(x,y,z,w,h){ const g=grp(x,y,z), D=.3;   // 往外凸出的櫥窗：後面暖光、三層架子、前面玻璃
  const warm=mat('#fff6ea',{emissive:new THREE.Color('#ffe6c8'),emissiveIntensity:.35});
  rbox(w,h,.02,warm,0,0,.01,.004,g); for(const s of [-1,1]) rbox(.02,h,D,warm,s*(w/2-.01),0,D/2,.003,g);
  for(let k=0;k<3;k++){ const yy=.06+k*.23, n=6; rbox(w-.06,.025,.16,TRIM,0,yy,.12-k*.0,.004,g);
    for(let i=0;i<n;i++) miniDonut(-w/2+.13+i*(w-.26)/(n-1),yy+.05,.12,.05,GLAZE[(i+k*2)%6],g); }
  rbox(w+.12,.07,D+.02,CHOC,0,h,D/2-.01,.01,g); rbox(w+.12,.07,D+.06,CHOC,0,-.06,D/2,.01,g);
  for(const s of [-1,1]) rbox(.07,h+.07,.08,CHOC,s*(w/2+.025),-.03,D,.008,g);
  rbox(.022,h,.022,CHOC2,0,0,D+.01,.003,g);
  rbox(w,h,.01,new THREE.MeshStandardMaterial({color:'#e6f3f7',transparent:true,opacity:.16,roughness:.05,depthWrite:false}),0,0,D,.002,g);
  rbox(w,.1,.13,BLUE,0,-.16,D+.08,.01,g); for(let i=0;i<6;i++) sphere(.05,mat(i%2?'#7cae6a':'#8dbb78',{flatShading:true}),-w/2+.13+i*(w-.26)/5,-.04,D+.08,{},g);
  for(let i=0;i<5;i++) sphere(.022,['#f4a9bf','#ffffff','#f6d57a'][i%3],-w/2+.2+i*(w-.4)/4,.02,D+.12,{},g); }

function door(x,y,z){ const g=grp(x,y,z);
  rbox(.54,.92,.06,CHOC2,0,0,0,.01,g);
  /* 12-25 家長：進店時門要打開（visit-doors.js） */
  shopEntrance(g,rbox,{x:0,y:.02,z:.031,width:.44,height:.86,kind:'donut',style:'single',leaf:q=>{ rbox(.44,.86,.03,CHOC,0,0,.014,.008,q);
    const ring=add(new THREE.Mesh(new THREE.TorusGeometry(.12,.025,8,20),mat(TRIM)),q); ring.position.set(0,.58,.034);
    const gl=add(new THREE.Mesh(new THREE.CircleGeometry(.115,20),mat('#fff3e6',{emissive:new THREE.Color('#ffe2c4'),emissiveIntensity:.3})),q); gl.position.set(0,.58,.031);
    sphere(.025,'#d9b064',.15,.38,.044,{metalness:.4,roughness:.35},q); }});
  rbox(.62,.05,.14,TRIM,0,.94,.03,.01,g); rbox(.64,.03,.2,'#cfc6b6',0,-.02,.08,.004,g); }

/* 藍白條紋波浪邊遮雨棚 */
function awning(w,x,y,z,depth=.55){ const g=grp(x,y,z), n=Math.max(2,Math.round(w/.2)), sw=w/n, drop=.2, vh=.07;
  for(let i=0;i<n;i++){ const c=i%2?TRIM:BLUE, x0=-w/2+i*sw, x1=x0+sw, m=mat(c,{side:THREE.DoubleSide,roughness:.8});
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.Float32BufferAttribute([x0,0,0, x1,0,0, x1,-drop,depth, x0,-drop,depth],3)); geo.setIndex([0,2,1, 0,3,2]); geo.computeVertexNormals();
    add(new THREE.Mesh(geo,m),g);
    const sh=new THREE.Shape(); sh.moveTo(-sw/2,0); sh.lineTo(sw/2,0); sh.lineTo(sw/2,-vh); sh.absarc(0,-vh,sw/2,0,-Math.PI,true); sh.closePath();
    const sc=new THREE.Mesh(new THREE.ShapeGeometry(sh,8),m); sc.position.set(x0+sw/2,-drop,depth); add(sc,g); }
  rbox(w+.06,.05,.06,CHOC,0,-.03,-.01,.008,g); rbox(w+.02,.025,.03,CHOC,0,-drop-.015,depth+.005,.005,g);
  for(const s of [-1,1]){ const a=rbox(.018,.018,depth+.05,DARK,s*(w/2),-drop/2,depth/2,.002,g); a.rotation.x=Math.atan2(drop,depth); } }

function wallLamp(x,y,z){ rbox(.03,.12,.03,CHOC2,x,y,z,.004); sphere(.05,mat('#fff3d0',{emissive:new THREE.Color('#ffd98a'),emissiveIntensity:.6}),x,y-.02,z+.06); cyl(.06,.03,.04,CHOC2,x,y+.03,z+.06,10); }

/* 甜甜圈造型小圓凳（粉、黃）＋小圓桌（桌上一盤甜甜圈） */
function donutStool(x,z,glaze){ cyl(.025,.03,.2,'#d9d5cc',x,.09,z,6);
  const d=add(new THREE.Mesh(new THREE.TorusGeometry(.1,.055,8,18),mat(DOUGH,{roughness:.7}))); d.rotation.x=Math.PI/2; d.position.set(x,.32,z);
  const gl=add(new THREE.Mesh(new THREE.TorusGeometry(.1,.058,6,18),mat(glaze,{roughness:.45}))); gl.rotation.x=Math.PI/2; gl.position.set(x,.345,z); gl.scale.set(1,1,.5); }
function table(x,z){ cyl(.17,.17,.025,TRIM,x,.5,z,16); cyl(.02,.02,.41,'#d9d5cc',x,.09,z,6); cyl(.1,.1,.015,'#d9d5cc',x,.09,z,10);
  cyl(.09,.09,.012,'#ffffff',x,.525,z,14); miniDonut(x-.03,.56,z,.035,GLAZE[3]); miniDonut(x+.04,.56,z+.02,.035,GLAZE[4]);
  donutStool(x-.3,z,GLAZE[0]); donutStool(x+.3,z,GLAZE[3]); }
function aBoard(x,z,ry){ const g=grp(x,.09,z,ry), tex=L.canvasTex((c,S)=>{ c.fillStyle='#2f3a40'; c.fillRect(0,0,S,S); c.textAlign='center';
    c.fillStyle='#fbe9d4'; c.font='bold 46px sans-serif'; c.fillText('今日口味',S/2,62); c.font='bold 36px sans-serif';
    [['草莓',GLAZE[0]],['巧克力','#e0b08a'],['抹茶',GLAZE[4]],['芋頭',GLAZE[5]]].forEach(([t,col],i)=>{ c.fillStyle=col; c.fillText(t,S/2,118+i*44); }); },256);
  for(const s of [1,-1]){ const p=new THREE.Group(); p.position.y=.52; p.rotation.x=-s*.18; g.add(p);
    rbox(.36,.5,.02,CHOC,0,-.5,s*.02,.004,p);
    const b=new THREE.Mesh(new THREE.PlaneGeometry(.3,.42),new THREE.MeshStandardMaterial({map:tex,roughness:.9})); b.position.set(0,-.25,s*.033); if(s<0) b.rotation.y=Math.PI; p.add(b); } }
function pot(x,z,s=1){ cyl(.13*s,.1*s,.22*s,'#e8e2d6',x,.09,z,12); sphere(.17*s,mat('#7cae6a',{flatShading:true}),x,.09+.33*s,z); for(let i=0;i<4;i++) sphere(.03*s,'#f4a9bf',x+Math.cos(i*1.6)*.12*s,.09+.4*s,z+Math.sin(i*1.6)*.12*s); }

function donut(){ seed=7; halfPad();
  const Y=.1, W=2.7, D=1.4, h=1.4, cx=-.1, cz=-.85, fz=cz+D/2;
  rbox(W+.12,.14,D+.1,'#dfe0dc',cx,Y,cz,.02);
  rbox(W,h,D,wallM(W,h),cx,Y+.14,cz,.02);
  for(const x of [cx-W/2+.04,cx+W/2-.04]) rbox(.09,h,.09,TRIM,x,Y+.14,fz+.01,.01);
  const top=Y+.14+h; rbox(W+.16,.08,D+.16,TRIM,cx,top,cz,.01); rbox(W+.06,.22,D+.06,wallM(W,.3),cx,top+.08,cz,.01); rbox(W+.14,.06,D+.14,TRIM,cx,top+.3,cz,.01); rbox(W+.08,.025,.02,CHOC,cx,top+.16,fz+.04,.003);
  for(let i=0;i<12;i++) rbox(.06,.04,.04,TRIM,cx-W/2+.12+i*(W-.24)/11,top+.04,fz+.1,.004);
  bigDonut(cx+.55,top+.36,cz+.1);
  shopSign('donut',cx-.55,top+.08,fz+.06,1.05);   // 招牌（12-02 商標）
  showcase(cx-.45,Y+.42,fz+.01,1.35,.78);
  door(cx+.85,Y+.14,fz+.01);
  awning(W-.1,cx,Y+1.42,fz+.04,.58);
  wallLamp(cx+1.28,Y+1.0,fz+.02);
  { const r=add(new THREE.Mesh(new THREE.TorusGeometry(.16,.03,8,24),mat(CHOC))); r.position.set(cx+W/2+.005,Y+.85,cz); r.rotation.y=Math.PI/2;
    const gl=add(new THREE.Mesh(new THREE.CircleGeometry(.15,24),mat('#fff3e6',{emissive:new THREE.Color('#ffe2c4'),emissiveIntensity:.25}))); gl.position.set(cx+W/2+.003,Y+.85,cz); gl.rotation.y=Math.PI/2; }
  table(-1.2,1.05); table(.45,1.05); aBoard(1.75,.5,-.35);
  pot(-2.35,.3); pot(2.5,-.05);
  for(const [x,z,k,c] of [[-3.1,-1.15,.5],[3.1,-1.15,.5,'#6fc463']]) tree(x,z,k,c);
}
export const DONUT_LV=[['donut','甜甜圈店',donut,'half']], DONUT_TOP=[0,3.3];
