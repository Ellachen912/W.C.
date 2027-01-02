/* 12-22 Avery 餵鳥 40 秒版（家長同意的分鏡；原本 17 秒版的停手、啄食、繞圈都照原樣，後面加內容，不放慢）
   0～8 小藍鳥飛來手上吃 → 8～15 第二隻小粉鳥飛來，兩手一起捧著，輪流吃 → 15～23 小鳥歪頭看她，她也歪頭，大笑
   → 23～31 蹲下撒飼料，小鳥跳到地上啄 → 31～40 站起來，小鳥繞三圈飛走，揮手拜拜。
   小鳥的位置都用 out.obj 的座標（Avery 站在原點、朝 +z）。 */
import * as THREE from 'three';
import { createSkirt } from './vip_skirt.js?v=m1224x';
const {sin,cos,PI}=Math, V=(...p)=>new THREE.Vector3(...p), clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), lerp=(a,b,k)=>a+(b-a)*k;
const angTo=(a,b,k)=>{ const d=((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI; return a+d*k; };
export const FEED_SECONDS=40;
import { faceAt, playFx, fxTables } from './vip_act_fx.js?v=astro0103a';
const FACES=[[0,'normal'],[3.8,'smile'],[5.2,'normal'],[6.9,'smile'],[9.6,'normal'],[10.4,'smile'],[12.4,'normal'],[13.4,'smile'],[15.2,'normal'],[16.2,'smile'],[18.1,'normal'],[18.8,'smile'],[19.95,'laugh'],[21.8,'smile'],[23.4,'normal'],[25.4,'smile'],[27.2,'smile'],[30.2,'normal'],[31.4,'smile'],[34.3,'laugh'],[35.8,'smile'],[37.2,'smile'],[39.4,'normal']];
const FX=fxTables.feedBird=[[4.3,'flower',null,3],[10.45,'flower',null,3],[20.05,'laugh'],[28.3,'sun'],[34.2,'flower',null,3]]   /* 12-24 16:25 家長：最後彩虹改成小花 */;
export const feedFace=t=>faceAt(FACES,t), feedFx=(out,t)=>playFx(out,FX,t);
const S=.58, BEAK=.0545;   // 小鳥大小；低頭啄到地上時嘴巴在腳前面多遠
const EAT=[[4.8,5.5,6.2,11.5,12.9,14.3],[10.8,12.2,13.6,14.95]];      // 在手上吃的時間（輪流）
const SPOTS=[[[-.15,.46,.75],[-.09,.53,1.9],[-.17,.56,-.6],[-.12,.47,.35]],[[.15,.52,-.9],[.08,.46,-2.0],[.17,.45,.5],[.12,.55,-.5]]];   // 在地上的四個位置：x、z、面向
const HOP0=[25.75,26.05], STEP=1.18, OFF=[22.6,22.95], DOWN=1.55, UP=[31.05,31.35], T0=32.45, T1=36.95, GONE=39.0;

export function installFeed(ctx){
  const {out,body,head,legs,knees,ankles,rigs,dress,poseHand,group,oval,keepAll,look,setLast}=ctx;
  let birds=null, piles=null, ground=null, skirt=null, C=null;
  function makeBird(c){ const g=group(out.obj), chest=group(g,0,.04,0), hd=group(chest,0,.022,.025), wings=[];
    oval(chest,c[0],0,0,0,.034,.033,.052); oval(chest,c[3],0,-.006,.014,.031,.029,.04);
    oval(hd,c[1],0,0,0,.034,.033,.034); oval(hd,0xffeed0,0,-.009,.012,.032,.023,.026);
    oval(hd,0xf79c30,0,-.005,.041,.009,.022,.009,new THREE.ConeGeometry(1,1,10)).rotation.x=PI/2;
    for(const s of [-1,1]){
      oval(hd,0x202c42,.022*s,.003,.025,.006); oval(hd,0xffffff,.024*s,.005,.029,.002);
      oval(chest,c[2],s*.009,.006,-.052,.012,.008,.044).rotation.x=.24;
      const w=group(chest,.027*s,.009,-.006); wings.push(w); oval(w,c[2],.033*s,0,0,.045,.009,.025);
      for(let i=0;i<3;i++) oval(w,c[1],.061*s,0,-.02+i*.015,.03,.006,.009);
      oval(g,0xe99838,s*.012,.012,0,.003,.013,.003); oval(g,0xe99838,s*.012,.003,.003,.004,.003,.012); }
    g.scale.setScalar(S); g.rotation.order='YXZ'; keepAll(g); return {g,chest,hd,wings,perch:V(),yaw:0,peck:0}; }
  function build(){
    birds=[makeBird([0x478bbe,0x539dcc,0x276e9e,0xffe6a3]),makeBird([0xe58a9c,0xf0a3b1,0xc4667c,0xfff0dc])];
    piles=[1,0].map(r=>{ const g=group(rigs[r].palm); g.grains=Array.from({length:6},(_,i)=>oval(g,0xffc821,.014*cos(i*2.4),.043,.002+.012*sin(i*2.4),.008,.006,.009)); keepAll(g); return g; });
    ground=Array.from({length:14},(_,i)=>{ const o=oval(out.obj,0xffc821,0,0,0,.0045,.0036,.005); keepAll(o); return o; });
    if(dress) skirt=createSkirt(dress); }
  /* 地上的飼料：前 8 顆在小鳥嘴巴會啄到的地方，其他散在旁邊 */
  const spot=(b,k)=>{ const [x,z,y]=SPOTS[b][k]; return {x,z,y,gx:x+sin(y)*BEAK,gz:z+cos(y)*BEAK}; };
  const eatAt=(b,k)=>HOP0[b]+k*STEP+.62;
  const extra=[[-.02,.52],[.03,.60],[-.05,.43],[.22,.56],[-.22,.50],[.02,.42]];

  function pose(t){
    if(!birds) build();
    const E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d), L=v=>out.obj.worldToLocal(v);
    const unitS=out.obj.getWorldScale(V()).x;
    /* 身體：蹲下（跟小狗玩的那種蹲）、站起來 */
    const q=W(23.05,24.15,30.25,31.25), a=.77*q, a2=.78*q, breath=.012*sin(t*1.9)*(1-q);
    const lean=.105*q+.09*W(24.2,24.6,25.3,26)+.05*W(25.8,26.6,29.6,30.3)+.06*sin(PI*E(23.05,24.15))*(t<27?1:0)+.06*sin(PI*E(30.25,31.25))+breath*.5;
    const laugh=W(19.95,20.2,21.5,21.85), c0=V(0,.26,0), tilt=.11*W(16.55,16.95,17.75,18.15)-.11*W(18.35,18.75,19.5,19.95);   /* 12-22 家長：頭歪太多 → 減半，身體也跟著轉一點 */
    body.rotation.set(lean-.05*laugh,-.55*tilt,.30*tilt); body.position.copy(c0).sub(c0.clone().applyQuaternion(body.quaternion)).add(V(0,-(.203-.12*cos(a)-.083*cos(a2))+.004*laugh*sin(t*21),-(.12*sin(a)-.083*sin(a2))));
    legs.forEach((l,i)=>{ l.rotation.set(-a-body.rotation.x,0,-body.rotation.z); knees[i].rotation.set(a+a2,0,0); ankles[i].rotation.set(-a2,0,0); });
    head.rotation.set(0,0,0);
    /* 手：右手先伸出來 → 兩手一起捧 → 撒飼料 → 揮手 */
    const openR=E(.24,1.55)-E(30.2,31.1), openL=W(8.15,9.35,22.95,23.6), both=E(8.3,9.5);
    const bob=.006*laugh*sin(t*21), away=E(22.95,23.8);
    const throwK=E(24.35,24.6), sweep=E(24.62,25.12);
    const cupR=V(-.198,.405,.173).lerp(V(-.165,.405,.186),both).add(V(0,bob,0)), toss=V(-.205,.345,.150).lerp(V(-.035,.375,.185),sweep);
    poseHand(rigs[1],cupR.lerp(V(-.185,.36,.155),away).lerp(toss,throwK).lerp(V(-.105,.300,.105),E(25.35,26.25)),openR,true);
    const wave=W(36.75,37.2,38.7,39.3), rest=W(23.4,24.2,30.2,31.0);
    if(wave>.001) poseHand(rigs[1],V(-.225+.045*sin(2*PI*2.3*(t-36.75)),.6,.13),wave,true);
    if(openL>.001) poseHand(rigs[0],V(.165,.405+bob,.186),openL,true);
    if(rest>.001&&openL<.02) poseHand(rigs[0],V(.105,.300,.105),rest,true);
    else if(rest>.001) poseHand(rigs[0],V(.165,.405,.186).lerp(V(.105,.300,.105),rest/(rest+openL)),Math.max(openL,rest),true);
    skirt?.drape({body,legs,knees,sit:0,t});
    /* 手上的飼料 */
    out.obj.updateMatrixWorld(true);
    piles[0].scale.setScalar(Math.max(.001,E(1.66,2.09)*(1-E(24.62,25.0)))); piles[1].scale.setScalar(Math.max(.001,E(8.95,9.4)*(1-E(22.95,23.3))));
    piles.forEach((g,b)=>{ g.visible=g.scale.x>.01; g.grains.forEach((o,i)=>o.visible=!(EAT[b][i]!==undefined&&t>=EAT[b][i]+.21)); });
    /* 撒出去、落在地上的飼料 */
    ground.forEach((o,i)=>{ const b=i<8?i>>2:-1, k=i&3, s=b>=0?spot(b,k):{gx:extra[i-8][0],gz:extra[i-8][1]}, t0=24.68+.033*i, u=(t-t0)/.40;
      if(u<=0){ o.from=L(rigs[1].palm.localToWorld(V(0,.04,0))); o.visible=false; return; }
      const e=clamp(u,0,1), f=o.from||V(0,.17,.1); o.visible=b>=0?t<eatAt(b,k):t<32.6; o.position.set(lerp(f.x,s.gx,e),lerp(f.y,.004,e*e)+.05*sin(PI*e)*(1-e),lerp(f.z,s.gz,e)); const z=b<0?1-E(31.8,32.5):1; o.scale.set(.0045*z+1e-5,.0036*z+1e-5,.005*z+1e-5); });
    /* Avery 眼前偏左上方，繞圈的中心（站著的時候量） */
    if(!C||t<8){ const hd=L(head.localToWorld(V(0,.12,.05))); C=hd.add(V(.2,.2,.62)); }
    const ring=ang=>C.clone().add(V(.17*sin(ang),.035*cos(2*ang),.75*.17*cos(ang)));
    const headAt=L(head.localToWorld(V(0,0,.1)));
    birds.forEach((B,b)=>{ const {g,chest,hd,wings}=B, r=rigs[b?0:1], in0=b?8.45:2.15, in1=b?10.4:4.2, off=OFF[b], dn=off+DOWN, up=UP[b];
      g.visible=t>in0-.15&&t<GONE; if(!g.visible) return;
      chest.rotation.set(0,0,0); chest.position.set(0,.04,0); hd.rotation.set(0,0,0); g.rotation.set(0,0,0);
      let flap=0, pos=V(), yaw=0;
      if(t<off){   // 停在手腕上（和原本一樣的算法）
        const w=L(r.palm.getWorldPosition(V())), along=w.clone().sub(L(r.forearm.getWorldPosition(V()))).normalize(), unit=r.palm.getWorldScale(V()).x/unitS;
        const goal=w.addScaledVector(along,-.083*unit); goal.y+=.032*unit;
        const target=L(piles[b].localToWorld(V(0,.043,.002).divideScalar(1))).sub(goal), land=ease(in0,in1,t), fly=1-land, from=b?V(.34,0,.86):V(.18,0,.86);
        pos.copy(goal).add(V(from.x*fly,.39*fly+.075*sin(PI*fly),from.z*fly));
        const eatYaw=Math.atan2(target.x,target.z), toHer=Math.atan2(headAt.x-goal.x,headAt.z-goal.z), turn=E(15.35+b*.3,15.75+b*.3)-E(off-.45,off-.1);
        yaw=angTo(angTo(Math.atan2(-from.x,-from.z),eatYaw,E(in1-.8,in1)),toHer,turn); pos.y+=.018*sin(PI*E(15.35+b*.3,15.75+b*.3));
        flap=1-E(in1-.15,in1+.35)+E(off-.3,off);
        let dip=0; for(const at of EAT[b]) dip+=ease(0,.2,t-at)-ease(.24,.46,t-at);
        const d=Math.hypot(target.x,target.z)/S, drop=.04-target.y/S, pitch=Math.asin(clamp((drop+.022*cos(.44)-.025*sin(.44))/.0632,-1,1));
        chest.rotation.x=.44*dip-.10*turn; hd.rotation.x=(pitch-.44-.079)*dip+.09*sin(6*t+b*2)*(1-dip)*(1-turn)-.42*turn;
        chest.position.z=dip*(d-.025*cos(.44)-.022*sin(.44)-.0632*cos(pitch));
        hd.rotation.z=turn*(b?-1:1)*(.52*W(15.95+b*.15,16.2+b*.15,17.5,17.8)-.52*W(18.0,18.25,19.3,19.6)); hd.rotation.y=.25*sin(1.7*t+b*3)*(1-dip)*(1-turn);
        pos.y+=.010*laugh*Math.abs(sin(t*11+b)); B.perch.copy(pos); B.yaw=yaw;
      } else if(t<up){   // 跳到地上、邊跳邊啄
        const s0=spot(b,0), e=ease(off,dn,t);
        if(t<dn){ pos.copy(B.perch).lerp(V(s0.x,0,s0.z),e); pos.y=lerp(B.perch.y,0,e*e*(3-2*e))+.10*sin(PI*e); const f=Math.atan2(s0.x-B.perch.x,s0.z-B.perch.z); yaw=angTo(angTo(B.yaw,f,ease(off,off+.35,t)),s0.y,ease(dn-.45,dn,t)); flap=1-ease(dn-.15,dn+.2,t); }
        else { const u=(t-HOP0[b])/STEP, k=clamp(Math.floor(u),0,3), s=spot(b,k), n=spot(b,Math.min(3,k+1)), m=u<0?0:k<3?ease(.80,1,u-k):0;
          pos.set(lerp(s.x,n.x,m),.022*sin(PI*m),lerp(s.z,n.z,m)); yaw=angTo(s.y,n.y,m);
          const w=t-(HOP0[b]+k*STEP), pk=u<0||u>=4?0:ease(.12,.26,w)-ease(.30,.42,w)*.75+ease(.48,.60,w)*.75-ease(.66,.84,w); g.rotation.x=.63*pk; hd.rotation.x=-.05*pk+.08*sin(5*t+b)*(1-pk);
          hd.rotation.y=.5*sin(1.3*t+b*2)*(1-pk)*(u<0||u>=4?1:.4);
          const see=E(eatAt(b,3)+.4,eatAt(b,3)+.8); if(see>0){ yaw=angTo(yaw,Math.atan2(-pos.x,-pos.z),see); hd.rotation.x-=.45*see; }   // 吃完抬頭看她
          flap=E(up-.25,up); B.perch.copy(pos); B.yaw=yaw; }
      } else { const ph=b*PI, start=T0;
        if(t<start){ const e=ease(up,start,t), p0=ring(ph); pos.copy(B.perch).lerp(p0,e); pos.y+=.08*sin(PI*e); yaw=angTo(angTo(B.yaw,Math.atan2(p0.x-B.perch.x,p0.z-B.perch.z),ease(up,up+.35,t)),Math.atan2(cos(ph),-.75*sin(ph)),ease(start-.4,start,t)); }
        else if(t<T1){ const ang=ph+6*PI*(t-T0)/(T1-T0); pos.copy(ring(ang)); yaw=Math.atan2(cos(ang),-.75*sin(ang)); }
        else { const e=ease(T1,GONE,t), v=(t-T1)/(GONE-T1), k=v*v*.55+v*.45, go=b?V(.10,0,1.0):V(.55,0,.85); pos.copy(ring(ph)).add(V(go.x*k*1.25,.45*k+.4*k*k,go.z*k*1.25)); yaw=angTo(Math.atan2(cos(ph),-.75*sin(ph)),Math.atan2(go.x,go.z),E(T1,T1+.5)); }
        flap=1; }
      g.position.copy(pos); g.rotation.y=yaw; flap=clamp(flap,0,1);
      wings.forEach((w,i)=>w.rotation.set(0,(i?1:-1)*1.48*(1-flap),(i?1:-1)*(-.17*(1-flap)+flap*sin(t*35+b*1.7)*.97),'YXZ')); });
    /* 眼睛：看正在吃、正在動的小鳥；兩隻都在時看中間 */
    out.obj.updateMatrixWorld(true);
    const p=birds.map(B=>B.g.getWorldPosition(V()).add(V(0,.02,0))), mix=t<8.6?0:.5+.32*sin((Math.min(t,15)-10.8)*PI/1.4+PI/2)*W(10.4,10.9,15,15.95)   /* 12-24 原本 15 秒一格跳回正面（閃一下）→ 慢慢轉回來 */, k2=mix*E(8.6,9.5);
    const at=p[0].clone().lerp(p[1],k2); if(t>1.9&&t<GONE) setLast(at);
    look(t<GONE?at:null,E(2.0,2.55)*(1-E(38.7,GONE)),.45,lerp(.22,.27,q)); if(t>=38.7){ head.rotation.x*=1-E(38.7,39.5); head.rotation.y*=1-E(38.7,39.5); }
    const nk=W(8.2,8.7,9.2,9.8); head.rotation.x-=.05*nk; head.rotation.z+=tilt; head.rotation.x-=.13*laugh; head.rotation.z+=.03*laugh*sin(t*10);
  }
  function end(){ if(!birds) return; for(const B of birds) B.g.visible=false; piles.forEach(g=>g.visible=false); ground.forEach(o=>o.visible=false); skirt?.restore(); C=null; body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach(l=>l.rotation.set(0,0,0)); }
  return {pose,end,birds:()=>birds,debug:{get ground(){return ground},get skirt(){return skirt},EAT}}; }
