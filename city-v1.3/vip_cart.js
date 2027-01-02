/* 12-31 菜園推車（家長同意的分鏡）：採完待機 → 小朋友點推車 → 小跑步過去，輪流放進右邊的空袋子（往上疊）→ 小花
   → 三袋都滿：倉庫有提示特效，點倉庫 → 兩人推進倉庫，門滑開、關上 → 超開心。一直沒點就一直等，不自己做下去。
   整趟流程（12-31 12:53 家長）：進菜園在入口搖晃待機，四種菜都有提示特效（倉庫、推車先沒有）→ 點哪一種就做哪一種，做的時候其他提示都收掉
   → 採完推車才出現提示 → 放好在推車旁搖晃待機，菜園又出現提示 → … 三袋滿了，換倉庫出現提示。
   withCart(動作, 設定)：接在原本採收動作的 hold 後面。位置都寫菜園座標（lot），st() 換成舞台座標。
   第幾袋＝globalThis.__cartN（0～2），放好才加一；推進倉庫後歸零。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { actSwap, actGo } from './vip_xmas_acts.js?v=bakery0102c';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min,hypot}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), D2=PI/180, OUT={m:-1,a:1};
const CX=-1.638, CZ=.62, SLOT=[.055,-.115,-.285], SX=CX+.082, FLOOR=.239, JOG=.42, FULL='carrot3 tomato'.split(' ');
export const cartN=()=>min(2,globalThis.__cartN||0);
const len=L=>L.slice(1).reduce((s,p,i)=>s+hypot(p[0]-L[i][0],p[1]-L[i][1]),0);

/* ---------- 提示特效（12-31 13:02 家長）：一圈淡淡的暖黃光「框住」可以點的東西，慢慢呼吸；不要小木星、不要懸空的東西，也不要星光（13:13） ---------- */
let flowT=null; const flowerTex=()=>{ if(flowT) return flowT; const c=document.createElement('canvas'); c.width=c.height=96; const g=c.getContext('2d'); g.translate(48,48); for(let i=0;i<5;i++){ g.save(); g.rotate(i*PI*.4); g.beginPath(); g.ellipse(0,-23,14,19,0,0,7); g.fillStyle='#f7a3bd'; g.fill(); g.lineWidth=2.5; g.strokeStyle='#ec7fa2'; g.stroke(); g.restore(); } g.beginPath(); g.arc(0,0,11,0,7); g.fillStyle='#ffd766'; g.fill(); flowT=new THREE.CanvasTexture(c); flowT.colorSpace=THREE.SRGBColorSpace; return flowT; };
/* 光框：rect=[左,右,上,下] 圓角長方形，中間最亮、往兩邊淡掉。map 把平面上的點換成立體位置 */
/* 任意形狀的底座（家長 01-01：框要照底座的形狀）：poly＝轉角點 [[x,z],…]，順序是「前右→前左→後左→後右」那個方向；光在外面 rad 遠，凸角圓、凹角直接轉 */
function polyPts(P){ const out=[], N=P.length; for(let i=0;i<N;i++){ const A=P[(i+N-1)%N], B=P[i], C=P[(i+1)%N], nm=(p,q)=>{ const x=q[0]-p[0], z=q[1]-p[1], l=hypot(x,z); return [z/l,-x/l]; }, u=nm(A,B), v=nm(B,C), cr=u[0]*v[1]-u[1]*v[0], dt=u[0]*v[0]+u[1]*v[1];
  if(cr<0){ const k=1/(1+dt); out.push([B[0],B[1],(u[0]+v[0])*k,(u[1]+v[1])*k]); } else { const t0=Math.atan2(u[1],u[0]), w=Math.atan2(cr,dt), n=max(1,Math.ceil(w/.22)); for(let j=0;j<=n;j++) out.push([B[0],B[1],cos(t0+w*j/n),sin(t0+w*j/n)]); } } return out; }
function frameGeo(rect,rad,wide,map,poly){ const [a,b,c,d]=rect, pts=poly?polyPts(poly):[], n=7; if(!poly) for(const [x,z,q] of [[b-rad,d-rad,0],[a+rad,d-rad,1],[a+rad,c+rad,2],[b-rad,c+rad,3]]) for(let i=0;i<=n;i++){ const t=(q+i/n)*PI/2; pts.push([x,z,cos(t),sin(t)]); }
  const off=[-.75,-.20,.12,.42,1], al=[0,.85,1,.45,0], P=[], C=[], I=[], N=pts.length, M=off.length; for(let i=0;i<=N;i++){ const [x,z,u,v]=pts[i%N]; for(let k=0;k<M;k++){ const R=rad+off[k]*wide; P.push(...map(x+u*R,z+v*R)); C.push(1,.86,.52,al[k]); } }
  for(let i=0;i<N;i++) for(let k=0;k<M-1;k++){ const p=i*M+k; I.push(p,p+M,p+1,p+1,p+M,p+M+1); } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(C,4)); g.setIndex(I); return {g,at:u=>{ const L=pts.map(([x,z,p,q])=>[x+p*rad,z+q*rad]); L.push(L[0]); let d=u*len(L); for(let i=1;i<L.length;i++){ const D=hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]); if(d<=D){ const w=d/(D||1); return V(...map(L[i-1][0]+(L[i][0]-L[i-1][0])*w,L[i-1][1]+(L[i][1]-L[i-1][1])*w)); } d-=D; } return V(...map(...L[0])); }}; }
export const flat=y=>(x,z)=>[x,y,z], up=z=>(x,y)=>[x,y,z];
export function makeHint(o){ const g=new THREE.Group(), f=frameGeo(o.rect,o.rad,o.wide,o.map,o.poly), glow=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide,toneMapped:false}), m=new THREE.Mesh(f.g,glow); m.renderOrder=3; g.add(m);
  const line=new THREE.MeshBasicMaterial({color:'#ffdf94',side:THREE.BackSide,transparent:true,opacity:0,depthWrite:false}), shell=new THREE.Group(); for(const q of o.hull||[]){ const c=q.clone(true); c.traverse(n=>{ if(n.isMesh){ n.material=line; n.castShadow=n.receiveShadow=false; } }); shell.add(c); } g.add(shell);
  g.visible=false; return {...o,g,f,glow,line,shell}; }
export function hintAt(F,w,s,burst){ const b=.5-.5*cos(s*2*PI/2.8), hit=burst>0&&burst<1?1-burst:0, a=max(w,hit); F.g.visible=a>.01; if(!F.g.visible) return;
  F.glow.opacity=min(1,w*(.50+.38*b)+hit*.5); F.line.opacity=min(.9,w*(.34+.26*b)+hit*.35);
  F.shell.children.forEach(o=>{ o.userData.p0??=o.position.clone(); o.userData.s0??=o.scale.clone(); const k=1.028+.008*b; o.scale.copy(o.userData.s0).multiplyScalar(k); o.position.copy(o.userData.p0).lerp(F.center,1-k); });
}

/* ---------- 菜園裡可以點的東西 ---------- */
export const CROPS={
  tomato:{acts:['xPickTomato'],stage:[-.20,.68,0],group:'採番茄',rect:[-.60,1.55,.03,.60],area:[-.62,1.57,.02,.62]},
  carrot:{acts:['xPickCarrot','xPickCarrot2'],stage:[-.25,-.74,0],group:'拔紅蘿蔔',rect:[-.60,1.55,-.63,-.055],area:[-.62,1.57,-.68,.02]},
  pumpkin:{acts:['xPickPumpkin','xPickPumpkin2'],stages:[[-.294,.80,0],[-.1215,.80,0]],group:'拔南瓜',rect:[-.60,.745,.90,1.50],area:[-.62,.70,.90,1.52]},
  eggplant:{acts:['xPickEggplant'],stage:[.76,.80,-15*D2],group:'採茄子',rect:[.745,1.55,.90,1.50],area:[.70,1.57,.90,1.52]}};
/* 12-31 澆水：只有在入口（整趟還沒開始）可以點水井；點了整園澆完就走出菜園 */
const WELL={rect:[1.11,1.89,-2.14,-1.35],at:[1.50,.45,-1.60],size:[.62,.90,.80]};
let atGate=false;
/* 12-31 麥子→麵粉（只有 Lv2）：在入口、推車還是空的時候可以點麥田；點了一趟磨出三袋，一次放滿推車 */
const WHEAT={rect:[.24,1.82,1.76,2.56],at:[1.02,.30,2.16],size:[1.55,.55,.80]}, canWheat=lot=>!!lot.getObjectByName('收麥子')&&cartN()===0;
export const setMode=m=>{ mode=m; };
/* Lv1 只有番茄、紅蘿蔔；水井澆水只有 Lv2（拔南瓜只有 Lv2 有，用它分等級） */
const crops=lot=>Object.entries(CROPS).filter(([,C])=>lot.getObjectByName(C.group)), canWater=lot=>!!lot.getObjectByName('拔南瓜');
const times={};   // 南瓜、紅蘿蔔有兩個版本，輪流
let mode='';      // 現在在等點什麼：crops 菜園、cart 推車、barn 倉庫、''＝動作中，都不能點
export const gardenMode=()=>mode;
export function pickCrop(kind){ const C=CROPS[kind], H=HH(); if(kind==='water'){ if(mode!=='crops'||!atGate||!H||H.next) return false; mode=''; atGate=false; H.picked={kind,t:H.holdT||0}; actSwap('xWater',[0,0,0],.40); return true; } if(kind==='wheat'){ if(mode!=='crops'||!atGate||cartN()||!H||H.next) return false; mode=''; atGate=false; H.picked={kind,t:H.holdT||0}; actSwap('xWheat',[0,0,0],.40); return true; } if(mode!=='crops'||!C||!H||H.next) return false; const i=(times[kind]||0)%C.acts.length; times[kind]=i+1; mode=''; H.picked={kind,t:H.holdT||0}; actSwap(C.acts[i],C.stages?.[i]||C.stage,.40); return true; }
/* 點一下畫面：ray 是世界座標的射線，lot 是菜園那塊地 */
export function gardenTap(ray,lot,say=(k,run)=>run()){ const start=k=>{ say(k,()=>{ mode=''; actGo(); }); return true; }, pick=k=>{ if(mode!=='crops'||((k==='water'||k==='wheat')&&!atGate)) return false; say(k,()=>pickCrop(k)); return true; };   /* say＝先跳小卡片再開始 */ if(!mode||!lot) return false; const box=n=>{ const o=lot.getObjectByName(n); return o&&ray.intersectsBox(new THREE.Box3().setFromObject(o).expandByScalar(.10)); };
  if(mode==='mill'){ const b=new THREE.Box3().setFromCenterAndSize(lot.localToWorld(V(2.35,.75,0)),V(1.1,1.7,1.1)); if(!ray.intersectsBox(b)) return false; return start('mill'); }
  if(atGate&&canWheat(lot)&&ray.intersectsBox(new THREE.Box3().setFromCenterAndSize(lot.localToWorld(V(...WHEAT.at)),V(...WHEAT.size)))) return pick('wheat');
  if(mode==='cart'){ if(!box('菜園推車')) return false; return start('cart'); } if(mode==='barn'){ const p=lot.localToWorld(V(-1.65,.5,-1.6)), b=new THREE.Box3().setFromCenterAndSize(p,V(1.7,1.4,1.8)); if(!ray.intersectsBox(b)&&!box('倉庫門')) return false; return start('barn'); }
  if(atGate&&canWater(lot)){ const s=V(...WELL.size), b=new THREE.Box3().setFromCenterAndSize(lot.localToWorld(V(...WELL.at)),s); if(ray.intersectsBox(b)) return pick('water'); }
  const q=ray.intersectPlane(new THREE.Plane(V(0,1,0),-lot.localToWorld(V(0,.20,0)).y),V()); if(!q) return false; const p=lot.worldToLocal(q); let best=null, bd=.45; for(const [k,C] of crops(lot)){ const [a,b,c,d]=C.area, dx=max(a-p.x,0,p.x-b), dz=max(c-p.z,0,p.z-d), D=hypot(dx,dz); if(D<bd){ bd=D; best=k; } } return best?pick(best):false; }
/* 南瓜和茄子種在同一塊土上：兩個框中間那一邊要放在土上面，才看得出是兩塊 */
const soil=(x,z)=>[x,x>.62&&x<.88&&z>.955&&z<1.445?.172:.062,z];
function cropHints(lot){ return crops(lot).map(([k,C])=>{ const h=makeHint({rect:C.rect,rad:.09,wide:.085,map:soil}); h.kind=k; lot.add(h.g); return h; }); }   // 一圈光框住整塊菜園
function runHints(L,h,on){ const p=h.picked; for(const F of L){ const s=h.hT||0; if(!p) hintAt(F,on?E(.2,1.3,s):0,s,0); else { const u=(h.pt=(h.pt||0)); hintAt(F,max(0,1-u/.3),s,F.kind===p.kind?u/.4+.01:0); } } }
/* 兩個人走同一條路：後面那個人要晚幾秒出發，才不會靠太近 */
export function lag(p1,p2,v=JOG,lo=.35){ const at=(L,d)=>{ if(d<=0) return L[0]; for(let i=1;i<L.length;i++){ const D=hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]); if(d<=D){ const u=d/D; return [L[i-1][0]+(L[i][0]-L[i-1][0])*u,L[i-1][1]+(L[i][1]-L[i-1][1])*u]; } d-=D; } return L.at(-1); };
  const T=(len(p1)+len(p2))/v+4; let bg=lo, bd=0; for(let g=lo;g<4.5;g+=.1){ let m=9; for(let t=0;t<T;t+=.05){ const a=at(p1,t*v), b=at(p2,(t-g)*v); m=min(m,hypot(a[0]-b[0],a[1]-b[1])); } if(m>=.345) return g; if(m>bd+.004){ bd=m; bg=g; } } return bg; }
/* 從現在站的地方走到要採的菜旁邊 */
/* 入口：Avery 站右邊，先往前走再繞到左邊，不會穿過市長；推車旁：先往右離開推車，再往上或往下 */
const routeTo=(p,side,k)=>{ if(p[1]>1.6) return [...(k==='a'?[[-.36,1.96]]:[]),[-.86,1.72],[-1.06,1.30],...(side>0?[[-1.02,.80],[-.80,.77]]:[[-1.04,.55],[-1.02,-.10],[-.96,-.40],[-.78,-.66]])];
  const z=p[1]; return side>0?[[-.99,z+(z<.62?.10:0)],[-.95,.76],[-.80,.77]]:[[-.99,z-(z>.1?.10:0)],[-1.0,-.12],[-.95,-.42],[-.78,-.66]]; };
const WIDE=[[-.12,.12,.62],0,42,3.55,2.6];   // 菜園全景（等小朋友選的時候）

/* cfg：o 舞台原點、r 舞台方向、side 從南邊來 1／北邊來 -1、via 走過去經過的點、mode two 各拿一個｜one 市長拿｜basket 籃子、kind 放進袋子的種類、items(P) 手上的東西、start(P,H) 東西現在在哪裡 */
export function withCart(make,cfg){ const f=()=>deliver(make(),cfg); f.soft=true; return f; }
function deliver(d,C){
  const flour=C.mode==='flour', n=flour?0:cartN(), last=flour||n===2, H0=d.hold, off=d.preHolds?.length||0, c=cos(C.r||0), s=sin(C.r||0), r=C.r||0, S0=C.side;
  const st=([x,z])=>{ const a=x-C.o[0], b=z-C.o[1]; return [a*c-b*s,a*s+b*c]; }, lot=([x,z])=>[C.o[0]+x*c+z*s,C.o[1]-x*s+z*c], st3=(x,y,z)=>{ const [a,b]=st([x,z]); return V(a,y,b); }, Y=a=>a-r;
  /* 原本採收動作在待機以後的安排都拿掉，換成下面的 */
  /* 從入口或推車旁邊接著過來：Avery 先走，市長跟在後面 */
  const ARR0=d.t0||0, src=globalThis.__actFrom, preRuns={m:[],a:[]}; let preW=null; if(src&&!C.ownEntry){ const T0=d.t0||0, to={}, P1={}; for(const k of ['m','a']){ to[k]=[...d.move[k][0]]; P1[k]=[[src[k][0],src[k][1]],...routeTo(src[k],S0,k),lot([to[k][0],to[k][1]])]; } const g=lag(P1.a,P1.m), ta=len(P1.a)/JOG+.25, tm=g+len(P1.m)/JOG+.25, Tw=max(ta,tm), z=T0-Tw;
    for(const [k,a,b] of [['a',z,z+ta],['m',z+g,z+tm]]){ d.move[k].splice(0,1,[...st([src[k][0],src[k][1]]),Y(src[k][2])],{t0:a,t1:b,curve:P1[k].map(st),yaw:to[k][2],steady:true}); preRuns[k].push([a,b]); d.look[k].unshift([-99,null]); } d.t0=z; if(Tw-ta>.9) preW=['a',z+ta,T0]; else if(Tw-tm>.9) preW=['m',z+tm,T0]; }
  const cut=L=>L.filter(e=>(e.t0??e[0])<=H0+.01); for(const g of ['move','look','face','fx','nod','lean','squat','twist','tilt','jump']) if(d[g]) for(const k in d[g]) d[g][k]=cut(d[g][k]); for(const k in d.hands) d.hands[k]=d.hands[k].map(cut); d.jump??={m:[],a:[]}; d.nod??={m:[],a:[]}; d.lean??={m:[],a:[]}; d.squat??={m:[],a:[]};
  const end0=k=>{ const e=d.move[k].at(-1); return e.length>4?lot([e[2],e[3]]):lot([e[0],e[1]]); }, at0={m:end0('m'),a:end0('a')}, now=k=>at0[k];
  const two=C.mode==='two'||flour, bask=C.mode==='basket', sz=CZ+SLOT[n], P=[CX+(flour?.405:.305),sz], Q=[CX+(flour?.43:.345),sz+S0*.35], R=[CX+.320,sz-S0*.36], FACE=-PI/2;
  const M=d.move, L=d.look, H=d.hands, F=d.face, X=d.fx, W={m:[],a:[]}, runs=preRuns, go=(k,t0,pts,yaw,v=JOG,run=1)=>{ const t1=t0+len(pts)/v+.25; M[k].push({t0,t1,curve:pts.map(st),yaw:Y(yaw),steady:true}); if(run) runs[k].push([t0,t1]); return t1; };
  const sackP=()=>st3(SX,FLOOR+.10,sz), G1=H0+(two?.35:1.15), pm=[now('m'),...C.via,flour?[P[0],.42]:P], pa=[now('a'),...(flour?C.via:S0>0?[C.via[0],[-.98,max(.82,sz+.24)]]:C.via),Q];
  const A1=go('m',G1,pm,FACE), AQ=go('a',G1+lag(pm,pa),pa,FACE);
  const Lm=A1+.05, Dm=Lm+.85, dropN=bask?3:flour?2:1, DmE=Dm+(dropN-1)*(flour?.35:.20)+.25, az=sz;
  let Da=0, La=0; const IN1=CX+.325; if(two){ if(flour) M.m.push([Lm+.24,Lm+.64,...st([IN1,.42]),Y(FACE),1]); M.m.push([DmE+.15,DmE+1.0,...st(R),Y(-PI/2-S0*.35),1]); const A2=DmE+.75; M.a.push([A2,A2+.95,...st([P[0]+.004,az]),Y(FACE),1]); La=max(A2+.95,AQ+.3)+.05; Da=La+.80; if(flour) M.a.push([La+.12,La+.60,...st([IN1,az]),Y(FACE),1]); }
  const SEE=(two?Da+.25:DmE)+.35, DONE=SEE+2.1, HOP=bask?DONE:null, H2=DONE+(bask?2.0:.7), IDLE=!last;
  /* 看哪裡 */
  for(const k of ['m','a']){ const mine=k==='m'; L[k].push([H0+.05,()=>st3(CX,.35,CZ)],[G1+.6,null],[(mine?A1:AQ)-.4,sackP],[SEE+.55,'mate'],[SEE+1.5,()=>HH().front(k,0,.64,1.5)]); F[k].push([H0,'smile'],[SEE+.6,'laugh'],[DONE,'smile']); X[k].push([SEE+.6,'flower',null,3]); d.nod[k].push([H0+.02,H0+.2,H0+.22,H0+.45,.10]); }
  if(two) L.m.push([DmE+.6,()=>HH().props.K.pos[1]?.clone()||sackP()],[Da+.3,sackP],[SEE+.55,'mate'],[SEE+1.5,()=>HH().front('m',0,.64,1.5)]), L.m.sort((a,b)=>a[0]-b[0]);
  W.a.push([AQ+.15,two?DmE+.70:SEE+.2]); if(two) W.m.push([DmE+1.05,Da+.2]);
  /* 放：市長踮腳往前伸；Avery 比較矮，跳一下放進去 */
  d.lean.m.push([Lm+.1,Lm+.6,DmE,DmE+.5,.26]); if(two){ d.lean.a.push([La+.1,La+.55,Da+.1,Da+.5,.16]); d.squat.a.push([La+.12,La+.36,La+.38,La+.54,.30],[Da+.18,Da+.32,Da+.36,Da+.62,.22]); d.jump.a.push([La+.42,La+.70,Da-.02,Da+.26,1.05]); }
  const toe=d.toe; d.toe=(k,t)=>(k==='m'?.045*IN(Lm+.15,Lm+.6,DmE,DmE+.35,t):0)+(toe?.(k,t)||0);
  /* 手 */
  const hold=(k,i,j)=>t=>{ const K=HH().props.K, p=K.pos[j]; if(!p) return HH().front(k,(i?-1:1)*.1,.38,.22); const y=HH().pos(k,t).yaw, w=K.wide, g=i?-1:1; return p.clone().add(V(g*w*cos(y)-.012*sin(y),K.low,-g*w*sin(y)-.012*cos(y))); };
  /* 麵粉袋：一手一袋（Avery 兩手一袋），手扶在靠自己這一側；袋子往下掉時手留在邊板上方放開，不伸進推車 */
  const holdF=(k,i,j,D)=>t=>{ const K=HH().props.K, p=K.it?.[j]?.position, g=i?-1:1; if(!p) return HH().front(k,g*.1,.38,.22); const yw=HH().pos(k,t).yaw, sx=g*(k==='m'?.022:.046), q=p.clone().add(V(-sin(yw)*.050+cos(yw)*sx,.004,-cos(yw)*.050-sin(yw)*sx)); if(t>=D-.05) q.y=max(q.y,K.hov||.45); else K.hov=q.y; return q; };
  if(flour){ for(const [k,i,j,a,b] of [['m',1,0,Lm,Dm],['m',0,1,Lm+.35,Dm+.35],['a',0,2,La,Da],['a',1,2,La,Da]]) H[k][i].push([k==='m'?A1-1.1:a-.9,k==='m'?A1-.6:a-.5,holdF(k,i,j,b)],[b,b+.30,null]); }
  else if(two){ for(const [k,j,a,b] of [['m',0,Lm,Dm],['a',1,La,Da]]) for(const i of [0,1]) H[k][i].push([a,a+.10,hold(k,i,j)],[b+.04,b+.45,null]); }
  else { for(const i of [0,1]){ H.a[i].push([H0+.55,H0+1.0,null]); H.m[i].push([H0+.10,H0+.60,hold('m',i,0)]); H.m[i].push(bask?[DONE+.35,DONE+.8,null]:[Dm+.04,Dm+.45,null]); } M.m.push([H0+.02,H0+.6,...st(now('m')),Y((()=>{ const [a,b]=now('m'), [e,f]=now('a'); return Math.atan2(e-a,f-b); })()*.7)]); M.m.sort((a,b)=>(a.t0??a[0])-(b.t0??b[0])); M.m.unshift(...M.m.splice(M.m.findIndex(e=>e.length===3),1));   /* 起點一定放最前面 */ }
  /* ---------- 三袋都滿：推進倉庫 ---------- */
  const slow=[]; let T={}, SEC=H2+1, exit=[[-1.10,1.05],[-1.06,1.50],[-.50,2.25],[0,2.95]];
  const handZ=CZ+.49, IN_Z=2.24, bx={m:CX-.158,a:CX+.158};
  if(last){ const pm0=two?R:P, pa0=flour?[IN1,sz]:two?P:Q, t=H2+.35;
    const B1=go('m',t,[pm0,[CX+.66,pm0[1]+.04],[CX+.55,1.12],[CX+.18,1.42],[bx.m,1.36],[bx.m,handZ]],PI), B2=(()=>{ const p1=[pm0,[CX+.66,pm0[1]+.04],[CX+.55,1.12],[CX+.18,1.42],[bx.m,1.36],[bx.m,handZ]], p2=[pa0,[CX+.52,max(.80,pa0[1])],[CX+.40,1.28],[bx.a,1.32],[bx.a,handZ]]; return go('a',t+lag(p1,p2),p2,PI); })(), B=max(B1,B2);
    const PS=B+1.35, PE=go('m',PS,[[bx.m,handZ],[bx.m,handZ-IN_Z]],PI,.27,0); go('a',PS,[[bx.a,handZ],[bx.a,handZ-IN_Z]],PI,.27,0);
    const OUTT=PE+1.05; for(const k of ['m','a']) M[k].push([PE+.25,PE+1.0,...st([bx[k],handZ-IN_Z]),Y(OUT[k]*.05)]);
    const e1=go('m',OUTT,[[bx.m,handZ-IN_Z],[bx.m-.01,-.95],[bx.m-.03,-.46]],10*D2,.26,0); go('a',OUTT,[[bx.a,handZ-IN_Z],[bx.a+.01,-.95],[bx.a+.03,-.44]],10*D2,.26,0);
    const CL=e1-.1, JOY=CL+1.35; SEC=JOY+3.0; exit=[[-1.12,.20],[-1.06,1.50],[-.50,2.25],[0,2.95]];
    T={B,PS,PE,OUTT,e1,CL,JOY};
    slow.push([PS,PE],[OUTT,e1]);   // 12-31 13:16 家長：推車時腳步太快 → 步伐大一點、慢一點（步幅照走的距離，腳不會打滑）
    for(const k of ['m','a']){ const bar=(i,t)=>{ const g=HH().props.K.G, y=.155+(i?0:.004); return HH().S.worldToLocal(g.localToWorld(V(OUT[k]*.150,y+.012,i?.345:.385))); };
      for(const i of [0,1]) H[k][i].push([B-.05,B+.45,t=>bar(i,t)],[PE+.10,PE+.5,null]);
      L[k].push([DONE+.1,'mate'],[H2+.05,()=>st3(CX,.35,CZ)],[H2+1.2,null],[B+.35,'mate'],[B+1.0,null],[PE+.2,null],[OUTT+.8,()=>HH().front(k,0,.62,1.5)],[CL+.1,'mate'],[JOY+1.2,()=>HH().front(k,0,.64,1.5)]);
      d.nod[k].push([B+.55,B+.8,B+.82,B+1.1,.12]); d.lean[k].push([PS-.2,PS+.4,PE-.3,PE+.2,.17]); F[k].push([PS,'focus'],[PS+2.4,'smile'],[JOY-.05,'laugh'],[JOY+2.6,'smile']); X[k].push([JOY,'joystar',[0,1]]); }
    const hop=d.hop; d.hop=(k,t)=>{ const z=lot([HH().pos(k,t).x,HH().pos(k,t).z])[1]; return (hop?.(k,t)||0)+(t>PS&&t<CL?.032*(1-THREE.MathUtils.smoothstep(z,-1.0,-.93)):0); }; }
  /* 放好了：在推車旁邊搖晃待機，等小朋友點下一塊菜園（滿了就等他點倉庫） */
  for(const k of ['m','a']){ W[k].push([DONE+(bask?1.35:.05),H2+.4]); if(IDLE) L[k].push([DONE+.1,()=>{ const u=((HH().hT||0)+(k==='m'?0:2.4))%7.2; return u<2.4?HH().front(k==='m'?'a':'m',0,.61,.05):u<5?HH().front(k,0,.64,1.5):st3(-.3,.2,.6); }]); }
  if(preW) W[preW[0]].push([preW[1],preW[2]]);
  /* ---------- 合起來 ---------- */
  const sway=d.sway, run=d.run, actor=d.actor, build=d.build, props=d.props, end=d.end;
  d.holds=[...(d.preHolds||[]),H0,H2]; d.seconds=SEC; d.hopEnd=HOP; d.camF??=1.7; d.leanMax=max(d.leanMax||0,.42);
  d.sway=(k,t)=>{ if(preW&&k===preW[0]&&t>preW[1]&&t<preW[2]) return [IN(preW[1],preW[1]+.4,preW[2]-.4,preW[2],t),t-preW[1]]; if(t<=H0) return sway?.(k,t); const w=sway?.(k,H0); if(w&&t<H0+.35) return [w[0]*(1-E(H0,H0+.35,t)),w[1]+t-H0]; for(const [a,b] of W[k]) if(t>a&&t<b) return [IN(a,a+.5,b-.5,b,t),t-a+(HH().holdT||0)]; return null; };
  d.run=(k,t,q)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.30,b-.45,b-.05,t); for(const [a,b] of slow) if(t>a&&t<b) return .55*IN(a,a+.5,b-.7,b-.1,t)+.01; return run?.(k,t,q)||0; };
  d.actor=(k,t,A,h,K)=>{ if(t<=H0) return actor?.(k,t,A,h,K); if(k==='m'&&A.out.jupiter) aside(A.out,1-E(SEC-1.2,SEC-.2,t)); };
  d.build=(S,h,K)=>{ const p=build(S,h,K)||{}, G=h.lot?.getObjectByName('菜園推車'), U=G?.userData, door=h.lot?.getObjectByName('倉庫門'); p.K={G,U,door,pos:[],wide:C.wide||.075,low:C.low||0,done:false}; if(!G) return p;
    clearInterval(U.back); G.visible=true; G.scale.setScalar(1); G.position.set(...U.home); door?.userData.open(0); U.wheels.forEach(w=>w.rotation.x=0);
    for(let j=0;j<3;j++){ if(j>=n) U.clear(j); else if(!U.slots[j].crops.children.length) U.fill(j,FULL[j]); if(j<n) U.slots[j].crops.children.forEach(o=>o.visible=true); }
    p.K.fin=flour?[2,1,0].flatMap(j=>U.fill(j,'flour')):U.fill(n,C.kind); G.updateWorldMatrix(true,true);
    if(C.mode==='one'){ const I=new THREE.Group(), c0=p.K.fin.reduce((v,o)=>v.add(o.position),V()).multiplyScalar(1/p.K.fin.length); p.K.fin.forEach(o=>{ const q=o.clone(true); q.visible=true; q.position.sub(c0); I.add(q); }); I.visible=false; S.add(I); p.K.I=I; p.K.c0=c0; }
    const bag=U.slots[n]; const hull=[U.cart,...U.sacks.filter(q=>!flour||!U.slots.some(s=>s===q||s.bag===q.bag)).map(q=>{ const o=q.bag.clone(true); o.position.add(q.g.position); return o; })]; p.K.h1=makeHint({rect:[-.27,.27,-.45,.45],rad:.08,wide:.075,map:flat(.022),hull,center:V(0,.18,-.05)}); G.add(p.K.h1.g);   /* 推車：整台外圍描一圈＋地上一圈 */
    if(last&&door){ p.K.h2=makeHint({rect:[-3.35,3.25,-3.40,3.45],rad:.40,wide:.38,map:flat(.33)}); door.add(p.K.h2.g); } /* 倉庫：框建築物的底座（01-01 家長），原本框大門 */ p.K.h3=[]; if(last){ p.K.fl=[...Array(12)].map(()=>{ const q=new THREE.Sprite(new THREE.SpriteMaterial({map:flowerTex(),transparent:true,opacity:0,depthWrite:false,depthTest:false})); q.renderOrder=6; q.visible=false; G.add(q); return q; }); }
    return p; };
  const inS=o=>HH().S.worldToLocal(o.getWorldPosition(V()));
  d.props=(t,h,K0,p)=>{ if(!p.K.ended) props(min(t,H0),h,K0,p); const K=p.K, G=K.G; if(!G||!PP().m?.on||!PP().a?.on) return; const U=K.U, hs=h.S;
    if(flour&&!K.ended) U.slots.forEach(q=>{ const b=q.bag, s0=b.userData.s0??=b.scale.clone(), z=1-E(0,.45,t); b.visible=z>.08; b.scale.copy(s0).multiplyScalar(max(.02,z)); });   /* 點了麥田，推車上三個空袋子就先收掉（01-01 家長） */
    /* 提示特效 */
    const gn=(h.goN||0)-off, at1=t>=H0-.001&&!(gn>0), s1=h.hT||0; hintAt(K.h1,at1?E(.2,1.2,s1):(1-E(H0,H0+.3,t))*(t>=H0?1:0),at1?s1:1.3,t>H0?(t-H0)/.55:0);
    if(K.h2){ const at2=t>=H2-.001&&!(gn>1); hintAt(K.h2,at2?E(.2,1.2,s1):t>=H2?1-E(H2,H2+.3,t):0,at2?s1:1.3,t>H2?(t-H2)/.55:0); }
    if(IDLE&&t>=H2-.001){ if(!K.h3.length) K.h3=cropHints(K.G.parent); runHints(K.h3,h,true); }
    if(t>=H0-.001||!off) mode=h.holding&&!h.next?(!(gn>0)?'cart':last?'barn':'crops'):'';
    const wob=T0=>t>T0&&t<T0+1?-.10*Math.exp(-(t-T0)*5)*cos((t-T0)*20):0;
    if(t>=DONE+(bask?1.0:0)&&!K.ended){ K.ended=true; end?.(h,K0); if(p.bask) p.bask.visible=false; p.f?.forEach(o=>o.visible=false); if(K.I) K.I.visible=false; K.fin.forEach(o=>o.visible=true); }   /* 放好了，菜園的菜慢慢長回來 */
    if(t>H0&&!K.ended){
      const above=j=>inS(K.fin[j]).add(st3(C.o[0]+(flour?(j<2?.015:.045):.045),flour?.128:.13,C.o[1])), body=(k,v)=>hs.worldToLocal(PP()[k].body.localToWorld(v));
      /* 麵粉袋：先往上舉過邊板，再往裡移，最後拋物線放下去，不會穿過推車 */
      const flyF=(j,o,p0,q0,A,D,fin)=>{ const up=j<2?E(Lm,Lm+.36,t):E(A,A+.36,t), ov=j<2?E(Lm+.24,Lm+.64,t):E(A+.24,A+.64,t), v=min(1,max(0,(t-D)/.34)), a=above(j), f=inS(fin), x=V(p0.x+(a.x-p0.x)*ov,p0.y+(a.y-p0.y)*up,p0.z+(a.z-p0.z)*ov); if(v>0){ const w=1-(1-v)**3; x.set(a.x+(f.x-a.x)*w,a.y+(f.y-a.y)*v**3+.035*sin(PI*min(1,v*1.3))*(1-v),a.z+(f.z-a.z)*w); } o.position.copy(x); const qf=hs.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(fin.getWorldQuaternion(new THREE.Quaternion())); o.quaternion.copy(q0).slerp(qf,ov); return v>=1; };
      const fly=(j,o,p0,q0,A,D,fin)=>{ const u=E(A,A+.62,t), v=min(1,max(0,(t-D)/.22)), a=above(j), f=inS(fin), x=p0.clone().lerp(a,u); if(v>0){ x.x=a.x+(f.x-a.x)*v; x.z=a.z+(f.z-a.z)*v; x.y=a.y+(f.y-a.y)*v*v; } o.position.copy(x); const qf=hs.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(fin.getWorldQuaternion(new THREE.Quaternion())); o.quaternion.copy(q0).slerp(qf,u); return v>=1; };
      let bump=0;
      if(flour){ const it=C.items(p); K.it=it; [[Lm,Dm],[Lm+.35,Dm+.35],[La,Da]].forEach(([A,D],j)=>{ const o=it[j]; let ok=false; { /* 靠近推車前先舉高：市長兩袋改成左右各一袋 */ const m=j<2, w=m?E(A1-1.1,A1-.35,t):E(La-.9,La-.15,t), yw=h.pos(m?'m':'a',t).yaw, sd=m?(j?.062:-.062):0; const fw=m?.045:.02; o.position.x+=(cos(yw)*sd+sin(yw)*fw)*w; o.position.z+=(-sin(yw)*sd+cos(yw)*fw)*w; o.position.y+=(m?(j?.146:.238):.15)*w; }
        if(t>(j<2?Lm:A)){ ok=flyF(j,o,o.position.clone(),o.quaternion.clone(),A,D,K.fin[j]); o.visible=!ok; K.fin[j].visible=ok; } bump+=wob(D+.22)*.5; }); K.pos[0]=it[0].position.clone().add(it[1].position).multiplyScalar(.5); K.pos[1]=it[2].position.clone(); }
      else if(two){ C.items(p).forEach((o,j)=>{ const A=j?La:Lm, D=j?Da:Dm; if(!o) return; if(t>A){ const ok=fly(j,o,o.position.clone(),o.quaternion.clone(),A,D,K.fin[j]); o.visible=!ok; K.fin[j].visible=ok; } K.pos[j]=o.position.clone(); bump+=wob(D+.22); }); }
      else if(C.mode==='one'){ K.from??=C.start(p,h); C.hide(p); const o=K.I, base=K.from.clone().lerp(body('m',V(...C.hold)),E(H0+.10,H0+1.0,t)), f0=V().copy(K.c0), A=Lm, D=Dm, u=E(A,A+.62,t), v=min(1,max(0,(t-D)/.22)), f=hs.worldToLocal(U.slots[n].crops.localToWorld(f0)), a=f.clone().add(st3(C.o[0]+.045,.13,C.o[1])), x=base.clone().lerp(a,u); if(v>0) x.lerpVectors(a,f,v).y=a.y+(f.y-a.y)*v*v;
        const q=hs.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(U.slots[n].crops.getWorldQuaternion(new THREE.Quaternion())); o.position.copy(x); o.quaternion.copy(q); o.visible=v<1; K.fin.forEach(q=>q.visible=v>=1); K.pos[0]=x.clone(); bump=wob(D+.22); }
      else { const B=p.bask, F0=C.items(p); B.updateMatrix(); const inv=B.matrix.clone().invert(), rel=F0.map(o=>[o.position.clone().applyMatrix4(inv),o.quaternion.clone().premultiply(B.quaternion.clone().invert())]);
        const w=E(H0+.15,H0+1.0,t), up=IN(Lm,Lm+.6,DmE+.25,DmE+.8,t), yaw=h.pos('m',t).yaw, bm=body('m',V(0,.235,.315)), tip=st3(SX+.060,FLOOR+.205,sz), x=B.position.clone().lerp(bm,w).lerp(tip,up); B.position.copy(x); const e=new THREE.Euler(0,yaw,0,'YXZ'), q1=new THREE.Quaternion().setFromEuler(e), til=1.55*IN(Lm+.45,Dm+.05,DmE+.05,DmE+.55,t); q1.multiply(new THREE.Quaternion().setFromAxisAngle(V(1,0,0),til)); B.quaternion.slerp(q1,w); B.updateMatrix();
        const gone=1-E(DONE+.45,DONE+.85,t); K.pos[0]=V(0,.055,0).applyMatrix4(B.matrix); F0.forEach((o,j)=>{ const D=Dm+j*.20, o0=rel[j][0].applyMatrix4(B.matrix), v=min(1,max(0,(t-D)/.26)), f=inS(K.fin[j]); o.quaternion.copy(rel[j][1]).premultiply(B.quaternion); if(v>0){ K['o'+j]??=o0.clone(); const a=K['o'+j]; o.position.lerpVectors(a,f,v); o.position.y=a.y+(f.y-a.y)*v*v+.03*sin(PI*v); } else o.position.copy(o0); o.visible=v<1; K.fin[j].visible=v>=1; bump+=wob(D+.26)*.6; }); B.scale.multiplyScalar(max(1e-4,gone)); B.visible=gone>.01; }
      if(!flour) U.slots[n].bag.scale.y=.74*(1+bump); }
    if(t>=DONE&&!K.done){ K.done=true; globalThis.__cartN=last?0:n+1; }
    /* 三袋都滿了：推車周圍冒出小花，輕輕往上飄（12-31 13:16 家長） */
    K.fl?.forEach((q,i)=>{ const u=(t-SEE-.35-i*.09)/1.9; q.visible=u>0&&u<1; if(!q.visible) return; const a=i*2.4, w=(i*.618)%1, e=w<.62; q.position.set(e?-.27-.06*u:-.24+.34*((i*.37)%1),.17+.05*(i%3)+(e?.17:.13)*u,e?-.42+.86*(w/.62):.30+.07*u);   /* 沿著推車左邊和把手那一側，不從兩個人的臉前面飄過 */ q.material.opacity=E(0,.15,u)*(1-E(.6,1,u)); q.material.rotation=a+u*1.1; q.scale.setScalar((.070+.022*(i%3))*(.5+.5*E(0,.25,u))); });
    /* 推車、輪子、門 */
    if(last&&t>H2){ const z=lot([h.pos('m',t).x,h.pos('m',t).z])[1], dz=t<T.PS?0:t>T.PE?IN_Z:handZ-z, zz=CZ-dz; G.position.set(U.home[0],U.home[1]+.032*(1-THREE.MathUtils.smoothstep(zz,-.90,-.80)),zz); U.wheels.forEach(w=>w.rotation.x=-dz/w.userData.r); K.door?.userData.open(IN(T.B+.15,T.B+1.45,T.CL,T.CL+1.3,t)); }
    shoot(t,h,K); };
  /* ---------- 鏡頭：待機時人和推車都看得到，之後跟著 ---------- */
  const mid=()=>{ const a=now0.m, b=now0.a; return (a[0]+b[0])/2; }, now0={m:pm[0],a:pa[0]}, px=mid(), pz=(pm[0][1]+pa[0][1])/2;
  const A0=d.t0||0, mx0=st3(0,0,0), HV=[[(px),.27,pz],r/D2,22,1.22,.98];
  const SH=[...(d.shots||[[A0-99,...HV]]),d.shots?[H0-.02,null]:[H0-.02,...HV],[H0,[(px+CX+(S0>0?.05:-.20))/2,.24,(pz+CZ)/2],S0>0?10:16,30,Math.abs(px-CX)+(S0>0?.72:1.10),.9],[G1+.2,null],[A1+.1,[CX+.24,.29,sz],-46,24,1.15,.95]];
  if(IDLE) SH.push([H2-.01,null],[H2,...WIDE]);
  if(last) SH.push([H2-.01,null],[H2,[-1.35,.35,-.05],8,24,2.1,1.6],[H2+.3,null],[T.B-.6,[CX+.05,.28,.80],56,22,1.25,1.0],[T.PS+.4,null],[T.PE-1.2,[CX+.05,.30,-.60],38,18,1.45,1.05],[T.PE+.6,null],[T.CL,[CX,.32,-.50],10,18,1.10,1.0]);
  const G3=[]; { let q=null; for(const e of SH){ if(e[1]) q=e; G3.push([e[0],...q.slice(1)]); } }
  /* 從上一個畫面慢慢轉過來 */
  const prev=src?globalThis.__shot:null;
  function shoot(t,h,K){ const c=globalThis.__actClose??={k:0,at:V()}; let i=0; while(i<G3.length-1&&t>=G3[i+1][0]) i++; const A=G3[i], B=G3[min(i+1,G3.length-1)], u=B===A?0:B[0]-A[0]<.05&&B[0]>=H0-.001?(t>=B[0]-.001?E(.1,1.8,h.hT||0):0):E(A[0],B[0],t), mx=(a,b)=>a+(b-a)*u, L0=K.G.parent, at=V(mx(A[1][0],B[1][0]),mx(A[1][1],B[1][1]),mx(A[1][2],B[1][2])), Z=[[at.x,at.y,at.z],mx(A[2],B[2]),mx(A[3],B[3]),mx(A[4],B[4]),mx(A[5],B[5])], w0=prev?E(A0+.1,A0+2.0,t):1, bl=(a,b)=>a+(b-a)*w0; if(w0<1){ Z[0]=Z[0].map((v,i)=>bl(prev[0][i],v)); for(let i=1;i<5;i++) Z[i]=bl(prev[i],Z[i]); } if(src&&t<ARR0+.6){ const a=PP().m.out.obj.position.clone().add(PP().a.out.obj.position).multiplyScalar(.5), q=L0.worldToLocal(a), g=1-E(ARR0-1.1,ARR0+.6,t); Z[0]=[Z[0][0]+(q.x-Z[0][0])*g*w0,Z[0][1],Z[0][2]+(q.z-Z[0][2])*g*w0]; }   /* 跑過去的時候，鏡頭跟著兩個人 */
    at.set(...Z[0]); globalThis.__shot=Z; const f=L0.localToWorld(V(0,0,1)).sub(L0.localToWorld(V()));
    c.cine=1; c.front=1; c.k=(src?1:E(A0,A0+1.2,t))*(last?1-E(SEC-1.0,SEC-.1,t):1); c.at=L0.localToWorld(at); c.yaw=Math.atan2(f.x,f.z)+Z[1]*D2; c.el=Z[2]*D2; c.w=Z[3]; c.h=Z[4]; }
  d.end=(h,K0)=>{ mode=''; const K=h.props?.K; if(!K?.ended) end?.(h,K0); if(!K?.G) return; const gn=(h.goN||0)-off; if(flour) K.U.slots.forEach(q=>{ q.bag.visible=true; if(q.bag.userData.s0) q.bag.scale.copy(q.bag.userData.s0); }); K.h1.g.removeFromParent(); K.h2?.g.removeFromParent(); K.h3.forEach(q=>q.g.removeFromParent()); K.fl?.forEach(q=>q.removeFromParent()); h.picked=null; h.pt=0; K.U.slots[n].bag.scale.y=.74; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } for(const k of ['m','a']) if(gn>0&&PP()[k]) PP()[k].out.obj.userData.actExit=exit;
    if(!K.done) (flour?[0,1,2]:[n]).forEach(j=>K.U.clear(j)); else K.fin.forEach(o=>o.visible=true);
    if(last&&K.done&&gn>1){ /* 推進去以後：門關著，空的推車慢慢回到外面 */ const G=K.G,U=K.U; K.door?.userData.open(0); for(let j=0;j<3;j++) U.clear(j); G.position.set(...U.home); U.wheels.forEach(w=>w.rotation.x=0); let q=0; clearInterval(U.back); G.scale.setScalar(1e-3); U.back=setInterval(()=>{ q+=1/30; G.scale.setScalar(max(1e-3,E(.8,2.2,q))); if(q>2.3) clearInterval(U.back); },33); } else { K.G.position.set(...K.U.home); K.door?.userData.open(0); } };
  return d; }

/* ---------- 入口待機：兩人面向鏡頭輕輕搖晃，四種菜都有提示特效 ---------- */
const gate=()=>{ const AT={m:[-.18,0],a:[.17,.02]}, HOLD=1.6, W=.35, move={}, look={}, face={}, fx={m:[],a:[]}, hands={m:[[],[]],a:[[],[]]};
  for(const k of ['m','a']){ const o=OUT[k]; move[k]=[[...AT[k],PI],[.0,1.1,...AT[k],-o*.45]]; look[k]=[[0,null],[.5,'mate'],[1.3,()=>{ const u=((HH().hT||0)+(k==='m'?0:2.6))%8.4; return u<2.6?HH().front(k==='m'?'a':'m',0,.61,.05):u<6?HH().front(k,0,.64,1.5):HH().front(k,-.4*o,.3,1.2); }]]; face[k]=[[0,'smile']]; }
  let L=[]; return { jupKeep:true, cam:1.3, mateCam:1.3, camF:1.7, t0:0, seconds:HOLD+1, hold:HOLD, holds:[HOLD], move, look, face, fx, hands, stance:(k,t)=>E(.1,.8,t), sway:(k,t)=>t>W?[E(W,W+.6,t),t-W+(HH().holdT||0)]:null,
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)); },
    build(S,h){ L=[]; const G=h.lot?.getObjectByName('菜園推車'); if(G){ const U=G.userData, n=globalThis.__cartN||0; for(let j=0;j<3;j++){ if(j>=n) U.clear(j); else { if(!U.slots[j].crops.children.length) U.fill(j,FULL[j]); U.slots[j].crops.children.forEach(o=>o.visible=true); } } } return {}; },
    props(t,h){ const lot=h.lot; if(!lot) return; if(h.holding&&!L.length){ L=cropHints(lot); if(canWater(lot)){ const w=makeHint({rect:WELL.rect,rad:.34,wide:.11,map:flat(.072)}); w.kind='water'; lot.add(w.g); L.push(w); } if(canWheat(lot)){ const w=makeHint({rect:WHEAT.rect,rad:.16,wide:.10,map:flat(.118)}); w.kind='wheat'; lot.add(w.g); L.push(w); } } if(L.length) runHints(L,h,h.holding); mode=h.holding&&!h.next?'crops':''; atGate=mode==='crops';
      const c=globalThis.__actClose??={k:0,at:V()}, f=lot.localToWorld(V(0,0,1)).sub(lot.localToWorld(V())), Z=[[-.12,.12,.95],0,40,3.55,3.3]; globalThis.__shot=Z; c.cine=1; c.front=1; c.k=E(.1,1.8,t+(h.hT||0)*0); c.at=lot.localToWorld(V(...Z[0])); c.yaw=Math.atan2(f.x,f.z); c.el=Z[2]*D2; c.w=Z[3]; c.h=Z[4]; },
    end(h){ mode=''; atGate=false; L.forEach(q=>q.g.removeFromParent()); L=[]; h.picked=null; h.pt=0; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } } }; };
gate.soft=true;
export const GARDEN={xGarden:gate};
