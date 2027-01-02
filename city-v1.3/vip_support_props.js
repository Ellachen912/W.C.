/* 12-24 家長：輔助的人有道具的動作（vip_support.js 呼叫）。
   feedBird：市長拿飼料袋，倒進 Avery 手心，之後在旁邊一起看小鳥。
   splash：市長把粉紅紙船交給 Avery，自己也放藍色紙船，一起推、一起揮手（兩輪）。
   trike：市長騎一台大一點的腳踏車（vip_bike.js）。 */
import * as THREE from 'three';
import { placeBody, legTo, keep, ANK } from './vip_pose.js?v=x1';
import { hopShape } from './vip_hop.js?v=m1224x';
import { makeBoat } from './vip_splash.js?v=astro0102v';
import { installBike } from './vip_bike.js?v=astro0102v';
const {sin,cos,PI,max,min,abs}=Math, V=(...p)=>new THREE.Vector3(...p), clamp=THREE.MathUtils.clamp, lerp=THREE.MathUtils.lerp, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);

export function installSupportProps(ctx){
  const {out,body,head,legs,knees,ankles,rigs,poseHand,inner,look,bagKit}=ctx, cx={body,legs,knees,ankles};
  const stand=(rest,{step=0,air=0,bend=0}={})=>legs.forEach((_,i)=>{ const s=i?-1:1, a=s*step; legTo(cx,i,V(s*.064,ANK+max(0,a)*.12+.018*air,.17*a),{fwd:V(s*.14,0,1),pitch:.35*air,yaw:s*.12,rest}); });

  /* ---------- 餵鳥 ---------- */
  const feedBird={ pose({t,ix,main,k,clock,rest,hand,sway}){
    const {bag,pour}=bagKit(), W=(a,b,c,d)=>ease(a,b,t)-ease(c,d,t), o=out.obj, w=sway(clock,ease(2.6,3.6,t));
    if(t<1.98) feedBird.gave=0; if(ix.i===1) feedBird.gave=ix.u; else if(t>1.995) feedBird.gave=9; const went=ease(.30,1.35,feedBird.gave||0);   // 倒完，等 Avery 看過來才退回去
    const u0=t/.74*1.4, u1=t-38.45, hop=t<1?hopShape(u0>1.4?null:u0):u1>0&&u1<1.4?hopShape(u1):{air:0,bend:0};
    /* 走近一步倒飼料、退回來 */
    const near=ease(.82,1.36,t)*(1-went), mv=W(.82,.92,1.26,1.38)+(went>0&&went<1?sin(PI*went):0), palm=main.out.v6State().palmW(); o.updateMatrixWorld(true);
    const p0=o.getWorldPosition(V()), to=palm.clone().sub(p0).setY(0), gap=to.length(); to.normalize();
    inner.position.copy(to.clone().multiplyScalar(max(0,gap-.236)*near).applyQuaternion(o.getWorldQuaternion(new THREE.Quaternion()).invert())); inner.position.y=.085*hop.air;
    const nod=W(3.4,3.55,3.6,3.8)+W(16.4,16.6,16.8,17.1), squat=W(23.3,24.5,30.4,31.5);
    /* 小鳥在哪裡就看哪裡；倒飼料時看她的手心 */
    const bird=main.birds(); const eye=bird&&t>2.6?palm.clone().lerp(bird,ease(2.6,3.3,t)):palm;
    const l=o.worldToLocal(eye.clone()), want=clamp(Math.atan2(l.x-inner.position.x,l.z-inner.position.z),-.9,.9)*(1-.72*near); feedBird.yaw=lerp(feedBird.yaw??want,want,.05); inner.rotation.y=feedBird.yaw*.55*k;
    const a=.62*squat; placeBody(body,{lean:w.lean+.07*near+.17*squat+.04*nod,yaw:w.yaw,roll:w.roll-.06*near,drop:.203*(1-cos(hop.bend))+w.drop+.203*(1-cos(a)),x:w.x,z:-.045*squat});
    stand(rest,{step:sin((t<1.5?(t-.82)/.54:went)*PI*2)*mv,air:hop.air});
    /* 左手拿袋子：倒進她手心 → 抱在胸前 */
    o.updateMatrixWorld(true); const tilt=ease(1.26,1.46,t)*(1-ease(.05,.35,feedBird.gave||0)), at=ease(.86,1.32,t)*(1-ease(.15,.75,feedBird.gave||0)), holdK=ease(.18,.55,t)*(1-ease(38.95,39.4,t));
    const pot=body.worldToLocal(palm.clone().add(V(0,.078,0)).addScaledVector(to,-.034)), chest=V(.075,.400,.165).add(V(.5*w.x,.004*sin(clock*2.1),0));
    hand(0,chest.lerp(pot,at),holdK,V(.65,-1,.05));
    const wave=W(36.8,37.25,38.05,38.45); hand(1,V(-.225+.045*sin(2*PI*2.2*(t-36.8)),.590,.12),wave,V(-.65,-1,.05));
    hand(1,V(-.030,.355,.180),max(0,W(3.0,3.6,36.2,36.8)-wave),V(-.65,-1,.05));   // 另一手扶著袋子
    o.updateMatrixWorld(true); const pop=ease(.42,.72,t)*(1-ease(38.90,39.20,t)), pm=rigs[0].palm.getWorldPosition(V()); bag.visible=pop>.01; bag.position.copy(o.worldToLocal(pm.clone().add(V(0,.012,0))));
    const wantQ=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),V(0,1,0).lerp(V(to.x,-.9,to.z).normalize(),tilt).normalize()), f=V(0,0,1).transformDirection(inner.matrixWorld);
    bag.quaternion.copy(o.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(wantQ).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(f.x,f.z)))); bag.scale.setScalar(max(.001,pop)); bag.updateMatrixWorld(true);
    const mouth=bag.inner.localToWorld(V(0,.075,0)); pour.forEach((g,i)=>{ const u=(t-1.40-i*.05)/.24; g.visible=u>0&&u<1; if(g.visible){ const p=mouth.clone().lerp(palm.clone().add(V(0,.02,0)),u); p.y+=.02*sin(PI*u); g.position.copy(o.worldToLocal(p)); } });
    head.rotation.set(0,0,0); out.obj.updateMatrixWorld(true); look(eye,.92*k,lerp(.62,.42,near),lerp(.30,.16,max(near,squat))); head.rotation.z+=w.head*k; head.rotation.x+=.15*nod; },
    end(){ feedBird.yaw=undefined; feedBird.gave=0; const {bag,pour}=bagKit(); bag.visible=false; pour.forEach(g=>g.visible=false); } };

  /* ---------- 撥水：紙船 ---------- */
  const R0=.487, BACK=.12, BACK_A=.27, SURF=.166, RIM=.15, WATER=.36; let boats=null, give=null, G=null;
  const ROUND=[[26.4,28.1,28.9],[31.25,32.95,33.75]];   // 和 vip_splash.js 的 BOATS 同一份時間：交給她、放到水面、推
  const splash={ pose({t,el,H,ix,main,k,clock,rest,hand,sway}){
    if(!boats){ G=new THREE.Group(); out.obj.add(G); boats=[makeBoat('#5fb0ec'),makeBoat('#93cdf5')]; give=[makeBoat('#ff7fb0'),makeBoat('#ffa3c8')]; [...boats,...give].forEach(b=>{ b.scale.setScalar(.001); G.add(b); }); keep(G); }
    const W=(a,b,c,d)=>ease(a,b,t)-ease(c,d,t), o=out.obj, w=sway(clock,1), S=inner.getWorldScale(V()).x; o.updateMatrixWorld(true);
    const C=main.out.obj.localToWorld(V(0,SURF,R0+BACK_A)), c=o.worldToLocal(C.clone()), dir=V(c.x,0,c.z).normalize(), face=Math.atan2(dir.x,dir.z);
    const A=o.worldToLocal(main.out.obj.getWorldPosition(V())).setY(0), walk=ease(.35,2.15,t)*(1-ease(39.5,41.35,t));
    /* 靠過去交船（往她那邊側走一步）、再走回來 */
    const side=(p)=>ease(p-1.45,p-.15,t)-ease(p+.22,p+1.85,t), near=side(ROUND[0][0])+side(ROUND[1][0]), mvS=ROUND.reduce((v,[p])=>v+(t>p-1.45&&t<p-.15?sin(PI*(t-p+1.45)/1.3):t>p+.22&&t<p+1.85?sin(PI*(t-p-.22)/1.63):0),0);
    const mvW=W(.35,.6,1.9,2.15)+W(39.5,39.75,41.05,41.35), aPos=main.boatHold(), toA=o.worldToLocal(aPos.clone()).setY(0).sub(dir.clone().multiplyScalar(BACK)).normalize();
    const gs=dir.z*toA.x-dir.x*toA.z>0?1:-1, gi=gs>0?0:1;   // 她在左手邊（1）還是右手邊（-1）：用靠近她的那隻手交船
    const hop=H&&H.u!=null?hopShape(H.u):{air:0,bend:0};
    const z=ix.spl??-1, HT=[1.78,4.08,6.48], shy=z<0?0:HT.reduce((v,a,n)=>v+(ease(a-.12,a+.14,z)-ease(a+.70+.15*n,a+1.20+.2*n,z))*(.8+.1*n),0), faceA=z<0?0:ease(.3,1.1,z)*(1-ease(8.0,8.9,z));   // 被潑到：縮肩、兩手擋臉、往後躲
    inner.position.copy(dir).multiplyScalar(BACK*walk).addScaledVector(toA,.215*near); inner.position.y=.085*hop.air; inner.rotation.y=face*k+gs*.60*faceA; inner.position.addScaledVector(toA,-.055*shy);
    const ups=0, boatIn=ROUND.reduce((v,[,p,q])=>v+ease(p-.75,p-.05,t)-ease(q+.35,q+1.05,t),0), giveK=ROUND.reduce((v,[p])=>v+ease(p-1.15,p-.15,t)-ease(p+.25,p+1.45,t),0);
    const bob=W(14.2,14.6,18.0,18.4)*.010*(.5-.5*cos(clock*2*PI*1.25)), local=placeBody(body,{lean:w.lean+.10*W(2.4,3.1,13.4,14)-.16*shy+.52*boatIn+.10*giveK,yaw:w.yaw+gs*.62*giveK-gs*.16*shy,roll:w.roll,drop:.203*(1-cos(hop.bend))+w.drop+bob+.010*boatIn+.022*shy+.005*shy*sin(clock*16),x:w.x*(1-boatIn),z:-.020*boatIn-.016*ups});
    stand(rest,{step:sin(mvW>.01?2*PI*1.35*(t<20?t-.35:t-39.5):2*PI*1.5*t)*max(mvW,.55*mvS),air:hop.air});
    /* 手（世界座標的點 → 身體座標） */
    inner.updateMatrixWorld(true); const toB=v=>body.worldToLocal(v.clone()), wd=dir.clone().transformDirection(o.matrixWorld).setY(0).normalize(), lf=V(wd.z,0,-wd.x), water=(r,x,y=0)=>C.clone().addScaledVector(wd,-r).addScaledVector(lf,x).add(V(0,y,0));
    const back=s=>V(s*.175,.275,-.070), hold=s=>V(s*.070,.385,.190), base=s=>V(s*.052,.335,.165);
    hand(0,base(1),W(2.6,3.3,24.2,24.6),V(.65,-1,.05)); hand(1,base(-1),W(2.6,3.3,24.0,24.4),V(-.65,-1,.05));
    const L=[], Rr=[]; ROUND.forEach(([p,q,r],n)=>{
      const f=(a,b)=>ease(a,b,t);
      L.push([back(gs),f(p-1.40,p-1.02)-f(p-.98,p-.62)], [toB(aPos.clone().add(V(0,-.022,0)).addScaledVector(toA.clone().transformDirection(o.matrixWorld),-.012)),f(p-.98,p-.18)-f(p+.16,p+.62)],
             [hold(gs),f(p+.75,p+1.1)-f(q-.55,q-.08)], [toB(water(.300,gs*.040,.030)),f(q-.55,q-.08)-f(q+.10,q+.60)]);
      Rr.push([back(-gs),f(p+.10,p+.48)-f(p+.52,p+.90)], [hold(-gs),f(p+.52,p+.95)-f(q-.55,q-.08)], [toB(water(.300,-gs*.040,.030)),f(q-.55,q-.08)-f(q+.10,q+.45)], [toB(water(.330-.045*f(r-.12,r+.25),0,.026)),f(r-.45,r-.12)-f(r+.30,r+.85)]); });
    for(const [i,list] of [[gi,L],[1-gi,Rr]]){ const s=i?-1:1; let sum=0; const P=V(); for(const [p,g] of list) if(g>.001){ P.addScaledVector(p,g); sum+=g; } if(sum>.001) hand(i,P.divideScalar(sum),min(1,sum),V(s*.75,-1,-.15)); }
    if(shy>.001) for(const i of [0,1]){ const s=i?-1:1; hand(i,V(s*(i?.075:.095),.500+(i?-.025:.015)+.010*sin(clock*14+i),.245),min(1,shy),V(s*.9,-.8,.05)); }
    hand(1,V(-.225+.045*sin(2*PI*2.1*(t-35.2)),.590,.12),W(34.9,35.4,36.4,36.9),V(-.65,-1,.05)); for(const i of [0,1]) hand(i,V((i?-1:1)*.238,.545+.02*sin(clock*9),.085),W(37.2,37.7,38.7,39.3),V((i?-1:1)*.65,-1,.05));
    /* 紙船 */
    out.obj.updateMatrixWorld(true); const pop=H?H.pop:1, B=.448*2.1, face2=Math.atan2(wd.x,wd.z)-Math.atan2(V(0,0,1).transformDirection(o.matrixWorld).x,V(0,0,1).transformDirection(o.matrixWorld).z), palm=i=>o.worldToLocal(rigs[i].palm.getWorldPosition(V()));
    ROUND.forEach(([p,q,r],n)=>{ const g=give[n], b=boats[n];
      g.visible=t>p-1.02&&t<p+.10; if(g.visible){ const s=ease(p-1.02,p-.80,t); g.scale.setScalar(B*max(.02,s)); g.position.copy(palm(gi)).add(V(0,.012,0)); g.position.lerp(o.worldToLocal(aPos.clone()),ease(p-.25,p+.05,t)); g.rotation.set(0,face2,0); }
      const out0=p+.50; b.visible=t>out0&&pop>.01; if(!b.visible) return; b.scale.setScalar(B*max(.001,ease(out0,out0+.22,t)*pop));
      const one=palm(1-gi).add(V(0,.012,0)), two=palm(0).lerp(palm(1),.5).add(V(0,-.008,0)), held=one.lerp(two,ease(p+.85,p+1.15,t)), on=ease(q-.12,q+.04,t), gk=1-(1-clamp((t-r+.05)/5.2,0,1))**1.8, tEnd=n?[.250,-.012]:[.205,-.105];
      const sail=o.worldToLocal(water(lerp(.300,tEnd[0],gk),lerp(0,gs*tEnd[1],gk)+.006*sin(t*1.2+n),.003+.0012*sin(t*3+n*2))); b.position.copy(held).lerp(sail,on); b.position.y+=.05*sin(PI*(1-pop)); b.rotation.set(.05*sin(t*2.6+n)*on,face2+(n?.5:-1.1)*ease(r,r+2.4,t)+.08*sin(t+n)*on,.06*sin(t*3.1+n)*on,'YXZ'); });
    /* 頭：看水、看船、看她 */
    let eye=water(.26,0); const seeA=max(giveK*.9,W(15.0,15.4,16.8,17.2),W(37.0,37.4,39.0,39.4)); if(t>28.9&&t<31){ eye.lerp(boats[0].getWorldPosition(V()),ease(28.9,29.4,t)); } if(t>33.8) eye.lerp(boats[1].getWorldPosition(V()),ease(33.8,34.3,t)); eye.lerp(main.focus(),max(seeA,faceA)); eye.lerp(aPos,.55*ease(0,1,giveK));
    head.rotation.set(0,0,0); out.obj.updateMatrixWorld(true); look(eye,.9*k*walk,.70,.34); head.rotation.x+=.16*shy; head.rotation.y-=gs*.20*shy; head.rotation.z+=w.head*k; },
    end(){ if(G) [...boats,...give].forEach(b=>b.visible=false); } };

  return {feedBird,splash,trike:installBike(ctx)};
}
