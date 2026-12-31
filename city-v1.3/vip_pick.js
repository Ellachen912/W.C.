/* 12-31 採番茄 xPickTomato、採茄子 xPickEggplant（家長同意的分鏡，茄子沿用番茄）：菜園 Lv2。
   小跑步到旁邊 → 跳一下拿出籃子 → Avery 指一顆 → 市長一次摘一顆，Avery 提籃子靠過去接（三顆） → 一起看籃子 → 超開心（星星） → 待機：左右搖晃，一直等到小朋友點推車（推車還沒做，點了先跳一下收走）。
   一個人在做的時候，另一個人左右搖晃等（必讀「七」）。位置都寫菜園座標，再換成舞台座標；舞台 +z 朝鏡頭。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { withCart } from './vip_cart.js?v=harvest1262';
import { basket } from './vip_lemon.js?v=harvest1262';
import { camOff, idleLook } from './vip_pumpkin.js?v=harvest1262';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), D=PI/180, SC={m:.56,a:.448}, BS=1.25;
/* o 舞台原點、r 鏡頭方向；m、a 站位；yp 摘的時候、yd 放籃子、ye 最後的面向（菜園座標的角度） */
export const SPOT={
  tomato:{group:'採番茄',o:[-.20,.68],r:0,m:[-.36,.655],a:[-.045,.725],yp:128*D,yd:54*D,ye:{m:38*D,a:-45*D},ya:-86*D,grab:[.030,.004],r0:.028,slot:[[-.031,.036,.018],[.031,.036,.018],[0,.040,-.034]],tilt:0},
  eggplant:{group:'採茄子',o:[.76,.80],r:-15*D,m:[.615,.885],a:[.925,.740],yp:18*D,yd:72*D,ye:{m:5*D,a:-60*D},ya:-86*D,grab:[.034,0],r0:.034,slot:[[-.032,.082,.016],[.032,.082,.016],[0,.084,-.034]],tilt:.22}};
const ARR=1, HOPA=ARR+1.5, LOOK=HOPA+1.35, G1=LOOK+1.75, PER=2.6, N=3, END=G1+PER*N, SEE=END+.1, JOY=SEE+1.25, WAIT=JOY+2.7, HOLD=WAIT+1.4, HOPE=HOLD+1.3, SEC=HOPE+1.6;
const TAKE=j=>G1+j*PER+.95, DROP=j=>G1+j*PER+1.95;
const CEN=[0,.250,.325];   // 籃子底在 Avery 身體前面哪裡（她自己的比例）

const make=kind=>()=>{ const P0=SPOT[kind], c=cos(P0.r), s=sin(P0.r);
  const st=([x,z])=>{ const a=x-P0.o[0], b=z-P0.o[1]; return [a*c-b*s,a*s+b*c]; }, AT={m:st(P0.m),a:st(P0.a)}, Y=y=>y-P0.r;
  const fruit=j=>HH().props.home[j].clone(),   /* 一定要 clone：引擎看東西時會直接改這個座標 */
    bk=()=>HH().props.bask, mouth=(y=.10)=>bk().position.clone().add(V(0,y*BS,0));
  const move={}, look={}, face={}, fx={}, hands={m:[[],[]],a:[[],[]]}, nod={}, lean={}, squat={}, twist={};
  move.m=[[...AT.m,Y(PI/2)],[ARR,ARR+.9,...AT.m,Y(P0.yp)]]; move.a=[[...AT.a,Y(PI/2)],[ARR,ARR+2.0,...AT.a,Y(P0.ya)]];   // 到了先順著跑來的方向，再慢慢轉過來
  look.m=[[0,null],[HOPA+.1,'mate'],[LOOK+.55,()=>fruit(0)]]; look.a=[[0,null],[HOPA+.1,'mate'],[LOOK-.1,()=>fruit(0)],[LOOK+1.15,'mate']];
  nod.m=[[LOOK+1.0,LOOK+1.25,LOOK+1.3,LOOK+1.6,.12]]; nod.a=[]; lean.m=[]; lean.a=[]; squat.m=[]; twist.m=[]; twist.a=[]; squat.a=[];
  const rel=y=>{ const g=P0.grab; return [sin(y)*g[0],g[1],cos(y)*g[0]]; }, palmAt=j=>()=>{ const d=rel(HH().pos('m').yaw); return fruit(j).clone().sub(V(...d)); };
  for(let j=0;j<N;j++){ const b=G1+j*PER, T=TAKE(j), R=DROP(j);
    if(j) move.m.push([b-.15,b+.55,...AT.m,Y(P0.yp)]); move.m.push([T+.12,R-.15,...AT.m,Y(P0.yd)]);
    look.m.push([b-.1,()=>fruit(j)],[T+.35,()=>mouth()]); if(j) look.a.push([b+.2,()=>fruit(j)]); look.a.push([T+.05,()=>HH().props.f[j].position.clone()],[R+.35,'mate']);
    lean.m.push([b+.25,T-.15,T,T+.5,.22],[T+.45,R-.1,R+.05,R+.5,.12]); squat.m.push([b+.25,T-.15,T,T+.5,.10]);
    lean.a.push([T+.30,R-.12,R+.1,R+.6,.07]);
    hands.m[0].push([b+.15,T-.12,palmAt(j)],[T+.10,T+.50,()=>HH().front('m',kind==='tomato'?.15:.25,kind==='tomato'?.45:.40,.27)],[T+.52,R-.06,()=>mouth(.165)],[R+.12,R+.55,()=>HH().front('m',.17,.36,.20)]); }
  hands.m[0].push([END-.15,END+.5,null]);
  const e=P0.ye; move.m.push([SEE,SEE+.6,...AT.m,Y(P0.yd-(P0.yd-e.m)*.35)],[JOY-.55,JOY+.2,...AT.m,Y(e.m)]); move.a.push([JOY-.55,JOY+.2,...AT.a,Y(e.a)]);
  for(const k of ['m','a']){ look[k].push([SEE,()=>mouth(.06)],[JOY-.25,'mate'],[JOY+1.2,()=>HH().front(k,0,.64,1.5)],[WAIT-.1,'mate'],[WAIT+.9,()=>idleLook(k,()=>mouth(.06))]);
    face[k]=[[0,'smile'],[JOY-.05,'laugh'],[WAIT-.1,'smile'],[HOPE-.6,'smile']]; fx[k]=[[JOY,'joystar',k==='m'?[0,1]:[]]];   // 12-31 11:32 家長：結尾用超開心（星星）；市長拍手，Avery 拿著籃子只有星星
    }
  face.m.splice(1,0,[G1,'focus'],[TAKE(0)+.1,'smile'],[G1+PER,'focus'],[TAKE(1)+.1,'smile'],[G1+2*PER,'focus'],[TAKE(2)+.1,'smile']);
  /* Avery 兩手扶著籃口靠自己這一側；左手先指一下 */
  const RM=.064*BS/SC.a, hold=i=>()=>PP().a.body.localToWorld(V((i?-1:1)*RM*.80,CEN[1]+.070*BS/SC.a,CEN[2]-RM*.62)).applyMatrix4(HH().S.matrixWorld.clone().invert());
  for(const i of [0,1]) hands.a[i].push([HOPA+.40,HOPA+.75,hold(i)],[HOPE+.35,HOPE+.8,null]);
  hands.a[0].splice(1,0,[LOOK,LOOK+.5,()=>{ const p=HH().pos('a'), f=fruit(0), S0=HH().front('a',.10,.44,.02), d=f.clone().sub(S0).normalize(); return S0.add(d.multiplyScalar(.092)); }],[LOOK+1.15,LOOK+1.65,hold(0)]);
  /* 搖晃統一 4 度（12-31 11:46 家長），幅度寫在 vip_xmas_acts.js */
  /* 誰在等：[強度, 從什麼時候開始搖] */
  const W={m:[],a:[]}; for(let j=0;j<N;j++) W.a.push([G1+j*PER-(j?.35:.1),DROP(j)-.65]); W.m.push([WAIT+.7,HOPE-.3]); W.a.push([WAIT+.7,HOPE-.3]);
  const sway=(k,t)=>{ for(const [a,b] of W[k]) if(t>a&&t<b) return [IN(a,a+.5,b-.5,b,t),t-a+(HH().holdT||0)]; return null; };
  const stance=(k,t)=>E(ARR+.1,ARR+.8,t);   // 到了、轉身的時候腳就自然分開，之後不再動
  return { hold:HOLD, stance, jupKeep:true, cam:1.3, mateCam:1.35, camF:1.7, leanMax:.42, t0:ARR, seconds:SEC, hops:[HOPA], hopEnd:HOPE, move, look, face, fx, hands, nod, lean, squat, twist, sway,
    /* 手肘固定往後，不會跟手臂成一直線而來回翻 */
    elbowPole:(k,t,i)=>k==='a'?V((i?-1:1)*1,-.5,-.35):V((i?-1:1)*.55,-.25,-.85),
    build(S,H){ const G=H.lot?.getObjectByName(P0.group), P={G,f:[],home:[],src:[],bask:basket()}; P.bask.scale.setScalar(BS); S.add(P.bask);
      if(G){ clearInterval(G.userData.back); G.updateWorldMatrix(true,true); }
      for(let j=0;j<N;j++){ const src=G?.userData.picks[j], o=new THREE.Group(); if(src){ src.visible=true; src.scale.setScalar(1); G.userData.branch?.[j]?.scale.setScalar(1); const q=src.clone(true); q.position.set(0,-(G.userData.mid||0),0); o.add(q); o.rotation.y=-P0.r; } o.visible=false; S.add(o); P.f.push(o); P.src.push(src);
        P.home.push(src?S.worldToLocal(src.getWorldPosition(V()).add(V(0,(G.userData.mid||0)*src.getWorldScale(V()).y,0))):V(0,.3,.2)); } return P; },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.5,t))); },
    props(t,H,K,P){ const inv=H.S.matrixWorld.clone().invert(), A=PP().a; if(!A?.on) return;
      const pop=E(HOPA+.45,HOPA+.85,t)*(1-E(HOPE+.45,HOPE+.85,t)); P.bask.visible=pop>.01; P.bask.scale.setScalar(BS*pop+1e-4);
      const near=1; P.bask.position.copy(A.body.localToWorld(V(...CEN))).applyMatrix4(inv); { const q=A.body.getWorldQuaternion(new THREE.Quaternion()), qs=H.S.getWorldQuaternion(new THREE.Quaternion()).invert(), eu=new THREE.Euler().setFromQuaternion(qs.multiply(q),'YXZ'); P.bask.rotation.set(eu.x*.25,eu.y,eu.z*.8*near,'YXZ'); } P.bask.updateMatrix();
      P.f.forEach((o,j)=>{ const T=TAKE(j), R=DROP(j), on=t>=T-.02; if(P.src[j]) P.src[j].visible=!on; o.visible=on&&pop>.01; if(!on) return;
        const d=rel(H.pos('m',t).yaw), pal=H.palm('m',0).add(V(...d)), sl=V(...P0.slot[j]).multiplyScalar(1/BS*pop).multiplyScalar(1).applyMatrix4(P.bask.matrix); o.scale.setScalar(max(1e-4,pop));
        if(t<R) o.position.copy(P.home[j]).lerp(pal,E(T-.02,T+.12,t)); else { o.userData.rel??=pal.clone(); const u=min(1,(t-R)/.20); o.position.copy(o.userData.rel).lerp(sl,u); o.position.y=o.userData.rel.y+(sl.y-o.userData.rel.y)*u*u; }
        if(P0.tilt){ const u=E(R-.1,R+.2,t), a=P0.slot[j]; o.rotation.set(a[2]/.035*P0.tilt*u,0,-a[0]/.035*P0.tilt*u); } });
      /* 摘下來時，那一枝輕輕晃 */
      P.G?.userData.branch?.forEach((b,j)=>{ const u=t-TAKE(j); b.scale.setScalar(u<0?1:1-.80*E(0,.30,u)+.10*Math.exp(-u*5)*sin(u*16)*E(.1,.3,u)); });   /* 12-31 家長：摘完的長枝條擋住籃子 → 彈回竹竿旁邊 */
      const tw=P.G?.userData.twig; if(tw){ let q=0; for(let j=0;j<N;j++){ const u=t-TAKE(j); if(u>-.35) q+=u<0?.35*E(-.35,0,u):.35*Math.exp(-u*3.2)*cos(u*15); } tw.position.set(-.012*q*sin(P0.yp),.004*q,-.012*q*cos(P0.yp)); }
    },
    end(H){ camOff(); const P=H.props, G=P?.G; if(!G) return; G.userData.twig?.position.set(0,0,0); let n=0; clearInterval(G.userData.back); const L=P.src.filter(o=>o&&!o.visible); L.forEach(o=>{ o.visible=true; o.scale.setScalar(1e-4); });
      G.userData.back=setInterval(()=>{ n+=1/30; L.forEach(o=>o.scale.setScalar(max(1e-4,E(.6,2.4,n)))); G.userData.branch?.forEach(b=>b.scale.setScalar(max(b.scale.x,.20+.80*E(0,1.2,n)))); if(n>2.5) clearInterval(G.userData.back); },33); }
  }; };
/* 12-31：採完接推車（vip_cart.js）。Avery 比較矮，舉不到袋口 → 點了以後把籃子交給市長倒 */
const VIA=[[-.80,.79],[-1.04,.74]], cartOf=k=>({o:SPOT[k].o,r:SPOT[k].r,side:1,via:VIA,mode:'basket',kind:k,items:P=>P.f,wide:.078,low:.010});
const T1=withCart(make('tomato'),cartOf('tomato')), T2=withCart(make('eggplant'),cartOf('eggplant'));
export const PICKS={xPickTomato:T1,xPickEggplant:T2};
