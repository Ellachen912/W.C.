import {pierStep,pierCleanup} from './vip_pier.js';
import {XMAS_SWING_SECONDS} from './vip_xmas_swing.js?v=m1224x';
import {CHAT_SECONDS,chatState,chatSide,reactions} from './vip_emotion.js';
/* Winston City 人物進建築（A-0 核心，2026-11-27）。規則見專案《Winston City 人物進建築（分工與覆核）》。
   1. 誰去哪裡：照人物表（WORK、FREE），有路線檔（visits/建築代號.js）的建築才會去。
   2. 走去 → 門口 → 照路線走進去 → 室內型在門裡淡掉、待 8～20 秒（上班的人 30～60 秒）／戶外型在停留點做動作 → 走出來 → 接回人行道。
   3. 高度：從門口開始，每一點從「上一點高度＋0.3」往下量那棟建築的地板（台階一階一階上去，不會跳到遮雨棚上面）。
   4. 人數：每組 max、每棟最多 3 人（半格 2 人）、全城同時最多 6 人。
   5. 建築拆掉、升級、重畫：市長和 Avery 走回人行道；同一棟升級時，已進屋的人留在屋內並改用新路線。
   6. 路上互動：打招呼（15%）→ 30% 接著聊天（小孩和小孩一半是說悄悄話）；坐同一桌的兩個人會聊天。全城最多 8 組，聊天最多 4 組。
   動作、表情由 people.js（A-1）、vip_*.js（A-2）做；這裡只送 act／face／look／talk／cover／sit 給 P.anim()。 */
import * as THREE from 'three';
import { findYardPath } from './yard-path.js?v=m1224x';   // 12-22 庭院被對方擋住時找路繞過去
import { deerSites, sleighDepthOffset } from './xmas-layout.js?v=back1218';
import { handStep, handSpot, innerSide, outer, turnPace, waitPace, swapping, turnBy, angle } from './hand-walk.js?v=hand2';   // 12-22 走路牽手
import { yardDecision } from './vip-yard-avoid.js?v=vipYard1220';
import { yardDogObstacles } from './dog-yield.js?v=dogWalk1220c';
import { SEAT_FRONT, SEAT_SIT, seatPoint, climbXZ, climbY, seatHands, hopSeat } from './vip_seat.js?v=xm1223';
import { approachVisitDoor, updateVisitDoors, visitDoorFor } from './visit-doors.js?v=fd5';
import { artLv, PLOTS } from './data.js?v=m1211';
import { XMAS_ACTS, xmasShow, actBusy } from './vip_xmas_acts.js?v=orch0102';
import { activeFestival } from './festival.js?v=1ef';
import { poolOf, chooseOrder, chooseNear, noteSeen, RANGE, STAY_SCALE, FEST_TYPES, BLOCKS, BLOCK_OF, needsBridge, CLAPPED } from './vip_plan.js?v=plan60';
import { firstDown } from './down_ray.js?v=1';
import { flowerBed, PAIR_DUR } from './vip_pair.js?v=pair25';   // 12-18 接續動作的長度
import { makeRedEnvelope } from './vip_common.js?v=pair25';
import { dogStart, DOG_PLAY_ACTS } from './dog_play.js?v=mart0101g';   // 12-23 市長、Avery 和小狗一起玩
import { withGo } from './go_places.js?v=orch0102';   // 01-01 出去玩的動作組
import { flowerSpot, withStations } from './visits/stations.js?v=st32';   // 12-17 22:37 一般動作站點（只有市長、Avery 會去的區塊，每棟 A、B 兩個站點）
import { LIST } from './visits/index.js?v=g1';

const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const rnd=(a,b)=>a+Math.random()*(b-a);
const pickA=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- 人物表（《分工與覆核》第 3 節） ---------- */
const FOOD=['breakfast','bakery','icecream','burger','japanese'];
export const WORK={ 清潔隊員:['trash'], 警察:['policebox'], 消防員:['firestation'], 醫生:['hospital','clinic'], 護士:['hospital','clinic'], 廚師:FOOD,
  郵差:['hall'], 公車司機:['hall'], 建築工人:['power','water','sewage'], 農夫:['garden','orchard','tea'], 牧場主人:['ranch'], 飼育員:['zoo'], 船長:['pier'], 列車長:['train'],
  畫家:['art'], 太空人:['observatory'], '小黃帽＋書包':['school'], 老師:['school'] };
export const FREE={ 清潔隊員:['park'], 警察:['bank','train','mall'], 消防員:['water','conv'], 醫生:['breakfast','conv'], 護士:['breakfast','conv'],
  廚師:['market'], 郵差:['home','bank','library','mall'], 公車司機:['train'], 建築工人:['breakfast','conv'], 農夫:['market'], 牧場主人:['market'], 飼育員:['market','park','icecream','aquarium','dino','mall'], 船長:['market','aquarium'], 畫家:['park','music'],
  '小黃帽＋書包':['mall','stationery','library','icecream','park','observatory','dino','zoo','aquarium','music'], 老師:['mall','library','art','observatory','dino','zoo','aquarium','music'], 菜籃:['mall','market','bakery','conv','temple','shoe','clothing'],
  背包:['mall','library','bank','art','train','pier','observatory','dino','zoo','aquarium','music','shoe','clothing'], 遛狗:['mall','park','market','zoo',...FOOD], 嬰兒車:['mall','park','market','zoo',...FOOD] };
const OLD=['temple','park','clinic','breakfast','zoo','dino','aquarium'], KID=['mall','park','icecream','gym','dino','zoo','aquarium','music'], ADULT=['mall','shoe','clothing','conv','market','bank','bakery','burger','japanese','park','hall','gym','dino','zoo','aquarium','music'];
const NIGHT_OK=['mall','home','mayor','hospital'];

export function createVisits(o){
  const { curB, lotGroup, WALK, walkPath, walkers, isVip, night, SW_Y, root, hexOf } = o;
  const FILES={};
  Promise.all(LIST.map(t=>import(`./visits/${t}.js?v=${['bookstore','stationery','library','market','mall','hall','plaza'].includes(t)?'fd5':['hotpot','boba','burger','breakfast'].includes(t)?'eat1230':t==='stationery'?'stationerydoor2':t==='hall'?'sp2':t==='plaza'?'m1224x':t==='mayor'?'m1224x':t==='temple'?'plz1':t==='park'?'birdsGen2':t==='gym'?'soccer2':'clip1'}`).then(m=>{ FILES[t]=withGo(withStations(m.default,t),t); }).catch(e=>console.warn('visits',t,e))));
  const ray=new THREE.Raycaster(), DOWN=V(0,-1,0);
  const visible=ob=>{ for(let p=ob;p;p=p.parent) if(p.visible===false) return false; return true; };

  /* ---------- 路線檔 → 世界座標 ---------- */
  const lvOf=(file,lv)=>{ let best=null; for(const k of Object.keys(file.lv).map(Number).sort((a,b)=>a-b)) if(k<=lv) best=file.lv[k]; return best; };
  const toW=(g,x,z)=>{ const f=g.userData.fit; return g.localToWorld(V(x*(f?.[2]??1),0,f?f[0]+f[1]*z:z)); };
  /* 從上一點高度＋0.3 往下量（最多量到 0.6 深）；沒碰到就是人行道高度 */
  function probe(surfaces,p,prevY,climb=.3){
    const top=prevY+climb;
    ray.set(V(p.x,top,p.z),DOWN);
    ray.far=top+.3;
    const hit=firstDown(ray,surfaces);   // 12-24 優化：只查腳下那一格（down_ray.js）
    return hit?Math.max(hit.point.y+.01,SW_Y):SW_Y;
  }
  /* known：走進來時量過的點（同一個座標出去時用一樣的高度，下台階不會一下掉很多） */
  function routeMeshes(g){
    const meshes=[];
    g.traverse(o=>{
      if(o.isMesh&&!o.userData.noRay&&visible(o)) meshes.push(o);
    });
    return meshes;
  }
  function chain(g,locals,y0,low,known){
    const surfaces=routeMeshes(g);
    let y=y0;
    return locals.map(([x,z],i)=>{
      const w=toW(g,x,z), key=x+','+z;
      y=known?.has(key)?known.get(key):probe(surfaces,w,y,low&&i===locals.length-1?.05:.3);
      w.y=y;
      return w;
    });
  }
  /* 12-31 小跑步轉彎：把轉角磨圓，不會跑到角落才急轉 */
  const roundPath=(P,r=.22)=>P.flatMap((b,i)=>{ if(!i||i===P.length-1) return [b]; const a=P[i-1], c=P[i+1], la=Math.hypot(a[0]-b[0],a[1]-b[1]), lc=Math.hypot(c[0]-b[0],c[1]-b[1]); if(la<.02||lc<.02) return [b]; const ka=Math.min(r,la*.45)/la, kc=Math.min(r,lc*.45)/lc, p=[0,1].map(q=>b[q]+(a[q]-b[q])*ka), n=[0,1].map(q=>b[q]+(c[q]-b[q])*kc); return [0,.25,.5,.75,1].map(u=>[0,1].map(q=>(1-u)*(1-u)*p[q]+2*u*(1-u)*b[q]+u*u*n[q])); });
  const knownOf=(locals,pts)=>new Map(locals.map(([x,z],i)=>[x+','+z,pts[i].y]));
  /* 門口最近的人行道點 */
  function nodeNear(p,pid){ const N=WALK.nodes, r=pid&&curB()[pid], hs=pid?[pid,...((r&&r.occ)||[])].map(hexOf).filter(Boolean):[];   /* 佔 2 格的建築：兩格的人行道都算 */
    const own=[...new Set(hs.flatMap(h=>h.walk||[]))].filter(i=>N[i].nb.length&&!N[i].dead); if(own.length){ let best=-1, bd=1e9; for(const i of own){ const d=Math.hypot(N[i].x-p.x,N[i].z-p.z); if(d<bd){ bd=d; best=i; } } return best; }   /* 先找這棟自己那一格的人行道 */
    let best=-1, bd=1e9; for(let i=0;i<N.length;i++){ const n=N[i]; if(!n.nb.length||n.dead) continue; const d=Math.hypot(n.x-p.x,n.z-p.z); if(d<bd){ bd=d; best=i; } } return best; }

  /* 人行道上正對門口的那一點：從最近的路口沿著人行道走到這裡，再轉進門（不要從路口斜斜穿過建地） */
  function curbPoint(node,door){ const N=WALK.nodes, A=N[node]; let best=null, bd=1e9;
    for(const e of A.nb){ if(e.cross) continue; const B=N[e.to], dx=B.x-A.x, dz=B.z-A.z, L2=dx*dx+dz*dz; if(!L2) continue;
      const t=((door.x-A.x)*dx+(door.z-A.z)*dz)/L2; if(t<=.02||t>=.98) continue; const px=A.x+dx*t, pz=A.z+dz*t, d=Math.hypot(door.x-px,door.z-pz); if(d<bd){ bd=d; best=V(px,SW_Y,pz); } }
    return best&&bd<Math.hypot(door.x-A.x,door.z-A.z)?best:null; }
  /* ---------- 這個人是誰 ---------- */
  const role=w=>{ const d=w.P.d; return d&&d.cur&&d.cur!=='無'?d.cur:null; };
  const names=w=>{ const P=w.P, n=['*']; const r=role(w); if(r) n.push(r); if(P.kind) n.push(P.kind); n.push(P.kid?'小孩':'大人'); if(P.mayor) n.push('市長'); if(P.avery) n.push('Avery'); return n; };
  const VIP_ACTS=new Set([...XMAS_ACTS,'stand','look','sit','chat','pray','crouch','icecream','dance','proud','handshake','waitdoor','pat','gingerbread','nyGive','nyGet','feedBird','feedHelp','hula','batSwing','pretendPitch','clapWatch','bubbles','stationChat','bubbleDuo','benchSnack','wish','flower','hop','smileEach','nodEach','swayEach','clapShort','takeHand','jupiter','paintPlaza','plazaWalk','singMayor','singAvery','paintPlanets','picnic','readBook','splash','blocks','bunny','trike','dribble',...DOG_PLAY_ACTS]);   // 12-17 花園小劇場（vip_pair.js）；12-18 木星旅行、畫市民廣場；12-19 唱歌、畫八大行星、草地野餐、一起看書   // 12-17 V6：feedBird、hula、batSwing；clapWatch 是另一個人站著拍手看
  const can=(w,a)=>{ const P=w.P; if(P.mayor||P.avery) return VIP_ACTS.has(a)&&!(P.avery&&(a==='pretendPitch'||a==='proud'||a==='handshake'||a==='nyGive'||a==='batSwing'||a==='feedHelp'||a==='dribble'))&&!(P.mayor&&(a==='waitdoor'||a==='nyGet'||a==='feedBird'||a==='splash'||a==='blocks'||a==='bunny'||a==='trike')); if(P.canDo) return !!P.canDo(a); return a==='stand'||a==='look'; };   // 還沒有 A-1 的動作時：只會站、看
  function freeTypes(w){ const r=role(w), k=w.P.kind; if(r&&FREE[r]) return FREE[r]; if(k==='奶奶'||k==='爺爺') return OLD; if(w.P.kid) return KID; return ADULT; }
  function fits(G,w,rain){ const n=names(w), who=G.who;
    const ok=who==='*'||(Array.isArray(who)&&(who.includes('*')||who.some(x=>n.includes(x)))); if(!ok) return false;
    if((G.no||[]).some(x=>n.includes(x))) return false;
    const r=role(w); if(r==='嬰兒車'&&(G.inside||G.stairs)) return false; if(r==='遛狗'&&G.inside) return false;
    if(rain&&!G.inside) return false;                                     // 下雨：不在戶外坐、不在戶外停留
    return true; }

  /* ---------- 誰在哪裡（人數上限） ---------- */
  const active=()=>walkers.filter(w=>w.vis);
  const countB=pid=>active().filter(w=>w.vis.pid===pid).length;
  const countG=(pid,gn)=>active().filter(w=>w.vis.pid===pid&&w.vis.gname===gn).length;
  /* 同一張桌子不會兩組人一起坐：G.clears＝這一組在的時候，哪幾組不能用（反過來也是） */
  const clash=(pid,gn,G)=>active().some(w=>w.vis.pid===pid&&((G.clears||[]).includes(w.vis.gname)||(w.vis.G?.clears||[]).includes(gn)));
  const stayTaken=(pid,gn,i)=>active().some(w=>w.vis.pid===pid&&w.vis.gname===gn&&w.vis.si===i);
  const capB=pid=>String(pid).length>7?2:3;

  /* ---------- 排一趟 ---------- */
  function build(w,pid,gname,G,alreadyInside=false){ const g=lotGroup(pid); if(!g||g.userData.visitLoading||G.stage&&g.userData.modelsLoading) return null; g.updateMatrixWorld(true);   // 12-25 家長：腳陷下去 → 模型載好才量地、才開始
    let si=-1, st=null;
    if(!G.inside&&G.stay&&G.stay.length){ const free=G.stay.map((s,i)=>i).filter(i=>!stayTaken(pid,gname,i)); if(!free.length) return null; si=(G.byRole||G.gardenAction==='lantern')?(w.P.avery?1:0):pickA(free.filter(i=>!G.stay[i].act||can(w,G.stay[i].act)).length?free.filter(i=>!G.stay[i].act||can(w,G.stay[i].act)):free);   /* 12-17：市長、Avery 各站自己的位置（第 0 個市長、第 1 個 Avery），不會站到對方的動作位置 */ if(!free.includes(si))return null; st=G.stay[si]; }
    let act=st?st.act||'stand':null, at=st?st.at:null;
    if(st&&!can(w,act)){ if(act==='sit'&&st.stand){ act='stand'; at=st.stand; } else if(act==='look'||act==='stand'){ act=can(w,'look')?act:'stand'; } else return null; }
    /* 12-18 家長：坐上椅子時直接穿過椅子 → 市長、Avery 坐椅子時，先走到椅子前面（離坐位 .17，椅面深 .2），轉身，再邊坐邊往後挪到坐位 */
    const seatSit=isVip(w)&&act==='sit'&&st&&st.seat!=null&&(st.seat<=.25||G.lowBench)&&st.face&&!G.inside&&(!!G.bench||G.gardenAction==='swing');   /* 12-20 家長：鞦韆改低到長椅高度，也用長椅坐法上下 */   // 長椅坐法只用在椅面 .25 以下的長椅（市政廳 .21）；市長家涼亭椅面 .315 比市長肩膀高，手撐會像骨折，做市長的家時再設計
    const hopOn=isVip(w)&&act==='sit'&&!!st?.stand&&st.seat>.25&&G.gardenAction==='tea'&&!G.script&&activeFestival()==='xmas', newSwing=G.gardenAction==='swing'&&(!activeFestival()||activeFestival()==='xmas');   // 12-23 上傳：新的坐法（跳上去、腿伸平、屁股坐進椅墊）用在聖誕的鞦韆、下午茶和平常的鞦韆（12-23 18:15 家長確認）；其他照舊
      // 12-22：高椅子用跳的（vip_seat.js 的 hopSeat）
    let seatFront=null, handAt=null; if(seatSit){ const fx=st.face[0]-at[0], fz=st.face[1]-at[1], fl=Math.hypot(fx,fz)||1; if(newSwing){ at=[at[0]+fx/fl*SWING_F,at[1]+fz/fl*SWING_F]; handAt=at; } else if(G.gardenAction==='swing'){ handAt=at; at=[at[0]+fx/fl*.03,at[1]+fz/fl*.03]; }   /* 鞦韆：坐的位置往前 SWING_F（膝蓋超出椅墊前緣），手還是撐在椅墊上 */ seatFront=[at[0]+fx/fl*SEAT_FRONT,at[1]+fz/fl*SEAT_FRONT];   /* 先走到椅子前面（vip_seat.js） */ }
    const loc=(G.jogIn&&isVip(w)?roundPath:x=>x)([G.door,...(G.in||[]),...(st?(st.go||[]):[]),...(at&&!hopOn?[seatFront||at]:[])]);   /* 12-06：改站著的人也照 go 繞路走（原本直直穿過公園的東西） */
    const inW=chain(g,loc,SW_Y,act==='sit'), last=inW[inW.length-1];
    const pickup=w.P.receiveVisitSouvenir&&(isVip(w)||w.P.kid&&!w.P.old)?G.childPickup:null;
    const out=[...(G.out||[])];
    if(pickup) out.splice(pickup.after,0,...pickup.via,...pickup.leave);
    const outW=chain(g,[...out,G.door],last.y,false,knownOf(loc,inW));
    const node=nodeNear(inW[0],pid); if(node<0) return null; const N=WALK.nodes[node], nodeP=V(N.x,SW_Y,N.z), curb=curbPoint(node,inW[0]);
    const path=alreadyInside?[]:walkPath(w.P.obj.position,node); if(!path){ w._why='nopath'; return null; }
    const pos=alreadyInside?last.clone():w.P.obj.position.clone();
    const entry=G.inside?visitDoorFor(g,G.doorKind):null;
    if(entry)entry.normal=V(0,0,1).transformDirection(entry.door.entrance.matrixWorld);
    const swing=G.gardenAction==='swing'?g.getObjectByName('yardSwingHanger'):null;
    let fit=null; if(swing&&seatFront&&newSwing){ const c=toW(g,at[0],at[1]), F=toW(g,seatFront[0],seatFront[1]), d=F.clone().sub(c).setY(0).normalize(); fit=swingFit(swing,c,d,swingTop(swing)); fit={y:fit.y,dx:d.x*fit.f,dz:d.z*fit.f}; }
    return { pid, g, gname, G, st, si, act, entry, swing, kind:curB()[pid].t, lv:curB()[pid].lv,
      pickup:pickup&&{kind:isVip(w)&&pickup.vipKinds?.length?pickA(pickup.vipKinds):pickup.kind,index:pickup.after+pickup.via.length,face:toW(g,...pickup.face)},
      hopW:hopOn?{A:toW(g,st.stand[0],st.stand[1]),B:toW(g,at[0],at[1])}:seatFront&&newSwing?(()=>{ const A=toW(g,seatFront[0],seatFront[1]), c=toW(g,at[0],at[1]); const B=c.clone().lerp(A,SEAT_SIT/SEAT_FRONT); if(fit){ B.x+=fit.dx; B.z+=fit.dz; A.x+=fit.dx; A.z+=fit.dz; } return {A,B}; })():null,   /* 12-23 長椅、鞦韆也改用跳的，不會切過坐墊 */
      faceW:st&&st.face?toW(g,st.face[0],st.face[1]):null, seatW:seatFront&&!newSwing?toW(g,at[0],at[1]):null, handW:handAt?toW(g,handAt[0],handAt[1]):null, seatDir:seatFront?(()=>{ const a=toW(g,at[0],at[1]), b=toW(g,seatFront[0],seatFront[1]), d=Math.hypot(b.x-a.x,b.z-a.z)||1; return {x:(b.x-a.x)/d,z:(b.z-a.z)/d}; })():null,   /* 坐位中心、椅子面向（爬上椅子用，vip_seat.js） */ centerW:st&&st.center?toW(g,st.center[0],st.center[1]):null, rimW:st&&st.rim?toW(g,st.rim[0],st.rim[1]):null, coinW:st&&st.coin?(c=>(c.y=g.localToWorld(V(0,st.coin[2],0)).y,c))(toW(g,st.coin[0],st.coin[1])):null, seatY:swing?swingTop(swing)+(fit?.y||0):st&&st.seat!=null?g.localToWorld(V(0,st.seat,0)).y:null,   /* 12-19 23:37：鞦韆的坐高直接量椅墊頂面（三個版本、每一級的鞦韆高度不一樣，原本寫死的數字會坐進椅墊或浮起來） */ standW:st&&st.stand?toW(g,st.stand[0],st.stand[1]):null,
      pts:[pos,...path,nodeP,...(curb?[curb]:[]),...inW], i:1, bi:1+path.length, gate:2+path.length+(curb?1:0), outW:[...outW,...(curb?[curb]:[]),nodeP], node, nodeP, phase:'go', t:0,
      sec:st&&st.sec||G.sec||(G.inside?[8,20]:[8,15]) }; }
  function start(w,pid,force){ w._why='?'; const B=curB(), r=B[pid]; if(!r) return false; const file=FILES[r.t]; if(!file) return false;
    const L=lvOf(file,artLv(r.t,r.lv)); if(!L) return false; const rain=o.rain();
    if(!force){ if(active().length>=6||countB(pid)>=capB(pid)) return false; if(night()>.5&&!NIGHT_OK.includes(r.t)) return false; }
    const gs=Object.entries(L.groups).filter(([gn,G])=>fits(G,w,rain)&&countG(pid,gn)<(G.max||2)&&!clash(pid,gn,G));
    /* 上班的人走「上班」那一組；其他人不走上班那一組 */
    const r0=role(w), mine=gs.filter(([gn,G])=>Array.isArray(G.who)&&r0&&G.who.includes(r0)), others=gs.filter(([gn,G])=>!(Array.isArray(G.who)&&r0&&G.who.includes(r0)));
    const own=w.key&&w.key.split(':')[0]===pid, list=own&&mine.length?mine:others.length?others:mine;
    w._why='groups:'+gs.map(g=>g[0]).join('/');
    for(const [gn,G] of list.sort(()=>Math.random()-.5)){ const v=build(w,pid,gn,G); if(v){ w.vis=v; w.hold=0; w.wave=0; w.st=null; w.soc=null; return true; } }
    return false; }
  function choose(w){ const B=curB(); if(!Object.keys(FILES).length) return false;
    const p=w.P.obj.position, own=w.key&&w.key.split(':')[0];
    const near=pid=>{ const h=hexOf(pid); return h&&Math.hypot(h.x-p.x,h.z-p.z)<14; };
    let cands=[];
    if(own&&B[own]&&FILES[B[own].t]&&Math.random()<.7) cands=[own];   // 上班的人：七成回自己那棟
    else { const fr=freeTypes(w); for(const pid in B) if(fr.includes(B[pid].t)&&FILES[B[pid].t]&&near(pid)) cands.push(pid); }
    for(const pid of cands.sort(()=>Math.random()-.5)) if(start(w,pid)) return true;
    return false; }

  /* ---------- 淡入淡出：換成這個人自己的透明材質，淡完換回共用的 ---------- */
  function setFade(P,a){
    if(a>=1){ if(P._fm){ for(const [m,mat] of P._fm){ for(const copy of [].concat(m.material))copy.dispose(); m.material=mat; } P._fm=null; } P.obj.visible=true; return; }
    if(a<=0){ P.obj.visible=false; return; }
    P.obj.visible=true;
    if(!P._fm){ P._fm=[]; P.obj.traverse(m=>{ if(!m.isMesh||!m.material||m===P.hit) return; const mat=m.material; P._fm.push([m,mat]);
      const c=Array.isArray(mat)?mat.map(x=>x.clone()):mat.clone(); for(const x of [].concat(c)){ x.userData.op0=x.transparent?x.opacity:1; x.transparent=true; x.depthWrite=false; } m.material=c; }); }
    for(const [m] of P._fm) for(const x of [].concat(m.material)) x.opacity=a*x.userData.op0; }

  /* ---------- 走一串點（高度跟著點慢慢變） ---------- */
  function moveOn(o3,r,step,end=r.pts.length){ const p=o3.position; let left=step, moved=0;
    while(left>1e-6&&r.i<end){ const q=r.pts[r.i], dx=q.x-p.x, dz=q.z-p.z, d=Math.hypot(dx,dz);
      if(d<=left){ p.set(q.x,q.y,q.z); left-=d; moved+=d; r.i++; }
      else { const f=left/d; p.x+=dx*f; p.z+=dz*f; p.y+=(q.y-p.y)*f; moved+=left; left=0; } }
    return moved; }
  /* 12-19 22:28 家長：Avery 跟市長走太近、黏在市長後面 → 兩人在院子裡一起走時，Avery 和走在前面的市長保持 .6 的距離（市長在她前方、差不多同一條線上就先停一下等）。
     市長停下來（到了自己的位置）就不用等，Avery 照常走到市長旁邊。 */
  function keepGap(w,v){ if(!isVip(w)||!v.pool) return false; const m=walkers.find(x=>x!==w&&isVip(x)), mv=m&&m.vis; if(!mv||mv.pid!==v.pid||(mv.phase!=='go'&&mv.phase!=='out')||mv.i>=mv.pts.length) return false;
    const p=w.P.obj.position, q=v.pts[v.i]; if(!q) return false; const dx=q.x-p.x, dz=q.z-p.z, dl=Math.hypot(dx,dz); if(dl<1e-4) return false;
    const mp=m.P.obj.position, rx=mp.x-p.x, rz=mp.z-p.z, d=Math.hypot(rx,rz); if(d>(v.phase==='go'&&v.i<=v.bi&&mv.i<=mv.bi?.30:w.P.mayor&&v.kind==='mayor'?.42:.6)) return false;
    const ahead=(rx*dx+rz*dz)/dl, side=Math.abs(rx*dz-rz*dx)/dl; if(!(ahead>.05&&side<.3)) return false;
    const mq=mv.pts[mv.i], mdx=mq.x-mp.x, mdz=mq.z-mp.z, ml=Math.hypot(mdx,mdz), same=ml>.02?(mdx*dx+mdz*dz)/(ml*dl):0;
    if(w.P.avery) return mv.delay>0||mv._letPass?false:same>-.3;   // Avery：前面的市長還在走（不是迎面走來）就等
    return same>.3&&!(mv.delay>0)&&!mv._held; }   // 市長：Avery 走在前面、同方向才等（迎面的交給 detourMate 繞開）；Avery 正在等市長時市長不等，免得兩個人互等卡住
  /* 12-19 22:28 家長：市長、Avery 會互相穿過去 → 下一段路會穿過站著（或迎面走來）的另一人時，先繞到他旁邊 .36 再走（同方向一起走的交給 keepGap 排隊） */
  function detourMate(w,v){ if(!isVip(w)||!v.pool) return; const mate=walkers.find(x=>x!==w&&isVip(x)), mv=mate&&mate.vis; if(!mv||mv.pid!==v.pid||!mate.P.obj.visible) return;
    if(v.phase==='go'&&v.i<=v.bi) return; const p=w.P.obj.position, q=v.pts[v.i]; if(!q||v._detI===v.i) return;
    const c=mate.P.obj.position, dx=q.x-p.x, dz=q.z-p.z, L=Math.hypot(dx,dz); if(L<.05) return; const ux=dx/L, uz=dz/L, rx=c.x-p.x, rz=c.z-p.z, t=rx*ux+rz*uz; if(t<.05||t>L+.15) return;
    const side=rx*uz-rz*ux; if(Math.abs(side)>.28||Math.hypot(q.x-c.x,q.z-c.z)<.45||(v._detN||0)>=3) return;   // 要去的點就在他旁邊、或已經繞過 3 次：不再繞
    const mq=(mv.phase==='go'||mv.phase==='out')&&!(mv.delay>0)&&!mv._held?mv.pts[mv.i]:null; if(mq){ const mdx=mq.x-c.x, mdz=mq.z-c.z, ml=Math.hypot(mdx,mdz); if(ml>.02&&(mdx*ux+mdz*uz)/ml>.3) return; }   // 同方向在走：排隊就好
    const nx=-uz, nz=ux, s=side>=0?.36:-.36; v.pts.splice(v.i,0,V(c.x+nx*s,p.y,c.z+nz*s)); if(v.phase==='go'&&v.bi>=v.i) v.bi++; if(v.pickup&&v.pickup.stop>=v.i) v.pickup.stop++; v._detI=v.i; v._detN=(v._detN||0)+1; }
  // Only the mayor's lot, never the sidewalk/road. Exact stay animations are untouched.
  function yardLocal(v,p){ const a=v.g.worldToLocal(V(p.x,p.y??0,p.z)), f=v.g.userData.fit;
    return {x:a.x/(f?.[2]??1),z:f?(a.z-f[0])/f[1]:a.z}; }
  function inVipYard(p){return p.z>.05&&p.z<=3.46&&Math.abs(p.x)+p.z/Math.sqrt(3)<3.85;}
  function yardPair(w,v){
    if(!isVip(w)||v.kind!=='mayor'||v.leavingChangedLot||v.phase==='go'&&v.i<=v.bi)return null;
    const mate=walkers.find(x=>x!==w&&isVip(x)),mv=mate?.vis;
    if(!mv||mv.pid!==v.pid||mv.g!==v.g||!visible(mate.P.obj)||!visible(w.P.obj)||mv.phase==='inside'||mv.opacity!=null&&mv.opacity<.15)return null;
    const p=w.P.obj.position,m=mate.P.obj.position;
    if(Math.abs(p.y-m.y)>.28||!inVipYard(yardLocal(v,p))||!inVipYard(yardLocal(v,m)))return null;
    return mate;
  }
  function yardEdge(v,a,b,y){
    const A=yardLocal(v,{...a,y}),B=yardLocal(v,{...b,y});
    if(!inVipYard(B)||B.z<.38||Math.abs(B.x)+B.z/Math.sqrt(3)>3.66)return false;
    if(!v._yardObstacles){
      const lv=artLv('mayor',v.lv);
      v._yardObstacles=lv>=3?yardDogObstacles(lv).map(([x,z,r],i)=>[x,z,i===0?r-.14:r]):
        lv===2?[[0,1.68,.50]]:[];
      if(lv>=3&&activeFestival()==='xmas') for(const d of deerSites) v._yardObstacles.push([d.x,d.z+sleighDepthOffset(lv),.20]);   // 12-24 聖誕的兩隻麋鹿
    }
    const dx=B.x-A.x,dz=B.z-A.z,L=dx*dx+dz*dz;
    return v._yardObstacles.every(([x,z,r])=>{
      const old=Math.hypot(A.x-x,A.z-z),next=Math.hypot(B.x-x,B.z-z),t=L?Math.max(0,Math.min(1,((x-A.x)*dx+(z-A.z)*dz)/L)):0;
      const d=Math.hypot(A.x+t*dx-x,A.z+t*dz-z),limit=r+.12;
      return d>=Math.min(old,limit)-1e-5&&(old>=limit||next>=old-1e-5);
    });
  }
  /* 12-22 家長：走路牽手。兩人在人行道上往同一個方向走時是一對：Avery 走在市長旁邊，市長轉彎放慢、等她跟上（hand-walk.js）。
     走到建築門口（bi）就不算了，各自照原本的路線走進去。 */
  function roadPair(){
    const m=walkers.find(x=>x.P.mayor), w=averyW(), mv=m&&m.vis, v=w&&w.vis;
    if(!mv||!v||mv.phase!=='go'||v.phase!=='go'||mv.hop||v.hop||mv.pid!==v.pid||mv.delay>0||v.delay>0||mv._handSkip||o.rain()) return null;
    if(mv.i>=mv.bi||v.i>=v.bi||!m.P.obj.visible||!w.P.obj.visible) return null;
    const p=w.P.obj.position, mp=m.P.obj.position, q=mv.pts[mv.i]; if(!q||p.distanceTo(mp)>(m._handNear?1.15:.95)){ m._handNear=false; return null; } m._handNear=true;
    let ahead=false, j=v.i; while(j<v.bi&&v.pts[j].distanceTo(q)>.025) j++;
    if(j<v.bi) v.i=j; else { let k=mv.i+1; while(k<mv.bi&&mv.pts[k].distanceTo(v.pts[v.i])>.025) k++; if(k>=mv.bi) return null; }
    const hx=WALK.nodes.find(x=>x.hex&&x.i>=0&&Math.hypot(x.x-q.x,x.z-q.z)<.03)?.hex, to=outer(q,hx);
    const dx=to.x-mp.x, dz=to.z-mp.z, len=Math.hypot(dx,dz), yaw=len>.02?Math.atan2(dx,dz):m.P.obj.rotation.y, fy=m.P.obj.rotation.y;
    let s=len>.1&&hx?innerSide(mp,dx/len,dz/len,[hx]):0; if(s) m._handSide=s; s=m._handSide||1;
    if(!m.P.canHoldHand(s)||!w.P.canHoldHand(-s)) return null;
    const t=handSpot(mp,fy,s); return {m,w,side:s,yaw,to,ahead,swap:swapping(mp,fy,s,p),d:Math.hypot(t.x-p.x,t.z-p.z),moving:m._handGo};
  }
  function leadOn(p,v,to,step){ const dx=to.x-p.x, dz=to.z-p.z, d=Math.hypot(dx,dz), y=v.pts[v.i].y, s=Math.min(d,step); if(d<=step+1e-6){ if(step>0){ p.set(to.x,y,to.z); v.i++; } return s; } p.x+=dx/d*s; p.z+=dz/d*s; p.y+=(y-p.y)*s/d; return s; }
  function roadMate(w,v){
    if(!w.P.avery) return null; const r=roadPair(); if(!r) return null; const p=w.P.obj.position, mp=r.m.P.obj.position;
    const t=handStep(mp,r.m.P.obj.rotation.y,r.side,p); return {x:t.x,y:mp.y,z:t.z,d:t.d};
  }
  function moveYard(w,v,budget,dt,mate,end=v.pts.length){
    const road=roadMate(w,v);
    if(road){
      const p=w.P.obj.position,dx=road.x-p.x,dz=road.z-p.z,d=Math.hypot(dx,dz),s=Math.min(d,budget);
      if(d>1e-6){p.x+=dx/d*s;p.z+=dz/d*s;p.y+=(road.y-p.y)*Math.min(1,s/d);}
      return s;
    }
    if(!mate)return moveOn(w.P.obj,v,budget,end);
    const p=w.P.obj.position,m=mate.P.obj.position,mv=mate.vis;
    // Consume duplicate route points without spending movement; retain height.
    while(v.i<end&&Math.hypot(p.x-v.pts[v.i].x,p.z-v.pts[v.i].z)<1e-6){p.y=v.pts[v.i].y;v.i++;}
    if(v.i>=end)return 0;
    const mq=['go','out','meet'].includes(mv.phase)&&!(mv.delay>0)&&mv.pts[mv.i]?mv.pts[mv.i]:null;
    /* 12-22：對方已經站定，而路上經過的點在他身上 → 這個點永遠走不到，直接往下一個點走 */
    if(!mq)while(v.i<end-1&&!(v.pickup&&!v.pickup.done&&v.pickup.stop===v.i+1)&&Math.hypot(v.pts[v.i].x-m.x,v.pts[v.i].z-m.z)<.30)v.i++;
    const valid=(a,b)=>yardEdge(v,a,b,p.y);
    /* 12-24 家長：市長在狗屋旁邊容易卡住 → 路上的轉彎點是兩人共用的，兩人都要踩到同一點就會互相擋。
       中間的轉彎點不用踩準：看得到下一點、路上沒有東西也沒有對方，就直接往下一點走（最後的站位不變、上下台階的點照踩） */
    const loose=()=>v.i<end-1&&!(v.pickup&&!v.pickup.done&&v.pickup.stop===v.i+1)&&Math.abs(v.pts[v.i].y-v.pts[v.i+1].y)<.02&&Math.abs(p.y-v.pts[v.i].y)<.02;
    while(loose()){const a=v.pts[v.i],b=v.pts[v.i+1],dx=b.x-p.x,dz=b.z-p.z,L=dx*dx+dz*dz,t=L?Math.max(0,Math.min(1,((m.x-p.x)*dx+(m.z-p.z)*dz)/L)):0;
      if(Math.hypot(p.x-a.x,p.z-a.z)>.5||Math.hypot(p.x+dx*t-m.x,p.z+dz*t-m.z)<.27||!valid(p,b))break;v.i++;}
    const q=v.pts[v.i],left=Math.hypot(q.x-p.x,q.z-p.z);
    /* 12-22：一直沒有靠近目標（市長 2.4 秒、Avery 1.4 秒）→ 找一條走得通的路繞過去 */
    let st=v._yardStuck; if(!st||st.i!==v.i||st.phase!==v.phase||left<st.best-.03)st=v._yardStuck={i:v.i,phase:v.phase,best:left,t:0,...(st?.path&&st.i===v.i&&st.phase===v.phase?{path:st.path,body:st.body}:{path:null})}; else st.t+=dt;
    if(!st.path&&st.t>(w.P.avery?.8:1.6)&&!(st.next>st.t)){
      for(const body of [.265,.23,.20]){st.path=findYardPath({p:{x:p.x,z:p.z},q:{x:q.x,z:q.z},m:{x:m.x,z:m.z},valid,body,inside:b=>{const B=yardLocal(v,{...b,y:p.y});return inVipYard(B)&&B.z<3.40;}});if(st.path){st.body=body;break;}}
      st.next=st.t+1.2;
    }
    if(st.path){
      const t=st.path[0],d=Math.hypot(t.x-p.x,t.z-p.z),s=Math.min(d,budget),x=p.x+(d?(t.x-p.x)/d*s:0),z=p.z+(d?(t.z-p.z)/d*s:0),now=Math.hypot(p.x-m.x,p.z-m.z),then=Math.hypot(x-m.x,z-m.z);
      if(then<Math.min(st.body,.2)-.01&&then<now){st.path=null;st.t=Math.max(st.t,1);st.next=st.t+.6;return 0;}   // 對方走過來了：先停，等一下重找
      p.x=x;p.z=z;p.y+=(q.y-p.y)*Math.min(1,s/(left||1));
      if(d<=budget){st.path.shift();if(!st.path.length){p.copy(q);v.i++;v._yardStuck=null;}}
      return s;
    }
    if(!v._yardAvoid||v._yardAvoid.i!==v.i||v._yardAvoid.phase!==v.phase)v._yardAvoid={i:v.i,phase:v.phase,wait:0};
    const d=Math.hypot(q.x-p.x,q.z-p.z),x=p.x,z=p.z;
    const r=yardDecision({p,q,m,mq,avery:!!w.P.avery,budget,dt,state:v._yardAvoid,
      valid,final:v.pts.slice(v.i+1,end).every(x=>Math.hypot(x.x-q.x,x.z-q.z)<1e-5),paired:v.gname===mv.gname||v.phase==='meet'});
    p.x=r.point.x;p.z=r.point.z;
    const moved=Math.hypot(p.x-x,p.z-z);
    if(r.reached){p.copy(q);v.i++;}else if(moved>0&&d>1e-6){
      const advance=((p.x-x)*(q.x-x)+(p.z-z)*(q.z-z))/d;
      if(advance>0)p.y+=(q.y-p.y)*Math.min(1,advance/d);
    }
    return moved;
  }
  const SWING_F=-.065;   /* 12-22 家長：從側面看兩個人懸空坐在椅墊前面（量過：椅墊前緣 .118，人坐在 .17）→ 往後挪，屁股真的坐在椅墊上、膝蓋剛好在前緣 */   // 鞦韆坐的位置比長椅往前多少（市長、Avery 一樣）
  /* 12-23：平常、春節的椅墊比聖誕的厚（高 .022）也比較深（前緣多 .035），照同一個數字坐會陷進椅墊、小腿插進前緣 → 用射線量一次真正的椅墊：y＝頂面高度差、f＝坐的位置要再往前多少 */
  const HIP_SINK=.026, HIP_SINK_A=.020;   /* 12-23 家長：坐鞦韆屁股懸空（大腿先碰到椅墊，屁股後半邊翹著；Avery 的裙子後面也浮起來 .004～.014）→ 兩人都坐低一點，屁股陷進椅墊；腿同時抬高一點（vip_common.js 的 deepSeat） */
  const SEAT_EDGE=.140; function swingFit(h,c,dir,y0){ if(h.userData.seatFit) return h.userData.seatFit; const R=new THREE.Raycaster(); R.camera=o.camera; let front=null,top=null; h.updateMatrixWorld(true);
    for(let q=.06;q<.32;q+=.005){ R.set(V(c.x+dir.x*q,y0+.12,c.z+dir.z*q),V(0,-1,0)); R.far=.17; const hit=R.intersectObject(h,true).find(x=>!x.object.isSprite); const y=hit?hit.point.y-y0:-1; if(y<-.012) break; front=q; if(q<.13) top=Math.max(top??-1,y); }
    const fit={y:(top!=null&&Math.abs(top)<.05?top:0)-.011,f:front!=null?Math.max(-.03,Math.min(.09,front-SEAT_EDGE)):0}; if((h.userData.amp??0)<.012) h.userData.seatFit=fit; return fit; }
  function swingTop(h){ h.updateMatrixWorld(true); if(h.userData.seatTop!=null) return h.localToWorld(V(0,h.userData.seatTop,0)).y; let top=null; const box=new THREE.Box3(), sz=new THREE.Vector3();
    const inv=new THREE.Matrix4().copy(h.matrixWorld).invert(), m=new THREE.Matrix4();
    const flat=[]; let bottom=Infinity; h.traverse(o=>{ if(!o.isMesh) return; if(!o.geometry.boundingBox) o.geometry.computeBoundingBox(); box.copy(o.geometry.boundingBox).applyMatrix4(m.multiplyMatrices(inv,o.matrixWorld)); box.getSize(sz); bottom=Math.min(bottom,box.min.y); if(sz.x>.7&&sz.y<.08) flat.push(box.max.y); });
    for(const y of flat) if(y<bottom+.12&&(top===null||y>top)) top=y;   /* 12-20：椅墊或椅面木條的頂面（平常 Lv3 沒有椅墊，用木條；靠背上緣不算） */
    return top===null?null:h.localToWorld(V(0,top,0)).y; }   // 鞦韆椅墊頂面的高度（最大塊、扁扁的那一塊）   // 坐鞦韆往前坐多少（市長、Avery），見下面鞦韆那段
  const JOG_IN=.50;   // 12-31 家長確認過的小跑步速度
  const restLen=(r,p)=>{ let s=0, a=p; for(let k=r.i;k<r.pts.length;k++){ const b=r.pts[k]; if(a) s+=Math.hypot(b.x-a.x,b.z-a.z); a=b; } return s; };
  function turnTo(o3,yaw,dt){ const d=Math.atan2(Math.sin(yaw-o3.rotation.y),Math.cos(yaw-o3.rotation.y)); const s=o3.userData.softTurn||0; if(s>0) o3.userData.softTurn=s-dt; const q=d*(1-Math.exp(-dt*(s>0?2.2+5.8*Math.max(0,1-s/1.1):8))), m=o3===mayorW()?.P.obj||o3===averyW()?.P.obj?4.6*dt:9; o3.rotation.y+=Math.max(-m,Math.min(m,q));   /* 12-24 市長、Avery 一格最多轉 9 度，不會忽然轉過去 */ }   // softTurn：聖誕動作（soft）演完要走時，先慢慢轉身
  const FADE=.35;
  function doorDepth(entry,position){
    const {x,z,normal}=entry;
    return -((position.x-x)*normal.x+(position.z-z)*normal.z);
  }
  function thresholdAlpha(v,position,fallback){
    return v.entry?THREE.MathUtils.clamp(1-doorDepth(v.entry,position)/.18,0,1):fallback;
  }
  const crossings=new WeakMap();
  function clearCrossing(w){
    const door=w.vis?.entry?.door;
    if(door&&crossings.get(door)===w)crossings.delete(door);
  }
  function waitForDoor(w){
    const {vis:v,P}=w;
    const p=P.obj.position, entry=v.entry;
    if(!entry||!isVip(w))return false;
    const {door,x,z}=entry, depth=doorDepth(entry,p);
    const goingIn=v.phase==='go';
    const close=Math.hypot(p.x-x,p.z-z)<.29;
    const clear=goingIn?depth>=.18:depth<=-.28;
    if(clear){clearCrossing(w);return false;}
    if(!close)return false;
    const user=crossings.get(door);
    if(user&&user!==w&&user.vis?.entry?.door===door&&['go','out'].includes(user.vis.phase))return true;
    crossings.set(door,w);
    return door.progress<.85;
  }

  /* 12-22：asleep＝打開遊戲時已經是晚上 → 直接在屋裡睡覺，不從外面走回家 */
  function startHome(w,pid,asleep=false){
    const rec=curB()[pid], file=FILES[rec?.t];
    const G=file&&lvOf(file,artLv(rec.t,rec.lv)).groups.vipHome;
    if(!G)return false;
    if(asleep&&w.vis){ clearCrossing(w); w.vis=null; }
    const v=build(w,pid,'vipHome',G,asleep);
    if(!v)return false;
    w.vis=v; v.bedtime=true;
    if(asleep){ w.P.obj.position.copy(v.pts[0]); v.phase='inside'; v.left=1; v.opacity=0; v.asleep=true; setFade(w.P,0); }
    else if(w.P.avery)v.t=-1.4;
    w.wave=0; w.hold=0; w.st=null;
    return true;
  }

  function finish(w){ const v=w.vis; if(!v) return; clearCrossing(w); setFade(w.P,1); w.vis=null; w.place(v.nodeP.x,v.nodeP.z,isVip(w)); w.vT=rnd(20,40); if(isVip(w)&&o.vipDone) o.vipDone(w); }
  function abort(w){ const v=w.vis; if(!v) return; setFade(w.P,1); w.P.obj.position.copy(v.nodeP); w.vis=null; w.place(v.nodeP.x,v.nodeP.z); w.vT=rnd(10,20); if(isVip(w)&&o.vipDone) o.vipDone(w); }

  /* ---------- 市長和 Avery 一起去（路線檔裡 who 同時有市長和 Avery、可以 2 人的組） ---------- */
  /* 12-17 家長：市長和 Avery 暫停的動作（在 iPad 上看起來像發呆，或還沒做好）：吃喝店外站著、冰淇淋、站著看建築／看城市、叉腰握手、蹲下餵鳥。
     要恢復就從這裡拿掉。見專案文件《市長與 Avery 新增動作規則》的提醒項目。 */
  /* 12-17 家長 17:53：進建築裡面（看不到）的動作，除了市長辦公（startSolo）和市長的家，全部取消（pairGroups 裡的 G.inside 判斷）。 */
  /* hall:mayorGreeting＝市長叉腰看城市＋握手：家長 12-17 19:57 取消，不再恢復 */
  const VIP_OFF=new Set(['temple:vipPrayer','zoo:gate','boba:guests','icecream:vip','hotpot:vip','donut:vip','park:vipBirds','plaza:vip','hall:vipPlaza','hall:mayorGreeting']);
  const pairGroups=(pid,m,a,rain,any=false)=>{ const B=curB(), file=FILES[B[pid].t]; if(!any&&!BLOCK_OF[B[pid].t]) return [];   /* 12-17 22:37 家長：市長、Avery 只去這幾個區塊（vip_plan.js 的 BLOCKS） */ const L=file&&lvOf(file,artLv(B[pid].t,B[pid].lv)); if(!L) return [];
    return Object.entries(L.groups).filter(([gn,G])=>!VIP_OFF.has(B[pid].t+':'+gn)&&!(G.inside&&B[pid].t!=='mayor'&&B[pid].t!=='hall')&&Array.isArray(G.who)&&G.who.includes('市長')&&G.who.includes('Avery')&&(G.max||2)>=2&&fits(G,m,rain)&&fits(G,a,rain)&&countG(pid,gn)===0&&!clash(pid,gn,G)); };
  /* ---------- 12-17 家長：區域連續互動 ----------
     附近（同一棟＋隔壁一圈）優先、附近的特殊優先、附近只剩一般就做一般（vip_plan.js 的 chooseNear）。
     同一棟最多連做 3 個、同一區（data.js 的 zone）最多 4 個或約 90 秒，之後換地方；最近 3 個做過的不算。 */
  /* 12-17：那棟建築門口正前方的人行道點（剛開遊戲時放市長和 Avery 用） */
  /* 出去玩（家長 01-01）：直接出現在建築物的平台上。spot＝兩人的位置；沒寫就站在動作開始的位置（stay），點了直接開始 */
  const goLevel=pid=>{ const B=curB(), file=FILES[B[pid]?.t]; return file&&lvOf(file,artLv(B[pid].t,B[pid].lv)); };
  function platform(pid,gn,spot){ const g=lotGroup(pid), G=goLevel(pid)?.groups[gn]; if(!g||g.userData.modelsLoading||g.userData.visitLoading||!spot&&!(G?.stay?.length>1)) return null; g.updateMatrixWorld(true); const S=routeMeshes(g);   // .5：碼頭的地比人行道高 .3
    return [0,1].map(i=>{ const s=spot?null:G.stay[i], at=spot?spot[i]:s.at, p=toW(g,...at), f=toW(g,...(spot?[at[0]+(i?-.3:.3),at[1]+.9]:s.face)); p.y=probe(S,p,SW_Y,.5); return {pid,g,x:p.x,y:p.y,z:p.z,yaw:Math.atan2(f.x-p.x,f.z-p.z)}; }); }
  /* 已經站在平台上：不走人行道，從現在的位置直接過去。via＝要繞的點；tail＝照動作組自己的路線走（從進大門以後開始） */
  function fromPlatform(w,pos,via,tail){ const v=w.vis; if(!v) return; w.P.obj.position.copy(pos); const rest=v.pts.slice(v.gate+1); v.pts=[pos.clone(),...(via?chain(v.g,via,pos.y):[]),...(tail&&!via&&rest.length?rest:[v.pts.at(-1)])]; if(v.gname.startsWith('go_')&&!v.G.inside&&!v.G.bench){ const q=v.pts.at(-1); q.y=probe(routeMeshes(v.g),q,pos.y); } v.i=1; v.bi=0; v.gate=0; v.hop=true; }
  const goHas=(pid,gn)=>!!goLevel(pid)?.groups[gn];
  function doorNode(pid){ const g=lotGroup(pid), B=curB(), file=FILES[B[pid]?.t], L=file&&lvOf(file,artLv(B[pid].t,B[pid].lv)); if(!g||!L) return null;
    const G=Object.values(L.groups).find(G=>G.door); if(!G) return null; g.updateMatrixWorld(true); const n=nodeNear(toW(g,G.door[0],G.door[1]),pid); return n>=0?WALK.nodes[n]:null; }
  /* 12-17 家長：「附近」用實際要走的路長（沿人行道），不是直線距離。從市長現在的位置算一次到所有人行道點的距離（只在要選下一個動作時算） */
  function pathDist(from){ const N=WALK.nodes, n=N.length, dist=new Float64Array(n).fill(1e9), done=new Uint8Array(n);
    for(let i=0;i<n;i++){ const d=Math.hypot(N[i].x-from.x,N[i].z-from.z); if(d<=2.6) dist[i]=d; }
    for(;;){ let u=-1, m=1e9; for(let i=0;i<n;i++) if(!done[i]&&dist[i]<m){ m=dist[i]; u=i; } if(u<0) break; done[u]=1;
      for(const e of N[u].nb){ const w2=e.to, d=m+Math.hypot(N[u].x-N[w2].x,N[u].z-N[w2].z); if(d<dist[w2]) dist[w2]=d; } }
    return dist; }
  function doorIdx(pid){ const g=lotGroup(pid), B=curB(), file=FILES[B[pid]?.t], L=file&&lvOf(file,artLv(B[pid].t,B[pid].lv)); if(!g||!L) return -1;
    const G=Object.values(L.groups).find(G=>G.door); if(!G) return -1; g.updateMatrixWorld(true); return nodeNear(toW(g,G.door[0],G.door[1]),pid); }
  let clock=0;
  const areaOf=p=>PLOTS[p]?.zone||p;
  function gatherCands(m,a,rain,fest,skip=()=>false,wide=false){ const B=curB(), mp=m.P.obj.position, cands=[];
    const PD=pathDist(mp), here=m.vis?.pid??m._lastPair??null;
    for(const p of Object.keys(B)){ if(!FILES[B[p].t]||!(night()<=.5||NIGHT_OK.includes(B[p].t))) continue;
      const h=hexOf(p); if(!h) continue; const dl=Math.hypot(h.x-mp.x,h.z-mp.z); if(dl>(wide?45:20)) continue; const di=p===here?-1:doorIdx(p), d=p===here?0:(di>=0&&PD[di]<1e9?PD[di]:dl*2);   // d＝實際走路長
      for(const [gn,G] of pairGroups(p,m,a,rain)){ if(G.actionOnly||skip(p,gn,G)) continue; if(G.gardenAction==='lantern'&&!lotGroup(p)?.userData.yard?.lanternAvailable?.()) continue; if(G.kidGift&&!freeKids(new THREE.Vector3(h.x,.07,h.z),12).length) continue; const pool=poolOf(B[p].t,gn,G,fest);
        /* 範圍也改用走路長（約直線的 1.6 倍） */ if(!wide&&d>RANGE[pool][fest?'festival':'normal']*1.6) continue; cands.push({p,gn,G,pool,d,type:B[p].t,key:B[p].t+':'+gn}); } }
    return cands; }
  function chainBlocked(m,p){ const c=m._chain; if(!c) return false;
    if(c.pid===p&&c.nB>=3) return true;
    if(areaOf(p)===c.area&&(c.nA>=4||c.perf>90)) return true;   // 同一區做了 4 個，或動作時間（不含走路）合計超過約 90 秒
    return false; }
  /* 12-17 家長 18:35：改成「以地區為主」：在哪一棟就做那一棟的動作（特殊先，特殊不夠就用一般補），不再去附近的別棟。
     同一棟做滿 5 個、或只剩剛做過的那一個，才換到另一棟（節慶時間市長的家、市政廳、廣場機會一樣；換過去的那一棟照特殊優先的機率選）。 */
  const AREA_MAX=5;
  function planOrder(m,a,rain,fest,onlyPid){
    const cur=m.vis?.pid??m._lastPair, c=m._chain;
    let cands=gatherCands(m,a,rain,fest,(p)=>onlyPid&&p!==onlyPid);
    if(onlyPid) return chooseNear(groupFamilies(cands),{fest,lastKey:m._lastKey,recent:[],cur:onlyPid});
    /* 12-17 家長 19:35：把這一棟的動作每個都做一次，全部做完才去附近牽手散步，散步完回來再做一輪 */
    const all=cur?cands.filter(x=>x.p===cur):[], done=(m._done&&m._done.pid===cur)?m._done.keys:new Set();
    if(all.length){ const famKey=x=>x.G.family?cur+':family:'+x.G.family:x.key, here=all.filter(x=>!done.has(famKey(x)));
      /* 12-18 家長：長椅組一旦開始，就把這一棟的長椅組全部做完才走 → 剛做完的是長椅組，就先做這一棟還沒做的長椅組 */
      const lastBench=all.some(x=>x.key===m._lastKey&&x.G.bench), benchNext=lastBench?here.filter(x=>x.G.bench):[];
      if(benchNext.length) return chooseOrder(groupFamilies(benchNext),{fest,lastKey:m._lastKey});
      /* 12-22 家長：特殊節慶不要都只待在市長的家 → 節慶時在同一棟做滿 2 個節慶動作（小狗一組算一個）就換到另一棟（廣場、市政廳、市長的家輪流，最久沒去的先），沒有誰優先 */
      if(fest&&(done.size>=2||!here.length)){ const next=festNext(m,a,rain,cur); if(next.length) return next; }
      if(here.length) return chooseOrder(groupFamilies(here),{fest,lastKey:m._lastKey});   // 同一棟：節慶 ＞ 特殊 ＞ 一般（12-17 23:00 家長：不算機率）
      /* 12-17 22:37 家長：這一棟做完，走去同一組（vip_plan.js 的 BLOCKS）還沒做過的另一棟（最近的先）；整組都做完才在附近散步 */
      const blk=BLOCK_OF[curB()[cur]?.t]; if(!m._gdone||m._gdone.b!==blk) m._gdone={b:blk,set:new Set()}; m._gdone.set.add(cur);
      if(blk&&BLOCKS[blk].length>1){ const sib=gatherCands(m,a,rain,fest,(p)=>p===cur||m._gdone.set.has(p)||BLOCK_OF[curB()[p]?.t]!==blk,true);
        if(sib.length){ const near=Math.min(...sib.map(x=>x.d)), pid=sib.find(x=>x.d===near).p; return chooseOrder(groupFamilies(sib.filter(x=>x.p===pid)),{fest,lastKey:m._lastKey}); } }
      m._strollPid=cur; m._gdone=null; return []; }   // 整組都做完了：在附近散步，散步完回到同一棟再做一輪
    let away=cands.filter(x=>x.p!==cur);
    if(!away.length) away=gatherCands(m,a,rain,fest,()=>false,true).filter(x=>x.p!==cur);   // 附近沒有別棟：放寬距離
    if(!away.length) return chooseNear(groupFamilies(cands),{fest,lastKey:m._lastKey,recent:[],cur});
    return pickArea(groupFamilies(away),fest,m); }
  /* 換到哪一棟：節慶時間市長的家、市政廳、廣場先；再照分區機率（一般時間特殊 75%）抽一個動作，那棟就是下一個地區 */
  function pickArea(cands,fest,m){
    const top=fest?cands.filter(c=>FEST_TYPES.has(c.type)):[];
    return chooseOrder(top.length?top:cands,{fest,lastKey:m._lastKey}).concat(top.length?chooseOrder(cands.filter(c=>!top.includes(c)),{fest}):[]); }
  /* 節慶輪流：其他有節慶動作的建築裡，最久沒去的那一棟（都沒去過就隨機） */
  function festNext(m,a,rain,cur){ const L=gatherCands(m,a,rain,true,p=>p===cur||curB()[p]?.t===curB()[cur]?.t,true).filter(c=>FEST_TYPES.has(c.type)&&c.pool==='festival'); if(!L.length) return [];
    const seen=m._festSeen||{}, last=p=>seen[p]??-1, ps=[...new Set(L.map(c=>c.p))].sort(()=>Math.random()-.5).sort((x,y)=>last(x)-last(y)); return ps.flatMap(p=>chooseOrder(groupFamilies(L.filter(c=>c.p===p)),{fest:true,lastKey:m._lastKey})); }
  function noteChain(m,p){ (m._festSeen??={})[p]=clock; const c=m._chain, ar=areaOf(p);
    if(c&&c.area===ar) m._chain={pid:p,nB:c.pid===p?c.nB+1:1,area:ar,nA:c.nA+1,perf:c.perf};
    else m._chain={pid:p,nB:1,area:ar,nA:1,perf:0}; }
  /* 記錄：每個做完的動作（測試統計、驗收用） */
  const LOG=[]; globalThis.__vipLog=LOG;
  function logDone(m){ const v=m.vis; if(!v||v._logged||!v.pool) return; v._logged=1; if(m._chain&&areaOf(v.pid)===m._chain.area) m._chain.perf+=v.stayT||0;
    LOG.push({key:curB()[v.pid]?.t+':'+v.gname,pool:v.pool,pid:v.pid,area:areaOf(v.pid),dur:+(v.stayT||0).toFixed(1),t:+clock.toFixed(1),fest:activeFestival()||'none',hop:!!v.hop}); if(LOG.length>400) LOG.shift(); }
  /* 12-23 家長：市長、Avery、小狗一起玩（撿球、點心時間、拔河、洗澡、挖寶、躲貓貓，dog_play.js；取代 12-17 的迎接／摸頭／餵食三段）。
     輪流：六組都看過才會再看到同一組；看過哪些記在這台裝置，隔天接著輪。 */
  let dogSeen=[]; try{ dogSeen=JSON.parse(localStorage.getItem('wcDogSeen')||'[]'); if(!Array.isArray(dogSeen)) dogSeen=[]; }catch(e){ dogSeen=[]; }
  const dogMark=gn=>{ dogSeen=[...dogSeen.filter(x=>x!==gn),gn]; try{ localStorage.setItem('wcDogSeen',JSON.stringify(dogSeen)); }catch(e){} };
  const members=c=>{ const L=[...c.members].sort(()=>Math.random()-.5).map(x=>({...x,key:c.key})); if(c.G.family!=='dog') return L;
    if(L.every(x=>dogSeen.includes(x.gn))){ const last=dogSeen[dogSeen.length-1]; dogSeen=[last]; }   // 都看過了：重新輪，最後看的那組先不排
    return L.sort((a,b)=>dogSeen.indexOf(a.gn)-dogSeen.indexOf(b.gn)); };   // 沒看過的（-1）在最前面
  const dogOf=g=>{ let c=g.userData.dogCtl; if(c){ let o=c.pet; while(o&&o!==g) o=o.parent; if(o) return c; } c=null; g.traverse(o=>{ if(!c&&o.userData.control?.pet) c=o.userData.control; }); g.userData.dogCtl=c; return c; };
  function startPair(m,a,pid,action,only){ const B=curB(), rain=o.rain(), mp=m.P.obj.position;
    if(action==='lantern'&&!lotGroup(pid)?.userData.yard?.lanternAvailable?.())return false;
    /* 12-07 家長：市長和 Avery 最優先，不受居民人數上限影響；活動要多元。
       12-16 家長：小朋友一天只玩十分鐘，要讓他最快看到最特殊的 → 不再「先挑建築、再挑動作」，
       把附近所有（建築＋動作組）依 vip_plan.js 分成一般／特殊／節慶三區，先抽分區再抽組（看過的降權重、剛去過的降權重）。 */
    const fest=!!activeFestival(); let order;
    if(pid){ order=pairGroups(pid,m,a,rain,!!only).filter(([gn,G])=>only?gn===only:action?G.gardenAction===action:!G.actionOnly).sort(()=>Math.random()-.5)
        .map(([gn,G])=>({p:pid,gn,G,pool:poolOf(B[pid].t,gn,G,fest),key:B[pid].t+':'+gn}));
      if(!only&&!action) order=chooseOrder(order,{fest,lastKey:m._lastKey}); }   /* 12-17 23:00：剛開遊戲第一棟也照 節慶＞特殊＞一般 */
    else order=planOrder(m,a,rain,fest);
    order=order.flatMap(c=>c.members?members(c):[c]);   /* 同一家族（例如小狗互動）：整組算一個選項，再從裡面隨機挑一個動作 */
    for(const c of order){ const {p,gn,G}=c;
      const vm=build(m,p,gn,G); if(!vm) continue; m.vis=vm; const va=build(a,p,gn,G); if(!va){ m.vis=null; continue; }
      applyPair(m,a,c,vm,va); return gn; }
    return false; }
  function applyPair(m,a,c,vm,va){ const {p}=c;
      if(c.G.pierAct) vm.pier=va.pier={t:0,n:0};
      if(c.G.xmasSwing) vm.xmasSwingClock=va.xmasSwingClock={t:0,mountWait:0};
      if(vm.gname==='v_stationChat') vm.dialog=va.dialog={funny:Math.random()<.5};
      a.vis=va; const sec=c.G.fixed?rnd(...vm.sec):rnd(...vm.sec)*STAY_SCALE[c.pool]*(longOnce&&c.pool!=='general'?(longOnce=false,1.8):1);   /* fixed：固定長度的演出（發紅包、舞獅、天燈），演完就走，不再加長 */ vm.sec=va.sec=[sec,sec]; va.t=-.6; vm.pool=va.pool=c.pool;   /* 一樣久；Avery 跟在市長後面 */
      for(const w of [m,a]){ w.hold=0; w.wave=0; w.st=null; } m._lastPair=p; m._lastKey=c.key; m._recent=[c.key,...(m._recent||[])].slice(0,3); noteSeen(c.key); noteChain(m,p); if(!m._done||m._done.pid!==p) m._done={pid:p,keys:new Set()}; if(c.G.family==='dog') dogMark(c.gn); m._done.keys.add(c.G.family?p+':family:'+c.G.family:c.key); }

  function retreat(w){
    const v=w.vis, obj=w.P.obj;
    clearCrossing(w);
    let exit=v.outW;
    if(v.phase==='go'&&v.i<=v.bi){
      // Leave from the last street waypoint instead of completing the approach.
      const previous=v.pts[v.i-1];
      if(v.i>1)exit=[previous];
      else if(v.pts[v.i])exit=[v.pts[v.i]];
      if(exit.length===1)v.nodeP=exit[0];
    }else if(v.phase==='go'||v.phase==='stay'){
      exit=[...v.pts.slice(v.bi,v.i)].reverse().concat(v.nodeP);
    }else if(v.phase==='out')exit=v.pts.slice(v.i);
    v.pts=[obj.position.clone(),...exit];
    v.i=1;
    v.phase='out';
    v.walked=0;
    v.exitAlpha=v.opacity??1;
    v.pickup=null;
    if(v.swing)obj.rotation.x=0;
    v.entry=null;
  }

  function transferIndoorVisit(w,replacement,rec){
    const v=w.vis;
    if(!replacement||rec?.t!==v.kind||!v.G.inside||
       !(v.phase==='inside'||v.phase==='out'&&v.opacity===0))return false;
    if(replacement.userData.visitLoading)return true;
    const file=FILES[rec.t], G=file&&lvOf(file,artLv(rec.t,rec.lv))?.groups[v.gname];
    const next=G?.inside&&build(w,v.pid,v.gname,G,true);
    if(!next)return false;
    clearCrossing(w);
    // The actor stays hidden while the interior position and doorway are renewed.
    w.P.obj.position.copy(next.pts[0]);
    w.vis=Object.assign(next,{phase:'inside',opacity:0,left:v.left,t:v.t,bedtime:v.bedtime,waking:v.waking});
    if(v.phase==='out')goOut(w);
    return true;
  }

  /* ---------- 每一格：一個人的這一趟 ---------- */
  function step(w,dt,rain){ const v=w.vis, P=w.P, o3=P.obj, B=curB();
    if(!v.leavingChangedLot){
      const replacement=lotGroup(v.pid), rec=B[v.pid];
      if(!rec||replacement!==v.g||rec.lv!==v.lv){
        if(!isVip(w)){ abort(w); return; }
        if(transferIndoorVisit(w,replacement,rec))return;
        retreat(w);
        v.leavingChangedLot=true;
      }
    }
    if(rain&&v.phase==='go'&&!v.G.inside&&isVip(w))retreat(w);
    if(v.G.family==='dog'&&P.mayor&&!v.dogOn&&v.phase==='stay'&&averyW()?.vis?.phase==='stay'){ const d=dogStart(v.act); if(d) dogOf(v.g)?.call(...d); }   /* 12-23：兩人都站好了，小狗才跑到起點坐好（人還在走的時候小狗照平常讓路，不會互相穿過） */
    v.t+=dt; const relayIn=v.gname==="schoolRelay"&&v.phase==="go"&&v.i>v.bi;
    const sp=relayIn?(P.avery?.45:.50):(isVip(w)&&v.pool&&averyW()?Math.min(w.speed,averyW().speed):w.speed)*.9;   /* 12-18 23:33 家長：市長和 Avery 一起走，用同一個步速（Avery 的） */
    if(v.bedtime&&v.phase==='go'&&v.t<0)return;
    const anim=(walk,extra={},distance=null)=>{ if(walk) w.ph+=(distance==null?dt*w.speed:distance)*25/w.scale; P.anim(dt,{walk,ph:w.ph,wave:w.wave>0,rain,...extra}); };
    if(v.phase==='go'){
      if(v.delay>0){ v.delay-=dt; anim(false); return; }   // 12-19：院子裡換活動時 Avery 晚一點出發
      approachVisitDoor(v.entry,o3.position);
      /* 排隊：同一棟、比我早出發、正在走的人就在我前面 0.35 以內，先等一下 */
      const yardMate=yardPair(w,v);
      /* 12-31 家長：整格的大場景（菜園、茶園、市長家）走過去太久 → 一進大門兩個人就一起小跑步（進店同一套姿勢），Avery 在前面，市長跟在後面；先到的人左右輕輕晃著等 */
      const duoJog=!!v.G.jogIn&&isVip(w)&&!v.hop&&v.i>=v.gate;
      /* 12-24 家長：市長、Avery 已經走進門了，另一個還在門外人行道 → 不用停下來等他（原本在門口白等 6～8 秒） */
      const outside=x=>isVip(w)&&isVip(x)&&x.vis.phase==='go'&&x.vis.i<=x.vis.bi+1;
      const busy=!duoJog&&v.i>v.bi&&active().some(x=>x!==w&&x!==yardMate&&!outside(x)&&!x.vis._letPass&&x.vis.pid===v.pid&&(x.vis.phase==='go'||x.vis.phase==='out')&&x.vis.t>v.t&&x.P.obj.position.distanceTo(o3.position)<.35);
      /* 12-17：市長和 Avery 一起去，市長配合 Avery 的步速：Avery 落後超過 1 就先停下來等她 */
      let lag=false; if(!relayIn&&P.mayor&&v.pool&&!duoJog){ const a=averyW(), av=a&&a.vis; if(av&&av.pid===v.pid&&av.phase==='go'&&a.P.obj.position.distanceTo(o3.position)>1&&restLen(av,a.P.obj.position)>restLen(v,o3.position)+1) lag=true; }   // 兩人靠很近時不等（不然會和 Avery 的排隊互等卡住）
      if(!yardMate&&!duoJog)detourMate(w,v); v._gapWait=!duoJog&&!yardMate&&!(isVip(w)&&roadPair())&&keepGap(w,v); 
      /* 12-22 走到建築門口、放開手以後：讓靠裡面的 Avery 先轉進去，市長等她離開 .45 再跟上，兩人不會在轉角疊在一起 */
      v._letPass=false; if(P.mayor&&v.bi>0&&v.i===v.bi&&(v._passT||0)<4){ const a=averyW(), av=a&&a.vis; if(av&&av.phase==='go'&&av.pid===v.pid&&!(av.delay>0)&&av.i>=av.bi&&a.P.obj.visible&&a.P.obj.position.distanceTo(o3.position)<.45){ v._letPass=true; v._passT=(v._passT||0)+dt; } }
      /* 大場景：讓 Avery 先進大門（她站裡面那一邊），市長在門口輕輕晃著等，最多 10 秒 */
      v._gateWait=false; if(P.mayor&&v.G.jogIn&&!v.hop&&v.i===v.gate&&(v._gateT||0)<10){ const av=averyW()?.vis; if(av&&av.pid===v.pid&&av.gname===v.gname&&av.phase==='go'&&av.i<=av.gate){ v._gateWait=true; v._gateT=(v._gateT||0)+dt; } }
      v._held=v._gateWait||busy||lag||v._gapWait||v._letPass||waitForDoor(w); const x0=o3.position.x, z0=o3.position.z, rp=isVip(w)&&!duoJog?roadPair():null, lead=rp&&P.mayor?rp:null;
      let pace=1; if(lead){ const wp=lead.ahead?1:waitPace(lead.d,lead.swap); pace=turnPace(angle(lead.yaw-o3.rotation.y))*wp; v._handWait=wp<.2?(v._handWait||0)+dt:0; if(v._handWait>8) v._handSkip=true; }   // 等太久（8 秒）就不牽了，照平常走
      if(duoJog){ const rest=restLen(v,o3.position), goal=v._held?0:1; v.jog=(v.jog||0)+Math.max(-dt/.3,Math.min(dt/.5,goal-(v.jog||0)));
        /* 12-31 07:49 家長：市長不要為了配合 Avery 故意跑慢，自然為主 → 各跑各的（市長比 Avery 快一點，和平常走路的比例一樣）；只有快踩到前面的 Avery 時才稍微放慢 */
        const a=P.mayor?averyW():null, ap=a?.vis?.phase==='go'&&a.vis.pid===v.pid?a.P.obj.position:null, ax=ap?ap.x-o3.position.x:0, az=ap?ap.z-o3.position.z:0, ad=Math.hypot(ax,az);
        const f=ap&&ad<.34&&(ax*Math.sin(o3.rotation.y)+az*Math.cos(o3.rotation.y))>.7*ad?Math.min(1,Math.max(.75,.925+(ad-.30)*3)):1; v.jogF=(v.jogF??1)+Math.max(-dt*1.2,Math.min(dt*1.2,f-(v.jogF??1))); }
      const jog=v.jog>.01?v.jog*v.jog*(3-2*v.jog):0, spd=jog?Math.min(sp+(JOG_IN*(P.mayor?1.08:1)*(v.jogF??1)-sp)*jog,Math.max(.09,Math.sqrt(2.1*restLen(v,o3.position)))):sp;   // 最後 .12 才煞住，直接停在做動作的位置，不拖步
      const y0=o3.rotation.y; let moved=v._held?0:lead?leadOn(o3.position,v,lead.to,sp*dt*pace):moveYard(w,v,spd*dt*pace,dt,duoJog?null:yardMate);
      if(lead){ o3.rotation.y=turnBy(y0,lead.yaw,dt); moved+=Math.abs(angle(o3.rotation.y-y0))*.08; w._handGo=moved>dt*.02; }
      else if(rp&&rp.d<.06) turnTo(o3,rp.m.P.obj.rotation.y,dt);
      else if(moved>1e-5) turnTo(o3,Math.atan2(o3.position.x-x0,o3.position.z-z0),dt);
      if(jog){ const d=angle(o3.rotation.y-y0), mx=3.4*dt; if(Math.abs(d)>mx) o3.rotation.y=y0+Math.sign(d)*mx; }
      if(v.G.inside){ const rem=restLen(v,o3.position); v.opacity=isVip(w)?thresholdAlpha(v,o3.position,Math.min(1,rem/FADE)):Math.min(1,rem/FADE); setFade(P,v.opacity); }
      if(relayIn){
        const stride=P.avery?.475:.43;
        v.relaySteps=(v.relaySteps||0)+moved;
        anim(moved>dt*.02,{jog:Math.min(1,moved/(dt*.15||1)),strideLength:stride,ph:v.relaySteps*2*Math.PI/(stride*w.scale),face:'focus'},moved);
      }else if(jog&&moved>dt*.02){ const SL=P.avery?.475:.43, k=1/(25/w.scale)*(2*Math.PI/(SL*w.scale));   /* 步幅用確認過的小跑步；12-31 09:57 家長：抬腳比走路還慢 → 原本漏乘人物比例，步子太長、腳會打滑 */ anim(true,{jog:jog*Math.min(1,spd/.34),strideLength:SL},moved*(1+(k-1)*jog)); } else   // 步幅照實際前進的距離，腳不會打滑
      { v._swayK=Math.max(0,Math.min(1,(v._swayK||0)+(v._gateWait?dt/.4:-dt/.25))); anim(moved>dt*.02,v._swayK?{waitSway:v._swayK}:{},yardMate||rp?moved:null); }
      if(v.i>=v.pts.length){ clearCrossing(w); if(v.G.inside){ v.phase='inside'; v.left=rnd(...v.sec); v.opacity=0; setFade(P,0); } else { v.phase='stay'; v.left=rnd(...v.sec); if(v.G.split&&v.st?.sec) v.left=rnd(...v.st.sec); } }   /* 12-19 各自做事：各做各的長度（揮棒兩次 18.4 秒、餵鳥 12 秒、吹泡泡 14 秒） */
      return; }
    /* 市長和 Avery 一起來：兩個人都到了才開始算時間，一起出來 */
    const mate2=isVip(w)&&walkers.find(x=>x!==w&&isVip(x)&&x.vis&&x.vis.pid===v.pid&&x.vis.gname===v.gname), waitMate=mate2&&mate2.vis.phase==='go';
    if(v.phase==='meet'){   /* 12-19 各自做事後會合：先轉身跟市長揮手，再用平常的速度走到市長旁邊（不跑） */
      const m=mayorW(), mp=m?m.P.obj.position:null;
      if(v.waveT>0){ v.waveT-=dt; if(mp) turnTo(o3,Math.atan2(mp.x-o3.position.x,mp.z-o3.position.z),dt); anim(false,{act:'look',look:mp?{x:mp.x,z:mp.z}:undefined,wave:true,face:'smile'}); return; }
      const yardMate=yardPair(w,v),x0=o3.position.x, z0=o3.position.z, moved=moveYard(w,v,sp*dt,dt,yardMate);
      if(moved>1e-5) turnTo(o3,Math.atan2(o3.position.x-x0,o3.position.z-z0),dt);
      anim(moved>dt*.02,{},yardMate?moved:null);
      if(v.i>=v.pts.length){ v.phase='stay'; v.met=true; v.act='look'; v.faceW=mp?mp.clone():null; v.left=.8; }
      return; }
    if(v.phase==='inside'){ v.stayT=(v.stayT||0)+dt; if(v.bedtime){if(night()>.5&&!v.waking)return; goOut(w); return;} if(!waitMate) v.left-=dt; if(v.left<=0) goOut(w); return; }
    if(v.phase==='stay') v.stayT=(v.stayT||0)+dt;
    if(v.phase==='stay'&&v.pier&&!waitMate){
      if(pierStep(w,dt)){v.pool=null;goOut(w)}return;
    }
    if(v.phase==='stay'&&v.G.script&&!waitMate){   /* 12-17：照新春場景原樣演的段落（新春茶座、望遠鏡）：位置和動作交給那棟建築的 script */
      const fn=v.g.userData.yard?.script?.[v.G.script];
      if(fn){ const r=fn(w,dt); if(r==='end'){ if(v.scriptHome&&!v.scriptKeep) o3.position.copy(v.scriptHome); P.obj.visible=true; goOut(w); } else if(!v.scriptHome) v.scriptHome=v.pts[v.pts.length-1].clone(); return; } }
    if(v.phase==='stay'){
      const sit=v.act==='sit', k=sit?(P.sitK!=null?P.sitK:(v.standing?0:1)):0;
      if(!(v.stayT>1)) o3.userData.xHold=false;   // 聖誕動作演完：維持最後的面向直到離開
      if(v.faceW&&!o3.userData.xHold&&(v.G.gardenAction!=='lantern'||waitMate)) turnTo(o3,Math.atan2(v.faceW.x-o3.position.x,v.faceW.z-o3.position.z)+(w.P.nyYaw||0),dt);
      const lantern=v.G.gardenAction==='lantern'?v.g.userData.yard?.lanternPose(v.si):null;
      const relayHold=v.gname==='schoolRelay'&&v.phase==='stay'&&globalThis.__relayDone!==true;   /* 接力＋頒獎整段做完才離開 */ if(relayHold)v.left=Math.max(1,v.left); else if(v.gname==='schoolRelay'&&v.phase==='stay')v.left=Math.min(v.left,.3); const weatherExit=!relayHold&&rain&&(!lantern||lantern.canLeave);
      /* 12-19 23:37 家長：鞦韆先停住才下來 → 時間到了先叫鞦韆停（swingStop），擺幅小到幾乎不動才站起來 */
      if(v.swing&&mate2&&mate2.vis.swingStop) v.left=Math.min(v.left,0);   // 一個人要下來，另一個也一起下來
      const swingStill=!v.swing||(v.swing.userData.amp??0)<.012;
      if(sit&&(v.left<=0||weatherExit)&&!v.standing){ if(v.swing) v.swingStop=true; if(swingStill){ v.standing=true; if(v.swing&&v.seatP) v.seatP={x:o3.position.x,z:o3.position.z}; if(v.swing&&v.hopW){ v.hopW.B.x=o3.position.x; v.hopW.B.z=o3.position.z; } } }   // 鞦韆：從現在坐的位置下來，不先跳回別的位置
      const ground=v.pts[v.pts.length-1].y;
      /* 12-10 家長：從椅子站起來時腳會插進椅子 → 先在椅面高度往前（往要站的地方）挪一點，再下來；坐下去不變 */
      if(sit&&v.seatW){ v.seatP??=seatPoint(v.seatW,v.seatDir,SEAT_SIT);   /* 12-18 17:15 家長：爬上高椅子（退到椅邊、手撐、踮腳、撐起跳上去、往後挪），vip_seat.js */
        if(!v.standing){ const q=climbXZ(v.seatW,v.seatDir,P.mountK??k); o3.position.x=q.x; o3.position.z=q.z; } }
      let kY=k; if(sit&&!v.standing&&!v.seatP&&!v.hopW) v.seatP={x:o3.position.x,z:o3.position.z};
      if(sit&&v.standing&&v.seatP&&v.standW){ const u=1-k, dx=v.standW.x-v.seatP.x, dz=v.standW.z-v.seatP.z, d=Math.hypot(dx,dz)||1, s=Math.min(.16,d)*Math.min(1,u*2);
        o3.position.x=v.seatP.x+dx/d*s; o3.position.z=v.seatP.z+dz/d*s; kY=Math.min(1,k*2); }
      if(sit&&v.hopW&&v.seatY!=null){ const q=hopSeat(v.hopW.A,v.hopW.B,ground,v.seatY-(P.sitDrop??.125)-(v.swing||(v.G.gardenAction==='tea'&&!v.G.script)?(P.avery?HIP_SINK_A:HIP_SINK):0),v.seatY,P.mountK??k); o3.position.set(q.x,q.y,q.z); }
      else if(sit&&v.seatY!=null){ const drop=P.sitDrop!=null?P.sitDrop:.125; o3.position.y=v.seatW&&!v.standing?climbY(ground,v.seatY-drop,P.mountK??k):ground+(v.seatY-drop-ground)*kY; }
      const turned=!(v.seatW||v.hopW)||!v.faceW||(P.sitK||0)>.05||Math.abs(((Math.atan2(v.faceW.x-o3.position.x,v.faceW.z-o3.position.z)-o3.rotation.y+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI)<.35;   // 先轉身背對椅子才坐
      const ex={act:(v.G.sync&&waitMate)?'stand':v.act,sit:sit&&!v.standing&&turned,climb:!!(sit&&(v.seatW||v.hopW)&&!v.standing),hopSeat:!!v.hopW,deepSeat:!!v.hopW,   /* 12-23 12:30 家長：下午茶的椅子大，腳垂下來會穿過去 → 用野餐那種腿往前伸平的坐法 */mountHands:sit&&v.seatW&&!v.standing&&v.seatY!=null&&!P.avery?seatHands(v.handW||v.seatW,v.seatDir,v.seatY,false,THREE.Vector3):null};   // Avery 不手撐（椅面在她肩膀高度）   /* 12-17：兩人一起演的節慶演出（sync），等兩人都到了才一起開始，不然時間對不上會變成站著發呆 */ if(v.centerW){ ex.center=v.centerW; ex.rim=v.rimW; } if(v.coinW) ex.coin=v.coinW;   /* 12-17 噴泉許願：硬幣落點（場景本來的噴泉） */ if(v.act==='look'&&v.faceW){ ex.look={x:v.faceW.x,z:v.faceW.z}; if(v.st&&v.st.up) ex.up=v.st.up; }
      if(v.st?.support&&ex.act==='look'&&!v.waitMeet&&!v.bridge&&!v.met){ ex.act='support'; ex.support=v.st.support; ex.look=undefined; }   // 12-24 輔助的人（vip_support.js）
      if(v.st?.field) ex.field=v.st.field;   // 揮棒的壘包（visits/stations.js 的 BAT_FIELD）
      if(v.centerW){ ex.center=v.centerW; ex.rim=v.rimW; } if(v.coinW){ ex.coin=v.coinW; ex.rim=v.rimW; ex.lot=v.g; }
      /* 12-31 07:49 家長：先到的人左右輕輕晃著等，另一個快到時慢慢停下來，直接接動作 */
      if(v.G.jogIn&&waitMate){ const left=restLen(mate2.vis,mate2.P.obj.position); v._swayOK??=left/JOG_IN>=.7; if(v._swayOK){ v._swayK=Math.min(1,(v._swayK||0)+dt/.5); ex.waitSway=v._swayK*Math.min(1,Math.max(0,(left-.04)/.22)); } }   // 等不到 .7 秒就不晃
      let waitGuest=false;
      if(v.G.family==='dog'){   /* 12-23：兩人到齊、小狗也在起點坐好，三個才一起開始（dog_play.js 用市長的時鐘） */
        const mv=P.mayor?v:mate2?.vis, dog=mv&&dogOf(v.g);
        if(mv&&!mv.dogOn&&mate2&&!waitMate&&mate2.vis.phase==='stay'&&dog?.ready&&dog.there&&(v.stayT||0)>.3&&(mate2.vis.stayT||0)>.3) mv.dogOn=true;
        if(mv?.dogOn){ ex.act=v.act; ex.stage={dog,key:mv,fest:activeFestival(),lv:v.lv}; }
        else { ex.act='look'; if(dog?.ready){ const q=dog.pet.getWorldPosition(V()); ex.look={x:q.x,z:q.z}; } waitGuest=true; if(!waitMate&&(v.dogWait=(v.dogWait||0)+dt)>16){ waitGuest=false; v.left=0; } } }
      if(v.st?.treat&&!(v.G.gardenAction==='tea'&&v.G.stage)&&!v.standing&&!waitMate&&k>.8) ex.act=v.st.treat;
      /* 12-19 23:37 家長：鞦韆。原本人跟著鞦韆擺的算法用錯了中心（腳底到吊點的距離算成 .876），一擺小腿就陷進椅墊；而且市長一坐上去鞦韆就開始盪。
         現在：①兩人都坐好、鞦韆停著的那一刻，把人「黏」在鞦韆上（記下人在鞦韆上的位置和方向），之後鞦韆怎麼擺人就跟著一起擺，不會穿進椅墊；
         ②（12-20 改）鞦韆改低到長椅高度，上下照長椅坐法（市長手往後撐、Avery 踮腳跳上去），坐的位置往前 SWING_F；
         ③要下來時鞦韆先停住（xmas_yard.js、spring/mayor.js 的 swingStop），停了才放開、站起來。 */
      if(v.swing&&sit){ const h=v.swing; h.updateMatrixWorld(true);
        const on=!v.standing&&k>=.98;
        if(on&&!v.swingLocal&&(h.userData.amp??0)<.02){ v.swingLocal=h.worldToLocal(o3.position.clone()); v.swingQ=h.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(o3.quaternion.clone()); }
        if(on&&v.swingLocal){ o3.position.copy(h.localToWorld(v.swingLocal.clone())); o3.quaternion.copy(h.getWorldQuaternion(new THREE.Quaternion()).multiply(v.swingQ)); }
        else { o3.rotation.x=0; o3.rotation.z=0; }
      } else if(v.swing){ o3.rotation.x=0; o3.rotation.z=0; }
      // 聖誕鞦韆：兩位均坐穩、與椅面黏合後才開始。只由市長推進共用時鐘。
      const christmasSwing=v.G.xmasSwing&&v.xmasSwingClock&&!v.xmasSwingClock.abort;
      if(christmasSwing&&mate2?.vis.xmasSwingClock===v.xmasSwingClock){
        const clock=v.xmasSwingClock, other=mate2.vis;
        if(P.mayor&&other.phase==='stay'&&(!v.swingLocal||!other.swingLocal)){clock.mountWait+=dt;if(clock.mountWait>12){clock.abort=true;v.left=other.left=0;}}
        if(!clock.abort&&v.swingLocal&&other.swingLocal&&!v.standing&&!other.standing&&!v.swingStop&&!other.swingStop&&!weatherExit){
          if(P.mayor)clock.t=Math.min(XMAS_SWING_SECONDS,clock.t+dt);
          ex.xmasSwing=clock.t;ex.swingKind=activeFestival()==='xmas'?'xmas':'plain'; { const q=mate2.P.obj.position, y=o3.rotation.y; ex.swingSide=(q.x-o3.position.x)*Math.cos(y)-(q.z-o3.position.z)*Math.sin(y)>0?1:-1; }   /* 對方在自己的左手邊 1、右手邊 -1 */ex.act='chat';
          if(ex.swingKind==='plain'?clock.t<23.4||clock.t>=28.2&&clock.t<30||clock.t>=32.8&&clock.t<38.8:clock.t>=5&&clock.t<23||clock.t>=35&&clock.t<37)ex.look=mate2.P.obj.position;
        }
        if(!clock.abort&&!weatherExit&&!v.swingStop&&!v.standing)v.left=Math.max(0,XMAS_SWING_SECONDS-clock.t);
      }
      /* 同一桌兩個人：聊天 */
      const mate=sit&&v.st&&v.st.pair&&active().find(x=>x!==w&&x.vis.pid===v.pid&&x.vis.phase==='stay'&&x.vis.st&&x.vis.st.pair===v.st.pair);
      if(mate&&!v.standing&&!v.st?.treat&&!mate.vis.st?.treat){ const both=(k>=1||!sit)&&(!mate.vis.act||mate.vis.act!=='sit'||(mate.P.sitK!=null?mate.P.sitK:1)>=1);
        if(both){ const t=Math.min(v.t,mate.vis.t), me=walkers.indexOf(w)<walkers.indexOf(mate)?0:1, spk=Math.floor(t/3.5)%2;
          Object.assign(ex,{act:'chat',talk:spk===me,look:{x:mate.P.obj.position.x,z:mate.P.obj.position.z},face:'smile'});
          if(t%11>9.5&&me===0){ ex.face='laugh'; ex.cover=true; } } }
      if(lantern){
        o3.position.x=lantern.point.x; o3.position.z=lantern.point.z;
        turnTo(o3,lantern.yaw,dt);
        ex.face=lantern.away>.15?'laugh':'smile';
      }
      if(v.waitMeet){ const a=averyW(), ap=a&&a.P.obj.position; ex.act='look'; if(ap){ ex.look={x:ap.x,z:ap.z}; v.faceW=ap.clone(); } v.waveT=(v.waveT||0)-dt; if(v.waveT>0) ex.wave=true; ex.face='smile'; }   // 12-19：市長轉頭看 Avery、揮手叫她過來
      if(w.faceForce) ex.face=w.faceForce;
      if(v.bridge) ex.act=v.bridge;   /* 12-18 接續動作：動作做完，在原地先做一個 2～4 秒的接續動作再走 */
      if(v.meet){ v.inStay=(v.inStay||0)+dt; if(v.inStay<.8){ ex.act='stand'; v.left=Math.max(v.left,2.4); } }   /* 握手的居民：先轉身面向市長，再伸手 */
      if(v.G.mail&&P.mayor&&!waitMate&&!v.mailed){ v.mailed=1; v.g.userData.mail?.open?.(); }
      if(v.G.nyBow){ const mate=active().find(x=>x!==w&&x.vis.pid===v.pid&&x.vis.gname===v.gname&&x.vis.phase==='stay');
        if(mate){ v.nyA=(v.nyA||0)+dt; if(v.nyA<8.8){ v.left=Math.max(v.left,1); const i=v.si||0, s=(x,d)=>THREE.MathUtils.smoothstep(v.nyA,x,x+d), pulse=(x,d)=>Math.sin(Math.PI*s(x,d));
            const kk=s(.4+.16*i,.55)-s(3.07+.15*i,.45); ex.act=kk?'stand':'chat'; AFTER_BOW.push({w,k:kk,nod:pulse(1+i*.14,.78)+pulse(1.99+.14*i,.78)}); } }
        else ex.act='stand'; }
      if(v.G.kidGift&&P.mayor&&!waitMate){ const gw=v.guest, gv=gw&&gw.vis&&gw.vis.meet===w?gw.vis:null;
        if(!gw&&!o.rain()&&(v.recT=(v.recT||0)-dt)<=0){ recruitKid(w); v.tries=(v.tries||0)+1; if(!v.guest&&v.tries>3) v.left=Math.min(v.left,.5); }
        if(gv){ const gp=gw.P.obj.position; ex.look={x:gp.x,z:gp.z};
          if(gv.phase==='go'){ waitGuest=true; ex.act='stand'; }
          else if(gv.phase==='stay'&&(gv.inStay||0)>1){ v.kidA=(v.kidA||0)+dt; const a=v.kidA;
            if(a<14){ waitGuest=true; ex.act='stand'; ex.wave=a>1.6+8.45&&a<1.6+10.3; AFTER.push({host:w,kid:gw,a:a-1.6}); if(a>1.6+10.4) gv.left=0; }
            else { gv.left=0; v.left=Math.min(v.left,.4); } }
          else waitGuest=true; }
        else if(gw&&!gv&&v.kidA) v.left=Math.min(v.left,.4); }
      if(v.gname==='mayorGreeting'&&P.mayor){ if(!v.guest&&!o.rain()&&(v.recT=(v.recT||0)-dt)<=0) recruit(w);
        const gw=v.guest, gv=gw&&gw.vis&&gw.vis.meet===w?gw.vis:null;
        if(gw&&!gv&&!v.after){ v.after=1; v.left=Math.max(v.left,3); }   /* 握完手市長再站一下 */
        if(gv){ const gp=gw.P.obj.position; ex.look={x:gp.x,z:gp.z};
          if(gv.phase==='go'){ waitGuest=true; ex.act=restLen(gv,gp)<.6?'stand':'proud'; }
          else if(gv.phase==='stay'){ waitGuest=true; ex.act=(gv.inStay||0)<1.05?'stand':'handshake'; ex.face='smile'; } } }
      if((P.mayor||P.avery)&&!v.bridge&&!v.meet&&!v.G.kidGift&&!v.G.gardenAction&&!v.G.script&&v.G.family!=='dog'&&!v.standing&&!sit){
        ex.socialMotion=!!(waitMate||v.waitMeet||ex.act==='chat'||ex.act==='waitdoor'||ex.act==='clapWatch');
      }
      if((P.mayor||P.avery)&&ex.act==='chat'&&!ex.dogPlay&&!v.meet&&!v.G.kidGift&&!v.G.script&&!v.G.gardenAction){
        ex.chatTime=mate?Math.min(v.t,mate.vis.t):v.t;
        ex.funny=(Math.floor(ex.chatTime/CHAT_SECONDS)+Math.abs(v.pid|0))%2===0;
      }
      if(ex.act==='flower')ex.flowerPlot=plots.get(v.g)?.bed;
      if(ex.act==='stationChat'){
        if(!mate2||mate2.vis.phase!=='stay'||!v.dialog) ex.act='stand';
        else {
          const other=mate2.P.obj.position, self=P.obj.position;
          v.dialog.side??=chatSide(P.mayor?self:other,P.mayor?other:self,o.camera.position);
          const elapsed=Math.max(0,CHAT_SECONDS-Math.max(v.left,mate2.vis.left));
          Object.assign(ex,chatState(elapsed,v.dialog.funny,other,(P.mayor?-1:1)*v.dialog.side));
        }
      }
      if(v.G.gardenAction==='tea'&&v.G.stage&&ex.sit&&!waitMate&&(P.sitK??1)>.97&&(mate2?.P.sitK??1)>.97&&!v.teaGo){ v.teaGo=true; v.left=(v.G.sec?.[0]||40)+.1; }   // 12-22：兩個人都坐好了才開始
      if(v.teaGo&&!v.standing&&v.left>0) ex.act=v.st?.treat==='gingerbread'?'xTea':'xTeaDay';
      if(v.G.stage){   /* 12-22 聖誕動作：這個動作在這棟建築裡的位置（路線檔 G.stage [x,z,轉向]），道具和走位都照它 */
        if(XMAS_ACTS.has(ex.act)){ if(!v.stageW){ const [sx,sz,sy=0]=v.G.stage, p=toW(v.g,sx,sz), q=toW(v.g,sx+Math.sin(sy),sz+Math.cos(sy)); v.stageW={key:v.pid+v.gname,x:p.x,y:v.pts[v.pts.length-1].y,z:p.z,yaw:Math.atan2(q.x-p.x,q.z-p.z),info:v.G.stageInfo,lot:v.g,yard:v.g.userData.yard}; } ex.stage=v.stageW; } }
      if(waitMate&&v.gname==='schoolRelay'){
        ex.relayWait=v.stayT;
        ex.waitRemaining=restLen(mate2.vis,mate2.P.obj.position);
        ex.face='focus';
      }
      anim(lantern?.step??false,ex);
      if(v.G.gardenAction==='pet'&&!waitMate){
        const target=v.g.userData.yard?.petTarget?.(v.st.deer);
        if(target) P.holdHand?.(-1,target,1);
      }
      if(lantern&&!waitMate){
        if(P.bowBody)P.bowBody.rotation.x=lantern.pitch;
        if(lantern.hold)for(const hand of [-1,1])P.holdHand?.(hand,lantern.grip(hand),lantern.hold);
      }
      if(!waitMate&&!waitGuest&&!(christmasSwing&&mate2?.vis.xmasSwingClock===v.xmasSwingClock&&!weatherExit)&&!(v.G.stage&&actBusy())) v.left-=dt;   /* 待機動作：等小朋友點、還沒演完，不倒數 */
      if(sit&&!v.standing&&v.left<=0){ if(v.swing) v.swingStop=true; if(swingStill){ v.standing=true; if(v.swing&&v.seatP) v.seatP={x:o3.position.x,z:o3.position.z}; if(v.swing&&v.hopW){ v.hopW.B.x=o3.position.x; v.hopW.B.z=o3.position.z; } } }
      if(v.standing&&k<=0||!sit&&(v.left<=0||weatherExit))goOut(w);
      return; }
    if(v.phase==='out'){
      if(v.delay>0){ v.delay-=dt; anim(false); return; }   /* Avery 晚一點跟著出來，不要跟市長疊在一起 */
      approachVisitDoor(v.entry,o3.position);
      if(waitForDoor(w)){anim(false);return;}
      const pickup=v.pickup;
      if(pickup&&!pickup.done&&v.i===pickup.stop){
        pickup.time=(pickup.time||0)+dt;
        turnTo(o3,Math.atan2(pickup.face.x-o3.position.x,pickup.face.z-o3.position.z),dt);
        const reach=Math.max(0,Math.min(pickup.time/.35,(.85-pickup.time)/.3,1));
        if(pickup.time>=.47&&!pickup.given){
          P.receiveVisitSouvenir(pickup.kind);
          pickup.given=true;
        }
        anim(false,{balloonReach:reach,face:'smile'});
        if(pickup.time>=.85)pickup.done=true;
        return;
      }
      const yardMate=yardPair(w,v);if(!yardMate)detourMate(w,v); v._gapWait=!yardMate&&keepGap(w,v); v._held=v._gapWait; const x0=o3.position.x, z0=o3.position.z, moved=v._gapWait?0:moveYard(w,v,sp*dt,dt,yardMate,pickup&&!pickup.done?pickup.stop:v.pts.length);
      if(moved>1e-5) turnTo(o3,Math.atan2(o3.position.x-x0,o3.position.z-z0),dt);
      if(v.G.inside){ v.walked=(v.walked||0)+moved; const alpha=Math.min(1,(v.exitAlpha??0)+v.walked/FADE); v.opacity=isVip(w)?thresholdAlpha(v,o3.position,alpha):alpha; setFade(P,v.opacity); }
      anim(moved>dt*.02,{},yardMate?moved:null);
      if(v.i>=v.pts.length) finish(w); }
  }
  /* 12-17 家長：院子（同一棟）裡換活動不走回大門：做完一個，下一個如果在同一棟，就從現在的位置直接走過去 */
  const mayorW=()=>walkers.find(x=>x.P.mayor), averyW=()=>walkers.find(x=>x.P.avery);
  function tryHop(m){ const v=m.vis, a=averyW(); if(!a||!a.vis||a.vis.pid!==v.pid||night()>.5||v.bedtime) return false; m.P.pairCommit?.(); a.P.pairCommit?.();   /* 12-24 先交回真正的位置，下一個動作的路線才不會從舊的站點開始（跳 .1） */
    const rain=o.rain(), fest=!!activeFestival();
    const keep=[m.vis,a.vis]; m.vis=null; a.vis=null;   // 先放開自己佔的位置，同一組（例如小狗連做兩次）才選得到
    const order=planOrder(m,a,rain,fest).flatMap(c=>c.members?members(c):[c]);
    m.vis=keep[0]; a.vis=keep[1];
    const c=order[0]; if(!c||c.p!==v.pid) return false;
    for(const w of [m,a]) if(w.vis){ w.vis._old=true; }
    const old=[m.vis,a.vis]; m.vis=null; a.vis=null;
    const vm=build(m,c.p,c.gn,c.G,true); m.vis=vm;   /* 12-19 22:28 修正：先把市長的位置佔好，Avery 才不會挑到同一個位置（原本兩人會坐進同一個鞦韆、茶座位置，疊在一起） */
    const va=vm&&build(a,c.p,c.gn,c.G,true); m.vis=null;
    if(!vm||!va){ m.vis=old[0]; a.vis=old[1]; return false; }
    /* 12-24 家長（市長在狗屋旁卡住）：在市長的家換活動時，不要先繞回大門口。從現在的位置直接接上「走得通、最短」的那一點（看得到就直走，看不到就繞開東西） */
    const joinYard=(nv,pos)=>{ if(nv.kind!=='mayor'||!inVipYard(yardLocal(nv,pos))) return null; const far={x:1e4,z:1e4}, ok=(x,y)=>yardEdge(nv,x,y,pos.y), n=nv.pts.length; let best=null;
      for(let k=nv.gate+1;k<n;k++){ const q=nv.pts[k]; if(Math.abs(q.y-pos.y)>.05) break; let rest=0; for(let i=k+1;i<n;i++) rest+=Math.hypot(nv.pts[i].x-nv.pts[i-1].x,nv.pts[i].z-nv.pts[i-1].z);
        const d=Math.hypot(q.x-pos.x,q.z-pos.z), direct=ok(pos,q), path=direct?[]:findYardPath({p:{x:pos.x,z:pos.z},q:{x:q.x,z:q.z},m:far,valid:ok,body:.1,inside:b=>inVipYard(yardLocal(nv,{...b,y:pos.y}))}); if(!path) continue;
        let len=direct?d:0, c=pos; for(const t of path){ len+=Math.hypot(t.x-c.x,t.z-c.z); c=t; } len+=rest; if(!best||len<best.len-.02) best={len,k,via:path.slice(0,-1).map(t=>V(t.x,pos.y,t.z))}; }
      return best; };
    for(const [w,nv] of [[m,vm],[a,va]]){ const pos=w.P.obj.position.clone(), start=nv.bi+1;   // 從門口那段之後的點裡，找離現在最近的一點接上
      let k=start, best=1e9; for(let i=start;i<nv.pts.length;i++){ const d=nv.pts[i].distanceTo(pos); if(d<best){ best=d; k=i; } }
      const jn=joinYard(nv,pos); nv.pts=jn?[pos,...jn.via,...nv.pts.slice(jn.k)]:[pos,...nv.pts.slice(k)]; nv.i=1; nv.bi=0; nv.hop=true; w.P.sitting=false; }
    if(m.P.obj.position.distanceTo(a.P.obj.position)<.25) va.delay=.9;   // 12-19：兩人疊在同一點時，Avery 晚一點出發（市長先走開）
    if(old[0].G.family==='dog') vm.delay=va.delay=(va.delay||0)+1.5;   // 12-23：和小狗玩完，等小狗先跑開再走
    m.vis=vm; applyPair(m,a,c,vm,va); return true; }
  /* 12-18 接續動作（家長 12-17 23:00 接受的對照表，vip_plan.js 的 needsBridge）：要接的動作做完，兩人在原地隨機做一個接續動作；
     剛做完的動作裡已經在拍手的，不挑「拍手一下」。小狗一起玩的結尾已經有大笑、小花，不接。 */
  const BRIDGES=['smileEach','nodEach','swayEach','clapShort','takeHand'];
  function startBridge(w){ const v=w.vis, a=averyW(), av=a?.vis;
    if(!v.G||v.G.family==='dog'||!av||av.pid!==v.pid||av.gname!==v.gname||av.phase!=='stay') return false;
    const acts=(v.G.stay||[]).map(s=>s.treat||s.act);
    if(!needsBridge(v.G,acts)) return false;
    const pool=(v.G.stay||[]).some(s=>s.support)?['smileEach']:BRIDGES.filter(b=>!(b==='clapShort'&&acts.some(x=>CLAPPED.has(x))));
    const b=pool[Math.floor(Math.random()*pool.length)], d=PAIR_DUR[b];
    for(const x of [v,av]){ x.bridge=b; x.bridged=true; x.left=d+(x===av?.2:0); }
    return true; }
  function startMeet(w){ const v=w.vis, o3=w.P.obj, m=mayorW(); if(!v.G.meetAt){ v.met=true; return; }
    const tgt=toW(v.g,v.G.meetAt[0],v.G.meetAt[1]); tgt.y=o3.position.y;
    v.phase='meet'; v.met=false; v.waveT=1.6; v.pts=[o3.position.clone(),tgt]; v.i=1; v.meetFace=m?m.P.obj.position.clone():null; }
  function goOut(w){ const v=w.vis, o3=w.P.obj;
    /* 12-19 08:23 家長：各自做事（split）做完先會合：Avery 揮手、走到市長旁邊；市長轉頭看 Avery、揮手等她，兩人到齊再接接續動作 */
    if(v.phase==='stay'&&v.G.split&&!v.met){
      if(w.P.avery){ const m=mayorW(), mv=m&&m.vis;   /* 12-19 10:03：市長揮兩次比較久，Avery 先做完就在原地看市長揮（只看、不拍手），等市長揮完跟她揮手再走過去，不在揮棒時靠近 */
        if(mv&&mv.pid===v.pid&&mv.gname===v.gname&&mv.phase==='stay'&&!mv.waitMeet&&!mv.met){ v.act='look'; v.faceW=m.P.obj.position.clone(); v.left=.3; return; }
        startMeet(w); return; }
      if(w.P.mayor){ const a=averyW(), av=a&&a.vis; if(av&&av.pid===v.pid&&av.gname===v.gname&&!av.met){ if(!v.waitMeet){ v.waitMeet=true; v.waveT=1.6; v.faceW=a.P.obj.position.clone(); } v.left=.3; return; } v.met=true; v.waitMeet=false; } }
    if(v.phase==='stay'&&v.pool&&w.P.mayor&&!v.bridged&&night()<=.5&&startBridge(w)){ logDone(w); return; }
    if(v.bridge) v.bridge=null;
    if((v.phase==='stay'||v.phase==='inside')&&v.pool&&w.P.mayor&&!v.bridged) logDone(w);
    if(v.phase==='stay'&&v.pool){
      if(w.P.mayor){ if(tryHop(w)) return; }
      else if(w.P.avery){ const mv=mayorW()?.vis; if(mv&&mv.pid===v.pid&&mv.gname===v.gname&&mv.phase==='stay'){ v.left=.3; return; } } }   /* Avery 先演完：等市長決定下一個 */
    if(isVip(w)&&v.phase==='stay'){ w.P.pairCommit?.(); if(!v.G.inside) o3.userData.softTurn=1.1; }   // 12-24 動作做完慢慢轉身再走
    v.phase='out'; v.walked=0; if(v.G.family==='dog'&&v.st) v.delay=1.5;
    if(w.P.avery&&walkers.some(x=>x!==w&&isVip(x)&&x.vis&&x.vis.pid===v.pid)) v.delay=(v.delay||0)+1.4;
    const ex0=o3.userData.actExit; o3.userData.actExit=null;   /* 動作最後站在別的地方（推車旁邊）：從那裡直接走出去 */
    const back=ex0?ex0.map(p=>[...p]):v.G.inside?[]:v.st?.exitGo?v.st.exitGo.map(p=>[...p]):(v.st&&v.st.go?[...(v.G.leaveAt?[v.st.at]:[]),...[...v.st.go].reverse()]:[])   /* 12-30 leaveAt：動作中換過位置的，先沿走道回到進場的點再出去，不會切過田 */;
    const backW=back.length?chain(v.g,back,o3.position.y):[];
    if(v.pickup)v.pickup.stop=backW.length+v.pickup.index;
    v.pts=[o3.position.clone(),...backW,...v.outW]; v.i=1; }

  /* ---------- 每一格：誰要出門去哪裡 ---------- */
  let tick=0;
  const plots=new WeakMap();
  let gardenTick=0;
  function tendPlots(dt){
    gardenTick-=dt;if(gardenTick>0)return;gardenTick=.1;
    for(const [pid,r] of Object.entries(curB())){
      if(r?.t!=='park'&&r?.t!=='mayor')continue;
      const g=lotGroup(pid); if(!g||g.userData.visitLoading)continue;
      const spot=flowerSpot(r.t,r.lv),key=spot?.at.join(',');
      let plot=plots.get(g);
      if(plot&&plot.key!==key){plot.bed.removeFromParent();plots.delete(g);plot=null;}
      if(!spot)continue;
      if(!plot){
        g.updateMatrixWorld(true);
        const [x,z]=spot.at, ends=chain(g,[[x-.188,z],[x+.398,z]],SW_Y);
        const bed=flowerBed(g),origin=ends[0].clone().lerp(ends[1],.188/.586);
        origin.y-=.014; /* 12-23 06:15 家長截圖：花莖懸空在草地上（路面高度多留了 .01）→ 莖插進土裡 */ bed.position.copy(g.worldToLocal(origin));
        const scale=g.getWorldScale(V()); bed.scale.set(1/scale.x,1/scale.y,1/scale.z);
        plot={key,bed,height:bed.scale.y};plots.set(g,plot);
      }
      const picnic=walkers.some(w=>w.vis?.g===g&&w.vis.act==='picnic');
      const target=picnic ? .005 : 1;
      plot.bed.scale.y=plot.height*THREE.MathUtils.clamp(target,plot.bed.scale.y/plot.height-.16,plot.bed.scale.y/plot.height+.16);
      const pick=plot.bed.children.at(-1);
      if(pick.scale.x<1&&!walkers.some(w=>w.vis?.g===g&&w.vis.act==='flower'))
        pick.scale.setScalar(Math.min(1,pick.scale.x+.08));
    }
  }
  function update(dt){ clock+=dt; tendPlots(dt); updateVisitDoors(dt); tick-=dt;
    for(const w of walkers) if(w.vis&&(w.gone||!w.P.obj.parent)){ w.vis=null; }   // 人被移走了（城市變小）
    if(tick>0) return; tick=.5;
    for(const w of walkers){ if(w.vis||isVip(w)||w.gone||w._roadYield) continue; w.vT=(w.vT==null?rnd(5,30):w.vT)-.5;
      if(w.vT>0||w.soc||w.hold>0||w.wave>0) continue; w.vT=rnd(20,40); choose(w); } }

  /* ---------- 路上互動：打招呼、聊天、說悄悄話 ---------- */
  const SOC=[]; let socT=0, rolls=0, greets=0;
  const freeW=w=>!w._roadYield&&!w.vis&&!isVip(w)&&!w.gone&&!w.soc&&!(w.hold>0)&&!(w.wave>0)&&w.P.obj.visible;
  function startChat(a,b,kind){ const dur=kind==='whisper'?rnd(4,6):rnd(6,10); const s={a,b,kind,t:0,dur,laugh:Math.random()<.5?a:b}; a.soc=b.soc=s; a.hold=b.hold=dur+.2; SOC.push(s); return s; }
  function social(dt,rain,far){
    for(const w of walkers) if(w.gCD>0) w.gCD-=dt;
    for(let i=SOC.length-1;i>=0;i--){ const s=SOC[i], {a,b}=s; s.t+=dt;
      const gone=a.gone||b.gone||a.vis||b.vis;
      if(gone||s.t>=s.dur){ SOC.splice(i,1); for(const w of [a,b]){ w.soc=null; w.st=null; w.hold=0; w.gCD=30; if(!gone&&s.kind!=='greet'){ w.wave=1; w.face=(w===a?b:a).P.obj.position; } }
        if(!gone&&s.kind==='greet'&&!rain&&Math.random()<.3&&SOC.filter(x=>x.kind!=='greet').length<4) startChat(a,b,a.P.kid&&b.P.kid&&Math.random()<.5?'whisper':'chat');
        continue; }
      for(const [me,ot] of [[a,b],[b,a]]){ me.face=ot.P.obj.position; const look={x:ot.P.obj.position.x,z:ot.P.obj.position.z};
        if(s.kind==='greet'){ me.st={face:far?undefined:'smile'}; continue; }
        const spk=Math.floor(s.t/3.5)%2===0?a:b, ending=s.t>s.dur-1.5;
        me.st={act:s.kind==='whisper'&&spk===me?'whisper':'chat',talk:spk===me,look,face:far?undefined:'smile'};
        if(ending&&s.laugh===me){ me.st.face=far?undefined:'laugh'; me.st.cover=true; } } }
    if(rain) return;
    socT-=dt; if(socT>0) return; socT=.25;
    const R=walkers.filter(freeW);
    for(let i=0;i<R.length;i++) for(let j=i+1;j<R.length;j++){ const a=R[i], b=R[j]; if(a.soc||b.soc||a.gCD>0||b.gCD>0) continue;
      if(a.P.obj.position.distanceTo(b.P.obj.position)>.9) continue;
      rolls++; if(SOC.length>=8||Math.random()>=.15){ a.gCD=b.gCD=6; continue; } greets++;
      const s={a,b,kind:'greet',t:0,dur:1.5}; a.soc=b.soc=s; a.hold=b.hold=1.5; a.wave=b.wave=1.5; SOC.push(s); } }

  /* ---------- 測試模式 ---------- */
  let dbg=null, dbgVer='';
  const COL=['#e5484d','#3f86d6','#2fb37a','#f2a33a','#9a6fd1','#e06aa8','#1fb3c4','#7a7a7a'];
  function drawRoutes(on){ if(dbg){ root.remove(dbg); dbg.traverse(m=>{ if(m.geometry) m.geometry.dispose(); }); dbg=null; } if(!on) return;
    dbg=new THREE.Group(); const B=curB(); let ci=0; const ball=new THREE.SphereGeometry(.035,8,6), big=new THREE.SphereGeometry(.07,10,8);
    for(const pid in B){ const file=FILES[B[pid].t], g=lotGroup(pid); if(!file||!g) continue; g.updateMatrixWorld(true); const L=lvOf(file,artLv(B[pid].t,B[pid].lv)); if(!L) continue;
      for(const [gn,G] of Object.entries(L.groups)){ const c=new THREE.Color(COL[ci++%COL.length]), m=new THREE.MeshBasicMaterial({color:c,depthTest:false}), lm=new THREE.LineBasicMaterial({color:c,depthTest:false});
        const lines=[]; const inL=[G.door,...(G.in||[])], inW=chain(g,inL,SW_Y); lines.push(inW);
        for(const s of G.stay||[]){ const a=chain(g,[...(s.go||[]),s.at],inW[inW.length-1].y,s.act==='sit'); lines.push([inW[inW.length-1],...a]); if(s.stand){ const b=chain(g,[s.stand],inW[inW.length-1].y); lines.push([inW[inW.length-1],...b]); } }
        const last=inW[inW.length-1]; lines.push(chain(g,[...(G.out||[]),G.door],last.y,false,knownOf(inL,inW)).reduce((acc,p)=>(acc.push(p),acc),[last]));
        for(const pts of lines){ const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(p=>p.clone().setY(p.y+.01))),lm); ln.renderOrder=999; dbg.add(ln);
          for(const p of pts){ const s=new THREE.Mesh(ball,m); s.position.copy(p); s.renderOrder=999; dbg.add(s); } }
        const d=new THREE.Mesh(big,m); d.position.copy(inW[0]); d.renderOrder=999; dbg.add(d);
        const node=nodeNear(inW[0],pid); if(node>=0){ const N=WALK.nodes[node], c=curbPoint(node,inW[0]); const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([V(N.x,SW_Y+.01,N.z),...(c?[c.clone().setY(SW_Y+.01)]:[]),inW[0]]),lm); dbg.add(ln); } } }
    root.add(dbg); }
  let routesOn=false;
  function showRoutes(on){ routesOn=on==null?!routesOn:!!on; dbgVer=''; drawRoutes(routesOn); return routesOn; }
  function refresh(ver){ if(routesOn&&ver!==dbgVer){ dbgVer=ver; drawRoutes(true); } }
  /* 叫人去這棟：找最近、符合的人，馬上出發（不管機率、晚上） */
  /* 測試用（12-17）：叫最近的居民去做指定的組（例如 nyResidents） */
  function sendGroup(pid,gn,n=1){ const B=curB(), file=FILES[B[pid]?.t], L=file&&lvOf(file,artLv(B[pid].t,B[pid].lv)), G=L&&L.groups[gn]; if(!G) return 'no group'; const c=lotGroup(pid).position; let k=0;
    for(const w of walkers.filter(w=>!w.vis&&!isVip(w)&&!w.gone&&fits(G,w,false)).sort((a,b)=>a.P.obj.position.distanceTo(c)-b.P.obj.position.distanceTo(c))){ const vv=build(w,pid,gn,G); if(vv){ w.vis=vv; w.hold=0; w.st=null; if(++k>=n) break; } } return k; }
  function sendTo(pid,pref){ const B=curB(); if(!B[pid]||!FILES[B[pid].t]) return '這棟還沒有路線';
    const g=lotGroup(pid); if(!g) return ''; const c=g.position;
    const list=walkers.filter(w=>!w.vis&&!isVip(w)&&!w.gone).sort((a,b)=>a.P.obj.position.distanceTo(c)-b.P.obj.position.distanceTo(c));
    for(const w of list){ if(pref&&!names(w).includes(pref)) continue; if(w.soc){ w.soc.t=w.soc.dur; } if(start(w,pid,true)) return (role(w)||w.P.kind)+' → '+w.vis.gname; }
    return '沒有適合的人'+(o.debug?':'+list.slice(0,6).map(w=>names(w)[1]+'='+w._why).join(','):''); }
  /* 表情：所有人輪流換（8 秒） */
  let faceT=0; function faceTest(){ faceT=8; }
  function faceTick(dt){ if(faceT<=0) return; faceT-=dt; const F=['normal','smile','laugh','calm'], f=faceT>0?F[Math.floor((8-faceT)/2)%4]:null; for(const w of walkers) w.faceForce=f; }
  /* 聊天：附近的人馬上兩兩聊天 */
  function chatTest(){ const R=walkers.filter(freeW); let n=0; while(R.length>1&&n<4){ const a=R.shift(); R.sort((x,y)=>x.P.obj.position.distanceTo(a.P.obj.position)-y.P.obj.position.distanceTo(a.P.obj.position)); const b=R.shift();
      a.face=b.P.obj.position; b.face=a.P.obj.position; startChat(a,b,a.P.kid&&b.P.kid?'whisper':'chat'); n++; } return n; }
  /* 覆核用：每棟每組的路線點（世界座標＋量到的高度），以及離格子中心的距離 */
  function audit(){ const B=curB(), out=[];
    for(const pid in B){ const file=FILES[B[pid].t], g=lotGroup(pid); if(!file||!g) continue; g.updateMatrixWorld(true); const L=lvOf(file,artLv(B[pid].t,B[pid].lv)); if(!L) continue; const h=hexOf(pid), surfaces=routeMeshes(g);
      for(const [gn,G] of Object.entries(L.groups)){ const lines=[]; const inW=chain(g,[G.door,...(G.in||[])],SW_Y); lines.push(['in',inW]);
        for(const [i,st] of (G.stay||[]).entries()){ lines.push(['stay'+i,chain(g,[...(st.go||[]),st.at],inW[inW.length-1].y,st.act==='sit')]); if(st.stand) lines.push(['stand'+i,chain(g,[st.stand],inW[inW.length-1].y)]); }
        lines.push(['out',chain(g,[...(G.out||[]),G.door],inW[inW.length-1].y,false,knownOf([G.door,...(G.in||[])],inW))]);
        const node=nodeNear(inW[0],pid), N=node>=0?WALK.nodes[node]:null, c=node>=0?curbPoint(node,inW[0]):null;
        /* 穿東西檢查：每一段在腳踝、腰的高度水平射一條線，碰到建築的東西就記下來（進門的最後一段不算） */
        const hits=[]; for(const [k,pts] of lines){ for(let j=1;j<pts.length;j++){ if(k==='in'&&G.inside&&j===pts.length-1) continue; const a=pts[j-1], bb=pts[j], d=Math.hypot(bb.x-a.x,bb.z-a.z); if(d<.02) continue;
            for(const hh of [.12,.3]){ const o=V(a.x,Math.max(a.y,bb.y)+hh,a.z), dir=V(bb.x-a.x,0,bb.z-a.z).normalize(); ray.set(o,dir); ray.far=d; const [hit]=ray.intersectObjects(surfaces,false);
              if(hit){ hits.push(k+'#'+j+'@'+hh+':'+(hit.object.name||hit.object.geometry.type)+':'+hit.distance.toFixed(2)+'/'+d.toFixed(2)); break; } } } }
        out.push({pid,t:B[pid].t,lv:B[pid].lv,g:gn,hits,doorToWalk:N?+Math.hypot((c||N).x-inW[0].x,(c||N).z-inW[0].z).toFixed(2):-1,
          lines:lines.map(([k,pts])=>[k,pts.map(p=>[+p.x.toFixed(2),+p.y.toFixed(3),+p.z.toFixed(2),h?+Math.hypot(p.x-h.x,p.z-h.z).toFixed(2):0])])}); } }
    return out; }
  const stats=()=>({files:Object.keys(FILES),visits:active().map(w=>({who:role(w)||w.P.kind,pid:w.vis.pid,g:w.vis.gname,phase:w.vis.phase,act:w.vis.act,bridge:w.vis.bridge||undefined,y:+w.P.obj.position.y.toFixed(3),vis:w.P.obj.visible,fade:!!w.P._fm})),soc:SOC.map(s=>s.kind),rolls,greets,free:walkers.filter(freeW).length});
  const trace=()=>active().map(w=>({g:w.vis.gname,ph:w.vis.phase,i:w.vis.i,n:w.vis.pts.length,bi:w.vis.bi,p:w.P.obj.position.toArray().map(x=>+x.toFixed(2)),hold:w.hold,wait:w.wait,wave:w.wave,soc:!!w.soc}));
  /* ---------- 市長一個人去市政廳：進辦公室，或在門口廣場跟一個居民握手（家長 11-28 00:02） ---------- */
  function startSolo(m,want){ const B=curB(), mp=m.P.obj.position, rain=o.rain(); if(night()>.5) return false;   /* 12-07：市長不受居民人數上限影響 */
    const pid=Object.keys(B).find(p=>B[p].t==='hall'&&FILES.hall); if(!pid) return false; const h=hexOf(pid); if(!h||Math.hypot(h.x-mp.x,h.z-mp.z)>9) return false;
    const L=lvOf(FILES.hall,B[pid].lv); if(!L) return false;
    const names=(want?[want]:rain?['mayorOffice']:Math.random()<.5?['mayorGreeting','mayorOffice']:['mayorOffice','mayorGreeting']).filter(n=>L.groups[n]&&!VIP_OFF.has('hall:'+n)&&countG(pid,n)===0);
    for(const gn of names){ const v=build(m,pid,gn,L.groups[gn]); if(v){ m.vis=v; v.recR=want?12:4; m.hold=0; m.wave=0; m.st=null; return gn; } }
    return false; }
  /* 握手：市長站好以後找附近一個大人走過來，站在市長正前方 .23、往市長右手邊偏一點 */
  /* 12-17 春節：附近的居民小朋友（不在做別的事） */
  function freeKids(pos,r){ return walkers.filter(w=>!w.vis&&!isVip(w)&&!w.gone&&!w.soc&&!(w.hold>0)&&w.P.obj.visible&&w.P.kid&&w.P.aimHand&&w.P.obj.position.distanceTo(pos)<r)
      .sort((a,b)=>a.P.obj.position.distanceTo(pos)-b.P.obj.position.distanceTo(pos)); }
  function recruitKid(m){ const v=m.vis, G=v.G, [ax,az]=v.st.at;
    const G2={who:'*',max:1,sec:[30,30],door:G.door,in:G.in||[],out:G.out||[],stay:[{at:[.215,az],act:'stand',face:[ax,az]}]};
    for(const w of freeKids(m.P.obj.position,12)){ const vv=build(w,v.pid,'nyKid',G2); if(vv){ w.vis=vv; w.hold=0; w.wave=0; w.st=null; vv.meet=m; v.guest=w; return; } } }
  /* 照新春場景 give() kind 5 的時間（a＝演出時間，0 開始）：互相拜年 → 市長抬手拿出紅包 → 遞給小朋友 → 小朋友雙手接 → 小朋友轉身走、市長揮手 */
  const AFTER=[]; let envelope=null;
  function afterReset(){ AFTER.length=0; }
  const AFTER_BOW=[];
  function afterBows(){ for(const {w,k,nod} of AFTER_BOW){ const K=w.P; if(!K.d) continue; K.d.body.rotation.x=.24*nod;
      if(k>0&&K.aimHand) for(const [i,rig] of K.d.armRigs.entries()){ const y=rig.arm.position.y, sign=Math.sign(rig.arm.position.x); K.aimHand(i,new THREE.Vector3(.018*sign,y-.05+.018*sign,.145),k); } }
    AFTER_BOW.length=0; }
  /* ---------- 12-22 家長：居民聚集來看表演（報佳音；之後小提琴、演講也用這一套） ----------
     路線檔的組寫 crowd:{ at:[[x,z]…候選位置], look:[x,z], from:幾秒開始有人來, claps:[[幾秒,幾秒]…], sway:[幾秒,幾秒] }。
     用真正的居民：跳一下出現在旁邊；表演完不會消失，一個一個慢慢散會，照平常的樣子走回人行道。 */
  let crowdNo=0; const CROWD=[], crowdClear=()=>{ for(const c of CROWD.splice(0)){ const w=c.w; w.crowd=false; c.fxh?.g.removeFromParent(); w.P.obj.scale.setScalar(w.baseS); if(w.vis===c.vv){ setFade(w.P,1); w.vis=null; w.place?.(); } } };   /* 換下一個動作時（白畫面後面）：上一場的居民先回到路上，不會走進相片裡 */ globalThis.__wcCrowd=()=>CROWD.filter(c=>c.w.vis===c.vv&&c.vv.phase==='stay'&&!c.bye); const hopIn=u=>Math.sin(Math.PI*Math.min(1,u*1.25))*.11, popS=u=>u<.6?1.12*(u/.6)*(2-u/.6):1.12-.12*(u-.6)/.4;
  const crowdClock=m=>{ const C=m?.vis?.G?.crowd; if(!C) return null; if(!C.pair) return xmasShow(); return m.P.pairCur===C.pair?{t:m.P.pairT||0,def:{seconds:C.secs}}:null; };   // 12-23：平常的雙人動作（vip_pair.js）用自己的時間
  function crowdSpots(m){ const v=m.vis, G=v.G, C=G.crowd, base=v.pts[v.pts.length-1].y, S=routeMeshes(v.g), good=[]; for(const [x,z,pair] of C.at){ const ys=[[0,0],[.10,0],[-.10,0],[0,.10],[0,-.10]].map(([a,b])=>probe(S,toW(v.g,x+a,z+b),base,.6)); if(ys.every(y=>Math.abs(y-base)<.055)) good.push([x,z,pair]); if(good.length>=(C.n||6)) break; } return good; }
  function crowdPick(m){ const cam=o.camera, p=V(0,0,0), seen=w=>{ if(!cam) return 0; p.copy(w.P.obj.position).project(cam); return Math.abs(p.x)<1.02&&Math.abs(p.y)<1.05&&p.z<1; };
    const free=m.vis.G.crowd.free, busy=w=>free&&(w.P.d?.holding||!['無','背包','小黃帽＋書包'].includes(w.P.d?.cur)); return walkers.filter(w=>!w.vis&&!busy(w)&&!isVip(w)&&!w.gone&&!w.soc&&!w.nightCop&&!(w.hold>0)&&w.P.d&&!w.P.d.push&&role(w)!=='嬰兒車'&&role(w)!=='公車司機'&&w.P.obj.visible&&!seen(w)).sort(()=>Math.random()-.5)[0]||(()=>{ let w=o.spawnResident?.(); for(let i=0;w&&i<12&&busy(w);i++){ w.gone=true; w=o.spawnResident(); } return w; })(); }   /* free：只請手上沒拿東西的居民（要擁抱、丟彩帶） */
  function crowdTick(m,dt){ const v=m.vis, C=v?.G?.crowd, H=C&&crowdClock(m); if(C&&v.phase==='stay'&&H&&H.t>C.from&&H.t<(H.def.seconds||40)-8&&night()<=.5){
      v.crowdAt??=crowdSpots(m); v.crowdT=(v.crowdT||0)-dt; if(v.crowdT<=0&&v.crowdAt.length){ v.crowdT=C.gap||.55+Math.random()*.5; const at=v.crowdAt.shift(), w=crowdPick(m); if(w){ const G2={who:'*',max:9,sec:[99,99],door:v.G.door,in:[],out:[],stay:[{at,act:'look',face:C.look}]};
        const node=nodeNear(toW(v.g,v.G.door[0],v.G.door[1]),v.pid), N=WALK.nodes[node]; if(N) w.P.obj.position.set(N.x,SW_Y,N.z); const vv=build(w,v.pid,'crowd'+(crowdNo++),G2); if(vv){ w.vis=vv; w.hold=0; w.wave=0; w.st=null; w.soc=null; w.crowd=true; w.baseS??=w.P.obj.scale.x; const e=vv.pts[vv.pts.length-1]; w.P.obj.position.copy(e); vv.i=vv.pts.length; vv.phase='stay'; vv.left=99; w.P.obj.rotation.y=Math.atan2(vv.faceW.x-e.x,vv.faceW.z-e.z); w.P.obj.scale.setScalar(1e-3); CROWD.push({w,vv,host:m,C,P:w.P,n:(v.crowdN=(v.crowdN??-1)+1),pair:at[2],home:e.clone(),y:e.y,age:0,ph:Math.random()*6}); } } } } }
  function crowdPose(dt){ for(let i=CROWD.length-1;i>=0;i--){ const c=CROWD[i], {w,vv,C}=c, P=w.P, bal=C.raise&&P.d?.cur==='氣球'?P.d.acc['氣球']?.[0]:null; if(w.vis!==vv||vv.phase!=='stay'){ if(bal) bal.visible=true; if(w.vis!==vv||vv.phase==='out'){ P.obj.scale.setScalar(w.baseS); if(w.vis!==vv){ w.crowd=false; c.fxh?.g.removeFromParent(); CROWD.splice(i,1); } } continue; }
      c.age+=dt; const u=Math.min(1,c.age/.55), H=crowdClock(c.host), on=H&&c.host.vis?.G?.crowd===C&&c.host.vis.phase==='stay'&&H.t<(H.def.seconds||40)-.3; P.obj.scale.setScalar(w.baseS*Math.max(.001,popS(u))); if(bal) bal.visible=!on;   /* 大合照：小朋友的木星氣球先收起來，才不會和擋住鏡頭的小木星搞混；拍完還他 */
      if(!on&&!c.bye){ c.bye=true; vv.left=.8+CROWD.filter(q=>q.vv.pid===vv.pid&&q.bye).length*1.3+Math.random()*.8; }   // 慢慢散會
      const t=H?.t??0, W=(a,b)=>THREE.MathUtils.smoothstep(t,a,a+.5)*(1-THREE.MathUtils.smoothstep(t,b-.5,b)), clap=on?Math.max(0,...C.claps.map(([a,b])=>W(a+c.ph*.06,b+c.ph*.08))):0, sway=on&&C.sway?W(C.sway[0],C.sway[1])*(1-clap):0, kid=P.kid?1:.35;
      P.obj.position.y=c.y+hopIn(u)+(clap*kid)*.022*Math.abs(Math.sin(t*6+c.ph));
      if(P.d){ if(P.d.body) P.d.body.rotation.z=.075*sway*Math.sin(t*5.07+(c.ph>3?.25:0)); { const up=on&&C.raise?(Array.isArray(C.raise[0])?Math.max(...C.raise.map(([a,b])=>W(a,b))):W(C.raise[0],C.raise[1])):0; if(up>.02&&P.aimHand&&!P.d.holding) for(const [k,rig] of P.d.armRigs.entries()){ const y=rig.arm.position.y, sg=Math.sign(rig.arm.position.x); P.aimHand(k,new THREE.Vector3(sg*(.20+.012*Math.sin(t*7+c.ph)),y+.16,.04),up); } }   /* 12-24 大合照：一起舉高手 */ if(clap>.02&&P.aimHand&&!P.d.holding) for(const [k,rig] of P.d.armRigs.entries()){ const y=rig.arm.position.y, sg=Math.sign(rig.arm.position.x), g=Math.abs(Math.sin(t*9+c.ph)); P.aimHand(k,new THREE.Vector3(sg*(.012+.040*g),y-.035,.145),clap); } if(C.party) partyPose(c,t,on,dt,W); } } }
  /* 12-24 元旦：居民一起轉身看煙火（sky）、轉回來看鏡頭（cam）、兩兩擁抱（hug）、頭上的表情符號（fx）。秒數寫在路線檔 crowd.party */
  function partyPose(c,t,on,dt,W){ const {w,vv,C}=c, P=w.P, Y=C.party, o3=P.obj, base=Math.atan2(vv.faceW.x-c.home.x,vv.faceW.z-c.home.z); let yaw=base, up=0, hug=0; const k=a=>a.some(([p,q])=>t>p&&t<q), to=a=>{ const s=toW(vv.g,...a); return Math.atan2(s.x-c.home.x,s.z-c.home.z); };
    if(on){ if(Y.sky&&k(Y.sky)){ yaw=to(Y.skyAt); up=Math.max(...Y.sky.map(([p,q])=>W(p+.6,q))); } if(Y.cam&&k(Y.cam)) yaw=to(Y.camAt);
      const mate=c.pair!=null&&CROWD.find(q=>q!==c&&q.C===C&&q.pair===c.pair); if(mate&&Y.hug){ hug=W(Y.hug[0]+c.pair*.18,Y.hug[1]); if(t>Y.hug[0]-.7&&t<Y.hug[1]) yaw=Math.atan2(mate.home.x-c.home.x,mate.home.z-c.home.z); const d=c.home.distanceTo(mate.home), go=Math.max(0,(d-(Y.near||.215))/2/d)*hug; o3.position.x=c.home.x+(mate.home.x-c.home.x)*go; o3.position.z=c.home.z+(mate.home.z-c.home.z)*go; o3.position.y+=.012*Math.abs(Math.sin(t*4.4+c.pair))*hug; if(hug>.02&&P.aimHand) for(const [i,rig] of P.d.armRigs.entries()){ const y=rig.arm.position.y, sg=Math.sign(rig.arm.position.x); P.aimHand(i,new THREE.Vector3(sg*.075,y+.02,.19),hug); } } }
    c.yaw??=base; const dy=Math.atan2(Math.sin(yaw-c.yaw),Math.cos(yaw-c.yaw)); c.yaw+=THREE.MathUtils.clamp(dy*(1-Math.exp(-dt*5)),-dt*2.6,dt*2.6); if(on||Math.abs(dy)>.01) o3.rotation.y=c.yaw; if(up>0&&P.d.head) P.d.head.rotation.x=-.34*up;
    if(Y.fx&&P.d.head){ c.fxh??=(()=>{ const g=new THREE.Group(); g.scale.setScalar((P.kid?.17:.15)/.23); P.d.head.add(g); return {g,f:reactions(g,c.home.x>c.host.P.obj.position.x)}; })(); const e=on&&Y.fx.find(([a,n])=>n===c.n&&t>=a&&t<a+3); c.fxh.f(e?e[2]:null,e?t-e[0]:0,e&&e[2]==='flower'?3:false); } }
  function afterWalkers(dt=.016){ const mm=mayorW(); if(mm?.vis?.G?.crowd) crowdTick(mm,dt); crowdPose(dt); afterBows(); if(!AFTER.length){ if(envelope) envelope.visible=false; return; }
    for(const {host,kid,a} of AFTER){ const H=host.P, K=kid.P, s=(x,d)=>THREE.MathUtils.smoothstep(a,x,x+d), pulse=(x,d)=>Math.sin(Math.PI*s(x,d)), V=(x,y,z)=>new THREE.Vector3(x,y,z);
      /* 靠近一步（市長 .061、小朋友 .098，沿兩人連線）；小朋友最後轉身 */
      const near=s(.18,1)-s(8.45,1.45), closer=s(3.64,.8)-s(7.38,.86);
      host.vis._base??=H.obj.position.clone(); kid.vis._base??=K.obj.position.clone();
      const dir=kid.vis._base.clone().sub(host.vis._base).setY(0).normalize();
      H.obj.position.x=host.vis._base.x+dir.x*.061*closer; H.obj.position.z=host.vis._base.z+dir.z*.061*closer;
      K.obj.position.x=kid.vis._base.x-dir.x*(.098*closer+.0*near); K.obj.position.z=kid.vis._base.z-dir.z*.098*closer;
      K.obj.rotation.y=Math.atan2(-dir.x,-dir.z)+2.6*s(8.10,.52);
      /* 拜年（salute） */
      const kk=s(1,.4)-s(2.46,.48), kn=pulse(1.45,.91)+pulse(6.44,.78);
      K.d.body.rotation.x=.24*kn;
      if(kk>0) for(const [i,rig] of K.d.armRigs.entries()){ const y=rig.arm.position.y, sign=Math.sign(rig.arm.position.x); K.aimHand(i,V(.018*sign,y-.05+.018*sign,.145),kk); }
      const hk=s(2.05,.47)-s(3.37,.48), hn=pulse(2.47,.82);
      if(H.bowBody) H.bowBody.rotation.x+=.24*hn;
      if(hk>0) for(const side of [-1,1]) H.holdHand(side,H.obj.localToWorld(V(side*.016,.231+side*.011,.095)),hk);
      if(a<3.9||a>8.27){ if(envelope) envelope.visible=false; continue; }
      /* 遞紅包 */
      const b=s(4.24,.62)-s(7.6,.53), h=s(3.91,.8)-s(5.8,.68);
      for(const rig of K.d.armRigs){ const sign=Math.sign(rig.arm.position.x); rig.arm.rotation.set(-1.52*b,0,sign*(.15-.76*b)); }
      K.obj.updateMatrixWorld(true);
      const receive=K.d.armRigs.map(r=>r.hand.getWorldPosition(V(0,0,0))).reduce((x,y)=>x.add(y)).multiplyScalar(.5);
      /* 市長拿出紅包的手（新春場景用 giftArm 往前抬；城裡市長沒有那支手臂，改用同一隻右手往胸前抬） */
      const give=s(4.58,.52)-s(5.71,.53);
      H.holdHand(-1,H.obj.localToWorld(V(-.06,.25,.16)).lerp(receive.clone().add(V(-.054,.018,0)),give/(give+h*(1-give)||1)),Math.max(h,give));
      H.obj.updateMatrixWorld(true);
      const hand=H.obj.getObjectByName('VIP palm -X').getWorldPosition(V(0,0,0)).add(V(.034,.002,.012));
      if(!envelope){ envelope=makeRedEnvelope(); }
      const par=H.obj.parent; if(envelope.parent!==par) par.add(envelope);
      envelope.position.copy(par.worldToLocal(hand.lerp(receive.add(V(-.021,.016,.011)),s(5.21,.22))));
      envelope.rotation.set(0,.55-1.1*s(5.14,.44)+H.obj.rotation.y-Math.PI/2,0);
      envelope.scale.setScalar(Math.max(.001,s(3.90,.28)-s(7.96,.3))); envelope.visible=true; } }
  function recruit(m){ const v=m.vis, st=v.st, G=v.G; if(!st||!st.face) return; const [ax,az]=st.at, [bx,bz]=st.face, l=Math.hypot(bx-ax,bz-az)||1, fx=(bx-ax)/l, fz=(bz-az)/l;
    const spot=[ax+fx*.36+fz*.1, az+fz*.36-fx*.1];
    const G2={who:'*',max:1,sec:[3,3.5],door:G.door,in:G.in||[],out:G.out||[],stay:[{at:spot,act:'handshake',face:st.at}]};
    const mp=m.P.obj.position, list=walkers.filter(w=>!w.vis&&!isVip(w)&&!w.gone&&!w.soc&&!(w.hold>0)&&w.P.obj.visible&&!w.P.kid&&role(w)!=='嬰兒車'&&can(w,'handshake')&&w.P.obj.position.distanceTo(mp)<(v.recR||4))
      .sort((a,b)=>a.P.obj.position.distanceTo(mp)-b.P.obj.position.distanceTo(mp));
    for(const w of list){ const vv=build(w,v.pid,'handshake',G2); if(vv){ w.vis=vv; w.hold=0; w.wave=0; w.st=null; vv.meet=m; v.guest=w; return; } }
    v.recT=2; }
  /* 12-16：有特殊／節慶動作的建築清單（life.js 剛開遊戲時用：讓市長和 Avery 直接出現在離畫面中央最近的特殊動作地點） */
  /* 12-17 清單：市長＋Avery 一起能做的全部動作組，各算在哪一池（測試／交接用，?dev=1 在 console 呼叫 __life().visits.catalog()） */
  function catalog(fest){ const rows=[];
    for(const [t,file] of Object.entries(FILES)){ for(const lv of Object.keys(file.lv)){ let groups; try{ groups=file.lv[lv].groups; }catch(e){ continue; }
      for(const [gn,G] of Object.entries(groups||{})){ if(!G||!Array.isArray(G.who)) continue; const m=G.who.includes('市長'), a=G.who.includes('Avery'); if(!m&&!a) continue;
        const acts=[...new Set((G.stay||[]).map(x=>(x.act||'站')+(x.treat?'+'+x.treat:'')))].join('/');
        rows.push({off:VIP_OFF.has(t+':'+gn),t,lv:+lv,gn,who:(m?'市長':'')+(m&&a?'+':'')+(a?'Avery':''),max:G.max||'',inside:!!G.inside,acts,ga:G.gardenAction||'',cp:!!G.childPickup,ao:!!G.actionOnly,no:(G.no||[]).join(','),pool:poolOf(t,gn,G,!!fest)}); } } }
    return rows; }
  /* 12-17 家長：同一類的動作（例如小狗互動有很多種，之後還會加）整組算「一個選項」，新增再多也不會讓那一類變多。路線檔的組寫 family:'dog' 即可。 */
  function groupFamilies(cands){ const fam=new Map(), out=[];
    for(const c of cands){ const f=c.G.family; if(!f){ out.push(c); continue; } const k=c.p+':family:'+f; let e=fam.get(k); if(!e){ e={p:c.p,gn:c.gn,G:c.G,pool:c.pool,d:c.d,type:c.type,key:k,members:[]}; fam.set(k,e); out.push(e); } e.members.push(c); }
    return out; }
  /* 測試用：網址 ?vipgo=組名（例如 yardLion、vipRedEnvelope、yardTea），開遊戲就讓市長和 Avery 直接去做那一組 */
  /* 12-23 家長：測試頁直接快轉到快開始 → 馬路和人行道都不走，兩人直接站在大門口（Avery 在前面），接著照平常走進去（只有測試網址 ?clean=1 會用） */
  function skipWalk(m,a){ for(const w of [m,a]){ const v=w.vis; if(!v||v.phase!=='go'||!(v.bi>0)) continue;
      const j=v.gate+1, n=v.pts[j-1], q=v.pts[j];   // gate＝大門口那一點
      if(!n||!q) continue; const d=n.distanceTo(q)||1, p=(v.gname==='schoolRelay'?w===m:w===a)?n.clone().lerp(q,Math.min(.8,.42/d)):n.clone();
      v.pts=[p.clone(),n.clone(),...v.pts.slice(j)]; v.bi=1; v.i=2; w.P.obj.position.copy(p); w.P.obj.rotation.y=Math.atan2(q.x-n.x,q.z-n.z); } }
  function findGroup(m,a,gn){ const B=curB(); for(const p of Object.keys(B)){ if(!FILES[B[p].t]) continue; if(pairGroups(p,m,a,false,true).some(([n])=>n===gn)) return p; } return null; }   /* 驗收可以看還沒開放的區塊（美術館畫八大行星） */
  let longOnce=false;   /* 剛開遊戲後的第一個特殊動作停久一點（家長 12-17） */
  function spots(m,a){ const B=curB(), rain=o.rain(), fest=!!activeFestival(), out=[];
    for(const p of Object.keys(B)){ if(!FILES[B[p].t]||!(night()<=.5||NIGHT_OK.includes(B[p].t))) continue; const h=hexOf(p); if(!h) continue;
      const pools=pairGroups(p,m,a,rain).filter(([,G])=>!G.actionOnly).map(([gn,G])=>poolOf(B[p].t,gn,G,fest));
      const best=pools.includes('festival')?'festival':pools.includes('special')?'special':null; if(best) out.push({p,pool:best,x:h.x,z:h.z}); }
    return out; }
  /* 驗收模式（review.js）：把正在做的動作停掉，馬上從頭再做 */
  const reviewStop=w=>{pierCleanup(w); if(w.vis){ clearCrossing(w); setFade(w.P,1); w.vis=null; } };
  const reviewSnap=w=>{ const v=w.vis; if(!v||v.phase!=='go'||v.i>=v.pts.length) return; v.delay=0; w.P.obj.position.copy(v.pts[v.pts.length-1]); v.i=v.pts.length; if(v.faceW) w.P.obj.rotation.y=Math.atan2(v.faceW.x-w.P.obj.position.x,v.faceW.z-w.P.obj.position.z); };   // 驗收：不用走，直接到定位
  /* 12-31 家長：驗收要從大門口慢慢走到動作的點。Avery 在前面，市長在後面一點 */
  const reviewGate=(w,back=0)=>{ const v=w.vis; if(!v||v.phase!=='go'||v.i>v.gate) return false; const g=v.pts[v.gate], b=v.pts[v.gate-1]||g, n=v.pts[v.gate+1]||g; if(!g) return false; const p=g.clone(); if(back){ const d=b.clone().sub(g).setY(0); if(d.lengthSq()>1e-4) p.add(d.normalize().multiplyScalar(back)); } v.delay=0; w.P.obj.position.copy(p); v.i=back?v.gate:Math.min(v.gate+1,v.pts.length); w.P.obj.rotation.y=Math.atan2(n.x-p.x,n.z-p.z); return true; };
  const reviewLeft=w=>{ const v=w.vis; if(!v) return true; if(v.phase!=='out') return false; if(v.revLeft) return true; const d=toW(v.g,v.G.door[0],v.G.door[1]), p=w.P.obj.position; return v.revLeft=Math.hypot(d.x-p.x,d.z-p.z)<.25; };   // 走出大門了
  return { platform, fromPlatform, goHas, crowdClear, reviewStop, reviewSnap, reviewGate, reviewLeft, roadPair, startSolo, startPair, startHome, spots, findGroup, skipWalk, strollAt(m){ return m._strollPid||null; }, resetChain(m){ m._strollPid=null; m._done=null; m._gdone=null; if(m._chain) m._chain.nB=0; }, doorNode, sendGroup, afterReset, afterWalkers, catalog, firstLong(){ longOnce=true; }, audit, trace, update, step, social, faceTick, showRoutes, refresh, sendTo, faceTest, chatTest, stats, files:FILES };
}
