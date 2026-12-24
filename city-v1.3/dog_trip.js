/* 12-24 家長：小狗跟市長、Avery 出門（市民廣場）。
   ・全城只有一隻：出門時把庭院那隻小狗整個搬出來（ctl.leave），回到家再搬回去（ctl.back）；出門時狗屋是空的。
   ・路上：市長一手牽 Avery、一手牽牽繩，小狗走在前面，速度跟兩人一樣，不另外加快。
   ・到了廣場：站位、演出交給 dog_play.js（動作在 dog_acts_trip.js），牽繩也用這裡同一條。
   ・關掉：globalThis.__noDogTrip=1，遊戲就和沒有這個檔案一樣。
   排程在 life.js 的 tripTick；市民廣場的組在 visits/plaza.js（actionOnly，平常的抽籤不會抽到）。 */
import * as THREE from 'three';
import { dogShow, dogShowPeople, dogStart } from './dog_play.js?v=1';
import { findYardPath } from './yard-path.js?v=yard3';
const {sin,cos,PI,min,max,hypot,atan2,exp}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(x,a=0,b=1)=>max(a,min(b,x));
const ang=a=>atan2(sin(a),cos(a)), ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
export const TRIP_ACTS=['dogWrap','dogRun'];
const AHEAD=.50, TOP=.34;   // 走在市長前面多遠；最快的速度（小狗平常走路）

/* ---------- 牽繩：一條細細的紅繩，兩頭跟著手和項圈 ---------- */
export function makeLeash(){
  const N=72, RD=8, n=(N+1)*RD, geo=new THREE.BufferGeometry(), pa=new THREE.BufferAttribute(new Float32Array(n*3),3), na=new THREE.BufferAttribute(new Float32Array(n*3),3), I=[];
  for(let i=0;i<N;i++) for(let j=0;j<RD;j++){ const a=i*RD+j, b=i*RD+(j+1)%RD; I.push(a,b,a+RD,b,b+RD,a+RD); }
  geo.setAttribute('position',pa); geo.setAttribute('normal',na); geo.setIndex(I);
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0xe5443c,roughness:.75,emissive:0x7a1510,emissiveIntensity:.25})); m.frustumCulled=false; m.name='牽繩'; Object.assign(m.userData,{noMerge:1,keep:1,noRay:true,noBake:true,moving:true}); m.raycast=()=>{}; m.visible=false;
  m.set=(ctrl,rad=.0085)=>{ const cv=new THREE.CatmullRomCurve3(ctrl,false,'centripetal'), P=cv.getSpacedPoints(N); let nx=V(0,0,1); const T=V(), B=V();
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
  ctl.startTrip=()=>begin(ctl); ctl.tripDone=()=>{ TRIP.done=true; }; }
/* attach 之後位置在新的座標裡；姿勢只用左右轉 */
function fix(c){ const p=c.pet, e=new THREE.Euler().setFromQuaternion(p.quaternion,'YXZ'); c.st.x=p.position.x; c.st.z=p.position.z; c.st.yaw=e.y; c.gy=p.position.y; p.rotation.set(0,e.y,0); }
export const homeReady=()=>!globalThis.__noDogTrip&&!TRIP.on&&!!TRIP.home?.ready&&!TRIP.home.on&&TRIP.home.pet.visible&&inScene(TRIP.home.root);
const inScene=o=>{ for(;o;o=o.parent) if(o.isScene) return true; return false; };
function begin(ctl){ TRIP.ctl=ctl; TRIP.on=true; TRIP.done=false; TRIP.act=nextAct(); TRIP.goal=null; TRIP.stuck=0; }
/* 回家：小狗放回庭院（在庭院裡就留在原地，不在就放在狗屋旁邊） */
export function endTrip(){ const c=TRIP.ctl, h=TRIP.home; TRIP.on=false; TRIP.goal=null; if(leash) leash.visible=false; if(!c) return; TRIP.ctl=null; let at=null;
  if(c.on) c.give?.(null);
  if(h&&inScene(h.root)){ const w=c.pet.getWorldPosition(V()), l=h.root.worldToLocal(w.clone()); if(inYard(l)) at=[l.x,l.z]; }
  if(c!==h||!inScene(c.root)){ c.pet.removeFromParent(); if(h){ h.pet.visible=true; if(at){ h.st.x=at[0]; h.st.z=at[1]; } } c.away=false; return; }
  c.root.attach(c.pet); fix(c); c.gy=0; if(!at){ c.st.x=1.45; c.st.z=2.45; } c.pet.position.y=0; c.away=false; c.st.mode='patrol'; c.st.wait=2; c.st.idle='sit'; c.st.idleT=2; }
const inYard=l=>l.z<3.22&&l.z>.6&&Math.abs(l.x)+l.z/1.732<3.55;
/* visit.js 問：這個地方的小狗是哪一隻。沒有先出門就直接點名演出時（測試網址），小狗直接到廣場 */
export function dogAt(g,act){ if(TRIP_ACTS.includes(act)){ if(!TRIP.on){ const h=TRIP.home; if(!h?.ready) return null; begin(h); TRIP.act=act; TRIP.jump=true; } const c=TRIP.ctl; if(!c) return null; if(!c.away) c.leave(g); if(c.pet.parent!==g){ g.attach(c.pet); fix(c); } return c; }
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
function giveWay(c,people,dt){ const s=c.st; let mx=0, mz=0; for(const q of people){ let ex=s.x-q.x, ez=s.z-q.z, e=hypot(ex,ez); if(e>=.32) continue; if(e<.02){ ex=cos(s.yaw); ez=-sin(s.yaw); e=1; } const k=(.32-min(e,.32))/.12; mx+=ex/e*k; mz+=ez/e*k; }
  const m=hypot(mx,mz); if(m<.01) return 0; const step=min(.34*dt,m*.12), k=step/m; s.x+=mx*k; s.z+=mz*k; if(step>.003) s.yaw+=clamp(ang(atan2(mx,mz)-s.yaw)*min(1,dt*4),-2.5*dt,2.5*dt); return step; }
export function tickTrip(dt,{mayor,avery,scene}){
  if(!mayor||!avery) return; const show=dogShow(); if(!TRIP.on){ if(show?.def.leash) drawLeash(show.ctl,show,true,{mayor,avery,scene},dt); else if(leash) leash.visible=false; return; }
  const c=TRIP.ctl; dt=min(dt,.1);
  if(!inScene(c.root)&&!(TRIP.home&&inScene(TRIP.home.root))){ c.pet.removeFromParent(); TRIP.on=false; TRIP.ctl=null; if(leash) leash.visible=false; return; }
  const h=TRIP.home, playing=show&&show.ctl===c;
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
/* ---------- 牽繩：兩頭跟著手和項圈 ---------- */
function drawLeash(c,show,playing,{mayor,avery,scene},dt){
  if(!leash) leash=makeLeash(); if(leash.parent!==scene) scene.add(leash);
  const PP=dogShowPeople.m; if(!PP||!c.pet.visible||!mayor.P.obj.visible||!c.rig()){ leash.visible=false; return; }
  if(playing&&show.def.leash){ const L=show.def.leash(show.t,show); if(!L){ leash.visible=false; return; } show.S.updateWorldMatrix(true,false); leash.set(L.map(p=>scene.worldToLocal(show.S.localToWorld(p.clone())))); side=1; mix=1; return; }
  if(!c.away){ leash.visible=false; return; }
  /* 牽 Avery 的那隻手不拿牽繩：Avery 在市長左邊就用右手。換手時繩子滑過去 */
  const m=mayor.P.obj, a=avery.P.obj, y=m.rotation.y, lat=(a.position.x-m.position.x)*cos(y)-(a.position.z-m.position.z)*sin(y); const want=lat>=.06?1:lat<=-.06?0:side; if(want!==side){ side=want; mix=0; } mix=min(1,mix+dt/.45);
  const palm=i=>PP.rigs[i].palm.getWorldPosition(V()), e=mix*mix*(3-2*mix), A=palm(side).lerp(palm(1-side),1-e), B=c.collar(), d=A.distanceTo(B), floor=min(A.y,m.position.y+.02), mid=k=>{ const p=A.clone().lerp(B,k); p.y=max(m.position.y+.03,p.y-max(0,.75-d)*.32*sin(PI*k)); return p; };
  leash.set([A,mid(.28),mid(.55),mid(.8),B].map(p=>scene.worldToLocal(p))); }
