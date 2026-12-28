/* Winston City｜半格兩層鞋店／服飾店。原生 Three.js r160，沿用 lib.js 工具。
   資料與建造入口待家長驗收再登記；模型可直接供正式城市 setRoot() 呼叫。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, tree, canvasTex } from './lib.js';
const IVORY='#F1E8D6', GOLD='#BDA169', STONE='#E5DAC7', DARK='#88745E';
const blue={wall:'#A7B8BC',deep:'#657F8D',roof:'#657F8D',shade:'#8EA4AA',trim:'#E5DAC7',wood:'#536975',awning:'#8DA2AB',light:'#BBCACB'};
const rose={wall:'#E7D6A0',deep:'#8F795B',roof:'#84957E',shade:'#E7D6A0',trim:IVORY,wood:'#987E63',light:'#C0CECB',dress:'#D9B7B0',hat:'#C4AD87'};
const F=.01, BACK=-1.40, CZ=(BACK+F)/2, W=3.45, D=F-BACK, Y=.11;
function group(p,x=0,y=0,z=0,ry=0){const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=ry;(p||ROOT).add(g);return g;}
function mesh(g,c,p,x=0,y=0,z=0){const m=add(new THREE.Mesh(g,c?.isMaterial?c:mat(c)),p);m.position.set(x,y,z);return m;}
function box(p,w,h,d,c,x,y,z,r=.014){if(Math.min(w,h,d)<.085||r<.009){return mesh(new THREE.BoxGeometry(w,h,d),c,p,x,y+h/2,z);}return rbox(w,h,d,c,x,y,z,r,p);}
function ball(p,r,c,x,y,z,a=1,b=1,d=1){const m=mesh(new THREE.SphereGeometry(r,10,6),c,p,x,y,z);m.scale.set(a,b,d);return m;}
function tube(p,pts,r,c,segments=12,sides=6){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v=>new THREE.Vector3(...v))),segments,r,sides,false),c,p);}
function extrude(p,shape,depth,c,x,y,z,bevel=.012,seg=8){const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,curveSegments:seg,steps:1});return mesh(g,c,p,x,y,z);}
function archShape(w,h){const r=w/2,s=new THREE.Shape();s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,h-r);s.absarc(0,h-r,r,0,Math.PI,false);s.closePath();return s;}
function arch(p,w,h,d,c,x,y,z,b=.008){return extrude(p,archShape(w,h),d,c,x,y,z,b,7);}
function arcBand(p,w,h,thick,c,x,y,z,depth=.04){const r=w/2,s=new THREE.Shape();s.moveTo(r,0);s.absellipse(0,0,r,h,0,Math.PI,false,0);s.lineTo(-r+thick,0);s.absellipse(0,0,r-thick,Math.max(.01,h-thick),Math.PI,0,true,0);s.closePath();return extrude(p,s,depth,c,x,y,z,.008,14);}
function sign(p,text,w,h,c,x,y,z){
  const cv=document.createElement('canvas');cv.width=512;cv.height=128;const g=cv.getContext('2d');
  g.fillStyle=c;g.fillRect(0,0,512,128);g.strokeStyle='#fff0d7';g.lineWidth=5;g.strokeRect(8,8,496,112);
  g.fillStyle='#fff9e9';g.font='bold 72px "PingFang TC","Noto Sans CJK TC","Noto Sans TC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,256,66);
  let t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;
  box(p,w+.055,h+.045,.05,GOLD,x,y-.022,z-.021,.012);
  mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,roughness:.8}),p,x,y+h/2,z+.012);
}
// 可重複的建築貼圖；每塊磚略有色差，磚縫及細微礦物顆粒不是額外小模型。
function rng(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
function brickTexture(pal,rustic){
  return canvasTex((g,s)=>{
    const rand=rng(rustic?712:381), colors=rustic?
      ['#E7D6A0','#DFCD9A','#E9D9AA','#E2D09D','#EBDCB0','#D9C598']:
      ['#A7B8BC','#A0B1B5','#ADBCC0','#9EAFB4','#B3C0C1','#A5B4B9'];
    g.fillStyle=rustic?'#C9BD9F':'#8D9C9F';g.fillRect(0,0,s,s);
    const rows=6, cw=s/4, ch=s/rows;
    for(let j=0;j<rows;j++)for(let i=-1;i<5;i++){
      const x=i*cw+(j%2?cw*.5:0),y=j*ch, gap=rustic?4:3;
      const delta=rustic?(rand()-.5)*3:0;
      g.fillStyle=colors[Math.floor(rand()*colors.length)];
      g.fillRect(x+gap,y+gap+delta,cw-2*gap,ch-2*gap);
      g.fillStyle='rgba(255,255,255,.15)';g.fillRect(x+gap,y+gap+delta,cw-2*gap,2);
      g.fillStyle='rgba(64,60,49,.10)';g.fillRect(x+gap,y+ch-gap-2+delta,cw-2*gap,2);
    }
    for(let k=0;k<5200;k++){
      const x=rand()*s,y=rand()*s;g.fillStyle=rand()<.5?'rgba(69,65,51,.075)':'rgba(255,255,255,.11)';g.fillRect(x,y,1+rand()*2,1+rand()*2);
    }
  },512);
}
const wallBlue=new THREE.MeshStandardMaterial({map:brickTexture(blue,false),roughness:.91});
const wallCountry=new THREE.MeshStandardMaterial({map:brickTexture(rose,true),roughness:.94});
function masonryUV(m,rustic){
  const g=m.geometry, p=g.attributes.position,n=g.attributes.normal,uv=g.attributes.uv;
  const uScale=rustic?1/1.32:1/1.17,vScale=rustic?1/.68:1/.57;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i)+m.position.x,y=p.getY(i)+m.position.y,z=p.getZ(i)+m.position.z;
    uv.setXY(i,(Math.abs(n.getZ(i))>=Math.abs(n.getX(i))?x:z)*uScale,y*vScale);
  }
  uv.needsUpdate=true;return m;
}
function brickBox(p,w,h,d,pal,x,y,z,r){
  return masonryUV(box(p,w,h,d,pal===rose?wallCountry:wallBlue,x,y,z,r),pal===rose);
}
const metalTex=canvasTex((g,s)=>{
  const rand=rng(285);g.fillStyle=blue.roof;g.fillRect(0,0,s,s);
  for(let i=0;i<1200;i++){g.fillStyle=rand()<.5?'rgba(220,231,233,.065)':'rgba(42,55,60,.065)';g.fillRect(rand()*s,rand()*s,8+rand()*58,.8+rand()*1.2);}
  for(let j=0;j<4;j++){const y=j*s/4;g.fillStyle='rgba(10,35,44,.08)';g.fillRect(0,y,s,2);g.fillStyle='rgba(238,244,244,.13)';g.fillRect(0,y+2,s,1.5);}
},256);
const metalRoof=new THREE.MeshStandardMaterial({map:metalTex,roughness:.84,metalness:.10,side:THREE.DoubleSide});
const clayTex=canvasTex((g,s)=>{
  const rand=rng(145), cols=['#84957E','#8B9B83','#7D8E79','#8A9780','#798A76','#93A18A'];
  const w=s/4,h=s/4;
  g.fillStyle='#667564';g.fillRect(0,0,s,s);
  // 交錯圓角筒瓦，頂部略暗、下緣有厚度；細微自然陶土顆粒。
  for(let j=0;j<4;j++)for(let i=-1;i<5;i++){
    const x=i*w+(j%2?w*.5:0), y=j*h, base=cols[Math.floor(rand()*cols.length)];
    g.fillStyle=base;g.beginPath();g.moveTo(x+2,y);g.lineTo(x+w-2,y);g.lineTo(x+w-2,y+h*.76);g.quadraticCurveTo(x+w*.5,y+h*1.08,x+2,y+h*.76);g.closePath();g.fill();
    const shade=g.createLinearGradient(x,y,x+w,y);shade.addColorStop(0,'rgba(22,37,23,.17)');shade.addColorStop(.35,'rgba(250,250,232,.12)');shade.addColorStop(.75,'rgba(240,240,224,.01)');shade.addColorStop(1,'rgba(22,37,23,.22)');g.fillStyle=shade;g.fill();
    g.strokeStyle='rgba(40,51,36,.16)';g.lineWidth=2;g.stroke();
  }
  for(let k=0;k<2900;k++){g.fillStyle=rand()<.5?'rgba(37,51,33,.08)':'rgba(230,232,210,.08)';g.fillRect(rand()*s,rand()*s,2,1);}
},512);
const clayRoof=new THREE.MeshStandardMaterial({map:clayTex,roughness:.96,side:THREE.DoubleSide,flatShading:true});
const paving=canvasTex((g,s)=>{g.fillStyle='#AAA69B';g.fillRect(0,0,s,s);let cols=['#C5BFB2','#D2CBBE','#C7C1B6','#CCC6BB'];for(let j=0;j<8;j++)for(let i=0;i<8;i++){g.fillStyle=cols[(i*3+j*5)%4];g.fillRect(i*s/8+1,j*s/8+1,s/8-2,s/8-2);}},256);
const pave=new THREE.MeshStandardMaterial({map:paving,roughness:.91});
function pad(p){
  const R=4.2,H=Math.sqrt(3)*R,oz=-H*.24,s=new THREE.Shape(),inset=.18,hw=z=>R-(z-oz)/(H/2)*(R/2),z0=oz+inset,z1=oz+H/2-inset;
  [[-hw(z0)+inset,z0],[hw(z0)-inset,z0],[hw(z1)-inset,z1],[-hw(z1)+inset,z1]].forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath();
  const geo=new THREE.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelThickness:.012,bevelSize:.025,bevelSegments:1,curveSegments:1});geo.rotateX(-Math.PI/2);
  const uv=geo.attributes.uv,pos=geo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,pos.getX(i)/3.6+.5,pos.getZ(i)/3.6+.5);
  mesh(geo,pave,p);
}
function clothesGlass(pal){return pal.light;}
function glassMat(pal){const m=mat(clothesGlass(pal),{roughness:.32,metalness:.05,emissive:new THREE.Color('#ffcc82'),emissiveIntensity:.0});m.userData.night=true;return m;}
// 法式拱窗不是貼在實心牆上的玻璃色板：牆有真開口、窗框有真空洞，
// 三層細線腳及內側窗洞讓石材、木框、玻璃的深度可見。
function archOutline(path,w,h,x=0,y=0){
  const r=w/2;path.moveTo(x-r,y);path.lineTo(x+r,y);path.lineTo(x+r,y+h-r);
  path.absarc(x,y+h-r,r,0,Math.PI,false);path.closePath();return path;
}
function archRing(p,w,h,iw,ih,ib,d,c,x,y,z,bevel=.004){
  // 精細圓弧窗框以薄環掃掠生成，保留真空洞，避免 ExtrudeGeometry
  // 每層線腳生成過多不可見的倒角三角形。
  const N=12,outline=(ww,hh,base)=>{
    const r=ww/2,a=[[-r,base],[r,base]];
    for(let k=0;k<=N;k++){const t=k*Math.PI/N;a.push([r*Math.cos(t),base+hh-r+r*Math.sin(t)]);}
    return a;
  };
  const a=outline(w,h,0),b=outline(iw,ih,ib),pos=[];
  const quad=(v0,v1,v2,v3)=>pos.push(...v0,...v1,...v2,...v0,...v2,...v3);
  const P=(q,k,zz)=>[q[k][0],q[k][1],zz];
  for(let k=0;k<a.length;k++){
    const l=(k+1)%a.length;
    // front, outer, inner, back: each has independent normals; no overlap with neighboring molding.
    quad(P(a,k,d),P(a,l,d),P(b,l,d),P(b,k,d));
    quad(P(a,k,0),P(a,l,0),P(a,l,d),P(a,k,d));
    quad(P(b,l,0),P(b,k,0),P(b,k,d),P(b,l,d));
    quad(P(a,l,0),P(a,k,0),P(b,k,0),P(b,l,0));
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();
  return mesh(g,c,p,x,y,z);
}
function countryUpperWalls(p){
  const ww=W-.045,dd=D-.025,yy=1.51,depth=.13;
  const face=(x,z,ry,width,windows)=>{
    const q=group(p,x,yy,z,ry), sh=new THREE.Shape();
    sh.moveTo(-width/2,0);sh.lineTo(width/2,0);sh.lineTo(width/2,1.01);sh.lineTo(-width/2,1.01);sh.closePath();
    for(const [cx,cy,w,h] of windows)
      sh.holes.push(archOutline(new THREE.Path(),w-.09,h-.09,cx,cy-yy+.05));
    // 木窗各自放在真正的牆洞內，不用挖孔布林運算。
    masonryUV(extrude(q,sh,depth,wallCountry,0,0,-depth,0,10),true);
  };
  face(0,F-.0125,0,ww,[[-.83,1.65,.92,.81],[.81,1.65,.82,.79]]);
  face(0,BACK+.0125,Math.PI,ww,[[.76,1.67,.61,.66],[-.76,1.67,.61,.66]]);
  // 前後牆包住四角，左右牆只填兩片內側之間的淨深。
  // 舊版四面都用全寬，轉角外表面／頂面重疊，旋轉時產生 Z-fighting。
  // 0.001 的接合間隙避免內側端面再次共面，外側角線不增加厚度。
  const join=.001, clearDepth=dd-2*depth-join;
  face(ww/2,CZ,Math.PI/2,clearDepth,[[0,1.66,.49,.66]]);
  face(-ww/2,CZ,-Math.PI/2,clearDepth,[[0,1.66,.49,.66]]);
  // 樓板放在四面牆內，不再與牆底共面重疊。
  const clearWidth=ww-2*depth-join;
  box(p,clearWidth,.085,clearDepth,'#C6B89E',0,1.513,CZ,.005);
  box(p,clearWidth,.055,clearDepth,'#D5CAB5',0,2.45,CZ,.005);
}
const frenchGlass=new THREE.MeshStandardMaterial({color:'#C7DCE0',transparent:true,opacity:.29,depthWrite:false,roughness:.26,metalness:.02,emissive:new THREE.Color('#F7CF98'),emissiveIntensity:0});
frenchGlass.userData.night=true;
const faintGleam=new THREE.MeshStandardMaterial({color:'#EDF7F5',transparent:true,opacity:.42,depthWrite:false,roughness:.25,side:THREE.DoubleSide});
function countryWindow(p,w,h,x,y,z,ry=0,flowers=true){
  const q=group(p,x,y,z,ry);
  // 拱窗古典線腳：基底陰影、石質主框、窄凸邊及內側細線，用同色系層次。
  archRing(q,w+.125,h+.065,w-.09,h-.09,.05,.055,'#D4C4AA',0,0,.002,.008);
  archRing(q,w+.105,h+.055,w+.025,h+.013,.018,.026,'#F4ECD9',0,.004,.063,.005);
  archRing(q,w+.015,h+.003,w-.044,h-.045,.025,.022,'#E6D8BE',0,.015,.064,.004);
  archRing(q,w-.040,h-.055,w-.12,h-.11,.040,.049,rose.wood,0,.026,.024,.003);
  // 中央拱頂小楔石，壓紋只佔線腳，以精緻法式比例而非粗柱。
  const key=new THREE.Shape();key.moveTo(-.036,0);key.lineTo(.036,0);key.lineTo(.053,.082);key.lineTo(-.053,.082);key.closePath();
  extrude(q,key,.019,'#F5EAD5',0,h-.012,.089,0,1);
  for(const sx of [-1,1]){
    box(q,.026,h-w/2-.04,.017,'#F8F0E1',sx*(w/2+.021),.028,.102,.003);
    box(q,.065,.034,.035,'#D8C9AE',sx*(w/2+.019),h-w/2-.008,.080,.006);
  }
  // 透過真透明玻璃，可看見較暗內側、左右布簾、窗台和室內深度。
  mesh(new THREE.ShapeGeometry(archShape(w-.088,h-.09),7),'#85877D',q,0,.052,-.245);
  mesh(new THREE.ShapeGeometry(archShape(w-.15,h-.15),7),'#BFB9A7',q,0,.078,-.216);
  for(const sx of [-1,1]){
    const drape=new THREE.Shape(),a=sx*w*.40,b=sx*w*.18,c=sx*w*.10,top=h-.22;
    drape.moveTo(a,.09);drape.lineTo(a,top);drape.quadraticCurveTo(b,top+.05,c,top-.018);
    drape.quadraticCurveTo(sx*w*.24,.31,sx*w*.29,.23);drape.lineTo(sx*w*.20,.09);drape.closePath();
    mesh(new THREE.ShapeGeometry(drape,6),'#E6D5BB',q,0,0,-.15);
    // 細褶線跟著垂墜曲線收腰。
    for(let j=0;j<2;j++){const tx=sx*(w*.30+j*.05);tube(q,[[tx,top-.05,-.13],[tx+sx*.025,.35,-.129],[sx*(w*.29+j*.025),.23,-.129],[tx-sx*.014,.11,-.129]],.007,'#CBBB9F',7,4);}
  }
  box(q,w-.14,.044,.15,'#DFD3BC',0,.066,-.13,.004);
  const pane=mesh(new THREE.ShapeGeometry(archShape(w-.12,h-.11),9),frenchGlass,q,0,.066,.047);pane.castShadow=false;pane.receiveShadow=false;
  box(q,.016,h-.113,.027,rose.wood,0,.066,.064,.002);
  box(q,w-.113,.018,.027,rose.wood,0,h*.47,.064,.002);
  // 玻璃反光只留淡淡一筆，不遮住室內。
  const refl=box(q,.016,h*.23,.003,faintGleam,-w*.24,h*.56,.087,.001);refl.rotation.z=-.21;refl.castShadow=false;refl.receiveShadow=false;
  box(q,w+.16,.055,.19,'#D5C5AC',0,-.040,.080,.009);
  box(q,w+.20,.025,.22,'#F4EAD8',0,.012,.080,.006);
  box(q,w+.14,.016,.19,'#E3D4BB',0,-.058,.075,.003);
  if(flowers)flowerBox(q,w+.13,0,-.013,.19,true);
  return q;
}
function upperWindow(p,pal,w,h,x,y,z,ry=0,flowers=false){
  if(pal===rose&&y>1.5)return countryWindow(p,w,h,x,y,z,ry,flowers);
  const q=group(p,x,y,z,ry);arch(q,w+.11,h+.075,.05,IVORY,0,0,0);
  arch(q,w+.035,h+.015,.035,pal.wood,0,.025,.057,.006);
  arch(q,w-.018,h-.045,.025,glassMat(pal),0,.05,.098,.003);
  box(q,.025,h-.06,.026,pal.wood,0,.053,.133,.003);
  box(q,w-.035,.026,.025,pal.wood,0,h*.44,.133,.003);
  // 玻璃反光一筆；與玻璃有實際深度差，不共面。
  const refl=box(q,.025,h*.29,.005,'#e4f0f7',-w*.23,h*.49,.150,.001);refl.rotation.z=-.25;
  box(q,w+.15,.07,.19,STONE,0,-.045,.095,.012);box(q,w+.19,.025,.21,IVORY,0,.022,.095,.006);
  if(flowers)flowerBox(q,w+.13,0,-.012,.19);
  return q;
}
function blossom(p,c,x,y,z,r=.042){
  const s=new THREE.Shape();const n=20;
  for(let i=0;i<=n;i++){const a=i/n*2*Math.PI,rr=r*(.76+.24*Math.cos(a*5));const xx=Math.cos(a)*rr,yy=Math.sin(a)*rr;i?s.lineTo(xx,yy):s.moveTo(xx,yy);}s.closePath();
  const m=mesh(new THREE.ShapeGeometry(s,1),mat(c,{side:THREE.DoubleSide}),p,x,y,z);m.rotation.x=-.68;
  const dot=ball(p,r*.26,'#e6ae59',x,y+.006,z+.011,1,.8,.7);return m;
}
function smallBloom(p,c,x,y,z,r=.043){
  // 低面數花瓣：花心微凸、五瓣輪廓加圓弧，足夠應付遊戲鏡頭。
  const pv=[0,0,r*.15],idx=[];
  for(let i=0;i<15;i++){const a=i*Math.PI*2/15,rr=r*(.74+.26*Math.cos(a*5));pv.push(Math.cos(a)*rr,Math.sin(a)*rr,(i%3===0?.06:.16)*r);}
  for(let i=0;i<15;i++)idx.push(0,1+i,1+(i+1)%15);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pv,3));g.setIndex(idx);g.computeVertexNormals();
  const q=group(p,x,y,z);q.rotation.x=-.56;
  mesh(g,mat(c,{side:THREE.DoubleSide}),q);
  const center=mesh(new THREE.SphereGeometry(r*.23,6,3),'#D7B170',q,0,0,r*.16);center.scale.z=.55;
  return q;
}
function flowerBox(p,w,x,y,z,bloom=false){
  const q=group(p,x,y,z),n=Math.max(3,Math.round(w/.17));
  box(q,w,.102,.20,'#987E63',0,0,0,.018);
  box(q,w+.025,.029,.225,'#B29B7D',0,.092,0,.006);
  box(q,w-.035,.018,.19,'#77634B',0,.121,0,.003);
  // 葉形有長短與方向差異：常綠、鼠尾草、橄欖綠，不放彩花。
  // 葉片為帶抬高葉脈的尖葉網格。從同一株基部向外展開，
  // 以不同長度、前後角度與綠色層次形成自然窗台植栽。
  const geom=new THREE.BufferGeometry();
  geom.setAttribute('position',new THREE.Float32BufferAttribute([
    0,0,0, -.52,.38,0, 0,.40,.13, .52,.38,0,
    -.35,.72,.02, 0,.75,.17, .35,.72,.02, 0,1,.10
  ],3));
  geom.setIndex([0,1,2,0,2,3,1,4,5,1,5,2,2,5,6,2,6,3,4,7,5,5,7,6]);
  geom.computeVertexNormals();
  const colors=['#839675','#748B67','#9BAC81','#66845E','#A0AD86'];
  for(let i=0;i<n;i++){
    const dx=(i-(n-1)/2)*w/n;
    for(let j=0;j<6;j++){
      const leaf=mesh(geom,mat(colors[(i*3+j)%colors.length],{side:THREE.DoubleSide,roughness:.94}),q,dx+((j%3)-1)*.025,.122,(j%2-.5)*.070);
      leaf.scale.set(.085+(j%2)*.025,.17+((i+j)%3)*.034,.10);
      leaf.rotation.set(j===5?1.0:(j%2?.64:-.42),j*.96,(j%3-1)*.64+(i%2?.13:-.13));
    }
  }
  if(bloom){
    // 法式花箱：有疏密、不同高度的月季／淡粉、象牙白花群，仍以綠葉為底。
    const cols=['#C9919A','#E2B9B6','#F1E3CD','#D5B8C6','#C48C97'];
    const count=Math.max(3,Math.round(w/.145));
    for(let i=0;i<count;i++){
      const dx=(i-(count-1)/2)*w/count, yy=.265+(i%3)*.038,zz=.084+(i%2)*.026;
      tube(q,[[dx,.13,.035],[dx-.016,.23,.06],[dx,yy,zz]],.009,'#6E8D67',4,4);
      const fl=smallBloom(q,cols[i%cols.length],dx,yy,zz,.054+(i%2)*.010);
      fl.rotation.x=-.43-(i%3)*.17;fl.rotation.z=(i%2-.5)*.36;
      // 第二朵小花交錯點綴，層次不擠滿整個窗台。
      if(i%2===0)smallBloom(q,cols[(i+2)%cols.length],dx+.043,yy-.060,zz+.027,.035);
    }
  }


}
function planter(p,x,z,variant=0){
  const q=group(p,x,Y,z);cyl(.16,.12,.24,IVORY,0,0,0,12,q);cyl(.176,.16,.035,STONE,0,.22,0,12,q);cyl(.146,.146,.018,'#78583d',0,.254,0,12,q);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;ball(q,.095,['#82996C','#91A27C'][i%2],Math.sin(a)*.09,.31,Math.cos(a)*.09,1,.7,1);const c=variant?['#D7C8B0','#E4D8A5','#E7DCCC']:['#D6C099','#D8B8B0','#E7DDC8'];blossom(q,c[i%3],Math.sin(a)*.086,.38+(i%2)*.025,Math.cos(a)*.086+.026,.06);}
  blossom(q,variant?'#D8CBA1':'#E0CBA9',0,.443,.04,.055);
}
function lamp(p,x,y,z){
  const q=group(p,x,y,z);box(q,.085,.25,.045,GOLD,0,0,0,.02);box(q,.15,.035,.15,GOLD,0,.024,.09,.008);box(q,.14,.19,.14,mat('#ffe5ac',{emissive:new THREE.Color('#ffc35b'),emissiveIntensity:0}),0,.06,.09,.018).material.userData.night=true;
  for(let i of [-1,1])box(q,.015,.20,.015,GOLD,i*.067,.05,.158,.002);
  cyl(.036,.104,.085,GOLD,0,.252,.09,10,q);ball(q,.034,GOLD,0,.35,.09);
}
function frenchLamp(p,x,y,z){
  const q=group(p,x,y,z),metal='#786D55',edge='#B49B67';
  const amber=new THREE.MeshStandardMaterial({color:'#F8DBA8',transparent:true,opacity:.44,depthWrite:false,roughness:.28,emissive:new THREE.Color('#F5C981'),emissiveIntensity:0});amber.userData.night=true;
  // 仿古細銅支架、四面斜玻璃、頂蓋與尖飾；不額外增加真實光源。
  box(q,.082,.27,.040,metal,0,.065,0,.016);
  for(const yy of [.096,.31])ball(q,.018,edge,0,yy,.027,1,1,.5);
  tube(q,[[0,.295,.022],[0,.347,.050],[0,.35,.118],[0,.31,.155]],.017,metal,10,6);
  const cz=.155,base=.047,top=.247,rr0=.066,rr1=.094;
  const shell=mesh(new THREE.CylinderGeometry(rr1,rr0,top-base,4,1,true),amber,q,0,(base+top)/2,cz);shell.rotation.y=Math.PI/4;shell.castShadow=false;shell.receiveShadow=false;
  const bulbmat=mat('#FCE8BA',{emissive:new THREE.Color('#FFD49A'),emissiveIntensity:0});bulbmat.userData.night=true;
  ball(q,.036,bulbmat,0,.155,cz,.74,1.5,.74);
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const a=rr0/Math.sqrt(2),b=rr1/Math.sqrt(2);
    tube(q,[[sx*a,base,cz+sz*a],[sx*b,top,cz+sz*b]],.009,metal,2,5);
  }
  function cap(r1,r2,h,yy,c){const m=mesh(new THREE.CylinderGeometry(r1,r2,h,4),c,q,0,yy+h/2,cz);m.rotation.y=Math.PI/4;return m;}
  cap(.081,.075,.028,.026,metal);cap(.076,.082,.012,.054,edge);
  cap(.102,.102,.021,.235,metal);cap(.034,.104,.070,.256,metal);
  cap(.029,.035,.017,.326,edge);ball(q,.025,metal,0,.355,cz,.75,1.2,.75);
  ball(q,.026,metal,0,.018,cz,.8,1.2,.8);
}
function awning(p,pal,w,x,y,z){
  const n=6,step=w/n;
  // 每條布面為同一片圓滑弧面，末端垂落，不用互相重疊的平面。
  for(let i=0;i<n;i++){
    const x0=x-w/2+i*step,x1=x0+step-.002,pv=[],ind=[],N=8;
    for(let j=0;j<=N;j++){let a=j/N;let zz=z+.30*a,yy=y-.115*(1-Math.cos(a*Math.PI/2));pv.push(x0,yy,zz,x1,yy,zz);}
    for(let j=0;j<N;j++){const k=j*2;ind.push(k,k+2,k+1,k+1,k+2,k+3);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pv,3));g.setIndex(ind);g.computeVertexNormals();
    const c=i%2?IVORY:pal.awning;mesh(g,mat(c,{side:THREE.DoubleSide}),p);
    const s=new THREE.Shape(),r=step/2-.002;s.moveTo(-r,0);s.lineTo(r,0);s.lineTo(r,-.035);s.quadraticCurveTo(r,-.085,r*.5,-.093);s.quadraticCurveTo(0,-.112,-r*.5,-.093);s.quadraticCurveTo(-r,-.085,-r,-.035);s.closePath();extrude(p,s,.018,c,x0+step/2,y-.115,z+.30,.005,5);
  }
}
function starShape(r){const s=new THREE.Shape();for(let i=0;i<10;i++){let a=Math.PI/2+i*Math.PI/5,b=i%2?r*.46:r;let x=Math.cos(a)*b,y=Math.sin(a)*b;i?s.lineTo(x,y):s.moveTo(x,y);}s.closePath();return s;}
/* 鞋：外底、鞋面與有深度的後跟鞋口都是實際連續網格。不是球體疊接。 */
function ringMesh(p,rings,N,c,colors=null){
  const pv=[],idx=[],cols=[];
  for(let j=0;j<rings.length;j++)for(let i=0;i<N;i++){const a=i/N*Math.PI*2,v=rings[j](a);pv.push(...v);if(colors){const cl=new THREE.Color(colors(j,a));cols.push(cl.r,cl.g,cl.b);}}
  for(let j=0;j<rings.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,k=a+N,l=b+N;idx.push(a,k,b,b,k,l);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pv,3));if(colors)g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));g.setIndex(idx);g.computeVertexNormals();return mesh(g,colors?mat('#ffffff',{vertexColors:true,side:THREE.DoubleSide}):mat(c,{side:THREE.DoubleSide}),p);
}
function sneaker(p,x,y,z,scale,col,ry=0,detail=true){
  const q=group(p,x,y,z,ry);q.scale.setScalar(scale);
  const N=detail?40:16, foot=(a,k=1)=>{const co=Math.cos(a),si=Math.sin(a);return [(.56*co-.025)*k,.245*si*(.92-.12*co)*k];};
  const sole=(h,k)=>a=>{let [a1,a2]=foot(a,k);return [a1,h,a2];};
  ringMesh(q,[sole(.025,0.001),sole(.025,.92),sole(.045,1.04),sole(.12,1.04),sole(.14,.98),sole(.14,.001)],N,IVORY);
  ringMesh(q,[sole(.054,1.043),sole(.075,1.046)],N,GOLD);
  // 從真實鞋底輪廓逐段縮至鞋口：前掌圓潤、鞋背逐漸升高、後跟厚實。
  // 鞋口位於後半部，最後兩圈向內、向下，僅開口處有凹陷。
  const profile=[
    [-.585,.53,.14,.14,.231],
    [-.558,.545,.205,.24,.247],
    [-.505,.54,.273,.335,.239],
    [-.423,.52,.321,.414,.218],
    [-.285,.493,.358,.468,.192],
    [-.115,.47,.400,.492,.155],
    [.045,.455,.436,.497,.131]
  ];
  const rr=profile.map(([toe,heel,ty,hy,w])=>a=>{
    const c=Math.cos(a),si=Math.sin(a),t=(c+1)/2;
    return [toe+(heel-toe)*t,ty+(hy-ty)*t+.012*si*si,w*si*(1-.075*c)];
  });
  const collar=(k,dy)=>a=>[.25+.205*k*Math.cos(a),.467+.0305*Math.cos(a)+dy,.131*k*Math.sin(a)];
  rr.push(collar(.94,.017),collar(.78,.009),collar(.70,-.100),a=>[.25,.30,0]);
  ringMesh(q,rr,N,col,(j,a)=>j>=9?'#53646A':j>=7?IVORY:Math.cos(a)<-.76&&j<4?'#EDE5D5':col);
  // 鞋帶貼於上升鞋背之上，中間微拱，兩側服貼。
  for(let j=0;j<(detail?5:2);j++){
    const t=j/(detail?4:1),lx=-.34+t*.39,ly=.348+t*.100,lw=.095+t*.020;
    tube(q,[[lx-.021,ly-.012,-lw],[lx,ly+.020,0],[lx+.021,ly-.012,lw]],detail?.018:.020,IVORY,7,6);
  }
  if(detail){
    const s=starShape(.12);extrude(q,s,.021,GOLD,.15,.255,.228,.007,3);
    // 鞋面拼片縫線隨外殼弧度走，不是漂浮的貼片。
    for(const side of [-1,1]){
      const pts=[];for(let k=0;k<=8;k++){const a=side*(2.68-k*.105),v=rr[2](a);pts.push([v[0],v[1]+.004,v[2]+side*.006]);}
      tube(q,pts,.008,'#D6D1C3',8,5);
    }
    tube(q,[[.49,.33,-.080],[.49,.48,-.064],[.49,.51,0],[.49,.48,.064],[.49,.33,.080]],.016,col,10,6);
  }
  return q;
}
function bow(p,x,y,z,s,c){
  let q=group(p,x,y,z);q.scale.setScalar(s);
  for(const side of [-1,1]){const a=new THREE.Shape();a.moveTo(0,0);a.bezierCurveTo(side*.16,.21,side*.39,.27,side*.41,.09);a.bezierCurveTo(side*.46,-.17,side*.27,-.23,0,-.045);a.closePath();extrude(q,a,.075,c,0,0,0,.033,8);}
  box(q,.145,.17,.16,c,0,-.08,.047,.055);return q;
}
function dress(p,x,y,z,s,col,detail=true){
  const q=group(p,x,y,z);q.scale.setScalar(s);const N=detail?40:18;
  // 連續裙襬曲面，波浪褶線向腰縮攏。
  const skirt=(h,r,fold)=>a=>{const v=r*(1+fold*Math.cos(a*8));return [Math.cos(a)*v,h+.012*Math.cos(a*8)*fold/.09,Math.sin(a)*v*.68];};
  ringMesh(q,[skirt(.04,.37,.09),skirt(.065,.38,.085),skirt(.12,.34,.08),skirt(.34,.245,.06),skirt(.51,.135,.015)],N,col);
  ringMesh(q,[skirt(.045,.371,.09),skirt(.075,.377,.085)],N,IVORY);
  ringMesh(q,[skirt(.51,.135,.0),skirt(.60,.125,0),skirt(.76,.205,0),skirt(.83,.178,0),skirt(.85,.085,0)],N,col);
  // 領口、頸部與腰帶。
  cyl(.085,.095,.115,'#e6c8a6',0,.81,0,12,q);
  ringMesh(q,[skirt(.50,.139,0),skirt(.55,.139,0)],N,'#B28F87');
  bow(q,0,.535,.114,.34,'#B5978D');
  if(detail){tube(q,[[-.155,.81,.075],[-.07,.735,.121],[0,.707,.14],[.07,.735,.121],[.155,.81,.075]],.017,IVORY,12,6);}
  return q;
}
function jacketOutfit(p,x,y,z,s){
  const q=group(p,x,y,z);q.scale.setScalar(s);
  const pts=[[0,.045],[.12,.045],[.21,.08],[.18,.37],[.12,.44]].map(v=>new THREE.Vector2(...v));
  const sk=mesh(new THREE.LatheGeometry(pts,20),IVORY,q);sk.scale.z=.66;
  const bod=new THREE.Shape();bod.moveTo(-.15,.36);bod.lineTo(.15,.36);bod.lineTo(.18,.63);bod.lineTo(.25,.51);bod.lineTo(.37,.55);bod.quadraticCurveTo(.31,.81,.18,.86);bod.lineTo(.08,.89);bod.lineTo(-.08,.89);bod.lineTo(-.18,.86);bod.quadraticCurveTo(-.31,.81,-.37,.55);bod.lineTo(-.25,.51);bod.lineTo(-.18,.63);bod.closePath();
  extrude(q,bod,.15,'#8F9DA1',0,0,-.075,.018,5);
  const shirt=new THREE.Shape();shirt.moveTo(-.08,.85);shirt.lineTo(.08,.85);shirt.lineTo(.057,.40);shirt.lineTo(-.057,.40);shirt.closePath();
  extrude(q,shirt,.012,IVORY,0,0,.097,.004,1);
  for(const sg of [-1,1]){const lapel=new THREE.Shape();lapel.moveTo(sg*.08,.87);lapel.lineTo(sg*.16,.82);lapel.lineTo(sg*.07,.65);lapel.closePath();extrude(q,lapel,.013,'#A6B6B9',0,0,.111,.003,1);}
  for(const yy of [.46,.56,.66])ball(q,.020,GOLD,.09,yy,.12,1,1,.4);
  cyl(.075,.09,.10,'#dfbd98',0,.87,0,12,q);
  return q;
}
function hat(p,x,y,z,s){
  const q=group(p,x,y,z);q.scale.setScalar(s);q.rotation.x=.11;q.rotation.z=-.18;
  const pts=[[0,.05],[.21,.045],[.43,.025],[.51,.075],[.48,.12],[.25,.14],[.23,.17],[.24,.27],[.20,.36],[.12,.41],[0,.42]].map(v=>new THREE.Vector2(...v));
  mesh(new THREE.LatheGeometry(pts,40),rose.hat,q);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.243,.248,.055,32,1,true),mat('#987E63',{side:THREE.DoubleSide}));band.position.y=.17;q.add(band);
  bow(q,0,.17,.245,.43,'#B5978D');return q;
}
function plinthAndWalls(p,pal){
  box(p,W+.12,.13,D+.12,pal.deep,0,Y,CZ,.045);
  box(p,W+.17,.045,D+.15,IVORY,0,Y+.13,CZ,.01);
  brickBox(p,W,1.10,D,pal,0,.285,CZ,.055);
  box(p,W+.16,.075,D+.16,STONE,0,1.37,CZ,.015);box(p,W+.23,.065,D+.22,IVORY,0,1.445,CZ,.014);
  if(pal===rose)countryUpperWalls(p);else brickBox(p,W-.045,1.01,D-.025,pal,0,1.51,CZ,.05);
  for(const x of [-1.62,1.62]){
    for(const [j,k] of [[.29,1.06],[1.51,.98]]){box(p,.12,k,.13,IVORY,x,j,F+.012,.014);box(p,.18,.075,.17,STONE,x,j,F+.02,.012);box(p,.18,.07,.16,IVORY,x,j+k-.05,F+.025,.009);}
  }
  box(p,W+.18,.065,D+.16,STONE,0,2.49,CZ,.014);box(p,W+.26,.07,D+.22,IVORY,0,2.555,CZ,.015);
  if(pal===rose){
    box(p,W+.215,.024,D+.195,'#E5D6BC',0,2.517,CZ,.005);
    box(p,W+.255,.018,D+.235,'#F8EDDA',0,2.546,CZ,.004);
    for(let i=0;i<21;i++)box(p,.048,.048,.045,'#E6D8BF',-1.54+i*.154,2.47,F+.083,.004);
    for(let i=0;i<7;i++)for(const x of [-1,1])box(p,.043,.048,.048,'#E6D8BF',x*(W/2+.075),2.47,BACK+.21+i*.17,.004);
    for(const x of [-1.62,1.62])for(const dx of [-.029,.029])box(p,.012,.81,.014,'#D6C7AD',x+dx,1.61,F+.084,.002);
  }
  // 左、右牆及背牆的窗台與窗楣，旋轉觀看不只正面有細節。
  for(const side of [-1,1]){
    upperWindow(p,pal,.49,.66,side*(W/2-.01),1.66,CZ,side*Math.PI/2,true);
    upperWindow(p,pal,.48,.60,side*(W/2+.005),.55,CZ,side*Math.PI/2,false);
  }
  for(const x of [-.76,.76])upperWindow(p,pal,.61,.66,x,1.67,BACK+.008,Math.PI,true);
  upperWindow(p,pal,.72,.65,-.83,.53,BACK-.003,Math.PI,false);
  upperWindow(p,pal,.72,.65,.70,.53,BACK-.003,Math.PI,false);
}
function displayChest(p,pal,clothes){
  const q=group(p,-.77,.34,F+.018);
  // 深盒櫥窗，鞋與衣物都是真模型；半透明門面只做非常淡的玻璃反光。
  box(q,1.68,.87,.10,IVORY,0,0,.055,.045);
  box(q,1.57,.78,.10,pal.deep,0,.045,.113,.025);
  box(q,1.46,.69,.055,'#BCA98F',0,.092,.167,.02);
  box(q,1.46,.052,.29,'#F1E8D6',0,.083,.277,.01);
  box(q,1.46,.052,.29,IVORY,0,.777,.277,.01);
  for(const sx of [-1,1])box(q,.06,.72,.29,IVORY,sx*.751,.09,.277,.012);
  if(clothes){
    jacketOutfit(q,-.35,.16,.29,.61);
    dress(q,.34,.16,.29,.61,rose.dress,false);
    // mannequin poles and stands
    for(const x of [-.35,.34]){cyl(.12,.12,.023,GOLD,x,.135,.28,14,q);cyl(.022,.022,.10,DARK,x,.154,.28,9,q);}
  }else{
    for(const yy of [.15,.45]){
      for(const xx of [-.35,.35]){
        cyl(.27,.25,.035,IVORY,xx,yy,.295,16,q);
        sneaker(q,xx,yy+.035,.295,.40,yy<.3?(xx<0?'#AF9C7D':'#BFA19B'):(xx<0?'#829CA9':'#B1A69A'),-.10,false);
      }
    }
  }
  // 房頂框比玻璃凸出；玻璃不會把展示物遮得看不見。
  const glass=mat('#d5f0f5',{transparent:true,opacity:.12,depthWrite:false,roughness:.2});
  const panel=mesh(new THREE.PlaneGeometry(1.44,.64),glass,q,0,.443,.431);panel.castShadow=false;panel.receiveShadow=false;
  box(q,1.68,.06,.35,pal.deep,0,.005,.25,.016);
}
function door(p,pal){
  const q=group(p,.96,.27,F+.035);
  arch(q,1.02,1.02,.08,IVORY,0,0,.01,.025);arch(q,.88,.91,.08,pal.wood,0,.025,.105,.011);
  for(const s of [-1,1]){
    arch(q,.34,.59,.027,glassMat(pal),s*.207,.29,.197,.005);
    box(q,.34,.18,.035,pal.deep,s*.207,.075,.20,.006);
    box(q,.028,.14,.047,GOLD,s*.062,.33,.238,.008);
  }
  box(q,.036,.84,.04,pal.wood,0,.043,.215,.003);
  box(q,1.15,.065,.44,STONE,0,-.115,.20,.014);box(q,1.08,.065,.30,IVORY,0,-.05,.19,.013);
}
function hanging(p,pal,clothes){
  const q=group(p,clothes?1.79:-1.79,1.25,.26);
  box(q,.06,.30,.07,GOLD,0,0,0,.012);const dx=clothes?1:-1;
  tube(q,[[0,.245,0],[dx*.19,.25,0],[dx*.35,.25,0],[dx*.40,.22,0]],.024,GOLD,10,8);
  const sq=group(q,dx*.29,-.04,0);const a=mesh(new THREE.CylinderGeometry(.205,.205,.055,24),IVORY,sq);a.rotation.x=Math.PI/2;const b=mesh(new THREE.CylinderGeometry(.17,.17,.057,24),pal.deep,sq,0,0,.018);b.rotation.x=Math.PI/2;
  if(clothes)dress(sq,0,-.11,.061,.29,rose.dress,false);else sneaker(sq,0,-.073,.057,.245,IVORY,0,false);
}
function barrelRoof(p){
  // 弧形立縫屋頂：單一封閉的曲面段，正面奶油白拱形山牆及雙層線腳。
  const rx=1.83,ry=.52,z0=BACK-.08,z1=F+.09,py=2.625,N=26;
  const verts=[],ix=[],uv=[];
  for(let i=0;i<=N;i++){const a=i*Math.PI/N;const xx=rx*Math.cos(a),yy=py+ry*Math.sin(a);verts.push(xx,yy,z0,xx,yy,z1);uv.push(i/N*3,0,i/N*3,1);}
  for(let i=0;i<N;i++){let a=2*i;ix.push(a,a+1,a+2,a+1,a+3,a+2);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setIndex(ix);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();mesh(g,metalRoof,p);
  // 封閉拱形山牆，拱帶向前錯位。
  for(const z of [z0,z1+.012]){const s=new THREE.Shape();s.moveTo(-rx,0);s.lineTo(rx,0);s.absellipse(0,0,rx,ry,0,Math.PI,false,0);s.closePath();masonryUV(extrude(p,s,.038,wallBlue,0,py,z,.005,15),false);arcBand(p,3.66,.55,.10,STONE,0,py,z+.045,.033);arcBand(p,3.78,.60,.055,IVORY,0,py-.005,z+.088,.027);}
  for(const z of [z0+.13,z0+.51,z0+.91,z1-.11]){let pts=[];for(let j=0;j<=22;j++){const a=j*Math.PI/22;pts.push([(rx+.007)*Math.cos(a),py+(ry+.014)*Math.sin(a),z]);}tube(p,pts,.019,blue.deep,22,6);}
  for(const x of [-1.79,1.79])box(p,.16,.085,D+.27,blue.deep,x,2.61,CZ,.018);
}
function mansardRoof(p){
  // 法式折坡瓦屋頂。每面以沿簷寬度和斜面弧長鋪瓦，頂蓋單獨處理。
  const rings=[[2.625,1.83,.79],[3.03,1.55,.52],[3.16,1.47,.44]];
  const corners=([y,x,z])=>[[-x,y,CZ-z],[x,y,CZ-z],[x,y,CZ+z],[-x,y,CZ+z]];
  const pos=[],uv=[],id=[],c=rings.map(corners);
  for(let i=0;i<4;i++){
    let dist=0;
    for(let j=0;j<2;j++){
      const a=c[j][i],b=c[j][(i+1)%4],d=c[j+1][i],e=c[j+1][(i+1)%4];
      const wa=Math.hypot(b[0]-a[0],b[2]-a[2]),wb=Math.hypot(e[0]-d[0],e[2]-d[2]);
      const sl=Math.hypot(d[1]-a[1],(i%2?d[0]-a[0]:d[2]-a[2]));
      const k=pos.length/3;pos.push(...a,...b,...e,...d);
      uv.push(-wa/.99,dist/.56,wa/.99,dist/.56,wb/.99,(dist+sl)/.56,-wb/.99,(dist+sl)/.56);
      id.push(k,k+1,k+2,k,k+2,k+3);dist+=sl;
    }
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(id);g.computeVertexNormals();mesh(g,clayRoof,p);
  box(p,3.75,.05,1.64,IVORY,0,2.61,CZ,.014);
  box(p,2.98,.045,.90,rose.roof,0,3.16,CZ,.02);
  // 屋頂蓋緣棱線，低調遮住斜瓦收口。
  // 兩側棱線止於前後棱線內緣，避免四角頂面疊住。
  for(const x of [-1.47,1.47])box(p,.058,.065,.823,'#72846F',x,3.16,CZ,.012);
  for(const z of [CZ-.44,CZ+.44])box(p,2.96,.065,.056,'#72846F',0,3.16,z,.012);
  // 中央弧形女兒牆，比鞋店的整幅圓拱更纖巧。
  const sh=new THREE.Shape();sh.moveTo(-1.18,0);sh.bezierCurveTo(-1.07,.25,-.86,.34,-.54,.36);sh.bezierCurveTo(-.49,.72,-.23,.90,0,.9);sh.bezierCurveTo(.23,.9,.49,.72,.54,.36);sh.bezierCurveTo(.86,.34,1.07,.25,1.18,0);sh.closePath();
  extrude(p,sh,.095,IVORY,.2,2.59,F+.045,.012,12);const inner=masonryUV(extrude(p,sh,.061,wallCountry,.2,2.62,F+.151,.007,12),true);inner.scale.set(.91,.90,1);
}
// 立牌使用接近正方形的畫布，讓兩個大字在手機畫面仍清晰。
let countrySignMat;
function aFrameFace(p){
  if(!countrySignMat){
    const cv=document.createElement('canvas');cv.width=256;cv.height=256;const ctx=cv.getContext('2d');
    ctx.fillStyle='#746552';ctx.fillRect(0,0,256,256);
    ctx.strokeStyle='#D9C9AA';ctx.lineWidth=7;ctx.strokeRect(12,12,232,232);
    ctx.fillStyle='#F1E9D8';ctx.font='bold 94px "PingFang TC","Noto Sans CJK TC","Noto Sans TC",sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('新款',128,131);
    const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;countrySignMat=new THREE.MeshStandardMaterial({map:tex,roughness:.90});
  }
  const panel=mesh(new THREE.PlaneGeometry(.254,.238),countrySignMat,p,0,0,.035);panel.castShadow=false;
}
function makeShop(pal,clothes){
  const p=group(ROOT);p.name=clothes?'木星服飾店':'木星鞋店';pad(p);plinthAndWalls(p,pal);
  displayChest(p,pal,clothes);door(p,pal);
  upperWindow(p,pal,.92,.81,-.83,1.65,F+.02,0,true);upperWindow(p,pal,.82,.79,.81,1.65,F+.02,0,true);
  if(clothes){
    mansardRoof(p);
    const d=dress(p,.42,2.68,F+.32,1.05,rose.dress,true);d.rotation.y=-.07;
    hat(p,-.98,3.06,-.28,1.23);
  }else{
    barrelRoof(p);box(p,1.62,.075,.40,blue.deep,.0,3.12,F-.14,.024);const s=sneaker(p,.03,3.19,F+.03,1.58,'#829CA9',-.26,true);s.rotation.z=.05;
    // 小煙囪是屋頂建築配件，避免兩側剪影過於對稱。
    box(p,.27,.35,.25,blue.deep,1.27,2.93,CZ-.32,.015);box(p,.35,.075,.32,IVORY,1.27,3.28,CZ-.32,.014);
  }
  if(!clothes)awning(p,pal,1.68,-.77,1.38,F+.145);
  // 門上的圓弧招牌蓋住建築分割線，繁體中文。
  arch(p,1.18,.45,.10,IVORY,.96,1.11,F+.085,.016);
  arch(p,1.04,.39,.075,pal.deep,.96,1.13,F+.207,.009);
  sign(p,clothes?'木星服飾店':'木星鞋店',.92,.185,pal.deep,.96,1.188,F+.30);
  if(clothes){frenchLamp(p,-1.56,1.80,F+.11);frenchLamp(p,1.56,1.80,F+.11);}else{lamp(p,-1.56,1.80,F+.14);lamp(p,1.56,1.80,F+.14);}
  hanging(p,pal,clothes);
  planter(p,-1.96,.55,clothes?1:0);planter(p,1.81,.59,clothes?1:0);
  // 路口及門前中線不塞道具。
  if(!clothes){for(let i=0;i<2;i++){box(p,.31,.105,.22,i?'#BFA8A1':'#B5A083',.06,Y+i*.11,.60,.009);box(p,.33,.025,.24,i?'#D8C7AC':'#D4C1A0',.06,Y+.096+i*.11,.60,.004);}}
  else{
    // A 字立架：頂鉸鏈在中央、前後兩腳往相反方向落地。
    // 正面招牌朝 +z 的街道而非店面，牌面與斜木框完全同角度。
    const q=group(p,-.08,Y,.70,-.08),h=.39,leg=.11,angle=Math.atan2(leg,h);
    const a=group(q,0,h/2,leg/2);a.rotation.x=-angle;
    box(a,.32,.315,.025,'#987E63',0,-.155,0,.004);
    box(a,.268,.256,.012,'#E6D8BF',0,-.13,.022,.003);
    aFrameFace(a);
    for(const x of [-.143,.143])box(a,.034,.405,.034,'#8F7658',x,-.201,0,.003);
    const b=group(q,0,h/2,-leg/2,Math.PI);b.rotation.x=-angle;
    box(b,.32,.315,.025,'#987E63',0,-.155,0,.004);
    box(b,.268,.256,.012,'#E6D8BF',0,-.13,.022,.003);
    aFrameFace(b);
    for(const x of [-.143,.143])box(b,.034,.405,.034,'#8F7658',x,-.201,0,.003);
    for(const x of [-.14,.14])cyl(.022,.022,.042,GOLD,x,h-.013,0,8,q);
    box(q,.27,.017,.18,'#987E63',0,.115,0,.003);
  }
  // 半格左右後方留出街道視野；現有城市樹種。
  tree(-2.84,-1.04,.60,'#899D73');tree(2.80,-1.04,.56,'#839675');
  return p;
}
export function shoeStore(){return makeShop(blue,false);}
export function clothingStore(){return makeShop(rose,true);}
export const SHOE_LV=[['shoe','鞋店',shoeStore,'half']],SHOE_TOP=[0,4.06];
export const CLOTH_LV=[['clothing','服飾店',clothingStore,'half']],CLOTH_TOP=[0,3.78];

