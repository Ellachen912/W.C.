/* 平常的下午茶 xTeaDay（市長的家 Lv4、Lv5）。引擎在 vip_xmas_acts.js（offSeat：中間下椅子走一走）。
   家長 12-23 20:54：坐對面、Avery 把餅乾從她那邊拿過去給市長（最一開始的版本）；12-24 03:18 同意新分鏡。
   杯子、餅乾都是桌上本來的（spring/mayor.js 的 yard.teaMugs()、yard.teaCookie()）。坐法、拿杯子和薑餅人下午茶共用。 */
import { TZ, SX, SC, IN, OUT, YAW, body, slideOf, reach, LAP, cupKit, TEA_TURN } from './vip_xmas_tea.js?v=x1';
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);
export const TEA_DAY_SEC=48.7;

/* ===== 時間（秒，從兩個人都坐好開始） ===== */
const C1=cupKit({o:{m:0,a:.25},c:[1.6,2.05,2.8,6.0,7.2],sips:[[3.2,3.9,5.0,5.6]]});                                    // 第一口
const C2=cupKit({o:{m:0,a:.2},c:[41.3,41.75,42.5,46.3,47.5],sips:[[44.2,44.9,45.7,46.2]],cheer:[42.6,43.1,43.6,44.1]});   // 舉杯、第二口
const PICK=[7.9,8.7,9.1,9.9], DOWN=12.2, WALK=[13.8,20.5], GIVE=[21,21.6,21.95,22.3], BITES=[24.6,26.6], CLAP=[28.1,30.2], BACK=[30.7,37.3], UP=38.9;
const STAND=[.52,.295], AT=[-.712,.070], REST=[-.775,.085];                                                            // 跳下來的地方、給餅乾的地方、退一步看他吃的地方
const HAND=()=>HH().V(-.605,.285,.168);                                                                                // 交餅乾的那一點

/* ===== 餅乾 ===== */
let home=null; const HOME=()=>(home||HH().V(.219,.311,.059)).clone();
const pickAt=()=>HOME().add(HH().V(.030,.004,.012));                                                                  // 手捏在餅乾靠她自己的那一側
const carryA=t=>{ const up=W(9.6,10.1,11.0,11.6,t); return body('a',-.022*(1-E(9.5,10.2,t)),.375+.045*up,.205); };       // 收在胸前；9.6～11 秒舉起來看一看
const giveP=HAND, cookA=t=>{ const p=HOME(); p.y+=.035*W(8.7,8.95,9.2,9.6,t); return p.lerp(carryA(t),E(8.75,9.6,t)).lerp(giveP(),E(GIVE[0],GIVE[1],t)); };
const biteW=t=>BITES.reduce((s,b)=>max(s,W(b-.8,b-.12,b+.2,b+.75,t)),0), chewW=t=>BITES.reduce((s,b)=>max(s,W(b+.25,b+.45,b+1.3,b+1.6,t)),0);
const cookM=t=>{ const b=biteW(t); return body('m',-.060+.052*b,.385+.205*b,.190+.020*b); };
const cookP=t=>cookA(t).lerp(cookM(t),E(GIVE[2],GIVE[3]+.4,t));
/* 手：Avery 先一手拿、再兩手捧著走；市長先伸手等，拿到以後跟著餅乾 */
const side=(k,i,r)=>{ const q=HH().pos(k).yaw, s=i?-1:1; return HH().V(cos(q)*s*r,0,-sin(q)*s*r); };
const aHand=i=>t=>cookP(t).add(side('a',i,.026)).add(HH().V(0,-.006,0)), aGive=i=>t=>cookA(min(t,GIVE[2]+.05)).add(side('a',i,.026)).add(HH().V(0,-.006,0));
const mWait=()=>HAND().add(HH().V(.020,-.006,-.026)), mHold=t=>mWait().lerp(cookM(t).add(side('m',1,.026)).add(HH().V(0,-.006,0)),E(GIVE[2],GIVE[3]+.4,t));
const clap=(k,s)=>t=>{ const w=sin(t*12.5); return body(k,s*(.020+.045*(.5+.5*w)),.385,.185); };
const toYaw=(x,z,X,Z)=>Math.atan2(X-x,Z-z), MH=[-.47,.02];                                                             // 市長的頭大概在哪裡
const R1=[[1.0,1.5,2.1,2.9],[5.9,6.6,7.3,8.0]], R2=[[40.7,41.2,41.8,42.6],[46.2,46.9,47.6,48.3]], RP=[[7.6,8.3,9.1,9.9]], RG=[[20.5,21.2,22.6,23.4]];
const aim=(list,o,v)=>list.map(w=>[...w.map(x=>x+o),v]);
const slM=t=>max(reach(R1)(t),reach(R2)(t)), slA=t=>max(reach(R1,.25)(t),reach(R2,.2)(t),reach(RP)(t));

export const teaDayAct={ sit:true, legsKeep:true, leanMax:.45, seconds:48.5, offSeat:{a:[DOWN,UP]},
  move:{m:[[-.52,TZ,YAW('m')]],a:[[.52,TZ,YAW('a')],[DOWN+.5,DOWN+1.2,...STAND,YAW('a'),1],
      {t0:WALK[0],t1:WALK[1],curve:[STAND,[.36,.46],[.08,.55],[-.28,.55],[-.62,.45],[-.76,.27],AT],yaw:1.45},
      [23.1,24.3,...REST,1.45,1],
      {t0:BACK[0],t1:BACK[1],curve:[REST,[-.77,.29],[-.62,.45],[-.28,.55],[.08,.55],[.40,.45],STAND],yaw:2.3},[37.4,38.15,...STAND,.85,1],[38.15,38.85,...STAND,YAW('a'),1],[UP+.6,UP+1.4,.52,TZ,YAW('a'),1]]},
  slide:(k,t)=>slideOf(k,k==='m'?slM(t):slA(t)),
  lean:{m:[...aim(R1,0,.26),...aim(R2,0,.26),...aim(RG,0,.10),[25.2,25.4,25.5,25.8,0]],a:[...aim(R1,.25,.30),...aim(R2,.2,.30),...aim(RP,0,.30),[20.9,21.5,22.4,23,.10]]},
  twist:{m:[...aim(R1,0,.40),...aim(R2,0,.40),...aim(RG,0,-.30)],a:[...aim(R1,.25,-.22),...aim(R2,.2,-.22),...aim(RP,0,-.18)]},
  nod:{m:[[27.15,27.4,27.5,27.75,.12],[27.8,28.05,28.15,28.4,.10]],a:[[26.4,26.7,27.6,28,-.05]]},
  face:{m:[[0,'smile'],[1.4,'normal'],[5.7,'smile'],[7.0,'normal'],[8.2,'smile'],[20.8,'smile'],[22.5,'laugh'],[23.6,'smile'],[24.1,'normal'],[27.2,'smile'],[28.7,'laugh'],[30.4,'smile'],[41.1,'normal'],[42.6,'laugh'],[43.9,'normal'],[46.1,'smile']],
        a:[[0,'smile'],[1.6,'normal'],[5.9,'smile'],[7.8,'normal'],[9.6,'smile'],[22.5,'laugh'],[23.6,'smile'],[28,'laugh'],[30.5,'smile'],[41.3,'normal'],[42.6,'laugh'],[43.9,'normal'],[46.1,'smile']]},
  /* 家長 12-24 03:18 同意的符號 */
  fx:{m:[[5.7,'yummy'],[22.5,'flower',null,3],[26.95,'yummy'],[28.8,'laugh'],[43,'star']],a:[[5.7,'yummy'],[10.3,'idea',[]],[22.5,'flower',null,3],[28.8,'laugh'],[43,'star']]},
  mateCam:1.52, cam:1.6, gaze:()=>1, gazeMate:(k,t)=>k==='a'?1-W(19.4,20.4,30.6,31.4,t):1,   // 站在市長旁邊時側臉留給小朋友看
  
  look:{m:[[0,'mate'],[1.2,C1.look('m')],[2.9,'mate'],[3.3,null],[5.4,'mate'],[6.1,C1.look('m')],[7.4,'mate'],[21.2,t=>cookP(t)],[22.5,'mate'],[23.8,null],[27.1,'mate'],[40.8,C2.look('m')],[42.5,'mate'],[44.3,null],[45.9,'mate'],[46.5,C2.look('m')],[47.7,'mate']],
        a:[[0,'mate'],[1.4,C1.look('a')],[3.1,'mate'],[3.5,null],[5.6,'mate'],[6.3,C1.look('a')],[7.6,()=>HOME()],[9.2,t=>cookP(t)],[10.2,'mate'],[12.0,null],[13.9,'mate'],[21.2,t=>cookP(t)],[22.5,'mate'],[30.6,null],[39.5,'mate'],[41,C2.look('a')],[42.6,'mate'],[44.4,null],[46,'mate'],[46.7,C2.look('a')],[47.9,'mate']]},
  hands:{m:[[[1.0,1.65,C1.grip('m')],[7.25,7.8,null],[27.8,28.3,clap('m',1)],[29.9,30.4,null],[40.7,41.35,C2.grip('m')],[47.55,48.1,null]],
            [[20.2,20.9,mWait],[20.95,21,mHold],[27.3,27.8,null],[27.85,28.3,clap('m',-1)],[29.9,30.4,null]]],
         a:[[[.6,1.1,LAP],[7.6,8.1,LAP],[9.5,10.1,aHand(0)],[GIVE[0]-.35,GIVE[0],null],[27.7,28.15,clap('a',1)],[CLAP[1],CLAP[1]+.5,null],[40.7,41.2,LAP],[47.6,48.1,null]],
            [[1.2,1.95,C1.grip('a')],[7.45,7.9,null],[7.9,8.65,()=>pickAt()],[8.75,9.5,aGive(1)],[22.55,23.15,null],[27.7,28.15,clap('a',-1)],[CLAP[1],CLAP[1]+.5,null],[40.8,41.55,C2.grip('a')],[47.7,48.2,null]]]},
  build(S,H,K){ C1.begin(); C2.begin(); const o=H.yard?.teaCookie?.()||null, P={orig:o}; if(o){ o.userData.teaHome??=o.position.clone(); home=S.worldToLocal(o.parent.localToWorld(o.userData.teaHome.clone())); }
    /* 咬第一口的那一刻，換成一樣大小、缺一口的 */
    const g=P.half=K.group(S); K.put(g,new K.THREE.CylinderGeometry(.026,.026,.012,24.2,1,false,.75,PI*2-1.5),0xd78a4d); for(const a of [3.0,4.1,5.4]) K.oval(g,0x6c402c,.014*sin(a),.007,.014*cos(a),.0033);
    P.crumb=K.puff(S,7,g=>K.oval(g,0xc4783c,0,0,0,.0030)); return P; },
  props(t,H,K,P){ (t<22.2?C1:C2).draw(t); const p=cookP(t), b=biteW(t), up=E(8.9,9.6,t), q=H.pos('m').yaw, qa=H.pos('a').yaw, m=E(GIVE[2],GIVE[3]+.4,t);
    /* 拿起來以後餅乾立起來，正面朝拿的人前面 */
    const rot=o=>o.rotation.set((1.15+.25*b)*up,qa+(q-qa)*m,0,'YXZ'); const whole=t<BITES[0], half=t>=BITES[0]&&t<BITES[1];
    if(P.orig){ P.orig.visible=whole; P.orig.position.copy(P.orig.parent.worldToLocal(H.S.localToWorld(p.clone()))); rot(P.orig); } P.half.visible=half; P.half.position.copy(p); rot(P.half);
    const nb=[...BITES].reverse().find(x=>t>=x); P.crumb.at(nb!=null?t-nb:-1,p.clone().add(H.V(0,.012,0)),{v:.08,g:.7,life:.6}); },
  actor(k,t,A){ const s=(t<22.2?C1:C2).sip(k,t); A.head.rotation.x-=.10*s; if(k==='m') A.head.rotation.x+=.10*biteW(t)+.035*chewW(t)*sin(t*15); },
  end(H){ C1.end(); C2.end(); const o=H.props?.orig; if(o){ o.visible=true; o.position.copy(o.userData.teaHome); o.rotation.set(0,0,0); } for(const A of Object.values(PP())) A.out.obj.children[0].position.x=A.out.obj.children[0].position.z=0; }
};
