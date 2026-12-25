/* 12-25 美食組的食物（家長 12:52 從平面圖選的；平面圖在 food-props.html）。
   原點＝手握的地方，+y 往上、+z 是正面。尺寸是人物自己的比例（人高約 .99）。每種食物有好幾個樣子：完整、咬一口、越吃越少…最後吃光（家長 12-25 15:58：星星出來前一定要吃完）。edge＝每個樣子要咬的那一邊有多高。
   同一種樣子合併成一個模型（頂點上色），手機只多畫一次。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const {sin,cos,PI,sqrt}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), MAT=()=>MAT.m??=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62});
const rnd=i=>{ const x=sin(i*127.1+11.7)*43758.5453; return x-Math.floor(x); };
/* 上色、統一格式，才能合併 */
const paint=(g,c,m)=>{ if(m) g.applyMatrix4(m); g=g.index?g.toNonIndexed():g; g.deleteAttribute('uv'); const C=new THREE.Color(c), n=g.attributes.position.count, a=new Float32Array(n*3); for(let i=0;i<n;i++) a.set([C.r,C.g,C.b],i*3); g.setAttribute('color',new THREE.BufferAttribute(a,3)); return g; };
const at=(x,y,z,rx=0,ry=0,rz=0,s=1)=>new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),Array.isArray(s)?V(...s):V(s,s,s));
const mesh=(p,L)=>{ const o=new THREE.Mesh(mergeGeometries(L),MAT()); L.forEach(g=>g.dispose()); o.castShadow=true; p.add(o); return o; };
/* 把球面上落在咬口裡的點往球心推，推到咬口的邊上 → 凹進去一塊；咬口裡面的顏色淡一點 */
const inside=(p,b)=>b&&p.distanceTo(b.c)<b.r;
function dent(g,c,b,inner){ if(!b) return g; const P=g.attributes.position, K=g.attributes.color, C=new THREE.Color(inner), p=V(), d=V(); for(let i=0;i<P.count;i++){ p.fromBufferAttribute(P,i); if(!inside(p,b)) continue; d.copy(c).sub(p).normalize(); const q=p.clone().sub(b.c), h=q.dot(d), t=-h+sqrt(Math.max(0,h*h-q.lengthSq()+b.r*b.r)); p.addScaledVector(d,t); P.setXYZ(i,p.x,p.y,p.z); K.setXYZ(i,C.r,C.g,C.b); } g.computeVertexNormals(); return g; }
/* 往外指的小東西（糖粒、糖霜）：躺在球面上 */
const onBall=(c,r,a,b,geo,col,spin)=>{ const n=V(sin(b)*cos(a),cos(b),sin(b)*sin(a)), q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),n).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),spin)); return {p:c.clone().addScaledVector(n,r),g:()=>paint(geo(),col,new THREE.Matrix4().compose(c.clone().addScaledVector(n,r),q,V(1,1,1)))}; };
const rod=()=>{ const g=new THREE.CapsuleGeometry(.0030,.0085,3,6); g.rotateZ(PI/2); return g; }, dot=()=>new THREE.SphereGeometry(.0030,7,5);
const SPRINK=['#e5604f','#5b9bd0','#ffd84f','#62b56b','#ffffff','#a07bd0'];

/* ---------- 冰淇淋：格紋甜筒＋兩球 ---------- */
let coneMat; const waffle=()=>{ if(coneMat) return coneMat; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'); g.fillStyle='#e0ac66'; g.fillRect(0,0,64,64); g.strokeStyle='#bd8443'; g.lineWidth=5; for(const s of [-1,1]) for(const o of [-64,0,64]){ g.beginPath(); g.moveTo(s>0?o:64-o,0); g.lineTo(s>0?o+64:-o,64); g.stroke(); } const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(7,4); return coneMat=new THREE.MeshStandardMaterial({map:t,roughness:.75}); };
function scoop(c,r,col,seed,bite,inner){ const g=paint(new THREE.SphereGeometry(r,40,28),col), P=g.attributes.position, p=V(); for(let i=0;i<P.count;i++){ p.fromBufferAttribute(P,i); const f=1+.018*sin(9*p.x/r+seed)*cos(8*p.z/r-3*p.y/r); p.multiplyScalar(f).add(c); P.setXYZ(i,p.x,p.y,p.z); }
  const lip=paint(new THREE.TorusGeometry(r*.88,r*.20,10,52),col), Q=lip.attributes.position; for(let i=0;i<Q.count;i++){ const a=Math.atan2(Q.getY(i),Q.getX(i)), w=.5+.5*sin(a*6+seed*2)*cos(a*2+seed); p.set(Q.getX(i),-Q.getZ(i)-(Q.getZ(i)>0?w*r*.30:0),Q.getY(i)); p.y+=-r*.52; p.add(c); Q.setXYZ(i,p.x,p.y,p.z); }
  g.computeVertexNormals(); lip.computeVertexNormals(); return [dent(g,c,bite,inner),dent(lip,c,bite,inner)]; }
function iceCream({cols,inner,dots,extra}){ const g=new THREE.Group(), y0=.052, a=V(0,y0+.026,0), b=V(0,y0+.075,0), ra=.041, rb=.033;
  const cone=(p,top,h)=>{ const o=new THREE.Mesh(new THREE.CylinderGeometry(.004+.032*(top-y0+.118)/.118,.004,h,24,1),waffle()); o.position.y=top-h/2; o.castShadow=true; p.add(o); };
  const bite={c:V(.014,y0+.108,.022),r:.036}, make=(B,one)=>{ const q0=new THREE.Group(); g.add(q0); cone(q0,y0,.118); const L=[paint(new THREE.TorusGeometry(.0365,.0052,8,28),'#d69c55',at(0,y0-.002,0,PI/2)),...scoop(a,ra,cols[0],1,B,inner),...(one?[]:scoop(b,rb,cols[1],2.4,B,inner))];
      for(let i=0;i<46;i++){ const up=i<24; if(one&&up) continue; const c=up?b:a, r=(up?rb:ra)*1.015, q=onBall(c,r,i*2.39996,up?.15+1.15*sqrt((i+.5)/24):.95+.62*rnd(i),dots?dot:rod,dots?'#ffffff':SPRINK[i%6],i*1.7); if(!inside(q.p,B)&&(one||q.p.distanceTo(b)>rb*.99)) L.push(q.g()); }
      if(!one) L.push(...extra(B,b,rb)); mesh(q0,L); return q0; };
  /* 只剩甜筒：上面一點點冰淇淋，邊邊咬得一口一口的 */
  const stub=(top,h)=>{ const q0=new THREE.Group(); g.add(q0); cone(q0,top,h); const r=.004+.032*(top-y0+.118)/.118, L=[paint(new THREE.SphereGeometry(1,20,12),cols[0],at(0,top,0,0,0,0,[r*.93,r*.42,r*.93]))]; for(let i=0;i<7;i++){ const w=i/7*2*PI; L.push(paint(new THREE.SphereGeometry(r*.24,8,6),'#d69c55',at(r*.92*cos(w),top+(i%2?.002:-.002),r*.92*sin(w)))); } mesh(q0,L); return q0; };
  return {g,stages:[make(null),make(bite),make({c:V(.020,y0+.066,.024),r:.030},true),stub(y0,.118),stub(y0-.052,.066)],edge:[.146,.126,.106,.050,-.004],eat:.150,up:.004}; }
const cherry=(B,b,r)=>B?[]:[paint(new THREE.SphereGeometry(.0115,16,12),'#d63f45',at(0,b.y+r+.008,0)),paint(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(V(0,b.y+r+.017,0),V(.002,b.y+r+.032,0),V(.014,b.y+r+.038,0)),8,.0015,6),'#7a5233')];
const sprig=(B,b)=>{ const L=[paint(new THREE.CylinderGeometry(.0018,.0018,.06,6),'#7a9a68',at(-.036,b.y+.012,-.014,0,0,.42))]; for(let i=0;i<6;i++) for(const s of [-1,1]){ const u=.018+i*.0085; L.push(paint(new THREE.SphereGeometry(1,8,6),i%2?'#9a7cc8':'#8567b5',at(-.036-u*sin(.42)+s*.0042,b.y+.012+u*cos(.42)+s*.001,-.014+(i%2?.003:-.003),0,0,.42,[.0052,.0066,.0052]))); } return L; };

/* ---------- 甜甜圈：立起來拿，洞朝正面 ---------- */
function donut(ic,top){ const g=new THREE.Group(), R=.049, r=.0265, cy=.072, a0=PI*.5+.35;   // 缺口在上面偏旁邊
  const make=gap=>{ const B=gap>0, arc=B?2*PI-2*gap:2*PI, s=B?a0+gap:0, L=[paint(new THREE.TorusGeometry(R,r,16,56,arc),'#e2ac6c',at(0,cy,0,0,0,s))];
    const gl=paint(new THREE.TorusGeometry(R,r*1.06,16,96,arc),ic), P=gl.attributes.position, p=V(), keep=[]; for(let i=0;i<P.count;i++){ p.fromBufferAttribute(P,i); const a=Math.atan2(p.y,p.x)+s, w=.0035*sin(a*7+1)+.002*sin(a*4); if(p.z<.003+w) p.z=.003+w-.0035; P.setXYZ(i,p.x,p.y,p.z); }
    gl.applyMatrix4(at(0,cy,0,0,0,s)); gl.computeVertexNormals(); L.push(gl);
    if(B) for(const e of [a0+gap,a0-gap]){ const x=R*cos(e), y=R*sin(e); L.push(paint(new THREE.SphereGeometry(r*.985,18,14),'#f7dfae',at(x,cy+y,0,0,0,e,[1,.36,1]))); for(let j=0;j<3;j++) L.push(paint(new THREE.SphereGeometry(r*.34,10,8),'#fbeac6',at(x+(j-1)*r*.55*cos(e),cy+y+(j-1)*r*.55*sin(e),(j%2?.4:-.3)*r,0,0,e,[1,.75,1]))); }
    const off=a=>B&&Math.abs(((a-a0+PI)%(2*PI)+2*PI)%(2*PI)-PI)<gap+.12; L.push(...top(R,r,cy,off)); return mesh(g,L); };
  return {g,stages:[make(0),make(.62),make(1.45),make(2.30)],edge:[.122,.108,.078,.040],eat:cy+R,up:.004,hole:cy}; }
const FOOD={
  berryCone:()=>iceCream({cols:['#f4a7b9','#f8c6d0'],inner:'#fbdbe2',dots:false,extra:cherry}),
  lavCone:()=>iceCream({cols:['#a78dcf','#c9b6e6'],inner:'#e2d6f3',dots:true,extra:sprig}),
  berryDonut:()=>donut('#f4a9bf',(R,r,cy,off)=>{ const L=[]; for(let i=0;i<30;i++){ const a=i*2.39996, u=(rnd(i)-.5)*1.7, q=R+r*1.05*sin(u), z=r*1.075*cos(u); if(off(a)) continue; L.push(paint(rod(),SPRINK[i%6],at(q*cos(a),cy+q*sin(a),z,0,0,i*1.9))); } return L; }),
  marshDonut:()=>donut('#fff3dc',(R,r,cy,off)=>{ const L=[]; for(let i=0;i<8;i++){ const a=i/8*2*PI+.2, x=R*cos(a), y=cy+R*sin(a), t=(rnd(i)-.5)*.9; if(off(a)) continue; const c=new THREE.CapsuleGeometry(.0102,.005,5,14); c.rotateX(PI/2); L.push(paint(c,'#f27fa3',at(x,y,r+.0065,t*.5,t*.6,0,[1.12,1.12,.95]))); L.push(paint(new THREE.SphereGeometry(.0102,14,10),'#f8a9c0',at(x,y,r+.0135,t*.5,t*.6,0,[1.06,1.06,.55]))); } return L; }),
};
export const FOODS_ALL=Object.keys(FOOD);
export function makeFood(n){ const o=FOOD[n](); o.name=n; o.bite=b=>o.stages.forEach((x,i)=>{ x.visible=i===b; }); o.bite(0); return o; }

/* ---------- 好冰：圓圓小雪花，一閃一閃（家長選 冰1） ---------- */
const flakeTex={}; function tex(c){ if(flakeTex[c]) return flakeTex[c]; const e=document.createElement('canvas'); e.width=e.height=128; const g=e.getContext('2d'); g.translate(64,64); const draw=(col,k)=>{ g.strokeStyle=g.fillStyle=col; g.lineCap='round'; g.lineWidth=13+k; for(let i=0;i<3;i++){ g.save(); g.rotate(i*PI/3); g.beginPath(); g.moveTo(0,-40); g.lineTo(0,40); g.stroke(); for(const s of [-1,1]){ g.beginPath(); g.arc(0,s*42,11+k/2,0,7); g.fill(); } g.restore(); } }; draw('#ffffff',9); draw(c,0); g.fillStyle='#fff'; g.beginPath(); g.arc(0,0,14,0,7); g.fill(); const t=new THREE.CanvasTexture(e); t.colorSpace=THREE.SRGBColorSpace; return flakeTex[c]=t; }
const SPOTS=[[-.30,.62,.10],[-.21,.98,.05],[.04,1.13,-.02],[.27,.93,.08],[.33,.58,.12],[-.36,.34,.10]];
export function makeFlakes(parent){ const L=SPOTS.map((p,i)=>{ const o=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(i%2?'#a9bcf0':'#8fcdf0'),transparent:true,depthWrite:false,opacity:0})); o.visible=false; o.renderOrder=6; parent.add(o); return {o,p,i}; });
  return (t,w,x,y,z,s)=>{ for(const {o,p,i} of L){ const k=.5+.5*sin(t*4.6+i*1.9); o.visible=w>.01; if(!o.visible) continue; o.position.set(x+p[0]*s,y+(p[1]+.02*sin(t*1.7+i))*s,z+p[2]*s); o.scale.setScalar((.105+.055*k)*s*(.4+.6*w)); o.material.opacity=w*(.45+.55*k); o.material.rotation=.35*sin(t*1.3+i*2); } }; }
