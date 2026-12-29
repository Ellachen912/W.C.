/* Winston City｜半格兩層鞋店／服飾店。原生 Three.js r160，沿用 lib.js 工具。
   正式城市 HEX-045 半格專用；模型可直接供 setRoot() 呼叫。 */
import {registerVisitDoor} from './visit-doors.js?v=fd5';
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
  const q=group(p,x,y,z);q.name='屋頂帽飾';q.scale.setScalar(s);q.rotation.x=.11;q.rotation.z=-.18;
  const pts=[[0,.05],[.21,.045],[.43,.025],[.51,.075],[.48,.12],[.25,.14],[.23,.17],[.24,.27],[.20,.36],[.12,.41],[0,.42]].map(v=>new THREE.Vector2(...v));
  mesh(new THREE.LatheGeometry(pts,40),rose.hat,q);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.243,.248,.055,32,1,true),mat('#987E63',{side:THREE.DoubleSide}));band.position.y=.17;q.add(band);
  bow(q,0,.17,.245,.43,'#B5978D');return q;
}
function plinthAndWalls(p,pal){
  box(p,W+.12,.13,D+.12,pal.deep,0,Y,CZ,.045);
  box(p,W+.17,.045,D+.15,IVORY,0,Y+.13,CZ,.01);
  for(const [a,b] of [[-W/2,.52],[1.40,W/2]])brickBox(p,b-a,1.10,D,pal,(a+b)/2,.285,CZ,.025);
  brickBox(p,.88,.22,D,pal,.96,1.165,CZ,.008);
  box(p,.88,.88,.05,'#684b3b',.96,.285,-.76);
  box(p,.88,.025,.83,STONE,.96,.264,-.34);
  for(let j=0;j<3;j++)box(p,.82,.035,.17,IVORY,.96,.43+.235*j,-.64);
  for(let j=0;j<6;j++)box(p,.126,.139,.08,j%2?pal.wall:pal.dress,.73+j%3*.229,.467+Math.floor(j/3)*.235,-.65);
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
  q.name='Visitor entrance';
  const frame=archShape(1.02,1.02);frame.holes.push(archShape(.854,.941));
  extrude(q,frame,.105,IVORY,0,0,.01,0);
  const leaves=[-1,1].map(s=>{
    const h=group(q,s*.42,.011,.166);h.userData.moving=true;
    const x=-s*.21;
    box(h,.418,.524,.047,pal.wood,x,0,0,.005);
    const top=new THREE.Shape();top.moveTo(0,.52);top.lineTo(-s*.419,.52);
    top.lineTo(-s*.419,.937);top.quadraticCurveTo(-s*.025,.914,0,.52);
    extrude(h,top,.046,pal.wood,0,0,-.023,0);
    arch(h,.34,.562,.027,glassMat(pal),x,.243,.026,.005);
    box(h,.34,.16,.035,pal.deep,x,.045,.027,.006);
    box(h,.028,.14,.047,GOLD,-s*.357,.33,.06,.008);return h;
  });
  registerVisitDoor(q,t=>leaves.forEach((h,j)=>h.rotation.y=(j?-1:1)*1.53*t));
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
  const p=group(ROOT);p.name=clothes?'木星服飾店':'木星鞋店';pad(ROOT);plinthAndWalls(p,pal);
  displayChest(p,pal,clothes);door(p,pal);
  upperWindow(p,pal,.92,.81,-.83,1.65,F+.02,0,true);upperWindow(p,pal,.82,.79,.81,1.65,F+.02,0,true);
  if(clothes){
    mansardRoof(p);
    const d=dress(p,.42,2.68,F+.32,1.05,rose.dress,true);d.rotation.y=-.07;
    // 保留原本帽型與傾角；帽沿完整高於屋頂最高棱線 (y=3.225)。
    // 小支座坐在平頂上，伸到帽子下方中央，帽沿不再穿入斜瓦或蓋板。
    const hatStand=cyl(.13,.16,.187,'#C4AD87',-.98,3.204,-.45,20,p);
    hatStand.name='屋頂帽飾支座';
    hat(p,-.98,3.33,-.45,1.23);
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
/* 木星鞋店｜銀灰流線旗艦店。保留原半格比例，玻璃後有真實展示層及鞋子。
 * 曲線為單一連續幾何；無傳輸材質、額外光源或同面裝飾。 */
const MOD={titanium:'#A8B0BD',slate:'#566372',shadow:'#667382',edge:'#D5DCE0',trim:'#B6BEC8',interior:'#E3DDD3',shelf:'#F1EFE8',floor:'#C5C8C8',charcoal:'#57606B'};
// 鞋店專用靜態 HDR 反射環境：銀灰金屬會隨視角反射柔光、天空和深色地平線。
// 不改全城 scene.environment，不使用即時反射、額外燈光或全屏後製。
// 單一貼圖在材質間共用；r160 WebGLRenderer 自動產生並快取 PMREM。
let modernReflection;
function shoeReflection(){
  if(modernReflection)return modernReflection;
  const w=512,h=256,data=new Uint16Array(w*h*4),tau=Math.PI*2;
  const smooth=(a,b,x)=>{const t=THREE.MathUtils.clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
  const gaussian=(x,m,sd)=>Math.exp(-.5*((x-m)/sd)**2);
  const azdist=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
  for(let y=0;y<h;y++){
    const elev=((y+.5)/h-.5)*Math.PI;
    for(let x=0;x<w;x++){
      const az=((x+.5)/w-.5)*tau;
      // 中性高科技展示空間的寬柔光：深淺分明，但沒有高彩度色塊。
      const sky=smooth(-.04,.68,elev),ground=1-smooth(-.75,-.06,elev);
      const horizon=gaussian(elev,-.08,.13);
      const broad=gaussian(azdist(az,-.63),0,.42)*gaussian(elev,.42,.36)*2.35;
      const tall=gaussian(azdist(az,1.52),0,.19)*gaussian(elev,.14,.63)*2.75;
      const rim=gaussian(azdist(az,-2.45),0,.24)*gaussian(elev,.32,.40)*1.85;
      const ceiling=gaussian(elev,1.08,.24)*1.10;
      const lower=gaussian(elev,-.38,.23)*(.34+.23*Math.cos(az-.80));
      const v=.21+.48*sky+.12*ground-.10*horizon+broad+tall+rim+ceiling+lower;
      const cool=.045*sky+.018*(tall+rim);
      const i=(y*w+x)*4;
      data[i]=THREE.DataUtils.toHalfFloat(v*(1-cool));
      data[i+1]=THREE.DataUtils.toHalfFloat(v);
      data[i+2]=THREE.DataUtils.toHalfFloat(v*(1+cool));
      data[i+3]=THREE.DataUtils.toHalfFloat(1);
    }
  }
  modernReflection=new THREE.DataTexture(data,w,h,THREE.RGBAFormat,THREE.HalfFloatType);
  modernReflection.mapping=THREE.EquirectangularReflectionMapping;
  modernReflection.colorSpace=THREE.LinearSRGBColorSpace;
  modernReflection.minFilter=modernReflection.magFilter=THREE.LinearFilter;
  modernReflection.needsUpdate=true;
  return modernReflection;
}
// 獨立材質快取，避免意外改到服飾店或城市共用 mat()。
const shoeMetals=new Map();
function shoeMetal(c,roughness,metalness,extra={}){
  const key=JSON.stringify([c,roughness,metalness,extra.side,extra.vertexColors,extra.map?.uuid,extra.envMapIntensity]);
  if(shoeMetals.has(key))return shoeMetals.get(key);
  const m=new THREE.MeshStandardMaterial({color:c,roughness,metalness,envMap:shoeReflection(),envMapIntensity:1.05,...extra});
  m.userData.shoeReflection=true;
  shoeMetals.set(key,m);return m;
}
const modernMetal=shoeMetal('#A8B4C0',.23,.87,{envMapIntensity:.85});
const modernDark=shoeMetal('#657383',.23,.88);
const modernTrim=shoeMetal('#D9E0E5',.15,.92);
const modernGlass=new THREE.MeshStandardMaterial({color:'#C6DDE7',transparent:true,opacity:.19,depthWrite:false,roughness:.24,metalness:.02,side:THREE.FrontSide});
modernGlass.userData.night=true;
const modernLight=mat('#E3F1F5',{roughness:.42,emissive:new THREE.Color('#CAE8F5'),emissiveIntensity:.33});
modernLight.userData.night=true;modernLight.userData.shoeLight=true;
const modernGradientLed=new THREE.MeshStandardMaterial({color:'#FFFFFF',vertexColors:true,roughness:.42,emissive:new THREE.Color('#D8ECF4'),emissiveIntensity:.26});
modernGradientLed.userData.night=true;modernGradientLed.userData.shoeLight=true;
const modernInterior=mat(MOD.interior,{roughness:.85,emissive:new THREE.Color('#D9CDB8'),emissiveIntensity:.045});
modernInterior.userData.keep=true;modernInterior.userData.shoeInterior=true;
const modernShelf=mat(MOD.shelf,{roughness:.78,emissive:new THREE.Color('#F0EAE0'),emissiveIntensity:.055});
modernShelf.userData.keep=true;modernShelf.userData.shoeInterior=true;
const modernShoeLed=mat('#DBEAF0',{roughness:.46,emissive:new THREE.Color('#D5E8F5'),emissiveIntensity:.24});
modernShoeLed.userData.night=true;modernShoeLed.userData.shoeLight=true;
const modernPanelTex=canvasTex((g,s)=>{
  const r=rng(848);g.fillStyle='#C7CFD7';g.fillRect(0,0,s,s);
  for(let i=0;i<2200;i++){g.fillStyle=r()<.5?'rgba(53,64,78,.025)':'rgba(255,255,255,.038)';g.fillRect(r()*s,r()*s,8+r()*74,1);}
  // 淡灰金屬分格縫，不使用粗黑線。
  g.fillStyle='rgba(72,85,100,.14)';g.fillRect(0,0,2,s);g.fillStyle='rgba(236,239,242,.20)';g.fillRect(2,0,1,s);
},256);
const modernPanel=shoeMetal('#FFFFFF',.27,.83,{map:modernPanelTex});
// 圓角平面輪廓在 XZ；從左前角沿背面走至右前角，正面直線由獨立前框接合。
function mContour(hw,hd,r,cz,seg=8){
  const a=[];
  for(const [cx,zz,start] of [[-hw+r,cz+hd-r,Math.PI/2],[-hw+r,cz-hd+r,Math.PI],[hw-r,cz-hd+r,Math.PI*1.5],[hw-r,cz+hd-r,0]])
    for(let i=0;i<=seg;i++){const t=start+i/seg*Math.PI/2;a.push([cx+r*Math.cos(t),zz+r*Math.sin(t)]);}
  return a;
}
function mPlan(w,d,r,cz){
  const a=mContour(w/2,d/2,r,cz),s=new THREE.Shape();
  a.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath();return s;
}
// 只修正圓角金屬反光的法線；不改頂點、輪廓、窗洞、燈帶或面數。
function smoothMetalCorners(g,hw,hd,r,cz,inner=false){
  const ps=g.attributes.position,ns=g.attributes.normal;
  const v=new THREE.Vector3(),n=new THREE.Vector3();
  for(let i=0;i<ps.count;i++){
    v.fromBufferAttribute(ps,i);n.fromBufferAttribute(ns,i);
    if(Math.abs(n.y)>.999)continue;
    const dx=v.x-THREE.MathUtils.clamp(v.x,-hw+r,hw-r);
    const dz=v.z-cz-THREE.MathUtils.clamp(v.z-cz,-hd+r,hd-r);
    const len=Math.hypot(dx,dz);if(len<.00001)continue;
    const ux=dx/len,uz=dz/len,sign=inner&&ux*n.x+uz*n.z<0?-1:1;
    const flat=Math.hypot(n.x,n.z);
    if((ux*n.x+uz*n.z)*sign<.88*flat)continue; // 保留開口的垂直側緣
    ns.setXYZ(i,ux*flat*sign,n.y,uz*flat*sign);
  }
  ns.needsUpdate=true;
}
function mSlab(p,w,d,r,y,h,c,cz,bevel=.005){
  const g=new THREE.ExtrudeGeometry(mPlan(w,d,r,cz),{depth:h,bevelEnabled:bevel>0,bevelThickness:bevel,bevelSize:bevel,bevelSegments:1,curveSegments:1,steps:1});
  g.rotateX(-Math.PI/2);
  if(c?.userData?.shoeReflection)smoothMetalCorners(g,w/2,d/2,r,cz);
  return mesh(g,c,p,0,y,0);
}
function mWall(p,hw,hd,r,cz,y,h,c){
  const a=mContour(hw,hd,r,cz),b=mContour(hw-.09,hd-.09,r-.09,cz),N=a.length,vs=[],idx=[],uv=[];
  // Separate faces avoid smoothed corner normals bleeding into caps. Segment UV follows panel length.
  let dist=0;
  const quad=(q0,q1,q2,q3,u0,u1,h0,h1)=>{let k=vs.length/3;vs.push(...q0,...q1,...q2,...q3);idx.push(k,k+1,k+2,k,k+2,k+3);uv.push(u0,h0,u1,h0,u1,h1,u0,h1);};
  const Q=(a,i,yy)=>[a[i][0],yy,a[i][1]];
  for(let i=0;i<N-1;i++){
    const u0=dist/.65;dist+=Math.hypot(a[i+1][0]-a[i][0],a[i+1][1]-a[i][1]);const u1=dist/.65;
    // Left and right straight runs contain one real rectangular glass opening per level.
    if(i===8||i===26){
      const ts=[0,.20,.80,1],ys=[y,y+.17,y+h-.17,y+h];
      const R=(arr,t,yy)=>[THREE.MathUtils.lerp(arr[i][0],arr[i+1][0],t),yy,THREE.MathUtils.lerp(arr[i][1],arr[i+1][1],t)];
      for(let ti=0;ti<3;ti++)for(let yi=0;yi<3;yi++){
        if(ti===1&&yi===1)continue;
        const t0=ts[ti],t1=ts[ti+1],y0=ys[yi],y1=ys[yi+1],uu0=THREE.MathUtils.lerp(u0,u1,t0),uu1=THREE.MathUtils.lerp(u0,u1,t1);
        quad(R(a,t0,y0),R(a,t1,y0),R(a,t1,y1),R(a,t0,y1),uu0,uu1,(y0-y)/.85,(y1-y)/.85);
        quad(R(b,t1,y0),R(b,t0,y0),R(b,t0,y1),R(b,t1,y1),uu0,uu1,(y0-y)/.85,(y1-y)/.85);
      }
      // Jamb returns end at the inner wall plane. No hidden full-size wall behind the glass.
      for(const t of [.20,.80])quad(R(a,t,y+.17),R(b,t,y+.17),R(b,t,y+h-.17),R(a,t,y+h-.17),0,.14,0,1);
      for(const yy of [y+.17,y+h-.17])quad(R(a,.20,yy),R(a,.80,yy),R(b,.80,yy),R(b,.20,yy),0,.75,0,.14);
    }else{
      quad(Q(a,i,y),Q(a,i+1,y),Q(a,i+1,y+h),Q(a,i,y+h),u0,u1,0,h/.85);
      quad(Q(b,i+1,y),Q(b,i,y),Q(b,i,y+h),Q(b,i+1,y+h),u0,u1,0,h/.85);
    }
    quad(Q(a,i,y+h),Q(a,i+1,y+h),Q(b,i+1,y+h),Q(b,i,y+h),u0,u1,0,.1);
    quad(Q(b,i,y),Q(b,i+1,y),Q(a,i+1,y),Q(a,i,y),u0,u1,0,.1);
  }
  // Two horizontal edges meet the front panel at its edge, not on its surface.
  for(const i of [0,N-1])quad(Q(b,i,y),Q(a,i,y),Q(a,i,y+h),Q(b,i,y+h),0,.14,0,1);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  if(c.userData.shoeReflection)smoothMetalCorners(g,hw,hd,r,cz,true);
  // Winding varies for the open shell's two caps; DoubleSide ensures all thin exterior faces visible.
  const m=c.clone();m.side=THREE.DoubleSide;return mesh(g,m,p);
}
function mShapeRect(path,x0,y0,x1,y1){path.moveTo(x0,y0);path.lineTo(x1,y0);path.lineTo(x1,y1);path.lineTo(x0,y1);path.closePath();return path;}
// Large upper glazing with asymmetrical, flowing capsule contour. Same curve drives metal frame, glass and light.
function mWindow(path,expand=0){
  const sx=1+expand/1.45,sy=1+expand/.43,cy=2.075;
  const X=x=>x*sx,Y=y=>cy+(y-cy)*sy;
  const M=(x,y)=>path.moveTo(X(x),Y(y)),L=(x,y)=>path.lineTo(X(x),Y(y)),C=(a,b,c,d,e,f)=>path.bezierCurveTo(X(a),Y(b),X(c),Y(d),X(e),Y(f));
  M(-1.43,1.68);C(-1.48,1.70,-1.48,1.76,-1.48,1.84);L(-1.48,2.30);
  C(-1.48,2.43,-1.42,2.49,-1.27,2.50);
  C(-.49,2.535,.45,2.425,1.02,2.395);
  C(1.37,2.365,1.50,2.21,1.49,2.045);
  C(1.48,1.87,1.35,1.79,1.04,1.765);
  C(.43,1.716,-.54,1.66,-1.29,1.64);
  C(-1.37,1.64,-1.41,1.65,-1.43,1.68);path.closePath();return path;
}
function mGlass(p,geo,x,y,z,rot=0){
  const m=mesh(geo,modernGlass,p,x,y,z);m.rotation.y=rot;m.castShadow=false;m.receiveShadow=false;return m;
}
function mStrip(p,points,r,c,closed=false){
  const v=points.map(v=>new THREE.Vector3(...v));
  // Closed curves do not need repeated end vertices.
  if(closed&&v[0].distanceTo(v[v.length-1])<.0001)v.pop();
  const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(v,closed,'centripetal'),Math.max(12,v.length*2),r,6,closed);
  const m=mesh(g,c,p);m.castShadow=false;return m;
}
function mWindowRing(p,outer,inner,depth,c,z){
  const s=mWindow(new THREE.Shape(),outer);s.holes.push(mWindow(new THREE.Path(),inner));
  return extrude(p,s,depth,c,0,0,z,0,10);
}
function mWindowLine(p,offset,z,r,c){
  const path=mWindow(new THREE.Shape(),offset);
  const strip=mStrip(p,path.getPoints(10).map(a=>[a.x,a.y,z]),r,modernGradientLed,true);
  // Muted icy white center, just a hint of cool lavender on the left bend, as on the supplied image.
  const attr=strip.geometry.attributes.position,colors=[],cool=new THREE.Color('#DDF3F6'),lavender=new THREE.Color('#DCD5EE'),pale=new THREE.Color('#EEF5F8');
  for(let i=0;i<attr.count;i++){
    const x=attr.getX(i),v=x<-.72?pale.clone().lerp(lavender,THREE.MathUtils.clamp((-x-.72)/.8,0,1)):pale.clone().lerp(cool,THREE.MathUtils.clamp((x+.1)/1.65,0,1));
    colors.push(v.r,v.g,v.b);
  }
  strip.geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));return strip;
}
// 发光中文：透明字面而非复古金边牌。招牌位于银灰腰带正中。
let modernNameMat;
function modernName(p,x,y,z){
  if(!modernNameMat){
    const cv=document.createElement('canvas');cv.width=512;cv.height=128;const g=cv.getContext('2d');
    g.clearRect(0,0,512,128);g.font='bold 86px "PingFang TC","Noto Sans CJK TC","Noto Sans TC",sans-serif';
    g.textAlign='center';g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='#66717C';g.strokeText('木星鞋店',256,66);g.fillStyle='#F5F8F8';g.fillText('木星鞋店',256,66);
    const tex=new THREE.CanvasTexture(cv);tex.colorSpace=THREE.SRGBColorSpace;
    modernNameMat=new THREE.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.12,depthWrite:false,roughness:.50,emissive:new THREE.Color('#CDDDE4'),emissiveMap:tex,emissiveIntensity:.12});modernNameMat.userData.night=true;modernNameMat.userData.shoeLight=true;modernNameMat.userData.shoeSign=true;
  }
  const m=mesh(new THREE.PlaneGeometry(1.39,.347),modernNameMat,p,x,y,z);m.castShadow=false;m.receiveShadow=false;
}
// 球鞋使用沿長軸的一組切面：可見外底、厚實的鞋頭、立體鞋背、後跟開孔。
const MS_SECTIONS=[
  [-.94,.025,.110,.218,.255],[-.90,.160,.073,.250,.310],[-.82,.263,.048,.258,.380],
  [-.68,.306,.036,.261,.428],[-.48,.320,.032,.255,.486],[-.28,.300,.041,.252,.585],
  [-.07,.272,.057,.249,.708],[.12,.263,.068,.255,.805],[.27,.259,.062,.261,.797],
  [.40,.273,.048,.274,.743],[.54,.293,.034,.288,.731],[.68,.280,.030,.303,.773],
  [.81,.237,.044,.305,.779],[.89,.145,.082,.286,.735],[.925,.025,.134,.242,.400]
];
function msData(x){
  let i=0;while(i<MS_SECTIONS.length-2&&MS_SECTIONS[i+1][0]<x)i++;
  const a=MS_SECTIONS[i],b=MS_SECTIONS[i+1],dt=b[0]-a[0],t=THREE.MathUtils.clamp((x-a[0])/dt,0,1);
  // Monotone cubic interpolation between authored sections: soft heel and toe without a sagging top.
  const slope=(j,k)=>{
    if(j===0)return (MS_SECTIONS[1][k]-MS_SECTIONS[0][k])/(MS_SECTIONS[1][0]-MS_SECTIONS[0][0]);
    if(j===MS_SECTIONS.length-1)return (MS_SECTIONS[j][k]-MS_SECTIONS[j-1][k])/(MS_SECTIONS[j][0]-MS_SECTIONS[j-1][0]);
    const l=(MS_SECTIONS[j][k]-MS_SECTIONS[j-1][k])/(MS_SECTIONS[j][0]-MS_SECTIONS[j-1][0]),r=(MS_SECTIONS[j+1][k]-MS_SECTIONS[j][k])/(MS_SECTIONS[j+1][0]-MS_SECTIONS[j][0]);
    return l*r<=0?0:2*l*r/(l+r);
  };
  const t2=t*t,t3=t2*t;
  return a.map((v,k)=>k===0?x:(2*t3-3*t2+1)*v+(t3-2*t2+t)*dt*slope(i,k)+(-2*t3+3*t2)*b[k]+(t3-t2)*dt*slope(i+1,k));
}
function msPos(x,t,offset=0){
  const [xx,w,b,m,h]=msData(x);
  return [xx,m+.004+(h-m)*Math.pow(Math.max(0,Math.sin(t)),.76)+offset*Math.sin(t), (w*.94+offset)*Math.cos(t)];
}
function msBuffers(p,vs,idx,c,cols){
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vs,3));g.setIndex(idx);
  if(cols)g.setAttribute('color',new THREE.Float32BufferAttribute(cols,3));
  g.computeVertexNormals();return mesh(g,c,p);
}
function msSole(p,rows,layer,n,c){
  const vs=[],ix=[];
  rows.forEach(([x,w,bot,top])=>{
    const [yl,yh,mul]=layer(bot,top);
    for(let i=0;i<n;i++){
      const a=i/n*2*Math.PI,co=Math.cos(a),si=Math.sin(a),pow=(v)=>Math.sign(v)*Math.pow(Math.abs(v),.54);
      vs.push(x,(yl+yh)/2+(yh-yl)/2*pow(si),w*mul*pow(co));
    }
  });
  for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const a=j*n+i,b=j*n+(i+1)%n,k=a+n,l=b+n;ix.push(a,b,k,b,l,k);}
  for(let i=1;i<n-1;i++){const e=(rows.length-1)*n;ix.push(0,i+1,i,e,e+i,e+i+1);}
  return msBuffers(p,vs,ix,mat(c,{roughness:.68,side:THREE.DoubleSide}));
}
function msPanel(p,side,pts,c,offset=.015,smooth=false){
  const v=[],ix=[];
  const sample=smooth?new THREE.CatmullRomCurve3(pts.map(v=>new THREE.Vector3(...v)),false,'centripetal').getPoints(pts.length*4).map(v=>v.toArray()):pts;
  for(const [x,a,b] of sample){
    const l=Math.max(.025,Math.min(a,b)),h=Math.max(l+.002,Math.min(1.40,Math.max(a,b)));
    for(const t of [l,h]){let q=msPos(x,t,offset);q[2]*=side;v.push(...q);}
  }
  for(let k=0;k<sample.length-1;k++){const a=k*2;ix.push(a,a+1,a+2,a+1,a+3,a+2);}
  const m=msBuffers(p,v,ix,smooth?shoeMetal(c,.22,.76,{side:THREE.DoubleSide}):mat(c,{side:THREE.DoubleSide,roughness:.57,metalness:.10}));m.castShadow=false;return m;
}
function modernSneaker(p,x,y,z,scale,accent='#99A9B8',hero=false,ry=0){
  const q=group(p,x,y,z,ry);q.scale.setScalar(scale);
  // The shop's 26 miniature display shoes use a dedicated low-poly LOD.
  if(!hero){
    const rows=MS_SECTIONS.filter((_,i)=>[0,2,4,6,8,11,14].includes(i)),n=8;
    msSole(q,rows,(b,t)=>[b,t,1.045],8,'#D7DBDC');
    const v=[],ix=[];
    for(const [xx] of rows)for(let k=0;k<=n;k++)v.push(...msPos(xx,k*Math.PI/n));
    for(let j=0;j<rows.length-1;j++)for(let k=0;k<n;k++){let a=j*(n+1)+k,b=a+1,c=a+n+1,d=c+1;ix.push(a,b,c,b,d,c);}
    msBuffers(q,v,ix,mat(accent,{roughness:.78,side:THREE.DoubleSide}));
    for(const side of [-1,1])msPanel(q,side,[[-.59,.12,.22],[-.25,.22,.37],[.12,.42,.55],[.53,.18,.26]],'#E0E5E6',.026);
    return q;
  }
  const rows=MS_SECTIONS.flatMap((q,i)=>i<MS_SECTIONS.length-1?[q,msData((q[0]+MS_SECTIONS[i+1][0])/2)]:[q]),N=28;
  // Herringbone outsole, raised foam midsole and a rounded lightweight upper.
  msSole(q,rows,(b,t)=>[b,b+.052,1.00],hero?16:10,'#59616B');
  msSole(q,rows,(b,t)=>[b+.048,t,1.035],hero?18:10,'#D3D9DC');
  const v=[],ix=[],cols=[],a0=Math.round(N*.30),a1=N-a0;
  rows.forEach(([xx],j)=>{for(let k=0;k<=N;k++){
    const th=k*Math.PI/N;v.push(...msPos(xx,th));const shade=Math.sin(th);
    // Distinct material zones, keeping the graphite-silver palette from the concept.
    const cl=new THREE.Color(shade>.75?'#D1D8DE':shade>.35?accent:'#9BA7B2');cols.push(cl.r,cl.g,cl.b);
  }});
  const cut=(j,k)=>rows[j][0]>=.265&&rows[j+1][0]<=.812&&k>=a0&&k<a1;
  for(let j=0;j<rows.length-1;j++)for(let k=0;k<N;k++){
    if(cut(j,k))continue;
    const a=j*(N+1)+k,b=a+1,c=a+N+1,d=c+1;ix.push(a,b,c,b,d,c);
  }
  msBuffers(q,v,ix,shoeMetal('#FFFFFF',.29,.65,{vertexColors:true,side:THREE.DoubleSide}),cols);
  // True collar opening and inward liner; only the heel hole is recessed.
  const start=rows.findIndex(r=>r[0]>=.265),end=rows.findLastIndex(r=>r[0]<=.812),rim=[];
  if(start>=0&&end>start){
    for(let j=start;j<=end;j++)rim.push(msPos(rows[j][0],a0*Math.PI/N,.004));
    for(let k=a0+1;k<=a1;k++)rim.push(msPos(rows[end][0],k*Math.PI/N,.004));
    for(let j=end-1;j>=start;j--)rim.push(msPos(rows[j][0],a1*Math.PI/N,.004));
    for(let k=a1-1;k>a0;k--)rim.push(msPos(rows[start][0],k*Math.PI/N,.004));
    const vv=[],ii=[],M=rim.length;
    rim.forEach(([x,y,z])=>vv.push(x,y,z));
    rim.forEach(([x,y,z])=>vv.push(.55+(x-.55)*.80,y-.115,z*.71));
    vv.push(.55,.40,0);
    for(let i=0;i<M;i++){let j=(i+1)%M;ii.push(i,j,i+M,j,j+M,i+M,i+M,j+M,M*2);}
    msBuffers(q,vv,ii,mat('#46515C',{side:THREE.DoubleSide,roughness:.89}));
    mStrip(q,rim,hero?.021:.017,mat('#B9C5CD',{roughness:.68}),true);
  }
  // sculpted side overlays, tapered silver rails and dark mesh inset.
  for(const side of [-1,1]){
    msPanel(q,side,[[-.84,.12,.14],[-.72,.13,.51],[-.53,.16,.70],[-.33,.19,.54],[-.12,.19,.30],[.02,.22,.23]],'#76838F',.016,true);
    msPanel(q,side,[[-.75,.46,.47],[-.54,.44,.52],[-.32,.48,.62],[-.06,.65,.82],[.17,.57,.75],[.40,.32,.46],[.64,.24,.35],[.845,.29,.31]],'#E3E7EA',.026,true);
    msPanel(q,side,[[.01,.16,.17],[.23,.15,.32],[.46,.25,.52],[.66,.40,.70],[.80,.38,.55],[.87,.27,.29]],'#8594A4',.019,true);
    if(hero){
      msPanel(q,side,[[-.21,.17,.19],[.05,.22,.26],[.28,.40,.46],[.48,.49,.54],[.72,.51,.53],[.84,.43,.44]],'#C9D1DA',.030,true);
      // Midsole LED traces an aerodynamic curve, like the subtle curved edging in the supplied image.
      const soleLine=rows.slice(2,-2).map(([x,w,b,t])=>[x,b+(t-b)*(.40+.27*Math.exp(-Math.pow((x-.57)/.35,2))),side*(w*1.035+.004)]);
      mStrip(q,soleLine,.012,modernShoeLed);
      const heelLine=[[.41,.12],[.59,.23],[.76,.40],[.86,.32]].map(([x,a])=>{let p=msPos(x,a,.027);p[2]*=side;return p;});
      mStrip(q,heelLine,.010,modernShoeLed);
    }
  }
  for(let i=0;i<(hero?5:2);i++){
    const xx=-.34+i*(hero?.103:.22);
    const pp=[.33,.40,.50,.60,.67].map(a=>{let r=msPos(xx+(a-.5)*.10,a*Math.PI,.018);return r;});
    mStrip(q,pp,hero?.018:.024,mat('#E3E6E5',{roughness:.8}));
  }
  if(hero){
    // Heel pull tab, grounded in the heel collar rather than floating above the shoe.
    mStrip(q,[[.795,.69,-.055],[.845,.84,-.045],[.88,.88,0],[.845,.84,.045],[.795,.69,.055]],.020,mat('#84929D',{roughness:.62}));
    // Sole's front lip and elevated heel are clearly visible even in the city camera.
    mStrip(q,[[-.87,.13,-.13],[-.93,.129,0],[-.87,.13,.13]],.014,modernTrim);
  }
  return q;
}
function mPlant(p,x,y,z,scale=1){
  const q=group(p,x,y,z);q.scale.setScalar(scale);
  cyl(.12,.09,.20,'#DFE2E2',0,0,0,12,q);
  cyl(.125,.108,.022,'#BAC2C2',0,.185,0,12,q);
  cyl(.103,.103,.012,'#746C5B',0,.210,0,12,q);
  const leafgeo=new THREE.BufferGeometry();leafgeo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,-.07,.11,.018,-.075,.25,.05,0,.36,.075,.075,.25,.05,.07,.11,.018,0,.19,.08],3));
  leafgeo.setIndex([0,1,6,1,2,6,2,3,6,3,4,6,4,5,6,5,0,6]);leafgeo.computeVertexNormals();
  for(let i=0;i<7;i++){
    const a=i*Math.PI*2/7,leaf=mesh(leafgeo,mat(['#819573','#93A187','#6A846D'][i%3],{side:THREE.DoubleSide,roughness:.88}),q,Math.sin(a)*.045,.205,Math.cos(a)*.045);
    leaf.rotation.set(i%2?-.65:-.28,a,.25*Math.sin(i));leaf.scale.setScalar(.86+.11*(i%3));
  }
  return q;
}
function modernShoeStore(){
  const p=group(ROOT);p.name='木星鞋店';pad(ROOT);
  const cz=-.635,hw=1.82,hd=.785,r=.245,zf=cz+hd,front=hw-r;
  const lower=.25,waist=1.40,upper=1.61,top=2.70;
  // Recessed plinth, clean stone steps, no awning.
  mSlab(p,3.76,1.65,.255, .11,.085,MOD.charcoal,cz,.006);
  mSlab(p,3.64,1.55,.235,.202,.045,MOD.floor,cz,.004);
  box(p,1.18,.065,.35,MOD.shadow,0,.11,.27,.006);box(p,1.08,.055,.25,MOD.trim,0,.175,.25,.006);
  // The side and rear shell are single wraparound meshes, with the front true opening.
  mWall(p,hw,hd,r,cz,lower,waist-lower,modernPanel);
  mWall(p,hw,hd,r,cz,upper,top-upper,modernPanel);
  // Side glazing: same silver finish and fine seams, real openings, not painted fake windows.
  for(const [base,h] of [[lower,waist-lower],[upper,top-upper]])for(const side of [-1,1]){
    const w=2*(hd-r)*.60,hh=h-.34,xx=side*(hw-.012),yy=base+.17,gg=group(p,side*(hw+.005),yy,cz,side*Math.PI/2);
    mGlass(p,new THREE.PlaneGeometry(w-.006,hh-.006),xx,yy+hh/2,cz,side*Math.PI/2);
    for(const u of [-w/2,w/2])box(gg,.019,hh+.022,.028,modernTrim,u,-.011,0,.002);
    for(const v of [-.010,hh-.010])box(gg,w+.019,.020,.028,modernTrim,0,v,0,.002);
    if(base>1.5)mPlant(p,side*1.47,base+.035,cz,.58);
  }
  // Broad glass on first floor: the silver vertical seams are almost invisible.
  const entry=group(p,0,.25,zf+.028);entry.name='Visitor entrance';
  const glassPanel=(parent,w,x,z)=>{const gl=mesh(new THREE.PlaneGeometry(w,1.105),modernGlass,parent,x,.5525,z);gl.castShadow=gl.receiveShadow=false;};
  const leaves=[-1,1].map(s=>{
    glassPanel(p,front-.509,s*(front+.491)/2,zf-.004);
    const h=group(entry,s*.25,0,0);h.userData.moving=true;
    glassPanel(h,.494,0,0);
    box(h,.014,1.105,.023,modernTrim,-s*.248,0,0,.002);
    box(h,.018,.28,.035,modernTrim,-s*.179,.35,.034,.002);
    return h;
  });
  registerVisitDoor(entry,t=>leaves.forEach((h,j)=>h.position.x=(j?1:-1)*(.25+.505*t)));
  for(const x of [-front+.020,-.50,.50,front-.020])box(p,.018,1.105,.035,modernTrim,x,.25,zf+.012,.002);
  for(const y of [.25,1.355])box(p,front*2,.022,.045,modernTrim,0,y,zf+.01,.002);
  // Continuous silver belt below the upper window, leading into the signature dark blade.
  mSlab(p,3.68,1.61,.26,1.38,.224,modernMetal,cz,.006);
  mSlab(p,3.66,1.59,.25,1.601,.025,modernTrim,cz,.003);
  // Deep charcoal roof fascia wraps around the entire store; thickness reads from all angles.
  mSlab(p,3.70,1.64,.27,2.635,.254,modernDark,cz,.007);
  mSlab(p,3.62,1.56,.23,2.895,.036,modernMetal,cz,.004);
  // The front panel actually has the curved glass opening cut out, not glass painted onto a solid wall.
  const frontMask=mShapeRect(new THREE.Shape(),-front,1.54,front,2.705);
  frontMask.holes.push(mWindow(new THREE.Path(),.068));
  extrude(p,frontMask,.075,modernDark,0,0,zf-.073,0,10);
  // Silver flowing lower portion and matching metallic upper lip. Recessed trim follows the exact window contour.
  const blade=new THREE.Shape();
  blade.moveTo(-front,1.611);blade.lineTo(front,1.611);blade.lineTo(front,1.724);
  blade.bezierCurveTo(.72,1.80,-.40,1.62,-front,1.611);blade.closePath();
  extrude(p,blade,.026,modernMetal,0,0,zf+.004,0,12);
  // Broad silver brow follows the sloping upper rim. Dark tapered blade sweeps into the waist.
  const brow=new THREE.Shape();
  brow.moveTo(-front,2.55);brow.bezierCurveTo(-1.47,2.64,-1.35,2.664,-1.20,2.665);
  brow.bezierCurveTo(-.57,2.675,.52,2.565,1.08,2.515);
  brow.bezierCurveTo(1.34,2.49,1.43,2.41,1.48,2.33);
  brow.bezierCurveTo(1.35,2.415,1.20,2.44,1.035,2.465);
  brow.bezierCurveTo(.40,2.51,-.56,2.595,-1.25,2.568);
  brow.bezierCurveTo(-1.43,2.56,-1.52,2.52,-front,2.48);brow.closePath();
  extrude(p,brow,.024,modernMetal,0,0,zf+.008,0,14);
  const swoop=new THREE.Shape();
  swoop.moveTo(-1.10,1.463);swoop.bezierCurveTo(-.48,1.60,.30,1.72,1.56,1.77);
  swoop.lineTo(1.56,1.625);swoop.bezierCurveTo(.56,1.622,-.25,1.559,-1.10,1.463);swoop.closePath();
  extrude(p,swoop,.023,modernDark,0,0,zf+.029,0,14);
  mWindowRing(p,.067,.028,.029,modernTrim,zf+.006);
  mWindowRing(p,.025,0,.013,modernDark,zf+.013);
  // Reference: a single fine cool-white strip outlines the flowing upper glass, including the curved right edge.
  mWindowLine(p,.047,zf+.042,.010,modernLight);
  mGlass(p,new THREE.ShapeGeometry(mWindow(new THREE.Shape(),-.003),12),0,0,zf+.006);
  // Window mullions use very thin satin aluminium, not black grid bars. 
  for(const [x,y0,y1] of [[-.68,1.652,2.50],[.47,1.70,2.426]]){
    box(p,.016,y1-y0,.023,modernTrim,x,y0,zf+.012,.001);
  }
  // Second continuous strip follows the silver waist, wraps round the rounded side corners.
  const belt=mContour(1.842,.809,.255,cz,7);
  // Side/rear wrap is open across the frontage: the front lamp follows the
  // right-hand swept blade instead of being hidden behind the sign or intersecting the blade.
  mStrip(p,belt.map(([x,z])=>[x,1.604,z]),.009,modernLight,false);
  mStrip(p,[[.18,1.606,zf+.063],[.56,1.615,zf+.063],[1.00,1.626,zf+.063],[1.36,1.622,zf+.063],[1.57,1.604,zf+.026]],.010,modernLight);

  modernName(p,0,1.479,zf+.070);
  // Interior: warm pale shelving, an actual floor, ceiling tracks and shoe displays on each floor.
  for(const [base,h] of [[.25,1.105],[1.635,.993]]){
    mSlab(p,3.43,1.34,.17,base-.014,.028,MOD.floor,cz,0);
    // Interior lining on the rear surface (panels do not penetrate the outer shell).
    box(p,3.20,h-.08,.055,modernInterior,0,base+.04,-1.28,.004);
    const back= -1.205;
    for(const row of [0,1,2]){
      const yy=base+.116+row*.295;
      for(const side of [-1,1]){
        box(p,1.02,.038,.32,modernShelf,side*.98,yy,back+.135,.004);
        for(let j=0;j<2;j++){
          const col=['#A8B2BA','#8B949F','#C1BBB4','#ABA3B1'][(row+j+(side>0?1:0))%4];
          modernSneaker(p,side*.98+(j-.5)*.43,yy+.038,back+.18,.193,col,false,-.10);
        }
      }
    }
    // Low display islands in the foreground, and tiny planted centerpiece upstairs.
    if(base<1){
      for(const x of [-.88,.88]){
        mSlab(p,.59,.42,.16,base,.21,modernInterior,-.31,.008).position.x=x;
        mSlab(p,.64,.46,.17,base+.217,.035,modernShelf,-.31,.004).position.x=x;
        modernSneaker(p,x,base+.252,-.31,.25,'#A8B0BB',false,-.10);
      }
    }else{
      mSlab(p,.65,.44,.17,base,.16,modernShelf,-.32,.008);
      mPlant(p,0,base+.163,-.32,.90);
    }
    // Ceiling light bands; stored as night materials, not per-store real light sources.
    for(const z of [-.94,-.33])box(p,2.77,.016,.024,modernLight,0,base+h-.035,z,.001);
  }
  // Subtle panel bands on sides and rear: integrated edge lights echo the ribbon without excessive neon.
  // Rear wall has understated aluminum ventilation slats and a narrow service panel.
  const rear=cz-hd;
  box(p,.66,.76,.035,'#929DA9',.92,.35,rear-.020,.004);
  for(const x of [.59,1.25])box(p,.018,.77,.020,modernTrim,x,.342,rear-.039,.001);
  box(p,.66,.018,.020,modernTrim,.92,1.101,rear-.039,.001);
  box(p,.026,.16,.030,modernTrim,.68,.65,rear-.043,.002);
  box(p,1.07,.18,.035,'#89949F',-.60,2.27,rear-.022,.003);
  for(let i=0;i<4;i++)box(p,1.01,.014,.020,modernTrim,-.60,2.293+i*.037,rear-.047,.001);
  const upperLine=mContour(1.856,.822,.267,cz,7);
  mStrip(p,upperLine.map(([x,z])=>[x,2.626,z]),.011,modernLight,false);
  // Roof display platform and luminous outline. The light follows the supplied image's soft halo around the pedestal.
  mSlab(p,2.31,.94,.34,2.938,.092,modernDark,cz+.08,.007);
  mSlab(p,2.38,1.00,.365,3.035,.056,modernTrim,cz+.08,.004);
  const pedestalLine=mContour(1.188,.50,.365,cz+.08,10);
  mStrip(p,pedestalLine.map(([x,z])=>[x,3.061,z]),.012,modernLight,true);
  modernSneaker(p,.01,3.102,cz+.145,1.115,'#AFB9C4',true,-.06);
  // Front corner plants in minimalist silver-gray containers; keep the entrance open.
  for(const x of [-1.87,1.87]){
    box(p,.48,.13,.39,MOD.trim,x,.11,.40,.025);
    for(let i=0;i<2;i++)mPlant(p,x+(i-.5)*.20,.223,.39,.64);
  }
  tree(-2.84,-1.04,.60,'#899D73');tree(2.80,-1.04,.56,'#839675');
  return p;
}

export function shoeStore(){return modernShoeStore();}
export function clothingStore(){return makeShop(rose,true);}
export const SHOE_LV=[['shoe','鞋店',shoeStore,'half']],SHOE_TOP=[0,4.12];
export const CLOTH_LV=[['clothing','服飾店',clothingStore,'half']],CLOTH_TOP=[0,3.86];
