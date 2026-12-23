/* 平常的下午茶 xTeaDay（市長的家 Lv4、Lv5）。引擎在 vip_xmas_acts.js（offSeat：中間下椅子走一走）。
   家長 12-23 20:54：坐對面、Avery 把餅乾從她那邊拿過去給市長（最一開始的版本）；12-24 03:18 同意新分鏡；03:58 小跑步去回、拿兩塊（一人吃一塊）、喝茶杯子靠到嘴邊。
   杯子、餅乾都是桌上本來的（spring/mayor.js 的 yard.teaMugs()、yard.teaCookie()）。坐法、拿杯子和薑餅人下午茶共用。 */
import { TZ, SX, SC, IN, OUT, YAW, body, slideOf, reach, LAP, cupKit, TEA_TURN } from './vip_xmas_tea.js?v=tea1224';
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);
export const TEA_DAY_SEC=46.8;

/* ===== 時間（秒，從兩個人都坐好開始） ===== */
const UPS={m:.118,a:.132}, C1=cupKit({up:UPS,o:{m:0,a:.25},c:[1.6,2.05,2.8,6.0,7.2],sips:[[3.2,3.9,5.0,5.6]]});                                    // 第一口
const C2=cupKit({up:UPS,o:{m:0,a:.2},c:[39.4,39.85,40.6,44.4,45.6],sips:[[42.3,43,43.8,44.3]],cheer:[40.7,41.2,41.7,42.2]});   // 舉杯、第二口
const PICK2=[11.0,11.7,12.0,12.7], DOWN=12.8, WALK=[14.4,19.8], GIVE=[20.3,20.9,21.25,21.6], BITES=[23.9,25.9], CLAP=[27.4,29.5], BACK=[30.0,35.4], UP=37;
const STAND=[.52,.295], AT=[-.735,.078], REST=[-.775,.085];                                                            // 跳下來的地方、給餅乾的地方、退一步看他吃的地方
const HAND=()=>HH().V(-.616,.283,.172);                                                                                // 交餅乾的那一點

/* ===== 兩塊餅乾 ===== A＝先拿的，換到左手，Avery 自己吃；B＝再拿的，右手拿著，給市長 */
const homes=[null,null], HA=()=>(homes[0]||HH().V(.219,.311,.059)).clone(), HB=()=>(homes[1]||HH().V(.199,.311,.113)).clone(), HOME=t=>t<10?HA():HB();
const pin=h=>()=>h().add(HH().V(.034,.006,.014));                                                                     // 手捏在餅乾靠她自己的那一側
const biteOf=k=>t=>{ const o=k==='a'?.35:0; return BITES.reduce((s,b)=>max(s,W(b+o-.8,b+o-.12,b+o+.2,b+o+.75,t)),0); }, biteW=biteOf('m'), biteA=biteOf('a');
const chewW=(k,t)=>{ const o=k==='a'?.35:0; return BITES.reduce((s,b)=>max(s,W(b+o+.25,b+o+.45,b+o+1.3,b+o+1.6,t)),0); };
const cookA=t=>{ const h=HA(), b=biteA(t), k=E(10.2,10.8,t); h.y+=.035*W(8.7,8.95,9.2,9.6,t); return h.lerp(body('a',-.022*(1-k)+(.046-.040*b)*k,.375+.045*W(9.4,9.8,10.6,11.0,t)+.255*b,.205+.010*b),E(8.75,9.6,t)); };
const cookB0=t=>{ const h=HB(); h.y+=.035*W(PICK2[1],PICK2[1]+.25,PICK2[1]+.5,PICK2[2]+.6,t); return h.lerp(body('a',-.046,.375,.205),E(PICK2[1]+.05,PICK2[1]+.9,t)).lerp(HAND(),E(GIVE[0],GIVE[1],t)); };
const cookM=t=>{ const b=biteW(t); return body('m',-.060+.058*b,.385+.240*b,.190+.020*b); }, cookB=t=>cookB0(t).lerp(cookM(t),E(GIVE[2],GIVE[3]+.4,t));
const side=(k,i,r)=>{ const q=HH().pos(k).yaw, s=i?-1:1; return HH().V(cos(q)*s*r,0,-sin(q)*s*r); };
const grab=(f,i)=>t=>f(t).add(side('a',i,.026)).add(HH().V(0,-.006,0)), giveB=t=>grab(cookB0,1)(min(t,GIVE[2]+.05));
const mWait=()=>HAND().add(HH().V(.020,-.006,-.026)), mHold=t=>mWait().lerp(cookM(t).add(side('m',1,.026)).add(HH().V(0,-.006,0)),E(GIVE[2],GIVE[3]+.4,t));
const clap=(k,s)=>t=>{ const w=sin(t*12.5); return body(k,s*(.020+.045*(.5+.5*w)),.385,.185); };
const toYaw=(x,z,X,Z)=>Math.atan2(X-x,Z-z), MH=[-.47,.02];                                                             // 市長的頭大概在哪裡
const R1=[[1.0,1.5,2.1,2.9],[5.9,6.6,7.3,8.0]], R2=[[38.8,39.3,39.9,40.7],[44.3,45,45.7,46.4]], RP=[[7.6,8.3,9.1,9.9],[10.7,11.4,12.0,12.7]], RG=[[19.8,20.5,21.9,22.7]];
const aim=(list,o,v)=>list.map(w=>[...w.map(x=>x+o),v]);
const slM=t=>max(reach(R1)(t),reach(R2)(t)), slA=t=>max(reach(R1,.25)(t),reach(R2,.2)(t),reach(RP)(t));

export const teaDayAct={ sit:true, legsKeep:true, leanMax:.64, seconds:46.6, offSeat:{a:[DOWN,UP]}, jog:(k,t)=>k==='a'?W(WALK[0]+.15,WALK[0]+.6,WALK[1]-1.0,WALK[1]-.4,t)+W(BACK[0]+.15,BACK[0]+.6,BACK[1]-1.0,BACK[1]-.4,t):0,
  move:{m:[[-.52,TZ,YAW('m')]],a:[[.52,TZ,YAW('a')],[DOWN+.5,DOWN+1.2,...STAND,YAW('a'),1],
      {t0:WALK[0],t1:WALK[1],curve:[STAND,[.36,.50],[.05,.62],[-.34,.66],[-.70,.55],[-.85,.33],[-.80,.14],AT],flat:1,yaw:1.45},
      [22.4,23.6,...REST,1.05,1],
      {t0:BACK[0],t1:BACK[1],curve:[REST,[-.84,.32],[-.68,.52],[-.32,.63],[.06,.61],[.40,.50],STAND],flat:1,yaw:2.3},[35.5,36.25,...STAND,.85,1],[36.25,36.95,...STAND,-.843,1],[UP+.6,UP+1.4,.52,TZ,YAW('a'),1]]},
  slide:(k,t)=>{ const w=k==='m'?slM(t):slA(t), q=slideOf(k,w*(k==='m'?.45:.42)); q[1]-=k==='m'?.040*w:.046*w; return q; },   // 往前彎時屁股會跟著跑出椅子 → 往後補回來；   // 只往前一點點，屁股還在椅墊上；其他靠上半身彎過去
  lean:{m:[...aim(R1,0,.42),...aim(R2,0,.42),...aim(RG,0,.10),[24.5,24.7,24.8,25.1,0]],a:[...aim(R1,.25,.56),...aim(R2,.2,.56),...aim(RP,0,.64),[20.2,20.8,21.7,22.3,.08]]},
  twist:{m:[...aim(R1,0,.40),...aim(R2,0,.40),...aim(RG,0,-.30)],a:[...aim(R1,.25,-.22),...aim(R2,.2,-.22),...aim(RP,0,-.18)]},
  nod:{m:[[26.45,26.7,26.8,27.05,.12],[27.1,27.35,27.45,27.7,.10]],a:[[25.7,26,26.9,27.3,-.05]]},
  face:{m:[[0,'smile'],[1.4,'normal'],[5.7,'smile'],[7.0,'normal'],[8.2,'smile'],[20.1,'smile'],[21.8,'laugh'],[22.9,'smile'],[23.4,'normal'],[26.5,'smile'],[28,'laugh'],[29.7,'smile'],[39.2,'normal'],[40.7,'laugh'],[42,'normal'],[44.2,'smile']],
        a:[[0,'smile'],[1.6,'normal'],[5.9,'smile'],[7.8,'normal'],[9.6,'smile'],[21.8,'laugh'],[22.9,'smile'],[27.3,'laugh'],[29.8,'smile'],[39.4,'normal'],[40.7,'laugh'],[42,'normal'],[44.2,'smile']]},
  /* 家長 12-24 03:18 同意的符號 */
  fx:{m:[[5.7,'yummy'],[21.8,'flower',null,3],[26.25,'yummy'],[28.1,'laugh'],[41.1,'star']],a:[[5.7,'yummy'],[9.9,'idea',[]],[21.8,'flower',null,3],[28.1,'laugh'],[41.1,'star']]},
  mateCam:1.52, cam:1.6, gaze:()=>1, gazeMate:(k,t)=>k==='a'?1-W(19.4,19.7,29.9,30.7,t):1,   // 站在市長旁邊時側臉留給小朋友看
  
  look:{m:[[0,'mate'],[1.2,C1.look('m')],[2.9,'mate'],[3.3,null],[5.4,'mate'],[6.1,C1.look('m')],[7.4,'mate'],[20.5,t=>cookB(t)],[21.8,'mate'],[23.1,null],[26.4,'mate'],[38.9,C2.look('m')],[40.6,'mate'],[42.4,null],[44,'mate'],[44.6,C2.look('m')],[45.8,'mate']],
        a:[[0,'mate'],[1.4,C1.look('a')],[3.1,'mate'],[3.5,null],[5.6,'mate'],[6.3,C1.look('a')],[7.6,()=>HA()],[9.2,t=>cookA(t)],[9.8,'mate'],[10.8,()=>HB()],[11.9,t=>cookB(t)],[12.6,'mate'],[13.2,null],[19.3,'mate'],[20.5,t=>cookB(t)],[21.8,'mate'],[23.0,null],[26.5,'mate'],[29.9,null],[37.6,'mate'],[39.1,C2.look('a')],[40.7,'mate'],[42.5,null],[44.1,'mate'],[44.8,C2.look('a')],[46,'mate']]},
  hands:{m:[[[1.0,1.65,C1.grip('m')],[7.25,7.8,null],[27.1,27.6,clap('m',1)],[29.2,29.7,null],[38.8,39.45,C2.grip('m')],[45.65,46.2,null]],
            [[19.5,20.2,mWait],[20.25,20.3,mHold],[26.6,27.1,null],[27.15,27.6,clap('m',-1)],[29.2,29.7,null]]],
         a:[[[.6,1.1,LAP],[7.6,8.1,LAP],[9.5,10.1,grab(cookA,0)],[26.6,27.2,clap('a',1)],[CLAP[1],CLAP[1]+.4,null],[38.8,39.3,LAP],[45.7,46.2,null]],
            [[1.2,1.95,C1.grip('a')],[7.45,7.9,null],[7.9,8.65,pin(HA)],[8.75,9.5,grab(cookA,1)],[10.15,10.5,null],[10.75,11.6,pin(HB)],[11.75,12.5,giveB],[21.85,22.45,null],[26.7,27.2,clap('a',-1)],[CLAP[1],CLAP[1]+.4,null],[38.9,39.65,C2.grip('a')],[45.8,46.3,null]]]},
  build(S,H,K){ C1.begin(); C2.begin(); const g=H.yard?.teaCookie?.()||[], P={orig:g,half:[],crumb:[]};
    [0,1].forEach(i=>{ const o=g[i]; if(o){ o.userData.teaHome??=o.position.clone(); homes[i]=S.worldToLocal(o.parent.localToWorld(o.userData.teaHome.clone())); }
      /* 咬第一口的那一刻，換成一樣大小、缺一口的 */
      const h=P.half[i]=K.group(S); K.put(h,new K.THREE.CylinderGeometry(.026,.026,.012,22,1,false,.75,PI*2-1.5),0xd78a4d); for(const a of [3.0,4.1,5.4]) K.oval(h,0x6c402c,.014*sin(a),.007,.014*cos(a),.0033);
      P.crumb[i]=K.puff(S,7,q=>K.oval(q,0xc4783c,0,0,0,.0030)); }); return P; },
  props(t,H,K,P){ (t<22?C1:C2).draw(t); const q=H.pos('m').yaw, qa=H.pos('a').yaw, m=E(GIVE[2],GIVE[3]+.4,t);
    [[cookA(t),biteA(t),E(8.9,9.6,t),qa,.35],[cookB(t),biteW(t),E(PICK2[1]+.2,PICK2[1]+.9,t),qa+(q-qa)*m,0]].forEach(([p,b,up,yaw,o],i)=>{
      /* 拿起來以後餅乾立起來，正面朝拿的人前面 */
      const rot=x=>x.rotation.set((1.15+.25*b)*up,yaw,0,'YXZ'), bt=BITES.map(x=>x+o), G=P.orig[i];
      if(G){ G.visible=t<bt[0]; G.position.copy(G.parent.worldToLocal(H.S.localToWorld(p.clone()))); rot(G); } P.half[i].visible=t>=bt[0]&&t<bt[1]; P.half[i].position.copy(p); rot(P.half[i]);
      const nb=t>=bt[1]?bt[1]:t>=bt[0]?bt[0]:null; P.crumb[i].at(nb!=null?t-nb:-1,p.clone().add(H.V(0,.012,0)),{v:.08,g:.7,life:.6}); }); },
  actor(k,t,A){ const s=(t<21.5?C1:C2).sip(k,t); A.head.rotation.x-=.10*s; A.head.rotation.x+=.10*biteOf(k)(t)+.035*chewW(k,t)*sin(t*15); },
  end(H){ C1.end(); C2.end(); for(const o of H.props?.orig||[]) if(o){ o.visible=true; o.position.copy(o.userData.teaHome); o.rotation.set(0,0,0); } for(const A of Object.values(PP())) A.out.obj.children[0].position.x=A.out.obj.children[0].position.z=0; }
};
