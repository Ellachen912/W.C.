/* 12-31 階段15-3 菜園澆水（家長同意的分鏡，第二版）：在入口點水井一下 → 小跑步到井邊 → 跳一下拿到澆水壺 → 在井邊小水桶裝水
   → 提壺到中間走道、面向鏡頭 → 兩人同一個動作把壺左右揮兩次，壺嘴噴出細密的短水花、泥土一塊一塊往外變深 → 彩虹、整園的菜輕輕彈一下 → 超開心、壺收掉、走出菜園。
   12-31 19:53 家長同意：裝水前市長先轉井上的轉把打水、倒進井邊水桶。
   舞台＝菜園座標（stage [0,0,0]）。只有菜園 Lv2。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { lag } from './vip_cart.js?v=water1231n';
const {E,IN,aside,PP,HH}=SHOPKIT, {sin,cos,PI,max,min,hypot,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), OUT={m:-1,a:1};
const JOG=.46, BUCKET=[1.02,-1.22], FILL={m:[1.26,-1.22],a:[.78,-1.22]}, CRANK=[1.76,-1.44], AXIS=[1.50,.505,-1.447], KNOB=.056, DRUM=[1.50,-1.785], SPRAY={m:[-.04,.77],a:[.64,.77]};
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

/* 井上的吊桶 */
function makePail(){ const g=new THREE.Group(), mk=c=>new THREE.MeshStandardMaterial({color:c,roughness:.7}), wood=mk('#b98555'), band=mk('#6f4a2e'),
  put=(geo,m,y,rx=0)=>{ const o=new THREE.Mesh(geo,m); o.position.y=y; o.rotation.x=rx; o.castShadow=true; g.add(o); return o; };
  put(new THREE.CylinderGeometry(.052,.043,.078,16),wood,0); put(new THREE.CylinderGeometry(.050,.050,.010,16),band,-.018); put(new THREE.CylinderGeometry(.055,.055,.010,16),band,.028);
  put(new THREE.CylinderGeometry(.045,.045,.004,16),mk('#8fd3ee'),.040); put(new THREE.TorusGeometry(.050,.004,6,16,PI),band,.038); g.visible=false; return g; }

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
  const P1={a:[AT.a,[-.36,1.96],...LEFT,FILL.a], m:[AT.m,...LEFT.slice(0,-1),[.55,-.90],[1.10,-.84],[1.58,-.95],[1.82,-1.18],CRANK]};
  for(const k in P1) P1[k]=even(P1[k]);
  const g1=lag(P1.a,P1.m,JOG), T1={a:len(P1.a)/JOG+.25, m:g1+len(P1.m)/JOG+.25}, S1={a:0,m:g1}, ARR=max(T1.a,T1.m);
  const CARRY=even([CRANK,[1.56,-1.26],FILL.m]);
  /* 打水：A0 握住轉把 → 轉 4 圈（吊桶升起）→ 提下吊桶 → 走到水桶旁倒進去 */
  const A0=ARR+.3, C0=A0+.6, C1=C0+4, LIFT=C1+1.5, WALK=LIFT+.95, POUR=WALK+len(CARRY)/.21+.25, PE=POUR+1.4;
  const turn=t=>{ const q=max(0,min(1,(t-C0)/(C1-C0))), r=.14, v=1/(1-r); return q<r?v*q*q/(2*r):q>1-r?1-v*(1-q)*(1-q)/(2*r):v*(q-r/2); };
  const knob=t=>{ const a=turn(t)*4*PI*2; return V(AXIS[0]+KNOB*sin(a),AXIS[1]-KNOB*cos(a),AXIS[2]); };
  const HOP1=PE+.6, CAN=HOP1+.65, SQ=HOP1+1.6, UP=SQ+2.8, G2=UP+2.0;
  const back=[[-.30,-.98],[-.78,-.66],[-.98,-.30],[-1.00,.45],[-.82,.77]];
  const P2={a:[FILL.a,[.50,-1.10],...back,[-.10,.77],SPRAY.a], m:[FILL.m,[1.02,-.90],[.55,-.96],...back,SPRAY.m]};
  for(const k in P2) P2[k]=even(P2[k]);
  const g2=lag(P2.a,P2.m,JOG), T2={a:G2+len(P2.a)/JOG+.25, m:G2+g2+len(P2.m)/JOG+.25}, S2={a:G2,m:G2+g2}, ARR2=max(T2.a,T2.m);
  const SW=ARR2+1.6, SWE=SW+4, RB=SW+5.0, JOY=RB+2.3, HOPE=JOY+2.7, SEC=HOPE+1.6;
  const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={}, twist={}, jump={}, W={m:[],a:[]}, runs={m:[],a:[]};
  /* 揮壺：左右的量（和身體轉的量同一條曲線） */
  const TW=[[SW,SW+.5,SWE-.5,SWE,.30],[SW+.5,SW+1.5,SW+1.5,SW+2.5,-.60],[SW+2.5,SW+3.5,SW+3.5,SWE,-.60]];
  const sx=t=>TW.reduce((s,[a,b,c,d,k])=>s+k*(E(a,b,t)-E(c,d,t)),0);
  for(const k of ['m','a']){ const o=OUT[k], m=k==='m', g=m?-1:1, yFill=g*1.15;   // 井邊兩人面對面（略朝鏡頭）
    move[k]=[[...AT[k],src[k][2]||0],{t0:S1[k],t1:T1[k],curve:P1[k],yaw:m?-PI/2:yFill,steady:true},
      ...(m?[[C1+.35,C1+1.0,...CRANK,-2.46],{t0:WALK,t1:POUR,curve:CARRY,yaw:yFill,steady:true}]:[]),[G2-.9,G2-.1,...FILL[k],m?-PI*.55:-.70,1],{t0:S2[k],t1:T2[k],curve:P2[k],yaw:0,steady:true}];
    runs[k].push([S1[k],T1[k]],[S2[k],T2[k]]);
    const bk=()=>V(BUCKET[0],.16,BUCKET[1]), veg=()=>V(m?-.20:.80,.25,1.20);
    const hole=()=>V(1.50,.42,-1.76);
    look[k]=[[0,null],...(m?[[A0-.2,()=>knob(HH().t)],[C1+.4,hole],[POUR,bk],[PE+.1,'mate']]:[[ARR+.1,hole],[C1+.6,'mate'],[LIFT,()=>HH().front('m',0,.45,0)],[POUR,bk],[PE+.1,'mate']]),[HOP1+1.1,bk],[UP+.5,'mate'],[G2,null],[ARR2+.2,'mate'],[SW-.3,null],[SW,()=>V(SPRAY[k][0]+sx(HH().t)*.9,.66,SPRAY[k][1]+2.4)],[SWE+.2,veg],[RB+1.2,'mate'],[JOY+1.0,()=>HH().front(k,0,.64,1.5)]];
    nod[k]=[[C1+.75,C1+1.0,C1+1.02,C1+1.3,.11],[ARR2+.5,ARR2+.75,ARR2+.77,ARR2+1.05,.11]];
    face[k]=[[0,'smile'],...(m?[[C0,'squeeze'],[C0+1.7,'blow'],[C0+2.5,'squeeze'],[C1+.1,'laugh'],[LIFT,'focus'],[WALK+.2,'proudSmile'],[POUR+.4,'focus'],[PE,'laugh']]
      :[[C0,'smile'],[C0+.9,'oh'],[C0+2.3,'laugh'],[C1+.1,'oh'],[C1+1.3,'laugh'],[WALK,'smile'],[POUR+.5,'oh'],[PE-.2,'laugh']]),[SQ+.5,'focus'],[UP+.4,'laugh'],[G2,'smile'],[SW,'laugh'],[SWE+.2,'smile'],[RB+1.2,'laugh'],[HOPE,'smile']];
    fx[k]=[...(m?[[C1+.5,'laugh'],[PE+.05,'flower']]:[[C0+.9,'ask',[]],[C1+.15,'exclaim',[]],[PE+.05,'flower']]),[UP+.9,'sun'],[RB,'rainbow'],[JOY,'joystar',[]]];
    squat[k]=[[SQ,SQ+.8,UP,UP+.7,m?.55:.40],[UP+.8,UP+1.05,UP+1.15,UP+1.5,.16]];   // 裝滿變重，身體往下沉一點再提穩
    lean[k]=[...(m?[[C0-.3,C0,C1,C1+.4,.13],[POUR-.1,POUR+.3,PE-.3,PE+.1,.14]]:[[ARR+.2,ARR+.8,C1-.2,C1+.3,.18]]),[SQ+.3,SQ+1.0,UP,UP+.6,.16],[SW,SW+.4,SWE-.4,SWE,-.05]]; twist[k]=TW;
    jump[k]=[[JOY+.1,JOY+.35,JOY+.4,JOY+.65,.55],[JOY+.9,JOY+1.15,JOY+1.2,JOY+1.45,.55]];
    /* 手：兩手握提把。i=0 在自己的左邊 */
    hands[k]=[0,1].map(i=>{ const d=i?-1:1, q=()=>HH().t;
      const carry=()=>HH().front(k,d*.080,.345,.235,q()), fill=()=>V(BUCKET[0]-g*.078+d*.010,.228,BUCKET[1]-g*d*.036),
        swing=()=>{ const t=q(), x=sx(t)*.50; return HH().front(k,x+d*.074,.56,.23,t); };
      /* 市長兩手握轉把 → 提吊桶 → 倒水 */
      const grip=()=>knob(q()).add(V(.008,0,d*.022)), hold=()=>pailAt(q()).add(V(d*.0,.052,d*.048)),
        well=m?[[A0-.3,C0-.05,grip],[C1+.1,C1+.6,null],[LIFT,LIFT+.6,hold],[PE,PE+.45,null]]:[];
      return [...well,[CAN-.35,CAN+.1,carry],[SQ+.15,SQ+1.2,fill],[UP,UP+.95,carry],[SW-.5,SW,swing],[SWE,SWE+.6,carry],[HOPE+.35,HOPE+.8,null]]; });
    /* 先到的人搖晃等 */
    if(T1[k]<ARR-.8) W[k].push([T1[k],ARR]); if(T2[k]<ARR2-.8) W[k].push([T2[k],ARR2]); }
  W.a.push([C0,C1]);
  /* 吊桶的位置（菜園座標） */
  const pailAt=t=>{ if(t<LIFT+.15) return V(DRUM[0],.11+.28*turn(t),DRUM[1]);
    const inHand=HH().front('m',0,.335,.24,t);
    if(t<WALK){ const u=E(LIFT+.15,WALK,t), a=(1-u)*(1-u), b=2*u*(1-u), c=u*u; return V(a*DRUM[0]+b*1.66+c*inHand.x,a*.42+b*.72+c*inHand.y,a*DRUM[1]+b*-1.66+c*inHand.z); }
    const over=V(BUCKET[0]+.075,.275,BUCKET[1]), u=E(POUR-.05,POUR+.4,t)*(1-E(PE-.25,PE+.15,t)); return inHand.lerp(over,u); };
  const sway=(k,t)=>{ for(const [a,b] of W[k]) if(t>a&&t<b) return [IN(a,a+.4,b-.4,b,t),t-a]; return null; };
  const run=(k,t)=>{ for(const [a,b] of runs[k]) if(t>a&&t<b) return IN(a,a+.30,b-.45,b-.05,t); return 0; };
  const WELL=[[1.30,.38,-1.40],-20,24,1.35,1.15], ALL=[[.38,.30,.72],0,31,1.95,1.6];
  const prev=globalThis.__shot;
  return { livePos:true, hold:0, holds:[], t0:0, seconds:SEC, hops:[HOP1], hopEnd:HOPE, jupKeep:true, cam:1.3, mateCam:1.3, camF:1.7, squatStyle:'B', leanMax:.4, move, look, face, fx, hands, nod, lean, squat, twist, jump, sway, run, stance:(k,t)=>E(ARR,ARR+.7,t)*(1-E(G2-.4,G2,t))*(k==='m'?1-IN(WALK-.2,WALK,POUR,POUR+.2,t):1)+E(ARR2,ARR2+.7,t),
    elbowPole:(k,t,i)=>V((i?-1:1)*1,-.6,-.35),
    build(S,H){ const P={cans:{m:makeCan(1),a:makeCan(.84)},veil:[],rings:[],drop:null,B:null};
      S.add(P.cans.m,P.cans.a);
      P.pail=makePail(); S.add(P.pail);
      P.crank=H.lot?.getObjectByName('水井轉把'); P.rope=H.lot?.getObjectByName('水井繩子'); P.tub=H.lot?.getObjectByName('井邊水面');
      /* 吊桶滴水、倒水的水流 */
      const wm=new THREE.MeshBasicMaterial({color:'#8fd2fb',transparent:true,opacity:.9,depthWrite:false});
      P.drips=[0,1,2,3,4].map(()=>{ const q=new THREE.Mesh(new THREE.SphereGeometry(.009,8,6),wm); q.visible=false; S.add(q); return q; });
      P.pour=new THREE.Mesh(new THREE.CylinderGeometry(.009,.016,1,8),wm); P.pour.visible=false; S.add(P.pour);
      /* 泥土一塊一塊變深：從兩人腳邊往外傳到整個菜園；濕的土上閃幾點水光（照 12-31 家長給的參考影片） */
      const glint=new THREE.MeshBasicMaterial({color:'#eefaff',transparent:true,opacity:.9,depthWrite:false}), gg=new THREE.OctahedronGeometry(1);
      for(const [a,b,c,d] of BEDS){ const nx=10, w=(b-a-.14)/nx, h=d-c-.13;
        for(let j=0;j<nx;j++){ const x=a+.07+w*(j+.5), z=(c+d)/2, m=new THREE.MeshBasicMaterial({color:'#2a1608',transparent:true,opacity:0,depthWrite:false}), q=new THREE.Mesh(new THREE.PlaneGeometry(w,h),m);
          q.rotation.x=-PI/2; q.position.set(x,SOIL,z); S.add(q);
          const dist=min(...Object.values(SPRAY).map(p=>hypot(p[0]-x,p[1]-z))), n=P.veil.length, dots=[0,1].map(i=>{ const g=new THREE.Mesh(gg,glint); g.position.set(x+(rnd(n*2+i)-.5)*w*.8,SOIL+.008,z+(rnd(n*2+i+500)-.5)*h*.8); g.visible=false; S.add(g); return g; });
          P.veil.push({m,dist,dots}); } }
      /* 水桶水面的小水波 */
      for(let i=0;i<2;i++){ const q=new THREE.Mesh(new THREE.RingGeometry(.84,1,28),new THREE.MeshBasicMaterial({color:'#eefaff',transparent:true,opacity:0,depthWrite:false,side:THREE.DoubleSide})); q.rotation.x=-PI/2; q.position.set(BUCKET[0],.14,BUCKET[1]); q.visible=false; S.add(q); P.rings.push(q); }
      /* 小雨 */
      const N=1600, drop=new THREE.InstancedMesh(new THREE.SphereGeometry(1,6,5),new THREE.MeshBasicMaterial({color:'#b4e1ff',transparent:true,opacity:.9,depthWrite:false}),N); drop.frustumCulled=false; S.add(drop); P.drop=drop; P.N=N; P.org=[];
      if(H.lot) P.B=bouncer(H.lot);
      return P; },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.5,t))); },
    props(t,H,K,P){ if(!PP().m?.on||!PP().a?.on) return; const S=H.S;
      /* 澆水壺掛在兩手中間 */
      for(const k of ['m','a']){ const c=P.cans[k], on=t>=CAN&&t<HOPE+.65; c.visible=on; if(!on) continue; c.position.copy(H.palms(k)); c.position.y+=.006+.055*IN(SW-.4,SW,SWE,SWE+.4,t);   // 澆水時壺舉高，水才有得往下掉
        const e=new THREE.Euler().setFromQuaternion(PP()[k].body.getWorldQuaternion(new THREE.Quaternion()),'YXZ'); /* 澆水時壺嘴朝外、跟著揮的方向轉 */
        c.rotation.set(.70*IN(SW-.2,SW+.3,SWE-.2,SWE+.3,t),e.y-S.rotation.y+sx(t)*2.6,0,'YXZ'); c.updateWorldMatrix(true,true); }
      /* 打水：轉把轉、繩子跟著收、吊桶升起來、提下來倒進水桶 */
      const a=turn(t)*4*PI*2, pail=pailAt(t), tilt=E(POUR+.3,POUR+.65,t)*(1-E(PE-.4,PE-.1,t));
      if(P.crank) P.crank.rotation.z=a;
      if(P.rope){ const top=1.116*.43078+.0031, end=t<LIFT+.15?pail.y+.082:.40; P.rope.scale.y=max(.04,(top-end)/(top-.022)); }
      P.pail.visible=t<PE+.3; if(P.pail.visible){ P.pail.position.copy(pail); P.pail.rotation.set(0,0,tilt*1.45); }
      P.drips.forEach((q,i)=>{ const u=((t*1.6+i*.21)%1), on=t>C1-.3&&t<LIFT+.5; q.visible=on; if(on) q.position.set(pail.x+(i-2)*.014,pail.y-.045-.16*u*u,pail.z+((i%2)-.5)*.03); });
      const flow=t>POUR+.5&&t<PE-.3; P.pour.visible=flow; if(flow){ const x=pail.x-.055, y=pail.y-.01, w=P.tub?P.tub.position.y:.14, h=y-w; P.pour.position.set(x-.008,w+h/2,pail.z); P.pour.scale.set(1,h,1); }
      /* 水面從桶底慢慢升上來；裝滿兩壺後低一點 */
      if(P.tub){ const u=E(POUR+.55,PE-.2,t), h=.082+.060*u-.025*E(SQ+1.0,UP,t), r=.094+(h-.07)*.12; P.tub.visible=t>POUR+.55; P.tub.position.y=h; P.tub.scale.setScalar(r/.103); }
      /* 水波 */
      P.rings.forEach((q,i)=>{ const on=(t>SQ+1.0&&t<UP+.6)||(t>POUR+.55&&t<PE); q.visible=on; if(!on) return; const u=(t*.9+i*.5)%1; q.position.y=P.tub?P.tub.position.y+.004:.14; q.scale.setScalar(.025+.07*u); q.material.opacity=.8*(1-u); });
      /* 澆水（12-31 20:49 家長：像泡泡、沒重量 → 壺舉高、壺嘴朝下，水照重量往下掉，落地濺一下） */
      const D=new THREE.Object3D(), N=P.N, T0=SW+.15, T1=SWE-.1, G=3.2, UPY=V(0,1,0);
      const inBed=(x,z)=>BEDS.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d);
      if(t<T0) P.org.length=0;
      for(let i=0;i<N;i++){ const k=i%2?'a':'m', born=T0+(T1-T0)*i/N, u=t-born;
        let o=P.org[i];
        if(!o&&u>0&&u<1.0){ const c=P.cans[k], tip=S.worldToLocal(c.localToWorld(V(0,-.0175,.108))), to=S.worldToLocal(c.localToWorld(V(0,.4825,.974))),
            v=to.sub(tip).normalize().applyAxisAngle(UPY,(rnd(i+1000)-.5)*.80); v.y+=(rnd(i+2000)-.5)*.34; v.multiplyScalar(.62+.48*rnd(i+3000));
          let ground=.072, T=0; for(let n=0;n<2;n++){ T=(v.y+Math.sqrt(v.y*v.y+2*G*max(0,tip.y-ground)))/G; ground=inBed(tip.x+v.x*T,tip.z+v.z*T)?SOIL+.012:.072; }
          o=P.org[i]={p:tip,v,T}; }
        if(o&&u>0&&u<o.T){ const vy=o.v.y-G*u, dir=V(o.v.x,vy,o.v.z), sp=dir.length();   // 掉越快拉越長
          D.position.set(o.p.x+o.v.x*u,o.p.y+o.v.y*u-G*u*u/2,o.p.z+o.v.z*u); D.quaternion.setFromUnitVectors(UPY,dir.normalize()); const w=.0058+.0036*rnd(i+4000); D.scale.set(w,w*(1.2+sp*1.3),w); }
        else if(o&&u>=o.T&&u<o.T+.16){ const q=(u-o.T)/.16;   // 落地水花
          D.position.set(o.p.x+o.v.x*o.T,o.p.y+o.v.y*o.T-G*o.T*o.T/2,o.p.z+o.v.z*o.T); D.quaternion.identity(); const r=(.008+.022*q)*(i%3?0:1)+1e-6; D.scale.set(r,.003*(1-q)+1e-6,r); }
        else D.scale.setScalar(1e-6);
        D.updateMatrix(); P.drop.setMatrixAt(i,D.matrix); }
      P.drop.instanceMatrix.needsUpdate=true; P.drop.visible=t>T0&&t<T1+1;
      { const fade=1-E(SEC-1.6,SEC-.1,t); P.veil.forEach((v,n)=>{ const t0=SW+.55+min(1,v.dist/1.55)*3.1, u=E(t0,t0+.35,t);
          v.m.opacity=.40*u*fade; v.dots.forEach((g,i)=>{ const k=max(0,sin((t-t0)*7+n*1.7+i*2.9)), on=t>t0&&t<RB+1.2; g.visible=on&&k>.3; if(g.visible) g.scale.setScalar(.009*k); }); }); }
      if(P.B) P.B.U.wt.value=t-RB;
      /* 鏡頭：跟著人跑；井邊靠近；澆水時看整個菜園 */
      const mid=V().addVectors(PP().m.out.obj.position,PP().a.out.obj.position).multiplyScalar(.5), L=H.lot; if(!L) return; const q=L.worldToLocal(mid), F=[[q.x,.28,q.z],0,30,1.7,1.35];
      const mix=(A,B,u)=>[A[0].map((v,i)=>v+(B[0][i]-v)*u),...[1,2,3,4].map(i=>A[i]+(B[i]-A[i])*u)];
      let Z=prev?mix(prev,F,E(0,1.6,t)):F; Z=mix(Z,WELL,E(ARR-1.6,ARR+.4,t)); Z=mix(Z,F,E(G2-.2,G2+1.0,t)); Z=mix(Z,ALL,E(ARR2-1.0,SW-.2,t)); globalThis.__shot=Z;
      const c=globalThis.__actClose??={k:0,at:V()}, f=L.localToWorld(V(0,0,1)).sub(L.localToWorld(V())); c.cine=1; c.front=1; c.k=1-E(SEC-1.0,SEC-.1,t); c.at=L.localToWorld(V(...Z[0])); c.yaw=Math.atan2(f.x,f.z)+Z[1]*PI/180; c.el=Z[2]*PI/180; c.w=Z[3]; c.h=Z[4]; },
    end(H){ const P=H.props; P?.B?.off(); if(P?.crank) P.crank.rotation.z=0; if(P?.rope) P.rope.scale.y=1; if(P?.tub){ P.tub.visible=false; P.tub.scale.setScalar(1); } const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; }
      if(H.t>HOPE) for(const k of ['m','a']) if(PP()[k]) PP()[k].out.obj.userData.actExit=[[-.82,.77],[-1.05,1.00],[-1.06,1.50],[-.50,2.25],[0,2.95]]; }
  }; };
water.soft=true;
export const WATER={xWater:water};
