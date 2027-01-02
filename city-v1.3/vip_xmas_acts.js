/* 12-22 聖誕節雙人動作（家長同意的分鏡，每個 40 秒；廣場、市政廳、市長的家）。這個檔是共用的「演出引擎」，每個動作寫在 vip_xmas_*.js。
   ・全部在真正的城市裡演：st.stage＝這個動作在那棟建築裡的位置（路線檔的 G.stage 換算成世界座標），樹、麋鹿、茶桌都用場景本來的。
   ・舞台座標：原點＝stage，+z 是面向小朋友的方向，單位和城市一樣（市長身高約 .5）。
   ・兩個人共用同一個時鐘（以市長為準）。人走路用遊戲本來的走路；手、腿長度固定（poseHandV6、固定腿長），不會伸長。
   ・手的目標寫 [x,y,z] ＝自己身體的座標（跟著身體彎）；寫函式＝舞台座標（跟著道具）。 */
import * as THREE from 'three';
import { placeBody, legTo, ANK } from './vip_pose.js?v=xm1223';
import { createSkirt } from './vip_skirt.js?v=m1224x';
import { puff } from './vip_star_fx.js?v=xm1223';
import { faceAt, playFx } from './vip_act_fx.js?v=astro0102y';
import { PLAZA } from './vip_xmas_plaza.js?v=m1224x';
import { HALL } from './vip_xmas_hall.js?v=xm1223';
import { YARD } from './vip_xmas_yard.js?v=xm1223';
import { NEWYEAR } from './vip_newyear.js?v=astro0102y';
import { SHOPS } from './vip_shop.js?v=fd5';
import { FOODS } from './vip_food.js?v=fd5';
import {schoolAwards} from './vip_school_awards.js?v=astro0102y';
import { LEMON } from './vip_lemon.js?v=astro0102y';
import { PUMPKIN } from './vip_pumpkin.js?v=astro0102y';
import { TEAPICK } from './vip_teapick.js?v=astro0102y';
import { PICKS } from './vip_pick.js?v=astro0102y';
import { PULL } from './vip_pull.js?v=astro0102y';
import { GARDEN } from './vip_cart.js?v=astro0102y';
import { WATER } from './vip_garden_water.js?v=astro0102y';
import { WHEAT } from './vip_wheat.js?v=astro0102y';
import { RELAYS } from './vip_school_relay.js?v=astro0102y';
import { ORCHARD } from './vip_orchard.js?v=astro0102y';
import { PLANETNIGHT } from './vip_planetarium.js?v=astro0102y';
export { orchardTap } from './vip_orchard.js?v=astro0102y';
const {sin,cos,PI,hypot,min,max,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(x,a=0,b=1)=>max(a,min(b,x));
const ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), near=(a,b)=>{ const d=((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI; return a+d; };
export const XMAS_SECONDS=40, HOP=1.45;
/* 12-31 家長：蹲姿要再好看一點 → 幾種給她挑（動作檔寫 squatStyle）。foot：腳踝在哪裡（左、右）、膝蓋朝哪裡 */
const two=(x,y,z,fx,fy,yaw,pitch)=>[1,-1].map(g=>({at:[g*x,y,z],fwd:[g*fx,fy,1],yaw:g*yaw,pitch}));
export const SQUATS={
  B:{drop:.150,z:-.052,foot:two(.060,0,.020,.06,.55,.08,0)},                 // 雙腳併攏、膝蓋朝前
  C:{drop:.160,z:-.012,foot:two(.052,.034,-.012,.10,.10,.06,.62)},           // 踮腳蹲：腳跟離地、坐在腳跟上
  D:{drop:.112,z:-.010,foot:[{at:[.066,0,.112],fwd:[.05,.6,1],yaw:.05,pitch:0},{at:[-.062,.020,-.105],fwd:[0,-1.2,.9],yaw:0,pitch:.95}]},   // 單膝跪
  E:{drop:.176,z:-.030,foot:two(.058,-.012,-.050,.08,-.30,.0,1.45)} };       // 雙膝跪坐
/* 野餐開頭、結尾那一跳（vip_pair.js 的 jump）：蹲一下 → 跳起來、手往兩旁張開 → 落地再蹲一下 */
const hopOf=(d,t)=>{ let air=0,bend=0; for(const s of [d.pre?-d.pre:null,d.hopEnd,...(d.hops||[])]) if(s!=null){ const u=ease(s+.32,s+.99,t); air+=4*u*(1-u); bend+=ease(s,s+.24,t)-ease(s+.24,s+.36,t)+ease(s+.95,s+1.08,t)-ease(s+1.08,s+1.38,t); } return {air,bend}; };
export const XDEF={...PLAZA,...HALL,...YARD,...NEWYEAR,...SHOPS,...FOODS,...LEMON,...PUMPKIN,...TEAPICK,...PICKS,...PULL,...GARDEN,...WATER,...WHEAT,...RELAYS,...ORCHARD,...PLANETNIGHT,xSchoolAwards:schoolAwards};
/* slow:[[開始,結束,倍率]…]＝這幾段整體放慢（轉身太快的地方），道具、手、符號都一起慢，不會對不上；playSec＝真正的秒數 */
export const rateAt=(d,t)=>{ let k=1; for(const [a,b,r] of d.slow||[]) k=min(k,1-(1-r)*(ease(a-.25,a+.05,t)-ease(b-.05,b+.25,t))); return (d.rate||1)*k; };
/* 12-31 家長：小跑步和動作中間會停一下 → 一口氣跑到做動作的位置，動作直接從 t0 秒（跑到以後）開始演，不再多跑一次 */
const preOf=d=>d.t0!=null?-d.t0:d.pre||0;
/* 待機動作（12-31 11:38 家長）：動作檔寫 hold:幾秒，演到那一刻就停住、一直輕輕搖，等小朋友點；點了（actGo）才往下演。show.holdT＝已經等了幾秒 */
export const actHolding=()=>!!show?.holding, actGo=()=>{ if(show?.holding){ show.goN=(show.goN||0)+1; show.holding=false; } };
/* 還在演（或在等小朋友點）：不要因為時間到就走掉。holds 可以寫好幾個停下來等的時間 */
export const actBusy=()=>!!show&&show.def.hold!=null&&show.t<(show.def.seconds||0)-.05;
/* 站著時腳自然微開（12-31 家長：腳併攏搖起來不自然；也不可以站到一半忽然跨開 → 剛到、轉身站定時就順便分開，之後不動）。u 0～1，回傳 [往外多少, 抬多高] */
const spread=(i,u)=>{ const q=ease(i*.5,.5+i*.5,u); return [.028*q,.012*sin(PI*q)]; };
export const playSec=d=>{ const end=d.seconds||XMAS_SECONDS; let t=-preOf(d), n=0; while(t<end){ t+=rateAt(d,t)/120; n++; } return n/120; };
export const XMAS_ACTS=new Set(Object.keys(XDEF));
const SC={m:.56,a:.448}, DEEP=.172;   // DEEP：蹲下時身體往下多少（自己的比例）

/* 走位：[從幾秒, 到幾秒, x, z, 面向]。走遠一點時先轉向要走的方向，到了再轉回來 */
const CV=new WeakMap(); function curveOf(o){ let c=CV.get(o); if(!c){ c=new THREE.CatmullRomCurve3(o.curve.map(([x,z])=>V(x,0,z)),false,'centripetal'); c.arcLengthDivisions=120; c.L=c.getLength(); CV.set(o,c); } return c; }
/* steady：慢慢起步、中間一樣快、慢慢停（12-25 進出商店） */
const steady=(q,r=.12)=>{ q=clamp(q); const v=1/(1-r); return q<r?v*q*q/(2*r):q>1-r?1-v*(1-q)*(1-q)/(2*r):v*(q-r/2); };
/* 走曲線：{t0,t1,curve:[[x,z]…],yaw}（第一點＝現在的位置），面向跟著路轉，最後轉到 yaw */
export function where(list,t){ let [x,z,yaw]=list[0], len=0, v=0, vx=0, vz=0;
  for(let i=1;i<list.length;i++){ if(list[i].fn){ const o=list[i]; if(t<=o.t0) break;   /* 01-01 抬籃子：fn(u)→[x,z,面向]，可以面對面側著走 */
      if(!o.tab){ o.tab=[0]; let a=o.fn(0); for(let j=1;j<=60;j++){ const b=o.fn(j/60); o.tab.push(o.tab[j-1]+hypot(b[0]-a[0],b[1]-a[1])); a=b; } }
      const T=o.t1-o.t0, u=clamp((t-o.t0)/T), p=o.fn(u), j=min(59,u*60|0), L=o.tab[j]+(o.tab[j+1]-o.tab[j])*(u*60-j); len+=L; x=p[0]; z=p[1]; yaw=near(yaw,p[2]);
      if(u<1){ const q=o.fn(min(1,u+.005)), du=(min(1,u+.005)-u)*T; vx=(q[0]-p[0])/du; vz=(q[1]-p[1])/du; v=hypot(vx,vz); break; } v=vx=vz=0; continue; }
    if(list[i].curve){ const o=list[i]; if(t<=o.t0) break; const C=curveOf(o), u=clamp((t-o.t0)/(o.t1-o.t0)), F=o.steady?q=>steady(q,o.steady===true?.12:o.steady):q=>{ q=clamp(q); return .6*ease(0,1,q)+.4*q*q*(3-2*q)*(1)+0; }, e=F(u), p=C.getPointAt(clamp(e)), T=C.getTangentAt(clamp(e,.001,.999)), go=near(yaw,Math.atan2(T.x,T.z)), Yb=near(go,o.yaw);
      const y=u<.5?yaw+(go-yaw)*ease(0,.16,u):go+(Yb-go)*ease(.84,1,u); len+=C.L*e; if(u<1){ v=C.L*abs(F(u+.01)-e)/(.01*(o.t1-o.t0)); vx=T.x*v; vz=T.z*v; } x=p.x; z=p.z; yaw=u<1?y:o.yaw; if(u<1) break; v=vx=vz=0; continue; }
    const [t0,t1,X,Z,Y0]=list[i]; if(t<=t0) break; vx=vz=0; const Y=near(yaw,Y0), u=clamp((t-t0)/(t1-t0)), D=hypot(X-x,Z-z), far=D>.16&&!list[i][5], e=far?ease(.14,.90,u):ease(0,1,u);
    let y=yaw+(Y-yaw)*e; if(far){ const go=near(yaw,Math.atan2(X-x,Z-z)), Yb=near(go,Y); y=u<.5?yaw+(go-yaw)*ease(0,.42,u):go+(Yb-go)*ease(.52,1,u); }
    len+=D*e; if(u<1){ const e2=far?ease(.14,.90,u+.01):ease(0,1,u+.01); v=D*abs(e2-e)/(.01*(t1-t0)); if(D>1e-5){ vx=(X-x)/D*v; vz=(Z-z)/D*v; } if(u<=0||e<=0) v=v; }
    x+=(X-x)*e; z+=(Z-z)*e; yaw=u<1?y:Y; if(u<1) break; v=vx=vz=0; }
  return {x,z,yaw,len,v,vx,vz}; }
/* 分段目標：[從幾秒, 到幾秒, 目標, 弧線高度]。回傳 {p, w}（w＝有沒有目標） */
export const win=(list,t)=>{ let s=0; for(const [a,b,c,d,k=1] of list||[]) s+=k*(ease(a,b,t)-ease(c,d,t)); return s; };
function seg(list,t,at){ let from=null,to=null,k=1,arc=0; for(const s of list||[]){ if(t<s[0]) break; from=to; to=s[2]; k=ease(s[0],s[1],t); arc=s[3]||0; }
  const A=from?at(from):null, B=to?at(to):null; if(A&&B) return {p:A.lerp(B,k).add(V(0,arc*sin(PI*k),0)),w:1}; if(B) return {p:B,w:k}; if(A) return {p:A,w:1-k}; return {p:null,w:0}; }

/* ---------- 給動作檔用的小工具 ---------- */
const mats=new Map(), M=(c,r=.8)=>{ const k=c+'|'+r; if(!mats.has(k)) mats.set(k,new THREE.MeshStandardMaterial({color:c,roughness:r})); return mats.get(k); };
const ballGeo=new THREE.SphereGeometry(1,20,14);
export const K={ V,ease,clamp,M,win,sin,cos,PI,THREE,
  group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; },
  put(p,geo,mat,x=0,y=0,z=0){ const o=new THREE.Mesh(geo,mat&&mat.isMaterial?mat:M(mat)); o.position.set(x,y,z); o.castShadow=true; p.add(o); return o; },
  oval(p,c,x,y,z,a,b=a,d=a){ const o=K.put(p,ballGeo,c,x,y,z); o.scale.set(a,b,d); return o; },
  cyl(p,c,x,y,z,r,h,r2=r){ return K.put(p,new THREE.CylinderGeometry(r,r2,h,20),c,x,y,z); },
  box(p,c,x,y,z,w,h,d){ return K.put(p,new THREE.BoxGeometry(w,h,d),c,x,y,z); },
  glow:(c,o=1)=>new THREE.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1}),
  /* 一把散開的小東西（雪花、亮片、雪粉），每次都一樣，不會亂跳 */
  puff,   // 寫在 vip_star_fx.js（12-23 獨立出來）
  flakeTex(){ if(K._f) return K._f; const c=document.createElement('canvas'); c.width=c.height=96; const g=c.getContext('2d'); g.translate(48,48); g.lineCap='round'; const draw=()=>{ g.beginPath(); for(let i=0;i<6;i++){ g.save(); g.rotate(i*PI/3); g.moveTo(0,0); g.lineTo(0,-36); for(const [y,w] of [[-15,9],[-26,7]]){ g.moveTo(-w,y-7); g.lineTo(0,y); g.lineTo(w,y-7); } g.restore(); } g.stroke(); }; g.strokeStyle='#8cc4ea'; g.lineWidth=8; draw(); g.strokeStyle='#ffffff'; g.lineWidth=4.5; draw(); const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return K._f=t; },
  flake(p,s=.03){ const o=new THREE.Sprite(new THREE.SpriteMaterial({map:K.flakeTex(),transparent:true,depthWrite:false})); o.scale.setScalar(s); p.add(o); return o; },
  /* 12-23 家長：道具一律跳一下出現、跳一下不見。a＝幾秒出現、b＝幾秒消失 → {s 大小, y 跳多高, on} */
  /* 12-23 06:15 家長：跳的是「人」不是道具（和草地野餐一樣）：開始、結束兩個人各跳一下，人在空中的時候道具出現／消失。
     動作檔寫 pre:HOP（開頭多這幾秒給跳，那段的時間是負的）、hopEnd:幾秒（結尾那一跳開始的時間）；道具大小用 K.show(t,def) */
  show(t,d){ return ease(-HOP+.45,-HOP+.85,t)*(1-ease(d.hopEnd+.45,d.hopEnd+.85,t)); },
  pop(t,a,b){ const u=clamp((t-a)/.45), v=clamp((t-b)/.45), s=(u<.6?1.14*(u/.6)*(2-u/.6):1.14-.14*(u-.6)/.4)*(1-v*v); return {s:s+1e-4,y:.075*sin(PI*clamp(u*1.15))+.075*sin(PI*min(1,v*1.1)),on:t>a&&t<b+.45}; },
  star(p,c,s){ const o=K.put(p,new THREE.OctahedronGeometry(1,0),K.glow(c)); o.scale.set(s,s*1.35,s*.6); o.castShadow=false; return o; },
  gem(p,c,r){ const o=K.oval(p,new THREE.MeshStandardMaterial({color:c,roughness:.22,metalness:.35}),0,0,0,r); return o; } };
export const keepAll=o=>o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; x.userData.noRay=true; });

/* ---------- 一場演出（兩個人共用） ---------- */
const PP={}; let show=null;
function open(act,st,parent){ if(show?.act===act&&show.key===st.stage.key) return show; close(); const raw=XDEF[act], def=typeof raw==='function'?raw(st.stage.info||{}):raw, S=new THREE.Group(); S.name='聖誕演出 '+act; parent.add(S);
  S.position.set(st.stage.x,st.stage.y,st.stage.z); S.rotation.y=st.stage.yaw; S.updateMatrixWorld(true);
  show={act,key:st.stage.key,def,S,t:0,info:st.stage.info||{},yard:st.stage.yard||null,lot:st.stage.lot,users:new Set()};
  show.V=V; const pos=(k,t=show.t)=>show.def.position?show.def.position(k,t):where((show.def.livePos?show.def:def).move[k],t);   /* livePos：同一趟接下一個動作時，手和視線跟著新動作的站位算 */
  /* 某人身體前面的一點（舞台座標）：x 往他的左手邊、y 高度、z 前面，都用他自己的比例 */
  show.front=(k,x,y,z,t=show.t)=>{ const q=pos(k,t), s=SC[k], c=cos(q.yaw), n=sin(q.yaw); return V(q.x+(x*c+z*n)*s,y*s+(PP[k]?.lift||0),q.z+(-x*n+z*c)*s); };
  show.pos=pos; show.palm=(k,i)=>S.worldToLocal(PP[k].rigs[i].palm.getWorldPosition(V())); show.palms=k=>show.palm(k,0).lerp(show.palm(k,1),.5);
  show.track=(list,t)=>seg(list,max(0,t),f=>typeof f==='function'?f(t):V(...f));
  show.props=def.build?def.build(S,show,K)||{}:{}; keepAll(S); return show; }
/* 同一次出去玩，一個動作直接接下一個（12-31 菜園：小朋友點哪一塊就做哪一塊）：兩個人從現在站的地方接著走，不回到大門。stage＝這棟建築裡的 [x,z,轉向]、wait＝幾秒後換 */
export function actSwap(act,stage,wait=0){ if(show&&!show.next) show.next={act,stage,wait}; }
function swapNow(){ const {act,stage}=show.next, S=show.S, lot=show.lot; show.next=null; const from={}; for(const k of ['m','a']){ const o=PP[k].out.obj, p=lot.worldToLocal(o.position.clone()), f=lot.localToWorld(V(0,0,1)).sub(lot.localToWorld(V())); from[k]=[p.x,p.z,o.rotation.y-Math.atan2(f.x,f.z)]; }
  show.def.end?.(show,K); for(const o of [...S.children]) S.remove(o); const w=lot.localToWorld(V(stage[0],0,stage[1])), f=lot.localToWorld(V(0,0,1)).sub(lot.localToWorld(V())); S.position.set(w.x,S.position.y,w.z); S.rotation.y=Math.atan2(f.x,f.z)+(stage[2]||0); S.updateMatrixWorld(true);
  globalThis.__actFrom=from; const raw=XDEF[act]; show.def=typeof raw==='function'?raw(show.info):raw; globalThis.__actFrom=null; show.goN=0; show.holding=false; show.hT=0; show.t=-(preOf(show.def)); show.gen=(show.gen||0)+1; show.props=show.def.build?show.def.build(S,show,K)||{}:{}; keepAll(S); for(const k of ['m','a']) PP[k].el=0; }
function close(){ if(!show) return; show.def.end?.(show,K); show.S.removeFromParent(); show.S.traverse(o=>{ if(o.isMesh&&o.geometry!==ballGeo) o.geometry.dispose(); }); show=null; }
export const finalXmasProps=()=>{ if(show?.def.afterShare)show.def.props?.(show.t,show,K,show.props); };
export const xmasShow=()=>show;   // 檢查用
globalThis.__xshow=()=>({show,PP});

export function installXmasActs(out,ctx){
  const {avery,body,head,legs,knees,ankles,rigs,dress,poseHand}=ctx, k=avery?'a':'m', s=SC[k];
  const A=PP[k]={headwear:ctx.headwear,out,poseHand,rigs,head,body,legs,knees,ankles,el:0,on:null,lift:0,s,err:[0,0],ctx};
  const base=out.anim; const legRest=legs.map(l=>l.position.clone()); let skirt=null, chairSkirt=null, chairT=0, baseY=0, from=null, extra=null;
  /* 12-22 家長：頭不能像一顆球直接掛在身體上轉。做法：
     ① 先左右轉、再上下（YXZ），轉頭時低頭才不會變成歪頭；② 起步慢、停下來也慢（彈簧），不會突然甩；
     ③ 上半身跟著轉一點（約 28%）、低頭抬頭時脖子跟著往前往後；④ 轉到一半時頭微微低一下，像真的在轉。
     鏡頭意識：主鏡頭在正前方，頭最多轉到側面，不會把後腦勺對著鏡頭 */
  const hr=head.position.clone(), HS={y:0,p:0,vy:0,vp:0}; let turnShare=0, swayT=0, swayOn=false;
  function lookTarget(world,yMax,facing,CAM,gz=0){ CAM+=(2.4-CAM)*gz; if(!world) return [0,0]; const l=out.obj.worldToLocal(world.clone()).sub(V(0,(.60-DEEP*A.sq)*s,0)).applyAxisAngle(V(0,1,0),-A.tw||0);
    const f=near(0,facing), y=clamp(clamp(Math.atan2(l.x,l.z),-yMax,yMax),min(-CAM-f,yMax),max(CAM-f,-yMax)), p=clamp(-Math.atan2(l.y,hypot(l.x,l.z))*(.55+.40*gz),-.42,.19+.25*gz); return [y,p]; }
  const spring=(k,v,to,w,dt)=>{ const n=max(1,Math.ceil(dt/.012)), h=dt/n; for(let i=0;i<n;i++){ HS[v]+=(w*w*(to-HS[k])-2*w*.92*HS[v])*h; HS[k]+=HS[v]*h; } };
  /* soft：演完接回平常站姿時，頭、上半身、手花 .7 秒慢慢回來，不會一格跳回去 */
  const TAIL=[head,body,...rigs.map(r=>r.arm)]; let tail=null;
  function stop(){ if(!A.on) return; if(XDEF[A.on]?.soft){ tail={t:0,q:TAIL.map(o=>o.quaternion.clone())}; out.obj.userData.softTurn=1.1; } A.on=null; out.obj.userData.xHold=true; if(A.yawEnd!=null) out.obj.rotation.y=A.yawEnd; A.yawEnd=null;   /* 演完先維持最後的面向，不突然轉回原本站點的方向（visit.js） */
    head.rotation.order='XYZ'; head.position.copy(hr); A.snap=A.mix=null; A.was=undefined; skirt?.restore(); A.lift=0; if(!avery&&out.jupiter){ out.jupiter.jup.scale.setScalar(1); out.jupiter.orbit.root.visible=true; } out.obj.position.y=baseY; body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach((l,i)=>{ l.rotation.set(0,0,0); l.position.copy(legRest[i]); }); knees.forEach(q=>q.rotation.set(0,0,0)); ankles.forEach(q=>q.rotation.set(0,0,0)); rigs.forEach(r=>poseHand(r,null,0));
    if(show){ show.def.actorEnd?.(k,A,show,K); show.users.delete(k); if(!show.users.size) close(); } }
  out.anim=(dt,st)=>{
    const act=!st.walk&&XMAS_ACTS.has(st.act)&&st.stage?st.act:null;
    if(act!==A.on){ if(A.on) stop(); if(act){ chairSkirt?.restore(); A.on=act; A.el=0; baseY=out.obj.position.y; from=null; HS.y=HS.p=HS.vy=HS.vp=HS.ty=HS.tp=0; A.sh=[0,0]; A.need=[0,0]; A.tw=0; A.sq=0; head.rotation.order='YXZ'; open(act,st,out.obj.parent).users.add(k); if(dress&&!skirt) skirt=createSkirt(dress); } }
    if(!act){ base(dt,st);
      /* 等待搖晃：身體 4 度、連頭 5 度、1.6 秒一個來回（12-31 11:46 家長定 4 度，原本 7 度）。12-31 07:49 家長：等對方時左右輕輕晃（重心左右換，腳踩在原地不滑） */
      if(st.waitSway>.001&&!st.walk&&!st.sit){ const w=st.waitSway; swayT+=dt; const c=swayT*2*PI/1.6; body.rotation.order='XYZ'; placeBody(body,{roll:-.070*sin(c)*w,yaw:.046*sin(c-.4)*w,x:.021*sin(c)*w,drop:.0035*(1-cos(2*c))*w}); legs.forEach((_,i)=>legTo({body,legs,knees,ankles},i,V((i?-1:1)*(.050+.028*min(1,2.5*w)),ANK,0),{fwd:V((i?-1:1)*.16*w,0,1),yaw:(i?-1:1)*.14*min(1,2.5*w),rest:legRest})); head.rotation.z-=.020*sin(c)*w; swayOn=true; }
      else { swayT=0; if(swayOn){ swayOn=false; body.rotation.order='XYZ'; body.position.set(0,0,0); body.rotation.set(0,0,0); legs.forEach((l,i)=>{ l.position.copy(legRest[i]); l.rotation.set(0,0,0); knees[i].rotation.set(0,0,0); ankles[i].rotation.set(0,0,0); }); base(0,st); } }
      if(tail){ tail.t+=dt; const w=1-ease(0,.7,tail.t); if(w>0) TAIL.forEach((o,i)=>o.quaternion.slerp(tail.q[i],w)); else tail=null; }
      /* 12-22 家長：坐長椅、鞦韆、茶桌時 Avery 的裙子搭在腿上、鋪在椅面上，膝蓋不會穿出來（和草地野餐同一套 vip_skirt.js） */
      if(dress){ const sk=st.hopSeat?(out.foldK??out.sitK??0):0; if(sk>.02&&(!chairSkirt||dress.geometry===chairSkirt.debug.geo||chairSkirt.src===dress.geometry)){ if(!chairSkirt){ const src=dress.geometry; chairSkirt=createSkirt(dress); chairSkirt.src=src; } chairT+=dt; chairSkirt.drape({body,legs,knees,sit:sk,t:chairT,ground:out.sitDrop/s*sk}); } else if(chairSkirt) chairSkirt.restore(); }
      return; }
    if(show.next&&!avery){ show.pt=(show.pt||0)+dt; if((show.next.wait-=dt)<=0) swapNow(); }
    if((show.gen||0)!==(A.gen||0)){ A.gen=show.gen||0; from=null; A.was=undefined; A.snap=A.mix=null; }
    const mate=PP[avery?'m':'a']; const pre=preOf(show.def); A.el=avery&&mate?.on===act?mate.el:min(show.def.endless?Infinity:(show.def.seconds||XMAS_SECONDS)+pre,A.el+dt*rateAt(show.def,A.el-pre)); { const at=(show.def.holds||[show.def.hold])[show.goN||0]; if(at!=null&&A.el-pre>=at){ A.el=at+pre; if(!show.holding){ show.holding=true; show.hT=0; } if(!avery||mate?.on!==act){ show.holdT=(show.holdT||0)+dt; show.hT+=dt; } } } const t=A.el-pre, HP=hopOf(show.def,t), H=show, d=H.def, S=H.S; H.t=t;   // seconds：動作自然比較重要，可以超過 40 秒；rate：整段從容一點（不趕）
    const faces=d.face[k], face=t<0?'smile':faceAt(faces,t), sit=!!d.sit, q=d.position?d.position(k,t):where(d.move[k],t), fwdK=q.v>1e-4?(q.vx*sin(q.yaw)+q.vz*cos(q.yaw))/q.v:1, seatMount=d.seatMount?.(k,t), going=seatMount==null&&!sit&&q.v>.012&&fwdK>.5&&win(d.squat?.[k],t)<.25&&!d.still?.(k,t);   // 往旁邊、往後走或蹲著走時用「踩地走」（下面 stepOf），不會飄著平移
    const run=going&&d.run?d.run(k,t,q):0, SL=avery?.52:.48;   /* run：小跑步（和家長確認過的小跑步同一套，步幅照實際前進的距離，腳不會打滑） */
    base(dt,{...st,...(seatMount!=null?{sit:seatMount>0,climb:true,hopSeat:true,deepSeat:true,seatMount}:{}),act:undefined,stage:undefined,walk:going||undefined,ph:run?q.len*2*PI/(SL*s):q.len*25/s,stopBlend:going?1-clamp((q.v-.012)/.07):undefined,face});
    if(run>.001){ const ph=q.len*2*PI/(SL*s); out.jogPose(ph,run,SL); body.position.y+=.040*max(0,(-cos(2*ph)-.50)/.50)*run; }
    const o=out.obj, jump=win(d.jump?.[k],t)*.10+(d.hop?d.hop(k,t):0)+HP.air*.103;
    if(!sit){ let p=S.localToWorld(V(q.x,0,q.z)), yaw=S.rotation.y+q.yaw; if(!from) from={p:o.position.clone(),yaw:o.rotation.y}; const b=ease(0,d.entryBlend??.45,A.el); p=from.p.clone().lerp(p,b); if(d.absY) baseY=from.p.y+(S.position.y+jump-from.p.y)*b;   /* absY：高度照舞台算（起點、終點不一樣高） */ o.position.set(p.x,d.absY?baseY:baseY+jump,p.z); o.rotation.y=from.yaw+(near(from.yaw,yaw)-from.yaw)*b+(d.spin?d.spin(k,t):0); A.yawEnd=o.rotation.y; A.lift=jump; }
    /* 眼睛看哪裡 → 頭和上半身要轉多少 */
    o.updateMatrixWorld(true); let L=t<0?'mate':null; for(const [a,f] of d.look[k]) if(t>=a) L=f; else break;
    const want=L==='mate'?H.front(avery?'m':'a',0,avery?.60:.62,.05):L==='cam'?H.front(k,0,.62,0).add(V(.12*sin(t*.5),0,1.2)):typeof L==='function'?L(t):L?V(...L):null;
    const [ty,tp]=lookTarget(want&&S.localToWorld(want),sit?1.25:1.12,sit?0:o.rotation.y-S.rotation.y,sit?9:L==='mate'?(d.mateCam||1.3):typeof L==='function'&&d.camF?(typeof d.camF==='function'?d.camF(t):d.camF):d.cam||1.3,typeof L==='function'&&d.gaze?d.gaze(k,t):L==='mate'&&d.gazeMate?d.gazeMate(k,t):0);   /* 看對方時臉也要留給鏡頭（mateCam） */ { const g=1-Math.exp(-dt*11); HS.ty=(HS.ty||0)+(ty-(HS.ty||0))*g; HS.tp=(HS.tp||0)+(tp-(HS.tp||0))*g; } spring('y','vy',HS.ty,6.4,dt); spring('p','vp',HS.tp,6.6,dt); A.tw=.28*HS.y;
    /* 身體：真的蹲、一點點前傾；手搆東西時重心移過去（腳不動） */
    const sq=win(d.squat?.[k],t)+.42*HP.bend, lean0=win(d.lean?.[k],t), lean=d.bow?.(t)?lean0:clamp(lean0,-.14,d.leanMax||.15), roll=clamp(win(d.tilt?.[k],t)+.45*clamp(win(d.headTilt?.[k],t),-.12,.12),-.06,.06),   /* 歪頭時身體也跟著斜一點 */ SW=d.sway?.(k,t), wide=d.stance?d.stance(k,t):0, sc=SW?sin(SW[1]*2*PI/1.6)*SW[0]:0, twist=win(d.twist?.[k],t)+A.tw+(SW?.046*sin(SW[1]*2*PI/1.6-.4)*SW[0]:0); A.sq=sq;   /* sway：等對方時左右搖晃，身體 4 度、連頭 5 度、1.6 秒（12-31 11:46 家長） */ { const g=1-Math.exp(-dt*7); /* 兩個人的頭不可以碰在一起：太近就不再往對方那邊移 */
      const mp=mate?.on===act&&mate.head?mate.head.getWorldPosition(V()):null; if(mp&&!sit){ const hp=head.getWorldPosition(V()), dx=mp.x-hp.x, dz=mp.z-hp.z, dd=hypot(dx,dz); if(dd<.30){ const v=V(dx/dd,0,dz/dd).applyAxisAngle(V(0,1,0),-o.rotation.y), to=A.need[0]*v.x+A.need[1]*v.z, back=(.30-dd)*1.6; const cut=max(0,to)*min(1,(.30-dd)/.03)+(dd<.275&&sq>.5?back:0); A.need[0]-=v.x*cut; A.need[1]-=v.z*cut; } }
      /* 站著時重心只能移一點點、手一放開馬上回正，身體才不會歪歪的站著；蹲著可以移多一點 */ const lim=sit?.075:.016+.055*sq, keepK=Math.exp(-dt*2.2); for(const j of [0,1]) A.sh[j]+=(clamp(A.sh[j]*keepK+A.need[j],-lim,lim)-A.sh[j])*g; }
    if(sit){ const q0=d.legsKeep?body.quaternion.clone():null; body.rotation.x+=lean; body.rotation.y+=twist; body.position.x+=A.sh[0]*.6; body.position.z+=A.sh[1]*.6; if(d.slide) { const q=[].concat(d.slide(k,t)), c0=out.obj.children[0].position; if(q.length>1){ c0.x=q[0]; c0.z=q[1]; } else c0.z=q[0]; } if(q0){ const qi=body.quaternion.clone().invert().multiply(q0); legs.forEach(l=>l.quaternion.premultiply(qi)); } else legs.forEach(l=>{ l.rotation.x-=lean; l.rotation.y-=twist; }); /* legsKeep：上半身轉向桌子時，腿和腳留在原本的方向（不會踢進桌子） */ if(d.side){ const z=win(d.side[k],t); if(z){ const q=new THREE.Quaternion().setFromAxisAngle(V(0,0,1),z); body.quaternion.multiply(q); q.invert(); legs.forEach(l=>l.quaternion.premultiply(q)); } } }
    else if(seatMount!=null){ /* preserve the already approved afternoon-tea hop pose */ }
    else if(!going){   /* 12-22 家長：要真的蹲下來（屁股坐低、膝蓋彎起來往兩旁、背挺直），不是站著彎腰 */
      const Q=SQUATS[d.squatStyle||globalThis.__squat]||null, drop=(Q?.drop??DEEP)*sq, breath=.012*sin(t*1.9+(avery?1:0))*(1-sq), step=ease(.006,.045,q.v), ph=q.len/s/.17, dl=q.v>1e-4?[(q.vx*cos(q.yaw)-q.vz*sin(q.yaw))/q.v,(q.vx*sin(q.yaw)+q.vz*cos(q.yaw))/q.v]:[0,0], inv=placeBody(body,{lean:lean+.05*sq+breath*.5,yaw:twist,roll:roll-.070*sc,drop:drop-.006*step*abs(sin(ph*2*PI))+.5*(A.sh[0]**2+A.sh[1]**2)/.2*(1-sq),x:A.sh[0]+.021*sc,z:(Q?.z??-.040)*sq+A.sh[1]});
      for(const i of [0,1]){ const g=i?-1:1, f=((ph+(i?.5:0))%1+1)%1, st0=f<.5, w=step*.0425*(st0?1-4*f:-1+4*(f-.5)), up=st0?0:step*sin(2*PI*(f-.5))*.026;   /* 一隻腳踩住不動、另一隻腳抬起來跨過去 */ const F=Q?.foot[i], [fo,fl]=d.stanceFeet&&wide?spread(i,wide).map(x=>x*(1-sq)):[0,0];   /* stanceFeet：有 squatStyle 的動作，微開的腳才會真的分開（01-02 果園） */ if(F) legTo(ctx,i,V(g*(.045*(1-sq)+fo)+F.at[0]*sq+dl[0]*w,ANK+up+fl+F.at[1]*sq,F.at[2]*sq+dl[1]*w),{fwd:V(F.fwd[0]*sq+g*4*fo,F.fwd[1]*sq,1+(F.fwd[2]-1)*sq),yaw:F.yaw*sq+g*5*fo,pitch:F.pitch*sq,rest:legRest}); else { const [so,sl]=wide?spread(i,wide):[0,0]; legTo(ctx,i,V(g*(.045+.036*sq+so)+dl[0]*w,ANK+up+sl,.006*sq+dl[1]*w),{fwd:V(g*(.62*sq+4*so),.25*sq,1),yaw:g*(.42*sq+5*so),rest:legRest}); } if(d.toe&&!sq) ankles[i].rotation.x+=d.toe(k,t)*11; } body.position.y+=d.toe?d.toe(k,t):0; }
    else { body.rotation.x+=lean; body.rotation.y+=twist; body.position.x+=A.sh[0]*.5; }
    d.pose?.(k,t,A,{body,legs,knees,ankles,going,rest:legRest});   /* 走路中途坐下（vip_food.js）：腿和身體在這裡改，後面的手、裙子會跟著 */
    o.updateMatrixWorld(true);
    /* 開始走、停下來的那一刻：從上一格的姿勢接過去，手腳不會跳 */
    if(going!==A.was&&A.snap){ A.mixT=t; A.mix=A.snap; } A.was=going; const mixW=A.mix&&!sit?1-ease(A.mixT,A.mixT+.34,t):0; const parts=[body,rigs[0].arm,rigs[1].arm,...legs,...knees,...ankles];
    if(mixW>.001) { parts.forEach((p,i)=>p.quaternion.slerp(A.mix[i],mixW)); body.position.lerp(A.mix.bp,mixW); } A.snap=parts.map(p=>p.quaternion.clone()); A.snap.bp=body.position.clone();
    /* 手 */
    if(HP.air>.01){ const g=[0,1].map(i=>V(i?-.23:.23,.355,.052)); H.hopHand=g; } else H.hopHand=null;
    const toBody=f=>f?.local?f(t):typeof f==='function'?body.worldToLocal(S.localToWorld(f(t).clone())):V(...f);
    A.need=[0,0]; for(const i of [0,1]){ const h=seg(d.hands[k][i],t,toBody); if(H.hopHand&&(!h.p||h.w<HP.air)){ h.p=H.hopHand[i].clone(); h.w=HP.air; } A.err[i]=0; if(!h.p||h.w<.001) continue; if(H.hopHand) h.p.lerp(H.hopHand[i],HP.air); const pole=d.elbowPole?.(k,t,i)||V((i?-1:1)*.75,-1,-.25); out.easeHand&&h.w<1?out.easeHand(rigs[i],h.p,h.w,pole):poseHand(rigs[i],h.p,h.w,true,pole); { const sp=rigs[i].arm.position, dv=h.p.clone().sub(sp), L0=avery?.208:.215, over=dv.length()-L0; if(over>0&&h.w>.6){ dv.normalize().multiplyScalar(over*1.25).applyQuaternion(body.quaternion); A.need[0]+=dv.x; A.need[1]+=dv.z; } } if(h.w>.999) A.err[i]=rigs[i].palm.position.clone().applyQuaternion(rigs[i].arm.quaternion).add(rigs[i].arm.position).distanceTo(h.p)*s; }
    if(skirt&&sit) skirt.drape({body,legs,knees,sit:1,t,belly:d.belly?.(k,t)||0,ground:out.sitDrop/s});
    if(skirt&&!sit){ const sk=d.sitK?d.sitK(k,t):0; if(going) skirt.restore(); else skirt.drape(sk>.02?{body,legs,knees,sit:sk,t,belly:d.belly?.(k,t)||0,ground:(d.sitSink?.[k]??out.sitDrop)/s*sk}:{body,legs,knees,sit:0,t}); }
    o.updateMatrixWorld(true);
    let raw='normal'; for(const [a,f] of faces) if(t>=a) raw=f; else break;
    const bq=body.rotation; head.rotation.set(HS.p-bq.x,HS.y-bq.y*0-A.tw,-(bq.z+.070*sc)*.7-.020*sc); head.rotation.x-=.035*min(1,abs(HS.vy)/2.2)*-1; head.position.copy(hr).add(V(.010*sin(HS.y),-.006*min(1,abs(HS.vy)/2.5),.016*HS.p));
    head.rotation.x+=(raw==='talk'?.045*sin(t*5.2):0)+win(d.nod?.[k],t); head.rotation.z+=clamp((raw==='laugh'?.03*sin(t*9):0)+win(d.headTilt?.[k],t)*.7,-.09,.09); if(raw==='laugh') head.rotation.x-=.07;
    d.actor?.(k,t,A,H,K);
    /* 12-22 家長：頭不可以太低，要平視、互相對看（和測試頁一樣）。身體往前彎時頭要抬起來補回去；低頭最多 12 度，只有鞠躬例外 */
    { const bl=body.rotation.x, max0=d.bow?.(t)?1:(raw==='laugh'?.06:.21), wp=clamp(head.rotation.x+bl,-.42,max0); head.rotation.x=max(-1.05,wp-bl); }
    playFx(out,d.fx[k],t); d.late?.(k,t,A,{head,body});   /* late：躺下、坐進睡袋時頭的方向（vip_planetarium.js） */
    o.updateMatrixWorld(true); if(!d.afterShare)d.props?.(t,H,K,H.props);
    if(!avery&&out.jupiter&&!d.jupKeep){ const z=max(1-ease(0,.5,A.el),d.jupBack?ease(d.jupBack,d.jupBack+.6,t):0); out.jupiter.jup.scale.setScalar(max(.001,z)); out.jupiter.orbit.root.visible=z>.5; }   // 演出時胸前繞圈的小木星先收起來，不會擋住手上的東西、也不會穿過 Avery；演完再出現
    A.moving=going;
  };
  out.xmasOn=()=>A.on;
  /* 12-23 自檢：任何動作換到下一個動作（或開始揮手、走路）的那一格，手和上半身會一下子跳過去 → 記住上一格，花 .3 秒接過去 */
  { const play=out.anim, J=[body,head,...rigs.flatMap(r=>[r.arm,r.upper,r.forearm,r.palm].filter(Boolean))]; let key=null, snap=null, from=null, T=1;
    out.anim=(dt,st)=>{ play(dt,st); const k=(st.act||'')+'|'+(st.wave?1:0)+(st.walk?1:0)+(st.sit?1:0); if(k!==key){ if(key!==null&&snap&&!A.on){ from=snap; T=0; } key=k; }
      if(T<1&&from){ T=min(1,T+dt/.30); const w=ease(0,1,T); J.forEach((o,i)=>{ const [q,p]=from[i]; o.quaternion.copy(q.clone().slerp(o.quaternion,w)); if(i>1||i===0) o.position.lerpVectors(p,o.position.clone(),w); }); out.obj.updateMatrixWorld(true); }
      snap=J.map(o=>[o.quaternion.clone(),o.position.clone()]); }; }
}
