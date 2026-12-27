/* 早餐店：每人一杯豆漿、一個兩顆湯包的小蒸籠。直接入座用餐，不展示。
   正式遊戲的門、桌椅、路線與角色引擎保持原樣。匙柄的握點和全部幾何尺寸固定。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { visitDoorFor, approachVisitDoor } from './visit-doors.js?v=fd5';
const { E,IN,SC,OUT,HH,PP,secs,dir,heights,fade,aside }=SHOPKIT;
const {PI,sin,cos,max,min,hypot}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const R=.069, L=.107, SHAFT=.021, M=(color,roughness=.8)=>new THREE.MeshStandardMaterial({color,roughness});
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
  for(let i=-5;i<=5;i++){const z=i*.0115,h=2*Math.sqrt((R-.014)**2-z*z);if(!Number.isFinite(h))continue;const a=new THREE.BoxGeometry(h,.0028,.006);a.translate(0,.012,z);strips.push(a);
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
// 豆漿杯保持直立，吸管頂與嘴部接觸；杯身不縮放。
const CUP_H=.076, STRAW_TOP=.105, CUP_R=.024, cupMat=M('#fff3d1'), lidMat=M('#fcf8ed'), strawMat=M('#d4b76a');
function soyCup(parent){
  const g=new THREE.Group();parent.add(g);
  mesh(g,new THREE.CylinderGeometry(CUP_R,.019,CUP_H,32),cupMat,0,CUP_H/2,0);
  mesh(g,new THREE.CylinderGeometry(CUP_R+.002,CUP_R+.002,.006,32),lidMat,0,CUP_H+.001,0);
  mesh(g,new THREE.CylinderGeometry(.003,.003,STRAW_TOP-CUP_H,12),strawMat,0,(STRAW_TOP+CUP_H)/2,0);
  const band=mesh(g,new THREE.CylinderGeometry(.0242,.0224,.019,32),M('#d9bd7c'),0,.045,0);
  return g;
}
const SIDE={m:1,a:-1}, facing={m:-.89,a:.89}, hand={m:0,a:1}, rev=a=>[...a].reverse(), fwd=(yaw)=>V(sin(yaw),0,cos(yaw));
const curve=(path,t,yaw,speed)=>({t0:t,t1:t+secs(path,speed),curve:path,yaw,steady:true});
const slot=(k,j)=>V(SIDE[k]*.007,.017,j===0?.027:-.027);
function breakfast(info){
  const W=Object.fromEntries(['m','a'].map(k=>[k,info.way[k].map((p,i)=>i?p:[SIDE[k]*.12,p[1]])])), F=info.from, table=info.table, seat=info.seat, go={m:1.5,a:3.7}, speed={m:.20,a:.18}, entryJog=.35;
  const arr={m:go.m+secs(F.m,entryJog),a:go.a+secs(F.a,entryJog)}, inside=max(arr.m,arr.a), back={m:inside+.6,a:inside+4.1};
  const ret={m:back.m+secs(W.m,speed.m),a:back.a+secs(W.a,speed.a)}, placeM=ret.m+.45, dropM=placeM+1.12, placeA=max(ret.a,dropM+.8)+.25, dropA=placeA+1.12;
  const stand={m:[seat.x-.035,.169],a:[-seat.x+.035,.169]}, sit={m:[seat.x-.047,.026],a:[-seat.x+.045,.026]};
  const ms=dropM+.30, as=dropA+.25, steps={m:secs([W.m[0],stand.m],speed.m),a:secs([W.a[0],stand.a],speed.a)}, ready={m:ms+.90+steps.m+1.10,a:as+.90+steps.a+1.10}, up={m:ready.m+.25,a:ready.a+.25}, C=max(up.m,up.a)+1.35, Q=q=>C+q;
  const timing=k=>{const d=k==='a'?.50:0;return {grab:Q(.8+d),scoop:[Q(1.75+d),Q(9.10+d)],blow:[Q(2.65+d),Q(10.0+d)],bite:[Q(4.04+d),Q(11.38+d)],sip:[[Q(5.2+d),Q(5.98+d),Q(6.95+d),Q(7.70+d)],[Q(12.55+d),Q(13.32+d),Q(14.26+d),Q(15.05+d)]],put:Q(12.35+d)};};
  const T={m:timing('m'),a:timing('a')}, empty=Q(15.55), down={m:Q(16),a:Q(16.35)}, joy=Q(17.9), end=Q(20.45);
  const move={},look={},face={},fx={},hands={},nod={},lean={},squat={};
  const cupDrop=k=>[up[k]+1.04,up[k]+1.90];
  const tableY=()=>HH().props.ty;
  const basketAt=k=>V(SIDE[k]*.158,tableY(),.015);
  const cupAt=k=>V(SIDE[k]*.195,tableY(),-.105);
  const restDir=k=>V(-SIDE[k],.02,-.08).normalize();
  const restTip=k=>basketAt(k).add(V(SIDE[k]*.027,.095,.027));
  const lipAt=(k,H)=>{ const A=PP()[k]; return A?H.S.worldToLocal(A.out.blowPoint?.()||A.head.localToWorld(V(0,-.099,.218))):H.front(k,0,.68,.18); };
  const cupF=k=>fwd(facing[k]);
  const cupGrip=(k,p)=>p.clone().addScaledVector(cupF(k),-CUP_R*.80).add(V(0,.042,0));
  const basketGrip=(k,p)=>p.clone().add(V(-SIDE[k]*.022,-.009,.040));
  const tableLook=k=>()=>basketAt(k).add(V(0,.06,0));
  // 同一湯匙的固定握點：匙柄起點到手掌 .021，手掌到匙面中心 .086。
  // 以匙面與方向求握點；顯示時嚴格使用實際手掌作為旋轉基準。
  function spoonPlan(k,t,H){
    const A=T[k], o=SIDE[k], rd=restDir(k), q=fwd(H.pos(k).yaw), lip=lipAt(k,H);
    let tip=restTip(k), dir=rd.clone();
    for(let j=0;j<2;j++){
      const p=A.scoop[j], blow=A.blow[j], bite=A.bite[j];
      const food=basketAt(k).add(slot(k,j)), trayTip=food.clone(), trayDir=V(-o,-.10,-.04).normalize();
      const blowTip=lip.clone().addScaledVector(q,.085).add(V(0,-.052,0));
      const eatTip=lip.clone().addScaledVector(q,.026).add(V(0,-.032,0));
      const blowDir=q.clone().add(V(0,.12,0)).normalize();
      const eatDir=q.clone().add(V(0,.30,0)).normalize();
      if(t<p-.9||t>bite+1.03)continue;
      const above=trayTip.clone().add(V(0,.065,0));
      tip.lerp(above,E(p-.90,p-.48,t)).lerp(trayTip,E(p-.48,p,t));dir.lerp(trayDir,E(p-.90,p,t)).normalize();
      if(t>p+.13){tip.lerp(above,E(p+.13,p+.40,t));const v=E(p+.40,blow-.10,t);tip.lerp(blowTip,v);dir.lerp(blowDir,v).normalize();}
      if(t>blow+.65){const v=E(blow+.65,bite-.12,t);tip.lerp(eatTip,v);dir.lerp(eatDir,v).normalize();}
      if(t>bite+.16){const v=E(bite+.16,bite+1.03,t);tip.lerp(restTip(k),v);dir.lerp(rd,v).normalize();}
      break;
    }
    return {tip,dir,grip:tip.clone().addScaledVector(dir,-(L-SHAFT))};
  }
  function cupPlan(k,t,H){
    let w=0;for(const [a,b,c,d] of T[k].sip)w=max(w,IN(a,b,c,d,t));
    const lip=lipAt(k,H), q=cupF(k), sip=lip.clone().addScaledVector(q,.012).add(V(0,-STRAW_TOP,0));
    return cupAt(k).lerp(sip,w);
  }
  for(const k of ['m','a']){
    const o=SIDE[k],yaw=facing[k],isM=k==='m',p=F[k][0],out=rev(W[k]),r=ret[k],place=isM?placeM:placeA,drop=isM?dropM:dropA,moving=isM?ms:as,close=W[k][0],target=stand[k],seatTo=sit[k],A=T[k];
    move[k]=[[...p,isM?.92:-.92],[go[k]-.58,go[k],...p,dir(F[k][0],F[k][1])],curve(F[k],go[k],PI,entryJog),curve(out,back[k],PI,speed[k]),
      [r+.05,r+.40,...close,PI],[moving,moving+.90,...close,dir(close,target)],curve([close,target],moving+.90,dir(close,target),speed[k]),[moving+.90+steps[k],ready[k],...target,yaw],
      [up[k],up[k]+1.05,...seatTo,yaw,1],[down[k],down[k]+1.04,...target,yaw,1],[down[k]+1.09,down[k]+1.66,...target,0]];
    look[k]=[[0,'mate'],[go[k]-.5,null],[r-.5,tableLook(k)],[drop-.55,null],[moving,null],[ready[k],'mate']];
    face[k]=[[0,'smile'],[back[k],'smile'],[C,'smile']];
    nod[k]=[[.35,.58,.75,1.12,.12]];lean[k]=[];fx[k]=[];
    for(let j=0;j<2;j++){
      const p=A.scoop[j],blow=A.blow[j],b=A.bite[j], [a0,a1,a2,a3]=A.sip[j];
      look[k].push([p-.85,tableLook(k)],[p+.35,()=>HH().props[k].foodP.clone()],[b+.25,'mate'],[a0-.2,()=>HH().props[k].cup.position.clone().add(V(0,.07,0))],[a1,'mate'],[a3,'mate']);
      face[k].push([p-.6,'smile'],[blow,'blow'],[blow+.65,'smile'],[b-.25,'singOpen'],[b+.14,'smile'],[b+.38,'laugh'],[a0-.18,'smile'],[a1,'blow'],[a2,'smile']);
      lean[k].push([p-.85,p-.25,p+.18,p+.50,.12],[blow-.12,blow+.18,blow+.74,b+.17,.06],[a0,a1,a2,a3,.055]);
      nod[k].push([b-.18,b,b+.13,b+.48,.11]);fx[k].push([b+.38,'flower',null,3]);
    }
    look[k].push([down[k]-.1,null],[joy,'mate']);face[k].push([joy,'laugh'],[end-.55,'smile']);fx[k].push([joy,'joystar',[]]);
    squat[k]=[[up[k]-.10,up[k]+.26,up[k]+.31,up[k]+.70,.14],[down[k]+.36,down[k]+.65,down[k]+.73,down[k]+1.07,.13]];
    const take=hand[k],other=1-take,h=[];
    for(let i=0;i<2;i++){
      const carry=[i?-.145:.145,isM?.49:.48,.15], putGrip=()=>i===take?basketGrip(k,basketAt(k)):cupGrip(k,cupAt(k));
      const base=[[back[k]+.03,back[k]+.54,carry],[r-1.45,r-.45,[i?-.146:.146,.58,.14]]];
      const [cd0,cd1]=cupDrop(k);
      const list=i===take?[...base,[place,drop,putGrip],[drop+.05,drop+.45,null]]:[...base,[place,drop,[i?-.145:.145,.49,.15]],[cd0,cd1,putGrip],[cd1+.05,cd1+.40,null]];
      if(i===take) for(let j=0;j<2;j++)list.push([A.scoop[j]-1.25,A.scoop[j]-.83,t=>spoonPlan(k,t,HH()).grip],[A.bite[j]+.20,A.bite[j]+.82,null]);
      else for(const [a0,a1,a2,a3] of A.sip)list.push([a0-.50,a0,t=>cupGrip(k,cupPlan(k,t,HH()))],[a3,a3+.40,null]);
      list.push([joy-.2,joy+.45,[i?-.23:.23,.63,.055]],[end-.8,end-.2,null]);h.push(list);
    }
    hands[k]=h;
  }
  const sitK=(k,t)=>E(up[k]+.15,up[k]+1.02,t)*(1-E(down[k]+.02,down[k]+.87,t));
  function heightAt(k,t,P){if(t<ready[k])return P.y(k,t);const h=P.ground[k],s=sitK(k,t);return h+(P.lift[k]-h)*s+.036*(sin(PI*E(joy+.2,joy+.85,t))**2+sin(PI*E(joy+.95,joy+1.6,t))**2);}
  return {soft:true,jupKeep:true,absY:true,seconds:end,hopEnd:null,hops:[],cam:1.55,mateCam:1.7,camF:1.8,leanMax:.14,move,look,face,fx,hands,nod,lean,squat,sitK,sitSink:seat.sink,
    T:{C,up,down,ready,placeM,dropM,placeA,dropA,joy,end,meals:T},
    run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k],go[k]+.4,arr[k]-.3,arr[k],t):0,
    hop(k,t){const P=HH()?.props;return P?.y?heightAt(k,t,P):0;},
    pose(k,t,A,{body,legs,knees,ankles}){const sk=sitK(k,t);if(sk<.001)return;const q=new THREE.Quaternion(),w=IN(C,C+.6,empty,empty+.4,t);for(let i=0;i<2;i++){const sw=sin(t*4+i*PI+(k==='a'?.9:0));legs[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(k==='m'?-1.76:-1.58,i?.08:-.08,0,'YXZ')),sk);knees[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(1.43-.22*w*max(0,sw),0,0)),sk);ankles[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(.10,0,0)),sk);}body.position.multiplyScalar(1-sk);},
    build(S,H){const P={};const baseY=S.getWorldPosition(V()).y,sy=H.lot.localToWorld(V(0,seat.y,0)).y-baseY;P.ty=H.lot.localToWorld(V(0,table.y,0)).y-baseY;P.top=sy;P.lift={m:sy-seat.sink.m,a:sy-seat.sink.a};const sample=heights(S,H,W,{m:[0,ret.m],a:[0,ret.a]},info.deep||.15);P.ground={m:sample('m',0),a:sample('a',0)};P.y=(k,t)=>H.pos(k,t).z>-.85?P.ground[k]:sample(k,t);for(const k of ['m','a'])P[k]={basket:basket(S),cup:soyCup(S),spoon:spoon(S),bun:[bun(S),bun(S)],foodP:V(),a:1};P.door=visitDoorFor(H.lot);return P;},
    actor(k,t,A,H){const P=H.props,q=H.pos(k),e=F[k].at(-1),d=hypot(q.x-e[0],q.z-e[1]);const a=t>go[k]&&t<ret[k]?(t>=arr[k]-.02&&t<back[k]+.02?0:min(1,d/(info.fade||.17))):1;P[k].a=a;fade(A,a);if(P.door&&(t>go[k]&&t<arr[k]+.3||t>back[k]-.4&&t<ret[k]))approachVisitDoor(P.door,A.out.obj.position);if(k==='m'&&A.out.jupiter)aside(A.out,E(0,1,t)*(1-E(joy+1.1,end-.3,t)));},
    actorEnd(k,A){fade(A,1);},
    props(t,H,K,P){
      if(!PP().m?.on||!PP().a?.on)return;
      for(const k of ['m','a']){
        const o=SIDE[k],p=P[k],A=T[k],i=hand[k],other=1-i,isM=k==='m',place=isM?placeM:placeA,drop=isM?dropM:dropA,q=fwd(H.pos(k).yaw);
        const palm=H.palm(k,i),cp=H.palm(k,other),laid=E(place,drop,t);
        // 攜帶直到放穩，同一組實體座標；不放大道具或扭曲模型。
        p.basket.position.copy(palm.clone().addScaledVector(q,.027).add(V(0,.009,0)).lerp(basketAt(k),laid));
        p.basket.rotation.y=(H.pos(k).yaw-PI)*(1-laid);
        p.basket.updateMatrix();
        const [cd0,cd1]=cupDrop(k), cupLaid=E(cd0,cd1,t);
        p.cup.position.copy(cp.clone().addScaledVector(q,CUP_R*.8).add(V(0,-.042,0)).lerp(cupAt(k),cupLaid));
        let cupHeld=0,sipTilt=0;for(const [a0,a1,a2,a3] of A.sip){cupHeld=max(cupHeld,IN(a0,a0+.13,a3-.02,a3+.12,t));sipTilt=max(sipTilt,IN(a0+.25,a1,a2,a3-.15,t));}
        p.cup.quaternion.identity();
        if(cupHeld>0){
          const gripLocal=cupF(k).multiplyScalar(-CUP_R*.8).add(V(0,.042,0));
          const strawFromGrip=V(0,STRAW_TOP,0).sub(gripLocal), lip=lipAt(k,H).sub(cp);
          const tilt=new THREE.Quaternion().setFromUnitVectors(strawFromGrip.clone().normalize(),lip.clone().normalize());
          // 杯子繞固定握點略傾斜，讓吸管頂自然貼近嘴，杯和吸管均保持原尺寸。
          p.cup.quaternion.slerp(tilt,sipTilt);
          p.cup.position.lerp(cp.clone().sub(gripLocal.applyQuaternion(p.cup.quaternion)),cupHeld);
        }
        const sp=spoonPlan(k,t,H);
        const sr=palm.clone().addScaledVector(sp.dir,-SHAFT);
        p.spoon.position.copy(sr);p.spoon.quaternion.setFromUnitVectors(V(0,0,1),sp.dir);
        const bowl=V(0,0,L).applyQuaternion(p.spoon.quaternion).add(p.spoon.position);
        p.foodP.copy(bowl).add(V(0,.027,0));
        const visible=t>back[k]+.35&&(laid>.98||p.a>.35)&&t<joy+.65;
        p.basket.visible=visible;
        p.cup.visible=visible;
        p.spoon.visible=visible&&A.scoop.some((p,j)=>t>=p-.83&&t<A.bite[j]+.20);
        for(let j=0;j<2;j++){
          const b=p.bun[j],at=slot(k,j).applyMatrix4(p.basket.matrix),pick=A.scoop[j],bite=A.bite[j];b.visible=visible&&t<bite+.10;
          b.position.copy(at.lerp(bowl.clone().add(V(0,.005,0)),E(pick+.04,pick+.20,t)));
        }
      }
      const c=globalThis.__actClose??={k:0,at:V()};c.k=0;c.cine=1;c.front=1;
    },end(){const c=globalThis.__actClose;if(c){c.k=0;c.cine=0;c.front=0;}}
  };
}
breakfast.soft=true;
export const BREAKFAST_ACT=breakfast;
