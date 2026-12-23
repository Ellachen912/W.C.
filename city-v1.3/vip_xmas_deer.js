/* 市長家院子：摸麋鹿、餵紅蘿蔔（Lv1～5），約 37 秒。12-23 16:28、16:31 家長：聊天那段、最後的蹭手和大笑都不要，不要用沒有意義的互動撐秒數。
   摸麋鹿 → Avery 走到中間、兩人面對面 → 市長想到好點子、拿出紅蘿蔔、遞一根給 Avery → Avery 餵、市長看 → 市長餵、Avery 繼續摸 → 市長轉過來看 Avery → 走到中間拍一次手。
   引擎在 vip_xmas_acts.js；麋鹿是院子裡本來的（xmas_yard.js 的 yard.deer(i)）。 */
import { icon } from './vip_emotion.js';
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);

/* ===== 摸麋鹿、餵紅蘿蔔 ===== */
const BITE={a:[17.45,18.75,20.05],m:[22.95,24.15,25.35]}, DI={m:0,a:1};
/* 12-23 14:34 家長：兩人都離麋鹿遠一點，才不會擠在一起。MF、AF＝摸和餵的位置（離鼻子約 .18），MC、AC＝聊天的位置（再站開一點，面對面） */
const M0=[-.780,3.080], A0=[-.500,2.565], MF=[-.815,3.060], AF=[-.545,2.598], MC=[-.760,3.090], MW=[-.830,3.165], AC=[-.360,2.970];
const deerX=(k,t)=>{ const m=k==='m', pet=(m?.40:.38)+.06*sin(t*2.1+(m?0:2)), feed=m?W(21.25,22.05,26.05,26.85,t):W(12.25,13.25,21.25,22.05,t); let x=pet+(.50-pet)*feed; for(const b of BITE[k]) x+=.10*W(b-.35,b-.08,b+.05,b+.3,t); const chew=m?W(23.15,23.35,27.25,27.85,t):W(17.65,17.85,22.65,23.25,t); x+=.030*sin(t*13)*chew-.16*(m?W(26.25,26.65,28.05,28.65,t):W(21.25,21.65,23.05,23.65,t)); return x+(1-E(0,.8,t))*(.05-x)-E(32.2,33.3,t)*(x-.05); };
const deerY=(k,t)=>.52*E(.2,1.4,t)*(1-E(32.0,33.3,t))+(k==='m'?.06*sin(t*3)*W(12.65,13.65,16.15,16.65,t):0);
const MZ=(k)=>{ const H=HH(), d=H.yard?.deer?.(DI[k]); if(!d) return H.front(k,0,.4,.3); return H.S.worldToLocal(d.neck.localToWorld(H.V(0,.058,.208))); };
const petP=(k,t)=>{ const H=HH(), d=H.yard?.deer?.(DI[k]); if(!d) return H.front(k,0,.45,.25); const u=t*2.1+(k==='m'?0:2), q=H.pos(k); const p=H.S.worldToLocal(d.neck.localToWorld(H.V(k==='m'?.018:.020,(k==='m'?.104:.096)+.012*cos(u),(k==='m'?.178:.196)+.012*sin(u)))); return p; };
const LEN=.085, left=(k,t)=>{ let n=0; for(const b of BITE[k]) if(t>=b) n++; return 1-n*.21; };
const feedHand=k=>t=>{ const H=HH(), m=MZ(k), q=H.pos(k), away=(1-W(k==='a'?14.85:22.05,k==='a'?16.05:22.65,99,100,t))*.05, L=LEN*left(k,t); return m.clone().add(H.V(-sin(q.yaw)*(L*.82+away),-.012,-cos(q.yaw)*(L*.82+away))); };
const mid=()=>HH().V(-.530,.215,3.005);
/* 收尾：兩人看著對方，在胸前拍一次手就結束（14:34 不要揮手；15:19 只拍一次，秒數短一點沒關係） */
const clap=(k,s)=>t=>HH().front(k,s*(.020+.075*(1-E(31.7,31.93,t))+.050*E(32.3,32.65,t)),.385,.165);
export const deerAct={ cam:1.25, mateCam:1.35, rate:.9, seconds:33.4,
  /* 市長說話、看 Avery 時身體真的朝向她，頭只補一點 */
  move:{m:[[...M0,-.80],[.2,1.0,...MF,-1.0,1],[5.9,7.4,...MC,1.45,1],[9.75,10.85,-.700,3.040,1.72,1],[12.55,14.05,...MW,2.35,1],[20.35,21.95,...MF,-1.0,1],[26.45,28.05,...MW,2.35,1],[28.8,30.5,...MC,1.70,1],[30.7,31.6,...MC,1.25]],
        a:[[...A0,-.50],[.2,1.0,...AF,-.58,1],[5.5,8.4,...AC,-1.20],[9.85,10.75,-.385,2.975,-1.25,1],[12.15,15.15,...AF,-.58],[28.1,31.0,...AC,-1.20],[31.0,31.7,...AC,-.80]]},   // 餵完就留在麋鹿旁邊繼續摸，不走去市長那裡
  lean:{m:[[1.0,1.8,5.4,6.1,.20],[10.95,11.25,11.95,12.35,.04],[21.45,22.25,26.05,26.65,.36]],a:[[1.2,2.0,5.4,6.0,.36],[10.85,11.25,11.95,12.35,.04],[14.25,14.95,20.85,21.55,.36],[20.85,21.55,27.6,28.2,.36]]},
  headTilt:{m:[[15.85,16.25,18.05,18.55,.10]]},
  nod:{a:[[11.55,11.85,11.95,12.25,.13]]},
  face:{m:[[0,'normal'],[2.4,'smile'],[8.6,'singOpen'],[9.9,'smile'],[11.05,'talk'],[12.05,'smile'],[14.65,'normal'],[17.95,'smile'],[21.85,'normal'],[23.25,'smile']],
        a:[[0,'normal'],[2.0,'smile'],[13.25,'normal'],[17.55,'singOpen'],[18.65,'smile']]},
  fx:{m:[[3.0,'flower',null,3],[8.4,'idea',[0,1]],[12.25,'flower',null,3],[20.55,'flower',null,3],[25.65,'flower',null,3],[31.9,'flower',null,3]],a:[[3.12,'flower',null,3],[10.55,'star'],[12.37,'flower',null,3],[20.67,'flower',null,3],[25.77,'flower',null,3],[31.95,'flower',null,3]]},
  /* 12-23 13:55 家長：市長轉頭側側的，沒有真的和 Avery 說話 → 看對方時不受「臉留給鏡頭」的限制，真的看過去 */
  gazeMate:()=>1,
  look:{m:[[0,()=>MZ('m')],[5.7,()=>HH().front('m',0,.42,.5)],[6.9,'mate'],[17.25,()=>MZ('a')],[18.45,'mate'],[21.85,()=>MZ('m')],[26.85,'mate']],
        a:[[0,()=>MZ('a')],[3.0,'mate'],[4.6,()=>MZ('a')],[6.6,'mate'],[13.05,()=>MZ('a')],[18.45,'mate'],[19.55,()=>MZ('a')],[23.55,'mate'],[25.05,()=>MZ('a')],[28.3,'mate']]},
  hands:{m:[[[1.2,1.9,[.105,.300,.105]],[5.9,6.5,null],[10.25,10.55,[.115,.27,.03]],[10.75,11.35,()=>mid()],[12.05,12.55,null],[13.55,14.25,[.105,.300,.105]],[26.65,27.15,null],[31.15,31.65,clap('m',1)],[32.45,32.95,null]],
            [[1.2,2.1,t=>petP('m',t)],[5.9,6.5,null],[10.25,10.55,[-.125,.25,.02]],[10.75,11.15,[-.09,.35,.15]],[13.55,14.25,[-.09,.33,.15]],[21.25,22.05,feedHand('m')],[26.05,26.85,null],[31.15,31.65,clap('m',-1)],[32.45,32.95,null]]],
         a:[[[1.4,2.1,[.105,.300,.105]],[5.3,5.9,null],[13.55,14.25,[.105,.300,.105]],[27.7,28.2,null],[31.15,31.65,clap('a',1)],[32.45,32.95,null]],
            [[1.4,2.3,t=>petP('a',t)],[5.3,5.9,null],[10.85,11.45,()=>mid()],[12.05,12.55,[-.07,.40,.15]],[14.05,15.05,feedHand('a')],[20.85,21.75,t=>petP('a',t)],[27.7,28.2,null],[31.15,31.65,clap('a',-1)],[32.45,32.95,null]]]},
  build(S,H,K){ const {group,cyl,oval}=K, P={}; P.c=['m','a'].map(()=>{ const g=group(S); g.b=group(g); const c=cyl(g.b,0xff8a2b,0,-LEN/2,0,.0125,LEN,.0045); for(const y of [-.018,-.036,-.054]) cyl(g.b,0xe56f18,0,y,0,.0127+y*.085,.0016); g.lf=group(g); for(let i=0;i<4;i++){ const a=i*1.57+.4, l=oval(g.lf,0x59a24a,.007*cos(a),.014,.007*sin(a),.0035,.017,.0035); l.rotation.set(.35*sin(a),0,-.35*cos(a)); } g.visible=false; return g; });
    /* 美味符號：麋鹿吃到紅蘿蔔時，頭上冒出美味符號（家長確認過的笑臉舔嘴） */
    { const T=K.THREE, tx=icon('yummy'); P.yum=['m','a'].map(()=>{ const o=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false})); o.center.set(.5,.05); S.add(o); o.visible=false; return o; }); }
    P.crumb=['m','a'].map(()=>K.puff(S,8,(g,i)=>oval(g,0xff9a3e,0,0,0,.0035))); return P; },
  props(t,H,K,P){ const Y=H.yard; if(Y?.deerHold) for(const k of ['m','a']) { const x=deerX(k,t), y=deerY(k,t), d=Y.deer(DI[k]); Y.deerHold[DI[k]]={x,y}; if(d){ d.rotation.y=d.userData.yaw; d.neck.rotation.set(x,y,0); d.updateMatrixWorld(true); } }
    P.yum.forEach((o,i)=>{ const k=i?'a':'m', w=k==='a'?W(17.85,18.15,20.85,21.15,t):W(23.35,23.65,26.35,26.65,t), d=Y?.deer?.(DI[k]); o.visible=w>.01&&!!d; if(!o.visible) return; const p=H.S.worldToLocal(d.neck.localToWorld(H.V(0,.30,.10))); o.position.set(p.x-.01,p.y+.008*sin(t*3),p.z); o.scale.setScalar(.115*w*(1+.06*sin(t*6))); });
    ['m','a'].forEach((k,i)=>{ const g=P.c[i], end=BITE[k].at(-1)+.55, own=k==='a'?E(11.4,11.65,t):0; g.visible=t>10.5&&t<end; if(g.visible){ const hm=H.palm('m',k==='a'?0:1).add(H.V(0,.010,0)), p=k==='m'?hm:hm.lerp(H.palm('a',1).add(H.V(0,.008,0)),own); g.position.copy(p); const f=W(k==='a'?14.05:21.25,k==='a'?15.05:22.05,99,100,t), q=H.pos(k); g.rotation.set(-1.45*f+ .25*(1-f),q.yaw,k==='a'&&own<1?.25:0,'YXZ'); const s=left(k,t); g.b.scale.set(1,max(.05,s),1); g.scale.setScalar(E(10.5,10.75,t)*(1-E(end-.25,end,t))+1e-4); }
      const n=BITE[k].findLast?.(b=>t>=b); P.crumb[i].at(n?t-n:-1,P.cp?.[k]||(n?MZ(k):H.V()),{v:.12,g:.9,life:.6}); }); },
  end(H){ if(H.yard?.deerHold) H.yard.deerHold.fill(null); }
};
