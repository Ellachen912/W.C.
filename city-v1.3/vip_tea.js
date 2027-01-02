/* 茶園整趟（接遊玩系統；01-02 16:45 家長第三輪）：入口等 → 點整片梯田 → 採茶（vip_teapick.js，腰間竹簍留著）→ 點曬茶架
   → 曬茶：竹簍倒在竹篩上、撥開曬太陽、捧著茶葉聞香往後享受、篩茶、倒進竹籃 → Lv1：提去倒進右邊兩個大竹簍，走回入口
   → Lv2：點烘茶機 烘茶（斜槽倒進去、轉把手、小門滑進竹籃）→ 點揉茶台 撚茶（推揉茶把、裝茶罐，Avery 捧著）→ 點茶桌 喝茶（茶罐遞給市長，市長泡茶）→ 走回入口。
   舞台＝茶園座標（不轉向）。高度：每一段 build 時把舞台 y 放到 ref，人走路的高度直接量地面（scan），不會陷進石板。 */
import * as THREE from 'three';
import { firstDown } from './down_ray.js?v=1';
import { REST, TEA_TABLE, STOOL, KET_Y, MAT, POT_S, KSP, put, ring, mkPot, mkKettle, cupOf, canister, cakes, JAR_H } from './tea_set.js?v=tea0102m';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { makeHint, hintAt } from './vip_cart.js?v=tea0102m';
import { actSwap, where } from './vip_xmas_acts.js?v=tea0102m';
const {E,IN,PP}=SHOPKIT, {sin,cos,PI,max,min,hypot,atan2,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), KS=['m','a'];
const C5=cos(.5), S5=sin(.5), ENTRY={m:[-.27,2.44],a:[.08,2.44]};
/* 梯田：中心、排數、排距、採哪一排、進去和出來的路（座標＝s2_farm2.js tea()） */
const UP=[[.42,.43],[.62,.45],[1.05,.45],[1.56,.40],[1.60,-.25]], HOME=[[1.60,-.25],[1.56,.40],[1.05,.45],[.62,.45],[.30,.50],[.24,.95],[.25,1.35],[.20,1.90]];
const F={1:{TG:[-1.4,-.75],n:4,D:.5775,i:2,rect:[-1.40,1.40,-1.76,2.03],poly:[[.47,2.03],[-1.36,2.03],[-1.40,-1.76],[1.40,-1.76],[1.40,1.06],[.95,1.06],[.95,1.56],[.47,1.56]],
    in:[[-.02,2.25],[.20,1.90],[.25,1.35],[.24,.95],[.30,.45],[.34,.0],[.30,-.70],[.10,-1.32],[-.45,-1.38]],up:[[-.45,-1.38],[.10,-1.32],[.30,-.70],[.34,.0],...UP]},
  2:{TG:[-1.45,-.35],n:7,D:.55,i:5,rect:[-1.56,1.56,-1.76,2.13],poly:[[.55,2.13],[-1.56,2.13],[-1.56,-1.76],[1.56,-1.76],[1.56,1.02],[1.05,1.02],[1.05,1.57],[.55,1.57]],
    in:[[-.02,2.25],[.20,1.90],[.25,1.35],[.24,.95],[.30,.62],[.27,.42]],up:[[.27,.42],...UP]}};
const of=info=>info?.lv>=2?2:1;
export const teaStage=lv=>{ const f=F[lv], x=.2, z=-1.45+f.i*f.D+.2; return [f.TG[0]+x*C5+z*S5,f.TG[1]-x*S5+z*C5,.5+PI]; };
/* 腳下多高（茶園座標）：直接往下量地面；走路前先量好整段，前後一點點取最高再抹順 → 踩在石板、石階上不會陷下去 */
const ray=new THREE.Raycaster(); ray.near=0; ray.far=3; let list=null, listLot=null, listT=0;
function groundAt(lot,x,z){ const now=performance.now(); if(listLot!==lot||now-listT>4000){ list=[]; listLot=lot; lot.updateMatrixWorld(true); const walk=o=>{ if(!o.visible||o.userData.noRay||o.userData.person||o.userData.moving) return; if(o.isMesh&&!o.material?.transparent) list.push(o); o.children.forEach(walk); }; walk(lot); } listT=now;
  const a=lot.localToWorld(V(x,.64,z)), b=lot.localToWorld(V(x,0,z)); ray.set(a,b.sub(a).normalize()); const h=firstDown(ray,list); return h?lot.worldToLocal(h.point.clone()).y:.10; }
function scan(H,d,k){ const N=20, n=Math.ceil((d.seconds||1)*N)+1, y=[]; let px=9,pz=9,py=.10; for(let i=0;i<n;i++){ const q=where(d.move[k],i/N); if(hypot(q.x-px,q.z-pz)>.004){ px=q.x; pz=q.z; py=max(...[[0,0],[.035,0],[-.035,0],[0,.035],[0,-.035]].map(([a,b])=>groundAt(H.lot,px+a,pz+b))); } y.push(py); }
  const g=(L,i)=>L[max(0,min(n-1,i))], hi=y.map((_,i)=>max(g(y,i-2),g(y,i-1),y[i],g(y,i+1),g(y,i+2))); return hi.map((_,i)=>{ let a=0; for(let j=-3;j<=3;j++) a+=g(hi,i+j); return a/7; }); }

/* ---------- 共用 ---------- */
let H0=null, cam=null; const modes=[];
const note=H=>{ H0=H; for(const k of KS) if(PP()[k]) PP()[k].out.obj.userData.actExit=[...(H.t<(H.def.homeT??1e9)&&H.def.ref===.39?HOME:[]),[-.45,2.70],[-.90,2.95]]; };
const setY=(H,y)=>{ H0=H; if(H.lot){ H.S.position.y=H.lot.localToWorld(V(0,y,0)).y; H.S.updateMatrixWorld(true); } };
export const rowY=.32; export { setY };
export function shot(H,at,yawDeg,el,w,h){ const S=H.S, c=globalThis.__actClose??={k:0,at:V()}, A=S.localToWorld(V(...at)), f=S.localToWorld(V(0,0,1)).sub(S.localToWorld(V()));
  const to={at:A,yaw:atan2(f.x,f.z)+yawDeg*PI/180,el:el*PI/180,w,h}, now=performance.now(); if(!cam||now-cam.t>4000) cam={...to,at:to.at.clone(),t:now,k:0};
  const u=1-Math.exp(-(now-cam.t)/450); cam.t=now; cam.at.lerp(to.at,u); cam.yaw+=atan2(sin(to.yaw-cam.yaw),cos(to.yaw-cam.yaw))*u; for(const n of ['el','w','h']) cam[n]+=(to[n]-cam[n])*u; cam.k=min(1,cam.k+u);
  c.cine=1; c.front=1; c.k=cam.k; c.at=cam.at.clone(); c.yaw=cam.yaw; c.el=cam.el; c.w=cam.w; c.h=cam.h; }
const camOff=()=>{ cam=null; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } };
globalThis.__teaSwap=a=>actSwap(a,[0,0,0],0); globalThis.__tea=(i=0)=>modes[Math.min(i,modes.length-1)];   // 檢查用
/* 點光框裡的東西（index.html、review.js 叫） */
export function teaTap(ray){ let hit=null, D=1e9; for(const q of modes){ const r=ray.clone().applyMatrix4(q.lot.matrixWorld.clone().multiply(q.M).invert()), p=r.intersectBox(q.box,V()); if(p){ const k=p.distanceTo(r.origin); if(k<D){ D=k; hit=q; } } } if(!hit) return false; modes.length=0; hit.go(); return true; }
/* 光框：at＝中心 [x,z]、rot、rect、y 高度（數字或 f(z)）、top 點得到多高 */
function spot(H,o){ const M=new THREE.Matrix4().makeRotationY(o.rot||0).setPosition(o.at[0],0,o.at[1]), y=typeof o.y==='function'?o.y:()=>o.y, h=makeHint({rect:o.rect,poly:o.poly,rad:o.rad||.10,wide:o.wide||.12,map:(x,z)=>V(x,y(z),z).applyMatrix4(M).toArray()});
  const h2=o.strong?makeHint({rect:o.rect,poly:o.poly,rad:o.rad||.10,wide:(o.wide||.12)*1.25,map:(x,z)=>V(x,y(z)+.004,z).applyMatrix4(M).toArray()}):null; if(h2) h.g.add(h2.g); h.g.traverse(q=>q.userData.noRay=true); H.lot.add(h.g); const [a,b,c,d]=o.rect; return {h,h2,M,box:new THREE.Box3(V(a,0,c),V(b,o.top,d)),lot:H.lot,go:o.go}; }
function runSpot(H,p){ const on=H.holding&&!H.next, s=H.hT||0; hintAt(p.h,on?E(.2,1.2,s):0,s,0); if(p.h2) hintAt(p.h2,on?E(.2,1.2,s):0,s,0); const i=modes.indexOf(p); if(on&&i<0) modes.push(p); else if(!on&&i>=0) modes.splice(i,1); }
const from=()=>{ const s=globalThis.__actFrom; return s?{m:[...s.m],a:[...s.a]}:{m:[...ENTRY.m,0],a:[...ENTRY.a,0]}; };
const len=L=>{ const c=new THREE.CatmullRomCurve3(L.map(([x,z])=>V(x,0,z)),false,'centripetal'); return c.getLength(); };
function blank(lv,at,ref){ const two=()=>({m:[],a:[]}), runs=two(), d={move:{m:[at.m],a:[at.a]},look:two(),face:{m:[[0,'smile']],a:[[0,'smile']]},fx:two(),hands:{m:[[],[]],a:[[],[]]},nod:two(),lean:two(),squat:two(),jump:two(),twist:two(),tilt:two(),
    ref,livePos:true,absY:true,jupKeep:true,squatStyle:'B',cam:1.3,mateCam:1.3,camF:1.7,leanMax:.46,hold:1e9};
  const G={}; d.ground=(k,t)=>{ if(!H0?.lot||H0.def!==d) return 0; const L=G[k]??=scan(H0,d,k), u=max(0,min(L.length-1.001,t*20)), i=Math.floor(u); return L[i]+(L[i+1]-L[i])*(u-i)-ref; }; d.hop=d.ground;
  d.go=(k,t0,pts,yaw,v=.46)=>{ const t1=t0+len(pts)/v+.3; d.move[k].push({t0,t1,curve:pts,yaw,steady:true}); runs[k].push([t0,t1]); return t1; };
  d.run=(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.3,b-.45,b-.05,t); return 0; };
  /* 市長胸前的小木星整趟收起來，不擋手 */
  /* 腰間竹簍：waist(t) 為真就戴著（採完茶到倒進竹篩） */
  d.jup=t=>0; d.waist=()=>false; d.actor=(k,t,A)=>{ const J=A.out.jupiter, O=A.teaOutfit; if(O){ d.waist(t)?O.waist():O.show(false); if(d.waist(t)) d.basket?.(k,t,O); } if(k==='m'&&J){ const z=d.jup(t); J.jup.scale.setScalar(max(.001,z)); J.orbit.root.visible=z>.5; } }; d.actorEnd=(k,A)=>A.teaOutfit?.show(false);
  return d; }
const both=f=>KS.forEach(f), seq=(d,p,k,...r)=>d[p][k].push(...r);
/* 待機：身體輕輕搖，輪流看對方和鏡頭 */
function idle(d,t0){ d.sway=(k,t)=>t>t0?[E(t0,t0+.5,t),(H0?.holdT||0)+t-t0]:null; d.stance=(k,t)=>E(t0-.5,t0+.3,t);
  both(k=>seq(d,'look',k,[t0,()=>{ const H=H0; if(!H) return V(0,.3,3); const u=((H.holdT||0)+(k==='m'?0:2.6))%7.8; return u<2.6?H.front(k==='m'?'a':'m',0,.61,.05):H.front(k,0,.64,1.5); }])); }
const nods=(d,k,t)=>seq(d,'nod',k,[t,t+.22,t+.26,t+.55,.13]);
/* 走回入口 */
function home(d,lv,t0,first){ const ends=KS.map(k=>{ const p=d.move[k].at(-1), at=p.curve?p.curve.at(-1):p.length>4?[p[2],p[3]]:p; return d.go(k,t0+(k===first?0:1.30),[[at[0],at[1]],...(at[0]>1.9?[[1.85,-.40]]:[]),...HOME,...(k==='m'?[[-.02,2.07],[-.22,2.22]]:[]),ENTRY[k]],0); }); both(k=>seq(d,'look',k,[t0,null])); const T=max(...ends); d.homeT=T; d.jup=t=>E(T-.2,T+.3,t); d.seconds=T+.5; return T; }

/* ---------- 1 入口：點整片梯田 ---------- */
function entry(info){ const lv=of(info), f=F[lv], d=blank(lv,from(),.10); d.label='入口'; d.endless=true; d.hop=()=>0; d.hold=.6; d.seconds=1.6; d.jup=t=>1-E(0,.5,t); idle(d,0);
  const y=z=>.13+max(0,min(f.n+.3,f.n-(z+1.45)/f.D))*.1;
  return Object.assign(d,{ build:(S,H)=>(note(H),{p:spot(H,{at:f.TG,rot:.5,rect:f.rect,poly:f.poly,rad:.13,wide:.17,y,top:.95,go:()=>actSwap('xTeaGo',[0,0,0],.4)}),q:spot(H,{at:TEA_TABLE,rect:[-.48,.48,-.38,.15],y:.43,top:1.0,rad:.09,wide:.17,strong:1,go:()=>actSwap('xTeaQuick',[0,0,0],.4)})}),   /* 01-02 18:57 家長：和菜園一樣，入口就能選：梯田＝採茶整趟、茶桌＝直接喝茶 */
    props(t,H,K,P){ note(H); runSpot(H,P.p); runSpot(H,P.q); shot(H,[-.05,.1,.75],4,40,5.7,5.0); }, end(H){ jarBack(H); modes.length=0; H.props?.q?.h.g.removeFromParent(); H.props?.p?.h.g.removeFromParent(); camOff(); } }); }
/* ---------- 2 走到茶樹旁 ---------- */
function walkIn(info){ const lv=of(info), d=blank(lv,from(),.10), s=from(), [sx,sz,r]=teaStage(lv), c=cos(r), n=sin(r), at=x=>[sx+x*c,sz-x*n]; d.label='走去採茶';
  both(k=>{ nods(d,k,.1); seq(d,'look',k,[0,'mate'],[.8,null]); });
  const a=d.go('a',.8,[s.a.slice(0,2),...F[lv].in,at(.225)],PI/2+r), m=d.go('m',1.75,[s.m.slice(0,2),...F[lv].in,at(-.225)],PI/2+r), T=max(a,m)+.05; d.seconds=T+1;
  return Object.assign(d,{ build(S,H){ setY(H,.10); return {}; }, props(t,H){ note(H); follow(H,lv,t); if(t>=T&&!H.next) actSwap('xPickTea',teaStage(lv),0); }, end(){} }); }
const follow=(H,lv,t,w=2.5)=>{ const p=H.pos('m',t), q=H.pos('a',t); shot(H,[(p.x+q.x)/2,.45-(H.def.ref-.10),(p.z+q.z)/2],6,32,w,w*.85); };
/* ---------- 3 等：下一個要點的地方 ---------- */
const DRY=lv=>lv>1?[1.27,-.50]:[1.45,-.62], BK=lv=>[DRY(lv)[0]+.335,DRY(lv)[1]-.03], RO=[2.00,-1.05], RL=[1.24,-.02], TB=TEA_TABLE;
const NEXT={ dry:lv=>({spot:lv>1?{at:[1.30,-1.56],rot:PI/2,rect:[-.46,.46,-.36,.36],top:1.65}:{at:[1.45,-1.50],rect:[-.46,.46,-.36,.36],top:1.65},act:'xTeaDry',cam:lv>1?[[.55,.35,-.10],-10,38,3.9,3.4]:[[.12,.35,-.85],6,33,4.1,3.4]}),
  roast:()=>({spot:{at:RO,rect:[-.38,.54,-.22,.34],top:1.2,strong:1},act:'xTeaRoast',cam:[[1.85,.20,-.72],8,27,1.80,1.5]}),
  roll:()=>({spot:{at:RL,rect:[-.23,.23,-.20,.20],top:.85,rad:.09,wide:.17,strong:1},act:'xTeaRoll',cam:[[1.62,.10,-.30],0,34,1.75,1.5]}),
  drink:()=>({spot:{at:TB,rect:[-.48,.48,-.24,.15],top:1.0,rad:.07,strong:1},act:'xTeaDrink',cam:[[1.80,.12,-.05],4,32,2.0,1.6]}) };
/* 捧茶罐：罐子跟著兩手中間 */
const noJar=H=>{ const o=H.lot.getObjectByName('茶席茶葉罐'); if(o) o.visible=false; }, jarBack=H=>{ const o=H?.lot?.getObjectByName('茶席茶葉罐'); if(o) o.visible=true; };   /* 拿在手上時，桌上那個先收起來 */
const CANH=i=>[(i?-1:1)*.118,.325,.215], canIn=(H,k)=>{ const y=H.pos(k,H.t).yaw; return H.palms(k).add(V(sin(y)*.008,-.025,cos(y)*.008)); };
/* 提著竹籃：兩手扶籃口兩側，籃子跟著手 */
const HOLD=i=>[(i?-1:1)*.127,.345,.186];   /* 手貼在籃子後側兩邊，籃子中心在手前面 .046，不碰肚子 */
function wait(info){ const lv=of(info), what=globalThis.__teaNext||'dry', N=NEXT[what](lv), s=from(), d=blank(lv,s,.10), carry=what==='roll'; d.label='待機'; d.endless=true; d.hold=1.3; d.seconds=2.3; d.ref=what==='dry'?.10:.39; both(k=>d.move[k].push([.05,.9,s[k][0],s[k][1],k==='m'?-.10:.10,1])); idle(d,.5); d.waist=()=>what==='dry';
  d.hop=(k,t)=>(H0?.lot?d.y0??={m:groundAt(H0.lot,s.m[0],s.m[1]),a:groundAt(H0.lot,s.a[0],s.a[1])}:{m:.1,a:.1})[k]-d.ref;
  const tin=what==='drink'; for(const i of [0,1]){ if(carry) d.hands.m[i].push([-1,-.5,HOLD(i)]); if(tin) d.hands.a[i].push([-1,-.5,CANH(i)]); }
  return Object.assign(d,{ build(S,H){ H0=H; setY(H,d.ref); const P={p:spot(H,{...N.spot,y:.43,go:()=>actSwap(N.act,[0,0,0],.4)})}; if(what==='roast'||carry){ P.b=basketOf(S); P.b.level(1); P.b.tint(carry?2:1); if(!carry) P.b.g.position.set(BK(lv)[0],0,BK(lv)[1]); } if(tin){ P.can=canister(); P.can.lid.position.y=JAR_H; P.can.g.add(P.can.lid); S.add(P.can.g); } return P; },
    props(t,H,K,P){ note(H); runSpot(H,P.p); if(carry) P.b.hold(H,'m',0); if(tin){ noJar(H); P.can.g.position.copy(canIn(H,'a')); P.can.g.rotation.y=H.pos('a',H.t).yaw; } const c=N.cam; shot(H,...c); }, end(H){ jarBack(H); modes.length=0; H.props?.p?.h.g.removeFromParent(); } }); }
export const teaWait=what=>{ globalThis.__teaNext=what; actSwap('xTeaWait',[0,0,0],0); };

/* ---------- 道具 ---------- */
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
const rnd=i=>{ const x=sin(i*127.1+311.7)*43758.5453; return x-Math.floor(x); };
const TR=.215, TY=.135;   // 竹篩半徑、盤面高度
/* 茶葉：尖尖的薄葉片，中間有葉脈、兩邊往上翹、尾巴捲一點（不是圓條） */
let LG=null; function leafGeo(){ if(LG) return LG; const p=[], c=[], ix=[], n=6, L=.046; for(let j=0;j<=n;j++){ const u=j/n, w=.0098*Math.pow(sin(PI*min(1,u*.96+.02)),.75)*(1.12-.35*u), z=(u-.5)*L, y=.010*Math.pow(u-.42,2)*4, x=.0035*sin(u*3.4); for(const a of [-1,0,1]){ p.push(x+a*w,y+(a?.0042*min(1,w/.008):0),z); const b=a?.92+.10*(1-u):1.22; c.push(b,b,b*.92); } if(j<n) for(const a of [0,1]){ const q=j*3+a; ix.push(q,q+3,q+1,q+1,q+3,q+4); } }
  LG=new THREE.BufferGeometry(); LG.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); LG.setAttribute('color',new THREE.Float32BufferAttribute(c,3)); LG.setIndex(ix); LG.computeVertexNormals(); return LG; }
const TINT=['#7db548','#8a9a48','#5b4a2a','#3f3522'].map(c=>new THREE.Color(c));   // 鮮葉、曬過、烘過、撚好
const leafMat=()=>new THREE.MeshStandardMaterial({color:TINT[0],vertexColors:true,roughness:.72,side:THREE.DoubleSide});
const tint=(m,v)=>{ const i=min(2,Math.floor(v)); m.color.copy(TINT[i]).lerp(TINT[i+1],v-i); };
/* 一堆葉子（一次畫完）：set((i)=>[x,y,z,rx,ry,rz,大小,捲多少] 或 null) */
const M4=new THREE.Matrix4(), Q4=new THREE.Quaternion(), E4=new THREE.Euler();
function leaves(p,n,m=leafMat()){ const g=leafGeo().clone(), o=new THREE.InstancedMesh(g,m,n); o.castShadow=true; o.frustumCulled=false; const c=new THREE.Color(); for(let i=0;i<n;i++){ const b=.78+.42*rnd(i+7); o.setColorAt(i,c.setRGB(b*(1+.10*rnd(i+70)),b,b*.95)); } p.add(o);
  return {o,m,n,set(f){ for(let i=0;i<n;i++){ const q=f(i), s=q?q[6]:0, w=q?1-(q[7]||0):1; if(!q||s<=.001) M4.makeScale(0,0,0); else M4.compose(V(q[0],q[1],q[2]),Q4.setFromEuler(E4.set(q[3],q[4],q[5])),V(s*w,s*(1+(1-w)*1.5),s)); o.setMatrixAt(i,M4); } o.instanceMatrix.needsUpdate=true; }}; }
/* 圓盤上鋪一層：第 i 片 */
const disc=(i,n,r,y)=>{ const a=i*2.39996, q=r*Math.sqrt((i+.5)/n); return [cos(a)*q,y+.004+.010*rnd(i),sin(a)*q,(rnd(i+3)-.5)*.9,rnd(i)*6.3,(rnd(i+5)-.5)*.9]; };
let WT=null; const weave=()=>{ if(WT) return WT; const c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d'); g.fillStyle='#b98a4a'; g.fillRect(0,0,256,256); for(let i=0;i<16;i++) for(let j=0;j<16;j++){ const h=(i+j)%2; g.fillStyle=h?'#e6c88c':'#d7b070'; h?g.fillRect(i*16,j*16+2,16,12):g.fillRect(i*16+2,j*16,12,16); } WT=new THREE.CanvasTexture(c); WT.colorSpace=THREE.SRGBColorSpace; WT.wrapS=WT.wrapT=THREE.RepeatWrapping; WT.repeat.set(2,2); return WT; };
function sieve(){ const g=new THREE.Group(), b=mat('#b98848'); put(g,new THREE.CylinderGeometry(TR,TR*.97,.010,40),mat('#ffffff',{map:weave()}),0,-.005); const w=put(g,new THREE.CylinderGeometry(TR+.004,TR,.026,40,1,true),mat('#cfa05a',{side:THREE.DoubleSide}),0,.006); w.castShadow=true; ring(g,TR+.003,.006,b,.020); return g; }
function stand(){ const g=new THREE.Group(), b=mat('#a8783f'); ring(g,.165,.007,b,TY-.018); ring(g,.15,.005,b,.045); for(const a of [.5,2.1,3.7,5.3]){ const o=put(g,new THREE.CylinderGeometry(.009,.011,TY-.018,8),b,cos(a)*.158,(TY-.018)/2,sin(a)*.158); o.castShadow=true; } return g; }
/* 小竹籃：level 裝多滿、tint 茶葉顏色、hold 跟著手 */
function basketOf(S){ const g=new THREE.Group(), w=new THREE.MeshStandardMaterial({map:weave().clone(),roughness:.85,side:THREE.DoubleSide}), b=mat('#a27438'); w.map.repeat.set(3,1); S.add(g); put(g,new THREE.LatheGeometry([[.002,.002],[.046,.002],[.056,.030],[.060,.062],[.061,.082]].map(a=>new THREE.Vector2(...a)),28),w); ring(g,.061,.005,b,.083); ring(g,.047,.004,b,.005); ring(g,.057,.0028,b,.040); const L=leaves(g,46); let lv0=-1;
  return {g,L,level(v){ if(abs(v-lv0)<.004) return; lv0=v; const y=.010+.064*v; L.set(i=>{ if(v<.02) return null; const q=disc(i,46,.030+.024*min(1,v*1.4),y+.010*(1-i/46)); q.push(.95,.25); return q; }); }, tint(v){ tint(L.m,v); },
    hold(H,k,tilt=0){ const y=H.pos(k,H.t).yaw; g.rotation.set(tilt,y,0,'YXZ'); g.position.copy(H.palms(k)).sub(V(0,.060,-.046).applyEuler(g.rotation)); }, mouth(){ return g.localToWorld(V(0,.085,0)); }}; }
/* 小太陽 */
function sun(){ const g=new THREE.Group(), y=new THREE.MeshBasicMaterial({color:'#ffc21f',toneMapped:false}), o=new THREE.MeshBasicMaterial({color:'#ff9416',toneMapped:false}), core=put(g,new THREE.SphereGeometry(.062,24,16),y), rays=new THREE.Group(); g.add(rays);
  const hl=new THREE.MeshBasicMaterial({color:'#ffe79a',transparent:true,opacity:.45,depthWrite:false,toneMapped:false}), halo=put(g,new THREE.SphereGeometry(.088,24,16),hl); halo.castShadow=core.castShadow=false;
  for(let i=0;i<12;i++){ const a=i*PI/6, r=put(rays,new THREE.ConeGeometry(i%2?.012:.016,i%2?.030:.046,8),o,cos(a)*(i%2?.105:.113),sin(a)*(i%2?.105:.113)); r.rotation.z=a-PI/2; r.castShadow=false; }
  const bm=new THREE.MeshBasicMaterial({color:'#ffe9a0',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide}), beam=new THREE.Mesh(new THREE.CylinderGeometry(.05,TR*.98,1,28,1,true),bm); return {g,rays,beam,bm}; }
/* 一片葉子從 a 飛到 b；不在途中回傳 null */
const fly=(a,b,u,h,i,s=1)=>u>0&&u<1?[a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u+h*4*u*(1-u),a.z+(b.z-a.z)*u,u*6+i,i*2.1,u*5,s,.2]:null;
const around=(p,r,i,j=0)=>V(p.x+(rnd(i+j)-.5)*2*r,p.y,p.z+(rnd(i+j+11)-.5)*2*r);
/* 熱氣：軟軟的煙（柔邊貼圖），不是一顆顆小圓球（01-02 19:50 家長） */
let softTex=null; const soft=()=>{ if(softTex) return softTex; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,'rgba(255,255,255,1)'); r.addColorStop(.35,'rgba(255,255,255,.62)'); r.addColorStop(.7,'rgba(255,255,255,.16)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.fillRect(0,0,64,64); return softTex=new THREE.CanvasTexture(c); };
const steam=(S,n)=>[...Array(n*2)].map((_,i)=>{ const o=new THREE.Sprite(new THREE.SpriteMaterial({map:soft(),color:'#ffffff',transparent:true,opacity:0,depthWrite:false,toneMapped:false,rotation:i})); o.visible=false; S.add(o); return o; });
const puffs=(L,at,w,t,s=1)=>L.forEach((o,i)=>{ const u=(t*.38+i/L.length)%1; o.visible=w>.02; if(!o.visible) return; o.position.set(at.x+.013*s*u*sin(u*6-t*1.3)+.003*sin(i*2),at.y+.145*s*u,at.z+.006*s*cos(i*3+u*4)); o.scale.set(s*(.022+.040*u),s*(.032+.056*u),1); o.material.opacity=.42*w*sin(PI*Math.pow(u,.7)); });
/* 煙霧木星（01-02 21:12 家長：完全用煙，像吹煙吹出來的圖案；沒有橘色、沒有清楚的實心形狀）：一張永遠面向鏡頭的煙，兩杯的熱氣捲上來 → 聚成煙圈、橫條紋、橢圓漩渦 → 被吹散 */
function smokePlanet(S,R){ const u={T:{value:0},R:{value:R},F:{value:0},D:{value:0},H:{value:0},W:{value:0},cA:{value:V()},cM:{value:V()}}, m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,toneMapped:false,
  vertexShader:`uniform vec3 cA,cM; uniform float R; varying vec2 p,a,b; void main(){ vec4 o=modelViewMatrix*vec4(0.,0.,0.,1.); a=(modelViewMatrix*vec4(cA,1.)).xy-o.xy; b=(modelViewMatrix*vec4(cM,1.)).xy-o.xy; p=position.xy*R*7.; o.xy+=p; gl_Position=projectionMatrix*o; }`,
  fragmentShader:`uniform float T,R,F,D,H,W; varying vec2 p,a,b;
   float h(vec2 v){ v=fract(v*vec2(123.34,456.21)); v+=dot(v,v+45.32); return fract(v.x*v.y); }
   float n(vec2 v){ vec2 i=floor(v),f=fract(v); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y); }
   float fb(vec2 v){ float s=0.,k=.5; for(int i=0;i<4;i++){ s+=k*n(v); v=v*2.03+vec2(17.1,9.2); k*=.5; } return s; }
   vec2 wp(vec2 v,float t){ return vec2(fb(v+vec2(0.,-t)),fb(v+vec2(5.2,1.3-t)))-.47; }
   float stream(vec2 c){ vec2 e=vec2(0.,-R*.55); float s=(p.y-c.y)/(e.y-c.y); if(s<0.||s>1.25) return 0.; float x=mix(c.x,e.x,smoothstep(.1,1.,s))+sin(s*8.-T*2.4+c.x*40.)*R*.16*s+(fb(vec2(s*4.-T*.9,c.x*30.))-.47)*R*.9*s; float w=R*(.07+.26*s), d=(p.x-x)/w; float v=exp(-d*d)*smoothstep(0.,.06,s)*(1.-smoothstep(H-.18,H+.02,s))*(1.-smoothstep(.85,1.25,s)); return v*(.45+.95*fb(vec2(p.x/R*5.,p.y/R*2.6-T*1.1))); }
   void main(){ vec2 q=p/R; q.y-=D*.55; q/=1.+.55*D; vec2 w=wp(q*1.5,T*.28); q+=w*mix(1.9,.34,F)+wp(q*3.0,T*.55)*(.20+.5*D)+w*D*1.5;
    float r=length(q), c=.985,z=.17; vec2 k=vec2(c*q.x+z*q.y,-z*q.x+c*q.y); float y=k.y+.10*k.x*k.x*sign(k.y)*abs(k.y)*-1., lon=asin(clamp(k.x/sqrt(max(.04,1.-k.y*k.y)),-1.,1.)), ro=T*.30;
    float disk=1.-smoothstep(.70,1.16,r), ring=exp(-pow((r-.90)/.15,2.));
    float st=fb(vec2((lon-ro)*1.6,y*10.)), ba=smoothstep(-.75,.95,sin(y*12.+.9+(st-.47)*4.2));
    vec2 sc=vec2(.30,-.36); vec2 ev=(k-sc)/vec2(.31,.185); float e=length(ev), an=atan(ev.y,ev.x); float eye=exp(-pow((e-.92)/.20,2.))+.75*exp(-pow((e-.30-.05*an),2.)/.03); ba=mix(eye,ba,smoothstep(1.02,1.42,e));
    float pl=disk*(.24+.95*ba*(.45+.95*st))+ring*(-.02+1.05*fb(vec2(atan(k.y,k.x)*2.2-T*.4,r*3.)));
    float cl=exp(-r*r*1.1)*smoothstep(.34,.72,fb(q*2.3+vec2(0.,-T*.5)));
    float halo=exp(-max(r-.90,0.)*2.7)*smoothstep(.38,.74,fb(q*vec2(2.4,1.5)+vec2(T*.12,-T*.34)))*.95;
    float s=mix(cl*.9,pl+halo*step(.9,r),smoothstep(.25,1.,F))*W*(1.-smoothstep(.15,1.,D)*(.55+.45*smoothstep(.62,.30,fb(q*2.6))) -.45*smoothstep(.7,1.,D));
    s+=(stream(a)+stream(b))*1.0*(1.-.85*smoothstep(.55,1.,F))*(1.-smoothstep(0.,.4,D));
    s*=.72+.5*fb(p/R*6.+vec2(0.,-T*.8)); float al=1.-exp(-max(s,0.)*1.9); al*=1.-smoothstep(2.6,3.4,length(p/R)); if(al<.004) discard;
    vec3 col=mix(vec3(.86,.89,.92),vec3(1.),smoothstep(.15,.75,al)); gl_FragColor=vec4(col,al*.95); }`}));
  m.frustumCulled=false; m.renderOrder=6; m.castShadow=false; m.visible=false; S.add(m); m.u=u; return m; }
/* 捧在手心的一把 */
const handful=(S,m)=>{ const L=leaves(S,16,m); return (H,k,w)=>{ if(w<.02){ L.o.visible=false; return; } L.o.visible=true; const p=H.palms(k); L.o.position.copy(p).add(V(0,.008,0)); L.o.rotation.y=H.pos(k,H.t).yaw; L.set(i=>{ const q=disc(i,16,.026,.012*(1-i/16)); q.push(w*.9,.15); return q; }); }; };
/* 彎腰拿起地上的竹籃（B 籃子、yaw 面向籃子、t0 拿到的時間）；站的地方＝籃子往後 .135 */
const byB=(B,yaw,q=.135)=>[B[0]-q*sin(yaw),B[1]-q*cos(yaw)], grab=(d,B,yaw,t0)=>{ for(const i of [0,1]){ const g=i?-1:1; SEG(d,'m',i,[t0-.7,t0-.1,()=>V(B[0]+g*.071*cos(yaw)-.046*sin(yaw),.062,B[1]-g*.071*sin(yaw)-.046*cos(yaw))],[t0+.1,t0+.75,HOLD(i)]); } d.lean.m.push([t0-.7,t0-.1,t0+.1,t0+.6,.36]); d.squat.m.push([t0-.7,t0-.1,t0+.1,t0+.6,.34]); };
const fromFloor=(b,B,u)=>{ if(u<1){ b.g.position.lerp(V(B[0],0,B[1]),1-u); b.g.rotation.y*=u; } };
const SEG=(d,k,i,...r)=>d.hands[k][i].push(...r);

/* ---------- 4 曬茶 ---------- */
function dry(info){ const lv=of(info), two=lv>1, s=from(), d=blank(lv,s,.39), T=DRY(lv), B=BK(lv), X={m:T[0]+.165,a:T[0]-.165}, Z=T[1]-.275, Z0=T[1]-.355, yaw={m:-.14,a:.14}, sg={m:1,a:-1}; d.label='曬茶';   /* 倒竹簍時站後面一點（Z0），竹簍不碰到竹篩；拿掉竹簍那一跳往前跳到篩子旁（Z） */
  const m1=d.go('m',.2,[s.m.slice(0,2),...F[lv].up,[T[0]+.22,T[1]-.02],[X.m,Z0]],yaw.m), a1=d.go('a',1.25,[s.a.slice(0,2),...F[lv].up,[T[0]+.10,T[1]+.02],[X.a,Z0]],yaw.a), A=max(m1,a1)+.1;
  const HOP=A+.6, GR=HOP+1.5, PO=GR+1.2, BKH=PO+1.9, HP2=BKH+.7, SP=HP2+1.5, SE=SP+4.4, t0=SE+.3, NOSE=t0+1.55, OPEN=NOSE+1.5, WAKE=OPEN+3.0, DOWN=WAKE+.8, LV=DOWN+1.1, SH=LV+.7, P2=SH+2.9, LOW=P2+2.3, GR2=LOW+2.0, W1=GR2+.9, G1=[2.43,-.56], BB=[[2.60,-.42],[2.46,-.80]], yB=.60, g0=byB(B,yB);
  /* Lv1：提起竹籃，走到右邊兩個大竹簍，一個倒一半 */
  let Q1=1e9, Q2=1e9; both(k=>d.move[k].push([HP2+.32,HP2+.78,X[k],Z,yaw[k],1]));
  if(!two){ d.move.m.push([LOW+.6,LOW+1.3,...g0,yB,1]); const a=d.go('m',W1,[g0,[2.05,-.58],G1],2.90,.27), b=d.go('a',W1+.6,[[X.a,Z],[1.62,-.93],[1.86,-.74],[2.10,-.60]],1.2,.27); Q1=max(a,b)+.6; Q2=Q1+2.7; d.move.m.push([Q1+1.7,Q2-.45,...G1,.96,1],[Q2+1.7,Q2+2.4,...G1,-.15,1]); d.move.a.push([Q2+1.7,Q2+2.4,2.10,-.60,.15,1]); }
  const STAR=two?LOW+1.0:Q2+2.5, HP3=STAR+2.9, JOY=HP3+1.2, DONE=JOY+3.0;
  const on=(k,i)=>V(X[k]-sg[k]*.045+(i?-.036:.036),TY+.030,T[1]-.115), TP=()=>V(T[0],TY,T[1]);
  /* 竹篩：搖一搖（篩茶）→ 市長往右倒進竹籃 */
  const pour=t=>IN(P2,P2+.7,P2+1.7,P2+2.3,t), up=t=>IN(LV+.1,LV+.65,LOW-.5,LOW,t), shake=t=>IN(SH,SH+.3,P2-.4,P2-.1,t);
  const tray=t=>{ const k=pour(t), u=up(t), w=shake(t), q=(t-SH)*2*PI*1.5; return {x:T[0]+.095*k+.026*w*sin(q),y:TY+.055*u+.030*k+.006*w*abs(sin(q)),z:T[1]+.030*u+.010*w*cos(q),r:-.50*k}; };
  const grip=(t,x)=>{ const q=tray(t), z=-Math.sqrt(TR*TR-x*x); return V(q.x+x*cos(q.r),q.y+.008+x*sin(q.r),q.z+z); };
  both(k=>{ const m=k==='m'; nods(d,k,A); seq(d,'look',k,[0,null],[A-.3,'mate'],[GR-.1,TP],[HP2-.3,'mate'],[SP-.1,TP],[SP+1.9,'mate'],[SP+3.0,TP]);
    seq(d,'face',k,[A,'smile'],[GR,'normal'],[PO,m?'focus':'smile'],[HP2-.2,'laugh'],[SP,'smile'],[SP+1.9,'laugh'],[SP+3.0,'normal']);
    for(const i of [0,1]){ const g=i?-1:1; SEG(d,k,i,[GR,GR+.45,[g*.088,.300,.185]],[GR+.5,PO,[g*.088,.475,.205]],[BKH,BKH+.45,[g*.088,.300,.185]],[BKH+.5,BKH+.9,null],   /* 腰間竹簍：扶著、舉起來往前倒、放回腰間 */
      [SP-.5,SP,t=>V(X[k]-sg[k]*.055+g*.045+.034*sin((t-SP)*2.9+i*1.6),TY+.030+.010*cos((t-SP)*5.8),T[1]-.095+.032*cos((t-SP)*2.9+i*1.6))],
      /* 聞茶香：捧到鼻子前 → 手不打開，捧著往後仰、閉眼享受 → 放回去 */
      [t0,t0+.7,()=>on(k,i)],[t0+.85,NOSE,[g*.050,.545,.205]],[OPEN-.1,OPEN+.8,[g*.048,.430,.195]],[WAKE,DOWN-.1,()=>on(k,i)],[DOWN,DOWN+.5,null],
      [LV-.5,LV,t=>grip(t,m?(i?.045:.125):(i?-.125:-.045))],m?[LOW,LOW+.5,null]:[P2-.4,P2+.1,null]); }
    seq(d,'lean',k,[GR+.5,PO,PO+1.5,BKH,.10],[SP-.3,SP+.3,SE-.1,SE+.4,.34],[t0,t0+.6,t0+.75,t0+1.4,.34],[OPEN-.1,OPEN+1.0,WAKE-.3,WAKE+.3,-.15],[WAKE,WAKE+.5,WAKE+.65,DOWN+.3,.30],[LV-.5,LV,LV+.3,LV+.9,.22],[LOW-.6,LOW-.1,LOW+.05,LOW+.5,.18]);
    seq(d,'squat',k,[SP-.3,SP+.3,SE-.1,SE+.4,.16],[t0,t0+.6,t0+.75,t0+1.3,.15],[WAKE,WAKE+.5,WAKE+.65,DOWN+.3,.13]);
    seq(d,'look',k,[t0,()=>H0.front(k,0,.30,.35)],[t0+1.0,()=>H0.front(k,0,.50,.45)],[OPEN,()=>H0.front(k,0,1.5,1.1)],[WAKE-.1,TP],[DOWN,'mate'],[LV-.1,TP],[SH+1.4,'mate'],[P2-.3,()=>V(B[0],.10,B[1])],[LOW+.1,'mate'],...(two?[]:[[LOW+.7,m?()=>V(B[0],.08,B[1]):'mate'],[W1,null],[Q1-.4,()=>V(BB[1][0],.13,BB[1][1])],[Q2-.7,()=>V(BB[0][0],.13,BB[0][1])],[Q2+1.8,'mate']]),[STAR+.5,'cam'],[HP3-.4,'mate'],[JOY+.9,'cam']);
    seq(d,'face',k,[t0,'smile'],[NOSE-.1,'calm'],[WAKE,'smile'],[LV,'normal'],[SH+1.3,'laugh'],[P2-.3,m?'focus':'oh'],[LOW-.1,'smile'],[STAR,'laugh'],[HP3-.5,'smile'],[JOY,'laugh'],[JOY+2.5,'smile']);
    seq(d,'fx',k,[OPEN+.1,'flower',null,3],[STAR,'star'],[JOY,'joystar',[0,1]]); });
  d.sections=[[0,'走過去'],[GR,'倒茶葉'],[SP,'曬太陽'],[t0,'聞茶香'],[LV-.5,'篩茶'],[P2,'裝竹籃'],[JOY,'超開心']];
  d.T={GR,PO,SP,SE,NOSE,OPEN,SH,P2,GR2,Q1,Q2,STAR,JOY,DONE};
  if(!two){ grab(d,B,yB,GR2); for(const i of [0,1]){ const g=i?-1:1; for(const q of [Q1,Q2]) SEG(d,'m',i,[q-.55,q-.05,[g*.127,.420,.235]],[q+1.35,q+1.8,HOLD(i)]); SEG(d,'m',i,[HP3+.50,HP3+.85,null]); } seq(d,'lean','m',[Q1-.5,Q1,Q1+1.2,Q1+1.7,.16],[Q2-.5,Q2,Q2+1.2,Q2+1.7,.16]); d.sections.splice(6,0,[LOW+.6,'倒進大竹簍']); both(k=>seq(d,'face',k,[Q1-.3,k==='m'?'focus':'smile'],[Q1+1.6,'smile'],[Q2+1.5,'laugh'])); }
  for(const k of KS){ d.face[k].sort((a,b)=>a[0]-b[0]); d.look[k].sort((a,b)=>a[0]-b[0]); }
  d.sway=(k,t)=>t>SH&&t<P2?[.6*shake(t),t-SH]:null; d.hops=[HOP,HP2,HP3];
  d.waist=t=>t<HP2+.62; const lift=t=>IN(GR+.5,PO,BKH,BKH+.45,t), tip=t=>IN(PO-.05,PO+.5,PO+1.5,BKH,t);
  d.basket=(k,t,O)=>{ const w=lift(t); O.basket.position.copy(O.home).lerp(V(0,.415,.195),w); O.basket.rotation.set(1.95*tip(t),0,0); O.fill(1-E(PO+.15,PO+1.4,t)); };
  if(!two) home(d,lv,DONE,'a'); else d.seconds=DONE+1;
  return Object.assign(d,{
    build(S,H){ setY(H,.39); const P={}; P.st=stand(); P.st.position.set(T[0],0,T[1]); P.tr=sieve(); S.add(P.st,P.tr); P.L=leaves(P.tr,110); P.b=basketOf(S); P.b.g.position.set(B[0],0,B[1]); P.b.tint(1); P.sun=sun(); S.add(P.sun.g,P.sun.beam); P.h={m:handful(S,P.L.m),a:handful(S,P.L.m)}; P.fl=leaves(S,40,P.L.m); P.big=[0,1].map(i=>H.lot.getObjectByName('竹簍茶葉'+i)); return P; },
    props(t,H,K,P){ note(H); const sh=max(.001,E(HOP+.40,HOP+.72,t)*(1-E(HP3+.40,HP3+.72,t))), on0=sh>.01; for(const o of [P.st,P.tr]){ o.visible=on0; o.scale.setScalar(sh); } const bs=two?E(HOP+.40,HOP+.72,t):sh; P.b.g.visible=bs>.01; P.b.g.scale.setScalar(max(.001,bs));
      const q=tray(t); P.tr.position.set(q.x,q.y,q.z); P.tr.rotation.z=q.r; const sunny=E(SP,SE,t); tint(P.L.m,sunny);
      const have=E(PO+.45,PO+1.7,t), gone=E(P2+.35,P2+1.7,t), flat=E(SP,SE-.6,t), w=shake(t);
      P.L.set(i=>{ if(rnd(i+40)>=have*(1-gone)+.001||have<.01) return null; const a=disc(i,110,TR*.90,.004), f=.55+.45*flat, jig=flat>0&&flat<1?.006*max(0,sin(t*6+i)):w*.022*max(0,sin((t-SH)*9.4+i*.8)); a[0]=a[0]*f+.07*pour(t); a[1]+=.022*(1-flat)*rnd(i+2)+jig; a[2]*=f; a[4]+=flat*1.5*rnd(i+9)+w*sin(t*5+i)*.3; a.push(1,.42*sunny); return a; });
      for(const k of KS) P.h[k](H,k,E(t0+.7,t0+.95,t)*(1-E(DOWN-.35,DOWN-.1,t)));
      const out=V(q.x+TR*.92*cos(q.r),q.y+TR*.92*sin(q.r)+.012,q.z), into=V(B[0],.075,B[1]);
      P.fl.set(i=>{ const k=i%2?'a':'m'; if(t<BKH+1){ const O=PP()[k]?.teaOutfit; if(!O||t<PO) return null; const a=H.S.worldToLocal(O.basket.localToWorld(V((rnd(i)-.5)*.07,O.H,0))); return fly(a,V(T[0]+sg[k]*.09+(rnd(i+1)-.5)*.16,TY+.01,T[1]+(rnd(i+2)-.5)*.18),(t-PO-.30-(i%20)*.058)/.34,.012,i); }
        return fly(V(out.x,out.y,out.z+(rnd(i)-.5)*.12),around(into,.026,i),(t-P2-.45-(i%40)*.031)/.24,.008,i,.95); });
      if(!two&&t>GR2){ P.b.hold(H,'m',1.45*max(...[Q1,Q2].map(p=>IN(p-.05,p+.40,p+1.0,p+1.45,t)))); fromFloor(P.b,B,E(GR2,GR2+.5,t)); } else if(!two){ P.b.g.position.set(B[0],0,B[1]); P.b.g.rotation.set(0,0,0); }
      if(!two){ P.big.forEach((o,i)=>{ if(!o) return; const q=i?Q1:Q2, v=E(q+.25,q+1.25,t); o.visible=v>.02; o.position.y=-.085*(1-v); }); if(t>Q1-.1&&t<Q2+2){ const mo=H.S.worldToLocal(P.b.mouth()); P.fl.set(i=>{ for(const [q,c] of [[Q1,BB[1]],[Q2,BB[0]]]){ const a=fly(around(mo,.025,i),V(c[0]+(rnd(i+2)-.5)*.11,.12,c[1]+(rnd(i+5)-.5)*.11),(t-q-.15-(i%40)*.022)/.32,.02,i,.95); if(a) return a; } return null; }); } }
      P.b.level(E(P2+.6,P2+1.9,t)*(two?1:1-.5*E(Q1+.15,Q1+1.1,t)-.5*E(Q2+.15,Q2+1.1,t)));
      const wv=IN(SP-.5,SP+.4,SE-.2,SE+.5,t), at=V(T[0],.70+.012*sin(t*2),T[1]-.34); P.sun.g.visible=P.sun.beam.visible=wv>.01; P.sun.g.position.copy(at).add(V(0,.10*(1-wv),0)); P.sun.g.scale.setScalar(max(.001,wv*(1.40+.05*sin(t*3)))); P.sun.rays.rotation.z=t*.5;
      const lo=V(T[0],TY+.01,T[1]), dv=at.clone().sub(lo); P.sun.beam.position.copy(lo).addScaledVector(dv,.5); P.sun.beam.scale.set(1,dv.length(),1); P.sun.beam.quaternion.setFromUnitVectors(V(0,1,0),dv.normalize()); P.sun.bm.opacity=wv*(.22+.05*sin(t*2.4));
      if(t<A-1.4) follow(H,lv,t,2.3); else if(!two&&t>DONE+.8) follow(H,lv,t,2.6); else if(!two&&t>W1+1.2) shot(H,[2.34,.20,-.58],12,37,1.30,1.10); else if(t>SP-.6&&t<SE) shot(H,[T[0],.43,T[1]-.15],4,20,1.25,1.15); else shot(H,[T[0]+.07,.28,T[1]-.15],4,20,1.15,1.0);
      if(two&&t>=DONE&&!H.next) teaWait('roast'); },
    end(){ if(!two) camOff(); } }); }

/* ---------- 5 烘茶（Lv2）：斜槽倒進去 → 空籃交給 Avery 放到出茶口 → 市長轉把手 → Avery 拉小門、茶葉滑進竹籃 → 聞香 ---------- */
function roast(info){ const lv=of(info), s=from(), d=blank(lv,s,.39), B=BK(lv), yB=.60, g0=byB(B,yB), OB=[RO[0]-.215,RO[1]+.355], FIRE=V(RO[0]-.01,.055,RO[1]+.215), W=p=>V(RO[0]+p[0],p[1],RO[1]+p[2]); d.label='烘茶';
  const PM=[RO[0]+.650,RO[1]], HM=[2.175,-.55], HA=[1.835,-.55], MC=[RO[0]+.445,RO[1]+.375], AO=[1.610,-.690], MP=byB(OB,-2.55,.140), END={m:[2.00,-.58],a:[1.63,-.61]};
  const GR=2.2, GO=GR+.9; nods(d,'m',.1); nods(d,'a',.1); d.move.m.push([.5,1.4,...g0,yB]); grab(d,B,yB,GR);
  const m1=d.go('m',GO,[g0,[1.90,-.44],[2.28,-.46],[2.56,-.62],[2.64,-.80],PM],-PI/2,.29), a1=d.go('a',GO+.5,[s.a.slice(0,2),[1.38,-.62],AO],1.35,.27), A=max(m1,a1)+.1;
  const PO=A+.8, M2=PO+2.1, m2=d.go('m',M2,[PM,[2.62,-.82],[2.46,-.60],HM],-PI/2,.27), a2=d.go('a',M2+.6,[AO,[1.68,-.58],HA],PI/2,.25), HX=max(m2,a2)+.8, PL=HX+1.9;
  d.move.a.push([HX+.6,HX+1.3,...HA,-2.70,1]); const a3=d.go('a',PL+.8,[HA,[1.68,-.57],AO],1.20,.25), m3=d.go('m',HX+.7,[HM,[2.32,-.58],MC],-2.36,.25), TN=max(a3,m3)+.6, TE=TN+5.0, OP=TE+.9, m4=d.go('m',TE+.5,[MC,[2.20,-.52],MP],-2.55,.27), FULL=OP+2.6, AW=[1.49,-.55], a4=d.go('a',OP+1.7,[AO,AW],1.15,.25), PK=max(FULL,m4,a4)+.8;   /* 讓位：好好走過去，不可以滑著退（01-02 21:18 家長） */
  const m5=d.go('m',PK+.9,[MP,END.m],-.18,.25), a5=d.go('a',PK+.8,[AW,END.a],.18,.25), SM=max(m5,a5)+.2, WAKE=SM+3.4, STAR=WAKE+.6, DONE=STAR+2.5;
  const mid=V((HM[0]+HA[0])/2,.125,HM[1]+.01), ang=t=>{ const u=max(0,min(TE,t)-TN), a=min(u,.8); return -(a*a/1.6+(u-a))*3.6; }, crank=(t,i)=>{ const a=ang(t); return V(RO[0]+.310+.052*cos(a),.215+.052*sin(a)+(i?.004:0),RO[1]+.222+(i?.060:.034)); }, lever=t=>V(RO[0]-.267,.240+.050*gate(t),RO[1]+.250), gate=t=>E(OP,OP+.5,t);
  for(const i of [0,1]){ const g=i?-1:1; SEG(d,'m',i,[PO-.7,PO-.10,[g*.127,.595,.215]],[PO+1.35,PO+1.9,HOLD(i)],[HX-.75,HX-.15,()=>mid.clone().add(V(.046,.060,g*.071))],[HX+.35,HX+.75,null],[TN-.65,TN-.10,t=>crank(t,i)],[TE+.05,TE+.45,null]);
    /* Avery：接過竹籃、放到出茶口下面、拉小門 */
    SEG(d,'a',i,[HX-.70,HX-.05,()=>mid.clone().add(V(-.046,.060,-g*.071))],[HX+.35,HX+.9,[g*.158,.400,.215]],[PL-.55,PL,()=>V(OB[0]-g*.071,.064,OB[1]+.046)],[PL+.3,PL+.75,null]);
    SEG(d,'m',i,[PK-.7,PK-.1,()=>V(OB[0]+g*.071*cos(2.55)+.046*sin(2.55),.062,OB[1]+g*.071*sin(2.55)-.046*cos(2.55))],[PK+.1,PK+.75,HOLD(i)],[SM,SM+.7,[g*.127,.400,.180]],[WAKE,WAKE+.5,HOLD(i)]); }
  SEG(d,'a',0,[OP-.8,OP-.15,lever],[OP+1.0,OP+1.5,null]); for(const i of [0,1]) SEG(d,'a',i,[SM,SM+.6,[(i?-1:1)*.045,.400,.180]],[WAKE,WAKE+.5,null]);
  seq(d,'lean','m',[PO-.6,PO-.1,PO+1.2,PO+1.8,.14],[HX-.7,HX-.1,HX+.2,HX+.7,.05],[TN-.5,TN,TE,TE+.5,.14],[PK-.7,PK-.1,PK+.1,PK+.6,.36]); seq(d,'squat','m',[PK-.7,PK-.1,PK+.1,PK+.6,.34]); seq(d,'lean','a',[HX-.7,HX-.1,HX+.2,HX+.7,.05],[PL-.6,PL-.05,PL+.15,PL+.7,.36],[OP-.7,OP-.1,OP+.6,OP+1.2,.12]); seq(d,'squat','a',[PL-.6,PL-.05,PL+.15,PL+.7,.34]);
  const MO=W([.43,.27,0]), OUTP=W([-.215,.130,.30]);
  both(k=>{ const m=k==='m'; seq(d,'look',k,[0,'mate'],[.8,m?()=>V(B[0],.08,B[1]):()=>H0.palms('m')],[GO,null],[A-.1,'mate'],[PO-.5,()=>MO],[M2,null],[HX-.9,'mate'],[HX-.3,()=>mid],[HX+.4,'mate'],[PL-.9,m?null:()=>V(OB[0],.05,OB[1])],[PL+.9,null],[TN-.4,m?()=>W([.31,.215,.26]):()=>FIRE],[TN+2.2,'mate'],[TN+3.4,m?()=>W([0,.27,.16]):()=>FIRE],[TE+.2,'mate'],[OP-.5,()=>OUTP],...(m?[]:[[OP+1.6,null],[a4,()=>V(OB[0],.05,OB[1])]]),[PK-.9,m?()=>V(OB[0]+.05,.02,OB[1]-.05):'mate'],[PK+.9,null],[SM-.1,()=>H0.front(k,0,.42,.4)],[SM+.9,()=>H0.front(k,0,1.5,1.1)],[WAKE-.1,'mate'],[STAR+.6,'cam']);
    seq(d,'face',k,[0,'smile'],[GR-.6,m?'focus':'smile'],[GO,'smile'],[PO-.5,m?'focus':'oh'],[PO+1.6,'smile'],[HX,'laugh'],[HX+.9,'smile'],[TN-.2,m?'focus':'normal'],...(m?[]:[[TN+.35,'oh'],[TN+1.6,'smile']]),[TN+2.2,m?'squeeze':'laugh'],[TN+3.6,m?'focus':'normal'],[TE,'smile'],[OP-.3,m?'smile':'focus'],[OP+.5,'oh'],[OP+1.5,'laugh'],[PK-.6,'smile'],[SM+.5,'calm'],[WAKE,'smile'],[STAR,'laugh'],[STAR+2.1,'smile']);
    seq(d,'lean',k,[SM+.5,SM+1.3,WAKE-.3,WAKE+.3,-.14]); if(!m) seq(d,'fx',k,[TN+.35,'startle',[0,1]]); seq(d,'fx',k,[SM+.8,'flower',null,3],[STAR,'star']); });
  d.sway=(k,t)=>k==='a'&&t>TN+.4&&t<TE?[IN(TN+.4,TN+.9,TE-.5,TE-.05,t),t-TN-.4]:null; d.seconds=DONE+1; d.sections=[[0,'提竹籃'],[PO-.7,'倒進去'],[HX-.8,'放竹籃'],[TN-.5,'轉把手'],[OP-.7,'滑進竹籃'],[SM-.2,'聞茶香'],[STAR,'完成']]; d.T={GR,PO,HX,PL,TN,OP,PK,SM,STAR};
  return Object.assign(d,{
    build(S,H){ setY(H,.39); const P={}; P.b=basketOf(S); P.fl=leaves(S,46); P.st=steam(S,7); P.sb=steam(S,6); P.drum=H.lot.getObjectByName('烘茶滾筒'); P.crank=H.lot.getObjectByName('烘茶轉把'); P.gate=H.lot.getObjectByName('烘茶小門'); P.gy=.142; P.fire=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),new THREE.MeshBasicMaterial({color:'#ff9a3a',transparent:true,opacity:0,depthWrite:false})); P.fire.scale.set(.105,.036,.030); P.fire.position.copy(FIRE); S.add(P.fire); return P; },
    props(t,H,K,P){ note(H); const back=t>OP, b=P.b; if(P.drum) P.drum.rotation.x=ang(t)*.45; if(P.crank) P.crank.rotation.z=ang(t); if(P.gate) P.gate.position.y=P.gy+.050*gate(t);
      if(t<HX) b.hold(H,'m',1.20*IN(PO-.10,PO+.40,PO+1.1,PO+1.6,t)); else if(t<PK) b.hold(H,'a',0); else b.hold(H,'m',0); fromFloor(b,B,E(GR,GR+.5,t)); if(t<HX+.6) b.g.position.lerp(mid,IN(HX-.5,HX-.05,HX+.05,HX+.6,t)); if(t>PL-.25&&t<PK+.6) fromFloor(b,OB,t<PK?1-E(PL-.25,PL+.05,t):E(PK,PK+.5,t));
      b.tint(back?2:1); tint(P.fl.m,back?2:1); b.level(back?E(OP+.7,OP+2.5,t):1-E(PO+.15,PO+1.15,t)); const mo=H.S.worldToLocal(b.mouth()), in0=W([.43,.238,0]), in1=W([.300,.200,0]), o0=W([-.215,.150,.175]), o1=W([-.215,.120,.315]), o2=V(OB[0],.045,OB[1]);
      /* 倒進斜槽 → 順著槽滑進滾筒；小門打開 → 順著滑道滑下來、掉進竹籃 */
      const two=(a,p,q,u,i,f)=>{ if(u<=0||u>=1) return null; if(f){ const e=q.clone().lerp(p,0), z=(rnd(i+5)-.5); if(u<.38) return fly(a,p.clone().add(V(0,0,z*.09)),u/.38,.01,i,.95); const w=(u-.38)/.62; return [p.x+(e.x-p.x)*w,p.y+(e.y-p.y)*w+.004*abs(sin(w*9+i)),p.z+z*.09*(1-.3*w),.15,i*2.1+w,.25,.95,.2]; }
        const z=(rnd(i+5)-.5)*.070; if(u<.62){ const w=u/.62; return [a.x+z,a.y+(p.y-a.y)*w+.004*abs(sin(w*8+i)),a.z+(p.z-a.z)*w*w*.5+(p.z-a.z)*w*.5,.3,i*2.1,.2,.90,.3]; } return fly(V(p.x+z,p.y,p.z),around(q,.022,i),(u-.62)/.38,.006,i,.90); };
      P.fl.set(i=>back?two(o0,o1,o2,(t-OP-.35-(i%46)*.038)/.85,i,0):two(around(mo,.022,i),in0,in1,(t-PO-.15-(i%46)*.022)/.75,i,1));
      const f=IN(TN,TN+1.0,OP+1.0,OP+2.0,t); P.fire.visible=f>.01; P.fire.material.opacity=f*(.44+.14*sin(t*13)+.08*sin(t*29)); puffs(P.st,V(RO[0]-.295,.89,RO[1]),f,t,2.6); puffs(P.sb,mo,.75*E(OP+1.6,OP+2.4,t)*(1-E(WAKE,WAKE+.7,t)),t,1.3);
      if(t<A-2.4) shot(H,[2.00,.20,-.62],4,24,1.70,1.3); else if(t<M2+.6) shot(H,[2.18,.25,-.92],14,17,1.35,1.05); else if(t<OP-.9) shot(H,[2.06,.22,-.80],3,18,1.25,1.0); else if(t<SM-.9) shot(H,[1.88,.20,-.74],14,18,1.10,.90); else shot(H,[1.82,.25,-.62],2,17,1.10,.90);
      if(t>=DONE&&!H.next) teaWait('roll'); },
    end(H){ const P=H.props; if(P?.gate) P.gate.position.y=P.gy; } }); }

/* ---------- 6 撚茶（Lv2）：倒進揉茶台 → 一起推揉茶把 → 裝茶罐 ---------- */
function roll(info){ const lv=of(info), s=from(), d=blank(lv,s,.39), Z=RL[1]-.265, X={m:RL[0]+.165,a:RL[0]-.165}, PY=.150, PAN=V(RL[0],PY,RL[1]); d.label='撚茶';
  for(const i of [0,1]) SEG(d,'m',i,[-1,-.5,HOLD(i)]); nods(d,'m',.1); nods(d,'a',.1);
  const at=d.go('a',.5,[s.a.slice(0,2),[1.35,-.50],[X.a,Z]],.12,.27), mt=d.go('m',1.0,[s.m.slice(0,2),[1.78,-.50],[1.52,-.43],[X.m,Z]],-.45,.27), A=max(at,mt)+.1;
  const PO=A+.9, H1=PO+2.0, KN=H1+1.6, KE=KN+6.0, H2=KE+.5, P1=H2+2.1, P2=P1+2.4, LID=P2+2.0, STAR=LID+.9, JOY=STAR+2.7, DONE=JOY+3.0, M2=[RL[0]+.185,Z], A2=[RL[0]-.200,Z];
  const ang=t=>(t-KN)*2*PI/1.5, wk=t=>IN(KN,KN+.5,KE-.6,KE-.05,t), orb=t=>{ const w=.024*wk(t); return [w*sin(ang(t)),w*(cos(ang(t)))-.0*w]; }, bar=(x,t)=>{ const o=orb(t); return V(RL[0]+x+o[0],.226,RL[1]-.110+o[1]); };
  d.sections=[[0,'走過去'],[PO-.5,'倒茶葉'],[KN-.5,'撚茶'],[P1-.7,'裝茶罐'],[JOY,'超開心']];
  d.T={PO,KN,KE,P1,P2,LID,STAR,JOY};
  for(const i of [0,1]){ const g=i?-1:1; SEG(d,'m',i,[PO-.55,PO-.05,[g*.127,.400,.215]],[PO+1.2,PO+1.7,HOLD(i)],[H1+.1,H1+.4,null],[KN-.6,KN-.05,t=>bar(i?.085:.185,t)],[KE,KE+.4,null]);
    SEG(d,'a',i,[KN-.6,KN-.05,t=>bar(i?-.185:-.085,t)],[KE,KE+.4,null],[H2+.55,H2+.95,[g*.118,.325,.215]],[STAR-.4,STAR+.1,[g*.118,.415,.215]],[JOY+2.2,JOY+2.7,CANH(i)]);
    for(const p of [P1,P2]) SEG(d,'m',i,[p-.7,p-.15,()=>V(RL[0]+.045+g*.030,PY+.022,RL[1]-.105)],[p+.1,p+.65,[g*.046,.430,.215]],[p+1.35,p+1.7,[g*.07,.36,.17]]); SEG(d,'m',i,[LID-.1,LID+.35,null]); }
  d.move.m.push([H1-.5,H1,X.m,Z,-.10,1],[H2+1.35-.9,H2+1.2,...M2,-.35,1],[P1+.05,P1+.6,...M2,-.95,1],[P2-.85,P2-.35,...M2,-.35,1],[P2+.05,P2+.6,...M2,-.95,1],[LID+.1,LID+.8,...M2,-.20,1]); d.move.a.push([H2+.45,H2+1.2,...A2,.80,1],[LID+.1,LID+.8,...A2,.20,1]);
  both(k=>{ const m=k==='m'; seq(d,'look',k,[0,'mate'],[.9,null],[A-.1,'mate'],[PO-.3,()=>PAN],[H1,'mate'],[KN-.3,()=>PAN],[KN+2.2,'mate'],[KN+3.6,()=>PAN],[KE,'mate'],[P1-.6,()=>PAN],[P1+.1,()=>H0.palms('a')],[P2-.6,()=>PAN],[P2+.1,()=>H0.palms('a')],[LID+.1,'mate'],[STAR+.4,'cam'],[JOY-.5,'mate'],[JOY+.9,'cam']);
    seq(d,'face',k,[0,'smile'],[PO-.3,m?'focus':'oh'],[H1,'smile'],[KN,m?'focus':'smile'],[KN+2.2,'laugh'],[KN+3.6,m?'squeeze':'focus'],[KE,'smile'],[P1-.5,'normal'],[P1+.9,'smile'],[P2-.4,m?'focus':'normal'],[LID,'smile'],[STAR,'laugh'],[STAR+2.2,'smile'],[JOY,'laugh'],[JOY+2.5,'smile']);
    seq(d,'lean',k,[KN-.5,KN,KE-.1,KE+.4,.20]); seq(d,'fx',k,[STAR,'star'],[JOY,'joystar',m?[0,1]:[]]); });
  seq(d,'lean','m',[PO-.4,PO,PO+1.0,PO+1.5,.16],[P1-.7,P1-.15,P1,P1+.45,.24],[P2-.7,P2-.15,P2,P2+.45,.24]); d.sway=(k,t)=>t>KN&&t<KE?[.5*wk(t),t-KN]:null; d.hops=[H1,H2]; d.seconds=DONE+1;
  return Object.assign(d,{
    build(S,H){ setY(H,.39); const P={bar:H.lot.getObjectByName('揉茶把')}; P.b=basketOf(S); P.b.tint(2); P.L=leaves(S,80); P.L.o.position.set(RL[0],PY,RL[1]); P.fl=leaves(S,40,P.L.m); P.can=canister(); S.add(P.can.g,P.can.lid); P.h=handful(S,P.L.m); return P; },
    props(t,H,K,P){ note(H); const o=orb(t); if(P.bar) P.bar.position.set(o[0],0,o[1]);
      P.b.g.visible=t<H1+.72; P.b.hold(H,'m',1.35*IN(PO-.05,PO+.45,PO+1.1,PO+1.5,t)); P.b.g.scale.setScalar(max(.001,1-E(H1+.40,H1+.70,t))); P.b.level(1-E(PO+.15,PO+1.1,t)); const mo=H.S.worldToLocal(P.b.mouth()), k0=E(KN,KE,t); tint(P.L.m,2+k0);
      const have=E(PO+.5,PO+1.5,t)*(1-.45*E(P1-.35,P1-.1,t)-.45*E(P2-.35,P2-.1,t)), w=wk(t), spin=.5*max(0,min(KE,t)-KN);
      P.L.set(i=>{ if(rnd(i+40)>=have+.001||have<.01) return null; const q=disc(i,80,.128,.0), a=Math.atan2(q[2],q[0])+spin*(.6+.5*rnd(i)), r=max(.030,hypot(q[0],q[2])*(1-.10*w*(1+sin(ang(t)+i)))); return [cos(a)*r,q[1]+.010*rnd(i+2)+w*.006*max(0,sin(t*8+i)),sin(a)*r,q[3],q[4]+spin*2,q[5]+w*sin(t*6+i)*.5,1-.28*k0,.25+.40*k0]; });
      P.h(H,'m',max(...[P1,P2].map(p=>E(p-.30,p-.05,t)*(1-E(p+.70,p+1.15,t)))));
      const cs=max(.001,E(H2+.45,H2+.75,t)), cy=H.pos('a',t).yaw, cp=canIn(H,'a'); noJar(H); P.can.g.visible=P.can.lid.visible=cs>.01; P.can.g.scale.setScalar(cs); P.can.lid.scale.setScalar(cs); P.can.g.position.copy(cp); P.can.g.rotation.y=cy; const op=1-E(LID,LID+.45,t); P.can.lid.position.copy(cp).add(V(0,JAR_H,0)).lerp(V(RL[0]+.180,.136,RL[1]+.150),op); P.can.lid.position.y+=.06*sin(PI*op);
      P.fl.set(i=>{ if(t<H1) return fly(around(mo,.03,i),around(PAN,.085,i),(t-PO-.20-(i%40)*.022)/.30,.02,i,.95); for(const p of [P1,P2]){ const q=i<26?fly(around(H.palms('m').add(V(0,.01,0)),.014,i),around(cp,.010,i).add(V(0,.036,0)),(t-p-.72-rnd(i)*.45)/.26,.035,i,.62):null; if(q) return q; } return null; });
      if(t<A-.9) shot(H,[1.75,.22,-.38],0,26,1.75,1.4); else shot(H,[RL[0],.25,RL[1]-.16],t>KN-.5&&t<KE?-10:0,t>KN-.5&&t<KE?26:20,1.10,.92);
      if(t>=DONE&&!H.next) teaWait('drink'); },
    end(H){ jarBack(H); const b=H.props?.bar; if(b) b.position.set(0,0,0); } }); }

/* ---------- 7 喝茶（Lv2）：Avery 捧茶罐過來、遞給市長；市長放茶葉、倒熱水、倒茶；兩人喝茶、各吃一個茶點 ---------- */
const SINK={m:.116,a:.095};
/* Q＝入口直接點茶桌（01-02 19:07 家長）：沒有茶罐；特色：拉高倒茶、兩杯熱氣合成小木星、碰杯 */
function drink(info,Q=false){ const lv=of(info), s=from(), d=blank(lv,s,.39), TT=.17; d.label='喝茶'; const W0=(p,y=MAT)=>V(TB[0]+p[0],TT+y,TB[1]+p[1]), Z=TB[1]+STOOL.dz, M={m:[TB[0]+STOOL.dx.m,Z],a:[TB[0]+STOOL.dx.a,Z]}, ZB=Z-.18, yaw={m:-.10,a:.08};
  if(!Q) for(const i of [0,1]) SEG(d,'a',i,[-1,-.5,CANH(i)]); const IN0=[[-.06,2.10],[.20,1.90],[.25,1.35],[.24,.95],...UP,[1.95,-.43]];
  const mt=Q?d.go('m',.5,[s.m.slice(0,2),...IN0,[M.m[0],ZB]],yaw.m):d.go('m',.3,[s.m.slice(0,2),[1.60,-.43],[2.05,-.47],[M.m[0],ZB]],yaw.m,.27), at=Q?d.go('a',2.2,[s.a.slice(0,2),...IN0.slice(1,-1),[1.80,-.40],[M.a[0],ZB]],yaw.a):d.go('a',1.2,[s.a.slice(0,2),[1.45,-.44],[1.80,-.44],[M.a[0],ZB]],yaw.a,.27), A=max(mt,at)+.2;
  /* 時間：CD 茶葉罐放桌上、S0 開蓋子、HX 遞茶葉罐、PU 拉茶壺過來、LO 開壺蓋、PJ 茶葉倒進壺、W 倒熱水、P1/P2 倒茶、PB 茶壺推回去 */
  const UPJ={m:A+.3,a:A+.55}, CD=A+(Q?.3:1.6), S0=CD+1.35, HX=S0+2.7, JP=HX+1.35, PU=HX+2.0, LO=PU+1.2, PJ=LO+1.9, W=PJ+5.2, LIDT=W+3.9, PN=Q?3.9:1.35, P1=LIDT+(Q?3.7:2.6), P2=P1+PN+1.85, DN=P2+PN+.55, PB=DN+1.35, J0=Q?PB+1.2:1e9, TAKE=Q?J0+7.0:PB+.6, CL=Q?TAKE+2.0:1e9, BL=Q?CL+1.3:TAKE+1.3, SIP=BL+2.5, SET=SIP+4.2, PK=SET+1.6, B1=PK+1.5, B2=B1+1.5, TA2=B2+2.2, SIP2=TA2+1.3, SET2=SIP2+3.6, JD=SET2+1.5, JOY=JD+1.2, DONE=JOY+3.0;
  d.T={A,CD,S0,HX,PU,LO,PJ,J0,CL,W,LIDT,P1,P2,DN,PB,TAKE,BL,SIP,PK,B1,B2,SIP2,JD,JOY,DONE}; d.sections=[[0,'走過去'],[A,'坐下'],[S0-.4,'開茶葉罐'],[HX-1.2,'遞茶葉罐'],[PU-.5,'拉茶壺'],[PJ-.3,'放茶葉'],[W-1.9,'倒熱水'],[P1-1.5,Q?'拉高倒茶':'倒茶'],...(Q?[[J0,'熱氣小木星'],[CL-.8,'碰杯']]:[]),[Q?BL-.2:TAKE,'喝茶'],[PK-.5,'吃茶點'],[TA2,'再喝一口'],[JD,'超開心']];
  const PARK=W0(REST.pot), WP=W0(REST.wp), KET=W0(REST.ket,KET_Y), CLID=W0(REST.lid,0), JA=W0(REST.jar), JR=W0(REST.jr), CUP={m:W0(REST.cup.m),a:W0(REST.cup.a)}, CK={m:W0(REST.cake.m),a:W0(REST.cake.a)}, LREST=V(PARK.x,TT+.0075,PARK.z-.012), hI={m:0,a:1}, ps=POT_S;
  both(k=>d.move[k].push([UPJ[k]+.12,UPJ[k]+.56,...M[k],yaw[k],1],[JD+.10,JD+.62,M[k][0],ZB,yaw[k],1])); const turn=(k,a,b,y,dx=0)=>d.move[k].push([a,b,M[k][0]+dx,M[k][1],y,1]);
  turn('m',HX-1.0,HX-.4,-.62,0); turn('a',HX-1.0,HX-.4,.80,.012); turn('m',HX+.45,HX+1.1,.32); turn('m',PU-.5,PU-.1,.02); turn('m',PJ-.95,PJ-.45,.32); turn('a',HX+.6,HX+1.2,yaw.a); turn('m',PJ-.15,PJ+.35,-.42,.060); turn('m',PJ+2.05,PJ+2.6,.32); turn('m',W-2.1,W-1.5,.50,.070); turn('m',W-1.1,W-.3,.20); turn('m',W+1.85,W+2.6,.50,.070); turn('m',LIDT-.6,LIDT-.1,.05); turn('m',P1-1.1,P1-.4,-.74,-.050); turn('m',P1+PN+.5,P2-.1,Q?-.72:-.45,Q?.055:0); turn('m',DN,DN+.7,yaw.m);
  if(Q){ turn('m',CL-.9,CL-.3,-.70); turn('a',CL-.9,CL-.3,.80); turn('m',CL+.5,CL+1.1,yaw.m); turn('a',CL+.5,CL+1.1,yaw.a); } for(const k of KS){ const [h,...L]=d.move[k]; d.move[k]=[h,...L.sort((a,b)=>(a.t0??a[0])-(b.t0??b[0]))]; }
  /* 拉高倒茶（01-02 22:37 家長：不要整個人飛起來，站著就好）：市長站起來、椅子往後推，腳踩在地上、踮一點腳，倒完坐回去 */
  const UPQ=t=>Q?E(LIDT+.95,LIDT+1.45,t)*(1-E(PB+.50,PB+1.0,t)):0, BK2=t=>Q?E(LIDT+.95,LIDT+1.35,t)*(1-E(PB+.40,PB+.80,t)):0, TIP=t=>Q?E(P1-.3,P1+.5,t)*(1-E(DN-.1,DN+.5,t)):0;
  const arcH=(a,b,t)=>{ const u=(t-a)/(b-a); return u>0&&u<1?4*u*(1-u):0; }, seat=STOOL.y; d.sitK=(k,t)=>E(UPJ[k]+.12,UPJ[k]+.55,t)*(1-E(JD+.08,JD+.45,t))*(k==='m'?1-UPQ(t):1); d.sitSink=SINK;
  d.hop=(k,t)=>{ const g=d.ground(k,t<A+.1?t:t>JD+.7?t:A), h=seat-SINK[k], u=E(UPJ[k]+.10,UPJ[k]+.56,t)*(1-E(JD+.10,JD+.64,t)); return g+(h-g)*u*(k==='m'?1-UPQ(t):1)+(k==='m'&&Q?.025*TIP(t)+.030*arcH(LIDT+.90,LIDT+1.45,t)+.040*arcH(PB+.45,PB+1.02,t):0)+.085*arcH(UPJ[k]+.06,UPJ[k]+.62,t)+.10*arcH(JD+.06,JD+.68,t); };
  const e=new THREE.Quaternion(); d.pose=(k,t,Ac,{legs,knees,ankles})=>{ const q=d.sitK(k,t); if(q<.001) return; const w=IN(TAKE,TAKE+.6,JD-.8,JD-.3,t); for(const i of [0,1]){ const g=i?-1:1, sw=(k==='m'?1:0)*w*max(0,sin((t-TAKE)*2*PI/1.5+(i?PI:0))); legs[i].quaternion.slerp(e.setFromEuler(new THREE.Euler(-1.55,g*.10,0,'YXZ')),q); knees[i].quaternion.slerp(e.setFromEuler(new THREE.Euler(1.45-.45*sw,0,0)),q); ankles[i].quaternion.slerp(e.setFromEuler(new THREE.Euler(.10,0,0)),q); } };
  const MID=V(TB[0]-.040,TT+.040,TB[1]-.235), side=(c,y,g,w,h)=>c.clone().add(V(cos(y)*g*w,h,-sin(y)*g*w));
  /* 搬東西（01-02 20:02 家長：不要平移，要先抬高）：先往上抬 → 在高處移過去 → 再放下。h＝抬多高 */
  const mv=(t,a,b,t0,t1,h=.035)=>{ const u=max(0,min(1,(t-t0)/(t1-t0))), e=E(.20,.82,u), y=b.y>a.y?E(0,.42,u):E(.60,1,u), p=a.clone().lerp(b,e); p.y=a.y+(b.y-a.y)*y+h*E(0,.30,u)*(1-E(.74,1,u)); return p; };
  /* 壺：a 傾斜角；茶壺嘴口、熱水壺嘴口的位置 */
  const spP=a=>V((-.072*cos(a)-.060*sin(a))*ps,(-.072*sin(a)+.060*cos(a))*ps,0), spK=a=>V(KSP[0]*cos(a)-KSP[1]*sin(a),KSP[0]*sin(a)+KSP[1]*cos(a),0), pour=(t,p,L=1.25)=>IN(p,p+.45,p+L,p+L+.4,t), rise=(t,p)=>Q?.068*IN(p+.55,p+2.1,p+PN-.9,p+PN-.05,t):0;
  const tipA=CUP.a.clone().add(V(0,Q?.056:.064,0)), tipM=CUP.m.clone().add(V(0,Q?.056:.064,0)), UPR=Q?.064:.056, BA=tipA.clone().add(V(0,UPR,0)).sub(spP(0)), BM=tipM.clone().add(V(0,UPR,0)).sub(spP(0)), tipK=WP.clone().add(V(.004,.084,0)), BK0=tipK.clone().sub(spK(0));
  /* 茶壺：拉過來 → 抬起、移到 Avery 杯子上方、停好、傾斜 → 扶正、抬高、移到自己杯子 → 推回前面的木托 */
  const pp=t=>{ const at=(c,p)=>{ const k=pour(t,p,PN), a=.80*k; return {p:c.clone().add(V(0,rise(t,p)+UPR*(1-k),0)).sub(spP(a)),a}; };   /* UPR：壺擺正時整個抬高，壺底才不會壓到杯子（01-02 23:02 家長） */
    if(t<P1-1.45) return {p:mv(t,PARK,WP,PU,PU+.9,.014),a:0}; if(t<P1) return {p:mv(t,WP,BA,P1-1.4,P1-.12,.030),a:0}; if(t<P1+PN+.45) return at(tipA,P1); if(t<P2) return {p:mv(t,BA,BM,P1+PN+.5,P2-.12,.030),a:0}; if(t<P2+PN+.45) return at(tipM,P2); return {p:mv(t,BM,PARK,DN,PB,.030),a:0}; };
  const kp=t=>{ if(t<W) return {p:mv(t,KET,BK0,W-1.35,W-.12,.026),a:0}; if(t<W+1.75){ const a=.62*pour(t,W); return {p:tipK.clone().sub(spK(a)),a}; } return {p:mv(t,BK0,KET,W+1.8,W+3.0,.026),a:0}; };
  const onP=(q,x,y,z)=>{ const c=cos(q.a), n=sin(q.a); return V(q.p.x+x*c-y*n,q.p.y+x*n+y*c,q.p.z+z); };
  const potH=t=>onP(pp(t),.078*ps,.042*ps,-.004), ketG=(t,i)=>i?onP(kp(t),-.020,.116,-.006):onP(kp(t),.022,.116,-.006);   /* 茶壺：左手握把手、右手扶壺蓋；熱水壺：兩手提上面的提把 */
  const lidOn=t=>{ const q=pp(t); return onP(q,0,.070*ps,0); }, lidAt=t=>t<LIDT?mv(t,lidOn(t),LREST,LO,LO+.75,.030):mv(t,LREST,lidOn(t),LIDT,LIDT+.75,.030), lidG=t=>lidAt(t).add(V(-.002,.022,-.010));
  /* 茶葉罐：Avery 捧著（直接喝茶＝已經在桌上）→ 放桌上、開蓋 → 兩人中間 → 市長放下 → 提到壺口旁邊、往茶壺倒 → 放旁邊。jarAt＝罐底；倒的時候繞著罐子中心轉 */
  const JO=V(WP.x-.032,TT+.090,WP.z), jt=t=>1.42*IN(PJ+.62,PJ+1.10,PJ+1.80,PJ+2.15,t), CS=()=>H0.front('a',0,.325,.215,CD).add(V(0,-.025,0)), jarAt=t=>{ if(t<HX-1.06) return Q?JA.clone():t<CD?canIn(H0,'a'):mv(t,CS(),JA,CD,CD+.9,.010); if(t<HX+.3) return mv(t,JA,MID,HX-1.05,HX-.10,.020); if(t<PJ-.3) return mv(t,MID,JR,HX+.35,JP,.030); if(t<PJ+2.05) return mv(t,JR,JO,PJ-.25,PJ+.58,.030); return mv(t,JO,JR,PJ+2.12,PJ+2.85,.030); };
  const CO=JA.clone().add(V(0,JAR_H,0)), clAt=t=>t<S0?jarAt(t).add(V(0,JAR_H,0)):mv(t,CO,CLID,S0,S0+.75,.022), clG=t=>clAt(t).add(V(-.002,.024,-.010));
  for(const i of [0,1]){ const g=i?-1:1, ya=t=>where(d.move.a,t).yaw, ym=t=>where(d.move.m,t).yaw;
    if(!Q) SEG(d,'a',i,[CD-.02,CD,t=>side(jarAt(t),ya(t),g,.053,.025)],[CD+.92,CD+1.05,null]);
    if(i) SEG(d,'a',1,[S0-.32,S0-.03,clG],[S0+.78,S0+1.05,null]); else SEG(d,'a',0,[S0-.32,S0-.03,t=>jarAt(t).add(V(.046,.026,-.018))],[S0+.78,S0+1.05,null]);
    SEG(d,'a',i,[HX-1.55,HX-1.10,t=>side(jarAt(t),ya(t),g,.050,.024).lerp(jarAt(t).add(i?V(-.058,.014,-.018):V(-.034,.022,-.032)),E(HX-.9,HX-.2,t))],[HX+.15,HX+.55,null]);
    SEG(d,'m',i,[HX-.65,HX-.05,t=>jarAt(t).add(i?V(.032,.022,-.034):V(.064,.012,-.018))],...(i?[[JP+.05,JP+.35,null]]:[[HX+.42,HX+.75,null]]));
    if(!i) SEG(d,'m',0,[PU-.50,PU-.04,potH]); else SEG(d,'m',1,[LO-.45,LO-.03,lidG]);
    if(i) SEG(d,'m',1,[LO+.80,LO+1.05,()=>JR.clone().add(V(-.012,.050,-.036))],[PJ-.60,PJ-.30,t=>jarAt(t).add(V(-.034,.026,-.034).lerp(V(-.030,.030,-.036),jt(t)/1.42))],[PJ+2.90,PJ+3.15,null]); else SEG(d,'m',0,[PJ+2.45,PJ+2.80,null]);
    if(!i) SEG(d,'m',0,[W-1.90,W-1.42,t=>onP(kp(t),.008,.118,-.006)],[W+3.05,W+3.35,null]);
    if(i) SEG(d,'m',1,[LIDT-.45,LIDT-.05,lidG],...(Q?[[LIDT+.80,LIDT+1.05,null],[P1-1.90,P1-1.45,lidG]]:[]),[DN+.05,DN+.45,null]); else SEG(d,'m',0,[P1-1.90,P1-1.45,potH],[PB+.05,PB+.35,null]); }
  const lip=(k,t,dy=-.036,dz=.022)=>{ const q=PP()[k], l=H0.S.worldToLocal(q.out.sipPoint()), y=where(d.move[k],t).yaw; return l.add(V(sin(y)*dz,dy,cos(y)*dz)); };
  const held=(t,a,b)=>IN(a+.3,a+1.0,b-.1,b+.6,t), cupAt=(k,t)=>{ const H=H0.front(k,0,k==='m'?.345:.375,.235,t), b=IN(BL,BL+.5,BL+1.7,BL+2.2,t), sp=max(IN(SIP,SIP+.8,SIP+2.6,SIP+3.3,t),IN(SIP2,SIP2+.8,SIP2+2.2,SIP2+2.9,t)); H.y+=.022*b; const p=CUP[k].clone().lerp(H,max(held(t,TAKE,SET),held(t,TA2,SET2))); if(Q){ const c=IN(CL-.55,CL,CL+.12,CL+.70,t); p.lerp(V(TB[0]+.030+(k==='m'?.0285:-.0285),TT+.060,TB[1]-.225),c); } return sp>0?p.lerp(lip(k,t),sp):p; };
  /* Avery 看市長拉高倒茶，開心拍手 */
  if(Q) for(const i of [0,1]) SEG(d,'a',i,[P2+.5,P2+.95,t=>H0.front('a',(i?-1:1)*(.035+.060*abs(sin((t-P2)*5.2))),.400,.215,t)],[P2+PN-.1,P2+PN+.35,null]);
  const JC=V(TB[0]-.060,TT+.450,TB[1]-.110), JR0=.118, cakeAt=k=>CK[k].clone().add(V(0,.024,0));
  hI.m=1; both(k=>{ const m=k==='m'; for(const i of [0,1]){ const hold=t=>side(cupAt(k,t),where(d.move[k],t).yaw,i?-1:1,.030,.018); SEG(d,k,i,[TAKE-.2,TAKE+.25,hold],[SET+.65,SET+1.0,null]);
      if(i===hI[k]) SEG(d,k,i,[PK-.55,PK,()=>cakeAt(k).add(V(0,.006,-.012))],[PK+.35,B1-.1,t=>lip(k,t,-.014,.030)],[B1+.35,B1+.75,[(i?-1:1)*.05,.40,.20]],[B2-.55,B2-.08,t=>lip(k,t,-.014,.030)],[B2+.35,B2+.75,null]); else SEG(d,k,i,[PK+.35,PK+.9,[(i?-1:1)*.045,.34,.18]],[B2+.35,B2+.75,null]);
      SEG(d,k,i,[TA2-.2,TA2+.25,hold],[SET2+.65,SET2+1.0,null]); }
    nods(d,k,A-.05); nods(d,k,HX+.05); nods(d,k,SIP+3.4); nods(d,k,SIP2+3.0);
    seq(d,'look',k,[0,null],[A-.4,'mate'],[CD,m?'mate':()=>JA.clone().add(V(0,.03,.10))],[S0-.3,()=>JA.clone().add(V(0,.03,m?.05:.12))],[S0+1.0,'mate'],[HX-1.3,()=>MID],[HX-.1,'mate'],[HX+.6,m?()=>JR:'mate'],[PU-.5,()=>WP.clone().add(V(0,.05,m?.20:0))],[PJ+2.9,'mate'],[W-1.6,()=>WP.clone().add(V(0,.07,m?.20:0))],[LIDT+.9,'mate'],...(Q&&!m?[[P1-.6,()=>CUP.a.clone().add(V(0,.03,.20))],[P1+.7,()=>pp(H0.t).p.clone().add(V(0,.05,.06))],[P1+PN,'mate'],[P2+.3,()=>pp(H0.t).p.clone().add(V(0,.05,.06))]]:[[P1-.6,()=>CUP.a.clone().add(V(0,.03,m?.10:.20))],[P2-.3,()=>CUP.m.clone().add(V(0,.03,m?.10:.20))]]),[DN+.3,'mate'],...(Q?[[J0+.5,()=>CUP[k].clone().add(V(0,.05,.10))],[J0+1.4,()=>JC],[J0+6.0,'mate']]:[]),[TAKE,()=>H0.front(k,0,.36,.6)],...(Q?[[CL-.8,'mate'],[BL-.3,()=>H0.front(k,0,.36,.6)]]:[]),[SIP-.2,'cam'],[SIP+3.2,'mate'],[SET,()=>CUP[k].clone().add(V(0,0,.35))],[PK-.7,()=>CK[k].clone().add(V(0,0,.25))],[B1-.3,'cam'],[B1+.5,'mate'],[B2-.3,'cam'],[B2+.8,'mate'],[TA2,()=>H0.front(k,0,.36,.6)],[SIP2-.2,'cam'],[SIP2+2.8,'mate'],[SET2,()=>CUP[k].clone().add(V(0,0,.35))],[JD-.3,'mate'],[JOY+.9,'cam']);
    seq(d,'face',k,[A,'smile'],[HX-.2,'laugh'],[HX+.9,'smile'],[PU-.4,m?'focusSmile':'smile'],[W-.3,m?'focusSmile':'oh'],[W+1.5,m?'focusSmile':'smile'],...(Q&&!m?[[P1+.8,'oh'],[P1+PN,'laugh'],[P2+.2,'smile'],[P2+.9,'laugh']]:[]),...(Q&&m?[[P2+PN,'proudSmile']]:[]),[DN+.2,'smile'],...(Q?[[J0+1.3,'oh'],[J0+2.9,'laugh'],[J0+6.3,'smile'],[CL-.2,'laugh'],[CL+.8,'smile']]:[]),[BL,'blow'],[BL+1.9,'smile'],[SIP+.45,'sipSmile'],[SIP+2.6,'calm'],[SIP+4.2,'smile'],[PK-.6,'normal'],[B1-.45,'singOpen'],[B1+.06,'smile'],[B2-.45,'singOpen'],[B2+.06,'laugh'],[TA2,'smile'],[SIP2+.45,'sipSmile'],[SIP2+2.3,'calm'],[SIP2+3.5,'smile'],[JOY,'laugh'],[JOY+2.5,'smile']);   /* 01-02 16:39 家長：不要美味圖示，只用表情 */
    seq(d,'fx',k,[JOY,'joystar',[0,1]]); if(Q) seq(d,'lean',k,[J0+.3,J0+.8,J0+1.2,J0+1.9,.08]); seq(d,'lean',k,[BL+.2,BL+.6,BL+1.4,BL+1.9,.08],[SIP+2.5,SIP+3.0,SIP+3.6,SIP+4.1,-.09],[TAKE-.3,TAKE+.2,TAKE+.5,TAKE+1.0,.18],[SET-.1,SET+.4,SET+.65,SET+1.0,.16],[PK-.6,PK-.05,PK+.15,PK+.6,.18],[TA2-.3,TA2+.2,TA2+.5,TA2+1.0,.16],[SET2-.1,SET2+.4,SET2+.65,SET2+1.0,.16]); });
  d.lean.a.forEach(q=>{ q[4]=min(q[4],.06); });   /* Avery 坐著不要彎太多，膝蓋才不會從裙子跑出來 */
  seq(d,'lean','m',[HX-.9,HX-.1,HX+.5,HX+.9,.30],[JP-.55,JP-.1,JP+.1,JP+.5,.46],[PU-.55,PU-.05,PU+.25,PU+.9,.44],[LO+.1,LO+.6,LO+.85,LO+1.2,.38],[PJ-.9,PJ-.35,PJ-.25,PJ+.25,.46],[PJ+.1,PJ+.5,PJ+2.0,PJ+2.3,.05],[PJ+2.25,PJ+2.75,PJ+2.9,PJ+3.3,.46],[W-2.0,W-1.45,W-1.1,W-.5,.20],[W-.9,W-.3,W+1.9,W+2.3,.16],[W+2.1,W+2.7,W+3.0,W+3.4,.20],[LIDT-.5,LIDT-.05,LIDT+.75,LIDT+1.1,.38],[P1-1.5,P1-1.0,DN,DN+.5,Q?.12:.20],[DN+.4,PB-.2,PB+.1,PB+.6,.44]); seq(d,'lean','a',[HX-.9,HX-.15,HX+.3,HX+.8,.05]); home(d,lv,DONE,'a');
  return Object.assign(d,{
    build(S,H){ setY(H,.39); const P={}, g=P.g=new THREE.Group(); P.stool=H.lot.getObjectByName('茶凳m'); if(P.stool) P.sz=P.stool.userData.z0??=P.stool.position.z; S.add(g); P.set=H.lot.getObjectByName('茶具'); P.pot=mkPot(); P.ket=mkKettle(); P.can=canister(); P.jl=leaves(P.can.g,22); tint(P.jl.m,3); g.add(P.pot.g,P.pot.lid,P.ket.g,P.can.g,P.can.lid);
      P.cup={m:cupOf(),a:cupOf()}; P.ck={m:cakes('m'),a:cakes('a')}; for(const k of KS){ P.ck[k].g.position.copy(CK[k]); g.add(P.cup[k].g,P.ck[k].g); P.ck[k].home=P.ck[k].cake.position.clone(); }
      P.fl=leaves(S,14); tint(P.fl.m,3);
      P.water=put(S,new THREE.CylinderGeometry(.0042,.0034,1,8),mat('#bfe3f2',{transparent:true,opacity:.85,roughness:.2})); P.stream=put(S,new THREE.CylinderGeometry(.0034,.0028,1,8),mat('#c98a3a',{roughness:.2})); P.sm=steam(S,6); P.sa=steam(S,6); P.sp=steam(S,5); if(Q){ P.sj=smokePlanet(S,JR0); } return P; },
    props(t,H,K,P){ note(H); if(P.set) P.set.visible=false; if(P.stool) P.stool.position.z=P.sz-.150*BK2(t); const q=pp(t), kq=kp(t); P.pot.g.position.copy(q.p); P.pot.g.rotation.z=q.a; P.ket.g.position.copy(kq.p); P.ket.g.rotation.z=kq.a;
      P.pot.lid.position.copy(lidAt(t)); P.pot.lid.rotation.z=t>LIDT+.7||t<LO?q.a:0;
      const jz=jt(t), lv1=1-.55*E(PJ+.85,PJ+1.75,t), c=jarAt(t); P.can.g.position.copy(c).add(V(-.024*sin(jz),.024*(1-cos(jz)),0)); P.can.g.rotation.z=-jz; P.can.lid.position.copy(clAt(t)); P.jl.set(i=>{ if(t<S0) return null; const a=disc(i,22,.020,.020+.012*lv1+.004*(1-i/22)); a.push(.46,.4); return a; });
      const jm=c.clone().add(V(.028*sin(jz),.024+.028*cos(jz),0)); P.fl.set(i=>fly(around(jm,.006,i),around(WP,.006,i,2).add(V(0,.046,0)),(t-PJ-.95-rnd(i)*.75)/.22,.004,i,.36));
      const flow=(o,w,p,dest,Lp=1.25)=>{ const s0=t>p+.40&&t<p+Lp+.02; o.visible=s0; if(!s0) return; const L=max(.004,w.y-dest); o.position.set(w.x-.003,dest+L/2,w.z); o.scale.set(1,L,1); };
      flow(P.water,kq.p.clone().add(spK(kq.a)),W,TT+.045); flow(P.stream,q.p.clone().add(spP(q.a)),t<P2-.2?P1:P2,TT+.024,PN); puffs(P.sp,WP.clone().add(V(0,.07,0)),IN(W+.8,W+1.4,LIDT,LIDT+.6,t),t,1.2);
      both(k=>{ const c=P.cup[k], p0=k==='a'?P1:P2, lvv=E(p0+.45,p0+PN,t)*(1-.45*E(SIP+.9,SIP+2.6,t)-.45*E(SIP2+.9,SIP2+2.2,t)); c.g.position.copy(cupAt(k,t)); const sp=max(IN(SIP+.5,SIP+1.0,SIP+2.4,SIP+2.9,t),IN(SIP2+.5,SIP2+1.0,SIP2+2.0,SIP2+2.5,t)); c.g.rotation.set(-.35*sp,where(d.move[k],t).yaw,0,'YXZ'); c.tea.visible=lvv>.02; c.tea.position.y=.011+.018*lvv; c.tea.scale.setScalar(.70+.30*lvv);
        puffs(k==='m'?P.sm:P.sa,c.g.position.clone().add(V(0,.036,0)),E(p0+PN-.25,p0+PN+.35,t)*(1-E(SIP-.3,SIP,t))*(1-IN(J0+.1,J0+.7,J0+5.8,J0+6.5,t))*(1+.5*IN(BL,BL+.4,BL+1.6,BL+2,t)),t);
        const ck=P.ck[k], u=E(PK-.02,PK+.25,t), z=(1-.45*E(B1-.02,B1+.06,t))*(1-E(B2-.02,B2+.06,t)); ck.cake.visible=z>.02; ck.cake.scale.setScalar(max(.001,z)); const hp=H.palm(k,hI[k]).add(V(0,.004,.012)).sub(CK[k]); ck.cake.position.copy(ck.home).lerp(hp,u); });
      if(Q){ const o=P.sj, u=o.u; o.visible=t>J0&&t<J0+6.9; if(o.visible){ o.position.copy(JC).add(V(0,.006*sin(t*1.6),0)); u.T.value=t; u.H.value=1.3*E(J0+.1,J0+2.0,t); u.W.value=E(J0+1.3,J0+2.4,t); u.F.value=E(J0+1.9,J0+3.5,t); u.D.value=E(J0+5.3,J0+6.8,t); u.cA.value.copy(CUP.a).add(V(0,.036,0)).sub(o.position); u.cM.value.copy(CUP.m).add(V(0,.036,0)).sub(o.position); } }
      if(Q&&t<A-1.6) follow(H,lv,t,2.5); else if(t<A-1.0) shot(H,[1.85,.2,-.25],0,26,1.8,1.45); else if(t>DONE+.8) follow(H,lv,t,2.6); else if(Q&&t>J0-.3&&t<J0+6.5) shot(H,[TB[0]-.01,.38,TB[1]-.18],-2,10,1.04,1.04); else shot(H,[TB[0]+.02,.24,TB[1]-.22],-4,t>A+.6&&t<PB?24:17,1.14,.94); },
    end(H){ const P=H.props; if(P?.set) P.set.visible=true; if(P?.stool) P.stool.position.z=P.sz; camOff(); } }); }
entry.soft=true;
/* 引擎會直接改到 look、hands 回傳的座標 → 一律給一份複製的，不然共用的點（遞東西的位置…）會越飄越遠 */
const safe=f=>typeof f==='function'?(...a)=>{ const v=f(...a); return v?.isVector3?v.clone():v; }:f, own=fn=>{ const g=info=>{ const d=fn(info); for(const k of KS){ d.look[k].forEach(q=>{ q[1]=safe(q[1]); }); d.hands[k].forEach(L=>L.forEach(q=>{ q[2]=safe(q[2]); })); } return d; }; if(fn.soft) g.soft=true; return g; };
export const TEA={xTea:own(entry),xTeaGo:own(walkIn),xTeaWait:own(wait),xTeaDry:own(dry),xTeaRoast:own(roast),xTeaRoll:own(roll),xTeaDrink:own(i=>drink(i)),xTeaQuick:own(i=>drink(i,true))};
