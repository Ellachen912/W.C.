/* 01-02 麵包店六種麵包（家長從平面圖選 1、3、5、7、10、11；平面圖在分支 bread-preview-0102）。
   原點＝麵包中心，+z＝正面（麵包的上面）、+y＝往嘴巴的那一邊。尺寸是人物自己的比例。
   stages：完整 → 自己咬一口 → 對方咬一口 → 剩一小塊（之後吃光）。edge＝每個樣子靠嘴巴那一邊有多高。同一個樣子合併成一個模型（頂點上色）。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
const {sin,cos,PI,sqrt,max,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
let MAT; const mat=()=>MAT??=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.6});
const rnd=i=>{ const x=sin(i*91.7+4.3)*43758.5453; return x-Math.floor(x); };
const CRUST='#dc9a45', DEEP='#b8702a', LIGHT='#f0c476', CRUMB='#fbe9c4';
/* 一塊：形狀、顏色、中心；咬到的點往中心推成凹口；中心在咬口裡就整塊拿掉。out＝咬口放大一點（表面那層才不會和裡面重疊） */
const part=(geo,col,{at=[0,0,0],rot=[0,0,0],s=[1,1,1],c=null,out=1,inner=CRUMB}={})=>({geo,col,m:new THREE.Matrix4().compose(V(...at),new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),V(...s)),c:c?V(...c):V(...at),out,inner});
function solid(p,bites){ for(const b of bites) if(p.c.distanceTo(b.c)<b.r*p.out) return null; const g=p.geo.clone().applyMatrix4(p.m), P=g.attributes.position, n=P.count, a=new Float32Array(n*3), C=new THREE.Color(p.col), I=new THREE.Color(p.inner), q=V(), d=V(), e=V(); let cut=false;
  for(let i=0;i<n;i++){ q.fromBufferAttribute(P,i); let k=C; for(const b of bites){ const r=b.r*p.out; if(q.distanceTo(b.c)>=r) continue; d.copy(p.c).sub(q); const L=d.length(); if(L<1e-6) continue; d.divideScalar(L); e.copy(q).sub(b.c); const h=e.dot(d); q.addScaledVector(d,-h+sqrt(max(0,h*h-e.lengthSq()+r*r))); k=I; cut=true; } P.setXYZ(i,q.x,q.y,q.z); a.set([k.r,k.g,k.b],i*3); }
  g.setAttribute('color',new THREE.BufferAttribute(a,3)); g.deleteAttribute('uv'); if(cut) g.computeVertexNormals(); const o=g.index?g.toNonIndexed():g; return o; }
const ball=(w=32,h=22)=>new THREE.SphereGeometry(1,w,h);
const tube=(pts,r,seg=24,k=6)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),seg,r,k);
/* 貼在圓弧表面的線：切成一小節一小節，咬到的那幾節拿掉 */
const line=(pts,r,col,every=3)=>{ const L=[]; for(let i=0;i<pts.length-1;i+=every){ const q=pts.slice(i,i+every+1); if(q.length<2) break; const m=q[q.length>>1]; L.push(part(tube(q,r,(q.length-1)*2),col,{c:[m.x,m.y,m.z],out:1.08})); } return L; };

const BREAD={
  /* 1 菠蘿麵包：格子紋 */
  pineapple(){ const A=.066,B=.060,D=.040, z=(x,y,k=1.05)=>D*k*sqrt(max(0,1-(x/(A*1.02))**2-(y/(B*1.02))**2)), L=[part(ball(),CRUST,{s:[A,B,D*.92]}),part(new THREE.SphereGeometry(1,36,16,0,2*PI,0,PI*.44),'#f7d96b',{rot:[PI/2,0,0],s:[A*1.02,D*1.05,B*1.02],c:[0,0,0],out:1.05,inner:'#fdf0b8'})];
    for(const s of [-1,1]) for(const o of [-.066,-.033,0,.033,.066]){ const pts=[]; for(let i=0;i<=24;i++){ const u=(i/24-.5)*.15, x=(u+o)*.7071, y=s*(u-o)*.7071; if((x/A)**2+(y/B)**2<.90) pts.push(V(x,y,z(x,y))); } if(pts.length>3) L.push(...line(pts,.0023,'#c98f22')); }
    return {L,w:A,top:B,tilt:.55}; },
  /* 3 肉鬆麵包：圓形 */
  floss(){ const A=.064,B=.061,D=.042, L=[part(ball(),CRUST,{s:[A,B,D]}),part(ball(28,18),'#e7b052',{at:[0,0,D*.34],s:[A*.84,B*.84,D*.78],c:[0,0,0],out:1.05})], G=new THREE.CapsuleGeometry(.0022,.011,2,5);
    for(let i=0;i<150;i++){ const a=i*2.39996, r=sqrt((i+.5)/150)*.88, x=A*r*cos(a), y=B*r*sin(a); L.push(part(G,['#a8641f','#f3cd74','#c98a35','#dba14a'][i%4],{at:[x,y,D*.34+D*.80*sqrt(max(0,1-r*r))+.002],rot:[(rnd(i)-.5)*1.3,(rnd(i+300)-.5)*.9,rnd(i+600)*PI],out:1.08})); }
    return {L,w:A,top:B,tilt:.45}; },
  /* 5 可頌：彎月形，一節一節 */
  croissant(){ const L=[], R=.056, N=9; for(let i=0;i<N;i++){ const u=i/(N-1)*2-1, a=PI/2-u*1.42, k=1-.70*abs(u)**1.7, x=R*1.12*cos(a), y=R*1.05*sin(a)-.030, r=.029*k+.003; L.push(part(ball(20,14),i%2?CRUST:'#e3a552',{at:[x,y,0],rot:[0,0,a-PI/2],s:[.0165,r*1.10,r*1.02]}));
      if(i<N-1){ const v=(i+.5)/(N-1)*2-1, b=PI/2-v*1.42, q=1-.70*abs(v)**1.7; L.push(part(new THREE.TorusGeometry(1,.10,6,24),'#f6d692',{at:[R*1.12*cos(b),R*1.05*sin(b)-.030,0],rot:[0,PI/2,0],s:[1,1,1]})); const t=L.at(-1), rr=.0265*q+.002; t.m.compose(V(R*1.12*cos(b),R*1.05*sin(b)-.030,0),new THREE.Quaternion().setFromAxisAngle(V(0,0,1),b-PI/2).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),PI/2)),V(rr,rr*1.06,rr)); } }
    return {L,w:.056,top:.058,tilt:.18,mid:.022}; },
  /* 7 肉桂捲：白糖霜 */
  cinnamon(){ const R=.063, D=.021, L=[part(new THREE.CylinderGeometry(R*.97,R*.97,D*1.9,40,3),CRUST,{rot:[PI/2,0,0]})], turn=2.6, pts=[], sp=[]; const at=(u,k=0)=>{ const a=u*turn*2*PI+.6, r=.006+(R-.011-.006)*u+k; return V(r*cos(a),r*sin(a),0); };
    for(let i=0;i<=84;i++){ const u=i/84, p=at(u); p.z=D*.92; pts.push(p); const q=at(u,.0092); q.z=D*1.12; sp.push(q); } L.push(...line(pts,.0102,'#e6ab59',4),...line(sp.slice(0,-8),.0034,'#a4521f',4));
    const ice=(y0,f)=>{ const q=[]; for(let i=0;i<=20;i++){ const x=(i/20-.5)*.094; q.push(V(x,y0+.011*sin(i*.62+f),D*.92+.0105)); } L.push(...line(q,.0046,'#fffaf0',2)); }; ice(.024,0); ice(-.020,2.2); ice(.002,4);
    return {L,w:R,top:R,tilt:.42}; },
  /* 10 蛋撻：圓邊塔皮 */
  tart(){ const P=[[0,-.030],[.044,-.030],[.047,-.027],[.064,.014],[.066,.018],[.064,.022],[.059,.022],[.056,.017]], L=[part(new THREE.LatheGeometry(P.map(([x,y])=>new THREE.Vector2(x,y)),44),'#e2a94f',{rot:[PI/2,0,0],inner:'#f3d79c'}),part(new THREE.TorusGeometry(.0615,.0052,10,44),LIGHT,{at:[0,0,.0195],c:[0,0,0],inner:'#f3d79c'}),part(new THREE.SphereGeometry(1,36,10,0,2*PI,0,PI/2),'#f6c43a',{at:[0,0,.014],rot:[PI/2,0,0],s:[.0575,.0075,.0575],c:[0,0,-.004],inner:'#ffe08a',out:1.02})];
    for(let i=0;i<22;i++){ const a=i/22*2*PI; L.push(part(tube([V(.0475*cos(a),.0475*sin(a),-.026),V(.0645*cos(a),.0645*sin(a),.013)],.0020,2,5),'#c98a35',{c:[.056*cos(a),.056*sin(a),-.006],out:1.08})); }
    L.push(part(ball(12,8),'#fff4c0',{at:[-.024,.024,.0205],rot:[0,0,.75],s:[.015,.0038,.0016]})); return {L,w:.064,top:.065,tilt:.62}; },
  /* 11 蘋果派：長方形、格子酥皮 */
  applePie(){ const W=.070,H=.050,D=.017, L=[part(new THREE.BoxGeometry(W*1.9,H*1.9,D*1.5,16,12,3),'#d99a48',{at:[0,0,-.004]}),part(new THREE.BoxGeometry(W*1.72,H*1.72,.006,16,12,1),'#b9631f',{at:[0,0,D*.62],c:[0,0,0],inner:'#e39a4a',out:1.03})], seg=(x0,y0,x1,y1,z,r,col)=>{ const n=max(2,Math.round(Math.hypot(x1-x0,y1-y0)/.011)), a=Math.atan2(y1-y0,x1-x0), l=Math.hypot(x1-x0,y1-y0)/n; for(let i=0;i<n;i++){ const u=(i+.5)/n; L.push(part(new THREE.CapsuleGeometry(r,l,2,6),col,{at:[x0+(x1-x0)*u,y0+(y1-y0)*u,z],rot:[0,0,a-PI/2],s:[1,1,.62],out:1.04})); } };
    /* 斜格子：剪在長方形裡面 */
    for(const s of [-1,1]) for(let o=-.108;o<=.109;o+=.027){ const X=W*.84,Y=H*.84; let a=max(-X,(-Y-o)*s), b=Math.min(X,(Y-o)*s); if(s<0){ a=max(-X,-(Y-o)); b=Math.min(X,-(-Y-o)); } if(b-a<.008) continue; seg(a,s*a+o,b,s*b+o,D*.86+(s>0?.0016:0),.0043,s>0?'#f3ca80':LIGHT); }
    for(const [x0,y0,x1,y1] of [[-W,-H,W,-H],[-W,H,W,H],[-W,-H,-W,H],[W,-H,W,H]]) seg(x0*.94,y0*.94,x1*.94,y1*.94,D*.50,.0088,'#e8b055');
    return {L,w:W,top:H+.004,tilt:.42}; },
};
export const BREADS=Object.keys(BREAD), BREAD_NAMES=['菠蘿麵包','肉鬆麵包','可頌','肉桂捲','蛋撻','蘋果派'];
/* side：對方在哪一邊（＋1＝自己的左手邊），對方咬的那一口在那一邊 */
export function makeBread(name,side=1,only=false){ const B=BREAD[name](), g=new THREE.Group(), T=B.top, m=B.mid||0;
  const own={c:V(0,T+.006,.004),r:m?.030:.038}, his=m?{c:V(side*.062,-.030,0),r:.026}:{c:V(side*B.w*.70,T*.80+.004,.004),r:.033}, most=m?{c:V(side*.050,.022,0),r:.066}:{c:V(side*.022,T+.030,0),r:T+.018};
  const stages=(only?[[]]:[[],[own],[own,his],[most]]).map(b=>{ const L=B.L.map(p=>solid(p,b)).filter(Boolean), o=new THREE.Mesh(mergeGeometries(L),mat()); L.forEach(x=>x.dispose()); o.castShadow=true; const q=new THREE.Group(); q.add(o); g.add(q); return q; }); B.L.forEach(p=>p.geo.dispose());
  const f={g,stages,name,w:B.w,top:T,tilt:B.tilt,edge:[T,T-(m?.024:.032),T-(m?.024:.032),.012],bite:n=>stages.forEach((x,i)=>{ x.visible=i===n; })}; f.bite(0); return f; }
/* 挑選畫面用：斜斜放著，看得到上面和旁邊 */
export function breadThumb(name){ const f=makeBread(name,1,true), g=new THREE.Group(); f.g.rotation.x=-f.tilt-.28; g.add(f.g); return g; }
