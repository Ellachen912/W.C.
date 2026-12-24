/* 12-24 家長：單人動作改成兩人一起，分主角、輔助。這裡是「輔助的人」怎麼演（市長、Avery 共用）。
   ・主角的動作、道具、走位、時間完全照舊；輔助的人時間跟著主角走（t＝主角分鏡的秒數，和主角的表情表、符號表同一把尺）。
   ・站著沒事時身體也會輕輕搖：重心左右換、上身跟著轉一點、頭晚一點跟上；腳固定在地上（legTo），不會滑。
   ・主角有表情、符號，輔助的人同一刻有一樣的（FXMAP、faceOf）。主角「想到了」時，輔助的人是開心的小花。
   ・只有餵鳥（給飼料）、撥水（給紙船、一起放）、三輪車（騎腳踏車）有道具，寫在 vip_support_props.js。
   加一個動作：在 PLAN 加一行就好。 */
import * as THREE from 'three';
import { placeBody, legTo, sitLegs, sitDrop, ANK } from './vip_pose.js?v=x1';
import { hopShape } from './vip_hop.js?v=m1224x';
const {sin,cos,PI,max,min,abs}=Math, V=(...p)=>new THREE.Vector3(...p), clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const wrap=a=>Math.atan2(sin(a),cos(a));
/* 手的位置（s＝1 左手、-1 右手；人的比例） */
const HAND={ front:s=>V(s*.052,.335,.165), chest:s=>V(s*.088,.415,.160), up:s=>V(s*.238,.555,.085), hips:s=>V(s*.172,.300,.045), knee:s=>V(s*.085,.255,.215) };
const POLE={ hips:s=>V(s*1.2,-.10,-.75) }, pole=(k,s)=>POLE[k]?.(s)||V(s*.65,-1,.05);
/* hands：[從, 到, 哪一種]；hop：[幾秒跳一下]；wave：[從, 到]；nod：點頭；back：往後縮；bob：跟著節奏上下（[從, 到, 幅度]）；far：[從, 到] 看遠方飛出去的球；sit：[坐下, 站起來]；sway：[從, 到, 幾倍] 搖大一點 */
export const PLAN={
  batSwing:{hands:[[1.2,11.6,'front'],[14.2,17.4,'chest'],[18.2,23.6,'chest'],[26.7,29.4,'up'],[30.2,34.3,'front']],hop:[27.0],nod:[8.6],wave:[[24.7,26.4]],bob:[[18.4,26.4,.012]],far:[[12.4,15.9]],sway:[[30,34.5,1.5]]},
  pretendPitch:{hands:[[1.5,12.2,'front'],[15.5,22.3,'front'],[26.2,36.5,'front'],[39.0,40.8,'up'],[41.6,43.8,'front']],hop:[39.0],nod:[13.5,23.5,30.0],far:[[37.2,38.9]],sway:[[41,44,1.5]]},
  dribble:{hands:[[1.6,9.6,'front'],[12.4,24.2,'chest'],[24.9,30.6,'front'],[33.7,36.2,'up']],hop:[33.8],nod:[32.5],bob:[[4.8,24.4,.010],[25.4,30.6,.014]]},
  bunny:{sit:[1.0,37.4],hands:[[2.6,34.6,'lap']],wave:[[35.5,37.0]],bob:[[6.6,12.8,.007]],nod:[19.6],sway:[[27.6,34.4,2.0]]},
  blocks:{hands:[[1.2,10.6,'front'],[16.6,26.8,'front'],[29.6,33.4,'chest'],[34.6,36.2,'up']],hop:[34.7],nod:[4.6,7.0,20.0,23.4],back:[[10.95,12.0],[27.2,28.5]]},
  trike:{}, splash:{}, feedBird:{},
};
/* 主角在本來就空著的時候看輔助的人一眼、笑一下（只轉頭，1 秒左右）：[從, 到]，主角的秒數 */
export const GLANCE={ pretendPitch:[[23.9,25.2]], dribble:[[32.0,33.3]], bunny:[[35.6,36.7]], blocks:[[13.5,15.2]] };
/* 主角的符號 → 輔助的人的符號：[代號, 晚幾秒, 可以動的手, 幾朵] */
const FXMAP={ exclaim:['exclaim',.12,[0,1]], startle:['startle',.10], joystar:['joystar',.08,[]], idea:['flower',.85,null,3], laugh:['laugh',.12], flower:['flower',.10,null,3], sun:['sun',.10], star:['star',.10], rainbow:['rainbow',.10], yummy:['star',.25] };
export function mateFx(act,list,proud){ const out=[]; for(const [at,k,,n] of list||[]){ const m=act==='splash'&&k==='idea'?['idea',.10,[1]]:FXMAP[k]; if(m) out.push([at+m[1],m[0],m[2]??null,m[3]||n]); } if(proud!=null) out.push([proud+.25,'star',null]); return out; }
/* 主角的表情 → 看的人的表情：說話、吹、唱 → 微笑；專心 → 平常；得意 → 開心笑 */
export const mateFace=f=>f==='laugh'||f==='singOpen'||f==='calm'||f==='normal'?f:f==='proudSmile'||f===undefined?'laugh':'smile';

export function installSupport(ctx){
  const {out,avery,body,head,legs,knees,ankles,rigs,dress,poseHand,inner,look,props}=ctx, rest=legs.map(l=>l.position.clone());
  const S={yaw:0,from:0,to:0,u:1,t0:0}; let clock=0, skirt=null;
  const hand=(i,p,k,q)=>{ if(k>.001) out.easeHand(rigs[i],p,k,q); };
  /* 身體面向：主角走遠了才轉，腳真的踏步（每次 .7 秒以上，一秒最多 110 度） */
  function follow(want,dt){ if(S.u>=1&&abs(wrap(want-S.yaw))>.42){ S.from=S.yaw; S.to=S.yaw+wrap(want-S.yaw); S.u=0; S.d=max(.7,abs(S.to-S.from)/1.9); }
    if(S.u<1){ S.u=min(1,S.u+dt/S.d); S.yaw=lerp(S.from,S.to,ease(0,1,S.u)); } return S.u<1?S.u:null; }
  function pose(act,t,el,dt,main,k,H){
    clock+=dt; const P=PLAN[act]||{}, W=(a,b,c,d)=>ease(a,b,t)-ease(c,d,t), span=(L,f=.35)=>{ let v=0; for(const [a,b,g=1] of L||[]) v=max(v,g*(ease(a,a+f,t)-ease(b,b+f,t))); return v; };
    if(props?.[act]) return props[act].pose({t,el,H,dt,main,k,clock,S,rest,hand,sway:swayAt});
    /* 看哪裡 */
    const o=out.obj; o.updateMatrixWorld(true); const mp=main.focus(), far=span(P.far,.4), here=o.worldToLocal(mp.clone()), fw=main.fwd().transformDirection(o.matrixWorld.clone().invert()), cam=clamp(wrap(Math.atan2(fw.x,fw.z)),-1.5,1.5)*.46, turn=follow(Math.atan2(here.x,here.z)+cam,dt);   // cam：身體稍微朝向鏡頭（主角面向的那一邊），臉才看得到
    inner.rotation.y=S.yaw*k;
    /* 身體 */
    const w=swayAt(clock,1+span((P.sway||[]).map(([a,b,g])=>[a,b,g-1]),.8)), sit=P.sit?W(P.sit[0],P.sit[0]+1.25,P.sit[1],P.sit[1]+1.25):0, back=span(P.back,.22), ph=clock*2*PI*1.25, bob=(P.bob||[]).reduce((v,[a,b,g])=>v+g*(ease(a,a+.5,t)-ease(b,b+.4,t)),0);
    let hop={air:0,bend:0}; for(const at of P.hop||[]){ const u=t-at+.32; if(u>0&&u<1.4) hop=hopShape(u); }
    let nod=0; for(const at of P.nod||[]) for(const d of [0,.42]) nod+=ease(at+d,at+d+.16,t)-ease(at+d+.18,at+d+.40,t);
    const drop=.203*(1-cos(hop.bend))+bob*(.5-.5*cos(ph))+w.drop+sitDrop(sit)+.010*back;
    inner.position.set(0,.085*hop.air,0);
    placeBody(body,{lean:(w.lean-.10*back+.04*nod)*k+.10*sin(PI*sit)*(sit<1?1:0),yaw:w.yaw*k,roll:w.roll*k,drop:drop*k,x:w.x*(1-sit)*k,z:-.012*back*k});
    const cx={body,legs,knees,ankles};
    if(sit>.002) sitLegs(cx,sit,rest); else legs.forEach((_,i)=>{ const s=i?-1:1, step=turn==null?0:max(0,sin(turn*PI*2+(i?PI:0))); legTo(cx,i,V(s*.064,ANK+.030*step+.018*hop.air,.03*hop.air*0),{fwd:V(s*.14,0,1),pitch:.35*hop.air,yaw:s*.12,rest}); });
    /* 手：平常垂著跟身體輕輕擺；有事時放前面、握拳加油、舉高 */
    const waveK=span(P.wave,.4), wh=cam>0?0:1; for(const i of [0,1]){ const s=i?-1:1;
      for(const [a,b,kind] of P.hands||[]){ const g=(ease(a,a+.55,t)-ease(b,b+.55,t))*k*(i===wh?1-waveK:1); if(g<=.001) continue;
        const p=kind==='lap'?V(s*.095,.300,.150):HAND[kind](s); p.x+=.5*w.x; p.y+=.006*sin(clock*2.1+i)+(kind==='chest'?bob*1.4*(.5+.5*cos(ph+i*PI)):0)+(kind==='up'?.022*sin(clock*9+i*.6):0); hand(i,p,g,pole(kind,s)); } }
    if(waveK>.001) hand(wh,V((wh?-1:1)*(.222+.042*sin(clock*2*PI*2.1)),.585,.12),waveK*k,V((wh?-1:1)*.65,-1,.05));
    /* 頭 */
    head.rotation.set(0,0,0); out.obj.updateMatrixWorld(true);
    if(far>.001&&main.ball) mp.lerp(main.ball(),far); look(mp,k*.92,.62,.34);
    head.rotation.z+=w.head*k; head.rotation.x+=(.17*nod-.05*back+.012*sin(clock*1.9))*k;
  }
  /* 站著時的搖擺：兩種節奏疊在一起，看起來不會像機器 */
  function swayAt(c,g=1){ const a=c*2*PI/3.5, b=c*2*PI/5.7+1; return {x:g*(.0125*sin(a)+.004*sin(b)),roll:-g*.026*sin(a-.25),yaw:g*(.045*sin(a-.5)+.030*sin(b)),lean:.012*sin(c*1.9),drop:.0035*(1-cos(2*a)),head:g*.040*sin(a-.75)}; }
  function start(){ S.yaw=0; S.u=1; clock=0; }
  function end(act){ props?.[act]?.end?.(); inner.position.set(0,0,0); inner.rotation.set(0,0,0); body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach((l,i)=>{ l.position.copy(rest[i]); l.rotation.set(0,0,0); knees[i].rotation.set(0,0,0); ankles[i].rotation.set(0,0,0); }); }
  return {pose,start,end,S};
}
