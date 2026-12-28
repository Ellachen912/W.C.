/* Winston City 第三階段：火鍋店（美食區，半格，一級；12-02 家長：咖啡廳改成火鍋店）
   主題色：暖白灰泥牆＋栗紅木格窗門＋金色點綴；招牌特徵是屋頂上的大鴛鴦鍋（一半紅湯、一半白湯，會冒熱氣）。
   造型：兩層木造店面、雙坡陶瓦屋頂；一樓正面左邊木格大窗（裡面看得到兩桌小火鍋）、右邊栗紅雙開玻璃門；
         門窗上方一條斜斜的筒瓦小雨遮＋「火鍋」招牌；門口兩盞小燈籠、候位長椅、菜單立牌；側面一箱新鮮青菜（菜園送來的）。
   座標同冰淇淋店的半格：建地中心為原點、正門朝 +z。 */
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { shopSign } from './logos.js';
import { registerVisitDoor } from './visit-doors.js?v=fd5';
import { HOTPOT_ROOM, addHotpotInterior } from './hotpot-table.js?v=bh1228r6focus';
import * as THREE from 'three';
import * as L from './lib.js';
const { add, rbox, cyl, mat, tree } = L;

function sphere(r,c,x,y,z,o={},parent){
  const mesh=add(new THREE.Mesh(new THREE.SphereGeometry(r,10,7),c.isMaterial?c:mat(c,o)),parent);
  mesh.position.set(x,y,z); return mesh;
}
const WALL='#f4ece0', BASE='#d9cbb8', RED='#935334', RED2='#643822', GOLD='#d9b064', CREAM='#fbf5ea', DARK='#3c3434';
const STEEL=mat('#dd925a',{metalness:.45,roughness:.35}), STEEL2=mat('#ffca87',{metalness:.45,roughness:.4});
function grp(x,y,z,ry=0){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; L.ROOT.add(g); return g; }

/* 暖白灰泥牆：淡淡斑駁 */
const wallTex=L.canvasTex((g,S)=>{ g.fillStyle=WALL; g.fillRect(0,0,S,S); let r=11; const R=()=>((r=r*16807%2147483647)/2147483647);
  for(let i=0;i<160;i++){ g.fillStyle=R()<.5?`rgba(160,120,90,${R()*.06})`:`rgba(255,255,250,${R()*.14})`; g.beginPath(); g.ellipse(R()*S,R()*S,6+R()*28,4+R()*14,R()*3,0,7); g.fill(); }
  for(let i=0;i<600;i++){ g.fillStyle=`rgba(130,100,80,${R()*.09})`; g.fillRect(R()*S,R()*S,2,2); } });
const wallM=(w,h)=>L.texMat('hotpotWall',wallTex,Math.max(1,w/1.2),Math.max(1,h/1.2));
/* 地面：米色石板＋淡紅小點 */
const paveTex=L.canvasTex((g,S)=>{ g.fillStyle='#c8bdae'; g.fillRect(0,0,S,S); const C=['#ebe3d6','#e2d9ca','#efe8dc','#ddd3c4'];
  for(let j=0;j<4;j++) for(let i=0;i<4;i++){ g.fillStyle=C[(i*3+j)%4]; g.fillRect(i*64+1.5,j*64+1.5,61,61); }
  g.fillStyle='rgba(160,70,60,.22)'; for(let j=0;j<4;j++) for(let i=0;i<4;i++) if((i+j)%2===0){ g.beginPath(); g.arc(i*64+32,j*64+32,6,0,7); g.fill(); } });
function halfPad(inset=.18,h=.09){ const R=4.2, Hh=Math.sqrt(3)*R, oz=-Hh*.24, s=new THREE.Shape(); const hw=z=>R-(z-oz)/(Hh/2)*(R/2);
  const z0=oz+inset, z1=oz+Hh/2-inset; [[-(hw(z0)-inset),z0],[hw(z0)-inset,z0],[hw(z1)-inset,z1],[-(hw(z1)-inset),z1]].forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z)); s.closePath();
  const geo=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.02,bevelSize:.03,bevelSegments:2}); geo.rotateX(-Math.PI/2);
  const p=geo.attributes.position, uv=geo.attributes.uv; for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)*.33,p.getZ(i)*.33);
  const m=add(new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:paveTex,roughness:.85}))); m.receiveShadow=true; return m; }

/* 小火鍋（桌上用）：鍋＋紅白湯＋一點料 */
function miniPot(x,y,z,r,parent){ cyl(r*.8,r*.7,r*.25,DARK,x,y,z,12,parent); cyl(r,r*.9,r*.55,STEEL,x,y+r*.25,z,16,parent);
  const top=y+r*.8+.004; for(const [s,c] of [[0,'#d9674f'],[Math.PI,'#f3e4c6']]){ const h=add(new THREE.Mesh(new THREE.CircleGeometry(r*.9,12,s,Math.PI),mat(c,{roughness:.4})),parent); h.rotation.x=-Math.PI/2; h.position.set(x,top,z); } }

/* 每團熱氣只用一張面向鏡頭的貼圖，紅白湯共用。 */
const steamTex=L.canvasTex((ctx,size)=>{
  for(const [x,y,r,alpha] of [[.47,.54,.38,.9],[.34,.49,.23,.38],[.64,.42,.24,.45],[.52,.29,.20,.33]]){
    const gradient=ctx.createRadialGradient(x*size,y*size,0,x*size,y*size,r*size);
    gradient.addColorStop(0,`rgba(255,255,255,${alpha})`);
    gradient.addColorStop(.48,`rgba(255,255,255,${alpha*.55})`);
    gradient.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=gradient;
    ctx.fillRect(0,0,size,size);
  }
},64);

function potSteam(pot, surfaceY){
  const steam=new THREE.Group();
  steam.name='屋頂火鍋熱氣';
  steam.userData.moving=1;
  pot.add(steam);
  const sources=[[-.20,-.17],[.18,.17]];
  const wisps=sources.flatMap(([x,z],side)=>Array.from({length:4},(_,i)=>{
    const material=new THREE.SpriteMaterial({map:steamTex,color:'#ffffff',opacity:0,depthWrite:false,toneMapped:false});
    material.userData.keep=true; // 每團透明度各自變化。
    const sprite=new THREE.Sprite(material);
    sprite.raycast=()=>{};   // 遊戲量地板（visit.js）的射線沒有設鏡頭，碰到 Sprite 會出錯；熱氣本來就不用被點到
    sprite.userData.noRay=1;
    steam.add(sprite);
    return {sprite,x,z,side,phase:i/4+side*.11,roll:(i-1.5)*.27};
  }));
  L.anims.push(t=>{
    for(const {sprite,x,z,side,phase,roll} of wisps){
      const a=(t/(side===0?3.4:3.8)+phase)%1;
      const width=.18+.46*a;
      sprite.position.set(x+.12*a*Math.sin(a*5+phase*5)+.13*a*a,surfaceY+.045+.83*a,z+.12*a*a);
      sprite.scale.set(width,width*1.2,1);
      sprite.material.rotation=roll+.65*a;
      sprite.material.opacity=Math.min(1,a/.12)*(1-a)**1.12;
    }
  });
}

/* 屋頂大鴛鴦鍋：陶鍋＋中間隔板、紅湯白湯、豆腐、玉米、香菇、丸子、青菜、蝦子，冒熱氣 */
/* 鴛鴦鍋貼圖：太極式 S 形隔線，紅湯在後（-z）、白湯在前，各有一個小圓「眼」 */
const yinTex=L.canvasTex((c,S)=>{ const m=S/2, r=S*.485;
  c.fillStyle='#f3e4c6'; c.beginPath(); c.arc(m,m,r,0,Math.PI*2); c.fill();
  c.fillStyle='#d9674f'; c.beginPath(); c.arc(m,m,r,Math.PI,Math.PI*2); c.arc(m+r/2,m,r/2,0,Math.PI,false); c.arc(m-r/2,m,r/2,0,Math.PI,true); c.fill();   // 上半紅，右邊鼓進白湯、左邊讓出白湯的鼓
  c.fillStyle='#f3e4c6'; c.beginPath(); c.arc(m+r/2,m+r*.25,r*.12,0,Math.PI*2); c.fill();
  c.fillStyle='#d9674f'; c.beginPath(); c.arc(m-r/2,m-r*.25,r*.12,0,Math.PI*2); c.fill();
  c.strokeStyle='#b9bec6'; c.lineWidth=S*.022; c.beginPath(); c.arc(m+r/2,m,r/2,0,Math.PI,false); c.moveTo(m,m); c.arc(m-r/2,m,r/2,0,Math.PI,true); c.stroke();
},256);
function bigPot(x,y,z){ const g=grp(x,y,z), R=.62, H=.2, by=.14; g.userData.foodSign=1;   /* 12-10 家長：食物招牌晚上自己亮（night_glow.js） */ 
  cyl(.5,.54,.1,CREAM,0,0,0,28,g); cyl(.4,.44,.06,DARK,0,.1,0,28,g);                    // 圓底座＋爐
  // 扁圓的大鴛鴦鍋：寬、矮、鍋壁往外鼓（旋轉成形）
  const prof=[[0,0],[R*.62,0],[R*.86,.025],[R*.97,.075],[R*1.0,.14],[R*.99,H]].map(([r,h])=>new THREE.Vector2(r,h));
  const body=add(new THREE.Mesh(new THREE.LatheGeometry(prof,40),new THREE.MeshStandardMaterial({color:'#dd925a',roughness:.35,metalness:.12,side:THREE.DoubleSide})),g); body.position.y=by;
  const lip=add(new THREE.Mesh(new THREE.TorusGeometry(R*.995,.032,8,40),STEEL2),g); lip.rotation.x=Math.PI/2; lip.position.y=by+H;
  for(const s of [-1,1]){ const hd=add(new THREE.Mesh(new THREE.TorusGeometry(.075,.022,6,14,Math.PI),STEEL2),g); hd.position.set(s*(R+.03),by+H-.02,0); hd.rotation.set(0,0,s*-Math.PI/2); }   // 兩邊小耳把
  const top=by+H-.03;
  { const h=add(new THREE.Mesh(new THREE.CircleGeometry(R*.96,40),new THREE.MeshStandardMaterial({map:yinTex,roughness:.35,transparent:true})),g); h.rotation.x=-Math.PI/2; h.position.y=top; }
  // 紅湯那半邊（-z… 旋轉後是後面 +z？CircleGeometry 從 +x 開始逆時針，轉平後 0～π 在 -z），料放兩邊
  for(const [px,pz] of [[-.25,-.22],[.18,-.3]]) for(let k=0;k<3;k++) sphere(.022,'#e8a04a',px+(k-1)*.05,top+.01,pz+(k%2)*.04,{roughness:.5},g);   // 紅湯裡的辣油泡
  // 料
  rbox(.12,.07,.12,'#fbf6e6',-.3,top-.02,.22,.015,g).rotation.y=.4;                       // 豆腐
  rbox(.11,.07,.11,'#fbf6e6',-.12,top-.02,.34,.015,g).rotation.y=-.3;
  { const c=cyl(.07,.07,.07,'#f2cf55',.2,top-.03,.24,12,g); c.rotation.x=.25; }          // 玉米
  for(const [px,pz] of [[.36,.08],[.05,.42]]){ sphere(.065,'#e9ddc8',px,top+.01,pz,{},g); }   // 魚丸
  { const m=sphere(.08,'#8a5a3c',-.05,top+.01,-.18,{},g); m.scale.y=.45; cyl(.025,.03,.05,'#efe2c8',-.05,top-.03,-.18,8,g); }   // 香菇
  { const m=sphere(.08,'#8a5a3c',.34,top+.01,-.12,{},g); m.scale.y=.45; }
  for(const [px,pz,ry] of [[-.36,-.06,.5],[.0,-.42,-.3]]){ const v=sphere(.1,mat('#77b85c',{flatShading:true}),px,top+.01,pz,{},g); v.scale.set(1.3,.3,.7); v.rotation.y=ry; }   // 青菜
  { const s=add(new THREE.Mesh(new THREE.TorusGeometry(.07,.028,6,12,Math.PI*1.4),mat('#f28a5b',{roughness:.5})),g); s.rotation.x=-Math.PI/2; s.position.set(-.36,top+.02,.02); }   // 蝦子（紅湯旁邊）
  // 一雙筷子靠在鍋邊
  for(const dx of [0,.04]){ const c=cyl(.012,.012,.62,'#c99a5a',R*.62+dx*2,top+.176,.095,6,g); c.rotation.set(0,0,-.73-dx*2); }
  potSteam(g,top);
  return g; }

/* 木格大窗：栗紅框＋格子＋暖光＋看得到裡面兩桌小火鍋 */
function latticeWindow(x,y,z,w,h){ const g=grp(x,y,z), D=.3;   // 往外凸出的窗：後面暖光牆、中間兩桌小火鍋、前面玻璃和木格
  const warm=mat('#fff0dc',{emissive:new THREE.Color('#ffd7a8'),emissiveIntensity:.35});
  rbox(w,h,.02,warm,0,0,.01,.004,g);
  for(const s of [-1,1]) rbox(.02,h,D,warm,s*(w/2-.01),0,D/2,.003,g);
  rbox(w,.03,D,mat('#b98a62'),0,0,D/2,.003,g);                                         // 木地板
  for(const tx of [-w/4,w/4]){ cyl(.03,.04,.2,DARK,tx,.02,.15,8,g); cyl(.16,.16,.025,'#c48a5a',tx,.22,.15,16,g); miniPot(tx,.245,.15,.1,g);
    for(const s of [-1,1]) cyl(.05,.05,.1,'#c75b4c',tx+s*.2,.02,.12,10,g); }              // 紅色小圓凳
  rbox(w+.12,.07,D+.02,RED,0,h,D/2-.01,.01,g); rbox(w+.12,.07,D+.06,RED,0,-.06,D/2,.01,g);   // 上下框
  for(const s of [-1,1]) rbox(.07,h+.07,.08,RED,s*(w/2+.025),-.03,D,.008,g);
  // 上面一排木格、下面透明
  for(let i=1;i<6;i++) rbox(.018,h*.24,.02,RED2,-w/2+i*w/6,h*.76,D+.01,.002,g);
  rbox(w,.022,.022,RED2,0,h*.75,D+.01,.002,g); rbox(.022,h*.75,.022,RED2,0,0,D+.01,.002,g);
  rbox(w,h,.01,new THREE.MeshStandardMaterial({color:'#e3f1f4',transparent:true,opacity:.16,roughness:.05,depthWrite:false}),0,0,D,.002,g);
  rbox(w,.1,.13,RED2,0,-.16,D+.08,.01,g); for(let i=0;i<6;i++) sphere(.05,mat(i%2?'#6fa55e':'#82b56c',{flatShading:true}),-w/2+.13+i*(w-.26)/5,-.04,D+.08,{},g); }

/* 雙開玻璃門 */
function door(x,y,z){
  const g=grp(x,y,z);g.name='Visitor entrance';g.userData.keep=1;
  for(const sign of [-1,1])rbox(.045,.96,.075,RED2,sign*.345,0,0,.007,g);
  rbox(.73,.065,.075,RED2,0,.94,0,.007,g);
  const leaves=[-1,1].map(sign=>{
    const h=new THREE.Group();h.position.set(sign*.33,0,.026);h.userData.moving=true;g.add(h);
    const u=-sign*.163;
    rbox(.322,.94,.045,RED,u,0,0,.007,h);
    rbox(.266,.84,.022,mat('#fff3e2',{emissive:new THREE.Color('#ffdcb0'),emissiveIntensity:.3}),u,.04,.027,.004,h);
    rbox(.02,.3,.03,GOLD,-sign*.302,.34,.052,.003,h);
    if(sign===1)rbox(.14,.065,.015,CREAM,u,.7,.052,.003,h);
    return h;
  });
  registerVisitDoor(g,p=>leaves.forEach((h,i)=>h.rotation.y=(i?1:-1)*p*1.40));
  rbox(.72,.04,.18,'#cfc3b2',0,-.02,.09,.004,g);
}

/* 小燈籠（低彩度紅，金色上下蓋） */
function lantern(x,y,z){ cyl(.004,.004,.12,DARK,x,y,z,4); const l=sphere(.085,mat('#c75b4c',{emissive:new THREE.Color('#ff9c6a'),emissiveIntensity:.25,roughness:.6}),x,y-.06,z); l.scale.y=1.25;
  cyl(.045,.045,.03,GOLD,x,y-.0,z,10); cyl(.045,.045,.03,GOLD,x,y-.17,z,10); cyl(.006,.006,.08,'#e3c070',x,y-.25,z,4); }

function waitBench(x,z,ry){ const g=grp(x,.09,z,ry);
  rbox(.7,.05,.2,'#c48a5a',0,.2,0,.015,g); rbox(.7,.18,.04,'#c48a5a',0,.27,-.09,.015,g);
  for(const s of [-1,1]) rbox(.05,.2,.18,RED2,s*.29,0,0,.01,g); }
/* 菜單立牌 */
function aBoard(x,z,ry){ const g=grp(x,.09,z,ry), tex=L.canvasTex((c,S)=>{ c.fillStyle='#2f3530'; c.fillRect(0,0,S,S); c.fillStyle='#f6e7c8'; c.font='bold 46px sans-serif'; c.textAlign='center';
    c.fillText('今日湯頭',S/2,62); c.font='bold 38px sans-serif'; c.fillStyle='#f0a58a'; c.fillText('紅湯麻辣',S/2,130); c.fillStyle='#f6e7c8'; c.fillText('昆布白湯',S/2,185); c.fillText('番茄鍋',S/2,238); },256);
  for(const s of [1,-1]){ const p=new THREE.Group(); p.position.y=.52; p.rotation.x=-s*.18; g.add(p);
    rbox(.36,.5,.02,RED,0,-.5,s*.02,.004,p);
    const b=new THREE.Mesh(new THREE.PlaneGeometry(.3,.42),new THREE.MeshStandardMaterial({map:tex,roughness:.9})); b.position.set(0,-.25,s*.033); if(s<0) b.rotation.y=Math.PI; p.add(b); } }
/* 一箱青菜：木箱＋高麗菜、玉米、蘿蔔 */
function vegCrate(x,z,ry){ const g=grp(x,.09,z,ry);
  rbox(.42,.2,.28,'#c49a68',0,0,0,.01,g); for(const y of [.06,.14]) rbox(.43,.02,.29,'#a67c4e',0,y,0,.003,g);
  for(const [px,pz] of [[-.11,-.04],[.08,.06]]){ const c=sphere(.09,mat('#a6cf7c',{flatShading:true}),px,.24,pz,{},g); c.scale.y=.85; }
  for(const pz of [-.06,.02]){ const c=cyl(.03,.03,.2,'#f2cf55',.12,.22,pz,8,g); c.rotation.z=Math.PI/2.2; }
  sphere(.05,'#f4efe4',-.02,.25,.1,{},g); }
function pot(x,z,s=1){ cyl(.13*s,.1*s,.22*s,'#c98a6a',x,.09,z,12); sphere(.17*s,mat('#6fa55e',{flatShading:true}),x,.09+.33*s,z); }

function hotpot(){ halfPad();
  const Y=.1, W=3.12, D=1.4, h=1.42, cx=0, cz=-.85, fz=cz+D/2;
  rbox(W+.12,.14,D+.1,BASE,cx,Y,cz,.02);                                               // 牆腳
  // 保留正面、門窗、屋瓦與招牌的原造型，但拆除實心量體，改成真實薄牆。
  const root=L.ROOT, cover=new THREE.Group();cover.name='Hotpot cutaway';cover.userData.moving=1;cover.userData.rigid=1;root.add(cover);
  const left=.8-.33,right=.8+.33,wy=Y+.14,wm=wallM(W,h);
  const firstTop=Y+.14+h, upperH=.9, upperW=W-.16, upperD=D-.10, upperFront=cz+upperD/2,top=firstTop+upperH;
  // 背牆與左側壁保留，前／右牆及屋頂在用餐演出期間暫時隱藏。
  rbox(W,h,.085,wm,cx,wy,cz-D/2+.043,.005,root);
  rbox(.085,h,D-.085,wm,-W/2+.043,wy,cz+.043,.005,root);
  rbox(.085,h,D-.085,wm,W/2-.043,wy,cz+.043,.005,cover);
  rbox(left+W/2,h,.09,wm,(left-W/2)/2,wy,fz-.045,.005,cover);
  rbox(W/2-right,h,.09,wm,(right+W/2)/2,wy,fz-.045,.005,cover);
  rbox(.66,h-.94,.09,wm,.8,wy+.94,fz-.045,.005,cover);
  rbox(upperW,upperH,.075,wallM(upperW,upperH),cx,firstTop,cz-upperD/2+.038,.005,root);
  rbox(.075,upperH,upperD-.075,wallM(upperW,upperH),-upperW/2+.038,firstTop,cz+.038,.005,root);
  rbox(.075,upperH,upperD-.075,wallM(upperW,upperH),upperW/2-.038,firstTop,cz+.038,.005,cover);
  rbox(upperW,upperH,.075,wallM(upperW,upperH),cx,firstTop,upperFront-.038,.005,cover);
  for(const x of [cx-W/2+.04,cx+W/2-.04])rbox(.1,h,.1,RED,x,wy,fz+.01,.01,cover);
  // 原有門口多一階矮踏階，入口保持原位置。
  rbox(.72,.065,.19,BASE,.8,.11,.045,.008,root);
  rbox(.72,.065,.115,BASE,.8,.175,-.044,.006,root);
  L.setRoot(cover);
  const timber=new Map();
  function beam(w,h,d,c,x,y,z){
    const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),c.isMaterial?c:mat(c));
    part.position.set(x,y+h/2,z);
    if(!timber.has(c))timber.set(c,[]);
    timber.get(c).push(part);
    return part;
  }
  // 一、二樓交界的木梁，以及二樓獨立的用餐窗。
  beam(W+.09,.087,D+.1,RED2,cx,firstTop-.054,cz);
  beam(W+.055,.042,D+.065,RED,cx,firstTop+.033,cz);
  const diningGlass=mat('#ead4b1',{roughness:.31,userData:{night:true,nightStrength:.46}});
  const sillY=firstTop+.198, windowH=.50, windowW=.64, panelZ=upperFront+.043;
  for(const x of [-.98,0,.98]){
    beam(windowW+.07,windowH+.055,.038,RED2,x,sillY-.024,panelZ-.022);
    beam(windowW,windowH,.024,diningGlass,x,sillY,panelZ);
    for(const u of [-.32,-.107,.107,.32]){
      beam(.026,windowH,.032,RED,x+u,sillY,panelZ+.021);
    }
    beam(windowW+.018,.026,.032,RED,x,sillY+windowH*.64,panelZ+.021);
    beam(windowW+.14,.047,.105,RED2,x,sillY-.049,panelZ+.016);
    beam(windowW+.12,.045,.085,RED,x,sillY+windowH,panelZ+.003);
  }
  for(const x of [-1.44,-.49,.49,1.44]){
    beam(.080,upperH,.072,RED,x,firstTop,upperFront+.012);
  }
  for(const side of [-1,1]){
    const wallX=side*upperW/2;
    for(const dz of [-.61,.61]) beam(.072,upperH,.085,RED,wallX,firstTop,cz+dz);
    const windowX=wallX+side*.046;
    beam(.035,windowH+.055,.65,RED2,windowX,sillY-.024,cz);
    beam(.024,windowH,.57,diningGlass,windowX+side*.018,sillY,cz);
    for(const dz of [-.285,0,.285]) beam(.03,windowH,.027,RED,windowX+side*.03,sillY,cz+dz);
    beam(.03,.026,.57,RED,windowX+side*.03,sillY+windowH*.64,cz);
    beam(.09,.047,.69,RED2,windowX,sillY-.049,cz);
    beam(.07,.045,.68,RED,windowX,sillY+windowH,cz);
  }
  // 雙坡陶瓦屋頂，屋脊與簷口木框
  const tiles=L.tileMat('#ce6344');
  for(const side of [-1,1]){
    beam(W+.42,.082,1.04,tiles,0,top+.17,cz+side*.452).rotation.x=side*.46;
    beam(W+.46,.093,.09,RED2,0,top-.055,cz+side*.91);
    for(const x of [-1,1].map(d=>d*(W/2+.18))){
      beam(.104,.14,1.09,RED,x,top+.158,cz+side*.452).rotation.x=side*.46;
    }
    if(side===1){const end=new THREE.Mesh(new THREE.CylinderGeometry(.092,.092,W+.5,10),mat('#ae4d32'));
    end.rotation.z=Math.PI/2;end.position.set(0,top+.453,cz);add(end)}
    const x=side*W/2;
    for(let i=-5;i<=5;i++)beam(.045,.445-.074*Math.abs(i),.133,CREAM,side*upperW/2,top,cz+i*.131);
    for(const dz of [-.67,0,.67])beam(.102,1.48+(dz===0?.38:0),.085,RED2,x,.19,cz+dz);
    for(const y of [.2,.58,1.25,1.56])beam(.09,.07,1.48,RED,x,y,cz);
    for(let j=-3;j<=3;j++)beam(.05,.39,.026,RED2,x+side*.036,.709,cz-.05+j*.06);
    lantern(side*(W/2+.09),1.42,cz+.4);
  }
  for(let i=0;i<23;i++)beam(.129,.058,.49,i%3===0?'#ae7147':'#bf8357',(i-11)*.134,1.406,fz+.228).rotation.x=.37;
  beam(W+.12,.064,.07,RED2,0,1.302,fz+.438);
  for(let i=0;i<5;i++)beam(.243,.18,.026,'#ffe4bd',-1.066+i*.258,1.123,fz+.384).rotation.x=-.1;
  for(let i=0;i<4;i++)beam(.085,1.35,.097,RED2,[-1.51,.205,1.52,-1.41][i],.24,fz+.059);
  for(const parts of timber.values()){
    const shapes=parts.map(m=>{m.updateMatrix();return m.geometry.applyMatrix4(m.matrix)});
    add(new THREE.Mesh(mergeGeometries(shapes),parts[0].material));
    shapes.forEach(geo=>geo.dispose());
  }
  bigPot(0,top+.49,cz+.1).scale.setScalar(1.16);
  // 正面
  latticeWindow(cx-.63,Y+.42,fz+.01,1.46,.74);
  L.setRoot(root);
  door(cx+.8,Y+.14,fz+.01);
  L.setRoot(cover);

  shopSign('hotpot',cx-.63,firstTop-.125,fz+.26,1.0);   // 招牌（12-02 商標）
  for(const x of [-1.457,.19,1.476]) lantern(x,Y+1.08,fz+.463);
  // 側面小窗
  for(const s of [-1,1]){ rbox(.03,.4,.46,RED,cx+s*(W/2+.005),Y+.6,cz-.05,.006); rbox(.02,.32,.38,mat('#fff0dc',{emissive:new THREE.Color('#ffd7a8'),emissiveIntensity:.25}),cx+s*(W/2+.012),Y+.64,cz-.05,.004); }
  // 門口
  L.setRoot(root);
  addHotpotInterior(root);
  waitBench(-1.05,.55,0); aBoard(1.85,.55,-.35); vegCrate(-2.05,-.05,.3);
  pot(-1.75,.35,.9); pot(1.84,-.05,.9);
  for(const [x,z,k,c] of [[-3.1,-1.15,.5],[3.1,-1.15,.5,'#6fc463']]) tree(x,z,k,c);
}
export const HOTPOT_LV=[['hotpot','火鍋店',hotpot,'half']], HOTPOT_TOP=[0,4.2];


