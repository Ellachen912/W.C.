/* 01-01 果園整趟（家長同意的分鏡）：入口搖晃待機 → 點一種果樹（橘子搖樹／蘋果爬木梯／梨子長桿網子）→ 裝滿一大籃、待機
   → Lv1 點農舍；Lv2 點果汁攤或農舍 → 兩人合抬大籃過去 → 超開心 → 走回入口。一直沒點就一直等。
   舞台原點＝這塊地的中心、不轉向，所以座標就是 s2_orchard.js 的座標；y=0 是兩人腳踩的高度。 */
import * as THREE from 'three';
import { makeHint, hintAt, flat } from './vip_cart.js?v=go0101';
import { actSwap, actGo } from './vip_xmas_acts.js?v=fd5';
const {sin,cos,PI,max,min,hypot,atan2}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), IN=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t), OUT={m:-1,a:1};
const COL={orange:'#ff9a1f',apple:'#d93a34',pear:'#cfd657'}, JUICE={orange:'#ff9a1f',apple:'#f48a9a',pear:'#d9e58a'};
const BASKET={orange:[-.40,-.72],apple:[-.30,.72],pear:[-.18,.72]};   // 大籃放在哪裡
const ENTRY={m:[-.20,2.40],a:[.20,2.40]}, HALF=.225;                  // HALF：抬籃時人離籃子中心多遠

/* ---------- 走路 ---------- */
const len=L=>L.slice(1).reduce((s,p,i)=>s+hypot(p[0]-L[i][0],p[1]-L[i][1]),0);
function walker(d){ const M=d.move, runs={m:[],a:[]};
  d.go=(k,t0,pts,yaw,v=.40,run=1)=>{ const t1=t0+len(pts)/v+.3; M[k].push({t0,t1,curve:pts,yaw,steady:true}); if(run) runs[k].push([t0,t1]); return t1; };
  d.run=(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.3,b-.4,b-.05,t); return 0; };
  return d; }
const blank=(at)=>walker({move:{m:[at.m],a:[at.a]},look:{m:[],a:[]},face:{m:[[0,'smile']],a:[[0,'smile']]},fx:{m:[],a:[]},
  hands:{m:[[],[]],a:[[],[]]},nod:{m:[],a:[]},lean:{m:[],a:[]},squat:{m:[],a:[]},jump:{m:[],a:[]},
  squatStyle:'B',camF:1.7,mateCam:1.3,leanMax:.40,soft:true});
const both=f=>{ f('m'); f('a'); };
const seq=(d,prop,k,...rows)=>d[prop][k].push(...rows);
const from=()=>{ const s=globalThis.__actFrom; return s?{m:[s.m[0],s.m[1],s.m[2]],a:[s.a[0],s.a[1],s.a[2]]}:{m:[...ENTRY.m,0],a:[...ENTRY.a,0]}; };

/* ---------- 鏡頭 ---------- */
let cam=null;
function shot(H,at,yawDeg,el,w,h){ const S=H.S, c=globalThis.__actClose??={k:0,at:V()}, A=S.localToWorld(V(...at)), f=S.localToWorld(V(0,0,1)).sub(S.localToWorld(V()));
  const to={at:A,yaw:atan2(f.x,f.z)+yawDeg*PI/180,el:el*PI/180,w,h}, now=performance.now();
  if(!cam||now-cam.t>500) cam={...to,at:to.at.clone(),t:now,k:0};
  const u=1-Math.exp(-(now-cam.t)/450); cam.t=now; cam.at.lerp(to.at,u); for(const n of ['yaw','el','w','h']) cam[n]+=(to[n]-cam[n])*u; cam.k=min(1,cam.k+u);
  c.cine=1; c.front=1; c.k=cam.k; c.at=cam.at.clone(); c.yaw=cam.yaw; c.el=cam.el; c.w=cam.w; c.h=cam.h; }
const camOff=()=>{ cam=null; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } };

/* ---------- 道具 ---------- */
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,...o});
function fruit(kind,r=.027){ const g=new THREE.Group(), m=mat(COL[kind]), b=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),m); g.add(b);
  if(kind==='pear'){ const top=new THREE.Mesh(new THREE.SphereGeometry(r*.65,10,8),m); top.position.y=r*.9; g.add(top); }
  const s=new THREE.Mesh(new THREE.CylinderGeometry(r*.09,r*.09,r*.6,5),mat('#6b4a2e')); s.position.y=r*(kind==='pear'?1.6:1.05); g.add(s); b.castShadow=true; return g; }
function basket(kind){ const g=new THREE.Group(), wall=mat('#c49a5a',{side:THREE.DoubleSide}), dark=mat('#9c7442');
  const add=(geo,m,y=0)=>{ const o=new THREE.Mesh(geo,m); o.position.y=y; o.castShadow=true; g.add(o); return o; };
  add(new THREE.CylinderGeometry(.118,.095,.10,20,1,true),wall,.05); add(new THREE.CylinderGeometry(.095,.095,.012,20),dark,.006);
  for(const y of [.035,.07,.10]){ const t=add(new THREE.TorusGeometry(.097+y*.21,.007,6,28),dark,y); t.rotation.x=PI/2; }
  for(const s of [-1,1]){ const h=add(new THREE.TorusGeometry(.03,.008,6,14,PI),dark,.095); h.position.x=s*.125; h.rotation.set(0,PI/2,0); }
  const pile=[]; for(const [n,r,y] of [[14,.083,.035],[8,.045,.045],[12,.078,.075],[7,.042,.09],[6,.045,.115],[1,0,.135]]) for(let i=0;i<n;i++){ const a=i/n*2*PI+y*40, f=fruit(kind); f.position.set(cos(a)*r,y,sin(a)*r); f.rotation.y=a; g.add(f); pile.push(f); }
  g.userData.fill=u=>{ const n=Math.round(pile.length*max(0,min(1,u))); pile.forEach((f,i)=>f.visible=i<n); }; g.userData.fill(0); return g; }
const pop=(o,a,t)=>{ const u=max(0,min(1,(t-a)/.4)); o.visible=u>0; o.scale.setScalar(max(.001,u<.7?1.12*u/.7:1.12-.12*(u-.7)/.3)); };
/* 從 a 丟到 b：t0～t1，中間拋高 arc */
const fly=(o,a,b,t0,t1,t,arc=.08)=>{ const u=max(0,min(1,(t-t0)/(t1-t0))); o.position.lerpVectors(a,b,u); o.position.y=a.y+(b.y-a.y)*u*u+arc*sin(PI*u); o.visible=t>=t0&&u<1; };
const stick=(o,a,b)=>{ const d=b.clone().sub(a), L=d.length(); o.position.copy(a).addScaledVector(d,.5); o.scale.set(1,max(.001,L),1); o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); };

/* ---------- 點選 ---------- */
let mode=null;   // {S, list:[{box, hint, go}]}
export const orchardMode=()=>mode?mode.list.map(c=>c.id):null;
/* 檢查用：某個光框中間的世界座標 */
export const orchardPoint=id=>{ const c=mode?.list.find(q=>q.id===id); return c?mode.S.localToWorld(c.box.getCenter(V())):null; };
export function orchardTap(ray){ if(!mode) return false; mode.S.updateMatrixWorld(true); const r=ray.ray.clone().applyMatrix4(mode.S.matrixWorld.clone().invert());
  /* 前面的框會擋到後面的：點到好幾個時，挑「中心離手指最近」的那個 */
  let best=null, bd=1e9; for(const c of mode.list){ if(!r.intersectsBox(c.box)) continue; const D=r.distanceSqToPoint(c.box.getCenter(V())); if(D<bd){ bd=D; best=c; } }
  if(!best) return false; mode=null; best.go(); return true; }
/* 建光框：choices＝[{id, rect:[左,右,後,前], h 高, go}] */
const hints=(S,choices)=>choices.map(c=>{ const h=makeHint({rect:c.rect,rad:.08,wide:.07,map:flat(.015)}); S.add(h.g); const [a,b,e,f]=c.rect; return {...c,h,box:new THREE.Box3(V(a,0,e),V(b,c.h,f))}; });
function runHints(H,L){ const on=H.holding&&!H.next, s=H.hT||0; for(const c of L) hintAt(c.h,on?E(.2,1.2,s):0,s,0); if(on) mode={S:H.S,list:L}; else if(mode?.S===H.S) mode=null; }
/* 待機：身體輕輕搖、輪流看對方和鏡頭 */
const idle=(d,t0,item)=>{ d.sway=(k,t)=>t>t0?[E(t0,t0+.5,t),(HH.holdT||0)+t-t0]:null; d.stance=(k,t)=>E(t0-.5,t0+.3,t);
  both(k=>seq(d,'look',k,[t0+.1,()=>{ const H=HH.h, u=((H.holdT||0)+(k==='m'?0:2.6))%7.8; return u<2.6?H.front(k==='m'?'a':'m',0,.61,.05):u<5.4||!item?H.front(k,0,.64,1.5):item(); }])); };
const HH={h:null,holdT:0};
const note=H=>{ HH.h=H; HH.holdT=H.holdT||0; };

/* ================= 入口：點一種水果 ================= */
const CHOICE=[{id:'orange',rect:[-.74,-.06,-1.34,-.66],h:1.5},{id:'apple',rect:[-1.44,-.76,.86,1.54],h:1.45},{id:'pear',rect:[-.94,-.26,-.24,.44],h:1.45}];
function entry(){ const d=blank({m:[...ENTRY.m,0],a:[...ENTRY.a,0]}), H0=.6; idle(d,0,null); d.label='入口';
  Object.assign(d,{hold:H0,seconds:H0+1,
    build(S,H){ return {L:hints(S,CHOICE.map(c=>({...c,go:()=>{ actSwap('xOrchard_'+c.id,[0,0,0],.4); }})))}; },
    props(t,H,K,P){ note(H); runHints(H,P.L); shot(H,[-.25,.35,.7],8,30,3.6,2.6); },
    end(){ mode=null; camOff(); } });
  return d; }

/* ---------- 三種採收共同的結尾：籃子裝滿 → 待機，點農舍或果汁攤 ---------- */
function choose(d,kind,H0){ const at=BASKET[kind]; idle(d,H0,()=>V(at[0],.16,at[1])); d.hold=H0; d.seconds=H0+.8;
  return (S,H)=>hints(S,[{id:'barn',rect:[.88,2.34,-1.86,-.78],h:1.5,go:()=>{ globalThis.__orchard={fruit:kind}; actSwap('xOrchardBarn',[0,0,0],.4); }},
    ...(H.info?.lv>=2?[{id:'juice',rect:[.48,1.86,1.40,2.22],h:1.4,go:()=>{ globalThis.__orchard={fruit:kind}; actSwap('xOrchardJuice',[0,0,0],.4); }}]:[])]); }
function finish(H){ mode=null; camOff(); }

/* ================= 橘子：搖樹 ================= */
function orange(){ const s=from(), d=blank(s); d.label='搖橘子樹'; const B=BASKET.orange, TRUNK=[-.40,-1.0], M=[-.575,-.985], A=[-.13,-.74];
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[.22,1.7],[.22,.6],[.02,-.35],A],-1.2), m1=d.go('m',.9,[[s.m[0],s.m[1]],[.05,1.8],[-.08,.7],[-.18,-.15],[-.52,-.55],M],PI/2);
  const T=max(a1,m1)+.2, J=T+1.0, S1=T+2.2, HIT=T+8.4, S2=T+11.6, END=T+19.6, LOOK=END+.2, H0=END+2.4;
  both(k=>{ seq(d,'look',k,[T,'mate']); seq(d,'nod',k,[T+.2,T+.4,T+.45,T+.75,.12]); seq(d,'jump',k,[J,J+.25,J+.35,J+.6,1]); });
  seq(d,'look','m',[S1-.3,()=>V(-.40,.55,-1.0)],[HIT+.8,'mate'],[S2-.4,()=>V(-.40,.6,-1.0)],[LOOK,()=>V(B[0],.14,B[1])],[LOOK+1,'mate']);
  seq(d,'look','a',[S1,()=>V(-.40,.75,-1.0)],[HIT+.1,'mate'],[S2+.4,()=>V(B[0],.12,B[1])],[S2+3,()=>V(-.40,.7,-1.0)],[LOOK,()=>V(B[0],.14,B[1])],[LOOK+1,'mate']);
  /* 市長兩手扶樹幹搖 */
  const shaking=t=>IN(S1,S1+.3,HIT-.3,HIT,t)+IN(S2,S2+.3,END-.4,END,t);
  for(const i of [0,1]) d.hands.m[i].push([S1-.5,S1,t=>V(-.462+(.012*sin(t*13))*shaking(t),.215+i*-.04,-1.0+(i?.045:-.045))],[END,END+.5,null]);
  seq(d,'lean','m',[S1-.4,S1,END,END+.4,.14]); seq(d,'lean','a',[S2+.3,S2+.8,S2+5,S2+5.6,.2]); seq(d,'squat','a',[S2+.3,S2+1,S2+2.2,S2+2.9,.8],[S2+4,S2+4.7,S2+5.6,S2+6.3,.8]);
  for(const i of [0,1]) d.hands.a[i].push([S2+.5,S2+1,()=>V(-.17+(i?-.04:.04),.09,-.68)],[S2+2.2,S2+2.7,null],[S2+4.1,S2+4.6,()=>V(B[0]+.1,.14,B[1]+(i?-.04:.04))],[S2+5.6,S2+6.1,null]);
  both(k=>{ seq(d,'face',k,[S1,'focus'],[HIT,'smile'],[HIT+.9,'laugh'],[S2,'smile'],[LOOK+.8,'laugh']); seq(d,'fx',k,[HIT,'startle',[0,1]],[HIT+1.4,'laugh'],[LOOK+1.1,'star']); });
  seq(d,'jump','m',[HIT,HIT+.2,HIT+.25,HIT+.5,.25]);
  const make=choose(d,'orange',H0);
  Object.assign(d,{
    build(S,H){ const b=basket('orange'); b.position.set(B[0],0,B[1]); S.add(b); const drop=[...Array(22)].map(()=>{ const f=fruit('orange'); f.visible=false; S.add(f); return f; });
      const hat=fruit('orange'); hat.visible=false; S.add(hat); return {b,drop,hat,L:make(S,H)}; },
    props(t,H,K,P){ note(H); pop(P.b,J+.2,t);
      const fill=.55*E(S1+.6,HIT,t)+.45*E(S2+.6,END,t); P.b.userData.fill(fill); P.b.rotation.z=.015*sin(t*13)*shaking(t);
      P.drop.forEach((f,i)=>{ const first=i<10, t0=first?S1+.5+i*.55:S2+.5+(i-10)*.55, a=i*2.4, end=i%4===3?V(B[0]+.16+.03*cos(a),.027,B[1]+.03*sin(a)):V(B[0]+.04*cos(a),.09+.05*fill,B[1]+.04*sin(a));
        fly(f,V(-.40+.22*cos(a),.80,-.86+.12*sin(a)),end,t0,t0+.55,t,0); if(i%4===3&&t>=t0+.55&&t<S2+5){ f.visible=true; f.position.copy(end); } });
      const hd=H.S.worldToLocal(H.front('m',0,0,0,t).applyMatrix4(H.S.matrixWorld)); hd.y=.60;
      if(t<HIT) fly(P.hat,V(-.46,.9,-.95),hd,HIT-.45,HIT,t,0); else fly(P.hat,hd,V(-.72,.03,-.8),HIT,HIT+.6,t,.14);
      runHints(H,P.L);
      for(const j of H.lot?.getObjectsByProperty('name','果樹')||[]) j.rotation.z=.02*sin(t*13)*shaking(t);
      t<T?shot(H,[-.05,.35,.4],12,28,2.9,2.2):t<END+2.2?shot(H,[-.36,.42,-.86],24,13,1.30,1.25):shot(H,[.35,.35,.3],6,30,3.6,2.6); },
    end:finish });
  return d; }

/* ================= 蘋果：爬木梯（木梯腳在 (-.52,1.2)，往 -x 斜） ================= */
function apple(){ const s=from(), d=blank(s); d.label='採蘋果'; const B=BASKET.apple, TOP=.34, RX=h=>-.44-h*.33, A=[-.20,.95];
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[.14,1.8],[-.06,1.42],A],-1.3), m1=d.go('m',.9,[[s.m[0],s.m[1]],[-.08,1.9],[-.22,1.5],[RX(0),1.2]],-PI/2);
  const T=max(a1,m1)+.2, UP=T+3.0, UPE=T+7.0, P0=T+7.4, WOB=T+16.4, DN=T+19.6, DNE=T+22.4, PUT=T+23.4, H0=T+25.6;
  const height=t=>TOP*(E(UP,UPE,t)-E(DN,DNE,t)), step=t=>height(t)+.012*sin(height(t)*PI/.07)**2;
  d.move.m.push([UP,UPE,RX(TOP),1.2,-PI/2,1],[DN,DNE,RX(0),1.2,-PI/2,1],[DNE+.2,DNE+1,-.44,.90,1.2,1]);
  d.move.a.push([DNE+.1,DNE+.9,-.08,.90,-1.2,1]);   // 市長下梯子走到籃子旁，Avery 讓一步，兩顆頭不要擠在一起
  d.hop=(k,t)=>k==='m'?step(t):0;
  d.jupKeep=false;
  seq(d,'look','m',[T,'mate'],[UP-.4,()=>V(-.8,.6,1.2)],[P0,()=>V(-.75,.85,1.2)],[WOB,'mate'],[WOB+2,()=>V(-.8,.75,1.2)],[DN-.2,'mate'],[PUT,()=>V(B[0],.14,B[1])],[PUT+1.2,'mate']);
  seq(d,'look','a',[T,'mate'],[UP,()=>HH.h.front('m',0,.6,0)],[WOB,()=>V(-.75,.8,1.2)],[WOB+2,'mate'],[PUT,()=>V(B[0],.14,B[1])],[PUT+1.2,'mate']);
  seq(d,'nod','a',[T+1.2,T+1.4,T+1.45,T+1.75,.12]);
  /* Avery 扶梯子 */
  const grip=i=>()=>V(-.52+(i?.0:.0),.17,1.2+(i?-.11:.11));
  for(const i of [0,1]) d.hands.a[i].push([T+1.6,T+2.1,grip(i)],[P0+.2,P0+.7,null],[WOB,WOB+.4,grip(i)],[DN-.2,DN+.3,null]);
  seq(d,'lean','a',[T+1.5,T+2.2,P0,P0+.6,.22],[WOB,WOB+.4,DN-.4,DN,.24]);
  /* 市長爬：兩手扶梯；到上面右手摘、往下遞 */
  for(const i of [0,1]) d.hands.m[i].push([UP-.3,UP+.2,t=>V(RX(height(t))-.14,height(t)+.25+.02*sin(height(t)*PI/.07+i*PI),1.2+(i?-.08:.08))]);
  const picks=[0,1,2,3].map(i=>P0+.3+i*2.2), pickAt=V(-.72,.68,1.24), giveAt=V(-.46,.50,1.10);
  for(const [n,p] of picks.entries()) d.hands.m[0].push([p,p+.55,()=>pickAt],[p+.75,p+1.35,()=>giveAt],[p+1.6,p+2.0,t=>V(RX(height(t))-.14,height(t)+.25,1.28)]);
  d.hands.m[0].push([WOB+1.9,WOB+2.4,()=>pickAt],[DN,DN+.5,t=>HH.h.front('m',.07,.40,.22)],[PUT,PUT+.6,()=>V(B[0]+.05,.20,B[1]+.05)],[PUT+1,PUT+1.5,null]); d.hands.m[1].push([DN,DN+.4,t=>V(RX(height(t))-.12,height(t)+.22,1.12)],[DNE,DNE+.5,null]);
  for(const p of picks){ for(const i of [0,1]) d.hands.a[i].push([p+.9,p+1.35,()=>V(-.35,.33,1.03+(i?-.035:.035))],[p+1.6,p+2.0,()=>V(B[0]+(i?-.05:.05),.17,B[1]+.08)],[p+2.05,p+2.2,null]); seq(d,'jump','a',[p+1.0,p+1.2,p+1.35,p+1.6,.35]); }
  both(k=>{ seq(d,'face',k,[UP,'smile'],[WOB,'focus'],[WOB+2.2,'smile'],[WOB+2.6,'laugh'],[DN,'smile']); seq(d,'fx',k,[WOB,'startle',[]],[WOB+2.8,'laugh']); });
  const make=choose(d,'apple',H0);
  Object.assign(d,{
    build(S,H){ const b=basket('apple'); b.position.set(B[0],0,B[1]); S.add(b); const F=[...Array(5)].map(()=>{ const f=fruit('apple',.03); f.visible=false; S.add(f); return f; }); F[4].scale.setScalar(1.6);
      const leaf=[...Array(6)].map(()=>{ const q=new THREE.Mesh(new THREE.CircleGeometry(.018,6),mat('#4fae5a',{side:THREE.DoubleSide})); q.visible=false; S.add(q); return q; }); return {b,F,leaf,L:make(S,H)}; },
    props(t,H,K,P){ note(H); pop(P.b,T+1.0,t);
      const hand=(k,i)=>H.palm(k,i), mid=k=>H.palms(k);
      let n=0; picks.forEach((p,j)=>{ const f=P.F[j], a0=p+.6, give=p+1.35, drop=p+2.05; f.visible=t>=a0&&t<drop; if(t>=a0&&t<give) f.position.copy(hand('m',0)); else if(t>=give&&t<drop) f.position.copy(mid('a')); if(t>=drop) n++; });
      const big=P.F[4]; big.visible=t>=WOB+2.4&&t<PUT+.9; if(big.visible) big.position.copy(hand('m',0)).add(V(0,.025,0));
      P.b.userData.fill(.5*E(P0,picks[3]+2.1,t)+.28*n/4+.22*E(PUT+.6,PUT+1.0,t));
      P.leaf.forEach((q,i)=>{ const u=(t-WOB-.1-i*.08)/1.4; q.visible=u>0&&u<1; q.position.set(-.85+.06*i,.85-.7*u,1.1+.05*(i%3)+.05*sin(u*9+i)); q.rotation.set(u*6,i,u*4); });
      runHints(H,P.L);
      t<T?shot(H,[-.2,.35,1.3],12,26,2.8,2.1):t<H0-.4?shot(H,[-.46,.45,1.12],16,15,1.35,1.30):shot(H,[.35,.35,.5],6,30,3.6,2.6); },
    end:finish });
  return d; }

/* ================= 梨子：長桿網子（梨樹 (-.6,.1)） ================= */
function pear(){ const s=from(), d=blank(s); d.label='勾梨子'; const B=BASKET.pear, M=[-.30,.38], A=[.04,.46];
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[.22,1.5],[.14,.85],A],-PI/2-.25), m1=d.go('m',.9,[[s.m[0],s.m[1]],[-.05,1.75],[-.22,1.0],M],-2.2);
  const T=max(a1,m1)+.2, J=T+.6, ID=T+2.0, R1=T+5.0, HEAVY=T+12.8, D=T+15.6, H0=T+19.8;
  /* 網子在哪裡：舉高 → 勾 → 放低到籃子上方 */
  const HI=V(-.54,.80,.20), LO=V(B[0],.24,B[1]);
  const down=t=>IN(R1+2.0,R1+2.9,R1+3.9,R1+4.7,t)+IN(R1+6.2,R1+7.1,R1+7.9,R1+8.5,t)+E(D,D+1.2,t);
  const tug=t=>IN(R1,R1+.4,R1+1.6,R1+2,t)+IN(R1+4.8,R1+5.2,R1+5.9,R1+6.2,t);
  const head=t=>HI.clone().lerp(LO,down(t)).add(V(0,.025*sin(t*8)*tug(t)-.14*IN(HEAVY,HEAVY+.2,HEAVY+.7,HEAVY+1.3,t),0));
  const handM=t=>V(-.31,.25-.06*down(t),.36), handA=t=>V(-.06,.17-.03*down(t),.44);
  for(const i of [0,1]){ d.hands.m[i].push([J,J+.4,t=>handM(t).add(V(i?.03:-.03,i?-.02:.02,0))],[H0-1,H0-.4,null]); d.hands.a[i].push([R1-.5,R1,t=>handA(t).add(V(i?.03:-.03,i?-.01:.01,0))],[H0-1,H0-.4,null]); }
  d.hands.a[0].unshift([ID-.1,ID+.35,()=>V(-.16,.36,.34)]);
  seq(d,'jump','m',[J,J+.25,J+.35,J+.6,1]); seq(d,'jump','a',[J,J+.25,J+.35,J+.6,1]);
  both(k=>{ seq(d,'look',k,[T,'mate'],[ID,()=>V(-.6,.85,.1)],[ID+1.4,'mate'],[R1,()=>head(HH.h.t)],[HEAVY+.5,'mate'],[HEAVY+2,()=>head(HH.h.t)],[D+1.8,'mate']);
    seq(d,'lean',k,[HEAVY,HEAVY+.2,HEAVY+.6,HEAVY+1.3,.35],[D,D+1,D+1.8,D+2.4,.15]);
    seq(d,'face',k,[ID+.4,'smile'],[R1,'focus'],[HEAVY+1.4,'smile'],[D+1.8,'laugh']); seq(d,'fx',k,[ID+1.0,'idea',[]],[HEAVY+.1,'startle',[]],[D+2.2,'laugh']); });
  const make=choose(d,'pear',H0);
  Object.assign(d,{
    build(S,H){ const b=basket('pear'); b.position.set(B[0],0,B[1]); S.add(b);
      const pole=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,1,8),mat('#a8703f')); S.add(pole);
      const net=new THREE.Group(), rim=new THREE.Mesh(new THREE.TorusGeometry(.065,.007,6,20),mat('#7a5236')); rim.rotation.x=PI/2; net.add(rim);
      const bag=new THREE.Mesh(new THREE.ConeGeometry(.065,.09,14,4,true),new THREE.MeshBasicMaterial({color:'#fff4dc',wireframe:true})); bag.rotation.x=PI; bag.position.y=-.045; net.add(bag);
      const in_=[[-.02,-.035,0],[.022,-.028,.015],[0,-.02,-.022]].map(p=>{ const f=fruit('pear',.022); f.position.set(...p); net.add(f); return f; }); S.add(net);
      return {b,pole,net,bag,in_,L:make(S,H)}; },
    props(t,H,K,P){ note(H); pop(P.b,J+.2,t); const on=t>J+.2&&t<H0-.7; P.pole.visible=P.net.visible=on;
      const h=head(t), tail=t>R1?handA(t):handM(t).add(V(.07,-.03,.02)); stick(P.pole,tail,h); P.net.position.copy(h);
      const n=t<R1+1.2?0:t<R1+3.5?min(3,1+(t-R1-1.2)*2):t<R1+5.4?0:t<R1+7.5?3:t<HEAVY?0:t<D+1.3?3:0; P.in_.forEach((f,i)=>f.visible=i<Math.floor(n));
      P.bag.scale.y=1+.35*(P.in_[0].visible?1:0); P.b.userData.fill(.33*E(R1+3.0,R1+3.7,t)+.33*E(R1+7.2,R1+7.8,t)+.34*E(D+1.1,D+1.7,t));
      runHints(H,P.L);
      t<T?shot(H,[-.1,.35,.9],14,26,2.8,2.1):t<H0-.4?shot(H,[-.24,.40,.40],26,14,1.40,1.30):shot(H,[.4,.35,.4],6,30,3.6,2.6); },
    end:finish });
  return d; }

/* ================= 合抬大籃 ================= */
/* way：籃子走的路 [x,z]；ang：兩人連線方向（市長→Avery），0＝+x、PI/2＝+z。兩個人面對面、側著走 */
function carry(d,kind,T,way,ang,v=.17){ const L=len(way), T1=T+L/v;
  const P=u=>{ let q=u*L; for(let i=1;i<way.length;i++){ const D=hypot(way[i][0]-way[i-1][0],way[i][1]-way[i-1][1]); if(q<=D||i===way.length-1){ const w=D?min(1,q/D):0; return [way[i-1][0]+(way[i][0]-way[i-1][0])*w,way[i-1][1]+(way[i][1]-way[i-1][1])*w]; } q-=D; } };
  const steady=u=>u<.12?u*u/(.24*.88):u>.88?1-(1-u)*(1-u)/(.24*.88):(u-.06)/.88;
  const at=t=>{ const u=steady(max(0,min(1,(t-T)/(T1-T)))), [x,z]=P(u), a=ang(u); return {x,z,a}; };
  both(k=>{ const g=OUT[k]; d.move[k].push({t0:T,t1:T1,fn:u=>{ const q=at(T+u*(T1-T)); return [q.x+g*cos(q.a)*HALF,q.z+g*sin(q.a)*HALF,atan2(-g*cos(q.a),-g*sin(q.a))]; }}); });
  return {at,T1}; }
const handle=(k,i,c,lift)=>{ const g=OUT[k], s=i?-1:1; return V(c.x+g*cos(c.a)*.135-sin(c.a)*s*g*.028,lift+.095,c.z+g*sin(c.a)*.135+cos(c.a)*s*g*.028); };

/* 抬起籃子：兩人走到籃子兩邊 */
function pickUp(d,kind){ const B=BASKET[kind], s=from(), R={m:[B[0]-HALF,B[1],PI/2],a:[B[0]+HALF,B[1],-PI/2]};
  both(k=>d.go(k,.2,[[s[k][0],s[k][1]],[R[k][0],R[k][1]]],R[k][2],.22,0)); const t=max(...['m','a'].map(k=>d.move[k].at(-1).t1))+.2;
  both(k=>{ seq(d,'look',k,[0,'mate']); seq(d,'squat',k,[t,t+.5,t+.8,t+1.4,.6]); });
  return {grab:t+.6,go:t+1.5}; }

/* ---------- Lv1／Lv2：抬進農舍（一前一後，市長倒退先進） ---------- */
function barn(){ const s=from(), d=blank(s); d.label='收進農舍'; const kind=globalThis.__orchard?.fruit||'orange', B=BASKET[kind], {grab,go}=pickUp(d,kind);
  const way=[B,...(kind==='orange'?[[.10,-.38]]:[[.25,.15]]),[1.15,-.22],[1.75,-.42],[1.75,-1.27]];
  const total=len(way), door=1-len(way.slice(-2))/total-.18, C=carry(d,kind,go,way,u=>PI/2*E(door-.25,door,u),.17), T1=C.T1, DOWN=T1+.2, UP=DOWN+1.3;
  const lift=t=>.075*(E(grab,grab+.7,t)-E(DOWN,DOWN+.7,t));
  for(const k of ['m','a']) for(const i of [0,1]) d.hands[k][i].push([grab-.5,grab-.05,t=>handle(k,i,C.at(t),lift(t))],[DOWN+.75,DOWN+1.2,null]);
  both(k=>{ seq(d,'squat',k,[DOWN,DOWN+.5,DOWN+.8,DOWN+1.4,.55]); seq(d,'face',k,[grab,'focus'],[go+1,'smile']); });
  /* 放好走出來：Avery 靠門，先走 */
  const inA=[1.75,-1.27+HALF], inM=[1.75,-1.27-HALF], outA=[1.62,-.20], outM=[1.98,-.28];
  const OA=d.go('a',UP,[inA,[1.75,-.55],[1.45,-.18],[1.25,-.05]],-.3,.30,0), OM=d.go('m',UP+1.2,[inM,[1.75,-.9],[1.75,-.45],[1.68,-.10]],-.2,.30,0), SHUT=max(OA,OM)+.2, JOY=SHUT+1.4;
  const ba=d.go('a',JOY+2.6,[[1.25,-.05],[.55,.35],[.28,1.3],[ENTRY.a[0],ENTRY.a[1]]],0), bm=d.go('m',JOY+3.2,[[1.68,-.10],[.75,.25],[.08,.9],[.05,1.8],[ENTRY.m[0],ENTRY.m[1]]],0);
  both(k=>{ seq(d,'look',k,[SHUT,'mate'],[JOY+1.6,null]); seq(d,'face',k,[JOY,'laugh'],[JOY+2.5,'smile']); seq(d,'fx',k,[JOY,'joystar',[0,1]]); });
  const floor=(x,z)=>.095*(1-E(-.86,-.76,z))*(x>1.4?1:0);
  d.hop=(k,t)=>{ const q=HH.h?.pos(k,t); return q?floor(q.x,q.z):0; };
  d.hold=1e9;
  d.seconds=max(ba,bm)+.4;
  Object.assign(d,{
    build(S){ const b=basket(kind); b.position.set(B[0],0,B[1]); b.userData.fill(1); S.add(b); return {b}; },
    props(t,H,K,P){ note(H); const c=C.at(t); P.b.position.set(c.x,lift(t)+floor(c.x,c.z),c.z); P.b.rotation.y=-c.a;
      H.lot?.getObjectByName('農舍門')?.userData.open(IN(go+1,go+2,SHUT,SHUT+1,t));
      t<go?shot(H,[B[0],.3,B[1]],14,22,1.6,1.4):t<T1-3?shot(H,[c.x,.3,c.z],10,H.info?.lv>=2&&c.x>.7?40:30,2.0,1.6):t<JOY+2.5?shot(H,[1.65,.35,-.55],-8,H.info?.lv>=2?36:18,1.9,1.5):shot(H,[.5,.3,.9],8,30,3.4,2.5); },
    end(H){ H.lot?.getObjectByName('農舍門')?.userData.open(0); camOff(); } });
  return d; }

/* ---------- Lv2：抬到水果攤榨果汁（榨汁機放在木桶上） ---------- */
function juice(){ const s=from(), d=blank(s); d.label='榨果汁'; const kind=globalThis.__orchard?.fruit||'orange', B=BASKET[kind], {grab,go}=pickUp(d,kind);
  const DEST=[.40,2.30], BAR=[.79,.27,1.98], C=carry(d,kind,go,[B,...(kind==='orange'?[[-.02,.1],[.22,1.0]]:[[.15,1.2]]),[.28,1.9],DEST],()=>0,.20), T1=C.T1;
  const lift=t=>.075*(E(grab,grab+.7,t)-E(T1+.2,T1+.9,t)), M=[.56,1.98], A=[.80,2.28];
  for(const k of ['m','a']) for(const i of [0,1]) d.hands[k][i].push([grab-.5,grab-.05,t=>handle(k,i,C.at(t),lift(t))],[T1+.95,T1+1.35,null]);
  both(k=>seq(d,'squat',k,[T1+.2,T1+.7,T1+1,T1+1.6,.55]));
  const UP=T1+1.7, a1=d.go('a',UP,[[DEST[0]+HALF,DEST[1]],[A[0],A[1]]],PI,.22,0), m1=d.go('m',UP+.2,[[DEST[0]-HALF,DEST[1]],[.40,2.06],[M[0],M[1]]],PI/2,.22,0);
  const F0=max(a1,m1)+.2, CR=F0+4.6, CRE=CR+4.2, GIVE=CRE+.4, CLINK=GIVE+1.6, DRINK=CLINK+1.2, DONE=DRINK+4.0, JOY=DONE+.6;
  /* 市長投三顆、轉把手 */
  for(let n=0;n<3;n++){ const p=F0+n*1.4; d.hands.m[0].push([p,p+.45,()=>V(.66,.31,2.10)],[p+.6,p+1.15,()=>V(.72,.41,1.98)]); }
  d.hands.m[0].push([CR-.3,CR,t=>V(.70,.37+.025*sin(t*6),1.94+.03*cos(t*6))],[CRE,CRE+.4,null]);
  /* 杯子：市長把一杯遞給 Avery，碰杯，喝 */
  const drink=t=>IN(DRINK,DRINK+.8,DRINK+2.6,DRINK+3.3,t);
  const cupAt=(k,t)=>{ const rest=V(k==='m'?.70:.76,BAR[1]+.005,k==='m'?2.00:2.08);
    if(t<GIVE+(k==='m'?.4:0)) return rest; const mid=V(k==='m'?.69:.72,.30,k==='m'?2.13:2.17), hold=HH.h.front(k,0,k==='m'?.40:.41,.25,t), face=HH.h.front(k,0,k==='m'?.50:.52,.27,t);
    const u=E(GIVE+(k==='m'?.4:0),GIVE+1.2,t), p=rest.lerp(hold,u).lerp(mid,IN(CLINK,CLINK+.4,CLINK+.7,CLINK+1.1,t)).lerp(face,drink(t)); return p.lerp(V(k==='m'?.70:.76,BAR[1]+.005,k==='m'?2.00:2.08),E(DONE-.6,DONE,t)); };
  for(const k of ['m','a']) for(const i of [0,1]) d.hands[k][i].push([GIVE+(k==='m'?.1:-.2),GIVE+(k==='m'?.5:.3),t=>cupAt(k,t).add(k==='m'?V(0,.02,i?.024:-.024):V(i?-.024:.024,.02,0))],[DONE,DONE+.4,null]);
  both(k=>{ seq(d,'look',k,[F0,()=>V(BAR[0],.36,BAR[2])],[GIVE+.4,'mate'],[DRINK+3.4,'mate']); seq(d,'nod',k,[DRINK+3.5,DRINK+3.7,DRINK+3.75,DRINK+4.0,.12]);
    seq(d,'face',k,[grab,'focus'],[go+1,'smile'],[JOY,'laugh'],[JOY+2.5,'smile']); seq(d,'fx',k,[CLINK+.6,'star'],[DRINK+2.9,'yummy'],[JOY,'joystar',[0,1]]); });
  const ba=d.go('a',JOY+2.8,[[A[0],A[1]],[.55,2.52],[ENTRY.a[0],ENTRY.a[1]]],0,.28), bm=d.go('m',JOY+3.1,[[M[0],M[1]],[.15,2.0],[ENTRY.m[0],ENTRY.m[1]]],0,.28);
  d.seconds=max(ba,bm)+.4; d.hold=1e9;
  Object.assign(d,{
    build(S){ const b=basket(kind); b.position.set(B[0],0,B[1]); b.userData.fill(1); S.add(b);
      const glass=mat('#dff4ff',{transparent:true,opacity:.45,roughness:.15}), G=new THREE.Group(); G.position.set(...BAR); S.add(G);
      const add=(p,geo,m,x,y,z)=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); p.add(o); return o; };
      add(G,new THREE.BoxGeometry(.09,.025,.09),mat('#d9534a'),-.04,.012,-.03); add(G,new THREE.CylinderGeometry(.035,.03,.06,14),glass,-.04,.055,-.03);
      const liq=add(G,new THREE.CylinderGeometry(.031,.027,.05,14),mat(JUICE[kind]),-.04,.05,-.03); add(G,new THREE.CylinderGeometry(.048,.028,.035,14),mat('#c9c4ba'),-.04,.105,-.03);
      const crank=new THREE.Group(); crank.position.set(-.09,.08,-.03); G.add(crank); add(crank,new THREE.BoxGeometry(.008,.05,.008),mat('#555'),0,.02,0); add(crank,new THREE.SphereGeometry(.012,8,6),mat('#d9534a'),0,.045,0);
      const cups=['m','a'].map(()=>{ const c=new THREE.Group(); S.add(c); add(c,new THREE.CylinderGeometry(.021,.017,.048,14),glass,0,.024,0); const j=add(c,new THREE.CylinderGeometry(.017,.014,.036,14),mat(JUICE[kind]),0,.021,0); return {c,j}; });
      const F=[0,1,2].map(()=>{ const f=fruit(kind); f.visible=false; S.add(f); return f; });
      return {b,G,liq,crank,cups,F}; },
    props(t,H,K,P){ note(H); const c=C.at(t); P.b.position.set(c.x,lift(t),c.z); P.b.rotation.y=-c.a;
      pop(P.G,F0-.6,t); P.F.forEach((f,n)=>{ const p=F0+n*1.4; f.visible=t>=p+.45&&t<p+1.2; if(f.visible) f.position.copy(H.palm('m',0)); });
      P.b.userData.fill(1-.1*E(F0,F0+3.5,t));
      P.crank.rotation.x=t>CR&&t<CRE?(t-CR)*6:0; P.liq.scale.y=max(.05,E(CR,CR+2,t)*(1-.8*E(CR+2.5,CRE,t))); P.liq.visible=t>CR;
      P.cups.forEach((q,i)=>{ const k=i?'a':'m'; pop(q.c,F0-.6,t); q.c.position.copy(cupAt(k,t)); const u=E(CR+1.5+i*1.2,CR+2.7+i*1.2,t)*(1-.7*E(DRINK+.9,DRINK+2.4,t)); q.j.visible=u>.02; q.j.scale.y=max(.02,u); q.j.position.y=.003+.018*u; });
      t<go?shot(H,[B[0],.3,B[1]],14,22,1.6,1.4):t<T1?shot(H,[c.x,.3,c.z],10,30,2.0,1.6):t<JOY+2.8?shot(H,[.64,.30,2.12],-14,16,1.25,1.15):shot(H,[.2,.3,2.0],6,28,2.8,2.0); },
    end(){ camOff(); } });
  return d; }

export const ORCHARD={xOrchard:entry,xOrchard_orange:orange,xOrchard_apple:apple,xOrchard_pear:pear,xOrchardBarn:barn,xOrchardJuice:juice};
