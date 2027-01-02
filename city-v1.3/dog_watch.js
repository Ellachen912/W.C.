/* 12-24 12:28 家長：元旦升旗、大合照加入小狗。不設計互動，小狗自己坐在旁邊看，大家有表情的時候跟著有表情。
   ・和市長家同一隻的模型、表情（dog_face.js）、符號（dog_emotion.js）；有養小狗才會出現，演出時庭院那隻先藏起來，全城只有一隻。
   ・不改任何人的位置和動作。動作檔寫 {at:[x,z,yaw], turn:[[秒,面向]], look:[[秒,(H,t)=>點]], act:[[秒,'joy'|'startle'|'bow'|'bye'],…], woof:[秒,…]}，每一格叫 tick(t)。 */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { dogFace } from './dog_face.js?v=5';
import { dogReactions } from './dog_emotion.js?v=astro0103a';
import { plantPaws } from './dog-games.js?v=lie1223b';
const {sin,cos,PI,min,max,atan2,hypot}=Math, clamp=(x,a,b)=>max(a,min(b,x)), E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);
const HEIGHT=.40;   // 和庭院的小狗一樣大
let kit=null; const load=()=>kit??=new GLTFLoader().loadAsync('models/ipad-pets/toy-dog.glb?v=dogProfile2').then(g=>g.scene).catch(()=>{ kit=null; return null; });
export const hasDog=()=>!!(globalThis.__wcMayorDog||globalThis.__review);
export const preloadDog=()=>{ if(hasDog()) load(); };
/* 家長 12-24 13:15：演完小狗不要消失。牠會繼續坐在那裡搖尾巴，等鏡頭看不到牠了才回家（庭院那隻再出現），或等下一個動作開始換位置 */
let stay=null; const Fr=new THREE.Frustum(), Mx=new THREE.Matrix4(), Sp=new THREE.Sphere();
const goHome=()=>{ if(!stay) return; const s=stay; stay=null; s.home(); };
export function dogStay(dt,camera,hold){ if(!stay) return; const s=stay; if(!s.pet.parent){ goHome(); return; } s.age+=dt; s.idle(Math.min(.05,dt)); if(hold||s.age<1.5) return; s.pet.getWorldPosition(Sp.center); Sp.center.y+=.2; Sp.radius=.45; Mx.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse); if(!Fr.setFromProjectionMatrix(Mx).intersectsSphere(Sp)) goHome(); }
export function watchDog(H,cfg){
  goHome(); if(!hasDog()) return {tick(){},end(){}};
  const pet=new THREE.Group(); pet.name='一起看的小狗'; pet.visible=false; H.S.add(pet); let rig=null, look=null, sym=null, dead=false, last=null, ph=0, grow=0; const yard=[], cur={hy:0,hp:0,yaw:null};
  load().then(src=>{ if(!src||dead) return; const model=src.clone(true), box=new THREE.Box3().setFromObject(model,true), k=HEIGHT/(box.max.y-box.min.y), mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});
    model.traverse(o=>{ o.userData.noMerge=o.userData.keep=1; if(o.isMesh){ o.material=mat; o.castShadow=o.receiveShadow=true; o.raycast=()=>{}; } }); const s=new THREE.Group(); s.scale.setScalar(k); s.position.y=-box.min.y*k; s.add(model); pet.add(s); const n=q=>model.getObjectByName(q);
    rig={model,head:n('head'),tail:n('tail'),body:n('body'),FL:n('legFL'),FR:n('legFR'),BL:n('legBL'),BR:n('legBR')}; look=dogFace(rig.head); sym=dogReactions(pet,rig.head); });
  /* 庭院那一隻先藏起來 */
  const root=(()=>{ let o=H.S; while(o.parent) o=o.parent; return o; })(); const hideYard=on=>{ if(on) root.traverse(o=>{ if(o.name==='市長家的小狗'&&o.visible){ o.visible=false; yard.push(o); } }); else for(const o of yard.splice(0)) o.visible=true; }; let hid=false;
  return { pet, tick(t){ if(!rig) return; const dt=min(.05,max(0,t-(last??t))); last=t; pet.visible=t>-1.0; if(!hid&&pet.visible){ hid=true; hideYard(true); } if(!pet.visible) return;
      const [x,zz,yaw0]=cfg.at; let to=yaw0; for(const [a,y] of cfg.turn||[]) if(t>=a) to=y; cur.yaw=cur.yaw==null||!dt?to:cur.yaw+clamp((to-cur.yaw)*(1-Math.exp(-dt*4)),-dt*1.3,dt*1.3); const yaw=cur.yaw;   // turn：坐著慢慢把身體轉過去一點，頭才不用扭太多
      let hop=0, joy=0, back=0, open=0, wide=0, bow=0, wag=.20, wagF=6;
      for(const [a,kind] of cfg.act){ const u=t-a; if(u<0||u>3) continue;
        if(kind==='joy'){ joy=max(joy,W(0,.2,2.3,2.9,u)); for(const b of [.15,.60]){ const v=clamp((u-b)/.38,0,1); hop+=.055*4*v*(1-v); } }      // 張嘴笑、尾巴快搖、小跳兩下
        else if(kind==='startle'){ back=max(back,W(0,.12,.75,1.25,u)); wide=max(wide,W(0,.08,.95,1.3,u)); const v=clamp(u/.26,0,1); hop+=.045*4*v*(1-v); }   // 小跳一下、往後縮、眼睛張大，再坐好
        else if(kind==='bye'){ joy=max(joy,.75*W(0,.3,2.3,2.8,u)); }                                                                             // 開心搖尾巴
        else if(kind==='bow') bow=max(bow,W(0,.7,1.3,2.0,u)); }                                                                                  // 跟大家一起低頭鞠躬
      hop+=.06*sin(PI*clamp((t+.95)/.45,0,1)); wag+=.20*joy; wagF+=8*joy; open=joy;
      let f=null; for(const [a,g] of cfg.look) if(t>=a) f=g; let hy=0, hp=0; const p=f&&f(H,t); if(p){ const dx=p.x-x, dz=p.z-zz, c=cos(yaw), n=sin(yaw), lx=dx*c-dz*n, lz=dx*n+dz*c; hy=clamp(atan2(lx,max(.02,lz)),-(cfg.max||.62),cfg.max||.62); hp=clamp(-atan2(p.y-.30,max(.14,hypot(lx,lz))),-.60,.40); }
      const e=1-Math.exp(-dt*4.5); cur.hy+=(hy-cur.hy)*e; cur.hp+=(hp-cur.hp)*e;
      const sit=1-.25*back, P={sit,lie:0,bow:.55*bow,nap:0}; pet.position.set(x-sin(yaw)*.045*back,hop,zz-cos(yaw)*.045*back); pet.rotation.y=yaw; grow=min(1,grow+dt*2.6); pet.scale.setScalar(grow+1e-4);   // 模型晚一點才載好時，慢慢變大出現
      plantPaws(rig,P,{FL:0,FR:0,BL:0,BR:0}); const pt=-.42*P.sit+.3*P.bow; rig.head.rotation.order='YXZ'; rig.head.rotation.set(cur.hp*(1-bow)+.42*bow+pt*.4-rig.model.rotation.x-.10*back,cur.hy*(1-bow),.035*joy*sin(t*7));
      ph+=dt*(3+wagF*.9); if(rig.tail) rig.tail.rotation.z=sin(ph)*min(wag,.40); look({open:.85*open,tongue:.9*open,squeeze:0,sleep:0,want:wide});
      const w=cfg.woof.find(a=>t>=a&&t<a+1.5); sym(w!=null?'woof':null,w!=null?t-w:0); },
    end(){ if(!rig||!pet.visible){ dead=true; hideYard(false); pet.removeFromParent(); return; }
      H.lot.attach(pet); let T=0; const h0=rig.head.rotation.clone(); look({open:0,tongue:0,squeeze:0,sleep:0,want:0}); sym(null,0);
      stay={pet,age:0,idle(dt){ T+=dt; ph+=dt*8; if(rig.tail) rig.tail.rotation.z=sin(ph)*.20; rig.head.rotation.y=h0.y+.35*sin(T*.55)*min(1,T); },home(){ dead=true; hideYard(false); pet.removeFromParent(); }}; } }; }
