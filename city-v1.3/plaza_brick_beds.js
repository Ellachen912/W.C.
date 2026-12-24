/* 聖誕市民廣場的矮花台（12-22 家長：花台再低一點，才不會擋到鏡頭裡做動作的人；拿掉蝴蝶結，改成有磚頭紋路的）
   六個轉角各一個 V 字形花台：兩層紅磚（交錯砌、白灰縫）＋一圈米白壓頂石＋中間的土。原本高 .28，現在 .095。花和雪在 plaza-christmas2.glb。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { canvasTex } from './lib.js';
const Y0=.075, YB=.152, YT=.175, OUT=.018, RIM=.075;
const V=[[.93,2.947],[.93,3.377],[1.95,3.377],[2.46,2.494],[2.088,2.279],[1.702,2.947]];   // 右前方那一個的外形（x,z），其他五個每次轉 60 度
const TILE=.52;   // 一張磚頭圖的寬度：4 塊磚、2 層
let _b=null, _c=null;
const brick=()=>_b||(_b=(()=>{ const t=canvasTex((g,S)=>{ let s=23; const R=()=>(s=(s*16807)%2147483647)/2147483647, C=['#b5573f','#a94c38','#c2664a','#b86045','#9f4634','#c97455'], H=S/2, W=S/4, m=S*.014;
    g.fillStyle='#efe6d8'; g.fillRect(0,0,S,S);
    for(let r=0;r<2;r++) for(let i=-1;i<4;i++){ const x=i*W+(r?W/2:0), k=C[(i+1+r*3+6)%6===3&&r?1:((i+4)%4+r*2)%6]; for(const xx of [x,x+S]){ if(xx>S||xx+W<0) continue; g.fillStyle=k; g.beginPath(); g.roundRect(xx+m,r*H+m*2.4,W-m*2,H-m*4.8,S*.02); g.fill(); g.fillStyle='rgba(255,235,215,.22)'; g.fillRect(xx+m*2,r*H+m*3.2,W-m*4,S*.022); g.fillStyle='rgba(70,20,10,.20)'; g.fillRect(xx+m*2,(r+1)*H-m*3.2-S*.03,W-m*4,S*.03); } }
    for(let i=0;i<500;i++){ g.fillStyle=R()<.5?'rgba(70,25,15,.12)':'rgba(255,230,210,.10)'; g.fillRect(R()*S,R()*S,3,3); } },512); return new THREE.MeshStandardMaterial({map:t,roughness:.92}); })());
const cope=()=>_c||(_c=new THREE.MeshStandardMaterial({color:'#efe8da',roughness:.8}));
/* 多邊形往內（正）或往外（負）縮 d */
function inset(p,d){ const n=p.length, A=p.reduce((s,q,i)=>{ const r=p[(i+1)%n]; return s+q[0]*r[1]-r[0]*q[1]; },0)>0?1:-1;
  return p.map((q,i)=>{ const a=p[(i-1+n)%n], c=p[(i+1)%n], u=[q[0]-a[0],q[1]-a[1]], v=[c[0]-q[0],c[1]-q[1]], lu=Math.hypot(...u), lv=Math.hypot(...v), nu=[-u[1]/lu*A,u[0]/lu*A], nv=[-v[1]/lv*A,v[0]/lv*A], k=d/(1+nu[0]*nv[0]+nu[1]*nv[1]); return [q[0]+(nu[0]+nv[0])*k,q[1]+(nu[1]+nv[1])*k]; }); }
const shape=p=>new THREE.Shape(p.map(([x,z])=>new THREE.Vector2(x,-z)));
/* 花台裡面可以種東西的範圍（離壓頂石 gap），平常版種花用 */
export const BED_TOP=YT-.008, bedInner=gap=>inset(V,RIM+gap);
export function brickBeds(parent,{soil=new THREE.MeshStandardMaterial({color:'#6b4a35',roughness:1}),name='聖誕磚花台'}={}){
  /* 磚牆：每一面照長度貼磚，轉角接得起來 */
  const P=[],N=[],U=[], n=V.length, A=V.reduce((s,q,i)=>{ const r=V[(i+1)%n]; return s+q[0]*r[1]-r[0]*q[1]; },0)>0?1:-1; let run=0;
  for(let i=0;i<n;i++){ const a=V[i], c=V[(i+1)%n], L=Math.hypot(c[0]-a[0],c[1]-a[1]), k=Math.max(1,Math.round(L/(TILE/8)))/8, u0=run, u1=run+k, nx=(c[1]-a[1])/L*A, nz=-(c[0]-a[0])/L*A; run=u1;
    const q=[[a[0],Y0,a[1],u0,0],[c[0],Y0,c[1],u1,0],[c[0],YB,c[1],u1,1],[a[0],YB,a[1],u0,1]], O=A>0?[0,2,1,0,3,2]:[0,1,2,0,2,3]; for(const t of O){ const [x,y,z,uu,vv]=q[t]; P.push(x,y,z); N.push(nx,0,nz); U.push(uu,vv); } }
  const wall=new THREE.BufferGeometry(); wall.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); wall.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); wall.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));
  /* 壓頂石：比磚牆凸出來一點，中間挖空 */
  const s=shape(inset(V,-OUT)); s.holes.push(new THREE.Path(inset(V,RIM).map(([x,z])=>new THREE.Vector2(x,-z)))); const top=new THREE.ExtrudeGeometry(s,{depth:YT-YB-.006,bevelEnabled:true,bevelThickness:.003,bevelSize:.004,bevelSegments:1}); top.rotateX(-Math.PI/2); top.translate(0,YB+.003,0);
  const dirt=new THREE.ShapeGeometry(shape(inset(V,RIM-.01))); dirt.rotateX(-Math.PI/2); dirt.translate(0,YT-.008,0);
  /* 12-25 優化：六個花台只差轉 60 度，磚牆、壓頂石、土各合成一塊（18 塊變 3 塊），樣子一樣 */
  const g=new THREE.Group(); g.name=name; parent.add(g);
  for(const [geo,m] of [[wall,brick()],[top,cope()],[dirt,soil]]){ const all=mergeGeometries(Array.from({length:6},(_,k)=>(geo.index?geo.toNonIndexed():geo.clone()).rotateY(k*Math.PI/3)),false), o=new THREE.Mesh(all,m); o.castShadow=geo===top; o.receiveShadow=true; g.add(o); } }
