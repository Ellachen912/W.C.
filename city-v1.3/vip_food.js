/* 12-25 美食組（家長 13:51 同意的分鏡）：冰淇淋店 xFoodIce、甜甜圈店 xFoodDonut。
   共同：門口對看點頭 → 小跑進店 → 各拿一份走出來 → Avery 秀、市長秀 → 每間店自己的情節 → 開心 → 跳一下，食物消失。
   冰淇淋：一起咬一口 → 好冰！縮一下 → 一手捧臉，左右腳輪流跳、轉一圈，小雪花一閃一閃 → 大笑。
   甜甜圈：舉在眼前從洞裡看 → 兩人一起往左、往右大大歪身體，都錯過 → 看到了！往後跳 → 笑、一起咬一大口。
   引擎 vip_xmas_acts.js；走路、鏡頭、腳的高度和購物組共用 vip_shop.js；食物 vip_food_props.js；站位 visits/shop-acts.js。 */
import * as THREE from 'three';
import { EXTRA_FOODS } from './vip_food_extra.js?v=bh1229r10tilt';
import { meal, hotSteam } from './vip_japanese_props.js?v=meal0102live';
import { makeFood, makeFlakes, makeSpoon } from './vip_food_props.js?v=meal0102live';
import { visitDoorFor, approachVisitDoor } from './visit-doors.js?v=fd5';
import { FASTFOOD_ACTS } from './vip_fastfood.js';
import { BREAKFAST_ACT } from './vip_breakfast.js?v=bf1227r7';
import { SHOPKIT } from './vip_shop.js?v=fd5';
const {sin,cos,PI,min,max,hypot,abs}=Math, {E,IN,SC,OUT,GAP,HH,PP,secs,dir,near,IN_SPD,OUT_SPD,heights,fade,aside,closeCam}=SHOPKIT, V=(x,y,z)=>new THREE.Vector3(x,y,z);
const KIND={ ice:{m:'lavCone',a:'berryCone',size:1.55}, donut:{m:'marshDonut',a:'berryDonut',size:1.55} };

/* 吃的時候（家長 12-25 16:43）：用原本的小花 flower，一次三朵；兩個人同一刻出現，和最後的星星不重疊 */
const eatFx=(...T)=>T.map(b=>[b+.1,'flower',null,3]);

function foodAct(kind){
  const ice=kind==='ice', jp=kind==='japanese', Z=jp?1.10:KIND[kind].size;
  const def=info=>{
    const at={m:[-GAP,0],a:[GAP,0]}, W={}, WI=info.from, rev=L=>[...L].reverse(); for(const k of ['m','a']) W[k]=[at[k],...info.way[k]];
    const go={m:1.0,a:1.85}, arr={m:go.m+secs(WI.m,IN_SPD),a:go.a+secs(WI.a,IN_SPD)}, TIN=max(arr.m,arr.a), back={a:TIN+(jp?1.3:.7),m:TIN+(jp?3.35:2.55)}, home1={m:back.m+secs(W.m,OUT_SPD),a:back.a+secs(W.a,OUT_SPD)}, B=max(home1.m,home1.a), Q=q=>B+q;
    /* 12-31 家長：日料兩個人吃一樣的 → 一起展示、一起吃 */
    const S0={a:Q(.1),m:Q(jp?.1:5.3)}, UP={a:Q(1.0),m:Q(jp?1.0:6.2)}, DOWN={a:Q(4.3),m:Q(jp?4.3:9.5)};
    /* 情節的時間 */
    /* 12-31 家長：日料展示完直接吃，不學甜甜圈從洞裡看、扭身體 */
    const P0=Q(10.6), BT=ice?[12.3,20.6,21.4,22.2,23.0].map(Q):(jp?[5.8,6.7,7.5,8.3]:[19.9,20.8,21.6,22.4]).map(Q), BITE=BT[0], FIN=BT[ice?1:0], ATE=BT.at(-1)+.3, COLD=Q(12.8), JIG=Q(14.4), SPIN=Q(18.0), LAUGH=ATE+.75, HOPE=LAUGH+2.3, PEEK=Q(12.2), SEE=Q(16.1);
    const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={};
    for(const k of ['m','a']){ const o=OUT[k], K=k==='m'?'a':'m', x=at[k][0], end=W[k].at(-1), first=k==='a', d=k==='a'?.12:0;
      const curve=(L,t0,yaw,v)=>({t0,t1:t0+secs(L,v),curve:L,yaw,steady:true}), f0=WI[k][0], dE=(()=>{ const L=rev(W[k]); return dir(L[0],L[1]); })(), home={m:.80,a:-.80}[k];
      move[k]=[[...f0,near(home)],[go[k]-.75,go[k]+.05,...f0,dir(WI[k][0],WI[k][1])],curve(WI[k],go[k]+.05,PI,IN_SPD),[TIN+.12,TIN+(jp?1.12:.6),...end,dE],curve(rev(W[k]),back[k],first?-.35:.5,OUT_SPD)];
      if(jp) move[k].push([home1[k]+.1,home1[k]+.9,x,0,0],[Q(4.4),Q(5.1),x,0,-o*.20],[LAUGH+2.1,LAUGH+2.8,x,0,0]);
      else if(first) move[k].push([home1.a+.1,home1.a+.9,x,0,0],[Q(4.4),Q(5.2),x,0,-.45]); else move[k].push([Q(5.0),Q(5.8),x,0,0],[Q(9.8),Q(10.4),x,0,.45]);
      if(jp){} else if(ice) move[k].push([Q(10.6),Q(11.4),x,0,-o*.40],[Q(13.9),Q(14.4),x,0,-o*.12],...[0,1,2,3,4,5].map(i=>[JIG+i*.6+.04,JIG+i*.6+.56,x+(i===5?0:(i%2?-1:1)*.075),0,-o*.12,1]),[Q(19.5),Q(20.1),x,0,-o*.50],[ATE+.05,ATE+.65,x,0,-o*.20],[LAUGH+2.1,LAUGH+2.8,x,0,0]);
      else move[k].push([Q(10.6),Q(11.5),x+o*.07,0,-o*.48,1],[SEE-.5,SEE+.1,x+o*.07,0,-o*.70],[SEE+.32,SEE+.98,x+o*.19,0,-o*.70,1],[Q(17.8),Q(18.8),x,0,-o*.85,1],[ATE+.05,ATE+.65,x,0,-o*.20],[LAUGH+2.1,LAUGH+2.8,x,0,0]);
      const itemAt=j=>()=>HH().props?.[j]?.itemP?.clone()||HH().front(j,0,.40,.18), cam=()=>HH().front(k,0,.80,1.6), side=s=>()=>HH().front(k,s*.9,.60,1.2);
      look[k]=[[0,'mate'],[go[k]-.6,null],[home1[k]-.7,'mate'],...(jp?[[Q(0),cam],[Q(4.4),'mate']]:first?[[Q(0),itemAt(k)],[Q(1.2),cam],[Q(4.4),'mate'],[Q(5.9),itemAt(K)],[Q(8.9),'mate']]:[[Q(.3),itemAt(K)],[Q(4.0),'mate'],[Q(5.3),itemAt(k)],[Q(6.4),cam],[Q(9.7),'mate']]),
        ...(ice?[[Q(11.5),null],[Q(13.9),cam],[Q(19.4),null],[ATE,'mate'],[LAUGH+.2,cam]]:jp?[[ATE,'mate'],[LAUGH+.2,cam]]:[[Q(11.0),()=>HH().front(k,-o*.22,.70,1.2)],[SEE-.35,'mate'],[Q(19.0),null],[ATE,'mate'],[LAUGH+.2,cam]])];
      nod[k]=[[.25,.48,.52,.8,.13],...BT.map(b=>[b-.28+d,b+d,b+.06+d,b+.34+d,.15])];
      lean[k]=[[S0[k],S0[k]+.4,UP[k],UP[k]+.6,.04],...BT.map(b=>[b-.30+d,b+d,b+.06+d,b+.36+d,.08]),...(ice||jp?[]:[[PEEK+3.1,PEEK+3.6,SEE+.2,SEE+.4,.10]])];
      squat[k]=[...(ice?[[COLD,COLD+.25,Q(14.0),Q(14.35),.34]]:[]),...BT.slice(ice?1:0).map(b=>[b-.26+d,b+d,b+.05+d,b+.32+d,.26])];   /* 每咬一口，整個人點一下 */
      const show=[UP[k]+.3,DOWN[k]], see=first?[UP.m,Q(8.8)]:[UP.a,Q(3.8)], wow=first?Q(9.2):Q(4.0);
      const F=[[0,'smile'],[show[0],'laugh'],[show[0]+2.2,'smile'],...(jp?[]:[[wow,'singOpen'],[wow+1.1,'smile']]),...BT.flatMap((b,i)=>[[b-(i?.42:.55)+d,'singOpen'],[b+.05+d,'smile']])];
      if(ice) F.push([COLD+d,'cold'],[Q(19.4),'smile'],[LAUGH,'laugh'],[LAUGH+2.1,'smile']); else if(jp) F.push([LAUGH,'laugh'],[LAUGH+2.0,'smile']); else F.push([Q(10.9),'normal'],[SEE,'oh'],[SEE+1.1,'laugh'],[Q(18.9),'smile'],[LAUGH,'laugh'],[LAUGH+2.0,'smile']);
      face[k]=F.sort((p,q)=>p[0]-q[0]);
      fx[k]=[[UP[k]+.4,'star'],...(jp?[]:[[wow,'exclaim',[]]]),...(ice||jp?[]:[[SEE,'exclaim',[]]]),...(ice?eatFx(BT[1],BT[3]-.1):eatFx(BT[0],BT[2]-.05)),[LAUGH+.1,'joystar',[]]].sort((p,q)=>p[0]-q[0]);
      /* 手：外側的手拿食物（鏡頭看得到），內側的手一起托著、捧臉頰 */
      const out=[], inn=[], carry=[o*.135,.315,.150], showP=[o*.085,.335,.185], mouth=()=>HH().props?.[k]?.grip?.clone()||HH().front(k,o*.055,.45,.18), eye=()=>{ const A=PP()[k], S=HH().S; return S.worldToLocal(A.head.localToWorld(V(o*.092,-.118,.225))); }, chest=[o*.120,.345,.150];
      out.push([back[k]-.6,back[k]-.1,carry],[S0[k],UP[k],showP],[DOWN[k],DOWN[k]+.7,chest]); inn.push([S0[k]+.1,UP[k],[-o*.035,.300,.185]],[DOWN[k],DOWN[k]+.7,null]);
      if(ice){ out.push([BITE-.95+d,BITE-.2+d,mouth],[BITE+.45+d,BITE+1.0+d,[o*.150,.350,.125]],[FIN-.85+d,FIN-.2+d,mouth]); inn.push([COLD+d,COLD+.45+d,[-o*.158,.600,.130]],[Q(19.6),Q(20.1),null]); }
      else if(jp) out.push([BITE-.85+d,BITE-.2+d,mouth]);
      else { out.push([P0+.1,P0+.9,eye],[SEE+.25,SEE+.85,[o*.165,.360,.120]],[Q(18.2),Q(18.8),chest],[BITE-.85+d,BITE-.2+d,mouth]); inn.push([SEE+.25,SEE+.7,[-o*.185,.400,.080]],[Q(17.6),Q(18.2),null]); }
      /* 吃光了：兩手舉高歡呼 */
      out.push([ATE-.05+d,ATE+.35+d,null],[LAUGH-.05,LAUGH+.40,[o*.235,.630,.060]],[LAUGH+1.9,LAUGH+2.5,null]); inn.push([LAUGH-.05,LAUGH+.40,[-o*.235,.630,.060]],[LAUGH+1.9,LAUGH+2.5,null]);
      hands[k]=[]; hands[k][k==='m'?1:0]=out; hands[k][k==='m'?0:1]=inn; }
    /* 左右腳輪流跳：每 .6 秒一下，跳六下；轉圈時再跳兩下 */
    const STEP=.60, JEND=SPIN+STEP*2, jig=t=>t>JIG&&t<JEND?(t-JIG)/STEP:null;
    const roll=(t,k)=>ice?(()=>{ const u=jig(t); return u==null?0:(Math.floor(u)%2?-1:1)*.24*sin(PI*(u%1)); })():(jp?0:(k==='m'?1:-1)*.40)*(IN(PEEK,PEEK+.65,PEEK+1.45,PEEK+2.0,t)-IN(PEEK+1.55,PEEK+2.25,PEEK+3.0,PEEK+3.5,t));
    return { jupKeep:true, absY:true, cam:1.3, mateCam:1.15, camF:1.5, leanMax:.12, seconds:HOPE+.8, hopEnd:null, hops:ice||jp?[LAUGH]:[SEE,LAUGH], move, look, face, fx, hands, nod, lean, squat,
      gaze:(k,t)=>.6*IN(S0[k],S0[k]+.3,UP[k]-.3,UP[k],t),
      run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k]+.05,go[k]+.4,99,100,t):0,
      hop(k,t){ const u=ice?jig(t):null; return ground(k,t)+(u==null?0:.085*sin(PI*(u%1))); },
      ...(ice?{spin:(k,t)=>-OUT[k]*2*PI*E(SPIN-.25,JEND+.05,t)}:{}),
      T:{S0,UP,DOWN,BITE,BT,FIN,ATE,COLD,JIG,SPIN,LAUGH,PEEK,SEE,HOPE,ZA:jp?[1e6,1e6+1,1e6+2,1e6+3]:[Q(.6),Q(1.2),Q(3.6),Q(4.3)],ZM:jp?[1e6,1e6+1,1e6+2,1e6+3]:[Q(5.8),Q(6.4),Q(8.8),Q(9.5)],W:jp?1.04:ice?1.14:1.44,H:.94,ZB:jp?[Q(.6),Q(1.2),HOPE-.5,HOPE+.3]:[Q(10.9),Q(11.7),HOPE-.5,HOPE+.3],B,TIN,back,arr},
      end(){ const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } },
      build(S,H){ const P={}; P.y=heights(S,H,W,{m:[go.m,home1.m],a:[go.a,home1.a]},info.deep||0); for(const k of ['m','a']){ const f=jp?meal(globalThis.__martChoice?.type==='jpStand'?globalThis.__martChoice[k]:'taiyaki'):makeFood(kind==="donut"&&globalThis.__martChoice?.type==="donut"?globalThis.__martChoice[k]:ice&&globalThis.__martChoice?.type==='iceCone'?globalThis.__martChoice[k]:KIND[kind][k]);   /* 12-31 家長：站著吃兩人都是鯛魚燒，坐著吃兩人都是三色丸子 */ S.add(f.g); P[k]={f,flakes:ice?makeFlakes(S):null}; } P.door=visitDoorFor(H.lot); return P; },
      actor(k,t,A,H){ const P=H.props; if(!P?.m) return; const q=H.pos(k), e=W[k].at(-1), d=hypot(q.x-e[0],q.z-e[1]), a=t>go[k]&&t<home1[k]?(t>=arr[k]-.02&&t<back[k]+.02?0:min(1,d/(info.fade??.16))):1;
        if(P.door&&(t>go[k]&&t<arr[k]+.3||t>back[k]-.4&&t<home1[k])) approachVisitDoor(P.door,A.out.obj.position); P[k].a=jp?1:a; fade(A,P[k].a);
        /* 大大歪身體（腳留在地上）；跳的時候抬另一隻腳 */
        const r=roll(t,k); if(r){ const z=new THREE.Quaternion().setFromAxisAngle(V(0,0,1),r); A.body.quaternion.multiply(z); z.invert(); A.legs.forEach(l=>l.quaternion.premultiply(z)); A.body.position.x-=r*.10; }
        const u=ice?jig(t):null; if(u!=null){ const i=Math.floor(u)%2, w=sin(PI*min(1,(u%1)*1.1)); A.legs[i].rotation.x-=.85*w; A.legs[i].rotation.z+=(i?.50:-.50)*w; A.knees[i].rotation.x+=1.15*w; }
        if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE-.6,HOPE+.7,t))); },
      actorEnd(k,A){ fade(A,1); },
      props(t,H,K,P){ for(const k of ['m','a']) if(PP()[k]?.on) food(k,t,H,P,this.T,back); closeCam(t,H,P,this.T); } };
    function ground(k,t){ const P=HH()?.props; return P?.y?P.y(k,t):0; }
  };
  def.soft=true;
  /* 食物跟著手和身體；往嘴巴送的時候上端往臉靠 */
  const bq=new THREE.Quaternion(), sq=new THREE.Quaternion();
  function food(k,t,H,P,T,back){ const A=PP()[k], p=P[k], s=SC[k], o=OUT[k], S=H.S, f=p.f, d=k==='a'?.12:0, on=E(back[k]-.4,back[k]-.1,t), n=T.BT.filter(b=>t>b+.06+d).length, vis=on>.02&&(p.a??1)>.35&&n<f.stages.length&&(!jp||t<T.ATE);
    f.g.visible=vis; f.bite(n);
    const eat=max(IN(T.BITE-.85+d,T.BITE-.2+d,ice?T.BITE+.4+d:99,ice?T.BITE+.95+d:100,t),E(T.FIN-.85+d,T.FIN-.2+d,t)), show=IN(T.S0[k],T.UP[k],T.DOWN[k],T.DOWN[k]+.6,t), peek=ice||jp?0:IN(T.B+10.7,T.B+11.5,T.SEE+.2,T.SEE+.8,t), jig=ice?IN(T.COLD,T.COLD+.6,T.FIN-.9,T.FIN-.3,t):0;
    A.body.getWorldQuaternion(bq); S.getWorldQuaternion(sq).invert(); bq.premultiply(sq);
    const e=new THREE.Euler(ice?.42*eat:.30*eat-.06*peek,0,(ice?o*.26:o*.10)*eat-o*.10*(1-eat)*(1-peek)-o*.14*jig,'YXZ'), q=bq.clone().multiply(new THREE.Quaternion().setFromEuler(e)), z=Z*s;
    const palm=H.palm(k,k==='m'?1:0); f.g.position.copy(palm).add(V(0,(f.up||0)*z,(ice?.012:.030+.018*peek)*s).applyQuaternion(q)); f.g.quaternion.copy(q); f.g.scale.setScalar(z*on+1e-4);
    const flip=jp&&!f.upright&&k==='a'; if(flip){ q.multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),PI)); f.g.quaternion.copy(q); f.g.position.copy(palm).add(V(0,(f.up||0)*z,.030*s).applyQuaternion(bq)); }   /* Avery 的魚左右相反，魚頭朝市長 */
    if(peek>0){ const h=new THREE.Quaternion(); A.head.getWorldQuaternion(h).premultiply(sq); const c=S.worldToLocal(A.head.localToWorld(V(o*.078,-.004,jp?.304:.262))).add(V(0,-(jp?f.peek:f.hole)*z,0).applyQuaternion(h)); f.g.position.lerp(c,peek); f.g.quaternion.slerp(h,peek); }   /* 從洞裡看：洞對準靠鏡頭那隻眼睛 */
    // 日式甜品：各個剩餘形狀的可食咬點對準真實嘴唇，不讓竹籤或食物穿進臉。
    // 以頭的局部座標求接觸，再換算出手掌握點；四口之間有退回咀嚼的距離。
    if(jp&&eat>0){
      const stage=min(n,f.edge.length-2), bite=max(...T.BT.map(b=>IN(b-.34+d,b-.025+d,b+.075+d,b+.40+d,t)));
      const hq=A.head.getWorldQuaternion(new THREE.Quaternion()).premultiply(sq);
      const bRot=hq.clone().multiply(new THREE.Quaternion().setFromEuler(k==='m'?new THREE.Euler(.10,.38,.18,'YXZ'):new THREE.Euler(.10,-.38,-.18,'YXZ')));
      if(flip) bRot.multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),PI));
      const lip=S.worldToLocal(A.head.localToWorld(V(0,k==='m'?-.100:-.094,.215)));
      const gap=V(o*.025*(1-bite),-.090*(1-bite),(.012)+.048*(1-bite)).multiplyScalar(s).applyQuaternion(hq);
      const tip=V(f.biteX?.[stage]||0,f.edge[stage],flip?.018:-.018);
      const center=lip.add(gap).sub(tip.multiplyScalar(z).applyQuaternion(bRot));
      const hold=f.upright?V(0,0,0):V(-.070,.036,flip?.016:-.016).multiplyScalar(z).applyQuaternion(bRot);
      p.grip=center.clone().add(hold);
      // 食物始終跟手掌，避免鏡頭推近時看見懸空；不改角色骨骼長度。
      const inHand=palm.clone().sub(hold);
      { const adjust=center.clone().sub(inHand); inHand.add(adjust.clampLength(0,.024*s*bite)); }
      f.g.position.lerp(inHand,eat); f.g.quaternion.slerp(bRot,eat);
      p.itemP=f.g.position.clone().add(V(0,f.eat*z*.55,0).applyQuaternion(f.g.quaternion));
      return;
    }
    /* 往嘴巴送：要咬的那一邊對準嘴巴，每一口靠近一下、再放下來一點；手跟著食物（grip） */
    { const c=S.worldToLocal(A.head.localToWorld(V(0,k==='m'?-.094:-.067,jp?.265:.238))), bite=max(...T.BT.map(b=>IN(b-.30+d,b-.03+d,b+.10+d,b+.36+d,t))); let g=f.edge[0]; T.BT.forEach((b,i)=>{ if(i+1<f.edge.length) g+=(f.edge[i+1]-f.edge[i])*E(b+.06+d,b+.42+d,t); });
      const biteX=f.biteX?f.biteX.reduce((x,v,i,L)=>i?x+(v-L[i-1])*E(T.BT[i-1]+.06+d,T.BT[i-1]+.42+d,t):v,0):0; c.add(V(-biteX*z,-g*z,.004).applyQuaternion(q)).add(V(o*.02*s,-.085*s*(1-bite),0)); p.grip=c; if(eat>0) f.g.position.lerp(c.clone(),eat); }
    p.itemP=palm.clone().add(V(0,f.eat*.7*z,0).applyQuaternion(q));
    if(p.flakes){ const w=IN(T.COLD,T.COLD+.4,T.FIN-1.4,T.FIN-.9,t), c=H.pos(k); p.flakes(t,w,c.x,A.lift||0,c.z,s); } }
  return def;
}
/* ============ 坐在店外椅子上吃（家長 12-25 16:14） ============
   小跑進店 → 拿著走出來 → 走到小桌兩邊、跳上椅子坐好 → 對看一下 → 一起左搖右搖、踢踢腳，一口一口吃光
   → （聖代：空杯放桌上）→ 跳下椅子、舉手歡呼、超開心 → 結束。冰淇淋用湯匙舀，甜甜圈用咬的。 */
const SITK={ ice:{m:'boat',a:'sundae',size:{m:1.42,a:1.55}}, donut:{m:'starDonut',a:'bunnyDonut',size:{m:1.55,a:1.55}}, japanese:{size:{m:1.10,a:1.10}} };
function sitAct(kind){ const ice=kind==='ice', jp=kind==='japanese', K0=SITK[kind];
  const def=info=>{ const orders=jp&&globalThis.__martChoice?.type==='jpSeat'?{...globalThis.__martChoice}:{m:'dango',a:'dango'};
    const seat=info.seat, X=seat.x, W={}, WI=info.from, rev=L=>[...L].reverse(); for(const k of ['m','a']) W[k]=info.way[k];   /* way 第一點＝椅子後面站的地方 */
    const go={m:1.0,a:1.85}, arr={m:go.m+secs(WI.m,IN_SPD),a:go.a+secs(WI.a,IN_SPD)}, TIN=max(arr.m,arr.a), back=jp?{a:TIN+.7,m:TIN+2.4}:{m:TIN+.7,a:TIN+2.4}, home1={m:back.m+secs(W.m,OUT_SPD),a:back.a+secs(W.a,OUT_SPD)};
    const UPJ={m:home1.m+.25,a:home1.a+.25}, C=max(UPJ.m,UPJ.a)+1.0, Q=q=>C+q, YAW={m:seat.yaw??.62,a:-(seat.yaw??.62)};
    const E0=Q(.5), BT=[1.0,2.25,3.5,4.75].map(x=>E0+x), ATE=BT.at(-1)+.35, PUTD=ATE+.15, JD=ATE+(ice?1.25:.75), LAUGH=JD+.75, END=LAUGH+2.9;
    const sitK=(k,t)=>E(UPJ[k]+.12,UPJ[k]+.55,t)*(1-E(JD+.08,JD+.45,t)), sway=t=>IN(E0,E0+.8,ATE-.2,ATE+.5,t)*sin((t-E0)*2*PI/2.6);
    const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={};
    for(const k of ['m','a']){ const o=OUT[k], J=k==='m'?'a':'m', x=o*X, end=W[k].at(-1), first=k==='a', d=k==='a'?.12:0;
      const curve=(L,t0,yaw,v)=>({t0,t1:t0+secs(L,v),curve:L,yaw,steady:true}), f0=WI[k][0], dE=(()=>{ const L=rev(W[k]); return dir(L[0],L[1]); })();
      move[k]=[[...f0,near({m:.80,a:-.80}[k])],[go[k]-.75,go[k]+.05,...f0,dir(WI[k][0],WI[k][1])],curve(WI[k],go[k]+.05,PI,IN_SPD),[TIN+.12,TIN+.6,...end,dE],curve(rev(W[k]),back[k],YAW[k]*.6,OUT_SPD),
        [UPJ[k]+.10,UPJ[k]+.62,x+sin(YAW[k])*(seat.fwd||0),cos(YAW[k])*(seat.fwd||0),YAW[k],1],[JD+.10,JD+.66,x+o*.02,info.front,0,1]];
      const itemAt=j=>()=>HH().props?.[j]?.itemP?.clone()||HH().front(j,0,.40,.18), cam=()=>{ const q=HH().pos(k); return V(q.x,.86*SC[k],q.z+1.5); };
      look[k]=[[0,'mate'],[go[k]-.6,null],[home1[k]-.4,null],[UPJ[k]+.65,'mate'],
        [E0+.35,itemAt(k)],[BT[0]+.35,'mate'],[BT[1]-.55,itemAt(k)],[BT[1]+.35,'mate'],[BT[2]-.55,itemAt(k)],[BT[2]+.35,'mate'],[BT[3]-.55,itemAt(k)],[ATE,ice?itemAt(k):'mate'],[JD-.25,cam]];
      const plate=jp&&orders[k]!=='dango', bites=plate&&orders[k]!=='sushi'?[BT[1],BT[3]]:BT;
      nod[k]=[[.25,.48,.52,.8,.13],...(ice?[]:bites.map(b=>[b-.28+d,b+d,b+.06+d,b+.34+d,.13]))]; lean[k]=[...bites.map(b=>[b-.30+d,b+d,b+.06+d,b+.36+d,.06]),...(ice?[[PUTD,PUTD+.35,PUTD+.5,PUTD+.85,.10]]:[])]; squat[k]=[];
      face[k]=[[0,'smile'],[Q(-.25),'laugh'],[Q(.55),'smile'],...bites.flatMap(b=>[[b-.36+d,'singOpen'],[b+.08+d,'smile']]),[BT[1]+.5,'laugh'],[BT[2]-.6,'smile'],[JD,'laugh'],[LAUGH+2.2,'smile']].sort((p,q)=>p[0]-q[0]);
      fx[k]=[...eatFx(bites[0],plate?BT[3]:BT[2]),[plate?LAUGH+.53:LAUGH,'joystar',[]]];   // 家長 16:29：坐著吃不展示、不推近，只留最後的星星
      /* 外側的手拿食物；內側的手托著、拿湯匙 */
      const out=[], inn=[], carry=[o*.120,.325,.165], lap=ice?[o*.070,.372,.200]:[o*.085,.375,.185], P=()=>HH().props?.[k], mouth=()=>P()?.grip?.clone()||HH().front(k,o*.055,.45,.18), sp=()=>P()?.spoonGrip?.clone()||HH().front(k,-o*.09,.42,.17), tab=()=>P()?.tab?.clone()||HH().front(k,0,.42,.2);
      out.push([back[k]-.6,back[k]-.1,carry],[UPJ[k]+.55,UPJ[k]+1.0,lap]);
      if(plate){
        out.push([ATE,ATE+.42,[o*.074,.35,.19]]);
        inn.push([E0-.12,E0+.38,()=>P()?.finger?.clone()||HH().front(k,-o*.06,.43,.20)],[ATE,ATE+.42,[-o*.074,.35,.19]]);
      }else if(ice){ out.push([PUTD,PUTD+.42,tab],[PUTD+.60,PUTD+.95,null]); inn.push([E0-.1,E0+.4,sp],[ATE+.05,ATE+.45,null]); }
      else { out.push([BT[0]-.85+d,BT[0]-.2+d,mouth],[ATE+.0+d,ATE+.4+d,null]); }
      const cheer=plate?LAUGH+.53:JD+.05; out.push([cheer,cheer+.40,[o*.235,.630,.060]],[LAUGH+1.7,LAUGH+2.3,null]); inn.push([cheer,cheer+.40,[-o*.235,.630,.060]],[LAUGH+1.7,LAUGH+2.3,null]);
      hands[k]=[]; hands[k][k==='m'?1:0]=out; hands[k][k==='m'?0:1]=inn; }
    const arc=(a,b,t)=>{ const u=(t-a)/(b-a); return u>0&&u<1?4*u*(1-u):0; };
    return { jupKeep:true, absY:true, cam:1.3, mateCam:1.05, camF:1.5, leanMax:.12, seconds:END, hopEnd:null, hops:[], move, look, face, fx, hands, nod, lean, squat, sitK, sitSink:seat.sink,
      run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k]+.05,go[k]+.4,99,100,t):0,
      /* 高度：走路照地面；跳上椅子、跳下來 */
      hop(k,t){ const P=HH()?.props, g=P?.y?P.y(k,min(t,home1[k])):0, gf=P?.yf?.[k]??g, h=P?.lift?.[k]??.1, up=E(UPJ[k]+.10,UPJ[k]+.56,t), dn=E(JD+.10,JD+.64,t); return (g+(h-g)*up)*(1-dn)+gf*dn+.085*arc(UPJ[k]+.06,UPJ[k]+.62,t)+.10*arc(JD+.06,JD+.68,t)+(jp&&orders[k]!=="dango"?.103*arc(LAUGH+.26,LAUGH+.80,t):.035*arc(LAUGH+.35,LAUGH+.75,t)+.035*arc(LAUGH+.85,LAUGH+1.25,t)); },
      /* 坐姿：大腿往前、小腿垂下；吃的時候輪流踢腳、身體跟著左右搖 */
      pose(k,t,A,{body,legs,knees,ankles}){ const sk=sitK(k,t); if(ice&&k==="a")body.userData.iceLap=.006*sk; if(sk<.001) return; const w=IN(E0,E0+.8,ATE-.2,ATE+.5,t), e=new THREE.Quaternion(); for(const i of [0,1]){ const g=i?-1:1, sw=sin((t-E0)*2*PI/1.3+(i?PI:0)); legs[i].quaternion.slerp(e.setFromEuler(new THREE.Euler(-1.60-.07*w*max(0,sw),g*.10,0,'YXZ')),sk); knees[i].quaternion.slerp(e.setFromEuler(new THREE.Euler(1.45-.85*w*max(0,sw),0,0)),sk); ankles[i].quaternion.slerp(e.setFromEuler(new THREE.Euler(.10,0,0)),sk); legs[i].position.lerp(new THREE.Vector3(g*.064,.26,.012),sk*.0); }
        body.position.multiplyScalar(1-sk); const r=.17*sway(t)*sk; if(abs(r)>1e-4){ const z=new THREE.Quaternion().setFromAxisAngle(V(0,0,1),r); body.quaternion.multiply(z); z.invert(); legs.forEach(l=>l.quaternion.premultiply(z)); } },
      T:{BT,E0,ATE,PUTD,JD,LAUGH,HOPE:LAUGH+2,B:C,TIN,back,arr,UPJ,},
      end(){ const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } },
      build(S,H){ const P={lift:{},yf:{}}; P.y=heights(S,H,W,{m:[go.m,home1.m],a:[go.a,home1.a]},info.deep||0); const y0=S.getWorldPosition(new THREE.Vector3()).y, sy=H.lot.localToWorld(V(0,seat.y,0)).y-y0, ty=H.lot.localToWorld(V(0,seat.table,0)).y-y0;
        const F=heights(S,{...H,pos:k=>({x:OUT[k]*X,z:info.front})},W,{m:[0,.1],a:[0,.1]},0);
        for(const k of ['m','a']){ const f=jp?meal(orders[k]):makeFood(kind==="donut"&&globalThis.__martChoice?.type==="donut"?globalThis.__martChoice[k]:ice&&globalThis.__martChoice?.type==='iceBoat'?globalThis.__martChoice[k]:K0[k]); S.add(f.g); P[k]={f,steam:f.hot?hotSteam(f):null}; if(f.spoon) P[k].sp=makeSpoon(S); P.lift[k]=sy-seat.sink[k];   /* 大腿底貼著椅面（家長 16:29：椅子不可以穿過大腿） */ P.yf[k]=F(k,0); P[k].tab=V(OUT[k]*.085,ty,.075); } P.door=visitDoorFor(H.lot); return P; },
      actor(k,t,A,H){ const P=H.props; if(!P?.m) return; const q=H.pos(k), e=W[k].at(-1), d=hypot(q.x-e[0],q.z-e[1]), a=t>go[k]&&t<home1[k]?(t>=arr[k]-.02&&t<back[k]+.02?0:min(1,d/(info.fade??.16))):1;
        if(P.door&&(t>go[k]&&t<arr[k]+.3||t>back[k]-.4&&t<home1[k])) approachVisitDoor(P.door,A.out.obj.position); P[k].a=a; fade(A,a);
        if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(LAUGH+1.4,LAUGH+2.7,t))); },
      actorEnd(k,A){ if(ice&&A.body)delete A.body.userData.iceLap; fade(A,1); },
      props(t,H,K,P){ for(const k of ['m','a']) if(PP()[k]?.on) (P[k].f.plated?eatPlate:ice?scoopUp:biteUp)(k,t,H,P,this.T); const c=globalThis.__actClose??={k:0,at:V(0,0,0)}; c.cine=1; c.front=1; c.k=0; } }; };
  def.soft=true;
  const bq=new THREE.Quaternion(), sq=new THREE.Quaternion(), hand=(k,out)=>(k==='m')===out?1:0;
  /* 共同：食物在外側手上、跟著身體的方向 */
  function base(k,t,H,P,T,eat){ const A=PP()[k], p=P[k], s=SC[k], o=OUT[k], f=p.f, z=K0.size[k]*s, on=E(T.back[k]-.4,T.back[k]-.1,t), S=H.S;
    A.body.getWorldQuaternion(bq); S.getWorldQuaternion(sq).invert(); bq.premultiply(sq); const q=bq.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.30*eat,0,o*.10*eat-o*.06*(1-eat),'YXZ')));
    const palm=H.palm(k,hand(k,true)); f.g.position.copy(palm).add(V(0,(f.foot===-.008?.008*z+.038*s:(f.up||0)*z),(ice?.020:.030)*s).applyQuaternion(q)); f.g.quaternion.copy(q); f.g.scale.setScalar(z*on+1e-4); p.itemP=palm.clone().add(V(0,(f.eat||.1)*.6*z,0).applyQuaternion(q)); return {A,p,s,o,f,z,on,S,q,palm}; }
  /* 甜甜圈：一口一口咬 */
  function eatPlate(k,t,H,P,T){
    const {A,p,s,o,f,z,on,S,palm}=base(k,t,H,P,T,0);
    const d=k==='a'?.12:0, sushi=f.pieces.length===8, grill=f.pieces.length===2;
    const times=(sushi?T.BT:[T.BT[1],T.BT[3]]).map(x=>x+d);
    const finger=H.palm(k,hand(k,false)), root=f.g.children[0];
    const mouth=S.worldToLocal(A.head.localToWorld(V(0,k==='m'?-.10:-.094,.235)));
    f.g.visible=on>.02&&(p.a??1)>.35&&t<T.LAUGH+.53;
    if(!f.g.visible)return;
    f.g.quaternion.copy(bq);
    f.g.position.copy(palm).add(V(-o*.036,.032,.015).multiplyScalar(z).applyQuaternion(bq));
    const together=E(T.ATE,T.ATE+.42,t);
    f.g.position.lerp(palm.clone().lerp(finger,.5).add(V(0,.028*z,0)),together);
    f.g.quaternion.slerp(new THREE.Quaternion(),together);
    p.steam?.(t+k.charCodeAt(0)*.33,E(T.back[k]-.1,T.back[k]+.48,t)*(1-E(times.at(-1)-1,times.at(-1)-.35,t)));
    const count=grill?1:2, offset=V(0,.021*s,0);
    f.originalScales??=f.pieces.map(obj=>obj.scale.x);
    for(let j=0;j<f.pieces.length;j++){
      const obj=f.pieces[j], b=times[Math.floor(j/count)];
      obj.position.copy(f.rests[j]);obj.visible=t<b+.06;
      if(grill)obj.rotation.set(0,(k==='m'?PI:0)-.076,0);
      if(j%count)obj.scale.setScalar(f.originalScales[j]*(1-E(b-.12,b+.06,t)));
    }
    const i=times.findIndex(b=>t<b+.06);
    if(i<0){p.finger=mouth.clone().lerp(palm,E(times.at(-1)+.06,T.ATE+.35,t));return}
    const b=times[i],piece=f.pieces[i*count];
    const world=v=>S.worldToLocal(root.localToWorld(v));
    const local=v=>root.worldToLocal(S.localToWorld(v));
    const grip=grill?V(-62,0,0):V(0,14,0);
    const rest=world(piece.position.clone().add(grip.clone().applyQuaternion(piece.quaternion)));
    const lift=E(b-.69,b-.08,t), take=E(b-.79,b-.66,t);
    const axis=V(o*.48,.78,-.41).normalize().applyQuaternion(bq);
    const goal=mouth.clone().sub(grill?axis.clone().multiplyScalar(.112*z):offset);
    if(grill){
      const dir=axis.clone().applyQuaternion(bq.clone().invert());
      piece.quaternion.slerp(new THREE.Quaternion().setFromUnitVectors(V(1,0,0),dir),lift);
    }
    const target=rest.clone().sub(grill?V():offset).lerp(goal,lift);
    if(grill)target.y+=.011*s*(1-lift);
    target.y+=.032*s*sin(PI*lift);
    if(i>0)target.lerp(goal,1-E(times[i-1]+.07,b-.8,t));
    p.finger=target;
    const held=finger.clone().add(grill?V():offset);
    piece.position.lerp(local(held).sub(grip.applyQuaternion(piece.quaternion)),take);
    p.itemP=target.clone();
  }
  function biteUp(k,t,H,P,T){ const d=k==='a'?.12:0, eat=E(T.BT[0]-.85+d,T.BT[0]-.2+d,t), {A,p,s,o,f,z,on,S,q}=base(k,t,H,P,T,eat), n=T.BT.filter(b=>t>b+.06+d).length; f.bite(n); f.g.visible=on>.02&&(p.a??1)>.35&&n<f.stages.length&&(!jp||t<T.ATE+d);
    const c=S.worldToLocal(A.head.localToWorld(V(0,k==='m'?-.094:-.067,jp?.265:.238))), bite=max(...T.BT.map(b=>IN(b-.34+d,b-.03+d,b+.10+d,b+.40+d,t))); let g=f.edge[0]; T.BT.forEach((b,i)=>{ if(i+1<f.edge.length) g+=(f.edge[i+1]-f.edge[i])*E(b+.06+d,b+.42+d,t); });
    const biteX=f.biteX?f.biteX.reduce((x,v,i,L)=>i?x+(v-L[i-1])*E(T.BT[i-1]+.06+d,T.BT[i-1]+.42+d,t):v,0):0; c.add(V(-biteX*z,-g*z,.004).applyQuaternion(q)).add(V(o*.03*s,-.115*s*(1-bite),0)); p.grip=c; if(eat>0) f.g.position.lerp(c.clone(),eat); }
  /* 聖代：內側的手拿湯匙，舀一匙 → 送進嘴巴；吃完把空杯放到桌上 */
  function scoopUp(k,t,H,P,T){ const {A,p,s,o,f,z,on,S,q}=base(k,t,H,P,T,0), d=k==='a'?.15:0, n=T.BT.filter(b=>t>b-.42+d).length; f.bite(min(n,f.stages.length-1)); f.g.visible=on>.02&&(p.a??1)>.35;
    const put=E(T.PUTD+.05,T.PUTD+.45,t); if(put>0){ const v=p.tab.clone().add(V(0,-f.foot*z,0)); f.g.position.lerp(v,put); f.g.quaternion.slerp(new THREE.Quaternion(),put); f.g.scale.setScalar(z*(1-E(T.LAUGH+2.2,T.LAUGH+2.7,t))+1e-4); }
    const m=p.sp, w=E(T.E0-.1,T.E0+.3,t)*(1-E(T.ATE+.10,T.ATE+.40,t)); m.g.visible=w>.02; const mo=S.worldToLocal(A.head.localToWorld(V(0,k==='m'?-.094:-.067,.242))); let u=0, load=0; for(const b of T.BT){ u=max(u,IN(b-.44+d,b-.08+d,b+.14+d,b+.52+d,t)); if(t>b-.46+d&&t<b+.05+d) load=1; }
    const cup=f.g.position.clone().add(V(-o*.006,f.cup[min(n,4)]*z,.016*s).applyQuaternion(q)), tip=cup.lerp(mo,u).add(V(0,.05*s*sin(PI*u),.035*s*sin(PI*u))), L=.092*z, g=tip.clone().add(V(-o*.084,.050-.120*u,.050).normalize().multiplyScalar(L*.92).applyQuaternion(bq)); p.spoonGrip=g;
    const palm=H.palm(k,hand(k,false)), dirv=tip.clone().sub(palm); dirv.normalize(); m.g.position.copy(tip); m.g.quaternion.setFromUnitVectors(V(0,1,0),dirv); m.g.scale.setScalar(z*w+1e-4); m.b.visible=!!load; if(w>0&&t<T.PUTD) p.itemP=f.g.position.clone().add(V(0,.09*z,0)); if(t>=T.PUTD) p.itemP=p.tab.clone(); }
  return def; }
export const FOODS={...EXTRA_FOODS,...FASTFOOD_ACTS,xFoodBreakfast:BREAKFAST_ACT,xFoodJapanese:foodAct('japanese'),xFoodIce:foodAct('ice'),xFoodDonut:foodAct('donut'),xFoodJapaneseSit:sitAct('japanese'),xFoodIceSit:sitAct('ice'),xFoodDonutSit:sitAct('donut')};
