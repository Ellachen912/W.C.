/* 大隊接力 V1 — only the actual school S3 playground. No building or ground meshes.
 * School coordinates match buildings.js track(0,-1.95,1.1,.85,1.1).
 * Two teams x three runners; the VIPs run the final leg. */
import * as THREE from 'three';
import { spawnDoll } from './people.js?v=nykid1';
import { audioOut } from './ambient.js?v=sl1';
import { tugSweatMap } from './dog_acts_a.js?v=relay1230';
const PI=Math.PI, L=1.1, R=.975, START=.66, Z=-1.95, C=4*L+2*PI*R;
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), mix=THREE.MathUtils.lerp, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), mod=(n,d)=>(n%d+d)%d;
// Both teams follow the real stadium outline. Near the existing rear-corner trees,
// briefly use the inside of the red track; longitudinal staggering keeps heads apart.
function track(k,s){
  const d=mod(s+L-START,C), arc=PI*R; let x,z,yaw,r=k==='m'?.893:1.055;
  const narrow=a=>k==='m'?r:mix(r,.888,E(.35,.68,a)*(1-E(1.05,1.35,a)));
  if(d<2*L){ x=L-d;z=Z+r;yaw=-PI/2; }
  else if(d<2*L+arc){const a=(d-2*L)/R;r=narrow(PI-a);x=-L-r*Math.sin(a);z=Z+r*Math.cos(a);yaw=-PI/2-a;}
  else if(d<4*L+arc){x=-L+d-(2*L+arc);z=Z-r;yaw=PI/2;}
  else {const a=(d-4*L-arc)/R;r=narrow(a);x=L+r*Math.sin(a);z=Z-r*Math.cos(a);yaw=PI/2-a;}
  return {x,z,yaw};
}
// Monotone Hermite distance curve, with explicit zero speed at waits and stops.
function dist(keys,t){
  if(t<=keys[0][0])return keys[0][1];if(t>=keys.at(-1)[0])return keys.at(-1)[1];
  for(let i=1;i<keys.length;i++)if(t<=keys[i][0]){
    const [a,x,v]=keys[i-1], [b,y,w]=keys[i], h=b-a,u=(t-a)/h;
    return (2*u**3-3*u*u+1)*x+(u**3-2*u*u+u)*h*v+(-2*u**3+3*u*u)*y+(u**3-u*u)*h*w;
  }
}
const teams={
  m:{s:-.38, h1:2.83,h2:6.65, e1:19.1,e2:30.25,end:43.15,color:0x3989d9},
  a:{s:0,h1:3.20,h2:7.02,e1:19.1,e2:30.25,end:42.05,color:0xf1a447},
};
function schedule(k,n){
  const a=teams[k],{s,h1,h2,e1,e2,end}=a;
  if(n===0)return [[0,s-.80,0],[5,s,0],[8.4,s,0],[9,s+.10,.29],[e1,h1,.31],[e1+1.75,h1+.25,0]];
  if(n===1)return [[0,h1-.80,0],[5,h1-.10,0],[17,h1-.10,0],[18,h1+.01,.14],[e1,h1+.24,.26],[e1+1,h1+.51,.32],[e2,h2,.30],[e2+1.6,h2+.24,0]];
  return [[0,h2-.84,0],[.38,h2-.84,0],[.65,h2-.78,.45],[2.0,h2-.16,.45],[2.27,h2-.10,0],[28,h2-.10,0],[29,h2+.01,.14],[e2,h2+.24,.26],[31,h2+.47,.30],[34,h2+1.45,.30],[39,C-(k==='a'?.95:1.32),.32],[end,C,.33],[end+1.4,C+(k==='a'?.435:.135),0]];
}
const keys=Object.fromEntries(Object.keys(teams).map(k=>[k,[0,1,2].map(n=>schedule(k,n))]));
function pose(k,n,t){
 const a=teams[k], s=dist(keys[k][n],t); let q=track(k,s), u=s;
 // Finish on the existing straight; Avery keeps moving a little farther
 // longitudinally, then both face each other without stepping into the stands.
 if(n===2&&t>=44.6){
   const p=track(k,C+(k==='a'?.435:.135)), target={x:k==='a'?.225:.595,z:k==='a'?-1.01:-.88}, f=E(44.6,45.9,t);
   q={x:mix(p.x,target.x,f),z:mix(p.z,target.z,f),yaw:p.yaw};
   q.yaw=-PI/2-(k==='a'?PI:0)*E(45,46.6,t);
   if(t>=47.8&&t<52.4){const w=E(47.8,48.7,t)*(1-E(49.25,50.3,t));q.x+=(k==='a'?.046:-.044)*w;q.z+=(k==='a'?.02:-.02)*w;}
   if(t>=52.4){const b=E(52.4,53.4,t),j=E(53,55,t);q.yaw=mix(q.yaw,k==='a'?-3*PI/2:PI/2,b);q.x+=j*.32;u+=j*.32;}
 } else if(n<2&&t>=(n===0?a.e1+1.75:a.e2+1.6)){
   // Passed runners peel inward toward the grass, then watch the final leg.
   const f=E(n===0?a.e1+2:a.e2+1.8,n===0?a.e1+4:a.e2+3.8,t);
   const p=track(k,s);q.x=p.x-Math.sin(p.yaw+PI/2)*.20*f;q.z=p.z-Math.cos(p.yaw+PI/2)*.20*f;
 }
 return {...q,len:u};
}
function motion(k,n,t){const q=pose(k,n,t),p=pose(k,n,t-.005),r=pose(k,n,t+.005),vx=(r.x-p.x)/.01,vz=(r.z-p.z)/.01;return {...q,v:Math.hypot(vx,vz),vx,vz};}
const handPoint=(k,n,t)=>{
 const q=pose(k,n,t), f= n===2?-.055:.055, side=k==='m'?-.035:.035;
 return V(q.x+Math.sin(q.yaw)*f+Math.cos(q.yaw)*side,.205,q.z+Math.cos(q.yaw)*f-Math.sin(q.yaw)*side);
};
const exchange=(k,n,t)=>handPoint(k,n,t).lerp(handPoint(k,n+1,t),.5);
const initial=k=>{const q=pose(k,2,0);return [q.x,q.z,q.yaw];};
export const relayStart={m:initial('m'),a:initial('a')};
const side=(k,t)=>{const q=pose(k,2,t);return V(q.x+Math.cos(q.yaw)*.045,.23,q.z-Math.sin(q.yaw)*.045);};
const fist=(k,t)=>{const a=pose('m',2,t),b=pose('a',2,t);return V((a.x+b.x)/2,.27,(a.z+b.z)/2);};
function whistle(){
 const a=audioOut();if(!a||a.ctx.state!=='running'||globalThis.__wcMuted)return;
 const {ctx,master}=a, t=ctx.currentTime, o=ctx.createOscillator(),g=ctx.createGain();
 o.type='sine';o.frequency.setValueAtTime(2480,t);o.frequency.linearRampToValueAtTime(2730,t+.14);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.025);g.gain.setValueAtTime(.07,t+.20);g.gain.linearRampToValueAtTime(0,t+.29);o.connect(g);g.connect(master);o.start(t);o.stop(t+.31);
}
function grip(p,target,H,w=1){
 const rig=p.d.armRigs[1];p.obj.updateMatrixWorld(true);
 p.aimHand(1,rig.arm.parent.worldToLocal(H.S.localToWorld(target.clone())),w);p.obj.updateMatrixWorld(true);
}
function residentHand(p,H){return H.S.worldToLocal(p.d.armRigs[1].hand.getWorldPosition(V()));}
function clap(p,t){
 const a=.028+.022*(1+Math.cos(t*PI*5));for(let i=0;i<2;i++){const r=p.d.armRigs[i];p.aimHand(i,V((i? -1:1)*a,.245,.12),1);}
}
function build(S,H,K){
 const runners={},baton={},sweat={},crowd=[];
 for(const k of ['m','a']){
  const a=teams[k];runners[k]=[0,1].map((j)=>{const p=spawnDoll({kind:j===0?'小孩':'小女孩',acc:'無',hair:j===0?'短髮':'馬尾'});p.d.mats.mTop.color.setHex(a.color);p.obj.name='relay '+k+' runner '+(j+1);S.add(p.obj);return p;});
  const mat=new THREE.MeshStandardMaterial({color:a.color,roughness:.5}); const o=K.cyl(S,mat,0,0,0,.012,.18);o.name='relay baton '+k;baton[k]=o;
  sweat[k]=[0,1].map(()=>{const p=new THREE.Sprite(new THREE.SpriteMaterial({map:tugSweatMap(),transparent:true,depthWrite:false}));p.visible=false;S.add(p);return p;});
 }
 for(let i=0;i<3;i++){const p=spawnDoll({kind:['叔叔','小女孩','阿姨'][i],acc:'無'});p.obj.name='relay stand spectator '+i;S.add(p.obj);crowd.push(p);}
 return {runners,baton,sweat,crowd,last:-1,whistled:false};
}
// Each extra springs into view at their own mark, with a short landing bend.
function entrance(p,t,delay){
 const u=clamp((t-delay)/.68,0,1),air=4*u*(1-u);
 p.obj.visible=u>0;
 p.obj.scale.setScalar(Math.max(.001,E(0,.37,u)));
 p.obj.position.y+=.135*air;
 const bend=.31*(E(.81,1,u)-E(delay+.68,delay+.88,t));
 for(const leg of [p.d.legL,p.d.legR]){
  leg.rotation.x-=bend;
  leg.userData.knee.rotation.x=bend*1.8;
 }
}
function props(t,H,K,P){
 const dt=clamp(t-P.last,0,.06);P.last=t;if(t>=8.4&&!P.whistled){whistle();P.whistled=true;}
 const ground=H.lot?H.lot.getWorldPosition(V()).y+.106-H.S.position.y:-.01;
 for(const k of ['m','a']){
  const a=teams[k],Rr=P.runners[k];let carrier=t<a.e1?0:t<a.e2?1:2;
  for(let j=0;j<2;j++){
   const p=Rr[j],q=motion(k,j,t),running=q.v>.025;
   const delay=.12+j*.18+(k==='a'?.09:0);p.obj.position.set(q.x,0,q.z);p.obj.rotation.y=q.yaw;
   p.anim(dt,{walk:running&&t>delay+.68,ph:q.len*32,face:t<45?'normal':'smile'});
   entrance(p,t,delay);
   // The existing resident face is a curved lip: flatten it only on these staged runners.
   p.d.mouth.scale.y=t<45?.15:1; p.d.body.rotation.x=running?.14:0;
   p.d.head.rotation.x=running?-.09:0;
   const h=j===0?a.e1:a.e2, receive=j===1?a.e1:-100;
   if(Math.abs(t-h)<.65)grip(p,exchange(k,j,t),H,E(h-.65,h-.25,t)*(1-E(h+.18,h+.65,t)));
   else if(Math.abs(t-receive)<.65)grip(p,exchange(k,0,t),H,E(receive-.65,receive-.25,t)*(1-E(receive+.18,receive+.65,t)));
   else if(carrier===j)grip(p,handPoint(k,j,t),H,.82);
   else p.aimHand(1,null,0);
   if(j===1&&t>=14&&t<18)p.d.head.rotation.y=.75*E(14,15,t)*(1-E(17.4,18,t));
  }
  const b=P.baton[k],hp=carrier===2?H.palm(k,0):residentHand(Rr[carrier],H);
  // During the brief common grip the baton remains in the giver's actual palm until transfer.
  b.position.copy(hp);b.rotation.set(.20,0,.15);
  // Rotate a fixed-length baton between actual palms. Both hold it at transfer.
  for(const [j,e] of [[0,a.e1],[1,a.e2]])if(Math.abs(t-e)<.48){
   const from=residentHand(Rr[j],H), to=j?H.palm(k,0):residentHand(Rr[1],H);
   const axis=to.clone().sub(from),span=axis.length();
   if(span>1e-5){
    axis.normalize();
    const w=E(e-.48,e-.09,t)*(1-E(e+.09,e+.48,t));
    const direction=V(0,1,0).applyQuaternion(b.quaternion).lerp(axis,w).normalize();
    b.quaternion.setFromUnitVectors(V(0,1,0),direction);
    b.position.addScaledVector(direction,(t<e?1:-1)*Math.min(.082,span*.5)*w);
   }
  }
  const hide=E(51.45,51.88,t);const appear=E(.29,.49,t-(k==='a'?.09:0));b.scale.setScalar(Math.max(.001,appear*(1-hide)));b.visible=appear>0&&hide<.999;
  for(let j=0;j<2;j++){const o=P.sweat[k][j],u=(t-39.05-j*.12-(k==='a'?.4:0))%1.6;const on=t>=39.05+j*.12+(k==='a'?.4:0)&&t<42&&u<1.05; o.visible=on;if(on){const PP=globalThis.__xshow().PP,c=H.S.worldToLocal(PP[k].head.getWorldPosition(V())),v=u/1.05,sign=k==='a'?1:-1; o.position.copy(c.add(V(sign*(.13+.06*j+.045*v),.11-.03*v*v,.06)));o.scale.setScalar((j?.052:.072)*E(0,.12,v)*(1-E(.76,1,v)));o.material.rotation=sign*.4;}}
 }
 for(let i=0;i<P.crowd.length;i++){
  const p=P.crowd[i],x=-.71+i*.66, f=E(1.25,4.5,t),end=E(51,55,t),dx=(i===0?-.21:.21);p.obj.position.set(x-dx*(1-f)+dx*end,ground-.006,-.66);p.obj.rotation.y=PI;
  p.anim(dt,{walk:((f>0&&f<.999)||end>.001),ph:(f+end)*5,face:t>44?'smile':'normal'});
  entrance(p,t,.32+i*.11);
  if(t>45&&t<48.1)clap(p,t);
 }
 // Shared game's cinematic camera. During relay it frames the active runners, then
 // uses the existing celebration close-up. The approved scene stays in view.
 function follow(k){
  const {e1,e2}=teams[k], n=t<e1?0:t<e2?1:2;
  for(const [i,e] of [[0,e1],[1,e2]])if(Math.abs(t-e)<.8){
   const p=pose(k,i,t),q=pose(k,i+1,t),w=E(e-.8,e+.8,t);
   return {x:mix(p.x,q.x,w),z:mix(p.z,q.z,w)};
  }
  return pose(k,n,t);
 }
 const m=follow('m'),a=follow('a');
 const at=H.S.localToWorld(V((m.x+a.x)/2,.24,(m.z+a.z)/2));
 const wide=1-E(7.6,10.6,t), focus=mix(1.8,1.4,E(44,46,t));
 at.lerp(H.S.localToWorld(V(0,.25,-1.95)),wide);
 // Keep the basket out of the sightline on both front straights.
 const front=E(-1.60,-1.20,(a.z+m.z)/2), x=(m.x+a.x)/2;
 const az=mix(-.50*clamp(x,-1,1),.81*Math.tanh(2*x),front);
 const high=E(.50,1.05,Math.abs(x))*(1-E(1.53,1.96,Math.abs(x)));
 globalThis.__actClose={cine:1,k:E(0,.15,t)*(1-E(53,55,t)),at,yaw:H.S.rotation.y+PI+az*(1-wide),el:mix(.52+.48*high,.88,wide),w:mix(focus,4.7,wide),h:mix(1.15,3.4,wide)};
}
const Def={
 seconds:55,entryBlend:.8,hopEnd:51,soft:true,afterShare:true,absY:true,
 move:{m:[relayStart.m],a:[relayStart.a]},position:(k,t)=>motion(k,2,t),
 run:(k,t,q)=>(t<5||t>=28&&t<=44.5)?E(.012,.10,q.v):0,
 squat:{m:[[27,28,28.8,29.6,.20]],a:[[27.1,28,28.8,29.6,.20]]},
 lean:{m:[[28,31,42.8,44.5,.12]],a:[[28,31,41.8,44,.12]]},
 face:{m:[[0,'focus'],[31.5,'squeeze'],[32.3,'focus'],[39.3,'squeeze'],[40.2,'focus'],[41.2,'squeeze'],[42.1,'focus'],[44.5,'smile'],[48.4,'laugh'],[50.3,'smile']],
       a:[[0,'focus'],[31.1,'squeeze'],[31.85,'focus'],[39.05,'squeeze'],[39.8,'focus'],[41.0,'squeeze'],[41.7,'focus'],[44.5,'smile'],[45.5,'laugh'],[47.5,'smile'],[48.4,'laugh'],[50.3,'smile']]},
 look:{m:[[0,null],[24,t=>handPoint('m',1,t)],[30.5,null],[45,'mate'],[52.4,null]],a:[[0,null],[24,t=>handPoint('a',1,t)],[30.5,null],[45,'mate'],[52.4,null]]},
 cam:3.14,mateCam:3.14,
 fx:{m:[[48.5,'laugh','only']],a:[[45.6,'star','only'],[48.5,'laugh','only']]},
 hands:{m:[[[28.3,29.5,t=>exchange('m',1,t)],[30.5,31.15,[.14,.37,.13]],[44.8,45.45,[.09,.39,.12]],[47.7,48.2,[.12,.38,.11]],[50.65,51,null]],
           [[45.2,45.6,[-.07,.39,.12]],[46.6,46.8,[-.11,.39,.10]],[47,47.3,[-.05,.39,.12]],[47.5,47.9,null],[48,48.65,t=>fist('m',t)],[49.1,49.6,null]]],
        a:[[[28.3,29.5,t=>exchange('a',1,t)],[30.5,31.15,[.14,.37,.13]],[45,45.7,[.19,.60,.14]],[47.1,47.9,[.13,.37,.13]],[50.65,51,null]],
           [[48,48.65,t=>fist('a',t)],[49.1,49.6,null]]]},
 build,props,end(H){globalThis.__actClose=null; for(const o of Object.values(H.props.sweat).flat())o.material.dispose();}
};
export const RELAYS={xSchoolRelay:Def};
