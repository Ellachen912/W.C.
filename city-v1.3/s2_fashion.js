/* Winston City｜半格兩層鞋店／服飾店。原生 Three.js r160，沿用 lib.js 工具。
   資料與建造入口待家長驗收再登記；模型可直接供正式城市 setRoot() 呼叫。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, tree, canvasTex } from './lib.js';
const IVORY='#fff0d7', GOLD='#c49a51', STONE='#e9d4b9', DARK='#765c4e';
const blue={wall:'#a8c5e0',deep:'#507fae',roof:'#477bb5',shade:'#6497ca',trim:IVORY,wood:'#395a80',awning:'#588cc4',light:'#c2dcea'};
const rose={wall:'#efbacb',deep:'#c66b8f',roof:'#c86186',shade:'#e58eaa',trim:IVORY,wood:'#875770',awning:'#e78daa',light:'#fad7df'};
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
const paving=canvasTex((g,s)=>{g.fillStyle='#cbbfb1';g.fillRect(0,0,s,s);let cols=['#e9e0d6','#e2d9ce','#e9dcd0','#e6ddd1'];for(let j=0;j<8;j++)for(let i=0;i<8;i++){g.fillStyle=cols[(i*3+j*5)%4];g.fillRect(i*s/8+1,j*s/8+1,s/8-2,s/8-2);}},256);
const pave=mat('#ffffff',{map:paving,roughness:.9});
function pad(p){
  const R=4.2,H=Math.sqrt(3)*R,oz=-H*.24,s=new THREE.Shape(),inset=.18,hw=z=>R-(z-oz)/(H/2)*(R/2),z0=oz+inset,z1=oz+H/2-inset;
  [[-hw(z0)+inset,z0],[hw(z0)-inset,z0],[hw(z1)-inset,z1],[-hw(z1)+inset,z1]].forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath();
  const geo=new THREE.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelThickness:.012,bevelSize:.025,bevelSegments:1,curveSegments:1});geo.rotateX(-Math.PI/2);
  const uv=geo.attributes.uv,pos=geo.attributes.position;for(let i=0;i<uv.count;i++)uv.setXY(i,pos.getX(i)/3.6+.5,pos.getZ(i)/3.6+.5);
  mesh(geo,pave,p);
}
function clothesGlass(pal){return pal===rose?'#c5d7df':pal.light;}
function glassMat(pal){const m=mat(clothesGlass(pal),{roughness:.32,metalness:.05,emissive:new THREE.Color('#ffcc82'),emissiveIntensity:.0});m.userData.night=true;return m;}
function upperWindow(p,pal,w,h,x,y,z,ry=0,flowers=false){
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
function flowerBox(p,w,x,y,z){
  const q=group(p,x,y,z);
  box(q,w,.105,.21,'#b98b58',0,0,0,.02);box(q,w+.035,.035,.24,'#d3a676',0,.092,0,.006);
  const n=Math.max(3,Math.round(w/.16));
  for(let i=0;i<n;i++){let dx=(i-(n-1)/2)*w/n;ball(q,.075,['#7ca94e','#8cb45b','#709b4c'][i%3],dx,.148,.01,1.1,.65,.9);blossom(q,['#f2c6d2','#f7e5af','#f8f2dd'][i%3],dx,.197,.071,.046);}
}
function planter(p,x,z,variant=0){
  const q=group(p,x,Y,z);cyl(.16,.12,.24,IVORY,0,0,0,12,q);cyl(.176,.16,.035,STONE,0,.22,0,12,q);cyl(.146,.146,.018,'#78583d',0,.254,0,12,q);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;ball(q,.095,['#729d55','#83b062'][i%2],Math.sin(a)*.09,.31,Math.cos(a)*.09,1,.7,1);const c=variant?['#c8acd9','#f0abc4','#e8d7f6']:['#f3d18e','#f8c4d7','#f7e8b0'];blossom(q,c[i%3],Math.sin(a)*.086,.38+(i%2)*.025,Math.cos(a)*.086+.026,.06);}
  blossom(q,variant?'#e7c4e8':'#fae1a0',0,.443,.04,.055);
}
function lamp(p,x,y,z){
  const q=group(p,x,y,z);box(q,.085,.25,.045,GOLD,0,0,0,.02);box(q,.15,.035,.15,GOLD,0,.024,.09,.008);box(q,.14,.19,.14,mat('#ffe5ac',{emissive:new THREE.Color('#ffc35b'),emissiveIntensity:0}),0,.06,.09,.018).material.userData.night=true;
  for(let i of [-1,1])box(q,.015,.20,.015,GOLD,i*.067,.05,.158,.002);
  cyl(.036,.104,.085,GOLD,0,.252,.09,10,q);ball(q,.034,GOLD,0,.35,.09);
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
  const upper=(k,h,t=0)=>a=>{const [xx,zz]=foot(a,k),co=Math.cos(a);return [xx+t,.14+h*(.65+.35*co)+.015*Math.sin(a)**2,zz];};
  const collar=(h,k)=>a=>[.26+.20*k*Math.cos(a),h+.05*Math.cos(a),.128*k*Math.sin(a)];
  const rr=[sole(.14,.96),upper(.96,.18),upper(.82,.28,.03),a=>{const co=Math.cos(a),si=Math.sin(a);return [.16+.37*co,.29+.15*co,.185*si];},collar(.455,1),collar(.457,.78),collar(.32,.73),a=>[.26,.30,0]];
  ringMesh(q,rr,N,col,(j,a)=>j>=6?'#4f627e':j===5||j===4?IVORY:Math.cos(a)<-.67?'#f8f3e8':col);
  for(let j=0;j<(detail?4:2);j++){const t=j/(detail?3:1),lx=-.32+t*.40,ly=.285+t*.105,lw=.105+t*.016;tube(q,[[lx-.025,ly,-lw],[lx,ly+.035,0],[lx+.025,ly,lw]],detail?.021:.023,IVORY,6,6);}
  if(detail){
    const s=starShape(.12);extrude(q,s,.025,'#f2c759',.215,.25,.225,.009,3);
    tube(q,[[-.48,.18,.155],[-.37,.27,.183],[-.25,.29,.179]],.009,IVORY,8,5);
    tube(q,[[.47,.33,-.093],[.48,.48,-.07],[.48,.48,.07],[.47,.33,.093]],.018,col,9,6);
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
  ringMesh(q,[skirt(.50,.139,0),skirt(.55,.139,0)],N,'#d76b95');
  bow(q,0,.535,.114,.34,'#d75e8e');
  if(detail){tube(q,[[-.155,.81,.075],[-.07,.735,.121],[0,.707,.14],[.07,.735,.121],[.155,.81,.075]],.017,IVORY,12,6);}
  return q;
}
function jacketOutfit(p,x,y,z,s){
  const q=group(p,x,y,z);q.scale.setScalar(s);
  const pts=[[0,.045],[.12,.045],[.21,.08],[.18,.37],[.12,.44]].map(v=>new THREE.Vector2(...v));
  const sk=mesh(new THREE.LatheGeometry(pts,20),IVORY,q);sk.scale.z=.66;
  const bod=new THREE.Shape();bod.moveTo(-.15,.36);bod.lineTo(.15,.36);bod.lineTo(.18,.63);bod.lineTo(.25,.51);bod.lineTo(.37,.55);bod.quadraticCurveTo(.31,.81,.18,.86);bod.lineTo(.08,.89);bod.lineTo(-.08,.89);bod.lineTo(-.18,.86);bod.quadraticCurveTo(-.31,.81,-.37,.55);bod.lineTo(-.25,.51);bod.lineTo(-.18,.63);bod.closePath();
  extrude(q,bod,.15,'#7299c7',0,0,-.075,.018,5);
  const shirt=new THREE.Shape();shirt.moveTo(-.08,.85);shirt.lineTo(.08,.85);shirt.lineTo(.057,.40);shirt.lineTo(-.057,.40);shirt.closePath();
  extrude(q,shirt,.012,IVORY,0,0,.097,.004,1);
  for(const sg of [-1,1]){const lapel=new THREE.Shape();lapel.moveTo(sg*.08,.87);lapel.lineTo(sg*.16,.82);lapel.lineTo(sg*.07,.65);lapel.closePath();extrude(q,lapel,.013,'#a7c3db',0,0,.111,.003,1);}
  for(const yy of [.46,.56,.66])ball(q,.020,GOLD,.09,yy,.12,1,1,.4);
  cyl(.075,.09,.10,'#dfbd98',0,.87,0,12,q);
  return q;
}
function hat(p,x,y,z,s){
  const q=group(p,x,y,z);q.scale.setScalar(s);q.rotation.x=.11;q.rotation.z=-.18;
  const pts=[[0,.05],[.21,.045],[.43,.025],[.51,.075],[.48,.12],[.25,.14],[.23,.17],[.24,.27],[.20,.36],[.12,.41],[0,.42]].map(v=>new THREE.Vector2(...v));
  mesh(new THREE.LatheGeometry(pts,40),rose.shade,q);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.243,.248,.055,32,1,true),mat(rose.deep,{side:THREE.DoubleSide}));band.position.y=.17;q.add(band);
  bow(q,0,.17,.245,.43,'#ce5e8a');return q;
}
function plinthAndWalls(p,pal){
  box(p,W+.12,.13,D+.12,pal.deep,0,Y,CZ,.045);
  box(p,W+.17,.045,D+.15,IVORY,0,Y+.13,CZ,.01);
  box(p,W,1.10,D,pal.wall,0,.285,CZ,.055);
  box(p,W+.16,.075,D+.16,STONE,0,1.37,CZ,.015);box(p,W+.23,.065,D+.22,IVORY,0,1.445,CZ,.014);
  box(p,W-.045,1.01,D-.025,pal.wall,0,1.51,CZ,.05);
  for(const x of [-1.62,1.62]){
    for(const [j,k] of [[.29,1.06],[1.51,.98]]){box(p,.12,k,.13,IVORY,x,j,F+.012,.014);box(p,.18,.075,.17,STONE,x,j,F+.02,.012);box(p,.18,.07,.16,IVORY,x,j+k-.05,F+.025,.009);}
  }
  box(p,W+.18,.065,D+.16,STONE,0,2.49,CZ,.014);box(p,W+.26,.07,D+.22,IVORY,0,2.555,CZ,.015);
  // 左、右牆及背牆的窗台與窗楣，旋轉觀看不只正面有細節。
  for(const side of [-1,1]){
    upperWindow(p,pal,.49,.66,side*(W/2-.01),1.66,CZ,side*Math.PI/2,false);
    upperWindow(p,pal,.48,.60,side*(W/2+.005),.55,CZ,side*Math.PI/2,false);
  }
  for(const x of [-.76,.76])upperWindow(p,pal,.61,.66,x,1.67,BACK+.008,Math.PI,false);
  upperWindow(p,pal,.72,.65,-.83,.53,BACK-.003,Math.PI,false);
  upperWindow(p,pal,.72,.65,.70,.53,BACK-.003,Math.PI,false);
}
function displayChest(p,pal,clothes){
  const q=group(p,-.77,.34,F+.018);
  // 深盒櫥窗，鞋與衣物都是真模型；半透明門面只做非常淡的玻璃反光。
  box(q,1.68,.87,.10,IVORY,0,0,.055,.045);
  box(q,1.57,.78,.10,pal.deep,0,.045,.113,.025);
  box(q,1.46,.69,.055,'#e5b981',0,.092,.167,.02);
  box(q,1.46,.052,.29,'#fff0d1',0,.083,.277,.01);
  box(q,1.46,.052,.29,IVORY,0,.777,.277,.01);
  for(const sx of [-1,1])box(q,.06,.72,.29,IVORY,sx*.751,.09,.277,.012);
  if(clothes){
    jacketOutfit(q,-.35,.16,.29,.61);
    dress(q,.34,.16,.29,.61,'#efa1bc',false);
    // mannequin poles and stands
    for(const x of [-.35,.34]){cyl(.12,.12,.023,GOLD,x,.135,.28,14,q);cyl(.022,.022,.10,DARK,x,.154,.28,9,q);}
  }else{
    for(const yy of [.15,.45]){
      for(const xx of [-.35,.35]){
        cyl(.27,.25,.035,IVORY,xx,yy,.295,16,q);
        sneaker(q,xx,yy+.035,.295,.40,yy<.3?(xx<0?'#d39a52':'#dd799d'):(xx<0?'#558ac8':'#d889a0'),-.10,false);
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
  if(clothes)dress(sq,0,-.11,.061,.29,'#f8d6e2',false);else sneaker(sq,0,-.073,.057,.245,IVORY,0,false);
}
function barrelRoof(p){
  // 弧形立縫屋頂：單一封閉的曲面段，正面奶油白拱形山牆及雙層線腳。
  const rx=1.83,ry=.52,z0=BACK-.08,z1=F+.09,py=2.625,N=26;
  const verts=[],ix=[];
  for(let i=0;i<=N;i++){const a=i*Math.PI/N;const xx=rx*Math.cos(a),yy=py+ry*Math.sin(a);verts.push(xx,yy,z0,xx,yy,z1);}
  for(let i=0;i<N;i++){let a=2*i;ix.push(a,a+1,a+2,a+1,a+3,a+2);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(verts,3));g.setIndex(ix);g.computeVertexNormals();mesh(g,mat(blue.roof,{side:THREE.DoubleSide}),p);
  // 封閉拱形山牆，拱帶向前錯位。
  for(const z of [z0,z1+.012]){const s=new THREE.Shape();s.moveTo(-rx,0);s.lineTo(rx,0);s.absellipse(0,0,rx,ry,0,Math.PI,false,0);s.closePath();extrude(p,s,.038,blue.wall,0,py,z,.005,15);arcBand(p,3.66,.55,.10,STONE,0,py,z+.045,.033);arcBand(p,3.78,.60,.055,IVORY,0,py-.005,z+.088,.027);}
  for(const z of [z0+.13,z0+.51,z0+.91,z1-.11]){let pts=[];for(let j=0;j<=22;j++){const a=j*Math.PI/22;pts.push([(rx+.007)*Math.cos(a),py+(ry+.014)*Math.sin(a),z]);}tube(p,pts,.019,blue.deep,22,6);}
  for(const x of [-1.79,1.79])box(p,.16,.085,D+.27,blue.deep,x,2.61,CZ,.018);
}
function mansardRoof(p){
  // 法式折坡屋頂：下層較陡，頂端低平，搭配垂直拼板收邊。
  const rings=[[2.625,1.83,.79],[3.03,1.55,.52],[3.16,1.47,.44]],v=[],id=[];
  for(const [y,x,z] of rings)v.push(-x,y,CZ-z,x,y,CZ-z,x,y,CZ+z,-x,y,CZ+z);
  for(let j=0;j<2;j++)for(let i=0;i<4;i++){const a=j*4+i,b=j*4+(i+1)%4;id.push(a,b,b+4,a,b+4,a+4);}id.push(8,9,10,8,10,11);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(id);g.computeVertexNormals();mesh(g,mat(rose.roof,{side:THREE.DoubleSide,flatShading:true}),p);
  for(const s of [-1,1])for(let i=-6;i<=6;i++){const t=i/6;const pts=[[1.83*t,2.632,CZ+s*.796],[1.55*t,3.037,CZ+s*.526],[1.47*t,3.167,CZ+s*.447]];tube(p,pts,.009,rose.deep,5,5);}
  box(p,3.75,.05,1.64,IVORY,0,2.61,CZ,.014);box(p,2.98,.045,.90,rose.deep,0,3.16,CZ,.02);
  // 中央弧形女兒牆，比鞋店的整幅圓拱更纖巧。
  const sh=new THREE.Shape();sh.moveTo(-1.18,0);sh.bezierCurveTo(-1.07,.25,-.86,.34,-.54,.36);sh.bezierCurveTo(-.49,.72,-.23,.90,0,.9);sh.bezierCurveTo(.23,.9,.49,.72,.54,.36);sh.bezierCurveTo(.86,.34,1.07,.25,1.18,0);sh.closePath();
  extrude(p,sh,.095,IVORY,.2,2.59,F+.045,.012,12);const inner=extrude(p,sh,.061,rose.shade,.2,2.62,F+.151,.007,12);inner.scale.set(.91,.90,1);
}
function makeShop(pal,clothes){
  const p=group(ROOT);p.name=clothes?'木星服飾店':'木星鞋店';pad(p);plinthAndWalls(p,pal);
  displayChest(p,pal,clothes);door(p,pal);
  upperWindow(p,pal,.92,.81,-.83,1.65,F+.02,0,!clothes);upperWindow(p,pal,.82,.79,.81,1.65,F+.02,0,true);
  if(clothes){
    // 左窗的小陽台，空氣感的欄杆，而非厚實的整片板。
    box(p,1.18,.075,.41,IVORY,-.83,1.575,F+.17,.012);box(p,1.16,.04,.06,IVORY,-.83,1.89,F+.375,.009);
    for(let i=0;i<7;i++){const x=-1.35+i*.174;cyl(.025,.025,.25,IVORY,x,1.64,F+.375,8,p);ball(p,.035,IVORY,x,1.76,F+.375,.8,1,.8);}
    for(const x of [-1.38,-.28])box(p,.055,.27,.06,IVORY,x,1.63,F+.375,.008);
    mansardRoof(p);
    const d=dress(p,.42,2.68,F+.32,1.05,'#f4a9c5',true);d.rotation.y=-.07;
    hat(p,-.98,3.06,-.28,1.23);
  }else{
    barrelRoof(p);box(p,1.62,.075,.40,blue.deep,.0,3.12,F-.14,.024);const s=sneaker(p,.03,3.19,F+.03,1.58,'#467dbd',-.26,true);s.rotation.z=.05;
    // 小煙囪是屋頂建築配件，避免兩側剪影過於對稱。
    box(p,.27,.35,.25,blue.deep,1.27,2.93,CZ-.32,.015);box(p,.35,.075,.32,IVORY,1.27,3.28,CZ-.32,.014);
  }
  awning(p,pal,1.68,-.77,1.38,F+.145);
  // 門上的圓弧招牌蓋住建築分割線，繁體中文。
  arch(p,1.18,.45,.10,IVORY,.96,1.11,F+.085,.016);
  arch(p,1.04,.39,.075,pal.deep,.96,1.13,F+.207,.009);
  sign(p,clothes?'木星服飾店':'木星鞋店',.92,.185,pal.deep,.96,1.188,F+.30);
  lamp(p,-1.56,1.80,F+.14);lamp(p,1.56,1.80,F+.14);
  hanging(p,pal,clothes);
  planter(p,-1.96,.55,clothes?1:0);planter(p,1.81,.59,clothes?1:0);
  // 路口及門前中線不塞道具。
  if(!clothes){for(let i=0;i<2;i++){box(p,.31,.105,.22,i?'#de97a6':'#cfac72',.06,Y+i*.11,.60,.009);box(p,.33,.025,.24,i?'#efd2ae':'#e9c68d',.06,Y+.096+i*.11,.60,.004);}}
  else{const q=group(p,-.08,Y,.70,-.17);const b=box(q,.31,.40,.045,DARK,0,0,0,.012);b.rotation.x=-.16;sign(q,'新款',.23,.13,rose.deep,0,.13,.045);for(const x of [-.13,.13]){const l=box(q,.035,.40,.035,'#b7895b',x,0,.075,.004);l.rotation.x=.23;}}
  // 半格左右後方留出街道視野；現有城市樹種。
  tree(-2.84,-1.04,.60);tree(2.80,-1.04,.56,'#79b95b');
  return p;
}
export function shoeStore(){return makeShop(blue,false);}
export function clothingStore(){return makeShop(rose,true);}
export const SHOE_LV=[['shoe','鞋店',shoeStore,'half']],SHOE_TOP=[0,4.06];
export const CLOTH_LV=[['clothing','服飾店',clothingStore,'half']],CLOTH_TOP=[0,3.78];
