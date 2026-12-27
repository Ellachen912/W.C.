/* 漢堡、披薩：與正式模型共用座面、桌面、入口；不展示食物。手腳尺寸不變。 */
import * as THREE from 'three';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { visitDoorFor,approachVisitDoor } from './visit-doors.js?v=fd5';
import { burgerFood,sodaCup,pizzaBox,pizzaSlice,cheeseStrings,CUP_TOP,CUP_R } from './vip_fastfood_props.js';
const {E,IN,HH,PP,secs,dir,heights,fade,aside}=SHOPKIT,{PI,sin,cos,max,min,hypot}=Math,V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const K=['m','a'],side={m:-1,a:1},yaw={m:1.16,a:-1.16},foodHand={m:1,a:0},fwd=y=>V(sin(y),0,cos(y));
const curve=(p,t,v)=>({t0:t,t1:t+secs(p,v),curve:p,yaw:dir(p.at(-2),p.at(-1)),steady:true});
const pair=(f)=>Object.fromEntries(K.map(k=>[k,f(k)]));
function fastfood(info){
 const pizza=info.kind==='pizza',F=info.from,W=info.way,go={m:1.3,a:3.5},jog=.35,spd=.20,arr=pair(k=>go[k]+secs(F[k],jog)),inside=max(arr.m,arr.a),back={m:inside+.75,a:inside+4.8};
 // 路徑已包含椅後站位，最後才轉身入座。
 const ret=pair(k=>back[k]+secs(W[k],spd)),stand=pair(k=>W[k][0]),sit=pair(k=>[side[k]*(info.seat.x-.012),.018]),up=pair(k=>ret[k]+1.05),C=max(up.m,up.a)+2.35,Q=x=>C+x;
 const place=pair(k=>[up[k]+1.84,up[k]+2.70]),open=Q(2.5),pick=pair(k=>[Q(4.2+(k==='a'?1.0:0)),Q(12.4+(k==='a'?.8:0))]),bite=pair(k=>pizza?[pick[k][0]+2.2,pick[k][1]+1.5]:[Q(3.6+(k==='a'?1.45:0)),Q(9.4+(k==='a'?.7:0)),Q(14.6+(k==='a'?.6:0))]);
 const sip=pair(k=>pizza?[Q(9.2+(k==='a'?.3:0)),Q(15.65+(k==='a'?.30:0))]:[Q(6.6+(k==='a'?.4:0)),Q(12.1+(k==='a'?.4:0))]);
 const down=pair(k=>Q(20.0+(k==='a'?.25:0))),joy=Q(23.0),end=Q(25.2);
 const move={},look={},face={},fx={},hands={},nod={},lean={},squat={};
 const tableY=()=>HH().props.ty, cupAt=k=>V(side[k]*.158,tableY(),.087),boxAt=()=>V(0,tableY(),.008),lip=(k,H)=>{const A=PP()[k];return H.S.worldToLocal(A.out.blowPoint?.()||A.head.localToWorld(V(0,-.09,.22)));};
 const cupGrip=(k,p)=>p.clone().addScaledVector(fwd(yaw[k]),-CUP_R*.8).add(V(0,.044,0));
 const cupPos=(k,t,H)=>cupAt(k).lerp(lip(k,H).addScaledVector(fwd(yaw[k]),.015).add(V(0,-CUP_TOP,0)),max(...sip[k].map(s=>IN(s-.55,s+.1,s+.9,s+1.55,t))));
 const carry=(k,i)=>[i?-.145:.145,k==='m'?.49:.48,.15];
 const foodRest=k=>HH().front(k,foodHand[k]?-.12:.12,.54,.18);
 const foodGrip=(k,t,H)=>{
   const q=fwd(yaw[k]),m=lip(k,H);let p=foodRest(k);
   if(pizza){for(let j=0;j<2;j++){const b=bite[k][j],a=pick[k][j];if(t<a-.65||t>b+.65)continue;const from=boxAt().add(V(side[k]*.061,.045,0));p.lerp(from,IN(a-.65,a,a+.18,a+.65,t));const raised=m.clone().addScaledVector(q,.108).add(V(0,-.065,0));p.lerp(raised,IN(a+.10,a+.90,b+.12,b+.65,t));p.lerp(m.clone().addScaledVector(q,.085).add(V(0,-.022,0)),IN(b-.55,b-.08,b+.11,b+.52,t));}}
   else {const w=max(...bite[k].map(b=>IN(b-.65,b-.08,b+.16,b+.67,t)));p.lerp(m.addScaledVector(q,.04).add(V(0,-.065,0)),w);}
   return p;
 };
 for(const k of K){const a=k==='a',o=side[k],i=foodHand[k],j=1-i,st=stand[k],u=up[k],r=ret[k],d=down[k];
 move[k]=[[...F[k][0],a?-.75:.75],[go[k]-.55,go[k],...F[k][0],dir(F[k][0],F[k][1])],curve(F[k],go[k],jog),curve([...W[k]].reverse(),back[k],spd),[r,r+.95,...st,yaw[k]],[u,u+1.88,...sit[k],yaw[k],1],[d,d+1.88,...st,yaw[k],1],[d+1.94,d+2.55,...st,0]];
 look[k]=[[0,'mate'],[go[k]-.55,null],[r-.2,'mate'],[u+.6,()=>boxAt()],[C,'mate']];face[k]=[[0,'smile'],[back[k],'smile'],[C,'smile']];nod[k]=[[.3,.55,.7,1.0,.12]];lean[k]=[];fx[k]=[];
 const food=[],drink=[]; hands[k]=[];hands[k][i]=food;hands[k][j]=drink;
 food.push([back[k],back[k]+.5,carry(k,i)]);drink.push([back[k],back[k]+.5,carry(k,j)]);
 if(pizza){
   const boxGrip=()=>boxAt().add(V(side.m*.081,.03,.08));const ownCup=()=>cupGrip(k,cupAt(k));
   if(k==='m'){food.push([...place[k],boxGrip],[place[k][1],place[k][1]+.4,null]);drink.push([...place[k],()=>boxAt().add(V(-.081,.03,-.08))],[place[k][1],place[k][1]+.45,null]);food.push([open-.5,open+.65,()=>boxAt().add(V(-.06,.11,-.04))],[open+.75,open+1.1,null]);}
   else {food.push([...place[k],()=>cupGrip('m',cupAt('a').add(V(-.035,0,-.055)))],[place[k][1],place[k][1]+.35,null]);drink.push([...place[k],ownCup],[place[k][1],place[k][1]+.35,null]);}
   for(let x=0;x<2;x++){const p=pick[k][x],b=bite[k][x];food.push([p-.65,p-.05,t=>foodGrip(k,t,HH())],[b+.18,b+.7,null]);look[k].push([p-.8,()=>boxAt()],[p+.50,()=>HH().props[k].foodP],[b+.35,'mate']);face[k].push([p+.82,'blow'],[p+1.40,'smile']);}
 }else {drink.push([...place[k],()=>cupGrip(k,cupAt(k))],[place[k][1],place[k][1]+.4,null]);food.push([u+1.84,u+2.26,t=>foodGrip(k,t,HH())],[bite[k].at(-1)+.2,bite[k].at(-1)+.75,null]);}
 for(const b of bite[k]){face[k].push([b-.30,'singOpen'],[b+.10,'smile'],[b+.42,'laugh'],[b+1.05,'smile']);look[k].push([b-.6,()=>HH().props[k].foodP],[b+.35,'mate']);nod[k].push([b-.24,b,b+.12,b+.50,.14]);lean[k].push([b-.6,b-.1,b+.11,b+.62,.10]);fx[k].push([b+.35,'flower',null,3]);}
 if(!pizza){const other=bite[a?'m':'a'][0];face[k].push([other+.45,'laugh'],[other+1.02,'smile']);}
 for(const s of sip[k]){drink.push([s-.80,s-.55,t=>cupGrip(k,cupPos(k,t,HH()))],[s+1.55,s+1.9,null]);face[k].push([s+.08,'blow'],[s+.90,'smile']);look[k].push([s-.7,()=>HH().props[k].cup.position.clone().add(V(0,.08,0))],[s+1.1,'mate']);}
 // 摸肚子、互相笑、站起跳一下；角色不靠位移假裝走路。
 for(const [n,L] of [[i,food],[j,drink]]){L.push([Q(18.4),Q(18.9),[n?-.07:.07,.31,.17]],[Q(19.5),Q(19.95),null],[joy-.15,joy+.45,[n?-.24:.24,.65,.05]],[end-.70,end-.15,null]);L.sort((a,b)=>a[0]-b[0]);}
 face[k].push([Q(18.5),'laugh'],[Q(19.7),'smile'],[joy,'laugh'],[end-.55,'smile']);look[k].push([Q(18.3),'mate'],[joy,'mate']);fx[k].push([joy,'joystar',[]]);
 face[k].sort((a,b)=>a[0]-b[0]);look[k].sort((a,b)=>a[0]-b[0]);lean[k].sort((a,b)=>a[0]-b[0]);nod[k].sort((a,b)=>a[0]-b[0]);
 squat[k]=[[u-.1,u+.26,u+.31,u+.72,.14],[d+.36,d+.65,d+.73,d+1.07,.13]];
 }
 const sitK=(k,t)=>E(up[k]+.15,up[k]+1.85,t)*(1-E(down[k]+.02,down[k]+1.78,t));
 let idle=null;
 return {soft:true,absY:true,jupKeep:true,seconds:end,cam:1.65,mateCam:1.7,camF:1.8,leanMax:.13,move,look,face,fx,hands,nod,lean,squat,sitK,sitSink:info.seat.sink,hopEnd:null,hops:[],
 T:{C,up,down,ready:up,back,arr,ret,open,pick,bite,sip,joy,end},
 run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k],go[k]+.4,arr[k]-.3,arr[k],t):0,
 hop(k,t){const P=HH()?.props;if(!P?.y)return 0;const h=t<ret[k]?P.y(k,t):P.ground[k],s=sitK(k,t);return h+(P.lift[k]-h)*s+.042*sin(PI*E(joy+(k==='a'?.12:0),joy+.82+(k==='a'?.12:0),t))**2;},
 pose(k,t,A,{body,legs,knees,ankles}){const sk=sitK(k,t);if(sk<.001)return;const q=new THREE.Quaternion();for(let i=0;i<2;i++){legs[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(k==='m'?-1.76:-1.58,i?.08:-.08,0,'YXZ')),sk);knees[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(1.43,0,0)),sk);ankles[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(.1,0,0)),sk);}body.position.multiplyScalar(1-sk);},
 build(S,H){const P={},y=S.getWorldPosition(V()).y,top=H.lot.localToWorld(V(0,info.seat.y,0)).y-y;P.ty=H.lot.localToWorld(V(0,info.table.y,0)).y-y;P.lift=pair(k=>top-info.seat.sink[k]);P.y=heights(S,H,W,{m:[0,ret.m],a:[0,ret.a]},info.deep);P.ground=pair(k=>P.y(k,ret[k]));P.door=visitDoorFor(H.lot,info.kind);idle=H.lot.getObjectByName('fastfood-table-props-'+info.kind);if(idle)idle.visible=false;
 for(const k of K)P[k]={cup:sodaCup(S),foodP:V(),a:1,...(!pizza?{burger:burgerFood(S,k)}:{strings:cheeseStrings(S),slices:[pizzaSlice(S),pizzaSlice(S)]})};
 if(pizza)P.box=pizzaBox(S);return P;},
 actor(k,t,A,H){const P=H.props,q=H.pos(k),e=F[k].at(-1),d=hypot(q.x-e[0],q.z-e[1]),a=t>go[k]&&t<ret[k]?(t>=arr[k]-.02&&t<back[k]+.02?0:min(1,d/info.fade)):1;P[k].a=a;fade(A,a);if(P.door&&(t>go[k]&&t<arr[k]+.3||t>back[k]-.4&&t<ret[k]))approachVisitDoor(P.door,A.out.obj.position);if(k==='m'&&A.out.jupiter)aside(A.out,E(0,1,t)*(1-E(joy+1,end-.3,t)));},
 actorEnd(k,A){fade(A,1);},
 props(t,H,_,P){if(!PP().m?.on||!PP().a?.on)return;
  const pmp=(k,i)=>H.palm(k,i),held=(k,i)=>t>back[k]+.35&&P[k].a>.35,box=P.box;
  if(pizza){const placeM=E(...place.m,t),q=fwd(H.pos('m').yaw),mid=pmp('m',0).add(pmp('m',1)).multiplyScalar(.5).addScaledVector(q,.025).add(V(0,.005,0));box.g.position.copy(mid.lerp(boxAt(),placeM));box.g.rotation.y=(H.pos('m').yaw-PI/2)*(1-placeM);box.g.visible=(held('m')||placeM>.98)&&t<joy+.65;box.lid.rotation.x=-1.8*E(open,open+.9,t);}
  for(const k of K){const p=P[k],i=foodHand[k],j=1-i,q=fwd(H.pos(k).yaw),palm=pmp(k,i),cp=pmp(k,j),own=E(...place[k],t);
    // 披薩的兩杯由 Avery 帶出，一杯放在自己側後平滑移到市長左手側。
    const carryCup=pizza?pmp('a',k==='m'?foodHand.a:1-foodHand.a):cp, cq=fwd(H.pos(pizza?'a':k).yaw),laid=pizza?E(...place.a,t):own;
    const landing=pizza&&k==='m'?cupAt('a').add(V(-.075,0,-.025)):cupAt(k);p.cup.position.copy(carryCup.addScaledVector(cq,CUP_R*.8).add(V(0,-.044,0)).lerp(landing,laid));if(pizza&&k==='m')p.cup.position.lerp(cupAt(k),E(place.a[1],place.a[1]+.85,t));p.cup.quaternion.identity();
    const w=max(...sip[k].map(s=>IN(s-.55,s-.25,s+1.35,s+1.55,t))),tilt=max(...sip[k].map(s=>IN(s-.3,s+.15,s+.9,s+1.30,t)));
    if(w>0){const grip=fwd(yaw[k]).multiplyScalar(-CUP_R*.8).add(V(0,.044,0)),top=V(0,CUP_TOP,0).sub(grip),target=lip(k,H).sub(cp);p.cup.quaternion.slerp(new THREE.Quaternion().setFromUnitVectors(top.normalize(),target.normalize()),tilt);p.cup.position.lerp(cp.clone().sub(grip.applyQuaternion(p.cup.quaternion)),w);}
    p.cup.visible=(held(pizza?'a':k)||laid>.98)&&t<joy+.65;
    if(!pizza){const n=bite[k].filter(b=>t>b+.10).length,g=p.burger.g;p.burger.bite(min(n,2));g.position.copy(palm).addScaledVector(q,.023).add(V(0,.002,0));g.rotation.y=H.pos(k).yaw-PI/2;g.visible=held(k)&&n<3;p.foodP.copy(g.position).add(V(0,.05,0));}
    else {let strandOn=false;for(let n=0;n<2;n++){const g=p.slices[n],a=pick[k][n],b=bite[k][n],angle=(k==='m'?1:3)*PI/2+n*PI/2,from=V(0,.011,0).applyAxisAngle(V(0,1,0),box.g.rotation.y).add(box.g.position),w=E(a,a+.78,t),to=palm.clone().addScaledVector(q,-.075).add(V(0,.003,0));g.position.copy(from.clone().lerp(to,w));g.rotation.set(-.16*w,angle+box.g.rotation.y+(H.pos(k).yaw+PI-angle-box.g.rotation.y)*w,0);g.visible=box.g.visible&&t<b+.14&&t>open+.05;if(w>0&&t<b+.14)p.foodP.copy(g.position).add(V(0,.02,0));if(t>a+.10&&t<a+1.05){strandOn=true;p.strings.update(from.clone().add(V(side[k]*.025,.025,0)),g.position.clone().add(V(0,.018,0)),1);}}
      if(!strandOn)p.strings.g.visible=false;}
  }
 const c=globalThis.__actClose??={k:0,at:V()};c.k=0;c.cine=1;c.front=1;
 },end(){if(idle)idle.visible=true;const c=globalThis.__actClose;if(c){c.k=0;c.cine=0;c.front=0;}}};
}
fastfood.soft=true;
export const FASTFOOD_ACTS={xFoodBurger:fastfood,xFoodPizza:fastfood};
