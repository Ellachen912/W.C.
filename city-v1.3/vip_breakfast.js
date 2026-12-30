/* 早餐店（12-30 家長同意的分鏡重寫）：端著蒸籠和豆漿坐下 → 兩人都坐定 → 一起舀湯包 → 市長吹兩口、Avery 太急燙到 →
   市長靠過去幫她吹 → 一起一口吃掉大笑 → 喝豆漿 → 第二顆直接吃 → 湯匙放回蒸籠、喝完 → 站起來歡呼。
   湯匙一開始就在蒸籠上；蒸籠、湯匙、杯子留在桌上，鏡頭看不到才收。門、桌椅、角色不改。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SHOPKIT } from './vip_shop.js?v=fd5';
import { visitDoorFor, approachVisitDoor } from './visit-doors.js?v=fd5';
import { swayOf,seatTilt,swayHead,SWAY_BODY,makeSteam,leaveOnTable,clearLeft } from './vip_meal.js';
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
const K=['m','a'],SIDE={m:1,a:-1}, facing={m:-.89,a:.89}, SH={m:0,a:1}, CH={m:1,a:0}, sg=i=>i?-1:1, rev=a=>[...a].reverse(), fwd=yaw=>V(sin(yaw),0,cos(yaw)), UP=V(0,1,0);
const curve=(path,t,speed,yaw=dir(path.at(-2),path.at(-1)))=>({t0:t,t1:t+secs(path,speed),curve:path,yaw,steady:true});
const pair=f=>Object.fromEntries(K.map(k=>[k,f(k)])), GRIP=L-SHAFT;
const slot=(k,j)=>V(SIDE[k]*.007,.017,j===0?.0295:-.0295);
const quatOf=(k,H)=>PP()[k].body.getWorldQuaternion(new THREE.Quaternion()).premultiply(H.S.getWorldQuaternion(new THREE.Quaternion()).invert());
const lip=(k,H)=>{const A=PP()[k];return H.S.worldToLocal(A.head.localToWorld(V(0,k==='m'?-.094:-.088,.222)));};
const onBody=(k,x,y,z)=>HH().S.worldToLocal(PP()[k].body.localToWorld(V(x,y,z)));
const aim=(z,up=UP)=>{const x=up.clone().cross(z);if(x.lengthSq()<1e-6)x.set(1,0,0);x.normalize();return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x,z.clone().cross(x),z));};
const lap=i=>[sg(i)*.112,.315,.150];
function breakfast(info){
  const F=info.from,seat=info.seat,table=info.table,stand={m:[seat.x-.035,.169],a:[-seat.x+.035,.169]},sit={m:[seat.x-.056,.026],a:[-seat.x+.056,.026]};
  const W={m:[stand.m,[.22,.255],...info.way.m.slice(1)],a:[stand.a,...info.way.a.slice(1)]},go={m:1.5,a:3.0},speed={m:.20,a:.18},jog=.35;
  const arr=pair(k=>go[k]+secs(F[k],jog)),inside=max(arr.m,arr.a),back={m:inside+.6,a:inside+3.05},ret=pair(k=>back[k]+secs(W[k],speed[k])),up=pair(k=>ret[k]+.95),place=pair(k=>[up[k]+.78,up[k]+1.52]),seated=pair(k=>up[k]+1.60),C=max(seated.m,seated.a),Q=x=>C+x,dl={m:0,a:.12};
  /* 坐定以後（秒） */
  const scoop=pair(k=>[Q(1.05+dl[k]),Q(9.75+dl[k])]),bite=pair(k=>[Q(6.15+dl[k]*.5),Q(10.85+dl[k])]),hot=Q(2.60),blowM=[Q(2.10),Q(2.72)],help=[Q(3.45),Q(4.15),Q(5.15),Q(5.65)],blowA=[Q(4.12),Q(4.68)];
  const sip=pair(k=>[[Q(7.05),Q(7.65),Q(8.55),Q(9.05)],[Q(12.0),Q(12.6),Q(13.55),Q(14.05)]].map(a=>a.map(x=>x+dl[k]))),rest=pair(k=>[bite[k][1]+.20,bite[k][1]+.95]);
  const down={m:Q(14.35),a:Q(14.6)},joy=Q(16.05),end=Q(18.6),wait=(k,t)=>swayOf(t,seated[k]+.05,C-.05);
  const tableY=()=>HH().props.ty, basketAt=k=>V(k==='m'?.182:-.207,tableY(),.020), cupAt=k=>V(k==='m'?.215:-.245,tableY(),k==='m'?-.095:-.085);
  const puff=(t,a)=>IN(a,a+.12,a+.36,a+.50,t), blowing=t=>max(puff(t,blowM[0]),puff(t,blowM[1]),puff(t,blowA[0]),puff(t,blowA[1])),helping=t=>IN(...help,t);
  const pitch=(k,t)=>{let v=(k==='m'?.20:.36)*max(IN(place[k][0]-.1,place[k][0]+.5,place[k][1],place[k][1]+.4,t),...scoop[k].map(s=>IN(s-.75,s-.15,s+.20,s+.75,t)),IN(rest[k][0]+.1,rest[k][1]-.05,rest[k][1]+.05,rest[k][1]+.5,t),...sip[k].flatMap(([a,b,c,d])=>[IN(a-.45,a-.03,a+.05,b,t),IN(c+.1,d-.04,d+.04,d+.4,t)]));
    if(k==='m')v+=.52*helping(t)+.05*(puff(t,blowM[0])+puff(t,blowM[1])+puff(t,blowA[0])+puff(t,blowA[1]));else v+=-.26*IN(hot,hot+.18,hot+.75,hot+1.25,t)+.24*helping(t);
    return v-.10*IN(bite[k][0]+.35,bite[k][0]+.65,bite[k][0]+1.0,bite[k][0]+1.4,t);};
  /* 蒸籠：手上 → 桌上，左右手各拿一樣，同時放下 */
  const basketPose=(k,t,H)=>{const w=E(...place[k],t),q=H.pos(k,t),i=SH[k],c=H.front(k,sg(i)*.150,k==='m'?.505:.515,k==='m'?.215:.235,t).lerp(basketAt(k),w);c.y+=.022*sin(PI*w);return {p:c,yaw:(q.yaw-facing[k])*(1-w)};};
  const inBasket=(k,v,t,H)=>{const b=basketPose(k,t,H);return v.clone().applyAxisAngle(UP,b.yaw).add(b.p);};
  const basketGrip=(k,t)=>{const H=HH(),b=basketPose(k,t,H),hold=H.front(k,sg(SH[k])*.150,k==='m'?.485:.495,k==='m'?.100:.095,t),set=b.p.clone().add(V(SIDE[k]*.060,.022,.040));return hold.lerp(set,E(...place[k],t));};
  /* 杯子 */
  const cupBase=(k,t,H)=>{let w=0;for(const [a,b,c,d] of sip[k])w=max(w,IN(a+.02,b-.04,c,d-.04,t));return cupAt(k).lerp(lip(k,H).addScaledVector(fwd(facing[k]),.012).add(V(0,-STRAW_TOP-.002,0)),w);};
  const gripOff=k=>V(sg(CH[k])*CUP_R*.85,.040,-.013);
  const cupGrip=(k,t)=>{const H=HH();return cupBase(k,t,H).add(gripOff(k).applyQuaternion(quatOf(k,H)));};
  /* 湯匙：匙柄固定握點。rest＝靠在蒸籠邊、匙面在兩顆湯包中間的裡側 */
  const restDir=k=>V(-SIDE[k]*.977,-.205,0).normalize(),restTip=k=>V(-SIDE[k]*.031,.028,0);
  function spoonPlan(k,t,H){
    const i=SH[k],s=sg(i),o=SIDE[k],Bd=(x,y,z)=>V(x,y,z).normalize().applyQuaternion(quatOf(k,H)),m=lip(k,H),q=fwd(facing[k]);
    let tip=inBasket(k,restTip(k),t,H),d=restDir(k).applyAxisAngle(UP,basketPose(k,t,H).yaw);
    const mix=(p,v,w)=>{if(w>0){tip.lerp(p,w);d.lerp(v,w).normalize();}};
    const hold=()=>[onBody(k,s*.075,.475,.335),Bd(-s*.20,.22,.95)],eat=()=>[m.clone().addScaledVector(Bd(0,-.02,1),.028).add(V(0,-.028,0)),Bd(-s*.74,.36,.46)],blow=()=>[m.clone().addScaledVector(Bd(0,0,1),.052).add(V(0,-.036,0)),Bd(-s*.74,.30,.50)],offer=()=>[V(-.150,tableY()+.112,.118),V(.90,.12,.10).normalize()];
    for(let j=0;j<2;j++){const p=scoop[k][j],b=bite[k][j],food=basketAt(k).add(slot(k,j)).add(V(0,.014,0)),above=food.clone().add(V(o*.006,.062,0)),down=V(-o*.88,-.46,0).normalize();
      if(t<p-.72)break;
      mix(above,down,E(p-.72,p-.30,t));mix(food,down,E(p-.30,p,t));mix(above,V(-o*.95,.05,0).normalize(),E(p+.08,p+.42,t));
      if(j===0){if(k==='m'){mix(...blow(),E(p+.40,blowM[0]-.03,t));mix(V(.205,tableY()+.082,.150),V(-.90,.16,.30).normalize(),E(help[0]-.25,help[1]-.2,t));}
        else{mix(...eat(),E(p+.40,hot-.05,t));mix(...hold(),E(hot+.02,hot+.42,t));mix(...offer(),E(help[0]-.1,help[1]-.05,t));}}
      mix(...eat(),j===0?E(help[2]+.1,b-.05,t):E(p+.40,b-.05,t));
      if(j===0)mix(...hold(),E(b+.14,b+.70,t));else{const r=inBasket(k,restTip(k),t,H);mix(r.clone().add(V(o*.012,.060,0)),restDir(k),E(b+.14,rest[k][1]-.32,t));mix(r,restDir(k),E(rest[k][1]-.32,rest[k][1],t));}}
    return {tip,d,grip:tip.clone().addScaledVector(d,-GRIP)};
  }
  const move={},look={},face={},fx={},hands={},nod={},lean={},squat={};
  const soft=(k,z=.34)=>()=>HH().front(k==='m'?'a':'m',0,.62,.05).add(V(0,0,z));
  for(const k of K){
    const a=k==='a',i=SH[k],j=CH[k],bk=()=>basketAt(k).add(V(0,.05,0)),food=()=>HH().props[k].foodP.clone(),cup=()=>cupBase(k,HH().t,HH()).add(V(0,.07,0));
    move[k]=[[...F[k][0],a?-.92:.92],[go[k]-.58,go[k],...F[k][0],dir(F[k][0],F[k][1])],curve(F[k],go[k],jog),[back[k]-.70,back[k],...F[k].at(-1),dir(W[k].at(-1),W[k].at(-2))],curve(rev(W[k]),back[k],speed[k]),[ret[k],ret[k]+.90,...stand[k],facing[k]],[up[k],up[k]+1.05,...sit[k],facing[k],1],[down[k],down[k]+1.04,...stand[k],facing[k],1],[down[k]+1.09,down[k]+1.66,...stand[k],0]];
    look[k]=[[0,'mate'],[go[k]-.5,null],[ret[k]-.2,'mate'],[up[k]+.5,bk],[seated[k]-.05,'mate'],[C-.02,bk]];
    face[k]=[[0,'smile']];nod[k]=[[.35,.58,.75,1.12,.12]];lean[k]=[];
    look[k].push([scoop[k][0]+.35,food]);
    if(a){look.a.push([hot+.10,soft(k,.45)],[help[0]+.2,food],[help[2]-.05,soft(k)],[bite.a[0]-.55,food]);face.a.push([hot-.35,'singOpen'],[hot+.02,'oh'],[hot+1.25,'smile']);nod.a.push([Q(5.0),Q(5.14),Q(5.18),Q(5.34),.14],[Q(5.36),Q(5.50),Q(5.54),Q(5.70),.14]);}
    else{look.m.push([hot+.35,'mate'],[help[0]+.25,()=>HH().props.a.foodP.clone()],[help[2]+.15,soft(k)],[bite.m[0]-.55,food]);face.m.push(...blowM.flatMap(x=>[[x-.03,'blow'],[x+.42,'smile']]),[hot+.40,'oh'],[help[0]+.15,'smile'],...blowA.flatMap(x=>[[x-.03,'blow'],[x+.42,'smile']]));}
    bite[k].forEach((b,n)=>{look[k].push([b+.28,soft(k)]);face[k].push([b-.32,'singOpen'],[b+.10,'smile'],...(n?[]:[[b+.42,'laugh'],[b+1.0,'smile']]));nod[k].push([b-.25,b,b+.08,b+.36,.12],[b+.55,b+.67,b+.69,b+.83,.045],[b+.85,b+.97,b+.99,b+1.13,.045]);});
    sip[k].forEach(([x,b,c,d])=>{look[k].push([x-.45,cup],[b+.15,soft(k,.5)],[c+.12,cup],[d+.05,soft(k)]);face[k].push([b-.05,'blow'],[c,'smile']);});
    look[k].push([scoop[k][1]-.70,bk],[scoop[k][1]+.30,food],[rest[k][0]+.35,bk],[down[k]-.1,'mate'],[joy-.1,'mate']);face[k].push([joy-.05,'laugh'],[end-.55,'smile']);
    fx[k]=[...(a?[[hot+.04,'startle',[]]]:[]),[bite[k][0]+.45,'flower',null,3],[joy,'joystar',[]]];
    squat[k]=[[up[k]-.10,up[k]+.26,up[k]+.31,up[k]+.70,.14],[down[k]+.36,down[k]+.65,down[k]+.73,down[k]+1.07,.13]];
    const Ls=[],Lc=[],carry=[sg(j)*.150,a?.500:.490,.150];
    Ls.push([back[k]-.02,back[k]+.45,t=>basketGrip(k,t)],[place[k][1]+.02,place[k][1]+.42,lap(i)],[scoop[k][0]-1.15,scoop[k][0]-.74,t=>spoonPlan(k,t,HH()).grip],[rest[k][1]+.04,rest[k][1]+.50,lap(i)]);
    Lc.push([back[k]-.02,back[k]+.45,carry],[place[k][0],place[k][1],()=>cupAt(k).add(gripOff(k).applyQuaternion(quatOf(k,HH())))],[place[k][1]+.04,place[k][1]+.42,lap(j)]);
    if(a)Lc.push([hot+.08,hot+.34,t=>onBody('a',sg(j)*(.085+.030*sin((t-hot)*2*PI*2.6)),.585+.012*cos((t-hot)*2*PI*2.6),.215)],[hot+1.35,hot+1.80,lap(j)]);
    for(const [x,b,c,d] of sip[k])Lc.push([x-.45,x,t=>cupGrip(k,t)],[d,d+.40,lap(j)]);
    [Ls,Lc].forEach((l,n)=>{const ii=n?j:i;l.push([down[k]+.1,down[k]+.7,null],[joy-.2,joy+.45,[sg(ii)*.23,.63,.055]],[end-.8,end-.2,null]);l.sort((x,y)=>x[0]-y[0]);});
    hands[k]=[];hands[k][i]=Ls;hands[k][j]=Lc;for(const l of [look[k],face[k],nod[k]])l.sort((x,y)=>x[0]-y[0]);
  }
  const sitK=(k,t)=>E(up[k]+.15,up[k]+1.02,t)*(1-E(down[k]+.02,down[k]+.87,t));
  const heightAt=(k,t,P)=>{if(t<ret[k])return P.y(k,t);const h=P.ground[k],s=sitK(k,t);return h+(P.lift[k]-h)*s+.036*(sin(PI*E(joy+.2,joy+.85,t))**2+sin(PI*E(joy+.95,joy+1.6,t))**2);};
  return {soft:true,jupKeep:true,absY:true,seconds:end,hopEnd:null,hops:[],cam:1.55,mateCam:1.7,camF:1.8,leanMax:.14,move,look,face,fx,hands,nod,lean,squat,sitK,sitSink:seat.sink,
    T:{C,up,down,ready:up,arr,back,ret,seated,place,scoop,bite,hot,sip,joy,end},
    run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k],go[k]+.4,arr[k]-.3,arr[k],t):0,
    hop(k,t){const P=HH()?.props;return P?.y?heightAt(k,t,P):0;},
    pose(k,t,A,B){const sk=sitK(k,t);if(sk<.001)return;const {body,legs,knees,ankles}=B,q=new THREE.Quaternion(),kick=E(up[k]+1.7,up[k]+2.3,t)*(1-E(down[k]-.5,down[k],t))*.10;for(let i=0;i<2;i++){legs[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(k==='m'?-1.76:-1.58,i?.08:-.08,0,'YXZ')),sk);knees[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(1.43-kick*(1+sin(t*3.9+i*PI)),0,0)),sk);ankles[i].quaternion.slerp(q.setFromEuler(new THREE.Euler(.10,0,0)),sk);}body.position.multiplyScalar(1-sk);seatTilt(B,pitch(k,t)*sk,wait(k,t)*SWAY_BODY*sk);},
    build(S,H){clearLeft(H.lot);const P={},baseY=S.getWorldPosition(V()).y,sy=H.lot.localToWorld(V(0,seat.y,0)).y-baseY;P.ty=H.lot.localToWorld(V(0,table.y,0)).y-baseY;P.lift={m:sy-seat.sink.m,a:sy-seat.sink.a};const sample=heights(S,H,W,{m:[0,ret.m],a:[0,ret.a]},info.deep||.15);P.ground={m:sample('m',0),a:sample('a',0)};P.y=(k,t)=>H.pos(k,t).z>-.85?P.ground[k]:sample(k,t);for(const k of K)P[k]={basket:basket(S),cup:soyCup(S),spoon:spoon(S),bun:[bun(S),bun(S)],steam:makeSteam(S,3),foodP:V(),a:1};P.door=visitDoorFor(H.lot);return P;},
    actor(k,t,A,H){swayHead(A,wait(k,t));const P=H.props,q=H.pos(k),e=F[k].at(-1),d=hypot(q.x-e[0],q.z-e[1]);const a=t>go[k]&&t<ret[k]?(t>=arr[k]-.02&&t<back[k]+.02?0:min(1,d/(info.fade||.17))):1;P[k].a=a;fade(A,a);if(P.door&&(t>go[k]&&t<arr[k]+.3||t>back[k]-.4&&t<ret[k]))approachVisitDoor(P.door,A.out.obj.position);if(k==='m'&&A.out.jupiter)aside(A.out,E(0,1,t)*(1-E(joy+1.1,end-.3,t)));},
    actorEnd(k,A){fade(A,1);},
    props(t,H,_,P){
      if(!PP().m?.on||!PP().a?.on)return;
      for(const k of K){const p=P[k],i=SH[k],j=CH[k],b=basketPose(k,t,H),vis=t>back[k]+.25&&(p.a>.35||t>ret[k]);
        p.basket.position.copy(b.p);p.basket.rotation.y=b.yaw;p.basket.visible=p.cup.visible=p.spoon.visible=vis;
        const w=E(...place[k],t),off=gripOff(k).applyQuaternion(quatOf(k,H)),held=H.palm(k,j).sub(off);p.cup.position.copy(w<1?held.lerp(cupAt(k),w):cupBase(k,t,H));
        const sp=spoonPlan(k,t,H),inHand=IN(scoop[k][0]-.76,scoop[k][0]-.70,rest[k][1]-.02,rest[k][1]+.04,t),tip=sp.tip.clone();if(inHand>0)tip.add(H.palm(k,i).sub(sp.grip).multiplyScalar(inHand));
        p.spoon.quaternion.copy(aim(sp.d));p.spoon.position.copy(tip).addScaledVector(sp.d,-L);const up=V(0,1,0).applyQuaternion(p.spoon.quaternion);p.foodP.copy(tip).add(V(0,.020,0));
        for(let n=0;n<2;n++){const o=p.bun[n],w2=E(scoop[k][n]+.02,scoop[k][n]+.22,t),at=inBasket(k,slot(k,n),t,H);o.visible=vis&&t<bite[k][n]+.05;o.position.copy(at.lerp(tip.clone().addScaledVector(up,-.011),w2));o.quaternion.identity().slerp(p.spoon.quaternion,w2*.85);}
        const first=t>scoop[k][0]+.05&&t<bite[k][0]+.05,air=k==='m'?max(puff(t,blowM[0]),puff(t,blowM[1])):max(puff(t,blowA[0]),puff(t,blowA[1])),cool=k==='m'?1-.7*E(blowM[1],blowM[1]+.6,t):1-.7*E(blowA[1],blowA[1]+.6,t);
        const from=first?p.foodP.clone().add(V(0,.012,0)):b.p.clone().add(V(0,.055,0)),amt=first?cool*E(scoop[k][0]+.05,scoop[k][0]+.4,t):t<bite[k][1]?E(place[k][0]-.4,place[k][1],t)*(t<scoop[k][0]+.05?1-E(scoop[k][0]-.3,scoop[k][0]+.05,t):.6*E(bite[k][0]+.1,bite[k][0]+1.2,t)*(1-E(scoop[k][1]-.2,scoop[k][1]+.5,t))):0;
        p.steam.update(t+(k==='a'?.7:0),from,vis?amt:0,{r:.014,h:.085,size:.042,push:k==='m'?fwd(facing.m):V(-.9,.25,-.1),blow:air});}
      const c=globalThis.__actClose??={k:0,at:V()};c.k=0;c.cine=1;c.front=1;
    },end(H){if(H.t>end-.6)leaveOnTable(H,K.flatMap(k=>[H.props[k].basket,H.props[k].cup,H.props[k].spoon]),null);const c=globalThis.__actClose;if(c){c.k=0;c.cine=0;c.front=0;}}
  };
}
breakfast.soft=true;
export const BREAKFAST_ACT=breakfast;
