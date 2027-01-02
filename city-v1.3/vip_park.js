/* 01-02 社區公園三個遊玩動作（家長 20:56 同意的分鏡）：
   xParkSand 堆沙堡（Lv1、Lv2）、xParkRide 搖搖鴨和搖搖馬（Lv1）、xParkSlide 溜滑梯（Lv2：樓梯 → 左平台 → 吊橋 → 右平台 → 溜下來）。
   引擎 vip_xmas_acts.js。舞台原點＝這塊地的中心、不轉向，所以座標就是地塊座標；高度照地塊算，再減掉站的地方（H.g0）。
   沙坑、地墊、搖搖樂的位置在 park-layout.js，模型在 s1_more.js。 */
import * as THREE from 'three';
import { legTo, placeBody, ANK } from './vip_pose.js?v=xm1223';
import { where } from './vip_xmas_acts.js?v=fd5';
import { SAND, RIDE, sandLine, matLine } from './park-layout.js?v=park0103';
const {sin,cos,PI,max,min,hypot,atan2,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), cl=(x,a=0,b=1)=>max(a,min(b,x));
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), IN=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t), mix=(a,b,u)=>a+(b-a)*u;
const SC={m:.56,a:.448}, GRASS=.11, PATH=.1365, MAT=.169, SANDY=.2405, RIM=.2925;
let HH=null;   // 這一場

/* ---------- 共用 ---------- */
const len=L=>L.slice(1).reduce((s,p,i)=>s+hypot(p[0]-L[i][0],p[1]-L[i][1]),0), both=f=>{ f('m'); f('a'); };
/* 離外框多遠（裡面是正的） */
function inside(P,x,z){ let d=1e9, c=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const [ax,az]=P[i],[bx,bz]=P[j], ex=bx-ax, ez=bz-az, u=cl(((x-ax)*ex+(z-az)*ez)/(ex*ex+ez*ez||1)); d=min(d,hypot(x-ax-ex*u,z-az-ez*u)); if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax) c=!c; } return c?d:-d; }
const LINES={}; const line=(n,lv)=>LINES[n+lv]??=n==='mat'?matLine(lv):sandLine(lv);
/* 地面高度（草地、步道、紅色地墊） */
const ground=(lv,x,z)=>{ const p=E(.34,.24,abs(x))*E(1.7,2.0,z); return mix(mix(GRASS,PATH,p),MAT,E(-.05,.05,inside(line('mat',lv),x,z))); };
function blank(lv,st){ const runs={m:[],a:[]}, d={move:{m:[st.m],a:[st.a]},look:{m:[],a:[]},face:{m:[[0,'smile']],a:[[0,'smile']]},fx:{m:[],a:[]},hands:{m:[[],[]],a:[[],[]]},nod:{m:[],a:[]},lean:{m:[],a:[]},squat:{m:[],a:[]},jump:{m:[],a:[]},
    livePos:true,absY:true,camF:1.7,mateCam:1.35,leanMax:.40,soft:true,lv};
  d.go=(k,t0,pts,yaw,v=.46,run=1)=>{ const t1=t0+len(pts)/v+.3; d.move[k].push({t0,t1,curve:pts,yaw,steady:true}); if(run) runs[k].push([t0,t1]); return t1; };
  d.run=(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.3,b-.4,b-.05,t); return 0; };
  d.at=(k,t)=>d.position?d.position(k,t):where(d.move[k],t);
  d.y=(k,t,q)=>ground(lv,q.x,q.z);                                   // 每個動作自己改
  d.hop=(k,t)=>d.y(k,t,d.at(k,t))-(HH?.g0??PATH);
  d.add=(what,k,...r)=>d[what][k].push(...r); return d; }
const begin=(S,H)=>{ HH=H; H.g0=H.lot.worldToLocal(S.position.clone()).y; };
const START=lv=>{ const c=lv>=2?0:.1; return {m:[c-.22,2.8,0],a:[c+.22,2.8,0]}; };   // 和 go_places.js 的 spot 一樣
/* 世界上的一點 → 那個人自己的座標（腳底原點、+z 朝前、自己的比例） */
const rel=(k,q,y,P)=>{ const s=SC[k], c=cos(q.yaw), n=sin(q.yaw), dx=P.x-q.x, dz=P.z-q.z; return V((dx*c-dz*n)/s,(P.y-y)/s,(dx*n+dz*c)/s); };
const st=(x,y,z)=>V(x,y-HH.g0,z);                                    // 地塊座標 → 舞台座標
const local=f=>{ f.local=true; return f; };                          // 手的目標寫自己身體的座標
const UP=[[.25,.60,.05],[-.25,.60,.05]];                             // 兩手舉高
/* 碰拳：兩人中間 */
const bump=(d,t0,y=.235)=>both(k=>{ const i=k==='m'?1:0; d.hands[k][i].push([t0,t0+.55,()=>{ const a=d.at('m',HH.t), b=d.at('a',HH.t), g=k==='m'?-1:1; return st((a.x+b.x)/2+g*.018,max(d.y('m',HH.t,a),d.y('a',HH.t,b))+y,(a.z+b.z)/2+.045); }],[t0+1.25,t0+1.75,null]); d.add('lean',k,[t0,t0+.5,t0+1.25,t0+1.7,.10]); });
/* 鏡頭：慢慢移到下一個位置 */
let cam=null;
function shot(H,at,yawDeg,el,w,h){ const S=H.S, c=globalThis.__actClose??={k:0,at:V()}, A=H.lot.localToWorld(V(...at)), f=S.localToWorld(V(0,0,1)).sub(S.localToWorld(V()));
  const to={at:A,yaw:atan2(f.x,f.z)+yawDeg*PI/180,el:el*PI/180,w,h}, now=performance.now(); if(!cam||now-cam.t>4000) cam={...to,at:to.at.clone(),t:now,k:0};
  const u=1-Math.exp(-(now-cam.t)/520); cam.t=now; cam.at.lerp(to.at,u); for(const n of ['yaw','el','w','h']) cam[n]+=(to[n]-cam[n])*u; cam.k=min(1,cam.k+u);
  c.cine=1; c.front=1; c.k=cam.k; c.at=cam.at.clone(); c.yaw=cam.yaw; c.el=cam.el; c.w=cam.w; c.h=cam.h; }
const camOff=()=>{ cam=null; const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } };
const midOf=(d,t,h=.28)=>{ const a=d.at('m',t), b=d.at('a',t); return [(a.x+b.x)/2,(d.y('m',t,a)+d.y('a',t,b))/2+h,(a.z+b.z)/2]; };
const mats={}; const mat=(c,o={})=>mats[c]??=new THREE.MeshStandardMaterial({color:c,roughness:.9,...o});

/* 坐在斜面或平面上：腳底原點就是屁股碰到的地方。u＝0 站 1 坐、phi＝往下斜幾弧度 */
const SITH=.074;
function sitOn(k,ctx,u,phi,lean=0){ const drop=.26-SITH*cos(phi), L=.188;
  placeBody(ctx.body,{lean:lean*u+.30*sin(PI*u),drop:drop*u,z:SITH*sin(phi)*u-.05*sin(PI*u)});
  for(const i of [0,1]){ const g=i?-1:1, z=L*cos(phi)+.070*sin(phi), y=-L*sin(phi)+.070*cos(phi), w=E(.25,1,u);
    legTo(ctx,i,V(g*mix(.045,.066,w),mix(ANK,y,w)+.03*sin(PI*w),z*w),{fwd:V(g*.15,1.3*w,1),pitch:(-.95+phi)*E(.45,1,u),yaw:g*.14*u,rest:ctx.rest}); } }

/* ================= 溜滑梯（Lv2） =================
   樓梯中心 x=.57，從前面（z=.66）往後上 9 階到左平台；吊橋 x=.94～1.79；右平台前面是溜滑梯（x=2.16，z=-.60 往前到 .92）。高度都從地墊算。 */
const LX=.57, RX=2.16, BZ=-.97, DECK=.78, RISE=.078, TOPS=10, STEP=.72;
const stepY=n=>n>=TOPS?DECK:max(0,RISE*n), stepZ=n=>n<=0?.80+.14*-n:n>=TOPS?-.72:.61-.14*(n-1);
const lerpN=(f,n)=>{ const a=Math.floor(n); return mix(f(a),f(a+1),n-a); };
/* w＝走到第幾階：先一腳、再一腳併上來 */
function stairs(w){ const n=Math.floor(min(w,TOPS-1e-6)), u=w-n, lv=(a,b)=>n+E(a,b,u), up=(a,b)=>sin(PI*cl((u-a)/(b-a))); const B=lv(.34,.88);
  return {y:lerpN(stepY,min(B,TOPS)),z:lerpN(stepZ,min(lv(.12,.90),TOPS)),foot:[[lv(0,.42),up(0,.42)],[lv(.48,.92),up(.48,.92)]]}; }
const SLIDE=(()=>{ const c=new THREE.CatmullRomCurve3([[0,DECK],[.16,.76],[.42,.62],[.84,.255],[1.16,.084],[1.37,.046],[1.52,.046]].map(([a,b])=>V(a,b,0))).getPoints(200); return a=>{ if(a<=0) return DECK; if(a>=1.52) return .046; let i=1; while(c[i].x<a) i++; const p=c[i-1], q=c[i]; return mix(p.y,q.y,(a-p.x)/(q.x-p.x)); }; })();
const A0=-.05, A1=1.17, slope=a=>atan2(SLIDE(a)-SLIDE(a+.11),.11);
function slide(){ const d=blank(2,START(2)), s=START(2); d.label='溜滑梯';
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[.42,2.0],[.58,1.30],[LX,.84]],PI-.01,.52), m1=d.go('m',.6,[[s.m[0],s.m[1]],[-.06,2.0],[.10,1.45],[.28,1.06]],PI-.55,.52);
  const T=max(a1,m1)+.1, U={a:T+1.9}; U.m=U.a+2.7; const TOP={a:U.a+TOPS*STEP,m:U.m+TOPS*STEP};
  d.move.m.push({t0:U.m-1.9,t1:U.m-.1,curve:[[.28,1.06],[.46,.98],[LX,.84]],yaw:PI,steady:true});
  both(k=>d.move[k].push({t0:U[k],t1:TOP[k],fn:u=>[LX,stairs(TOPS*u).z,PI]}));
  /* 左平台：Avery 轉身等；市長上來 */
  d.move.a.push([TOP.a+.1,TOP.a+1.7,.80,-1.10,-.70]); d.move.m.push([TOP.m+.05,TOP.m+.85,.50,-.76,PI/2+.15,1]);
  const MEET=TOP.m+.3, X={a:TOP.m+1.9}; X.m=X.a+1.7;
  const wA=[[.80,-1.10],[.98,BZ],[1.76,BZ],[2.05,-.95],[2.32,-.86]], wM=[[.50,-.76],[.72,-.93],[.98,BZ],[1.72,BZ],[1.94,-1.07]];
  const ea=d.go('a',X.a,wA,-1.05,.20,0), em=d.go('m',X.m,wM,1.00,.20,0), R=max(ea,em)+.1;      // R：兩人都到右平台
  /* 溜下來 */
  const go=(k,t)=>{ d.move[k].push([t,t+1.1,RX,-.73,0,1]); return {sit:t+1.1,go:t+2.25,end:t+4.55,up:t+5.35}; };
  const P={a:go('a',R+1.5)}; P.m=go('m',P.a.up+1.5);
  both(k=>{ const q=P[k]; d.move[k].push({t0:q.sit,t1:q.sit+.9,fn:u=>[RX,mix(-.73,-.60+A0,E(.2,1,u)),0]},{t0:q.go,t1:q.end,fn:u=>[RX,-.60+aOf(u),0]},{t0:q.end,t1:q.up,fn:u=>[RX,mix(-.60+A1,-.60+A1+.105,E(.1,.8,u)),0]}); });
  function aOf(u){ const e=Math.pow(cl(u),1.35); return mix(A0,A1,e*e*(3-2*e)); }
  const WA=[2.64,.96], MT={m:[1.72,1.17],a:[2.03,1.17]}, off=[RX,-.60+A1+.105];
  d.go('a',P.a.up+.05,[off,[RX+.02,.99],[2.38,1.10],WA],-2.05,.26,0);
  const J0=P.m.up+.05, j1=d.go('m',J0,[off,[RX-.02,1.00],[1.96,1.14],MT.m],1.15,.24,0), j2=d.go('a',J0+1.5,[WA,[2.36,1.12],MT.a],-1.15,.24,0), J=max(j1,j2);
  const LAUGH=J+.15, FIST=LAUGH+1.9, JOY=FIST+2.0, END=JOY+3.0;
  d.seconds=END; d.sections=[[0,'跑過去'],[U.a,'爬樓梯'],[X.a,'過吊橋'],[P.a.sit,'Avery 溜'],[P.m.sit,'市長溜'],[LAUGH,'碰拳']];
  const climbing=(k,t)=>t>U[k]-.001&&t<TOP[k]+.001, sitU=(k,t)=>IN(P[k].sit+.05,P[k].sit+.95,P[k].end+.05,P[k].up-.02,t);
  const aNow=(k,t)=>t<P[k].go?A0*E(.2,1,(t-P[k].sit)/.9)-.13*(1-E(.2,1,(t-P[k].sit)/.9)):t<P[k].end?aOf((t-P[k].go)/(P[k].end-P[k].go)):A1+.105*E(.1,.8,(t-P[k].end)/(P[k].up-P[k].end));
  const bridgeNow=()=>HH?.bridge?.userData.now||[0,0], sag=x=>sin(PI*cl((x-.94)/.85));
  const base=d.at; d.position=(k,t)=>{ const q=where(d.move[k],t); if(t>X[k]&&t<R) q.z+=bridgeNow()[0]*sag(q.x); return q; }; d.at=(k,t)=>d.position(k,t);
  d.y=(k,t,q)=>{ if(t<U[k]) return ground(2,q.x,q.z); if(t<TOP[k]) return MAT+stairs(TOPS*cl((t-U[k])/(TOP[k]-U[k]))).y; if(t<P[k].sit) return MAT+DECK+(-.104+bridgeNow()[1])*sag(q.x);
    if(t<P[k].up) return MAT+SLIDE(aNow(k,t)); return q.z<1.0&&abs(q.x-RX)<.2?MAT+SLIDE(1.5)*(1-E(.90,1.0,q.z)):ground(2,q.x,q.z); };
  d.still=climbing; d.sitK=(k,t)=>sitU(k,t); d.sitSink={get m(){return 0},get a(){ const t=HH?.t||0; return .11*sin(max(0,t>P.a.sit&&t<P.a.up?slope(aNow('a',t)):0))*SC.a*.7; }};
  d.pose=(k,t,_,ctx)=>{
    if(climbing(k,t)){ const w=TOPS*cl((t-U[k])/(TOP[k]-U[k])), q0=stairs(w), q=d.at(k,t), y=MAT+q0.y; placeBody(ctx.body,{lean:.10,drop:.010+.014*abs(sin(PI*w)),roll:.03*sin(2*PI*w)});
      for(const i of [0,1]){ const [n,l]=q0.foot[i], g=i?-1:1, F=V(LX-g*.050*SC[k],MAT+lerpN(stepY,min(n,TOPS))+.045*l,lerpN(stepZ,min(n,TOPS))+.012), p=rel(k,q,y,F); legTo(ctx,i,p.add(V(0,ANK,0)),{fwd:V(g*.12,.15,1),pitch:.25*l,rest:ctx.rest}); } return; }
    const u=sitU(k,t); if(u>.001) sitOn(k,ctx,u,max(0,slope(aNow(k,t))),t>P[k].go?-.10:.02); };
  for(const i of [0,1]) both(k=>d.hands[k][i].push([P[k].go-.35,P[k].go+.25,UP[i]],[P[k].end-.1,P[k].end+.5,null]));
  const mate=k=>k==='m'?'a':'m', ahead=(k,x,y,z)=>()=>st(x,y,z);
  both(k=>{ const o=mate(k); d.add('look',k,[0,null],[T-.2,()=>st(1.3,MAT+1.05,-.8)],[T+1.0,'mate']); d.add('nod',k,[T+1.15,T+1.35,T+1.4,T+1.7,.12]); });
  d.add('look','a',[U.a-.15,ahead('a',LX,MAT+.95,-1.2)],[TOP.a+.3,()=>HH.front('m',0,.6,0)],[X.a,'cam'],[X.a+1.2,ahead('a',2.6,MAT+1.10,-.6)],[X.a+4,'cam'],[ea-.3,'mate'],[P.a.sit-.5,ahead('a',RX,MAT+.5,.6)],[P.a.go,'cam'],[P.a.up+.5,()=>HH.front('m',0,.6,0)],[J-.6,'mate']);
  d.add('look','m',[U.m-1.8,ahead('m',LX,MAT+.95,-1.2)],[TOP.m,'mate'],[X.m-.6,()=>HH.front('a',0,.6,0)],[X.m+2.6,'cam'],[X.m+4.4,()=>HH.front('a',0,.6,0)],[R,'mate'],[P.a.sit,()=>HH.front('a',0,.5,.1)],[P.a.up+.3,()=>HH.front('a',0,.6,0)],[P.m.sit+.2,ahead('m',RX,MAT+.5,.6)],[P.m.go,'cam'],[J-.6,'mate']);
  both(k=>d.add('nod',k,[R+.5,R+.7,R+.75,R+1.05,.12]));
  /* Avery 在下面揮手、市長在上面揮手回她 */
  const WV=P.a.up+1.3, wave=(i,y)=>local(t=>V((i?-1:1)*(.24+.035*sin((t-WV)*9)),y,.08)); d.hands.a[0].push([WV,WV+.45,wave(0,.60)],[WV+1.9,WV+2.4,null]);
  const WM=P.a.end+.5; d.hands.m[1].push([WM,WM+.45,wave(1,.60)],[WM+1.5,WM+2.0,null]);
  d.face.m=[[0,'smile'],[.6,'normal'],[T,'smile'],[U.m,'normal'],[TOP.m,'smile'],[X.m,'laugh'],[X.m+4,'smile'],[P.a.go,'laugh'],[P.a.end+.3,'smile'],[P.m.go,'laugh'],[P.m.up,'smile'],[LAUGH,'laugh'],[FIST,'smile'],[JOY,'laugh']];
  d.face.a=[[0,'smile'],[.3,'normal'],[T,'smile'],[U.a,'normal'],[TOP.a+.5,'smile'],[X.a,'laugh'],[X.a+4,'smile'],[P.a.go,'laugh'],[P.a.up,'smile'],[P.m.go,'laugh'],[P.m.end,'smile'],[LAUGH,'laugh'],[FIST,'smile'],[JOY,'laugh']];
  both(k=>d.add('fx',k,[X.m+1.8,'sun'],[P[k].go+.5,'star'],[LAUGH+.1,'laugh'],[JOY,'joystar',[0,1]])); bump(d,FIST);
  Object.assign(d,{
    build(S,H){ begin(S,H); H.bridge=H.lot.getObjectByName('公園吊橋'); return {}; },
    props(t,H){ HH=H; if(H.bridge) H.bridge.userData.boost=IN(X.a+.6,X.a+1.6,R-.2,R+1.2,t); const a=d.at('a',t), m=d.at('m',t);
      if(t<U.a) shot(H,[.45,.55,.55],4,20,2.7,2.3); else if(t<TOP.m-.6){ const y=(d.y('a',t,a)+d.y('m',t,m))/2; shot(H,[LX+.05,y+.28,(a.z+m.z)/2],-38,20,1.7,1.5); }
      else if(t<X.a+.3) shot(H,[.66,MAT+DECK+.25,-.9],-6,17,1.35,1.2); else if(t<P.a.sit-.3) shot(H,[(a.x+m.x)/2,MAT+DECK+.20,BZ],4,20,1.55,1.25);
      else if(t<P.a.up+.4) shot(H,[RX-.05,d.y('a',t,a)*.75+.22,a.z*.6],-25,20,1.7,1.6); else if(t<P.m.go) shot(H,[2.20,.70,.1],-25,18,2.1,1.9);
      else if(t<P.m.up+.4) shot(H,[RX+.15,d.y('m',t,m)*.75+.22,m.z*.6],-25,20,1.8,1.7); else shot(H,midOf(d,t),-16,16,1.35,1.10); },
    end(H){ if(H.bridge) H.bridge.userData.boost=0; camOff(); } });
  return d; }

/* ================= 搖搖鴨、搖搖馬（Lv1） =================
   模型座標：+x 朝前，乘 K 就是地塊的大小；繞著彈簧底（高 .04）前後倒。 */
const K=1.3*RIDE.k, KIND={m:'duck',a:'horse'}, SX={m:.005,a:.015}, SEAT=.46, PIV=.04;
function ride(){ const d=blank(1,START(1)), s=START(1); d.label='搖搖樂';
  const C=k=>RIDE[KIND[k]], f=k=>[sin(C(k).yaw),cos(C(k).yaw)], side=k=>{ const [x,z]=f(k), g=k==='m'?-1:1; return [g*z*.215,-g*x*.215]; }, OFF=k=>{ const [x,z]=side(k); return [C(k).at[0]+x,C(k).at[1]+z]; };   // 站在靠外面、靠鏡頭那一邊
  const SA=OFF('a'), SM=OFF('m');
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[1.0,2.1],[1.9,1.15],[2.16,.55],SA],C('a').yaw,.50), m1=d.go('m',.6,[[s.m[0],s.m[1]],[.25,2.0],[.82,1.05],[.98,.5],SM],C('m').yaw,.50);
  const T=max(a1,m1)+.15, MU=T+1.9, ON=MU+1.15, R0=ON+.5, PER=1.35, BIG=R0+5, LA=R0+10.5, SL=LA+4, STOP=SL+3.2, WV=STOP-.4, DN=WV+2.6, OFFT=DN+1.1, PAT=OFFT+.3, JOY=PAT+2.5, END=JOY+3.0;
  d.seconds=END; d.sections=[[0,'跑過去'],[MU,'跳上去'],[R0,'慢慢搖'],[BIG,'越搖越高'],[LA,'大笑'],[WV,'揮手'],[DN,'跳下來']];
  const amp=t=>.13*E(R0,R0+1.6,t)+.20*E(BIG,LA,t)-.33*E(SL,STOP,t), th=t=>amp(t)*sin(2*PI*(t-R0)/PER)*(t>R0?1:0);
  const dipAt=(t,t0)=>t<t0?0:.05*Math.exp(-(t-t0)*3.5)*cos((t-t0)*13)*E(t0,t0+.06,t), dip=t=>dipAt(t,MU+.95)-dipAt(t,DN+.25)*.8;
  /* 模型上的一點 → 地塊座標 */
  const onIt=(k,x,y,z,t)=>{ const a=th(t), h=y-PIV, fx=x*cos(a)+h*sin(a), up=-x*sin(a)+h*cos(a)+PIV-dip(t), [n,c]=f(k), [X,Z]=C(k).at; return V(X+(n*fx+c*z)*K,MAT+up*K,Z+(c*fx-n*z)*K); };   // z＝往他的左手邊
  const seat=(k,t)=>onIt(k,SX[k],SEAT,0,t), mu=t=>t<DN?cl((t-MU)/1.1):1-cl((t-DN)/1.1);   // 0 站在旁邊、1 坐好
  const riding=t=>t>MU&&t<DN+1.1;
  d.position=(k,t)=>{ const q=where(d.move[k],t); if(!riding(t)) return q; const u=E(.28,.74,mu(t)), p=seat(k,t), [X,Z]=OFF(k); return {...q,x:mix(X,p.x,u),z:mix(Z,p.z,u),yaw:C(k).yaw,v:0,vx:0,vz:0}; }; d.at=d.position;
  d.y=(k,t,q)=>{ if(!riding(t)) return ground(1,q.x,q.z); const u=mu(t), p=seat(k,t); return mix(MAT,p.y,E(.12,.50,u))+.085*sin(PI*cl((u-.12)/.80)); };
  const sitU=t=>riding(t)?E(.50,.94,mu(t)):0; d.sitK=(k,t)=>.9*sitU(t); d.sitSink={m:0,a:.020};
  const FT={m:[.086,-.056,.022],a:[.078,-.034,.030]};
  d.pose=(k,t,_,ctx)=>{ if(!riding(t)) return; const u=sitU(t), v=mu(t), a=th(t), sc=SC[k], cr=v<.28?E(.0,.16,v)-E(.16,.28,v):0, tuck=IN(.16,.34,.60,.90,v);
    placeBody(ctx.body,{lean:(.12+.55*a)*u+.22*cr+.12*tuck,drop:(.26-SITH)*u+.05*cr,z:SITH*sin(a)*u});
    const [l,h,w]=FT[k], fw=(w*cos(a)+h*sin(a))/sc, up=(-w*sin(a)+h*cos(a))/sc;
    for(const i of [0,1]){ const g=i?-1:1; legTo(ctx,i,V(g*mix(.045+.05*tuck,l/sc,u),mix(ANK+.085*tuck,up,u),mix(.03*tuck,fw,u)),{fwd:V(g*mix(.3,.55,u),.25*u+.5*tuck,1),pitch:(a+.30)*u+.2*tuck,yaw:g*.20*u,rest:ctx.rest}); } };
  both(k=>{ const inner=k==='m'?0:1; for(const i of [0,1]){ const g=i?-1:1, grip=()=>{ const p=onIt(k,.1,.545,g*.10,HH.t); return st(p.x,p.y,p.z); };
      d.hands[k][i].push([MU+.45,MU+1.0,grip]); if(i===inner) d.hands[k][i].push([WV,WV+.45,local(t=>V(g*(.235+.035*sin((t-WV)*9)),.57,.08))],[WV+1.9,WV+2.35,grip]); d.hands[k][i].push([DN+.15,DN+.6,null]); }
    /* 拍拍頭 */
    d.hands[k][inner].push([PAT,PAT+.5,()=>{ const p=onIt(k,k==='m'?.13:.14,(k==='m'?.50:.42)+.035*abs(sin((HH.t-PAT)*6))*E(PAT+.4,PAT+.6,HH.t),(k==='m'?-1:1)*.105,HH.t); return st(p.x,p.y,p.z); }],[PAT+1.7,PAT+2.2,null]);
    d.move[k].push([PAT-.25,PAT+.35,...OFF(k),C(k).yaw+(k==='m'?.55:-.55),1],[PAT+1.8,PAT+2.4,...OFF(k),k==='m'?.75:-.75,1]);
    const head=()=>{ const p=onIt(k,.18,.5,0,HH.t); return st(p.x,p.y,p.z); };
    d.add('look',k,[0,null],[T-.1,'mate'],[MU-.35,head],[ON,'mate'],[R0+5.2,'cam'],[BIG+2.4,'mate'],[SL+.6,'cam'],[STOP-.6,'mate'],[DN-.1,'cam'],[PAT-.1,head],[JOY-.5,'mate']);
    d.add('nod',k,[T+.5,T+.7,T+.75,T+1.05,.12]); d.add('squat',k,[OFFT-.15,OFFT,OFFT+.05,OFFT+.35,.25]);
    d.add('fx',k,[R0+1.4,'sun'],[LA+.5,'laugh'],[WV+.5,'flower',undefined,3],[JOY,'joystar',[0,1]]); });
  d.add('nod','a',[BIG-.9,BIG-.7,BIG-.6,BIG-.3,.12]);
  d.face.a=[[0,'smile'],[.3,'normal'],[T,'smile'],[MU,'normal'],[ON,'smile'],[BIG,'normal'],[BIG+1,'laugh'],[BIG+3,'smile'],[LA,'laugh'],[SL+1,'smile'],[DN,'normal'],[PAT,'smile'],[JOY,'laugh']]; d.face.m=[[0,'smile'],[.6,'normal'],[T,'smile'],[MU,'normal'],[ON,'smile'],[BIG+.8,'normal'],[BIG+1.6,'laugh'],[BIG+3.6,'smile'],[LA,'laugh'],[SL+1,'smile'],[DN,'normal'],[PAT,'smile'],[JOY,'laugh']];
  Object.assign(d,{
    build(S,H){ begin(S,H); return {r:['duck','horse'].map(n=>H.lot.getObjectByName('搖搖樂-'+n))}; },
    props(t,H,_,P){ HH=H; for(const o of P.r) o?.userData.rock?.(th(t),dip(t)); t<T-.4?shot(H,[1.25,.50,.75],3,24,2.9,2.3):shot(H,[1.57,.56,.02],0,t>R0&&t<STOP?14:18,1.62,1.06); },
    end(H){ for(const o of H.props?.r||[]) o?.userData.rock?.(0,0); camOff(); } });
  return d; }

/* ================= 堆沙堡（Lv1、Lv2） ================= */
const SANDC='#e6c88d', SANDD='#d9b878';
/* 沙子做的圓塔：下寬上窄 */
const tower=(r0,r1,h,c=SANDC)=>{ const o=new THREE.Mesh(new THREE.LatheGeometry([[.001,0],[r0,0],[mix(r0,r1,.5)*1.01,h*.5],[r1*1.02,h*.95],[r1*.92,h],[.001,h]].map(q=>new THREE.Vector2(...q)),22),mat(c)); o.castShadow=o.receiveShadow=true; return o; };
const heapGeo=()=>{ const g=new THREE.SphereGeometry(1,22,10,0,2*PI,0,PI/2), p=g.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i), z=p.getZ(i), y=p.getY(i), a=atan2(z,x); const k=1+.07*sin(a*3+1)+.05*sin(a*5); p.setXYZ(i,x*k,y*y*(3-2*y)*(.94+.06*sin(a*4+y*5)),z*k); } g.computeVertexNormals(); return g; };
function castle(){ const g=new THREE.Group(), add=(o,x,y,z)=>{ o.position.set(x,y,z); g.add(o); return o; };
  add(tower(.122,.112,.045),0,0,0); add(tower(.060,.046,.085),0,.040,0); const ring=add(tower(.053,.053,.014,SANDD),0,.118,0); ring.castShadow=false;
  for(const [x,z] of [[-.078,-.062],[.078,-.062],[-.078,.066],[.078,.066]]){ add(tower(.033,.027,.090),x,.030,z); const c=new THREE.Mesh(new THREE.ConeGeometry(.033,.036,16),mat(SANDD)); c.castShadow=true; add(c,x,.137,z); }
  const door=add(new THREE.Mesh(new THREE.CircleGeometry(.020,16),mat('#a98550')),0,.024,.1185); door.scale.y=1.15; return g; }
function flag(){ const g=new THREE.Group(), p=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,.115,8),mat('#8a5a32')); p.position.y=.0575; g.add(p); const s=new THREE.Shape(); s.moveTo(0,0); s.lineTo(.062,-.021); s.lineTo(0,-.042); const f=new THREE.Mesh(new THREE.ShapeGeometry(s,6),mat('#e5484d',{side:THREE.DoubleSide})); f.position.y=.113; g.add(f); g.userData.f=f; p.castShadow=f.castShadow=true; return g; }
const PH=.117, qOf=(ax,a)=>new THREE.Quaternion().setFromAxisAngle(ax,a), XA=V(1,0,0), ZA=V(0,0,1);
function sand(info={}){ const lv=info.lv>=2?2:1, d=blank(lv,START(lv)), s=START(lv), {c:[cx,cz],front,tool}=SAND[lv], [px,pz]=tool.pail; d.label='堆沙堡'; d.squatStyle='B'; d.stanceFeet=true;
  const out={m:[cx-.20,front+.30],a:[cx+.20,front+.30]}, land={m:[cx-.20,front-.17],a:[cx+.20,front-.17]}, W={m:[cx-.222,cz-.02],a:[cx+.205,cz-.02]}, Y={m:1.17,a:-1.17};
  const turnIn=k=>[out[k][0]+(k==='m'?.10:.12),out[k][1]+.28];
  const a1=d.go('a',.2,[[s.a[0],s.a[1]],[-.35,front+1.02],turnIn('a'),out.a],PI-.35,.50), m1=d.go('m',.75,[[s.m[0],s.m[1]],[-.75,front+.98],turnIn('m'),out.m],PI+.35,.50);
  const T=max(a1,m1)+.1, HOP=T+1.1, IN1=HOP+.85; both(k=>d.move[k].push([HOP+.18,HOP+.72,...land[k],PI,1]));
  const w0=IN1+.15, w1=w0+hypot(land.m[0]-W.m[0],land.m[1]-W.m[1])/.20+.5; both(k=>d.move[k].push({t0:w0,t1:w1,curve:[land[k],[mix(land[k][0],W[k][0],.5)+(k==='m'?-.03:.03),mix(land[k][1],W[k][1],.5)],W[k]],yaw:Y[k],steady:true}));
  const S0=w1+.1, D=S0+.8, F1=D+6.0, COV=F1+1.3, LIFT=COV+1.7, SHOW=LIFT+1.0, BACK=SHOW+1.5, MORE=BACK+.6, FALL=MORE+5.2, LA=FALL+1.7, B2=LA+2.3, DIG2=B2+1.3, PAT2=DIG2+4.0, FL2=PAT2+1.4, COV2=FL2+1.3, LIFT2=COV2+1.4, SHOW2=LIFT2+1.1, FLAG=SHOW2+1.9, PLANT=FLAG+1.7, STAND=PLANT+.9, JOY=STAND+1.2, WB=JOY+3.0, wb1=WB+.5/.20+.4, HOP2=wb1+.5, END=HOP2+1.4;
  d.seconds=END; d.sections=[[0,'跑過去'],[HOP,'跳進沙坑'],[D,'裝沙'],[F1,'第一座'],[MORE,'越堆越高'],[FALL,'倒了'],[B2,'再堆一次'],[LIFT2,'大沙堡'],[FLAG,'插旗子'],[HOP2,'跳出來']];
  both(k=>{ d.move[k].push([STAND+.5,STAND+1.1,...W[k],Y[k]*.72,1],{t0:WB,t1:wb1,curve:[W[k],[mix(land[k][0],W[k][0],.5)+(k==='m'?-.05:.05),mix(land[k][1],W[k][1],.5)],land[k]],yaw:0,steady:true},[HOP2+.18,HOP2+.72,...out[k],0,1]);
    d.add('squat',k,[HOP,HOP+.16,HOP+.20,HOP+.32,.35],[HOP+.74,HOP+.84,HOP+.88,HOP+1.15,.30],[S0,S0+.75,STAND,STAND+.7,1],[HOP2,HOP2+.16,HOP2+.20,HOP2+.32,.35],[HOP2+.74,HOP2+.84,HOP2+.88,HOP2+1.15,.30]); });
  /* 高度：跳過沙坑的木頭邊 */
  const arc=(t,h)=>{ const u=cl((t-h-.18)/.54); return [u,.15*4*u*(1-u)]; };
  d.y=(k,t,q)=>{ const g=ground(lv,q.x,q.z); if(t<HOP) return g; if(t<HOP2){ const [u,a]=arc(t,HOP); return mix(g,SANDY,u)+a*(u<1?1:0); } const [u,a]=arc(t,HOP2); return mix(SANDY,g,u)+a; };
  const Cst=(x,y,z)=>st(cx+x,SANDY+y,cz+z), hnd=(k,i)=>d.hands[k][i];
  /* --- 水桶 ---：位置（離沙堡中心、桶底高度）和翻幾度 */
  const P0=V(px-cx,0,pz-cz), P2=V(.0,0,.205), MT=.028;                          // MT：小沙堆的頂
  const path=(a,b,u,h)=>a.clone().lerp(b,E(.15,.85,u)).add(V(0,h*sin(PI*cl(u)),0));
  function pailAt(t){ const over=V(0,MT+PH,0);
    if(t<F1) return [P0.clone(),ZA,0]; if(t<COV){ const u=(t-F1)/(COV-F1); return [path(P0,over,u,.10),ZA,PI*E(.20,.80,u)]; } if(t<LIFT) return [over.add(V(0,-.003*abs(sin((t-COV-.2)*7))*IN(COV+.2,COV+.3,COV+1.3,COV+1.4,t),0)),ZA,PI];
    if(t<SHOW){ return [over.add(V(0,.13*E(LIFT,SHOW,t),0)),ZA,PI]; } if(t<BACK){ const u=(t-SHOW)/(BACK-SHOW); return [path(V(0,MT+PH+.13,0),P0,u,.0).add(V(-.05*sin(PI*u),0,.15*sin(PI*u))),ZA,PI*(1-E(.15,.8,u))]; }
    if(t<B2) return [P0.clone(),ZA,0]; if(t<DIG2) return [path(P0,P2,(t-B2)/(DIG2-B2),.05),XA,0]; if(t<FL2) return [P2.clone(),XA,0]; const ov=V(0,MT+PH+.01,0);
    if(t<COV2){ const u=(t-FL2)/(COV2-FL2); return [path(P2,ov,u,.11),XA,-PI*E(.2,.8,u)]; } if(t<LIFT2) return [ov,XA,-PI]; if(t<SHOW2) return [ov.add(V(0,.15*E(LIFT2,SHOW2,t),0)),XA,-PI]; const u=cl((t-SHOW2)/1.3);
    return [path(V(0,MT+PH+.16,0),P0,u,.0).add(V(-.05*sin(PI*u),0,.15*sin(PI*u))),XA,-PI*(1-E(.1,.75,u))]; }
  /* 桶子邊上的一點：dir＝哪一邊、h＝桶身多高 */
  const onPail=(dx,dz,h=.07,r=.072)=>()=>{ const [p,ax,a]=pailAt(HH.t); const q=V(0,h,0).applyAxisAngle(ax,a).add(p); return Cst(q.x+dx*r,q.y,q.z+dz*r); };
  /* --- 第一次：市長撥沙、Avery 用鏟子裝桶 --- */
  const zs=k=>i=>(k==='m'?(i?1:-1):(i?-1:1)), zm=zs('m'), za=zs('a');
  for(const i of [0,1]) hnd('m',i).push([D-.3,D+.2,t=>{ const u=.5-.5*cos((t-D)*2*PI/1.5); return Cst(mix(-.115,-.050,u),.022+.030*u+.02*sin(PI*u),zm(i)*mix(.115,.045,u)); }],[F1-.2,F1+.4,null]);
  const dig=t=>{ const u=((t-D)/1.55)%1, n=(t-D)/1.55; return n<0||n>=3?[0,0,0]:[IN(0,.25,.25,.45,u),IN(.42,.68,.80,1,u),IN(.25,.30,.68,.76,u)]; };   // [往下鏟, 移到桶子上, 沙在鏟子上]
  const PATS=D+4.75, hit=t=>t>PATS&&t<F1-.4?abs(sin((t-PATS)*6.5)):0;
  const shHand=t=>{ const [a,b]=dig(t), up=max(b,E(PATS-.15,PATS+.1,t)); return V(mix(.135,.165,up)-.02*a,mix(.085,.150,up)-.035*a+.014*hit(t),mix(.045,.095,up)+.02*a); };
  const shTip=t=>{ const [a,b]=dig(t), up=max(b,E(PATS-.15,PATS+.1,t)); return V(mix(.055,P0.x,up),mix(.060,.137,up)-.050*a+.018*hit(t),mix(.120,P0.z,up)); };
  const SH0=V(tool.shovel[0]-cx,.012,tool.shovel[1]-cz);
  hnd('a',0).push([S0+.3,D-.25,()=>Cst(SH0.x+.02,.035,SH0.z-.05)],[D-.2,D+.1,t=>{ const q=shHand(t); return Cst(q.x,q.y,q.z); }],[F1-.35,F1-.05,onPail(.15,-1,.07)]);
  hnd('a',1).push([F1-.35,F1-.02,onPail(.9,.2,.07)],[COV,COV+.5,null],[LIFT-.55,LIFT-.1,onPail(.5,-.86,.07)],[BACK,BACK+.5,null]);
  hnd('a',0).push([COV,COV+.5,null],[LIFT-.55,LIFT-.1,onPail(.5,.86,.07)],[BACK,BACK+.5,null]);
  /* 市長拍桶底 */
  hnd('m',1).push([COV-.1,COV+.25,t=>Cst(-.035,MT+PH+.022+.030*abs(sin((t-COV-.2)*7)),.01)],[COV+1.35,COV+1.8,null]);
  /* --- 越堆越高：兩手輪流把沙放到塔頂 --- */
  const grow=t=>E(MORE+.6,FALL-.6,t), topY=t=>MT+PH+.105*grow(t);
  for(const i of [0,1]) hnd('m',i).push([MORE-.3,MORE+.2,t=>{ const u=.5-.5*cos((t-MORE)*2*PI/1.7+(i?PI:0)); return Cst(mix(-.115,-.030,u),mix(.03,topY(t)+.018,E(.15,.8,u)),zm(i)*mix(.10,.022,u)); }],[FALL-.15,FALL+.25,[i?-.20:.20,.40,.12]],[LA,LA+.5,null]);
  const clump=(t,i)=>{ const u=.5-.5*cos((t-MORE)*2*PI/1.7+(i?PI:0)), dn=sin((t-MORE)*2*PI/1.7+(i?PI:0))>0; return t>MORE+.2&&t<FALL-.2&&dn&&u>.06; };
  /* --- 第二次：一起裝、一起翻 --- */
  hnd('a',0).push([B2-.5,B2-.05,onPail(.9,.1,.08)],[DIG2,DIG2+.4,t=>{ const u=.5-.5*cos((t-DIG2)*2*PI/1.35); return Cst(mix(.105,.045,u),mix(.03,.155,u),mix(.085,P2.z-.02,u)); }],[PAT2-.2,PAT2+.1,t=>Cst(.030,.138+.026*abs(sin((t-PAT2)*5.5)),P2.z-.01)],[FL2-.35,FL2-.02,onPail(1,0,.07)],[SHOW2+1.2,SHOW2+1.6,null]);
  hnd('m',1).push([DIG2-.2,DIG2+.3,t=>{ const u=.5-.5*cos((t-DIG2)*2*PI/1.35+PI); return Cst(mix(-.105,-.045,u),mix(.03,.155,u),mix(.085,P2.z-.02,u)); }],[PAT2-.2,PAT2+.1,t=>Cst(-.030,.138+.026*abs(cos((t-PAT2)*5.5)),P2.z-.01)],[FL2-.35,FL2-.02,onPail(-1,0,.07)],[SHOW2+.05,SHOW2+.5,null]);
  /* --- 旗子 --- */
  const FG0=V(.135,0,.275), TOPF=V(0,.130,0), flagAt=t=>{ const u=cl((t-FLAG-.35)/(PLANT-FLAG-.35)); return path(FG0,TOPF,u,.05).add(V(0,0,.07*sin(PI*u))); };
  hnd('a',0).push([FLAG-.1,FLAG+.33,()=>{ const p=flagAt(HH.t); return Cst(p.x+.022,p.y+.050,p.z); }],[PLANT+.2,PLANT+.65,null]);
  both(k=>{ const o=k==='m'?'a':'m', pile=(y=.08)=>()=>Cst(0,y,.02), tw=()=>Cst(0,topY(HH.t),0);
    d.add('lean',k,[D-.2,D+.3,F1-.2,F1+.3,k==='m'?.16:.13],[DIG2,DIG2+.4,SHOW2,SHOW2+.5,.13]);
    d.add('look',k,[0,null],[T-.2,'mate'],[HOP,()=>Cst(0,.1,.1)],[w1-.4,'mate'],[D-.2,k==='m'?pile(.04):()=>{ const p=shTip(HH.t); return Cst(p.x,p.y,p.z); }],[D+3.6,k==='m'?'mate':'mate'],[D+4.5,k==='m'?()=>HH.front('a',0,.45,.1):()=>Cst(P0.x,.12,P0.z)],[F1,pile(.12)],[SHOW-.3,pile(.12)],[SHOW+.5,'mate'],[MORE,tw],[FALL+.9,pile(.03)],[LA-.1,'mate'],[B2,()=>Cst(P2.x,.1,P2.z)],[DIG2+1.9,'mate'],[DIG2+2.8,()=>Cst(P2.x,.1,P2.z)],[FL2,pile(.13)],[SHOW2+1.0,'mate'],[FLAG,()=>{ const p=flagAt(HH.t); return Cst(p.x,p.y+.08,p.z); }],[PLANT+.5,'mate'],[STAND+.3,pile(.12)],[JOY-.5,'mate'],[WB,'cam']);
    d.add('nod',k,[T+.35,T+.55,T+.6,T+.9,.12]); d.add('fx',k,[SHOW+.2,'star'],[FALL+.05,'startle',[]],[LA,'laugh'],[SHOW2+.15,'exclaim',[]],[JOY,'joystar',[0,1]]); });
  d.add('nod','m',[PLANT+.55,PLANT+.75,PLANT+.8,PLANT+1.1,.12],[SHOW+.9,SHOW+1.1,SHOW+1.15,SHOW+1.4,.10]);
  d.add('lean','a',[MORE+1.4,FALL-.9,FALL+.1,FALL+1.0,-.13],[FALL,FALL+.2,FALL+.7,FALL+1.3,-.12]); d.add('lean','m',[COV-.4,COV,COV+1.3,COV+1.8,.14],[MORE-.2,MORE+.3,FALL-.1,FALL+.1,.12],[FALL,FALL+.2,FALL+.7,FALL+1.3,-.16]);
  d.add('lean','a',[F1,F1+.5,COV+.2,COV+.7,.13],[LIFT-.5,LIFT,BACK-.5,BACK,.12],[FLAG,FLAG+.6,PLANT,PLANT+.6,.12]);
  d.face.m=[[0,'smile'],[.7,'normal'],[T,'smile'],[HOP,'laugh'],[w0+.4,'normal'],[D,'focus'],[D+3.5,'smile'],[COV,'normal'],[SHOW,'laugh'],[BACK,'smile'],[MORE+.4,'focus'],[FALL,'oh'],[FALL+1.1,'normal'],[LA,'laugh'],[B2,'smile'],[DIG2,'focus'],[DIG2+1.9,'smile'],[FL2,'focus'],[LIFT2+.5,'oh'],[SHOW2+1.1,'smile'],[JOY,'laugh'],[WB,'smile']];
  d.face.a=[[0,'smile'],[.3,'normal'],[T,'smile'],[HOP,'laugh'],[w0+.4,'normal'],[D+3.5,'smile'],[D+4.5,'focus'],[COV,'smile'],[LIFT,'focus'],[SHOW,'laugh'],[BACK,'normal'],[MORE+2.2,'oh'],[FALL+1.1,'normal'],[LA,'laugh'],[B2,'smile'],[DIG2,'normal'],[DIG2+1.9,'smile'],[FL2,'focus'],[LIFT2+.5,'oh'],[SHOW2+1.1,'smile'],[FLAG+.3,'focus'],[PLANT+.3,'smile'],[JOY,'laugh'],[WB,'smile']];
  const put=(o,p,q)=>{ const H=HH; H.S.updateWorldMatrix(true,false); o.parent.updateWorldMatrix(true,false); o.position.copy(o.parent.worldToLocal(H.S.localToWorld(p.clone()))); o.quaternion.copy(q); };
  Object.assign(d,{
    build(S,H){ begin(S,H); const P={pail:H.lot.getObjectByName('沙坑水桶'),sh:H.lot.getObjectByName('沙坑鏟子')}; for(const o of [P.pail,P.sh]) if(o) o.userData.home??=[o.position.clone(),o.quaternion.clone()];
      const g=P.g=new THREE.Group(); g.position.copy(Cst(0,0,0)); S.add(g); P.heap=new THREE.Mesh(heapGeo(),mat(SANDC)); P.heap.castShadow=P.heap.receiveShadow=true; g.add(P.heap);
      P.tw=new THREE.Group(); P.tw.position.y=MT-.006; g.add(P.tw); P.t1=tower(.069,.054,PH); P.t2=new THREE.Group(); P.t2.position.y=PH-.004; P.t2.add(tower(.056,.040,.060)); const b=tower(.041,.024,.050,SANDD); b.position.y=.056; P.t2.add(b); P.tw.add(P.t1,P.t2);
      P.big=castle(); P.big.position.y=.004; g.add(P.big); P.flag=flag(); g.add(P.flag);
      P.fill=new THREE.Mesh(new THREE.CircleGeometry(.064,20).rotateX(-PI/2),mat(SANDC)); g.add(P.fill); const ball=()=>{ const o=new THREE.Mesh(new THREE.SphereGeometry(.017,10,8),mat(SANDC)); o.castShadow=true; g.add(o); return o; };
      P.scoop=ball(); P.cl=[ball(),ball(),ball(),ball()]; P.dust=[...Array(16)].map(()=>{ const o=new THREE.Mesh(new THREE.SphereGeometry(.008,6,5),mat(SANDC)); g.add(o); return o; }); return P; },
    props(t,H,_,P){ HH=H; const [pp,ax,an]=pailAt(t); if(P.pail) put(P.pail,Cst(pp.x,pp.y,pp.z),qOf(ax,an));
      /* 桶子裡的沙 */
      const f1=E(D+.9,D+4.6,t), f2=E(DIG2+.3,PAT2,t), full=t<F1+.5?f1:t<B2?0:t<FL2+.5?f2:0; P.fill.visible=full>.03&&abs(an)<1.5; if(P.fill.visible){ P.fill.scale.setScalar(mix(.74,.98,full)); P.fill.position.copy(V(0,mix(.02,.108,full),0).applyAxisAngle(ax,an).add(pp)); P.fill.quaternion.copy(qOf(ax,an)); }
      /* 鏟子 */
      if(P.sh){ const u=E(D-.2,D+.1,t)*(1-E(F1-.35,F1-.05,t)), a=shTip(t), b=shHand(t), dir=a.clone().sub(b).normalize(), yaw=qOf(V(0,1,0),.7), hold=new THREE.Quaternion().setFromUnitVectors(V(1,0,0),dir), o=b.clone().addScaledVector(dir,.125).lerp(SH0,1-u); put(P.sh,Cst(o.x,o.y,o.z),yaw.slerp(hold,u));
        const q=dig(t)[2]; P.scoop.visible=q>.05; P.scoop.scale.set(q,q*.7,q); P.scoop.position.copy(b).addScaledVector(dir,.155).add(V(0,.012,0)); }
      /* 沙堆、沙塔 */
      const h0=E(D,D+5,t), fall=E(FALL-.05,FALL+.40,t), flat2=E(LA,DIG2+2,t), out=1-E(HOP2+.30,HOP2+.62,t); P.heap.visible=h0>.02&&out>.02;
      const hr=mix(.05,.112,h0)+.030*fall*(1-flat2), hh=mix(.005,MT+.006,h0)+.040*fall*(1-flat2); P.heap.scale.set(hr*out+1e-4,hh*out+1e-4,hr*out+1e-4);
      P.tw.visible=t>LIFT-.05&&fall<.97; const gr=grow(t), wob=.055*gr*sin((t-MORE)*3.1)+.05*E(FALL-1.0,FALL-.1,t)*sin((t-MORE)*7); P.tw.rotation.z=wob+.75*fall*fall; P.tw.scale.set(1+.25*fall,max(.02,1-fall),1+.25*fall); P.t2.visible=gr>.10; P.t2.scale.set(.55+.45*gr,max(.01,gr),.55+.45*gr);
      [0,1].forEach(i=>{ const on=clump(t,i), o=P.cl[i]; o.visible=on; if(on) o.position.copy(H.palm('m',i).sub(P.g.position)).add(V(.012,.012,0)); });
      /* 第二次：手上的沙 */
      [['a',0,0],['m',1,PI]].forEach(([k,i,ph],j)=>{ const a=(t-DIG2)*2*PI/1.35+ph, on=t>DIG2+.4&&t<PAT2-.25&&sin(a)>0&&cos(a)<.8, o=P.cl[2+j]; o.visible=on; if(on) o.position.copy(H.palm(k,i).sub(P.g.position)).add(V(k==='m'?.010:-.010,.012,.008)); });
      P.dust.forEach((o,i)=>{ const u=(t-FALL-.12-(i%4)*.03)/.85, a=i*2.4; o.visible=u>0&&u<1; if(o.visible){ o.position.set(cos(a)*(.05+.16*u),.03+(.10+.05*(i%3))*4*u*(1-u)*.8,sin(a)*(.05+.13*u)); o.scale.setScalar(1-u*.6); } });
      /* 大沙堡 */
      P.big.visible=t>LIFT2-.02&&out>.02; const pop=E(LIFT2+.35,SHOW2+.10,t); P.big.scale.set(mix(.36,.88,pop)*out+1e-4,mix(.62,1,pop)*out+1e-4,mix(.36,.88,pop)*out+1e-4);
      const fk=E(HOP+.25,HOP+.60,t)*out, fp=flagAt(t); P.flag.visible=fk>.02; P.flag.scale.setScalar(max(.001,fk)); P.flag.position.copy(fp); P.flag.userData.f.rotation.y=-.35+.25*sin(t*3.2); 
      t<HOP-.3?shot(H,[cx+.45,.45,front+.45],6,24,2.7,2.2):t<w1-.6?shot(H,[cx,.45,front],3,22,1.9,1.5):t<STAND+.4?shot(H,[cx,SANDY+.15,cz+.03],t>F1&&t<BACK?-3:3,22,1.02,.80):t<WB+.6?shot(H,[cx,SANDY+.24,cz+.05],0,18,1.35,1.05):shot(H,[cx,.45,front],2,20,1.8,1.4); },
    end(H){ const P=H.props||{}; for(const o of [P.pail,P.sh]) if(o?.userData.home){ o.position.copy(o.userData.home[0]); o.quaternion.copy(o.userData.home[1]); } camOff(); } });
  return d; }

export const PARK={xParkSlide:slide(),xParkRide:ride(),xParkSand:info=>sand(info)};
