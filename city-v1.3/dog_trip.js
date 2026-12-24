/* 12-24 家長：小狗跟市長、Avery 一起散步，到了別的地方在旁邊陪伴（12:29 定的範圍：散步＋陪伴；扣牽繩的動作不做，兩個專屬動作先不排進遊戲，只能用測試網址看）。
   ・什麼時候跟：一開遊戲兩人在散步時就在；之後每次從家裡出門就跟著走，走回家就放開。節慶、還沒養狗、家不到 3 級不跟。
   ・做動作時牽繩收起來，小狗到旁邊坐好（dog_buddy.js）；離開時再牽著走。
   ・全城只有一隻：出門時把庭院那隻小狗整個搬出來（ctl.leave），回到家再搬回去（ctl.back）；出門時狗屋是空的。
   ・路上：市長一手牽 Avery、一手牽牽繩，小狗走在前面，速度跟兩人一樣，不另外加快。
   ・到了廣場：站位、演出交給 dog_play.js（動作在 dog_acts_trip.js），牽繩也用這裡同一條。
   ・關掉：globalThis.__noDogTrip=1，遊戲就和沒有這個檔案一樣。
   mode：'buddy' 平常的散步和陪伴；'act' 測試網址指定 dogWrap、dogRun 時。 */
import * as THREE from 'three';
import { dogShow, dogShowPeople, dogStart } from './dog_play.js?v=1';
import { pickSpot, makeMind, watchPair, mindPose } from './dog_buddy.js?v=1';
import { findYardPath } from './yard-path.js?v=yard3';
const {sin,cos,PI,min,max,hypot,atan2,exp}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(x,a=0,b=1)=>max(a,min(b,x));
const ang=a=>atan2(sin(a),cos(a)), ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
export const TRIP_ACTS=['dogWrap','dogRun'];
const AHEAD=.50, TOP=.34;   // 走在市長前面多遠；最快的速度（小狗平常走路）

const B={v:null,spot:null,mind:null,route:null,spin:0,sitT:0,leash:0,snap:true,age:0,yard:false,turnT:0};
/* ---------- 牽繩：一條細細的紅繩，兩頭跟著手和項圈 ---------- */
export function makeLeash(){
  const N=72, RD=8, n=(N+1)*RD, geo=new THREE.BufferGeometry(), pa=new THREE.BufferAttribute(new Float32Array(n*3),3), na=new THREE.BufferAttribute(new Float32Array(n*3),3), I=[];
  for(let i=0;i<N;i++) for(let j=0;j<RD;j++){ const a=i*RD+j, b=i*RD+(j+1)%RD; I.push(a,b,a+RD,b,b+RD,a+RD); }
  geo.setAttribute('position',pa); geo.setAttribute('normal',na); geo.setIndex(I);
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0xe5443c,roughness:.75,emissive:0x7a1510,emissiveIntensity:.25})); m.frustumCulled=false; m.name='牽繩'; Object.assign(m.userData,{noMerge:1,keep:1,noRay:true,noBake:true,moving:true}); m.raycast=()=>{}; m.visible=false;
  m.set=(ctrl,rad=.0085,fixUp)=>{ const cv=new THREE.CatmullRomCurve3(ctrl,false,'centripetal'), P=cv.getSpacedPoints(N); fixUp?.(P); let nx=V(0,0,1); const T=V(), B=V();
    for(let i=0;i<=N;i++){ T.copy(P[min(N,i+1)]).sub(P[max(0,i-1)]).normalize(); nx.addScaledVector(T,-nx.dot(T)); if(nx.lengthSq()<1e-6) nx.set(0,1,.2).addScaledVector(T,-T.y); nx.normalize(); B.crossVectors(T,nx);
      for(let j=0;j<RD;j++){ const a=j/RD*2*PI, x=cos(a), y=sin(a), k=i*RD+j; na.setXYZ(k,nx.x*x+B.x*y,nx.y*x+B.y*y,nx.z*x+B.z*y); pa.setXYZ(k,P[i].x+na.getX(k)*rad,P[i].y+na.getY(k)*rad,P[i].z+na.getZ(k)*rad); } }
    pa.needsUpdate=na.needsUpdate=true; m.visible=true; };
  return m; }

/* ---------- 狀態 ---------- */
export const TRIP={ home:null, ctl:null, on:false, done:false, act:null, ph:0, still:0, stuck:0, goal:null };
globalThis.__dogTrip=TRIP;   // 測試用
let leash=null, side=1, mix=1;
let last=''; try{ last=localStorage.getItem('wcDogTrip')||''; }catch(e){}
export const nextAct=()=>{ const i=TRIP_ACTS.indexOf(last); return TRIP_ACTS[(i+1)%TRIP_ACTS.length]; };
const mark=a=>{ last=a; try{ localStorage.setItem('wcDogTrip',a); }catch(e){} };

/* 庭院的小狗建好時登記（yard_dog.js）。家升級時庭院會重蓋一隻新的：舊的還在外面就先把新的藏起來，回家時換成新的 */
export function registerDog(ctl,root){ ctl.root=root; ctl.gy=0; ctl.away=false; TRIP.home=ctl; if(TRIP.on&&TRIP.ctl!==ctl) ctl.pet.visible=false;
  ctl.leave=parent=>{ if(ctl.away) return; ctl.pet.updateWorldMatrix(true,false); ctl.away=true; ctl.st.called=null; ctl.st.mode='patrol'; ctl.st.idle=null; parent.attach(ctl.pet); fix(ctl); };
  ctl.startTrip=()=>begin(ctl); ctl.tripDone=()=>{ TRIP.done=true; TRIP.mode='buddy'; }; }
/* attach 之後位置在新的座標裡；姿勢只用左右轉 */
function fix(c){ const p=c.pet, e=new THREE.Euler().setFromQuaternion(p.quaternion,'YXZ'); c.st.x=p.position.x; c.st.z=p.position.z; c.st.yaw=e.y; c.gy=p.position.y; p.rotation.set(0,e.y,0); }
export const homeReady=()=>!globalThis.__noDogTrip&&!TRIP.on&&!!TRIP.home?.ready&&!TRIP.home.on&&TRIP.home.pet.visible&&inScene(TRIP.home.root);
const inScene=o=>{ for(;o;o=o.parent) if(o.isScene) return true; return false; };
function begin(ctl,mode='act'){ TRIP.mode=mode; TRIP.ctl=ctl; TRIP.on=true; TRIP.g=0; TRIP.sit=0; if(ctl.on) ctl.give?.(null); TRIP.done=false; TRIP.act=nextAct(); TRIP.goal=null; TRIP.stuck=0; }
/* 回家：小狗放回庭院（在庭院裡就留在原地，不在就放在狗屋旁邊） */
export function endTrip(){ const c=TRIP.ctl, h=TRIP.home; TRIP.on=false; TRIP.goal=null; if(leash) leash.visible=false; if(!c) return; TRIP.ctl=null; let at=null;
  if(c.on) c.give?.(null);
  if(h&&inScene(h.root)){ const w=c.pet.getWorldPosition(V()), l=h.root.worldToLocal(w.clone()); if(inYard(l)) at=[l.x,l.z]; }
  if(c!==h||!inScene(c.root)){ c.pet.removeFromParent(); if(h){ h.pet.visible=true; if(at){ h.st.x=at[0]; h.st.z=at[1]; } } c.away=false; return; }
  c.root.attach(c.pet); fix(c); c.gy=0; if(!at){ c.st.x=1.45; c.st.z=2.45; } c.pet.position.y=0; c.away=false; c.st.mode='patrol'; c.st.wait=2; c.st.idle='sit'; c.st.idleT=2; }
const inYard=l=>l.z<3.22&&l.z>.6&&Math.abs(l.x)+l.z/1.732<3.55;
/* visit.js 問：這個地方的小狗是哪一隻。沒有先出門就直接點名演出時（測試網址），小狗直接到廣場 */
export function dogAt(g,act){ if(TRIP.on&&TRIP.mode==='buddy'&&!TRIP_ACTS.includes(act)) return null; if(TRIP.on&&TRIP_ACTS.includes(act)&&TRIP.mode==='buddy'&&!TRIP.done){ TRIP.mode='act'; } if(TRIP_ACTS.includes(act)){ if(!TRIP.on){ const h=TRIP.home; if(!h?.ready) return null; begin(h); TRIP.act=act; TRIP.jump=true; } const c=TRIP.ctl; if(!c) return null; if(!c.away) c.leave(g); if(c.pet.parent!==g){ g.attach(c.pet); fix(c); } return c; }
  return TRIP.on?null:undefined; }

/* ---------- 每一格 ---------- */
function pose(c,dt,{moved=0,sit=0,wag=.24,wagF=8}){ const v=moved/max(1e-4,dt); TRIP.ph+=moved/.205*2*PI; const g=TRIP.g=(TRIP.g||0)+(clamp(v/.10)-(TRIP.g||0))*min(1,dt*9), w=sin(TRIP.ph)*.42*g; TRIP.sit=(TRIP.sit||0)+(sit-(TRIP.sit||0))*min(1,dt*5);
  c.apply({x:c.st.x,y:0,z:c.st.z,yaw:c.st.yaw,roll:0,P:{sit:TRIP.sit,lie:0,bow:0,nap:0,hp:-.10*TRIP.sit,hy:0,ht:0},G:{FL:w,FR:-w,BL:-w,BR:w},F:{open:.35*g,tongue:.35*g,squeeze:0,sleep:0,want:0},wag,wagF,sym:null},dt); }
/* 沿著市長接下來要走的路，往前 AHEAD 的那一點 */
function aheadOf(w){ const p=w.P.obj.position, v=w.vis, y=w.P.obj.rotation.y; let left=AHEAD;
  if(v&&(v.phase==='go'||v.phase==='out')&&v.pts){ let a=p; const go=v.phase==='go', ds=go&&TRIP_ACTS.includes(v.act)?dogStart(v.act):null, P=ds?[...v.pts.slice(0,-1),v.g.localToWorld(V(ds[0],0,ds[1])).setY(v.pts[v.pts.length-1].y)]:v.pts;   // 要演出的那一趟：最後走到自己的起點，不走到市長站的地方
    for(let k=v.i;k<P.length;k++){ const b=P[k], d=hypot(b.x-a.x,b.z-a.z); if(d>=left){ const u=left/d; return {x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u,z:a.z+(b.z-a.z)*u}; } left-=d; a=b; }
    return {x:a.x,y:a.y,z:a.z,short:!ds}; }
  return {x:p.x+sin(y)*AHEAD,y:p.y,z:p.z+cos(y)*AHEAD}; }
function toward(c,x,z,top,dt,people){ const s=c.st, dx=x-s.x, dz=z-s.z, d=hypot(dx,dz); if(d<.006) return 0; const go=atan2(dx,dz), turn=ang(go-s.yaw); s.yaw+=clamp(turn*min(1,dt*7),-3.2*dt,3.2*dt); const step=min(d,dt*min(top,.05+d*2.6)*max(.12,cos(turn))); let nx=s.x+dx/d*step, nz=s.z+dz/d*step;
  for(const q of people){ const ex=nx-q.x, ez=nz-q.z, e=hypot(ex,ez); if(e<.25&&e>1e-4&&e<hypot(s.x-q.x,s.z-q.z)){ /* 擋到人：沿著旁邊滑過去 */ const tx=-ez/e, tz=ex/e, k=(tx*dx+tz*dz)>=0?1:-1; nx=s.x+tx*k*step; nz=s.z+tz*k*step; } }
  const m=hypot(nx-s.x,nz-s.z); s.x=nx; s.z=nz; return m; }
/* 人走過來就讓開：往旁邊退，和人保持 .32（人不用讓小狗） */
function giveWay(c,people,dt,far=.32){ const s=c.st; let mx=0, mz=0; for(const q of people){ let ex=s.x-q.x, ez=s.z-q.z, e=hypot(ex,ez); if(e>=far) continue; if(e<.02){ ex=cos(s.yaw); ez=-sin(s.yaw); e=1; } const k=(far-min(e,far))/.12; mx+=ex/e*k; mz+=ez/e*k; }
  let m=hypot(mx,mz); /* 被兩個人夾在中間：往旁邊（垂直的方向）離開 */ { let c0=null, e0=far*.75; for(const q of people){ const e=hypot(s.x-q.x,s.z-q.z); if(e<e0){ e0=e; c0=q; } } if(c0&&m<.8){ let px=-(s.z-c0.z), pz=s.x-c0.x; const l=hypot(px,pz)||1, sg=px*sin(s.yaw)+pz*cos(s.yaw)>=0?1:-1; mx+=px/l*sg*1.6; mz+=pz/l*sg*1.6; m=hypot(mx,mz); } }
  if(m<.01) return 0; const step=min(.34*dt,m*.12), k=step/m; s.x+=mx*k; s.z+=mz*k; if(step>.003) s.yaw+=clamp(ang(atan2(mx,mz)-s.yaw)*min(1,dt*4),-2.5*dt,2.5*dt); return step; }
/* ---------- 陪伴 ---------- */
globalThis.__dogBuddy=B;   // 測試用
const eyesOf=pr=>{ const PP=dogShowPeople, r={}; for(const k of ['m','a']) if(PP[k]?.head) r[k]=pr.worldToLocal(PP[k].head.getWorldPosition(V())); return r; };
/* 兩人這一趟最後站的位置（這塊地的座標） */
const stands=(mayor,avery,g)=>[mayor,avery].map(w=>{ const v=w.vis, p=v&&v.pid===mayor.vis.pid&&v.phase==='go'&&v.pts?v.pts[v.pts.length-1]:w.P.obj.position; return g.worldToLocal(w.P.obj.parent.localToWorld(V(p.x,p.y,p.z))); });
/* 兩人還要走的路（這塊地的座標），小狗不坐在路上 */
const lanes=(mayor,avery,g)=>[mayor,avery].flatMap(w=>{ const v=w.vis; if(!v||v.phase!=='go'||!v.pts) return []; const L=[w.P.obj.position,...v.pts.slice(v.i)].map(p=>g.worldToLocal(w.P.obj.parent.localToWorld(V(p.x,p.y,p.z)))); return L.slice(1).map((b,i)=>[L[i],b]); });
const doing=v=>!!v&&!v.G?.inside&&v.G?.family!=='dog'&&(v.phase==='stay'||v.phase==='go'&&v.i>v.bi);
/* 坐在旁邊看：位置不動，只有姿勢；人靠過來就讓開 */
function company(c,dt,x,ppl,still){ const s=c.st, M=B.mind||=makeMind(); watchPair(M,dogShowPeople,dt); const pr=c.pet.parent, eyes=eyesOf(pr); let moved=still?0:giveWay(c,ppl,dt,.40);
  const o=mindPose(M,s,eyes,B.sitT); if(o.back){ s.x-=sin(s.yaw)*o.back*dt; s.z-=cos(s.yaw)*o.back*dt; moved+=o.back*dt; }
  /* 人走到旁邊去了：身體慢慢轉過去 */ const e=eyes[M.who]; if(e){ const d=ang(atan2(e.x-s.x,e.z-s.z)-s.yaw); B.turnT=Math.abs(d)>.80?B.turnT+dt:B.turning?B.turnT:0; if(B.turnT>1) B.turning=true; if(B.turning){ const k=clamp(d*min(1,dt*3),-1.3*dt,1.3*dt); s.yaw+=k; moved+=Math.abs(k)*.10; if(Math.abs(d)<.12){ B.turning=false; B.turnT=0; } } }
  B.sitT+=((moved>dt*.03?0:1)-B.sitT)*min(1,dt*4); TRIP.ph+=moved/.205*2*PI; TRIP.g=(TRIP.g||0)+(clamp(moved/dt/.10)-(TRIP.g||0))*min(1,dt*9); const w=sin(TRIP.ph)*.42*TRIP.g; o.G={FL:w,FR:-w,BL:-w,BR:w}; TRIP.sit=B.sitT;
  c.apply({x:s.x,y:o.y,z:s.z,yaw:s.yaw,roll:0,P:o.P,G:o.G,F:o.F,wag:o.wag,wagF:o.wagF,sym:o.sym},dt); }
function resetBuddy(){ B.v=null; B.spot=null; B.mind=null; B.route=null; B.turning=false; B.turnT=0; B.sitT=0; }
/* 在家：庭院的小狗自己走到旁邊坐好，坐好以後換這裡演反應；做完還給庭院 */
function homeBuddy(dt,x){ const h=TRIP.home, {mayor,avery}=x, v=mayor.vis; const act=h&&h.ready&&h.pet.visible&&!x.festival&&!x.night&&!x.rain&&v&&v.pid===x.home&&doing(v)&&avery.vis?.pid===x.home&&doing(avery.vis);
  if(!act){ if(B.yard){ B.yard=false; if(B.took){ B.took=false; if(h?.on) h.give({x:h.st.x,z:h.st.z,yaw:h.st.yaw}); } resetBuddy(); } return; }
  if(B.v!==v){ if(B.took&&h.on) h.give(null); B.took=false; resetBuddy(); B.v=v; B.yard=true; const g=h.root, P=stands(mayor,avery,g); B.spot=pickSpot(g,h.pet,h.st,P,P[0].y,false,lanes(mayor,avery,g))||'none'; B.wait=v.phase==='go'?.8:0; }
  if(B.spot==='none') return; const q=B.spot;
  if(!B.took){ if((B.wait-=dt)>0) return; h.call(q.x,q.z,q.yaw); if(!h.there) return; h.take(); B.took=true; B.sitT=1; TRIP.g=0; }
  company(h,dt,x,near(x,h.pet.parent,h.st),false); }
const near=(x,pr,s)=>x.walkers.filter(w=>w.P.obj.visible).map(w=>pr.worldToLocal(w.P.obj.getWorldPosition(V()))).filter(p=>hypot(p.x-s.x,p.z-s.z)<1.2);
const put=c=>{ c.pet.position.set(c.st.x,c.gy,c.st.z); c.pet.rotation.set(0,c.st.yaw,0); };   // 馬上放到新位置
/* 要不要跟出去 */
function joinWalk(dt,x){ const h=TRIP.home, {mayor,avery}=x, v=mayor.vis; B.age+=dt; if(globalThis.__noDogTrip||!x.homeOk||x.festival||x.night||x.rain||!h?.ready||h.on||!h.pet.visible||!inScene(h.root)) return;
  if(!mayor.P.obj.visible||!avery.P.obj.visible||avery.mode!=='follow'&&!avery.vis) return; const pr=mayor.P.obj.parent;
  /* 一開遊戲：兩人已經在外面散步 → 小狗就在旁邊（只有剛開始的一分半鐘內） */
  if(B.snap&&B.age<90&&(!v||v.phase==='go'&&v.pid!==x.home)){ B.snap=false; begin(h,'buddy'); h.leave(pr); const q=aheadOf(mayor); h.st.x=q.x; h.st.z=q.z; h.st.yaw=mayor.P.obj.rotation.y; h.gy=q.y; { const m=mayor.P.obj.position, a=avery.P.obj.position; if(min(hypot(q.x-m.x,q.z-m.z),hypot(q.x-a.x,q.z-a.z))<.35){ h.st.x=m.x-sin(h.st.yaw)*.55; h.st.z=m.z-cos(h.st.yaw)*.55; } } put(h); B.leash=0; return; }
  if(v) B.snap=false;
  /* 從家裡走出去：小狗先跑到門口等，兩人走到門口就一起走 */
  if(v&&v.pid===x.home&&v.phase==='out'&&!v.G?.inside){ h.call(.42,3.02,.5); const w=h.pet.getWorldPosition(V()), m=mayor.P.obj.getWorldPosition(V()), l=h.root.worldToLocal(m.clone()), d=hypot(w.x-m.x,w.z-m.z); B.ready=true; if(l.z>2.75&&d<1.5||h.there&&l.z>2.3){ B.ready=false; begin(h,'buddy'); h.leave(pr); B.leash=0; } return; }
  if(B.ready&&!v){ B.ready=false; const w=h.pet.getWorldPosition(V()), m=mayor.P.obj.getWorldPosition(V()); if(hypot(w.x-m.x,w.z-m.z)<2.2){ begin(h,'buddy'); h.leave(pr); B.leash=0; } } }
/* 在外面 */
function outBuddy(c,dt,x){ const {mayor,avery}=x, v=mayor.vis, s=c.st, h=TRIP.home, root=mayor.P.obj.parent; if(x.festival){ endTrip(); return; }
  const home=v&&v.pid===x.home;
  if((!v||v.phase==='go'&&v.i<=v.bi)&&mayor.P.obj.visible){ const w=c.pet.getWorldPosition(V()), m=mayor.P.obj.getWorldPosition(V()); if(hypot(w.x-m.x,w.z-m.z)>3){ /* 兩人被換到別的地方（剛開遊戲時）：小狗也一起 */ if(c.pet.parent!==root){ root.attach(c.pet); fix(c); } const q=aheadOf(mayor); s.x=q.x; s.z=q.z; s.yaw=mayor.P.obj.rotation.y; c.gy=q.y; put(c); B.v=null; } }
  if(home&&h&&inScene(h.root)&&v.phase!=='out'){ const l=h.root.worldToLocal(c.pet.getWorldPosition(V())); if(v.i>=v.bi&&inYard(l)&&l.z<3.16||v.phase!=='go'){ endTrip(); resetBuddy(); return; } }
  if(!mayor.P.obj.visible||v?.phase==='inside'||v?.opacity!=null&&v.opacity<.2){ /* 兩人在屋裡：在外面坐著等 */ B.leash=max(0,B.leash-dt/.35); B.mind=null; B.sitT+=(1-B.sitT)*min(1,dt*4); pose(c,dt,{sit:1,wag:.16,wagF:5}); return; }
  const act=doing(v)&&!home;
  if(act){ B.leash=max(0,B.leash-dt/.35);
    if(B.v!==v){ B.v=v; if(c.pet.parent!==v.g){ v.g.attach(c.pet); fix(c); } const P=stands(mayor,avery,v.g), k=pickSpot(v.g,c.pet,{x:s.x,z:s.z},P,P[0].y,true,lanes(mayor,avery,v.g)); B.spot=k; B.route=k?[...k.route]:null; B.mind=makeMind(); B.turning=false; B.faced=!k; B.rt=0; B.sitT=TRIP.sit||0; }
    const y=v.g.worldToLocal(mayor.P.obj.getWorldPosition(V())).y; if(v.phase==='go'||c.gy>y+.03||c.gy<y-.03) c.gy+=(clamp(y,c.gy-.06,c.gy+.06)-c.gy)*min(1,dt*8);
    const ppl=near(x,v.g,s);
    if(B.route?.length){ const q=B.route[0], last=B.route.length===1, moved=toward(c,q.x,q.z,TOP,dt,ppl)+giveWay(c,ppl,dt,.30); B.sitT=0; pose(c,dt,{moved,sit:0}); if(hypot(q.x-s.x,q.z-s.z)<(last?.03:.08)) B.route.shift(); B.rt=(B.rt||0)+dt; if(B.rt>14){ B.route=null; } if(!B.route?.length) B.rt=0; return; }
    if(B.spot&&!B.faced){ const d=ang(B.spot.yaw-s.yaw); s.yaw+=clamp(d*min(1,dt*6),-2.6*dt,2.6*dt); pose(c,dt,{moved:Math.abs(d)>.1?.05*dt:0,sit:Math.abs(d)<.5?1:0}); B.sitT=TRIP.sit; if(Math.abs(d)<.06) B.faced=true; return; }
    company(c,dt,x,ppl,false); return; }
  /* 做完了：開心轉一圈，再走到前面 */
  if(B.v){ if(B.faced) B.spin=1.5; resetBuddy(); B.faced=false; B.rt=0; }
  if(c.pet.parent!==root){ root.attach(c.pet); fix(c); }
  const P2=[mayor.P.obj.position,avery.P.obj.position];
  if(B.spin>0){ B.spin-=dt; s.yaw+=2*PI/1.5*dt; const m=giveWay(c,P2,dt); pose(c,dt,{moved:.16*dt+m,sit:0,wag:.36,wagF:12}); return; }
  const q=aheadOf(mayor); let moved=0; if(!q.short) moved=toward(c,q.x,q.z,hypot(q.x-s.x,q.z-s.z)>.7?.42:TOP,dt,P2); moved+=giveWay(c,P2,dt);
  const nearQ=hypot(q.x-s.x,q.z-s.z), y=mayor.P.obj.position.y+(q.y-mayor.P.obj.position.y)*clamp(1-nearQ/AHEAD); c.gy+=(y-c.gy)*min(1,dt*10);
  TRIP.still=moved>dt*.02?0:TRIP.still+dt; pose(c,dt,{moved,sit:TRIP.still>1.2?1:0}); B.leash=min(1,B.leash+(hypot(s.x-P2[0].x,s.z-P2[0].z)<.95?dt/.4:0)); }

export function tickTrip(dt,x){ const {mayor,avery,scene}=x;
  if(!mayor||!avery) return; const show=dogShow(); if(!TRIP.on){ B.leash=0; if(show?.def.leash) drawLeash(show.ctl,show,true,x,dt); else { if(leash) leash.visible=false; if(!show&&dt>0){ dt=min(dt,.1); homeBuddy(dt,x); joinWalk(dt,x); } } return; }
  const c=TRIP.ctl; dt=min(dt,.1);
  if(!inScene(c.root)&&!(TRIP.home&&inScene(TRIP.home.root))){ c.pet.removeFromParent(); TRIP.on=false; TRIP.ctl=null; if(leash) leash.visible=false; return; }
  const h=TRIP.home, playing=show&&show.ctl===c;
  if(!playing&&TRIP.mode==='buddy'){ if(dt>0) outBuddy(c,dt,x); if(TRIP.on) drawLeash(c,show,false,x,dt); return; }
  if(!playing){
    if(c.on&&(TRIP.off=(TRIP.off||0)+dt)>.5) c.on=false; if(!c.on) TRIP.off=0;
    if(!mayor.P.obj.visible||mayor.vis?.phase==='inside'){ endTrip(); return; }
    const goal=TRIP.goal&&(TRIP.goal.keep-=dt)>0?TRIP.goal:(TRIP.goal=null);
    if(goal){ const pr=c.pet.parent, ppl=[mayor,avery].map(w=>pr.worldToLocal(w.P.obj.getWorldPosition(V()))), s=c.st;
      if(TRIP.jump){ TRIP.jump=false; s.x=goal.x; s.z=goal.z; s.yaw=goal.yaw; }
      { const y=pr.worldToLocal(mayor.P.obj.getWorldPosition(V())).y; c.gy+=(y-c.gy)*min(1,dt*8); }
      const d=hypot(goal.x-s.x,goal.z-s.z); let moved=0; goal.t=(goal.t||0)+dt;
      if(d>.015){ if(!goal.route||(goal.rt-=dt)<=0){ goal.rt=2; const seg=(q,a,b)=>{ const x=b.x-a.x,z=b.z-a.z,l=x*x+z*z,u=l?clamp(((q.x-a.x)*x+(q.z-a.z)*z)/l):0; return hypot(a.x+x*u-q.x,a.z+z*u-q.z); };
          for(const body of [.28,.24,.20]){ goal.route=findYardPath({p:{x:s.x,z:s.z},q:{x:goal.x,z:goal.z},m:{x:99,z:99},valid:(a,b)=>ppl.every(q=>seg(q,a,b)>=min(body,hypot(a.x-q.x,a.z-q.z)-.002,hypot(goal.x-q.x,goal.z-q.z)-.01)),body:.1,strict:true}); if(goal.route) break; } goal.route=goal.route?[...goal.route]:[{x:goal.x,z:goal.z}]; }
        while(goal.route.length>1&&hypot(goal.route[0].x-s.x,goal.route[0].z-s.z)<.04) goal.route.shift(); const q=goal.route.length>1?goal.route[0]:goal; moved=toward(c,q.x,q.z,TOP,dt,[]); if(goal.t>12){ s.x+=(goal.x-s.x)*min(1,dt*3); s.z+=(goal.z-s.z)*min(1,dt*3); } }
      else { const turn=ang(goal.yaw-s.yaw); s.yaw+=clamp(turn*min(1,dt*6),-2.6*dt,2.6*dt); s.x+=(goal.x-s.x)*min(1,dt*6); s.z+=(goal.z-s.z)*min(1,dt*6); goal.there=Math.abs(turn)<.05&&TRIP.sit>.9; }
      pose(c,dt,{moved,sit:d>.015?0:1}); }
    else { /* 路上：走在市長前面 */
      const pr=mayor.P.obj.parent; if(!c.away) c.leave(pr); else if(c.pet.parent!==pr){ pr.attach(c.pet); fix(c); }
      const q=aheadOf(mayor), s=c.st; let moved=0; TRIP.jump=false; if(!q.short) moved=toward(c,q.x,q.z,TOP,dt,[mayor.P.obj.position,avery.P.obj.position]); moved+=giveWay(c,[mayor.P.obj.position,avery.P.obj.position],dt);
      /* 高度跟著腳下（人行道、馬路、庭院）：用市長的路線高度 */ const near=hypot(q.x-s.x,q.z-s.z), y=mayor.P.obj.position.y+(q.y-mayor.P.obj.position.y)*clamp(1-near/AHEAD); c.gy+=(y-c.gy)*min(1,dt*10);
      TRIP.still=moved>dt*.02?0:TRIP.still+dt; pose(c,dt,{moved,sit:TRIP.still>1.2?1:0});
      /* 走進家裡的庭院：放開牽繩，回到平常的小狗 */ if(h&&TRIP.done&&inScene(h.root)&&mayor.vis&&mayor.vis.phase!=='out'){ const l=h.root.worldToLocal(c.pet.getWorldPosition(V())); if(inYard(l)&&l.z<2.95){ endTrip(); return; } } } }
  drawLeash(c,show,playing,{mayor,avery,scene},dt); }
/* ---------- 繩子不穿過小狗和人（12-24 12:33 家長：繩子穿過小狗） ----------
   小狗的外形是量真的模型來的（座標跟著小狗：x 左右、y 高、z 往鼻子）：[起點, 終點, 半徑]。繩子的每一點只要在裡面就推到外面，再把整條順一順。 */
const DOG_SHAPE={ stand:[[[0,.175,-.075],[0,.180,.075],.092],[[0,.215,.045],[0,.300,.125],.098],[[0,.285,.185],[0,.285,.200],.050],[[0,.185,-.135],[0,.300,-.115],.062],[[.045,.02,.075],[.045,.14,.075],.040],[[-.045,.02,.075],[-.045,.14,.075],.040],[[.045,.02,-.075],[.045,.14,-.075],.040],[[-.045,.02,-.075],[-.045,.14,-.075],.040]],
  sit:[[[0,.095,-.065],[0,.205,.030],.096],[[0,.225,-.010],[0,.300,.060],.100],[[0,.285,.110],[0,.285,.130],.050],[[0,.085,-.150],[0,.195,-.160],.064],[[.045,.02,.075],[.045,.15,.060],.042],[[-.045,.02,.075],[-.045,.15,.060],.042]] };
const q0=V(), q1=V(), q2=V();
/* 推出膠囊：回傳有沒有碰到 */
function pushOut(p,[a,b,r],pad){ q0.set(a[0],a[1],a[2]); q1.set(b[0],b[1],b[2]).sub(q0); const l=q1.lengthSq(), u=l?clamp(q2.copy(p).sub(q0).dot(q1)/l):0; q2.copy(q0).addScaledVector(q1,u); const dx=p.x-q2.x, dy=p.y-q2.y, dz=p.z-q2.z, d=hypot(dx,dy,dz), R=r+pad; if(d>=R) return false; if(d<1e-4){ p.y+=R; return true; } const k=R/d; p.set(q2.x+dx*k,q2.y+dy*k,q2.z+dz*k); return true; }
/* 項圈上扣繩子的地方：在脖子旁邊（手在哪一邊就在哪一邊），換邊時從後頸上面繞過去 */
let hook=1, hookTo=1;
function hookAt(c,handL,dt){ if(hookTo>0?handL.x<-.10:handL.x>.10) hookTo=-hookTo; hook+=clamp(hookTo-hook,-dt*3.2,dt*3.2); const k=TRIP.sit||0, a=hook*PI/2, up=cos(a); return V(sin(a)*.100,.196+up*.125,.052-k*.050-up*.085); }
/* 整條繩子：dog＝小狗座標、bodies＝人（世界座標的直立膠囊） */
function clearRope(P,c,scene,bodies,floorY){ const pet=c.pet, n=P.length-1, k=clamp(TRIP.sit||0), S=[]; pet.updateWorldMatrix(true,false); const inv=pet.matrixWorld.clone().invert(), W=P.map(p=>scene.localToWorld(p.clone()));
  for(const L of k<.5?[DOG_SHAPE.stand]:[DOG_SHAPE.sit]) S.push(...L); if(k>.05&&k<.95) S.push(...(k<.5?DOG_SHAPE.sit:DOG_SHAPE.stand));
  const pad=.016, a0=W[0].clone(), a1=W[n].clone();
  for(let it=0;it<14;it++){ for(let i=1;i<n;i++){ const p=W[i]; p.applyMatrix4(inv); for(const s of S) pushOut(p,s,pad); p.applyMatrix4(pet.matrixWorld); if(i>5) for(const b of bodies) pushOut(p,b,.010); if(p.y<floorY+.012) p.y=floorY+.012; }
    if(it<11){ for(let i=1;i<n;i++) if(i<n-1||it<6){ q0.copy(W[i-1]).add(W[i+1]).multiplyScalar(.5); W[i].lerp(q0,.5); } W[0].copy(a0); W[n].copy(a1); } }
  for(let i=0;i<=n;i++) P[i].copy(scene.worldToLocal(W[i])); }
/* ---------- 牽繩：兩頭跟著手和項圈 ---------- */
function drawLeash(c,show,playing,{mayor,avery,scene},dt){
  if(!leash) leash=makeLeash(); if(leash.parent!==scene) scene.add(leash);
  const PP=dogShowPeople.m; if(!PP||!c.pet.visible||!mayor.P.obj.visible||!c.rig()){ leash.visible=false; return; }
  if(playing&&show.def.leash){ const L=show.def.leash(show.t,show); if(!L){ leash.visible=false; return; } show.S.updateWorldMatrix(true,false); const w=L.map(p=>show.S.localToWorld(p.clone())); TRIP.sit=show.dogSit??TRIP.sit; w[w.length-1]=c.pet.localToWorld(hookAt(c,c.pet.worldToLocal(w[0].clone()),dt)); leash.set(w.map(p=>scene.worldToLocal(p)),.0085,P=>clearRope(P,c,scene,[],c.pet.getWorldPosition(V()).y)); side=1; mix=1; return; }
  if(!c.away||TRIP.mode==='buddy'&&B.leash<=.01){ leash.visible=false; return; }
  /* 牽 Avery 的那隻手不拿牽繩：Avery 在市長左邊就用右手。換手時繩子滑過去 */
  const m=mayor.P.obj, a=avery.P.obj, y=m.rotation.y, lat=(a.position.x-m.position.x)*cos(y)-(a.position.z-m.position.z)*sin(y); const want=lat>=.06?1:lat<=-.06?0:side; if(want!==side){ side=want; mix=0; } mix=min(1,mix+dt/.45);
  const palm=i=>PP.rigs[i].palm.getWorldPosition(V()), e=mix*mix*(3-2*mix), A=palm(side).lerp(palm(1-side),1-e), C1=c.pet.localToWorld(hookAt(c,c.pet.worldToLocal(A.clone()),dt)), d=A.distanceTo(C1), fy=mayor.P.obj.getWorldPosition(V()).y, mid=k=>{ const p=A.clone().lerp(C1,k); p.y=max(fy+.03,p.y-max(0,.75-d)*.32*sin(PI*k)); return p; };
  const cap=(w,r0)=>{ const p=w.P.obj.getWorldPosition(V()); return [[p.x,p.y+.04,p.z],[p.x,p.y+.24,p.z],r0]; };
  leash.set([A,mid(.28),mid(.55),mid(.8),C1].map(p=>scene.worldToLocal(p)),TRIP.mode==='buddy'?.0085*B.leash:.0085,P=>clearRope(P,c,scene,[cap(mayor,.070),cap(avery,.080)],fy)); }
