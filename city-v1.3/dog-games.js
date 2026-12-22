import * as THREE from 'three';

const ease=(t,a,b)=>THREE.MathUtils.smoothstep(t,a,b);
export const playingDog=w=>w?.vis?.gname==='dogPlay' && w.vis.phase==='stay' && w.vis.act==='pat';

// One session per visit. Keep props in yard coordinates, even with rotated plots.
export function dogGames(root,pet,st,Z,obs,stepTo,face){
  const hand=new THREE.Vector3(), mouth=new THREE.Vector3(), launch=new THREE.Vector3(), end=new THREE.Vector3();
  const relative=new THREE.Vector3();
  let actor,visit,prop,ball,t=0,phase='',elapsed=0;
  function item(food){
    const mesh=new THREE.Mesh(food?new THREE.BoxGeometry(.065,.034,.044):new THREE.SphereGeometry(.066,12,8),
      new THREE.MeshStandardMaterial({color:food?0xf7ad47:0xff5329}));
    if(!food){
      const g=mesh.geometry.toNonIndexed(),p=g.attributes.position;
      const palette=[0x1ba7ac,0xffedbd,0xff923f,0x1ba7ac,0xffedbd,0xff923f].map(c=>new THREE.Color(c));
      const colors=new Float32Array(p.count*3);
      for(let i=0;i<p.count;i+=3){
        const angle=Math.atan2(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2),p.getX(i)+p.getX(i+1)+p.getX(i+2));
        const col=palette[Math.floor((angle+Math.PI)*3/Math.PI)%6];
        for(let j=0;j<3;j++)col.toArray(colors,(i+j)*3);
      }
      g.setAttribute('color',new THREE.BufferAttribute(colors,3));mesh.geometry.dispose();mesh.geometry=g;
      mesh.material.color.set(0xffffff);mesh.material.vertexColors=true;mesh.rotation.z=.5;mesh.name='彩色撿球';
    }
    mesh.userData.moving=mesh.userData.noBake=mesh.userData.noRay=true;
    mesh.visible=false;
    root.add(mesh);
    return mesh;
  }
  let biscuit, mayorFeedsNext=true;
  function next(name){phase=name;t=0;}
  function stop(){
    if(actor) actor.P.dogGesture=null;
    if(prop) prop.visible=false;
    actor=null;phase='';
  }
  // Aim from the neck toward the visitor, compensating for the seated torso.
  function track(w,rig,T){
    if(!playingDog(w)||!rig?.head||!w.P.dogEyePoint)return;
    if(phase && !['offer','eat','throw','take'].includes(phase))return;
    if(st.mode==='zoom'||st.mode==='bowplay'||T.spin)return;
    const delta=rig.head.parent.worldToLocal(relative.copy(w.P.dogEyePoint)).sub(rig.head.position);
    if(delta.z<=0)return;
    const dip=phase==='offer'?ease(t,.45,1.07):phase==='eat'?1-ease(t,.23,1.25):phase==='take'?1:0;
    const pitch=Math.atan2(.19,Math.max(.25,Math.hypot(delta.x,delta.z)))-Math.atan2(delta.y,Math.hypot(delta.x,delta.z));
    T.hp=THREE.MathUtils.lerp(THREE.MathUtils.clamp(pitch-.25*T.sit,-.48,.55),T.hp,dip);
    T.hy=THREE.MathUtils.clamp(Math.atan2(delta.x,delta.z),-.52,.52)*(1-dip);
  }
  function update(dt,T,w,vp,rig){
    if(actor && (w!==actor || !playingDog(actor) || actor.vis!==visit || !vp || elapsed>6.8)){
      stop();
    }
    if(!actor){
      if(!rig?.head || !playingDog(w) || !w.P.dogPalm || visit===w.vis || w.vis.patDog || w.vis.greetOnly || w.vis.left<7 ||
         !vp || st.mode!=='play' || Math.hypot(st.x-vp[0],st.z-vp[1])>.43 || pet.userData.visit>0) return null;
      visit=w.vis; actor=w; elapsed=0;
      const feed=typeof DOG_PREVIEW!=='undefined' && DOG_PREVIEW ? w.vis.previewFood : w.vis.dogAction ? w.vis.dogAction==='feed' : w.P.avery || mayorFeedsNext;
      if(!w.P.avery) mayorFeedsNext=!mayorFeedsNext;
      prop=feed?(biscuit??=item(true)):(ball??=item(false));
      prop.visible=true;
      next(feed?'offer':'throw');
      end.set(1.74,.066,3.17);
    }
    t+=dt; elapsed+=dt;
    const [x,z]=vp;
    if(phase==="offer" && t<.65)stepTo(x+(actor.P.avery?.41:.42),z,.36,dt,.2);
    const pos=prop.position;
    root.worldToLocal(actor.P.dogPalm.getWorldPosition(hand));
    root.worldToLocal(rig.head.localToWorld(mouth.set(0,.073,.336)));
    const food=prop===biscuit;
    actor.P.dogGesture={food,age:elapsed,reach:phase==='take'?1-ease(t,.4,1):0};
    T.wag=.35; T.wagF=12;
    let gait=0,scale=1;
    switch(phase){
      case 'offer':
        face(x,z,dt); const dip=ease(t,.48,1.08);
        T.hp=.13+.47*dip; T.sit=.32*(1-dip); T.bow=.56*dip;
        pos.copy(hand).lerp(mouth,ease(t,1.08,1.25));
        scale=ease(t,0,.32);
        if(t>=1.25)next('eat');
        break;
      case 'eat':
        face(x,z,dt); const up=ease(t,.15,1.15);
        T.bow=.56*(1-up); T.sit=.46*up; T.hp=.60-.42*up+.10*Math.sin(t*15)*(1-up); T.ht=.09*Math.sin(t*6);
        pos.copy(mouth); scale=1-ease(t,.05,.98);
        if(t>1.55){stop();st.trick=.7;}
        break;
      case 'throw':
        face(x,z,dt); T.hp=-.25;
        pos.copy(hand); scale=ease(t,0,.3);
        if(t>=.9){launch.copy(hand);next('chase');}
        break;
      case 'chase': {
        const u=Math.min(1,t/.84);
        pos.copy(launch).lerp(end,u); prop.rotation.x=u*5.6;
        pos.y+=1.38*u*(1-u)+(t>.84&&t<1.14?.07*Math.sin((t-.84)*Math.PI/.3):0);
        const d=Math.hypot(end.x-st.x,end.z-st.z);
        face(end.x,end.z,dt);
        if(t>.28 && d>.21){gait=2;stepTo(end.x,end.z,.83,dt,.41);}
        if(t>1.16 && d<.27)next('pick');
        break;}
      case 'pick':
        T.bow=1;T.hp=.82;
        pos.copy(end).lerp(mouth,ease(t,.32,.63));
        if(t>.7)next('bring');
        break;
      case 'bring':
        pos.copy(mouth); T.hp=.18;
        face(x,z,dt);
        if(t>.25){gait=2;if(stepTo(x+.36,z,.72,dt,.18))next('take');}
        break;
      case 'take':
        face(x,z,dt); T.hp=.17;
        pos.copy(mouth).lerp(hand,ease(t,.24,.55));
        scale=1-ease(t,.7,1.05);
        if(t>1.12){stop();st.trick=.65;}
        break;
    }
    prop.scale.setScalar(scale);
    return gait;
  }
  update.track=track;
  return update;
}

export function chaseTail(st,T,dt){
  const age=4.4-st.idleT;
  T.hy=.98*ease(age,0,.42)*(1-ease(age,2.92,3.45));
  T.wag=.35; T.wagF=12;
  // Integrate a smooth two-turn chase independently of frame rate.
  const yaw=t=>4*Math.PI*ease(t,.42,3.12);
  st.yaw+=yaw(age)-yaw(age-dt);
  if(age>=3.12)T.sit=1;
  return age>.42 && age<3.12 ? 2 : 0;
}

// Project the paw outline onto the ground. All four legs use the same mesh profile.
let depthTable;
function footDepth(leg,a){
  if(!depthTable){
    const p=leg.geometry.attributes.position;
    depthTable=new Float32Array(361);
    for(let i=0;i<=360;i++){
      const angle=(i-180)*Math.PI/180,c=Math.cos(angle),s=Math.sin(angle);
      let d=0;
      for(let j=0;j<p.count;j++)d=Math.max(d,p.getZ(j)*s-p.getY(j)*c);
      depthTable[i]=d;
    }
  }
  const f=180+a*180/Math.PI,k=Math.floor(f);
  return THREE.MathUtils.lerp(depthTable[k],depthTable[k+1],f-k);
}
export function plantPaws(rig,P,G){
  const {FL,FR,BL,BR,model}=rig;
  if(!FL?.geometry||!FR||!BL||!BR)return;
  // 12-23 家長：趴下的姿勢怪怪的（原本後腳往後伸直、肚子懸空）→ 四隻腳都往前收、肚子貼地，後腳靠在身體兩側
  const front=-1.04*P.bow-1.36*P.lie-.12*P.sit,back=-1.23*P.sit-1.36*P.lie;
  const a=front+G.FL,b=front+G.FR,c=back+G.BL,d=back+G.BR;
  const f=Math.max(footDepth(FL,a),footDepth(FL,b)),r=Math.max(footDepth(FL,c),footDepth(FL,d));
  const pitch=Math.asin(THREE.MathUtils.clamp((r-f)/(FL.position.z-BL.position.z),-.54,.54));
  model.rotation.x=pitch;
  model.position.y=f-FL.position.y*Math.cos(pitch)+FL.position.z*Math.sin(pitch)-model.parent.position.y/model.parent.scale.y;
  model.position.z=-FL.position.y*Math.sin(pitch);
  FL.rotation.x=a-pitch;FR.rotation.x=b-pitch;BL.rotation.x=c-pitch;BR.rotation.x=d-pitch;
  BL.rotation.z=.30*P.lie;BR.rotation.z=-.30*P.lie;
  if(rig.head){   // 睡覺（頭低低的）時，頭往下往前靠近前腳；醒著趴的時候頭照樣抬著
    const h=rig.headBase??=rig.head.position.clone(),k=P.lie*THREE.MathUtils.clamp((P.hp||0)/.42,0,1);
    rig.head.position.set(h.x,h.y-.055*k,h.z+.045*k);
  }
  if(rig.tail)rig.tail.rotation.x=-.95*P.lie;
}
