/* 12-27 早餐店雙人動作：正式場景左側折桌，市長端竹蒸籠、Avery 帶兩支瓷匙。
   道具只有一份，從店內帶出；兩人同時展示湯包，再分兩輪吃光。
   走路/表情/手臂 IK/裙子/符號都用正式 vip_xmas_acts 引擎。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { visitDoorFor, approachVisitDoor } from './visit-doors.js?v=fd5';
const { E,IN,SC,OUT,HH,PP,secs,dir,heights,fade,aside }=SHOPKIT;
const {PI,sin,cos,max,min,hypot}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const R=.106, L=.170, SHAFT=.124, M=(color,roughness=.8)=>new THREE.MeshStandardMaterial({color,roughness});
const bamboo=M('#dfb77b'), trim=M('#bc8548'), pale=M('#f7dfad'), dough=new THREE.MeshStandardMaterial({color:'#fff4dc',roughness:.72,emissive:'#fff2d8',emissiveIntensity:.12}), spoonMat=new THREE.MeshStandardMaterial({color:'#fffdf6',roughness:.34,emissive:'#fff3dc',emissiveIntensity:.13});
function mesh(parent,geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;parent.add(m);return m;}
function ring(parent,r,y,t,material){const g=new THREE.TorusGeometry(r,t,6,48);g.rotateX(PI/2);return mesh(parent,g,material,0,y,0);}
function basket(parent){
  const g=new THREE.Group(); parent.add(g);
  mesh(g,new THREE.CylinderGeometry(R-.008,R-.010,.012,48),bamboo,0,.006,0);
  const p=[[R-.011,.006],[R-.011,.037],[R-.009,.042],[R-.002,.042],[R+.001,.037],[R+.001,.005],[R-.011,.006]];
  mesh(g,new THREE.LatheGeometry(p.map(a=>new THREE.Vector2(...a)),48),bamboo);
  ring(g,R-.002,.010,.0035,trim);ring(g,R-.002,.036,.0035,pale);ring(g,R-.002,.042,.0025,trim);
  const strips=[];
  for(let i=-8;i<=8;i++){const z=i*.0115,h=2*Math.sqrt((R-.014)**2-z*z);if(!Number.isFinite(h))continue;const a=new THREE.BoxGeometry(h,.0028,.006);a.translate(0,.012,z);strips.push(a);
    const b=new THREE.BoxGeometry(.005,.0026,h);b.translate(z,.015,0);strips.push(b);}
  mesh(g,mergeGeometries(strips),pale);strips.forEach(x=>x.dispose());
  const ribs=[]; for(let i=0;i<36;i++){const a=2*PI*i/36, n=new THREE.BoxGeometry(.0024,.027,.002);n.rotateY(-a);n.translate((R+.001)*sin(a),.024,(R+.001)*cos(a));ribs.push(n);}mesh(g,mergeGeometries(ribs),pale);ribs.forEach(x=>x.dispose());return g;
}
/* 湯包褶紋由真實曲面起伏形成，而不是畫幾條線。底部平、圓鼓、頂部收口。 */
function bun(parent){
  const n=64,h=20,p=[],ix=[];
  for(let i=0;i<=h;i++){const u=i/h, y=.003+.046*u, rr=.026*Math.pow(sin(PI*(.07+.93*u)),.73)*(1-.18*u);for(let j=0;j<=n;j++){const a=j/n*2*PI, f=1+.085*max(0,sin(PI*u))*sin(a*16+u*2.5);p.push(rr*f*cos(a),y,rr*f*sin(a));}}
  for(let i=0;i<h;i++)for(let j=0;j<n;j++){const a=i*(n+1)+j,b=a+n+1;ix.push(a,b,a+1,b,b+1,a+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();
  const o=mesh(parent,g,dough);o.material.side=THREE.DoubleSide;return o;
}
function spoon(parent){
  const g=new THREE.Group();parent.add(g);
  // 一體式瓷匙：扁平短柄＋薄邊橢圓凹碗，避免原本像球的湯匙。
  const handle=mesh(g,new THREE.CapsuleGeometry(.0055,L-.025,4,12),spoonMat,0,0,(L-.025)/2);handle.rotation.x=PI/2;handle.scale.z=.65;
  const n=36,pts=[],ix=[];
  for(let j=0;j<=6;j++){const r=j/6;for(let i=0;i<=n;i++){const a=2*PI*i/n;pts.push(.024*r*cos(a),-.009+.012*r*r,L+.030*r*sin(a));}}
  for(let j=0;j<6;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;ix.push(a,b,a+1,b,b+1,a+1);}
  const geom=new THREE.BufferGeometry();geom.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));geom.setIndex(ix);geom.computeVertexNormals();spoonMat.side=THREE.DoubleSide;mesh(g,geom,spoonMat);
  const rim=mesh(g,new THREE.TorusGeometry(1,.043,6,36),spoonMat,0,.003,L);rim.rotation.x=PI/2;rim.scale.set(.024,.030,.016);
  return g;
}
const SIDE={m:1,a:-1}, facing={m:-.89,a:.89}, hand={m:0,a:1}, rev=a=>[...a].reverse(), fwd=(yaw)=>V(sin(yaw),0,cos(yaw));
const curve=(path,t,yaw,speed)=>({t0:t,t1:t+secs(path,speed),curve:path,yaw,steady:true});
const slot=(k,j)=>V(SIDE[k]*.048,.017,j===0?.038:-.038);
const lerp=(a,b,s)=>a.clone().lerp(b,s);
function breakfast(info){
  const W=info.way, F=info.from, table=info.table, seat=info.seat, go={m:1.5,a:3.7}, speed={m:.20,a:.18}, entryJog=.35; // 原分鏡：空手開心小跑進店；取餐後才正常步行。
  const arr={m:go.m+secs(F.m,entryJog),a:go.a+secs(F.a,entryJog)}, inside=max(arr.m,arr.a), back={m:inside+.6,a:inside+4.1};
  const ret={m:back.m+secs(W.m,speed.m),a:back.a+secs(W.a,speed.a)}, placeM=ret.m+.45, dropM=placeM+.85, placeA=max(ret.a,dropM+.8)+.25, dropA=placeA+.75;
  const stand={m:[seat.x,.30],a:[-seat.x,.30]}, sit={m:[seat.x-.047,.026],a:[-seat.x+.045,.026]};
  const ms=dropM+.30, as=dropA+.25, steps={m:secs([W.m[0],stand.m],speed.m),a:secs([W.a[0],stand.a],speed.a)}, ready={m:ms+.90+steps.m+1.10,a:as+.90+steps.a+1.10}, up={m:ready.m+.25,a:ready.a+.25}, C=max(up.m,up.a)+1.35, Q=q=>C+q;
  const grab=Q(.85), pick=[Q(1.65),Q(9.45)], show=Q(3.45), blow=Q(5.55), bites=[[Q(7.2),Q(8.0)],[Q(11.55),Q(12.35)]], empty=Q(12.7), put=Q(13.0), down={m:Q(14.0),a:Q(14.35)}, joy=Q(15.8), end=Q(18.3);
  const move={},look={},face={},fx={},hands={},nod={},lean={},squat={};
  const item=k=>()=>HH()?.props?.[k]?.foodP||HH()?.front(k,0,.55,.2), tableLook=()=>V(0,HH().props.ty+.06,0);
  for(const k of ['m','a']){
    const o=SIDE[k], yaw=facing[k], isM=k==='m', p=F[k][0], last=F[k].at(-1), out=rev(W[k]), start=out[0], r=ret[k], drop=isM?dropM:dropA, moving=isM?ms:as, d=k==='a'?.18:0, close=W[k][0];
    const target=[...stand[k]], seatTo=sit[k];
    move[k]=[[...p,isM?.92:-.92],[go[k]-.58,go[k],...p,dir(F[k][0],F[k][1])],curve(F[k],go[k],PI,entryJog),curve(out,back[k],PI,speed[k]),
      [r+.05,r+.40,...close,PI],[moving,moving+.90,...close,dir(close,target)],curve([close,target],moving+.90,dir(close,target),speed[k]),[moving+.90+steps[k],ready[k],...target,yaw],
      [up[k]+.44,up[k]+.95,...seatTo,yaw,1],
      [down[k]+.38,down[k]+.92,...target,yaw,1],[down[k]+1.02,down[k]+1.52,...target,0]];
    look[k]=[[0,'mate'],[go[k]-.5,null],[r-.5,tableLook],[moving,null],[ready[k],'mate'],[pick[0]-.2,tableLook],[show,'mate'],[blow,item(k)],[bites[0][0]-.42,item(k)],[bites[0][1]+.35,'mate'],[pick[1]-.1,tableLook],[pick[1]+1.3,item(k)],[bites[1][1]+.3,'mate'],[put,tableLook],[down[k]-.1,null],[joy,'mate']];
    face[k]=[[0,'smile'],[back[k],'smile'],[C,'laugh'],[pick[0],'smile'],[show,'laugh'],[show+1.55,'smile'],[blow+d,'blow'],[blow+1.0+d,'smile'],...bites.flatMap(B=>B.flatMap(b=>[[b-.37+d,'singOpen'],[b+.08+d,'smile']])),[bites[0][1]+.30+d,'laugh'],[pick[1],'smile'],[empty,'laugh'],[put,'smile'],[joy,'laugh'],[end-.55,'smile']].sort((a,b)=>a[0]-b[0]);
    nod[k]=[[.35,.58,.75,1.12,.12],...bites.flatMap(B=>B.map(b=>[b-.24+d,b+d,b+.08+d,b+.32+d,.10]))];lean[k]=[[pick[0],pick[0]+.45,pick[0]+1.1,pick[0]+1.6,.10],[blow+d,blow+.35+d,blow+.65+d,blow+1.1+d,.06],[pick[1],pick[1]+.4,pick[1]+1.0,pick[1]+1.5,.10],...bites.flatMap(B=>B.map(b=>[b-.20+d,b+d,b+.08+d,b+.33+d,.055]))];
    squat[k]=[[up[k]-.20,up[k],up[k]+.12,up[k]+.34,.20],[down[k]+.98,down[k]+1.12,down[k]+1.23,down[k]+1.4,.20]];
    fx[k]=[[bites[0][1]+.34,'flower',null,3],[bites[1][1]+.34,'flower',null,3],[joy,'joystar',[]]];
    const carry= isM? [ [ .115,.49,.175],[-.115,.49,.175] ] : [[.115,.38,.15],[-.115,.38,.15]];
    const liftHand=i=>()=>HH().props.grip[k][i];
    const take=hand[k], a=[];
    for(let i=0;i<2;i++){
      let h=[[back[k]+.08,back[k]+.8,carry[i]],[isM?placeM:placeA,drop,liftHand(i)],[drop+.05,drop+.38,null]];
      if(i===take) h.push([C+.05,grab,()=>HH().props[k].grip],[put,put+.60,()=>HH().props[k].grip],[put+.67,put+1.02,null]);
      h.push([joy-.2,joy+.45,[i?-.23:.23,.63,.055]],[end-.8,end-.2,null]);a.push(h);
    }
    hands[k]=a;
  }
  const sitK=(k,t)=>E(up[k]+.23,up[k]+.74,t)*(1-E(down[k]+.70,down[k]+1.12,t));
  const HOP=(k,t,P)=>{const u=t-up[k], v=t-down[k], g=P.ground[k], top=P.top, h=P.lift[k], high=top-.012;
    if(u<0)return P.y(k,min(t,ready[k]));
    if(u<1.15)return u<.43?g+(high-g)*sin(PI/2*min(1,u/.43)):u<.95?high:high+(h-high)*E(.95,1.15,u);
    if(v<0)return h;
    if(v<1.2)return v<.36?h+(high-h)*E(0,.36,v):v<.92?high:high+(g-high)*E(.92,1.2,v);
    return g+.036*(sin(PI*E(joy+.2,joy+.85,t))**2+sin(PI*E(joy+.95,joy+1.6,t))**2);};
  const tableP=()=>V(0,HH().props.ty,.005);
  const spoonRest=k=>V(SIDE[k]*.235,HH().props.ty+.010,.138), restDir=k=>V(-SIDE[k],0,0), restTip=k=>spoonRest(k).addScaledVector(restDir(k),L);
  const foodPos=(k,j)=>tableP().add(slot(k,j));
  const gripFor=(k,i,H)=>{const P=H.props, y=P.ty+.007;
    if(k==='m') return V(i?-.069:.069,y+.012,.099);
    const who=i?'a':'m'; return spoonRest(who).addScaledVector(restDir(who),SHAFT);
  };
  function target(k,t,H,P){
    const d=k==='a'?.18:0, j=t<pick[1]-.58?0:1, B=bites[j], o=SIDE[k], dir=fwd(H.pos(k).yaw);
    const rest=spoonRest(k), tray=foodPos(k,j), trayTip=tray.clone().add(V(0,.004,0)), trayGrip=trayTip.clone().add(V(o*(L-.008),.025,.012));
    const display=H.front(k,-o*.10,k==='m'?.57:.61,.17), foodView=display.clone().addScaledVector(dir,.137).add(V(0,.020,0));
    const A=PP()[k], lip=A?(A.out.blowPoint?.()||A.head.localToWorld(V(0,-.099,.218))):null;
    const mouth=lip?H.S.worldToLocal(lip).add(V(0,-.023,0)).addScaledVector(dir,.028):foodView;
    // 湯匙尾段留在手掌後方，進食時握在柄中段；碗緣到嘴邊但不插臉。
    const biteTip=mouth.clone(), biteGrip=biteTip.clone().addScaledVector(dir,-.110).add(V(0,-.052,0));
    let g=rest.clone(), tip=restTip(k), pp=pick[j], b=B[0]+d, b2=B[1]+d;
    if(t>=pp-.58){const u=E(pp-.58,pp,t);g.lerp(trayGrip,u);tip.lerp(trayTip,u);}
    if(t>=pp+.30){const u=E(pp+.30,pp+1.28,t);g.lerp(display,u);tip.lerp(foodView,u);}
    for(const bb of [b,b2]){ const w=IN(bb-.55,bb-.14,bb+.12,bb+.5,t);if(w>0){g.lerp(biteGrip,w);tip.lerp(biteTip,w);} }
    if(j===0&&t>B[1]+.55&&t<pick[1]-.58){const u=E(B[1]+.55,pick[1]-.58,t);g.lerp(rest,u);tip.lerp(restTip(k),u);}
    if(t>=put){const u=E(put,put+.6,t);g.lerp(rest,u);tip.lerp(restTip(k),u);}
    g.y=max(g.y,P.ty+.015);return {g,tip,j,loaded:t>pp+.10&&t<B[1]+.07+d,half:t>B[0]+.07+d,near:t>=grab&&t<put+.67};
  }
  return {soft:true,jupKeep:true,absY:true,seconds:end,hopEnd:null,hops:[],cam:1.55,mateCam:1.7,camF:1.8,leanMax:.13,move,look,face,fx,hands,nod,lean,squat,sitK,sitSink:seat.sink,
    T:{C,grab,pick,show,blow,bites,empty,put,joy,end,placeM,dropM,placeA,dropA,up,down,ready},
    run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k],go[k]+.4,arr[k]-.3,arr[k],t):0,
    toe:(k,t)=>(k==='m'?.050:.065)*IN(k==='m'?placeM:placeA,k==='m'?placeM+.3:placeA+.28,k==='m'?dropM:dropA,k==='m'?dropM+.3:dropA+.28,t),
    hop(k,t){const P=HH()?.props;return P?.y?HOP(k,t,P):0;},
    pose(k,t,A,{body,legs,knees,ankles}){const sk=sitK(k,t);if(sk<.001)return; const q=new THREE.Quaternion(), w=IN(C,C+.6,empty,empty+.4,t);
      for(let i=0;i<2;i++){const sw=sin(t*4+i*PI+(k==='a'?.9:0));legs[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(k==='m'?-1.76:-1.58,i?.08:-.08,0,'YXZ')),sk);knees[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(1.43-.22*w*max(0,sw),0,0)),sk);ankles[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(.10,0,0)),sk);}
      body.position.multiplyScalar(1-sk);
    },
    build(S,H){const P={};const baseY=S.getWorldPosition(V()).y, sy=H.lot.localToWorld(V(0,seat.y,0)).y-baseY;P.ty=H.lot.localToWorld(V(0,table.y,0)).y-baseY;P.top=sy;P.lift={m:sy-seat.sink.m,a:sy-seat.sink.a};
      P.y=heights(S,H,W,{m:[0,ready.m],a:[0,ready.a]},info.deep||.15);P.ground={m:P.y('m',ready.m),a:P.y('a',ready.a)};
      P.basket=basket(S);P.bun={m:[bun(S),bun(S)],a:[bun(S),bun(S)]};
      P.grip={m:[V(),V()],a:[V(),V()]};for(const k of ['m','a'])P[k]={spoon:spoon(S),grip:V(),foodP:V(),a:1};P.door=visitDoorFor(H.lot);return P;},
    actor(k,t,A,H){const P=H.props,q=H.pos(k),e=F[k].at(-1),d=hypot(q.x-e[0],q.z-e[1]);const a=t>go[k]&&t<ret[k]?(t>=arr[k]-.02&&t<back[k]+.02?0:min(1,d/(info.fade||.17))):1;
      P[k].a=a;fade(A,a);if(P.door&&(t>go[k]&&t<arr[k]+.3||t>back[k]-.4&&t<ret[k]))approachVisitDoor(P.door,A.out.obj.position);
      if(k==='m'&&A.out.jupiter)aside(A.out,E(0,1,t)*(1-E(joy+1.1,end-.3,t)));},
    actorEnd(k,A){fade(A,1);},
    props(t,H,K,P){
      for(const k of ['m','a'])for(let i=0;i<2;i++)P.grip[k][i].copy(gripFor(k,i,H));
      const S=H.S, m=PP().m, a=PP().a; if(!m?.on||!a?.on)return;
      const carry=H.palm('m',0).lerp(H.palm('m',1),.5).add(V(0,.005,0)), f=fwd(H.pos('m').yaw);
      carry.addScaledVector(f,.024);
      const place=E(placeM,dropM,t);P.basket.position.copy(carry.lerp(tableP(),place));P.basket.rotation.y=H.pos('m').yaw*(1-place);
      P.basket.visible=t>back.m+.35&&P.m.a>.35&&t<joy+.75;P.basket.scale.setScalar(1-E(joy+.35,joy+.75,t)+1e-4);
      for(const k of ['m','a']){
        const p=P[k], att=target(k,t,H,P);p.grip.copy(att.g);
        const ii=k==='m'?0:1, held=H.palm('a',ii), q=fwd(H.pos('a').yaw), laid=E(placeA,dropA,t), rest=spoonRest(k), rd=restDir(k);
        let direction=q.clone().lerp(rd,laid).normalize();
        // Avery 握在匙柄靠碗的一段，放下時手掌正好跟著該點。
        const pos=held.clone().addScaledVector(direction,-SHAFT*laid).lerp(rest,laid);
        if(att.near){const w=E(grab,grab+.18,t)*(1-E(put+.58,put+.76,t));const palm=H.palm(k,hand[k]),v=att.tip.clone().sub(palm),dist=v.length();v.normalize();const gripOffset=max(0,min(SHAFT,L-dist)),root=palm.clone().addScaledVector(v,-gripOffset);pos.lerp(root,w);direction.lerp(v,w).normalize();}
        else if(t>=put+.67){pos.copy(rest);direction.copy(rd);}
        p.spoon.position.copy(pos);p.spoon.quaternion.setFromUnitVectors(V(0,0,1),direction);const tip=pos.clone().addScaledVector(direction,L);
        p.spoon.visible=t>back.a+.35&&P.a.a>.35&&t<joy+.75;p.spoon.scale.setScalar(1-E(joy+.35,joy+.75,t)+1e-4);p.foodP.copy(tip).add(V(0,.024,0));
        for(let i=0;i<2;i++){
          const b=P.bun[k][i], picked=t>pick[i]+.10, eaten=t>bites[i][1]+.07+(k==='a'?.18:0);
          b.visible=P.basket.visible&&!eaten; b.scale.setScalar(1);
          P.basket.updateMatrix();const origin=slot(k,i).applyMatrix4(P.basket.matrix);
          if(!picked)b.position.copy(origin);
          else{b.position.copy(origin.lerp(tip.clone().add(V(0,.006,0)),E(pick[i]+.10,pick[i]+.27,t)));if(t>bites[i][0]+.07+(k==='a'?.18:0)) b.scale.setScalar(1-.38*E(bites[i][0]+.07+(k==='a'?.18:0),bites[i][0]+.25+(k==='a'?.18:0),t));}
        }
      }
      const c=globalThis.__actClose??={k:0,at:V()};c.k=0;c.cine=1;c.front=1;
    },end(){const c=globalThis.__actClose;if(c){c.k=0;c.cine=0;c.front=0;}}
  };
}
breakfast.soft=true;
export const BREAKFAST_ACT=breakfast;
