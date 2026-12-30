/* 12-30 搖檸檬樹 xLemon（家長同意的分鏡）：市長的家 Lv3～5 左邊那棵檸檬樹。
   小跑步到樹前 → 跳一下拿出籃子、抬頭看 → 走到樹幹兩側扶好、點頭 → 輕輕搖，沒掉 → 全身用力搖，掉三顆 → 嚇一跳、大笑
   → 蹲下各撿一顆，第三顆市長讓給 Avery 放進籃子 → 站起來雙手捧給對方看、一起朝鏡頭 → 跳一下，收走。
   引擎 vip_xmas_acts.js。舞台原點＝樹幹底，+z 朝鏡頭；市長在左（-x）、Avery 在右。樹是庭院原本那棵（spring/mayor.js 的 yard.lemon）。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { oneLemon } from './lemon_mesh.js?v=harvest1254';
const {E,IN,secs,dir,IN_SPD,closeCam,aside,PP,HH}=SHOPKIT, {sin,cos,PI,hypot,min,max}=Math;
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), SC={m:.56,a:.448}, OUT={m:-1,a:1}, WALK=.20, L=.0444, R=.031;   // L、R：檸檬半長、半高
/* 站的位置 */
const START={m:[.16,.95],a:[.50,.90]}, FRONT={m:[-.20,.36],a:[.20,.36]}, TRUNK={m:[-.18,.03],a:[.165,.03]}, PICK={m:[-.195,.435],a:[.195,.428]};
const LAND=[[-.185,.525],[.112,.500],[.228,.500]], BASKET=[.025,.408];   // 三顆落點：市長的、最後一顆、Avery 的
/* 時間 */
const RUN={m:.15,a:.32}, HOPA=2.95, UPA=4.55, GO1=5.7, T1=GO1+2.1, HOLD=T1+.15, SOFT=HOLD+1.4, LOOK=SOFT+1.6, HARD=LOOK+1.5, END=HARD+3.0, PER=.75;
const DROP=[END-1.05,END-.70,END-.35], FALL=.62, BOO=DROP[0]+FALL-.02, LAUGH=END+1.2, GO2=LAUGH+2.0, T2=GO2+secs([TRUNK.m,PICK.m],WALK);
const SQ=T2+.05, GRAB=SQ+1.25, LIFT=GRAB+.45, REACH=LIFT+1.0, GIVE=REACH+1.0, TAKE=GIVE+1.1, DUNK=TAKE+1.15, DROPIN=DUNK+.15, STAND=DROPIN+.75, SHOW=STAND+1.0, CAM=SHOW+1.6, STAR=CAM+.8, HOPE=STAR+4.4;
export const LEMON_SEC=HOPE+1.6;
/* 樹怎麼晃：樹幹底不動，越上面晃越多，樹冠慢一點才跟上 */
const amp=t=>.30*IN(SOFT,SOFT+.3,SOFT+1.2,SOFT+1.5,t)+IN(HARD,HARD+.6,END-.5,END,t);
const wave=(t,lag=0)=>amp(t-lag)*sin((t-lag-(t<LOOK?SOFT:HARD))*2*PI/PER);
const trunkA=t=>.032*wave(t), crownA=t=>.16*wave(t,.10)+.05*E(END-.3,END,t)*Math.exp(-max(0,t-END)*2.2)*sin((t-END)*2*PI/.62)*(t>END-.3?1:0);
const rel=(k,p,yaw)=>V(p[0],0,p[1]).applyAxisAngle(V(0,1,0),yaw);

function build(S,H){
  const tr=H.yard?.lemon||null, P={tr,lem:[],bask:null}, inv=S.matrixWorld.clone().invert();
  if(tr){ tr.tree.rotation.set(0,0,0); tr.crown.rotation.set(0,0,0); tr.tree.updateWorldMatrix(true,true); clearInterval(tr.back); tr.loose.forEach(o=>{ o.visible=true; o.scale.setScalar(tr.size); }); }
  for(let i=0;i<3;i++){ const o=oneLemon(); o.scale.setScalar(.0444); o.castShadow=true; o.visible=false; S.add(o); P.lem.push({o,from:tr?tr.loose[i].getWorldPosition(V()).applyMatrix4(inv):V(LAND[i][0]*.6,.9,.2)}); }
  P.bask=basket(); P.bask.position.set(BASKET[0],0,BASKET[1]); S.add(P.bask); return P; }
function basket(){ const g=new THREE.Group(), c=document.createElement('canvas'); c.width=256; c.height=128; const x=c.getContext('2d'); x.fillStyle='#d2a765'; x.fillRect(0,0,256,128);
  for(let i=0;i<16;i++) for(let j=0;j<8;j++){ x.fillStyle=(i+j)%2?'#e4c384':'#b98948'; x.fillRect(i*16+1,j*16+2,14,12); }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.wrapS=THREE.RepeatWrapping; t.repeat.set(2,1);
  const m=new THREE.MeshStandardMaterial({map:t,roughness:.85,side:THREE.DoubleSide}), rim=new THREE.MeshStandardMaterial({color:'#a97a3d',roughness:.8});
  g.add(new THREE.Mesh(new THREE.LatheGeometry([[.001,.004],[.046,.004],[.060,.036],[.064,.072]].map(a=>new THREE.Vector2(...a)),26),m));
  const r=new THREE.Mesh(new THREE.TorusGeometry(.064,.0045,6,28),rim); r.rotation.x=PI/2; r.position.y=.072; g.add(r); g.traverse(o=>o.castShadow=true); return g; }

/* 雙手捧著：中心 → 左右手掌要在哪裡（舞台座標） */
const cup=(k,i,c,yaw,low)=>{ const s=SC[k], d=L*.86+.034*s, x=(i?-1:1)*d; return c.clone().add(V(x*cos(yaw),-.24*d+low*.42*d,-x*sin(yaw)).add(V(sin(yaw),0,cos(yaw)).multiplyScalar(-.20*d))); };
const chest=(k,t)=>{ const u=E(CAM+.3,CAM+.9,t); return HH().front(k,0,.385+.035*u,.215,t); };
const lemonAt=(i,t)=>{ const [x,z]=LAND[i], P=HH().props, a=P.lem[i].from, u=(t-DROP[i])/FALL, end=V(x,R,z);
  if(u<1){ const q=max(0,u), h=1-(1-q)*(1-q); return V(a.x+(x*.94-a.x)*h,a.y+(R-a.y)*q*q,a.z+(z-.035-a.z)*h); }   // 先往前甩出來再掉，不擦到頭
  const w=(u-1)*FALL, b=w<.30?.075*4*(w/.3)*(1-w/.3):w<.50?.024*4*((w-.3)/.2)*(1-(w-.3)/.2):0, q=E(0,.62,w); return V(x*.94+x*.06*q,R+b,z-.035*(1-q)+0*end.x); };
/* 樹幹上手要扶的地方：跟著樹一起晃 */
const bark=(k,i,t)=>{ const tr=HH().props.tr, h=tr?.h||.71, r0=tr?.r0||.067, r1=tr?.r1||.044, y=.445*SC[k], r=r0+(r1-r0)*y/h+.033*SC[k], z=(i?-1:1)*.040*(k==='m'?-1:1), x=OUT[k]*Math.sqrt(max(0,r*r-z*z)); const a=trunkA(t); return V(x*cos(a)-y*sin(a),y*cos(a)+x*sin(a),z); };

const def=()=>{
  const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={}, twist={};
  for(const k of ['m','a']){ const o=OUT[k], m=k==='m', r0=RUN[k], r1=r0+secs([START[k],FRONT[k]],IN_SPD), io=m?1:0, ii=1-io, py=o*-.12;
    move[k]=[[...START[k],dir(START[k],FRONT[k])],
      {t0:r0,t1:r1,curve:[START[k],FRONT[k]],yaw:dir(START[k],FRONT[k]),steady:true},
      [r1-.05,r1+1.2,...FRONT[k],-o*1.85],
      [GO1,T1,...TRUNK[k],-o*PI/2,1],   // 側步走到樹幹旁邊，眼睛一直看著樹，不用轉一大圈
      [LAUGH-.9,LAUGH-.1,...TRUNK[k],-o*1.0],
      [GO2-.75,GO2-.02,...TRUNK[k],-o*.10],
      {t0:GO2,t1:T2,curve:[TRUNK[k],PICK[k]],yaw:py,steady:true},
      [SHOW-.75,SHOW+.15,...PICK[k],-o*.95],[CAM-.1,CAM+.8,...PICK[k],-o*.06],[HOPE-1.1,HOPE-.3,...PICK[k],-o*.55]];
    const up=()=>V(o*-.02,1.0,.14), mine=i=>t=>lemonAt(i,t), A=m?0:2, own=()=>chest(k,HH().t), other=()=>chest(m?'a':'m',HH().t), cam=()=>HH().front(k,0,.66,1.5);
    look[k]=[[0,null],[r1+.2,'mate'],[UPA-.2,up],[GO1+.1,()=>V(0,.5,.05)],[T1-.4,'mate'],[SOFT-.1,()=>V(0,.62,.10)],[SOFT+1.2,up],[LOOK+1.0,'mate'],[HARD+.1,()=>V(0,.60,.10)],[BOO-.05,mine(1)],[LAUGH,'mate'],[GO2-.1,mine(A)],
      [LIFT+.15,own],[REACH-.1,mine(1)],[GIVE-.15,'mate'],...(m?[[TAKE-.1,()=>HH().props.lem[1].o.position.clone()]]:[[GIVE+.55,mine(1)],[TAKE+.4,()=>V(BASKET[0],.08,BASKET[1])]]),[DROPIN+.3,'mate'],[SHOW+.1,other],[SHOW+.9,'mate'],[CAM+.2,cam],[HOPE-1.2,'mate']];
    nod[k]=[[T1+.45,T1+.7,T1+.75,T1+1.05,.12],[LOOK+1.15,LOOK+1.4,LOOK+1.42,LOOK+1.7,.11],...(m?[[GIVE+.30,GIVE+.55,GIVE+.6,GIVE+.9,.13]]:[[DROPIN+.55,DROPIN+.8,DROPIN+.82,DROPIN+1.1,.11]]),[HOPE-.75,HOPE-.55,HOPE-.5,HOPE-.25,.10]];
    /* 用力：兩人一推一拉輪流，身體前後晃 */
    lean[k]=[[HOLD-.4,HOLD+.1,END-.45,END,.03]]; const push=(t0,n,a)=>{ for(let q=0;q<n;q++) for(const h of [0,1]){ const b=t0+(q+h/2)*PER, g=(h?-1:1)*(m?1:-1)*a; lean[k].push([b,b+PER/4,b+PER/4,b+PER/2,g]); } }; push(SOFT,2,.045); push(HARD,Math.round((END-HARD)/PER)-1,.16);
    lean[k].push([BOO,BOO+.18,BOO+.55,BOO+1.0,-.06],[SQ+.45,SQ+1.05,GRAB+.10,LIFT+.30,.25],...(m?[[REACH,REACH+.5,GIVE+.1,GIVE+.6,.12]]:[[REACH,REACH+.5,GIVE-.05,GIVE+.35,.10],[TAKE-.65,TAKE-.1,TAKE+.05,TAKE+.5,.23],[DUNK-.5,DUNK,DROPIN+.05,DROPIN+.5,.10]]));
    /* 12-31 家長：蹲法要用確認過的那一套（堆雪人、和小狗玩）：屁股坐低、背挺直、不扭腰；只有手碰到地上那一下才稍微往前 */
    squat[k]=[[HOLD-.2,HOLD+.2,SOFT+1.1,SOFT+1.6,.16],[HARD-.3,HARD+.2,BOO,BOO+.4,.36],[BOO+.02,BOO+.18,BOO+.4,BOO+.85,.14],[SQ,SQ+.75,STAND,STAND+.8,1]];
    twist[k]=m?[[REACH-.1,REACH+.5,GIVE+.2,GIVE+.7,.10]]:[[REACH-.1,REACH+.5,DROPIN+.3,DROPIN+.8,-.18]];
    face[k]=[[0,'smile'],[UPA,'normal'],[T1,'smile'],[SOFT,'focus'],[SOFT+1.3,'normal'],[LOOK+1.0,'smile'],[HARD,'focus'],[BOO,'normal'],[LAUGH-.35,'smile'],[LAUGH,'laugh'],[GO2-.1,'smile'],[STAR-.1,'laugh'],[HOPE-1.4,'smile']];
    fx[k]=[[BOO,'startle',[]],[LAUGH,'laugh'],[STAR,'star']];
    /* 手 */
    const H=[[],[]], yaw=()=>HH().pos(k).yaw;
    for(const i of [0,1]){ const g=i?-1:1;
      H[i].push([HOLD-.75,HOLD,t=>bark(k,i,t)],[BOO,BOO+.24,[g*.085,.415,.135]],[BOO+1.05,BOO+1.6,null]);
      const low=t=>1-E(GRAB+.05,LIFT+.5,t), hold=t=>cup(k,i,HH().props.lem[A].o.position.clone(),yaw(),low(t));
      H[i].push([SQ+.45,GRAB-.05,t=>cup(k,i,lemonAt(A,t),yaw(),1)],[GRAB-.05,GRAB,hold]); }
    /* 外側那隻手一直拿著自己那顆；內側那隻伸去拿第三顆 */
    const keep=t=>HH().front(k,o*.085,.300,.185,t), up2=i=>t=>cup(k,i,HH().props.lem[A].o.position.clone(),yaw(),0);
    H[io].push([REACH-.25,REACH+.25,keep],[SHOW-.55,SHOW+.05,up2(io)]);
    if(m) H[ii].push([REACH-.05,REACH+.65,t=>HH().front('m',.17,.23,.215,t)],[GIVE+.1,GIVE+.75,t=>HH().front('m',.05,.27,.17,t)],[SHOW-.65,SHOW+.05,up2(ii)]);
    else { const third=t=>{ const q=t<TAKE?lemonAt(1,t):HH().props.lem[1].o.position.clone(); return q.add(V(.046,.008,.006)); };
      H[ii].push([REACH-.05,REACH+.65,t=>HH().front('a',-.13,.20,.20,t)],[GIVE+.45,TAKE-.05,third],[TAKE+.10,DUNK,()=>V(BASKET[0]+.052,.125,BASKET[1]+.022)],[DROPIN+.15,DROPIN+.7,t=>HH().front('a',-.06,.27,.17,t)],[SHOW-.65,SHOW+.05,up2(ii)]); }
    H[0].push([HOPE+.35,HOPE+.8,null]); H[1].push([HOPE+.35,HOPE+.8,null]); hands[k]=H; }
  return { jupKeep:true, cam:1.3, mateCam:1.25, camF:1.7, leanMax:.52, seconds:LEMON_SEC, hops:[HOPA], hopEnd:HOPE, squatStyle:'B', move, look, face, fx, hands, nod, lean, squat, twist,
    gaze:(k,t)=>.8*IN(GO2,GO2+.4,LIFT-.2,LIFT+.4,t)+.7*IN(REACH-.1,REACH+.3,DROPIN,DROPIN+.4,t),
    run:(k,t)=>t<RUN[k]+secs([START[k],FRONT[k]],IN_SPD)?E(RUN[k]+.05,RUN[k]+.4,t):0,
    elbowPole:(k,t,i)=>t>SQ&&t<SHOW?V((i?-1:1)*1,-.2,-.5):null,
    build, end(H){ const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } const tr=H.props?.tr; if(!tr) return; tr.tree.rotation.z=tr.crown.rotation.z=0;
      /* 掉下來的三顆慢慢長回去 */ let n=0; clearInterval(tr.back); tr.loose.forEach(o=>{ if(!o.visible){ o.visible=true; o.scale.setScalar(1e-4); o.userData.grow=1; } }); tr.back=setInterval(()=>{ n+=1/30; tr.loose.forEach(o=>{ if(o.userData.grow) o.scale.setScalar(max(1e-4,tr.size*E(.6,2.2,n))); }); if(n>2.3){ clearInterval(tr.back); tr.loose.forEach(o=>{ o.userData.grow=0; o.scale.setScalar(tr.size); }); } },33); },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.5,t))); },
    props(t,H,K,P){ const tr=P.tr; if(tr){ tr.tree.rotation.order='YXZ'; const y=H.S.rotation.y-(tr.tree.parent?new THREE.Euler().setFromQuaternion(tr.tree.parent.getWorldQuaternion(new THREE.Quaternion()),'YXZ').y:0), ax=V(sin(y),0,cos(y)); tr.tree.quaternion.setFromAxisAngle(ax,trunkA(t)); tr.crown.quaternion.setFromAxisAngle(ax,crownA(t)); }
      const pop=E(HOPA+.45,HOPA+.85,t)*(1-E(HOPE+.45,HOPE+.85,t)); P.bask.visible=pop>.01; P.bask.scale.setScalar(pop+1e-4);
      const gone=1-E(HOPE+.45,HOPE+.85,t);
      P.lem.forEach((q,i)=>{ const o=q.o, on=t>=DROP[i]; if(tr) tr.loose[i].visible=!on;
        if(!on&&tr){ q.from=H.S.worldToLocal(tr.loose[i].getWorldPosition(V())); } o.visible=on&&gone>.01; if(!on) return; o.scale.setScalar(.0444*gone+1e-5);
        const k=i===0?'m':i===2?'a':null, spin=min(1,(t-DROP[i])/(FALL+.6)); let p=lemonAt(i,t), yaw=(i-1)*.5;
        o.rotation.set(0,yaw,0); if(t<DROP[i]+FALL+.65) o.rotation.set(5.5*(1-spin)*(1-spin),yaw,1.4*(1-spin)*(i-1||1));
        if(k){ const A=PP()[k], s=SC[k], io=k==='m'?1:0, w=E(GRAB,GRAB+.12,t), Y=H.pos(k,t).yaw;
          if(w>0){ const one=E(REACH-.3,REACH+.1,t)*(1-E(SHOW-.4,SHOW+.1,t)), c=chest(k,min(t,HOPE)), rise=E(GRAB+.1,LIFT+.55,t), both=p.clone().lerp(c,rise); both.y+=.012*sin((t-STAR)*4.2)*IN(STAR,STAR+.4,HOPE-1.4,HOPE-1,t);
            const pal=H.palm(k,io).add(V(sin(Y)*.012,.030,cos(Y)*.012)); p=both.lerp(pal,one); o.rotation.set(0,yaw+(Y-yaw)*w,.10*w); } }
        else if(t>TAKE-.02){ const pal=H.palm('a',1).add(V(-.046,-.008,-.006)); if(t<DROPIN) p=p.lerp(pal,E(TAKE-.02,TAKE+.12,t)); else { const u=min(1,(t-DROPIN)/.16), f=V(BASKET[0],.030,BASKET[1]); p=(q.fall??=pal.clone()).clone().lerp(f,u); p.y=q.fall.y+(f.y-q.fall.y)*u*u; } }
        o.position.copy(p); });
      closeCam(t,H,{},{ZA:[90,91,92,93],ZM:[90,91,92,93],ZB:[CAM+.3,CAM+.95,HOPE-1.5,HOPE-.7],W:.98,H:.80,LIFT:{b:.02},ZOFF:PICK.m[1]}); }
  };
};
def.soft=true;
export const LEMON={xLemon:def};
export const LEMON_T={HOPA,UPA,GO1,T1,HOLD,SOFT,LOOK,HARD,END,DROP,BOO,LAUGH,GO2,T2,SQ,GRAB,LIFT,REACH,GIVE,TAKE,DUNK,DROPIN,STAND,SHOW,CAM,STAR,HOPE,LEMON_SEC};
