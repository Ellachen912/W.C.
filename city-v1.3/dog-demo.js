/* 測試頁用的小狗：遊戲同一個模型、同一套腳掌落地（dog-games.js 的 plantPaws），只示範符號配什麼身體反應。遊戲本身不會載入這個檔。 */
import * as THREE from 'three';
import { afterKit } from './s1_kit.js';
import { plantPaws } from './dog-games.js';
import { dogReactions } from './dog_emotion.js?v=2';
export const DOG_DEMO_SEC=3.2, AT=.7;
export function demoDog(height=.40){
  const pet=new THREE.Group(); let rig=null, sym=null;
  afterKit('models/ipad-pets/toy-dog.glb?v=dogProfile2',({scene})=>{
    const model=scene.clone(true), box=new THREE.Box3().setFromObject(model,true), k=height/(box.max.y-box.min.y), mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});
    model.traverse(o=>{ if(o.isMesh) o.material=mat; });
    const scaler=new THREE.Group(); scaler.scale.setScalar(k); scaler.position.y=-box.min.y*k; scaler.add(model); pet.add(scaler);
    const n=s=>model.getObjectByName(s); rig={model,head:n('head'),tail:n('tail'),FL:n('legFL'),FR:n('legFR'),BL:n('legBL'),BR:n('legBR')};
    sym={clay:dogReactions(pet,rig.head,'clay'),book:dogReactions(pet,rig.head,'book')};
  });
  const S=THREE.MathUtils.smoothstep, bump=(t,a,d)=>t>a&&t<a+d?Math.sin((t-a)/d*Math.PI):0;
  return {pet,get ready(){return !!rig},pose(name,t,camera){ const [kind,style]=name.split('-');
    if(!rig) return; const u=t-AT, w=S(t,AT-.35,AT)*(1-S(t,2.5,3.1));
    const P={sit:1,lie:0,bow:0,hop:0,hp:-.22,hy:0,ht:0,wag:.16,f:7};
    if(kind==='woof'){ const b=bump(u,0,.26)+bump(u,.34,.26); P.sit=1-w; P.hp=-.12*w-.22*(1-w)-.26*b; P.hop=.028*b; P.wag=.16+.16*w; P.f=9; }
    if(kind==='heart'){ P.hp=-.22-.16*w; P.ht=.17*w*Math.sin(u*3.2); P.wag=.16+.18*w; P.f=9; }
    if(kind==='bone'){ P.hp=-.22-.2*w+.09*w*Math.sin(u*7); P.hy=.22*w; P.wag=.16+.14*w; P.f=9; }
    pet.position.y=P.hop; plantPaws(rig,P,{FL:0,FR:0,BL:0,BR:0});
    rig.head.rotation.set(P.hp-.42*P.sit*.4-rig.model.rotation.x,P.hy,P.ht); rig.tail.rotation.z=Math.sin(t*P.f)*P.wag;
    for(const s in sym) sym[s](s===style?kind:null,u,camera);
  }};
}
