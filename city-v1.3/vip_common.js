import {swingPose,swingSnow,swingButterfly} from './vip_xmas_swing.js?v=m1224x';
import {dialogue,reactions} from './vip_emotion.js';
/* Winston City 市長、Avery。家長 11-26：換成市長 V2.2（眼睛用 F 圓眼微調）、Avery V2.9；表情、穿著、配件都隨機。舊說明：（家長 2026-11-18 定案）。從樣張 person_sample4_mayor.html、person_sample2_girl.html 搬過來。
   市長：T 恤胸前木星（上衣橘或白隨機）、W 棒球帽（深藍、橘、不戴隨機，11-19）、不戴墨鏡、足球襪兩條橘線、小木星繞著前胸轉、腳邊 8 顆小星光（11-19 拿掉地上金光圈）。Avery：市長的家人，黑色短髮、兔耳髮箍、紫色洋裝。 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { makeDeerHeadband, makeHeldVisitBalloon } from './visit-balloon.js';
import { M, add, prune, bake } from './people.js';
import { installV6 } from './vip_v6.js?v=v6d';
import { installDogPlay } from './dog_play.js?v=m1224x';
import { installXmasActs } from './vip_xmas_acts.js?v=fd5';
import { installShare } from './vip_share.js?v=m1224x';
import { installPair } from './vip_pair.js?v=pair25';   // 12-17 花園小劇場：吹泡泡、長椅點心、噴泉許願、撿花、跳格子＋五個接續動作   // 12-17 午後花園 V6：餵鳥、草裙舞、揮棒
export const VSCALE=.56;
export function wrapUp(person,parts,h,sc=VSCALE){ prune(person); bake(person); const obj=new THREE.Group(), inner=new THREE.Group(); inner.scale.setScalar(sc); inner.add(person); obj.add(inner);
  const H=h*sc, hit=new THREE.Mesh(new THREE.BoxGeometry(H*.55,H,H*.55),new THREE.MeshBasicMaterial({visible:false})); hit.position.y=H/2; obj.add(hit); return {obj,hit,h:H,...parts}; }
export const pickCap=()=>{ const r=Math.random(); return r<1/3?'不戴':r<2/3?'藍':'橘'; };
export const SHIRT={橘:['#f7882a','#ffffff'],白:['#f7f4ee','#f7882a']};
export const pickA=a=>a[Math.floor(Math.random()*a.length)];
export const EXPR=['原版','微笑','驚訝','開心大笑'];


const timed = {clap:2.6, handshake:1.5, proudJoy:3, proud:4, pray:4, pat:6, nyGive:14, nyGet:14};   // 12-17 春節：nyGive 市長發紅包、nyGet Avery 拜年領紅包（照新春場景 spring/hall.js 的演出搬過來，時間常數一樣）
const standing = new Set(['clap','clapWatch','handshake','proud','proudJoy','crouch','pray','waitdoor','dance','pat','nyGive','nyGet']);   // 12-17 clapWatch：站著拍手、看向做動作的人（餵鳥、揮棒時的另一個人）
const seated = new Set(['chat','icecream','gingerbread','tea']);
const smooth = x => x*x*(3-2*x);
const clamp = THREE.MathUtils.clamp;

// Keep independently animated pieces out of the geometry merge while
// matching the baked palette used by the rest of each limb.
export function preserveVipJoints(arms,legs,dress){
  const materials=new Map();
  function preserve(mesh){
    if(!mesh.isMesh || mesh.material.map || mesh.material.transparent) return;
    mesh.userData.noMerge=1;
    const original=mesh.material;
    if(!materials.has(original)){
      const color=original.color.clone().add((original.emissive??original.color).clone().multiplyScalar(.5));
      color.r=Math.min(1,color.r); color.g=Math.min(1,color.g); color.b=Math.min(1,color.b);
      materials.set(original,M(color,{roughness:.7,side:THREE.DoubleSide}));
    }
    mesh.material=materials.get(original);
  }
  for(const arm of arms) for(const mesh of arm.children)
    if(mesh.position.y<-.19 || mesh.geometry?.type==='CapsuleGeometry') preserve(mesh);
  for(const leg of legs) for(const mesh of leg.children)
    if(mesh.position.y<=-.149) preserve(mesh);
  if(dress) preserve(dress);
}

const VIPS={};
/* 12-17 春節紅包（和新春場景 spring/hall.js 的 gift 同形狀：紅色圓角長方、金色圓扣、金色橫帶） */
export function makeRedEnvelope(){ const gold=M('#e6b64d'), g=new THREE.Group();
  const box=new THREE.Mesh(new RoundedBoxGeometry(.069,.103,.012,2,.005),M('#cc3023')); box.position.y=-.052; g.add(box);
  const knob=new THREE.Mesh(new THREE.SphereGeometry(.018,10,8),gold); knob.position.set(0,.008,.008); knob.scale.z=.2; g.add(knob);
  const band=new THREE.Mesh(new RoundedBoxGeometry(.06,.005,.004,2,.001),gold); band.position.set(0,.033,.008); g.add(band);
  g.traverse(o=>{o.userData.noMerge=1;o.userData.keep=1;o.castShadow=false}); return g; }   // 12-17 春節：兩人要互相對位置（發紅包／領紅包），用這個找到對方
const sstep=(a,x,d)=>THREE.MathUtils.smoothstep(a,x,x+d);
/* 一整條平順的手臂：肩膀 → 手肘（轉彎處是圓弧）→ 手腕。每一格照前臂、手掌的位置重新彎 */
function smoothArm(upper,[r0,r1]){
  const N=20, M=16, P=new Float32Array((N+1)*(M+1)*3), Q=new Float32Array(P.length), I=[]; for(let i=0;i<N;i++) for(let j=0;j<M;j++){ const a=i*(M+1)+j, b=a+M+1; I.push(a,b,a+1,b,b+1,a+1); }
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(P,3).setUsage(THREE.DynamicDrawUsage)); geo.setAttribute('normal',new THREE.BufferAttribute(Q,3).setUsage(THREE.DynamicDrawUsage)); geo.setIndex(I); geo.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,-.1,0),.35);
  const mesh=new THREE.Mesh(geo,upper.material); mesh.castShadow=upper.castShadow; mesh.receiveShadow=upper.receiveShadow; mesh.visible=false; Object.assign(mesh.userData,upper.userData,{keep:1,noMerge:1});
  const v=()=>new THREE.Vector3(), S=v(),E=v(),W=v(),A=v(),B=v(),d=v(),u=v(),w=v(),n=v(),c=v(),t=v(),x=v();
  mesh.userData.bend=(fore,palm)=>{ if(globalThis.__vipHide) return;   // 12-26 優化：鏡頭看不到他們時不用重彎
    d.set(0,-1,0).applyQuaternion(fore.quaternion); E.copy(fore.position).addScaledVector(d,-.06*fore.scale.y); W.copy(palm); S.set(0,-.012,0);
    u.copy(E).sub(S); const l0=u.length()||1e-6; u.divideScalar(l0); w.copy(W).sub(E); const l1=w.length()||1e-6; w.divideScalar(l1);
    const cut=Math.min(.052,l0*.85,l1*.80); A.copy(E).addScaledVector(u,-cut); B.copy(E).addScaledVector(w,cut);
    n.crossVectors(u,w); if(n.lengthSq()<1e-6) n.set(1,0,0).addScaledVector(u,-u.x); n.normalize();
    const L0=l0-cut, LB=2*cut*.86, L1=l1-cut, L=L0+LB+L1;
    for(let i=0;i<=N;i++){ let s=i/N*L; if(s<L0){ c.copy(S).addScaledVector(u,s); t.copy(u); } else if(s<L0+LB){ const k=(s-L0)/LB, q=1-k; c.copy(A).multiplyScalar(q*q).addScaledVector(E,2*q*k).addScaledVector(B,k*k); t.copy(u).multiplyScalar(q).addScaledVector(w,k); if(t.lengthSq()<1e-6) t.copy(w); t.normalize(); } else { c.copy(B).addScaledVector(w,s-L0-LB); t.copy(w); }
      x.crossVectors(n,t).normalize(); const R=r0+(r1-r0)*i/N; for(let j=0;j<=M;j++){ const a=j/M*Math.PI*2, ca=Math.cos(a), sa=Math.sin(a), o=(i*(M+1)+j)*3; const nx=n.x*ca+x.x*sa, ny=n.y*ca+x.y*sa, nz=n.z*ca+x.z*sa; P[o]=c.x+nx*R; P[o+1]=c.y+ny*R; P[o+2]=c.z+nz*R; Q[o]=nx; Q[o+1]=ny; Q[o+2]=nz; } }
    geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true; };
  return mesh; }
/* 12-24 家長定的底模（市長、Avery 共用，所有動作一起套用；要改先問家長）
   前臂加長：整隻手臂長 10%，上臂不變。胸口和肩膀：市長窄 18%、Avery 窄 10%，腰以下不動。頭從脖子轉（原本從頭的正中間，下巴會滑出脖子）。 */
const ARM_LONG=1.10, SLIM={mayor:globalThis.__BODY?.slim??.18,avery:globalThis.__BODY?.slimA??.10}, NECK=.20;
/* 市長、Avery 的上衣，還有動作裡另外穿上的衣服（球衣、聖誕老公公裝）都用這個收窄 */
export function slimTorso(body,mesh,f){ if(!mesh.isMesh||mesh.userData.slim) return; mesh.userData.slim=1; body.updateWorldMatrix(true,false); mesh.updateWorldMatrix(true,false);
  const M=body.matrixWorld.clone().invert().multiply(mesh.matrixWorld), B=M.clone().invert(), v=new THREE.Vector3(), S=THREE.MathUtils.smoothstep; mesh.geometry=mesh.geometry.clone();
  for(const P of [mesh.geometry.attributes.position,...(mesh.geometry.morphAttributes.position||[])]){ for(let i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(M); const w=S(v.y,.32,.45)*(1-S(v.y,.515,.545)); if(w<=0) continue; v.x*=1-f*w; v.z*=1-f*.6*w; v.applyMatrix4(B); P.setXYZ(i,v.x,v.y,v.z); } P.needsUpdate=true; }
  mesh.geometry.computeBoundingSphere(); }
export function installVipActions(out, {body,head,arms,legs,skin,avery,expressions,face,radius,dress,headwear}) {
  VIPS[avery?'avery':'mayor']=out;
  out.bowBody=body;
  let nyHolds=[];
  const nyA=()=>(avery&&VIPS.mayor&&VIPS.mayor.nyTime!=null)?VIPS.mayor.nyTime:(out.nyTime||0);
  let nyGift=null;
  function nyPose(a,k,mate){
    const s=(x,d)=>sstep(a,x,d), pulse=(x,d)=>Math.sin(Math.PI*s(x,d));
    const thanks=pulse(7.23,.77);
    const host=avery?mate:out, av=avery?out:mate;
    const hp=host.obj.getWorldPosition(point(0,0,0)), ap=av.obj.getWorldPosition(point(0,0,0));
    const fwd=ap.clone().sub(hp).setY(0); if(fwd.lengthSq()<1e-6) return; fwd.normalize();
    const zd=point(-fwd.z,0,fwd.x);
    const W=(dx,dy,dz)=>fwd.clone().multiplyScalar(dx).add(point(0,dy,0)).addScaledVector(zd,dz);
    const mid=hp.clone().add(ap).multiplyScalar(.5).add(point(0,.233,0)).addScaledVector(zd,.02);
    // 自己的雙手抱拳＋鞠躬（clasp）
    const me=avery?{h:.8,k:s(1.23,.48)-s(3.22,.54),n:pulse(1.77,1.02)+thanks,drop:s(3.03,.56)}
                  :{h:1,k:s(1.84,.55)-s(3.65,.36),n:pulse(2.47,.94)+.42*pulse(7.46,.62),drop:s(3.46,.54)};
    body.rotation.x+=.19*me.n*k;
    if(avery) out.nyYaw=2.61*s(8.19,.94)*k;   // Avery 領完紅包轉身離開（新春場景 turn：8.19～9.13 秒轉 2.61 弧度）
    if(me.k>0) for(const side of [-1,1]){
      const pt=point(side*(.013+.069*me.drop)*me.h,(.249+.012*side-.072*me.drop)*me.h,(.115+.013*me.n)*me.h);
      nyHolds.push([side,out.obj.localToWorld(pt),me.k*k]);
    }
    const giveK=s(4.17,.97)-s(6.02,.51), getK=s(4.59,.8)-s(8.04,.61), reach=s(4.65,.65)-s(6.35,.76);
    for(const side of [-1,1]){
      if(!avery&&giveK>0) nyHolds.push([side,mid.clone().add(W(-.025,.017-.101*s(5.78,.58),-side*(.038+.049*s(5.78,.54)))),giveK*k]);
      if(avery&&getK>0) nyHolds.push([side,out.obj.localToWorld(point(side*.034,.193-.009*thanks,.092+.021*thanks)).lerp(mid.clone().add(W(.024,-.018,side*.036)),reach),getK*k]);
    }
    if(!avery){   // 紅包（只有市長這邊管）：從市長手上移到 Avery 手上
      if(!nyGift){
        const gold=M('#e6b64d'), g=new THREE.Group();
        const box=new THREE.Mesh(new RoundedBoxGeometry(.069,.103,.012,2,.005),M('#cc3023')); box.position.y=-.052; g.add(box);
        const knob=new THREE.Mesh(new THREE.SphereGeometry(.018,10,8),gold); knob.position.set(0,.008,.008); knob.scale.z=.2; g.add(knob);
        const band=new THREE.Mesh(new RoundedBoxGeometry(.06,.005,.004,2,.001),gold); band.position.set(0,.033,.008); g.add(band);
        g.traverse(o=>{o.userData.noMerge=1;o.userData.keep=1;o.castShadow=false}); nyGift=g;
      }
      const par=out.obj.parent; if(par&&nyGift.parent!==par) par.add(nyGift);
      const palms=p=>p.obj.getObjectByName('VIP palm +X').getWorldPosition(point(0,0,0)).lerp(p.obj.getObjectByName('VIP palm -X').getWorldPosition(point(0,0,0)),.5);
      const wp=palms(host).add(W(.024,-.012,0)).lerp(palms(av).add(W(-.018,.018,0)),s(5.35,.35));
      if(par) nyGift.position.copy(par.worldToLocal(wp));
      nyGift.rotation.set(0,.88-1.69*s(5.19,.76)+Math.atan2(fwd.x,fwd.z)-Math.PI/2-(par?par.rotation.y:0),-.11+.22*thanks);
      nyGift.scale.setScalar(Math.max(.001,.86*(s(4.24,.41)-s(8.01,.28))));
      nyGift.visible=a>4.24&&a<8.19;
    }
  }
  const showFx=reactions(head,avery);
  const base = out.anim;
  const down = new THREE.Vector3(0,-1,0);
  const point = (x,y,z) => new THREE.Vector3(x,y,z);
  { const f=avery?SLIM.avery:SLIM.mayor, skip=new Set([head,...arms,...legs]); const walk=o=>{ if(skip.has(o)) return; slimTorso(body,o,f); o.children.forEach(walk); }; walk(body); arms.forEach(a=>{ a.position.x*=1-f; }); out.slim=f; out.fitTorso=meshes=>meshes.forEach(m=>slimTorso(body,m,f));   /* 動作裡另外穿的衣服照身材收窄 */ }
  { const up=THREE.Object3D.prototype.updateMatrix, d=new THREE.Vector3(); head.updateMatrix=function(){ up.call(this); d.set(0,NECK,0).applyQuaternion(this.quaternion); const e=this.matrix.elements; e[12]+=d.x; e[13]+=d.y-NECK; e[14]+=d.z; }; }
  const rigs = arms.map((arm,i) => {
    const hand0 = avery ? -.215 : -.222, handY = hand0*ARM_LONG;
    const palm = new THREE.Group();
    palm.name=i===0?'VIP palm +X':'VIP palm -X';
    palm.position.y = handY;
    const handParts = arm.children.filter(mesh => mesh.position.y < -.19);
    arm.add(palm);
    for (const mesh of handParts) {
      mesh.position.y -= hand0;
      palm.add(mesh);
    }
    const upper = arm.children.find(mesh => mesh.geometry?.type === 'CapsuleGeometry');
    if(upper){ upper.position.y*=ARM_LONG; upper.scale.y=ARM_LONG; }   // 手伸直時
    const restY = upper?.position.y;
    const forearm = add(arm,new THREE.CapsuleGeometry(avery?.032:.028,.064,4,12),upper?.material??skin);
    forearm.visible = false;
    /* 12-24 家長：手彎起來時手肘有裂縫（上臂、前臂是兩根硬圓管碰在一起）→ 彎的時候改畫一整條順著彎的手臂。
       原本兩根照樣算位置（別的程式要用），只是不畫。所有動作共用這一段，不用一個一個修 */
    const rig={arm,palm,handY,upper,restY,forearm,side:i===0?1:-1};
    if(upper){ rig.tube=smoothArm(upper,avery?[.034,.031]:[.030,.0285]); arm.add(rig.tube); forearm.layers.set(31); }
    return rig;
  });
  const bendArm=rig=>{ if(!rig.tube) return; const on=rig.forearm.visible; rig.tube.visible=on; rig.tube.material=rig.upper.material;   /* 動作裡換衣服時袖子一起換 */ rig.upper.layers.set(on?31:0); if(on) rig.tube.userData.bend(rig.forearm,rig.palm.position); };
  const legRest=legs.map(leg=>leg.position.clone());
  const zAxis=new THREE.Vector3(0,0,1);
  const hips=point(0,legRest[0].y,0);
  const undoSway=new THREE.Quaternion();
  const knees = legs.map(leg => {
    const knee = new THREE.Group();
    knee.position.y=-.12;
    const lower = leg.children.filter(mesh => mesh.position.y <= -.149);
    leg.add(knee);
    if(avery){
      const shin=new THREE.Mesh(new THREE.CapsuleGeometry(.039,.037,3,12),skin);
      shin.position.y=-.0185;shin.userData.noMerge=true;knee.add(shin);
    }
    for (const mesh of lower) {
      mesh.position.y += .12;
      knee.add(mesh);
    }
    return knee;
  });
  const ankles=knees.map(knee=>{
    const ankle=new THREE.Group();ankle.position.y=-.083;
    for(const mesh of [...knee.children]){
      if(mesh.position.y>-.073)continue;
      mesh.position.y+=.083;ankle.add(mesh);
    }
    knee.add(ankle);return ankle;
  });
  const cone = new THREE.Group();
  rigs[1].palm.add(cone);
  add(cone,new THREE.ConeGeometry(.038,.096,14),M('#bb8268'),[0,.012,.038],[0,0,Math.PI]);
  add(cone,new THREE.SphereGeometry(.043,16,12),M('#ebafbc'),[0,.071,.038]);
  cone.scale.setScalar(avery?.83:1);
  cone.visible=false;
  const handAnchor=new THREE.Group();
  rigs[1].palm.add(handAnchor);
  out.dogPalm=handAnchor;
  out.dogEyePoint=new THREE.Vector3();
  const dogLook=new THREE.Vector3();
  let gazePitch=0,gazeYaw=0,dogTime=0;
  const ginger=new THREE.Group();
  rigs[1].palm.add(ginger);
  ginger.position.set(0,0,.04);
  const biscuit=M('#b97945'), icing=M('#fff3da');
  add(ginger,new THREE.SphereGeometry(.038,8,6),biscuit,[0,0,0]);
  for(const x of [-.032,.032])add(ginger,new THREE.SphereGeometry(.014,6,5),biscuit,[x,-.041,0]);
  for(const x of [-.035,.035])add(ginger,new THREE.SphereGeometry(.014,6,5),biscuit,[x,.032,0]);
  add(ginger,new THREE.SphereGeometry(.019,8,6),biscuit,[0,.052,0]);
  for(const x of [-.008,.008])add(ginger,new THREE.SphereGeometry(.003,5,4),icing,[x,.056,.018]);
  ginger.visible=false;
  const teaCup=new THREE.Group();
  rigs[1].palm.add(teaCup);
  add(teaCup,new THREE.CylinderGeometry(.028,.021,.038,12),M('#fff0da'),[0,.014,.037]);
  add(teaCup,new THREE.CylinderGeometry(.024,.024,.004,12),M('#967346'),[0,.034,.037]);
  teaCup.visible=false;
  const balloons=new Map();
  let antlers, souvenir, souvenirLeft=0, originalHeadwear=false;
  function hideSouvenir(){
    if(!souvenir)return;
    souvenir.visible=false;
    if(souvenir===antlers&&headwear)headwear.visible=originalHeadwear;
  }
  out.receiveVisitSouvenir=kind=>{
    hideSouvenir();
    if(kind==='antlers'){
      if(!antlers){
        antlers=makeDeerHeadband(radius*(avery?1.24:1.16));
        head.add(antlers);
      }
      originalHeadwear=headwear?.visible??false;
      if(headwear) headwear.visible=false;
      souvenir=antlers;
    }else{
      if(!balloons.has(kind)){
        const balloon=makeHeldVisitBalloon(kind,avery?1.03:1.13);
        handAnchor.add(balloon);
        balloons.set(kind,balloon);
      }
      souvenir=balloons.get(kind);
    }
    souvenir.visible=true;souvenirLeft=36;
    return true;
  };
  let mount=0, tipK=0, mountW=0, sit=0, action, elapsed=0, amount=0, consumed, cover=0, talking=0;
  let aim=0;

  function poseHand(rig,target,weight,fixedReach=false) {
    const {arm,palm,handY,upper,restY,forearm,side}=rig;
    palm.position.set(0,handY,0);
    palm.quaternion.identity();
    if (upper) { upper.position.y=restY; upper.scale.y=ARM_LONG; }
    forearm.visible=Boolean(target && weight>.001);
    if (!forearm.visible) { bendArm(rig); return; }

    const rest=palm.position.clone().applyQuaternion(arm.quaternion).add(arm.position);
    const wrist=rest.lerp(target,weight);
    let elbow;
    if (fixedReach) {
      // Solve a bent elbow with fixed limb lengths instead of stretching to the face.
      const upperLength=avery?.112:.115;
      const lowerLength=-handY-upperLength;
      const reach=wrist.clone().sub(arm.position);
      const distance=clamp(reach.length(),.025,upperLength+lowerLength-.004);
      const axis=reach.normalize();
      wrist.copy(arm.position).addScaledVector(axis,distance);
      const outward=point(side*.65,-1,.05);
      outward.addScaledVector(axis,-outward.dot(axis)).normalize();
      const along=(upperLength**2-lowerLength**2+distance**2)/(2*distance);
      const bend=Math.sqrt(Math.max(0,upperLength**2-along**2));
      elbow=arm.position.clone().addScaledVector(axis,along).addScaledVector(outward,bend);
    } else {
      // Keep elbows outside the torso and below the raised hands.
      elbow=arm.position.clone().lerp(wrist,.43);
      elbow.x+=side*.080*weight;
      elbow.y-=.075*weight;
      elbow.z+=.040*weight;
    }
    const upperDirection=elbow.clone().sub(arm.position);
    arm.quaternion.setFromUnitVectors(down,upperDirection.clone().normalize());
    const inverse=arm.quaternion.clone().invert();
    const localWrist=wrist.sub(arm.position).applyQuaternion(inverse);
    const localElbow=upperDirection.applyQuaternion(inverse);
    const segment=localWrist.clone().sub(localElbow);
    if (upper) {
      upper.position.y=THREE.MathUtils.lerp(restY,-upperDirection.length()/2,fixedReach?1:weight);
      upper.scale.y=THREE.MathUtils.lerp(ARM_LONG,upperDirection.length()/.17,fixedReach?1:weight);
    }
    forearm.position.copy(localElbow).addScaledVector(segment,.5);
    forearm.quaternion.setFromUnitVectors(down,segment.clone().normalize());
    forearm.scale.y=segment.length()/.12;
    palm.position.copy(localWrist);
    palm.quaternion.copy(inverse);
    bendArm(rig);
  }

  /* 12-17 午後花園 V6 的手臂解法（餵鳥、草裙舞、揮棒專用）：和上面 poseHand 的 fixedReach 版只差兩處——
     最短距離 .097、最長 -.0002-.005*weight；手往後伸時肩膀往旁邊打開（back）。原 poseHand 完全沒動，舊動作不受影響。 */
  function poseHandV6(rig,target,weight,_fixed=true,elbowPole=null) {
    const {arm,palm,handY,upper,restY,forearm,side}=rig;
    palm.position.set(0,handY,0);
    palm.quaternion.identity();
    if (upper) { upper.position.y=restY; upper.scale.y=ARM_LONG; }
    forearm.visible=Boolean(target && weight>.001);
    if (!forearm.visible) { bendArm(rig); return; }
    const rest=palm.position.clone().applyQuaternion(arm.quaternion).add(arm.position);
    const wrist=rest.lerp(target,weight);
    const upperLength=avery?.112:.115;
    const lowerLength=-handY-upperLength;
    const reach=wrist.clone().sub(arm.position);
    const distance=clamp(reach.length(),.097,upperLength+lowerLength-.0002-.005*weight);
    const axis=reach.normalize();
    wrist.copy(arm.position).addScaledVector(axis,distance);
    // Hinge follows the shoulder-to-wrist line. A rear reach opens the shoulder laterally.
    const back=THREE.MathUtils.smoothstep(-axis.z,0,.75);
    const outward=elbowPole?.clone()??point(side*(.42+.84*back),-axis.z,axis.y);
    outward.addScaledVector(axis,-outward.dot(axis)).normalize();
    const along=(upperLength**2-lowerLength**2+distance**2)/(2*distance);
    const bend=Math.sqrt(Math.max(0,upperLength**2-along**2));
    const elbow=arm.position.clone().addScaledVector(axis,along).addScaledVector(outward,bend);
    /* 12-24 手到胸口以上時手肘不能比手高（必讀「六之一 3」）；抬手、放手的途中也算 → 手肘慢慢轉到手的下面，手掌位置不變 */
    { const up=THREE.MathUtils.smoothstep(wrist.y,.37,.43)*THREE.MathUtils.smoothstep(elbow.y-wrist.y,-.03,.02); if(up>0){ const low=point(side*.35,-1,-.05); low.addScaledVector(axis,-low.dot(axis)); if(low.lengthSq()>1e-4){ const turn=new THREE.Quaternion(), a=outward.clone(), s=Math.atan2(axis.dot(a.clone().cross(low.normalize())),a.dot(low)); turn.setFromAxisAngle(axis,s*up); outward.applyQuaternion(turn); elbow.copy(arm.position).addScaledVector(axis,along).addScaledVector(outward,bend); } } }
    const upperDirection=elbow.clone().sub(arm.position);
    arm.quaternion.setFromUnitVectors(down,upperDirection.clone().normalize());
    const inverse=arm.quaternion.clone().invert();
    const localWrist=wrist.sub(arm.position).applyQuaternion(inverse);
    const localElbow=upperDirection.applyQuaternion(inverse);
    const segment=localWrist.clone().sub(localElbow);
    if (upper) {
      upper.position.y=-upperDirection.length()/2;
      upper.scale.y=upperDirection.length()/.17;
    }
    forearm.position.copy(localElbow).addScaledVector(segment,.5);
    forearm.quaternion.setFromUnitVectors(down,segment.clone().normalize());
    forearm.scale.y=segment.length()/.12;
    palm.position.copy(localWrist);
    palm.quaternion.copy(inverse);
    bendArm(rig);
  }

  out.canHoldHand=side=>side>0||!(souvenirLeft>0&&souvenir!==antlers);
  out.holdHand=(side,target,weight)=>{ poseHand(rigs[side>0?0:1],body.worldToLocal(target.clone()),weight,true); };

  out.glance=(yaw,pitch=0)=>{ head.rotation.y+=yaw; head.rotation.x+=pitch; };   // 12-22 走路牽手：剛牽到時互看一下（每一格重算，不會累加）

  // Seat anchor offset in city building units, matching the existing courtyard seats.
  out.sitDrop=avery?.136:.165;   // 12-18 家長：坐長椅時人懸空 → 量過：腿底到人物原點，市長 .165、Avery .136（原本都 .125，市長浮起 .04）
  out.sitK=0;
  out.anim=(dt,st)=>{
    if(!avery&&out.nyTime!=null){ const w=sstep(out.nyTime,7.84,.5)-sstep(out.nyTime,8.6,.4); if(w>.35) st={...st,wave:true}; }   // 春節發紅包最後，市長揮手（新春場景 a=7.84～8.6）
    const swing=st.xmasSwing!=null&&st.sit&&!st.walk?swingPose(st.xmasSwing,avery,st.swingKind):null;
    const chat=swing??(st.act==='chat'&&st.chatTime!=null&&!st.dogPlay&&!st.walk?dialogue(st.chatTime,avery,st.funny):null);
    if(chat)st={...st,talk:chat.say,face:chat.face,cover:false};
    
    const requested=st.act ?? (st.cheer?'clap':undefined);
    const supported=(standing.has(requested)||seated.has(requested)) &&
      (avery ? !['handshake','proud','nyGive'].includes(requested) : !['waitdoor','nyGet'].includes(requested));
    const next=supported && !st.walk && ((!st.sit&&sit===0)||seated.has(requested)) ? requested : undefined;
    if (next!==consumed) consumed=undefined;
    if (!action && next && next!==consumed) {
      action=next;
      consumed=next;
      elapsed=0;
    }
    if(action) elapsed+=dt;
    const duration=timed[action] ?? Infinity;
    const active=next===action && Boolean(action) && elapsed<duration;
    amount=clamp(amount+(active?dt:-dt)/.45,0,1);
    const k=smooth(amount);
    if (!active && amount===0) action=undefined;
    const time=Math.min(elapsed,duration);
    const proud=active&&action==='proudJoy';
    const proudWeight=action==='proudJoy'?smooth(clamp((time-.5)/.5,0,1))*(1-smooth(clamp((time-2.5)/.5,0,1))):undefined;
    if(swing) showFx(swing.sym?.kind,swing.sym?.age||0,swing.sym&&(swing.sym.kind==='flower'||swing.sym.kind==='snow')?3:swing.sym?.kind==='laugh'?2:false); else showFx(chat?.laugh?'laugh':proud&&time>=1&&time<2.9?'star':null,chat?.laugh?chat.age:time-1,false);
    ginger.visible=action==='gingerbread'&&k>.05;
    teaCup.visible=action==='tea'&&k>.05;
    if(ginger.visible){ const cycle=elapsed%5.2; ginger.scale.setScalar(THREE.MathUtils.smoothstep(cycle,0,.4)-THREE.MathUtils.smoothstep(cycle,2.1,3.05)); }
    const conversing=action==='chat';
    const coverGesture=st.cover&&!conversing;
    const faceName=coverGesture ? 'laugh' : active ? ({clap:'laugh',clapWatch:'smile',handshake:'smile',proudJoy:time>.5&&time<2.95?'proudSmile':'normal',proud:'smile',crouch:'laugh',pat:'laugh',
      pray:'calm',chat:'smile',dance:'smile',nyGive:'smile',nyGet:(nyA()>5.83?'laugh':'smile')})[action] : undefined;
    const feeding=out.dogGesture?.food && requested==='pat' && !st.walk;
    const watching=st.dogPlay && !st.walk;
    dogTime=watching?dogTime+dt:0;
    const beat=(dogTime+(avery?0:.23))%5.7;
    const smile=watching && !feeding && ((beat>.58 && beat<1.34) || (beat>4.64 && beat<5.25));
    expressions.tick(dt,st.wave,watching?(smile?'smile':'normal'):st.face,faceName);
    for(const ankle of ankles)ankle.rotation.z=0;
    base(dt,{...st,proudWeight});
    if(watching){body.position.y=0;body.rotation.z=0;}
    body.position.x=0;
    body.rotation.x=body.rotation.y=head.rotation.x=0;
    legs.forEach((leg,i)=>{
      leg.position.copy(legRest[i]);
      leg.rotation.y=leg.rotation.z=0;
    });
    /* 12-18 17:15 家長：坐上長椅像被椅子吸上去 → 爬上高椅子：背對椅子、手往後撐在椅面、踮腳、撐一下跳上去、往後挪、腿再抬、手回到腿上（st.mountHands 由路線給兩個撐手的位置）
       mount 0～1（上椅子 1.6 秒）：0～.22 往後退到小腿碰椅子、.06～.38 踮腳、.05～.95 手撐椅面、.3～.65 撐起跳上去往後挪、.35～.85 腿往前抬、膝蓋彎 */
    const climb=!!(st.climb&&st.sit);   // Avery 椅面在她肩膀高度，手往後撐會像骨折 → 只有市長手撐（st.mountHands），Avery 踮腳跳上去
    mount=Number.isFinite(st.seatMount)?clamp(st.seatMount,0,1):clamp(mount+(st.sit?dt/(climb?1.8:.9):-dt/(st.hopSeat?1.5:.9)),0,1);
    sit=mount;
    const W4=(a,b,c,d,x)=>smooth(clamp((x-a)/(b-a),0,1))-smooth(clamp((x-c)/(d-c),0,1));
    out.mountK=mount;
    out.sitK=st.hopSeat?smooth(clamp((mount-.42)/.36,0,1)):climb?smooth(clamp((mount-.42)/.28,0,1)):smooth(mount);
    const fold=out.foldK=st.hopSeat?smooth(clamp((mount-.42)/.20,0,1)):out.sitK;   // 12-23 跳上椅子：腿在半空中先收好，才往椅子上移（vip_seat.js 的 hopSeat）
   // 腿等撐到椅面高度才往前抬（vip_seat.js 的順序）
    tipK=climb&&!st.hopSeat?W4(.04,.14,.2,.27,mount):0;
    mountW=climb?W4(.03,.2,.85,.97,mount):0;
    if(out.sitK>0){
      for(const leg of legs) leg.rotation.x=THREE.MathUtils.lerp(leg.rotation.x,st.deepSeat?(avery?-1.75:-1.80):-1.48,fold);
      body.position.y+=.115*fold;
      for(const arm of arms) arm.rotation.x-=.35*fold;
    }

    let direction=0;
    const looking=Boolean(st.look && ['chat','handshake','crouch','waitdoor','pat'].includes(action));
    if(looking){
      const origin=out.obj.getWorldPosition(point(0,0,0));
      const rotation=out.obj.getWorldQuaternion(new THREE.Quaternion()).invert();
      const relative=point(st.look.x-origin.x,0,st.look.z-origin.z).applyQuaternion(rotation);
      direction=clamp(Math.atan2(relative.x,relative.z),-.9,.9);
    }
    aim=THREE.MathUtils.damp(aim,direction,7,dt);
    body.rotation.y=aim*.24*k;
    head.rotation.y+=aim*.70*k;
    let left,right;
    cover=clamp(cover+(coverGesture?dt:-dt)/.45,0,1);
    talking=clamp(talking+(st.talk?dt:-dt)/.45,0,1);
    let handWeight=k;
    const chest=avery?.45:.46;
    for(const knee of knees) knee.rotation.x=0;
    if(out.sitK>0){ for(const knee of knees) knee.rotation.x=(st.deepSeat?.16:1.45)*fold; if(st.deepSeat) for(const q of ankles) q.rotation.x=.38*fold;   /* 12-23 鞦韆的椅面很深，腿短：腿往前伸直、腳露在椅墊前面，小腿不會插進椅墊 */ }   // 12-18 家長：坐著時膝蓋彎下來、小腿垂下（原本腿直直伸在椅面上）
    /* 12-22 跳上高椅子前先蹲一下、手往後擺（vip_seat.js 的 hopSeat） */
    if(st.hopSeat&&mount>0&&mount<.62){ const c=(st.sit?W4(.06,.24,.28,.37,mount):0), j=W4(.30,.40,.48,.62,mount), a=.62*c; legs.forEach(l=>l.rotation.x-=a); knees.forEach(q=>q.rotation.x+=2*a); ankles.forEach(q=>q.rotation.x=-a-.22*c); body.position.y-=.203*(1-Math.cos(a)); body.rotation.x+=.22*c; arms.forEach(q=>q.rotation.x+=.75*c-1.0*j); }
    if(dress) dress.morphTargetInfluences[0]=action==='crouch'||action==='pat'?k:0;
    nyHolds=[]; if(avery&&action!=='nyGet') out.nyYaw=0;
    if(action!=='nyGive'){ out.nyTime=null; if(nyGift) nyGift.visible=false; }
    switch(action){
      case 'clap': case 'clapWatch': {
        const spread=.036+.065*(.5+.5*Math.cos(time*Math.PI*4));
        left=point(spread,chest,.207); right=point(-spread,chest,.207);
        break;
      }
      case 'handshake': {
        // 家長 11-28：不要用伸長的前臂（看起來多一截手）；整隻右手往前抬、上下搖兩下。
        const shake=Math.sin(time*Math.PI*4/1.5);
        arms[1].rotation.x-=k*(1.05+.14*shake);
        arms[1].rotation.z+=k*.16;
        break;
      }
      case 'proudJoy': {
        const w=proudWeight??0;
        body.rotation.z*=1-w;
        head.rotation.z*=1-w;
        head.rotation.x=THREE.MathUtils.lerp(head.rotation.x,-Math.PI*8/180,w);
        break;
      }
      case 'proud':
        left=point(.163,.348,.048); right=point(-.163,.348,.048);
        head.rotation.x=-.14*k;
        break;
      case 'icecream':
        right=point(avery?-.160:-.178,.345+.063*(.5+.5*Math.sin(time*1.5)),.143);
        break;
      case 'crouch':
        body.position.y-=.068*k;
        for(const leg of legs) leg.rotation.x-=.77*k;
        for(const knee of knees) knee.rotation.x=1.55*k;
        head.rotation.x=.18*k;
        left=point(.122,.294,.155); right=point(-.122,.294,.155);
        break;
      case 'pat': {   // 12-10 家長：蹲下來摸摸小狗的頭（左手放膝蓋，右手往前下方輕輕拍）
        body.position.y-=.068*k;
        for(const leg of legs) leg.rotation.x-=.77*k;
        for(const knee of knees) knee.rotation.x=1.55*k;
        head.rotation.x=.26*k;
        left=point(.122,.294,.155); right=point(-.07,.25+.03*(.5+.5*Math.sin(time*6)),.27);
        break;
      }
      case 'tea': {
        const sip=THREE.MathUtils.smoothstep(time%5.4,1.0,1.8)-THREE.MathUtils.smoothstep(time%5.4,2.9,3.7);
        right=point(-.13+.07*sip,.30+.23*sip,.12+.062*sip);
        head.rotation.x=.32*k*sip;
        teaCup.rotation.x=.19*sip;
        break;
      }
      case 'gingerbread': {
        const phase=elapsed%5.2;
        const bite=THREE.MathUtils.smoothstep(phase,1.05,1.95)-THREE.MathUtils.smoothstep(phase,3.1,4.0);
        right=point(-.13+.07*bite,.30+.225*bite,.12+.065*bite);
        head.rotation.x=.33*k*bite;
        break;
      }
      case 'nyGive': case 'nyGet': {   // 12-17 春節：照新春場景「Avery 拜年領紅包」搬過來
        const mate=avery?VIPS.mayor:VIPS.avery;
        if(!avery) out.nyTime=time;
        if(mate) nyPose(avery?nyA():time,k,mate);
        break;
      }
      case 'pray': {
        left=point(.035,chest+.044,.175); right=point(-.035,chest+.044,.175);
        head.rotation.x=.27*k*(.5-.5*Math.cos(time*Math.PI*1.5));
        break;
      }
      case 'waitdoor': {
        const pause=.5-.5*Math.cos(time*.68);
        head.rotation.y+=k*(.42*Math.sin(time*1.6)*(1-pause)+aim*.25*pause);
        break;
      }
      case 'chat':
        if(chat && st.chatOpening && !st.sit){
          const turn=st.chatOpening*k*Math.PI/180;
          body.rotation.y+=30*turn;
          head.rotation.y-=5*turn;
        }
        if(chat){
          const pulse=chat.laugh?Math.sin(16*chat.age)*Math.sin(Math.PI*chat.age/1.42):0;
          const lean=k*(.034+.062*talking+.039*pulse);
          body.rotation.x=lean;
          body.position.z-=hips.y*Math.sin(lean);
          for(const leg of legs)leg.rotation.x-=lean;
          if(!st.sit)arms[0].rotation.x-=.44*talking*k;
        }
        body.rotation.z+=.026*k*Math.sin(time*2+(avery?Math.PI:0));
        head.rotation.z-=aim*.15*k*(1-talking);
        head.rotation.x=k*(.045+.028*talking)*Math.sin(time*2.6);
        if(chat&&!chat.say)head.rotation.x+=.085*k*Math.pow(Math.max(0,Math.sin(time*3.1+(avery?0:2))),6);
        break;
      case 'dance': {
        const phase=time*2.55+(avery?.34:0);
        const sway=k*.23*Math.sin(phase);
        // Lean around the hips while preserving the world pose of both legs.
        const baseLean=body.rotation.z;
        body.position.add(hips.clone().sub(hips.clone().applyAxisAngle(zAxis,sway))
          .applyAxisAngle(zAxis,baseLean));
        body.rotation.z+=sway;
        undoSway.setFromAxisAngle(zAxis,-sway);
        for(const leg of legs){
          leg.position.sub(hips).applyQuaternion(undoSway).add(hips);
          leg.quaternion.premultiply(undoSway);
        }
        head.rotation.z-=sway*.34;
        const swing=Math.cos(phase);
        arms[0].rotation.z+=k*(.25+.17*swing);
        arms[1].rotation.z-=k*(.25-.17*swing);
        arms[0].rotation.x-=k*(.16+.20*swing);
        arms[1].rotation.x-=k*(.16-.20*swing);
        break;
      }
    }
    const nearFace=smooth(cover);
    if (nearFace>0) {
      // Lower the chin toward the hand. Use the near cheek so the hand
      // does not have to cross the face or reach past the nose.
      head.rotation.x+=nearFace*.17;
      head.rotation.z-=nearFace*.07;
      const cheek=face.localToWorld(point(-radius*.60,-radius*.69,radius*.78));
      right=body.worldToLocal(cheek);
      handWeight=nearFace;
    }
    if(souvenirLeft>0){
      souvenirLeft-=dt;
      if(souvenirLeft<=0)hideSouvenir();
    }
    if((souvenirLeft>0&&souvenir!==antlers)||st.balloonReach>0){
      const reach=st.balloonReach||0;
      right=point(avery?-.147:-.157,.24+.045*reach,.105+.085*reach);
      handWeight=1;
    }
    const game=out.dogGesture;
    if(game && requested==='pat' && !st.walk){
      const {age,food,reach}=game;
      const ramp=(a,b)=>smooth(clamp((age-a)/(b-a),0,1));
      const lift=ramp(.12,.58)-ramp(.6,.96);
      const extend=food ? ramp(.18,.94)-ramp(1.25,1.88) : ramp(.58,.91)-ramp(.99,1.43);
      handWeight=Math.max(reach,ramp(0,.27)*(1-ramp(food?1.45:1.05,food?1.94:1.48)));
      if(handWeight>0){
        const target=point(-.13+.09*(extend+reach),.31+(food?.21*extend:.30*lift+.12*extend)-.02*reach,
          .085+(food?.14:.145)*(extend+reach)-(food?0:.16*lift));
        right=(right||target).lerp(target,handWeight);
        handWeight=Math.max(k,handWeight);
      } else handWeight=k;
    }
    // Pivot at the hips. The leg joints stay in place as the torso leans.
    const petting=(action==="pat" || requested==="pat") && (st.dogPlay || !!game);
    body.position.z=0;
    if(petting){
      const lean=k*(.105+(feeding?.085*Math.sin(Math.PI*clamp(game.age/2.8,0,1)):0));
      body.rotation.x=lean;
      body.position.z=-hips.y*Math.sin(lean);
      body.position.y+=hips.y*(1-Math.cos(lean));
      for(const leg of legs)leg.rotation.x-=lean;
      head.rotation.x-=lean;
    }
    for(const ankle of ankles)ankle.rotation.x=petting?-.78*k:.6*tipK;   // 踮腳
    if(petting)body.position.y+=.068*k-.12*(1-Math.cos(.77*k))-.083*(1-Math.cos(.78*k));
    // Track the actual face from arrival through the last trick, even after pat ends.
    let lookX=0,lookY=0;
    if(watching && out.yardDogHead){
      out.yardDogHead.localToWorld(dogLook.set(0,.195,.208));
      body.worldToLocal(dogLook).sub(head.position);
      lookX=clamp(-Math.atan2(dogLook.y,Math.hypot(dogLook.x,dogLook.z))-.02,-.52,.56)-head.rotation.x;
      lookY=clamp(Math.atan2(dogLook.x,dogLook.z),-.76,.76)-head.rotation.y;
    }
    gazePitch=THREE.MathUtils.damp(gazePitch,lookX,14,dt);
    gazeYaw=THREE.MathUtils.damp(gazeYaw,lookY,12,dt);
    head.rotation.x+=gazePitch;
    head.rotation.y+=gazeYaw;
    if(watching)head.localToWorld(out.dogEyePoint.set(0,-.006,.22));
    else out.yardDogHead=null;
        if(action==="pat" && st.patDog && out.yardDogHead){
          const stroke=Math.sin((st.patAge-1.3)*5);
          const crown=out.yardDogHead.localToWorld(point(.055,.276+.015*stroke,.086+.025*stroke));
          right=body.worldToLocal(crown);
        }
    poseHand(rigs[0],left,k,petting);
    poseHand(rigs[1],right,handWeight,petting||action==="gingerbread"||action==="tea"||nearFace>0);
    for(const [side,target,w] of nyHolds) poseHand(rigs[side>0?0:1],body.worldToLocal(target.clone()),w,true);
    if(mountW>.001&&st.mountHands){ out.obj.updateMatrixWorld(true);   // 手往後撐在椅面上（哪隻手撐哪一邊，照人的左右）
      const [a,b]=st.mountHands, la=body.worldToLocal(a.clone()), lb=body.worldToLocal(b.clone());
      const [L,R]=la.x>lb.x?[la,lb]:[lb,la];
      poseHand(rigs[0],L,mountW,true); poseHand(rigs[1],R,mountW,true); }
    handAnchor.quaternion.copy(rigs[1].arm.quaternion).multiply(rigs[1].palm.quaternion).invert();
    if(souvenirLeft>0&&souvenir!==antlers)souvenir.rotation.z=.12+Math.sin(st.ph||0)*.06;

    cone.visible=requested==='icecream' && action==='icecream' && active;
  };
  // One continuous clock per actor. Add the same full breathing motion after
  // the final pose, including when the other actor rebuilds both skeletons.
  let motionTime=avery?3.91:0, idleFade=0;
  let motionApplied=false;
  out.applyBodyMotion=()=>{ relaxedMotion(motionTime,1,true,true); motionApplied=true; };
  function relaxedMotion(t,weight,hold=false,noTilt=false){
    const phase=t*2.12+.14*Math.sin(.87*t);
    const lift=.009*Math.sin(phase)*weight;
    body.position.y+=lift;
    head.rotation.x+=.031*Math.sin(phase-.46)*weight;
    if(!noTilt)head.rotation.z+=.023*Math.sin(t*.91)*weight;
    for(let i=0;i<2;i++){
      const sign=i?-1:1;
      const swing=phase-.38+sign*.16;
      if(!hold){arms[i].rotation.z+=sign*(.046+.081*Math.sin(swing))*weight;
      arms[i].rotation.x+=.042*Math.cos(swing)*weight;}
      legs[i].position.y-=lift; // keep the soles planted
    }
  }
  out.previewIdle=(t,w,updated=false)=>{
    const breath=Math.sin(t*1.72), shift=Math.sin(t*.47)*.006*w;
    body.position.x=shift;
    body.rotation.z*=1-w;
    head.rotation.x+=.012*breath*w;
    for(let i=0;i<2;i++){
      const s=i?-1:1, angle=Math.asin((s*.010*w-shift)/.203);
      legs[i].rotation.z=angle;
      ankles[i].rotation.z=-angle;
      legs[i].position.y=legRest[i].y+.203*(Math.cos(angle)-1);
      arms[i].rotation.z+=s*.014*breath*w;
    }
    body.position.y*=1-w;
    if(updated) relaxedMotion(t,w);
  };
  installV6(out,{avery,body,head,legs,knees,ankles,rigs,dress,poseHand:poseHandV6});
  installPair(out,{avery,body,head,legs,knees,ankles,rigs,dress,poseHand:poseHandV6});   // 12-17：花園小劇場的動作，包在最外面   // 12-17 V6：包在 out.anim 外面，先跑上面的基本動畫再用 V6 姿勢覆蓋
  installXmasActs(out,{avery,body,head,legs,knees,ankles,rigs,dress,poseHand:poseHandV6});   // 12-22 聖誕節雙人動作（vip_xmas_acts.js），包在最外面
  // A stride is measured in actor-local units. IK keeps the support foot
  // planted while the other heel folds back and swings through.
  function jog(phase,blend,stride){
    const mix=(a,b)=>a+(b-a)*blend;
    const lean=.21*blend, bounce=Math.cos(2*phase);
    const hipY=.185-.016*bounce;
    body.rotation.x=lean;
    body.rotation.z=mix(body.rotation.z,.028*Math.sin(phase));
    body.position.y=mix(body.position.y,hipY-.203)+hips.y*(1-Math.cos(lean));
    body.position.z=-hips.y*Math.sin(lean);
    head.rotation.x-=lean*.82;
    head.rotation.y*=1-blend;
    for(let i=0;i<2;i++){
      const side=i?-1:1;
      const u=((phase/(2*Math.PI)+i*.5+.18)%1+1)%1;
      const v=Math.max(0,(u-.36)/.64);
      const air=Math.sin(Math.PI*v);
      const z=stride*(u<.36?.18-u:.18*(2*smooth(v)-1)-.64*v*(1-v)*(1-2*v));
      const y=hipY-air*air*(.062+.018*Math.sin(2*Math.PI*v));
      const knee=Math.acos(clamp((y*y+z*z-.12**2-.083**2)/(2*.12*.083),-1,1));
      const thigh=-Math.atan2(z,y)-Math.atan2(.083*Math.sin(knee),.12+.083*Math.cos(knee));
      legs[i].rotation.x=mix(legs[i].rotation.x,thigh)-lean;
      knees[i].rotation.x=knee*blend;
      ankles[i].rotation.x=(.65*air*air*(1-v)-thigh-knee)*blend;
      arms[i].rotation.x=mix(arms[i].rotation.x,.31-side*.47*Math.sin(phase-.18));
      arms[i].rotation.z=mix(arms[i].rotation.z,side*(.47+.045*bounce));
    }
  }
  out.jogPose=jog;
  out.reaction=showFx;
  // 同一套反應可獨立預覽，也可在任意動作指定秒數，保留正在拿道具的手。
  const shrugOffsets=new Map(), shrugScale=new Set(), IDEA_GAP=avery?.070:.077; let tipped=0;
  /* 從手現在的位置接到目標，不會先彈回垂手的位置 */
  const easeHand=(rig,target,w,pole)=>{ if(!rig.forearm.visible) return poseHandV6(rig,target,w,true,pole);
    const cur=rig.palm.position.clone().applyQuaternion(rig.arm.quaternion).add(rig.arm.position); poseHandV6(rig,cur.lerp(target,w),1,true,pole); };
  out.easeHand=easeHand;
  out.playReaction=(kind,age,free=[0,1])=>{
    if(kind==='startle'){   // 12-22 小嚇一跳（約 1.2 秒）：表情、縮肩、頭往後一點點；手和腳不動，拿著東西也能用
      if(age<0||age>1.2)return;
      const w=smooth(clamp(age/.15,0,1))*smooth(clamp((1.2-age)/.32,0,1));
      showFx('startle',age-.06); out.startleFace?.(w);
      head.rotation.x-=w*(.075+.05*Math.sin(Math.PI*Math.min(1,age/.32)));
      rigs.forEach((r,i)=>{ if(shrugOffsets.has(i))return; const lift=w*(.010+.010*Math.sin(Math.PI*Math.min(1,age/.36))); r.arm.position.y+=lift; shrugOffsets.set(i,lift); });
      return;
    }
    if(kind==='joystar'){   /* 12-24 04:22 家長：超開心改成「拍手加星星」。星星不變（頭上一道弧）；兩手在胸前拍 6 下，第 2、4 下剛好是星星輪流跳起來的時候。拿著東西（少一隻手）時只有星星 */
      if(age<0||age>2.6)return; showFx('joystar',age);
      if(free.length<2)return;
      const w=smooth(clamp(age/.26,0,1))*smooth(clamp((2.6-age)/.36,0,1)), gap=.036+.075*(.5-.5*Math.cos(age*2*Math.PI/.36));
      rigs.forEach((r,i)=>easeHand(r,point((i?-1:1)*gap,avery?.45:.46,.207),w,point((i?-1:1)*.9,-1,-.1)));
      return;
    }
    if(kind==='ask'){   // 12-23 07:56 咦？：問號忽然蹦出來，頭同時歪一下；手和腳不動
      if(age<0||age>1.5)return; showFx('ask',age);
      const w=smooth(clamp(age/.14,0,1))*smooth(clamp((1.5-age)/.30,0,1)); head.rotation.z+=(avery?-1:1)*.13*w; head.rotation.x-=.05*w; return;
    }
    /* 12-22 家長改：靈光乍現＝拳頭往下敲在攤平的手心上；驚嘆＝雙手往兩旁打開「哇！」，輕輕踮腳 */
    const idea=kind==='idea', end=idea?2.05:1.30;
    if(age<0||age>end)return;
    const E=(a,b)=>smooth(clamp((age-a)/(b-a),0,1)), w=E(0,.21)*(1-E(end-.34,end));
    if(idea){
      const HIT=.46, raise=E(.14,.34), down=clamp((age-.34)/(HIT-.34),0,1)**2, tap=Math.sin(Math.PI*clamp((age-HIT)/.20,0,1));
      if(age>=HIT-.03)showFx('idea',age-HIT+.03);
      head.rotation.x+=w*(-.13*E(0,.22)+.19*down+.05*tap-.10*E(HIT+.1,HIT+.4));
      const both=free.length>1, low=avery?.392:.386, gap=IDEA_GAP, z=avery?.150:.158;
      for(const i of free){
        const side=i?-1:1, fist=i===(both?0:free[0]);
        if(!fist){ rigs[i].palm.scale.set(1+.10*w,1-.42*w,1+.12*w); shrugScale.add(i); }   // 手心朝上攤平
        const target=fist?point(both?0:side*.058,low+gap+.056*(raise-down)-(both?0:.008)*tap,z):point(0,low-.006*tap,z);
        easeHand(rigs[i],target,w,point(.9*side,-1,-.1));
      }
      return;
    }
    showFx(kind,age);
    const open=E(.10,.36)+.10*Math.sin(Math.PI*clamp((age-.30)/.30,0,1));
    head.rotation.x-=w*.10*E(.05,.3);
    for(const i of free){
      const side=i?-1:1, S=rigs[i].arm.position, from=point(side*.075,.430,.160), to=point(side*(Math.abs(S.x)+.172),S.y+.050,.085);
      easeHand(rigs[i],from.lerp(to,open),w,point(side*.25,-1,-.15));
    }
    if(free.length>1&&Math.abs(body.position.y)<.03&&legs.every(l=>Math.abs(l.rotation.x)<.05)){   // 站著時輕輕踮一下腳
      const toe=.020*E(.16,.40)*(1-E(.82,1.10)); body.position.y+=toe;
      ankles.forEach(a=>{ a.rotation.x+=toe*11; }); tipped+=toe*11;
    }
  };
  let demo=null,demoTime=0;
  const animatePose=out.anim;
  out.anim=(dt,st)=>{
    for(const [i,lift] of shrugOffsets)rigs[i].arm.position.y-=lift;
    shrugOffsets.clear();
    for(const i of shrugScale)rigs[i].palm.scale.set(1,1,1); shrugScale.clear();
    if(tipped){ ankles.forEach(a=>{ a.rotation.x-=tipped; }); tipped=0; }
    motionTime+=dt;
    motionApplied=false;
    const kind=!st.walk&&['idea','exclaim','startle','joystar'].includes(st.act)?st.act:null;
    if(kind!==demo){demo=kind;demoTime=0;}
    if(kind){
      demoTime+=dt;
      const age=demoTime-.44-(avery?.19:0);
      animatePose(dt,{...st,act:undefined,face:kind==='startle'?'normal':kind==='joystar'?(age>0&&age<2.4?'laugh':'smile'):age>0&&(kind==='idea'?age>.44&&age<1.85:age<1.12)?'singOpen':'normal'});
      out.playReaction(kind,age);
    }else animatePose(dt,st);
    // vip_pair.js swayEach (mode 7), mayor only while the last runner approaches.
    if(st.relayWait>0&&!avery&&!st.walk){
      const t=st.relayWait,k=sstep(t,0,.28)*sstep(st.waitRemaining,0,.15);
      const wave=4*Math.PI*t/3.6,a=.106*Math.sin(wave)*k;
      body.rotation.z=a;
      body.position.set(.315*Math.sin(a),.315*(1-Math.cos(a)),0);
      legs.forEach((leg,i)=>{leg.position.copy(legRest[i]).sub(body.position).applyAxisAngle(zAxis,-a);leg.rotation.z=-a});
      head.rotation.z=.038*k*Math.sin(wave-.43)-.52*a;
    }
    if(st.walk&&st.jog>0)jog(st.ph,Math.min(1,st.jog),st.strideLength||.44);
    if(st.walk&&st.stopBlend>0){
      const w=1-st.stopBlend;
      body.position.y*=w;body.rotation.z*=w;
      for(const limb of [...legs,...arms])limb.rotation.x*=w;
    }
    const idle=(!st.act||st.act==='stand'||st.act==='look')&&!st.walk&&!st.wave&&!st.cheer&&
      !st.sit&&!st.climb&&!st.cover&&!st.dogPlay&&!out.dogGesture&&!sit&&!mount&&!tipK&&!cover&&!amount;
    idleFade=idle?Math.min(1,idleFade+dt/.4):0;
    if(idle){
      const w=smooth(idleFade);
      out.previewIdle(motionTime,w,true);
      if(w<1)relaxedMotion(motionTime,1-w,true,true);
    }else if(!motionApplied)out.applyBodyMotion();
    const swing=st.xmasSwing!=null&&st.sit&&!st.walk?swingPose(st.xmasSwing,avery,st.swingKind):null;
    if(swing){
      head.rotation.x+=swing.tilt;
      if(swing.plain){ body.rotation.x+=swing.lean; legs.forEach((l,i)=>{ l.rotation.x-=swing.lean+.42*swing.kick[i]; knees[i].rotation.x+=.30*swing.kick[i]; }); }
      if(swing.reach>.001){
        const near=swing.plain&&st.swingSide>0?0:1, shoulder=rigs[near].arm.position;
        poseHand(rigs[near],point(shoulder.x-(near?.035:-.035),shoulder.y+.025-(swing.plain?.055:0),shoulder.z+.19),swing.reach,true);
      }
    }
    if(avery&&(swing?.plain||out.obj.userData.swingFly))swingButterfly(out.obj,rigs[st.swingSide>0?0:1].palm,swing?.plain?st.xmasSwing:null,st.swingSide>0?1:-1);
    if(swing||out.obj.userData.xmasSwingSnow)swingSnow(out.obj,rigs[1].palm,swing,st.xmasSwing,avery,st.swingSide);
  };
  installDogPlay(out,{avery,body,head,legs,knees,ankles,rigs,dress,poseHand:poseHandV6});   // 12-23 和小狗一起玩（dog_play.js），包在最外面
  { const last=out.anim; out.anim=(dt,st)=>{ last(dt,st); rigs.forEach(bendArm); }; }   // 全部擺好以後再彎一次（有些動作最後會再微調手）
  installShare(out,{avery,body,head,legs,rigs,dress,poseHand:poseHandV6,bendArm});   // 12-24 歪頭、低頭：頭七成、身體三成（vip_share.js）
}

// Opt-in demonstration only. It never changes the city walker's speed.
export const JOG_DEMO_SECONDS=10;
export function jogDemo(t,avery){
  const integral=(start,duration)=>{
    const u=clamp((t-start)/duration,0,1);
    return duration*u*u*u*(1-.5*u)+Math.max(0,t-start-duration);
  };
  const run=sstep(t,1.8,.85)-sstep(t,6.65,1);
  const moving=1-sstep(t,7.35,.85);
  const fast=integral(1.8,.85)-integral(6.65,1);
  const travel=t-integral(7.35,.85);
  const distance=.19*travel+.31*fast;
  const scale=VSCALE*(avery?.8:1), strideLength=avery?.475:.43;
  const ph=2*Math.PI*(.19*(travel-fast)/.36+.5*fast/strideLength)/scale+(avery?1.36:0);
  return {distance,state:{walk:moving>0,ph,jog:run,strideLength,stopBlend:1-moving}};
}

