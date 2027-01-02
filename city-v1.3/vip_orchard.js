/* 01-01 果園整趟（家長同意的分鏡）：入口搖晃待機 → 點一種果樹（橘子搖樹／蘋果爬木梯／梨子長桿網子）→ 裝滿一大籃、待機
   → Lv1 點農舍；Lv2 點果汁攤或農舍 → 兩人合抬大籃過去 → 超開心 → 走回入口。一直沒點就一直等。
   舞台原點＝這塊地的中心、不轉向，所以座標就是 s2_orchard.js 的座標；y=0 是兩人腳踩的高度。 */
import * as THREE from 'three';
import { makeHint, hintAt, flat, up } from './vip_cart.js?v=bakery0102c';
import { legTo, ANK } from './vip_pose.js?v=xm1223';
import { LID_AT, CUPS_AT, JUICER_AT, BL, makeBlender, makeGlass, BASE_H, JUG_H, SPOUT, TIP } from './vip_juicer.js?v=orch0102';
import { actSwap, actGo } from './vip_xmas_acts.js?v=fd5';
const {sin,cos,PI,max,min,hypot,atan2}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), IN=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t), OUT={m:-1,a:1};
const COL={orange:'#ff9a1f',apple:'#d93a34',pear:'#cfd657'}, JUICE={orange:'#ff9a1f',apple:'#f2667c',pear:'#cfe06a'};
const BASKET={orange:[-.35,-.67],apple:[-.34,1.50],pear:[.32,.332]};   // 大籃放在哪裡
const ENTRY={m:[-.20,2.40],a:[.20,2.40]}, HALF=.225;                  // HALF：抬籃時人離籃子中心多遠

/* ---------- 走路 ---------- */
const len=L=>L.slice(1).reduce((s,p,i)=>s+hypot(p[0]-L[i][0],p[1]-L[i][1]),0);
function walker(d){ const M=d.move, runs={m:[],a:[]};
  d.go=(k,t0,pts,yaw,v=.40,run=1)=>{ const t1=t0+len(pts)/v+.3; M[k].push({t0,t1,curve:pts,yaw,steady:true}); if(run) runs[k].push([t0,t1]); return t1; };
  d.run=(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.3,b-.4,b-.05,t); return 0; };
  return d; }
const blank=(at)=>{ const d=walker({move:{m:[at.m],a:[at.a]},look:{m:[],a:[]},face:{m:[[0,'smile']],a:[[0,'smile']]},fx:{m:[],a:[]},
  hands:{m:[[],[]],a:[[],[]]},nod:{m:[],a:[]},lean:{m:[],a:[]},squat:{m:[],a:[]},jump:{m:[],a:[]},
  livePos:true,squatStyle:'B',stanceFeet:true,camF:1.7,mateCam:1.3,leanMax:.40,soft:true}); d.ph0=HH.live; HH.live=null; waits(d,()=>0,t=>t,()=>0); return d; };   // ph0：上一段待機搖到哪裡
const both=f=>{ f('m'); f('a'); };
const seq=(d,prop,k,...rows)=>d[prop][k].push(...rows);
const from=()=>{ const s=globalThis.__actFrom; return s?{m:[s.m[0],s.m[1],s.m[2]],a:[s.a[0],s.a[1],s.a[2]]}:{m:[...ENTRY.m,0],a:[...ENTRY.a,0]}; };

/* ---------- 鏡頭 ---------- */
let cam=null;
function shot(H,at,yawDeg,el,w,h){ const S=H.S, c=globalThis.__actClose??={k:0,at:V()}, A=S.localToWorld(V(...at)), f=S.localToWorld(V(0,0,1)).sub(S.localToWorld(V()));
  const to={at:A,yaw:atan2(f.x,f.z)+yawDeg*PI/180,el:el*PI/180,w,h}, now=performance.now();
  if(!cam||now-cam.t>4000) cam={...to,at:to.at.clone(),t:now,k:0};
  const u=1-Math.exp(-(now-cam.t)/450); cam.t=now; cam.at.lerp(to.at,u); for(const n of ['yaw','el','w','h']) cam[n]+=(to[n]-cam[n])*u; cam.k=min(1,cam.k+u);
  c.cine=1; c.front=1; c.k=cam.k; c.at=cam.at.clone(); c.yaw=cam.yaw; c.el=cam.el; c.w=cam.w; c.h=cam.h; }
const camOff=()=>{ cam=null; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } };

/* ---------- 道具 ---------- */
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.75,...o});
function fruit(kind,r=.027){ const g=new THREE.Group(), m=mat(COL[kind],{flatShading:true}), b=new THREE.Mesh(new THREE.SphereGeometry(r,8,6),m); g.add(b);
  if(kind==='pear'){ const top=new THREE.Mesh(new THREE.SphereGeometry(r*.65,10,8),m); top.position.y=r*.9; g.add(top); }
  const s=new THREE.Mesh(new THREE.CylinderGeometry(r*.09,r*.09,r*.6,5),mat('#6b4a2e')); s.position.y=r*(kind==='pear'?1.6:1.05); g.add(s); b.castShadow=true; return g; }
function basket(kind){ const g=new THREE.Group(), wall=mat('#c49a5a',{side:THREE.DoubleSide}), dark=mat('#9c7442');
  const add=(geo,m,y=0)=>{ const o=new THREE.Mesh(geo,m); o.position.y=y; o.castShadow=true; g.add(o); return o; };
  add(new THREE.CylinderGeometry(.118,.095,.10,20,1,true),wall,.05); add(new THREE.CylinderGeometry(.095,.095,.012,20),dark,.006);
  for(const y of [.035,.07,.10]){ const t=add(new THREE.TorusGeometry(.097+y*.21,.007,6,28),dark,y); t.rotation.x=PI/2; }
  for(const s of [-1,1]){ const h=add(new THREE.TorusGeometry(.03,.008,6,14,PI),dark,.095); h.position.x=s*.125; h.rotation.set(0,PI/2,0); }
  const pile=[]; for(const [n,r,y] of [[9,.060,.036],[5,.026,.046],[11,.075,.074],[7,.042,.088],[7,.050,.112],[1,0,.128]]) for(let i=0;i<n;i++){ const a=i/n*2*PI+y*40, f=fruit(kind); f.position.set(cos(a)*r,y,sin(a)*r); f.rotation.y=a; g.add(f); pile.push(f); }
  g.userData.fill=u=>{ const n=Math.round(pile.length*max(0,min(1,u))); pile.forEach((f,i)=>f.visible=i<n); }; g.userData.fill(0); if(kind!=='orange'){ const o=g.userData.big=fruit(kind,kind==='pear'?.057:.045); o.position.y=.165; g.add(o); } return g; }
const pop=(o,a,t)=>{ const u=max(0,min(1,(t-a)/.4)); o.visible=u>0; o.scale.setScalar(max(.001,u<.7?1.12*u/.7:1.12-.12*(u-.7)/.3)); };
/* 從 a 丟到 b：t0～t1，中間拋高 arc */
const fly=(o,a,b,t0,t1,t,arc=.08)=>{ const u=max(0,min(1,(t-t0)/(t1-t0))); o.position.lerpVectors(a,b,u); o.position.y=a.y+(b.y-a.y)*u*u+arc*sin(PI*u); o.visible=t>=t0&&u<1; };
const stick=(o,a,b)=>{ const d=b.clone().sub(a), L=d.length(); o.position.copy(a).addScaledVector(d,.5); o.scale.set(1,max(.001,L),1); o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); };

/* 樹、木梯跟著動作晃：a＝往 +x 倒幾弧度、b＝往 +z；轉軸在地上 */
const bend=(H,name,a,b=0)=>{ const o=H.lot?.getObjectByName(name); if(o) o.rotation.set(b,0,-a); };
const calm=H=>{ for(const n of ['果樹-orange','果樹-apple','果樹-pear','木梯']) bend(H,n,0,0); };
const leafGeo=()=>new THREE.CircleGeometry(.019,6);
const makeLeaves=(S,n)=>[...Array(n)].map((_,i)=>{ const q=new THREE.Mesh(leafGeo(),mat(i%2?'#4fae5a':'#2f8f45',{side:THREE.DoubleSide})); q.visible=false; S.add(q); return q; });
/* 葉子從 c 附近一片一片飄下來 */
const dropLeaves=(L,t,t0,c,gap=.12)=>L.forEach((q,i)=>{ const u=(t-t0-i*gap)/1.7; q.visible=u>0&&u<1; if(!q.visible) return; const a=i*2.4; q.position.set(c.x+.17*cos(a)+.03*sin(u*8+i),c.y*(1-u)+.01,c.z+.15*sin(a)+.03*cos(u*7+i)); q.rotation.set(u*6,i,u*4); });

/* ---------- 點選 ---------- */
let mode=null;   // {S, list:[{box, hint, go}]}
export const orchardMode=()=>mode?mode.list.map(c=>c.id):null;
/* 檢查用：某個光框中間的世界座標 */
export const orchardPoint=id=>{ const c=mode?.list.find(q=>q.id===id); return c?mode.S.localToWorld(c.box.getCenter(V())):null; };
export function orchardTap(ray,say=(k,run)=>run()){ if(!mode) return false; mode.S.updateMatrixWorld(true); const r=ray.ray.clone().applyMatrix4(mode.S.matrixWorld.clone().invert());
  /* 前面的框會擋到後面的：點到好幾個時，挑「中心離手指最近」的那個 */
  let best=null, bd=1e9; for(const c of mode.list){ if(!r.intersectsBox(c.box)) continue; const D=r.distanceSqToPoint(c.box.getCenter(V())); if(D<bd){ bd=D; best=c; } }
  if(!best) return false; say(best.id,()=>{ mode=null; best.go(); }); return true; }   // say＝先跳小卡片再開始
/* 建光框：choices＝[{id, rect:[左,右,後,前], h 高, go}] */
const hints=(S,choices)=>choices.map(c=>{ const h=makeHint(c.door?{rect:c.door,rad:.07,wide:.10,map:up(-.735)}:{rect:c.rect,rad:.08,wide:.07,map:flat(.015)}); S.add(h.g); const [a,b,e,f]=c.rect; return {...c,h,box:new THREE.Box3(V(a,0,e),V(b,c.h,f))}; });
function runHints(H,L){ const on=H.holding&&!H.next, s=H.hT||0; for(const c of L) hintAt(c.h,on?E(.2,1.2,s):0,s,0); if(on) mode={S:H.S,list:L}; else if(mode?.S===H.S) mode=null; }
/* 待機：身體輕輕搖、輪流看對方和鏡頭 */
const SWAYW=1;   /* 家長 01-02 01:30：待機搖晃 4 度就好（引擎的 1 是 4 度） */
/* 家長 01-02 01:19：腳要微開才能搖 → 轉身站定時腳就分開，開好了才開始搖；點了以後從搖到一半的地方慢慢停，不會跳一下 */
const waits=(d,w,phase,st)=>{ const ph=d.ph0; d.sway=(k,t)=>{ const q=w(k,t); return q>.001?[SWAYW*q,phase(t)]:ph!=null&&t<.7?[SWAYW*(1-E(0,.7,t)),ph+t]:null; }; d.stance=(k,t)=>max(st(k,t),ph!=null?1-E(.05,.45,t):0); };
const idle=(d,t0,item)=>{ waits(d,(k,t)=>E(t0,t0+.5,t),t=>{ const p=(HH.holdT||0)+t-t0; if(d.hold!=null&&t>=d.hold-.01) HH.live=p; return p; },(k,t)=>E(max(0,t0-.70),t0-.05,t));
  both(k=>seq(d,'look',k,[t0+.1,()=>{ const H=HH.h, u=((H.holdT||0)+(k==='m'?0:2.6))%7.8; return u<2.6?H.front(k==='m'?'a':'m',0,.61,.05):u<5.4||!item?H.front(k,0,.64,1.5):item(); }])); };
const HH={h:null,holdT:0,live:null};
const note=H=>{ HH.h=H; HH.holdT=H.holdT||0; };

/* ================= 入口：點一種水果 ================= */
const CHOICE=[{id:'orange',rect:[-.74,-.06,-1.34,-.66],h:1.5},{id:'apple',rect:[-1.44,-.76,.86,1.54],h:1.45},{id:'pear',rect:[-.94,-.26,-.24,.44],h:1.45}];
function entry(){ const d=blank({m:[...ENTRY.m,0],a:[...ENTRY.a,0]}), H0=1.05; idle(d,.5,null); d.label='入口';
  Object.assign(d,{hold:H0,seconds:H0+1,
    build(S,H){ return {L:hints(S,CHOICE.map(c=>({...c,go:()=>{ actSwap('xOrchard_'+c.id,[0,0,0],.4); }})))}; },
    props(t,H,K,P){ note(H); runHints(H,P.L); shot(H,[-.25,.35,.7],8,30,3.6,2.6); },
    end(){ mode=null; camOff(); } });
  return d; }

/* ---------- 三種採收共同的結尾：籃子裝滿 → 待機，點農舍或果汁攤 ---------- */
/* 01-01 22:50 家長：採完水果要接待機畫面 → 採完先轉身面向鏡頭（和入口待機一樣），再搖晃等小朋友點 */
function choose(d,kind,T0){ const at=BASKET[kind], H0=T0+1.35; for(const k of ['m','a']){ const e=d.move[k].at(-1), p=e.curve?e.curve.at(-1):[e[2],e[3]]; d.move[k].push([T0,T0+.75,p[0],p[1],FACE[kind]+(k==='m'?.16:-.16),1]); seq(d,'look',k,[T0,'cam']); }
  /* 01-02 修正：搖晃要在停住（hold）以前就開始，原本同一刻開始所以完全沒搖 */ idle(d,H0-.55,()=>V(at[0],.16,at[1])); d.hold=H0; d.seconds=H0+.8;
  return (S,H)=>hints(S,[{id:'barn',door:[1.40,2.10,.0,.89],rect:[.66,2.34,-1.86,-.70],h:1.5,/* 01-01 16:20 家長：倉庫沒有提示 → 原本畫在房子底下被地基蓋住，改成和菜園倉庫一樣框住大門 */go:()=>{ globalThis.__orchard={fruit:kind}; actSwap('xOrchardBarn',[0,0,0],.4); }},
    ...(H.info?.lv>=2?[{id:'juice',rect:[.48,1.86,1.40,2.22],h:1.4,go:()=>{ globalThis.__orchard={fruit:kind}; actSwap('xOrchardJuice',[0,0,0],.4); }}]:[])]); }
/* 等小朋友點農舍／果汁攤：Lv2 從左前方看，水果攤才不會擋住農舍的門 */
const waitShot=(H,kind)=>{ const lv2=H.info?.lv>=2; kind==='orange'?shot(H,lv2?[.72,.40,.10]:[.55,.40,-.62],30,25,lv2?3.3:2.7,2.6):kind==='apple'?shot(H,lv2?[.62,.40,.45]:[.62,.40,.25],lv2?-20:2,30,3.8,3.0):shot(H,lv2?[.95,.40,.45]:[1.0,.40,-.25],lv2?-22:2,29,lv2?3.1:2.8,2.7); };
const FACE={orange:.50,apple:-.16,pear:-.20};   // 待機時身體朝哪邊（朝鏡頭）
function finish(H){ mode=null; calm(H); camOff(); }

/* ================= 橘子：搖樹 ================= */
function orange(){ const s=from(), d=blank(s); d.label='搖橘子樹'; const B=BASKET.orange, TRUNK=[-.40,-1.0], M=[-.560,-.858], A=[-.125,-.67];
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[.22,1.7],[.22,.6],[.02,-.35],A],-1.2), m1=d.go('m',.9,[[s.m[0],s.m[1]],[.05,1.8],[-.08,.7],[-.18,-.15],[-.50,-.50],M],PI/2+.25);
  const T=max(a1,m1)+.2, J=T+1.0, S1=T+2.2, HIT=T+8.4, S2=T+11.6, END=T+19.6, LOOK=END+.2, H0=END+2.4;
  both(k=>{ seq(d,'look',k,[T,'mate']); seq(d,'nod',k,[T+.2,T+.4,T+.45,T+.75,.12]); seq(d,'jump',k,[J,J+.25,J+.35,J+.6,1]); });
  seq(d,'look','m',[S1-.3,()=>V(-.15,.85,-.86)],[HIT+.8,'mate'],[S2-.4,()=>V(-.15,.85,-.86)],[LOOK,()=>V(B[0],.14,B[1])],[LOOK+1,'mate']);
  seq(d,'look','a',[S1,()=>V(-.40,.75,-1.0)],[HIT+.1,'mate'],[S2+.4,()=>V(B[0],.12,B[1])],[S2+3,()=>V(-.40,.7,-1.0)],[LOOK,()=>V(B[0],.14,B[1])],[LOOK+1,'mate']);
  /* 市長兩手扶樹幹搖 */
  const shaking=t=>IN(S1,S1+.3,HIT-.3,HIT,t)+IN(S2,S2+.3,END-.4,END,t);
  for(const i of [0,1]) d.hands.m[i].push([S1-.5,S1,t=>V((i?-.424:-.470)+.012*sin(t*13)*shaking(t),.215,i?-.940:-.980)],[END,END+.5,null]);
  seq(d,'lean','m',[S1-.4,S1,END,END+.4,.05]); seq(d,'lean','a',[S2+.3,S2+.8,S2+5,S2+5.6,.2]); seq(d,'squat','a',[S2+.3,S2+1,S2+2.2,S2+2.9,.8],[S2+4,S2+4.7,S2+5.6,S2+6.3,.8]);
  for(const i of [0,1]) d.hands.a[i].push([S2+.5,S2+1,()=>V(-.19+(i?-.03:.03),.09,-.66)],[S2+2.2,S2+2.7,null],[S2+4.1,S2+4.6,()=>V(B[0]+.1,.14,B[1]+(i?-.04:.04))],[S2+5.6,S2+6.1,null]);
  both(k=>{ /* 家長 01-01 22:55：不要幾乎都是微笑眼睛 */ seq(d,'face',k,...(k==='m'?[[.5,'normal'],[T,'smile'],[S1-.3,'focus'],[S1+3.5,'smile'],[HIT,'oh'],[HIT+1.3,'laugh'],[S2-.4,'focus'],[S2+3.5,'smile'],[END,'normal'],[LOOK+.8,'laugh']]:[[.5,'normal'],[T,'smile'],[S1,'normal'],[S1+.9,'oh'],[S1+2.6,'smile'],[HIT,'oh'],[HIT+1.3,'laugh'],[S2+.3,'normal'],[LOOK+.8,'laugh']])); seq(d,'fx',k,...(k==='a'?[[S1+.9,'exclaim',[0,1]]]:[]),[HIT,'startle',[0,1]],[HIT+1.4,'laugh'],[LOOK+1.1,'star']); });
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
      bend(H,'果樹-orange',.045*sin(t*13)*shaking(t));
      t<T?shot(H,[-.05,.35,.4],12,28,2.9,2.2):t<END+2.2?shot(H,[-.36,.42,-.86],24,13,1.30,1.25):waitShot(H,'orange'); },
    end:finish });
  return d; }

/* ================= 蘋果：爬木梯 =================
   木梯腳在 (-.52,1.2)，往 -x 斜；橫木每格高 .0797、往 -x 退 .0264（s2_orchard.js 的 ladder）。
   w＝爬到第幾格（0＝地面、6＝最上面），手、腳、身體全部由 w 算，所以腳一定踩在橫木上、手一定抓著橫木。 */
const RUNG=n=>n<=0?0:.0797*n-.003, RUNGX=n=>-.52-.0264*n, TOPW=6, STEP=.72;
const part=(n,a,b,u)=>n+E(a,b,u);
function onLadder(w){ const n=Math.floor(w), u=w-n, lv=(a,b)=>part(n,a,b,u), up=(a,b)=>sin(PI*max(0,min(1,(u-a)/(b-a))));
  const B=lv(.25,.80); return {y:max(0,RUNG(B)),x:RUNGX(B)+.062,
    foot:[[lv(0,.42),up(0,.42)],[lv(.52,.95),up(.52,.95)]],            // 先一腳、再一腳
    hand:[lv(.48,.92)+2,lv(.02,.42)+2]}; }                             // 對側的手一格一格往上換
function apple(){ const s=from(), d=blank(s); d.label='採蘋果'; const B=BASKET.apple, A=[-.575,.945], A2=[B[0]+HALF,B[1]], M2=[B[0]-HALF,B[1]], LZ=1.2, X0=onLadder(0).x;
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[.16,1.7],[.0,1.05],[-.30,.90],A],0), m1=d.go('m',.9,[[s.m[0],s.m[1]],[-.06,1.9],[-.16,1.4],[X0,LZ]],-PI/2);
  const T=max(a1,m1)+.2, UP=T+2.4, UPE=UP+TOPW*STEP, P0=UPE+.5, GAP=2.7, BIG=P0+3*GAP+.2, TUG=BIG+.9, PL=TUG+.85, DN=PL+1.6, DNE=DN+TOPW*STEP, WALK=DNE+.1, M2T=WALK+1.9, PUT=M2T+.6, H0=PUT+2.4;
  const w=t=>t<DN?TOPW*max(0,min(1,(t-UP)/(UPE-UP))):TOPW*(1-max(0,min(1,(t-DN)/(DNE-DN)))), lad=t=>t>UP-.01&&t<DNE+.01;
  /* 拉最大顆：市長一拉一拉，樹和木梯一起晃（A 往外倒、BB 往旁邊）；摘前面三顆時樹輕輕彈一下 */
  const picks=[0,1,2].map(i=>P0+i*GAP);
  const env=t=>IN(TUG,TUG+.18,TUG+.70,TUG+1.15,t), LA=t=>env(t)*(.020+.046*sin((t-TUG)*8)), LB=t=>env(t)*.022*sin((t-TUG)*4+.6);
  const TA=t=>env(t)*.036*sin((t-TUG)*8)+picks.reduce((q,p)=>q+.022*sin((t-p-.8)*10)*IN(p+.8,p+.95,p+1.1,p+1.9,t),0);
  const mv=(p,t)=>{ const a=LA(t), x=p.x+.52; return V(p.x+a*p.y,p.y-a*x,p.z+LB(t)*p.y); }, hang=(p,t)=>V(p.x+TA(t)*p.y,p.y,p.z);
  d.move.m.push({t0:UP,t1:UPE,fn:u=>[onLadder(TOPW*u).x,LZ,-PI/2]},{t0:TUG,t1:TUG+1.25,fn:u=>{ const q=onLadder(TOPW), p=mv(V(q.x,q.y,LZ),TUG+1.25*u); return [p.x,p.z,-PI/2]; }},{t0:DN,t1:DNE,fn:u=>[onLadder(TOPW*(1-u)).x,LZ,-PI/2]},
    {t0:WALK,t1:M2T,curve:[[X0,LZ],[-.385,1.29],[-.43,1.40],M2],yaw:PI/2,steady:true});
  d.move.a.push({t0:DNE-3.4,t1:DNE+2.7,curve:[A,[-.30,.90],[.04,1.10],[.10,1.38],A2],yaw:-PI/2,steady:true});
  d.still=(k,t)=>k==='m'&&lad(t); const by=t=>{ const q=onLadder(w(t)); return mv(V(q.x,q.y,LZ),t); }; d.hop=(k,t)=>k==='m'?by(t).y:0;
  /* 腳：直接踩在橫木上 */
  d.pose=(k,t,A_,ctx)=>{ if(k!=='m'||!lad(t)) return; const q=onLadder(w(t)), bb=by(t); for(const i of [0,1]){ const [f,lift]=q.foot[i], fx=f<1?X0+(RUNGX(1)+.022-X0)*f:RUNGX(f)+.022;
    const ft=mv(V(fx-.010*lift,max(0,RUNG(f))+.018*lift,LZ),t); legTo(ctx,i,V((i?-1:1)*.055+(ft.z-bb.z)/.56,ANK+(ft.y-bb.y)/.56,(bb.x-ft.x)/.56),{fwd:V((i?-1:1)*.35,.1,1),rest:ctx.rest}); } };
  const rung=(t,i)=>{ const n=onLadder(w(t)).hand[i]; return mv(V(RUNGX(n)+.012,RUNG(n)+.012,LZ+(i?-.062:.062)),t); };
  seq(d,'look','m',[T,'mate'],[UP-.3,()=>V(-.80,w(HH.h.t)*.08+.6,LZ)],[P0-.2,()=>V(-.80,.95,1.26)],[PL+.5,'cam'],[DN-.1,()=>V(-.62,w(HH.h.t)*.08+.25,LZ)],[WALK+.6,()=>V(B[0],.14,B[1])],[PUT+1.1,'mate']);
  seq(d,'look','a',[T,'mate'],[UP,()=>HH.h.front('m',0,.6,0)],[DNE-3.4,()=>V(B[0],.16,B[1])],[M2T-.3,'mate'],[PUT,()=>V(B[0],.16,B[1])],[PUT+1.1,'mate']);
  seq(d,'nod','a',[T+.8,T+1.0,T+1.05,T+1.35,.12]);
  /* Avery 從頭到尾兩手扶著梯子 */
  for(const i of [0,1]) d.hands.a[i].push([T+1.3,T+1.9,t=>mv(V(-.52-.331*(i?.20:.13),i?.20:.13,LZ-.125),t)],[DNE-3.8,DNE-3.4,null]);
  seq(d,'lean','a',[T+1.3,T+1.9,DNE-3.9,DNE-3.4,.16],[TUG,TUG+.2,TUG+.8,TUG+1.3,.08]); seq(d,'lean','m',[UP-.3,UP+.2,DNE-.3,DNE+.1,.20]);
  /* 市長：左手一直抓著梯子；右手慢慢往上摘 → 放低 → 丟進籃子，一顆大約 2.7 秒 */
  const PK=[V(-.822,.792,LZ+.165),V(-.800,.880,LZ+.088),V(-.828,.806,LZ+.018)], PICK=V(-.800,.872,LZ-.022), HOLD=V(.026,-.008,.006), LOW=V(-.60,.655,LZ+.15);
  for(const i of [0,1]) d.hands.m[i].push([UP-.5,UP-.05,t=>rung(t,i)]);
  for(const [j,p] of picks.entries()) d.hands.m[0].push([p,p+.85,t=>hang(PK[j],t).add(HOLD)],[p+1.15,p+1.95,()=>LOW]);
  d.hands.m[0].push([BIG,BIG+.85,t=>hang(PICK,t).add(HOLD)],[PL+.3,PL+1.1,t=>HH.h.front('m',.17,.37,.13,t)],[PUT,PUT+.7,()=>V(B[0]-.045,.215,B[1]+.02)],[PUT+1.0,PUT+1.5,null]);
  d.hands.m[1].push([DNE-.1,DNE+.4,null]);
  both(k=>{ /* 家長 01-01 22:55：不要幾乎都是微笑眼睛 */ seq(d,'face',k,...(k==='m'?[[.5,'normal'],[T,'smile'],[UP-.2,'focus'],[P0,'normal'],[P0+GAP+1.2,'smile'],[BIG-.5,'oh'],[TUG-.2,'squeeze'],[PL+.3,'laugh'],[DN+.3,'normal'],[PUT+1.0,'laugh']]:[[.5,'normal'],[T,'smile'],[UP+.5,'normal'],[P0+.9,'smile'],[P0+2*GAP,'normal'],[BIG,'oh'],[PL+.6,'laugh'],[DN+.5,'normal'],[PUT+.9,'laugh']])); seq(d,'fx',k,...(k==='m'?[[BIG-.5,'exclaim',[]]]:[]),[TUG+.1,'startle',[]],...(k==='a'?[[PL+.9,'laugh']]:[]),[PUT+1.1,'star']); });
  const make=choose(d,'apple',H0);
  Object.assign(d,{
    build(S,H){ const b=basket('apple'); b.position.set(B[0],0,B[1]); b.userData.big.visible=false; S.add(b); const F=picks.map(()=>{ const f=fruit('apple',.03); f.visible=false; S.add(f); return f; }), big=fruit('apple',.045); big.visible=false; S.add(big);
      const leaf=makeLeaves(S,10); return {b,F,big,leaf,L:make(S,H)}; },
    props(t,H,K,P){ note(H); pop(P.b,T+.6,t); const hand=()=>H.palm('m',0);
      let n=0; picks.forEach((p,j)=>{ const f=P.F[j], a0=p+.85, go=p+2.0, to=go+.55; if(t<a0){ f.visible=true; f.position.copy(hang(PK[j],t)); } else if(t>=a0&&t<go){ f.visible=true; f.position.copy(hand()); } else fly(f,LOW,V(B[0],.10+.02*j,B[1]),go,to,t,.07); if(t>=to) n++; });
      const fin=V(B[0],.165,B[1]), put=E(PUT+.75,PUT+1.0,t); P.big.visible=true; if(t<PL) P.big.position.copy(hang(PICK,t)); else P.big.position.copy(hang(PICK,PL)).lerp(hand().add(V(0,.012,.018)),E(PL,PL+.3,t)).lerp(fin,put);
      P.b.userData.fill(.30*n+.1*E(BIG,BIG+1,t));
      bend(H,'果樹-apple',TA(t)); bend(H,'木梯',LA(t),LB(t)); dropLeaves(P.leaf,t,TUG+.15,V(-.86,.80,1.28),.09);
      runHints(H,P.L);
      t<T?shot(H,[-.2,.35,1.3],12,26,2.8,2.1):t<H0-.4?shot(H,[-.46,.50,1.25],14,13,1.25,1.35):waitShot(H,'apple'); },
    end:finish });
  return d; }

/* ================= 梨子：長桿網子 =================
   01-01 16:00 家長：網子效果很差、桿子忽長忽短 → 桿子是一支固定長度的硬桿子，市長雙手握著尾端，
   像雨刷一樣從梨樹（左上）慢慢擺到籃子（右邊），翻網子倒進去；Avery 在籃子旁邊接。 */
const POLE=.50;   // 01-01 16:18 家長：桿子太長 → .72 改 .50
function pear(){ const s=from(), d=blank(s); d.label='勾梨子'; const B=BASKET.pear, M=[-.18,.22], A=[B[0]+HALF,B[1]], M2=[B[0]-HALF,B[1]];
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[.32,1.6],[.58,1.0],[.68,.62],A],-PI/2), m1=d.go('m',.9,[[s.m[0],s.m[1]],[-.05,1.8],[.02,1.0],[-.02,.48],M],0);
  const T=max(a1,m1)+.2, J=T+.5, ID=T+1.6, C=[T+4.0,T+10.6], LAND=C[1]+2.2, H2=LAND+1.3, SW=[C[0]+1.8,H2], D=[C[0]+3.7,H2+2.4], BYE=D[1]+2.9, WK=BYE+.7, WKE=WK+2.0, H0=WKE+1.0;
  /* 每一趟：擾樹 → 擺下來 → 翻網子倒 → 擺回去。第二趟（家長 01-02 00:20：太重完全看不出來 → 重做）：
     LAND 特大梨子掉進網子，桿子猛往下沉、市長被拉過去一步；H2 慢慢提起來擺到籃子（01-02 00:35 家長：用力拉兩下不需要） */
  const UPA=-24*PI/180, DNA=91*PI/180, low=t=>SW.reduce((q,c,i)=>q+IN(c,D[i]-.2,D[i]+1.2,D[i]+2.6,t),0), tug=t=>C.reduce((q,c)=>q+IN(c+.1,c+.4,c+1.5,c+1.8,t),0), pour=t=>D.reduce((q,c)=>q+IN(c,c+.5,c+.9,c+1.3,t),0);
  const sag=t=>t<LAND?0:E(LAND,LAND+.16,t)*(1-E(H2,H2+.7,t)), boing=t=>t<LAND?0:sin((t-LAND)*15)*Math.exp(-(t-LAND)*3.2);
  const step=t=>E(LAND+.02,LAND+.28,t)-E(H2,H2+.8,t);
  /* 01-01 22:51 家長：桿子拿直時穿過頭 → 從頭到尾斜拿在外側，不拿直 */
  const ang=t=>UPA*(1-low(t))+DNA*low(t)+.075*sin(t*9)*tug(t)-1.06*sag(t)*(1+.20*boing(t));
  const upW=a=>E(.0,.40,-a), dir=t=>{ const a=ang(t), z=-.12*upW(a)+.62*IN(-.40,-.16,.55,1.05,a); return V(sin(a),cos(a),z).normalize(); };   // 桿子直的時候往前斜，離開臉和帽簷
  const grip=t=>V(M[0]-.050*upW(ang(t))-.090*step(t),.222+(.040+.016*cos(t*9))*tug(t)-.030*sag(t),M[1]+.130+.020*step(t));
  d.move.m.push([LAND+.02,LAND+.28,M[0]-.09,M[1]+.02,-.62,1],[H2,H2+.8,M[0],M[1],0,1]);
  for(const i of [0,1]) d.hands.m[i].push([J,J+.4,t=>grip(t).addScaledVector(dir(t),(sin(ang(t))>0?1:-1)*(i?-1:1)*.045)],[BYE,BYE+.4,null]);
  /* Avery：先指梨子；網子過來就兩手扶著網框幫忙倒 */
  d.hands.a[1].push([ID,ID+.5,[-.14,.64,.14]],[ID+1.5,ID+2.0,null]);
  for(const c of D) for(const i of [0,1]) d.hands.a[i].push([c-.7,c-.1,()=>V(B[0]+.105,.205,B[1]+(i?-.05:.05))],[c+1.2,c+1.7,null]);
  seq(d,'lean','a',...D.map(c=>[c-.7,c-.1,c+1.1,c+1.6,.16])); seq(d,'lean','m',[LAND,LAND+.18,LAND+.7,LAND+1.1,.20]);
  seq(d,'jump','a',[LAND+.05,LAND+.2,LAND+.25,LAND+.45,.6]); seq(d,'squat','m',[LAND,LAND+.18,LAND+.8,LAND+1.2,.35]);
  both(k=>{ seq(d,'jump',k,[J,J+.25,J+.35,J+.6,1],[BYE,BYE+.25,BYE+.35,BYE+.6,.7]);
    seq(d,'look',k,[T,'mate'],[ID,()=>V(-.5,.95,.2)],[ID+1.4,'mate'],[C[0]-1.0,t=>tip(HH.h.t)],[BYE,'mate'],[WKE,()=>V(B[0],.14,B[1])],[WKE+.6,'mate']);
    /* 家長 01-01 22:55：不要幾乎都是微笑眼睛 */ seq(d,'face',k,...(k==='m'?[[.5,'normal'],[T,'smile'],[ID,'normal'],[ID+1.0,'smile'],[C[0]-.3,'focus'],[D[0]-.6,'smile'],[C[1]-.3,'focus'],[LAND,'oh'],[LAND+.95,'squeeze'],[D[1]+.6,'laugh'],[WK+1,'smile'],[WKE+.2,'laugh']]:[[.5,'normal'],[T,'smile'],[ID,'normal'],[ID+1.0,'smile'],[C[0]+.3,'normal'],[D[0]-.4,'smile'],[C[1],'normal'],[LAND-.3,'oh'],[LAND+1.6,'normal'],[D[1]+.6,'laugh'],[WK+1,'smile'],[WKE+.2,'laugh']])); seq(d,'fx',k,[ID+.7,'idea',[]],[C[0]+4.5,'star'],[LAND+.05,'startle',[]],[D[1]+.9,'laugh'],[WKE+.3,'star']); });
  const tip=t=>grip(t).addScaledVector(dir(t),POLE);
  d.move.m.push({t0:WK,t1:WKE,curve:[M,[-.05,.26],M2],yaw:PI/2,steady:true});
  const make=choose(d,'pear',H0);
  Object.assign(d,{
    build(S,H){ const b=basket('pear'); b.position.set(B[0],0,B[1]); b.userData.big.visible=false; S.add(b); const big=fruit('pear',.057); S.add(big);
      const pole=new THREE.Group(), stickM=new THREE.Mesh(new THREE.CylinderGeometry(.008,.011,POLE+.085,10),mat('#a8703f')); stickM.position.y=(POLE-.085)/2; stickM.castShadow=true; pole.add(stickM); S.add(pole);
      /* 網子：木框＋一個看得清楚的布網袋＋網線；袋子永遠往下垂 */
      const net=new THREE.Group(), R=.085, rim=new THREE.Mesh(new THREE.TorusGeometry(R,.009,8,28),mat('#7a5236')); rim.rotation.x=PI/2; rim.castShadow=true; net.add(rim); const bar=new THREE.Mesh(new THREE.CylinderGeometry(.007,.007,R*2,8),mat('#7a5236')); bar.rotation.x=PI/2; net.add(bar);   /* 橫桿：桿子接在網框正中間 */
      const prof=[...Array(9)].map((_,i)=>{ const a=i/8*PI/2; return new THREE.Vector2(max(.001,R*.97*cos(a)**.7),-.105*sin(a)); }), bag=new THREE.Group(), geo=new THREE.LatheGeometry(prof,16);
      bag.add(new THREE.Mesh(geo,mat('#fff1d0',{side:THREE.DoubleSide,transparent:true,opacity:.42,depthWrite:false}))); bag.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo,1),new THREE.LineBasicMaterial({color:'#c9a468'}))); net.add(bag); S.add(net);
      const in_=[[-.03,-.05,.01],[.03,-.048,.014],[0,-.05,-.035],[.004,-.022,.03],[-.022,-.018,-.018],[.03,-.016,-.014]].map(p=>{ const f=fruit('pear',.025); f.userData.at=V(...p); S.add(f); return f; });
      return {b,big,pole,net,bag,in_,leaf:C.map(()=>makeLeaves(S,9)),L:make(S,H)}; },
    props(t,H,K,P){ note(H); pop(P.b,J+.2,t); const on=t>J+.2&&t<BYE+.3; P.pole.visible=P.net.visible=on;
      const g=grip(t), v=dir(t), q=tip(t); P.pole.position.copy(g); P.pole.quaternion.setFromUnitVectors(V(0,1,0),v); P.net.position.copy(q);
      const k=pour(t); P.net.rotation.set(k*2.5,0,0);                                  // 繞著桿子翻過去倒
      /* 特大梨子：一開始就掛在樹上看得到 → 擾樹時掉進網子 → 倒進籃子，留在最上面 */
      const hang=V(-.475+.83*.034*sin(t*9)*tug(t),.825,.315), F1=LAND-.34, O1=D[1]+.35, seat=V(0,-.060,0).applyEuler(P.net.rotation).add(q), home=V(B[0],.165,B[1]);
      P.big.visible=t<O1+.35; P.b.userData.big.visible=!P.big.visible; if(t<F1) P.big.position.copy(hang); else if(t<LAND) P.big.position.lerpVectors(hang,seat,((t-F1)/.34)**2); else if(t<O1) P.big.position.copy(seat); else P.big.position.lerpVectors(seat,home,(t-O1)/.35);
      P.bag.scale.y=1+.38*E(LAND-.03,LAND+.08,t)*(1-E(O1,O1+.2,t))*(1+.35*boing(t));
      const ci=t>=C[1]?1:0, c=t>=C[0]?C[ci]:-99, u=t-c; P.in_.forEach((f,i)=>{ const got=.5+i*.17, out=D[ci]-C[ci]+.35+i*.06, a=f.userData.at; f.visible=on&&u>got&&u<out+.3&&(ci===0||i<3); if(!f.visible) return; const inNet=a.clone().applyEuler(P.net.rotation).add(q);
        if(u<got+.35) f.position.lerpVectors(q.clone().add(V(a.x*1.5,.20,a.z*1.5)),inNet,((u-got)/.35)**2); else if(u>out) f.position.lerpVectors(inNet,V(B[0]+a.x,.10,B[1]+a.z),(u-out)/.3); else f.position.copy(inNet); });
      /* 桿子擾樹：樹跟著晃、掉葉子，梨子掉進網子 */
      bend(H,'果樹-pear',.034*sin(t*9)*tug(t),.014*cos(t*9)*tug(t)); C.forEach((c,i)=>dropLeaves(P.leaf[i],t,c+.35,V(-.44,.78,.26)));
      P.b.userData.fill(.5*E(D[0]+.4,D[0]+.9,t)+.5*E(D[1]+.4,D[1]+.9,t));
      runHints(H,P.L);
      t<T?shot(H,[.1,.35,.9],8,26,2.8,2.1):t>LAND-.5&&t<H2+.9?shot(H,[-.15,.40,.30],4,13,1.75,1.35):t<H0-.4?shot(H,[.02,.46,.30],6,14,1.35,1.35):waitShot(H,'pear'); },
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
  const t=.2+max(...['m','a'].map(k=>{ const near=hypot(s[k][0]-R[k][0],s[k][1]-R[k][1])<.06; if(near){ d.move[k].push([.1,.5,...R[k],1]); return .5; } return d.go(k,.2,[[s[k][0],s[k][1]],[R[k][0],R[k][1]]],R[k][2],.22,0); }));
  both(k=>{ seq(d,'look',k,[0,'mate']); seq(d,'squat',k,[t,t+.5,t+.8,t+1.4,.6]); });
  return {grab:t+.6,go:t+1.5}; }

/* ---------- Lv1／Lv2：抬進農舍（一前一後，市長倒退先進） ---------- */
function barn(){ const s=from(), d=blank(s); d.label='收進農舍'; const kind=globalThis.__orchard?.fruit||'orange', B=BASKET[kind], {grab,go}=pickUp(d,kind);
  const way=[B,...(kind==='orange'?[[.10,-.38]]:kind==='apple'?[[-.05,1.30],[.25,.35]]:[]),[1.15,-.10],[1.75,-.42],[1.75,-1.27]];
  const total=len(way), door=1-len(way.slice(-2))/total-.18, C=carry(d,kind,go,way,u=>PI/2*E(door-.25,door,u),.17), T1=C.T1, DOWN=T1+.2, UP=DOWN+1.3;
  const lift=t=>.075*(E(grab,grab+.7,t)-E(DOWN,DOWN+.7,t));
  for(const k of ['m','a']) for(const i of [0,1]) d.hands[k][i].push([grab-.5,grab-.05,t=>{ const c=C.at(t), f=q=>{ const p=HH.h.pos(q,t); return floor(p.x,p.z); }; return handle(k,i,c,lift(t)+(f('m')+f('a'))/2); }],[DOWN+.75,DOWN+1.2,null]);
  both(k=>{ seq(d,'squat',k,[DOWN,DOWN+.5,DOWN+.8,DOWN+1.4,.55]); seq(d,'face',k,[.1,'normal'],[grab,'focus'],[go+1,'normal'],[go+4,k==='m'?'proud':'smile'],[T1-3.2,k==='m'?'oh':'focus'],[T1-1.6,'normal'],[DOWN,'focus'],[DOWN+1.3,k==='m'?'blow':'smile'],[UP+1.2,'normal']); });
  /* 放好走出來：Avery 靠門，先走 */
  const inA=[1.75,-1.27+HALF], inM=[1.75,-1.27-HALF], outA=[1.62,-.20], outM=[1.98,-.28];
  const OA=d.go('a',UP,[inA,[1.75,-.55],[1.45,-.18],[1.25,-.05]],-.3,.30,0), OM=d.go('m',UP+1.2,[inM,[1.75,-.9],[1.75,-.45],[1.68,-.10]],-.2,.30,0), SHUT=max(OA,OM)+.2, JOY=SHUT+1.4;
  const ba=d.go('a',JOY+2.6,[[1.25,-.05],[.55,.35],[.28,1.3],[ENTRY.a[0],ENTRY.a[1]]],0), bm=d.go('m',JOY+3.2,[[1.68,-.10],[.75,.25],[.08,.9],[.05,1.8],[ENTRY.m[0],ENTRY.m[1]]],0);
  both(k=>{ seq(d,'look',k,[SHUT,'mate'],[JOY+1.6,null]); seq(d,'face',k,[JOY,'laugh'],[JOY+2.5,'smile']); seq(d,'fx',k,[JOY,'joystar',[0,1]]); });
  /* 門檻頂 .108、屋裡地板 .084（從 s2_orchard.js 算）：腳尖碰到門檻以前就抬到上面，不會陷進去 */
  const floor=(x,z)=>x<1.4?0:.110*(1-E(-.69,-.55,z))-.024*(1-E(-.95,-.88,z));
  d.hop=(k,t)=>{ const q=HH.h?.pos(k,t); return q?floor(q.x,q.z):0; };
  d.hold=1e9;
  d.seconds=max(ba,bm)+.4;
  Object.assign(d,{
    build(S){ const b=basket(kind); b.position.set(B[0],0,B[1]); b.userData.fill(1); S.add(b); return {b}; },
    props(t,H,K,P){ note(H); const c=C.at(t); const fl=k=>{ const q=H.pos(k,t); return floor(q.x,q.z); }, hi=t<T1+1?(fl('m')+fl('a'))/2:floor(c.x,c.z); P.b.position.set(c.x,lift(t)+hi,c.z); P.b.rotation.y=-c.a;
      H.lot?.getObjectByName('農舍門')?.userData.open(IN(go+1,go+2,SHUT,SHUT+1,t));
      t<go?shot(H,[B[0],.3,B[1]],14,22,1.6,1.4):t<T1-3?shot(H,[c.x,.3,c.z],10,H.info?.lv>=2&&c.x>.7?40:30,2.0,1.6):t<JOY+2.5?shot(H,[1.65,.35,-.55],-8,H.info?.lv>=2?36:18,1.9,1.5):shot(H,[.5,.3,.9],8,30,3.4,2.5); },
    end(H){ H.lot?.getObjectByName('農舍門')?.userData.open(0); camOff(); } });
  return d; }

/* ---------- Lv2：果汁攤（檯面在原本水果攤的上層；兩人站在檯子後面、面向鏡頭） ----------
   01-01 16:34 家長指定果汁機款式：放水果 → 蓋蓋子按著打 → 提壺倒兩杯 → 碰杯、用吸管喝 */
const COUNTER=.306, STEPUP=.17, BH=BASE_H*BL, JH=JUG_H*BL;   // 踏台 .17：手才會從下巴下面伸出去，不會穿過臉
function juice(){ const s=from(), d=blank(s); d.label='榨果汁'; const kind=globalThis.__orchard?.fruit||'orange', B=BASKET[kind], {grab,go}=pickUp(d,kind);
  const DEST=[.70,1.62]   /* 01-01 17:51 家長圈的位置：木桶後面、攤子旁邊 */, C=carry(d,kind,go,[B,...(kind==='orange'?[[-.02,.1],[.20,.85]]:kind==='apple'?[[.0,1.48]]:[]),[.42,1.45],DEST],()=>0,.19), T1=C.T1;
  const lift=t=>.075*(E(grab,grab+.7,t)-E(T1+.2,T1+.9,t)), Z=1.625, M=[1.165,Z], M1=[1.235,Z], M2=[1.345,Z], AH=[1.535,Z], A=[1.655,Z], YM=.10, YA=-.34;
  for(const k of ['m','a']) for(const i of [0,1]) d.hands[k][i].push([grab-.5,grab-.05,t=>handle(k,i,C.at(t),lift(t))],[T1+.95,T1+1.35,null]);
  both(k=>seq(d,'squat',k,[T1+.2,T1+.7,T1+1,T1+1.6,.55]));
  /* 家長 01-01 18:34：籃子一放下市長就靈光乍現、跟 Avery 點頭 → 市長走到檯子後面；Avery 拿一顆跟著繞過來，站在市長右邊（看得到市長也看得到鏡頭）再遞 */
  const IDEA=T1+1.5, NOD=IDEA+2.1, UP=NOD+.8, m1=d.go('m',UP,[[DEST[0]-HALF,DEST[1]],[.47,1.36],[.72,1.15],[1.0,1.11],[1.15,1.20],M],YM,.36,1);
  const G0=UP+1.3, G1=G0+1.6, a0=d.go('a',G1,[[DEST[0]+HALF,DEST[1]],[.90,1.38],[1.02,1.13],[1.30,1.09],[1.50,1.18],AH],-.95,.36,1);
  const HO=max(m1+.9,a0+1.5), a1=HO+1.5;
  d.move.m.push([HO-1.0,HO-.4,M[0],M[1],1.0,1],[HO+.5,HO+1.1,M[0],M[1],YM,1]); d.move.a.push([HO+.7,a1,A[0],A[1],YA,1]);
  d.hop=(k,t)=>{ const q=HH.h?.pos(k,t); return q?STEPUP*E(.94,.975,q.x)*(.5*E(1.17,1.26,q.z)+.5*E(1.32,1.41,q.z)):0; };   // 檯子後面兩階木踏台
  /* 家長 01-02 00:41：Avery 拿水果過來時，市長不要呆站 → 左右搖晃、看看 Avery 再看鏡頭（張眼時本來就會自己眨眼） */
  const W0=m1+.1, W1=HO-1.0; waits(d,(k,t)=>k==='m'?IN(W0,W0+.5,W1-.5,W1,t):0,t=>t-W0,(k,t)=>k==='m'?IN(W0-.45,W0-.02,W1,W1+.4,t):0);
  const F0=HO+1.25, DROP=F0+.62, LID=F0+1.3,   /* 01-02 00:20 家長：放到盤子是多餘的動作 → 接到就直接丟進果汁機 */
     RUN=LID+1.5, REND=RUN+4.2, GRAB=REND+1.5, P1=GRAB+1.3, P2=P1+2.5, DOWN=P2+1.9, GIVE=DOWN+1.5, CLINK=GIVE+1.5, DRINK=CLINK+1.9, DONE=DRINK+4.2, JOY=DONE+.3;
  const J=V(...JUICER_AT), top=V(J.x,COUNTER+BH+JH,J.z), LREST=V(...LID_AT), CUP={m:V(...CUPS_AT[0]),a:V(...CUPS_AT[1])};
  d.move.m.push([GRAB+.5,GRAB+1.2,M1[0],M1[1],YM,1],[P1+1.55,P1+2.3,M2[0],M2[1],YM,1]);
  /* 壺：放在底座 → 提起來 → 往杯子倒 → 放回去（高度都在下巴以下） */
  const th=t=>1.25*(IN(P1,P1+.45,P1+1.25,P1+1.65,t)+IN(P2,P2+.45,P2+1.25,P2+1.65,t));
  const jug=t=>{ const rest=V(J.x,COUNTER+BH,J.z), x=CUP.m.x+(CUP.a.x-CUP.m.x)*E(P1+1.6,P2,t)-.090, L=IN(GRAB+.45,P1-.05,DOWN,DOWN+.9,t), hi=.045*(sin(PI*max(0,min(1,(t-P1-1.5)/(P2-P1-1.4))))+sin(PI*max(0,min(1,(t-DOWN)/.9)))); return {p:rest.lerp(V(x,COUNTER+.094,J.z),L).add(V(0,hi,0)),a:th(t)}; };
  const jp=(q,x,y,z=0)=>{ const c=cos(q.a), n=sin(q.a); return V(q.p.x+x*c+y*n,q.p.y-x*n+y*c,q.p.z+z); };
  const shake=t=>IN(RUN,RUN+.2,REND-.3,REND,t);
  const jit=t=>V(.0028*sin(t*47),0,.0022*sin(t*39)).multiplyScalar(shake(t));
  /* 市長的手：右手（靠中間）放三顆 → 拿蓋子 → 按住蓋子；倒的時候一手提把手、一手扶壺 */
  const hm=d.hands.m;
  const give=()=>V(1.352,.405,1.715), pick=V(DEST[0]+.10,.165,DEST[1]);
  const bothSide=(k,t,y,z)=>{ const a=HH.h.pos(k,t).yaw; return g=>HH.h.front(k,0,y,z,t).add(V(cos(a)*g,0,-sin(a)*g)); };
  for(const i of [0,1]){ const g=i?-.032:.032;
    d.hands.a[i].push([G0+.15,G0+.75,()=>pick.clone().add(V(0,0,i?-.032:.032))],[G0+1.0,G0+1.5,t=>bothSide('a',t,.36,.23)(g)],[HO-.9,HO-.45,t=>bothSide('a',t,.43,.25)(g)],[HO-.4,HO,()=>give().add(V(.014,-.004,i?-.030:.030))],[HO+.35,HO+.8,null]);
    hm[i].push([HO-.5,HO,()=>give().add(V(-.014,.004,i?.030:-.030))],[HO+.5,HO+1.1,t=>bothSide('m',t,.38,.24)(g)],[F0,F0+.5,()=>top.clone().add(V(i?-.036:.036,.030,-.008))],[F0+.9,F0+1.25,null]); }
  seq(d,'squat','a',[G0,G0+.6,G0+.9,G0+1.5,.7]); seq(d,'lean','a',[G0,G0+.6,G0+.9,G0+1.4,.14],[HO-.4,HO,HO+.3,HO+.7,.12]); seq(d,'lean','m',[HO-.4,HO,HO+.4,HO+.8,.12]);
  seq(d,'jump','a',[HO-.95,HO-.75,HO-.7,HO-.5,.3]); 
  /* 右手（靠盤子那隻）放水果、左手拿蓋子，不會橫過胸前；兩手一左一右按著蓋子、扶著壺 */
  hm[0].push([LID+.8,LID+1.3,t=>top.clone().add(V(.034,.016,-.018)).add(jit(t))]);
  hm[1].push([LID,LID+.45,()=>LREST.clone().add(V(.0,.034,-.016))],[LID+.6,LID+1.15,t=>top.clone().add(V(-.034,.016,-.018)).add(jit(t))]);
  for(const i of [0,1]) hm[i].push([REND+.1,REND+.5,null],[GRAB,GRAB+.4,t=>jp(jug(t),i?-.046:.042,i?.032:.022,-.024)]);
  for(const i of [0,1]) hm[i].push([DOWN+.95,DOWN+1.3,null]);
  seq(d,'lean','m',[F0,F0+.4,DOWN+.8,DOWN+1.2,.15],[GIVE-.1,GIVE+.3,GIVE+.6,GIVE+1.0,.16]); both(k=>seq(d,'lean',k,[CLINK-.1,CLINK+.4,CLINK+.7,CLINK+1.1,.14])); seq(d,'lean','a',[P2-.6,P2,DOWN,DOWN+.5,.12]);
  /* Avery：打果汁時開心小跳，倒的時候扶著杯子 */
  d.hands.a[1].push([P2-.6,P2-.1,()=>CUP.a.clone().add(V(.030,.030,-.012))]);
  for(const q of [0,1,2]) seq(d,'jump','a',[RUN+1.5+q*.8,RUN+1.7+q*.8,RUN+1.75+q*.8,RUN+1.95+q*.8,.28]);
  /* 杯子：拿起來 → 碰杯 → 吸管對到嘴 → 放回檯面 */
  const sip=t=>IN(DRINK,DRINK+.8,DRINK+2.9,DRINK+3.5,t), yaw=(k,t)=>HH.h.pos(k,t).yaw;
  const lipCup=(k,t)=>{ const q=globalThis.__xshow().PP[k], l=HH.h.S.worldToLocal(q.out.sipPoint()), y=yaw(k,t), z=TIP[2]+.001; return l.sub(V(sin(y)*z,TIP[1],cos(y)*z)); };
  const cupAt=(k,t)=>{ const rest=CUP[k].clone(), hold=HH.h.front(k,0,k==='m'?.345:.355,.215,t), mid=V(k==='m'?1.470:1.530,.405,1.755);
    return rest.lerp(hold,E(GIVE+.3,GIVE+1.1,t)).lerp(mid,IN(CLINK,CLINK+.4,CLINK+.7,CLINK+1.1,t)).lerp(t>DRINK-.1&&t<DRINK+3.6?lipCup(k,t):hold,sip(t)).lerp(CUP[k],E(DONE-.7,DONE-.1,t)); };
  for(const k of ['m','a']) for(const i of [0,1]) d.hands[k][i].push([k==='m'?GIVE-.15:GIVE,GIVE+.3,t=>{ const y=yaw(k,t), g=i?-.031:.031; return cupAt(k,t).add(V(cos(y)*g,.030,-sin(y)*g)); }],[DONE,DONE+.4,null]);
  const see=()=>V(J.x+.04,COUNTER+.17,J.z+.45);   // 看過去一點，頭才不會低下來壓到手
  seq(d,'look','m',[T1+.9,'mate'],[IDEA,()=>V(1.2,.55,1.9)],[NOD-.3,'mate'],[UP,null],[m1,'cam'],[m1+1.5,'mate'],[m1+2.9,'cam'],[HO-1.1,'mate'],[HO+.6,see]);
  seq(d,'look','a',[T1+.9,'mate'],[G0-.1,()=>V(DEST[0],.14,DEST[1])],[G0+1.1,null],[a0-.2,'mate'],[HO+.9,see]);
  both(k=>{ seq(d,'nod',k,[NOD+(k==='a'?.3:0),NOD+.2+(k==='a'?.3:0),NOD+.25+(k==='a'?.3:0),NOD+.5+(k==='a'?.3:0),.14]); seq(d,'lean',k,[RUN+.05,RUN+.2,RUN+.6,RUN+1.1,-.10]);
    seq(d,'look',k,[F0,see],[RUN+1.0,'mate'],[RUN+2.2,see],[P1,()=>V(CUP.a.x-.05,COUNTER+.12,2.10)],[DOWN+.3,'mate'],[DRINK+.3,'cam'],[DRINK+3.3,'mate'],[JOY+.6,'cam']); seq(d,'nod',k,[DRINK+.4,DRINK+.8,DRINK+2.7,DRINK+3.0,.10],[DRINK+3.5,DRINK+3.7,DRINK+3.75,DRINK+4.0,.12]);
    /* 家長 01-02 00:22：以自然為主，不要眼睛一下張開一下閉起來。榨果汁前張眼，按住時大笑再微笑（00:40：用力的臉改成微笑），榨完舉雙手張嘴笑（01:09：不要嘟嘴），之後倒果汁、干杯、喝完全部彎彎微笑 */
    seq(d,'face',k,[grab,'focus'],[go+1,'normal'],...(k==='m'
      ?[[IDEA-.3,'oh'],[IDEA+1.0,'smile'],[UP,'normal'],[HO-.5,'smile'],[RUN+1.1,'laugh'],[RUN+2.5,'smile']]
      :[[NOD,'smile'],[UP,'normal'],[HO-1.0,'smile'],[HO+.6,'normal'],[RUN+1.1,'laugh']]),
      [REND,'laugh'],[REND+1.45,'smile'],[DRINK+.35,'sipSmile'],[DRINK+2.95,'smile'],[JOY,'laugh'],[JOY+2.5,'smile']);
    seq(d,'fx',k,...(k==='m'?[[IDEA,'idea',[0,1]]]:[[HO-1.0,'star']]),[RUN+.05,'startle',[]],[RUN+1.4,'laugh'],[REND+.15,'exclaim',[0,1]],[CLINK+.5,'star'],[DRINK+2.9,'yummy'],[JOY,'joystar',[0,1]]); });
  const ba=d.go('a',JOY+2.8,[A,[1.55,1.15],[1.0,1.08],[.45,1.45],[ENTRY.a[0],ENTRY.a[1]]],0,.34), bm=d.go('m',JOY+2.3,[M2,[1.28,1.16],[.95,1.08],[.22,1.55],[ENTRY.m[0],ENTRY.m[1]]],0,.34);
  d.seconds=max(ba,bm)+.4; d.hold=1e9;
  Object.assign(d,{
    build(S,H){ const fixed=H.lot?.getObjectByName('果汁機'); if(fixed) fixed.visible=false;
      const b=basket(kind); b.position.set(B[0],0,B[1]); b.userData.fill(1); S.add(b);
      const K=makeBlender(JUICE[kind]); S.add(K.base,K.jug,K.lid); for(const o of [K.base,K.jug,K.lid]) o.scale.setScalar(BL); K.base.position.copy(J);
      const cups=['m','a'].map((k,i)=>{ const c=makeGlass(JUICE[kind],i?'#f27fa5':'#4f9ad6'); S.add(c); return c; });
      const one=fruit(kind,.030); one.visible=false; S.add(one);
      const F=[0].map(()=>{ const f=fruit(kind,.030); S.add(f); return f; })   /* 01-01 22:51 家長：只放一顆 */, stream=new THREE.Mesh(new THREE.CylinderGeometry(.0052,.0045,1,10),mat(JUICE[kind],{roughness:.2})); S.add(stream);
      return {b,K,cups,one,F,stream}; },
    props(t,H,K_,P){ note(H); const c=C.at(t), K=P.K; P.b.position.set(c.x,lift(t),c.z); P.b.rotation.y=-c.a; P.b.userData.fill(1-.1*E(T1+1.5,T1+2,t));
      const q=jug(t), jt=jit(t); K.base.position.copy(J).add(jt); K.jug.position.copy(q.p).add(jt); K.jug.rotation.z=-q.a;
      /* Avery 拿的那一顆：籃子 → 她手上 → 市長手上 → 直接丟進果汁機 */
      P.one.visible=t>G0+.72&&t<DROP; if(P.one.visible) P.one.position.copy(t<HO+.1?H.palms('a').lerp(H.palms('m'),E(HO-.1,HO+.1,t)):H.palms('m')).add(V(0,.012,0));
      /* 蓋子 */
      const w=E(LID+.6,LID+1.15,t); if(t<LID+1.16){ K.lid.position.copy(LREST).lerp(top,w).add(V(0,.05*sin(PI*w),0)); K.lid.rotation.z=0; } else { K.lid.position.copy(jp(q,0,JH)).add(jt); K.lid.rotation.z=-q.a; }
      /* 水果：碗裡 → 手上 → 掉進壺 → 轉啊轉變小 */
      P.F.forEach((f,n)=>{ const a=n*2.1, sh=shake(t)*(t-RUN), sp=a+18*max(0,t-RUN)*shake(t), r=.007, z=max(.001,1-E(RUN+.6,RUN+2.4,t)), inJug=V(J.x+r*cos(sp),COUNTER+BH+.036+.012*shake(t)*sin(t*9+n*2),J.z+r*sin(sp));
        f.visible=t>=DROP&&t<RUN+2.4; f.scale.setScalar(t<RUN?1:z);
        { const u=max(0,min(1,(t-DROP)/.24)); f.position.lerpVectors(top.clone().add(V(0,.042,-.008)),inJug,u*u); } });
      const poured=.42*(E(P1+.45,P1+1.25,t)+E(P2+.45,P2+1.25,t)); K.level(.92*E(RUN+.4,RUN+2.6,t)*1-poured); K.blade.rotation.y=t*40*shake(t);
      K.lamps.forEach((m,i)=>{ m.emissiveIntensity=i===1?.9*shake(t):.0; });
      P.cups.forEach((g,i)=>{ const k=i?'a':'m', S0=i?P2:P1; g.position.copy(cupAt(k,t)); g.rotation.y=yaw(k,t)*E(GIVE,GIVE+.6,t); g.userData.level(.9*E(S0+.5,S0+1.3,t)*(1-.85*E(DRINK+.9,DRINK+2.8,t))); });
      const S0=t<P2?P1:P2, on=t>S0+.42&&t<S0+1.28; P.stream.visible=on; if(on){ const a=jp(q,SPOUT[0]*BL,SPOUT[1]*BL), cup=CUP[t<P2?'m':'a'], y=cup.y+.008+.04*E(S0+.5,S0+1.3,t); stick(P.stream,V(a.x,y,a.z),a); }
      t<go?shot(H,[B[0],.3,B[1]],14,22,1.6,1.4):t<T1?shot(H,[c.x,.3,c.z],10,30,2.0,1.6):t<UP+.6?shot(H,[.72,.34,1.62],-30,20,1.25,1.15):t<max(m1,a0)-1.0?shot(H,[1.02,.38,1.55],-16,22,1.55,1.30):t<JOY+2.3?shot(H,[1.37,.475,1.72],-2,9,.94,.86):shot(H,[.7,.3,1.9],0,28,2.6,2.0); },
    end(H){ const fixed=H.lot?.getObjectByName('果汁機'); if(fixed) fixed.visible=true; camOff(); } });
  return d; }

export const ORCHARD={xOrchard:entry,xOrchard_orange:orange,xOrchard_apple:apple,xOrchard_pear:pear,xOrchardBarn:barn,xOrchardJuice:juice};
