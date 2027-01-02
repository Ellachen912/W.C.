/* 測試頁用的小狗：遊戲同一個模型、同一套腳掌落地（dog-games.js 的 plantPaws），只示範符號配什麼身體反應。遊戲本身不會載入這個檔。 */
import * as THREE from 'three';
import { afterKit } from './s1_kit.js';
import { plantPaws } from './dog-games.js?v=lie1223b';
import { dogReactions } from './dog_emotion.js?v=astro0102y';
import { dogXmasHat } from './dog_hat.js?v=2';
import { dogFace } from './dog_face.js?v=4';
export const DOG_DEMO_SEC=3.2, DOG_SLEEP_SEC=9, DOG_HAT_SEC=5.46, AT=.7, BESIDE={heart:['flower',3],bone:['yummy',false],woof:['laugh',false]};
export function demoDog(height=.40){
  const pet=new THREE.Group(); let rig=null, sym=null, face=null, hat=null;
  afterKit('models/ipad-pets/toy-dog.glb?v=dogProfile2',({scene})=>{
    const model=scene.clone(true), box=new THREE.Box3().setFromObject(model,true), k=height/(box.max.y-box.min.y), mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});
    model.traverse(o=>{ if(o.isMesh) o.material=mat; });
    const scaler=new THREE.Group(); scaler.scale.setScalar(k); scaler.position.y=-box.min.y*k; scaler.add(model); pet.add(scaler);
    const n=s=>model.getObjectByName(s); rig={model,head:n('head'),tail:n('tail'),body:n('body'),FL:n('legFL'),FR:n('legFR'),BL:n('legBL'),BR:n('legBR')};
    sym=dogReactions(pet,rig.head); face=dogFace(rig.head); hat=dogXmasHat(rig.head); hat.visible=false;
  });
  const S=THREE.MathUtils.smoothstep, bump=(t,a,d)=>t>a&&t<a+d?Math.sin((t-a)/d*Math.PI):0;
  return {pet,get ready(){return !!rig},pose(kind,t,camera){
    if(!rig) return; hat.visible=kind==='hat'; const u=t-AT, w=S(t,AT-.35,AT)*(1-S(t,2.5,3.1));
    const P={sit:1,lie:0,bow:0,hop:0,hp:-.22,nap:0,hy:0,ht:0,wag:.16,f:7}, F={open:0,tongue:0,squeeze:0,sleep:0,want:0}; pet.position.z=.12; pet.rotation.z=0;
    if(kind==='woof'){ const b=bump(u,0,.26)+bump(u,.34,.26); P.sit=1-w; P.hp=-.12*w-.22*(1-w)-.26*b; P.hop=.028*b; F.open=.85*Math.pow(b,.6); P.wag=.16+.16*w; P.f=9; }
    if(kind==='heart'){ P.hp=-.22-.16*w; P.ht=.17*w*Math.sin(u*3.2); P.wag=.16+.18*w; P.f=9; }
    if(kind==='bone'){ const g=bump(u,1.0,.5); F.want=w; F.open=w*.66*(1-g); F.tongue=w*.50*(1-g); P.hp=-.22-.10*w+.13*g; P.ht=.10*w; P.wag=.16+.16*w; P.f=10; pet.position.z=.12+.03*w; }   // 想吃：眼睛發亮盯著看、嘴巴微張露一點舌尖、中間吞一下口水（家長：不要舔一圈）
    if(kind==='zzz'){ const k=S(t,0,.9)*(1-S(t,8.2,9)); P.sit=1-k; P.lie=k; P.nap=k; P.hp=-.22+.32*k+.02*Math.sin(t*2.6)*k; P.ht=.06*k; P.wag=.16-.13*k; P.f=3; F.sleep=S(t,.5,1.1)*(1-S(t,8,8.5)); if(t>7.9) kind=null; }   // 趴著睡：姿勢照遊戲裡狗屋睡覺，加上閉眼
    if(kind==='hat'){ P.hy=.75*Math.sin(t*1.15); P.ht=.10*Math.sin(t*2.3); F.open=S(t,3,3.4)*(1-S(t,5,5.4)); F.tongue=F.open; P.wag=.3; }   // 聖誕小帽：左右轉頭給大家看
    if(kind==='lie'){ P.sit=1-w; P.lie=w; P.hp=-.22*(1-w); P.hy=.35*w*Math.sin(u*1.6); P.wag=.14; P.f=4; }
    if(kind==='open'){ F.open=w*(.88+.12*Math.sin(u*11)); F.tongue=w; P.hp=-.22-.06*w+.018*w*Math.sin(u*11); P.ht=.09*w*Math.sin(u*2.6); P.wag=.16+.18*w; P.f=9; }   // 開心張嘴：吐一點舌頭、輕輕喘
    if(kind==='effort'){ const pull=.5+.5*Math.sin(u*5), sh=w*Math.sin(u*44); F.squeeze=w; P.sit=1-.45*w; P.bow=.42*w; P.hp=-.22+.20*w-.08*w*pull; P.ht=.022*sh; P.hy=0; P.wag=.16-.12*w; pet.position.z=.12-w*(.015+.03*pull); pet.rotation.z=.008*sh; }   // 用力：閉緊眼、嘴巴閉緊、往後拉、微微發抖
    pet.position.y=P.hop; face(F); plantPaws(rig,P,{FL:0,FR:0,BL:0,BR:0});
    rig.head.rotation.set(P.hp-.42*P.sit*.4-rig.model.rotation.x,P.hy,P.ht); rig.tail.rotation.z=Math.sin(t*P.f)*P.wag+(rig.tailLie||0);
    sym(kind,kind==='zzz'?t-1.3:u,camera);
  }};
}
