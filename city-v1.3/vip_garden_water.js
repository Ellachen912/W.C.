/* 12-31 階段15-3 菜園澆水（家長同意的分鏡，第二版）：在入口點水井一下 → 小跑步到井邊 → 跳一下拿到澆水壺 → 在井邊小水桶裝水
   → 提壺到中間走道、面向鏡頭 → 兩人同一個動作把壺左右揮兩次，水像小雨落到整個菜園 → 彩虹、整園的菜輕輕彈一下 → 超開心、壺收掉、走出菜園。
   舞台＝菜園座標（stage [0,0,0]）。只有菜園 Lv2。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { lag } from './vip_cart.js?v=water1231c';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min,hypot,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), OUT={m:-1,a:1};
const JOG=.46, BUCKET=[1.50,-1.22], FILL={m:[1.27,-1.22],a:[1.73,-1.22]}, SPRAY={m:[-.04,.77],a:[.64,.77]};
/* 四塊土（菜園座標）：番茄、紅蘿蔔、南瓜＋茄子 */
const BEDS=[[-.55,2.05,.06,.56],[-.55,2.05,-.59,-.09],[-.55,2.05,.95,1.45]], SOIL=.162;
/* 走的長度照彎曲後的實際路線算（折線會少算，跑起來太快） */
const len=L=>{ const c=new THREE.CatmullRomCurve3(L.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'centripetal'); c.arcLengthDivisions=120; return c.getLength(); };
/* 把路線重新切成一樣長的小段，跑的速度才會平均 */
const even=L=>{ const c=new THREE.CatmullRomCurve3(L.map(([x,z])=>new THREE.Vector3(x,0,z)),false,'centripetal'); c.arcLengthDivisions=2000; return c.getSpacedPoints(Math.ceil(c.getLength()/.22)).map(v=>[v.x,v.z]); };
const rnd=i=>{ const x=sin(i*127.1+311.7)*43758.5453; return x-Math.floor(x); };

/* 菜輕輕彈一下：不動模型，只在演的時候讓土面以上的頂點往上撐一下（由近到遠） */
function bouncer(lot){ const U={wt:{value:-9}}, saved=[], inv=lot.matrixWorld.clone().invert(), box=new THREE.Box3();
  lot.updateMatrixWorld(true);
  lot.traverse(o=>{ if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||Array.isArray(o.material)||!o.material.isMeshStandardMaterial) return;
    o.geometry.computeBoundingBox(); const M=inv.clone().multiply(o.matrixWorld); box.copy(o.geometry.boundingBox).applyMatrix4(M);
    if(box.max.y<.18||box.max.x<-.65||box.min.x>2.15||box.max.z<-.65||box.min.z>1.5) return;
    const old=o.material, m=old.clone(), toLot={value:M}, back={value:M.clone().invert()};
    m.onBeforeCompile=s=>{ s.uniforms.wt=U.wt; s.uniforms.toLot=toLot; s.uniforms.fromLot=back;
      s.vertexShader='uniform float wt; uniform mat4 toLot; uniform mat4 fromLot;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
      { vec3 q=(toLot*vec4(transformed,1.)).xyz;
        if(q.x>-.62&&q.x<2.12&&q.z>-.66&&q.z<1.5&&q.y>.165&&q.y<.8){ float u=clamp((wt-(1.5-q.z)*.32)/.7,0.,1.); float k=sin(u*6.2831853)*(1.-u);
          transformed+=(fromLot*vec4(0.,(q.y-.165)*.22*k,0.,0.)).xyz; } }`); };
    m.customProgramCacheKey=()=>'vipWaterBounce'; o.material=m; saved.push([o,old,m]); });
  return { U, off(){ for(const [o,old,m] of saved){ if(o.material===m) o.material=old; m.dispose(); } saved.length=0; } }; }

function makeCan(s){ const g=new THREE.Group(), mk=c=>new THREE.MeshStandardMaterial({color:c,roughness:.55,metalness:.1}), body=mk('#5aa9d6'), trim=mk('#f4f1e6'),
  put=(geo,m,x,y,z,rx=0,rz=0)=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.rotation.set(rx,0,rz); o.castShadow=true; g.add(o); return o; };
  put(new THREE.CylinderGeometry(.044,.051,.078,18),body,0,-.055,0); put(new THREE.TorusGeometry(.044,.0055,6,18),trim,0,-.020,0,PI/2);
  put(new THREE.CylinderGeometry(.006,.006,.092,8),trim,0,0,0,0,PI/2); for(const i of [-1,1]) put(new THREE.CylinderGeometry(.005,.005,.026,8),trim,i*.036,-.012,0);
  put(new THREE.CylinderGeometry(.008,.012,.078,10),body,0,-.042,.064,1.05); put(new THREE.CylinderGeometry(.019,.010,.018,12),trim,0,-.022,.099,1.05);
  g.scale.setScalar(s); g.visible=false; return g; }

const water=()=>{ const src=globalThis.__actFrom||{m:[-.18,0,0],a:[.17,.02,0]};
  const AT={m:[src.m[0],src.m[1]],a:[src.a[0],src.a[1]]};
  /* 走道：左邊繞到紅蘿蔔後面，再到井邊 */
  const LEFT=[[-.86,1.72],[-1.06,1.30],[-1.04,.55],[-1.02,-.10],[-.96,-.40],[-.78,-.66],[-.30,-.98],[.55,-1.14]];
  const P1={a:[AT.a,[-.36,1.96],...LEFT,[1.00,-.92],[1.52,-.86],[1.88,-1.02],[1.93,-1.20],FILL.a], m:[AT.m,...LEFT,FILL.m]};
  for(const k in P1) P1[k]=even(P1[k]);
  const g1=lag(P1.a,P1.m,JOG), T1={a:len(P1.a)/JOG+.25, m:g1+len(P1.m)/JOG+.25}, S1={a:0,m:g1}, ARR=max(T1.a,T1.m);
  const HOP1=ARR+.9, CAN=HOP1+.65, SQ=HOP1+1.6, UP=SQ+2.8, G2=UP+2.0;
  const back=[[-.30,-.98],[-.78,-.66],[-.98,-.30],[-1.00,.45],[-.82,.77]];
  const P2={a:[FILL.a,[1.58,-.92],[1.27,-.84],[.90,-.98],[.55,-1.14],...back,[-.10,.77],SPRAY.a], m:[FILL.m,[.55,-1.14],...back,SPRAY.m]};
  for(const k in P2) P2[k]=even(P2[k]);
  const g2=lag(P2.a,P2.m,JOG), T2={a:G2+len(P2.a)/JOG+.25, m:G2+g2+len(P2.m)/JOG+.25}, S2={a:G2,m:G2+g2}, ARR2=max(T2.a,T2.m);
  const SW=ARR2+1.6, SWE=SW+4, RB=SW+5.0, JOY=RB+2.3, HOPE=JOY+2.7, SEC=HOPE+1.6;
  const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={}, twist={}, jump={}, W={m:[],a:[]}, runs={m:[],a:[]};
  /* 揮壺：左右的量（和身體轉的量同一條曲線） */
  const TW=[[SW,SW+.5,SWE-.5,SWE,.30],[SW+.5,SW+1.5,SW+1.5,SW+2.5,-.60],[SW+2.5,SW+3.5,SW+3.5,SWE,-.60]];
  const sx=t=>TW.reduce((s,[a,b,c,d,k])=>s+k*(E(a,b,t)-E(c,d,t)),0);
  for(const k of ['m','a']){ const o=OUT[k], m=k==='m', g=m?1:-1, yFill=g*1.15;   // 井邊兩人面對面（略朝鏡頭）
    move[k]=[[...AT[k],src[k][2]||0],{t0:S1[k],t1:T1[k],curve:P1[k],yaw:yFill,steady:true},[G2-.9,G2-.1,...FILL[k],m?-PI*.55:-.70,1],{t0:S2[k],t1:T2[k],curve:P2[k],yaw:0,steady:true}];
    runs[k].push([S1[k],T1[k]],[S2[k],T2[k]]);
    const bk=()=>V(BUCKET[0],.16,BUCKET[1]), veg=()=>V(m?-.20:.80,.25,1.20);
    look[k]=[[0,null],[ARR+.1,'mate'],[HOP1+1.1,bk],[UP+.5,'mate'],[G2,null],[ARR2+.2,'mate'],[SW-.3,null],[SW,()=>V(SPRAY[k][0]+sx(HH().t)*.9,.66,SPRAY[k][1]+2.4)],[SWE+.2,veg],[RB+1.2,'mate'],[JOY+1.0,()=>HH().front(k,0,.64,1.5)]];
    nod[k]=[[ARR+.35,ARR+.6,ARR+.62,ARR+.9,.11],[ARR2+.5,ARR2+.75,ARR2+.77,ARR2+1.05,.11]];
    face[k]=[[0,'smile'],[SQ+.5,'focus'],[UP+.4,'laugh'],[G2,'smile'],[SW,'laugh'],[SWE+.2,'smile'],[RB+1.2,'laugh'],[HOPE,'smile']];
    fx[k]=[[UP+.9,'sun'],[RB,'rainbow'],[JOY,'joystar',[]]];
    squat[k]=[[SQ,SQ+.8,UP,UP+.7,m?.55:.40],[UP+.8,UP+1.05,UP+1.15,UP+1.5,.16]];   // 裝滿變重，身體往下沉一點再提穩
    lean[k]=[[SQ+.3,SQ+1.0,UP,UP+.6,.16],[SW,SW+.4,SWE-.4,SWE,.10]]; twist[k]=TW;
    jump[k]=[[JOY+.1,JOY+.35,JOY+.4,JOY+.65,.55],[JOY+.9,JOY+1.15,JOY+1.2,JOY+1.45,.55]];
    /* 手：兩手握提把。i=0 在自己的左邊 */
    hands[k]=[0,1].map(i=>{ const d=i?-1:1, q=()=>HH().t;
      const carry=()=>HH().front(k,d*.080,.345,.235,q()), fill=()=>V(BUCKET[0]-g*.10+d*.012,.235,BUCKET[1]-g*d*.040),
        swing=()=>{ const t=q(), x=sx(t)*.30; return HH().front(k,x+d*.078,.43+abs(x)*.30,.28,t); };
      return [[CAN-.35,CAN+.1,carry],[SQ+.15,SQ+1.2,fill],[UP,UP+.95,carry],[SW-.5,SW,swing],[SWE,SWE+.6,carry],[HOPE+.35,HOPE+.8,null]]; });
    /* 先到的人搖晃等 */
    if(T1[k]<ARR-.8) W[k].push([T1[k],ARR]); if(T2[k]<ARR2-.8) W[k].push([T2[k],ARR2]); }
  const sway=(k,t)=>{ for(const [a,b] of W[k]) if(t>a&&t<b) return [IN(a,a+.4,b-.4,b,t),t-a]; return null; };
  const run=(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.30,b-.45,b-.05,t); return 0; };
  const WELL=[[1.48,.30,-1.30],0,26,1.35,1.05], ALL=[[.45,.34,.55],0,32,2.6,2.2];
  const prev=globalThis.__shot;
  return { livePos:true, hold:0, holds:[], t0:0, seconds:SEC, hops:[HOP1], hopEnd:HOPE, jupKeep:true, cam:1.3, mateCam:1.3, camF:1.7, squatStyle:'B', leanMax:.4, move, look, face, fx, hands, nod, lean, squat, twist, jump, sway, run, stance:(k,t)=>E(ARR,ARR+.7,t)*(1-E(G2-.4,G2,t))+E(ARR2,ARR2+.7,t),
    elbowPole:(k,t,i)=>V((i?-1:1)*1,-.6,-.35),
    build(S,H){ const P={cans:{m:makeCan(1),a:makeCan(.84)},veil:[],rings:[],drop:null,B:null};
      S.add(P.cans.m,P.cans.a);
      /* 泥土變深 */
      const veil=new THREE.MeshBasicMaterial({color:'#2a1608',transparent:true,opacity:0,depthWrite:false});
      for(const [a,b,c,d] of BEDS){ const q=new THREE.Mesh(new THREE.PlaneGeometry(b-a-.04,d-c-.04),veil); q.rotation.x=-PI/2; q.position.set((a+b)/2,SOIL,(c+d)/2); S.add(q); P.veil.push(q); }
      /* 水桶水面的小水波 */
      for(let i=0;i<2;i++){ const q=new THREE.Mesh(new THREE.RingGeometry(.84,1,28),new THREE.MeshBasicMaterial({color:'#eefaff',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide})); q.rotation.x=-PI/2; q.position.set(BUCKET[0],.166,BUCKET[1]); q.visible=false; S.add(q); P.rings.push(q); }
      /* 小雨 */
      const N=600, drop=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,5),new THREE.MeshBasicMaterial({color:'#8fd2fb',transparent:true,opacity:.9,depthWrite:false}),N); drop.frustumCulled=false; S.add(drop); P.drop=drop; P.N=N; P.org=[];
      if(H.lot) P.B=bouncer(H.lot);
      return P; },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.5,t))); },
    props(t,H,K,P){ if(!PP().m?.on||!PP().a?.on) return; const S=H.S;
      /* 澆水壺掛在兩手中間 */
      for(const k of ['m','a']){ const c=P.cans[k], on=t>=CAN&&t<HOPE+.65; c.visible=on; if(!on) continue; c.position.copy(H.palms(k)); c.position.y+=.006;
        const e=new THREE.Euler().setFromQuaternion(PP()[k].body.getWorldQuaternion(new THREE.Quaternion()),'YXZ'); /* 澆水時壺嘴朝外、跟著揮的方向轉 */
        c.rotation.set(.10*IN(SW-.2,SW+.3,SWE-.2,SWE+.3,t),e.y-S.rotation.y+sx(t)*1.9,0,'YXZ'); c.updateWorldMatrix(true,true); }
      /* 水波 */
      P.rings.forEach((q,i)=>{ const on=t>SQ+1.0&&t<UP+.6; q.visible=on; if(!on) return; const u=(t*.9+i*.5)%1; q.scale.setScalar(.025+.07*u); q.material.opacity=.8*(1-u); });
      /* 小雨：每一滴都從「那一刻的壺嘴」沿壺嘴方向噴出去，再拋成弧線落到菜園（12-31 家長：水要從出水口出來） */
      const D=new THREE.Object3D(), N=P.N, T0=SW+.15, T1=SWE-.1, FL=1.15;
      if(t<T0) P.org.length=0;
      for(let i=0;i<N;i++){ const k=i%2?'a':'m', born=T0+(T1-T0)*i/N, u=(t-born)/FL; let r=0;
        if(u>0&&u<1){ let o=P.org[i];
          if(!o){ const c=P.cans[k], tip=S.worldToLocal(c.localToWorld(V(0,-.0175,.108))), to=S.worldToLocal(c.localToWorld(V(0,.4825,.974))), B=BEDS[Math.floor(rnd(i)*3)], half=k==='m'?0:1, mid=(B[0]+B[1])/2;
            o=P.org[i]={p:tip,d:to.sub(tip).normalize(),x:(half?mid-.15:B[0])+rnd(i+1000)*(B[1]-B[0]+.30)/2, z:B[2]+rnd(i+2000)*(B[3]-B[2]), h:1.30+.30*rnd(i+3000)}; }
          const q=1-u, a=q*q*q, b=3*q*q*u, c=3*q*u*u, e=u*u*u, side=OUT[k]*.30;
          D.position.set(a*o.p.x+b*(o.p.x+o.d.x*.42+side*.5)+c*(o.x+side)+e*o.x, a*o.p.y+b*(o.p.y+o.d.y*.42+.16)+c*o.h+e*.20, a*o.p.z+b*(o.p.z+o.d.z*.42)+c*(o.z+.10)+e*o.z);
          r=.0125*min(1,.45+u*5); D.scale.set(r,r*1.7,r); }
        else D.scale.setScalar(1e-6);
        D.updateMatrix(); P.drop.setMatrixAt(i,D.matrix); }
      P.drop.instanceMatrix.needsUpdate=true; P.drop.visible=t>T0&&t<T1+FL;
      P.veil[0].material.opacity=.34*E(SW+1.2,SWE+.6,t)*(1-E(SEC-1.6,SEC-.1,t));
      if(P.B) P.B.U.wt.value=t-RB;
      /* 鏡頭：跟著人跑；井邊靠近；澆水時看整個菜園 */
      const mid=V().addVectors(PP().m.out.obj.position,PP().a.out.obj.position).multiplyScalar(.5), L=H.lot; if(!L) return; const q=L.worldToLocal(mid), F=[[q.x,.28,q.z],0,30,1.7,1.35];
      const mix=(A,B,u)=>[A[0].map((v,i)=>v+(B[0][i]-v)*u),...[1,2,3,4].map(i=>A[i]+(B[i]-A[i])*u)];
      let Z=prev?mix(prev,F,E(0,1.6,t)):F; Z=mix(Z,WELL,E(ARR-1.6,ARR+.4,t)); Z=mix(Z,F,E(G2-.2,G2+1.0,t)); Z=mix(Z,ALL,E(ARR2-1.0,SW-.2,t)); globalThis.__shot=Z;
      const c=globalThis.__actClose??={k:0,at:V()}, f=L.localToWorld(V(0,0,1)).sub(L.localToWorld(V())); c.cine=1; c.front=1; c.k=1-E(SEC-1.0,SEC-.1,t); c.at=L.localToWorld(V(...Z[0])); c.yaw=Math.atan2(f.x,f.z)+Z[1]*PI/180; c.el=Z[2]*PI/180; c.w=Z[3]; c.h=Z[4]; },
    end(H){ const P=H.props; P?.B?.off(); const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; }
      if(H.t>HOPE) for(const k of ['m','a']) if(PP()[k]) PP()[k].out.obj.userData.actExit=[[-.82,.77],[-1.05,1.00],[-1.06,1.50],[-.50,2.25],[0,2.95]]; }
  }; };
water.soft=true;
export const WATER={xWater:water};
