/* 市長家院子：摸麋鹿、餵紅蘿蔔（Lv1～5），約 44 秒。12-23 16:28、16:31 家長：聊天那段、最後的蹭手和大笑都不要，不要用沒有意義的互動撐秒數。16:55：兩人各餵兩根，麋鹿頭上不要美味符號。
   摸麋鹿 → Avery 走到中間、兩人面對面 → 市長想到好點子、兩手各拿出兩根紅蘿蔔、遞兩根給 Avery → 兩人把紅蘿蔔分到兩手 → Avery 餵一根、換手拿第二根再餵 → 市長一樣餵兩根，Avery 繼續摸 → 市長轉過來看 Avery → 走到中間拍一次手。
   引擎在 vip_xmas_acts.js；麋鹿是院子裡本來的（xmas_yard.js 的 yard.deer(i)）。 */
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);

/* ===== 摸麋鹿、餵紅蘿蔔 ===== */
const BITE={a:[[16.3,17.25,18.2],[20.6,21.5,22.4]],m:[[25.5,26.45,27.4],[29.8,30.7,31.6]]}, DI={m:0,a:1};   // 每人兩根，每根咬三口
const FD={a:[[14.05,15.05],[19.4,20.2]],m:[[24.0,24.8],[28.6,29.4]]}, AW={a:[[14.85,15.9],[19.7,20.5]],m:[[24.7,25.3],[28.9,29.7]]};   // FD＝伸手過去的時間；AW＝慢慢靠到嘴邊
/* 12-23 14:34 家長：兩人都離麋鹿遠一點，才不會擠在一起。MF、AF＝摸和餵的位置（離鼻子約 .18），MC、AC＝聊天的位置（再站開一點，面對面） */
const M0=[-.780,3.080], A0=[-.500,2.565], MF=[-.815,3.060], AF=[-.545,2.598], MC=[-.760,3.090], MW=[-.830,3.165], AC=[-.360,2.970];
const deerX=(k,t)=>{ const m=k==='m', pet=(m?.40:.38)+.06*sin(t*2.1+(m?0:2)), feed=m?W(24.0,24.8,32.2,33.0,t):W(12.25,13.25,23.0,23.8,t); let x=pet+(.50-pet)*feed; for(const b of BITE[k].flat()) x+=.10*W(b-.35,b-.08,b+.05,b+.3,t); const chew=m?W(25.7,25.9,33.2,33.8,t):W(16.5,16.7,24.0,24.6,t); x+=.030*sin(t*13)*chew-.16*(m?W(32.2,32.6,34.0,34.6,t):W(23.0,23.4,24.8,25.4,t)); return x+(1-E(0,.8,t))*(.05-x)-E(38.3,39.4,t)*(x-.05); };
const deerY=(k,t)=>.52*E(.2,1.4,t)*(1-E(38.1,39.4,t))+(k==='m'?.06*sin(t*3)*W(12.65,13.65,16.15,16.65,t):0);
const MZ=(k)=>{ const H=HH(), d=H.yard?.deer?.(DI[k]); if(!d) return H.front(k,0,.4,.3); return H.S.worldToLocal(d.neck.localToWorld(H.V(0,.058,.208))); };
const petP=(k,t)=>{ const H=HH(), d=H.yard?.deer?.(DI[k]); if(!d) return H.front(k,0,.45,.25); const u=t*2.1+(k==='m'?0:2), q=H.pos(k); const p=H.S.worldToLocal(d.neck.localToWorld(H.V(k==='m'?.018:.020,(k==='m'?.104:.096)+.012*cos(u),(k==='m'?.178:.196)+.012*sin(u)))); return p; };
const LEN=.085, left=(k,n,t)=>{ let c=0; for(const b of BITE[k][n]) if(t>=b) c++; return 1-c*.21; };
const feedHand=(k,n)=>t=>{ const H=HH(), m=MZ(k), q=H.pos(k), away=(1-E(...AW[k][n],t))*.05, L=LEN*left(k,n,t); return m.clone().add(H.V(-sin(q.yaw)*(L*.82+away),-.012,-cos(q.yaw)*(L*.82+away))); };
const mid=()=>HH().V(-.530,.215,3.005);
/* 收尾：兩人看著對方，在胸前拍一次手就結束（14:34 不要揮手；15:19 只拍一次，秒數短一點沒關係） */
const clap=(k,s)=>t=>HH().front(k,s*(.020+.075*(1-E(37.85,38.08,t))+.050*E(38.45,38.8,t)),.385,.165);
export const deerAct={ leanMax:.24, cam:1.25, mateCam:1.35, rate:.9, seconds:39.55,
  /* 市長看 Avery 時身體真的朝向她，頭只補一點 */
  move:{m:[[...M0,-.80],[.2,1.0,...MF,-1.0,1],[5.9,7.4,...MC,1.45,1],[9.75,10.85,-.700,3.040,1.72,1],[12.55,14.05,...MW,2.35,1],[23.1,24.7,...MF,-1.0,1],[32.6,34.2,...MW,2.35,1],[34.95,36.65,...MC,1.70,1],[36.85,37.75,...MC,1.25]],
        a:[[...A0,-.50],[.2,1.0,...AF,-.58,1],[5.5,8.4,...AC,-1.20],[9.85,10.75,-.385,2.975,-1.25,1],[12.15,15.15,...AF,-.58],[34.25,37.15,...AC,-1.20],[37.15,37.85,...AC,-.80]]},   // 餵完就留在麋鹿旁邊繼續摸，不走去市長那裡
  lean:{m:[[1.0,1.8,5.4,6.1,.20],[10.95,11.25,11.95,12.35,.04],[24.2,25.0,32.2,32.8,.36]],a:[[1.2,2.0,5.4,6.0,.36],[10.85,11.25,11.95,12.35,.04],[14.25,14.95,33.75,34.35,.36]]},
  headTilt:{m:[[15.85,16.25,18.05,18.55,.10]]},
  nod:{a:[[11.55,11.85,11.95,12.25,.13]]},
  face:{m:[[0,'normal'],[2.4,'smile'],[8.6,'singOpen'],[9.9,'smile'],[11.05,'talk'],[12.05,'smile'],[14.65,'normal'],[16.8,'smile'],[24.4,'normal'],[25.8,'smile']],
        a:[[0,'normal'],[2.0,'smile'],[13.25,'normal'],[16.4,'singOpen'],[17.5,'smile']]},
  fx:{m:[[3.0,'flower',null,3],[8.4,'idea',[0,1]],[12.25,'flower',null,3],[22.95,'flower',null,3],[32.0,'flower',null,3],[38.05,'flower',null,3]],a:[[3.12,'flower',null,3],[10.55,'star'],[12.37,'flower',null,3],[23.07,'flower',null,3],[32.12,'flower',null,3],[38.1,'flower',null,3]]},
  /* 12-23 13:55 家長：市長轉頭側側的，沒有真的和 Avery 說話 → 看對方時不受「臉留給鏡頭」的限制，真的看過去 */
  gazeMate:()=>1,
  look:{m:[[0,()=>MZ('m')],[5.7,()=>HH().front('m',0,.42,.5)],[6.9,'mate'],[16.1,()=>MZ('a')],[18.6,'mate'],[20.2,()=>MZ('a')],[22.3,'mate'],[24.4,()=>MZ('m')],[32.9,'mate']],
        a:[[0,()=>MZ('a')],[3.0,'mate'],[4.6,()=>MZ('a')],[6.6,'mate'],[13.05,()=>MZ('a')],[26.3,'mate'],[27.8,()=>MZ('a')],[34.45,'mate']]},
  hands:{m:[[[1.2,1.9,[.105,.300,.105]],[5.9,6.5,null],[10.25,10.55,[.115,.27,.03]],[10.75,11.35,()=>mid()],[12.05,12.55,[.036,.36,.165]],[13.3,13.9,[.105,.310,.115]],[27.9,28.35,[.036,.36,.165]],[28.7,29.2,[.105,.300,.105]],[32.1,32.7,null],[37.3,37.8,clap('m',1)],[38.6,39.1,null]],
            [[1.2,2.1,t=>petP('m',t)],[5.9,6.5,null],[10.25,10.55,[-.125,.25,.02]],[10.75,11.15,[-.09,.35,.15]],[12.05,12.55,[-.036,.36,.165]],[13.3,13.9,[-.09,.33,.15]],[24.0,24.8,feedHand('m',0)],[27.9,28.35,[-.036,.36,.165]],[28.6,29.4,feedHand('m',1)],[32.1,32.7,null],[37.3,37.8,clap('m',-1)],[38.6,39.1,null]]],
         a:[[[1.4,2.1,[.105,.300,.105]],[5.3,5.9,null],[12.1,12.6,[.038,.36,.16]],[13.3,13.9,[.100,.330,.130]],[18.7,19.15,[.038,.36,.16]],[19.5,20.0,[.105,.300,.105]],[33.85,34.35,null],[37.3,37.8,clap('a',1)],[38.6,39.1,null]],
            [[1.4,2.3,t=>petP('a',t)],[5.3,5.9,null],[10.85,11.45,()=>mid()],[12.05,12.55,[-.038,.36,.16]],[14.05,15.05,feedHand('a',0)],[18.7,19.15,[-.038,.36,.16]],[19.4,20.2,feedHand('a',1)],[23.0,23.9,t=>petP('a',t)],[33.85,34.35,null],[37.3,37.8,clap('a',-1)],[38.6,39.1,null]]]},
  build(S,H,K){ const {group,cyl,oval}=K, P={}; P.c=['m','a','m','a'].map(()=>{ const g=group(S); g.b=group(g); const c=cyl(g.b,0xff8a2b,0,-LEN/2,0,.0125,LEN,.0045); for(const y of [-.018,-.036,-.054]) cyl(g.b,0xe56f18,0,y,0,.0127+y*.085,.0016); g.lf=group(g); for(let i=0;i<4;i++){ const a=i*1.57+.4, l=oval(g.lf,0x59a24a,.007*cos(a),.014,.007*sin(a),.0035,.017,.0035); l.rotation.set(.35*sin(a),0,-.35*cos(a)); } g.visible=false; return g; });
    P.crumb=['m','a'].map(()=>K.puff(S,8,(g,i)=>oval(g,0xff9a3e,0,0,0,.0035))); return P; },
  props(t,H,K,P){ const Y=H.yard; if(Y?.deerHold) for(const k of ['m','a']) { const x=deerX(k,t), y=deerY(k,t), d=Y.deer(DI[k]); Y.deerHold[DI[k]]={x,y}; if(d){ d.rotation.y=d.userData.yaw; d.neck.rotation.set(x,y,0); d.updateMatrixWorld(true); } }
    /* 紅蘿蔔：0、1＝市長、Avery 的第一根，2、3＝第二根。先兩根一起拿在同一手，走開時分一根到另一手 */
    P.c.forEach((g,i)=>{ const k=i%2?'a':'m', n=i>1?1:0, end=BITE[k][n].at(-1)+.55, own=k==='a'?E(11.4,11.65,t):0, sp=n?(k==='a'?W(12.75,13.05,19.1,19.35,t):W(12.7,13.0,28.3,28.55,t)):0; g.visible=t>10.5&&t<end; if(!g.visible) return;
      const hm=H.palm('m',k==='a'?0:1).add(H.V(0,.010,0)), p=k==='m'?hm:hm.lerp(H.palm('a',1).add(H.V(0,.008,0)),own); if(sp) p.lerp(H.palm(k,0).add(H.V(0,.009,0)),sp);
      const q=H.pos(k), f=E(...FD[k][n],t), side=(n?1:-1)*.013*(1-(k==='a'?E(12.75,13.05,t):E(12.7,13.0,t))); p.x+=side*cos(q.yaw); p.z-=side*sin(q.yaw); g.position.copy(p); g.rotation.set(-1.45*f+.25*(1-f),q.yaw,(k==='a'&&own<1?.25:0)-side*16,'YXZ');
      const s=left(k,n,t); g.b.scale.set(1,max(.05,s),1); g.scale.setScalar(E(10.5,10.75,t)*(1-E(end-.25,end,t))+1e-4); });
    ['m','a'].forEach((k,i)=>{ const b=BITE[k].flat().filter(b=>t>=b).at(-1); P.crumb[i].at(b?t-b:-1,b?MZ(k):H.V(),{v:.12,g:.9,life:.6}); }); },
  end(H){ if(H.yard?.deerHold) H.yard.deerHold.fill(null); }
};
