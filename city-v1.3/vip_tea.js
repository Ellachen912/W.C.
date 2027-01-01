/* 01-02 茶園整趟（家長同意的分鏡，接遊玩系統）：入口等 → 點整片梯田 → 走過去採茶（vip_teapick.js）→ 等 → 點曬茶架
   → Lv1 曬茶：撒茶、撥開曬太陽、聞茶香、裝茶罐、超開心 → 走回入口
   → Lv2 做茶：同上，曬完市長丟進烘茶機，烘好飛回竹盤再聞香、裝罐 → 等 → 點茶桌 → 喝茶 → 走回入口。
   舞台＝茶園座標（不轉向）。高度：每一段 build 時把舞台 y 放到 REF，人用 absY＋floor() 走石階、平台。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { makeHint, hintAt } from './vip_cart.js?v=tea0102c';
import { actSwap, where } from './vip_xmas_acts.js?v=tea0102c';
const {E,IN,PP}=SHOPKIT, {sin,cos,PI,max,min,hypot,atan2}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), KS=['m','a'];
const C5=cos(.5), S5=sin(.5), ENTRY={m:[-.27,2.44],a:[.08,2.44]};
/* 梯田：中心、排數、排距、採哪一排、進去和出來的路（座標＝s2_farm2.js tea()） */
const F={1:{TG:[-1.4,-.75],n:4,D:.5775,i:2,hw:1.36,x1:[1.60,1.28],rect:[-1.40,1.40,-1.76,2.03],
    in:[[-.02,2.25],[.20,1.90],[.25,1.35],[.27,.95],[.34,.10],[.30,-.70],[.10,-1.32],[-.45,-1.38]],
    up:[[-.45,-1.38],[.10,-1.32],[.30,-.70],[.34,.10],[.42,.42],[.62,.45],[1.05,.42],[1.25,-.10]],
    home:[[1.14,-.10],[1.03,.43],[.62,.45],[.30,.48],[.26,.95],[.25,1.35],[.20,1.90]]},
  2:{TG:[-1.45,-.35],n:7,D:.55,i:5,hw:1.5,x1:[1.45,1.15],rect:[-1.56,1.56,-1.76,2.13],
    in:[[-.02,2.25],[.20,1.90],[.33,1.35],[.40,1.10],[.65,.80],[.65,.42],[.26,.42]],
    up:[[.26,.42],[.52,.22],[.72,-.05],[.74,-.72],[.86,-.93],[1.10,-.925],[1.45,-.87],[1.70,-.79]],
    home:[[1.72,-.78],[1.45,-.87],[1.10,-.925],[.84,-.93],[.73,-.70],[.72,-.05],[.58,.20],[.55,.62],[.48,.98],[.34,1.35],[.20,1.90]]}};
const of=info=>info?.lv>=2?2:1;
export const teaStage=lv=>{ const f=F[lv], x=.2, z=-1.45+f.i*f.D+.2; return [f.TG[0]+x*C5+z*S5,f.TG[1]-x*S5+z*C5,.5+PI]; };
/* 腳下多高（茶園座標）：泥地 .10、草地 .20、石階、平台 .39、採茶那一排 .31 */
function floor(lv,x,z){ const f=F[lv], dx=x-f.TG[0], dz=z-f.TG[1], lx=dx*C5-dz*S5, lz=dx*S5+dz*C5, c=-1.45+f.i*f.D;
  const row=.21*(1-E(f.x1[1],f.x1[0],lx))*IN(c-.40,c-.25,c+.28,c+.45,lz), pl=E(-2.3,-2.2,z)*(1-E(.84,.92,z));
  const hop=lv>1&&z<-.3?.05*IN(.76,.86,.90,1.0,x):0, grass=.10*E(.52,.64,x), st=(.075*(E(.20,.30,x)+E(.42,.50,x)+E(.62,.70,x)))*IN(.04,.14,.76,.86,z);
  return .10+max(row,grass,st,.29*E(.86,.97,x)*pl)+hop; }

/* ---------- 共用 ---------- */
let H0=null, cam=null, mode=null;
const note=H=>{ H0=H; };
const setY=(H,y)=>{ H0=H; if(H.lot){ H.S.position.y=H.lot.localToWorld(V(0,y,0)).y; H.S.updateMatrixWorld(true); } };
export const rowY=.31; export { setY };
export function shot(H,at,yawDeg,el,w,h){ const S=H.S, c=globalThis.__actClose??={k:0,at:V()}, A=S.localToWorld(V(...at)), f=S.localToWorld(V(0,0,1)).sub(S.localToWorld(V()));
  const to={at:A,yaw:atan2(f.x,f.z)+yawDeg*PI/180,el:el*PI/180,w,h}, now=performance.now(); if(!cam||now-cam.t>4000) cam={...to,at:to.at.clone(),t:now,k:0};
  const u=1-Math.exp(-(now-cam.t)/450); cam.t=now; cam.at.lerp(to.at,u); cam.yaw+=atan2(sin(to.yaw-cam.yaw),cos(to.yaw-cam.yaw))*u; for(const n of ['el','w','h']) cam[n]+=(to[n]-cam[n])*u; cam.k=min(1,cam.k+u);
  c.cine=1; c.front=1; c.k=cam.k; c.at=cam.at.clone(); c.yaw=cam.yaw; c.el=cam.el; c.w=cam.w; c.h=cam.h; }
const camOff=()=>{ cam=null; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } };
/* 點光框裡的東西（index.html、review.js 叫） */
export function teaTap(ray){ if(!mode) return false; const r=ray.clone().applyMatrix4(mode.lot.matrixWorld.clone().multiply(mode.M).invert()); if(!r.intersectsBox(mode.box)) return false; const go=mode.go; mode=null; go(); return true; }
globalThis.__tea=()=>mode;   // 檢查用
/* 光框：at＝中心 [x,z]、rot、rect、y 高度（數字或 f(z)）、top 點得到多高 */
function spot(H,o){ const M=new THREE.Matrix4().makeRotationY(o.rot||0).setPosition(o.at[0],0,o.at[1]), y=typeof o.y==='function'?o.y:()=>o.y, h=makeHint({rect:o.rect,rad:o.rad||.10,wide:o.wide||.12,map:(x,z)=>V(x,y(z),z).applyMatrix4(M).toArray()});
  h.g.traverse(q=>q.userData.noRay=true); H.lot.add(h.g); const [a,b,c,d]=o.rect; return {h,M,box:new THREE.Box3(V(a,0,c),V(b,o.top,d)),lot:H.lot,go:o.go}; }
function runSpot(H,p){ const on=H.holding&&!H.next, s=H.hT||0; hintAt(p.h,on?E(.2,1.2,s):0,s,0); if(on) mode=p; else if(mode===p) mode=null; }
const from=()=>{ const s=globalThis.__actFrom; return s?{m:[...s.m],a:[...s.a]}:{m:[...ENTRY.m,0],a:[...ENTRY.a,0]}; };
const len=L=>{ const c=new THREE.CatmullRomCurve3(L.map(([x,z])=>V(x,0,z)),false,'centripetal'); return c.getLength(); };
function blank(lv,at,ref){ const two=()=>({m:[],a:[]}), runs=two(), d={move:{m:[at.m],a:[at.a]},look:two(),face:{m:[[0,'smile']],a:[[0,'smile']]},fx:two(),hands:{m:[[],[]],a:[[],[]]},nod:two(),lean:two(),squat:two(),jump:two(),twist:two(),tilt:two(),
    ref,livePos:true,absY:true,jupKeep:true,squatStyle:'B',cam:1.3,mateCam:1.3,camF:1.7,leanMax:.46,hold:1e9};
  d.hop=(k,t)=>{ const q=where(d.move[k],t); return floor(lv,q.x,q.z)-ref; };
  d.go=(k,t0,pts,yaw,v=.46)=>{ const t1=t0+len(pts)/v+.3; d.move[k].push({t0,t1,curve:pts,yaw,steady:true}); runs[k].push([t0,t1]); return t1; };
  d.run=(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.3,b-.45,b-.05,t); return 0; };
  /* 市長胸前的小木星整趟收起來，不擋手 */
  d.jup=t=>0; d.actor=(k,t,A)=>{ const J=A.out.jupiter; if(k==='m'&&J){ const z=d.jup(t); J.jup.scale.setScalar(max(.001,z)); J.orbit.root.visible=z>.5; } };
  return d; }
const both=f=>KS.forEach(f), seq=(d,p,k,...r)=>d[p][k].push(...r);
/* 待機：身體輕輕搖，輪流看對方和鏡頭 */
function idle(d,t0){ d.sway=(k,t)=>t>t0?[E(t0,t0+.5,t),(H0?.holdT||0)+t-t0]:null; d.stance=(k,t)=>E(t0-.5,t0+.3,t);
  both(k=>seq(d,'look',k,[t0,()=>{ const H=H0; if(!H) return V(0,.3,3); const u=((H.holdT||0)+(k==='m'?0:2.6))%7.8; return u<2.6?H.front(k==='m'?'a':'m',0,.61,.05):H.front(k,0,.64,1.5); }])); }
const nods=(d,k,t)=>seq(d,'nod',k,[t,t+.22,t+.26,t+.55,.13]);
/* 走回入口 */
function home(d,lv,t0,first){ const ends=KS.map(k=>{ const p=d.move[k].at(-1), at=p.curve?p.curve.at(-1):p.length>4?[p[2],p[3]]:p; return d.go(k,t0+(k===first?0:.95),[[at[0],at[1]],...F[lv].home,ENTRY[k]],0); }); both(k=>seq(d,'look',k,[t0,null])); const T=max(...ends); d.jup=t=>E(T-.2,T+.3,t); d.seconds=T+.5; return T; }

/* ---------- 1 入口：點整片梯田 ---------- */
function entry(info){ const lv=of(info), f=F[lv], d=blank(lv,from(),.10); d.label='入口'; d.hop=()=>0; d.hold=.6; d.seconds=1.6; d.jup=t=>1-E(0,.5,t); idle(d,0);
  const y=z=>.13+max(0,min(f.n+.3,f.n-(z+1.45)/f.D))*.1;
  return Object.assign(d,{ build:(S,H)=>(note(H),{p:spot(H,{at:f.TG,rot:.5,rect:f.rect,rad:.13,wide:.17,y,top:.95,go:()=>actSwap('xTeaGo',[0,0,0],.4)})}),
    props(t,H,K,P){ note(H); runSpot(H,P.p); shot(H,[-.55,.1,1.05],6,38,4.7,5.0); }, end(H){ mode=null; H.props?.p?.h.g.removeFromParent(); camOff(); } }); }
/* ---------- 2 走到茶樹旁 ---------- */
function walkIn(info){ const lv=of(info), d=blank(lv,from(),.10), s=from(), [sx,sz,r]=teaStage(lv), c=cos(r), n=sin(r), at=x=>[sx+x*c,sz-x*n]; d.label='走去採茶';
  both(k=>{ nods(d,k,.1); seq(d,'look',k,[0,'mate'],[.8,null]); });
  const a=d.go('a',.8,[s.a.slice(0,2),...F[lv].in,at(.225)],PI/2+r), m=d.go('m',1.75,[s.m.slice(0,2),...F[lv].in,at(-.225)],PI/2+r), T=max(a,m)+.05; d.seconds=T+1;
  return Object.assign(d,{ build(S,H){ setY(H,.10); return {}; }, props(t,H){ note(H); follow(H,lv,t); if(t>=T&&!H.next) actSwap('xPickTea',teaStage(lv),0); }, end(){} }); }
const follow=(H,lv,t,w=2.5)=>{ const p=H.pos('m',t), q=H.pos('a',t); shot(H,[(p.x+q.x)/2,.45-(H.def.ref-.10),(p.z+q.z)/2],6,32,w,w*.85); };
/* ---------- 3 等：點曬茶架／茶桌 ---------- */
function wait(info){ const lv=of(info), cup=globalThis.__teaNext==='drink', s=from(), d=blank(lv,s,.10); d.label='待機'; d.hold=1.3; d.seconds=2.3; both(k=>d.move[k].push([.05,.9,s[k][0],s[k][1],k==='m'?-.10:.10,1])); idle(d,.5);
  const o=cup?{at:[2.10,.25],rect:[-.46,.46,-.24,.24],y:.43,top:1.0,rad:.07,go:()=>actSwap('xTeaDrink',[0,0,0],.4)}:{at:[1.45,-1.45],rot:.2,rect:[-.46,.46,-.36,.36],y:.43,top:1.65,go:()=>actSwap('xTeaDry',[0,0,0],.4)};
  return Object.assign(d,{ build(S,H){ setY(H,.10); return {p:spot(H,o)}; }, props(t,H,K,P){ note(H); runSpot(H,P.p); cup?shot(H,[2.08,.55,-.15],8,30,1.9,1.6):shot(H,lv>1?[.45,.35,.0]:[.12,.35,-.85],lv>1?-10:6,lv>1?38:33,lv>1?3.9:4.1,3.4); }, end(H){ mode=null; H.props?.p?.h.g.removeFromParent(); } }); }
export const teaWait=what=>{ globalThis.__teaNext=what; actSwap('xTeaWait',[0,0,0],0); };

/* ---------- 道具 ---------- */
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
const put=(p,g,m,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(g,m); o.position.set(x,y,z); o.castShadow=true; p.add(o); return o; };
const ring=(p,r,w,m,y)=>{ const o=put(p,new THREE.TorusGeometry(r,w,6,30),m,0,y); o.rotation.x=PI/2; return o; };
const rnd=i=>{ const x=sin(i*127.1+311.7)*43758.5453; return x-Math.floor(x); };
const TR=.215, TY=.135;   // 竹盤半徑、盤面高度（在下巴以下）
const leafGeo=()=>{ const g=new THREE.SphereGeometry(1,7,5); g.scale(.0075,.0045,.021); return g; };
function tray(){ const g=new THREE.Group(), b=mat('#c99f5c'), w=mat('#dcb983');
  put(g,new THREE.CylinderGeometry(TR,TR*.95,.012,36),w,0,TY-.006); ring(g,TR,.010,b,TY+.008); ring(g,TR*.6,.002,b,TY+.001); ring(g,TR*.3,.002,b,TY+.001);
  for(const a of [.5,2.1,3.7,5.3]){ const o=put(g,new THREE.CylinderGeometry(.010,.012,TY-.01,8),b,cos(a)*.14,(TY-.01)/2,sin(a)*.14); o.rotation.set(sin(a)*-.10,0,cos(a)*.10); } ring(g,.145,.006,b,.045); return g; }
function canister(){ const g=new THREE.Group(), red=mat('#b8483a',{roughness:.5}), gold=mat('#e6bd62',{metalness:.3,roughness:.4}); put(g,new THREE.CylinderGeometry(.036,.036,.072,22),red,0,.036); ring(g,.036,.003,gold,.070); ring(g,.036,.003,gold,.004);
  const l=put(g,new THREE.CylinderGeometry(.0365,.0365,.030,22,1,true,-.75,1.5),mat('#fff3d6'),0,.036); l.scale.set(1.012,1,1.012); const lf=put(g,leafGeo(),mat('#5f9448'),0,.036,.038); lf.rotation.set(PI/2,0,.5); lf.scale.set(1.1,1,.9);
  const lid=new THREE.Group(); put(lid,new THREE.CylinderGeometry(.038,.038,.018,22),red,0,.009); put(lid,new THREE.SphereGeometry(.009,10,8),gold,0,.023); return {g,lid}; }
/* 小太陽：圓球＋一圈會轉的光芒＋灑下來的光 */
function sun(){ const g=new THREE.Group(), y=new THREE.MeshBasicMaterial({color:'#ffc21f',toneMapped:false}), o=new THREE.MeshBasicMaterial({color:'#ff9416',toneMapped:false}), core=put(g,new THREE.SphereGeometry(.062,24,16),y), rays=new THREE.Group(); g.add(rays);
  const hl=new THREE.MeshBasicMaterial({color:'#ffe79a',transparent:true,opacity:.45,depthWrite:false,toneMapped:false}); const halo=put(g,new THREE.SphereGeometry(.088,24,16),hl); halo.castShadow=core.castShadow=false;
  for(let i=0;i<12;i++){ const a=i*PI/6, r=put(rays,new THREE.ConeGeometry(i%2?.012:.016,i%2?.030:.046,8),o,cos(a)*(i%2?.105:.113),sin(a)*(i%2?.105:.113)); r.rotation.z=a-PI/2; r.castShadow=false; }
  const bm=new THREE.MeshBasicMaterial({color:'#ffe9a0',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}), beam=new THREE.Mesh(new THREE.CylinderGeometry(.05,TR*.98,1,28,1,true),bm); return {g,rays,beam,bm}; }
const pool=(S,n,m,geo=leafGeo())=>[...Array(n)].map(()=>{ const o=new THREE.Mesh(geo,m); o.visible=false; S.add(o); return o; });
const bunch=m=>{ const g=new THREE.Group(), geo=leafGeo(); for(let i=0;i<16;i++){ const a=i*2.4, r=.028*Math.sqrt(i/16), o=new THREE.Mesh(geo,m); o.position.set(cos(a)*r,.008+.016*(1-i/16),sin(a)*r); o.rotation.set(rnd(i)*.8,a,rnd(i+9)*.8); g.add(o); } g.visible=false; return g; };
/* 一片葉子從 a 拋到 b */
const arc=(o,a,b,u,h,i)=>{ o.visible=u>0&&u<1; if(!o.visible) return; o.position.lerpVectors(a,b,u); o.position.y+=h*4*u*(1-u); o.rotation.set(u*6+i,i*2.1,u*5); };
const steam=(S,n)=>[...Array(n)].map(()=>{ const o=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0,depthWrite:false})); o.visible=false; S.add(o); return o; });
const puffs=(L,at,w,t,s=1)=>L.forEach((o,i)=>{ const u=(t*.45+i/L.length)%1; o.visible=w>.02; if(!o.visible) return; o.position.set(at.x+.012*s*sin(u*7+i*2),at.y+.13*s*u,at.z+.008*s*cos(i*3+u*4)); o.scale.setScalar(s*(.007+.014*u)); o.material.opacity=.5*w*sin(PI*u); });

/* 聞茶香：和採茶同一套（捧到鼻子前 → 放下 → 閉眼抬頭、雙手往兩側打開、小花）。down(k,i)＝放回哪裡。回傳結束的時間 */
function smell(d,t0,down){ const NOSE=t0+1.55, BACK=NOSE+1.5, RET=BACK+.9, OPEN=RET+.95, WAKE=OPEN+3.4;
  both(k=>{ for(const i of [0,1]){ const g=i?-1:1; d.hands[k][i].push([t0,t0+.7,()=>down(k,i)],[t0+.85,NOSE,[g*.052,.555,.205]],[BACK,RET-.15,()=>down(k,i)],[RET+.05,OPEN,[g*.285,.375,-.035]],[WAKE,WAKE+.7,null]); }
    seq(d,'lean',k,[t0,t0+.6,t0+.75,t0+1.4,.34],[BACK,BACK+.6,BACK+.75,RET+.3,.30],[RET+.1,OPEN+.2,WAKE-.3,WAKE+.4,-.11]); seq(d,'squat',k,[t0,t0+.6,t0+.75,t0+1.3,.15]);
    seq(d,'look',k,[t0,()=>H0.front(k,0,.30,.35)],[t0+1.0,()=>H0.front(k,0,.50,.45)],[BACK+.1,()=>H0.front(k,0,.30,.35)],[RET+.1,()=>H0.front(k,0,1.7,1.1)],[WAKE-.1,'mate']);
    seq(d,'face',k,[t0,'smile'],[NOSE-.1,'calm'],[BACK,'smile'],[RET+.2,'calm'],[WAKE,'smile']); seq(d,'fx',k,[OPEN+.1,'flower',null,3]); });
  return {t0,NOSE,BACK,RET,OPEN,WAKE,w:t=>E(t0+.7,t0+.95,t)*(1-E(RET-.3,RET-.1,t))}; }

/* ---------- 4 曬茶（Lv1）／做茶（Lv2） ---------- */
function dry(info){ const lv=of(info), two=lv>1, s=from(), d=blank(lv,s,.39), T=two?[2.10,-.42]:[1.50,-.58], X={m:T[0]+.165,a:T[0]-.165}, Z=T[1]-.27, yaw={m:-.14,a:.14}, sg={m:1,a:-1}; d.label=two?'做茶':'曬茶';
  const end=k=>[X[k],Z], tail=two?[]:[[1.48,-.62]];
  const m1=d.go('m',.2,[s.m.slice(0,2),...F[lv].up,...(two?[]:[[1.50,-.62]]),end('m')],yaw.m), a1=d.go('a',1.25,[s.a.slice(0,2),...F[lv].up,end('a')],yaw.a), A=max(m1,a1)+.1;
  const HOP=A+.9, SC=HOP+1.5, SP=SC+2.0, SE=SP+4.6;
  both(k=>{ seq(d,'look',k,[0,null],[A-.3,'mate'],[SC-.2,()=>V(T[0],TY,T[1])],[SP+1.9,'mate'],[SP+3.1,()=>V(T[0],TY,T[1])]); nods(d,k,A+.15); seq(d,'face',k,[A,'smile'],[SC,'normal'],[SP,'smile'],[SP+1.9,'laugh'],[SP+3.2,'smile']);
    seq(d,'lean',k,[SC-.3,SC+.3,SE-.1,SE+.5,.34]); seq(d,'squat',k,[SC-.3,SC+.3,SE-.1,SE+.5,.16]);
    for(const i of [0,1]){ const g=i?-1:1; d.hands[k][i].push([SC-.6,SC-.1,t=>V(X[k]-sg[k]*.03+g*.040+.008*sin(t*15+i*2),.285,T[1]-.115)],   /* 撒茶：兩手捧著輕輕抖 */
      [SC+1.6,SP+.1,t=>V(X[k]-sg[k]*.055+g*.045+.034*sin((t-SP)*2.9+i*1.6),TY+.045+.010*cos((t-SP)*5.8),T[1]-.095+.032*cos((t-SP)*2.9+i*1.6))]); } });
  const on=(k,i)=>V(X[k]-sg[k]*.045+(i?-.036:.036),TY+.045,T[1]-.115);
  /* Lv2：收茶 → 市長丟進烘茶機 → 看火 → 烘好飛回竹盤 */
  const HOPP=V(2.64,.80,-1.375), FIRE=V(1.995,.10,-.965), R=two?[2.33,-.84]:null; let t0=SE+.3, TOSS=1e9, OUTT=1e9, BACKM=1e9;
  if(two){ const GA=SE; TOSS=GA+3.5; OUTT=TOSS+4.6; BACKM=TOSS+1.0; t0=OUTT+2.7;
    both(k=>{ for(const i of [0,1]) d.hands[k][i].push([GA,GA+.5,()=>on(k,i)]); });
    for(const i of [0,1]){ const g=i?-1:1; d.hands.a[i].push([GA+.8,GA+1.3,()=>V(X.m-.10+g*.03,TY+.10,T[1]-.12)],[GA+1.6,GA+2.1,null]);
      d.hands.m[i].push([GA+1.5,GA+2.0,[g*.050,.400,.215]],[TOSS-.55,TOSS-.20,[g*.055,.330,.20]],[TOSS-.10,TOSS+.15,[g*.085,.62,.20]],[TOSS+.5,TOSS+1.0,null]); }
    d.move.m.push([GA+2.0,GA+2.9,...R,2.45,1],[BACKM,BACKM+.9,X.m,Z,-.95,1]); d.move.a.push([GA+2.2,GA+3.0,X.a,Z,1.05,1],[TOSS+1.0,TOSS+1.8,X.a,Z,.95,1]); both(k=>d.move[k].push([t0-.9,t0-.2,X[k],Z,yaw[k],1]));
    seq(d,'jump','m',[TOSS-.25,TOSS,TOSS+.05,TOSS+.35,1.1]); seq(d,'squat','m',[TOSS-.7,TOSS-.3,TOSS-.25,TOSS-.05,.35]);
    both(k=>{ seq(d,'look',k,[GA+2.0,k==='m'?()=>HOPP:'mate'],[TOSS,()=>HOPP],[TOSS+1.4,()=>FIRE],[TOSS+3.0,'mate'],[OUTT,()=>V(2.3,.75,-.9)],[OUTT+1.3,()=>V(T[0],TY,T[1])]);
      seq(d,'face',k,[GA,'focus'],[TOSS-.5,k==='m'?'squeeze':'normal'],[TOSS+.1,'oh'],[TOSS+1.3,'smile'],[OUTT,'oh'],[OUTT+1.4,'laugh']); seq(d,'jump',k,[OUTT+1.5,OUTT+1.7,OUTT+1.75,OUTT+2.0,.4]); });
    seq(d,'fx','a',[TOSS+2.2,'ask',[0,1]]); both(k=>seq(d,'fx',k,[OUTT+.1,'exclaim',[0,1]])); d.sway=(k,t)=>t>TOSS+1.9&&t<OUTT?[IN(TOSS+1.9,TOSS+2.3,OUTT-.5,OUTT-.1,t),t-TOSS-1.9]:null; }
  const N=smell(d,t0,on), CAN=N.WAKE+.9, P1=CAN+1.5, P2=P1+2.3, LID=P2+1.9, STAR=LID+1.1, HOP2=STAR+2.9, JOY=HOP2+1.2;
  /* 裝茶罐：Avery 拿著，市長捧茶葉倒兩次 */
  const REST=V(T[0],.105,Z), MID=V(T[0]-.055,.205,T[1]-.150), chest=(k,t,y=.42)=>H0.front(k,0,y,.27,t).add(V(0,-.036,0));
  const canAt=t=>REST.clone().lerp(MID,E(CAN+.5,CAN+1.2,t)).lerp(chest('a',t),E(LID+.2,LID+.9,t));
  for(const i of [0,1]){ const g=i?-1:1; d.hands.a[i].push([CAN,CAN+.45,t=>{ const y=where(d.move.a,t).yaw; return canAt(t).add(V(cos(y)*g*.040,.034,-sin(y)*g*.040)); }],[HOP2+.45,HOP2+.9,null]);
    for(const p of [P1,P2]) d.hands.m[i].push([p-.6,p-.05,()=>V(T[0]+.10+g*.034,TY+.045,T[1]-.105)],[p+.15,p+.75,()=>MID.clone().add(V(.018+(i?0:.020),.118,i?.030:-.024))],[p+1.25,p+1.6,()=>V(T[0]+.15+g*.04,.24,T[1]-.13)]);
    d.hands.m[i].push([LID,LID+.5,null]); }
  d.move.a.push([CAN+.3,CAN+.9,X.a,Z,.42,1],[LID,LID+.7,X.a,Z,.10,1]); d.move.m.push([CAN+.3,CAN+.9,X.m,Z,-.30,1],[LID,LID+.7,X.m,Z,-.14,1]);
  both(k=>{ seq(d,'look',k,[CAN,()=>k==='a'?canAt(H0.t):V(T[0],TY,T[1])],[P1+.2,()=>canAt(H0.t)],[LID,'mate'],[LID+.9,k==='a'?'cam':()=>canAt(H0.t)],[STAR+.9,'cam'],[HOP2-.5,'mate'],[JOY+.9,'cam']);
    seq(d,'face',k,[CAN,'smile'],[P1,'focus'],[P2,'smile'],[LID+.8,'laugh'],[HOP2-.6,'smile'],[JOY,'laugh'],[JOY+2.6,'smile']); seq(d,'fx',k,[STAR,'star'],[JOY,'joystar',[0,1]]); });
  seq(d,'lean','m',[P1-.6,P1,P1+.2,P1+.7,.34],[P2-.6,P2,P2+.2,P2+.7,.34],[P1+.3,P1+.8,P1+1.2,P1+1.6,.20],[P2+.3,P2+.8,P2+1.2,P2+1.6,.20]); seq(d,'lean','a',[CAN+.5,CAN+1.1,LID,LID+.5,.18]);
  d.hops=[HOP,HOP2]; const DONE=JOY+3.1; if(!two) home(d,lv,DONE,'a'); else d.seconds=DONE+1;
  return Object.assign(d,{
    build(S,H){ setY(H,.39); const P={}, g=P.g=new THREE.Group(); S.add(g); P.tray=tray(); P.tray.position.set(T[0],0,T[1]); g.add(P.tray); const box=put(g,new THREE.BoxGeometry(.09,.10,.09),mat('#a8743f'),T[0],.05,Z); box.userData.box=1;
      P.can=canister(); g.add(P.can.g,P.can.lid); P.sun=sun(); S.add(P.sun.g,P.sun.beam); P.col=mat('#7fb84c',{flatShading:true}); P.fly=mat('#7fb84c',{flatShading:true}); P.L=[...Array(90)].map((_,i)=>{ const o=new THREE.Mesh(leafGeo(),P.col), r=TR*.86*Math.sqrt((i+.5)/90), a=i*2.39996; o.position.set(T[0]+cos(a)*r,TY+.005+.004*rnd(i),T[1]+sin(a)*r); o.rotation.set((rnd(i+3)-.5)*.5,rnd(i)*6.3,(rnd(i+5)-.5)*.5); o.userData.p=o.position.clone(); g.add(o); return o; });
      P.B={m:bunch(P.col),a:bunch(P.col)}; S.add(P.B.m,P.B.a); P.bits=pool(S,26,P.fly); P.st=steam(S,7); P.fire=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshBasicMaterial({color:'#ff9a3a',transparent:true,opacity:0,depthWrite:false})); P.fire.scale.set(.19,.11,.05); P.fire.position.copy(FIRE); P.fire.visible=false; S.add(P.fire);
      P.c=[new THREE.Color('#7fb84c'),new THREE.Color('#6f8f3c'),new THREE.Color('#6b5a2c')]; return P; },
    props(t,H,K,P){ note(H); const sh=E(HOP+.40,HOP+.72,t)*(1-E(HOP2+.40,HOP2+.72,t)); P.g.visible=sh>.01; P.g.scale.setScalar(1); for(const o of [P.tray,P.can.g,P.can.lid]) o.scale.setScalar(max(.001,sh)); P.g.children.find(o=>o.userData.box).scale.setScalar(max(.001,sh));
      P.col.color.copy(P.c[0]).lerp(P.c[1],E(SP,SE,t)).lerp(P.c[2],two?E(TOSS+.6,TOSS+1,t):0); P.fly.color.copy(P.col.color);
      /* 盤子裡的葉子：撒下來才有，撥開散平；Lv2 收走再飛回來；裝罐時越來越少 */
      const have=E(SC+.2,SC+1.7,t), take=two?E(SE+.3,SE+1.9,t)*(1-E(OUTT+.9,OUTT+2.0,t)):0, left=1-.45*E(P1-.1,P1+.1,t)-.45*E(P2-.1,P2+.1,t), flat=E(SP,SE-.6,t), n=P.L.length;
      P.L.forEach((o,i)=>{ const r=rnd(i+40); o.visible=sh>.3&&r<have*left*(1-take)+.001&&have>.01; if(!o.visible) return; const q=o.userData.p; o.position.set(T[0]+(q.x-T[0])*(.55+.45*flat),q.y+.022*(1-flat)*rnd(i+2)+(flat>0&&flat<1?.006*max(0,sin(t*6+i)):0),T[1]+(q.z-T[1])*(.55+.45*flat)); });
      /* 手上捧的一把 */
      for(const k of KS){ const pour=k==='m'?[P1,P2].reduce((a,p)=>max(a,E(p-.15,p,t)*(1-E(p+.85,p+1.25,t))),0):0, toss=k==='m'&&two?E(SE+.3,SE+.6,t)*(1-E(TOSS,TOSS+.05,t)):0, sc=E(HOP+.5,HOP+.8,t)*(1-E(SC+.5,SC+1.6,t)), w=max(sc,N.w(t),pour,toss*1.25); const b=P.B[k]; b.visible=w>.02; if(b.visible){ b.position.copy(H.palms(k)).add(V(0,.006,0)); b.scale.setScalar(w*(k==='m'?1.15:1)); } }
      /* 飛的葉子：撒茶、倒進茶罐、丟進烘茶機、烘好飛回來 */
      P.bits.forEach((o,i)=>{ o.visible=false; const k=i%2?'a':'m';
        if(t<SP+.4){ const u=(t-SC-.1-(i%13)*.11)/.42; arc(o,V(X[k]-sg[k]*.03+.05*(rnd(i)-.5),.275,T[1]-.11),V(T[0]+(rnd(i+1)-.5)*.24,TY+.01,T[1]+(rnd(i+2)-.5)*.24),u,.02,i); }
        else if(two&&t>TOSS&&t<TOSS+1.3) arc(o,V(R[0]+.07,.37,R[1]-.07),HOPP.clone().add(V((rnd(i)-.5)*.10,0,(rnd(i+1)-.5)*.10)),(t-TOSS-rnd(i+4)*.22)/.75,.22,i);
        else if(two&&t>OUTT&&t<OUTT+2.4) arc(o,V(2.45,.16,-1.0),V(T[0]+(rnd(i)-.5)*.26,TY+.01,T[1]+(rnd(i+2)-.5)*.26),(t-OUTT-(i%13)*.10)/.85,.62,i);
        else for(const p of [P1,P2]) if(t>p+.7&&t<p+1.5&&i<16) arc(o,MID.clone().add(V(.02+.02*rnd(i),.118,.01*(rnd(i+1)-.5))),MID.clone().add(V(.01*(rnd(i+3)-.5),.060,0)),(t-p-.72-rnd(i)*.35)/.28,.01,i); });
      /* 茶罐和蓋子：蓋子打開時放在小木箱上 */
      const c=canAt(t); P.can.g.position.copy(c); const open=E(CAN+.25,CAN+.55,t)*(1-E(LID,LID+.35,t)); P.can.lid.position.copy(c).add(V(0,.072,0)).lerp(V(T[0],.105,Z),open); P.can.lid.position.y+=.05*sin(PI*open);
      /* 太陽：撥茶葉時出來 */
      const w=IN(SC+.6,SC+1.5,SE-.2,SE+.5,t), at=V(T[0],.70+.012*sin(t*2),T[1]-.34); P.sun.g.visible=P.sun.beam.visible=w>.01; P.sun.g.position.copy(at).add(V(0,.10*(1-w),0)); P.sun.g.scale.setScalar(max(.001,w*(1.40+.05*sin(t*3)))); P.sun.rays.rotation.z=t*.5;
      const lo=V(T[0],TY+.01,T[1]), dv=at.clone().sub(lo); P.sun.beam.position.copy(lo).addScaledVector(dv,.5); P.sun.beam.scale.set(1,dv.length(),1); P.sun.beam.quaternion.setFromUnitVectors(V(0,1,0),dv.normalize()); P.sun.bm.opacity=w*(.22+.05*sin(t*2.4));
      /* 烘茶機的火、冒煙 */
      const f=two?IN(TOSS+.9,TOSS+1.4,OUTT+.2,OUTT+.9,t):0; P.fire.visible=f>.01; P.fire.material.opacity=f*(.42+.14*sin(t*13)+.08*sin(t*29)); puffs(P.st,f>.01?HOPP:c.clone().add(V(0,.08,0)),f,t,2.6);
      if(t<A-1.4) follow(H,lv,t,2.3); else if(!two&&t>DONE+.8) follow(H,lv,t,2.6); else if(two&&t>SE+1.8&&t<OUTT+1.0) shot(H,[2.25,.36,-.95],34,20,1.5,1.35); else if(t>SC&&t<SE) shot(H,[T[0],.43,T[1]-.15],two?14:4,20,1.25,1.15); else shot(H,[T[0],.33,T[1]-.15],two?12:4,20,1.15,1.0);
      if(two&&t>=DONE&&!H.next) teaWait('drink'); },
    end(){ if(!two) camOff(); } }); }

/* ---------- 5 喝茶（Lv2）：站在矮茶桌後面，面向鏡頭 ---------- */
function pot(c,big){ const g=new THREE.Group(), m=mat(c,{roughness:.45}), b=put(g,new THREE.SphereGeometry(.044,22,16),m,0,.036); b.scale.set(1,.84,1); const s=put(g,new THREE.CylinderGeometry(.006,.011,.046,10),m,-.054,.046); s.rotation.z=.95; const h=put(g,new THREE.TorusGeometry(.023,.0055,8,18),m,.050,.040); h.scale.y=1.1;
  const lid=new THREE.Group(); const l=put(lid,new THREE.SphereGeometry(.024,16,8,0,PI*2,0,PI/2),m); l.scale.y=.45; put(lid,new THREE.SphereGeometry(.007,10,8),m,0,.014); if(big){ const H=put(g,new THREE.TorusGeometry(.040,.005,8,22,PI),mat('#6b4a2e'),0,.066); H.scale.y=.9; } return {g,lid}; }
function cupOf(c){ const g=new THREE.Group(); put(g,new THREE.LatheGeometry([[.002,0],[.014,0],[.016,.004],[.022,.016],[.024,.034],[.0215,.034],[.019,.016],[.002,.006]].map(a=>new THREE.Vector2(...a)),26),mat(c,{roughness:.4,side:THREE.DoubleSide})); const tea=put(g,new THREE.CircleGeometry(.0205,22),mat('#b9782f',{roughness:.2}),0,.026); tea.rotation.x=-PI/2; return {g,tea}; }
function drink(info){ const lv=of(info), s=from(), d=blank(lv,s,.39); d.label='喝茶'; const Z=-.10, TT=.17, M={m:[2.285,Z],a:[1.905,Z]}, yaw={m:-.10,a:.10}, both2=f=>both(f);
  const A=max(...KS.map(k=>{ const t1=(k==='m'?.3:.5)+hypot(s[k][0]-M[k][0],s[k][1]-M[k][1])/.20+.5; d.move[k].push([k==='m'?.3:.5,t1,...M[k],yaw[k]]); return t1; }))+.1;
  const HOP=A+.7, LF=HOP+1.6, W=LF+4.0, LIDT=W+2.8, P1=LIDT+1.6, P2=P1+2.4, DN=P2+1.9, TAKE=DN+1.2, BL=TAKE+1.3, SIP=BL+2.7, SET=SIP+4.3, HOP2=SET+1.1, JOY=HOP2+1.2, DONE=JOY+3.1;
  const O=.07, POT=V(2.105,TT,O), KET=V(2.43,TT,O+.02), CANS=V(1.775,TT,O+.01), CUP={m:V(2.285,TT,O+.01),a:V(1.975,TT,O+.02)}, LREST=V(2.105,TT,O+.115);
  /* 倒的時候整個往 -x 斜：壺嘴口對準杯子 */
  const spout=a=>V(-.072*cos(a)-.060*sin(a),-.072*sin(a)+.060*cos(a),0);
  const pour=(t,p)=>IN(p,p+.45,p+1.25,p+1.65,t);
  const pose=(t,rest,list,up,down)=>{ const a=.80*list.reduce((q,[p])=>q+pour(t,p),0); let to=list[0][1]; for(let i=1;i<list.length;i++) to=to.clone().lerp(list[i][1],E(list[i-1][0]+1.55,list[i][0]-.05,t)); const sp=spout(a), w=IN(up,list[0][0]-.05,down-.9,down,t); return {p:rest.clone().lerp(V(to.x-sp.x+.004,to.y-sp.y,to.z),w),a}; };
  const kp=t=>pose(t,KET,[[W,POT.clone().add(V(0,.115,0))]],W-.9,W+2.6), pp=t=>pose(t,POT,[[P1,CUP.m.clone().add(V(0,.070,0))],[P2,CUP.a.clone().add(V(0,.070,0))]],P1-.9,DN+.8);
  const grip=(q,i)=>{ const x=i?-.040:.048, y=i?.030:.042, c=cos(q.a), n=sin(q.a); return V(q.p.x+x*c-y*n,q.p.y+x*n+y*c,q.p.z-.022); };
  d.move.m.push([P1+1.5,P2-.1,2.205,Z,yaw.m,1],[DN+.2,DN+1.0,...M.m,yaw.m,1]);
  for(const i of [0,1]){ d.hands.m[i].push([W-1.4,W-.95,t=>grip(kp(t),i)],[W+2.65,W+3.0,null],[P1-1.35,P1-.95,t=>grip(pp(t),i)],[DN+.85,DN+1.15,null]); }
  /* Avery：右手小茶匙舀兩次，左手扶茶罐 */
  const dip=t=>{ let w=0; for(const p of [LF,LF+1.6]) w=max(w,IN(p+.55,p+1.0,p+1.35,p+1.7,t)); return w; }, spoonAt=t=>{ const w=dip(t); return CANS.clone().add(V(.005,.108-.018*(1-w),-.002)).lerp(POT.clone().add(V(-.030,.108,0)),w).add(V(0,.03*sin(PI*w),0)); };
  d.hands.a[1].push([LF-.5,LF,t=>spoonAt(t).add(V(-.012,.014,-.012))],[LF+3.3,LF+3.7,null]); d.hands.a[0].push([LF-.5,LF,()=>V(1.93,TT+.045,O-.03)],[LF+3.3,LF+3.7,null]);
  const lip=(k,t)=>{ const q=PP()[k], l=H0.S.worldToLocal(q.out.sipPoint()), y=where(d.move[k],t).yaw; return l.add(V(sin(y)*.022,-.036,cos(y)*.022)); };
  const cupAt=(k,t)=>{ const hold=H0.front(k,0,k==='m'?.345:.375,.235,t), b=IN(BL,BL+.5,BL+1.7,BL+2.2,t), sp=IN(SIP,SIP+.8,SIP+2.6,SIP+3.3,t); hold.y+=.022*b; const p=CUP[k].clone().lerp(hold,IN(TAKE+.3,TAKE+1.0,SET-.1,SET+.6,t)); return sp>0?p.lerp(lip(k,t),sp):p; };
  both2(k=>{ for(const i of [0,1]) d.hands[k][i].push([TAKE-.2,TAKE+.25,t=>{ const y=where(d.move[k],t).yaw, g=i?-.030:.030; return cupAt(k,t).add(V(cos(y)*g,.016,-sin(y)*g)); }],[SET+.65,SET+1.0,null]);
    nods(d,k,A); nods(d,k,SIP+3.5); seq(d,'look',k,[0,null],[A-.4,'mate'],[LF-.3,()=>POT.clone().add(V(0,.05,.35))],[LIDT,'mate'],[P1-.5,()=>V(2.13,TT+.05,O+.38)],[DN+.3,'mate'],[TAKE,()=>H0.front(k,0,.36,.6)],[SIP-.2,'cam'],[SIP+3.2,'mate'],[SET,()=>CUP[k].clone().add(V(0,0,.35))],[HOP2-.2,'mate'],[JOY+.9,'cam']);
    seq(d,'lean',k,[BL+.2,BL+.6,BL+1.4,BL+1.9,.10]); seq(d,'face',k,[A,'smile'],[LF,k==='a'?'focus':'smile'],[W,k==='m'?'focus':'smile'],[LIDT,'smile'],[P1,k==='m'?'focus':'smile'],[DN,'smile'],[BL,'blow'],[BL+1.9,'smile'],[SIP+.45,'sipSmile'],[SIP+2.9,'calm'],[SIP+4.0,'smile'],[JOY,'laugh'],[JOY+2.6,'smile']); seq(d,'fx',k,[SIP+3.0,'yummy'],[JOY,'joystar',[0,1]]); });
  seq(d,'lean','a',[LF-.4,LF,LF+3.2,LF+3.6,.16]); seq(d,'lean','m',[W-1.3,W-.8,W+2.5,W+2.9,.15],[P1-1.2,P1-.8,DN+.7,DN+1.1,.15]); seq(d,'nod','a',[P2+1.9,P2+2.1,P2+2.15,P2+2.45,.12]);
  both(k=>seq(d,'lean',k,[TAKE-.3,TAKE+.2,TAKE+.5,TAKE+1.0,.14],[SET-.1,SET+.4,SET+.65,SET+1.0,.14]));
  d.hops=[HOP,HOP2]; home(d,lv,DONE,'a');
  return Object.assign(d,{
    build(S,H){ setY(H,.39); const P={}, g=P.g=new THREE.Group(); S.add(g); P.set=H.lot.getObjectByName('茶具'); P.pot=pot('#8a4630'); P.ket=pot('#5c6a72',true); P.ket.g.scale.setScalar(1.1); P.can=canister(); P.can.lid.visible=false; P.can.g.position.copy(CANS); g.add(P.pot.g,P.pot.lid,P.ket.g,P.can.g); P.ket.lid.position.y=.066; P.ket.g.add(P.ket.lid);
      P.cup={m:cupOf('#5b93c9'),a:cupOf('#ee93ae')}; g.add(P.cup.m.g,P.cup.a.g); P.spoon=new THREE.Group(); const wd=mat('#b98b52'); put(P.spoon,new THREE.CylinderGeometry(.003,.003,.055,8),wd,-.014,.022).rotation.z=.55; const bl=put(P.spoon,new THREE.SphereGeometry(.010,12,8),wd); bl.scale.y=.5; P.tl=mat('#6b5a2c'); P.sl=put(P.spoon,new THREE.SphereGeometry(.008,8,6),P.tl,0,.005); P.sl.scale.y=.6; g.add(P.spoon);
      P.bits=pool(S,8,P.tl); P.water=put(S,new THREE.CylinderGeometry(.0034,.0028,1,8),mat('#bfe3f2',{transparent:true,opacity:.85,roughness:.2})); P.stream=put(S,new THREE.CylinderGeometry(.0034,.0028,1,8),mat('#b9782f',{roughness:.2})); P.sm=steam(S,6); P.sa=steam(S,6); return P; },
    props(t,H,K,P){ note(H); const on=t>HOP+.55&&t<HOP2+.55, sz=max(.001,E(HOP+.40,HOP+.72,t)*(1-E(HOP2+.40,HOP2+.72,t))); if(P.set) P.set.visible=!on; P.g.visible=on; for(const o of [P.pot.g,P.pot.lid,P.can.g,P.cup.m.g,P.cup.a.g]) o.scale.setScalar(sz); P.ket.g.scale.setScalar(1.1*sz);
      const q=pp(t), kq=kp(t); P.pot.g.position.copy(q.p); P.pot.g.rotation.z=q.a; P.ket.g.position.copy(kq.p); P.ket.g.rotation.z=kq.a;
      const open=E(LF-.4,LF+.1,t)*(1-E(LIDT,LIDT+.5,t)); P.pot.lid.position.copy(q.p).add(V(-.070*sin(q.a),.070*cos(q.a),0)).lerp(LREST,open); P.pot.lid.position.y+=.05*sin(PI*open); P.pot.lid.rotation.z=q.a;
      P.spoon.visible=t>LF-.1&&t<LF+3.35; P.spoon.position.copy(spoonAt(t)); P.sl.visible=[LF,LF+1.6].some(p=>t>p+.35&&t<p+1.12); P.bits.forEach((o,i)=>{ o.visible=false; for(const p of [LF,LF+1.6]){ const u=(t-p-1.05-rnd(i)*.15)/.25; if(u>0&&u<1) arc(o,POT.clone().add(V(-.02,.105,0)),POT.clone().add(V(.01*(rnd(i)-.5),.06,0)),u,0,i); } });
      const flow=(o,qq,p,dest)=>{ const s0=t>p+.40&&t<p+1.27; o.visible=s0; if(!s0) return; const a=qq.p.clone().add(spout(qq.a)), L=max(.004,a.y-dest); o.position.set(a.x-.003,dest+L/2,a.z); o.scale.set(1,L,1); };
      flow(P.water,kq,W,TT+.06); t<P2-.2?flow(P.stream,q,P1,TT+.02):flow(P.stream,q,P2,TT+.02);
      both(k=>{ const c=P.cup[k], p0=k==='m'?P1:P2, lvv=E(p0+.45,p0+1.25,t)*(1-.75*E(SIP+.9,SIP+2.6,t)); c.g.position.copy(cupAt(k,t)); const sp=IN(SIP+.5,SIP+1.0,SIP+2.4,SIP+2.9,t); c.g.rotation.set(-.35*sp,where(d.move[k],t).yaw,0,'YXZ'); c.tea.visible=lvv>.02; c.tea.position.y=.008+.020*lvv; c.tea.scale.setScalar(.72+.28*lvv);
        puffs(k==='m'?P.sm:P.sa,c.g.position.clone().add(V(0,.036,0)),E(p0+1,p0+1.6,t)*(1-E(SIP-.3,SIP,t))*(1+.5*IN(BL,BL+.4,BL+1.6,BL+2,t)),t); });
      if(t>DONE+.8) follow(H,lv,t,2.6); else shot(H,[2.10,.29,.0],-6,17,1.15,1.0); },
    end(H){ const P=H.props; if(P?.set) P.set.visible=true; camOff(); } }); }
entry.soft=true;
export const TEA={xTea:entry,xTeaGo:walkIn,xTeaWait:wait,xTeaDry:dry,xTeaDrink:drink};
