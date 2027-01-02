/* 12-30 拔南瓜 xPickPumpkin（家長同意的分鏡）：菜園 Lv2，番茄和南瓜中間的走道，兩人面向鏡頭。
   小跑步進走道 → Avery 拔，拔不動，抬頭看市長 → 市長點頭、一起抱 → 互看點頭，拉一次、兩次 → 南瓜鬆開，兩人晃一下、嚇一跳、大笑
   → 一起捧起來給鏡頭看 → 跳一下，收走。舞台原點＝那顆南瓜後面的走道，+z 朝鏡頭。南瓜和藤是菜園原本的（garden_crop.js 的「拔南瓜」）。 */
import * as THREE from 'three';
import { withCart } from './vip_cart.js?v=bakery0102c';
import { SHOPKIT } from './vip_shop.js?v=fd5';
const {E,IN,secs,dir,IN_SPD,aside,HH}=SHOPKIT, {sin,cos,PI,max,min}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), OUT={m:-1,a:1};
const START={m:[-1.02,.05],a:[-.74,.03]}, AT={m:[-.200,.078],a:[.118,.092]}, DUO={m:[-.216,.076],a:[.181,.088]}, UP={m:[-.168,.074],a:[.146,.088]}, RP=.054;
const RUN={m:.55,a:.15}, ARR=RUN.m+secs([START.m,AT.m],IN_SPD), TURN=ARR+1.0, SQA=TURN+.5, TUG=SQA+1.5, ASK=TUG+2.0, YES=ASK+1.0, JOIN=YES+1.0, READY=JOIN+1.5, P1=READY+1.3, P2=P1+1.25, POP=P2+.75, LAUGH=POP+1.75, CAM=LAUGH+2.0, STAR=CAM+.8, HOLD=STAR+3.6, HOPE=HOLD+1.3, SEC=HOPE+1.6;
/* 拉：0～1 的用力程度（拉一下、放鬆一點） */
const solo=t=>IN(TUG,TUG+.45,TUG+.7,TUG+1.0,t)+IN(TUG+1.0,TUG+1.4,TUG+1.65,TUG+2.0,t), duo=t=>IN(P1,P1+.45,P1+.75,P1+1.1,t)+E(P2,P2+.7,t)*(1-E(POP,POP+.1,t)), effort=t=>.6*solo(t)+duo(t);
const shiver=t=>effort(t)*.0035*sin(t*31);
/* 南瓜在哪裡（舞台座標） */
function gourd(t){ const P=HH().props, b=P.at, e=effort(t), pull=V(b.x+shiver(t),b.y+.016*e,b.z-.016*e); if(t<POP) return pull;
  const u=E(POP,POP+.55,t), w=t-POP, wob=Math.exp(-w*2.2)*sin(w*9), low=P.thin?.034:0, top=V(.001+.018*wob,.236-low+.022*E(CAM,CAM+.8,t)+.008*sin((t-STAR)*4)*IN(STAR,STAR+.4,HOPE-1.4,HOPE-1,t),.122+low*.55);   /* 紅蘿蔔拿低、拿前面一點，葉子不碰到臉 */ const sw=HH().def.sway?.('m',t); return pull.lerp(top,u).add(V(sw?.006*sin(sw[1]*2*PI/1.6)*sw[0]:0,.05*sin(PI*u),0)); }
/* 12-31 家長：市長手臂穿過胸口 → 身體轉向南瓜，內側手在後面、外側手在靠鏡頭那一側，手臂不橫過身體 */
const GRIP={m:[[-.30,.28,-.88],[-.88,.30,.28]],a:[[.88,.30,.28],[.30,.28,-.88]]}, HOLDG={m:[[-.36,-.15,-.90],[-.78,-.15,.58]],a:[[.78,-.15,.58],[.36,-.15,-.90]]};
const grip=(k,i,t)=>{ const d=V(...GRIP[k][i]).lerp(V(...HOLDG[k][i]),E(POP+.1,POP+.8,t)); if(k==='a'&&i===1){ d.lerp(V(-.15,.10,-.98),1-E(YES,JOIN,t)); } d.normalize(); const thin=HH().props.thin, r=(thin?.012+.024*E(POP,POP+.3,t):RP)+(k==='m'?.018:.0145); return gourd(t).add(V(d.x*r,d.y*r*.75+(thin?(k==='m'?.016:-.016):0),d.z*r));   /* 紅蘿蔔的葉子細：市長抓上面、Avery 抓下面 */ };
export function cam(H,k,at,w,h,el){ const c=globalThis.__actClose??={k:0,at:V()}; c.cine=1; c.front=1; c.k=k; if(k<=0) return; const S=H.S, f=S.localToWorld(V(0,0,1)).sub(S.localToWorld(V())); c.at.copy(S.localToWorld(at)); c.yaw=Math.atan2(f.x,f.z); c.el=el*PI/180; c.w=w; c.h=h; }
export const camOff=()=>{ const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } };

/* 待機時輪流看：對方 → 鏡頭（小朋友）→ 手上的東西，兩人錯開（採收動作共用） */
export const idleLook=(k,item)=>{ const m=k==='m', u=((HH().holdT||0)+(m?0:2.6))%7.8; return u<2.6?HH().front(m?'a':'m',0,m?.60:.62,.05):u<5.6?HH().front(k,0,.64,1.5):item(); };
/* carrot：紅蘿蔔用力拔版，同一套動作，一次拔出三根（12-31 家長） */
const make=carrot=>()=>{ const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={}, twist={};
  for(const k of ['m','a']){ const o=OUT[k], m=k==='m', r1=ARR, at=()=>gourd(HH().t), camP=()=>HH().front(k,0,.70,1.5);
    const nr=([x,z])=>carrot?[x*.89,z+.012]:[x,z];   /* 紅蘿蔔細，站近一點手才抓得到 */
    move[k]=[[...nr(AT[k]),PI/2],[r1,r1+1.25,...nr(AT[k]),-o*.10],[YES+.35,YES+1.0,...nr(DUO[k]),-o*.64,1],
      [POP+.85,POP+1.65,...nr(UP[k]),-o*1.10],[CAM-.3,CAM+.6,...nr(UP[k]),-o*.76]];
    look[k]=[[0,null],[r1-.1,at],[TURN-.3,'mate'],[SQA-.1,at],...(m?[[ASK-.2,'mate'],[YES+.8,at]]:[[ASK-.15,'mate'],[YES+.9,at]]),[READY-.2,'mate'],[P1-.25,at],[POP+.75,'mate'],[CAM,camP],[STAR+2.9,()=>idleLook(k,at)]];
    nod[k]=[...(m?[[YES,YES+.25,YES+.3,YES+.6,.13],[YES+.6,YES+.8,YES+.82,YES+1.05,.08]]:[]),[READY+.2,READY+.45,READY+.5,READY+.8,.12],[HOPE-.75,HOPE-.55,HOPE-.5,HOPE-.25,.10]];
    const t0=m?YES+.95:SQA, e=m?.20:.36, L=lean[k]=[[t0,t0+.7,POP-.05,POP+.35,e],[POP,POP+.28,POP+.5,POP+1.1,-.13],[POP+.5,POP+.85,POP+.95,POP+1.4,.06]];
    const back=(a,b,c,d,v)=>L.push([a,b,c,d,-v]); if(!m) back(YES+.35,YES+1.0,POP-.05,POP+.35,.16); if(!m){ back(TUG,TUG+.45,TUG+.7,TUG+1.0,.12); back(TUG+1.0,TUG+1.4,TUG+1.65,TUG+2.0,.12); } back(P1,P1+.45,P1+.75,P1+1.1,.12); back(P2,P2+.7,POP,POP+.2,.15);
    squat[k]=[[t0,t0+.75,POP,POP+.5,m?.42:.20],...(m?[]:[[TUG,TUG+.45,TUG+.7,TUG+1.0,.10],[TUG+1.0,TUG+1.4,TUG+1.65,TUG+2.0,.10]]),[P1,P1+.45,P1+.75,P1+1.1,.12],[P2,P2+.7,POP,POP+.2,.14]];
    twist[k]=[[t0,t0+.8,POP,POP+.5,-o*(m?.06:.05)]];
    face[k]=[[0,'smile'],[SQA,m?'smile':'normal'],...(m?[[JOIN,'normal']]:[[TUG,'focus'],[ASK-.1,'normal'],[YES+.3,'smile']]),[READY,'smile'],[P1-.1,'focus'],[POP,'normal'],[LAUGH-.4,'smile'],[LAUGH,'laugh'],[CAM-.2,'smile'],[STAR-.1,'laugh'],[STAR+2.6,'smile']];
    fx[k]=[...(m?[]:[[ASK,'ask',[]]]),[POP+.12,'startle',[]],[LAUGH,'laugh',null,2],[STAR,'joystar',[]]];
    const h0=m?YES+1.0:SQA+.45, H=[0,1].map(i=>[[h0,h0+.95,t=>grip(k,i,t)],[HOPE+.35,HOPE+.8,null]]);
    /* 一起拔：12-30 家長：兩隻手一起拔，外側手碰不到沒關係，有伸過去就好 */
    
    if(!m){ const io=0; H[1].splice(1,0,[ASK-.1,ASK+.5,()=>HH().front('a',-.07,.36,.17)],[YES+.7,YES+1.3,t=>grip(k,1,t)]); }
    if(!m) for(const i of [0]) H[i].unshift(...[]);
    hands[k]=H; }
  return { hold:HOLD, stance:(k,t)=>E(ARR+.1,ARR+.8,t), sway:(k,t)=>t>STAR+2.7&&t<HOPE-.3?[IN(STAR+2.7,STAR+3.3,HOPE-.8,HOPE-.3,t),t-STAR-2.7+(HH().holdT||0)]:null, jupKeep:true, cam:1.3, mateCam:1.2, camF:1.7, leanMax:.50, elbowPole:(k,t,i)=>t>YES&&(k==='m')===(i===1)?V((i?-1:1)*.9,-.8,.35):null, t0:ARR, seconds:SEC, hopEnd:HOPE, move, look, face, fx, hands, nod, lean, squat, twist,
    gaze:(k,t)=>.7*IN(SQA,SQA+.4,POP,POP+.4,t),
    elbowPole:(k,t,i)=>t>SQA?V((i?-1:1)*1,-.55,-.4):null,
    build(S,H,K){ const G=H.lot?.getObjectByName(carrot?'拔紅蘿蔔':'拔南瓜'), P={G,rp:RP,thin:carrot,pick:G?.userData.pick,vine:G?.userData.vine,at:V(0,.18,.253),dirt:[]}; if(G){ clearInterval(G.userData.back); G.userData.reset?.(); P.pick.visible=true; P.pick.scale.setScalar(1); P.pick.position.set(0,0,0); G.updateWorldMatrix(true,true); P.at=S.worldToLocal(G.localToWorld(V(...G.userData.at))); }
      const m=new THREE.MeshStandardMaterial({color:'#7a5439',roughness:1}); for(let i=0;i<9;i++){ const o=new THREE.Mesh(new THREE.IcosahedronGeometry(.0085+.004*(i%3),0),m); o.visible=false; S.add(o); P.dirt.push(o); } return P; },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.5,t))); },
    props(t,H,K,P){ const G=P.G; if(G){ G.userData.swap?.(t<POP?0:E(POP,POP+.25,t)*.999+.001);   /* 紅蘿蔔：拔出來那一刻一根變三根 */
        const p=gourd(min(t,HOPE)), s=1-E(HOPE+.45,HOPE+.85,t); G.updateWorldMatrix(true,true); const at=V(...G.userData.at), to=G.worldToLocal(H.S.localToWorld(p.clone())); /* 模型的點是畫在菜園座標上，放大縮小和轉都以南瓜中心為準 */
        const q=P.pick, tilt=t<POP?.10*effort(t):.16*Math.exp(-(t-POP)*2)*sin((t-POP)*9); q.quaternion.setFromAxisAngle(G.worldToLocal(H.S.localToWorld(V(1,0,0))).sub(G.worldToLocal(H.S.localToWorld(V()))).normalize(),-tilt); q.scale.setScalar(max(1e-4,s)); q.visible=s>.01; q.position.copy(to).sub(at.clone().multiplyScalar(max(1e-4,s)).applyQuaternion(q.quaternion));
        const e=effort(t), after=t>POP?Math.exp(-(t-POP)*2.4)*sin((t-POP)*13):0; P.vine.position.set(.006*e*sin(t*17)+.010*after,.007*e+.008*Math.abs(after),-.008*e); }
      P.dirt.forEach((o,i)=>{ const u=(t-POP)/(.55+.05*(i%4)); o.visible=u>0&&u<1; if(!o.visible) return; const a=i*2.4, r=.03+.055*u*(1+.3*(i%3)); o.position.set(P.at.x+cos(a)*r,P.at.y-.02+(.10+.03*(i%3))*4*u*(1-u)*.9-.01*u,P.at.z+sin(a)*r*.7); o.rotation.set(u*6,a,u*4); });
      cam(H,IN(CAM+.3,CAM+.95,STAR+2.5,STAR+3.3,t),V(-.015,.40,.10),1.02,.95,21); },
    end(H){ camOff(); const G=H.props?.G; if(!G) return; G.userData.swap?.(0); const q=H.props.pick, at=V(...G.userData.at); H.props.vine.position.set(0,0,0); q.quaternion.identity(); let n=0; clearInterval(G.userData.back); q.visible=true; G.userData.back=setInterval(()=>{ n+=1/30; const s=max(1e-4,E(.6,2.4,n)); q.scale.setScalar(s); q.position.copy(at).multiplyScalar(1-s); if(n>2.5){ clearInterval(G.userData.back); q.scale.setScalar(1); q.position.set(0,0,0); } },33); q.scale.setScalar(1e-4); }
  }; };
/* 12-31：拔完接推車（vip_cart.js）：只有一份，點了以後市長拿去放 */
const now=(P,h)=>h.S.worldToLocal(P.G.localToWorld(P.pick.position.clone().add(V(...P.G.userData.at)))), hide=P=>{ P.pick.visible=false; };
const def=withCart(make(false),{o:[-.294,.80],side:1,via:[[-.80,.79],[-1.04,.74]],mode:'one',kind:'pumpkin1',start:now,hide,hold:[0,.385,.25],wide:.070});
const def2=withCart(make(true),{o:[-.25,-.74],side:-1,via:[[-.80,-.64],[-1.02,-.25],[-1.10,.02]],mode:'one',kind:'carrot3',start:now,hide,hold:[0,.44,.24],wide:.052});
export const PUMPKIN={xPickPumpkin:def,xPickCarrot:def2};
export const PUMPKIN_T={ARR,TURN,SQA,TUG,ASK,YES,JOIN,READY,P1,P2,POP,LAUGH,CAM,STAR,HOPE,SEC};
