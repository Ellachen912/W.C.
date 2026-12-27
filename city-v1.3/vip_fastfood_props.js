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
  const a=group(g),theta=j===0?0:j===1?.95:1.95,length=Math.PI*2-theta*2,start=Math.PI/2+theta;
  const layer=(ra,rb,h,y,mat)=>mesh(a,new T.CylinderGeometry(ra,rb,h,36,1,false,start,length),mat,0,y,0);
  layer(r*.96,r*.87,.015,.0075,toast);layer(r,r,.012,.021,meat);
  layer(r*1.02,r*.99,.005,.029,cheese);layer(r*.98,r,.006,.035,red);layer(r*1.03,r*1.01,.006,.041,green);
  // top bun dome with flat bottom and rounded upper shape
  const profile=[new T.Vector2(0,.045),new T.Vector2(r,.045),new T.Vector2(r*.99,.054),new T.Vector2(r*.89,.064),new T.Vector2(r*.65,.072),new T.Vector2(r*.35,.075),new T.Vector2(0,.076)];
  mesh(a,new T.LatheGeometry(profile,40,start,length),gold);
  for(let i=0;i<13;i++){const a0=i*2.39996,rr=r*.68*Math.sqrt((i+1)/13);if(j&&Math.abs(Math.atan2(Math.sin(a0-Math.PI/2),Math.cos(a0-Math.PI/2)))<theta)continue;const o=ball(a,.0022,sesame,rr*Math.sin(a0),.073-.018*(rr/r)**2,rr*Math.cos(a0),.65,.35,1.25);o.rotation.y=a0;}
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
const PR=.100, PI=Math.PI;
function wedge(parent,r,thick,material,y,half=PI/4){
 const shape=new T.Shape();shape.moveTo(0,0);for(let i=0;i<=16;i++){const a=-half+i*2*half/16;shape.lineTo(Math.sin(a)*r,Math.cos(a)*r);}shape.closePath();
 const geo=new T.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:false,curveSegments:12});geo.rotateX(-PI/2);
 // dough round tip points -z. Rotate so front tip points toward actor's mouth when held.
 return mesh(parent,geo,material,0,y,0);
}
export function pizzaSlice(parent,slot=0){
 const g=group(parent);
 wedge(g,PR,.010,toast,0);wedge(g,PR*.95,.007,cheese,.010);
 // a curved thick baked crust, fixed geometry
 const curve=new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>{const a=-PI/4+i*PI/24;return new T.Vector3(PR*Math.sin(a),.013,-PR*Math.cos(a));}));
 mesh(g,new T.TubeGeometry(curve,16,.008,8,false),gold);
 for(const [x,z] of [[-.023,-.057],[.024,-.056],[0,-.032]])cyl(g,.011,.011,.003,red,.019,x,z);
 for(const [x,z] of [[.014,-.073],[-.011,-.078]])ball(g,.006,green,x,.020,z,1,.24,.7);
 return g;
}
export function pizzaBox(parent){
 const g=group(parent),lid=group(g);
 box(g,.246,.008,.246,paper,0,.004,0);
 for(const x of [-1,1])box(g,.008,.026,.246,edge,x*.119,.018,0);
 box(g,.23,.026,.008,edge,0,.018,.119);box(g,.23,.026,.008,edge,0,.018,-.119);
 lid.position.set(0,.031,-.123);
 box(lid,.246,.006,.246,paper,0,0,.123);box(lid,.238,.014,.006,edge,0,-.004,.243);
 const patch=mesh(lid,new T.CircleGeometry(.058,24),soda,0,.0035,.123);patch.rotation.x=-PI/2;
 const top=mesh(lid,new T.CircleGeometry(.047,24),cream,0,.004,.123);top.rotation.x=-PI/2;
 return {g,lid};
}
export function cheeseStrings(parent){
 // 可見的三根微彎牽絲；僅起司可拉長。食物、人物、手腳尺寸不變。
 const g=group(parent),strands=[],mat=new T.MeshStandardMaterial({color:'#ffd77b',roughness:.62}),Y=new T.Vector3(0,1,0);
 for(let i=0;i<3;i++){const row=[];for(let j=0;j<6;j++){const m=mesh(g,new T.CylinderGeometry(.0017,.0017,1,6),mat);row.push(m);}strands.push(row);}
 return {g,update(from,to,w){g.visible=w>.02;for(let i=0;i<3;i++){const at=u=>{const x=from.clone().lerp(to,u);x.x+=(i-1)*.008+Math.sin(u*PI)*(.008*(i-1));x.y-=.018*Math.sin(PI*u);return x;};for(let j=0;j<6;j++){const a=at(j/6),b=at((j+1)/6),d=b.clone().sub(a),m=strands[i][j];m.position.copy(a).lerp(b,.5);m.scale.y=d.length();m.quaternion.setFromUnitVectors(Y,d.normalize());}}}};
}
