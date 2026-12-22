/* Winston City 真的花（12-22 家長：污水處理廠的花太粗，要做得像真正的花）。
   每一朵都有一片片彎彎的花瓣（根部到瓣尖顏色漸層）、花蕊、花莖、葉子；一座建築的花全部併成一個模型，只多一次繪製。
   用法：const b=bed(); b.daisy(x,y,z,{s,h,c}); … b.done();   座標是目前的 ROOT，y＝土面高度。
   花的種類：daisy 雛菊、cosmos 波斯菊、tulip 鬱金香、lavender 薰衣草、camellia 山茶（灌木上的重瓣花）、lily 睡蓮、tuft 草叢、bush 有葉子的灌木 */
import * as THREE from 'three';
import { add } from './lib.js';
let _m=null; const MAT=()=>_m||(_m=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:.75}));
const C=c=>new THREE.Color(c), V=(x,y,z)=>new THREE.Vector3(x,y,z), {sin,cos,PI,sqrt}=Math;
export function bed(seed=7){
  const P=[],N=[],K=[]; let r0=seed; const R=()=>(r0=(r0*16807)%2147483647)/2147483647, rr=(a,b)=>a+(b-a)*R();
  const tri=(a,b,c,na,nb,nc,ca,cb,cc)=>{ for(const p of [a,b,c]) P.push(p.x,p.y,p.z); for(const n of [na,nb,nc]) N.push(n.x,n.y,n.z); for(const q of [ca,cb,cc]) K.push(q.r,q.g,q.b); };
  /* 一片花瓣／葉子：從 o 往 yaw 方向長出去，仰角 e0 → e1，長 L；w＝從根部到瓣尖每一節的半寬（最後一節 0＝尖的）；fr＝花頭的傾斜。
     12-22 家長：面數太多 → 不再每片切很多小格，改成 2～5 個三角形；左右邊的法線往外張，看起來還是彎的 */
  function petal(o,yaw,e0,e1,L,w,ca,cb,{fr=null,off=0}={}){ const d=V(sin(yaw),0,cos(yaw)), s=V(cos(yaw),0,-sin(yaw)), g=w.length-1; let y=0,h=off, pr=null;
    for(let i=0;i<=g;i++){ const u=i/g, e=e0+(e1-e0)*u; if(i){ h+=cos(e)*L/g; y+=sin(e)*L/g; } const up=V(0,cos(e),0).addScaledVector(d,-sin(e)), c=V(0,y,0).addScaledVector(d,h);
      const q=[c.clone().addScaledVector(s,-w[i]),c.clone().addScaledVector(s,w[i])], n=[up.clone().addScaledVector(s,.45).normalize(),up.clone().addScaledVector(s,-.45).normalize()]; if(fr) for(const v of [...q,...n]) v.applyQuaternion(fr); q.forEach(v=>v.add(o)); const k=ca.clone().lerp(cb,u);
      if(pr){ if(pr.w) tri(pr.q[0],q[1],pr.q[1],pr.n[0],n[1],pr.n[1],pr.k,k,pr.k); if(w[i]) tri(pr.q[0],q[0],q[1],pr.n[0],n[0],n[1],pr.k,k,k); } pr={q,n,k,w:w[i]}; } }
  /* 花莖：三角柱，兩節（有一點彎） */
  function tube(a,b,ra,rb,c,bend=0){ const n=3, A=[0,.5,1].map(u=>{ const p=a.clone().lerp(b,u); p.x+=sin(PI*u)*bend; return Array.from({length:n},(_,k)=>{ const t=k/n*PI*2, v=V(cos(t),0,sin(t)); return [p.clone().addScaledVector(v,ra+(rb-ra)*u),v]; }); });
    for(let i=0;i<2;i++) for(let k=0;k<n;k++){ const [a1,n1]=A[i][k],[a2,n2]=A[i][(k+1)%n],[b1]=A[i+1][k],[b2]=A[i+1][(k+1)%n]; tri(a1,b1,b2,n1,n1,n2,c,c,c); tri(a1,b2,a2,n1,n2,n2,c,c,c); } }
  /* 花蕊：小圓錐頂，法線做成圓的 */
  function dome(o,r,h,c1,c2,fr,n=6,mid=false){ const g=(a,e)=>{ const v=V(cos(a)*cos(e)*r,sin(e)*h,sin(a)*cos(e)*r), q=v.clone().normalize(); if(fr){ v.applyQuaternion(fr); q.applyQuaternion(fr); } return [v.add(o),q]; }, T=g(0,PI/2);
    for(let k=0;k<n;k++){ const a=k/n*PI*2,b=(k+1)/n*PI*2, p=g(a,0),q=g(b,0); if(!mid){ tri(p[0],T[0],q[0],p[1],T[1],q[1],c2,c1,c2); continue; } const s=g(a,.85),t=g(b,.85); tri(p[0],s[0],t[0],p[1],s[1],t[1],c2,c1,c1); tri(p[0],t[0],q[0],p[1],t[1],q[1],c2,c1,c2); tri(s[0],T[0],t[0],s[1],T[1],t[1],c1,c1,c1); } }
  const G1=C('#5d9f45'), G2=C('#86c465'), GD=C('#3f7f3a'), lean=(a=.35)=>{ const t=rr(0,PI*2), k=rr(.05,a); return new THREE.Quaternion().setFromAxisAngle(V(cos(t),0,sin(t)),k); };
  const stemTo=(x,y,z,h,q,s)=>{ const top=V(0,h,0).applyQuaternion(q).add(V(x,y,z)); tube(V(x,y-.01,z),top,.006*s,.005*s,G1,rr(-.008,.008)); return top; };
  const leaf=(o,yaw,e0,e1,L,W,ca=G1,cb=G2)=>petal(o,yaw,e0,e1,L,[W*.12,W*.5,0],ca,cb);
  const b={ R,rr,
    daisy(x,y,z,{s=1,h=.15,c='#ffffff',base='#fff3cf',eye='#f7b92e',n=11,q=lean()}={}){ const o=stemTo(x,y,z,h*s,q,s), ca=C(base), cb=C(c), y0=rr(0,1); for(let i=0;i<n;i++) petal(o,y0+i/n*PI*2,.30+rr(-.06,.06),-.12+rr(-.1,.1),.058*s,[0,.0125*s,.007*s],ca,cb,{fr:q,off:.008*s}); dome(o,.021*s,.016*s,C(eye),C(eye).multiplyScalar(.78),q);
      leaf(V(x,y+h*s*.2,z),rr(0,6.3),.75,-.05,.08*s,.03*s); },
    cosmos(x,y,z,{s=1,h=.19,c='#f58fb4',base='#c9417e',eye='#f9c93f',q=lean()}={}){ const o=stemTo(x,y,z,h*s,q,s), y0=rr(0,1); for(let i=0;i<8;i++) petal(o,y0+i/8*PI*2,.38+rr(-.05,.05),-.08+rr(-.08,.08),.066*s,[0,.024*s,.018*s],C(base),C(c),{fr:q,off:.005*s}); dome(o,.017*s,.014*s,C(eye),C('#c98a1e'),q);
      for(let k=0;k<2;k++) leaf(V(x,y+h*s*(.12+.25*k),z),rr(0,6.3),.9,.2,.075*s,.014*s); },
    tulip(x,y,z,{s=1,h=.17,c='#ef5a5f',base='#ffd9a0',q=lean(.16)}={}){ const o=stemTo(x,y,z,h*s,q,s*1.25), y0=rr(0,1); for(const [k,off] of [[0,.004],[1,.007]]) for(let i=0;i<3;i++) petal(o,y0+(i+k*.5)/3*PI*2,.40,1.78+.08*k,.10*s,[.012*s,.035*s,.031*s,0],C(base).lerp(C(c),.55),C(c).lerp(C('#ffffff'),k?.20:.05),{fr:q,off:off*s});
      for(const k of [0,1]) petal(V(x,y,z),y0+k*2.8+rr(-.4,.4),1.45,.75,.15*s,[.010*s,.017*s,0],C('#4f9a5a'),C('#8fcf8a')); },
    lavender(x,y,z,{s=1,h=.2,c='#8d6fd6',q=lean(.22)}={}){ const o=stemTo(x,y,z,h*s,q,s*.8), a=V(x,y,z), ca=C(c).multiplyScalar(.8), cb=C(c).lerp(C('#ffffff'),.35); for(let j=0;j<5;j++){ const p=a.clone().lerp(o,.56+j*.105), w=1-.1*j; for(let i=0;i<3;i++) petal(p,j*1.05+i/3*PI*2,.95,.35,.034*s*w,[0,.016*s*w,0],ca,cb,{fr:q}); } petal(o,0,1.5,1.5,.028*s,[.009*s,0],ca,cb); for(let k=0;k<2;k++) leaf(a,rr(0,6.3),1.25,.75,.09*s,.014*s,C('#7fa27a'),C('#a9c6a0')); },
    camellia(o,q,{s=1,c='#ff8fb0',base='#d9527f'}={}){ const y0=rr(0,6.3); for(const [n,e0,e1,L,W,k] of [[6,.35,.0,.052,.024,0],[4,.80,.6,.040,.021,.3],[3,1.15,1.3,.030,.016,.55]]) for(let i=0;i<n;i++) petal(o,y0+k+i/n*PI*2,e0,e1,L*s,[0,W*s,W*.62*s],C(base),C(c).lerp(C('#ffffff'),k*.5),{fr:q,off:.002*s}); dome(o,.010*s,.014*s,C('#ffd45e'),C('#e9a72e'),q,4); },
    lily(x,y,z,{s=1,c='#ffd3e4',base='#ff8db8'}={}){ const o=V(x,y,z), y0=rr(0,1); for(const [n,e0,e1,L,W,k] of [[9,.12,.42,.090,.018,0],[7,.62,.85,.078,.017,.35],[5,1.05,1.25,.062,.014,.1]]) for(let i=0;i<n;i++) petal(o,y0+k+i/n*PI*2,e0,e1,L*s,[W*.35*s,W*s,W*.85*s,0],C('#fff4f8'),C(k===0?base:c)); dome(o.clone().add(V(0,.012*s,0)),.018*s,.03*s,C('#ffe27a'),C('#f0a92b'),null,6); },
    /* 睡蓮葉：有缺口、有葉脈的圓葉 */
    pad(x,y,z,r,yaw=0){ const n=14, c=V(x,y+.002,z), up=V(0,1,0), a0=yaw+.22, a1=yaw+PI*2-.22, e=C('#8ccc70'), f=C('#66b356'), m=C('#3f8f49'), p=t=>V(x+cos(t)*r,y+.008,z+sin(t)*r); for(let i=0;i<n;i++) tri(c,p(a0+(a1-a0)*(i+1)/n),p(a0+(a1-a0)*i/n),up,up,up,m,i%2?e:f,i%2?f:e); },
    tuft(x,y,z,{s=1,n=6,c='#6fb04e'}={}){ for(let i=0;i<n;i++) petal(V(x+rr(-.012,.012),y,z+rr(-.012,.012)),i/n*PI*2+rr(-.4,.4),1.4,rr(.4,.9),rr(.07,.12)*s,[.006*s,.005*s,0],C(c).multiplyScalar(.8),C(c).lerp(C('#d6ee9a'),.35)); },
    /* 灌木：深色的底＋一片片葉子朝外，表面開山茶花 */
    bush(x,y,z,r,{c=['#ff8fb0','#ffffff'],n=4,leaves=44}={}){ const o=V(x,y+r*.72,z); dome(V(x,y,z),r*.80,r*1.24,GD.clone().lerp(G1,.25),GD,null,8,true); for(let i=0;i<leaves;i++){ const t=i*2.39996, u=.02+.96*i/leaves, e=Math.asin(1-u*1.5), q=V(cos(t)*cos(e),sin(e),sin(t)*cos(e)), p=o.clone().add(V(q.x*r*.74,q.y*r*.64,q.z*r*.74)); if(p.y<y+.012) p.y=y+.012; petal(p,Math.atan2(q.x,q.z)+rr(-.7,.7),Math.max(.35,e*.8+.45),Math.max(-.5,e*.8-.45),r*.62,[0,r*.21,0],G1,rr(0,1)<.5?G2:C('#a3d67c')); }
      for(let i=0;i<n;i++){ const t=i/n*PI*2+rr(-.3,.3)+.5, e=i%3===0?1.0:rr(.35,.75), q=V(cos(t)*cos(e),sin(e),sin(t)*cos(e)), p=o.clone().add(V(q.x*r*1.0,q.y*r*.86,q.z*r*1.0)); b.camellia(p,new THREE.Quaternion().setFromUnitVectors(V(0,1,0),q),{s:r/.13*.95,c:c[i%c.length],base:C(c[i%c.length]).multiplyScalar(.82).lerp(C('#ff7fa0'),.18).getStyle()}); } },
    done(){ const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(K,3)); const m=add(new THREE.Mesh(g,MAT())); m.name='花'; m.userData.noBake=1; m.userData.noCheck=1; return m; } };
  return b; }
/* 錦鯉：身體有色塊、兩片胸鰭、分叉的尾巴；頭朝 -z */
export function koi(parent,x,y,z,c1,c2,k=1){ const e=new THREE.SphereGeometry(.05,10,7).toNonIndexed(), p=e.attributes.position, P=[], K=[], a=C(c1), b2=C(c2);   // 身體＋鰭＋眼睛併成一個模型
  for(let i=0;i<p.count;i++){ const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i)/.05, w=1-.45*Math.max(0,Z); P.push(X*.62*w,Y*.5*w,Z*.095); const q=sin(Z*5.5+X*60)+.5*sin(X*90+2)>.15?a:b2; K.push(q.r,q.g,q.b); }
  const fin=(pts,c)=>{ const q=C(c); P.push(...pts); for(let i=0;i<pts.length/3;i++) K.push(q.r,q.g,q.b); };
  for(const s of [-1,1]){ fin([0,.004,.085, s*.012,.004,.12, s*.038,.004,.155, 0,.004,.085, s*.038,.004,.155, 0,.004,.125],c1); fin([s*.022,.004,-.035, s*.062,.002,-.012, s*.03,.004,.0],c2==='#ffffff'?'#fff2e6':c2); fin([s*.014,.022,-.072, s*.02,.022,-.066, s*.014,.022,-.062],'#2b2b2b'); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(K,3)); g.computeVertexNormals(); { const n=g.attributes.normal, en=new THREE.Vector3(); for(let i=0;i<p.count;i++){ en.set(P[i*3]/.62,P[i*3+1]/.5,P[i*3+2]*.28).normalize(); n.setXYZ(i,en.x,en.y,en.z); } }
  const m=new THREE.Mesh(g,MAT()); m.position.set(x,y,z); m.scale.setScalar(k); parent.add(m); return m; }
/* 一排開花的灌木 */
export function flowerHedge(b,x0,z0,x1,z1,c,k=1,y=.09){ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.round(L/(.2*k))); for(let i=0;i<=n;i++){ const t=i/n; b.bush(x0+(x1-x0)*t,y,z0+(z1-z0)*t,(.125+.012*(i%2))*k,{c,n:4}); } }
