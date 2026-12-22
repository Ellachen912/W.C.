/* Winston City 三座廠（發電廠、自來水廠、污水處理廠）新版共用零件（12-22 家長：上一版改得不明顯，要更好看）
   圓弧屋頂、玻璃圓亭、草地、步道、花籬、欄杆圈。座標都是目前的 ROOT；草地頂 y .1、步道頂 y .115。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, mat, shade, canvasTex, glassMat } from './lib.js';
import { wallText } from './trim_kit.js?v=1222';
/* 小圓球（花、泡泡）：省面版 */
export function dot(r,c,x,y,z,parent){ const m=add(new THREE.Mesh(new THREE.SphereGeometry(r,8,6),c.isMaterial?c:mat(c)),parent); m.position.set(x,y,z); return m; }
/* 柔和的草地貼圖（沒有格子） */
let _gt=null; export function grassM(k=.6){ if(!_gt) _gt=canvasTex((g,S)=>{ g.fillStyle='#93cf74'; g.fillRect(0,0,S,S); let r=11; const R=()=>(r=(r*16807)%2147483647)/2147483647; for(let i=0;i<900;i++){ g.fillStyle=R()<.5?'rgba(60,130,50,.15)':'rgba(255,255,255,.13)'; g.fillRect(R()*S,R()*S,2,4); } },256); const t=_gt.clone(); t.needsUpdate=true; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(k,k); return new THREE.MeshStandardMaterial({map:t,roughness:.95}); }
export const CLEAR=(c='#bfe6f5',o=.45)=>mat(c,{roughness:.1,transparent:true,opacity:o});
/* 圓弧屋頂：axis 'x'＝屋脊沿 x；兩端有收邊，中間一條條立縫。y＝牆頂 */
export function vaultRoof(cx,cz,w,d,y,rise,c,{axis='x',ribs=6,edge=shade(c,-.16),end='#fbfaf6',thick=.07,map=null}={}){
  const g=new THREE.Group(); g.position.set(cx,y,cz); if(axis==='z') g.rotation.y=Math.PI/2; ROOT.add(g);
  const L=axis==='x'?w:d, S=(axis==='x'?d:w)/2, R=(S*S+rise*rise)/(2*rise), A=Math.asin(Math.min(1,S/R)), N=20;
  const arc=(r,rev)=>Array.from({length:N+1},(_,i)=>{ const a=-A+2*A*(rev?N-i:i)/N; return [Math.sin(a)*r,Math.cos(a)*r-R+rise]; });
  const slab=(r0,r1,len,m)=>{ const sh=new THREE.Shape(); [...arc(r1),...arc(r0,true)].forEach(([x,yy],i)=>i?sh.lineTo(x,yy):sh.moveTo(x,yy)); sh.closePath(); const e=new THREE.ExtrudeGeometry(sh,{depth:len,bevelEnabled:false}); e.translate(0,0,-len/2); e.rotateY(Math.PI/2); return add(new THREE.Mesh(e,m),g); };
  slab(R,R+thick,L,map||mat(c,{roughness:.55}));
  for(let i=0;i<=ribs;i++){ const o=slab(R+thick-.01,R+thick+.03,i===0||i===ribs?.07:.035,mat(edge)); o.position.x=-L/2+.035+(L-.07)*i/ribs; }
  for(const s of [-1,1]){ const sh=new THREE.Shape(); arc(R).forEach(([x,yy],i)=>i?sh.lineTo(x,yy):sh.moveTo(x,yy)); sh.closePath(); const e=new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:false}); e.rotateY(Math.PI/2); const m=add(new THREE.Mesh(e,end.isMaterial?end:mat(end)),g); m.position.x=s*(L/2-.1)-.03; }
  return g; }
/* 圓形玻璃亭（教室）：圓台基、玻璃牆、白柱、圓屋頂、字牌、門 */
export function pavilion(x,z,r,c,label,bg,fg){
  cyl(r+.12,r+.16,.12,'#e6e3dc',x,0,z,36); cyl(r-.03,r-.03,.62,glassMat,x,.12,z,32); cyl(r+.01,r+.01,.09,shade(c,-.1),x,.12,z,32);
  for(let k=0;k<10;k++){ const a=(k+.5)/10*Math.PI*2; cyl(.026,.026,.62,'#ffffff',x+Math.sin(a)*r,.12,z+Math.cos(a)*r,8); }
  cyl(r+.13,r+.08,.07,'#fbfaf6',x,.74,z,36); cyl(r+.15,r+.15,.05,c,x,.81,z,36);
  const d=add(new THREE.Mesh(new THREE.SphereGeometry(r+.06,32,12,0,Math.PI*2,0,Math.PI/2),mat(c,{roughness:.45}))); d.position.set(x,.85,z); d.scale.y=.5;
  for(let k=0;k<8;k++){ const t=add(new THREE.Mesh(new THREE.TorusGeometry(r+.065,.014,5,14,Math.PI/2),mat('#ffffff'))); t.scale.y=.5; t.position.set(x,.85,z); t.rotation.y=k/8*Math.PI*2; }
  wallText(label,r*1.35,r*.29,x,.66,z+r+.13,{bg,fg,frame:'#ffffff'}); return .85+(r+.06)*.5; }
/* 不規則草地：一圈點，平滑曲線 */
let _g=null; const gm=()=>_g||(_g=grassM(.6));
export function flat(pts,m,h=.1,y=0){ const sh=new THREE.Shape(new THREE.CatmullRomCurve3(pts.map(([x,z])=>new THREE.Vector3(x,-z,0)),true,'catmullrom',.5).getPoints(60).map(p=>new THREE.Vector2(p.x,p.y)));
  const e=new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}); e.rotateX(-Math.PI/2); const o=add(new THREE.Mesh(e,m)); o.position.y=y; o.castShadow=false; o.userData.noCheck=1; return o; }
export const meadow=pts=>flat(pts,gm(),.1);
/* 平滑步道：中線＋寬度，兩邊細收邊 */
export function walk(pts,w,c='#f0ece2',edge='#cfc8b8'){ const cv=new THREE.CatmullRomCurve3(pts.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'centripetal'), n=Math.max(12,pts.length*10);
  const strip=(ww,y,col)=>{ const P=[],I=[]; for(let i=0;i<=n;i++){ const p=cv.getPoint(i/n), t=cv.getTangent(i/n), nx=-t.z, nz=t.x, l=Math.hypot(nx,nz)||1; for(const s of [1,-1]) P.push(p.x+nx/l*ww/2*s,y,p.z+nz/l*ww/2*s); if(i<n){ const a=i*2; I.push(a,a+2,a+1,a+1,a+2,a+3); } }
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setIndex(I); g.computeVertexNormals(); const m=add(new THREE.Mesh(g,mat(col,{roughness:.95,side:THREE.DoubleSide}))); m.castShadow=false; m.userData.noCheck=1; };
  strip(w+.09,.108,edge); strip(w,.118,c); }
/* 花籬：一排圓圓的灌木＋小花 */
export function hedge(x0,z0,x1,z1,fl=['#ffffff','#ffd166'],k=1){ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(2,Math.round(L/(.15*k)));
  for(let i=0;i<=n;i++){ const t=i/n, x=x0+(x1-x0)*t, z=z0+(z1-z0)*t; const b=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.115*k,1),mat(i%2?'#69b45f':'#7cc46d'))); b.position.set(x,.15,z); if(i%2) dot(.032*k,fl[(i>>1)%fl.length],x+.02,.255*k+.01,z+.03); } }
/* 一圈欄杆 */
export function ringRail(x,z,r,y,c='#ffffff',n=20,h=.17,a0=0,a1=Math.PI*2){ const full=a1-a0>6.28; for(let k=0;k<(full?n:n+1);k++){ const a=a0+(a1-a0)*k/n; cyl(.011,.011,h,c,x+Math.cos(a)*r,y,z+Math.sin(a)*r,5); }
  for(const yy of [h*.55,h]){ const t=add(new THREE.Mesh(new THREE.TorusGeometry(r,.012,5,44,a1-a0),mat(c))); t.rotation.x=Math.PI/2; t.rotation.z=a0; t.position.set(x,y+yy,z); } }
/* 蘆葦 */
export function reeds(x,z,n=6,c='#6f9f4c'){ for(let i=0;i<n;i++){ const a=i*2.4, r=.05*Math.sqrt(i), h=.24+.12*((i*7)%5)/5, s=cyl(.007,.012,h,c,x+Math.cos(a)*r,.1,z+Math.sin(a)*r,5); s.rotation.z=Math.cos(a)*.14; s.rotation.x=-Math.sin(a)*.14; if(i%2===0) cyl(.018,.018,.075,'#8a5a34',x+Math.cos(a)*(r+.02),.08+h,z+Math.sin(a)*(r+.02),7); } }
