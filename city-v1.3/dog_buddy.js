/* 12-24 家長：小狗陪伴系統。市長、Avery 做原本的動作時，小狗在旁邊坐著看、跟著做反應。
   ・不改原本任何一個動作：這裡只「讀」兩人的位置、階段、剛出現的表情符號（vip_common.js 的 out.fxLog），不碰人的位置、時間、道具、鏡頭。
   ・新增動作不用寫小狗：符號自動對照下面的 REACT。
   ・小狗的位置：開始時在動作的地方找一塊空地（兩人側邊、不擋臉），人靠過來就讓開。
   移動、牽繩、出門在 dog_trip.js；庭院裡走路用庭院小狗自己的找路（yard_dog.js 的 call）。 */
import * as THREE from 'three';
const {sin,cos,PI,min,max,hypot,atan2,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), clamp=(x,a=0,b=1)=>max(a,min(b,x));
const ang=a=>atan2(sin(a),cos(a)), E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t), bump=(a,l,t)=>t>a&&t<a+l?sin((t-a)/l*PI):0;

/* ---------- 對照表（家長 12-24 看過的那張）：兩人出現什麼 → 小狗做什麼 ---------- */
const KIND={laugh:'laugh',joystar:'laugh',cheer:'laugh',exclaim:'wow',star:'wow',startle:'back',ask:'tilt',idea:'tilt',yummy:'food',flower:'sway',rainbow:'sway',sun:'sway',snow:'sway'};
const LEN={laugh:2.4,wow:2.6,back:1.8,tilt:2.4,food:2.6,sway:2.6};
const SYM={wow:'woof',tilt:'ask',food:'bone'};   // 小狗的符號：每種一個動作最多一次
const GAP=4;   // 兩次反應至少隔幾秒

/* ---------- 找空地 ---------- */
/* 每塊地只算一次：把離地 .07～.90 的東西（花台、椅子、噴泉、樹幹…）畫進一張 .06 的格子圖，之後查位置、查路都只是看格子，不會卡（原本每次用射線量，太慢） */
const CELL=.06, HALF=3.72, NG=Math.ceil(HALF*2/CELL), maps=new WeakMap();
function buildMap(g,pet,floor){ g.updateWorldMatrix(true,true); const inv=g.matrixWorld.clone().invert(), grid=new Uint8Array(NG*NG), lo=floor+.07, hi=floor+.90, M=new THREE.Matrix4(), I=new THREE.Matrix4();
  const mark=(x,z)=>{ const i=Math.floor((x+HALF)/CELL), j=Math.floor((z+HALF)/CELL); if(i>=0&&j>=0&&i<NG&&j<NG) grid[j*NG+i]=1; };
  const add=(geo,mat)=>{ const p=geo.attributes.position; if(!p) return; const n=p.count, X=new Float32Array(n), Y=new Float32Array(n), Z=new Float32Array(n), e=mat.elements; for(let i=0;i<n;i++){ const x=p.getX(i), y=p.getY(i), z=p.getZ(i); X[i]=e[0]*x+e[4]*y+e[8]*z+e[12]; Y[i]=e[1]*x+e[5]*y+e[9]*z+e[13]; Z[i]=e[2]*x+e[6]*y+e[10]*z+e[14]; }
    const ix=geo.index, m=ix?ix.count:n; for(let t=0;t+2<m;t+=3){ const a=ix?ix.getX(t):t, b=ix?ix.getX(t+1):t+1, c=ix?ix.getX(t+2):t+2; if(max(Y[a],Y[b],Y[c])<lo||min(Y[a],Y[b],Y[c])>hi) continue;
      const w=max(abs(X[a]-X[b]),abs(X[b]-X[c]),abs(X[c]-X[a]),abs(Z[a]-Z[b]),abs(Z[b]-Z[c]),abs(Z[c]-Z[a]),abs(Y[a]-Y[b]),abs(Y[b]-Y[c]),abs(Y[c]-Y[a])), k=min(90,max(1,Math.ceil(w/(CELL*.8))));
      for(let i=0;i<=k;i++) for(let j=0;j<=k-i;j++){ const u=i/k, v=j/k, q=1-u-v, y=Y[a]*q+Y[b]*u+Y[c]*v; if(y>lo&&y<hi) mark(X[a]*q+X[b]*u+X[c]*v,Z[a]*q+Z[b]*u+Z[c]*v); } } };
  const go=o=>{ if(!o.visible||o===pet||o.userData.control||o.userData.noRay) return; if(o.isMesh&&o.geometry){ if(o.isInstancedMesh) for(let i=0;i<min(o.count,400);i++){ o.getMatrixAt(i,I); add(o.geometry,M.multiplyMatrices(inv,o.matrixWorld).multiply(I)); } else add(o.geometry,M.multiplyMatrices(inv,o.matrixWorld)); } for(const c of o.children) go(c); }; go(g); return grid; }
function finder(g,pet,floor){ let grid=maps.get(g); if(!grid) maps.set(g,grid=buildMap(g,pet,floor));
  const inside=(x,z)=>z<3.12&&z>-3.0&&abs(x)+abs(z)/1.732<3.40, clear=(x,z,r)=>{ const i0=Math.floor((x-r+HALF)/CELL), i1=Math.floor((x+r+HALF)/CELL), j0=Math.floor((z-r+HALF)/CELL), j1=Math.floor((z+r+HALF)/CELL); for(let j=max(0,j0);j<=min(NG-1,j1);j++) for(let i=max(0,i0);i<=min(NG-1,i1);i++) if(grid[j*NG+i]) return false; return true; };
  return { free:(x,z,r=.15)=>inside(x,z)&&clear(x,z,r), line:(a,b)=>{ const d=hypot(b.x-a.x,b.z-a.z), n=Math.ceil(d/.06); for(let i=1;i<=n;i++){ const x=a.x+(b.x-a.x)*i/n, z=a.z+(b.z-a.z)*i/n; if(inside(x,z)&&hypot(x-a.x,z-a.z)>.12&&!clear(x,z,.085)) return false; } return true; } }; }
const segD=(q,a,b)=>{ const x=b.x-a.x,z=b.z-a.z,l=x*x+z*z,u=l?clamp(((q.x-a.x)*x+(q.z-a.z)*z)/l):0; return hypot(a.x+x*u-q.x,a.z+z*u-q.z); };
/* people：兩人最後會站的地方（這塊地的座標）。回傳 {x,z,yaw,route} */
export function pickSpot(g,pet,from,people,floor,needRoute=true,lanes=[]){ const F=finder(g,pet,floor), c={x:0,z:0}; for(const p of people){ c.x+=p.x/people.length; c.z+=p.z/people.length; }
  const spread=max(...people.map(p=>hypot(p.x-c.x,p.z-c.z))), L=[];
  for(const r of [.72,.86,1.02,1.2]) for(let i=0;i<20;i++){ const a=i/20*2*PI, x=c.x+sin(a)*(r+spread*.75), z=c.z+cos(a)*(r+spread*.75), near=min(...people.map(p=>hypot(p.x-x,p.z-z))); if(near<.58||lanes.some(([a,b])=>segD({x,z},a,b)<.42)) continue;
    const dx=x-c.x, dz=z-c.z; let s=abs(near-.70)*1.3+hypot(x-from.x,z-from.z)*.10;
    if(dz>0&&abs(dx)<.42) s+=1.6*(1-abs(dx)/.42);          // 正前面：會擋住人
    if(dz<-.10) s+=.5+abs(dz)*.9;                           // 後面：會被人擋住
    s+=abs(dz-.22)*.35; L.push({x,z,s}); }
  L.sort((a,b)=>a.s-b.s); const okP=(a,b)=>people.every(q=>segD(q,a,b)>=min(.30,hypot(a.x-q.x,a.z-q.z)-.01)); let tries=0;
  for(const q of L){ if(!F.free(q.x,q.z)) continue; const yaw=atan2(c.x-q.x,c.z-q.z); if(!needRoute) return {...q,yaw,route:null};
    if(okP(from,q)&&F.line(from,q)) return {...q,yaw,route:[q]};
    if(++tries>24) break; let best=null; const mx=(from.x+q.x)/2, mz=(from.z+q.z)/2; for(const r of [.5,.95,1.4]) for(let i=0;i<10;i++){ const a=i/10*2*PI, w={x:mx+sin(a)*r,z:mz+cos(a)*r}, d=hypot(w.x-from.x,w.z-from.z)+hypot(w.x-q.x,w.z-q.z); if(best&&d>=best.d) continue; if(okP(from,w)&&okP(w,q)&&F.free(w.x,w.z,.12)&&F.line(from,w)&&F.line(w,q)) best={w,d}; }
    if(best) return {...q,yaw,route:[best.w,q]}; }
  return null; }

/* ---------- 反應 ---------- */
export function makeMind(){ return {t:0,seen:{},cur:null,last:-9,used:new Set(),pend:null,calm:0,who:'m',whoT:0}; }
/* 看兩人剛出現什麼符號；同一刻兩人一樣的只算一次。晚一點點才反應，不和人搶同一刻 */
export function watchPair(M,PP,dt){ M.t+=dt; M.calm+=dt;
  for(const k of ['m','a']){ const L=PP[k]?.out?.fxLog; if(!L) continue; if(M.seen[k]===undefined){ M.seen[k]=L.n; continue; } if(M.seen[k]===L.n) continue; M.seen[k]=L.n; const r=KIND[L.kind]; if(!r||M.pend||M.cur||M.t-M.last<GAP) continue; M.pend={r,who:k,at:M.t+.30+Math.random()*.30}; }
  if(M.pend&&M.t>=M.pend.at){ const {r,who}=M.pend; M.pend=null; const s=SYM[r]; M.cur={r,who,t:0,sym:s&&!M.used.has(s)?s:null}; if(s) M.used.add(s); M.last=M.t; M.calm=0; }
  if(M.cur&&(M.cur.t+=dt)>LEN[M.cur.r]){ M.cur=null; M.last=M.t; }
  if((M.whoT-=dt)<=0){ M.whoT=3+Math.random()*3; M.who=M.who==='m'?'a':'m'; } }
/* 坐著看、反應：回傳給 ctl.apply 的姿勢。eyes：{m,a} 兩人的頭（小狗所在的座標） */
export function mindPose(M,st,eyes,sit){ const s={P:{sit,lie:0,bow:0,nap:0,hp:0,hy:0,ht:0},G:{FL:0,FR:0,BL:0,BR:0},F:{open:0,tongue:0,squeeze:0,sleep:0,want:0},wag:.20+.05*sin(M.t*.7),wagF:7,sym:null,y:0,back:0}, C=M.cur, e=eyes[C?C.who:M.who];
  if(e){ const dx=e.x-st.x, dz=e.z-st.z, c=cos(st.yaw), n=sin(st.yaw), lx=dx*c-dz*n, lz=dx*n+dz*c, hy=clamp(atan2(lx,max(.02,lz-.06)),-.85,.85), hp=clamp(-atan2(e.y-.30,max(.12,hypot(lx,lz-.10))),-.45,.45); M.hy=(M.hy??hy)+(hy-(M.hy??hy))*.09; M.hp=(M.hp??hp)+(hp-(M.hp??hp))*.09; s.P.hy=M.hy; s.P.hp=M.hp; }
  const b=(M.t%4.3); s.F.sleep=b<.12?1:0;   // 眨眼
  if(C){ const t=C.t, L=LEN[C.r], w=W(0,.35,L-.5,L,t); if(C.sym) s.sym=[C.sym,t];
    const joy=k=>{ s.F.open=max(s.F.open,k*(.80+.10*sin(t*11))); s.F.tongue=max(s.F.tongue,k); s.wag+=.18*k; s.wagF=7+5*k; };
    if(C.r==='laugh'){ joy(w); s.P.sit*=1-W(.10,.40,1.55,2.1,t); s.y=.050*(bump(.45,.42,t)+bump(.95,.42,t)); s.P.hp-=.10*w; }
    else if(C.r==='wow'){ s.P.sit*=1-w; joy(.55*w); s.P.hp-=.16*w; const k=bump(.30,.26,t)+bump(.64,.26,t); if(C.sym){ s.F.open=max(s.F.open,.85*k); s.P.hp-=.18*k; s.y+=.018*k; } }
    else if(C.r==='back'){ s.P.sit*=1-W(0,.18,1.1,1.6,t); s.P.bow=.45*W(.05,.25,.7,1.2,t); s.back=t<.45?.22:0; s.wag*=1-.8*w; }
    else if(C.r==='tilt'){ s.P.ht=.30*W(.1,.45,L-.7,L-.1,t); }
    else if(C.r==='food'){ s.P.hp-=.10*w; s.F.want=w; s.wag+=.12*w; s.wagF=10; }
    else { s.wag+=.14*w; s.wagF=5.5; s.P.ht=.10*sin(t*2.6)*w; s.F.open=.35*w; } }
  else if(M.calm>13){ /* 久了沒事：低頭聞一聞 */ const t=M.calm-13, w=W(0,.5,2.0,2.6,t); s.P.hp+=.55*w+.05*sin(t*9)*w; s.P.hy*=1-.7*w; if(t>2.8) M.calm=0; }
  return s; }
