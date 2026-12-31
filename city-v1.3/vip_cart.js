/* 12-31 菜園推車（家長同意的分鏡）：採完待機 → 小朋友點推車 → 小跑步過去，輪流放進右邊的空袋子（往上疊）→ 小花
   → 三袋都滿：整台推車有提示特效，再點一次 → 兩人推進倉庫，門滑開、關上 → 超開心。一直沒點就一直等，不自己做下去。
   withCart(動作, 設定)：接在原本採收動作的 hold 後面。位置都寫菜園座標（lot），st() 換成舞台座標。
   第幾袋＝globalThis.__cartN（0～2），放好才加一；推進倉庫後歸零。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min,hypot}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), D2=PI/180, OUT={m:-1,a:1};
const CX=-1.638, CZ=.62, SLOT=[.055,-.115,-.285], SX=CX+.082, FLOOR=.239, JOG=.42, FULL='carrot3 tomato'.split(' ');
export const cartN=()=>min(2,globalThis.__cartN||0);
const len=L=>L.slice(1).reduce((s,p,i)=>s+hypot(p[0]-L[i][0],p[1]-L[i][1]),0);

/* ---------- 提示特效：柔和、淡淡的。東西外圍一圈暖黃光慢慢變亮變暗，上面一顆小木星輕輕跳；點下去往外散開 ---------- */
let halo=null; const haloTex=()=>{ if(halo) return halo; const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'), r=g.createRadialGradient(64,64,6,64,64,64); r.addColorStop(0,'rgba(255,236,180,.85)'); r.addColorStop(.45,'rgba(255,224,150,.38)'); r.addColorStop(1,'rgba(255,220,140,0)'); g.fillStyle=r; g.fillRect(0,0,128,128); halo=new THREE.CanvasTexture(c); halo.colorSpace=THREE.SRGBColorSpace; return halo; };
function makeHint(target,center,size,jup){   // jup：小木星在哪裡跳、多大
    // target：要亮的東西（會做一層淡淡的外框）
  const g=new THREE.Group(), line=new THREE.MeshBasicMaterial({color:'#ffe3a1',side:THREE.BackSide,transparent:true,opacity:0,depthWrite:false}), shell=new THREE.Group();
  for(const o of target){ const c=o.clone(true); c.traverse(m=>{ if(m.isMesh){ m.material=line; m.castShadow=m.receiveShadow=false; } }); shell.add(c); } g.add(shell);
  const h=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex(),transparent:true,opacity:0,depthWrite:false,depthTest:false})); h.renderOrder=5; h.position.copy(center); h.scale.setScalar(size); g.add(h);
  const ring=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTex(),transparent:true,opacity:0,depthWrite:false})); ring.position.copy(center); g.add(ring);
  const jc=document.createElement('canvas'); jc.width=64; jc.height=64; const x=jc.getContext('2d'); ['#f3dcb8','#d9a066','#f0d2a4','#c98a55','#f3dcb8','#d9a066','#efd0a0','#e3b885'].forEach((c,i)=>{ x.fillStyle=c; x.fillRect(0,i*8,64,8); }); const jt=new THREE.CanvasTexture(jc); jt.colorSpace=THREE.SRGBColorSpace;
  const j=new THREE.Mesh(new THREE.SphereGeometry(.040,18,12),new THREE.MeshStandardMaterial({map:jt,roughness:.7,emissive:'#ffcf80',emissiveIntensity:.25})); j.rotation.z=.25; g.add(j);
  g.visible=false; return {jup,g,shell,line,h,ring,j,center,size}; }
function hintAt(F,w,s,burst){ const b=.5-.5*cos(s*2*PI/2.6), late=E(10,11,s); F.g.visible=w>.01||(burst>0&&burst<1); if(!F.g.visible) return;
  F.line.opacity=w*(.42+.30*b); F.shell.children.forEach(o=>{ o.userData.p0??=o.position.clone(); o.userData.s0??=o.scale.clone(); const k=F.size>.8?1.03+.01*b:1.07+.02*b; o.scale.copy(o.userData.s0).multiplyScalar(k); o.position.copy(o.userData.p0).lerp(F.center,1-k); });
  F.h.material.opacity=w*(F.size>.8?.30+.20*b:.55+.30*b); F.h.scale.setScalar(F.size*(1+.05*b)); const J=Math.abs(sin(s*PI/1.1)); F.j.visible=w>.02; F.j.scale.setScalar(max(.001,w)*F.jup[3]); F.j.position.set(F.jup[0],F.jup[1]+(.024+.030*late)*J,F.jup[2]); F.j.rotation.y=s*1.2;
  const u=min(1,max(0,burst)); F.ring.material.opacity=burst>0&&burst<1?.38*(1-u):0; F.ring.scale.setScalar(F.size*(.9+.9*u)); }

/* cfg：o 舞台原點、r 舞台方向、side 從南邊來 1／北邊來 -1、via 走過去經過的點、mode two 各拿一個｜one 市長拿｜basket 籃子、kind 放進袋子的種類、items(P) 手上的東西、start(P,H) 東西現在在哪裡 */
export function withCart(make,cfg){ const f=()=>deliver(make(),cfg); f.soft=true; return f; }
function deliver(d,C){
  const n=cartN(), last=n===2, H0=d.hold, c=cos(C.r||0), s=sin(C.r||0), r=C.r||0, S0=C.side;
  const st=([x,z])=>{ const a=x-C.o[0], b=z-C.o[1]; return [a*c-b*s,a*s+b*c]; }, lot=([x,z])=>[C.o[0]+x*c+z*s,C.o[1]-x*s+z*c], st3=(x,y,z)=>{ const [a,b]=st([x,z]); return V(a,y,b); }, Y=a=>a-r;
  /* 原本採收動作在待機以後的安排都拿掉，換成下面的 */
  const cut=L=>L.filter(e=>(e.t0??e[0])<=H0+.01); for(const g of ['move','look','face','fx','nod','lean','squat','twist','tilt','jump']) if(d[g]) for(const k in d[g]) d[g][k]=cut(d[g][k]); for(const k in d.hands) d.hands[k]=d.hands[k].map(cut); d.jump??={m:[],a:[]}; d.nod??={m:[],a:[]}; d.lean??={m:[],a:[]}; d.squat??={m:[],a:[]};
  const end0=k=>{ const e=d.move[k].at(-1); return e.length>4?lot([e[2],e[3]]):lot([e[0],e[1]]); }, at0={m:end0('m'),a:end0('a')}, now=k=>at0[k];
  const two=C.mode==='two', bask=C.mode==='basket', sz=CZ+SLOT[n], P=[CX+.305,sz], Q=[CX+.345,sz+S0*.35], R=[CX+.320,sz-S0*.36], FACE=-PI/2;
  const M=d.move, L=d.look, H=d.hands, F=d.face, X=d.fx, W={m:[],a:[]}, runs={m:[],a:[]}, go=(k,t0,pts,yaw,v=JOG,run=1)=>{ const t1=t0+len(pts)/v+.25; M[k].push({t0,t1,curve:pts.map(st),yaw:Y(yaw),steady:true}); if(run) runs[k].push([t0,t1]); return t1; };
  const sackP=()=>st3(SX,FLOOR+.10,sz), G1=H0+(two?.35:1.15), pm=[now('m'),...C.via,P], pa=[now('a'),...C.via,Q];
  const A1=go('m',G1,pm,FACE), AQ=go('a',max(G1+.5,A1-len(pa)/JOG+.35),pa,FACE);
  const Lm=A1+.05, Dm=Lm+.85, dropN=bask?3:1, DmE=Dm+(dropN-1)*.20+.25;
  let Da=0, La=0; if(two){ M.m.push([DmE+.15,DmE+1.0,...st(R),Y(-PI/2-S0*.35),1]); const A2=DmE+.75; M.a.push([A2,A2+.95,...st([P[0]+.004,sz]),Y(FACE),1]); La=max(A2+.95,AQ+.3)+.05; Da=La+.80; }
  const SEE=(two?Da+.25:DmE)+.35, DONE=SEE+2.1, HOP=bask?DONE:null, H2=last?DONE+(bask?2.0:.7):null;
  /* 看哪裡 */
  for(const k of ['m','a']){ const mine=k==='m'; L[k].push([H0+.05,()=>st3(CX,.35,CZ)],[G1+.6,null],[(mine?A1:AQ)-.4,sackP],[SEE+.55,'mate'],[SEE+1.5,()=>HH().front(k,0,.64,1.5)]); F[k].push([H0,'smile'],[SEE+.6,'laugh'],[DONE,'smile']); X[k].push([SEE+.6,'flower',null,3]); d.nod[k].push([H0+.02,H0+.2,H0+.22,H0+.45,.10]); }
  if(two) L.m.push([DmE+.6,()=>HH().props.K.pos[1]?.clone()||sackP()],[Da+.3,sackP],[SEE+.55,'mate'],[SEE+1.5,()=>HH().front('m',0,.64,1.5)]), L.m.sort((a,b)=>a[0]-b[0]);
  W.a.push([AQ+.15,two?DmE+.70:SEE+.2]); if(two) W.m.push([DmE+1.05,Da+.2]);
  /* 放：市長踮腳往前伸；Avery 比較矮，跳一下放進去 */
  d.lean.m.push([Lm+.1,Lm+.6,DmE,DmE+.5,.26]); if(two){ d.lean.a.push([La+.1,La+.55,Da+.1,Da+.5,.16]); d.squat.a.push([La+.12,La+.36,La+.38,La+.54,.30],[Da+.18,Da+.32,Da+.36,Da+.62,.22]); d.jump.a.push([La+.42,La+.70,Da-.02,Da+.26,1.05]); }
  const toe=d.toe; d.toe=(k,t)=>(k==='m'?.045*IN(Lm+.15,Lm+.6,DmE,DmE+.35,t):0)+(toe?.(k,t)||0);
  /* 手 */
  const hold=(k,i,j)=>t=>{ const K=HH().props.K, p=K.pos[j]; if(!p) return HH().front(k,(i?-1:1)*.1,.38,.22); const y=HH().pos(k,t).yaw, w=K.wide, g=i?-1:1; return p.clone().add(V(g*w*cos(y)-.012*sin(y),K.low,-g*w*sin(y)-.012*cos(y))); };
  if(two){ for(const [k,j,a,b] of [['m',0,Lm,Dm],['a',1,La,Da]]) for(const i of [0,1]) H[k][i].push([a,a+.10,hold(k,i,j)],[b+.04,b+.45,null]); }
  else { for(const i of [0,1]){ H.a[i].push([H0+.55,H0+1.0,null]); H.m[i].push([H0+.10,H0+.60,hold('m',i,0)]); H.m[i].push(bask?[DONE+.35,DONE+.8,null]:[Dm+.04,Dm+.45,null]); } M.m.push([H0+.02,H0+.6,...st(now('m')),Y((()=>{ const [a,b]=now('m'), [e,f]=now('a'); return Math.atan2(e-a,f-b); })()*.7)]); M.m.sort((a,b)=>(a.t0??a[0])-(b.t0??b[0])); if(M.m[0].length>3){ const i=M.m.findIndex(e=>e.length===3); M.m.unshift(...M.m.splice(i,1)); } }
  /* ---------- 三袋都滿：推進倉庫 ---------- */
  let T={}, SEC=DONE+(bask?1.6:.5), exit=[[-1.10,1.05],[-1.06,1.50],[-.50,2.25],[0,2.95]];
  const handZ=CZ+.49, IN_Z=2.24, bx={m:CX-.158,a:CX+.158};
  if(last){ const pm0=two?R:P, pa0=two?P:Q, t=H2+.35;
    const B1=go('m',t,[pm0,[CX+.66,pm0[1]+.04],[CX+.55,1.12],[CX+.18,1.42],[bx.m,1.36],[bx.m,handZ]],PI), B2=go('a',max(t+1.1,B1-1.6),[pa0,[CX+.52,max(.80,pa0[1])],[CX+.40,1.28],[bx.a,1.32],[bx.a,handZ]],PI), B=max(B1,B2);
    const PS=B+1.35, PE=go('m',PS,[[bx.m,handZ],[bx.m,handZ-IN_Z]],PI,.31,0); go('a',PS,[[bx.a,handZ],[bx.a,handZ-IN_Z]],PI,.31,0);
    const OUTT=PE+1.05; for(const k of ['m','a']) M[k].push([PE+.25,PE+1.0,...st([bx[k],handZ-IN_Z]),Y(OUT[k]*.05)]);
    const e1=go('m',OUTT,[[bx.m,handZ-IN_Z],[bx.m-.01,-.95],[bx.m-.03,-.46]],10*D2,.26,0); go('a',OUTT,[[bx.a,handZ-IN_Z],[bx.a+.01,-.95],[bx.a+.03,-.44]],10*D2,.26,0);
    const CL=e1-.1, JOY=CL+1.35; SEC=JOY+3.0; exit=[[-1.12,.20],[-1.06,1.50],[-.50,2.25],[0,2.95]];
    T={B,PS,PE,OUTT,e1,CL,JOY};
    for(const k of ['m','a']){ const bar=(i,t)=>{ const g=HH().props.K.G, y=.155+(i?0:.004); return HH().S.worldToLocal(g.localToWorld(V(OUT[k]*.150,y+.012,i?.345:.385))); };
      for(const i of [0,1]) H[k][i].push([B-.05,B+.45,t=>bar(i,t)],[PE+.10,PE+.5,null]);
      L[k].push([DONE+.1,'mate'],[H2+.05,()=>st3(CX,.35,CZ)],[H2+1.2,null],[B+.35,'mate'],[B+1.0,()=>st3(CX,.38,-1.0)],[PE+.2,null],[OUTT+.8,()=>HH().front(k,0,.62,1.5)],[CL+.1,'mate'],[JOY+1.2,()=>HH().front(k,0,.64,1.5)]);
      d.nod[k].push([B+.55,B+.8,B+.82,B+1.1,.12]); d.lean[k].push([PS-.2,PS+.4,PE-.3,PE+.2,.17]); F[k].push([PS,'focus'],[PS+2.4,'smile'],[JOY-.05,'laugh'],[JOY+2.6,'smile']); X[k].push([JOY,'joystar',[0,1]]); W[k].push([DONE+(bask?1.35:.05),H2+.4]); }
    const hop=d.hop; d.hop=(k,t)=>{ const z=lot([HH().pos(k,t).x,HH().pos(k,t).z])[1]; return (hop?.(k,t)||0)+(t>PS&&t<CL?.032*(1-THREE.MathUtils.smoothstep(z,-1.0,-.93)):0); }; }
  /* ---------- 合起來 ---------- */
  const sway=d.sway, run=d.run, actor=d.actor, build=d.build, props=d.props, end=d.end;
  d.holds=last?[H0,H2]:[H0]; d.seconds=SEC; d.hopEnd=HOP; d.camF??=1.7; d.leanMax=max(d.leanMax||0,.42);
  d.sway=(k,t)=>{ if(t<=H0) return sway?.(k,t); const w=sway?.(k,H0); if(w&&t<H0+.35) return [w[0]*(1-E(H0,H0+.35,t)),w[1]+t-H0]; for(const [a,b] of W[k]) if(t>a&&t<b) return [IN(a,a+.5,b-.5,b,t),t-a+(HH().holdT||0)]; return null; };
  d.run=(k,t,q)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.30,b-.45,b-.05,t); return run?.(k,t,q)||0; };
  d.actor=(k,t,A,h,K)=>{ if(t<=H0) return actor?.(k,t,A,h,K); if(k==='m'&&A.out.jupiter) aside(A.out,1-E(SEC-1.2,SEC-.2,t)); };
  d.build=(S,h,K)=>{ const p=build(S,h,K)||{}, G=h.lot?.getObjectByName('菜園推車'), U=G?.userData, door=h.lot?.getObjectByName('倉庫門'); p.K={G,U,door,pos:[],wide:C.wide||.075,low:C.low||0,done:false}; if(!G) return p;
    clearInterval(U.back); G.visible=true; G.scale.setScalar(1); G.position.set(...U.home); door?.userData.open(0); U.wheels.forEach(w=>w.rotation.x=0);
    for(let j=0;j<3;j++){ if(j>=n) U.clear(j); else if(!U.slots[j].crops.children.length) U.fill(j,FULL[j]); if(j<n) U.slots[j].crops.children.forEach(o=>o.visible=true); }
    p.K.fin=U.fill(n,C.kind); G.updateWorldMatrix(true,true);
    if(C.mode==='one'){ const I=new THREE.Group(), c0=p.K.fin.reduce((v,o)=>v.add(o.position),V()).multiplyScalar(1/p.K.fin.length); p.K.fin.forEach(o=>{ const q=o.clone(true); q.visible=true; q.position.sub(c0); I.add(q); }); I.visible=false; S.add(I); p.K.I=I; p.K.c0=c0; }
    const bag=U.slots[n]; p.K.h1=makeHint([bag.bag],V(0,.075,0),.50,[0,.245,0,1.35]); bag.g.add(p.K.h1.g); if(last){ const all=[U.cart,...U.sacks.map(q=>{ const o=q.bag.clone(true); o.position.add(q.g.position); return o; })]; p.K.h2=makeHint(all,V(0,.20,-.10),1.05,[-.12,.50,.13,1.1]); G.add(p.K.h2.g); }
    return p; };
  const inS=o=>HH().S.worldToLocal(o.getWorldPosition(V()));
  d.props=(t,h,K0,p)=>{ props(min(t,H0),h,K0,p); const K=p.K, G=K.G; if(!G||!PP().m?.on||!PP().a?.on) return; const U=K.U, hs=h.S;
    /* 提示特效 */
    const at1=t>=H0-.001&&!(h.goN>0), s1=h.hT||0; hintAt(K.h1,at1?E(.2,1.2,s1):(1-E(H0,H0+.3,t))*(t>=H0?1:0),at1?s1:1.3,t>H0?(t-H0)/.55:0);
    if(K.h2){ const at2=t>=H2-.001&&!(h.goN>1); hintAt(K.h2,at2?E(.2,1.2,s1):t>=H2?1-E(H2,H2+.3,t):0,at2?s1:1.3,t>H2?(t-H2)/.55:0); }
    const wob=T0=>t>T0&&t<T0+1?-.10*Math.exp(-(t-T0)*5)*cos((t-T0)*20):0;
    if(t>H0){
      const above=j=>inS(K.fin[j]).add(st3(C.o[0]+.045,.13,C.o[1])), body=(k,v)=>hs.worldToLocal(PP()[k].body.localToWorld(v));
      const fly=(j,o,p0,q0,A,D,fin)=>{ const u=E(A,A+.62,t), v=min(1,max(0,(t-D)/.22)), a=above(j), f=inS(fin), x=p0.clone().lerp(a,u); if(v>0){ x.x=a.x+(f.x-a.x)*v; x.z=a.z+(f.z-a.z)*v; x.y=a.y+(f.y-a.y)*v*v; } o.position.copy(x); const qf=hs.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(fin.getWorldQuaternion(new THREE.Quaternion())); o.quaternion.copy(q0).slerp(qf,u); return v>=1; };
      let bump=0;
      if(two){ C.items(p).forEach((o,j)=>{ const A=j?La:Lm, D=j?Da:Dm; if(!o) return; if(t>A){ const ok=fly(j,o,o.position.clone(),o.quaternion.clone(),A,D,K.fin[j]); o.visible=!ok; K.fin[j].visible=ok; } K.pos[j]=o.position.clone(); bump+=wob(D+.22); }); }
      else if(C.mode==='one'){ K.from??=C.start(p,h); C.hide(p); const o=K.I, base=K.from.clone().lerp(body('m',V(...C.hold)),E(H0+.10,H0+1.0,t)), f0=V().copy(K.c0), A=Lm, D=Dm, u=E(A,A+.62,t), v=min(1,max(0,(t-D)/.22)), f=hs.worldToLocal(U.slots[n].crops.localToWorld(f0)), a=f.clone().add(st3(C.o[0]+.045,.13,C.o[1])), x=base.clone().lerp(a,u); if(v>0) x.lerpVectors(a,f,v).y=a.y+(f.y-a.y)*v*v;
        const q=hs.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(U.slots[n].crops.getWorldQuaternion(new THREE.Quaternion())); o.position.copy(x); o.quaternion.copy(q); o.visible=v<1; K.fin.forEach(q=>q.visible=v>=1); K.pos[0]=x.clone(); bump=wob(D+.22); }
      else { const B=p.bask, F0=C.items(p); B.updateMatrix(); const inv=B.matrix.clone().invert(), rel=F0.map(o=>[o.position.clone().applyMatrix4(inv),o.quaternion.clone().premultiply(B.quaternion.clone().invert())]);
        const w=E(H0+.15,H0+1.0,t), up=IN(Lm,Lm+.6,DmE+.25,DmE+.8,t), yaw=h.pos('m',t).yaw, bm=body('m',V(0,.235,.315)), tip=st3(SX+.060,FLOOR+.205,sz), x=B.position.clone().lerp(bm,w).lerp(tip,up); B.position.copy(x); const e=new THREE.Euler(0,yaw,0,'YXZ'), q1=new THREE.Quaternion().setFromEuler(e), til=1.55*IN(Lm+.45,Dm+.05,DmE+.05,DmE+.55,t); q1.multiply(new THREE.Quaternion().setFromAxisAngle(V(1,0,0),til)); B.quaternion.slerp(q1,w); B.updateMatrix();
        const gone=1-E(DONE+.45,DONE+.85,t); K.pos[0]=V(0,.055,0).applyMatrix4(B.matrix); F0.forEach((o,j)=>{ const D=Dm+j*.20, o0=rel[j][0].applyMatrix4(B.matrix), v=min(1,max(0,(t-D)/.26)), f=inS(K.fin[j]); o.quaternion.copy(rel[j][1]).premultiply(B.quaternion); if(v>0){ K['o'+j]??=o0.clone(); const a=K['o'+j]; o.position.lerpVectors(a,f,v); o.position.y=a.y+(f.y-a.y)*v*v+.03*sin(PI*v); } else o.position.copy(o0); o.visible=v<1; K.fin[j].visible=v>=1; bump+=wob(D+.26)*.6; }); B.scale.multiplyScalar(max(1e-4,gone)); B.visible=gone>.01; }
      U.slots[n].bag.scale.y=.74*(1+bump); if(t>=DONE&&!K.done){ K.done=true; globalThis.__cartN=last?0:n+1; } }
    /* 推車、輪子、門 */
    if(last&&t>H2){ const z=lot([h.pos('m',t).x,h.pos('m',t).z])[1], dz=t<T.PS?0:t>T.PE?IN_Z:handZ-z, zz=CZ-dz; G.position.set(U.home[0],U.home[1]+.032*(1-THREE.MathUtils.smoothstep(zz,-.90,-.80)),zz); U.wheels.forEach(w=>w.rotation.x=-dz/w.userData.r); K.door?.userData.open(IN(T.B+.15,T.B+1.45,T.CL,T.CL+1.3,t)); }
    shoot(t,h,K); };
  /* ---------- 鏡頭：待機時人和推車都看得到，之後跟著 ---------- */
  const mid=()=>{ const a=now0.m, b=now0.a; return (a[0]+b[0])/2; }, now0={m:pm[0],a:pa[0]}, px=mid(), pz=(pm[0][1]+pa[0][1])/2;
  const SH=[[H0,[(px+CX+(S0>0?.05:-.20))/2,.24,(pz+CZ)/2],S0>0?10:16,30,Math.abs(px-CX)+(S0>0?.72:1.10),.9],[G1+.2,null],[A1+.1,[CX+.24,.29,sz],-46,24,1.15,.95]];
  if(last) SH.push([H2,null],[T.B-.6,[CX+.05,.28,.80],56,22,1.25,1.0],[T.PS+.4,null],[T.PE-1.2,[CX+.05,.30,-.60],38,18,1.45,1.05],[T.PE+.6,null],[T.CL,[CX,.32,-.50],10,18,1.10,1.0]);
  const G3=[]; { let q=null; for(const e of SH){ if(e[1]) q=e; G3.push([e[0],...q.slice(1)]); } }
  function shoot(t,h,K){ const c=globalThis.__actClose??={k:0,at:V()}; if(t<H0-.001) return; let i=0; while(i<G3.length-1&&t>=G3[i+1][0]) i++; const A=G3[i], B=G3[min(i+1,G3.length-1)], u=B===A?0:E(A[0],B[0],t), mx=(a,b)=>a+(b-a)*u, L0=K.G.parent, at=V(mx(A[1][0],B[1][0]),mx(A[1][1],B[1][1]),mx(A[1][2],B[1][2])), f=L0.localToWorld(V(0,0,1)).sub(L0.localToWorld(V()));
    c.cine=1; c.front=1; c.k=(h.goN>0?1:E(.1,1.7,h.hT||0))*(1-E(SEC-1.0,SEC-.1,t)); c.at=L0.localToWorld(at); c.yaw=Math.atan2(f.x,f.z)+mx(A[2],B[2])*D2; c.el=mx(A[3],B[3])*D2; c.w=mx(A[4],B[4]); c.h=mx(A[5],B[5]); }
  d.end=(h,K0)=>{ end?.(h,K0); const K=h.props?.K; if(!K?.G) return; K.h1.g.removeFromParent(); K.h2?.g.removeFromParent(); K.U.slots[n].bag.scale.y=.74; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } for(const k of ['m','a']) if(h.goN>0&&PP()[k]) PP()[k].out.obj.userData.actExit=exit;
    if(!K.done) K.U.clear(n); else K.fin.forEach(o=>o.visible=true);
    if(last&&K.done&&h.goN>1){ /* 推進去以後：門關著，空的推車慢慢回到外面 */ const G=K.G,U=K.U; K.door?.userData.open(0); for(let j=0;j<3;j++) U.clear(j); G.position.set(...U.home); U.wheels.forEach(w=>w.rotation.x=0); let q=0; clearInterval(U.back); G.scale.setScalar(1e-3); U.back=setInterval(()=>{ q+=1/30; G.scale.setScalar(max(1e-3,E(.8,2.2,q))); if(q>2.3) clearInterval(U.back); },33); } else { K.G.position.set(...K.U.home); K.door?.userData.open(0); } };
  return d; }
