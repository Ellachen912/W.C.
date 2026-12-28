/* 珍珠奶茶與火鍋道具：世界單位；道具靠實際手掌定位，餐具的長度固定。 */
import * as THREE from 'three';
const {PI,sin,cos}=Math;
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const group=(p)=>{const g=new THREE.Group();p.add(g);return g;};
const M=(c,roughness=.65,extra={})=>new THREE.MeshStandardMaterial({color:c,roughness,...extra});
const put=(p,geo,mat,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geo,mat);o.position.set(x,y,z);p.add(o);return o;};
const cyl=(p,rt,rb,h,m,x=0,y=0,z=0,n=20)=>put(p,new THREE.CylinderGeometry(rt,rb,h,n),m,x,y,z);
const oval=(p,m,x,y,z,rx,ry,rz)=>{const o=put(p,new THREE.SphereGeometry(1,12,8),m,x,y,z);o.scale.set(rx,ry,rz);return o;};
const ring=(p,r,w,m,y)=>{const o=put(p,new THREE.TorusGeometry(r,w,6,24),m,0,y);o.rotation.x=PI/2;return o;};
const lathe=(p,pts,material)=>put(p,new THREE.LatheGeometry(pts.map(([r,y])=>new THREE.Vector2(r,y)),28),material);
const pearl=M('#3b211b',.32), lid=M('#f7ead5',.43), cream=M('#f8eee0'), red=M('#a95046'), metal=M('#c6a277',.33,{metalness:.35}), wood=M('#b57c48');
export function tea(p,k){
  const g=group(p), liquid=group(g), h=.092,r=.037;
  // 杯壁、杯底、封膜各分開；透明杯壁不寫深度，奶茶原本的深度保持。
  lathe(g,[[.026,0],[.027,.003],[r,h],[r+.001,h+.002]],M('#fff5df',.17,{transparent:true,opacity:.34,depthWrite:false,side:THREE.FrontSide}));
  cyl(g,.027,.025,.003,lid,0,.0015);
  const fill=lathe(liquid,[[0,0],[.024,0],[.033,.079],[0,.079]],M(k==='m'?'#efb780':'#d99a60',.44,{transparent:true,opacity:.82,depthWrite:false}));
  fill.position.y=.004;
  const pearls=Array.from({length:10},(_,i)=>{const a=i*2.4,r=.0165+(i%2)*.0035;return oval(g,pearl,r*cos(a),.009+(i%3)*.009,r*sin(a),.006,.006,.006);});
  // 黑糖掛壁不與杯壁共面；全杯喝光時同時收掉。
  const syrup=group(liquid);
  if(k==='m')for(let i=0;i<5;i++){const a=i*2*PI/5,pts=Array.from({length:5},(_,j)=>V(cos(a+j*.13)*(.024+j*.0016),.009+j*.012,sin(a+j*.13)*(.024+j*.0016)));put(syrup,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),8,.0026,5,false),M('#9b572d',.37));}
  cyl(g,r+.002,r+.002,.004,lid,0,h+.002);
  const straw=group(g);
  cyl(straw,.0064,.0064,.148,M(k==='m'?'#b77f4b':'#d998aa',.45),0,.074);
  cyl(straw,.0042,.0042,.001,M('#5b4239'),0,.149);
  straw.position.set(.012,.035,0);straw.visible=false;
  return {g,straw,level(f){f=Math.max(0,Math.min(1,f));liquid.visible=f>.004;liquid.scale.y=Math.max(.001,f);pearls.forEach((o,i)=>{o.visible=i<Math.ceil(f*pearls.length);});}};
}
export function rabbit(p){
  const g=group(p), pale=M('#f8e6cf',.59), blush=M('#e8aca0',.7);
  oval(g,pale,0,.018,0,.022,.018,.019);
  for(const s of [-1,1]){
    const ear=oval(g,pale,s*.010,.039,-.002,.007,.015,.007);ear.rotation.z=-s*.17;
    const inner=oval(g,blush,s*.010,.041,.0048,.0033,.009,.0015);inner.rotation.z=-s*.17;
    oval(g,pearl,s*.008,.022,.0168,.0021,.0021,.0018);
    oval(g,blush,s*.014,.017,.015,.004,.0026,.0014);
  }
  oval(g,blush,0,.016,.019,.0025,.0017,.001);
  return g;
}
// 薄切肉是有弧度的薄片，不是紅色方塊。多條連續不規則油花，正反均可見。
export function meat(p){
  const g=group(p), positions=[], colors=[],idx=[],raw=[],cooked=[];
  const rows=23, cols=15, C=new THREE.Color(), W=.075,L=.087;
  for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
    const u=i/rows,v=j/cols, angle=(u-.20)*PI*1.55, w=W*(.82+.13*sin(u*12)+.05*cos(u*21));
    positions.push((v-.5)*w,.019+.019*sin(angle)+.002*sin(v*16+u*9),.028*cos(angle)+.023*(u-.5));
    const s=v+.041*sin(u*11+v*2)+.022*cos(u*29+v*6), fat=Math.abs(s-.16)<.04||Math.abs(s-.44)<.024+.012*sin(u*18)||Math.abs(s-.79)<.035||v<.065;
    C.set(fat?'#f9d7bf':(sin(u*36+j*.8)>.1?'#be4955':'#e38388'));raw.push(C.r,C.g,C.b);
    C.set(fat?'#ead3b9':(sin(u*36+j*.8)>.1?'#895c4e':'#b78270'));cooked.push(C.r,C.g,C.b);colors.push(...raw.slice(-3));
  }
  for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){const a=i*(cols+1)+j,b=a+cols+1;idx.push(a,b,a+1,a+1,b,b+1);}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setIndex(idx);geo.computeVertexNormals();
  put(g,geo,M('#ffffff',.6,{vertexColors:true,side:THREE.DoubleSide}));
  return {g,cook(f){const a=geo.attributes.color;for(let i=0;i<a.array.length;i++)a.array[i]=raw[i]+(cooked[i]-raw[i])*f;a.needsUpdate=true;}};
}
export function vegetable(p){
  const g=group(p);for(let i=0;i<4;i++){const l=oval(g,M(i%2?'#7ca054':'#9abc6b'),(i-1.5)*.009,.018,0,.011,.022,.004);l.rotation.z=(i-1.5)*.25;}oval(g,M('#dce9a7'),0,.008,0,.007,.016,.005);return g;
}
export function plate(p,r=.049){
  const g=group(p);lathe(g,[[0,0],[r*.68,0],[r,.009],[r,.013],[r*.8,.009],[0,.006]],cream);return g;
}
export function bowl(p){
  const g=group(p),r=.042;lathe(g,[[0,0],[.022,0],[.025,.004],[.039,.022],[r,.035],[r-.002,.035],[.034,.020],[.020,.005],[0,.005]],M('#f4e8d5',.32,{side:THREE.DoubleSide}));
  const soup=cyl(g,.034,.034,.002,M('#e5ba78',.42),0,.026);return {g,soup};
}
// 餐具統一固定總長；原點放在手掌，+Z 為食物／勺口方向，無縮放。
export const UTENSIL_LENGTH={chop:.091,ladle:.108,spoon:.065};
export function tool(p,type){
  const g=group(p),L=UTENSIL_LENGTH[type],tip=group(g);tip.position.z=L;
  if(type==='chop'){
    for(const s of [-1,1]){const a=cyl(g,.0026,.0014,L,wood,s*.006,0,L/2,7);a.rotation.x=-PI/2;a.rotation.y=s*.035;}
  }else{
    const handle=cyl(g,.0038,.003,L-.016,type==='ladle'?wood:metal,0,0,(L-.016)/2,9);handle.rotation.x=PI/2;
    const scoop=lathe(tip,[[0,-.008],[.011,-.006],[.018,.001],[.019,.005],[.017,.005],[.009,-.003],[0,-.005]],metal);scoop.scale.set(type==='ladle'?1:.67,1,type==='ladle'?1:.8);
  }return {g,tip,L};
}
export function pot(p){
  const g=group(p),r=.103,h=.055;
  cyl(g,.083,.086,.016,M('#594c45'),0,.008);
  lathe(g,[[0,.017],[.079,.017],[r,.038],[r,h],[r-.004,h],[.098,.042],[.074,.022],[0,.022]],metal);
  ring(g,r,.003,metal,h);
  for(const s of [-1,1]){const o=put(g,new THREE.TorusGeometry(.016,.0033,6,12),metal,s*(r+.010),.046);o.rotation.x=PI/2;}
  const broth=[red,M('#e9c887',.48)];
  for(let i=0;i<2;i++){const mesh=put(g,new THREE.CircleGeometry(r-.005,28,i*PI,PI),broth[i]);mesh.rotation.x=-PI/2;mesh.position.y=.048;}
  // S 型分隔：雙湯面在圓盤上各自填滿，隔板沿 S 線。
  const curve=new THREE.CatmullRomCurve3([V(-.098,.051,0),V(-.047,.051,-.024),V(0,.051,0),V(.047,.051,.024),V(.098,.051,0)]);
  // 用形狀替代半圓，使隔板與湯面一致。
  g.children.filter(o=>o.geometry?.type==='CircleGeometry').forEach(o=>{o.visible=false;});
  for(let i=0;i<2;i++){const s=new THREE.Shape(),pts=curve.getPoints(22);if(i)pts.reverse();s.moveTo(pts[0].x,-pts[0].z);pts.slice(1).forEach(v=>s.lineTo(v.x,-v.z));const start=i?PI:0;for(let j=1;j<=28;j++){const a=start+j*PI/28;s.lineTo((r-.005)*cos(a),(r-.005)*sin(a));}s.closePath();const o=put(g,new THREE.ShapeGeometry(s),broth[i],0,.048);o.rotation.x=-PI/2;}
  put(g,new THREE.TubeGeometry(curve,24,.003,6,false),metal);
  const bubbles=Array.from({length:10},(_,i)=>oval(g,M(i%2?'#fff2ca':'#dc8e65',.2),.056*cos(i*2.4),.050,.056*sin(i*2.4),.004,.003,.004));
  const map=(()=>{const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),q=g.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'rgba(255,255,255,0.8)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,32,32);return new THREE.CanvasTexture(c);})();
  const steam=Array.from({length:5},(_,i)=>{const o=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,opacity:0,depthWrite:false}));o.raycast=()=>{};g.add(o);return o;});
  return {g,heat(t,w){bubbles.forEach((o,i)=>{const u=(t*.8+i*.31)%1;o.visible=w>.02&&u<.8;o.scale.set(.003+u*.003,.002+u*.001,.003+u*.003);});steam.forEach((o,i)=>{const u=(t*.46+i/5)%1;o.position.set(.045*cos(i*1.8)+u*.02,.07+u*.15,.035*sin(i*1.8));o.scale.set(.035+u*.06,.049+u*.08,1);o.material.opacity=w*.31*sin(PI*u);});},dispose(){map.dispose();steam.forEach(o=>o.material.dispose());}};
}
