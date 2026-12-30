/* 道具採固定尺寸；吃掉的部分使用不同幾何的可見狀態，不縮放任何食物。 */
import * as T from 'three';
const M=(c,r=.75)=>new T.MeshStandardMaterial({color:c,roughness:r});
const gold=M('#e7a34e'), toast=M('#bd742d'), meat=M('#754126'), cheese=M('#ffd05e'), red=M('#c54e35'), green=M('#75a64a'), cream=M('#fff3d9'), sesame=M('#ffe6b1'), paper=M('#d0a574'), soda=M('#bb4240'), white=M('#f9ede2'), edge=M('#ab7543');
const group=p=>{const g=new T.Group();p.add(g);return g;};
const mesh=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);g.add(o);o.position.set(x,y,z);o.castShadow=true;return o;};
const box=(g,w,h,d,m,x=0,y=0,z=0)=>mesh(g,new T.BoxGeometry(w,h,d),m,x,y,z);
const cyl=(g,r1,r2,h,m,y,x=0,z=0)=>mesh(g,new T.CylinderGeometry(r1,r2,h,32),m,x,y,z);
const ball=(g,r,m,x,y,z,sx=1,sy=1,sz=1)=>{const o=mesh(g,new T.SphereGeometry(r,16,12),m,x,y,z);o.scale.set(sx,sy,sz);return o;};
export function burgerFood(parent,k){
 const g=group(parent),r=k==='m'?.053:.047;const pieces=[];
 // 每一口換成固定幾何；兩到三口從前側挖出弧形缺口。
 for(let j=0;j<3;j++){
  const a=group(g),PI=Math.PI;
  // 閉合的環形實體：咬口在角色側 (-Z)，每層均有完整外壁與上下表面。
  const notch=t=>j?1-(j===1?.50:.72)*Math.exp(-Math.pow(t/(j===1?.57:.83),4)):1;
  const solid=(profile,mat)=>{const pos=[],idx=[],N=64;
    for(const [rr,y] of profile)for(let i=0;i<=N;i++){const t=-PI+2*PI*i/N,r0=rr*notch(t);pos.push(Math.sin(t)*r0,y,-Math.cos(t)*r0);}
    for(let j=0;j<profile.length-1;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+N+1;idx.push(a,b,a+1,a+1,b,b+1);}
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();mesh(a,geo,mat);
  };
  const layer=(rr,y,h,mat)=>solid([[0,y],[rr*.94,y],[rr,y+h*.25],[rr,y+h*.75],[rr*.94,y+h],[0,y+h]],mat);
  layer(r,.0,.015,toast);layer(r,.015,.012,meat);layer(r*1.02,.027,.005,cheese);layer(r*.98,.032,.006,red);layer(r*1.03,.038,.007,green);
  solid([[0,.045],[r,.045],[r*.99,.054],[r*.89,.064],[r*.65,.072],[r*.35,.075],[0,.076]],gold);
  for(let i=0;i<13;i++){const t=i*2.39996,rr=r*.68*Math.sqrt((i+1)/13),angle=Math.atan2(Math.sin(t),Math.cos(t));if(notch(angle)<.85)continue;const o=ball(a,.0022,sesame,rr*Math.sin(t),.073-.018*(rr/r)**2,-rr*Math.cos(t),.65,.35,1.25);o.rotation.y=t;}
  a.visible=j===0;pieces.push(a);
 }
 return {g,bite:n=>pieces.forEach((o,i)=>o.visible=i===n),radius:r};
}
export const CUP_TOP=.114,CUP_R=.024;
export function sodaCup(parent){
 const g=group(parent);
 cyl(g,CUP_R,.019,.082,soda,.041);cyl(g,.0255,.0255,.007,white,.084);cyl(g,.0034,.0034,.03,white,.099);
 const band=mesh(g,new T.CylinderGeometry(.0242,.021,.027,32),cream,0,.045,0);
 return g;
}
const PI=Math.PI;
/* 托盤：圓角、有邊、上面一張紙。長 .145、寬 .112（12-30 家長：不要太大） */
export const TRAY=[.145,.112];
const trayM=M('#c98a55',.62), linerM=M('#fff6e4',.9), friesM=M('#f4c04a',.6), friesD=M('#e3a634',.65), stripe=M('#fbeedb');
const round=(w,d,r)=>{const s=new T.Shape(),x=w/2,z=d/2;s.moveTo(-x+r,-z);s.lineTo(x-r,-z);s.quadraticCurveTo(x,-z,x,-z+r);s.lineTo(x,z-r);s.quadraticCurveTo(x,z,x-r,z);s.lineTo(-x+r,z);s.quadraticCurveTo(-x,z,-x,z-r);s.lineTo(-x,-z+r);s.quadraticCurveTo(-x,-z,-x+r,-z);return s;};
const flat=(g,sh,h,m,y)=>{const geo=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false,curveSegments:6});geo.rotateX(-PI/2);return mesh(g,geo,m,0,y,0);};
export function mealTray(parent){
 const g=group(parent),[w,d]=TRAY;flat(g,round(w,d,.016),.004,trayM,0);
 const rim=round(w,d,.016);rim.holes.push(round(w-.010,d-.010,.012));flat(g,rim,.010,trayM,.002);
 flat(g,round(w-.026,d-.026,.006),.0012,linerM,.004);return g;
}
/* 薯條盒：full → half → empty；fry＝拿在手上的兩根 */
export function friesBox(parent){
 const g=group(parent),pts=[[-.016,0],[.016,0],[.021,.034],[-.021,.034]];
 const s=new T.Shape();pts.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));const wall=z=>{const geo=new T.ExtrudeGeometry(s,{depth:.0022,bevelEnabled:false});return mesh(g,geo,soda,0,0,z);};wall(-.0125);const f=wall(.0103);f.scale.y=.80;
 box(g,.032,.002,.022,soda,0,.001,0);for(const e of [-1,1]){const b=box(g,.002,.034,.022,soda,e*.0185,.017,0);b.rotation.z=-e*.146;}
 for(const e of [-1,0,1])box(g,.005,.020,.0008,stripe,e*.0098,.014,.0130);
 const stick=(p,x,z,h,rx,rz,m)=>{const o=box(p,.0056,h,.0056,m,x,h/2+.004,z);o.rotation.set(rx,0,rz);return o;};
 const A=group(g),B=group(g);[[-.013,.003,.049],[-.007,-.005,.055],[0,.004,.052],[.006,-.004,.057],[.013,.002,.048]].forEach(([x,z,h],i)=>stick(i%2?B:A,x,z,h,z*8,-x*9,i%2?friesD:friesM));[[-.003,-.006,.044],[.010,.006,.045]].forEach(([x,z,h])=>stick(B,x,z,h,z*8,-x*9,friesM));
 return {g,left(n){A.visible=n>0;B.visible=n>1;}};
}
export function fryPinch(parent){const g=group(parent);for(const [x,m] of [[-.004,friesM],[.004,friesD]]){const o=box(g,.0062,.0062,.044,m,x,0,.022);o.rotation.y=x*14;}g.visible=false;return g;}

/* ---------- 披薩：一盒六片（60 度，兩人各三片剛好吃光，12-30 家長），跟著盒子的實際大小 ---------- */
export const PIZZA_R=.0865;
const PH=PI/6, bubble=M('#f2b04a'), pepper=M('#b8432e',.6), basil=M('#6f9f45');
/* 一片的平面：從尖端 cut（0～1）以外的部分，咬口是往裡凹的三個小弧 */
function sliceShape(r,cut){const s=new T.Shape(),h=PH-.012;if(cut<=0)s.moveTo(0,0);else{const c=r*cut,n=12;for(let i=0;i<=n;i++){const a=h-2*h*i/n,q=c+.0042*Math.abs(sinp(i/n*3*PI))-.001;const x=Math.sin(a)*q,y=Math.cos(a)*q;i?s.lineTo(x,y):s.moveTo(x,y);}}
 for(let i=0;i<=10;i++){const a=-h+2*h*i/10;s.lineTo(Math.sin(a)*r,Math.cos(a)*r);}s.closePath();return s;}
const sinp=Math.sin;
function sliceState(g,cut){const R=PIZZA_R,o=group(g),lay=(r,h,m,y)=>{const geo=new T.ExtrudeGeometry(sliceShape(r,cut),{depth:h,bevelEnabled:false,curveSegments:6});geo.rotateX(-PI/2);return mesh(o,geo,m,0,y,0);};
 lay(R,.0065,toast,0);lay(R*.93,.0042,cheese,.0065);
 const crust=new T.CatmullRomCurve3(Array.from({length:9},(_,i)=>{const a=-PH+.03+i*(2*PH-.06)/8;return new T.Vector3((R-.003)*Math.sin(a),.0072,-(R-.003)*Math.cos(a));}));mesh(o,new T.TubeGeometry(crust,14,.0068,8,false),gold);for(const e of [0,1]){const p=crust.getPoint(e);ball(o,.0066,gold,p.x,p.y,p.z);}
 for(const [x,z] of [[-.021,-.060],[.022,-.056],[.001,-.066],[-.004,-.040],[.012,-.034]])if(-z>R*cut+.008)cyl(o,.0082,.0082,.0024,pepper,.0112,x,z);
 for(const [x,z] of [[.012,-.070],[-.010,-.050],[-.030,-.066]])if(-z>R*cut+.005)ball(o,.0042,basil,x,.0118,z,1.25,.32,.7);
 for(const [x,z] of [[-.013,-.073],[.032,-.064],[.004,-.052]])ball(o,.0038,bubble,x,.0106,z,1.2,.4,1);return o;}
export const CUTS=[0,.34,.66];
/* 原點＝尖端，餅皮在 -Z。state(0) 完整、1 咬一口、2 剩餅皮附近、3 吃完 */
export function pizzaSlice(parent){const g=group(parent),S=CUTS.map(c=>sliceState(g,c));const api={g,n:0,state(n){api.n=n;S.forEach((o,i)=>o.visible=i===n);}};api.state(0);return api;}
export const PIZZA_BOX=.186;
export function pizzaBox(parent){
 const g=group(parent),W=PIZZA_BOX,lid=group(g),h=.020;
 box(g,W,.005,W,paper,0,.0025,0);for(const x of [-1,1]){box(g,.005,h,W,edge,x*(W/2-.0025),h/2,0);box(g,W-.01,h,.005,edge,0,h/2,x*(W/2-.0025));}
 lid.position.set(0,h+.002,-W/2);box(lid,W,.004,W,paper,0,0,W/2);box(lid,W-.006,.010,.004,edge,0,-.003,W-.002);
 const patch=mesh(lid,new T.RingGeometry(.036,.044,28),soda,0,.0026,W/2);patch.rotation.x=-PI/2;const top=mesh(lid,new T.CircleGeometry(.036,24),cream,0,.0026,W/2);top.rotation.x=-PI/2;
 return {g,lid};
}
/* 起司拉絲：越拉越長、越細，中間往下垂；broke 0→1 從中間斷開，兩頭彈回去。
   from＝嘴邊、to＝披薩咬口、len0＝原本多長（決定粗細）、swing＝左右晃 */
export function cheesePull(parent,n=5){
 const g=group(parent),N=18,R=7,mat=new T.MeshStandardMaterial({color:'#ffd978',roughness:.34,emissive:'#ffcf62',emissiveIntensity:.16}),L=[];g.visible=false;
 for(let i=0;i<n;i++)for(const half of [0,1]){const geo=new T.BufferGeometry(),p=new Float32Array((N+1)*R*3),idx=[];for(let j=0;j<N;j++)for(let k=0;k<R;k++){const a=j*R+k,b=j*R+(k+1)%R;idx.push(a,b,a+R,b,b+R,a+R);}geo.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));geo.setIndex(idx);const m=mesh(g,geo,mat);m.frustumCulled=false;m.castShadow=false;L.push({m,i,half});}
 const D=new T.Vector3(),sd=new T.Vector3(),nm=new T.Vector3(),UP=new T.Vector3(0,1,0),c=new T.Vector3(),q=new T.Vector3();
 return {g,hide(){g.visible=false;},update(from,to,{broke=0,swing=0,sag=.16,spread=.011,thick=1}={}){D.copy(to).sub(from);const len=D.length();g.visible=len>.004&&broke<.995;if(!g.visible)return;
  D.normalize();sd.crossVectors(D,UP);if(sd.lengthSq()<.02)sd.set(1,0,0);sd.normalize();nm.crossVectors(sd,D).normalize();
  for(const {m,i,half} of L){const f=(i-(n-1)/2)/((n-1)/2||1),late=Math.max(0,Math.min(1,broke*1.25-.05*Math.abs(i-2))),reach=.5*(1-late*.94),a=m.geometry.attributes.position;
   const w0=.0052*thick*(i===(n-1>>1)?1.35:.8)/Math.sqrt(1+len*13);
   for(let j=0;j<=N;j++){const s=j/N*reach,u=half?1-s:s,mid=Math.sin(PI*u),end=Math.pow(Math.abs(2*u-1),3);
    c.copy(from).addScaledVector(D,len*u).addScaledVector(sd,f*spread*(.30+.70*u)*(1-.55*mid)+swing*mid*.030);c.y-=sag*len*mid*(1-late)*(1+.35*f*f)+late*.035*s;
    let w=w0*(.42+1.5*end);if(late>0)w*=1-.85*(j/N)*Math.min(1,late*3);if(broke<=0&&j===N)w=Math.max(w,w0*.40);
    for(let k=0;k<R;k++){const th=2*PI*k/R;q.copy(c).addScaledVector(sd,w*Math.cos(th)).addScaledVector(nm,w*.8*Math.sin(th));a.setXYZ(j*R+k,q.x,q.y,q.z);}}
   a.needsUpdate=true;m.geometry.computeVertexNormals();}}};
}
