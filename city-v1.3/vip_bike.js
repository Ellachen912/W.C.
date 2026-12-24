/* 12-24 家長：Avery 騎三輪車時，市長在旁邊騎一台大一點的腳踏車。
   路線＝Avery 的路線左右對稱（她在右邊繞，他在左邊繞），兩台車永遠不會撞到；晚 .3 秒跟著她出發、停下、下車。
   腳真的踩在踏板上，踏板跟著輪子轉；停下來時一起看蝴蝶。座標＝市長自己的比例，車子原點在兩輪中間的地面。 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { placeBody, legTo, keep, ANK } from './vip_pose.js?v=x1';
import { where, trikeT, YAW_END } from './vip_trike.js?v=s1';
const {sin,cos,PI,abs,max}=Math, V=(...p)=>new THREE.Vector3(...p), lerp=THREE.MathUtils.lerp, clamp=THREE.MathUtils.clamp, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const SC=.56, X0=.30, R=.118, BZ=-.175, FZ=.215, BB=V(0,.094,.022), CR=.036, PX=.056, HIPY=.300, SEAT=HIPY-.052;
export function makeBike(){
  const g=new THREE.Group(), M=(c,r=.45,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,...o}), blue=M('#4f93cf',.35), cream=M('#fff4df',.6), tyre=M('#4a4450',.85), steel=M('#d6dbe2',.3,{metalness:.35}), org=M('#e8a45c',.45), brown=M('#8a5a3a',.6);
  const put=(p,geo,m,x=0,y=0,z=0,r=[0,0,0])=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.rotation.set(...r); p.add(o); return o; };
  const rod=(p,a,b,r,m)=>{ const d=b.clone().sub(a), o=put(p,new THREE.CylinderGeometry(r,r,d.length(),14),m); o.position.copy(a).lerp(b,.5); o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return o; };
  const wheel=p=>{ const q=new THREE.Group(); p.add(q); put(q,new THREE.TorusGeometry(R-.010,.010,12,44),tyre,0,0,0,[0,PI/2,0]); put(q,new THREE.TorusGeometry(R-.022,.0045,8,40),cream,0,0,0,[0,PI/2,0]); for(let i=0;i<8;i++){ const a=i*PI/4; rod(q,V(0,0,0),V(0,(R-.022)*cos(a),(R-.022)*sin(a)),.0016,steel); } put(q,new THREE.CylinderGeometry(.011,.011,.030,16),org,0,0,0,[0,0,PI/2]); return q; };
  const rear=new THREE.Group(); rear.position.set(0,R,BZ); g.add(rear); const back=wheel(rear), seatT=V(0,SEAT-.024,-.030), headT=V(0,.300,.140), headB=V(0,.238,.158);
  rod(g,BB,seatT,.0085,blue); rod(g,BB,headB,.0095,blue); rod(g,V(0,.196,-.022),headT,.0085,blue); rod(g,headB,headT.clone().add(V(0,.03,-.008)),.0115,blue);
  for(const s of [1,-1]){ rod(g,V(s*.017,R,BZ),BB.clone().add(V(s*.012,0,0)),.0050,blue); rod(g,V(s*.017,R,BZ),V(s*.008,.205,-.024),.0050,blue); }
  const seat=put(g,new THREE.SphereGeometry(1,28,18),brown,0,SEAT-.010,-.036); seat.scale.set(.047,.014,.060); put(g,new THREE.TorusGeometry(R+.013,.006,8,28,PI*.62),cream,0,R,BZ,[0,PI/2,0]).rotation.set(0,PI/2,PI*.30);
  const fork=new THREE.Group(); fork.position.set(0,0,FZ); g.add(fork); const at=V(0,.262,.150-FZ);
  for(const s of [1,-1]) rod(fork,V(s*.018,R,0),V(s*.016,.236,-.056),.0060,cream); put(fork,new RoundedBoxGeometry(.046,.014,.020,3,.005),cream,0,.238,-.056); rod(fork,V(0,.300,-.076),V(0,.392,-.082),.0080,steel);
  const guard=put(fork,new THREE.TorusGeometry(R+.013,.006,8,28,PI*.55),cream,0,R,0); guard.rotation.set(0,PI/2,PI*.28);
  const bar=new THREE.CatmullRomCurve3([V(.118,.400,-.108),V(.085,.408,-.088),V(0,.392,-.080),V(-.085,.408,-.088),V(-.118,.400,-.108)]); put(fork,new THREE.TubeGeometry(bar,32,.0070,10),steel); for(const s of [1,-1]) rod(fork,V(s*.098,.405,-.094),V(s*.136,.394,-.122),.0118,brown);
  const lamp=put(fork,new THREE.SphereGeometry(.020,18,14),org,0,.352,-.052); lamp.scale.z=.8; put(fork,new THREE.SphereGeometry(.014,16,12),M('#fff6cf',.3,{emissive:'#ffe9a0',emissiveIntensity:.25}),0,.352,-.040);
  const bell=new THREE.Group(); bell.position.set(-.054,.418,-.078); fork.add(bell); put(bell,new THREE.SphereGeometry(.0165,18,10,0,2*PI,0,PI/2),org);
  const front=new THREE.Group(); front.position.set(0,R,0); fork.add(front); wheel(front);
  const crank=new THREE.Group(); crank.position.copy(BB); g.add(crank); put(crank,new THREE.CylinderGeometry(.024,.024,.006,24),org,.020,0,0,[0,0,PI/2]); put(crank,new THREE.CylinderGeometry(.006,.006,.070,10),steel,0,0,0,[0,0,PI/2]);
  const pedals=[1,-1].map(s=>{ rod(crank,V(s*.034,0,0),V(s*.034,s*CR,0),.0052,steel); const p=new THREE.Group(); p.position.set(s*PX,s*CR,0); crank.add(p); put(p,new RoundedBoxGeometry(.042,.011,.034,3,.004),org); return p; });
  keep(g); return {g,fork,front,back,crank,pedals,bell}; }

export function installBike({out,body,head,legs,knees,ankles,rigs,poseHand,inner,look}){
  let root=null,K=null; const ON=[2.05,2.85], OFF=[36.75,37.55];
  function pose({t:T0,H,main,k,clock,rest,hand,sway}){
    if(!root){ root=new THREE.Group(); root.scale.setScalar(SC); out.obj.add(root); K=makeBike(); K.g.rotation.order='YXZ'; root.add(K.g); }
    const T=max(.9,T0-.30), t=trikeT(T), E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d), WT=(a,b,c,d)=>ease(a,b,T)-ease(c,d,T), u01=(a,b)=>clamp((t-a)/(b-a),0,1), w=sway(clock,1);
    const q=where(t), P={x:-q.x,z:q.z,yaw:-q.yaw,k:-q.k,s:q.s}, ride=t<29?W(5.1,6.2,21.8,23.2):W(29.4,30.3,34.7,35.9), steer=clamp(P.k*.20,-.5,.5)*ease(0,.4,ride+.25), pop=H?H.pop:1;
    root.visible=pop>.002; K.g.scale.setScalar(max(.001,pop)); const lean=-.050*clamp(P.k,-2,2)*ride; K.g.position.set(P.x-X0,0,P.z); K.g.rotation.set(0,P.yaw,lean); K.fork.rotation.y=steer;
    const roll=P.s/R, turn=P.s/.150; K.front.rotation.x=roll; K.back.rotation.x=roll; K.crank.rotation.x=turn; K.pedals.forEach(p=>p.rotation.x=-turn);
    const j1=u01(...ON), j2=u01(...OFF), on=ease(0,1,j1)-ease(0,1,j2), air=(j1<1?sin(PI*j1):0)+(j2>0&&j2<1?sin(PI*j2):0), crouch=W(1.65,1.95,2.05,2.25)+W(36.4,36.65,36.75,36.95)*.5+W(37.5,37.6,37.7,38.0);
    /* 跳到車旁：開頭、結尾的一跳（道具出現、收走） */
    const hopU=H&&H.u!=null?clamp((H.u-.32)/.67,0,1):0, hopY=hopU>0&&hopU<1?4*hopU*(1-hopU)*.103:0, bx=lerp(0,P.x-X0,on), bz=lerp(0,P.z,on), yaw=t>30?lerp(-YAW_END,P.yaw,on):P.yaw;
    inner.position.set(bx*SC,hopY*SC*1.0,bz*SC); inner.rotation.set(0,yaw,0);
    const bob=.0035*sin(turn*2)*ride, still=on*(1-ride), watch=W(23.6,24.6,28.4,29.2), local=placeBody(body,{lean:.11*on+.03*ride+.14*crouch+w.lean,roll:-lean*0+lean*on+.020*sin(turn)*ride+w.roll*(1-on*.6),yaw:.25*steer*on+w.yaw*(1-ride)*(1-.4*on),drop:lerp(0,.26-HIPY,on)-.115*air+.030*crouch*(1-on*.6)-bob,z:-.030*on-.010*crouch,x:w.x*(1-on)});
    K.g.updateMatrixWorld(true); inner.updateMatrixWorld(true); const toMe=v=>{ const p=root.worldToLocal(v); p.x-=bx; p.z-=bz; p.y-=hopY; return p.applyAxisAngle(V(0,1,0),-yaw); };
    /* 腳：踩踏板；停下來時左腳踩地撐著 */
    legs.forEach((_,i)=>{ const s=i?-1:1, foot=i?0:ease(.6,1,still), p=toMe(K.pedals[i].getWorldPosition(V())).add(V(0,ANK+.006,-.010)).lerp(V(.115,ANK+.038,.02),foot*on), f=V(s*.064,ANK,0).lerp(p,on); f.y+=.100*air+.03*sin(PI*on); f.x+=s*.045*sin(PI*on);
      legTo({body,legs,knees,ankles},i,f,{fwd:V(s*(.10+.16*on),.50*on,1),pitch:.10*sin(turn+(i?PI:0))*ride+.25*air+(i?0:.30*foot*on),yaw:s*.12,rest}); });
    /* 手：握把手；回她鈴聲；停下來時揮一下；一起開心舉手 */
    const grip=s=>local(toMe(K.fork.localToWorld(V(s*.118,.412,-.110)))), ring=W(4.15,4.35,4.8,5.0)+W(14.6,14.8,15.3,15.6), hands=W(2.55,2.95,36.5,36.9), joy=WT(36.5,36.9,38.5,39.0), hi=W(24.3,24.7,25.7,26.2);
    rigs.forEach((_,i)=>{ const s=i?-1:1; if(!i) hand(0,V(.255,.440,.110),W(.95,1.25,1.5,1.85),V(.65,-1,.05)); if(air>0&&hands<.5) hand(i,V(s*.270,.430,.080),air,V(s*.65,-1,.05));
      if(hands>.001){ const g=grip(s); if(i) g.lerp(local(toMe(K.bell.getWorldPosition(V()))).add(V(0,.018+.010*max(0,sin(t*17)),0)),ring); hand(i,g,hands,V(s*.9,-.6,-.35)); }
      hand(i,V(s*.235,.560+.022*sin(clock*9+i*.6),.085),joy,V(s*.65,-1,.05)); });
    K.bell.scale.setScalar(1+.10*ring*abs(sin(t*17)));
    /* 頭：看前面、看彎道；停下來看蝴蝶、看 Avery */
    head.rotation.set(-.10*on,.55*W(.6,1.0,1.9,2.4)*-1+.26*clamp(P.k,-2,2)*ride*.55,-lean*on*.5); out.obj.updateMatrixWorld(true); const eye=main.flies?.()&&t>23.2&&t<30?main.flies():main.focus(); look(eye,.9*k*max(watch,joy,WT(1.0,1.6,1.9,2.3)*0,W(37.9,38.3,40.2,40.8)),.72,.30); head.rotation.z+=w.head*(1-ride)*k;
  }
  function end(){ if(root) root.visible=false; }
  return {pose,end};
}
