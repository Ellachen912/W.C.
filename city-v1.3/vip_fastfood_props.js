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
const PR=.100, PI=Math.PI;
function wedge(parent,r,thick,material,y,half=PI/4){
 const shape=new T.Shape();shape.moveTo(0,0);for(let i=0;i<=16;i++){const a=-half+i*2*half/16;shape.lineTo(Math.sin(a)*r,Math.cos(a)*r);}shape.closePath();
 const geo=new T.ExtrudeGeometry(shape,{depth:thick,bevelEnabled:false,curveSegments:12});geo.rotateX(-PI/2);
 // dough round tip points -z. Rotate so front tip points toward actor's mouth when held.
 return mesh(parent,geo,material,0,y,0);
}
export function pizzaSlice(parent,slot=0){
 const g=group(parent);g.scale.setScalar(.75);
 wedge(g,PR,.010,toast,0);wedge(g,PR*.95,.007,cheese,.010);
 // a curved thick baked crust, fixed geometry
 const curve=new T.CatmullRomCurve3(Array.from({length:13},(_,i)=>{const a=-PI/4+i*PI/24;return new T.Vector3(PR*Math.sin(a),.013,-PR*Math.cos(a));}));
 mesh(g,new T.TubeGeometry(curve,16,.008,8,false),gold);
 for(const [x,z] of [[-.023,-.057],[.024,-.056],[0,-.032]])cyl(g,.011,.011,.003,red,.019,x,z);
 for(const [x,z] of [[.014,-.073],[-.011,-.078]])ball(g,.006,green,x,.020,z,1,.24,.7);
 return g;
}
export function pizzaBox(parent){
 const g=group(parent),lid=group(g);g.scale.setScalar(.75);
 box(g,.246,.008,.246,paper,0,.004,0);
 for(const x of [-1,1])box(g,.008,.026,.246,edge,x*.119,.018,0);
 box(g,.23,.026,.008,edge,0,.018,.119);box(g,.23,.026,.008,edge,0,.018,-.119);
 lid.position.set(0,.035,-.123);
 box(lid,.246,.006,.246,paper,0,0,.123);box(lid,.238,.014,.006,edge,0,-.004,.248);
 const patch=mesh(lid,new T.RingGeometry(.047,.058,32),soda,0,.0035,.123);patch.rotation.x=-PI/2;
 const top=mesh(lid,new T.CircleGeometry(.047,24),cream,0,.0035,.123);top.rotation.x=-PI/2;
 return {g,lid};
}
export function cheeseStrings(parent){
 // 真正的熔起司：寬的黏稠薄片被拉成不等粗的帶狀網，分支漸細、先後拉斷。
 const g=group(parent),N=20,R=8,mat=new T.MeshStandardMaterial({color:'#ffd88c',roughness:.31,metalness:0,side:T.DoubleSide}),ribbons=[];
 for(let i=0;i<3;i++){const geo=new T.BufferGeometry(),p=new Float32Array((N+1)*R*3),idx=[];
  for(let j=0;j<N;j++)for(let k=0;k<R;k++){const a=j*R+k,b=j*R+(k+1)%R,c=a+R,d=b+R;idx.push(a,b,c,b,d,c);}
  geo.setAttribute('position',new T.BufferAttribute(p,3).setUsage(T.DynamicDrawUsage));geo.setIndex(idx);const m=mesh(g,geo,mat);m.frustumCulled=false;ribbons.push(m);
 }
 return {g,update(from,to,w){g.visible=w>.02;
  const delta=to.clone().sub(from),len=delta.length();if(len<.002){g.visible=false;return;}const axis=delta.clone().normalize(),side=new T.Vector3().crossVectors(axis,new T.Vector3(0,1,0));if(side.lengthSq()<.01)side.set(1,0,0);side.normalize();const normal=new T.Vector3().crossVectors(side,axis).normalize();
  for(let i=0;i<3;i++){const m=ribbons[i],a=m.geometry.attributes.position,breakAt=[.03,.35,.56][i],fade=Math.min(1,Math.max(0,(w-breakAt)*4));m.visible=fade>.015;if(!m.visible)continue;
   for(let j=0;j<=N;j++){const u=j/N,bulge=Math.sin(Math.PI*u),spread=[0,-.015,.019][i],sag=[.004,.017,.009][i],center=from.clone().lerp(to,u).addScaledVector(side,spread*(.15+.85*u)+Math.sin(u*5.2+i)*bulge*.002).add(new T.Vector3(0,-sag*bulge,0));
    const base=[.020,.0065,.0048][i],web=(.46+1.15*Math.pow(u,3)+.38*Math.pow(1-u,5)),neck=1/(1+len*3.0),width=base*web*neck*(.78+.22*Math.cos(u*7+i))*fade,thick=Math.max(.0008,width*.27);
    for(let k=0;k<R;k++){const th=2*Math.PI*k/R,p=center.clone().addScaledVector(side,width*Math.cos(th)).addScaledVector(normal,thick*Math.sin(th));a.setXYZ(j*R+k,p.x,p.y,p.z);}
   }a.needsUpdate=true;m.geometry.computeVertexNormals();
  }
 }};
}
