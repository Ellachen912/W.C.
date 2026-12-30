/* 漢堡店 xFoodBurger、披薩店 xFoodPizza（12-30 家長同意的分鏡，全部重寫）。
   漢堡：端著托盤坐下 → 兩人都坐定 → 薯條兩次 → 漢堡兩大口 → 喝一口 → 摸肚子大笑 → 離開。
   披薩：市長拿盒子、Avery 拿兩杯 → 坐定開盒冒熱氣 → 手伸進去拿 → 咬一口拉絲 → 第二片比賽拉得長，斷掉嚇一跳 → 吃完大笑 → 喝一口 → 離開。
   兩家：先坐好的人左右搖晃等；坐椅子的方式不改；東西留在桌上，鏡頭看不到才收（vip_meal.js）。桌椅、手腳長度都不改。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { visitDoorFor,approachVisitDoor } from './visit-doors.js?v=fd5';
import { burgerFood,sodaCup,mealTray,friesBox,fryPinch,pizzaBox,pizzaSlice,cheesePull,CUP_TOP,CUP_R,TRAY,PIZZA_R,PIZZA_BOX,CUTS } from './vip_fastfood_props.js';
import { swayOf,seatTilt,swayHead,SWAY_BODY,makeSteam,leaveOnTable,clearLeft } from './vip_meal.js';
const {E,IN,HH,PP,secs,dir,heights,fade,aside}=SHOPKIT,{PI,sin,cos,max,min,hypot}=Math,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const K=['m','a'],side={m:-1,a:1},yaw={m:1.16,a:-1.16},fwd=y=>V(sin(y),0,cos(y)),UP=V(0,1,0);
const curve=(p,t,v,y=dir(p.at(-2),p.at(-1)))=>({t0:t,t1:t+secs(p,v),curve:p,yaw:y,steady:true});
const pair=f=>Object.fromEntries(K.map(k=>[k,f(k)])), near=(a,b)=>a+((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
/* 靠近鏡頭的那隻手（食物）、靠近店面的那隻手（飲料） */
const FH={m:1,a:0},CH={m:0,a:1},sg=i=>i?-1:1;
const quatOf=(k,H)=>PP()[k].body.getWorldQuaternion(new THREE.Quaternion()).premultiply(H.S.getWorldQuaternion(new THREE.Quaternion()).invert());
const lip=(k,H)=>{const A=PP()[k];return H.S.worldToLocal(A.head.localToWorld(V(0,k==='m'?-.094:-.088,.222)));};
/* 食物從嘴的下面、旁邊送上來（頭大手短，手舉不到嘴的正前方） */
const under=(k,i,H,x=.45,y=-.88,z=-.06)=>V(sg(i)*x,y,z).normalize().applyQuaternion(quatOf(k,H));
const lap=i=>[sg(i)*.150,.300,.082];   // 手放大腿兩側，不碰桌邊
/* 跟著上半身一起前傾後仰的點（身體座標） */
const onBody=(k,x,y,z)=>HH().S.worldToLocal(PP()[k].body.localToWorld(V(x,y,z)));
const aim=(z,up)=>{const x=up.clone().cross(z);if(x.lengthSq()<1e-6)x.set(1,0,0);x.normalize();return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,z.clone().cross(x),z));};

/* 兩家共用：走去、坐下、起身、坐著的姿勢、門、收尾 */
function base(info,o){
  const F=info.from,{go,back,jog,spd,seatX,pitch,down,joy,end,C,up}=o,arr=pair(k=>go[k]+secs(F[k],jog));
  const sit=pair(k=>[side[k]*seatX[k],.018]),sitK=(k,t)=>E(up[k]+.15,up[k]+1.85,t)*(1-E(down[k]+.02,down[k]+1.78,t));
  const wait=(k,t)=>swayOf(t,up[k]+2.05,C-.05);
  const seatMove=k=>[[up[k],up[k]+1.88,...sit[k],yaw[k],1],[down[k],down[k]+1.88,...o.stand[k],yaw[k],1],[down[k]+1.94,down[k]+2.55,...o.stand[k],0]];
  let idle=null;const def={soft:true,absY:true,jupKeep:true,seconds:end,cam:1.65,mateCam:1.55,camF:1.8,leanMax:.13,sitK,sitSink:info.seat.sink,hopEnd:null,hops:[],seatMove,arr,
    run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k],go[k]+.4,arr[k]-.3,arr[k],t):0,
    hop(k,t){const P=HH()?.props;if(!P?.y)return 0;const h=o.walkY&&t<o.ret[k]?P.y(k,t):P.ground[k],s=sitK(k,t);return h+(P.lift[k]-h)*s;},
    pose(k,t,A,B){const sk=sitK(k,t);if(sk<.001)return;const {body,legs,knees,ankles}=B,q=new THREE.Quaternion(),w=wait(k,t),kick=E(up[k]+2,up[k]+2.6,t)*(1-E(down[k]-.5,down[k],t))*.10;
      for(let i=0;i<2;i++){legs[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(k==='m'?-1.76:-1.58,i?.08:-.08,0,'YXZ')),sk);knees[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(1.43-kick*(1+sin(t*3.9+i*PI)),0,0)),sk);ankles[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(.1,0,0)),sk);}
      body.position.multiplyScalar(1-sk);seatTilt(B,pitch(k,t)*sk,w*SWAY_BODY*sk);const u=(o.rise?.(k,t)||0)*sk/(k==='m'?.56:.448);if(u)body.position.add(V(0,.036*u,.040*u));
      if(o.rise){const d=V(0,-.036*u,-.030*u).applyQuaternion(body.quaternion.clone().invert());legs.forEach(l=>{const p0=l.userData.seatP??=l.position.clone();l.position.copy(p0).add(d);});/* 腿留在椅子上，不頂到桌板 */}},
    actor(k,t,A,H){swayHead(A,wait(k,t));o.actor?.(k,t,A,H);const P=H.props,q=H.pos(k),e=F[k].at(-1),d=hypot(q.x-e[0],q.z-e[1]),a=o.inside&&t>go[k]&&t<o.ret[k]?(t>=arr[k]-.02&&t<back[k]+.02?0:min(1,d/.042)):1;P[k].a=a;fade(A,a);if(P.door&&(t>go[k]&&t<arr[k]+.3||t>back[k]-.4&&t<o.ret[k]))approachVisitDoor(P.door,A.out.obj.position);if(k==='m'&&A.out.jupiter)aside(A.out,E(0,1,t)*(1-E(end-1,end-.1,t)));},
    actorEnd(k,A){fade(A,1);o.actorEnd?.(k,A);},
    build(S,H){clearLeft(H.lot);const P={},y=S.getWorldPosition(V()).y,top=H.lot.localToWorld(V(0,info.seat.y,0)).y-y;P.ty=H.lot.localToWorld(V(0,info.table.y,0)).y-y;P.lift=pair(k=>top-info.seat.sink[k]);P.y=heights(S,H,info.way,{m:[0,o.ret.m],a:[0,o.ret.a]},info.deep);P.ground=pair(k=>P.y(k,o.ret[k]));P.door=visitDoorFor(H.lot,info.kind);idle=H.lot.getObjectByName('fastfood-table-props-'+info.kind);if(idle)idle.visible=false;for(const k of K)P[k]={a:1,foodP:V()};o.build(S,H,P);return P;},
    end(H){if(H.t>end-.6)leaveOnTable(H,o.left(H.props),idle);else if(idle)idle.visible=true;const c=globalThis.__actClose;if(c){c.k=0;c.cine=0;c.front=0;}}};
  return def;
}
const camOn=()=>{const c=globalThis.__actClose??={k:0,at:V()};c.k=0;c.cine=1;c.front=1;};
const sorter=(...L)=>L.forEach(l=>l.sort((a,b)=>a[0]-b[0]));
/* 和對方說笑時臉不要整個轉到側面：看對方和鏡頭的中間 */
const soft=(k,z=.30)=>()=>HH().front(k==='m'?'a':'m',0,.62,.05).add(V(0,0,z));

/* ==================== 漢堡 ==================== */
const CUP_S=.66, BUR_S=.64;
function burger(info){
  const F=info.from,W=info.way,go={m:1.3,a:1.7},jog=.35,spd=.20,arr=pair(k=>go[k]+secs(F[k],jog)),inside=max(arr.m,arr.a),serve={m:inside+.15,a:inside+.75},back={m:inside+1.75,a:inside+2.75};
  const ret=pair(k=>back[k]+secs(W[k],spd)),stand=pair(k=>W[k][0]),up=pair(k=>ret[k]+1.0),seated=pair(k=>up[k]+1.95),C=max(seated.m,seated.a),Q=x=>C+x,dl={m:0,a:.18},at=(k,x)=>C+dl[k]+x;
  const place=pair(k=>[up[k]+1.12,up[k]+1.90]);
  /* 坐定以後（秒）：薯條兩次、漢堡兩口、喝一口、摸肚子 */
  const fry=pair(k=>[[at(k,.02),at(k,.50),at(k,1.22)],[at(k,1.92),at(k,2.36),at(k,3.08)]]), bur=pair(k=>({grab:at(k,4.05),b:[at(k,5.05),at(k,6.75)],gone:at(k,6.88)})), sip=pair(k=>({grab:at(k,7.95),a:at(k,8.55),b:at(k,9.75),put:at(k,10.35)}));
  const BL=[Q(10.9),Q(11.9),Q(14.6),Q(15.6)],joy=Q(12.35),down=pair(k=>Q(15.75)+(k==='a'?.25:0)),end=Q(15.75+2.9);
  const belly=(k,t)=>bur[k].b.reduce((n,b)=>n+E(b+.15,b+1.0,t)/2,0)*(1-E(down[k]+.2,down[k]+1.7,t));
  const reach=(k,t)=>max(IN(place[k][0]-.1,place[k][0]+.6,place[k][1],place[k][1]+.4,t),...fry[k].map(([a,g,m])=>IN(a-.05,g-.04,g+.05,m-.1,t)),IN(bur[k].grab-.62,bur[k].grab-.06,bur[k].grab+.05,bur[k].b[0]-.25,t),IN(sip[k].grab-.5,sip[k].grab-.04,sip[k].grab+.05,sip[k].a,t),IN(sip[k].b+.1,sip[k].put-.05,sip[k].put+.05,sip[k].put+.5,t));
  const pitch=(k,t)=>(k==='m'?.32:.52)*reach(k,t)-(k==='m'?.32:.28)*IN(...BL,t)+.05*sin((t-C)*2.1+(k==='a'?1:0))*IN(BL[1],BL[1]+.4,BL[2]-.4,BL[2],t);
  const move={},look={},face={},fx={},hands={},nod={},lean={},squat={};
  /* 托盤：手上 → 桌上 */
  const trayAt=(k,t,H)=>{const q=H.pos(k,t),y0=q.yaw,w=E(...place[k],t),p=H.front(k,0,k==='m'?.405:.415,k==='m'?.212:.250,t),r=V(side[k]*.112,H.props.ty+.001,.030),y1=near(y0,-side[k]*PI/2);
    if(t<serve[k]+1.2){const s=E(serve[k],serve[k]+1.15,t);p.lerp(V(info.window[0]+side[k]*.07,.30,info.window[1]),1-s);}
    p.lerp(r,w);p.y+=.030*sin(PI*w);return {p,yaw:y0+(y1-y0)*w};};
  const inTray=(k,v,t,H)=>{const T=trayAt(k,t,H);return v.clone().applyAxisAngle(UP,T.yaw).add(T.p);};
  const fx0=k=>k==='m'?-.047:.047, FRY=k=>V(fx0(k),.004,-.006), BUR=()=>V(0,.004,-.004), CUP=k=>V(-fx0(k),.004,.004);
  const trayGrip=(k,i,t)=>inTray(k,V(sg(i)*(TRAY[0]/2+.004),.004,k==='m'?-.022:-.040),t,HH());
  const fryTop=(k,t)=>inTray(k,FRY(k).add(V(0,.052,-.004)),t,HH());
  const fryMouth=(k,H)=>{const d=under(k,FH[k],H);return lip(k,H).addScaledVector(d,.054);};
  const brest=(k,t,H)=>inTray(k,BUR(),t,H);
  const bAway=(k,H)=>V(0,-.94,.30).normalize().applyQuaternion(quatOf(k,H));
  const burPos=(k,t,H)=>{const B=bur[k],m=lip(k,H),d=bAway(k,H),R=.034,far=m.clone().addScaledVector(d,R+.050),bite=max(...B.b.map(b=>IN(b-.50,b-.06,b+.12,b+.62,t)));
    const p=brest(k,t,H).lerp(far.addScaledVector(d,-(.036)*bite),E(B.grab+.02,B.b[0]-.35,t));p.y-=.020*E(B.grab+.02,B.b[0]-.35,t)*(1-bite);return p;};
  const burGrip=(k,i,t)=>{const H=HH(),q=quatOf(k,H),w=E(bur[k].grab+.02,bur[k].b[0]-.35,t);return burPos(k,t,H).add(V(sg(i)*.045,0,-.012*w).applyQuaternion(q)).add(V(0,.020-.016*w,0));};
  const cupBase=(k,t,H)=>{const S=sip[k],m=lip(k,H),f=fwd(yaw[k]);return inTray(k,CUP(k),t,H).lerp(m.addScaledVector(f,.012).add(V(0,-CUP_TOP*CUP_S-.002,0)),IN(S.grab+.02,S.a-.05,S.b,S.put-.04,t));};
  const cupGrip=(k,t)=>{const H=HH(),q=quatOf(k,H);return cupBase(k,t,H).add(V(sg(CH[k])*CUP_R*CUP_S*.9,.034,-.012).applyQuaternion(q));};
  for(const k of K){const a=k==='a',f=fry[k],B=bur[k],S=sip[k],i=FH[k],j=CH[k];
    move[k]=[[...F[k][0],a?-.75:.75],[go[k]-.55,go[k],...F[k][0],dir(F[k][0],F[k][1])],curve(F[k],go[k],jog),[back[k]-.95,back[k],...F[k].at(-1),dir(W[k].at(-1),W[k].at(-2))],curve([...W[k]].reverse(),back[k],spd),[ret[k],ret[k]+.92,...stand[k],yaw[k]]];
    const at0=()=>brest(k,HH().t,HH()).add(V(0,.03,0)),food=()=>HH().props[k].foodP;
    look[k]=[[0,'mate'],[go[k]-.55,null],[ret[k]-.2,'mate'],[up[k]+.7,at0],[seated[k]-.1,'mate'],[C-.02,at0],[f[0][1]+.25,food],[f[0][2]+.20,soft(k)],[f[1][0]-.05,at0],[f[1][1]+.25,food],[f[1][2]+.20,soft(k)],[B.grab-.6,at0],[B.grab+.3,food],[B.b[0]+.35,soft(k)],[B.b[1]-.65,food],[B.b[1]+.35,soft(k)],[S.grab-.5,()=>cupBase(k,HH().t,HH()).add(V(0,.05,0))],[S.a+.2,soft(k,.5)],[S.b+.15,()=>cupBase(k,HH().t,HH()).add(V(0,.05,0))],[S.put+.1,soft(k)],[BL[0]+.3,()=>HH().front(k,0,.36,.22)],[joy-.25,soft(k,.18)],[down[k]-.1,'mate']];
    face[k]=[[0,'smile'],[f[0][2]-.28,'singOpen'],[f[0][2]+.10,'smile'],[f[1][2]-.28,'singOpen'],[f[1][2]+.10,'smile'],[f[1][2]+.38,'laugh'],[f[1][2]+.95,'smile'],[B.b[0]-.34,'singOpen'],[B.b[0]+.08,'smile'],[B.b[1]-.34,'singOpen'],[B.b[1]+.10,'smile'],[B.b[1]+.42,'laugh'],[B.b[1]+1.0,'smile'],[S.a-.05,'blow'],[S.b,'smile'],[BL[0]+.5,'calm'],[joy-.1,'laugh'],[BL[2],'smile']];
    const chew=(t0,n)=>Array.from({length:n},(_,x)=>[t0+x*.30,t0+x*.30+.12,t0+x*.30+.14,t0+x*.30+.28,.045]);
    nod[k]=[[.3,.55,.7,1.0,.12],...chew(f[0][2]+.16,2),...chew(f[1][2]+.16,3),[B.b[0]-.45,B.b[0]-.04,B.b[0]+.12,B.b[0]+.55,.30],...chew(B.b[0]+.58,2),[B.b[1]-.45,B.b[1]-.04,B.b[1]+.12,B.b[1]+.55,.30],...chew(B.b[1]+.58,2),[BL[0],BL[1],BL[2],BL[3],-.06]];
    lean[k]=[];fx[k]=[[f[0][2]+.10,'star'],[f[1][2]+.18,'flower',null,3],[B.b[1]+.42,'flower',null,3],[joy,'joystar',[]]];
    const L=[[],[]],put=(n,...r)=>L[n].push(...r);
    for(const n of [0,1])put(n,[serve[k]+.35,serve[k]+1.02,t=>trayGrip(k,n,t)],[place[k][1]+.02,place[k][1]+.46,lap(n)]);
    f.forEach(([a0,g,m],x)=>put(i,[a0,g,t=>fryTop(k,t)],[g+.08,m-.06,()=>fryMouth(k,HH())],...(x?[]:[[m+.14,m+.58,lap(i)]])));
    for(const n of [0,1])put(n,[n===i?f[1][2]+.16:B.grab-.62,B.grab-.02,t=>burGrip(k,n,t)],[B.gone+.02,B.gone+.55,lap(n)]);
    put(j,[S.grab-.50,S.grab,t=>cupGrip(k,t)],[S.put,S.put+.45,lap(j)]);
    for(const n of [0,1])put(n,[BL[0],BL[1]-.2,t=>onBody(k,n?-.075:.075,.35+.018*sin((t-BL[1])*5+(n?1:0)),.137+.031*belly(k,t))],[BL[2]+.1,BL[2]+.7,lap(n)],[down[k]+.1,down[k]+.7,null]);
    sorter(...L,look[k],face[k],nod[k]);hands[k]=L;squat[k]=[[up[k]-.1,up[k]+.26,up[k]+.31,up[k]+.72,.14],[down[k]+.36,down[k]+.65,down[k]+.73,down[k]+1.07,.13]];}
  const saved=new WeakMap(),deform=(A,w)=>{for(const o of A.body.children){if(!o.userData.fastfoodBelly||o.userData.bellyAmount===w)continue;o.userData.bellyAmount=w;const p=o.geometry.attributes.position;if(!saved.has(o))saved.set(o,p.array.slice());const r=saved.get(o);for(let i=0;i<r.length;i+=3){const y=r[i+1],z=r[i+2],rad=hypot(r[i],z);p.array[i+2]=z+(y>.28&&y<.47&&z>0&&rad>.001?.040*w*sin(PI*(y-.28)/.19)**2*(z/rad)**2:0);}p.needsUpdate=true;o.geometry.computeVertexNormals();}};
  const def=base(info,{go,back,jog,spd,seatX:{m:.292,a:.274}   /* 肚子在桌子外面，不卡桌邊（12-30 家長） */,pitch,down,joy,end,C,up,ret,stand,actor(k,t,A){if(k==='m')deform(A,belly(k,t));},actorEnd(k,A){if(k==='m')deform(A,0);},
    build(S,H,P){for(const k of K){const c=sodaCup(S);c.scale.setScalar(CUP_S);const b=burgerFood(S,k);b.g.scale.setScalar(BUR_S*(k==='m'?1:1.10));Object.assign(P[k],{tray:mealTray(S),fries:friesBox(S),pinch:fryPinch(S),burger:b,cup:c});}},
    left:P=>K.flatMap(k=>[P[k].tray,P[k].fries.g,P[k].cup])});
  for(const k of K)move[k].push(...def.seatMove(k));
  return Object.assign(def,{move,look,face,fx,hands,nod,lean,squat,belly,T:{C,up,down,ready:up,back,arr,ret,seated,fry,bur,sip,joy,end},
    props(t,H,_,P){if(!PP().m?.on||!PP().a?.on)return;for(const k of K){const p=P[k],T=trayAt(k,t,H),on=t>serve[k]-.02,B=bur[k],S=sip[k],q=new THREE.Quaternion().setFromAxisAngle(UP,T.yaw);
      p.tray.visible=on;p.tray.position.copy(T.p);p.tray.quaternion.copy(q);p.fries.g.visible=on;p.fries.g.position.copy(inTray(k,FRY(k),t,H));p.fries.g.quaternion.copy(q);p.fries.g.rotateY(PI);p.fries.left(t<fry[k][0][1]?2:t<fry[k][1][1]?1:0);
      p.cup.visible=on;p.cup.position.copy(cupBase(k,t,H));p.cup.quaternion.copy(q);
      const f=fry[k].find(([a,g,m])=>t>=g&&t<m+.05);p.pinch.visible=!!f;if(f){const palm=H.palm(k,FH[k]),d=lip(k,H).sub(palm).normalize(),z=V(0,.55,0).addScaledVector(fwd(yaw[k]),.5).normalize().lerp(d,E(f[1]+.1,f[2]-.2,t)).normalize();p.pinch.position.copy(palm).addScaledVector(z,.010);p.pinch.quaternion.copy(aim(z,UP));p.foodP.copy(p.pinch.position).addScaledVector(z,.03);}
      const b=p.burger.g;b.visible=on&&t<B.gone;p.burger.bite(t<B.b[0]+.06?0:2);b.position.copy(burPos(k,t,H));const w=E(B.grab+.05,B.b[0]-.35,t),fd=fwd(yaw[k]);b.quaternion.copy(q);
      if(w>0){const m=lip(k,H).sub(b.position).normalize(),z=m.multiplyScalar(-.75).addScaledVector(fd,.55).normalize();b.quaternion.slerp(aim(z,UP),w);}if(t>B.grab-.7&&b.visible)p.foodP.copy(b.position).add(V(0,.025,0));}
      camOn();}});
}

/* ==================== 披薩 ==================== */
function pizza(info){
  const F=info.from,W=info.way,go={m:1.3,a:2.5},jog=.35,spd=.20,arr=pair(k=>go[k]+secs(F[k],jog)),inside=max(arr.m,arr.a),back={m:inside+.35,a:inside+2.45};
  /* Avery 先繞到桌子前面，把市長那杯放到他手邊，再去坐自己的位子 */
  const P0=[-.080,.248],wa=[...W.a].reverse(),pathA=[...wa.slice(0,-1),[-.60,.50],[-.36,.60],[-.16,.50],P0];
  const stand=pair(k=>W[k][0]),stop=back.a+secs(pathA,spd),give=[stop+.18,stop+.90],ret={m:back.m+secs(W.m,spd),a:give[1]+.80+secs([P0,stand.a],spd)},up=pair(k=>ret[k]+(k==='a'?1.05:.95)),seated=pair(k=>up[k]+1.95),C=max(seated.m,seated.a),dl={m:0,a:.22},Q=x=>C+x;
  const placeB=[up.m+1.10,up.m+1.92],placeC=[up.a+1.15,up.a+1.92],open=[Q(.05),Q(.95)];
  /* 吃三次：0 第一次拉絲、1 比賽拉很長（斷掉嚇一跳）、2 斷掉以後再吃一片。b 咬下、s 起司斷掉 */
  const cycle=(p,n)=>{const b=p+1.95,s=b+[2.05,4.20,1.45][n];return {p,r:p+.55,g:p+.62,b,s,b2:s+1.05,b3:s+1.85,gone:s+1.97};};
  const sl=pair(k=>{const c0=cycle(Q(1.10)+dl[k],0);const c1=cycle(Q(1.10)+(c0.gone-c0.p)+.55+dl[k]*.6,1);return [c0,c1,cycle(c1.gone+.55,2)];}), laughAt=max(sl.m[2].gone,sl.a[2].gone)+.25;
  const sip=pair(k=>({grab:laughAt+1.75+dl[k],a:laughAt+2.35+dl[k],b:laughAt+3.45+dl[k],put:laughAt+4.05+dl[k]})),down=pair(k=>sip.a.put+.35+(k==='a'?.25:0)),joy=laughAt,end=down.a+2.75;
  const BC=()=>V(.008,HH().props.ty+.001,.077), CM=()=>V(-.124,HH().props.ty+.001,.114), CM2=()=>V(-.128,HH().props.ty+.001,-.040), shift=[give[1]+1.15,give[1]+1.85], CA=()=>V(.160,HH().props.ty+.001,-.040);
  const pull=(k,t,n)=>{const c=sl[k][n];return E(c.b+.14,c.b+[1.75,2.5,1.25][n],t)*(1-E(c.s+.05,c.s+.75,t));};
  const reach=(k,t)=>max(k==='m'?IN(placeB[0]-.1,placeB[0]+.6,placeB[1],placeB[1]+.4,t):IN(placeC[0]-.1,placeC[0]+.6,placeC[1],placeC[1]+.4,t),k==='m'?IN(open[0]-.05,open[0]+.40,open[0]+.60,open[1]+.2,t):0,...sl[k].map((c,n)=>IN(c.p-.02,c.r-.04,c.g+.12,c.g+.85,t)),.7*IN(sip[k].grab-.5,sip[k].grab,sip[k].grab+.05,sip[k].a,t),.7*IN(sip[k].b+.1,sip[k].put-.04,sip[k].put+.05,sip[k].put+.4,t));
  const pitch=(k,t)=>(k==='m'?.60:.68)*reach(k,t)-.20*pull(k,t,0)-.40*pull(k,t,1)-.14*pull(k,t,2)-.10*IN(joy-.1,joy+.3,joy+1.1,joy+1.5,t);
  /* 坐在桌子外面，拿披薩時屁股微微離椅、身體越過桌邊往前伸，手才搆得到，也不會卡桌子 */
  const rise=(k,t)=>max(...sl[k].map(c=>IN(c.p-.05,c.r-.06,c.g+.10,c.g+.75,t)),k==='m'?.8*IN(shift[0]-.5,shift[0]-.05,shift[1],shift[1]+.45,t):0,.5*IN(sip[k].grab-.5,sip[k].grab-.03,sip[k].grab+.05,sip[k].a,t),.5*IN(sip[k].b+.1,sip[k].put-.04,sip[k].put+.05,sip[k].put+.4,t));
  const swing=(k,t)=>{const c=sl[k][1];return IN(c.b+1.3,c.b+1.8,c.s-.15,c.s,t)*sin((t-c.b-1.3)*2*PI/.80);};
  const move={},look={},face={},fx={},hands={},nod={},lean={},squat={};
  const boxCarry=(t,H)=>H.front('m',0,.405,.278,t), boxPose=(t,H)=>{const w=E(...placeB,t),q=H.pos('m',t),p=boxCarry(t,H).lerp(BC(),w);p.y+=.026*sin(PI*w);return {p,yaw:q.yaw+(near(q.yaw,0)-q.yaw)*0+(near(q.yaw,PI/2)-q.yaw)*(1-w)*0+(0-q.yaw)*w};};
  const boxGrip=(i,t)=>{const H=HH(),b=boxPose(t,H),w=E(...placeB,t),hold=V(sg(i)*(PIZZA_BOX/2+.004),.008,-.050).applyAxisAngle(UP,b.yaw).add(b.p),set=b.p.clone().add(V(-PIZZA_BOX/2-.004,.016,i?.050:-.050));return hold.lerp(set,w);};
  /* 市長把 Avery 放的那杯挪到裡面一點，拿披薩才不會碰到 */
  /* 三片都在自己這一側：正中間、靠鏡頭、靠店面（手都搆得到） */
  const ang=(k,n)=>(k==='m'?-PI/2:PI/2)+[0,-1,1][n]*(k==='m'?-1:1)*PI/3, out=(k,n)=>V(sin(ang(k,n)),0,cos(ang(k,n)));
  /* 手捏餅皮靠自己這一邊的位置 */
  const crust=(k,n)=>{const a=ang(k,n)-[0,-1,1][n]*(k==='m'?-1:1)*.38;return BC().add(V(sin(a)*(PIZZA_R+.010),.030,cos(a)*(PIZZA_R+.010)));};
  const biteHand=(k,H,cut)=>lip(k,H).addScaledVector(under(k,FH[k],H,.42,-.90,-.02),.016+PIZZA_R*(1-cut));
  const pullTo=(k,n,t)=>{const H=HH(),s=sg(FH[k]);return n===1?H.front(k,s*(.275+.022*swing(k,t)),.330,.050+.03*swing(k,t)):H.front(k,s*(n?.190:.205),.350,.150);};
  const holdAt=k=>()=>HH().front(k,sg(FH[k])*.115,.450,k==='m'?.165:.205);
  const cupBase=(k,t,H)=>{const S=sip[k],m=lip(k,H),w=E(...shift,t),c=k==='m'?CM().lerp(CM2(),w).add(V(0,.014*sin(PI*w),0)):CA();return c.lerp(m.addScaledVector(fwd(yaw[k]),.012).add(V(0,-CUP_TOP*.82-.002,0)),IN(S.grab+.02,S.a-.05,S.b,S.put-.04,t));};
  const ch={m:1,a:1};   // 市長那杯在靠鏡頭那邊、Avery 那杯在靠店面那邊
  const cupGrip=(k,t)=>{const H=HH(),q=quatOf(k,H);return cupBase(k,t,H).add(V(sg(ch[k])*CUP_R*.82*.9,.040,-.014).applyQuaternion(q));};
  for(const k of K){const a=k==='a',i=FH[k],S=sip[k],boxL=()=>BC().add(V(side[k]*.04,.02,0)),food=()=>HH().props[k].foodP;
    move[k]=[[...F[k][0],a?-.75:.75],[go[k]-.55,go[k],...F[k][0],dir(F[k][0],F[k][1])],curve(F[k],go[k],jog)];
    if(a)move.a.push(curve(pathA,back.a,spd,PI),[give[1]+.20,give[1]+.80,...P0,PI*.62],curve([P0,[.10,.335],stand.a],give[1]+.80,spd),[ret.a,ret.a+1.0,...stand.a,yaw.a]);else move.m.push(curve([...W.m].reverse(),back.m,spd),[ret.m,ret.m+.88,...stand.m,yaw.m]);
    look[k]=[[0,'mate'],[go[k]-.55,null],...(a?[[stop-.5,()=>CM().add(V(0,.05,0))],[give[1]+.3,'mate']]:[]),[ret[k]-.2,'mate'],[up[k]+.7,a?()=>CA():boxL],[seated[k]-.1,'mate'],[C-.02,()=>BC().add(V(0,.05,0))]];
    face[k]=[[0,'smile'],[open[0]+.55,'singOpen'],[open[1]+.35,'smile']];nod[k]=[[.3,.55,.7,1.0,.12]];lean[k]=a?[[give[0]-.1,give[0]+.45,give[1]+.05,give[1]+.45,.12]]:[];fx[k]=[];
    const L=[[],[]];
    if(!a)for(const n of [0,1])L[n].push([back.m-.02,back.m+.40,t=>boxGrip(n,t)],[placeB[1]+.02,placeB[1]+.46,lap(n)]);
    else{const hold=n=>[sg(n)*.150,.415,.195];
      L[0].push([back.a-.02,back.a+.40,hold(0)],[give[0]-.10,give[1]-.05,()=>CM().add(V(-.022,.040,.012))],[give[1]+.12,give[1]+.60,null],[seated.a-.55,seated.a-.1,lap(0)]);
      L[1].push([back.a-.02,back.a+.40,hold(1)],[placeC[0],placeC[1]-.03,()=>CA().add(V(.012,.040,.018))],[placeC[1]+.06,placeC[1]+.50,lap(1)]);}
    if(!a)L[1].push([shift[0]-.45,shift[0]-.02,t=>cupGrip('m',t)],[shift[1]+.02,shift[1]+.45,lap(1)]);
    if(!a)L[1].push([open[0]-.12,open[0]+.36,t=>HH().props.lidAt(t)],[open[0]+.64,open[0]+.98,lap(1)]);
    sl[k].forEach((c,n)=>{
      L[i].push([c.p,c.r,()=>crust(k,n)],[c.g+.06,c.g+.80,holdAt(k),k==='m'?.075:0],[c.b-.55,c.b-.06,()=>biteHand(k,HH(),0)],[c.b+.16,c.b+[1.75,2.45,1.25][n],t=>pullTo(k,n,t)],[c.s+.42,c.b2-.05,()=>biteHand(k,HH(),CUTS[1])],[c.b2+.12,c.b2+.40,holdAt(k)],[c.b3-.38,c.b3-.04,()=>biteHand(k,HH(),CUTS[2])],[c.gone+.02,c.gone+.55,lap(i)]);
      look[k].push([c.p-.05,()=>crust(k,n)],[c.g+.35,food],[c.b+.22,soft(k,.34)],[c.s+.30,soft(k)],[c.b2-.45,food],[c.b3+.25,soft(k)]);
      face[k].push([c.b-.36,'singOpen'],[c.b+.10,'smile'],...[[[c.b+.55,'oh'],[c.s+.08,'laugh']],[[c.b+.45,'oh'],[c.b+1.20,'smile'],[c.b+2.80,'laugh'],[c.s+.62,'laugh']],[[c.s+.08,'laugh']]][n],[c.b2-.30,'singOpen'],[c.b2+.10,'smile'],[c.b3-.26,'singOpen'],[c.b3+.12,'smile']);
      nod[k].push([c.b-.20,c.b,c.b+.08,c.b+.32,.10],[c.b2-.18,c.b2,c.b2+.06,c.b2+.26,.10],[c.b3-.18,c.b3,c.b3+.06,c.b3+.26,.10],[c.b3+.30,c.b3+.42,c.b3+.44,c.b3+.58,.05]);
      /* 拉很長的時候：眼睛變微笑【星光】→ 越拉越好笑【大笑】→ 斷掉【小嚇一跳】 */
      fx[k].push(...[[[c.b+.75,'flower',null,3]],[[c.b+1.05,'star'],[c.b+2.90,'laugh'],[max(sl.m[1].s,sl.a[1].s)+.02,'startle',[]]],[]][n]);});
    fx[k].push([joy,'joystar',[]]);face[k].push([joy-.05,'laugh'],[joy+1.55,'smile'],[S.a-.05,'blow'],[S.b,'smile']);look[k].push([joy-.1,soft(k,.18)],[S.grab-.45,()=>cupBase(k,HH().t,HH()).add(V(0,.06,0))],[S.a+.2,soft(k,.5)],[S.b+.15,()=>cupBase(k,HH().t,HH()).add(V(0,.06,0))],[S.put+.1,'mate']);
    L[ch[k]].push([S.grab-.50,S.grab,t=>cupGrip(k,t)],[S.put,S.put+.40,lap(ch[k])]);for(const n of [0,1])L[n].push([down[k]+.1,down[k]+.7,null]);
    sorter(...L,look[k],face[k],nod[k],fx[k]);hands[k]=L;squat[k]=[[up[k]-.1,up[k]+.26,up[k]+.31,up[k]+.72,.14],[down[k]+.36,down[k]+.65,down[k]+.73,down[k]+1.07,.13]];}
  const LID=1.92,lidK=t=>E(open[0]+.34,open[1]+.45,t);
  const def=base(info,{go,back,jog,spd,seatX:{m:.292,a:.274},pitch,down,joy,end,C,up,ret,stand,inside:true,walkY:true,rise,
    build(S,H,P){P.box=pizzaBox(S);P.pie=Array.from({length:6},(_,j)=>{const s=pizzaSlice(P.box.g);s.g.position.set(0,.0065,0);s.g.rotation.y=j*PI/3+PI/6+PI;return s;});P.steam=makeSteam(S,5);
      P.lidAt=t=>{const a=-LID*lidK(t),r=.100,b=BC();return V(b.x-PIZZA_BOX/2-.002,b.y+.024+r*sin(-a),b.z-PIZZA_BOX/2+r*cos(a));};
      for(const k of K){const c=sodaCup(S);c.scale.setScalar(.82);Object.assign(P[k],{cup:c,slices:[0,1,2].map(()=>pizzaSlice(S)),pull:cheesePull(S,5),web:cheesePull(S,3)});}},
    left:P=>[P.box.g,P.m.cup,P.a.cup]});
  for(const k of K)move[k].push(...def.seatMove(k));
  /* 盒子裡哪一片是誰的：角度最接近的那片 */
  const pieIx=(k,n)=>{const a=ang(k,n);let best=0,bd=9;for(let j=0;j<6;j++){const c=j*PI/3+PI/6;const d=Math.abs(near(0,c-a));if(d<bd){bd=d;best=j;}}return best;};
  return Object.assign(def,{move,look,face,fx,hands,nod,lean,squat,T:{C,up,down,ready:up,back,arr,ret,seated,stop,give,placeB,placeC,open,sl,sip,joy,end},
    props(t,H,_,P){if(!PP().m?.on||!PP().a?.on)return;const b=boxPose(t,H),bx=P.box;bx.g.visible=t>back.m+.25&&P.m.a>.35||t>placeB[1];bx.g.position.copy(b.p);bx.g.rotation.y=b.yaw;bx.lid.rotation.x=-LID*lidK(t);
      P.steam.update(t,BC().add(V(0,.03,0)),lidK(t)*(1-E(sl.m[2].g,sl.m[2].g+1.6,t))*(1-.5*E(sl.m[1].p,sl.m[2].p,t))*(1-E(down.m-1,down.m,t)),{r:.045,h:.13,size:.060});
      for(const k of K){const p=P[k],i=FH[k];
        /* 兩杯都由 Avery 拿出來 */
        const n=k==='m'?0:1,w=k==='m'?E(give[0],give[1],t):E(...placeC,t),palm=H.palm('a',n),qa=quatOf('a',H),held=palm.clone().add(V(-sg(n)*CUP_R*.82*.9,-.040,.014).applyQuaternion(qa)),rest=k==='m'?CM():CA();
        p.cup.position.copy(w<1?held.lerp(rest,w*w*(3-2*w)):cupBase(k,t,H));p.cup.visible=t>back.a+.25&&P.a.a>.35||w>=1;
        let web=false,pl=false;for(let x=0;x<3;x++){const c=sl[k][x],s=p.slices[x],ix=pieIx(k,x),took=t>=c.g-.02;P.pie[ix].g.visible=!took;s.g.visible=took&&t<c.gone;if(!s.g.visible)continue;
          const hand=H.palm(k,i),rest0=BC().add(V(0,.0065,0)),od=out(k,x),m=lip(k,H),st=t<c.b+.06?0:t<c.b2+.05?1:2;s.state(st);const cut=CUTS[st];
          const toM=m.clone().sub(hand).normalize(),flat=V(-od.x,.10,-od.z).normalize(),lay=pull(k,t,x),d=flat.clone().lerp(toM,E(c.g+.25,c.b-.45,t)).normalize();if(lay>0)d.lerp(V(d.x,d.y-(x===1?.85:.55),d.z),lay).normalize();
          const tip=hand.clone().add(V(0,.006,0)).addScaledVector(d,PIZZA_R-.004),k0=E(c.g-.02,c.g+.26,t);s.g.position.copy(rest0.clone().lerp(tip,k0));const qr=aim(V(-od.x,0,-od.z),UP),face0=fwd(yaw[k]).multiplyScalar(.55).add(UP);s.g.quaternion.copy(qr.slerp(aim(d,face0),k0));s.g.updateMatrixWorld(true);
          const edge=s.g.localToWorld(V(0,.009,-PIZZA_R*cut-.003));H.S.worldToLocal(edge);p.foodP.copy(edge);
          if(t<c.g+1.0){web=true;p.web.update(BC().addScaledVector(od,.012).add(V(0,.016,0)),edge,{broke:E(c.g+.55,c.g+.92,t),sag:.10,spread:.008,thick:.75});}
          if(t>c.b+.09&&t<c.s+.5){pl=true;p.pull.update(m.clone().addScaledVector(toM,-.006),edge,{broke:E(c.s,c.s+.34,t),swing:x===1?swing(k,t):0,sag:.20-.10*lay,spread:x===1?.013:.011,thick:x===1?1.12:1});}}
        if(!web)p.web.hide();if(!pl)p.pull.hide();}
      camOn();}});
}
burger.soft=pizza.soft=true;
export const FASTFOOD_ACTS={xFoodBurger:burger,xFoodPizza:pizza};
