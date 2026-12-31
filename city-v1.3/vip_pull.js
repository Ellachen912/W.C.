/* 12-31 南瓜、紅蘿蔔「正常摘取版」xPickPumpkin2、xPickCarrot2（家長同意的分鏡）：菜園 Lv2。用力拔版在 vip_pumpkin.js。
   小跑步到了 → 互看點頭 → 一起蹲下（2 號蹲姿）→ 一人一個同時摘／拔 → 站起來（紅蘿蔔：市長再拔一根，Avery 搖晃等他）
   → 拿給對方看 → 超開心（手上有東西，只有星星）→ 待機搖晃，等小朋友點推車。各拿各的，不交給對方。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { camOff, idleLook } from './vip_pumpkin.js?v=harvest1262';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), OUT={m:-1,a:1}, SC={m:.56,a:.448};
const make=kind=>()=>{ const C=kind==='carrot', AT=C?{m:[-.200,.076],a:[.185,.088]}:{m:[-.172,.072],a:[.172,.078]};
  const ARR=1, NOD=ARR+1.0, SQ=ARR+1.9, GRAB=SQ+.95, PICK=GRAB+1.0, STAND=PICK+.45, SQ2=STAND+1.3, GRAB2=SQ2+.85, PICK2=GRAB2+.6, ST2=PICK2+.35;
  const SEE=(C?ST2:STAND)+.9, JOY=SEE+1.5, WAIT=JOY+2.7, HOLD=WAIT+1.4, HOPE=HOLD+1.3, SEC=HOPE+1.6;
  const who=['m','a','m'], T=[PICK,PICK,PICK2], G0=[GRAB,GRAB,GRAB2], n=C?3:2;
  const inv=()=>HH().S.matrixWorld.clone().invert(), body=(k,p)=>PP()[k].body.localToWorld(p).applyMatrix4(inv());
  /* 拿著的時候在身體前面哪裡（自己的比例）：南瓜捧在胸前；紅蘿蔔握住葉子根部，往下垂 */
  const side=t=>C?E(PICK+.95,PICK+1.5,t)*(1-E(PICK2+.35,PICK2+1.0,t)):0;
  const local=(j,t)=>{ const k=who[j], m=k==='m'; if(!C) return V(0,m?.385:.385,m?.250:.270); const two=C&&m?E(PICK2+.2,PICK2+.8,t):0; return j===2?V(.020,.445,.240):V((m?-.120*side(t):0)-.012*two+.020*two,(m?.425:.430)-.035*two,.240); };
  const pull=(j,t)=>IN(G0[j]+.05,G0[j]+.35,G0[j]+.45,G0[j]+.70,t)*.5+E(T[j]-.30,T[j],t)*(1-E(T[j],T[j]+.2,t));
  const obj=(j,t)=>{ const h=HH().props.home[j].clone(); h.y+=(C?.012:.006)*pull(j,t); if(t<=T[j]) return h; const u=E(T[j],T[j]+.90,t); return h.lerp(body(who[j],local(j,t)),u).add(V(0,.030*sin(PI*u),0)); };
  /* 手：南瓜左右捧；紅蘿蔔一上一下握住葉子根部 */
  const palmOff=(k,i,j,t)=>{ const g=i?-1:1, y=HH().pos(k,t).yaw, s=SC[k]; let x,h,z; if(!C){ x=g*(.054+.020*s/.56); h=-.010; z=-.012; } else { x=g*.024; h=i?.010:-.014; z=-.012; if(k==='m'){ const u=E(PICK2+.35,PICK2+1.0,t); if(j===2||side(t)>0) x*=1; h*=1-u; } } return V(x*cos(y)+z*sin(y),h,-x*sin(y)+z*cos(y)); };
  const grip=(k,i,j)=>t=>obj(j,t).add(palmOff(k,i,j,t));
  const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={}, twist={}, W={m:[],a:[]};
  for(const k of ['m','a']){ const o=OUT[k], m=k==='m', mine=m?0:1, at=()=>obj(mine,HH().t), Y=AT[k];
    move[k]=[[...Y,C?.80:PI/2],[ARR,ARR+1.0,...Y,-o*.12],[STAND+.2,STAND+1.0,...Y,-o*(C?.35:.70)],...(C&&m?[[SQ2-.25,SQ2+.45,...Y,.25]]:[]),[SEE-.7,SEE+.1,...Y,-o*.80],[JOY-.4,JOY+.35,...Y,-o*.42]];
    look[k]=[[0,null],[ARR+.1,at],[NOD-.1,'mate'],[SQ-.1,at],[STAND+.35,'mate'],...(C?(m?[[SQ2-.2,()=>obj(2,HH().t)],[ST2+.3,'mate']]:[[SQ2+.4,()=>obj(2,HH().t)],[ST2+.3,'mate']]):[]),[SEE+.1,()=>obj(m?1:0,HH().t)],[SEE+.95,'mate'],[JOY+1.2,()=>HH().front(k,0,.64,1.5)],[WAIT-.1,'mate'],[WAIT+.9,()=>idleLook(k,()=>obj(mine,HH().t))]];
    nod[k]=[[NOD+.15,NOD+.4,NOD+.45,NOD+.75,.12],[SEE+1.0,SEE+1.2,SEE+1.25,SEE+1.5,.09]];
    lean[k]=[[SQ+.5,SQ+1.0,PICK+.05,PICK+.6,m?.20:.18]]; squat[k]=[[SQ,SQ+.8,STAND,STAND+.8,m?(C?.62:.60):(C?.42:.40)]]; twist[k]=[];
    if(!C) twist[k].push([GRAB+.1,GRAB+.5,PICK-.1,PICK+.3,o*.10]);
    if(C&&m){ lean.m.push([SQ2+.4,SQ2+.85,PICK2+.05,PICK2+.6,.22]); squat.m.push([SQ2,SQ2+.75,ST2,ST2+.8,.62]); W.a.push([STAND+1.0,ST2+.35]); }
    face[k]=[[0,'smile'],[GRAB,'focus'],[PICK,'smile'],...(C&&m?[[GRAB2,'focus'],[PICK2,'smile']]:[]),[JOY-.05,'laugh'],[WAIT-.1,'smile']]; fx[k]=[[JOY,'joystar',[]]];
    W[k].push([WAIT+.1,HOPE-.3]);
    hands[k]=[0,1].map(i=>{ const L=[[GRAB-.75,GRAB-.02,grip(k,i,mine)]]; if(C&&m&&i===0) L.push([PICK+.95,PICK+1.4,()=>HH().front('m',.15,.33,.20)],[GRAB2-.55,GRAB2-.02,grip('m',0,2)]); L.push([HOPE+.35,HOPE+.8,null]); return L; }); }
  const sway=(k,t)=>{ for(const [a,b] of W[k]) if(t>a&&t<b) return [IN(a,a+.5,b-.5,b,t),t-a+(HH().holdT||0)]; return null; };
  return { hold:HOLD, stance:(k,t)=>E(ARR+.1,ARR+.8,t), sway, squatStyle:'B', jupKeep:true, cam:1.3, mateCam:1.3, camF:1.7, leanMax:.45, t0:ARR, seconds:SEC, hopEnd:HOPE, move, look, face, fx, hands, nod, lean, squat, twist,
    elbowPole:(k,t,i)=>V((i?-1:1)*1,-.55,-.4),
    build(S,H){ const G=H.lot?.getObjectByName(C?'拔紅蘿蔔':'拔南瓜'), P={G,home:[],src:[],f:[]}; if(!G) return P; clearInterval(G.userData.back); G.userData.reset?.(); G.updateWorldMatrix(true,true); const U=G.userData;
      for(let j=0;j<n;j++){ const src=U.each[j], at=V(...U.eachAt[j]), o=new THREE.Group(), q=src.clone(true); q.position.sub(at); const w=new THREE.Group(); w.add(q); w.quaternion.copy(S.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(G.getWorldQuaternion(new THREE.Quaternion()))); o.add(w); S.add(o); o.visible=false; P.f.push(o); P.src.push(src); P.home.push(S.worldToLocal(G.localToWorld(at))); } return P; },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.5,t))); },
    props(t,H,K,P){ if(!P.G||!PP().m?.on||!PP().a?.on) return; const gone=1-E(HOPE+.45,HOPE+.85,t);
      P.f.forEach((o,j)=>{ const on=t>=G0[j]-.05, k=who[j]; P.src[j].visible=!on; o.visible=on&&gone>.01; if(!on) return; o.position.copy(obj(j,t)); o.scale.setScalar(max(1e-4,gone));
        const u=E(T[j],T[j]+.9,t), b=body(k,V(0,1,0)).sub(body(k,V())).normalize(), tw=C?0:OUT[k]*.45*E(G0[j]+.1,T[j],t)*(1-u); o.quaternion.setFromUnitVectors(V(0,1,0),V(0,1,0).lerp(b,.8*u).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),tw)); if(C){ const y=H.pos(k,t).yaw; o.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(V(sin(y),0,cos(y)),(k==='m'?-1:1)*(j===2?.60:k==='m'?1.12:1.0)*u)); } });   /* 紅蘿蔔斜斜拿，橘色露在外面 */ },
    end(H){ camOff(); const P=H.props, G=P?.G; if(!G) return; let i=0; clearInterval(G.userData.back); const L=P.src.map((o,j)=>({o,at:V(...G.userData.eachAt[j]),p:o.userData.p0??=o.position.clone()})).filter(q=>!q.o.visible);
      const set=s=>L.forEach(q=>{ q.o.scale.setScalar(s); q.o.position.copy(q.at).multiplyScalar(1-s).addScaledVector(q.p,s); }); L.forEach(q=>q.o.visible=true); set(1e-4); G.userData.back=setInterval(()=>{ i+=1/30; set(max(1e-4,E(.6,2.4,i))); if(i>2.5){ set(1); clearInterval(G.userData.back); } },33); }
  }; };
const A1=make('pumpkin'), A2=make('carrot'); A1.soft=A2.soft=true;
export const PULL={xPickPumpkin2:A1,xPickCarrot2:A2};
