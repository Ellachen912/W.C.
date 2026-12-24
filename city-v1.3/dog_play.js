/* 12-23 市長、Avery 和小狗一起玩（家長同意的六組分鏡，每組約 40 秒；市長的家 Lv3～5）。這個檔是共用的「演出引擎」，動作寫在 dog_acts_*.js。
   ・全部在真正的庭院裡演。舞台座標＝市長家庭院的座標（和 dog-yield.js 的障礙物、visits/mayor.js 的站點同一套），+z 是大門方向。
   ・市長、Avery、小狗共用同一個時鐘（以市長為準），小狗的姿勢由這裡直接擺，所以手碰小狗、嘴巴叼東西不會慢半拍。
   ・人的手、腿長度固定（poseHandV6、固定腿長 IK）；手的目標寫 [x,y,z]＝自己身體的座標，寫函式＝舞台座標。
   走路、轉頭、蹲下的算法和 vip_xmas_acts.js 相同（同一位家長確認過的做法）。 */
import * as THREE from 'three';
import { placeBody, legTo, ANK, sitDrop, sitLegs } from './vip_pose.js?v=x1';
import { createSkirt } from './vip_skirt.js?v=x1';
import { PLAY_A } from './dog_acts_a.js?v=1';
import { PLAY_B } from './dog_acts_b.js?v=1';
import { PLAY_TRIP } from './dog_acts_trip.js?v=1';   // 12-24 小狗出門（市民廣場：牽繩纏住了、小狗遛市長）
const {sin,cos,PI,hypot,min,max,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(x,a=0,b=1)=>max(a,min(b,x));
const ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), near=(a,b)=>a+((((b-a+PI)%(2*PI))+2*PI)%(2*PI)-PI);
export const DOG_PLAYS={...PLAY_A,...PLAY_B,...PLAY_TRIP};
/* 整組往院子裡面移（12-23 家長：不要貼著走道，往裡面推才顯得寬）：動作檔裡寫的是原本的座標，at＝[往右, 往前] 整組一起移；站位、小狗起點都要用下面兩個函式拿 */
const atOf=d=>d.at||[0,0];
export const dogStand=(act,k)=>{ const d=DOG_PLAYS[act], [x,z,y]=d.move[k][0], [a,b]=atOf(d); return [x+a,z+b,y]; };
export const dogStart=act=>{ const d=DOG_PLAYS[act]; if(!d) return null; const [x,z,y]=d.dog.start, [a,b]=atOf(d); return [x+a,z+b,y]; };
export const DOG_PLAY_ACTS=new Set(Object.keys(DOG_PLAYS));
/* 放慢一段（stretch:[從, 到, 拉長幾秒]）：小狗繞圈太遠時把那一段拉長，不是叫牠跑快。el＝真的過了幾秒 → 動作檔裡的時間 */
const warp=(d,el)=>{ let off=0; for(const [a,b,x] of d.stretch||[]){ const A=a+off, L=b-a+x; if(el<=A) break; if(el<A+L) return {t:a+(el-A)*(b-a)/L,rate:(b-a)/L}; off+=x; } return {t:el-off,rate:1}; };
const full=d=>d.seconds+(d.stretch||[]).reduce((s,x)=>s+x[2],0);
export const dogPlaySeconds=act=>DOG_PLAYS[act]?full(DOG_PLAYS[act]):40;
const SC={m:.56,a:.448}, DEEP=.172;

/* 走位：[從幾秒, 到幾秒, x, z, 面向, 1＝不轉向直接踩過去]；或 {t0,t1,curve:[[x,z]…],yaw} 走曲線（第一點＝現在的位置） */
/* 走路的快慢：很快就到固定速度、快到了才慢下來，中間不會越走越快（12-23 12:08 家長：不要忽快忽慢，都要正常速度）。人每秒約 .20、最快 .25；小狗約 .25～.45 */
const even=(u,T)=>{ u=clamp(u); const a=min(.2,.20/max(.1,T)), v=1/(1-a); return u<a?v*u*u/(2*a):u<1-a?v*(u-a/2):1-v*(1-u)*(1-u)/(2*a); };
const CV=new WeakMap(); function curveOf(o){ let c=CV.get(o); if(!c){ c=new THREE.CatmullRomCurve3(o.curve.map(([x,z])=>V(x,0,z)),false,'centripetal'); c.arcLengthDivisions=120; c.L=c.getLength(); { /* 每一點的方向先接成連續的角度，轉彎超過半圈也不會忽然跳一下 */ let p=null; c.A=Array.from({length:121},(_,i)=>{ const T=c.getTangentAt(clamp(i/120,.001,.999)), a=Math.atan2(T.x,T.z); return p=p===null?a:near(p,a); }); } CV.set(o,c); } return c; }
export function where(list,t){ let [x,z,yaw]=list[0], len=0, v=0, vx=0, vz=0;
  for(let i=1;i<list.length;i++){ if(list[i].curve){ const o=list[i]; if(t<=o.t0) break; const C=curveOf(o), u=clamp((t-o.t0)/(o.t1-o.t0)), F=q=>even(q,o.t1-o.t0), e=F(u), p=C.getPointAt(clamp(e)), T=C.getTangentAt(clamp(e,.001,.999)), shift=near(yaw,C.A[0])-C.A[0], q0=clamp(e)*120, i0=min(119,Math.floor(q0)), go=C.A[i0]+(C.A[i0+1]-C.A[i0])*(q0-i0)+shift, Yb=near(C.A[120]+shift,o.yaw??C.A[120]), a=o.turn||.16;
      const y=u<.5?yaw+(go-yaw)*ease(0,a,u):go+(Yb-go)*ease(1-a,1,u); len+=C.L*e; if(u<1){ v=C.L*abs(F(u+.01)-e)/(.01*(o.t1-o.t0)); vx=T.x*v; vz=T.z*v; } x=p.x; z=p.z; yaw=u<1?y:(o.yaw??go); if(u<1) break; v=vx=vz=0; continue; }
    const [t0,t1,X,Z,Y0]=list[i]; if(t<=t0) break; vx=vz=0; const Y=near(yaw,Y0), u=clamp((t-t0)/(t1-t0)), Dd=hypot(X-x,Z-z), far=Dd>.16&&!list[i][5], E1=q=>far?even((q-.08)/.87,.87*(t1-t0)):Dd>.09?even(q,t1-t0):ease(0,1,q), e=E1(u);
    let y=yaw+(Y-yaw)*e; if(far){ const go=near(yaw,Math.atan2(X-x,Z-z)), Yb=near(go,Y); y=u<.5?yaw+(go-yaw)*ease(0,.42,u):go+(Yb-go)*ease(.52,1,u); }
    len+=Dd*e; if(u<1){ const e2=E1(u+.01); v=Dd*abs(e2-e)/(.01*(t1-t0)); if(Dd>1e-5){ vx=(X-x)/Dd*v; vz=(Z-z)/Dd*v; } }
    x+=(X-x)*e; z+=(Z-z)*e; yaw=u<1?y:Y; if(u<1) break; v=vx=vz=0; }
  return {x,z,yaw,len,v,vx,vz}; }
/* 一段一段的份量：[開始, 到滿, 開始放, 放完, 多少] */
export const win=(list,t)=>{ let s=0; for(const [a,b,c,d,k=1] of list||[]) s+=k*(ease(a,b,t)-ease(c,d,t)); return s; };
/* 分段目標：[從幾秒, 到幾秒, 目標, 弧線高度] → {p, w} */
function seg(list,t,at){ let from=null,to=null,k=1,arc=0; for(const s of list||[]){ if(t<s[0]) break; from=to; to=s[2]; k=ease(s[0],s[1],t); arc=s[3]||0; }
  const A=from?at(from):null, B=to?at(to):null; if(A&&B) return {p:A.lerp(B,k).add(V(0,arc*sin(PI*k),0)),w:1}; if(B) return {p:B,w:k}; if(A) return {p:A,w:1-k}; return {p:null,w:0}; }
const pick=(list,t)=>{ let f=null; for(const [a,v] of list||[]) if(t>=a) f=v; else break; return f; };

/* ---------- 做道具的小工具 ---------- */
const mats=new Map(), M=(c,r=.8)=>{ const k=c+'|'+r; if(!mats.has(k)) mats.set(k,new THREE.MeshStandardMaterial({color:c,roughness:r})); return mats.get(k); };
const ballGeo=new THREE.SphereGeometry(1,24,16);
export const K={ V,ease,clamp,M,win,near,THREE,W:(a,b,c,d,t)=>ease(a,b,t)-ease(c,d,t),
  group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; },
  put(p,geo,mat,x=0,y=0,z=0){ const o=new THREE.Mesh(geo,mat&&mat.isMaterial?mat:M(mat)); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; p.add(o); return o; },
  oval(p,c,x,y,z,a,b=a,d=a){ const o=K.put(p,ballGeo,c,x,y,z); o.scale.set(a,b,d); return o; },
  cyl(p,c,x,y,z,r,h,r2=r,n=28){ return K.put(p,new THREE.CylinderGeometry(r,r2,h,n),c,x,y,z); },
  hash(i,n){ const x=sin(i*127.1+n*311.7)*43758.5453; return x-Math.floor(x); },
  /* 散開的小東西（水珠、土、泡泡）：位置只跟時間有關，每次都一樣 */
  puff(p,n,make){ const g=K.group(p), L=Array.from({length:n},(_,i)=>{ const o=make(g,i), a=K.hash(i,1)*2*PI, u=K.hash(i,2)*2-1, r=Math.sqrt(1-u*u); o.dir=V(r*cos(a),u,r*sin(a)); o.k=.35+.65*K.hash(i,3); o.d=K.hash(i,4); o.s0=o.scale.clone(); return o; }); g.visible=false;
    g.at=(age,pos,{v=.3,g:grav=.5,life=1,up=0,size=1,dir=null,late=0,floor=.004}={})=>{ g.visible=age>0&&age<life+late; if(!g.visible) return; L.forEach(o=>{ const e=age-o.d*late, on=e>0&&e<life; o.visible=on; if(!on) return; const dx=dir?dir.x:0, dy=dir?dir.y:0, dz=dir?dir.z:0; const y=pos.y+(o.dir.y*v*o.k+up*(.6+.4*o.k)+dy*o.k)*e-.5*grav*e*e; o.position.set(pos.x+(o.dir.x*v*o.k+dx*o.k)*e,max(floor,y),pos.z+(o.dir.z*v*o.k+dz*o.k)*e); o.scale.copy(o.s0).multiplyScalar(max(1e-4,size*ease(0,.05,e)*(1-ease(life*.72,life,e)))); }); };
    g.items=L; return g; } };
const keepAll=o=>o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; x.userData.noRay=true; });
/* 「跳一下」出現、消失：0→1→0 的大小，帶一點彈 */
K.pop=(t,a,b)=>{ const u=clamp((t-a)/.42), o=clamp((t-b)/.34); if(t<a||t>b+.34) return 0; const s=u<1?ease(0,.62,u)+.16*sin(PI*clamp((u-.35)/.65)):1; return max(0,s*(1-o*o)+.12*sin(PI*o)); };
K.hop=(t,a,b)=>.07*sin(PI*clamp((t-a)/.42))+.05*sin(PI*clamp((t-b)/.34))*(t>b?1:0);

/* ---------- 一場演出 ---------- */
const PP={}; let show=null;
function open(act,st,parent,floor=0){ if(show?.act===act&&show.key===st.stage.key) return show; close();
  const def=DOG_PLAYS[act], ctl=st.stage.dog, S=new THREE.Group(); S.name='小狗演出 '+act; parent.add(S);
  const pr=ctl.pet.parent; pr.updateWorldMatrix(true,false); const p=V(),q=new THREE.Quaternion(),s=V(); pr.matrixWorld.decompose(p,q,s); parent.updateWorldMatrix(true,false); S.position.copy(parent.worldToLocal(p)); S.quaternion.copy(q); { const [a,b]=atOf(def); S.position.add(V(a,0,b).applyQuaternion(q)); } if(ctl.away){ S.position.y=floor; ctl.gy=pr.worldToLocal(parent.localToWorld(V(S.position.x,floor,S.position.z))).y; } S.updateMatrixWorld(true);
  show={act,key:st.stage.key,def,S,t:0,dt:0,ctl,fest:st.stage.fest||null,lv:st.stage.lv||4,users:new Set(),V};
  const H=show, pos=(k,t=H.t)=>where(k==='d'?def.dog.move:def.move[k],t); H.pos=pos;
  /* 某人身體前面的一點：x 往他的左手邊、y 高度、z 前面，用他自己的比例 */
  H.front=(k,x,y,z,t=H.t)=>{ const q=pos(k,t), s=SC[k], c=cos(q.yaw), n=sin(q.yaw); return V(q.x+(x*c+z*n)*s,y*s,q.z+(-x*n+z*c)*s); };
  H.toS=(o,x=0,y=0,z=0)=>S.worldToLocal(o.localToWorld(V(x,y,z)));
  H.palm=(k,i)=>S.worldToLocal(PP[k].rigs[i].palm.getWorldPosition(V())); H.palms=k=>H.palm(k,0).lerp(H.palm(k,1),.5);
  const rig=ctl.rig(); H.rig=rig; H.head=(x=0,y=0,z=0)=>H.toS(rig.head,x,y,z); H.body=(x=0,y=0,z=0)=>H.toS(rig.body,x,y,z); H.mouth=(x=0,y=.02,z=.335)=>H.head(x,y,z);
  /* 前腳掌的位置（0＝牠的左前腳、1＝右前腳） */ const pawAt=[rig.FL,rig.FR].map(l=>{ if(!l?.geometry) return V(0,-.3,0); const p=l.geometry.attributes.position, c=V(); let lo=1e9,n=0; for(let i=0;i<p.count;i++) lo=min(lo,p.getY(i)); for(let i=0;i<p.count;i++) if(p.getY(i)<lo+.07){ c.add(V(p.getX(i),p.getY(i),p.getZ(i))); n++; } return c.divideScalar(n||1); }); H.paw=(i,x=0,y=0,z=0)=>H.toS(i?rig.FR:rig.FL,pawAt[i].x+x,pawAt[i].y+y,pawAt[i].z+z);
  H.dk=rig.model.parent.scale.x; H.PP=PP; H.K=K;
  /* 現在的鏡頭在哪裡（躲貓貓要躲在鏡頭看不到的那一面） */ { const e=new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,0,0,0,0,0,0],3)),new THREE.MeshBasicMaterial()); e.frustumCulled=false; e.castShadow=false; e.onBeforeRender=(g,sc,c)=>{ if(c.isPerspectiveCamera||c.isOrthographicCamera) H.cam=c; }; S.add(e); H.eye=()=>{ const f=globalThis.__dogCam; if(f) return S.worldToLocal(f.clone()); return H.cam?S.worldToLocal(H.cam.getWorldPosition(V())):null; }; }
  H.bend=(o,pts)=>{ o.curve=pts; CV.delete(o); return curveOf(o).L; };
  H.props=def.build?def.build(S,H,K)||{}:{}; keepAll(S); ctl.take(); return show; }
function close(){ if(!show) return; const H=show; show=null; H.def.end?.(H,K); H.S.removeFromParent(); H.S.traverse(o=>{ if(o.isMesh&&o.geometry!==ballGeo) o.geometry.dispose(); }); const q=where(H.def.dog.move,1e4), [a,b]=atOf(H.def); q.x+=a; q.z+=b; H.ctl.give(H.done?q:null); if(H.done) H.def.after?.(H.ctl); }
export const dogShow=()=>show; globalThis.__dogShow=()=>show;
export const dogShowPeople=PP;

/* ---------- 小狗 ---------- */
const WALK=.205, RUN=.42;   // 走一步、跑一步的距離（照腿長算，腳不會滑）
const pace=(q,r)=>{ if(r&&r!==1){ q.v*=r; q.vx*=r; q.vz*=r; } return q; };
function dogState(H,t){ const d=H.def.dog, q=pace(where(d.move,t),H.rate), a=where(d.move,t-.03).yaw, b=where(d.move,t+.03).yaw, turn=min(1,abs(b-a)/.06/1.6), fwd=q.v>1e-4?(q.vx*sin(q.yaw)+q.vz*cos(q.yaw))/q.v:1;
  const run=ease(.34,.50,q.v); let g=max(min(1,q.v/.10),turn*.55*(q.v>.02?0:1)), ph=0; ph=q.v>1e-4||turn<.05?q.len/(WALK+(RUN-WALK)*(d.run?.(t)??run))*2*PI*(fwd<0?-1:1):t*9;
  let spin=0; for(const [a0,a1,n] of d.spin||[]){ spin+=n*2*PI*ease(a0,a1,t); if(t>a0&&t<a1&&q.v<.02){ /* 原地轉圈：腳跟著踏 */ g=max(g,.75); ph=(t-a0)*11; } }
  const w=sin(ph)*.42*g*(1-run), fA=-sin(ph)*.62*run, bA=sin(ph-.55)*.66*run;
  const s={x:q.x,y:max(0,sin(ph-.3))*.030*run,z:q.z,yaw:q.yaw+spin,roll:0,q,P:{sit:0,lie:0,bow:0,nap:0,hp:0,hy:0,ht:0},G:{FL:w+fA,FR:-w+fA,BL:-w+bA,BR:w+bA},F:{open:0,tongue:0,squeeze:0,sleep:0,want:0},wag:.18,wagF:7,sym:null,run,g};
  /* 看哪裡：頭轉過去（最多約 55 度） */
  const L=seg((d.look||[]).map(([a,f])=>[a,a+.52,f]),t,f=>f==='m'||f==='a'?H.front(f,0,.60,.05,t):typeof f==='function'?f(t):V(...f));
  if(L.p&&L.w>0){ const dx=L.p.x-q.x, dz=L.p.z-q.z, c=cos(q.yaw), n=sin(q.yaw), lx=dx*c-dz*n, lz=dx*n+dz*c, dist=hypot(lx,lz-.10); s.P.hy=clamp(Math.atan2(lx,max(.02,lz-.06)),-.95,.95)*L.w; s.P.hp=clamp(-Math.atan2(L.p.y-.30,max(.12,dist)),-.55,.55)*L.w; }
  d.pose?.(t,s,H,K); return s; }
function poseDog(H,t){ const s=dogState(H,t); H.dog=s; const [a,b]=atOf(H.def); H.ctl.apply({...s,x:s.x+a,z:s.z+b},H.dt); }

/* ---------- 人 ---------- */
const LEN={laugh:1.22,flower:1.46,star:1.9,idea:1.72,rainbow:3.0,ask:1.5,startle:1.2,exclaim:1.30,joystar:2.6,pant:2.7}, PLAYED=new Set(['ask','startle','exclaim','joystar']);   // 後三個連身體的反應一起播（playReaction；第三格＝哪幾隻手可以動）
export function installDogPlay(out,ctx){
  const {avery,body,head,legs,knees,ankles,rigs,dress,poseHand}=ctx, k=avery?'a':'m', s=SC[k];
  const A=PP[k]={out,rigs,head,body,legs,knees,ankles,el:0,on:null,s,err:[0,0],need:[0,0],sh:[0,0]};
  const base=out.anim, legRest=legs.map(l=>l.position.clone()), hr=head.position.clone(), HS={y:0,p:0,vy:0,vp:0,ty:0,tp:0}; let skirt=null, baseY=0, from=null;
  const easeHand=(rig,target,w,pole)=>{ if(!rig.forearm.visible) return poseHand(rig,target,w,true,pole); const cur=rig.palm.position.clone().applyQuaternion(rig.arm.quaternion).add(rig.arm.position); poseHand(rig,cur.lerp(target,w),1,true,pole); };
  function lookTarget(world,yMax){ if(!world) return [0,0]; const l=out.obj.worldToLocal(world.clone()).sub(V(0,(.60-DEEP*A.sq)*s,0)).applyAxisAngle(V(0,1,0),-A.tw||0); return [clamp(Math.atan2(l.x,l.z),-yMax,yMax),clamp(-Math.atan2(l.y,hypot(l.x,l.z))*.72,-.42,.34)]; }
  const spring=(k,v,to,w,dt)=>{ const n=max(1,Math.ceil(dt/.012)), h=dt/n; for(let i=0;i<n;i++){ HS[v]+=(w*w*(to-HS[k])-2*w*.92*HS[v])*h; HS[k]+=HS[v]*h; } };
  function stop(){ if(!A.on) return; A.on=null; head.rotation.order='XYZ'; head.position.copy(hr); A.snap=A.mix=null; A.was=undefined; skirt?.restore(); if(!avery&&out.jupiter){ out.jupiter.jup.scale.setScalar(1); out.jupiter.orbit.root.visible=true; }
    out.obj.position.y=baseY; body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach((l,i)=>{ l.rotation.set(0,0,0); l.position.copy(legRest[i]); }); knees.forEach(q=>q.rotation.set(0,0,0)); ankles.forEach(q=>q.rotation.set(0,0,0)); rigs.forEach(r=>{ r.palm.scale.set(1,1,1); poseHand(r,null,0); });
    if(show){ show.users.delete(k); if(!show.users.size) close(); } }
  out.anim=(dt,st)=>{
    const act=!st.walk&&DOG_PLAY_ACTS.has(st.act)&&st.stage?.dog?.ready?st.act:null;
    if(act!==A.on){ if(A.on) stop(); if(act){ A.on=act; A.el=0; baseY=out.obj.position.y; from=null; Object.assign(HS,{y:0,p:0,vy:0,vp:0,ty:0,tp:0}); A.sh=[0,0]; A.need=[0,0]; A.tw=0; A.sq=0; A.le=A.ov=0; head.rotation.order='YXZ'; open(act,st,out.obj.parent,baseY).users.add(k); if(dress&&!skirt) skirt=createSkirt(dress); } }
    if(!act) return base(dt,DOG_PLAY_ACTS.has(st.act)?{...st,act:'look'}:st);
    const mate=PP[avery?'m':'a'], H=show, d=H.def, S=H.S; A.el=avery&&mate?.on===act?mate.el:min(full(d),A.el+dt); const wp=warp(d,A.el), t=min(d.seconds,wp.t); H.rate=wp.rate; H.t=t; H.dt=dt; if(t>=d.seconds-.05) H.done=true;
    if(!avery) poseDog(H,t);
    const face=pick(d.face[k],t)||'normal', q=pace(where(d.move[k],t),H.rate); d.place?.(k,t,q,H,dt); const fwdK=q.v>1e-4?(q.vx*sin(q.yaw)+q.vz*cos(q.yaw))/q.v:1, sqw=win(d.squat?.[k],t), going=q.v>.012&&fwdK>.5&&sqw<.25&&!d.tiptoe?.(k,t);
    const jog=going?d.jog?.(k,t)||0:0;   // 小跑步（12-23 12:24 家長：跑去躲、跳出來都用小跑步，不要踮腳）
    base(dt,{...st,act:undefined,stage:undefined,walk:going||undefined,jog,strideLength:jog?.38:undefined,ph:jog?q.len/s/.38*2*PI:q.len*25/s,stopBlend:going?1-clamp((q.v-.012)/.07):undefined,face});
    const o=out.obj, jump=d.hop?d.hop(k,t):0;
    { let p=S.localToWorld(V(q.x,0,q.z)); if(o.parent) p=o.parent.worldToLocal(p); const yaw=new THREE.Euler().setFromQuaternion(S.quaternion,'YXZ').y+q.yaw; if(!from) from={p:o.position.clone(),yaw:o.rotation.y}; const b=ease(0,.45,t); p=from.p.clone().lerp(p,b); o.position.set(p.x,baseY+jump,p.z); o.rotation.set(0,from.yaw+(near(from.yaw,yaw)-from.yaw)*b,0); }
    o.updateMatrixWorld(true);
    /* 眼睛看哪裡 */
    const L=pick(d.look[k],t), want=L==='mate'?H.front(avery?'m':'a',0,avery?.60:.62,.05):L==='dog'?H.head(0,.12,.12):typeof L==='function'?L(t):L?V(...L):null;
    const [ty,tp]=lookTarget(want&&S.localToWorld(want),1.15); { const g=1-Math.exp(-dt*11); HS.ty+=(ty-HS.ty)*g; HS.tp+=(tp-HS.tp)*g; } spring('y','vy',HS.ty,6.4,dt); spring('p','vp',HS.tp,6.6,dt); A.tw=.28*HS.y;
    /* 身體：真的蹲、一點點前傾；手搆東西時重心移過去（腳不動） */
    const sq=sqw, lean=clamp(win(d.lean?.[k],t)+(A.le||0),-(d.leanBack||.14),max(d.leanMax||.30,A.le||0)), roll=clamp(win(d.tilt?.[k],t),-(d.tiltMax||.10),d.tiltMax||.10), twist=win(d.twist?.[k],t)+A.tw; A.sq=sq;
    { const g=1-Math.exp(-dt*7), lim=.020+.055*sq+(A.tch?.030:0), keep=Math.exp(-dt*2.2); for(const j of [0,1]) A.sh[j]+=(clamp(A.sh[j]*keep+A.need[j],-lim,lim)-A.sh[j])*g; A.le=(A.le||0)+(clamp((A.ov||0)*3.2,0,d.assist?.[k]??.12)-(A.le||0))*(1-Math.exp(-dt*3)); }
    if(!going){ const drop=DEEP*sq, breath=.012*sin(t*1.9+(avery?1:0))*(1-sq), step=ease(.006,.045,q.v), ph=q.len/s/.17, dl=q.v>1e-4?[(q.vx*cos(q.yaw)-q.vz*sin(q.yaw))/q.v,(q.vx*sin(q.yaw)+q.vz*cos(q.yaw))/q.v]:[0,0], tip=d.tiptoe?.(k,t)||0;
      /* 往後拉時：身體往後、屁股坐低，兩隻腳一前一後撐住 */
      const br=win(d.brace?.[k],t);
      placeBody(body,{lean:lean+.05*sq+breath*.5,yaw:twist,roll,drop:drop+.035*br-.006*step*abs(sin(ph*2*PI))+.5*(A.sh[0]**2+A.sh[1]**2)/.2*(1-sq)-.020*tip,x:A.sh[0],z:-.040*sq+A.sh[1]-.05*br});
      for(const i of [0,1]){ const g=i?-1:1, f=((ph+(i?.5:0))%1+1)%1, st0=f<.5, w=step*.0425*(1+.3*tip)*(st0?1-4*f:-1+4*(f-.5)), up=st0?0:step*sin(2*PI*(f-.5))*(.026+.02*tip); legTo(ctx,i,V(g*(.045+.036*sq+.012*br)+dl[0]*w,ANK+up+.020*tip,.006*sq+dl[1]*w+(i?.055:-.045)*br),{fwd:V(g*(.62*sq+.15*br),.25*sq,1),yaw:g*(.42*sq+.12*br),pitch:.32*tip,rest:legRest}); } }
    if(!going&&d.sit?.[k]){ const si=win(d.sit[k],t); if(si>.001){ /* 坐在地上（草地野餐的坐法）：腿往前伸 */ placeBody(body,{lean:lean*(1-.4*si),yaw:twist,roll,drop:sitDrop(si)+DEEP*sq*(1-si)}); sitLegs(ctx,si,legRest); A.sq=max(sq,si*1.08); } }
    if(going){ body.rotation.x+=lean; body.rotation.y+=twist; body.position.x+=A.sh[0]*.5; }
    o.updateMatrixWorld(true);
    /* 開始走、停下來的那一刻：從上一格的姿勢接過去 */
    if(going!==A.was&&A.snap){ A.mixT=t; A.mix=A.snap; } A.was=going; const mixW=A.mix?1-ease(A.mixT,A.mixT+.34,t):0, parts=[body,rigs[0].arm,rigs[1].arm,...legs,...knees,...ankles];
    if(mixW>.001){ parts.forEach((p,i)=>p.quaternion.slerp(A.mix[i],mixW)); body.position.lerp(A.mix.bp,mixW); } A.snap=parts.map(p=>p.quaternion.clone()); A.snap.bp=body.position.clone(); o.updateMatrixWorld(true);
    /* 手 */
    const toBody=f=>typeof f==='function'?body.worldToLocal(S.localToWorld(f(t))):V(...f);
    A.need=[0,0]; A.tch=false; let ov=0; for(const i of [0,1]){ const h=seg(d.hands[k][i],t,toBody), soft=!pick(d.hands[k][i].map(q=>[q[0],q[2]]),t)?.touch; A.err[i]=0; if(!h.p||h.w<.001) continue; const pole=V((i?-1:1)*.75,-1,-.25); h.w<1?easeHand(rigs[i],h.p,h.w,pole):poseHand(rigs[i],h.p,1,true,pole);
      const sp=rigs[i].arm.position, dv=h.p.clone().sub(sp), L0=avery?.208:.215, over=dv.length()-L0; if(!soft&&h.w>.5){ A.tch=true; ov=max(ov,over+(A.le||0)*.31); } if(over>0&&h.w>.6){ dv.normalize().multiplyScalar(over*1.25).applyQuaternion(body.quaternion); A.need[0]+=dv.x; A.need[1]+=dv.z; }
      if(h.w>.999&&!soft) A.err[i]=rigs[i].palm.position.clone().applyQuaternion(rigs[i].arm.quaternion).add(rigs[i].arm.position).distanceTo(h.p)*s; }
    A.ov=ov; if(skirt){ if(going) skirt.restore(); else skirt.drape({body,legs,knees,sit:0,t}); }
    o.updateMatrixWorld(true);
    const bq=body.rotation; head.rotation.set(HS.p-bq.x+.035*min(1,abs(HS.vy)/2.2),HS.y-A.tw,-bq.z*.7+clamp(win(d.headTilt?.[k],t),-.10,.10)); head.position.copy(hr).add(V(.010*sin(HS.y),-.006*min(1,abs(HS.vy)/2.5),.016*HS.p));
    head.rotation.x+=win(d.nod?.[k],t); if(face==='laugh'){ head.rotation.z+=.03*sin(t*9); head.rotation.x-=.05; body.position.y+=.004*sin(t*18); }
    d.actor?.(k,t,A,H,K);
    { const bl=body.rotation.x; head.rotation.x=max(-1.05,clamp(head.rotation.x+bl,-.42,.40)-bl); }   // 頭不要太低
    for(const [a,kind,n] of d.fx[k]){ const u=t-a; if(u>=0&&u<(LEN[kind]||1.2)){ if(PLAYED.has(kind)){ const nr=n==='near'||n?.near; out.playReaction(kind,u,nr?(n.near||[]):n||[]); if(nr) out.reaction(kind,u,'near'); } else out.reaction(kind,u,n||false); break; } }
    o.updateMatrixWorld(true); d.props?.(t,H,K,H.props);
    if(!avery&&out.jupiter){ const z=max(1-ease(0,.5,t),ease(d.seconds-.6,d.seconds,t)); out.jupiter.jup.scale.setScalar(max(.001,z)); out.jupiter.orbit.root.visible=z>.5; }   // 演出時胸前繞圈的小木星先收起來，不會擋到手和小狗
  };
  out.dogPlayOn=()=>A.on;
}
