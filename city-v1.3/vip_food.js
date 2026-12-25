/* 12-25 美食組（家長 13:51 同意的分鏡）：冰淇淋店 xFoodIce、甜甜圈店 xFoodDonut。
   共同：門口對看點頭 → 小跑進店 → 各拿一份走出來 → Avery 秀、市長秀 → 每間店自己的情節 → 開心 → 跳一下，食物消失。
   冰淇淋：一起咬一口 → 好冰！縮一下 → 一手捧臉，左右腳輪流跳、轉一圈，小雪花一閃一閃 → 大笑。
   甜甜圈：舉在眼前從洞裡看 → 兩人一起往左、往右大大歪身體，都錯過 → 看到了！往後跳 → 笑、一起咬一大口。
   引擎 vip_xmas_acts.js；走路、鏡頭、腳的高度和購物組共用 vip_shop.js；食物 vip_food_props.js；站位 visits/shop-acts.js。 */
import * as THREE from 'three';
import { makeFood, makeFlakes } from './vip_food_props.js?v=fd1';
import { visitDoorFor, approachVisitDoor } from './visit-doors.js?v=fd1';
import { SHOPKIT } from './vip_shop.js?v=fd1';
const {sin,cos,PI,min,max,hypot,abs}=Math, {E,IN,SC,OUT,GAP,HH,PP,secs,dir,near,IN_SPD,OUT_SPD,heights,fade,aside,closeCam}=SHOPKIT, V=(x,y,z)=>new THREE.Vector3(x,y,z);
const KIND={ ice:{m:'lavCone',a:'berryCone',size:1.55}, donut:{m:'marshDonut',a:'berryDonut',size:1.55} };

function foodAct(kind){
  const ice=kind==='ice', Z=KIND[kind].size;
  const def=info=>{
    const at={m:[-GAP,0],a:[GAP,0]}, W={}, WI=info.from, rev=L=>[...L].reverse(); for(const k of ['m','a']) W[k]=[at[k],...info.way[k]];
    const go={m:1.0,a:1.85}, arr={m:go.m+secs(WI.m,IN_SPD),a:go.a+secs(WI.a,IN_SPD)}, TIN=max(arr.m,arr.a), back={a:TIN+.7,m:TIN+2.55}, home1={m:back.m+secs(W.m,OUT_SPD),a:back.a+secs(W.a,OUT_SPD)}, B=max(home1.m,home1.a), Q=q=>B+q;
    const S0={a:Q(.1),m:Q(5.3)}, UP={a:Q(1.0),m:Q(6.2)}, DOWN={a:Q(4.3),m:Q(9.5)};
    /* 情節的時間 */
    const P0=Q(10.6), BITE=ice?Q(12.3):Q(20.2), COLD=Q(12.8), JIG=Q(14.4), SPIN=Q(18.0), LAUGH=ice?Q(19.9):Q(21.1), HOPE=ice?Q(23.3):Q(24.0), PEEK=Q(12.2), SEE=Q(16.1);
    const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={};
    for(const k of ['m','a']){ const o=OUT[k], K=k==='m'?'a':'m', x=at[k][0], end=W[k].at(-1), first=k==='a', d=k==='a'?.12:0;
      const curve=(L,t0,yaw,v)=>({t0,t1:t0+secs(L,v),curve:L,yaw,steady:true}), f0=WI[k][0], dE=(()=>{ const L=rev(W[k]); return dir(L[0],L[1]); })(), home={m:.80,a:-.80}[k];
      move[k]=[[...f0,near(home)],[go[k]-.75,go[k]+.05,...f0,dir(WI[k][0],WI[k][1])],curve(WI[k],go[k]+.05,PI,IN_SPD),[TIN+.12,TIN+.6,...end,dE],curve(rev(W[k]),back[k],first?-.35:.5,OUT_SPD)];
      if(first) move[k].push([home1.a+.1,home1.a+.9,x,0,0],[Q(4.4),Q(5.2),x,0,-.45]); else move[k].push([Q(5.0),Q(5.8),x,0,0],[Q(9.8),Q(10.4),x,0,.45]);
      if(ice) move[k].push([Q(10.6),Q(11.4),x,0,-o*.40],[Q(13.9),Q(14.4),x,0,-o*.12],...[0,1,2,3,4,5].map(i=>[JIG+i*.6+.04,JIG+i*.6+.56,x+(i===5?0:(i%2?-1:1)*.075),0,-o*.12,1]),[Q(19.9),Q(20.6),x,0,-o*.55],[Q(22.3),Q(23.0),x,0,0]);
      else move[k].push([Q(10.6),Q(11.5),x,0,-o*.22],[SEE-.5,SEE+.1,x,0,-o*.50],[SEE+.32,SEE+.98,x+o*.16,0,-o*.50,1],[Q(17.9),Q(18.9),x,0,-o*.20,1],[Q(21.0),Q(21.7),x,0,-o*.50],[Q(23.0),Q(23.7),x,0,0]);
      const itemAt=j=>()=>HH().props?.[j]?.itemP?.clone()||HH().front(j,0,.40,.18), cam=()=>HH().front(k,0,.80,1.6), side=s=>()=>HH().front(k,s*.9,.60,1.2);
      look[k]=[[0,'mate'],[go[k]-.6,null],[home1[k]-.7,'mate'],...(first?[[Q(0),itemAt(k)],[Q(1.2),cam],[Q(4.4),'mate'],[Q(5.9),itemAt(K)],[Q(8.9),'mate']]:[[Q(.3),itemAt(K)],[Q(4.0),'mate'],[Q(5.3),itemAt(k)],[Q(6.4),cam],[Q(9.7),'mate']]),
        ...(ice?[[Q(11.5),null],[Q(13.9),cam],[Q(19.7),'mate'],[Q(22.4),cam]]:[[Q(11.0),()=>HH().front(k,-o*.45,.70,1.2)],[PEEK,side(-.35)],[PEEK+1.5,side(.35)],[SEE-.35,'mate'],[Q(18.9),null],[Q(21.0),'mate'],[Q(23.1),cam]])];
      nod[k]=[[.25,.48,.52,.8,.13],[BITE-.25+d,BITE+d,BITE+.1+d,BITE+.4+d,.12]];
      lean[k]=[[S0[k],S0[k]+.4,UP[k],UP[k]+.6,.04],[BITE-.6+d,BITE+d,BITE+.2+d,BITE+.6+d,.08],...(ice?[]:[[PEEK+3.1,PEEK+3.6,SEE+.2,SEE+.4,.10]])];
      squat[k]=ice?[[COLD,COLD+.25,Q(14.0),Q(14.35),.34]]:[];
      const show=[UP[k]+.3,DOWN[k]], see=first?[UP.m,Q(8.8)]:[UP.a,Q(3.8)], wow=first?Q(9.2):Q(4.0);
      const F=[[0,'smile'],[show[0],'laugh'],[show[0]+2.2,'smile'],[wow,'singOpen'],[wow+1.1,'smile'],[BITE-.55+d,'singOpen'],[BITE+.05+d,'smile']];
      if(ice) F.push([COLD+d,'cold'],[LAUGH-.3,'smile'],[LAUGH,'laugh'],[LAUGH+2.1,'smile']); else F.push([Q(10.9),'normal'],[SEE,'oh'],[SEE+1.1,'laugh'],[Q(18.9),'smile'],[LAUGH,'laugh'],[LAUGH+2.0,'smile']);
      face[k]=F.sort((p,q)=>p[0]-q[0]);
      fx[k]=[[UP[k]+.4,'star'],[wow,'exclaim',[]],...(ice?[]:[[SEE,'exclaim',[]]]),[LAUGH+.1,'joystar',[]]].sort((p,q)=>p[0]-q[0]);
      /* 手：外側的手拿食物（鏡頭看得到），內側的手一起托著、捧臉頰 */
      const out=[], inn=[], carry=[o*.135,.315,.150], showP=[o*.085,.335,.185], mouth=ice?[o*.052,.435,.180]:[o*.060,.468,.190], eye=()=>{ const A=PP()[k], S=HH().S; return S.worldToLocal(A.head.localToWorld(V(o*.092,-.118,.225))); }, chest=[o*.120,.345,.150];
      out.push([back[k]-.6,back[k]-.1,carry],[S0[k],UP[k],showP],[DOWN[k],DOWN[k]+.7,chest]); inn.push([S0[k]+.1,UP[k],[-o*.035,.300,.185]],[DOWN[k],DOWN[k]+.7,null]);
      if(ice){ out.push([BITE-.95+d,BITE-.2+d,mouth],[BITE+.45+d,BITE+1.0+d,[o*.150,.350,.125]],[Q(19.8),Q(20.4),chest]); inn.push([COLD+d,COLD+.45+d,[-o*.158,.600,.130]],[Q(19.6),Q(20.1),null]); }
      else { out.push([P0+.1,P0+.9,eye],[SEE+.25,SEE+.85,[o*.165,.360,.120]],[Q(18.2),Q(18.8),chest],[BITE-.9+d,BITE-.2+d,mouth],[BITE+.45+d,BITE+1.0+d,chest]); inn.push([SEE+.25,SEE+.7,[-o*.185,.400,.080]],[Q(17.6),Q(18.2),null]); }
      hands[k]=[]; hands[k][k==='m'?1:0]=out; hands[k][k==='m'?0:1]=inn; }
    /* 左右腳輪流跳：每 .6 秒一下，跳六下；轉圈時再跳兩下 */
    const STEP=.60, JEND=SPIN+STEP*2, jig=t=>t>JIG&&t<JEND?(t-JIG)/STEP:null;
    const roll=t=>ice?(()=>{ const u=jig(t); return u==null?0:(Math.floor(u)%2?-1:1)*.24*sin(PI*(u%1)); })():.40*(IN(PEEK,PEEK+.65,PEEK+1.45,PEEK+2.0,t)-IN(PEEK+1.55,PEEK+2.25,PEEK+3.0,PEEK+3.5,t));
    return { jupKeep:true, absY:true, cam:1.3, mateCam:1.15, camF:1.5, leanMax:.12, seconds:HOPE+1.7, hopEnd:HOPE, hops:ice?[]:[SEE], move, look, face, fx, hands, nod, lean, squat,
      gaze:(k,t)=>.6*IN(S0[k],S0[k]+.3,UP[k]-.3,UP[k],t),
      run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k]+.05,go[k]+.4,99,100,t):0,
      hop(k,t){ const u=ice?jig(t):null; return ground(k,t)+(u==null?0:.085*sin(PI*(u%1))); },
      ...(ice?{spin:(k,t)=>-OUT[k]*2*PI*E(SPIN-.25,JEND+.05,t)}:{}),
      T:{S0,UP,DOWN,BITE,COLD,JIG,SPIN,LAUGH,PEEK,SEE,HOPE,ZA:[Q(.6),Q(1.2),Q(3.6),Q(4.3)],ZM:[Q(5.8),Q(6.4),Q(8.8),Q(9.5)],W:ice?1.14:1.26,H:.94,ZB:[Q(10.9),Q(11.7),HOPE-1.1,HOPE-.3],B,TIN,back,arr},
      end(){ const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } },
      build(S,H){ const P={}; P.y=heights(S,H,W,{m:[go.m,home1.m],a:[go.a,home1.a]},info.deep||0); for(const k of ['m','a']){ const f=makeFood(KIND[kind][k]); S.add(f.g); P[k]={f,flakes:ice?makeFlakes(S):null}; } P.door=visitDoorFor(H.lot); return P; },
      actor(k,t,A,H){ const P=H.props; if(!P?.m) return; const q=H.pos(k), e=W[k].at(-1), d=hypot(q.x-e[0],q.z-e[1]), a=t>go[k]&&t<home1[k]?(t>=arr[k]-.02&&t<back[k]+.02?0:min(1,d/(info.fade??.16))):1;
        if(P.door&&(t>go[k]&&t<arr[k]+.3||t>back[k]-.4&&t<home1[k])) approachVisitDoor(P.door,A.out.obj.position); P[k].a=a; fade(A,a);
        /* 大大歪身體（腳留在地上）；跳的時候抬另一隻腳 */
        const r=roll(t); if(r){ const z=new THREE.Quaternion().setFromAxisAngle(V(0,0,1),r); A.body.quaternion.multiply(z); z.invert(); A.legs.forEach(l=>l.quaternion.premultiply(z)); A.body.position.x-=r*.10; }
        const u=ice?jig(t):null; if(u!=null){ const i=Math.floor(u)%2, w=sin(PI*min(1,(u%1)*1.1)); A.legs[i].rotation.x-=.85*w; A.legs[i].rotation.z+=(i?.50:-.50)*w; A.knees[i].rotation.x+=1.15*w; }
        if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.6,t))); },
      actorEnd(k,A){ fade(A,1); },
      props(t,H,K,P){ for(const k of ['m','a']) if(PP()[k]?.on) food(k,t,H,P,this.T,back); closeCam(t,H,P,this.T); } };
    function ground(k,t){ const P=HH()?.props; return P?.y?P.y(k,t):0; }
  };
  def.soft=true;
  /* 食物跟著手和身體；往嘴巴送的時候上端往臉靠 */
  const bq=new THREE.Quaternion(), sq=new THREE.Quaternion();
  function food(k,t,H,P,T,back){ const A=PP()[k], p=P[k], s=SC[k], o=OUT[k], S=H.S, f=p.f, d=k==='a'?.12:0, on=E(back[k]-.4,back[k]-.1,t)*(1-E(T.HOPE+.45,T.HOPE+.85,t)), vis=on>.02&&(p.a??1)>.35;
    f.g.visible=vis; f.bite(t>T.BITE+.12+d);
    const eat=IN(T.BITE-.9+d,T.BITE-.15+d,T.BITE+.45+d,T.BITE+1.0+d,t), show=IN(T.S0[k],T.UP[k],T.DOWN[k],T.DOWN[k]+.6,t), peek=ice?0:IN(T.B+10.7,T.B+11.5,T.SEE+.2,T.SEE+.8,t), jig=ice?IN(T.COLD,T.COLD+.6,T.LAUGH-.1,T.LAUGH+.5,t):0;
    A.body.getWorldQuaternion(bq); S.getWorldQuaternion(sq).invert(); bq.premultiply(sq);
    const e=new THREE.Euler(ice?.42*eat:.30*eat-.06*peek,0,(ice?o*.26:o*.10)*eat-o*.10*(1-eat)*(1-peek)-o*.14*jig,'YXZ'), q=bq.clone().multiply(new THREE.Quaternion().setFromEuler(e)), z=Z*s;
    const palm=H.palm(k,k==='m'?1:0); f.g.position.copy(palm).add(V(0,(f.up||0)*z,(ice?.012:.030+.018*peek)*s).applyQuaternion(q)); f.g.quaternion.copy(q); f.g.scale.setScalar(z*on+1e-4);
    if(peek>0){ const h=new THREE.Quaternion(); A.head.getWorldQuaternion(h).premultiply(sq); const c=S.worldToLocal(A.head.localToWorld(V(o*.078,-.004,.262))).add(V(0,-f.hole*z,0).applyQuaternion(h)); f.g.position.lerp(c,peek); f.g.quaternion.slerp(h,peek); }   /* 從洞裡看：洞對準靠鏡頭那隻眼睛 */
    p.itemP=palm.clone().add(V(0,f.eat*.7*z,0).applyQuaternion(q));
    if(p.flakes){ const w=IN(T.COLD,T.COLD+.4,T.LAUGH-.4,T.LAUGH+.1,t), c=H.pos(k); p.flakes(t,w,c.x,A.lift||0,c.z,s); } }
  return def;
}
export const FOODS={xFoodIce:foodAct('ice'),xFoodDonut:foodAct('donut')};
