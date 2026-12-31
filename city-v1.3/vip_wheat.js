/* 12-31 階段15-4 菜園收麥子→磨麵粉（家長同意的分鏡）：
   在入口點麥田 → Avery 帶頭小跑步 → 跳一下拿到小鐮刀 → 市長割三叢、Avery 接 → Avery 打噴嚏 → 分著抱，搖晃等
   → 點風車 → 小跑步到磨麵箱 → 輪流倒麥子 → 抬頭看葉片越轉越快 → 裝三袋 → 麵粉撲出來、鼻尖白白 → 市長抱兩袋、Avery 抱一袋，搖晃等
   → 接推車（vip_cart.js，mode flour）：一次放滿三袋 → 推進倉庫。舞台＝菜園座標。只有菜園 Lv2。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { withCart, lag, makeHint, hintAt, flat, setMode } from './vip_cart.js?v=wheat5';
import { flourSack } from './s1_farm.js?v=wheat5';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min,hypot,atan2}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), OUT={m:-1,a:1};
const JOG=.44, CUT={m:[1.28,1.76],a:[1.66,1.72]}, STEP=.38, MILL={m:[1.88,.50],a:[2.55,.52]}, BOX=[2.30,.22], CLUMP=[1.28,.90,.52].map(x=>[x,1.95]);
const len=L=>new THREE.CatmullRomCurve3(L.map(([x,z])=>V(x,0,z)),false,'centripetal').getLength();
const even=L=>{ const c=new THREE.CatmullRomCurve3(L.map(([x,z])=>V(x,0,z)),false,'centripetal'); c.arcLengthDivisions=1500; return c.getSpacedPoints(Math.ceil(c.getLength()/.22)).map(v=>[v.x,v.z]); };
const rnd=i=>{ const x=sin(i*127.1+311.7)*43758.5453; return x-Math.floor(x); };
const mk=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
const mesh=(p,g,m,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(g,m); o.position.set(x,y,z); o.castShadow=true; p.add(o); return o; };
/* 小鐮刀：木柄＋彎刀（原點在握的地方） */
function sickle(){ const g=new THREE.Group(); mesh(g,new THREE.CylinderGeometry(.008,.009,.07,8),mk('#9a6a44')); const b=mesh(g,new THREE.TorusGeometry(.036,.0055,5,20,PI*1.15),mk('#d5dde2',{metalness:.5,roughness:.35}),-.034,.035,0); b.rotation.z=-.1; g.visible=false; return g; }
/* 一小把麥子：幾根麥稈＋麥穗，中間一條繩 */
function bundle(seed){ const g=new THREE.Group(), stem=mk('#d9a93f'), ear=mk('#f0c45a');
  for(let i=0;i<9;i++){ const a=i*2.4+seed, r=.004+.014*rnd(i+seed), x=cos(a)*r, z=sin(a)*r; const s=mesh(g,new THREE.CylinderGeometry(.0028,.0028,.12,5),stem,x,0,z); s.rotation.set(z*3,0,-x*3); const e=mesh(g,new THREE.SphereGeometry(.009,7,6),ear,x*1.7,.068+.012*rnd(i),z*1.7); e.scale.set(.75,1.9,.75); }
  mesh(g,new THREE.TorusGeometry(.019,.004,5,14),mk('#a5673a'),0,-.012,0).rotation.x=PI/2; g.visible=false; return g; }

function make(){
  const src=globalThis.__actFrom||{m:[-.18,2.42,0],a:[.17,2.44,0]}, AT={m:[src.m[0],src.m[1]],a:[src.a[0],src.a[1]]};
  const P1={a:even([AT.a,[0,1.92],[.45,1.64],[1.20,1.62],CUT.a]), m:even([AT.m,[0,1.92],[.45,1.65],[.90,1.67],CUT.m])};
  const g1=lag(P1.a,P1.m,JOG), T1={a:len(P1.a)/JOG+.25, m:g1+len(P1.m)/JOG+.25}, ARR=max(T1.a,T1.m);
  const HOP1=ARR+1.0, SQ=HOP1+1.5, CUTS=[0,1,2].map(i=>SQ+1.0+i*3.2), UP=CUTS[2]+1.5, SNZ=UP+1.9, HOP2=SNZ+3.2, SPLIT=HOP2+1.2, HW=SPLIT+2.4;
  const P2={a:even([[CUT.a[0]-2*STEP,CUT.a[1]],[1.45,1.66],[1.95,1.45],[2.40,1.05],MILL.a]), m:even([[CUT.m[0]-2*STEP,CUT.m[1]],[.95,1.68],[1.45,1.65],[1.78,1.35],[1.86,.95],MILL.m])};
  const g2=lag(P2.a,P2.m,JOG), G2=HW+.3, T2={a:G2+len(P2.a)/JOG+.25, m:G2+g2+len(P2.m)/JOG+.25}, ARR2=max(T2.a,T2.m);
  const PM=ARR2+.5, PA=PM+1.6, LOOK=PA+1.6, BAG=LOOK+3.6, FILL=[0,1,2].map(i=>BAG+.9+i*1.0), PUFF=BAG+4.3, TAKE=PUFF+3.0, H0=TAKE+2.2;
  const move={}, look={}, face={}, fx={}, hands={m:[[],[]],a:[[],[]]}, nod={}, lean={}, squat={}, jump={}, W={m:[],a:[]}, runs={m:[],a:[]};
  const yawM={m:1.45,a:-1.45}, yawC={m:0,a:-.30};
  /* 抱在胸前的位置 */
  const chest=(k,x=0,y=.36,z=.27)=>HH().front(k,x,y,z,HH().t);
  for(const k of ['m','a']){ const m=k==='m', g=m?1:-1;
    move[k]=[[...AT[k],src[k][2]||0],{t0:m?g1:0,t1:T1[k],curve:P1[k],yaw:yawC[k],steady:true},{t0:G2+(m?g2:0),t1:T2[k],curve:P2[k],yaw:yawM[k],steady:true},[TAKE+1.2,TAKE+1.9,...MILL[k],yawM[k]*.45,1]];
    runs[k].push([m?g1:0,T1[k]],[G2+(m?g2:0),T2[k]]);
    for(const j of [1,2]) move[k].push([CUTS[j]-(m?2.3:2.0),CUTS[j]-(m?.75:.45),CUT[k][0]-j*STEP,CUT[k][1],yawC[k],1]); move[k].sort((a,b)=>(a.t0??(a.length>4?a[0]:-9))-(b.t0??(b.length>4?b[0]:-9)));
    const sky=()=>V(2.35,1.6,.0), chestB=()=>V(BOX[0],.20,BOX[1]);
    look[k]=[[0,null],[ARR+.3,'mate'],...(m?[[SQ,()=>{ const t=HH().t, j=t<CUTS[1]-.9?0:t<CUTS[2]-.9?1:2; return V(CLUMP[j][0],.16,CLUMP[j][1]); }],[SNZ+.9,'mate']]:[[SQ,'mate'],[SNZ-1.2,null],[SNZ+1.9,'mate']]),[SPLIT+1.0,()=>HH().front(k,0,.62,1.5)],[G2,null],[ARR2+.1,chestB],[LOOK,sky],[LOOK+2.6,'mate'],[BAG,chestB],[PUFF+.3,'mate'],[TAKE,()=>HH().front(k,0,.62,1.5)],[TAKE+1.3,'mate']];
    nod[k]=[[ARR+.4,ARR+.65,ARR+.67,ARR+.95,.11],[TAKE+1.4,TAKE+1.65,TAKE+1.67,TAKE+1.95,.11]];
    lean[k]=[]; squat[k]=[]; jump[k]=[]; face[k]=[[0,'smile']]; fx[k]=[];
    if(T1[k]<ARR-.8) W[k].push([T1[k],ARR]); if(T2[k]<ARR2-.8) W[k].push([T2[k],ARR2]); }
  /* 市長：蹲下割三下 */
  squat.m.push(...CUTS.map((c,j)=>[j?c-.8:SQ,j?c-.3:SQ+.7,j<2?c+.35:UP,j<2?c+.85:UP+.7,.85]),[BAG,BAG+.6,PUFF+1.6,PUFF+2.3,.55]);
  lean.m.push([SQ+.2,SQ+.8,UP,UP+.6,.20],[PM,PM+.4,PM+.8,PM+1.2,.18]);
  squat.a.push([BAG,BAG+.6,PUFF+1.6,PUFF+2.3,.50]);
  /* Avery：打噴嚏、踮腳跳著倒麥子 */
  /* 打噴嚏（SNZ+.9 那一下「哈啾」）：麥穗搔鼻子 → 頭慢慢往後仰「哈…哈…」→ 整個人往前一點、跳一下，麥屑噴出來 */
  nod.a.push([SNZ-.3,SNZ+.1,SNZ+.1,SNZ+.3,-.20],[SNZ+.25,SNZ+.75,SNZ+.85,SNZ+.98,-.42],[SNZ+.9,SNZ+1.02,SNZ+1.3,SNZ+1.8,.48]);
  lean.a.push([SNZ+.2,SNZ+.75,SNZ+.85,SNZ+.98,-.14],[SNZ+.9,SNZ+1.02,SNZ+1.35,SNZ+1.9,.38],[PA,PA+.4,PA+.8,PA+1.2,.14]);
  jump.a.push([SNZ+.92,SNZ+1.1,SNZ+1.12,SNZ+1.4,.8],[PA+.1,PA+.35,PA+.45,PA+.75,.9]);
  for(const k of ['m','a']){ nod[k].push([LOOK,LOOK+.5,LOOK+2.3,LOOK+2.7,-.18]); lean[k].push([PUFF+.1,PUFF+.3,PUFF+.9,PUFF+1.3,-.12]); jump[k].push([PUFF+.1,PUFF+.3,PUFF+.35,PUFF+.6,.45]); }
  face.m.push([HOP1,'smile'],[SQ+.4,'focus'],[UP,'smile'],[SNZ+1.0,'oh'],[SNZ+2.2,'laugh'],[HOP2,'smile'],[SPLIT+1,'laugh'],[G2,'smile'],[LOOK,'oh'],[LOOK+2.6,'smile'],[PUFF+.1,'oh'],[PUFF+1.3,'laugh'],[TAKE,'smile']);
  face.a.push([HOP1,'smile'],[SNZ-.3,'oh'],[SNZ+.3,'squeeze'],[SNZ+1.6,'oh'],[SNZ+2.4,'laugh'],[HOP2,'smile'],[SPLIT+1,'laugh'],[G2,'smile'],[LOOK,'oh'],[LOOK+2.6,'laugh'],[BAG,'smile'],[PUFF+.1,'oh'],[PUFF+1.3,'laugh'],[TAKE,'smile']);
  fx.a.push([SNZ+.95,'startle',[]],[SPLIT+1.0,'laugh',[]],[LOOK+.3,'ask',[]],[PUFF+.15,'startle',[]],[PUFF+1.6,'laugh',[]]);
  jump.m.push([SNZ+1.05,SNZ+1.25,SNZ+1.3,SNZ+1.55,.45]); fx.m.push([SNZ+1.1,'startle',[]],[SPLIT+1.0,'laugh',[]],[LOOK+.3,'ask',[]],[PUFF+.15,'startle',[]],[PUFF+1.6,'laugh',[]]);
  const tickle=t=>E(SNZ-1.0,SNZ-.2,t)*(1-E(SNZ+1.6,SNZ+2.3,t));
  /* 手：i=0 在自己的左邊 */
  for(const i of [0,1]){ const d=i?-1:1;
    const arms=(k,y=.35,w=.085,z=.26)=>t=>chest(k,d*w,y+(k==='a'?tickle(HH().t)*.08:0),z);
    /* 市長：右手鐮刀、左手扶麥 */
    const j=()=>{ const t=HH().t; return t<CUTS[1]-.9?0:t<CUTS[2]-.9?1:2; };
    const reach=()=>{ const c=CLUMP[j()], t=HH().t, s=IN(CUTS[j()]-.3,CUTS[j()],CUTS[j()]+.05,CUTS[j()]+.45,t); return i?V(c[0]-.09+.11*s,.15,c[1]-.05):V(c[0]+.07,.21,c[1]-.06); };
    hands.m[i].push(i?[HOP1+.4,HOP1+.9,arms('m',.34,.12,.2)]:[HOP1+1.0,HOP1+1.4,null],[SQ+.4,SQ+1.0,reach],[UP,UP+.6,i?arms('m',.34,.12,.2):null],
      [SPLIT,SPLIT+.6,arms('m')],
      [PM,PM+.4,arms('m',.46,.07,.29)],[PM+1.0,PM+1.5,null],
      [BAG+.2,BAG+.8,arms('m',.24,.07,.28)],[PUFF+1.4,PUFF+2.0,null],
      [TAKE,TAKE+.7,arms('m',.34,.105,.28)]);
    hands.a[i].push([CUTS[0]-.2,CUTS[0]+.4,arms('a')],[PA,PA+.4,arms('a',.46,.07,.29)],[PA+1.0,PA+1.5,null],
      [BAG+.2,BAG+.8,arms('a',.24,.07,.28)],[PUFF+1.4,PUFF+2.0,null],[TAKE,TAKE+.7,arms('a',.36,.11,.28)]);
  }
  const sway=(k,t)=>{ for(const [a,b] of W[k]) if(t>a&&t<b) return [IN(a,a+.4,b-.4,b,t),t-a]; if(t>HW-1.0&&t<G2) return [IN(HW-1.0,HW-.5,G2-.3,G2,t),t-HW+(HH().holdT||0)]; if(t>TAKE+2.0&&t<=H0+.02) return [E(TAKE+2.0,H0,t),t-H0+(HH().holdT||0)]; return null; };
  const run=(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.30,b-.45,b-.05,t); return 0; };
  const F=[[1.0,.25,1.9],0,36,2.6,2.0], NR=j=>[[1.40-j*STEP,.30,1.86],0,28,1.55,1.15], NEAR=NR(2), SNEEZE=[[CUT.a[0]-2*STEP,.40,1.74],-8,14,1.0,.90], MID=[[2.05,.3,1.5],-10,32,2.0,1.7], BX=[[2.28,.28,.45],-14,24,1.25,1.05], UPV=[[2.3,.85,.2],-14,8,2.0,2.2];
  const shots=[[-99,...F],[ARR-1.6,null],[ARR+.3,...NR(0)],[CUTS[1]-2.2,null],[CUTS[1]-.5,...NR(1)],[CUTS[2]-2.2,null],[CUTS[2]-.5,...NR(2)],[SNZ-1.3,null],[SNZ-.6,...SNEEZE],[SNZ+2.0,null],[SNZ+2.7,...NEAR],[G2,null],[G2+1.2,...MID],[ARR2-.8,null],[ARR2+.4,...BX],[LOOK,null],[LOOK+1.0,...UPV],[LOOK+2.6,null],[BAG+.4,...BX]];
  let blades=null, lastT=null;
  return { livePos:true, preHolds:[HW], hold:H0, holds:[HW,H0], t0:0, seconds:H0+1, hops:[HOP1,HOP2], shots, cam:1.3, mateCam:1.3, camF:1.7, squatStyle:'B', leanMax:.4,
    move, look, face, fx, hands, nod, lean, squat, jump, twist:{m:[],a:[]}, sway, run, stance:(k,t)=>E(ARR,ARR+.7,t)*(1-E(G2-.4,G2,t))+E(ARR2,ARR2+.7,t),
    build(S,H){ const P={sickle:sickle(), sheaf:[0,1,2].map(i=>bundle(i*7+1)), sacks:[0,1,2].map(()=>{ const g=flourSack(); g.visible=false; return g; }), bits:[], puff:[], nose:{}};
      S.add(P.sickle,...P.sheaf,...P.sacks); P.wheat=H.lot?.getObjectByName('收麥子'); P.box=H.lot?.getObjectByName('磨麵箱');
      const chaff=new THREE.MeshBasicMaterial({color:'#f2cd6a'}); for(let i=0;i<48;i++){ const q=new THREE.Mesh(new THREE.BoxGeometry(.012,.004,.004),chaff); q.visible=false; S.add(q); P.bits.push(q); }
      for(let i=0;i<60;i++){ const q=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:'#fffaf0',transparent:true,opacity:0,depthWrite:false})); q.visible=false; S.add(q); P.puff.push(q); }
      P.hint=null; return P; },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)); },
    props(t,H,K,P){ if(!PP().m?.on||!PP().a?.on) return; const lot=H.lot, S=H.S, T=H.t;
      /* 鐮刀 */
      P.sickle.visible=t>=HOP1+.55&&t<HOP2+.55; if(P.sickle.visible){ const p=H.palm('m',1), s=t>SQ?max(...CUTS.map(c=>IN(c-.3,c,c+.05,c+.45,t))):0; P.sickle.position.copy(p).y+=.02; P.sickle.rotation.set(0,H.pos('m',T).yaw-.4-s*.9,1.1*E(SQ,SQ+.6,t)*(1-E(UP,UP+.5,t)),'YXZ'); }
      /* 割過的麥子變矮、長回來在離開以後 */
      P.wheat?.userData.rows.forEach((r,j)=>r.forEach((c,n)=>{ const q=t-CUTS[j]-(n%6)*.03; c.cut=E(-.05,.2,q); c.tip=q>-.3&&q<2?.10*sin(q*22)*Math.exp(-max(0,q)*3):0; }));
      /* 三把麥子：割下來飛到 Avery 懷裡；分一把給市長（兩把）；倒進漏斗 */
      P.sheaf.forEach((o,j)=>{ const born=CUTS[j]+.2, mine=j>0?'m':'a', into=mine==='a'?PA+.45:PM+.45+(j-1)*.12; o.visible=t>born&&t<into+.45; if(!o.visible) return;
        const tk=tickle(t), inA=chest('a',(j-1)*.035+tk*sin(t*16)*.008,.36+j*.085+tk*.08,.30-tk*.04), from=V(CLUMP[j][0],.18,CLUMP[j][1]), u=E(born,born+.75,t); const p=from.clone().lerp(inA,u); p.y+=.12*sin(PI*u);
        if(mine==='m'&&t>SPLIT){ const q=chest('m',(j-1.5)*.10,.41,.30), w=E(SPLIT,SPLIT+.8,t); p.lerp(q,w); p.y+=.05*sin(PI*w); }
        const v=E(into,into+.4,t); if(v>0){ p.lerp(V(BOX[0],.25,BOX[1]),v); p.y+=.06*sin(PI*v); }
        o.position.copy(p); o.rotation.set(.25,0,(j-1)*.28+(t<born+.75?(1-u)*1.4:0)); o.scale.setScalar(1-.6*E(into+.2,into+.45,t)); });
      /* 麥屑 */
      P.bits.forEach((q,i)=>{ const j=i%3, sn=i>=18, c=sn?SNZ+.95:CUTS[j], u=(t-c-rnd(i)*(sn?.08:.15))/(sn?1.0:.8); q.visible=u>0&&u<1; if(!q.visible) return; const o=sn?H.front('a',0,.46,.28,T):V(CLUMP[j][0],.2,CLUMP[j][1]), s=sn?.55:.18; q.scale.setScalar(sn?2.4:1); q.position.set(o.x+(rnd(i+9)-.5)*s*u,o.y+(sn?(rnd(i+17)-.3)*.4*u:.14*u)-.2*u*u,o.z+(sn?(.15+.3*rnd(i+31))*u:(rnd(i+31)-.5)*.18*u)); q.rotation.set(u*7+i,u*5,i); });
      /* 麵粉袋：磨麵箱小口前一袋一袋鼓起來，最後抱起來 */
      P.sacks.forEach((o,j)=>{ const f=FILL[j]; o.visible=t>f-.35; if(!o.visible) return; const at=V(BOX[0],.048,BOX[1]+.16), park=V(BOX[0]-.14+j*.125,.046,BOX[1]+.29), mv=E(f+.6,f+.95,t), p=at.clone().lerp(park,j<2?mv:0);
        const y=E(f-.35,f+.55,t); o.scale.set(1,.3+.7*y,1); o.position.copy(p); o.position.y=.004+.046*(.3+.7*y); o.rotation.set(0,0,0);
        const w=E(TAKE+.15,TAKE+.85,t); if(w>0){ const q=j<2?chest('m',0,.31+j*.165,.34):chest('a',0,.37,.34); o.position.lerp(q,w); o.position.y+=.04*sin(PI*w); o.rotation.y=H.pos(j<2?'m':'a',T).yaw*w; } });
      /* 葉片越轉越快 */
      if(!blades&&lot) lot.traverse(o=>{ if(!blades&&/Blades/i.test(o.name)) blades=o; });
      const dt=lastT==null?0:max(0,min(.1,T-lastT)); lastT=T; if(blades) blades.rotation.z+=dt*5.5*IN(PA+.6,LOOK+1.2,PUFF,PUFF+1.5,t);
      /* 出粉、最後「噗」一團 */
      P.puff.forEach((q,i)=>{ let u=-1, o, r=0, sp=0; if(i<18){ const j=i%3, f=FILL[j]; u=((t*2.2+i*.17)%1); if(t<f-.35||t>f+.55) u=-1; o=V(BOX[0],.11,BOX[1]+.14); if(u>=0){ q.position.set(o.x+(rnd(i)-.5)*.02,o.y-.05*u,o.z+.02*u); r=.008; } }
          else { u=(t-PUFF-rnd(i)*.15)/1.3; if(u>0&&u<1){ const a=rnd(i+5)*PI*2, e=1-(1-u)*(1-u); sp=.05+.19*rnd(i+7); q.position.set(BOX[0]+cos(a)*sp*e,.16+.20*rnd(i+11)*e,BOX[1]+.20+sin(a)*sp*.7*e); r=.014+.030*u; } else u=-1; }
        q.visible=u>=0&&u<1; if(q.visible){ q.scale.setScalar(r); q.material.opacity=i<18?.95:.75*(1-u); } });
      /* 鼻尖白白的 */
      for(const k of ['m','a']){ let n=P.nose[k]; const head=PP()[k].head; if(!n&&t>PUFF+.2){ n=P.nose[k]=noseDot(head,k); } if(n) n.visible=t>PUFF+.2; }
      /* 風車的提示特效 */
      const at=T>=HW-.001&&H.holding&&!(H.goN>0); if(lot&&!P.hint&&t>HW-.2){ P.hint=makeHint({rect:[1.98,2.72,.05,.74],rad:.2,wide:.10,map:flat(.02)}); lot.add(P.hint.g); }
      if(P.hint){ const w=(H.goN>0)?1-E(HW,HW+.4,t):at?E(.2,1.3,H.hT||0):0; hintAt(P.hint,w,H.hT||0,(H.goN>0)?(t-HW)/.55:0); }
      if(t<H0) setMode(at&&!H.next?'mill':'');
    },
    end(H){ const P=H.props; if(!P) return; setMode(''); P.hint?.g.removeFromParent(); Object.values(P.nose).forEach(n=>n.removeFromParent()); const c=P.wheat?.userData.rows.flat().filter(p=>p.cut>0); if(c?.length){ c.forEach(p=>p.tip=0); let q=0; const id=setInterval(()=>{ q+=1/30; c.forEach(p=>p.cut=1-E(.8,2.6,q)); if(q>2.7) clearInterval(id); },33); } P.sacks.forEach(o=>o.visible=false); lastT=null; }
  };
}
/* 鼻尖：在頭的正前方找到臉的表面，點一小團白 */
function noseDot(head,k){ head.updateWorldMatrix(true,true); const inv=head.matrixWorld.clone().invert(), box=new THREE.Box3(), v=V(); let best=null;
  head.traverse(m=>{ if(!m.isMesh||!m.visible) return; const a=m.geometry.attributes.position, M=inv.clone().multiply(m.matrixWorld); for(let i=0;i<a.count;i++){ v.fromBufferAttribute(a,i).applyMatrix4(M); box.expandByPoint(v); } });
  const size=box.getSize(V()), c=box.getCenter(V()), y=box.min.y+size.y*(k==='m'?.34:.36), ray=new THREE.Raycaster(), from=V(c.x,y,box.max.z+size.z).applyMatrix4(head.matrixWorld), to=V(c.x,y,c.z).applyMatrix4(head.matrixWorld);
  ray.set(from,to.sub(from).normalize()); const L=[]; head.traverseVisible(o=>{ if(o.isMesh) L.push(o); }); const hit=ray.intersectObjects(L,false)[0];   // 只打網格：頭上有特效圖片（Sprite）時射線會出錯、整個畫面停住
  const p=hit?head.worldToLocal(hit.point.clone()):V(c.x,y,box.max.z*.9), r=size.x*.045, n=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),new THREE.MeshBasicMaterial({color:'#fffdf7'})); n.scale.set(1.25,.9,.55); n.position.copy(p); n.position.z+=r*.3; head.add(n); return n; }
const F=withCart(make,{o:[0,0],r:0,side:1,via:[[2.20,1.10],[1.92,1.68],[.45,1.66],[-.50,1.76],[-1.06,1.34]],mode:'flour',ownEntry:true,kind:'flour',items:P=>P.sacks,wide:.062,low:-.01});
export const WHEAT={xWheat:F};
