/* Winston City 城市生命感（2026-11-12；人物 2026-11-18 換新）：居民走路、市長、汽車、動物走動、白天晚上、天氣、點建築的小反應。
   人物：程式拼的小人（people.js 木頭小人偶、people_vip.js 市長和 Avery），走在每一格邊緣的人行道上，路口過馬路。
   汽車：KayKit City Builder Bits（CC0）一般車；Kenney Car Kit（CC0）工作車。路＝六角形的邊線。
   家長 11-20 23:12（11-25 做）：說話時間拉長兩倍、說話窗口放大並標出是誰說的；市長的話只有市長會說，
   市長會提醒「哪種建築蓋在哪一區」「先蓋好什麼才能蓋什麼」；Avery 離市場遠一點、跟市長散步時距離拉開、話變多。 */
import { wrapClauses } from './clause.js?v=hint0102e';
import { finalXmasProps } from './vip_xmas_acts.js?v=orch0102';
import { shareVips, unshareVips } from './vip_share.js?v=m1224x';   // 12-24 歪頭、低頭：頭七成、身體三成
import { softPeople } from './people_light.js?v=xm1223';   // 12-22 人物的地面反光改米白色
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as L from './lib.js';
import { HAS } from './ambient.js?v=sl1';
import { TALK, PEOPLE_TALK } from './texts.js?v=plz1';
import { spawnDoll, HAIRS } from './people.js?v=nykid1';
import { makeMayor, makeAvery } from './people_vip.js?v=pair25';
import { festivalLines } from './festival_talk.js?v=xt1';   /* 12-09 節慶：節日期間點人說節日的話 */
import { hallChristmasActive } from './festival_hall_xmas.js?v=7train';
import { activeFestival } from './festival.js?v=1ef';
import { seenKeys } from './vip_plan.js?v=plan60';
import { createVisits } from './visit.js?v=roadYield1220';
import { WALK_ADD, orient, stepsTo } from './road-net.js?v=road1';   /* 12-22 單行道 */
import { OUT, handStep, handSpot, innerSide, handTick, turnPace, waitPace, swapping, angle } from './hand-walk.js?v=hand2';   /* 12-22 走路牽手 */
import { residentRadius, yieldDecision } from './road-yield.js?v=roadYield1220';   /* 11-27 A-0：人物進建築 */
import { TYPES, ZONES, reqList, reqState, reqText, whyNoUp } from './data.js?v=m1211';

const loader=new GLTFLoader();
let PACK=null;
const pack=()=>PACK||(PACK=import('./life_data.js').then(m=>m.M).catch(()=>({})));
async function glb(path){ const M=await pack(); if(!M[path]) return loader.loadAsync(path);
  const bin=Uint8Array.from(atob(M[path]),c=>c.charCodeAt(0)).buffer; return loader.parseAsync(bin,path.slice(0,path.lastIndexOf('/')+1)); }

/* ---------- 路：六角形的邊線 ---------- */
function buildRoads(hexes,R,riverX){
  const nodes=[], key=(x,z)=>Math.round(x*10)+','+Math.round(z*10), idx={};
  const node=(x,z)=>{ const k=key(x,z); if(idx[k]==null){ idx[k]=nodes.length; nodes.push({x,z,nb:new Set(),hex:new Set()}); } return idx[k]; };
  for(const h of hexes){
    if(h.extra) continue; // 碼頭只有人行橋，港池不接汽車路網。
    const ids=[]; for(let i=0;i<6;i++){ const a=i*Math.PI/3; ids.push(node(h.x+R*Math.cos(a),h.z-R*Math.sin(a))); }
    for(let i=0;i<6;i++){ const a=ids[i], b=ids[(i+1)%6]; nodes[a].hex.add(h.key); nodes[b].hex.add(h.key);
      if(nodes[a].x<riverX+1.2&&nodes[b].x<riverX+1.2) continue;    // 河邊那幾段不走
      nodes[a].nb.add(b); nodes[b].nb.add(a); } }
  return nodes;
}

/* ---------- 人行道（家長 2026-11-18）：每一格邊緣一圈人行道，人走在人行道中間；換到別格時在路口過馬路 ----------
   斑馬線：只畫在市政廳、學校、市場、醫院那一格前面的兩個路口，緊貼路口、顏色很淡（家長：白色不要太明顯、不要退縮太多） */
const HEXR=4.2, RS=HEXR-.15, SW_Y=.04, ROAD_Y=.028;
const ZEBRA_T=['hall','school','market','hospital'];
function buildWalks(hexes,RR,riverX){
  const nodes=[], key=(x,z)=>Math.round(x*10)+','+Math.round(z*10), J={};
  for(const h of hexes){ h.walk=[]; for(let i=0;i<6;i++){ const a=i*Math.PI/3, c=Math.cos(a), s=Math.sin(a), id=nodes.length;
      const dead=!!h.extra&&-RS*s>.2;                                   // 碼頭那一格前面是海，那幾個點沒有人行道（家長 11-20 07:40）
      const jx=h.x+RR*c, jz=h.z-RR*s, k=key(jx,jz), j=J[k]||(J[k]={x:jx,z:jz,c:[],cross:[]}); if(!dead) j.c.push(id);
      nodes.push({x:h.x+RS*c,z:h.z-RS*s,nb:[],hex:h,i,j,dead}); h.walk.push(id); } }
  const link=(a,b,cross)=>{ nodes[a].nb.push({to:b,cross}); nodes[b].nb.push({to:a,cross}); };
  for(const h of hexes) for(let i=0;i<6;i++){ const a=h.walk[i], b=h.walk[(i+1)%6]; if(nodes[a].dead||nodes[b].dead) continue; if(nodes[a].x<riverX+1.2&&nodes[b].x<riverX+1.2) continue; link(a,b,null); }
  for(const j of Object.values(J)) for(let p=0;p<j.c.length;p++) for(let q=p+1;q<j.c.length;q++){ const cr={a:j.c[p],b:j.c[q],zebra:false}; j.cross.push(cr); link(cr.a,cr.b,cr); }
  /* 碼頭那一格離城市有一段（在鐵軌外面）：手動接一條人行道過去，中間是平交道（家長 11-19 23:44） */
  for(const h of hexes) if(h.bridgeTo){ const o=hexes.find(x=>x.id===h.bridgeTo); if(!o||!o.walk) continue;
    let a=-1,b=-1,da=1e9,db=1e9;
    for(const id of h.walk){ if(nodes[id].dead) continue; const d=Math.hypot(nodes[id].x-o.x,nodes[id].z-o.z); if(d<da){ da=d; a=id; } }
    for(const id of o.walk){ const d=Math.hypot(nodes[id].x-h.x,nodes[id].z-h.z); if(d<db){ db=d; b=id; } }
    if(a>=0&&b>=0) link(a,b,{a,b,zebra:false,rail:true}); }
  /* 12-03 機場：機場把 049 南邊、西邊的人行道拿掉後，碼頭的橋就斷了。
     這裡先把「繞過機場」的備用走道算好（點都在機場外面 1 格寬的草地上）：城市（048 東南角）→ 機場西南角外 → 機場南邊外 → 橋 → 碼頭。
     這些點平常沒有連線（nb 空的）；蓋了機場才由 syncAirportStreets 接起來，拆掉機場就拆掉。 */
  let bypass=null; const pier=hexes.find(h=>h.bridgeTo), up=pier&&hexes.find(x=>x.id===pier.bridgeTo);
  if(pier&&up&&up.walk&&up.id==='HEX-049'){
    const mk=(x,z)=>{ nodes.push({x,z,nb:[],hex:pier,i:-1,j:null,dead:false,bp:true}); return nodes.length-1; };
    let city=-1, cd=1e9; const tx=up.x-5.66, tz=up.z-.93;
    nodes.forEach((n,i)=>{ if(n.bp||up.walk.includes(i)||n.dead) return; const d=Math.hypot(n.x-tx,n.z-tz); if(d<cd){ cd=d; city=i; } });
    const W1=mk(up.x-5.85,up.z+2.48), P34=mk(up.x-3.63,up.z+6.3), N0=mk(up.x,up.z+6.3), N1=mk(up.x,pier.z-4.1);
    if(city>=0&&cd<1) bypass={ draw:[[city,W1,P34,N0]], links:[
      [city,W1,{a:city,b:W1,zebra:false}], [W1,P34,null], [P34,N0,null], [N0,N1,{a:N0,b:N1,zebra:false,rail:true}], [N1,pier.walk[1],null], [N1,pier.walk[2],null] ] }; }
  return {nodes,bypass};
}
function zebraMesh(W,hexIds){ const N=W.nodes, gs=[], bar=new THREE.BoxGeometry(.1,.006,.34);
  for(const n of N) for(const e of n.nb) if(e.cross) e.cross.zebra=false;
  for(const h of new Set(hexIds)) for(const i of [4,5]){ const n=N[h.walk[i]], id=h.walk[i];
    for(const cr of n.j.cross){ if(cr.a!==id&&cr.b!==id) continue; cr.zebra=true;
      const A=N[cr.a], B=N[cr.b], len=Math.hypot(B.x-A.x,B.z-A.z), dx=(B.x-A.x)/len, dz=(B.z-A.z)/len, mx=(A.x+B.x)/2, mz=(A.z+B.z)/2;
      for(let k=-2;k<=2;k++){ const g=bar.clone(); g.applyMatrix4(new THREE.Matrix4().makeRotationY(Math.atan2(-dz,dx)).setPosition(mx+dx*k*.24,ROAD_Y,mz+dz*k*.24)); gs.push(g); } } }
  if(!gs.length) return null; const m=new THREE.Mesh(mergeGeometries(gs),L.mat('#efe9dc',{roughness:.95})); m.receiveShadow=true; return m; }

/* 走在人行道上的人：anchor 是常待的地方（離太遠就往回走）；有斑馬線的路口比較常過馬路 */
/* ---------- 有建築的區域（家長 11-20 00:05：市民和車子只在有建築物附近活動，空地那邊不要有人繞） ----------
   LIVE 是每一塊有蓋東西的格子中心；離這些中心 LIVE_R 以內的路口才會有人和車走。城市還空的時候不限制。 */
let LIVE=[], LIVE_R=6.6;
function setLive(list,r){ LIVE=list; if(r) LIVE_R=r; }
function nearLive(n){ if(!LIVE.length) return true; const r2=LIVE_R*LIVE_R;
  for(const c of LIVE){ const dx=n.x-c.x, dz=n.z-c.z; if(dx*dx+dz*dz<r2) return true; } return false; }
function liveDist(n){ if(!LIVE.length) return 0; let m=1e9;
  for(const c of LIVE){ const d=Math.hypot(n.x-c.x,n.z-c.z); if(d<m) m=d; } return m; }

class Walker{
  /* out：走路時往馬路那一側偏多少（離建築遠一點）；avoid(hex)：回傳 true 的格子盡量不要沿著走（Avery 不走市場邊，家長 11-20 23:12） */
  constructor(P,W,{speed=.22,anchor=null,rad=7,scale=.62,out=0,avoid=null}={}){ Object.assign(this,{P,W,speed,anchor,rad,scale,out,avoid}); this.ph=Math.random()*6; this.wait=0; this.wave=0; this.waveCD=4+Math.random()*8; this.place(); }
  anc(){ return typeof this.anchor==='function'?this.anchor():this.anchor; }
  place(x,z,rejoin=false){ this.rejoin=rejoin; const N=this.W.nodes, an=this.anc(), tx=x!=null?x:an&&an.x, tz=z!=null?z:an&&an.z;
    let pool=[]; for(let i=0;i<N.length;i++) if(N[i].nb.length&&nearLive(N[i])&&!(this.avoid&&this.avoid(N[i].hex))) pool.push(i);
    if(!pool.length) for(let i=0;i<N.length;i++) if(N[i].nb.length) pool.push(i);
    let best=pool[Math.floor(Math.random()*pool.length)], bd=1e9;
    if(tx!=null) for(const i of pool){ const d=Math.hypot(N[i].x-tx,N[i].z-tz)+(x!=null?0:Math.random()*4); if(d<bd){ bd=d; best=i; } }
    this.a=best; this.prev=-1; this.pick(); this.t=x!=null?0:Math.random(); }
  pick(){ const N=this.W.nodes, nb=N[this.a].nb; if(!nb.length){ this.place(); return; }   // 走到死路（例如河邊）就換一個地方，不要卡住不動
    /* 12-23：指定路線（一開遊戲牽手繞那一格一圈）→ 照順序走 */
    if(this.loop&&this.loop.length){ const e=nb.find(e=>e.to===this.loop[0]); if(e){ this.loop.shift(); this.edge=e; this.b=e.to; return; } this.loop=[]; }
    /* 家長 11-20 00:05：只在有建築的那一區走。有路通往建築區就一定走那邊（寧可回頭）；
       人已經在空地上，就往最近的建築走回去。 */
    let c; const inside=nb.filter(e=>nearLive(N[e.to]));
    if(inside.length){ const c2=inside.filter(e=>e.to!==this.prev); c=c2.length?c2:inside; }
    else { let m=nb[0], md=1e9; for(const e of nb){ const d=liveDist(N[e.to]); if(d<md){ md=d; m=e; } } c=[m]; }
    if(this.avoid){ const ok=c.filter(e=>!(!e.cross&&this.avoid(N[e.to].hex))); if(ok.length) c=ok; }   // 不沿著要避開的那一格走（過馬路可以）
    const an=this.anc(); if(an&&Math.hypot(N[this.a].x-an.x,N[this.a].z-an.z)>this.rad&&Math.random()<.85){ let m=null,md=1e9; for(const e of c){ const d=Math.hypot(N[e.to].x-an.x,N[e.to].z-an.z); if(d<md){ md=d; m=e; } } c=[m]; }
    const w=c.map(e=>!e.cross?1:e.cross.zebra?1.3:.4); let r=Math.random()*w.reduce((a,b)=>a+b,0), k=0; while(k<c.length-1&&(r-=w[k])>0) k++;
    this.edge=c[k]; this.b=c[k].to; }
  update(dt,rain,pace=this.speed,paired=false){
    if(this.park){ const p=this.park, o=this.P.obj; o.position.set(p.x,p.y,p.z); o.rotation.y=p.yaw; p.t=(p.t||0)+dt; this.P.anim(dt,{walk:false,ph:this.ph,rain,waitSway:Math.min(1,p.t/.5)}); return; }   // 出去玩：站在店家平台上輕輕搖晃等（go_wait.js）
    const N=this.W.nodes, A=N[this.a], B=N[this.b], dx=B.x-A.x, dz=B.z-A.z, len=Math.hypot(dx,dz)||1, o=this.P.obj;
    if(this.rejoin){
      const target=new THREE.Vector3(A.x,SW_Y,A.z), delta=target.sub(o.position), distance=delta.length();
      if(distance>dt*this.speed){
        o.position.addScaledVector(delta,dt*this.speed/distance);
        o.rotation.y+=Math.atan2(Math.sin(Math.atan2(delta.x,delta.z)-o.rotation.y),Math.cos(Math.atan2(delta.x,delta.z)-o.rotation.y))*(1-Math.exp(-dt*9));
        this.ph+=dt*this.speed*25/this.scale;
        this.P.anim(dt,{walk:true,ph:this.ph,rain});
        return;
      }
      this.rejoin=false;
    }
    if(this.wave>0) this.wave-=dt; else if(this.wait>0) this.wait-=dt; this.waveCD-=dt; if(this.hold>0) this.hold-=dt; if(this.faceT>0) this.faceT-=dt;
    const moving=this.wait<=0&&this.wave<=0&&!(this.hold>0)&&this.a!==this.b;   /* hold：停下來打招呼、聊天（11-27 A-0） */
    if(moving) this.t+=dt*pace/len;
    if(this.t>=1){ this.t=0; this.prev=this.a; this.a=this.b;
      if(!this.P.mayor&&!this.P.avery&&liveDist(N[this.a])>LIVE_R*2){ this.place(); return this.update(0,rain,pace,paired); }          // 離城市太遠（離開畫面外）就直接挪回有建築的那一區
      if(this.loop&&!this.loop.length) this.loopDone=true; const inLoop=!!this.loop; this.pick(); if(!inLoop&&(!this.edge||!this.edge.cross)) if(Math.random()<.18) this.wait=1+Math.random()*2.5; return this.update(0,rain,pace,paired); }
    const ux=dx/len, uz=dz/len, cross=this.edge&&this.edge.cross, side=cross||paired?0:.05, cy=cross&&this.t>.13&&this.t<.87?ROAD_Y:SW_Y;
    let px=A.x+dx*this.t-uz*side, pz=A.z+dz*this.t+ux*side;
    if(this.out&&!cross&&A.hex){ const ox=px-A.hex.x, oz=pz-A.hex.z, l=Math.hypot(ox,oz)||1; px+=ox/l*this.out; pz+=oz/l*this.out; }   // 往馬路那一側偏，離建築遠一點
    if(paired){const d=Math.hypot(px-o.position.x,pz-o.position.z),f=d?Math.min(1,dt*pace/d):0;o.position.x+=(px-o.position.x)*f;o.position.z+=(pz-o.position.z)*f;o.position.y=cy;}else o.position.set(px,cy,pz);
    let yaw=Math.atan2(ux,uz); if((this.wave>0||this.hold>0)&&this.face) yaw=Math.atan2(this.face.x-o.position.x,this.face.z-o.position.z);
    let d=yaw-o.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); o.rotation.y+=paired?THREE.MathUtils.clamp(d,-dt*.5,dt*.5):d*Math.min(1,dt*8);
    if(paired)return;
    if(moving) this.ph+=dt*pace*25/this.scale;
    if(this.cheer>0) this.cheer-=dt;
    const st=this.st?{...this.st}:{}; if(!st.face&&this.faceT>0) st.face=this.faceV; if(this.faceForce) st.face=this.faceForce;   /* 11-27 A-0：送動作、表情給 A-1／A-2 */
    this.P.anim(dt,{walk:moving,ph:this.ph,wave:this.wave>0&&!(this.cheer>0),rain,cheer:this.cheer>0,...st}); }
}

/* ---------- 走路／開車的東西 ---------- */
class Mover{
  constructor(obj,nodes,{speed=.5,side=.32,allow=null,kind='walk',p=null}={}){ Object.assign(this,{obj,nodes,speed,side,allow,kind,p});
    const all=nodes.map((n,i)=>i).filter(i=>kind==='car'?nodes[i].out.length:nodes[i].nb.size);
    let ok=all.filter(i=>this.okNode(i));                                           // 先找「有建築的區域＋自己的範圍」
    if(!ok.length) ok=all.filter(i=>!this.allow||this.allow(nodes[i]));             // 沒有就放寬成只看自己的範圍
    if(!ok.length) ok=all;                                                          // 再沒有就隨便一個（不然 this.a 會是 undefined）
    this.a=ok[Math.floor(Math.random()*ok.length)]; this.prev=-1; this.pick(); this.t=Math.random(); this.ph=Math.random()*9; this.wait=0; }
  okNode(i){ return (!this.allow||this.allow(this.nodes[i]))&&nearLive(this.nodes[i]); }
  /* 12-22 單行道：只能照排好的方向開。先留在有建築的那一區；出去了就走最近的路繞回來 */
  pickOneWay(){ const out=this.nodes[this.a]?.out||[]; if(!out.length){ this.b=this.a; return; }
    const inside=out.filter(i=>this.okNode(i)); let c=inside;
    if(!inside.length){ const d=stepsTo(this.nodes,i=>this.okNode(i)), m=Math.min(...out.map(i=>d[i])); c=out.filter(i=>d[i]===m); }
    this.b=c[Math.floor(Math.random()*c.length)]; }
  pick(){ if(this.kind==='car') return this.pickOneWay(); const me=this.nodes[this.a]; if(!me){ this.a=0; this.b=0; return; } const nb=[...me.nb]; if(!nb.length){ this.b=this.a; return; }
    let c; const inside=nb.filter(i=>this.okNode(i));                              // okNode 已經包含「在有建築的那一區」
    if(inside.length){ const c2=inside.filter(i=>i!==this.prev); c=c2.length?c2:inside; }
    else { let m=nb[0], md=1e9; for(const i of nb){ const d=liveDist(this.nodes[i]); if(d<md){ md=d; m=i; } } c=[m]; }
    this.b=c[Math.floor(Math.random()*c.length)]; }
  update(dt){ const A=this.nodes[this.a], B=this.nodes[this.b], dx=B.x-A.x, dz=B.z-A.z, len=Math.hypot(dx,dz)||1;
    /* 12-19 21:17 家長：車子遇到人會停，等人過了再走。block 回傳 true＝前面馬路上有人 → 慢慢煞車停住；沒人了再慢慢開 */
    this.ux=dx/len; this.uz=dz/len;
    if(this.block){ let stop=this.block(this,A,B,dx/len,dz/len); this.held=stop?(this.held||0)+dt:0; if(this.held>12) stop=false;   /* 保險：等超過 12 秒就慢慢開走，不會卡死 */
      const want=stop?0:1, g=this.go??1; this.go=g+(want-g)*Math.min(1,dt*(want?1.2:7)); if(this.go<.02&&!want) this.go=0; }
    if(this.wait>0){ this.wait-=dt; } else this.t+=dt*this.speed*(this.go??1)/len;
    if(this.a===this.b&&this.kind==='car'){ this.pick(); if(this.a===this.b){ this.t=0; return; } }
    if(this.t>=1){ this.t-=1; this.prev=this.a; this.a=this.b;
      if(this.kind!=='car'&&liveDist(this.nodes[this.a])>LIVE_R*2){ const ok=this.nodes.map((n,i)=>i).filter(i=>this.okNode(i)&&this.nodes[i].nb.size); if(ok.length){ this.a=ok[Math.floor(Math.random()*ok.length)]; this.prev=-1; } }   // 開太遠就挪回城市
      this.pick(); if(this.kind==='walk'&&Math.random()<.25) this.wait=1+Math.random()*2; return this.update(0); }
    const ux=dx/len, uz=dz/len, x=A.x+dx*this.t+uz*-this.side, z=A.z+dz*this.t-ux*-this.side;
    this.obj.position.set(x,0,z); const yaw=Math.atan2(ux,uz); let d=yaw-this.obj.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); this.obj.rotation.y+=d*Math.min(1,dt*8);
  }
}

/* 公園的小動物：松鼠跑一小段→停下來東張西望甩尾巴；小鳥跳兩步→低頭啄→偶爾飛起來繞一圈再落地。晚上停著不動。
   a.x0,a.z0 是一開始的位置，a.r 是活動範圍，a.y0 是站的高度（停在長椅、路燈上的小鳥不走動） */
function animSmall(a,t){ const g=a.g; if(a.night) return;
  if(a.kind==='squirrel'){ const P=7, u=((t+a.ph*3)%P)/P, seg=Math.floor((t+a.ph*3)/P);
    const ang=seg*2.4+a.ph, tx=a.x0+Math.cos(ang)*a.r, tz=a.z0+Math.sin(ang)*a.r, px=a.x0+Math.cos(ang-2.4)*a.r, pz=a.z0+Math.sin(ang-2.4)*a.r;
    if(a.plume){
      a.plume.rotation.y=Math.sin(t*(u<.35?6:3)+a.ph)*.19;
      a.plume.rotation.z=Math.sin(t*(u<.35?8:2.4)+a.ph)*.095;
    }
    if(u<.35){ const v=u/.35; g.position.x=px+(tx-px)*v; g.position.z=pz+(tz-pz)*v; g.position.y=a.y0+Math.abs(Math.sin(v*Math.PI*6))*.06; g.rotation.y=-Math.atan2(tz-pz,tx-px); g.rotation.z=0; }
    else { g.position.x=tx; g.position.z=tz; g.position.y=a.y0; g.rotation.z=Math.sin(t*9)*(u>.6&&u<.7?.15:0); g.rotation.y=-Math.atan2(tz-pz,tx-px)+Math.sin(t*1.7+a.ph)*.19; } }
  else { if(a.perch){ g.rotation.y=a.ph+Math.sin(t*.7)*.6; g.position.y=a.y0+Math.max(0,Math.sin(t*3+a.ph))*.01; return; }
    const P=12, u=((t+a.ph*5)%P)/P, seg=Math.floor((t+a.ph*5)/P), ang=seg*1.9+a.ph;
    const bx=a.x0+Math.cos(ang)*a.r*.6, bz=a.z0+Math.sin(ang)*a.r*.6;
    if(u<.75){ const hop=Math.floor(u*24), hx=Math.cos(hop*1.3+ang)*.08, hz=Math.sin(hop*1.3+ang)*.08;   // 地上跳跳、啄啄
      g.position.x=bx+hx; g.position.z=bz+hz; g.position.y=a.y0+Math.abs(Math.sin(u*24*Math.PI))*.035; g.rotation.y=-(hop*1.3+ang); g.rotation.z=(hop%3===0)?-.5:0; }
    else { const v=(u-.75)/.25, nx=a.x0+Math.cos(ang+1.9)*a.r*.6, nz=a.z0+Math.sin(ang+1.9)*a.r*.6;   // 飛起來繞一下，落到下一個地方
      g.position.x=bx+(nx-bx)*v; g.position.z=bz+(nz-bz)*v; g.position.y=a.y0+Math.sin(v*Math.PI)*1.1; g.rotation.y=-Math.atan2(nz-bz,nx-bx); g.rotation.z=0; } } }

/* ---------- 市長的話（家長 11-26 14:29）：分區的話太無聊 → 改成介紹城市發展，寓教於樂。
   城市裡蓋了什麼，市長就介紹它在真實城市裡做什麼、怎麼來的；偶爾說一句城市怎麼長大的。 */
const MAYOR_CITY={"hall": ["市政廳就像城市的大腦，市長和很多人在這裡一起做決定。", "真的城市裡，大家繳的稅會拿來蓋馬路、學校和公園。", "城市要蓋新的東西之前，會先畫好計畫，再一步一步完成。"], "mayor": ["市長是大家投票選出來的，過幾年還要再選一次。", "市長要常常到城市各地走走，聽聽大家需要什麼。"], "school": ["很久以前，很多小朋友沒有學校可以上，要在家幫忙工作。", "台灣的小朋友六歲就可以上小學，要讀六年。", "附近有學校，大家才會願意搬來住，城市就會慢慢長大。"], "library": ["圖書館的書是大家一起用的，借回家看完要記得還。", "世界上很早的圖書館，放的是刻在泥板上的字。", "圖書館的書會照號碼排好，才找得到想看的書。"], "power": ["發電廠把電送到每一家，電燈、冰箱和電視才會動。", "電可以用太陽、風、水來發，也可以燒煤和天然氣來發。", "一百多年前，很多人家裡還沒有電燈，晚上要點蠟燭。"], "water": ["自來水廠把河水或水庫的水洗乾淨，再用水管送到每一家。", "水要經過沉澱、過濾和消毒，才會變成乾淨的自來水。", "很久以前沒有自來水，大家要去井邊或河邊提水。"], "home": ["很多城市一開始，就是很多人搬到同一個地方住在一起。", "人住得越多，就需要越多商店、學校和馬路。", "城市裡的土地不夠用，所以會蓋很高的大樓，讓更多人住。"], "sewage": ["我們用過的髒水，會順著地下的水管流到污水處理廠。", "污水處理廠把髒水變乾淨，才會放回河裡和海裡。", "很久以前沒有下水道，城市很髒，大家很容易生病。"], "trash": ["垃圾車每天把垃圾收走，城市才會乾乾淨淨。", "台灣的垃圾車會放音樂，聽到音樂就要拿垃圾出來倒。", "寶特瓶、紙和鐵罐要做資源回收，可以再做成新的東西。"], "garden": ["菜園種的青菜會送到市場，再來到我們的餐桌上。", "種菜要有陽光、水和好的土，還要有耐心等它長大。", "以前城市旁邊都是農田，城市變大以後，農田就越來越少了。"], "ranch": ["乳牛每天都要擠牛奶，牛奶會送到工廠裝瓶。", "雞生的蛋、牛擠的奶，都是從牧場送到城市來的。"], "orchard": ["果樹要種好幾年才會開始結果，農夫要很有耐心。", "台灣是水果王國，有香蕉、芒果、鳳梨和好多水果。", "果園的水果採下來以後，會裝箱用卡車送到市場。"], "tea": ["台灣的茶很有名，很多外國人都喜歡喝。", "茶園常常種在山坡上，因為那裡涼涼的，常常有霧。", "採茶的時候，只摘最上面最嫩的葉子。"], "breakfast": ["台灣的早餐店有蛋餅、饅頭、三明治和豆漿。", "早餐店很早就開門，讓大家吃飽了再去上學、上班。"], "bakery": ["麵包是用麵粉、水和酵母做的，酵母會讓麵團膨起來。", "麵包師傅天還沒亮就要起床烤麵包。"], "icecream": ["很久以前沒有冰箱，冰淇淋是很難得的點心。", "冰淇淋要一邊攪拌一邊冷凍，吃起來才會軟軟綿綿的。"], "burger": ["披薩是從義大利來的，漢堡是在美國變得很有名的。", "城市裡有世界各地的食物，因為有很多不同地方的人住在一起。"], "japanese": ["壽司和拉麵都是從日本來的料理。", "台灣有很多日本料理店，因為台灣和日本離得很近。"], "nightmarket": ["夜市是台灣很特別的地方，晚上很多攤子一起賣小吃。", "很多夜市是從廟口或市場旁邊慢慢變熱鬧的。"], "market": ["很多城市一開始，就是大家來市場買賣東西慢慢變熱鬧的。", "市場一大早就很熱鬧，菜、魚和肉都很新鮮。"], "bank": ["銀行幫大家保管錢，把錢存起來還可以拿到一點利息。", "很久以前還沒有錢的時候，大家用東西交換東西。"], "gym": ["運動中心有游泳池、網球場和棒球場，大家都可以來運動。", "常常運動，身體會更健康，也會交到好朋友。", "棒球比賽的時候，全城的人都會一起來加油。"], "art": ["美術館收藏很多畫和雕塑，讓大家都可以來看。", "美術館會好好保護很老的作品，讓以後的人也看得到。"], "observatory": ["天文台要蓋在比較暗、比較高的地方，才看得清楚星星。", "城市的燈太亮，晚上就看不到星星，這叫做光害。"], "hospital": ["醫院有很多醫生和護理師，白天晚上都有人照顧病人。", "醫院要蓋在交通方便的地方，救護車才可以很快到。"], "clinic": ["小感冒可以先去家附近的診所看醫生。", "診所離家近，大家生病的時候不用跑很遠。"], "conv": ["台灣的便利商店很多，走幾步路就有一家。", "很多便利商店整天都開著，半夜也買得到東西。"], "park": ["城市裡要有公園，讓大家可以散步、運動和呼吸新鮮空氣。", "公園的大樹可以讓城市變涼快，還可以讓小鳥住。"], "firestation": ["發生火災要打一一九，消防車就會趕快來。", "消防站要分散在城市各地，才可以很快到達每個地方。", "消防員接到電話，要很快穿好衣服出發去救火。"], "policebox": ["警察會幫忙指揮交通，還會保護大家的安全。", "迷路或遇到危險，可以去找警察幫忙，電話是一一零。"], "temple": ["台灣很多老街和市場，都是從廟的旁邊開始熱鬧起來的。", "以前廟前面的廣場，是大家聚在一起聊天、看戲的地方。"], "stationery": ["文具店常常開在學校旁邊，方便小朋友買鉛筆和本子。"], "pier": ["很多城市一開始都蓋在海邊或河邊，因為坐船運東西很方便。", "漁船從碼頭出海捕魚，再把魚送到市場。", "大大的貨櫃船，會把東西從世界各地運到港口。"], "train": ["火車一次可以載很多人和很多貨，城市和城市之間就變近了。", "有了火車站，車站附近就會開很多商店，慢慢變熱鬧。", "一百多年前，台灣就已經有火車了。"]};
const MAYOR_GROW=["城市通常是從有水、有路的地方開始長大的。", "先有水、電和馬路，大家才住得舒服。", "城市變大以後，也要留一些地方給公園和大樹。", "城市裡的東西都連在一起，少了一樣，大家都會不方便。", "好的城市，小朋友、老人和每個人都住得很開心。"];
const pickA=a=>a[Math.floor(Math.random()*a.length)];
function mayorLines(B){ const built=[...new Set(Object.values(B).map(r=>r.t))].filter(t=>MAYOR_CITY[t]); if(!built.length) return MAYOR_GROW;
  return MAYOR_CITY[pickA(built)]; }
/* Avery 的話（家長 11-20 23:12：要再補充不同的選項） */
const AVERY_MORE=['我最喜歡跟市長一起出門！','你看！這是我們的城市耶！','我想要吃冰淇淋！','今天要去公園玩嗎？','我會幫忙照顧小動物喔！','晚上的星星好多好漂亮！',
  '我長大也要當市長！','走路要走人行道，過馬路要小心喔！','我們的城市每天都變大一點點！','下雨天要記得帶雨傘喔！','我數到十，你要來找我喔！','你最喜歡哪一棟建築？','噓，小鳥在唱歌！'];

export function initLife(ctx){
  const { scene, hexes, R, riverX, camera, sun, hemi, sea, fog, UI, curB, TM, tagsEl } = ctx;
  const nodes=buildRoads(hexes,R,riverX), root=new THREE.Group(); scene.add(root);
  orient(nodes,hexes,Math.sqrt(3)*HEXR);
  const movers=[], people=[]; let mayor=null, avery=null, ready=false;
  const WALK=buildWalks(hexes,R,riverX), walkers=[];
  WALK.orig=WALK.nodes.map(n=>n.nb.slice());   // 12-03：機場取消馬路時要能還原
  /* 12-03 繞過機場的人行道（碼頭 ↔ 城市）：跟橋一樣的淺色窄路；蓋了機場才顯示（syncAirportStreets 控制） */
  let bypassG=null;
  if(WALK.bypass){ bypassG=new THREE.Group(); bypassG.visible=false; root.add(bypassG); const mat=L.mat('#efe9de',{roughness:.95}), N=WALK.nodes;
    for(const ch of WALK.bypass.draw){
      const [,corner,south,bridge]=ch.map(i=>N[i]);
      const plaza=new THREE.Shape();
      [[corner.x,corner.z],[south.x,south.z],[bridge.x,bridge.z],
        [bridge.x,bridge.z-1.19],[south.x+.22,south.z-1.19],[corner.x+.65,corner.z+.20]]
        .forEach(([x,z],i)=>i?plaza.lineTo(x,-z):plaza.moveTo(x,-z));
      plaza.closePath();
      const paving=new THREE.Mesh(new THREE.ShapeGeometry(plaza),mat);
      paving.rotation.x=-Math.PI/2;
      paving.position.y=.047;
      paving.receiveShadow=true;
      bypassG.add(paving);
      for(let k=0;k<ch.length;k++){
        const A=N[ch[k]];
        const cap=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.05,14),mat);
        cap.position.set(A.x,.015,A.z); cap.receiveShadow=true; bypassG.add(cap);
        if(k){
          const B=N[ch[k-1]], len=Math.hypot(A.x-B.x,A.z-B.z);
          const segment=new THREE.Mesh(new THREE.BoxGeometry(len,.05,.72),mat);
          segment.position.set((A.x+B.x)/2,.016,(A.z+B.z)/2);
          segment.rotation.y=Math.atan2(-(A.z-B.z),A.x-B.x);
          segment.receiveShadow=true; bypassG.add(segment);
        }
      }
      const oldRoot=L.ROOT;
      L.setRoot(bypassG);
      try{
        for(const [x,z,size] of [[corner.x-.58,corner.z+.2,.62],[south.x-.50,south.z+.49,.68],[south.x+1.34,south.z+.54,.57]]){
          L.tree(x,z,size,'#6b9b66');
        }
      }finally{L.setRoot(oldRoot);}
    }
  }
  const hexOf=pid=>hexes.find(h=>h.id===String(pid).slice(0,7));
  /* 11-25 速度：城市沒變的時候，不用每一格都重新整理「蓋了哪些建築」 */
  const ver=ctx.ver||(()=>NaN); let builtVer=-1, builtSet=new Set();
  const built=t=>{ const v=ver(); if(v!==builtVer||v!==v){ builtVer=v; builtSet=new Set(Object.values(curB()).map(r=>r.t)); } return builtSet.has(t); };
  const streetEdges=nodes.flatMap((n,a)=>[...n.nb].filter(b=>b>a).map(b=>{
    const end=nodes[b];
    return {a,b,x:(n.x+end.x)/2,z:(n.z+end.z)/2};
  }));
  let streetVer;
  function syncCampusStreets(){
    const version=ver();
    if(streetVer===version) return;
    streetVer=version;
    const centers=campusC=[];
    for(const [pid,rec] of Object.entries(curB())){
      if((rec.t!=='dino'&&rec.t!=='gym'&&rec.t!=='zoo')||!rec.occ?.[0]) continue;
      const a=hexOf(pid), b=hexOf(rec.occ[0]);
      if(a&&b) centers.push([(a.x+b.x)/2,(a.z+b.z)/2]);
    }
    for(const {a,b,x,z} of streetEdges){
      if(centers.some(([cx,cz])=>Math.hypot(cx-x,cz-z)<.08)){
        nodes[a].nb.delete(b);
        nodes[b].nb.delete(a);
      }else{
        nodes[a].nb.add(b);
        nodes[b].nb.add(a);
      }
    }
    for(const mover of movers){
      if(nodes[mover.a].nb.has(mover.b)) continue;
      if(mover.t>.5) mover.a=mover.b;
      mover.prev=-1;
      mover.t=0;
      mover.pick();
    }
  }
  /* 12-03 家長：蓋了機場，機場兩格（HEX-049＋050）西、西南、南、東南、東邊和兩格中間的馬路、人行道取消，那塊地劃給機場。
     北邊兩條路（連到城市）留著。邊的編號：六角形第 i 條邊（頂點 i→i+1）；049、050 各取消 0、3、4、5。 */
  const AIR_HEX=['HEX-049','HEX-050'], AIR_CLOSED=[0,3,4,5];
  const airEdges=[];
  for(const id of AIR_HEX){ const h=hexes.find(x=>x.id===id); if(!h) continue;
    for(const i of AIR_CLOSED){ const a0=i*Math.PI/3, a1=(i+1)*Math.PI/3; airEdges.push({x:h.x+R*(Math.cos(a0)+Math.cos(a1))/2,z:h.z-R*(Math.sin(a0)+Math.sin(a1))/2}); } }
  let airVer;
  function syncAirportStreets(){
    const version=ver(); if(airVer===version) return; airVer=version;
    const has=Object.values(curB()).some(r=>r.t==='airport');
    for(const {a,b,x,z} of streetEdges){
      const shut=has&&airEdges.some(e=>Math.hypot(e.x-x,e.z-z)<.08);
      if(shut&&(nodes[a].nb.has(b)||nodes[b].nb.has(a))){ nodes[a].nb.delete(b); nodes[b].nb.delete(a); }
      else if(!shut&&!campusShut(x,z)){ nodes[a].nb.add(b); nodes[b].nb.add(a); } }
    WALK.nodes.forEach((n,i)=>{ n.nb=WALK.orig[i].slice(); });
    if(has){ for(const id of AIR_HEX){ const h=hexes.find(x=>x.id===id); if(!h||!h.walk) continue;
        for(const i of AIR_CLOSED){ const a=h.walk[i], b=h.walk[(i+1)%6]; WALK.nodes[a].nb=WALK.nodes[a].nb.filter(e=>!(e.to===b&&!e.cross)); WALK.nodes[b].nb=WALK.nodes[b].nb.filter(e=>!(e.to===a&&!e.cross)); }
        for(const a of h.walk){ const n=WALK.nodes[a]; if(n.nb.some(e=>!e.cross&&WALK.nodes[e.to].hex===h)) continue;      // 這個點在機場裡面、已經沒有走道連出去了 → 連過馬路的路也拿掉
          for(const e of n.nb) WALK.nodes[e.to].nb=WALK.nodes[e.to].nb.filter(f=>f.to!==a); n.nb=[]; } } }
    /* 12-06 家長：居民不要穿過動物園、恐龍博物館、運動中心（2 格建築）→ 兩格中間那段人行道和過馬路的路都拿掉（車子的馬路本來就拿掉了） */
    for(const [pid,rec] of Object.entries(curB())){ if(!rec.occ?.[0]||rec.t==='airport') continue; const A=hexOf(pid), Bh=hexOf(rec.occ[0]); if(!A||!Bh||!A.walk||!Bh.walk) continue;
      const side=(h,o)=>{ let bi=0, bd=1e9; for(let i=0;i<6;i++){ const a0=i*Math.PI/3, a1=(i+1)*Math.PI/3, mx=h.x+R*(Math.cos(a0)+Math.cos(a1))/2, mz=h.z-R*(Math.sin(a0)+Math.sin(a1))/2, d=Math.hypot(mx-o.x,mz-o.z); if(d<bd){ bd=d; bi=i; } } return bi; };
      const cut=new Set(); for(const [h,o] of [[A,Bh],[Bh,A]]){ const i=side(h,o); cut.add(h.walk[i]); cut.add(h.walk[(i+1)%6]);
        const a=h.walk[i], b=h.walk[(i+1)%6]; WALK.nodes[a].nb=WALK.nodes[a].nb.filter(e=>!(e.to===b&&!e.cross)); WALK.nodes[b].nb=WALK.nodes[b].nb.filter(e=>!(e.to===a&&!e.cross)); }
      const inA=new Set(A.walk), inB=new Set(Bh.walk);
      for(const a of cut){ WALK.nodes[a].nb=WALK.nodes[a].nb.filter(e=>!(e.cross&&cut.has(e.to)&&((inA.has(a)&&inB.has(e.to))||(inB.has(a)&&inA.has(e.to))))); }   // 兩格之間的斑馬線
    }
    if(has&&WALK.bypass) for(const [a,b,cr] of WALK.bypass.links){ WALK.nodes[a].nb.push({to:b,cross:cr}); WALK.nodes[b].nb.push({to:a,cross:cr}); }   // 繞過機場的人行道（碼頭 ↔ 城市）
    if(bypassG) bypassG.visible=has;
    for(const w of walkers){ if(w.vis||w.a==null) continue; const A=WALK.nodes[w.a]; if(!A.nb.length||(w.a!==w.b&&!A.nb.some(e=>e.to===w.b))) w.place(); }   // 蓋機場時剛好走在被拿掉的人行道上的人：挪到別的地方，不要穿過機場
    for(const mover of movers){ if(nodes[mover.a].nb.has(mover.b)) continue; if(mover.t>.5) mover.a=mover.b; mover.prev=-1; mover.t=0; mover.pick();
      if(!nodes[mover.a].nb.size){ const ok=nodes.map((n,i)=>i).filter(i=>nodes[i].nb.size&&mover.okNode(i)); if(ok.length){ mover.a=ok[Math.floor(Math.random()*ok.length)]; mover.t=0; mover.pick(); } } } }   // 路被拿掉時車子正好在那個路口：挪到別的路口（不然會停在機場跑道上不動）
  /* 12-22 單行道：蓋了機場或兩格的大建築、馬路有變的時候，重新排方向（家長 12-22 22:45：路面不畫箭頭） */
  let oneVer, oneKey='';
  function syncOneWay(){ const v=ver(); if(oneVer===v) return; oneVer=v;
    const k=streetEdges.map(e=>nodes[e.a].nb.has(e.b)?1:0).join(''); if(k===oneKey) return; oneKey=k;
    const net=orient(nodes,hexes,Math.sqrt(3)*HEXR); if(!net.ok) console.warn('單行道有路開不到',net);
    for(const m of movers){ if(m.kind!=='car') continue; const A=nodes[m.a]; if(A.out.includes(m.b)) continue;
      if(nodes[m.b]?.out.includes(m.a)&&m.a!==m.b){ const a=m.a; m.a=m.b; m.b=a; m.t=1-m.t; continue; }
      if(!A.out.length){ const ok=nodes.map((n,i)=>i).filter(i=>nodes[i].out.length&&m.okNode(i)), any=ok.length?ok:nodes.map((n,i)=>i).filter(i=>nodes[i].out.length); if(any.length) m.a=any[Math.floor(Math.random()*any.length)]; }
      m.t=0; m.pick(); } }
  let campusC=[]; const campusShut=(x,z)=>campusC.some(([cx,cz])=>Math.hypot(cx-x,cz-z)<.08);
  const nearType=t=>n=>[...n.hex].some(k=>k===t);
  /* 載入 */
  (async()=>{
    const [C1,C2,C3,C4,C5,KD,KG,KT,KA]=await Promise.all([
      'models/life/kay_sedan.glb','models/life/kay_hatchback.glb','models/life/kay_stationwagon.glb','models/life/kay_taxi.glb','models/life/kay_police.glb',
      'models/car3/delivery.glb','models/car3/garbage-truck.glb','models/car3/tractor.glb','models/car3/ambulance.glb'].map(p=>glb(p).catch(e=>{ console.warn(p,e); return null; })));
    // 車：一般車沿路開（靠右）；工作車有自己的範圍
    /* 12-19 21:17 家長：車子遇到人會停、等人過了再走。
       「有人擋路」＝有人站在馬路上（離馬路中線 .6 以內；12-22 人行道加寬後從 .65 開始，走人行道的人不算），而且在車頭前面 1.2 以內、左右 .85 以內。
       12-22 單行道：車道寬 1.3，車子開在正中間。 */
    const carBlock=(m,A,B,ux,uz)=>{ const c=m.obj.position, len=Math.hypot(B.x-A.x,B.z-A.z);
      for(const w of walkers){ const o=w.P&&w.P.obj; if(!o||!o.visible||o.parent!==root) continue; const p=o.position;
        const rx=p.x-c.x, rz=p.z-c.z, ahead=rx*ux+rz*uz, side=Math.abs(rx*uz-rz*ux); if(ahead<.25||ahead>1.2||side>.85) continue;
        const ax=p.x-A.x, az=p.z-A.z, along=ax*ux+az*uz, off=Math.abs(ax*uz-az*ux); if(off<.6&&along>-.9&&along<len+.9) return true; }
      /* 12-19 21:39 家長：車子和車子也不要疊在一起。
         同方向、同車道：前面那台車太近（車頭前 1.3 以內）就停下來排隊，前車走了再跟上。
         路口橫向或對向：對方的車身就擋在我車頭前面（.9 以內、左右 .45 以內）就讓它先過；兩台互相擋到時，排在清單後面的那台讓。 */
      for(const o of movers){ if(o===m||o.kind!=='car'||!o.obj.visible) continue; const q=o.obj.position, rx=q.x-c.x, rz=q.z-c.z, ahead=rx*ux+rz*uz, side=Math.abs(rx*uz-rz*ux), same=(o.ux||0)*ux+(o.uz||0)*uz;
        if(same>.7){ if(ahead>.1&&ahead<1.3&&side<.3) return true; continue; }
        if(ahead>.1&&ahead<.9&&side<.45){ const bx=-rx, bz=-rz, back=bx*(o.ux||0)+bz*(o.uz||0), bs=Math.abs(bx*(o.uz||0)-bz*(o.ux||0));
          const meToo=back>.1&&back<.9&&bs<.45; if(!meToo||movers.indexOf(m)>movers.indexOf(o)) return true; } }
      return false; };
    const car=(gl,len,opt={})=>{ if(!gl) return; const o=gl.scene.clone(true); o.traverse(m=>{ if(m.isMesh){ m.castShadow=false; if(opt.soft){ m.material=m.material.clone(); m.material.color.lerp(new THREE.Color('#ffffff'),.12); } } });
      const w=new THREE.Group(), inner=new THREE.Group(); inner.add(o); w.add(inner); const b=new THREE.Box3().setFromObject(o), s=b.getSize(new THREE.Vector3()), k=len/Math.max(s.x,s.z);
      inner.scale.setScalar(k); inner.position.set(-(b.min.x+b.max.x)/2*k,-b.min.y*k,-(b.min.z+b.max.z)/2*k); if(s.x>s.z) inner.rotation.y=opt.yaw||Math.PI/2; else inner.rotation.y=opt.yaw0||0;
      root.add(w); const m=new Mover(w,nodes,{speed:opt.speed||1.4,side:0,kind:'car',allow:opt.allow});   /* 單行道：車子開在車道正中間 */ m.need=opt.need; m.block=carBlock; movers.push(m); return m; };
    for(const [c,sp] of [[C1,1.5],[C2,1.3],[C3,1.4],[C4,1.6],]) car(c,.95,{speed:sp});
    car(C5,.95,{speed:1.5,need:'police'});   // 警車：有警察局才出現
    car(KD,1.0,{speed:1.2,soft:1,need:'market'}); car(KG,1.05,{speed:.9,soft:1,need:'trash'}); car(KT,.8,{speed:.6,soft:1,allow:nearType('farm'),need:'garden'}); // 拖拉機：有菜園才出現；垃圾車要垃圾處理中心、救護車要醫院、送貨車要市場
    car(KA,1.0,{speed:1.8,soft:1,need:'hospital'});   /* 11-25：救護車原本被寫在註解裡，一直沒出現 */
    ready=true;
  })();

  /* ---------- 人：市長、Avery、居民（家長 2026-11-18） ---------- */
  const tagOf=txt=>{ const t=document.createElement('div'); t.className='mtag'; t.textContent=txt; tagsEl.appendChild(t); return t; };
  const hexAnchor=t=>()=>{ const B=curB(), pid=Object.keys(B).find(p=>B[p].t===t), h=pid&&hexOf(pid); return h?{x:h.x,z:h.z}:null; };
  /* Avery 不沿著市場那一格走（家長 11-20 23:12：太靠近市場會卡進建築裡） */
  const marketHex=h=>{ if(!h) return false; const B=curB(); return Object.keys(B).some(p=>B[p].t==='market'&&String(p).slice(0,7)===h.id); };
  function addPerson(P,opt){ root.add(P.obj); P.obj.traverse(m=>{ if(m.isMesh) m.castShadow=false; });   /* 家長 11-25 23:10：會動的東西影子會閃 → 小人、車子都不投影子 */ softPeople(P.obj,THREE); const w=new Walker(P,WALK,opt); P.w=w; people.push(P); walkers.push(w); return w; }
  window.__wcPeople=()=>people;   /* 市長的家的貓狗用：附近有人就讓開 */
  try{ const M=makeMayor(); M.tag=tagOf('市長'); mayor=addPerson(M,{speed:.20,anchor:hexAnchor('hall'),rad:6,scale:.56}); mayor.trail=[]; }catch(e){ console.warn('mayor',e); }
  try{ const A=makeAvery(); avery=addPerson(A,{speed:.18,anchor:hexAnchor('mayor'),rad:5,scale:.45,out:.12,avoid:marketHex}); avery.mode='home'; avery.modeT=20+Math.random()*15; }catch(e){ console.warn('avery',e); }
  /* 12-05 家長：市長常常點不到 → ①點人的隱形方塊放大（市長、Avery）②頭上的「市長」名牌也可以點 */
  for(const w of [mayor,avery]) if(w&&w.P.hit) w.P.hit.scale.set(2.4,1.5,2.4);
  if(mayor&&mayor.P.tag){ const t=mayor.P.tag; t.classList.add('tapme'); t.addEventListener('pointerdown',e=>e.stopPropagation()); t.addEventListener('pointerup',e=>{ e.stopPropagation(); if(mayor.P.obj.visible&&window.__wcTapPerson) window.__wcTapPerson(talk(mayor.P)); }); }
  /* ---------- 移交 11-26：市長和 Avery 一起到戶外休息（取自 courtyard-preview-v2，接上真的城市道路） ----------
     市長的家 Lv5：沿人行道走到門口 → 走進左邊涼亭 → 一起坐白色雙人石椅 → 兩人坐定後 10 秒 → 平滑起身 → 繞噴水池一圈 → 回門口人行道，接回原本的路。
     市政廳 Lv2、3、5：坐廣場長椅 10 秒 → 在廣場走一走（Lv5 繞噴水池）→ 回人行道。不進室內。
     下面的座標都是建築自己的座標（大門朝 +z），用那棟建築的群組換算成世界座標；路線已用障礙物圖檢查過，避開柱子、花圃、水池、樹。 */
  const COURT={
    mayor:{ ok:()=>false,   /* 12-09：聖誕期間雪橇擋住路線，不去涼亭 */ seatTop:()=>.315,
      ground:(x,z)=>Math.hypot(x+2.1,z-1.6)<.62?.13:Math.abs(x)<.32&&z>-.1&&z<2.85?.1:.02,   // 院子地面 .02、涼亭地板 .13、大門前步道 .1（實測）
      seats:()=>[[-2.27,1.48],[-1.93,1.48]], yaw:0,
      /* 西邊座位走外側、東邊座位走內側，兩人並排不交叉 */
      enter:[[[-.9,3.2],[-1.9,2.62],[-2.24,2.24],[-2.27,2.04]],[[-.72,2.95],[-1.72,2.45],[-1.96,2.24],[-1.93,2.04]]],
      leave:[[[-2.27,2.04],[-2.24,2.3],[-1.9,2.62]],[[-1.93,2.04],[-1.96,2.24],[-1.72,2.45]]],
      walk:()=>{ const r=1.2, a0=Math.atan2(2.55-2,-1.8), pts=[]; for(let k=0;k<=56;k++){ const a=a0-k*(2*Math.PI+a0-Math.PI/2)/56; pts.push([r*Math.cos(a),2+r*Math.sin(a)]); } return pts; } },
    hall:{ ok:lv=>!hallChristmasActive()&&(lv===2||lv===3||lv===5), seatTop:()=>.21,
      ground:()=>.045,   // 廣場石板（實測 .03～.08）
      bench:lv=>lv===2?[-1.2,1.95,0]:lv===3?[-1.1,1.75,0]:[-1.55,2.2,.35],
      walk:lv=>{ if(lv===5){ /* 噴水池後面離柱廊台階只剩 0.2，過不去 → 只走前面的弧：從左邊繞到右前方，再往右前方出去（不走回頭路） */ const pts=[]; for(let k=0;k<=20;k++){ const a=Math.PI-k*(Math.PI*.8)/20; pts.push([1.0*Math.cos(a),1.82+.9*Math.sin(a)]); } pts.push([1.05,2.75]); return pts; }
        return [[-.6,2.6],[.6,2.6],[1.2,2.8]]; } } };
  /* 坐下時身體離座面的高度（V2 量的：座面頂 − .125） */
  const SIT_DROP=.125;
  const CS=(k,lv)=>{ const C=COURT[k]; if(C.seats) return {seats:C.seats(),yaw:C.yaw};
    const [bx,bz,r]=C.bench(lv), ux=Math.cos(r), uz=-Math.sin(r), fx=Math.sin(r), fz=Math.cos(r);
    const seats=[-.14,.14].map(o=>[bx+ux*o,bz+uz*o]);
    const ap=seats.map(([x,z])=>[x+fx*.45,z+fz*.45]);   /* 西邊座位的人先往外繞（z 大一點），兩人並排不擦撞 */
    return {seats,yaw:r,enter:[[[ap[0][0]*.55,3.35],ap[0]],[[(ap[1][0]-.2)/2,(ap[1][1]+3.25)/2],ap[1]]],leave:seats.map(([x,z])=>[[x+fx*.45,z+fz*.45]])}; };
  L.blockers.length=0; if(mayor) L.blockers.push(mayor.P.obj.position); if(avery) L.blockers.push(avery.P.obj.position);
  let VISIT=null, visitT=35+Math.random()*20, visitLast='';
  const pidOf=t=>{ const B=curB(); return Object.keys(B).find(p=>B[p].t===t); };
  /* 人行道的最短路（Dijkstra）：從 target 往外算距離，人從附近的點接上去 */
  function walkPath(from,target){ const N=WALK.nodes, n=N.length, dist=new Float64Array(n).fill(1e9), nxt=new Int32Array(n).fill(-1), done=new Uint8Array(n);
    dist[target]=0; for(;;){ let u=-1, m=1e9; for(let i=0;i<n;i++) if(!done[i]&&dist[i]<m){ m=dist[i]; u=i; } if(u<0) break; done[u]=1;
      for(const e of N[u].nb){ const v=e.to, d=m+Math.hypot(N[u].x-N[v].x,N[u].z-N[v].z); if(d<dist[v]){ dist[v]=d; nxt[v]=u; } } }
    let best=-1, bd=1e9; for(let i=0;i<n;i++){ if(dist[i]>=1e9) continue; const d=Math.hypot(N[i].x-from.x,N[i].z-from.z); if(d>2.6) continue; const c=d+dist[i]; if(c<bd){ bd=c; best=i; } }
    if(best<0) return null; const out=[]; for(let i=best;i>=0;i=nxt[i]){ out.push(new THREE.Vector3(N[i].x,SW_Y,N[i].z)); if(i===target) break; } return out; }
  /* ---------- 11-27 A-0：人物進建築（visit.js；路線檔在 visits/） ---------- */
  const VIS=createVisits({ camera, curB, lotGroup:pid=>ctx.lotGroup&&ctx.lotGroup(pid), WALK, walkPath, walkers, hexOf, SW_Y, root,
    isVip:w=>w===mayor||w===avery, night:()=>night(), rain:()=>W.kind==='rain', vipDone:w=>pairDone(w), spawnResident:()=>makeResident(null,null) });
  // 市長和 Avery 在一般站點聊天，路上保持同行。
  let soloT=30+Math.random()*30, tripT=3+Math.random()*3;
  function joinMayor(){ const ap=avery.P.obj.position, mp=mayor.P.obj.position; avery.mode='follow'; avery.modeT=1e9; avery.anchor=()=>mayor.P.obj.position; avery.rad=.3;   /* 12-16：Avery 一直跟著市長，不再回家 */
    mayor.trail=[{x:ap.x,y:ap.y,z:ap.z,r:0},{x:mp.x,y:mp.y,z:mp.z,r:0}]; }
  function pairDone(w){ if(w===avery){ if(mayor.vis) avery.mode='wait'; else joinMayor(); } else if(w===mayor&&avery.mode==='wait') joinMayor(); }
  function startTrip(pid,action,only){ if(!mayor||!avery||VISIT||mayor.vis||avery.vis) return false; if(!pid&&avery.mode!=='follow') return false;
    const g=VIS.startPair(mayor,avery,pid,action,only); if(g){ avery.mode='trip'; avery.modeT=1e9; } return g; }
  let lanternRequest=null;
  function requestLantern(pid){
    if(!mayor||!avery||!ctx.lotGroup(pid)?.userData.yard?.lanternAvailable?.())return false;
    const pair=[mayor,avery];
    if(lanternRequest||pair.some(w=>w.vis?.G.gardenAction==='lantern'))return false;
    if(startTrip(pid,'lantern'))return true;
    if(!VISIT&&!pair.some(w=>w.vis))return false;
    lanternRequest=pid;
    for(const w of pair)if(w.vis?.bedtime)w.vis.waking=true;
    return true;
  }
  function lanternRequestTick(){
    if(!lanternRequest||VISIT||mayor.vis||avery.vis)return;
    const pid=lanternRequest;
    lanternRequest=null;
    startTrip(pid,'lantern');
  }
  /* Avery 不在身邊時：市長偶爾自己去市政廳辦公、在門口跟居民握手 */
  function soloTick(dt){ return;   /* 12-17 家長：市長不再自己去辦公，改成和 Avery 一起進市政廳（visits/hall.js 的 vipOffice） */ if(night()>.5&&pidOf('mayor'))return; if(VISIT||mayor.vis||avery.mode==='follow'||avery.mode==='trip'||avery.mode==='wait') return; soloT-=dt; if(soloT>0) return; soloT=(80+Math.random()*50)*(activeFestival()?3:1); VIS.startSolo(mayor); }   /* 節慶期間市長少自己進市政廳辦公（看不到） */
  /* 12-17 家長：同一棟做滿 5 個動作，就在那棟附近牽手散步（40～60 秒），散步時居民比較常跟他們打招呼；散步完再回來做那棟的動作 */
  let stroll=null;
  function startStroll(pid){ const h=hexOf(pid); if(!h) return false; stroll={pid,t:40+Math.random()*20}; mayor.anchor=()=>({x:h.x,z:h.z}); mayor.rad=4.5; return true; }
  function strollTick(dt){ if(!stroll) return; if(mayor.vis||VISIT||night()>.5){ endStroll(); return; } if(stroll.loop) return; stroll.t-=dt; if(stroll.t<=0) endStroll(); }
  function endStroll(){ if(!stroll) return; VIS.resetChain(mayor); stroll=null; if(handWalk&&!handWalk.preview) handWalk=null; mayor.anchor=hexAnchor('hall'); mayor.rad=6; tripT=.5; }
  const waitGo=new URLSearchParams(location.search).get('dev')==='1'&&!!new URLSearchParams(location.search).get('vipgo');   // 12-23 測試網址指定了動作：還沒開始之前，平常的出門不要搶先
  function tripTick(dt){ if(waitGo&&!startState) return; if(night()>.5&&pidOf('mayor'))return; if(VISIT||mayor.vis||avery.vis||avery.mode!=='follow') return; if(stroll) return; tripT-=dt; if(tripT>0) return; { const sp=VIS.strollAt(mayor); if(sp&&startStroll(sp)) return; } tripT=.6+Math.random()*1.2; startTrip(); }   /* 家長 12-16：節慶期間走路空檔縮短，小朋友比較容易看到互動 */   /* 12-07 家長：市長和 Avery 活動多一點 */
  function startVisit(kind){ if(VISIT||!mayor||!avery||mayor.vis||avery.vis) return false; const B=curB(), list=kind?[kind]:Object.keys(COURT);
    const ok=list.filter(k=>{ const p=pidOf(k); return p&&COURT[k].ok(B[p].lv)&&ctx.lotGroup&&ctx.lotGroup(p); });
    if(!ok.length) return false; const k=ok.length>1?ok.find(x=>x!==visitLast)||ok[0]:ok[0], pid=pidOf(k), g=ctx.lotGroup(pid), lv=B[pid].lv, h=hexOf(pid);
    if(!h||!h.walk) return false; g.updateMatrixWorld(true);
    const W=(x,z,y)=>g.localToWorld(new THREE.Vector3(x,y==null?COURT[k].ground(x,z):y,z));
    const mp=mayor.P.obj.position, fronts=[h.walk[4],h.walk[5]].filter(i=>!WALK.nodes[i].dead);
    let best=null; for(const f of fronts){ const p=walkPath(mp,f); if(p&&(!best||p.length<best.p.length)) best={f,p}; }
    if(!best) return false;
    const node=WALK.nodes[best.f], west=g.worldToLocal(new THREE.Vector3(node.x,0,node.z)).x<0;
    /* 市長站在來的那一側、往院子裡一步；Avery 走過去站在人行道另一側（兩點差 .25，經過時不會撞到）。
       這樣市長一定走內側、坐東邊；起身後市長往水池走，不會穿過 Avery */
    const Fm=west?[-.2,3.25]:[.2,3.25], Fa=west?[.2,3.5]:[-.2,3.5];
    /* Avery 離得遠：從另一邊的路口走過來，直接到她那一側的位置，不會和市長在人行道上迎面相撞 */
    const ap=avery.P.obj.position, other=fronts.find(f=>f!==best.f), pa=(other!=null&&walkPath(ap,other))||walkPath(ap,best.f)||[];
    VISIT={kind:k,pid,g,lv,W,h,node:best.f,phase:'go',t:0,rest:0,F:[Fm,Fa],
      route:[[mp.clone(),...best.p,W(...Fm,SW_Y)],[ap.clone(),...pa,W(...Fa,SW_Y)]].map(pts=>({pts,i:1}))};
    /* Avery 本來就在市長旁邊：照原本的平滑跟隨走在後面，不要兩人走同一條線疊在一起 */
    const tag=ap.distanceTo(mp)<4; if(tag){ VISIT.route[1]={pts:[ap.clone()],i:1}; VISIT.aveFollow=true; mayor.trail=[{x:ap.x,y:ap.y,z:ap.z,r:0},{x:mp.x,y:mp.y,z:mp.z,r:0}]; avery.mode='follow'; avery.modeT=1e9; }
    else avery.mode='visit';
    mayor.wave=0; visitLast=k; return true; }
  function endVisit(){ const v=VISIT; VISIT=null; if(!v) return; for(const w of [mayor,avery]) w.P.sitting=false;
    const p=mayor.P.obj.position; mayor.place(p.x,p.z,true);
    avery.mode='follow'; avery.modeT=1e9; avery.anchor=()=>mayor.P.obj.position; avery.rad=.3;
    visitT=100+Math.random()*60; }
  function cancelVisit(){ if(!VISIT) return; const v=VISIT; VISIT=null; for(const w of [mayor,avery]) w.P.sitting=false; const mp=mayor.P.obj.position, ap=avery.P.obj.position; mayor.place(mp.x,mp.z,true); avery.mode='home'; avery.anchor=hexAnchor('mayor'); avery.rad=5; avery.place(ap.x,ap.z,true);   /* 從原地最近的路口接回去，不瞬間移動 */ visitT=60+Math.random()*40; }
  /* 沿著一串點走（同一段路兩人同時出發、同時到，並排不脫節） */
  const segLen=r=>{ const a=r.pts[r.i-1], b=r.pts[r.i]; return a&&b?Math.hypot(b.x-a.x,b.z-a.z):0; };
  function moveOn(w,r,step){ const o=w.P.obj, p=o.position; let left=step, moved=0;
    while(left>1e-6&&r.i<r.pts.length){ const q=r.pts[r.i], dx=q.x-p.x, dz=q.z-p.z, d=Math.hypot(dx,dz);
      if(d<=left){ p.x=q.x; p.z=q.z; p.y=q.y; left-=d; moved+=d; r.i++; }
      else { const f=left/d; p.x+=dx*f; p.z+=dz*f; p.y+=(q.y-p.y)*f; moved+=left; left=0; } }
    return moved; }
  function turnTo(o,yaw,dt){ const d=Math.atan2(Math.sin(yaw-o.rotation.y),Math.cos(yaw-o.rotation.y)); o.rotation.y+=d*(1-Math.exp(-dt*8)); }
  function stepActor(w,r,step,dt,sit=false){ const o=w.P.obj, x0=o.position.x, z0=o.position.z, moved=r?moveOn(w,r,step):0;
    if(moved>1e-5){ turnTo(o,Math.atan2(o.position.x-x0,o.position.z-z0),dt); w.ph+=moved*25/w.scale; }
    w.P.anim(dt,{walk:moved>dt*.02,ph:w.ph,wave:false,rain:W.kind==='rain',sit}); return moved; }
  const doneR=r=>!r||r.i>=r.pts.length;
  /* 兩人同步：每一段用比較長那個人的長度決定時間 */
  function pairStep(dt,speed){ const [rm,ra]=VISIT.route; const L1=Math.max(segLen(rm),segLen(ra),.001), k=dt*speed/L1;
    stepActor(mayor,rm,segLen(rm)*k+(doneR(ra)?dt*speed:0),dt); stepActor(avery,ra,segLen(ra)*k+(doneR(rm)?dt*speed:0),dt); }
  function visitTick(dt){
    if(!VISIT) return;   /* 12-17：舊的「庭院休息」（市政廳院子坐一下再繞圈散步）不再自己發生：散步已取消，坐長椅已由 visits/hall.js 的 vipBench 負責，不然會打斷區域連續互動 */
    const v=VISIT; v.t+=dt;
    if(!curB()[v.pid]||ctx.lotGroup(v.pid)!==v.g||!COURT[v.kind].ok(curB()[v.pid].lv)){ cancelVisit(); return; }   // 建築被拆、重畫或降級：回到平常
    const C=COURT[v.kind], cs=CS(v.kind,v.lv), yawW=v.g.rotation.y+cs.yaw, seatY=C.seatTop(v.lv)-SIT_DROP;
    const W=v.W, ent=C.enter||cs.enter, lea=C.leave||cs.leave;
    if(v.phase==='go'){   // 各自沿人行道走到門口；先到的人等另一個
      const [rm]=v.route; stepActor(mayor,rm,mayor.speed*dt,dt);
      if(v.aveFollow&&doneR(rm)){ v.aveFollow=false; avery.mode='visit'; v.route[1]={pts:[avery.P.obj.position.clone(),W(...v.F[1],SW_Y)],i:1}; }
      const ra=v.route[1]; let yieldA=false;
      if(!v.aveFollow&&!doneR(ra)){ const mp=mayor.P.obj.position, ap=avery.P.obj.position, q=rm.pts[rm.i];   // 走到市長後面太近：Avery 先停一下
        if(q&&Math.hypot(mp.x-ap.x,mp.z-ap.z)<.5&&(q.x-mp.x)*(mp.x-ap.x)+(q.z-mp.z)*(mp.z-ap.z)>0) yieldA=true; }
      if(!v.aveFollow) stepActor(avery,ra,yieldA?0:.27*dt,dt);   // Avery 從遠處趕過來，走快一點
      if(doneR(rm)) turnTo(mayor.P.obj,v.g.rotation.y+Math.PI,dt); if(!v.aveFollow&&doneR(ra)) turnTo(avery.P.obj,v.g.rotation.y+Math.PI,dt);
      if(!v.aveFollow&&doneR(rm)&&doneR(ra)){ /* 站在人行道上（離房子遠）的人走外側、坐西邊；站進院子一步的人走內側、坐東邊 → 兩條路不交叉 */ const zm=v.g.worldToLocal(mayor.P.obj.position.clone()).z, za=v.g.worldToLocal(avery.P.obj.position.clone()).z;
        v.seatOf=zm>=za?[0,1]:[1,0];
        v.route=[mayor,avery].map((w,i)=>{ const s=v.seatOf[i]; return {pts:[w.P.obj.position.clone(),...ent[s].map(([x,z])=>W(x,z)),W(...cs.seats[s],C.ground(...cs.seats[s]))],i:1}; });
        v.phase='enter'; }
      else if(v.t>200) cancelVisit();
      return; }
    if(v.phase==='enter'){ pairStep(dt,.24); if(doneR(v.route[0])&&doneR(v.route[1])){ v.phase='sit'; v.rest=0; mayor.P.react?.('微笑',14); avery.P.react?.('微笑',14); } return; }
    if(v.phase==='sit'||v.phase==='stand'){ const sitting=v.phase==='sit';
      for(const [i,w] of [[0,mayor],[1,avery]]){ const o=w.P.obj, s=v.seatOf[i], st=cs.seats[s], g0=W(st[0],st[1]).y, k=w.P.sitK||0;
        let kY=k; if(!sitting){ /* 12-10 家長：站起來時腳插進椅子 → 先在椅面高度往前挪（往要離開的方向），再下來 */ const sp=W(st[0],st[1]), tp=W(...lea[s][0]), dx=tp.x-sp.x, dz=tp.z-sp.z, d=Math.hypot(dx,dz)||1, m=Math.min(.16,d)*Math.min(1,(1-k)*2);
          o.position.x=sp.x+dx/d*m; o.position.z=sp.z+dz/d*m; kY=Math.min(1,k*2); }
        turnTo(o,yawW,dt); o.position.y=g0+(v.g.localToWorld(new THREE.Vector3(0,seatY,0)).y-g0)*kY; w.P.sitting=sitting; stepActor(w,null,0,dt,sitting); }
      const kM=mayor.P.sitK||0, kA=avery.P.sitK||0;
      if(sitting){ if(kM>=1&&kA>=1){ v.rest+=dt; if(v.rest>=10){ v.phase='stand'; } } }   // 兩人都坐定才開始算 10 秒
      else if(kM<=0&&kA<=0){   // 完全站起來才開始走
        v.route=[mayor,avery].map((w,i)=>{ const s=v.seatOf[i]; return {pts:[w.P.obj.position.clone(),...lea[s].map(([x,z])=>W(x,z))],i:1}; }); v.phase='leave'; }
      return; }
    if(v.phase==='leave'){ pairStep(dt,.24); if(doneR(v.route[0])&&doneR(v.route[1])){
        /* 散步：市長走前面，Avery 跟在後面（用原本平滑跟隨），走完回門口人行道，接回原本的路 */
        const loc=C.walk(v.lv), loop=loc.map(([x,z])=>W(x,z)), fr=[v.h.walk[4],v.h.walk[5]].filter(i=>!WALK.nodes[i].dead), east=fr.find(i=>v.g.worldToLocal(new THREE.Vector3(WALK.nodes[i].x,0,WALK.nodes[i].z)).x>0);
        const ex=east!=null?east:v.node, node=WALK.nodes[ex];   /* 散步都是往右前方結束，從右邊路口接回去（不走回頭路，Avery 跟在後面才不會撞到） */
        const sx=Math.sign(v.g.worldToLocal(new THREE.Vector3(node.x,0,node.z)).x)||1, lx=loc[loc.length-1][0];   /* 直接朝要接回去的路口走，不走回頭路（Avery 跟在後面，回頭會撞到） */
        v.route=[{pts:[mayor.P.obj.position.clone(),...loop,W(sx>0?Math.max(.6,lx):Math.min(-.6,lx),3.3),new THREE.Vector3(node.x,SW_Y,node.z)],i:1}];
        const ap=avery.P.obj.position, mp=mayor.P.obj.position; mayor.trail=[{x:ap.x,y:ap.y,z:ap.z,r:0},{x:mp.x,y:mp.y,z:mp.z,r:0}];
        avery.mode='follow'; avery.modeT=1e9; v.phase='walk'; }
      return; }
    if(v.phase==='walk'){ stepActor(mayor,v.route[0],.22*dt,dt); if(doneR(v.route[0])) endVisit(); }
  }
  /* 蓋好、升級：兩人原地開心慶祝（腳不離地） */
  function cheer(){ for(const w of [mayor,avery]){ if(!w||(VISIT&&VISIT.phase!=='go')) continue; w.cheer=2.6; w.wait=Math.max(w.wait||0,2.6); w.P.react?.('開心大笑',2.6); } }
  addEventListener('wc-cheer',cheer);
  /* 居民：人數跟著城市長大（2＋所有建築等級加起來，最少 3、最多 24；11-25 速度優化從 30 降到 24）；有工作的人待在自己的建築附近 */
  /* 家長 11-27：斗笠不再當一般居民配件；菜園、果園、茶園改成農夫，牧場改成牧場主人，學校 Lv2 多一位老師（GitHub 職業 v7） */
  const ROLES={trash:['清潔隊員'],policebox:['警察'],police:['警察'],firestation:['消防員'],firedept:['消防員'],clinic:['醫生','護士'],hospital:['醫生','護士'],
    breakfast:['廚師'],bakery:['廚師'],icecream:['廚師'],burger:['廚師'],japanese:['廚師'],orchard:['農夫'],tea:['農夫'],train:['列車長'],pier:['船長'],art:['畫家'],observatory:['太空人'],bank:['背包'],conv:['無'],stationery:['無'],market:['菜籃','廚師'],garden:['農夫'],ranch:['牧場主人'],zoo:['飼育員'],school:['小黃帽＋書包','老師','小黃帽＋書包'],home:['郵差','嬰兒車'],power:['建築工人'],water:['建築工人'],sewage:['建築工人'],library:['背包']};
  const KIDS=['小孩','小女孩'], ADULTS=['阿姨','叔叔','阿姨','叔叔','奶奶','爺爺'];
  function roster(){ const B=curB(), out=[]; let sum=0; if(globalThis.__review) return {n:0,roles:[]};   // 驗收模式：不要居民
    for(const [pid,r] of Object.entries(B)){ sum+=r.lv; const h=hexOf(pid); if(!h) continue; const roles=r.t==='hall'?(r.lv>=3?['公車司機']:[]):(ROLES[r.t]||[]);
      roles.forEach((role,j)=>{ if(j===0||r.lv>=2) out.push({key:pid+':'+role+':'+j,role,an:{x:h.x,z:h.z}}); }); }
    const n=Math.max(3,Math.min(24,2+sum)); return {n,roles:out.slice(0,n-1)}; }
  /* 11-25 速度：鏡頭拉很遠看全城時，居民小到看不清楚影子，先不畫居民的影子；拉近就恢復 */
  let farView=false;
  const setShadow=(P,on)=>P.obj.traverse(m=>{ if(m.isMesh) m.castShadow=on; });
  function makeResident(role,an){ let kind, acc=role||'無';
    if(role==='小黃帽＋書包') kind=pickA(KIDS);
    else if(['清潔隊員','警察','消防員','醫生','護士','郵差','公車司機','建築工人','廚師','太空人','船長','列車長','畫家','農夫','牧場主人','老師','飼育員'].includes(role)) kind=pickA(['阿姨','叔叔']);
    else if(role) kind=pickA(role==='嬰兒車'?['阿姨','叔叔']:ADULTS);
    else { kind=Math.random()<.3?pickA(KIDS):pickA(ADULTS); const B=curB(), hasSchool=Object.values(B).some(r=>r.t==='school');
      const k=Math.random(); acc=KIDS.includes(kind)?(hasSchool&&k<.35?'小黃帽＋書包':k<.5?'氣球':k<.62?'遛狗':k<.72?'領巾':'無'):(k<.12?'遛狗':k<.22?'領巾':k<.3?'背包':(kind==='奶奶'||kind==='爺爺')&&k<.45?'拐杖':'無'); }
    const hair=Math.random()<.5?'原本':pickA(HAIRS), P=spawnDoll({kind,acc,hair,glasses:kind==='奶奶'||kind==='爺爺'?true:Math.random()<.12});
    if(farView) setShadow(P,false);
    return addPerson(P,{speed:(P.kid?.2:.18)+Math.random()*.05,anchor:an,rad:an?6:9,scale:.62}); }
  let rosterT=0, spawnT=0;
  function syncPeople(dt){ rosterT-=dt; spawnT-=dt; if(rosterT>0&&spawnT>0) return; rosterT=1.5;
    const {n,roles}=roster(), keys=new Set(roles.map(r=>r.key)), res=walkers.filter(w=>w!==mayor&&w!==avery&&!w.nightCop&&!w.crowd);
    for(const w of res) if(w.key&&!keys.has(w.key)) w.gone=true;                                     // 建築拆掉了，那棟的人離開
    const live=res.filter(w=>!w.gone), civ=live.filter(w=>!w.key);
    if(live.length>n){ const ex=(civ.length?civ:live)[0]; ex.gone=true; }
    for(const w of walkers.filter(w=>w.gone)){ root.remove(w.P.obj); people.splice(people.indexOf(w.P),1); walkers.splice(walkers.indexOf(w),1); }
    if(spawnT>0) return; spawnT=.35;                                                                   // 一次只多一個人，不會卡
    const have=new Set(walkers.map(w=>w.key).filter(Boolean)), need=roles.find(r=>!have.has(r.key));
    if(need){ const w=makeResident(need.role,need.an); w.key=need.key; return; }
    if(walkers.filter(w=>!w.nightCop).length-2<n){ const B=curB(), pids=Object.keys(B), h=Math.random()<.6&&pids.length?hexOf(pickA(pids)):null; makeResident(null,h?{x:h.x,z:h.z}:null); } }
  /* 有建築的格子中心（家長 11-20 00:05） */
  let liveKey='', liveVer=-1;
  function syncLive(){ const v=ver(); if(v===liveVer) return; liveVer=v;   // 11-25：城市有變才重算
    const ids=[...new Set(Object.keys(curB()).map(p=>String(p).slice(0,7)))].sort(), k=ids.join();
    if(k===liveKey) return; liveKey=k;
    const cent=[];
    for(const id of ids){ const h=hexes.find(x=>x.id===id); if(!h) continue; cent.push({x:h.x,z:h.z});
      if(h.bridgeTo){ const o=hexes.find(x=>x.id===h.bridgeTo); if(o) cent.push({x:o.x,z:o.z}); } }   // 碼頭那一格：連它對面那一格也算「有建築」，人才走得過平交道
    setLive(cent, R*1.35);
    /* 建築有變動時，把已經跑到空地上的人直接挪回來（本來就不該在那裡，所以不怕看到瞬移） */
    for(const w of walkers) if(!w.vis&&liveDist(w.P.obj.position)>LIVE_R){
      if(w===mayor||w===avery){
        const {x,z}=w.P.obj.position;
        w.place(x,z,true);
      }else w.place();
    }
  }
  let zebraKey='', zebraM=null, zebraVer=-1;
  function syncZebra(){ const v=ver(); if(v===zebraVer) return; zebraVer=v;
    const B=curB(), ids=Object.keys(B).filter(p=>ZEBRA_T.includes(B[p].t)).map(hexOf).filter(Boolean), k=ids.map(h=>h.id).sort().join();
    if(k===zebraKey) return; zebraKey=k; if(zebraM){ root.remove(zebraM); zebraM.geometry.dispose(); } zebraM=zebraMesh(WALK,ids); if(zebraM) root.add(zebraM); }

  /* ---------- 天上：雲、鳥、星星、雨、彩虹 ---------- */
  const clouds=new THREE.Group(); scene.add(clouds);
  const cm=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,opacity:.92,flatShading:true});
  for(let i=0;i<9;i++){ const c=new THREE.Group(); for(let k=0;k<4;k++){ const s=new THREE.Mesh(new THREE.IcosahedronGeometry(1.6+Math.random()*1.4,0),cm); s.position.set(k*2.2-3,Math.random()*.8,Math.random()*1.5); s.scale.y=.6; c.add(s); }
    c.position.set(-60+Math.random()*120,22+Math.random()*6,-40+Math.random()*70); c.userData.v=.6+Math.random()*.6; clouds.add(c); }
  const birds=new THREE.Group(); scene.add(birds);
  for(let i=0;i<5;i++){ const b=new THREE.Group(); const wm=L.mat('#3b3550'); for(const s of [-1,1]){ const w=new THREE.Mesh(new THREE.BoxGeometry(.5,.04,.16),wm); w.position.x=s*.25; w.userData.s=s; b.add(w); } b.position.set(i*1.1-(i%2)*.5,0,i*.9); birds.add(b); }
  birds.visible=false; let birdT=6;
  const starG=new THREE.BufferGeometry(), sp=[]; for(let i=0;i<500;i++){ const a=Math.random()*Math.PI*2, e=.15+Math.random()*1.3, r=260; sp.push(Math.cos(a)*Math.cos(e)*r,Math.sin(e)*r,Math.sin(a)*Math.cos(e)*r); }
  starG.setAttribute('position',new THREE.Float32BufferAttribute(sp,3)); const stars=new THREE.Points(starG,new THREE.PointsMaterial({color:'#ffffff',size:1.6,sizeAttenuation:false,transparent:true,opacity:0,fog:false})); scene.add(stars);
  const rainG=new THREE.BufferGeometry(), rp=new Float32Array(1500*6); rainG.setAttribute('position',new THREE.BufferAttribute(rp,3));
  const rain=new THREE.LineSegments(rainG,new THREE.LineBasicMaterial({color:'#cfe6f5',transparent:true,opacity:.55})); rain.visible=false; rain.frustumCulled=false; scene.add(rain);
  for(let i=0;i<1500;i++){ rp[i*6]=(Math.random()-.5)*90; rp[i*6+1]=Math.random()*30; rp[i*6+2]=(Math.random()-.5)*70; }
  const rainbow=new THREE.Group(); ['#e5484d','#f08a3c','#f2c230','#5bbf6a','#5b8fe0','#4a5bc4','#9b6ad1'].forEach((c,i)=>{ const t=new THREE.Mesh(new THREE.TorusGeometry(40-i*1.1,.55,6,64,Math.PI),new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:0,fog:false,depthWrite:false})); rainbow.add(t); });
  rainbow.position.set(0,-2,-70); rainbow.visible=false; scene.add(rainbow);

  /* ---------- 天氣：大多晴天；打開時小機率陰天或小雨，雨下一兩分鐘就停，停了出彩虹 ---------- */
  const W={kind:'sun',rainLeft:0,rainbow:0};
  { const r=Math.random(); if(r<.12){ W.kind='rain'; W.rainLeft=60+Math.random()*60; } else if(r<.27){ W.kind='sun'; W.rainbow=W.rbMax=120; } }   // 家長：不要陰天，改成偶爾出彩虹
  function setWeather(k){ if(k==='rainbow'){ W.kind='sun'; W.rainLeft=0; W.rainbow=W.rbMax=120; return; } W.kind=k; W.rainLeft=k==='rain'?70:0; W.rainbow=0; }
  /* ---------- 白天晚上：照手機的時間；測試模式可以切換 ---------- */
  /* 12-26 22:16 家長：試玩版（nl=all）不管現在幾點都是白天，不然晚上看不到動作。要看真的時間加 time=real */
  const QT=new URLSearchParams(location.search), T={force:QT.get('nl')==='all'&&QT.get('time')!=='real'?0:null};
  /* 家長 11-18、11-19 23:40：下午五點到九點是傍晚（色調要像晚霞），九點以後才是晚上 → 12-18 23:26 改成九點半以後才是晚上 */
  /* 12-24 跨年倒數：天色慢慢變成夜晚，煙火才亮（只有畫面變暗，居民不會回家）（動作檔的 sky(t)）；網址 ?day=1 關掉 */
  const evSky=()=>{ const h=globalThis.__xshow?.().show; return h?.def.sky&&!/[?&]day=1/.test(location.search)?h.def.sky(h.t):0; };
  const night=()=>{ const r=night0(); return T.cap?Math.min(.5,r):r; }, dusk=()=>dusk0();   // cap：元旦卡片的動作演到一半不會被「晚上回家睡覺」打斷
  const night0=()=>{ if(T.force!=null) return T.force; const d=new Date(), h=d.getHours()+d.getMinutes()/60;
    if(h>=6.5&&h<17) return 0;
    if(h>=17&&h<20.8) return (h-17)/3.8*.22;                 // 傍晚只稍微暗一點，天空交給晚霞
    /* 12-18 23:26 家長：晚上九點半才進入晚上（市長、Avery 九點半才回家睡覺）；原本九點 */
    if(h>=20.8&&h<21.5) return .22+(h-20.8)/.7*.28;          // 八點四十八分起慢慢變暗，九點半前都還不算晚上
    if(h>=21.5&&h<21.9) return .5+(h-21.5)/.4*.5;            // 九點半過後就是晚上，再整個暗下來
    if(h>=21.9||h<5.5) return 1; return 1-(h-5.5); };
  const dusk0=()=>{ if(T.force!=null) return T.force===.5?1:0; const h=new Date().getHours()+new Date().getMinutes()/60;
    if(h<16.2||h>21.9) return 0;
    if(h<17) return (h-16.2)/.8;                             // 四點多開始染上晚霞
    if(h<20.4) return 1;                                     // 五點～八點二十：整片晚霞
    return Math.max(0,1-(h-20.4)/1.5); };                    // 慢慢褪掉，接到晚上（九點半後）
  let lampMats=[], lampN=-1, lampT=0; const refreshLamps=()=>{ if(lampN>=0&&++lampT%20) return;   /* 12-24 優化：每 20 格看一次就好 */ const n=Object.keys(L.mats).length; if(n===lampN) return; lampN=n; lampMats=Object.entries(L.mats).filter(([k])=>k.startsWith('#fff3c4')).map(([,m])=>m); };   /* 12-09：新蓋的建築才有的路燈材質也要算進來 */
  const seaDay=new THREE.Color(0x3cb6e2), seaNight=new THREE.Color(0x2c5f94), tmp=new THREE.Color();
  const moon=new THREE.Mesh(new THREE.SphereGeometry(5,24,16),new THREE.MeshBasicMaterial({color:0xfff4d6,transparent:true,opacity:0,fog:false})); moon.position.set(-70,62,-120); moon.visible=false; scene.add(moon);   // 月亮
  const halo=new THREE.Mesh(new THREE.SphereGeometry(9,24,16),new THREE.MeshBasicMaterial({color:0xfff4d6,transparent:true,opacity:0,fog:false,depthWrite:false})); halo.position.copy(moon.position); halo.visible=false; scene.add(halo);
  /* 晚霞：天頂偏玫瑰紫、靠地平線是暖橘（家長 11-19 23:40） */
  function sky(n,dk,wet){ const top=new THREE.Color('#8fd3f5').lerp(new THREE.Color('#ff9456'),dk*.95).lerp(new THREE.Color('#24336e'),n).lerp(new THREE.Color('#9aa7b4'),wet*(1-n)*.7);
    const mid=new THREE.Color('#bfe8fa').lerp(new THREE.Color('#f4788f'),dk*.92).lerp(new THREE.Color('#36437f'),n).lerp(new THREE.Color('#bcc4cc'),wet*(1-n)*.7);
    const low=new THREE.Color('#e3f6fd').lerp(new THREE.Color('#8f72c0'),dk*.85).lerp(new THREE.Color('#4a5596'),n).lerp(new THREE.Color('#cfd6dc'),wet*(1-n)*.7);
    document.body.style.background=`linear-gradient(${top.getStyle()},${mid.getStyle()} 42%,${low.getStyle()} 86%)`;   /* 遊戲鏡頭是往下看的，畫面最上面那一條就是靠近地平線的天空 → 晚霞的暖橘放上面，越往下（抬頭的天空）越粉紅、越紫（家長 11-19 23:40） */
    if(fog) fog.color.copy(dk>0?top:low); }   // 傍晚遠景的霧也染成晚霞色，不然山腳會灰灰的
  let lastSky='';

  /* ---------- 點建築的小反應 ---------- */
  let actx; function tone(f,at,dur,type='triangle',gain=.15){ if(window.__wcMuted) return; try{ actx=actx||new (window.AudioContext||window.webkitAudioContext)(); const o=actx.createOscillator(), g=actx.createGain(), t=actx.currentTime+at; o.type=type; o.frequency.value=f; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(gain,t+.02); g.gain.exponentialRampToValueAtTime(.001,t+dur); o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t+dur+.05); }catch(e){} }
  const SOUND={ hall:()=>[0,.5].forEach(a=>tone(523,a,1.2,'sine',.2)), power:()=>{ tone(220,0,.5,'sawtooth',.06); tone(440,.1,.6,'triangle',.12); }, water:()=>[880,990,1170].forEach((f,i)=>tone(f,i*.08,.25,'sine',.12)),
    sewage:()=>[300,360,420].forEach((f,i)=>tone(f,i*.12,.3,'sine',.1)), trash:()=>{ tone(180,0,.15,'square',.06); tone(160,.2,.15,'square',.06); }, home:()=>[659,784,988].forEach((f,i)=>tone(f,i*.1,.4)),
    garden:()=>[523,587,659,784].forEach((f,i)=>tone(f,i*.09,.3)), ranch:()=>{ tone(150,0,.9,'sawtooth',.07); tone(140,.05,.9,'triangle',.1); },
    library:()=>[392,494,587].forEach((f,i)=>tone(f,i*.15,.6,'sine',.12)), clinic:()=>{ tone(784,0,.5,'sine',.15); tone(659,.25,.6,'sine',.15); },
    hospital:()=>[0,.45,.9].forEach(a=>{ tone(880,a,.22,'sine',.09); tone(700,a+.22,.22,'sine',.09); }), breakfast:()=>{ for(let i=0;i<6;i++) tone(2000+Math.random()*1500,i*.05,.05,'square',.02); tone(523,.3,.4); },
    market:()=>[523,659,784,659,880].forEach((f,i)=>tone(f,i*.1,.25)), conv:()=>{ tone(880,0,.5,'sine',.16); tone(698,.3,.7,'sine',.16); }, park:()=>[2200,2600,2400,2900].forEach((f,i)=>tone(f,i*.12,.08,'sine',.07)) };
  const boosts=[]; const pops=[]; let glowUntil=0;
  function react(t,group){
    if(SOUND[t]&&!HAS(t)) SOUND[t]();   /* 12-05 家長：有真錄音的建築不放原本的小音效；每點都響 */
    if(group) boosts.push({g:group,until:clock+3});
    if(t==='ranch'&&group){ const e=new THREE.Mesh(new THREE.SphereGeometry(.12,16,12),L.mat('#fff6e2')); e.scale.y=1.3; const p=group.position; e.position.set(p.x+1,1.2,p.z-.2); scene.add(e); pops.push({o:e,t:0}); }
    if(t==='school') walkers.filter(w=>w.P.kid).forEach(w=>{ const s0=w.speed; w.speed=s0*2.2; setTimeout(()=>w.speed=s0,5000); });   // 上課鐘響，小朋友跑起來
    if(t==='home') glowUntil=clock+1.5;
  }
  const boostOf=o=>{ for(const b of boosts){ if(b.until<clock) continue; for(let p=o;p;p=p.parent) if(p===b.g) return 3.5; } return 1; };

  /* ---------- 點路上的人：說一句話 ---------- */
  const ray=new THREE.Raycaster(); let bubble=null;
  function pick(r){ const hits=r.intersectObjects(people.filter(p=>p.obj.visible).map(p=>p.hit),false);   /* 11-27：走進建築（淡掉）的人點不到 */ if(!hits.length) return false; return talk(people.find(x=>x.hit===hits[0].object)); }
  function talk(p){ if(!p) return false;
    /* 家長 11-20 23:12：市長的話只有市長會說（原本「市長的家」蓋好後，TALK.mayor 會混進一般居民的話裡） */
    const B=curB(), types=[...new Set(Object.values(B).map(x=>x.t))].filter(t=>TALK[t]&&t!=='mayor'); const role=p.d&&p.d.cur, rain=W.kind==='rain';
    let pool, who='';
    if(p.mayor){ who='市長'; pool=Math.random()<.78?mayorLines(B):MAYOR_GROW; }
    else if(p.avery){ who='Avery'; pool=[...(PEOPLE_TALK.avery||[]),...AVERY_MORE]; }
    else pool=role&&role!=='無'&&PEOPLE_TALK[role]?PEOPLE_TALK[role]:rain&&Math.random()<.5?PEOPLE_TALK.rain:[...TALK.generic,...types.flatMap(t=>TALK[t])];
    const fl=festivalLines(p.mayor?'mayor':p.avery?'avery':'resident',role); if(fl) pool=fl;   /* 12-09 節慶期間約 70% 說節日的話 */
    say(p,pickA(pool),who); tone(660,0,.15,'sine',.12); tone(880,.1,.2,'sine',.12); return p; }   /* 11-19：回傳這個人，鏡頭才能跟著他跑 */
  /* 家長 11-20 23:12：字消失太快，小朋友讀不完 → 停留時間至少兩倍（4 秒→8 秒，字多的再加長） */
  /* 家長 12-22 23:27：還是讀不完 → 「還在讀」：一直留著；「讀完了」：馬上收起來。沒按就照原本的時間自己收 */
  function say(p,text,who){ const sec=Math.max(8,String(text).length*.45), el=document.createElement('div'), zt=UI().zt; p.react?.('微笑',sec); if(bubble) bubble.el.remove();
    el.className='talk'; el.innerHTML=(who?`<b>${who}</b>`:'')+`<div class="tx">${UI().ruby(text)}</div>`+`<div class="tl"><i style="animation-duration:${sec}s"></i></div><div class="tb"><button class="more" type="button">${zt('還在讀')}</button><button class="ok" type="button">${zt('讀完了')}</button></div>`;
    wrapClauses(el.querySelector('.tx')); tagsEl.appendChild(el); const b=bubble={el,p,until:clock+sec};
    el.querySelector('.more').onclick=()=>{ b.until=Infinity; el.classList.add('keep'); };
    el.querySelector('.ok').onclick=()=>{ el.remove(); if(bubble===b) bubble=null; }; }

  /* ---------- 每一格 ---------- */
  let clock=0;
  let paused=false;
  function lineup(x,z){ paused=true; people.forEach((p,i)=>{ p.obj.position.set(x+(i-(people.length-1)/2)*.42,SW_Y,z); p.obj.rotation.y=0; p.anim(0,{walk:false,ph:0,wave:false,rain:false}); }); }
  let handWalk=null; const handTarget=new THREE.Vector3();
  function prepareHandWalk(){
    /* Follow mode is road-only; visits use their own planned routes. */   /* 12-16 取消牽手散步；12-17 家長：同一棟做滿 5 個動作後，在那棟附近牽手散步 */
    const ok=avery&&mayor&&avery.mode==='follow'&&!VISIT&&!mayor.vis&&!avery.vis&&mayor.wave<=0&&!mayor.soc&&!avery.soc&&!(mayor.cheer>0)&&!(avery.cheer>0)&&W.kind!=='rain';
    if(!ok){handWalk=null;mayor&&(mayor.out=0);return;} if(handWalk){mayor.out=OUT;return;}
    const m=mayor.P.obj,a=avery.P.obj; if(m.position.distanceTo(a.position)>1.25||mayor.edge?.cross)return;
    const y=m.rotation.y; let side=Math.sign((a.position.x-m.position.x)*Math.cos(y)-(a.position.z-m.position.z)*Math.sin(y))||1;
    if(!mayor.P.canHoldHand(side)||!avery.P.canHoldHand(-side))side=-side;
    if(!mayor.P.canHoldHand(side)||!avery.P.canHoldHand(-side))return;
    handWalk={side,joined:false,d:1,lastM:null};
  }
  /* 12-22 家長：走路牽手（站位、轉彎、等 Avery、伸手放手都在 hand-walk.js） */
  const HOLD={w:0};
  const  walkHexes=[...new Set(WALK.nodes.map(n=>n.hex))].filter(Boolean);
  const walkDir=()=>{const a=WALK.nodes[mayor.a],b=WALK.nodes[mayor.b],l=Math.hypot(b.x-a.x,b.z-a.z)||1;return {x:(b.x-a.x)/l,z:(b.z-a.z)/l};};
  function handWalkPace(){if(!handWalk)return 0;const u=walkDir();return avery.speed*turnPace(angle(Math.atan2(u.x,u.z)-mayor.P.obj.rotation.y))*waitPace(handWalk.d,swapping(mayor.P.obj.position,mayor.P.obj.rotation.y,handWalk.side,avery.P.obj.position));}
  function stepHandWalk(dt,raining){
    const h=handWalk,m=mayor.P.obj,a=avery.P.obj,y=m.rotation.y,u=walkDir();
    const s=mayor.edge?.cross?0:innerSide(m.position,u.x,u.z,walkHexes);   // Avery 走靠建築那一側；過馬路時照原來那一側
    if(s&&mayor.P.canHoldHand(s)&&avery.P.canHoldHand(-s)) h.side=s;
    const n=handStep(m.position,y,h.side,a.position),dx=n.x-a.position.x,dz=n.z-a.position.z,d=Math.hypot(dx,dz),step=Math.min(d,dt*avery.speed);
    if(d>1e-6){a.position.x+=dx/d*step;a.position.z+=dz/d*step;} a.position.y=m.position.y;
    const q=handSpot(m.position,y,h.side); h.d=Math.hypot(q.x-a.position.x,q.z-a.position.z); h.joined=h.d<(h.joined?.1:.03);
    const face=h.joined||step<dt*.02?y:Math.atan2(dx,dz); a.rotation.y+=angle(face-a.rotation.y)*Math.min(1,dt*8);
    const L=h.lastM||{x:m.position.x,z:m.position.z,y}, go=Math.hypot(m.position.x-L.x,m.position.z-L.z)+Math.abs(angle(y-L.y))*.08; h.lastM={x:m.position.x,z:m.position.z,y};
    mayor.ph=(mayor.ph||0)+go*25/avery.scale; avery.ph+=step*25/avery.scale; h.moving=go>dt*.025;
    mayor.P.anim(dt,{walk:h.moving,ph:mayor.ph,rain:raining,stride:.8}); avery.P.anim(dt,{walk:step>dt*.025,ph:avery.ph,rain:raining});
  }
  /* 兩人的動作都更新完之後才擺手 */
  function holdHands(dt,raining){
    if(!mayor||!avery) return; const M=mayor.P,A=avery.P,mv=mayor.vis,av=avery.vis,rp=VIS.roadPair?.();
    const walking=!VISIT&&M.obj.visible&&A.obj.visible&&!raining&&!mayor.soc&&!avery.soc&&!(mayor.cheer>0)&&!(avery.cheer>0)&&(!mv||mv.phase==='go'||mv.phase==='out')&&(!av||av.phase==='go'||av.phase==='out');
    if(!walking){HOLD.w=0;handTick(HOLD,M,A,0,{near:false});return;}
    let near=false,side=HOLD.side;
    if(rp){side=rp.side;near=rp.d<(HOLD.w>0?.1:.03);} else if(handWalk&&!mv&&!av){side=handWalk.side;near=handWalk.joined;}
    if(!(mayor.wave<=0)||HOLD.w>0&&side!==HOLD.side||!M.canHoldHand(side)||!A.canHoldHand(-side)) near=false;
    handTick(HOLD,M,A,dt,{near,side,ph:mayor.ph||0,moving:rp?!!rp.moving:!!handWalk?.moving,target:handTarget});
  }
  function finishFollow(at){handWalk=null;avery.mode='home';avery.anchor=hexAnchor('mayor');avery.rad=5;avery.modeT=25+Math.random()*20;avery.place(at.x,at.z,true);}
  /* 測試頁用（?handwalk=1）：在市長的家前面的人行道上，Avery 從後面走上來牽手，一直走 */
  function previewHandWalk(){
    if(!mayor||!avery||mayor.vis||avery.vis)return null;
    W.kind='sun'; W.rainLeft=0;   // 下雨撐傘不牽手，測試頁固定晴天
    syncLive(); mayor.anchor=hexAnchor('mayor'); mayor.rad=4.5; mayor.place();
    const A=WALK.nodes[mayor.a], edge=A.nb.find(e=>!e.cross&&nearLive(WALK.nodes[e.to]))||mayor.edge; mayor.edge=edge; mayor.b=edge.to; mayor.t=.05; mayor.wait=0; mayor.rejoin=false;
    const u=walkDir(), m=mayor.P.obj, a=avery.P.obj; mayor.update(0,false); m.rotation.y=Math.atan2(u.x,u.z);
    startState=2; tripT=Infinity; avery.mode='follow'; avery.modeT=1e9; handWalk=null;
    a.position.set(m.position.x-u.x*.75,m.position.y,m.position.z-u.z*.75); a.rotation.y=m.rotation.y; return mayor.P;
  }
  /* 12-06 家長：晚上市長、Avery、居民都回家（慢慢縮小消失，一個一個走），只有警察留在外面巡邏，晚上再多 3 位巡邏警察；天亮大家再出來 */
  const isCop=w=>w.nightCop||(w.key&&w.key.includes(':警察:'));
  let nightCops=[], nightSpawnT=0;
  /* 12-06 家長：晚上巡邏的警察拿手電筒（手上一支黑色手電筒，前面照出一道黃色光束，地上一圈亮光） */
  const torchBeamM=new THREE.MeshBasicMaterial({color:'#ffd24a',transparent:true,opacity:.32,depthWrite:false,side:THREE.DoubleSide});
  const torchSpotM=new THREE.MeshBasicMaterial({color:'#ffd862',transparent:true,opacity:.45,depthWrite:false});
  const torchBodyM=new THREE.MeshStandardMaterial({color:'#2a2d36',roughness:.5,metalness:.3}), torchLensM=new THREE.MeshBasicMaterial({color:'#fff6cf'});
  function makeTorch(P){ const hold=P.d&&P.d.hold; if(!hold) return null; const g=new THREE.Group(); g.name='torch';
    const t=new THREE.Group(); t.rotation.x=.55; g.add(t);   // 手電筒往前下方照
    const body=new THREE.Mesh(new THREE.CylinderGeometry(.024,.02,.15,10),torchBodyM); body.rotation.x=Math.PI/2; body.position.z=.04; t.add(body);
    const head=new THREE.Mesh(new THREE.CylinderGeometry(.036,.025,.045,12),torchBodyM); head.rotation.x=Math.PI/2; head.position.z=.13; t.add(head);
    const lens=new THREE.Mesh(new THREE.CircleGeometry(.032,12),torchLensM); lens.position.z=.153; t.add(lens);
    const beam=new THREE.Mesh(new THREE.ConeGeometry(.11,.5,16,1,true),torchBeamM); beam.rotation.x=-Math.PI/2; beam.position.z=.153+.25; t.add(beam);
    hold.add(g); g.position.set(0,-.02,.045);
    const spot=new THREE.Mesh(new THREE.CircleGeometry(.12,20),torchSpotM); spot.rotation.x=-Math.PI/2; spot.scale.y=1.4; spot.position.set(0,.012,.5); P.obj.add(spot);   // 地上的光圈（跟著人，在前面）
    [body,head,lens,beam,spot].forEach(m=>{ m.castShadow=false; m.receiveShadow=false; });
    return {g,spot}; }
  function torchOn(w,on){ if(on&&!w.torch) w.torch=makeTorch(w.P); if(w.torch){ w.torch.g.visible=on; w.torch.spot.visible=on; } }
  function nightTick(dt){ const dark=night()>.5;
    for(const w of walkers){ if(w===mayor||w===avery)continue; if(isCop(w)){ torchOn(w,dark); continue; } const o=w.P.obj; if(w.baseS==null) w.baseS=o.scale.x; const base=w.baseS;
      if(w.homeH==null){ w.homeH=dark?0:1; w.homeDelay=Math.random()*6; if(dark){ o.scale.setScalar(base*.001); o.visible=false; continue; } }   // 晚上才出生的居民直接待在家裡
      if(dark){ if(w.homeDelay>0){ w.homeDelay-=dt; continue; } if(w.homeH>0){ w.homeH=Math.max(0,w.homeH-dt*.8); o.scale.setScalar(base*Math.max(w.homeH,.001)); } if(w.homeH<=0) o.visible=false; }
      else if(w.homeH<1){ if(w.homeH<=0&&!(w.vis&&w.vis.phase==='inside')){ if(w!==mayor&&w!==avery) w.place&&w.place(); o.visible=true; } w.homeH=Math.min(1,w.homeH+dt*.8); o.scale.setScalar(base*Math.max(w.homeH,.001)); if(w.homeH>=1) w.homeDelay=Math.random()*6; } }
    if(dark){ nightSpawnT-=dt; if(nightCops.length<3&&nightSpawnT<=0&&ready){ nightSpawnT=2.5; const w=makeResident('警察',null); w.nightCop=true; w.key='night:警察:'+nightCops.length; nightCops.push(w); } }
    else if(nightCops.length){ for(const w of nightCops) w.gone=true; for(const w of nightCops){ root.remove(w.P.obj); const i=people.indexOf(w.P); if(i>=0) people.splice(i,1); const j=walkers.indexOf(w); if(j>=0) walkers.splice(j,1); } nightCops=[]; } }
  let bedtimeRetry=0, bedMs=0, awakeT=0;
  function vipBedtime(dt){
    /* 12-22 家長：晚上（九點半以後）才打開遊戲，或把遊戲放在背景、晚上再打開 → 市長和 Avery 應該已經在家睡覺，不是才在路上走回家。
       awakeT＝這次打開以後過了幾秒；中間停了 60 秒以上（切到別的 App、螢幕關掉）也算重新打開 */
    const nowMs=Date.now(); if(!bedMs||nowMs-bedMs>60000) awakeT=0; bedMs=nowMs; if(mayor&&avery&&ready) awakeT+=dt;
    if(night()>.5&&awakeT<20&&!VISIT&&!lanternRequest){ const home=pidOf('mayor'); if(home) for(const w of [mayor,avery]) if(w&&!w.vis?.asleep&&VIS.startHome(w,home,true)){ w.soc=null; w.wave=0; w.hold=0; if(w===avery)w.mode='trip'; } }
    bedtimeRetry-=dt;
    if(night()<=.5||bedtimeRetry>0||VISIT||lanternRequest)return;
    bedtimeRetry=1;
    const home=pidOf('mayor');
    if(!home)return;
    for(const w of [mayor,avery]){
      if(!w||w.vis||!VIS.startHome(w,home))continue;
      if(w===avery)w.mode='trip';
    }
  }
  /* ---------- 12-16 家長：剛開遊戲，市長和 Avery 直接出現在「離畫面中央最近、有特殊（節慶時間為節慶）動作」的地方，不從市政廳走出來 ---------- */
  let startState=0, startTry=0, startFail=0, startPid=null, startWait=0;
  /* 12-23 20:59 家長：一開遊戲，市長和 Avery 要同時出現在同一個地方（還沒選好地點以前兩個人都先不出現），
     出現時已經並肩，牽手繞那一格散步一圈，走回來才開始做動作。要改短：LOOP_SIDES 改小（一圈是六個邊，3＝半圈再走回來的對面）。 */
  const LOOP_SIDES=6;
  let pairHidden=false;
  function hidePair(){ if(!mayor||!avery) return;
    const wait=!VISIT&&(startState===0||(night()>.5&&awakeT<20&&pidOf('mayor')));
    if(wait){ for(const w of [mayor,avery]) if(!w.vis){ w.P.obj.visible=false; pairHidden=true; } }
    else if(pairHidden){ pairHidden=false; for(const w of [mayor,avery]) if(!w.vis) w.P.obj.visible=true; } }
  function placePair(pid,nd){ const h=pid&&hexOf(pid), N=WALK.nodes; if(!h||!h.walk) return false;
    let k=-1, bd=1e9; h.walk.forEach((id,i)=>{ if(N[id].dead||!N[id].nb.length) return; const d=nd?Math.hypot(N[id].x-nd.x,N[id].z-nd.z):Math.abs(i-4); if(d<bd){ bd=d; k=i; } }); if(k<0) return false;
    const ring=dir=>{ const out=[]; let a=h.walk[k]; for(let n=1;n<=LOOP_SIDES;n++){ const b=h.walk[((k+dir*n)%6+6)%6]; if(!N[a].nb.some(e=>e.to===b)) return null; out.push(b); a=b; } return out; };
    const dir=Math.random()<.5?1:-1, loop=ring(dir)||ring(-dir);
    stroll={pid,t:40+Math.random()*20,loop:!!loop}; mayor.anchor=()=>({x:h.x,z:h.z}); mayor.rad=4.5; mayor.rejoin=avery.rejoin=false; mayor.wait=mayor.wave=mayor.hold=0;
    mayor.a=h.walk[k]; mayor.prev=-1; mayor.loop=loop; mayor.loopDone=false; mayor.pick(); mayor.t=0; mayor.out=OUT; mayor.update(0,false);
    const u=walkDir(), m=mayor.P.obj, a=avery.P.obj, y=m.rotation.y=Math.atan2(u.x,u.z); let side=innerSide(m.position,u.x,u.z,walkHexes)||1;
    if(!mayor.P.canHoldHand(side)||!avery.P.canHoldHand(-side)) side=-side;
    const q=handSpot(m.position,y,side); a.position.set(q.x,m.position.y,q.z); a.rotation.y=y; joinMayor(); handWalk={side,joined:true,d:0,lastM:null}; return true; }
  function startPlace(dt){ if(startState===3) return startFirstTrip(dt); if(startState||!mayor||!avery||!ready) return;
    startTry-=dt; if(startTry>0) return; startTry=1;
    if((night()>.5&&pidOf('mayor'))||VISIT||mayor.vis||avery.vis||lanternRequest){ startState=2; return; }
    if(!Object.keys(curB()).length){ if(++startFail>15) startState=2; return; }
    const only=new URLSearchParams(location.search).get('vipgo');   // 測試：?vipgo=yardLion 直接去做那一組
    if(only){ const pid=VIS.findGroup(mayor,avery,only); if(!pid){ if(++startFail>600) startState=2; return; }   // 12-23：載入慢也等，不改做別的
     
      const h=hexOf(pid), nd=VIS.doorNode(pid)||(h.walk&&WALK.nodes[h.walk[4]]); mayor.place(nd?nd.x:h.x,nd?nd.z:h.z); avery.place(nd?nd.x:h.x,nd?nd.z:h.z); joinMayor();
      if(startTrip(pid,null,only)){ startState=1; if(new URLSearchParams(location.search).get('clean')==='1') VIS.skipWalk(mayor,avery); return; } if(++startFail>600) startState=2; return; }
    const sp=VIS.spots(mayor,avery);
    if(!sp.length){ if(++startFail<4) return;   /* 剛開始只有一兩棟、還沒有特殊動作：不要讓他們太晚出現，就在市長的家（或市政廳）旁邊 */
      const pid=pidOf('mayor')||pidOf('hall'); if(placePair(pid)){ tripT=1e9; startState=3; startPid=pid; startWait=0; } else if(startFail>15) startState=2; return; }
  // 從選定的建築門口直接前往活動。
    /* 12-17 家長：節慶時間一開場就放在市長的家或市政廳附近 */
    /* 12-22 家長：不要優先在市長的家 → 有節慶動作的廣場、市政廳、市長的家機會一樣（先抽建築，不是抽動作，才不會動作多的市長家比較容易抽到） */
    if(activeFestival()){ const fs=sp.filter(q=>q.pool==='festival'); if(fs.length) sp.splice(0,sp.length,...fs); }
    const ps=[...new Set(sp.map(q=>q.p))], pick={p:ps[Math.floor(Math.random()*ps.length)]}, h=hexOf(pick.p), nd=VIS.doorNode(pick.p)||(h.walk&&WALK.nodes[h.walk[4]]), x=nd?nd.x:h.x, z=nd?nd.z:h.z;
    if(!placePair(pick.p,nd)){ mayor.place(x,z); avery.place(x,z); joinMayor(); } tripT=1e9; startState=3; startPid=pick.p; startWait=0; return; }
  function startFirstTrip(dt){ startWait+=dt;
    if(mayor.vis||VISIT){ mayor.loop=null; stroll=null; startState=1; tripT=1.5; return; }   // 走到一半被叫去做別的（放天燈、晚上回家）
    if(startWait<2.5) return;
    if(stroll?.loop&&!mayor.loopDone&&startWait<240) return;   // 還沒繞完一圈
    if(mayor.loop){ mayor.loop=null; startWait=2.5; } if(stroll){ stroll=null; mayor.anchor=hexAnchor('hall'); mayor.rad=6; }
    VIS.firstLong(); if(startTrip(startPid)||startTrip()){ startState=1; tripT=1.5; } else if(startWait>40){ startState=2; tripT=1; } }
  /* ---------- 測試統計：網址加 ?dev=1，左下角顯示市長各種狀態佔幾 %（在 iPad 上看真實比例） ---------- */
  const STATS={on:new URLSearchParams(location.search).get('dev')==='1',sec:{},tot:0,box:null,acc:0};
  function vipStats(dt){ if(!STATS.on||!mayor||dt>1) return;
    let k; const v=mayor.vis;
    if(night()>.5&&pidOf('mayor')) k='夜晚';
    else if(v){ if(v.phase==='go'||v.phase==='out') k='走路（去目的地）'; else if(v.gname==='mayorOffice') k='辦公（看不到）'; else if(v.G&&v.G.inside||v.phase==='inside') k='在建築裡（看不到）';
      else k={special:'特殊動作',festival:'節慶動作',general:'一般動作'}[v.pool||'general']; }
    else if(VISIT) k='庭院休息'; else k=stroll?'牽手散步（做完一輪）':'走路（閒晃，應該要少）';
    STATS.sec[k]=(STATS.sec[k]||0)+dt; STATS.tot+=dt; STATS.acc+=dt;
    if(STATS.acc<1) return; STATS.acc=0;
    if(!STATS.box){ const d=document.createElement('div'); d.style.cssText='position:fixed;left:6px;bottom:70px;z-index:99;background:rgba(0,0,0,.6);color:#fff;font:11px/1.35 monospace;padding:5px 7px;border-radius:6px;pointer-events:none;white-space:pre'; document.body.appendChild(d); STATS.box=d; }
    const rows=Object.entries(STATS.sec).sort((a,b)=>b[1]-a[1]).map(([a,b])=>(100*b/STATS.tot).toFixed(0).padStart(3)+'% '+a);
    STATS.box.textContent='市長 '+(STATS.tot/60).toFixed(1)+' 分鐘（'+(activeFestival()?'節慶':'一般')+'）\n'+rows.join('\n')+'\n'+(()=>{ const L=(globalThis.__vipLog||[]).slice(-20); if(!L.length) return '最近 20 個：還沒有'; const sp=L.filter(x=>x.pool!=='general').length;
      return '最近 '+L.length+' 個：特殊／節慶 '+Math.round(100*sp/L.length)+'%、院子直接接 '+L.filter(x=>x.hop).length+' 次\n'+L.slice(-5).map(x=>x.key.split(':')[1]).join('→'); })(); }
  // Road segments only: never move people during authored activities or inside a building.
  function roadActor(w){const v=w.vis;return !v||v.phase==='go'&&v.i<=v.bi||v.phase==='out'&&v.i>=v.pts.length-1;}
  function roadDirection(w){const p=w.P.obj.position,v=w.vis,q=v?.pts[v.i]||WALK.nodes[w.b];
    if(w===avery&&!v&&w.mode==='follow')return {x:Math.sin(w.P.obj.rotation.y),z:Math.cos(w.P.obj.rotation.y)};
    const dx=q?q.x-p.x:0,dz=q?q.z-p.z:0,d=Math.hypot(dx,dz);return d>.025?{x:dx/d,z:dz/d}:{x:Math.sin(w.P.obj.rotation.y),z:Math.cos(w.P.obj.rotation.y)};}
  function yieldResident(w,vips,dt,rain){
    const p=w.P.obj.position,v=w.vis;
    if(!w.P.obj.visible||w.gone||!roadActor(w)||w.rejoin){w._roadYield=null;return false;}
    const A=WALK.nodes[w.a],B=WALK.nodes[w.b],cross=w.edge?.cross;
    // A visit path may start far from the old Walker segment: choose nearest road node instead.
    let node=A;if(v){let best=1e9;for(const n of WALK.nodes){const d=(n.x-p.x)**2+(n.z-p.z)**2;if(d<best){best=d;node=n;}}}
    const hex=node?.hex,inward=!cross&&hex?{x:hex.x-p.x,z:hex.z-p.z}:null;
    const r=yieldDecision(p,roadDirection(w),inward,residentRadius(w.P),vips,dt,w._roadYield);
    if(!r){w._roadYield=null;return false;}
    const dx=r.point.x-p.x,dz=r.point.z-p.z;p.x=r.point.x;p.z=r.point.z;
    if(r.moved>1e-5){const yaw=Math.atan2(dx,dz),a=yaw-w.P.obj.rotation.y;w.P.obj.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*Math.min(1,dt*8);w.ph+=r.moved*25/w.scale;}
    w.P.anim(dt,{walk:r.moved>dt*.025,ph:w.ph,rain});
    w._roadYield=r.done?null:r.state;return true;
  }
  function update(dt,t,v3,W2,H2){
    clock=t;
    for(const p of people) if(p.tag){ v3.setFromMatrixPosition(p.obj.matrixWorld); v3.y+=p.h*1.25; v3.project(camera); p.tag.style.display=v3.z<1&&p.obj.visible?'block':'none'; p.tag.style.left=((v3.x+1)/2*W2)+'px'; p.tag.style.top=((1-v3.y)/2*H2)+'px'; }
    if(paused) return;
    unshareVips();   // 先還原，最後再分（vip_share.js）
    { const tg=ctx.target&&ctx.target(), far=!!tg&&camera.position.distanceTo(tg)>60;   // 看全城時居民影子先不畫
      if(far!==farView){ farView=far; } }
    // 車和人：工作車沒有對應建築時不出現
    syncLive(); syncCampusStreets(); syncAirportStreets(); syncOneWay(); syncZebra(); syncPeople(dt); const raining=W.kind==='rain';
    VIS.update(dt); VIS.social(dt,raining,farView); VIS.faceTick(dt); VIS.refresh(ver());
    lanternRequestTick(); vipBedtime(dt); prepareHandWalk();
    VIS.afterReset();
    const roadVIPs=[mayor,avery].filter(w=>w&&w.P.obj.visible&&roadActor(w)&&!VISIT).map(w=>({p:w.P.obj.position,dir:roadDirection(w),r:w===mayor?.145:.12}));
    for(const w of walkers){ if(w!==mayor&&w!==avery&&yieldResident(w,roadVIPs,dt,raining))continue; if(w.vis) w.park=null; else if(w.park&&!w.park.g.parent){ w.park=null; if(w===mayor) avery.park=null; joinMayor(); }   /* 建築搬走、改建了就不等 */ if(w.vis){ VIS.step(w,dt,raining); continue; } if(w===avery&&(w.mode==='follow'||w.mode==='visit')) continue; if(w===avery&&w.mode==='wait'){ w.P.anim(dt,{walk:false,ph:w.ph,wave:false,rain:raining}); continue; } if(w===mayor&&VISIT) continue; if(w===mayor&&handWalk) w.update(dt,raining,handWalkPace(),true); else if(w===mayor&&avery&&avery.mode==='follow') w.update(dt,raining,avery.speed); else w.update(dt,raining); }
    if(evPid) evClear();
    VIS.afterWalkers(dt);   /* 12-17 春節：市長發紅包給小朋友（手、紅包在人物動作之後才擺） */
    globalThis.__wcAfterWalkers?.(dt);   /* 12-17 元宵吃湯圓：手和碗要在人物動作更新之後才擺 */
    if(mayor&&avery){ visitTick(dt); if(!paused){ startPlace(dt); vipStats(dt); strollTick(dt); tripTick(dt); soloTick(dt); } hidePair(); }
    if(mayor){ const mp=mayor.P.obj.position, tr=mayor.trail, last=tr[tr.length-1]; if(!mayor.vis&&(!last||Math.hypot(mp.x-last.x,mp.z-last.z)>.02)){ tr.push({x:mp.x,y:mp.y,z:mp.z,r:mayor.P.obj.rotation.y}); if(tr.length>160) tr.shift(); }
      for(const w of walkers){ if(w===mayor||w===avery||w._roadYield||w.waveCD>0||w.wave>0||w.vis||w.soc) continue; const p=w.P.obj.position; if((!handWalk||stroll)&&!VISIT&&!mayor.vis&&Math.hypot(p.x-mp.x,p.z-mp.z)<(stroll?1.5:.9)&&(!stroll||Math.random()<.6)){ w.wave=1.6; w.waveCD=stroll?10+Math.random()*8:25+Math.random()*20; w.face=mp.clone(); w.faceV='laugh'; w.faceT=1.6; if(stroll){ mayor.faceV='laugh'; mayor.faceT=1.6; avery.faceV='laugh'; avery.faceT=1.6; } else if(mayor.wave<=0){ mayor.wave=1.2; mayor.face=p.clone(); } }   /* 散步時：範圍大一點、冷卻短一點，市長和 Avery 笑著回應（手牽著不揮手） */ } }   // 市長經過，居民揮手、市長也揮手
    if(avery&&mayor){ avery.modeT-=dt; const ap=avery.P.obj.position, mp=mayor.P.obj.position;                         // Avery：平常在市長的家附近；有時候走去找市長，跟在旁邊一起走
      if(avery.mode==='home'&&avery.modeT<0){ avery.mode='seek'; avery.anchor=()=>mayor.P.obj.position; avery.rad=.3; avery.modeT=40; }
      else if(avery.mode==='seek'&&!mayor.vis&&(Math.hypot(ap.x-mp.x,ap.z-mp.z)<1.0||avery.modeT<0)){ avery.mode='follow'; avery.modeT=1e9; }
      else if(avery.mode==='follow'&&handWalk){ stepHandWalk(dt,raining); if(avery.modeT<0) finishFollow(ap); }
      else if(avery.mode==='follow'){ /* 家長 11-20 23:12：跟市長散步時距離再拉開（.42→.8），而且走在馬路那一側，不貼著建築 */
        // Interpolate the trail by distance, then approach it continuously.
        const tr=mayor.trail; let remaining=.8, k=tr.length-1, q=tr[k];
        while(k>0){const u=tr[k],v=tr[k-1],len=Math.hypot(u.x-v.x,u.z-v.z); if(len>=remaining&&len>0){const f=remaining/len;q={x:u.x+(v.x-u.x)*f,y:u.y+(v.y-u.y)*f,z:u.z+(v.z-u.z)*f};break;} remaining-=len;q=v;k--;}
        let moved=0;
        if(q){const dx=q.x-ap.x,dz=q.z-ap.z,dist=Math.hypot(dx,dz); const step=Math.min(dist,dt*avery.speed*1.15);   /* 12-18 23:33 家長：Avery 不要為了追市長走超快（破圖）；市長改用 Avery 的步速一起走 */
          if(dist>.008){ap.x+=dx/dist*step;ap.z+=dz/dist*step;moved=step;const o=avery.P.obj,yaw=Math.atan2(dx,dz),delta=yaw-o.rotation.y;o.rotation.y+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*9));} ap.y+=(q.y-ap.y)*(1-Math.exp(-dt*10));}
        const moving=moved>dt*.025; if(moving) avery.ph+=moved*25/avery.scale; if(avery.cheer>0) avery.cheer-=dt; avery.P.anim(dt,{walk:moving,ph:avery.ph,wave:!moving&&mayor.wave>0&&!(avery.cheer>0),rain:raining,cheer:!moving&&avery.cheer>0});
        if(avery.modeT<0) finishFollow(ap); } }
    holdHands(dt,raining);   /* 12-22 走路牽手 */
    if(ready) for(const m of movers){ if(m.need){ const on=built(m.need); /* 測試模式也一樣：要有那棟建築才出現 */ m.obj.visible=on; if(!on) continue; } m.update(dt); }
    nightTick(dt);
    // 動物
    const nt=night()>.5; for(const a of L.animals) a.night=nt;
    /* 12-06 家長：下雨時動物進建築（小動物慢慢縮小消失＝躲進窩裡、牛舍；動物園的動物走進休息棚），雨停再出來 */
    globalThis.__wcRain=W.kind==='rain';
    for(const a of L.animals){ if(a.wetBase==null){ a.wetBase=a.g.scale.x; a.wetH=1; } const h=Math.max(0,Math.min(1,a.wetH+(W.kind==='rain'?-dt*.6:dt*.6))); if(h!==a.wetH){ a.wetH=h; a.g.scale.setScalar(a.wetBase*Math.max(h,.001)); a.g.visible=h>0; } }
    for(const a of L.animals){ const g=a.g, k=t*.5+a.ph;
      if(a.kind==='chicken'){ g.position.x=a.x0+Math.sin(k*1.3)*a.r; g.position.z=a.z0+Math.cos(k*.9)*a.r*.7; g.rotation.y=k*.8; g.rotation.z=Math.max(0,Math.sin(k*5))*.35; }
      else if(a.kind==='pig'||a.kind==='cow'){ }   // 家長：牛和豬不要動，維持原本
      else if(a.kind==='pig_old'){ const r=a.r*(.6+.3*Math.sin(k*.3)); g.position.x=a.x0+Math.cos(k*.35)*r; g.position.z=a.z0+Math.sin(k*.35)*r; g.rotation.y=-k*.35+Math.PI; }
      else if(a.kind==='cow_old'){ g.rotation.x=Math.max(0,Math.sin(k*.6))*.08; g.position.x=a.x0+Math.cos(k*.12)*a.r*.5+(a.ph?a.r*.4:-a.r*.3); g.position.z=a.z0+Math.sin(k*.12)*a.r*.3; g.rotation.y=-k*.12+(a.ph?2:0); }
      else if(a.kind==='squirrel'||a.kind==='bird'){ animSmall(a,t); }   // 公園的松鼠、小鳥（家長 11-13 10:21：要會動）
      else if(a.kind==='egret'){ g.position.x=a.x0+Math.sin(k*.4)*a.r; g.rotation.y=Math.cos(k*.4)>0?.2:Math.PI-.2; } }
    // 雲、鳥
    clouds.visible=!evSky();   // 看煙火時鏡頭往上看，雲的底面會擋住
    for(const c of clouds.children){ c.position.x+=dt*c.userData.v; if(c.position.x>70) c.position.x=-70; }
    birdT-=dt; if(birdT<0&&!birds.visible){ birds.visible=true; birds.position.set(-70,14,-20+Math.random()*30); birds.userData.v=6; } if(birds.visible){ birds.position.x+=dt*birds.userData.v; birds.children.forEach(b=>b.children.forEach(w=>w.rotation.z=w.userData.s*Math.sin(t*9)*.6)); if(birds.position.x>70){ birds.visible=false; birdT=20+Math.random()*30; } }
    // 天氣
    if(W.kind==='rain'){ W.rainLeft-=dt; if(W.rainLeft<=0){ W.kind='sun'; W.rainbow=W.rbMax=10; } }
    rain.visible=W.kind==='rain'; if(rain.visible){ const c=ctx.target(); rain.position.set(c.x,0,c.z); for(let i=0;i<1500;i++){ rp[i*6+1]-=dt*22; if(rp[i*6+1]<0) rp[i*6+1]+=30; rp[i*6+4]=rp[i*6+1]+.7; rp[i*6+3]=rp[i*6]+.12; rp[i*6+5]=rp[i*6+2]; } rainG.attributes.position.needsUpdate=true; }
    if(W.rainbow>0){ W.rainbow-=dt; } const rbA=W.rainbow>0&&night()<.3?Math.min(1,W.rainbow/2,((W.rbMax||10)-W.rainbow)/1.5)*.6:0;   // 家長 11-18：晚上不要彩虹
    rainbow.children.forEach(m=>m.material.opacity=rbA); rainbow.visible=rbA>0;   /* 11-25：這行原本被接在註解後面沒有執行，彩虹一直沒出現 */
    // 白天晚上
    const evk=evSky(), n=night()+(Math.max(night(),.78)-night())*evk, dk=dusk()*(1-evk), wet=W.kind==='rain'?1:W.kind==='cloud'?.6:0;
    window.__wcNight=n; window.__wcDusk=dk; window.__wcRain=W.kind==='rain';   // 12-08：讓廣場雕塑之類的東西知道現在多暗（0 白天～1 晚上）
    // 家長 11-18：晚上不要太暗，改成月光（偏藍白的主光留 45%、天空光留 72%），天上有月亮
    const dayDim=(1-(1-n)*.2)*(1-(W.rainbow>0?.12:0));   /* 12-09 家長：白天太亮、建築細節看不到 → 白天整體降 20%，彩虹時再降 12% */
    sun.intensity=2.6*dayDim*(1-n*.55)*(1-wet*.45)*(1+n*.35);   /* 12-09：晚上月光亮 35%（只改數字，不加燈） */ sun.color.set('#fff1d6').lerp(new THREE.Color('#ff8f52'),dk*.85).lerp(new THREE.Color('#b8c8ff'),n); hemi.intensity=1.5*dayDim*(1-n*.28)*(1-wet*.2)*(1+dk*(1-n)*.22)*(1+n*.35);   /* 12-09：傍晚整體環境光亮 22%，補傍晚只開 2 盞真燈的不足（改環境光不花效能） */
    hemi.color.set(0xdff4ff).lerp(new THREE.Color('#ffcfa6'),dk*.55).lerp(new THREE.Color('#9aa8e0'),n);   // 傍晚連環境光也染暖
    moon.visible=halo.visible=n>.4; moon.material.opacity=Math.min(1,(n-.4)*2.5); halo.material.opacity=moon.material.opacity*.25;   /* 11-25：月亮這行原本也被接在註解後面 */
    sea.material.color.copy(seaDay).lerp(tmp.set('#e08a6a'),dk*.38*(1-n)).lerp(seaNight,n).lerp(tmp.set('#5f8fa6'),wet*.4*(1-n));   // 海面映晚霞
    stars.material.opacity=Math.max(0,n-.3)*1.2*(1-wet); stars.visible=stars.material.opacity>0; cm.color.set('#ffffff').lerp(tmp.set('#9aa3ad'),wet*.8).lerp(tmp.set('#4a5070'),n*.8); clouds.scale.setScalar(1);
    refreshLamps(); for(const m of lampMats) m.emissiveIntensity=Math.max(n*1.4+.35*n,dk*.7,W.kind==='rain'?.6:0);   /* 12-09：路燈白天不亮，傍晚、晚上、下雨才亮 */ L.NIGHT.k=n; L.NIGHT.dusk=dk;
    L.glassMat.emissiveIntensity=clock<glowUntil?1.3:.15+n*1.1; L.glassMat.emissive.set(n>.3||clock<glowUntil?0xffc66a:0x1d4a5c);   // 晚上窗戶亮燈
    const key=[n.toFixed(2),dk.toFixed(2),wet].join(); if(key!==lastSky){ lastSky=key; sky(n,dk,wet); }
    for(let i=pops.length-1;i>=0;i--){ const p=pops[i]; p.t+=dt; p.o.position.y+=dt*.8; p.o.material.transparent=true; if(p.t>1.5){ scene.remove(p.o); pops.splice(i,1); } }
    // 說話泡泡
    if(bubble){ if(clock>bubble.until){ bubble.el.remove(); bubble=null; } else { v3.setFromMatrixPosition(bubble.p.obj.matrixWorld); v3.y+=bubble.p.h*1.35; v3.project(camera);
      /* 家長 11-27 12:48：跟隨模式時對話框跑到上面、跟標題重疊，而且一直晃 → 夾在畫面裡（不蓋到上面的城市名牌），位置慢慢跟過去、取整數像素 */
      const el=bubble.el, bw=el.offsetWidth, bh=el.offsetHeight, low=q=>{ const r=document.querySelector(q)?.getBoundingClientRect(); return r&&r.height?r:null; }, pan=low('#vipNow'), lv=low('#leaveB'), snd=low('#sndBtn');
      const tx=Math.min(Math.max((v3.x+1)/2*W2,bw/2+8),W2-bw/2-8), hud=Math.max(70,low('.city')?.bottom||0,lv?.bottom||0,pan&&tx-bw/2<pan.right+8?pan.bottom:0,snd&&tx+bw/2>snd.left-8?snd.bottom:0)+12, ty=Math.min(Math.max((1-v3.y)/2*H2,hud+bh),H2-24);
      if(bubble.sx==null){ bubble.sx=tx; bubble.sy=ty; } else { const k=Math.min(1,dt*6); bubble.sx+=(tx-bubble.sx)*k; bubble.sy+=(ty-bubble.sy)*k; }
      el.style.left=Math.round(bubble.sx)+'px'; el.style.top=Math.round(bubble.sy)+'px'; } }
    shareVips();
    finalXmasProps();
  }
  /* ---------- 12-07 家長：小朋友找不到市長（進建築、回家後看不見，以為是 bug）→ 右上角可以查市長和 Avery 現在在哪裡、在做什麼 ---------- */
  const DO={hall:'辦公',mayor:'休息',mall:'逛街',aquarium:'看魚',dino:'看恐龍',library:'看書',bookstore:'看書',school:'參觀',boba:'喝珍珠奶茶',donut:'吃甜甜圈',hotpot:'吃火鍋',
    icecream:'吃冰淇淋',breakfast:'吃早餐',bakery:'買麵包',japanese:'吃日本料理',burger:'吃漢堡',conv:'買東西',market:'買菜',nightmarket:'逛夜市',music:'聽音樂會',
    park:'逛公園',plaza:'看行星雕塑',zoo:'看動物',art:'看畫',temple:'拜拜',observatory:'看星星',gym:'運動',pier:'看船',airport:'看飛機',train:'等火車',garden:'看菜園',
    ranch:'看牛和雞',orchard:'摘水果',tea:'看茶園'};
  const ACT={sit:'坐著休息',icecream:'吃冰淇淋',handshake:'跟居民握手',crouch:'蹲下來看',dance:'跳舞'};
  const bname=pid=>{ const r=curB()[pid]; return r?(r.name||TYPES[r.t]?.name||''):''; };
  const nearName=w=>{ const p=w.P.obj.position, B=curB(); let best=null, bd=1e9; for(const pid in B){ const h=hexOf(pid); if(!h) continue; const d=Math.hypot(h.x-p.x,h.z-p.z); if(d<bd){ bd=d; best=pid; } } return best; };
  const homePid=()=>{ const B=curB(); return Object.keys(B).find(p=>B[p].t==='mayor')||Object.keys(B).find(p=>B[p].t==='hall'); };
  const NOW_ACT={go_fish:'釣魚',go_sail:'搭船',go_seal:'餵海獅',xSchoolAwards:'冠軍頒獎',xSchoolRelay:'大隊接力',xFoodJapanese:'吃鯛魚燒',xFoodJapaneseSit:'吃三色丸子',xPickPumpkin:'拔南瓜',xPickTomato:'採番茄',xPickEggplant:'採茄子',xGarden:'逛菜園',xOrchard:'逛果園',xOrchard_orange:'搖橘子樹',xOrchard_apple:'採蘋果',xOrchard_pear:'勾梨子',xOrchardBarn:'收進農舍',xOrchardJuice:'榨果汁',xPickPumpkin2:'採南瓜',xPickCarrot:'拔紅蘿蔔',xPickCarrot2:'拔紅蘿蔔',xPickTea:'採茶',xLemon:'採檸檬',xFoodBreakfast:'吃湯包',xFoodBurger:'吃漢堡',xFoodPizza:'吃披薩',xFoodBoba:'喝珍珠奶茶',xFoodHotpot:'吃火鍋',xShopBook:'買東西',xShopStat:'買東西',xShopLib:'看書',xShopMarket:'買菜',xShopMall:'逛街',xShopShoe:'買鞋',xShopClothing:'買衣服',xFoodIce:'吃冰淇淋',xFoodDonut:DO.donut||'吃點心',xFoodIceSit:'吃冰淇淋',xFoodDonutSit:DO.donut||'吃點心',xSnowman:'堆雪人',xSnowball:'丟雪球',xSanta:'扮聖誕老公公',xTree:'裝飾聖誕樹',xCarol:'報佳音',xCount:'倒數放煙火',xFlag:'升市旗',xPhoto:'拍新年大合照',splash:'撥水玩',dribble:'踢足球',blocks:'堆積木',bunny:'玩兔子布偶',trike:'騎三輪車',sit:'坐長椅',look:'看一看',stand:'休息',chat:'聊天',stationChat:'聊天',pray:'拜拜',crouch:'蹲下來看',icecream:'吃冰淇淋',dance:'跳舞',handshake:'握手',pat:'跟小狗玩',gingerbread:'吃薑餅人',tea:'下午茶',nyGive:'發紅包',nyGet:'收紅包',feedBird:'餵鳥',hula:'跳草裙舞',batSwing:'揮棒',pretendPitch:'練習投球',bubbles:'吹泡泡',bubbleDuo:'一起玩泡泡',benchSnack:'看書吃點心',wish:'噴泉許願',flower:'收花',hop:'跳格子',smileEach:'微笑',nodEach:'點頭',swayEach:'左右搖擺',clapShort:'拍手',takeHand:'牽手',jupiter:'木星旅行',paintPlaza:'畫市民廣場',singMayor:'唱歌',singAvery:'唱歌',paintPlanets:'畫八大行星',picnic:'草地野餐',readBook:'看書'};
  // Display the actual selected activity, not individual dog choreography steps.
  function plannedMayorActivity(v,w=mayor){
    if(v.G.pierAct)return NOW_ACT[v.gname];
    if(v.bedtime)return '在家睡覺';
    if(v.G.family==='dog'||v.gname==='dogPlay')return '跟小狗玩';
    if(v.G.inside||v.phase==='inside')return v.kind==='hall'?'辦公':v.kind==='mayor'?'進屋休息':'參觀';
    if(v.G.script==='scope')return '看望遠鏡';
    if(v.G.kidGift||v.gname==='vipRedEnvelope')return '發紅包';
    if(v.G.mail)return '收賀卡';
    const garden=v.G.gardenAction;
    if(garden==='tea')return v.st?.treat==='gingerbread'?'吃薑餅人':activeFestival()==='lantern'?'吃湯圓':'下午茶';
    if(garden)return ({swing:'盪鞦韆',pet:'摸麋鹿',xdeer:'餵麋鹿',lion:'看舞獅',lantern:'放天燈'})[garden]||null;
    if(v.st?.support&&NOW_ACT[v.st.support]) return NOW_ACT[v.st.support];   // 12-25 輔助的人也在一起做，兩人顯示同一個動作
    const a=v.st?.treat||(v.phase==='go'?v.st?.act||v.act:v.act); if(w===avery&&(a==='flower'||a==='look')) return a==='flower'?'送花':'在旁邊看';
    return NOW_ACT[a]||null;
  }
  function walkingToActivity(v,w){
    const act=plannedMayorActivity(v,w);
    if(!act||act==='在旁邊看')return '走路';
    const dest=({'在家睡覺':'睡覺','進屋休息':'休息','下午茶':'喝下午茶','草地野餐':'野餐'})[act]||act;
    return '走去'+dest;
  }
  /* 12-22 家長：市長、Avery 分開顯示各自在做什麼 */
  function vipActivity(k='mayor'){
    const w=k==='avery'?avery:mayor, o=w===avery?mayor:avery;
    if(!w)return '準備中';
    const v=w.vis;
    if(v){
      if(v.phase==='go')return walkingToActivity(v,w);
      if(v.phase==='out')return '離開建築';
      if(v.phase==='meet'||v.waitMeet)return '等待同伴';
      if(v.G.family==='dog'||v.gname==='dogPlay')return '跟小狗玩';
      if(v.bridge)return NOW_ACT[v.bridge]||'等待同伴';
      if(v.G.sync&&o?.vis?.phase==='go')return '等待同伴';
      return plannedMayorActivity(v,w)||'休息';
    }
    if(VISIT)return '休息';
    if(handWalk?.joined)return '牽手散步';
    if(w.wave>0)return '揮手';
    if(w===avery&&avery.mode==='wait')return '等待同伴';
    if(w.wait>0||w.hold>0||handWalk&&!handWalk.joined)return '停下等候';
    return '走路';
  }
  function vipStatus(){ const out=[];
    for(const w of [mayor,avery]){ if(!w) continue; const who=w===mayor?'市長':'Avery', other=w===mayor?'Avery':'市長'; let text='', pid=null, inside=false;
      const v=w.vis;
      if(v?.bedtime&&v.phase==='inside'){ pid=homePid(); text=pid?'在'+bname(pid)+'睡覺了':'回家睡覺了'; inside=true; }
      else if(VISIT){ pid=VISIT.pid||homePid(); text='和'+other+'在'+bname(pid)+'的院子休息'; }
      else if(v){ pid=v.pid; const r=curB()[pid], nm=bname(pid), t=r&&r.t;
        if(v.phase==='go') text='正要去'+nm;
        else if(v.phase==='out') text='從'+nm+'出來了';
        else if(v.gname==='mayorOffice') { text='在市政廳辦公'; inside=true; }
        else if(v.G.gardenAction==='lantern') text='在市民廣場放天燈';
        else if(v.gname==='mayorGreeting') text='在市政廳門口'+ACT.handshake;
        else if(v.G&&v.G.inside){ text='在'+nm+'裡面'+(DO[t]||'參觀'); inside=true; }
        else text='在'+nm+(ACT[v.act]||DO[t]||'參觀');
        if(w===avery&&mayor.vis&&mayor.vis.pid===pid&&v.phase!=='go') text='和市長一起'+text; }
      else if(w===avery&&(avery.mode==='follow'||avery.mode==='trip')){ pid=nearName(w); text='跟市長一起走'; }
      else if(w===avery&&avery.mode==='wait'){ pid=nearName(w); text='在等市長'; }
      else { pid=nearName(w); text='在'+bname(pid)+'附近走走'; }
      out.push({who,key:w===mayor?'mayor':'avery',text,pid,inside:inside||!w.P.obj.visible,P:w.P}); }
    return out; }
  /* 驗收模式（review.js、?review=…）：固定晴天白天，把市長和 Avery 放到那棟建築門口，馬上去做 gn 這一組。回傳 false＝還沒準備好 */
  function reviewStart(gn){
    if(!mayor||!avery||!ready) return false;
    W.kind='sun'; W.rainLeft=0; W.rainbow=0; VISIT=null; stroll=null; lanternRequest=null; handWalk=null;
    for(const w of [mayor,avery]){ VIS.reviewStop(w); w.soc=null; w.wave=0; w.cheer=0; w.hold=0; w.st=null; w.P.obj.visible=true; }
    VIS.resetChain(mayor); const pid=VIS.findGroup(mayor,avery,gn); if(!pid) return false;
    const h=hexOf(pid), nd=VIS.doorNode(pid)||(h.walk&&WALK.nodes[h.walk[4]]); for(const w of [mayor,avery]) w.place(nd?nd.x:h.x,nd?nd.z:h.z); if(nd){ mayor.P.obj.position.set(nd.x,SW_Y,nd.z); avery.P.obj.position.set(nd.x-.3,SW_Y,nd.z); }   /* 12-30 家長：Avery 留在原地、直線追市長會穿過南瓜田 → 兩個人一起放到門口 */ joinMayor();
    startState=2; tripT=1e9; if(!startTrip(pid,null,gn)) return false; tripT=1e9; return {pid}; }
  /* 12-24 元旦提示卡片（newyear_event.js）：馬上去演 gn；晚上九點半以後也可以（先撐在晚霞，演完再變晚上） */
  const hasGroup=gn=>!!(mayor&&avery&&VIS.findGroup(mayor,avery,gn)), eventReady=()=>!!(mayor&&avery&&ready), poleOf=pid=>{ const F=pid&&VIS.files.hall, G=F?.lv?.[curB()[pid]?.lv]?.groups; return G?.newYearFlag?.nyPole||HALL_POLE[curB()[pid]?.lv]; }, HALL_POLE={3:[1.95,1.25],4:[1.95,1.25]};
  function eventStart(gn){ if(!eventReady()) return false; T.cap=true; VIS.crowdClear(); const r=reviewStart(gn); evPid=r?r.pid:null; return r&&r.pid; }
  /* 演出時路過的人不要走到鏡頭前面、走進相片裡：那一格附近的先看不到，演完再出現 */
  let evPid=null; function evClear(){ const h=evPid&&hexOf(evPid); for(const w of walkers){ if(w===mayor||w===avery) continue; const o=w.P.obj, near=h&&!w.crowd&&(w.vis?.pid===evPid||Math.hypot(o.position.x-h.x,o.position.z-h.z)<9); if(near){ if(o.visible){ o.visible=false; w.evHide=1; } } else if(w.evHide){ w.evHide=0; o.visible=true; } } }
  function eventEnd(){ T.cap=false; evPid=null; evClear(); for(const w of [mayor,avery]) if(w?.vis?.phase==='stay') w.vis.left=0; tripT=6; }
  /* 出去玩（go_out.js）：把兩個人放到那一棟門口，開始做 gn；等點一下的部分由動作自己停住 */
  /* 出去玩（家長 01-01）：直接出現在店家的平台上等，點了店面或桌子才開始（go_wait.js）。不從人行道走上來 */
  function goPlace(pid){ const h=pid&&hexOf(pid); if(!h||!mayor||!avery||!ready) return false; VISIT=null; stroll=null; lanternRequest=null; handWalk=null;
    for(const w of [mayor,avery]){ VIS.reviewStop(w); w.soc=null; w.wave=0; w.cheer=0; w.hold=0; w.st=null; w.park=null; w.P.obj.visible=true; }
    VIS.resetChain(mayor); const nd=VIS.doorNode(pid)||(h.walk&&WALK.nodes[h.walk[4]]); for(const w of [mayor,avery]) w.place(nd?nd.x:h.x,nd?nd.z:h.z); if(nd){ mayor.P.obj.position.set(nd.x,SW_Y,nd.z); avery.P.obj.position.set(nd.x-.3,SW_Y,nd.z); } joinMayor(); startState=2; return true; }
  /* gns＝可以做的動作，從第一個開始試；做不了（椅子有人坐…）就試下一個 */
  function goOut(pid,gns,via,tail){ const at=mayor?.park?.pid===pid&&avery?.park?[mayor,avery].map(w=>[w,w.P.obj.position.clone(),w.P.obj.rotation.y]):null;
    if(!goPlace(pid)) return false; const gn=gns?[].concat(gns).find(g=>startTrip(pid,null,g)):startTrip(pid); if(!gn) return false;
    tripT=6; if(at) for(const [w,p,r] of at){ VIS.fromPlatform(w,p,via?.[gn],tail); w.P.obj.rotation.y=r; } return gn; }
  function goWait(pid,gn,spot){ const L=VIS.platform(pid,gn,spot); if(!L||!goPlace(pid)) return false;
    avery.mode='trip'; avery.modeT=1e9; [mayor,avery].forEach((w,i)=>{ w.park=L[i]; w.P.obj.position.set(L[i].x,L[i].y,L[i].z); w.P.obj.rotation.y=L[i].yaw; }); return true; }
  /* 節慶期間（家長 01-01）：廣場、市政廳、市長的家不用點。人先到那裡，後面照原本的節慶排程（visit.js 的 festNext：同一棟隨機做 2 個節慶動作就換另一棟） */
  function goFest(pid,spot){ return goWait(pid,null,spot)&&!!goOut(pid,null,null,true); }
  const waiting=()=>!!(mayor?.park&&!mayor.vis);
  const reviewSnap=()=>{ for(const w of [mayor,avery]) if(w?.vis) VIS.reviewSnap(w); };
  const reviewGate=()=>!!(mayor?.vis&&avery?.vis)&&[VIS.reviewGate(mayor,.36),VIS.reviewGate(avery)].every(Boolean), reviewLeft=()=>VIS.reviewLeft(mayor)&&VIS.reviewLeft(avery);
  const reviewState=()=>({m:mayor,a:avery,mv:mayor?.vis,av:avery?.vis});
  return { goWait, waiting, goOut, goFest, goHas:(p,g)=>VIS.goHas(p,g), raining:()=>W.kind==='rain', hasGroup, eventReady, poleOf, eventStart, eventEnd, reviewStart, reviewState, reviewSnap, reviewGate, reviewLeft, movers, vipDbg:()=>({mode:avery&&avery.mode,modeT:avery&&avery.modeT,startState,startFail,ready,tripT,VISIT:!!VISIT,duo:mayor?.vis?.gname==='v_stationChat'}), talk, WALK, walkers, visits:VIS, vipStatus, vipActivity, previewHandWalk, get mayorP(){ return mayor&&mayor.P; }, visitOf:P=>{ const w=walkers.find(x=>x.P===P); return w&&w.vis; }, visit:k=>startVisit(k), trip:startTrip, requestLantern, solo:g=>(!mayor||mayor.vis||VISIT)?false:VIS.startSolo(mayor,g), duo:k=>{ duoT=0; duoForce=k||null; return true; }, cheer, court:{COURT,CS}, lineup, stats:()=>({ready,people:people.length,movers:movers.length,roles:walkers.map(w=>w.P.mayor?'市長':w.P.avery?'Avery':(w.P.kind+(w.P.d&&w.P.d.cur!=='無'?'/'+w.P.d.cur:''))),avery:avery&&avery.mode,duo:duo&&duo.kind,visit:VISIT&&{kind:VISIT.kind,phase:VISIT.phase,rest:+(VISIT.rest||0).toFixed(1)},pos:people.map(p=>p.obj.position.toArray().map(x=>+x.toFixed(1))),pp:people.slice(0,2).map(p=>[p.obj.position.x,p.obj.position.y,p.obj.position.z]),mw:mayor&&{a:mayor.a,b:mayor.b,t:mayor.t,wait:mayor.wait,wave:mayor.wave,cheer:mayor.cheer}}), update, pick, react, boostOf, setWeather, setNight:v=>{ T.force=v; lastSky=''; }, get weather(){ return W.kind; } };
}
