/* 市長家院子：摸麋鹿、餵紅蘿蔔（Lv1～5）。12-23 13:55 家長：用 12-22 的 40 秒版（一人一隻、市長走過去遞紅蘿蔔），只改市長轉的方向。引擎在 vip_xmas_acts.js；麋鹿是院子裡本來的（xmas_yard.js 的 yard.deer(i)）。 */
import { icon } from './vip_emotion.js';
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);

/* ===== 摸麋鹿、餵紅蘿蔔 ===== */
const BITE={a:[21.8,23.1,24.4],m:[27.3,28.5,29.7]}, DI={m:0,a:1};
/* 12-23 14:34 家長：兩人都離麋鹿遠一點，才不會擠在一起。MF、AF＝摸和餵的位置（離鼻子約 .18），MC、AC＝聊天的位置（再站開一點，面對面） */
const M0=[-.780,3.080], A0=[-.500,2.565], MF=[-.815,3.060], AF=[-.545,2.598], MC=[-.760,3.090], MW=[-.830,3.165], AC=[-.360,2.970];
const deerX=(k,t)=>{ const pet=(k==='m'?.40:.38)+.06*sin(t*2.1+(k==='m'?0:2)); const feed=k==='m'?W(25.6,26.4,30.4,31.2,t):W(16.6,17.6,25.6,26.4,t); let x=pet+(.50-pet)*feed; const at=BITE[k]; for(const b of at) x+=.10*W(b-.35,b-.08,b+.05,b+.3,t); const chew=k==='m'?W(27.5,27.7,31.6,32.2,t):W(22,22.2,27,27.6,t); x+=.030*sin(t*13)*chew-.16*(k==='m'?W(30.6,31,32.4,33,t):W(25.6,26,27.4,28,t)); if(k==='a') x+=W(31.0,31.5,34.2,34.9,t)*(.26+.09*sin(t*6)); if(k==='m') x-=.10*W(8,8.6,11,12,t); return x+(1-E(0,.8,t))*(.05-x)*1-(E(38.6,39.9,t))*(x-.05); };
const deerY=(k,t)=>.52*E(.2,1.4,t)*(1-E(38.4,39.8,t))+(k==='a'?.10*sin(t*6)*W(31.2,31.7,34.2,34.8,t):.06*sin(t*3)*W(17,18,20.5,21,t));
const MZ=(k)=>{ const H=HH(), d=H.yard?.deer?.(DI[k]); if(!d) return H.front(k,0,.4,.3); return H.S.worldToLocal(d.neck.localToWorld(H.V(0,.058,.208))); };
const petP=(k,t)=>{ const H=HH(), d=H.yard?.deer?.(DI[k]); if(!d) return H.front(k,0,.45,.25); const u=t*2.1+(k==='m'?0:2), q=H.pos(k); const p=H.S.worldToLocal(d.neck.localToWorld(H.V(k==='m'?.018:.020,(k==='m'?.104:.096)+.012*cos(u),(k==='m'?.178:.196)+.012*sin(u)))); return p; };
const LEN=.085, left=(k,t)=>{ let n=0; for(const b of BITE[k]) if(t>=b) n++; return 1-n*.21; };
const feedHand=k=>t=>{ const H=HH(), m=MZ(k), q=H.pos(k), away=(1-W(k==='a'?19.2:26.4,k==='a'?20.4:27.0,99,100,t))*.05, L=LEN*left(k,t); return m.clone().add(H.V(-sin(q.yaw)*(L*.82+away),-.012,-cos(q.yaw)*(L*.82+away))); };
const mid=()=>HH().V(-.530,.215,3.005);
/* 收尾：兩人看著對方，在胸前拍一次手就結束（14:34 不要揮手；15:19 只拍一次，秒數短一點沒關係） */
const clap=(k,s)=>t=>HH().front(k,s*(.020+.075*(1-E(37.75,37.98,t))+.050*E(38.35,38.7,t)),.385,.165);
export const deerAct={ cam:1.25, mateCam:1.35, rate:.9, seconds:39.6,
  /* 市長說話時身體真的朝向 Avery（她在 AC 時是 1.87、在後面那隻旁邊時是 2.55），頭只補一點 */
  move:{m:[[...M0,-.80],[.2,1.0,...MF,-1.0,1],[5.9,7.1,...MC,1.80,1],[12.0,12.9,...MC,.45],[14.1,15.2,-.700,3.040,1.72,1],[16.9,18.4,...MW,2.35,1],[24.9,26.0,...MF,-1.0,1],[30.9,32.2,...MW,2.35,1],[34.8,36.4,...MC,1.75,1],[37.0,37.9,...MC,1.25]],
        a:[[...A0,-.50],[.2,1.0,...AF,-.58,1],[5.5,8.4,...AC,-1.20],[14.2,15.1,-.385,2.975,-1.25,1],[16.5,19.5,...AF,-.58],[34.0,36.9,...AC,-1.20],[37.0,37.9,...AC,-.80]]},   // 餵完就留在麋鹿旁邊繼續摸，不走去市長那裡
  lean:{m:[[1.0,1.8,11.6,12.2,.20],[25.8,26.6,30.4,31.0,.36],[15.3,15.6,16.3,16.7,.04]],a:[[1.2,2.0,5.4,6.0,.36],[15.2,15.6,16.3,16.7,.04],[18.6,19.3,25.2,25.9,.36],[25.2,25.9,33.4,34.0,.36]]},
  headTilt:{a:[[9.0,9.4,11.0,11.5,-.13]],m:[[20.2,20.6,22.4,22.9,.10]]},
  nod:{m:[[10.6,10.9,11.0,11.3,.13]],a:[[15.9,16.2,16.3,16.6,.13],[10.9,11.2,11.3,11.6,.12]]},
  face:{m:[[0,'normal'],[2.4,'smile'],[8.6,'talk'],[10.2,'smile'],[11.6,'normal'],[13.0,'singOpen'],[14.2,'smile'],[15.4,'talk'],[16.4,'smile'],[19.0,'normal'],[22.3,'smile'],[26.2,'normal'],[27.6,'smile'],[29.0,'talk'],[30.2,'smile'],[33.0,'laugh'],[34.6,'smile'],[37.8,'smile'],[38.6,'laugh'],[39.6,'smile']],
        a:[[0,'normal'],[2.0,'smile'],[7.4,'smile'],[9.8,'talk'],[11.2,'smile'],[14.8,'smile'],[17.6,'normal'],[21.9,'singOpen'],[23.0,'smile'],[25.2,'talk'],[26.4,'smile'],[31.4,'normal'],[32.9,'laugh'],[34.8,'smile'],[37.6,'smile'],[38.4,'smile']]},
  fx:{m:[[3.0,'flower',null,3],[8.6,'laugh'],[12.75,'idea',[0,1]],[16.6,'flower',null,3],[24.9,'flower',null,3],[30.0,'flower',null,3],[33.2,'laugh'],[37.95,'flower',null,3]],a:[[3.12,'flower',null,3],[8.72,'laugh'],[14.9,'star'],[16.72,'flower',null,3],[25.02,'flower',null,3],[30.12,'flower',null,3],[33.32,'laugh'],[38.0,'flower',null,3]]},
  /* 12-23 13:55 家長：市長轉頭側側的，沒有真的和 Avery 說話 → 看對方時不受「臉留給鏡頭」的限制，真的看過去 */
  gazeMate:(k,t)=>1-Math.max(0,Math.min(1,(t-40.5)/1.5)),
  look:{m:[[0,()=>MZ('m')],[6.3,'mate'],[12.4,'cam'],[14.0,'mate'],[21.6,()=>MZ('a')],[22.8,'mate'],[26.2,()=>MZ('m')],[31.2,'mate']],
        a:[[0,()=>MZ('a')],[3.0,'mate'],[4.6,()=>MZ('a')],[6.6,'mate'],[17.4,()=>MZ('a')],[22.8,'mate'],[23.9,()=>MZ('a')],[27.9,'mate'],[29.4,()=>MZ('a')],[32.6,'mate']]},
  hands:{m:[[[1.2,1.9,[.105,.300,.105]],[11.8,12.3,null],[14.6,14.9,[.115,.27,.03]],[15.1,15.7,()=>mid()],[16.4,16.9,null],[17.9,18.6,[.105,.300,.105]],[31.0,31.5,null],[37.2,37.7,clap('m',1)],[38.5,39.0,null]],
            [[1.2,2.1,t=>petP('m',t)],[5.9,6.4,[-.105,.300,.105]],[11.8,12.3,null],[14.6,14.9,[-.125,.25,.02]],[15.1,15.5,[-.09,.35,.15]],[17.9,18.6,[-.09,.33,.15]],[25.6,26.4,feedHand('m')],[30.4,31.2,null],[37.2,37.7,clap('m',-1)],[38.5,39.0,null]]],
         a:[[[1.4,2.1,[.105,.300,.105]],[5.3,5.9,null],[17.9,18.6,[.105,.300,.105]],[33.6,34.1,null],[37.2,37.7,clap('a',1)],[38.5,39.0,null]],
            [[1.4,2.3,t=>petP('a',t)],[5.3,5.9,null],[15.2,15.8,()=>mid()],[16.4,16.9,[-.07,.40,.15]],[18.4,19.4,feedHand('a')],[25.2,26.1,t=>petP('a',t)],[33.6,34.1,null],[37.2,37.7,clap('a',-1)],[38.5,39.0,null]]]},
  build(S,H,K){ const {group,cyl,oval}=K, P={}; P.c=['m','a'].map(()=>{ const g=group(S); g.b=group(g); const c=cyl(g.b,0xff8a2b,0,-LEN/2,0,.0125,LEN,.0045); for(const y of [-.018,-.036,-.054]) cyl(g.b,0xe56f18,0,y,0,.0127+y*.085,.0016); g.lf=group(g); for(let i=0;i<4;i++){ const a=i*1.57+.4, l=oval(g.lf,0x59a24a,.007*cos(a),.014,.007*sin(a),.0035,.017,.0035); l.rotation.set(.35*sin(a),0,-.35*cos(a)); } g.visible=false; return g; });
    /* 美味符號：麋鹿吃到紅蘿蔔時，頭上冒出美味符號（家長確認過的笑臉舔嘴） */
    { const T=K.THREE, tx=icon('yummy'); P.yum=['m','a'].map(()=>{ const o=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false})); o.center.set(.5,.05); S.add(o); o.visible=false; return o; }); }
    P.crumb=['m','a'].map(()=>K.puff(S,8,(g,i)=>oval(g,0xff9a3e,0,0,0,.0035))); return P; },
  props(t,H,K,P){ const Y=H.yard; if(Y?.deerHold) for(const k of ['m','a']) { const x=deerX(k,t), y=deerY(k,t), d=Y.deer(DI[k]); Y.deerHold[DI[k]]={x,y}; if(d){ d.rotation.y=d.userData.yaw; d.neck.rotation.set(x,y,0); d.updateMatrixWorld(true); } }
    P.yum.forEach((o,i)=>{ const k=i?'a':'m', w=k==='a'?W(22.2,22.5,25.2,25.5,t):W(27.7,28.0,30.7,31.0,t), d=Y?.deer?.(DI[k]); o.visible=w>.01&&!!d; if(!o.visible) return; const p=H.S.worldToLocal(d.neck.localToWorld(H.V(0,.30,.10))); o.position.set(p.x-.01,p.y+.008*sin(t*3),p.z); o.scale.setScalar(.115*w*(1+.06*sin(t*6))); });
    ['m','a'].forEach((k,i)=>{ const g=P.c[i], end=BITE[k].at(-1)+.55, own=k==='a'?E(15.75,16.0,t):0; g.visible=t>14.85&&t<end; if(g.visible){ const hm=H.palm('m',k==='a'?0:1).add(H.V(0,.010,0)), p=k==='m'?hm:hm.lerp(H.palm('a',1).add(H.V(0,.008,0)),own); g.position.copy(p); const f=W(k==='a'?18.4:25.6,k==='a'?19.4:26.4,99,100,t), q=H.pos(k); g.rotation.set(-1.45*f+ .25*(1-f),q.yaw,k==='a'&&own<1?.25:0,'YXZ'); const s=left(k,t); g.b.scale.set(1,max(.05,s),1); g.scale.setScalar(E(14.85,15.1,t)*(1-E(end-.25,end,t))+1e-4); }
      const n=BITE[k].findLast?.(b=>t>=b); P.crumb[i].at(n?t-n:-1,P.cp?.[k]||(n?MZ(k):H.V()),{v:.12,g:.9,life:.6}); }); },
  end(H){ if(H.yard?.deerHold) H.yard.deerHold.fill(null); }
};
