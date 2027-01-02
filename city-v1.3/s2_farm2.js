import {teaField} from './tea_hedge.js?v=farm1230'
import {wareSet,dressing,stool,STOOL,TEA_TABLE} from './tea_set.js?v=tea0102m'
/* Winston City 第二階段：果園、茶園（農業區，整格，各 2 級；家長 2026-11-18 14:19 定 2 級、16:03「繼續做」）
   果園 Lv1 小果園：三排橘子樹（樹上掛橘子）、木頭水果攤（一箱箱橘子＝Food Pack Orange）、靠在樹上的木梯、竹籃、小工具棚
   果園 Lv2 觀光果園：加一排蘋果樹、一排香蕉樹（香蕉串＝Food Pack Banana）、採果小路、木頭拱門招牌「木星果園」、果汁攤（遮陽傘）、
                     小拖拉機（Kenney tractor）拉著水果車在樹之間慢慢來回；橘子偶爾從樹上掉進籃子
   茶園 Lv1 小茶園：三層梯田、一排排圓圓的茶樹、石階小路、竹編茶簍、採茶小木屋、招牌「木星茶園」
   茶園 Lv2 觀光茶園：梯田多一層、加一間紅柱黑瓦的奉茶亭（桌上有茶壺茶杯，會冒熱氣）、竹架上曬茶葉的圓竹盤、小水池
   一般的裝飾樹照舊用程式畫（家長 11-18 15:27）；果樹＝程式畫的樹＋Food Pack 的水果。
   座標：格子中心為原點、正門朝 +z；平頂六角形，可用範圍約 x ±3.3、z ±2.9。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, prism, tree, bush, hexPad, anims, puff } from './lib.js';
import { kit, FOOD } from './s1_kit.js';

const SOIL='#b9946a', GRASS='#9fd67a', WOOD='#a8703f', WOODD='#7a5236', ORANGE='#ff9a1f', LEAF='#3f9a54', LEAF2='#58b06a';
function grp(x,y,z,ry=0,parent){ const g=new THREE.Group(); g.position.set(x,y,z); g.rotation.y=ry; (parent||ROOT).add(g); return g; }
function rectTex(w,h,draw){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4; return t; }
function textTex(txt,bg,fg){ return rectTex(1024,220,(g,W,H)=>{ g.fillStyle=bg; g.fillRect(0,0,W,H); g.fillStyle=fg; g.textAlign='center'; g.textBaseline='middle'; g.font=`bold ${Math.min(H*.62,W*.9/txt.length)}px "PingFang TC","Noto Sans CJK TC","Noto Sans TC",sans-serif`; g.fillText(txt,W/2,H*.55); }); }
function plate(tex,w,h,x,y,z,ry=0,parent){ const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tex,roughness:.8})); p.position.set(x,y,z); p.rotation.y=ry; add(p,parent); return p; }
const sm=t=>t<=0?0:t>=1?1:t*t*(3-2*t);

/* ======================= 果園 ======================= */
/* 果樹：咖啡色樹幹＋圓圓的深綠樹冠＋外面一圈水果（程式畫的小球，比較輕） */
function fruitTree(x,z,fruit=ORANGE,s=1){ cyl(.06*s,.09*s,.5*s,'#8a6a4a',x,.09,z,8);
  const c=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.42*s,1),mat(LEAF,{flatShading:true}))); c.position.set(x,.09+.78*s,z); c.scale.set(1,.85,1);
  const c2=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.28*s,1),mat(LEAF2,{flatShading:true}))); c2.position.set(x+.12*s,.09+1.02*s,z+.05*s);
  const fm=mat(fruit,{roughness:.5}); for(let i=0;i<7;i++){ const a=i/7*Math.PI*2+x, yy=.62+(i%3)*.13; const f=new THREE.Mesh(new THREE.SphereGeometry(.065*s,10,8),fm); f.position.set(x+Math.cos(a)*.39*s,.09+yy*s,z+Math.sin(a)*.37*s); add(f); } }
/* 香蕉樹：細樹幹＋大片垂下的葉子＋一串香蕉（Food Pack Banana） */
function bananaTree(x,z,s=1){ cyl(.06*s,.08*s,.9*s,'#9a8a5a',x,.09,z,8);
  for(let i=0;i<6;i++){ const a=i/6*Math.PI*2, g=grp(x,.09+.9*s,z); g.rotation.y=a; const l=rbox(.45*s,.02,.16*s,'#5cbf4a',.2*s,0,0,.01,g); l.rotation.z=-.55; }
  kit(FOOD('Banana'),x+.12*s,z+.08,{h:.24*s,y0:.09+.52*s,rot:1.2}); }
function crate(x,z,fruit,ry=0,n=4,y=0){ const g=grp(x,y,z,ry); rbox(.42,.2,.3,WOOD,0,.09,0,.02,g); for(let i=0;i<3;i++) rbox(.43,.02,.31,WOODD,0,.13+i*.06,0,.005,g);
  for(let i=0;i<n;i++) kit(FOOD(fruit),x+(-.13+(i%2)*.26)*Math.cos(ry)+(-.07+Math.floor(i/2)*.14)*Math.sin(ry),z-(-.13+(i%2)*.26)*Math.sin(ry)+(-.07+Math.floor(i/2)*.14)*Math.cos(ry),{h:.11,y0:y+.27,rot:i*1.7}); }
function basket(x,z,c=ORANGE){ cyl(.15,.11,.18,'#c99a5a',x,.09,z,12); cyl(.155,.155,.03,'#a8783f',x,.27,z,12); for(let i=0;i<4;i++) sphere(.06,c,x-.05+(i%2)*.1,.29,z-.04+Math.floor(i/2)*.08,{roughness:.5}); }
function ladder(x,z,ry){ const g=grp(x,.09,z,ry); g.rotation.x=-.25; for(const s of [-1,1]) rbox(.04,1.1,.04,WOOD,s*.14,0,0,.01,g); for(let i=0;i<5;i++) rbox(.28,.03,.03,WOODD,0,.15+i*.2,0,.005,g); }
function shed(x,z){ rbox(.9,.7,.7,'#c98d55',x,.09,z,.02); prism(1.05,.85,.35,'#7a5236',x,.79,z,'x'); rbox(.36,.5,.03,'#6e4627',x,.09,z+.36,.01); }
function fruitStand(x,z){ const g=grp(x,0,z); rbox(1.1,.5,.45,WOOD,0,.09,0,.02,g); for(const s of [-1,1]) cyl(.03,.03,1.1,WOODD,s*.5,.09,-.15,6,g);
  rbox(1.25,.05,.6,'#ff9a1f',0,1.2,-.05,.01,g); rbox(1.25,.05,.6,'#ffffff',0,1.15,-.05,.01,g).scale.x=.98;
  plate(textTex('新鮮水果','#ffffff','#e0761a'),.7,.15,0,1.02,.1,0,g); crate(x-.25,z+.02,'Orange',0,4,.5); crate(x+.25,z+.02,'Orange',0,4,.5); }
function orchard(lv){ hexPad(SOIL,.42,.09,0);
  // 草地帶（樹下）
  for(const z of [-1.9,-.9,.1]) rbox(5.2,.012,.6,GRASS,-.2,.09,z,.004);
  // 三排橘子樹
  for(const z of [-1.9,-.9,.1]) for(let i=0;i<5;i++) fruitTree(-2.2+i*1.0,z,ORANGE,.95);
  ladder(-1.0,.42,.3); basket(-.65,.55); basket(.55,-.55); shed(2.65,-1.55); fruitStand(1.9,2.05);
  for(const [x,z] of [[-2.7,1.6],[-2.0,2.1]]) bush(x,z,.45,'#ffd166');
  // 橘子偶爾從樹上掉進籃子
  { const f=sphere(.065,ORANGE,-.62,1.0,.45,{roughness:.5}); anims.push(t=>{ const k=(t%6)/6; f.visible=k<.2; f.position.y=1.0-(.72*sm(k/.2)); }); }
  if(lv>=2){
    for(let i=0;i<4;i++) fruitTree(-1.7+i*1.0,.95,'#e5484d',.85);                              // 一排蘋果樹
    for(let i=0;i<3;i++) bananaTree(2.75,-.6+i*.75,.9);                                     // 右邊一排香蕉樹
    rbox(.6,.02,4.2,'#d9c29a',-2.75,.095,-.5,.004);                                         // 採果小路
    { const g=grp(-2.75,0,1.95); for(const s of [-1,1]) cyl(.06,.07,1.5,WOODD,s*.55,.09,0,8,g);   // 木頭拱門招牌
      const a=add(new THREE.Mesh(new THREE.TorusGeometry(.55,.06,8,20,Math.PI),mat(WOODD)),g); a.position.y=1.59; a.scale.y=.45;
      plate(textTex('木星果園','#f7ecd8','#7a4a1f'),1.0,.24,0,1.5,.07,0,g); for(const s of [-1,1]) sphere(.08,ORANGE,s*.4,1.72,.05,{},g); }
    { const jx=.8, jz=2.5; rbox(.8,.5,.4,'#ffd166',jx,.09,jz,.02); cyl(.03,.03,1.15,'#9aa0ab',jx,.09,jz-.05,6);   // 果汁攤＋遮陽傘
      const um=add(new THREE.Mesh(new THREE.ConeGeometry(.5,.22,8),mat('#ff9a1f',{flatShading:true}))); um.position.set(jx,1.32,jz-.05);
      for(let i=0;i<3;i++){ cyl(.05,.045,.14,['#ffb020','#ff6b6b','#ffe066'][i],jx-.22+i*.22,.6,jz+.05,10); cyl(.008,.008,.1,'#ffffff',jx-.2+i*.22,.74,jz+.05,4); } }
    // 小拖拉機拉水果車，在樹排之間慢慢來回
    { const g=grp(0,0,1.62); kit('models/car3/tractor.glb',0,0,{w:.75,rot:Math.PI/2,y0:.09,parent:g});
      const tr=grp(-.75,0,0,0,g); rbox(.55,.16,.36,WOOD,0,.2,0,.02,tr); for(const s of [-1,1]) cyl(.1,.1,.06,'#2f3440',s*.15,.12,.2,12,tr).rotation.x=Math.PI/2;
      for(let i=0;i<4;i++) sphere(.07,i%2?ORANGE:'#e5484d',-.18+i*.12,.45,0,{roughness:.5},tr);
      anims.push(t=>{ const k=(t*.06)%2, p=k<1?sm(k):1-sm(k-1); g.position.x=-1.6+p*1.55; g.rotation.y=k<1?0:Math.PI; }); }
  }
}

/* ======================= 茶園（家長 11-18 16:44 參考圖重做） =======================
   Lv1 小茶園：較小的梯田茶區（4 排），石板步道和石階上到右邊的製茶平台；平台上有茶架（圓竹盤曬茶葉）和茶席（矮桌、茶壺茶杯、小凳子）；不放烘茶機
   Lv2 觀光茶園：梯田擴大（7 排）＋前面一塊圓弧形茶區；平台上加烘焙茶的機器（滾筒烘茶機、煙囪）、揉茶機、第二個茶架；不加涼亭、不要池塘、不要小茶棚
   入口不做門框招牌，改成一塊刻字的石碑「木星茶園」。 */
const TEA_SOIL='#b58e67', TEA_SOIL2='#c5a581', TEA_A='#487d43', TEA_B='#6c9d50', TEA_C='#386440', STONEP='#cfc8b8', PLAT='#e2d3b2';
function teaRing(g,x,y,z,r,thick,color,vertical=false){
  const ring=add(new THREE.Mesh(new THREE.TorusGeometry(r,thick,6,18),mat(color)),g);
  ring.position.set(x,y,z);
  if(!vertical) ring.rotation.x=Math.PI/2;
  return ring;
}
function rack(x,z,ry=0){ const g=grp(x,0,z,ry); for(const sx of [-1,1]) for(const sz of [-1,1]) cyl(.025,.025,1.25,'#c9a36a',sx*.42,.32,sz*.32,6,g);   // 茶架：竹架三層，每層兩個圓竹盤曬茶葉
  for(let i=0;i<3;i++){ const y=.55+i*.32; for(const sz of [-1,1]) rbox(.9,.02,.03,'#b8925a',0,y,sz*.32,.004,g);
    for(const sx of [-1,1]){ const x=sx*.2;
      for(const b of [-.09,.09]) rbox(.026,.02,.67,'#b8925a',x+b,y,0,.004,g);   /* 01-02 家長：竹盤懸空 → 兩根橫桿托住，兩頭架在前後竹竿上 */
      cyl(.174,.165,.025,'#d8b282',x,y+.02,0,18,g);
      cyl(.150,.151,.012,'#879a4c',x,y+.044,0,14,g);
      teaRing(g,x,y+.058,0,.174,.013,'#b8925a');
      for(let k=0;k<5;k++){
        const a=k*2.4+i;
        const leaf=rbox(.043,.008,.019,k%2?'#668744':'#a3ae5d',x+Math.cos(a)*.102,y+.06,Math.sin(a)*.094,.002,g);
        leaf.rotation.y=a;
      } } }
  return g; }
function teaTable(x,z){ const g=grp(x,0,z); rbox(.96,.032,.37,'#8a5a32',0,.528,-.045,.008,g); rbox(.88,.030,.20,'#75482a',0,.500,-.010,.005,g); for(const sx of [-1,1]) for(const sz of [-1,1]) rbox(.045,.12,.045,'#6e4627',sx*.42,.385,sz*.13-.045,.006,g);   // 茶席（01-02 家長：重新佈置，椅子重做，只留兩個杯子）
  const own=o=>o.traverse(q=>{ if(q.isMesh&&q.material.isMeshPhysicalMaterial) q.userData.noMerge=1; });
  const d=dressing(); d.position.y=.56; g.add(d); const w=wareSet(); w.name='茶具'; w.position.y=.56; w.userData.moving=true; own(w); g.add(w);
  for(const sx of ['m','a']){ const q=stool(); q.position.set(STOOL.dx[sx],.39,STOOL.dz); q.name='茶凳'+sx; q.userData.moving=true; g.add(q); }
  puff(x+.31,.70,z-.165,{r:.03,rise:.3,drift:.03,n:3,op:.45,speed:.3}); return g; }
/* 烘茶機（01-02 15:42 家長：倒茶要有地方接、烘完要有出口）：右邊斜槽漏斗（胸前高、開口）→ 會轉的滾筒 → 左前小門、斜滑道 → 竹籃接。
   名字給動作用：'烘茶滾筒'（繞 x 轉）、'烘茶轉把'（繞 z 轉）、'烘茶小門'（往上拉） */
function roaster(x,z){ const g=grp(x,.39,z), iron='#4a5555', steel='#8d979a', dark='#22262b', move=(n,a,b,c)=>{ const q=grp(a,b,c,0,g); q.name=n; q.userData.moving=true; return q; };
  rbox(.68,.10,.38,'#6b6f78',0,0,0,.016,g); rbox(.21,.062,.022,iron,-.01,.018,.186,.006,g); rbox(.18,.046,.018,'#ff8a3a',-.01,.026,.194,.005,g).material=mat('#ff8a3a',{emissive:new THREE.Color('#ff6a1a'),emissiveIntensity:.6}); for(let k=0;k<3;k++) rbox(.012,.046,.006,iron,-.06+k*.05,.026,.205,.002,g);
  const disc=(r,h,c,a,b,d,p)=>{ const q=cyl(r,r,h,c,0,0,0,26,p); q.rotation.z=Math.PI/2; q.position.set(a,b,d); return q; };
  for(const s of [-.295,.275]){ disc(.186,.030,'#69746f',s,.27,0,g); rbox(s<0?.046:.038,.10,.24,iron,s,.085,0,.004,g); }   /* 比圓盤厚一點，兩個面不可以貼在同一個平面（會閃，01-02 家長） */
  const d=move('烘茶滾筒',0,.27,0); disc(.163,.545,'#8f9792',-.01,0,0,d); for(const s of [-.18,.16]){ const q=add(new THREE.Mesh(new THREE.TorusGeometry(.166,.011,8,30),mat('#3b3f48')),d); q.rotation.y=Math.PI/2; q.position.x=s; }
  for(let k=0;k<8;k++){ const a=k*Math.PI/4, q=rbox(.30,.008,.018,k%2?'#a9b1ab':'#737c78',0,0,0,.002,d); q.position.set(-.01,Math.cos(a)*.165,Math.sin(a)*.165); q.rotation.x=a; }
  cyl(.034,.034,.40,'#3b3f48',-.295,.445,0,14,g); cyl(.050,.036,.035,'#3b3f48',-.295,.845,0,14,g);
  { const t=grp(.376,.209,0,0,g); t.rotation.z=.278; rbox(.21,.010,.135,steel,0,-.010,0,.003,t); for(const s of [-1,1]){ const q=rbox(.21,.052,.010,steel,0,-.006,s*.074,.003,t); q.rotation.x=s*.16; } rbox(.012,.016,.158,iron,.104,-.014,0,.003,t); rbox(.15,.05,.17,'#a8743f',.685,-.39+.39,0,.008,g); rbox(.15,.006,.17,'#8a5a32',.685,.047,0,.002,g); }   // 斜槽：外高內低，茶葉自己滑進滾筒
  rbox(.008,.085,.120,dark,.297,.150,0,.002,g); for(const s of [-1,1]) rbox(.018,.222,.018,iron,.450,0,s*.055,.003,g);
  rbox(.050,.150,.045,iron,.310,.090,.190,.006,g); { const c=move('烘茶轉把',.310,.215,.222); const a=cyl(.016,.016,.022,steel,0,0,0,14,c); a.rotation.x=Math.PI/2; a.position.set(0,0,0); rbox(.062,.014,.010,steel,.026,-.007,.012,.003,c); const h=cyl(.0095,.0095,.052,'#a06a3a',0,0,0,12,c); h.rotation.x=Math.PI/2; h.position.set(.052,0,.040); }
  rbox(.125,.110,.040,iron,-.215,.125,.158,.006,g); rbox(.088,.072,.006,dark,-.215,.142,.1785,.001,g);
  { const t=grp(-.215,.128,.245,0,g); t.rotation.x=.30; rbox(.092,.008,.150,steel,0,-.006,0,.002,t); for(const s of [-1,1]) rbox(.008,.034,.150,steel,s*.048,-.004,0,.002,t); }   // 出茶滑道
  { const q=move('烘茶小門',-.215,.142,.186); rbox(.084,.070,.008,'#c2c8bd',0,0,0,.002,q); const l=cyl(.006,.006,.085,iron,0,0,0,10,q); l.rotation.set(.85,0,.62); l.position.set(-.026,.072,.032); sphere(.013,'#a06a3a',-.052,.098,.062,{},q); }
  const ga=cyl(.030,.030,.014,'#e6e1cd',0,0,0,18,g); ga.rotation.x=Math.PI/2; ga.position.set(.175,.050,.196); teaRing(g,.175,.050,.204,.029,.004,iron,true); const nd=rbox(.020,.004,.004,'#9e4b3b',.176,.050,.206,.001,g); nd.rotation.z=.69;
  puff(x-.295,1.30,z,{color:'#e8e8e8',r:.06,rise:.6,drift:.08,n:4,op:.5,speed:.3}); return g; }
/* 揉茶台（01-02 家長：撚茶要自己一段）：做矮，兩個人站在後面、手握橫桿就能推著轉。'揉茶把' 是會動的部分（vip_tea.js 推） */
function roller(x,z){ const g=grp(x,0,z), iron='#4d655f', timber='#916e49', metal='#b3b9aa';
  rbox(.44,.030,.38,timber,0,.495,0,.008,g); for(const a of [-1,1]) for(const b of [-1,1]) rbox(.040,.11,.040,'#76573a',a*.18,.386,b*.15,.005,g); rbox(.36,.02,.03,'#76573a',0,.43,.15,.004,g);
  cyl(.155,.140,.012,metal,0,.524,0,28,g); teaRing(g,0,.540,0,.155,.009,metal); for(let i=0;i<10;i++){ const a=i*Math.PI/5, q=rbox(.050,.004,.007,'#98a08f',Math.cos(a)*.108,.5355,Math.sin(a)*.108,.001,g); q.rotation.y=-a; }
  const p=grp(0,0,0,0,g); p.name='揉茶把'; p.userData.moving=true; cyl(.060,.068,.045,'#85948a',0,.541,0,22,p); teaRing(p,0,.586,0,.056,.006,iron); cyl(.012,.012,.026,iron,0,.586,0,10,p); rbox(.022,.012,.115,iron,0,.606,-.050,.004,p); const h=cyl(.0085,.0085,.46,timber,0,0,0,12,p); h.rotation.z=Math.PI/2; h.position.set(0,.612,-.105); for(const a of [-1,1]) sphere(.013,iron,a*.23,.612,-.105,{},p);
  return g; }
function teaSign(x,z,ry=0){
  const g=grp(x,0,z,ry), stone='#ded5c3';
  rbox(1.19,.076,.39,'#b7a994',0,.113,0,.024,g);
  for(const side of [-1,1]) rbox(.157,.186,.164,'#c0b19b',side*.425,.166,0,.026,g);
  rbox(1.18,.326,.162,stone,0,.304,0,.052,g);
  plate(textTex('木星茶園',stone,'#4b5943'),.972,.227,0,.469,.087,0,g);
  return g;
}
/* 石板步道（家長 18:13 要精緻一點）：底下一條米色碎石路，上面鋪大小不一、不規則多邊形的石板（灰色深淺不同、邊角有斜面），兩旁一排小卵石 */
function flagPath(pts,Y){ const curve=new THREE.CatmullRomCurve3(pts.map(([x,z])=>new THREE.Vector3(x,0,z))), N=26;
  for(let i=0;i<N;i++){ const t=i/(N-1), p=curve.getPoint(t), d=curve.getTangent(t); const g=rbox(.62,.02,.2,'#d9cdb5',p.x,Y,p.z,.008); g.rotation.y=Math.atan2(-d.z,d.x); }   // 碎石路底
  const cols=['#cfc8b8','#bfb7a6','#d9d3c4','#c6bfae','#b3ab9a'];
  for(let i=0;i<9;i++){ const t=(i+.5)/9, p=curve.getPoint(t), d=curve.getTangent(t), nx=-d.z, nz=d.x;
    for(const side of (i%2?[-1,1]:[0])){ const r=side?.12:.17, n=6+((i*3+side+5)%3), sh=new THREE.Shape();
      for(let k=0;k<n;k++){ const a=k/n*Math.PI*2+i, rr=r*(.8+((i*7+k*5)%5)*.06); k?sh.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):sh.moveTo(Math.cos(a)*rr,Math.sin(a)*rr); } sh.closePath();
      const gg=new THREE.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:true,bevelThickness:.012,bevelSize:.012,bevelSegments:1}); gg.rotateX(-Math.PI/2);
      const m=add(new THREE.Mesh(gg,mat(cols[(i+side+2)%cols.length],{flatShading:true}))); m.position.set(p.x+nx*side*.15,Y+.02,p.z+nz*side*.15); m.receiveShadow=true; } }
  for(let i=0;i<22;i++){ const t=i/21, p=curve.getPoint(t), d=curve.getTangent(t), nx=-d.z, nz=d.x; for(const s of [-1,1]){ const b=sphere(.035+((i+s)%3)*.008,['#a8a090','#8f887a','#bdb5a4'][(i+s+3)%3],p.x+nx*s*.33,Y+.02,p.z+nz*s*.33,{flatShading:true}); b.scale.y=.6; } } }
/* 上平台的石階：三階，每階前緣一條深色線 */
function stair(x,Y,z,i){ const h=(i+1)*.075; rbox(.24,h,.62,i%2?'#cfc8b8':'#d9d3c4',x+i*.2-.2,Y,z,.012); rbox(.02,.012,.62,'#a8a090',x+i*.2-.31,Y+h-.006,z,.003); }
/* fill：給名字＝一開始是空的，動作倒進去才滿（往上移） */
function teaBasket(x,z,fill){
  const g=grp(x,0,z);
  { const w=cyl(.119,.090,.178,'#c2a579',0,.34,0,14,g); if(fill){ w.geometry=new THREE.CylinderGeometry(.119,.090,.178,18,1,true); w.material=mat('#c2a579',{side:THREE.DoubleSide}); } }
  teaRing(g,0,.518,0,.112,.013,'#ac8859');
  for(let i=0;i<3;i++) teaRing(g,0,.385+i*.040,0,.098+i*.006,.005,'#90724b');
  if(!fill) cyl(.103,.103,.015,'#789951',0,.506,0,14,g); else { const q=grp(0,0,0,0,g); q.name=fill; q.userData.moving=true; q.visible=false; cyl(.100,.096,.015,'#7d8f42',0,.497,0,18,q); for(let k=0;k<26;k++){ const a=k*2.4, r=.088*Math.sqrt((k+.5)/26), l=rbox(.040,.006,.014,['#8fa24c','#a3ae5d','#6f8240'][k%3],Math.cos(a)*r,.511+(k%3)*.003,Math.sin(a)*r,.002,q); l.rotation.set((k%5-2)*.12,a*1.7,(k%4-1.5)*.14); } cyl(.100,.100,.006,'#8a6d42',0,.350,0,18,g); }
  const handle=teaRing(g,0,.53,0,.102,.011,'#a17f56',true);
  handle.scale.y=.51;
  return g;
}
function tea(lv){ hexPad(TEA_SOIL2,.42,.09,0); const Y=.1;
  // 右邊：草地上的製茶平台
  // 家長 18:13：平台和草地收進六角形裡面（不能凸出格子）
  const ext=(pts,h,y,c,bev=.02)=>{ const sh=new THREE.Shape(); pts.forEach(([x,z],k)=>k?sh.lineTo(x,-z):sh.moveTo(x,-z)); sh.closePath(); const gg=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev,bevelSegments:1}); gg.rotateX(-Math.PI/2); const m=add(new THREE.Mesh(gg,mat(c))); m.position.y=y; m.receiveShadow=true; m.castShadow=true; return m; };
  ext([[.6,-2.55],[2.15,-2.55],[3.15,-.9],[3.15,.3],[2.15,2.05],[.6,2.05]],.14,Y-.06,'#9fcf7a');
  const PP=[[.95,-2.15],[2.15,-2.15],[2.85,-.9],[2.85,.05],[2.35,.85],[.95,.85]]; ext(PP,.18,Y+.06,PLAT,.03);
  ext(PP.map(([x,z])=>[x+(x>1.9?-.06:.06),z+(z<-1?.06:-.06)]),.02,Y+.27,'#d2c19c',0);
  // 左邊：梯田茶區（斜斜的一排排），越後面越高
  const rows=lv>=2?7:4, TG=grp(lv>=2?-1.45:-1.4,Y,lv>=2?-.35:-.75,.5);   // 家長 18:13：茶區往左移
  const teaPts=[];
  for(let i=0;i<rows;i++){ const z=-1.45+i*.55*(lv>=2?1:1.05), h=(rows-i)*.1, len=lv>=2?3.05-Math.abs(i-3)*.18:2.7;   /* 12-06：茶樹排短一點，不要伸到人行道 */
    const x0=-len/2, x1=Math.min(len/2,lv>=2?({5:1.0,6:.5}[i]??9):9), W=x1-x0, cx=(x0+x1)/2;   /* 01-02 家長：台階衝突 → 靠石階的兩排縮短 */
    rbox(W,h,.538,i%2?TEA_SOIL:'#c09a70',cx,0,z,.02,TG); rbox(W,.02,.18,'#c7a77e',cx,h,z+.2,.005,TG);
    const pts=[]; for(let k=0;k<Math.floor(len/.2);k++){ const px=x0+.12+k*.2+(i%2?.06:0); if(px<x1-.10) pts.push([px,h,z-.06]); } pts.forEach((p,k)=>teaPts.push([...p,k,1])); }
  if(lv<2) for(let i=0;i<3;i++){
    const z=.85+i*.5;
    const x1=[1.3,.90,.42][i]; rbox(x1+1.3,.044,.32,'#b9926b',(x1-1.3)/2,0,z,.01,TG);
    for(let k=0;k<11;k++) if(-1.15+k*.21<x1-.10) teaPts.push([-1.15+k*.21,.044,z,k,.49]);
  }   // Lv1：前面三排剛種下的小茶苗（Lv2 會長成茶樹）
  /* 01-02 家長：Lv2 前面多出來的弧形茶區拿掉，和 Lv1 一樣整齊 */
  teaField(teaPts,TG)
  // 石板步道：左前方入口 → 平台的石階
  flagPath([[-.9,2.95],[-.45,2.7],[-.05,2.35],[.2,1.9],[.25,1.35],[.22,.75]],Y); for(let i=0;i<3;i++) stair(.58,Y,.45,i);   // 步道接到石階、石階接上平台西邊
  // 平台上：茶架、茶席、竹簍
/* 01-02 家長：曬、烘、撚、喝分開排，不互相卡到：左後曬茶架、右後烘茶機、左前揉茶台、右前茶席 */
  teaTable(...TEA_TABLE);
  if(lv>=2){ rack(1.30,-1.56,Math.PI/2); roaster(2.00,-1.05); roller(1.24,-.02); teaBasket(2.70,-.32); }
  else { rack(1.45,-1.50); [[2.60,-.42],[2.46,-.80]].forEach(([x,z],i)=>teaBasket(x,z,'竹簍茶葉'+i)); }
  teaSign(1.55,1.85,.26);
  for(const [x,z,k,c] of [[2.75,1.2,.5,'#58b06a']]) tree(x,z,k,c); bush(2.26,1.60,.38,'#ffd166');
}
export const ORCHARD_LV=[1,2].map(l=>['orchard'+(l>1?l:''),'果園 Lv'+l+(l>1?' 觀光果園':' 小果園'),()=>orchard(l),'whole']), ORCHARD_TOP=[0,2.2,2.6];
export const TEA_LV=[1,2].map(l=>['tea'+(l>1?l:''),'茶園 Lv'+l+(l>1?' 觀光茶園':' 小茶園'),()=>tea(l),'whole']), TEA_TOP=[0,1.8,2.2];
