/* Winston City 9 菜園、10 牧場（原名養雞場），各 2 級。家長 2026-11-11 17:46：用 Quaternius 的 Farm Buildings、Ultimate Food、Farm Animals 和 Kenney Fantasy Town 模型。
   菜園 Lv1 紅色小穀倉工具屋、三排菜（高麗菜、紅蘿蔔、番茄和紅椒）、稻草人、水井、蔬菜推車、木柵欄、很多樹
   → Lv2 再兩排菜（南瓜和茄子、青椒和紅椒）、稻田和白鷺鷥、金黃小麥田和荷蘭風車（把小麥磨成麵粉，葉片會轉）。（18:56 拿掉竹棚瓜架）
   牧場（18:38 定稿）Lv1 紅色穀倉、網子雞舍（架高小屋＋斜坡＋產蛋箱＋鐵絲網運動場）、雞蛋攤、圓形豬圈、抽水風車（會轉）
   → Lv2 穀倉換成大牛舍、圓筒穀倉、圓形牛欄（乳牛、乾草架、水槽）、圓捆乾草、牛奶桶。
   11-28 07:59 家長：菜園加一圈木柵（不要貼著六角格邊緣、入口大一點，不要像關起來）。 */
import {plantGarden,cartCrop,GARDEN_BACK} from './garden_crop.js?v=wheat4';
import * as THREE from 'three';
import { instanceWheat } from './exact-batches.js';
import { prepareZooAnimal } from '../zoo-test/motion.js?v=farm2';
import { animals, ROOT, setRoot, add, rbox, cyl, sphere, mat, tree, bush, prism, canvasTex, textPlate, anims, butterfly } from './lib.js';
import { GARDEN, FARM, scarecrow, chicken, beam, awning } from './stage1.js?v=matte1';
import { rotors } from './s1_power_all.js?v=1222g';
import { kit, FARMB, FOOD, ANIMAL, pendingLen, pendingFrom } from './s1_kit.js';
const FT=n=>`models/ft/${n}.glb`;
// ---------- 共用 ----------
const cropSize={Lettuce_Whole:.125,Carrot:.174,Eggplant:.143,Pepper_Green:.097}
function vegetable(n,x,z,y,rot){
 return kit(FOOD(n),x,z,{h:cropSize[n],y0:y,rot})
}
function bed(x,z,w,[n]){
 rbox(w,.16,.5,GARDEN.soil,x,0,z,.06)
 const count=Math.round(w/(n==='Carrot'?.208:.29))
 for(let i=0;i<count;i++)for(const sign of [-1,1]){
  const xx=x-w/2+(i+.5+sign*.1)*w/count
  vegetable(n,xx,z+sign*.098,n==='Carrot'?.064:.149,i*1.3)
 }
}
/* ---------- 紅色倉庫（12-31 家長同意）：正面開大門、兩片往左右滑開的門，裡面有木地板和牆，推車推得進去 ----------
   座標用倉庫模型自己的單位（寬 6.08）。cutBox：把模型在方框裡的三角形切掉，方框外的照原樣留著 */
function cutBox(geo,B){
 const names=Object.keys(geo.attributes),size=names.map(n=>geo.attributes[n].itemSize),src=geo.index?geo.toNonIndexed():geo,A=names.map(n=>src.attributes[n]),out=names.map(()=>[]),groups=[]
 const planes=[[0,B.x[0],-1],[0,B.x[1],1],[1,B.y[0],-1],[1,B.y[1],1],[2,B.z[0],-1],[2,B.z[1],1]]   // 每個面外側留下
 const P=names.indexOf('position'),lerp=(p,q,u)=>p.map((a,i)=>a.map((v,k)=>v+(q[i][k]-v)*u))
 const emit=poly=>{for(let i=2;i<poly.length;i++)for(const v of [poly[0],poly[i-1],poly[i]])v.forEach((a,n)=>out[n].push(...a))}
 for(const g of src.groups.length?src.groups:[{start:0,count:A[P].count,materialIndex:0}]){
  const s0=out[P].length/3
  for(let t=g.start;t<g.start+g.count;t+=3){
   let poly=[0,1,2].map(q=>A.map((a,n)=>Array.from({length:size[n]},(_,k)=>a.array[(t+q)*size[n]+k])))
   for(const [ax,v,sg] of planes){ if(poly.length<3) break
    const d=poly.map(p=>sg*(p[P][ax]-v)),oo=[],ii=[]
    for(let i=0;i<poly.length;i++){const n=(i+1)%poly.length;(d[i]>0?oo:ii).push(poly[i]);if(d[i]>0!==d[n]>0){const c=lerp(poly[i],poly[n],d[i]/(d[i]-d[n]));oo.push(c);ii.push(c)}}
    if(oo.length>2) emit(oo); poly=ii }
  }
  groups.push([s0,out[P].length/3-s0,g.materialIndex])
 }
 const r=new THREE.BufferGeometry();names.forEach((n,i)=>r.setAttribute(n,new THREE.Float32BufferAttribute(out[i],size[i])));if(src.groups.length)groups.forEach(g=>r.addGroup(...g));return r
}
const BARN={x:-1.65,z:-1.6,w:1.45,k:1.45/6.08,cx:-.05,cz:.025};
function barn(){
 const D=new THREE.Group(),{k}=BARN,red='#a5392f',red2='#8f2f27',white='#f3efe8',iron='#4b4541';D.name='倉庫門';D.userData.moving=true
 D.scale.setScalar(k);D.position.set(BARN.x-BARN.cx*k,0,BARN.z-BARN.cz*k);ROOT.add(D)
 const box=(p,c,x,y,z,w,h,d,rz=0)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(c));m.position.set(x,y,z);m.rotation.z=rz;m.castShadow=m.receiveShadow=true;p.add(m);return m}
 const leaf=[-1,1].map(s=>{const g=new THREE.Group();D.add(g);const W=1.24,H=2.14,y=H/2+.06
  for(let i=0;i<4;i++)box(g,i%2?red2:red,(i-1.5)*W/4,y,0,W/4-.015,H,.07)
  for(const q of [-1,1]){box(g,white,q*(W/2-.07),y,.05,.14,H,.06);box(g,white,0,y+q*(H/2-.07),.05,W-.1,.14,.06);box(g,white,0,y,.045,.12,Math.hypot(W-.2,H-.2),.05,q*Math.atan2(W-.2,H-.2))}
  box(g,iron,-s*(W/2-.07),y-.1,.105,.05,.30,.05)
  for(const q of [-1,1]){box(g,iron,q*.36,H+.13,.02,.07,.26,.04);const w=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.05,14),mat(iron));w.rotation.x=Math.PI/2;w.position.set(q*.36,H+.27,.02);g.add(w)}
  return g})
 /* u：0 關、1 全開（往左右滑） */
 const open=u=>leaf.forEach((g,i)=>g.position.set((i?1:-1)*(.62+1.27*u),0,2.90));open(0);D.userData.open=open
 kit(FARMB('SmallBarn'),BARN.x,BARN.z,{w:BARN.w,then:o=>{
  const meshes=[];o.traverse(m=>{if(m.isMesh)meshes.push(m)})
  for(const m of meshes){ if(/Door/.test(m.name)){m.removeFromParent();continue} m.geometry=cutBox(m.geometry,{x:[-1.36,1.36],y:[-1,2.24],z:[2.2,3.3]}) }
  for(const s of [-1,1])box(o,white,s*1.32,1.12,2.70,.24,2.24,.24); box(o,white,0,2.34,2.70,2.88,.22,.24); box(o,iron,0,2.52-.02,2.92,5.0,.06,.05)
  /* 裡面：木地板、三面木板牆、天花板（都只做看得到的那一面） */
  const wall=(w,h,x,y,z,ry,rx=0)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat('#a9774c'));m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');m.receiveShadow=true;o.add(m)}
  wall(4.7,2.3,0,1.35,-2.28,0); wall(4.7,2.3,-2.30,1.35,0,Math.PI/2); wall(4.7,2.3,2.30,1.35,0,-Math.PI/2); wall(4.7,4.9,0,2.40,.1,0,Math.PI/2)
  for(let i=0;i<8;i++)box(o,i%2?'#c4976a':'#d1a678',(i-3.5)*.575,.27,.18,.565,.06,4.9)
  for(let i=1;i<8;i++)box(o,'#8a5d3a',(i-4)*.575,1.35,-2.26,.035,2.3,.03)
 }})
}
/* ---------- 菜園推車（12-31 家長）：原本的菜清空，放三個開口的空麻布袋；小 15%，對準倉庫大門 ---------- */
export const CART={k:.85};
const burlap=canvasTex((g,s)=>{g.fillStyle='#d3b07c';g.fillRect(0,0,s,s);for(let i=0;i<32;i++)for(let k=0;k<32;k++){g.fillStyle=(i+k)%2?'rgba(120,84,44,.26)':'rgba(255,238,205,.30)';g.fillRect(i*s/32,k*s/32,s/32-1,s/32-1)}},256);burlap.wrapS=burlap.wrapT=THREE.RepeatWrapping;burlap.repeat.set(3,1);
const sackMat=new THREE.MeshStandardMaterial({map:burlap,roughness:1,side:THREE.DoubleSide});sackMat.userData={keep:true,noNightGlow:true};
function sack(p,x,y,z,j){   // 麻布袋：軟軟的、有直的皺褶，袋口打開、一圈不整齊地往外翻
 const g=new THREE.Group();g.position.set(x,y,z);p.add(g)
 const L=(pts,m)=>{const geo=new THREE.LatheGeometry(pts.map(q=>new THREE.Vector2(...q)),40),q=geo.attributes.position
  for(let i=0;i<q.count;i++){const X=q.getX(i),Y=q.getY(i),Z=q.getZ(i),t=Math.atan2(Z,X),h=Math.min(1,Y/.125),n=1+.050*Math.sin(2*t+j)*(1-h*.4)+.045*h*Math.sin(9*t+j*2)+.020*Math.sin(5*t+Y*60+j);q.setXYZ(i,X*n,Y+h*h*(.010*Math.sin(2*t+j*1.7)+.004*Math.sin(7*t)),Z*n)}
  geo.computeVertexNormals();const o=new THREE.Mesh(geo,m);o.castShadow=o.receiveShadow=true;g.add(o)}
 L([[.001,.001],[.050,.001],[.067,.010],[.074,.030],[.072,.055],[.066,.082],[.063,.108],[.066,.124],[.072,.127],[.077,.118],[.078,.104],[.075,.094]],sackMat)
 L([[.063,.122],[.059,.095],[.062,.055],[.050,.032],[.001,.028]],mat('#8a683f',{side:THREE.DoubleSide,userData:{keep:true,noNightGlow:true}}))
 g.rotation.y=j*1.3;return g
}
/* 推車上五個袋子（12-31 家長畫圖）：左邊兩個原本就裝滿，右邊三個空的給小朋友裝。
   userData：sacks 五個袋子、slots 右邊三個、fill(第幾格, 種類) 放進東西（回傳每一個，都先藏著）、wheels 兩個輪子、cart 車身 */
function cart(x,z){
 const G=new THREE.Group(),U=G.userData,FLOOR=.197,Y0=.042;G.name='菜園推車';U.moving=true;G.position.set(x,Y0,z);ROOT.add(G)
 U.home=[x,Y0,z];U.wheels=[]
 U.cart=kit(FT('cart'),0,0,{d:.94*CART.k,rot:Math.PI,parent:G,then:o=>splitWheels(o,G)})   // 把手朝外（+z），往倉庫推
 U.sacks=[[-.082,-.235],[-.082,.005],[.082,.055],[.082,-.115],[.082,-.285]].map(([dx,dz],k)=>{const g=new THREE.Group();g.position.set(dx,FLOOR,dz);G.add(g);const b=sack(g,0,0,0,k);b.scale.set(.96,.74,.96);const c=new THREE.Group();g.add(c);return {g,bag:b,crops:c}})
 U.slots=U.sacks.slice(2)
 U.crop=(c,kind)=>{ const P=(list,f)=>list.map((p,k)=>{const o=new THREE.Group();o.position.set(...p);c.add(o);f(o,k);return o})
  if(kind==='flour') return P([[0,.046,0]],o=>o.add(flourSack()))
  if(kind==='pumpkin') return P([[0,.098,0],[.006,.176,.004]],(o,k)=>{cartCrop(o,'Pumpkin',0,0,-.0362);o.rotation.y=k*1.1})
  if(kind==='pumpkin1') return P([[0,.104,0]],o=>cartCrop(o,'Pumpkin',0,0,-.0362))
  if(kind==='carrot') return P([[-.022,.148,.012],[.024,.142,-.010]],(o,k)=>carrot(o,0,-.010,0,k+1))
  if(kind==='carrot3') return P([[-.030,.146,.014],[.030,.150,.012],[0,.140,-.026]],(o,k)=>carrot(o,0,-.010,0,k))
  if(kind==='tomato') return P([[-.030,.078,.018],[.030,.080,.016],[0,.092,-.026]],o=>cartCrop(o,'Tomato',0,0,-.0249))
  return P([[-.028,.112,.016],[.028,.116,.014],[0,.120,-.028]],(o,k)=>{kit(FOOD('Eggplant'),0,0,{h:cropSize.Eggplant,y0:-cropSize.Eggplant/2,rot:k*1.4,parent:o});o.rotation.set([.16,.16,-.24][k],0,[.22,-.22,0][k])}) }
 U.fill=(n,kind)=>{const c=U.slots[n].crops;U.clear(n);const L=U.crop(c,kind);L.forEach(o=>o.visible=false);return L}
 U.clear=n=>{const c=U.slots[n].crops;while(c.children.length)c.remove(c.children[0])}
 /* 左邊兩個原本就滿：一袋麥粒（12-31 13:02 家長：不要南瓜）、一袋番茄 */
 grain(U.sacks[0].crops); { const c=U.sacks[1].crops; for(let k=0;k<9;k++){const a=k*2.4,r=k<6?.044:.020;cartCrop(c,'Tomato',Math.cos(a)*r,Math.sin(a)*r,k<6?.062:.094)} }
}
/* 一袋麵粉：米白色布袋、束口打結（原點在袋子中間） */
export function flourSack(){
 const g=new THREE.Group(),cloth=mat('#f3ead6',{roughness:1,userData:{keep:true,noNightGlow:true}}),tie=mat('#b9874f',{userData:{keep:true,noNightGlow:true}})
 const b=new THREE.Mesh(new THREE.LatheGeometry([[.001,-.045],[.043,-.044],[.056,-.026],[.056,.006],[.045,.028],[.019,.040],[.016,.046],[.030,.062],[.001,.056]].map(q=>new THREE.Vector2(...q)),22),cloth)
 const t=new THREE.Mesh(new THREE.TorusGeometry(.019,.005,6,18),tie);t.rotation.x=Math.PI/2;t.position.y=.042
 const m=new THREE.Mesh(new THREE.SphereGeometry(.016,10,8),mat('#e0a93e',{userData:{keep:true,noNightGlow:true}}));m.scale.set(.7,1.2,.3);m.position.set(0,-.008,.055)
 for(const o of [b,t,m]){o.castShadow=true;g.add(o)}
 return g
}
/* 滿滿一袋麥粒：圓圓的一堆，上面看得到一粒一粒 */
function grain(c){ const H=r=>.088+.034*Math.cos(Math.min(1,r/.060)*Math.PI/2),pts=[];for(let i=0;i<=8;i++){const r=.062*i/8;pts.push(new THREE.Vector2(Math.max(.0005,r),H(r)))}
 const heap=new THREE.Mesh(new THREE.LatheGeometry(pts.reverse(),24),mat('#d9a441',{roughness:.95,userData:{keep:true,noNightGlow:true}}));heap.castShadow=heap.receiveShadow=true;c.add(heap)
 const N=150,geo=new THREE.SphereGeometry(1,7,5),m=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.8}),N),o=new THREE.Object3D(),col=new THREE.Color(),tone=['#f0c566','#e2ad48','#cf9334','#f6d684'];m.material.userData={keep:true,noNightGlow:true}
 for(let i=0;i<N;i++){const r=.060*Math.sqrt((i+.5)/N),a=i*2.39996;o.position.set(Math.cos(a)*r,H(r)+.002,Math.sin(a)*r);o.rotation.set(Math.sin(i*3.1)*.5,i*1.7,Math.cos(i*2.3)*.5);o.scale.set(.0088,.0042,.0044);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,col.set(tone[i%4]))}
 m.castShadow=true;c.add(m)
}
/* 推車模型的兩個輪子拆出來，推的時候才會轉 */
function splitWheels(o,G){ const L=[];o.traverse(m=>{if(m.isMesh)L.push(m)})
 G.updateMatrixWorld(true);const inv=G.matrixWorld.clone().invert(),v=new THREE.Vector3()
 for(const m of L){ const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry,a=g.attributes.position,M=inv.clone().multiply(m.matrixWorld),n=a.count,key=new Map(),par=[],id=[]
  const fd=q=>{while(par[q]!==q)q=par[q]=par[par[q]];return q},pt=[]
  for(let i=0;i<n;i++){v.fromBufferAttribute(a,i).applyMatrix4(M);pt.push([v.x,v.y,v.z]);const k=pt[i].map(q=>q.toFixed(4)).join();if(!key.has(k)){key.set(k,par.length);par.push(par.length)}id.push(key.get(k))}
  for(let i=0;i<n;i+=3){par[fd(id[i+1])]=fd(id[i]);par[fd(id[i+2])]=fd(id[i])}
  const B={};for(let i=0;i<n;i++){const b=B[fd(id[i])]??={x0:9,x1:-9,y0:9,y1:-9,z0:9,z1:-9};const [X,Y,Z]=pt[i];b.x0=Math.min(b.x0,X);b.x1=Math.max(b.x1,X);b.y0=Math.min(b.y0,Y);b.y1=Math.max(b.y1,Y);b.z0=Math.min(b.z0,Z);b.z1=Math.max(b.z1,Z)}
  const rim=s=>Object.values(B).filter(b=>s*(b.x0+b.x1)/2>.14&&b.y0<.03&&b.y1-b.y0>.12&&b.x1-b.x0<.12)[0]
  const W=[-1,1].map(rim); if(!W[0]||!W[1]) return
  const owner=b=>W.findIndex((w,i)=>(i?1:-1)*(b.x0+b.x1)/2>.13&&b.x1-b.x0<.14&&b.y0>=w.y0-.002&&b.y1<=w.y1+.002&&b.z0>=w.z0-.002&&b.z1<=w.z1+.002)
  const pick=t=>{const ids=[];for(let i=0;i<n;i+=3)if(owner(B[fd(id[i])])===t)ids.push(i,i+1,i+2);const r=new THREE.BufferGeometry();for(const k in g.attributes){const A=g.attributes[k];const q=new A.array.constructor(ids.length*A.itemSize);ids.forEach((s,i)=>{for(let c=0;c<A.itemSize;c++)q[i*A.itemSize+c]=A.array[s*A.itemSize+c]});r.setAttribute(k,new THREE.BufferAttribute(q,A.itemSize,A.normalized))}return r}
  const body=pick(-1)
  W.forEach((w,i)=>{const geo=pick(i).applyMatrix4(M),p=new THREE.Group();p.position.set((w.x0+w.x1)/2,(w.y0+w.y1)/2,(w.z0+w.z1)/2);geo.translate(-p.position.x,-p.position.y,-p.position.z);const q=new THREE.Mesh(geo,m.material);q.castShadow=q.receiveShadow=true;p.add(q);G.add(p);G.userData.wheels.push(p);p.userData.r=(w.y1-w.y0)/2})
  m.geometry=body }
}
/* 12-31：Lv2 的紅蘿蔔（照家長給的圖：胖胖的橘色根、茂密的葉子）。整排同一款；靠後面那一叢三根可以拔，兩人站在後面、面向鏡頭（vip_pumpkin.js、vip_pull.js） */
const LEAF=['#5aa33f','#7cbf50','#4a8f39'];
function carrot(o,x,y,z,j,full=true){
 const L=full?.145-.012*(j%2):.03,P=[[.001,.004],[.014,.003],[.022,-.006],[.0245,-.018]]
 if(full){for(let q=1;q<8;q++){const u=q/8,r=.0245*(1-.78*u**1.15);P.push([r,-.018-(L-.018)*u],[r*.955,-.021-(L-.018)*u])}P.push([.0022,-L-.004],[.0006,-L-.034])}   // 上面圓圓的、往下變細，淺淺一圈一圈，尾巴有細根
 const root=new THREE.Mesh(new THREE.LatheGeometry(P.map(([r,h])=>new THREE.Vector2(r,h)).reverse(),full?14:9),mat('#f5862b'));root.position.set(x,y,z);root.castShadow=true;o.add(root)
 for(let i=0;i<(full?9:7);i++){const a=i*2.4+j,t=.18+.42*(i%3)/2,h=.050+.014*(i%2),l=new THREE.Mesh(new THREE.IcosahedronGeometry(1,full?1:0),mat(LEAF[i%3]))
  l.scale.set(.0095,h,.0045);const d=new THREE.Vector3(Math.cos(a)*Math.sin(t),Math.cos(t),Math.sin(a)*Math.sin(t));l.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);l.position.set(x,y,z).addScaledVector(d,h*.9);l.castShadow=true;o.add(l)}
}
/* 12-31 12:12 家長：土裡每一根看起來都一樣，用力版拔起來才變三根（驚喜）。後排中間那根＝用力版；它左右兩根＝正常版，市長、Avery 各拔一根 */
function carrotRow(z,short){
 const G=new THREE.Group(),pick=new THREE.Group(),y=.176,cx=-.25,cz=z-.192;G.name='拔紅蘿蔔';G.userData.moving=true;G.add(pick);ROOT.add(G)
 rbox(short?2.05:2.6,.16,.5,GARDEN.soil,short?.475:.75,0,z,.06)
 const one=(p,x)=>{const o=new THREE.Group();p.add(o);carrot(o,x,y,cz,1);return o}
 for(let i=0;i<(short?10:13);i++){const x=-.45+i*.2;if(i>2)carrot(ROOT,x,y,cz,i,false);if(i<(short?9:12))carrot(ROOT,x+.1,.168,z+.098,i+1,false)}
 const each=[one(G,cx-.2),one(G,cx+.2)],single=one(pick,cx),D=[[-.045,0],[.045,0],[0,-.014]]
 const trio=D.map(([dx,dz],j)=>{const o=new THREE.Group();pick.add(o);carrot(o,cx+dx,y,cz+dz,j);return o})
 const swap=u=>{single.visible=u<=0;trio.forEach((o,j)=>{o.visible=u>0;o.position.set(-D[j][0]*(1-u),0,-D[j][1]*(1-u))})};swap(0)   // u 0＝一根；0～1 從一根散開成三根
 Object.assign(G.userData,{pick,swap,vine:new THREE.Group(),at:[cx,y+.010,cz],each,eachAt:[[cx-.2,y+.010,cz],[cx+.2,y+.010,cz]],reset(){swap(0);for(const o of [pick,...each]){o.visible=true;o.scale.setScalar(1);o.position.set(0,0,0);o.quaternion.identity()}}})
}
function eggplants(){
 for(let i=0;i<2;i++){
  const x=.91+i*.316,z=1.19
  beam([x,.15,z],[x,.566,z],.012,'#c49857',7)
  beam([x-.046,.15,z+.025],[x-.021,.489,z+.025],.008,'#558438',6)
  for(const h of [.26,.406]){
   const tie=add(new THREE.Mesh(new THREE.TorusGeometry(.031,.004,4,10),mat('#997142')))
   tie.position.set(x-.016,h,z+.013);tie.rotation.x=Math.PI/2
  }
  for(const sign of [-1,1]){
   const a=x+sign*.097,h=.38+sign*.038+.012*(i%2)
   beam([x-.024,h-.04,z+.024],[a,h,z+.053],.006,'#517737',6)
   vegetable('Eggplant',a,z+.053,h-cropSize.Eggplant+.006,.18*sign)
   for(const side of [-1,1]){
    const l=add(new THREE.Mesh(new THREE.IcosahedronGeometry(1,0),mat(side>0?'#659438':'#408245')))
    l.position.set(a-.022*sign,h+.01,z+.05+side*.044);l.scale.set(.045,.014,.073);l.rotation.z=-.26*sign;l.rotation.y=.64*sign*side
   }
  }
 }
 beam([.845,.522,1.19],[1.30,.522,1.19],.009,'#d6ad64',6)
 /* 12-31：走道這一側多掛三根，兩人站在走道、面向鏡頭摘（vip_pick.js） */
 const G=new THREE.Group(),twig=new THREE.Group(),H=cropSize.Eggplant;G.name='採茄子';G.userData.moving=true;G.add(twig);ROOT.add(G)
 G.userData.twig=twig;G.userData.mid=H/2;G.userData.branch=[]
 G.userData.picks=[[.675,.340],[.738,.332],[.800,.344]].map(([x,h],i)=>{
  const O=new THREE.Vector3(x,h,1.07),B=new THREE.Group(),put=m=>{m.position.sub(O);B.add(m)};B.position.copy(O);twig.add(B);G.userData.branch.push(B);{const S=[.8745+.001*i,h-.055+.014*i,1.215],K=[(x+.890)/2,h+.030,1.128];put(beam(S,K,.0065,'#517737',7));put(beam(K,[x,h+.004,1.07],.0055,'#5d8a40',7));const n=new THREE.Mesh(new THREE.SphereGeometry(.0068,8,6),mat('#517737'));n.position.set(...K);put(n)}   // 12-31 家長：茄子不可以懸空 → 用枝條連著植株；摘完剩下的枝條會擋鏡頭 → 摘一根，那根枝條和葉子就一起收掉
  const l=new THREE.Mesh(new THREE.IcosahedronGeometry(1,0),mat(i%2?'#659438':'#408245'));l.position.set(x+.018,h+.010,1.082);l.scale.set(.046,.011,.042);l.rotation.y=.6*(i-1);l.castShadow=true;put(l)
  return kit(FOOD('Eggplant'),x,1.07,{h:H,y0:h-H+.006,rot:.3*i,parent:G})
 })
}
/* 12-31 家長同意：水井的轉把、捲軸和繩子從模型裡分出來，打水時可以轉、繩子跟著收 */
function splitWell(o){ let mesh=null; o.traverse(m=>{ if(m.isMesh&&Array.isArray(m.material)) mesh=m; }); if(!mesh) return;
  const g=mesh.geometry, P=g.attributes.position, N=g.attributes.normal, rest=[], crank=[], rope=[], mats=[];
  for(const gr of g.groups){ let wide=0; for(let i=gr.start;i<gr.start+gr.count;i++) wide=Math.max(wide,Math.abs(P.getX(i)));
    for(let i=gr.start;i<gr.start+gr.count;i+=3){ const tri=[i,i+1,i+2], isRope=wide<=.06&&tri.every(j=>Math.abs(P.getX(j))<.018&&P.getZ(j)>-.04&&P.getZ(j)<-.005);
      (wide>.06?rest:isRope?rope:crank).push({tri,m:gr.materialIndex}); } }
  const build=(list,dy)=>{ const pos=[], nor=[], G=new THREE.BufferGeometry(); let at=0;
    list.sort((a,b)=>a.m-b.m);
    for(const t of list){ const last=G.groups.at(-1); if(last&&last.materialIndex===t.m) last.count+=3; else G.addGroup(at,3,t.m); at+=3; for(const j of t.tri){ pos.push(P.getX(j),P.getY(j)-dy,P.getZ(j)); nor.push(N.getX(j),N.getY(j),N.getZ(j)); } }
    G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); G.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3)); return G; };
  const part=(list,y,name)=>{ const q=new THREE.Mesh(build(list,y),mesh.material); q.name=name; q.position.y=y; q.castShadow=q.receiveShadow=true; q.userData.keep=q.userData.moving=1; mesh.parent.add(q); };
  part(crank,1.165,'水井轉把'); part(rope,1.116,'水井繩子'); mesh.geometry=build(rest,0); }
function picket(x0,x1,z){ const n=Math.max(1,Math.round((x1-x0)/1.4)); for(let i=0;i<n;i++) kit(FARMB('Fence2'),x0+(i+.5)*(x1-x0)/n,z,{w:(x1-x0)/n}); }
function railFence(x0,z0,x1,z1){ const len=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.round(len/1.4)), rot=-Math.atan2(z1-z0,x1-x0);
  for(let i=0;i<n;i++){ const t=(i+.5)/n; kit(FARMB('Fence'),x0+(x1-x0)*t,z0+(z1-z0)*t,{h:.32,rot}); } }
/* ---------- 菜園木柵（家長 11-28 07:59） ----------
   沿著六角格繞一圈，但往內縮：草地邊緣離中心約 3.38，柵欄放在 3.1（11-28 08:11 家長：再靠邊一點點），中間留一條草地喘口氣。
   柵欄矮矮的（0.36）、木樁之間有空隙；正面（朝 +z 的路）留 1.7 寬的大入口，兩邊門柱稍高、旁邊種花，入口接木板步道。
   工具屋、Lv2 風車擋到的地方不畫柵欄（柵欄接到建築的牆）。 */
const FENCE_AP=3.1, GATE=.85, FENCE_C='#9a6a44', FENCE_STEP=.32;
const hexD=(x,z)=>Math.max(Math.abs(z),.866*Math.abs(x)+.5*Math.abs(z));          // 到中心的「六角距離」（等於離哪一條邊多近）
function clearOf(x,z){ const d=hexD(x,z); if(d>FENCE_AP) return d<FENCE_AP+.3?[x*(FENCE_AP+.3)/d,z*(FENCE_AP+.3)/d]:[x,z];   // 柵欄外面的樹：至少離柵欄 0.3
  return d>FENCE_AP-.38?[x*(FENCE_AP-.38)/d,z*(FENCE_AP-.38)/d]:[x,z]; }                                                      // 柵欄裡面的樹：往內收，不要壓到柵欄
function gardenFence(lv){
  const r=FENCE_AP/.866, V=[...Array(6)].map((_,i)=>[r*Math.cos(i*Math.PI/3),r*Math.sin(i*Math.PI/3)]);   // 六個角（z 往前是正）
  const skip=[{x0:-2.45,x1:-.85,z0:-2.3,z1:-.9}];                                                       // 工具屋
  const skipC=lv>=2?[[2.45,-.35,.6]]:[];                                                                   // 風車底座
  const blocked=(x,z)=>skip.some(s=>x>s.x0&&x<s.x1&&z>s.z0&&z<s.z1)||skipC.some(([cx,cz,cr])=>Math.hypot(x-cx,z-cz)<cr)||(z>FENCE_AP-.05&&Math.abs(x)<GATE);
  for(let e=0;e<6;e++){ const [ax,az]=V[e], [bx,bz]=V[(e+1)%6], n=Math.round(r/FENCE_STEP); let prev=null;
    for(let i=0;i<=n;i++){ const t=i/n, x=ax+(bx-ax)*t, z=az+(bz-az)*t;
      if(blocked(x,z)){ prev=null; continue; }
      if(i<n||e===5) cyl(.028,.034,.36,FENCE_C,x,0,z,6);                                                  // 木樁（角上的只畫一次）
      if(prev) for(const y of [.14,.28]) beam([prev[0],y,prev[1]],[x,y,z],.016,FENCE_C,5);                 // 兩條橫木
      prev=[x,z]; } }
  for(const s of [-1,1]){ const gx=s*GATE;                                                                // 入口兩根門柱＋小圓頂＋花
    cyl(.05,.055,.5,FENCE_C,gx,0,FENCE_AP,8); sphere(.065,FENCE_C,gx,.54,FENCE_AP);
    bush(gx+s*.38,FENCE_AP+.22,.4,s<0?'#ff8fa3':'#ffd166'); }                                         // 花種在柵欄外、入口兩邊
  for(let z=FENCE_AP+.07;z>(lv>=2?1.55:1.15);z-=.22){                                                 // 木板步道：從入口走到菜畦前（Lv2 走在兩片麥田中間）
    rbox(.44,.023,.16,'#c9a27a',(z*7%2-1)*.02,0,z,.006).name='GardenPlank'; }
}
// ---------- 菜園 ----------
function paddy(x,z,w,d){                    // 稻田：水汪汪的田＋一排排綠色秧苗＋田埂
  rbox(w+.12,.1,d+.12,'#a88a5a',x,0,z,.03);
  rbox(w,.02,d,mat('#7fc6d8',{roughness:.2,metalness:.1}),x,.1,z,.01);
  for(let i=0;i<Math.floor(w/.16);i++) for(let j=0;j<Math.floor(d/.18);j++){ const px=x-w/2+.1+i*.16, pz=z-d/2+.1+j*.18;
    for(const a of [-.3,0,.3]){ const s=rbox(.015,.13,.015,'#6cc04f',px,.1,pz,.005); s.rotation.z=a; } }
}
function egret(x,z,rot=0){                  // 白鷺鷥
  const g=new THREE.Group(); g.position.set(x,.12,z); g.rotation.y=rot; ROOT.add(g); g.userData.rigid=true; animals.push({g,kind:'egret',x0:x,z0:z,r:.25,ph:Math.random()*9});
  const b=sphere(.08,'#ffffff',0,.28,0,{},g); b.scale.set(1.5,.9,.9);
  const nk=add(new THREE.Mesh(new THREE.CylinderGeometry(.018,.022,.2,6),mat('#ffffff')),g); nk.position.set(.1,.4,0); nk.rotation.z=-.4;
  sphere(.04,'#ffffff',.15,.5,0,{},g); const bk=add(new THREE.Mesh(new THREE.ConeGeometry(.015,.1,6),mat('#f2c230')),g); bk.rotation.z=-Math.PI/2; bk.position.set(.22,.5,0);
  for(const s of [-1,1]) cyl(.006,.006,.22,'#3b3550',0,0,s*.03,4,g);
}
function wheat(x,z,w,d,plants){
  rbox(w+.1,.1,d+.1,'#b58a5c',x,0,z,.03);
  const nx=3,nz=3;
  for(let i=0;i<nx;i++) for(let j=0;j<nz;j++){
    const mesh=kit('models/farmx/wheat.glb',x-w/2+(i+.5)*w/nx+(j%2)*.06,
      z-d/2+(j+.5)*d/nz,{w:.62,y0:.09,rot:(i*3+j)*.9});
    plants.push({ mesh, phase:mesh.position.x*1.3+mesh.position.z*.7 });
  }
}
function wheatFields(){
  const parent=ROOT, plants=[], start=pendingLen();
  // 12-30 家長：左邊那片麥田拿掉，走進去才方便
  wheat(.65,2.15,.70,.65,plants);
  let sync;
  Promise.all(pendingFrom(start)).then(()=>{
    if(parent.parent)sync=instanceWheat(parent,plants.map(plant=>plant.mesh));
  }).catch(error=>console.warn('Wheat instances',error));
  anims.push(t=>{
    for(const {mesh,phase} of plants){
      mesh.rotation.x=Math.sin(t*1.3+phase)*.045;
      mesh.rotation.z=Math.sin(t*1.1+phase)*.03;
    }
    sync?.();
  });
}
/* 12-31 麥子→麵粉：右半片麥田（分三直排）是可以割的（vip_wheat.js），不併進麥田的合併網格 */
function cutWheat(){
  const G=new THREE.Group(); G.name='收麥子'; G.userData.moving=true; ROOT.add(G);
  rbox(.74,.1,.75,'#b58a5c',1.36,0,2.15,.03);
  G.userData.clumps=[1.58,1.35,1.12].map((x,i)=>{ const c=new THREE.Group(); c.position.set(x,.09,2.15); G.add(c);
    [-.65/3,0,.65/3].forEach((z,j)=>kit('models/farmx/wheat.glb',(j%2)*.06,z,{w:.62,y0:0,rot:(i*3+j)*.9,parent:c})); return c; });
}
/* 磨麵箱（12-31 家長同意）：上面是倒麥子的漏斗，下面小口流出麵粉 */
function millChest(){
  const G=new THREE.Group(); G.name='磨麵箱'; G.userData.moving=true; G.position.set(2.30,0,.22); G.rotation.y=-.25; ROOT.add(G);
  const wood=mat('#c08a55'), dark=mat('#8a5a36'), put=(g,m,x,y,z)=>{ const o=new THREE.Mesh(g,m); o.position.set(x,y,z); o.castShadow=o.receiveShadow=true; G.add(o); return o; };
  put(new THREE.BoxGeometry(.19,.13,.15),wood,0,.075,0);
  for(const y of [.02,.135]) put(new THREE.BoxGeometry(.205,.016,.165),dark,0,y,0);
  const f=put(new THREE.CylinderGeometry(.115,.062,.085,4,1,true),mat('#d6a86e',{side:THREE.DoubleSide}),0,.185,0); f.rotation.y=Math.PI/4;
  const rim=put(new THREE.TorusGeometry(.115,.008,4,4),dark,0,.228,0); rim.rotation.set(Math.PI/2,0,Math.PI/4);
  const sp=put(new THREE.BoxGeometry(.045,.022,.06),dark,0,.085,.095); sp.rotation.x=.45;
}
function trellis(x,z){                      // 竹棚瓜架：高高的竹架，上面爬滿葉子，吊著南瓜和絲瓜
  const W=1.2, D=.9, H=1.5;
  for(const [dx,dz] of [[-W/2,-D/2],[W/2,-D/2],[-W/2,D/2],[W/2,D/2]]) cyl(.035,.04,H,'#c9b06a',x+dx,0,z+dz,8);
  for(let i=0;i<5;i++) rbox(.03,.03,D,'#c9b06a',x-W/2+i*W/4,H,z,.01); for(let j=0;j<4;j++) rbox(W,.03,.03,'#c9b06a',x,H,z-D/2+j*D/3,.01);
  for(let i=0;i<14;i++){ const a=(i*.618)%1, b=(i*.382)%1; const l=sphere(.14,mat('#5fae4e',{flatShading:true}),x-W/2+.1+a*(W-.2),H+.05,z-D/2+.1+b*(D-.2)); l.scale.y=.45; }
  for(let i=0;i<4;i++){ const gx=x-W/2+.2+i*.27, gz=z-.15+(i%2)*.3; beam([gx,H,gz],[gx,H-.2,gz],.006,'#4f9f4a',4);
    if(i%2) kit(FOOD('Pumpkin'),gx,gz,{w:.2,y0:H-.42}); else cyl(.035,.03,.32,'#8fd36a',gx,H-.55,gz,8); }
}
export function garden(lv){
  butterfly(...(lv>=2?[.9,.85,-1.75]:[-.3,.75,.6]),{c:'#ffffff',c2:'#f2c230',r:.7}); butterfly(1.2,.8,-.3,{c:'#f2a33a',r:.5});   /* 家長 11-13：菜園蝴蝶 */
  barn();                                   // 紅色小穀倉＝工具屋
  const back=GARDEN_BACK;                                                  // 12-30 家長：Lv2 後面三排菜往後移，南瓜後面留一條走道
  carrotRow(-.1-back,lv>=2);   // 12-31 家長：Lv1、Lv2 都拿掉高麗菜那排，紅蘿蔔後面空出來站人
  rbox(lv>=2?2.05:2.6,.16,.5,GARDEN.soil,lv>=2?.475:.75,0,.55-back,.06); plantGarden(ROOT,lv);
  scarecrow(.42,-1.68,1.0);   // 12-31 家長畫圖：移到後面、水井左邊，讓出推車到倉庫的路
  kit(FARMB('Well'),lv>=2?1.5:1.95,lv>=2?-1.75:-1.3,{w:.55,then:lv>=2?splitWell:null});                                            // 11-28：往內挪，讓出柵欄
  cart(-1.638,.62);
  if(lv>=2){   // 12-31 家長同意：井邊的小水桶。中空的，看得到深度；平常是空的，打水倒進去水面才升上來
    const M=(c,side)=>new THREE.MeshStandardMaterial({color:c,roughness:.8,side:side??THREE.FrontSide}), put=(geo,m,y,flat)=>{ const q=new THREE.Mesh(geo,m); q.position.set(1.02,y,-1.22); if(flat) q.rotation.x=-Math.PI/2; q.castShadow=q.receiveShadow=true; ROOT.add(q); return q; };
    put(new THREE.CylinderGeometry(.118,.098,.160,22,1,true),M('#b98555'),.080);                 // 外壁
    put(new THREE.CylinderGeometry(.105,.087,.140,22,1,true),M('#8a5f3c',THREE.BackSide),.090);  // 內壁（比較深）
    put(new THREE.RingGeometry(.105,.118,22),M('#c99a68'),.160,true);                              // 桶口
    put(new THREE.CircleGeometry(.088,22),M('#5f4129'),.078,true);                                 // 桶底
    for(const [r,y] of [[.106,.070],[.117,.126]]) put(new THREE.CylinderGeometry(r+.002,r,.014,22,1,true),M('#8a5c38'),y);
    const water=put(new THREE.CircleGeometry(.103,22),M('#8fd3ee'),.082,true); water.name='井邊水面'; water.visible=false; water.userData.keep=water.userData.moving=1; }
  const bucket=mat('#4a8fd8',{userData:{keep:true,noNightGlow:true}});
  const [bx,bz]=lv>=2?[2.62,-1.0]:[2.3,1.0];   // 12-31 家長同意：Lv2 澆水桶挪開，讓出磨麵箱前面
  cyl(.12,.1,.22,bucket,bx,0,bz,14); beam([bx,.22,bz],[bx+.15,.3,bz+.1],.02,bucket,6);   // 澆水桶（11-28 挪到菜畦旁邊，Lv2 不會壓到南瓜茄子那一排）
  bush(-.4,-1.75,.6,'#ffd166');
  // 家長 18:45：照牧場的風格，樹多一點、木頭柵欄（11-28：樹不壓到柵欄，靠近的往內或往外挪一點）
  const T=(x,z,s,c)=>{ const [a,b]=clearOf(x,z); tree(a,b,s,c); };
  [[-.3,-2.85,.7,'#6fc463'],[.9,-2.6,.65],[2.0,-2.4,.6,'#6fc463'],[-2.7,-.4,.65],[2.75,.4,.6,'#6fc463'],[-2.55,-1.45,.55]].forEach(([x,z,sc,c])=>{ if(!(lv>=2&&x===2.75)) T(x,z,sc,c); });   // 12-31 家長：風車前面那棵樹拿掉
  if(lv<2){ T(-2.35,2.1,.55,'#6fc463');   // 家長 20:12：前面的木柵欄不要（11-28 改成整圈矮木柵＋大入口）
    T(2.35,2.0,.55); bush(-1.4,1.7,.55,'#ff8fa3'); bush(1.4,1.6,.55,'#c99be8'); }
  if(lv>=2){
    rbox(2.05,.16,.5,GARDEN.soil,.475,0,1.2,.06); eggplants();   // 12-30 家長：青椒拿掉，讓出走進走道的路
    wheatFields();   /* 家長 11-13：兩片麥田，不要稻田、白鷺鷥、小水溝（11-28：往後收、變窄，中間留步道，不碰柵欄） */
    kit(FARMB('TowerWindmill'),2.45,-.35,{h:3.4,rot:-.5,spin:'Blades',rotors});      // 荷蘭風車：把小麥磨成麵粉
    cutWheat(); millChest();
    T(-2.7,-.35,.65,'#6fc463'); bush(-2.2,.2,.55,'#ff8fa3');                // 家長 18:56：不要藤架，改種樹和花
  }
  gardenFence(lv);
}
// ---------- 牧場 ----------
/* 家長 2026-11-11 18:21：雞會飛，要住在有網子的雞舍；不要羊，只要牛和豬，分開圈；圍欄做成圓的；
   Lv1 雞＋豬 → Lv2 再加牛和乾草；動物放大、樹多一點；雞蛋大招牌改成路邊雞蛋攤。 */
const WOODF='#8a5a3a', ROOFC='#5d5853';
function roundFence(x,z,r){               // 圓形木柵欄：完整一圈木樁＋兩圈橫木（家長 20:12：不要有缺口，動物要圍好）
  const n=Math.round(r*2*Math.PI/.26);
  for(let i=0;i<n;i++){ const a=i/n*Math.PI*2; cyl(.03,.035,.42,WOODF,x+Math.cos(a)*r,0,z+Math.sin(a)*r,6); }
  for(const y of [.17,.34]){ const t=add(new THREE.Mesh(new THREE.TorusGeometry(r,.022,5,96),mat(WOODF))); t.rotation.x=-Math.PI/2; t.position.set(x,y,z); }
}
const meshTex=canvasTex((g,s)=>{ g.clearRect(0,0,s,s); g.strokeStyle='#e8ecef'; g.lineWidth=5; for(let i=0;i<=8;i++){ g.beginPath(); g.moveTo(i*s/8,0); g.lineTo(i*s/8,s); g.stroke(); g.beginPath(); g.moveTo(0,i*s/8); g.lineTo(s,i*s/8); g.stroke(); } },256);
function meshPanel(w,h,x,y,z,rotY=0){ const t=meshTex.clone(); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(w*2.2,h*2.2); t.needsUpdate=true;
  const p=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,transparent:true,alphaTest:.35,side:THREE.DoubleSide,roughness:.6})); p.position.set(x,y+h/2,z); p.rotation.y=rotY; ROOT.add(p); }
function coop(x,z){                        // 雞舍：架高的紅色小屋＋斜坡＋前面凸出的產蛋箱＋旁邊一間鐵絲網運動場（有屋頂，雞飛不出去）
  const hx=x-.6, W=.85, D=.8, L=.32, H=.6;
  for(const [dx,dz] of [[-1,-1],[1,-1],[-1,1],[1,1]]) rbox(.07,L,.07,'#f4efe6',hx+dx*(W/2-.05),0,z+dz*(D/2-.05),.01);
  rbox(W,H,D,FARM.wall,hx,L,z,.02); for(let i=1;i<6;i++) rbox(W+.005,.012,D+.005,'#a8443a',hx,L+i*H/6,z,.002);
  for(const [dx,dz] of [[-1,-1],[1,-1],[-1,1],[1,1]]) rbox(.05,H,.05,'#ffffff',hx+dx*W/2,L,z+dz*D/2,.01);
  prism(W+.2,D+.22,.38,ROOFC,hx,L+H,z,'x');
  rbox(.22,.18,.03,'#ffffff',hx-.15,L+.28,z+D/2+.005,.01); rbox(.18,.14,.02,'#3b3550',hx-.15,L+.3,z+D/2+.02,.005);   // 小窗
  // 產蛋箱：前面右邊凸出來，斜斜的蓋子
  rbox(.36,.22,.24,FARM.wall,hx+.18,L+.08,z+D/2+.12,.01); const lid=rbox(.42,.04,.3,ROOFC,hx+.18,L+.34,z+D/2+.12,.01); lid.rotation.x=.35;
  // 運動場：白框＋鐵絲網＋半透明浪板屋頂
  const rx0=hx+W/2, rx1=x+.95, rz=D+.1, RH=.82, rcx=(rx0+rx1)/2;
  for(const px of [rx0+.03,rcx,rx1]) for(const s of [-1,1]) rbox(.06,RH,.06,'#ffffff',px,0,z+s*rz/2,.01);
  for(const s of [-1,1]) rbox(rx1-rx0,.05,.06,'#ffffff',rcx,RH,z+s*rz/2,.01); rbox(.06,.05,rz,'#ffffff',rx1,RH,z,.01);
  meshPanel(rx1-rx0,RH,rcx,0,z+rz/2+.005); meshPanel(rx1-rx0,RH,rcx,0,z-rz/2-.005); meshPanel(rz,RH,rx1+.005,0,z,Math.PI/2);
  const rf=rbox(rx1-rx0+.12,.03,rz+.16,mat('#cfe3e8',{transparent:true,opacity:.75,roughness:.3}),rcx,RH+.05,z,.01); rf.rotation.z=.12;
  rbox(rx1-rx0,.02,rz,'#d9c38f',rcx,0,z,.01);                                   // 沙地
  // 斜坡（有橫條）：從小屋的門走下來
  rbox(.14,.12,.03,'#3b3550',hx+W/2+.005,L+.02,z-.1,.005).rotation.y=Math.PI/2;
  const rp=rbox(.42,.025,.16,'#b58a5c',hx+W/2+.18,.16,z-.1,.005); rp.rotation.z=-.62;
  for(let i=0;i<4;i++){ const sl=rbox(.02,.02,.16,'#8a5a3a',hx+W/2+.05+i*.085,.29-i*.062,z-.1,.003); }
  [[rcx-.25,z+.15,.5],[rcx+.1,z-.2,2.2],[rcx+.3,z+.2,-1],[rcx-.05,z+.25,1.2,'#e9a66a']].forEach(([cx,cz,r,c])=>chicken(cx,cz,r,c));
  chicken(hx+W/2+.25,z-.1,0); 
}
function eggStand(X,Z,sc=1,rot=0,milk=false){ const prev=ROOT, g=new THREE.Group(); g.position.set(X,0,Z); g.scale.setScalar(sc); g.rotation.y=rot; prev.add(g); setRoot(g); const x=0, z=0;                    // 路邊雞蛋攤：小木桌＋紅白遮陽棚＋一盒盒雞蛋＋「新鮮雞蛋」牌子
  for(const dx of [-.4,.4]) for(const dz of [-.18,.18]) rbox(.05,.42,.05,'#b58a5c',x+dx,0,z+dz,.01);
  rbox(.92,.05,.46,'#c9925a',x,.42,z,.01);
  for(const dx of [-.42,.42]) rbox(.05,.55,.05,'#b58a5c',x+dx,.47,z-.2,.01);
  awning(x,1.02,z-.22,.95,.45,milk?'#3d7fd1':'#d9483b','#ffffff',.5);
  if(milk){ /* 家長 11-12：牛奶攤，藍色棚子，和雞蛋攤背對背 */
    for(let i=0;i<8;i++){ const bx=x-.34+(i%4)*.13, bz=z-.08+Math.floor(i/4)*.14; cyl(.04,.04,.14,'#f7f7f2',bx,.47,bz,12); cyl(.022,.03,.04,'#f7f7f2',bx,.61,bz,10); cyl(.024,.024,.02,'#3d7fd1',bx,.65,bz,10); }
    cyl(.07,.08,.2,'#dfe3ea',x+.3,.47,z,14); cyl(.045,.055,.05,'#dfe3ea',x+.3,.67,z,14); cyl(.055,.055,.02,'#3d7fd1',x+.3,.72,z,14);
    textPlate('新鮮牛奶',.6,.17,'#f3f8ff','#2f6db8',x,.0+.1,z+.25); }
  else { for(const [dx,dz] of [[-.25,-.05],[.05,-.05],[.3,.08],[-.1,.12]]){ rbox(.24,.05,.15,'#e6dccb',x+dx,.47,z+dz,.01);
    for(let i=0;i<6;i++) sphere(.03,i%2?'#f5e6cc':'#d9a46a',x+dx-.08+(i%3)*.08,.54,z+dz-.035+Math.floor(i/3)*.07); }
  textPlate('新鮮雞蛋',.6,.17,'#fffaf0','#c0392b',x,.0+.1,z+.25); }
  setRoot(prev);
}
function walkingLivestock(kind,x,z,height,rotation,phase){
  let step;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const name=kind==='pig'?'Pig':'Cow';
  const walker=kit(ANIMAL(name),x,z,{h:height,y0:.071,rot:rotation,then:model=>{
    const wrap=model.parent;
    // Work in the original mesh coordinates before reattaching to the lot.
    wrap.remove(model);
    const anatomy=prepareZooAnimal(model,kind);
    wrap.add(model);
    const weights=[];
    model.traverse(node=>{
      if(node.isMesh) node.castShadow=false;
      if(node.morphTargetInfluences) weights.push(node.morphTargetInfluences);
    });
    const heading=rotation+Math.atan2(...anatomy.profile.forward);
    const distance=kind==='pig'?.11:.14;
    const offsets=[0,.50,.69,.19];
    const ease=u=>u*u*(3-2*u);
    step=time=>{
      const position=(time+phase)%8;
      const advancing=position<1.6;
      const retreating=position>=3.7&&position<5.3;
      const active=advancing||retreating;
      const u=active?(position-(advancing?0:3.7))/1.6:0;
      const progress=active?(advancing?ease(u):1-ease(u)):position<3.7?1:0;
      walker.position.x=x+Math.sin(heading)*distance*progress;
      walker.position.z=z+Math.cos(heading)*distance*progress;
      const envelope=active?Math.sin(Math.PI*u):0;
      for(const pose of weights){
        for(let i=0;i<4;i++){
          const swing=Math.sin((u*1.5+offsets[i])*Math.PI*2);
          pose[i*3]=swing*anatomy.height*.115*envelope*(retreating?-1:1);
          pose[i*3+1]=Math.max(0,swing)*anatomy.height*.080*envelope;
        }
        pose[pose.length-1]=active?0:.68*Math.sin(position*Math.PI*.71);
      }
    };
  }});
  walker.name=kind==='pig'?'牧場散步小豬':'牧場散步乳牛';
  walker.userData.moving=true;
  let time=0;
  let wetH=1, wetBase=null;   /* 12-06 家長：下雨時動物進建築（慢慢縮小消失＝走進牛舍），雨停再出來 */
  anims.push((_,dt)=>{
    if(walker&&dt>0){ const wet=!!globalThis.__wcRain; if(wetBase==null) wetBase=walker.scale.x; const h=Math.max(0,Math.min(1,wetH+(wet?-dt*.6:dt*.6)));
      if(h!==wetH){ wetH=h; walker.scale.setScalar(wetBase*Math.max(h,.001)); walker.visible=h>0; } }
    if(!step||motion.matches||!(dt>0)) return;
    time+=dt;
    step(time);
  });
}
function pigPen(x,z,r){                    // 豬圈：圓柵欄＋泥巴坑＋木頭食槽＋小豬屋＋豬
  rbox(r*2-.1,.03,r*2-.1,'#cfae7a',x,0,z,r-.06);
  const mud=add(new THREE.Mesh(new THREE.CircleGeometry(r*.42,24),mat('#7a5a3a',{roughness:.4}))); mud.rotation.x=-Math.PI/2; mud.position.set(x+r*.2,.045,z+r*.2); mud.scale.y=.7;
  rbox(.5,.12,.14,'#8a5a3a',x-r*.3,0,z+r*.45,.01); rbox(.44,.02,.08,'#e3c98a',x-r*.3,.11,z+r*.45,.005);
  prism(.55,.5,.38,'#a8443a',x-r*.35,0,z-r*.4,'x');
  walkingLivestock('pig',x+.16,z-.11,.34,-1.48,0);
  kit(ANIMAL('Pig'),x-.45,z+.20,{h:.31,rot:-2.3,y0:.071});
  roundFence(x,z,r);
}
function hayBale(x,z,rot=0){ const b=cyl(.2,.2,.32,'#e3c46a',x,.2,z,16); b.rotation.z=Math.PI/2; b.rotation.y=rot; b.position.set(x,.2,z);
  const e=add(new THREE.Mesh(new THREE.CircleGeometry(.17,16),mat('#d1ad4f'))); e.position.set(x+.165*Math.cos(rot),.2,z-.165*Math.sin(rot)); e.rotation.y=Math.PI/2+rot; }
function cowPen(x,z,r){                    // 牛欄：圓柵欄＋草地＋乾草架＋水槽＋乳牛
  const g=add(new THREE.Mesh(new THREE.CircleGeometry(r-.05,40),mat('#9ad874',{roughness:.95}))); g.rotation.x=-Math.PI/2; g.position.set(x,.045,z);
  rbox(.5,.14,.18,'#9aa3b2',x+r*.4,0,z-r*.45,.02); rbox(.44,.02,.12,mat('#7fc6d8',{roughness:.2}),x+r*.4,.13,z-r*.45,.005);
  walkingLivestock('cow',x+.10,z+.22,.50,1.15,2.2);
  kit(ANIMAL('Cow'),x-.39,z-.26,{h:.49,rot:1.2,y0:.071});
  roundFence(x,z,r);
}
function milkCan(x,z){ cyl(.08,.09,.24,'#dfe3ea',x,0,z,14); cyl(.05,.06,.06,'#dfe3ea',x,.24,z,14); cyl(.06,.06,.02,'#9aa3b2',x,.3,z,14); }
export function ranch(lv){
  if(lv<2) kit(FARMB('Barn'),-1.25,-1.6,{w:2.2});
  else kit(FARMB('BigBarn'),-1.05,-1.65,{w:2.6});                                 // Lv2 換成大牛舍
  kit(FARMB('Windmill'),2.3,-1.55,{h:2.8,rot:-.4,spin:'Blades',rotors});          // 抽水風車
  coop(1.65,-.5);                                                                // 雞舍往後挪，前面空出來
  pigPen(-1.35,1.25,.95);
  eggStand(1.0,lv>=2?.32:.6,.72,-Math.PI/2);   // Lv2 往後一點，讓出牛欄。一之一：方向朝內、朝豬圈（西邊）
                                                 // 家長 20:12：雞蛋攤放在雞舍小屋正前方，長邊朝前，招牌朝外
  const trees=[[-2.7,-.2,.7],[2.7,.75,.65,'#6fc463'],[-.2,-2.7,.65,'#6fc463'],[.9,-2.5,.6],[-2.25,-2.1,.65],[2.75,-.5,.55],[-2.45,2.0,.55,'#6fc463']];   // 樹往內收，不超出六角格（家長 11-13）
  if(lv<2) trees.push([2.55,1.35,.55,'#6fc463'],[-.3,2.5,.55]);
  kit('models/farmx/haycart.glb',lv<2?.35:-.45,lv<2?1.75:2.45,{w:.95,y0:.02,rot:lv<2?-.35:.3});   // 乾草推車（農場包，家長 11-12 22:44）
  trees.forEach(([x,z,s,c])=>tree(x,z,s,c)); bush(.15,-1.0,.55,'#ffd166'); bush(-2.6,.6,.55,'#ff8fa3');
  if(lv>=2){
    for(const [x,z] of [[-2.55,-.95]]) kit(FARMB('Silo'),x,z,{h:3.0});
    cowPen(.9,2.0,.9);   /* 家長 11-13：太擠，牛圈往下 */
    for(const dx of [0,.22]) milkCan(.55+dx,-.85);
    eggStand(1.36,.32,.72,Math.PI/2,true);   // 牛奶攤：和雞蛋攤背對背（有牛的 Lv2 才有）
  }
}
export const GARDEN_LV=[1,2].map(l=>['garden'+(l>1?l:''),'菜園 Lv'+l,()=>garden(l),'whole']);
export const RANCH_LV=[1,2].map(l=>['ranch'+(l>1?l:''),'牧場 Lv'+l,()=>ranch(l),'whole']);
