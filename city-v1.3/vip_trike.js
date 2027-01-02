/* 12-22 Avery 騎三輪小腳踏車（家長同意的分鏡；Avery 單人，一般動作，40 秒，不用場景，但前面和左手邊要有空地）
   0～5 車子出現、跳上車、按鈴 → 5～15 騎一個大圈 → 15～24 八字形 → 蝴蝶飛過來，停下來和牠玩（牠停在把手上） → 按鈴再騎一小圈回來 → 跳下車、收起來。
   路線只在她的前面和左手邊，不往右（市長常站在右邊）。腳真的踩在踏板上，踏板跟著前輪轉（輪子轉多少＝走多遠）。 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createSkirt } from './vip_skirt.js?v=m1224x';
import { faceAt, playFx, fxTables } from './vip_act_fx.js?v=astro0102w';
import { placeBody, legTo, keep, ANK } from './vip_pose.js?v=x1';
const {sin,cos,PI,abs,max,min}=Math, V=(...p)=>new THREE.Vector3(...p), lerp=THREE.MathUtils.lerp, clamp=THREE.MathUtils.clamp, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), SC=.448;
const wrapA=a=>((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;
/* 車子尺寸（人的比例）：前輪、後輪半徑，前輪中心在座位前面多遠 */
const RF=.082, RB=.050, FZ=.128, BZ=-.075, CRANK=.028, SEAT=.166, HIPY=.222, PX=.060;
const X0=.34;   // 車子出現在她左手邊
/* 路線：大圈＋八字形，停在小花前；再一小圈回到原位 */
function track(pts){ const c=new THREE.CatmullRomCurve3(pts.map(([x,z])=>V(x,0,z)),false,'centripetal'), n=2600, out=[], a=1/(pts.length-1), b=1-a; let l=0,prev=null,yaw=0;
  for(let i=0;i<=n;i++){ const u=a+(b-a)*i/n, q=c.getPoint(u), d=c.getTangent(u); if(prev) l+=q.distanceTo(prev); prev=q; yaw+=wrapA(Math.atan2(d.x,d.z)-yaw); out.push([l,q.x,q.z,yaw]); } return out; }
const BR=.54, circle=Array.from({length:11},(_,i)=>{ const a=(i+1)/12*2*PI; return [BR-BR*cos(a),BR*sin(a)]; });
const T1=track([[0,-.2],[0,0],...circle,[0,0],[.03,.26],[.17,.53],[.44,.66],[.72,.54],[.79,.27],[.60,.02],[.32,-.20],[.17,-.46],[.32,-.72],[.62,-.72],[.79,-.46],[.66,-.16],[.42,.08],[.24,.32],[.17,.58],[.17,.76],[.17,.96]]);
const T2=track([[.17,.56],[.17,.76],[.172,.91],[.29,1.07],[.52,1.07],[.74,.88],[.82,.56],[.76,.18],[.64,-.22],[.48,-.50],[.25,-.58],[.06,-.43],[0,-.2],[0,0],[0,.2]]);
const L1=T1.at(-1)[0], L2=T2.at(-1)[0], GO1=5.1, ST1=23.2, GO2=29.4, ST2=35.9, YA=T1.at(-1)[3];
const FLOWER=V(.17+.0,0,.76+.405);
const along=(t,a,b,ra,rb)=>{ const D=b-a, v=1/(D-ra/2-rb/2), u=t-a; if(u<=0) return 0; if(u>=D) return 1; if(u<ra) return v*u*u/(2*ra); if(u<D-rb) return v*(u-ra/2); const w=D-u; return 1-v*w*w/(2*rb); };
const at=(T,s)=>{ let a=0,b=T.length-1; while(b-a>1){ const m=(a+b)>>1; T[m][0]<=s?a=m:b=m; } const p=T[a],q=T[b],u=clamp((s-p[0])/max(1e-9,q[0]-p[0]),0,1); return {x:lerp(p[1],q[1],u),z:lerp(p[2],q[2],u),yaw:lerp(p[3],q[3],u)}; };
export const YAW_END=Math.round((YA+T2.at(-1)[3])/(2*PI))*2*PI;   // 騎完總共轉了幾圈（腳踏車要用）
export function where(t){ if(t<GO2){ const s=L1*along(t,GO1,ST1,1.1,1.4); return {...at(T1,s),s,k:(at(T1,min(L1,s+.05)).yaw-at(T1,max(0,s-.05)).yaw)/.1}; }
  const s=L2*along(t,GO2,ST2,.9,1.2), p=at(T2,s); return {x:p.x,z:p.z,yaw:p.yaw+YA,s:L1+s,k:(at(T2,min(L2,s+.05)).yaw-at(T2,max(0,s-.05)).yaw)/.1}; }
const FACES=[[0,'normal'],[.8,'smile'],[3.6,'singOpen'],[4.6,'smile'],[6.4,'normal'],[7.6,'smile'],[10.4,'laugh'],[12.0,'smile'],[13.6,'singOpen'],[14.8,'smile'],[17.0,'laugh'],[18.8,'smile'],[20.8,'singOpen'],[22.2,'smile'],[26.2,'normal'],[27.1,'singOpen'],[27.9,'laugh'],[28.5,'smile'],[31.0,'singOpen'],[32.2,'smile'],[38.2,'normal']];
const FX=fxTables.trike=[[10.5,'flower',null,3],[17.1,'laugh'],[24.0,'exclaim',[]],[27.9,'laugh'],[36.4,'joystar',[0,1]]];
/* 停好以後多坐 2.8 秒，兩手舉高、超開心（12-23 家長同意），再下車 */
export const HOLD=36.3, trikeT=T=>T<HOLD?T:T<HOLD+2.8?HOLD:T-2.8;
export const trikeFace=t=>t>HOLD&&t<HOLD+2.7?'laugh':faceAt(FACES,trikeT(t)), trikeFx=(out,t)=>playFx(out,FX,t);

function makeTrike(){
  const g=new THREE.Group(), M=(c,r=.45,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:r,...o}), red=M('#ef6f7f',.35), cream=M('#fff4df',.6), tyre=M('#4a4450',.85), steel=M('#d6dbe2',.3,{metalness:.35}), yel=M('#ffd36b',.4), lav=M('#b79ae6',.6);
  const put=(p,geo,m,x=0,y=0,z=0,r=[0,0,0])=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.rotation.set(...r); p.add(o); return o; };
  const rod=(p,a,b,r,m)=>{ const d=b.clone().sub(a), o=put(p,new THREE.CylinderGeometry(r,r,d.length(),16),m); o.position.copy(a).lerp(b,.5); o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return o; };
  const wheel=(p,R,w,x)=>{ const q=new THREE.Group(); q.position.x=x; p.add(q); put(q,new THREE.TorusGeometry(R-w*.5,w*.5,14,40),tyre,0,0,0,[0,PI/2,0]); put(q,new THREE.CylinderGeometry(R-w*.9,R-w*.9,w*.42,36),cream,0,0,0,[0,0,PI/2]); for(const s of [1,-1]){ put(q,new THREE.SphereGeometry(.012,16,12),yel,s*w*.25,0,0); for(let i=0;i<5;i++){ const a=i*2*PI/5; put(q,new THREE.SphereGeometry(R*.13,12,8),red,s*w*.20,R*.5*cos(a),R*.5*sin(a)).scale.x=.18; } } return q; };
  /* 後面：軸、兩個小輪、座椅、站板 */
  const rear=new THREE.Group(); rear.position.set(0,RB,BZ); g.add(rear); const back=[wheel(rear,RB,.024,.098),wheel(rear,RB,.024,-.098)]; put(rear,new THREE.CylinderGeometry(.008,.008,.196,14),steel,0,0,0,[0,0,PI/2]);
  put(g,new RoundedBoxGeometry(.112,.014,.060,3,.006),red,0,RB+.012,BZ);
  rod(g,V(0,RB+.012,BZ+.01),V(0,SEAT-.022,-.012),.0105,red); rod(g,V(0,SEAT-.034,-.010),V(0,.176,FZ-.030),.0115,red);
  const seat=put(g,new THREE.SphereGeometry(1,28,18),lav,0,SEAT-.012,-.012); seat.scale.set(.052,.014,.056); const rest=put(g,new RoundedBoxGeometry(.088,.046,.012,3,.006),lav,0,SEAT+.022,-.066); rest.rotation.x=-.16;
  /* 前叉：把手、前輪、踏板、鈴鐺 */
  const fork=new THREE.Group(); fork.position.set(0,0,FZ); g.add(fork);
  for(const s of [1,-1]) rod(fork,V(s*.022,RF,0),V(s*.020,.176,-.026),.0065,red); rod(fork,V(0,.170,-.026),V(0,.236,.004),.0095,red); rod(fork,V(0,.232,.002),V(0,.322,.062),.0095,red);   /* 12-22 家長：把手陷進身體 → 把手往前伸出來，身體和踏板都不動 */ put(fork,new RoundedBoxGeometry(.058,.014,.020,3,.005),red,0,.176,-.026);
  const guard=put(fork,new THREE.TorusGeometry(RF+.012,.007,10,30,PI*.62),cream,0,RF,0); guard.rotation.set(0,PI/2,0); guard.rotation.order='YXZ'; guard.rotation.z=PI*.16; guard.scale.z=2.6;
  const bar=new THREE.CatmullRomCurve3([V(.112,.334,.040),V(.078,.340,.058),V(0,.322,.064),V(-.078,.340,.058),V(-.112,.334,.040)]); put(fork,new THREE.TubeGeometry(bar,36,.0072,12),steel);
  for(const s of [1,-1]){ rod(fork,V(s*.092,.337,.050),V(s*.126,.330,.030),.0120,lav); for(let i=0;i<4;i++) rod(fork,V(s*.126,.330,.030),V(s*(.136+.004*i),.304-.006*(i%2),.022+.010*i),.0016,[red,yel,cream,lav][i]); }
  const bell=new THREE.Group(); bell.position.set(-.052,.346,.066); fork.add(bell); put(bell,new THREE.SphereGeometry(.0165,20,12,0,2*PI,0,PI/2),yel); put(bell,new THREE.SphereGeometry(.004,10,8),steel,0,.017,0);
  const front=new THREE.Group(); front.position.set(0,RF,0); fork.add(front); wheel(front,RF,.026,0); put(front,new THREE.CylinderGeometry(.006,.006,.078,12),steel,0,0,0,[0,0,PI/2]);
  const pedals=[1,-1].map(s=>{ rod(front,V(s*.038,0,0),V(s*.038,s*CRANK,0),.0055,steel); const p=new THREE.Group(); p.position.set(s*PX,s*CRANK,0); front.add(p); put(p,new RoundedBoxGeometry(.046,.012,.034,3,.004),yel); return p; });
  keep(g); return {g,fork,front,back,pedals,bell}; }
/* 12-22 家長：忽然長出一朵小花很奇怪 → 改成蝴蝶飛過來，Avery 停下來和牠玩 */
export function makeButterfly(c1='#ffb347',e1='#ff9a2e',c2='#fff1cf',c3='#f47a6b'){ const g=new THREE.Group(), M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.7,side:THREE.DoubleSide,...o}), body=M('#5a4636'), A=M(c1,{emissive:e1,emissiveIntensity:.28}), B=M(c2), C=M(c3), s=new THREE.SphereGeometry(1,16,12);
  const put=(p,m,x,y,z,a,b,c,r=0)=>{ const o=new THREE.Mesh(s,m); o.position.set(x,y,z); o.scale.set(a,b,c); o.rotation.y=r; p.add(o); return o; };
  put(g,body,0,0,0,.0055,.0055,.024); put(g,body,0,.003,.026,.0075,.0075,.0075); for(const k of [1,-1]){ const an=new THREE.Mesh(new THREE.CylinderGeometry(.0009,.0009,.024,6),body); an.position.set(k*.006,.014,.036); an.rotation.set(.7,0,-k*.35); g.add(an); }
  g.w=[1,-1].map(k=>{ const w=new THREE.Group(); g.add(w); put(w,A,k*.030,0,.012,.030,.0014,.022,k*-.5); put(w,A,k*.024,0,-.016,.022,.0014,.017,k*.4); put(w,B,k*.036,.0010,.015,.012,.0014,.009,k*-.5); put(w,C,k*.027,.0010,-.018,.009,.0014,.007); return w; }); keep(g); return g; }

export function installTrike(ctx){
  const {out,body,head,legs,knees,rigs,dress,poseHand,inner,hopS}=ctx, rest=legs.map(l=>l.position.clone()); let root=null, K=null, F=null, F2=null, skirt=null;
  function build(){ root=new THREE.Group(); root.scale.setScalar(SC); out.obj.add(root); K=makeTrike(); F=makeButterfly('#3f8cff','#2a6cf0','#d8efff','#8b5cf0'); F2=makeButterfly('#ff5fa8','#f0408e','#ffe3f1','#9a4fe0'); root.add(K.g,F,F2); F.rotation.order=F2.rotation.order='YXZ';   /* 12-24 家長：兩隻，不要黃色 */ K.g.rotation.order='YXZ'; if(dress) skirt=createSkirt(dress); root.userData.noMerge=1; }
  const ON=[2.05,2.80], OFF=[36.75,37.50];
  function pose(T){ const t=trikeT(T);
    if(!root) build(); const E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d), u01=(a,b)=>clamp((t-a)/(b-a),0,1);
    const P=where(t), ride=t<GO2?W(GO1,GO1+1.1,ST1-1.4,ST1):W(GO2,GO2+.9,ST2-1.2,ST2);
    const steer=clamp(P.k*.24,-.62,.62)*ease(0,.4,ride+.25);
    /* 車 */
    const pop=hopS.pop; root.visible=pop>.002||F.scale.x>.01; K.g.visible=pop>.002; K.g.scale.setScalar(max(.001,pop));
    const land=sin(PI*u01(2.80,3.05))*.006+sin(PI*u01(36.6,36.75))*.004;
    K.g.position.set(P.x+X0,0,P.z);   /* 12-23 跳的是人，不是車子 */ K.g.rotation.set(0,P.yaw,-.030*clamp(P.k,-2,2)*ride); K.fork.rotation.y=steer;
    const turn=P.s/RF; K.front.rotation.x=turn; K.back.forEach(w=>w.rotation.x=P.s/RB); K.pedals.forEach(p=>p.rotation.x=-turn);
    /* 上車、下車：小小跳一下 */
    const j1=u01(...ON), j2=u01(...OFF), on=ease(0,1,j1)-ease(0,1,j2), air=sin(PI*j1)*(j1<1?1:0)+sin(PI*j2)*(j2>0&&j2<1?1:0);
    const crouch=W(1.65,1.95,2.05,2.25)+W(2.72,2.82,2.86,3.1)*.4+W(36.4,36.65,36.75,36.95)*.5+W(37.42,37.52,37.6,37.95);
    const bx=lerp(0,P.x+X0,on), bz=lerp(0,P.z,on), yaw=lerp(0,t>GO2?P.yaw-(YA+T2.at(-1)[3]):P.yaw,on);
    inner.position.set(bx*SC,0,bz*SC); inner.rotation.set(0,t>30?P.yaw*on+(1-on)*(Math.round(P.yaw/(2*PI))*2*PI):P.yaw,0);
    const smell=.22*W(24.0,24.9,28.0,28.6), sniff=0, bob=.004*sin(turn*2)*ride;
    const ph=turn, lean=.10*on+.04*ride+.40*smell+.16*crouch-.05*W(27.3,27.6,28.3,28.7);
    const drop=lerp(0,.26-HIPY,on)-.105*air+.030*crouch*(1-on*.6)-bob, roll=-.055*clamp(P.k,-2,2)*ride+.025*sin(ph)*ride;
    const local=placeBody(body,{lean,roll,yaw:.30*steer*on+.05*sin(ph)*ride,drop,z:-.012*on-.010*crouch});
    K.g.updateMatrixWorld(true);
    /* 腳：踩在踏板上 */
    const toMe=v=>{ const q=root.worldToLocal(v); q.x-=bx; q.z-=bz; return q.applyAxisAngle(V(0,1,0),-inner.rotation.y); };
    legs.forEach((_,i)=>{ const g=i?-1:1, p=toMe(K.pedals[i].getWorldPosition(V())).add(V(0,ANK+.006,-.012)); const gnd=V(g*.064,ANK,0), hop=V(g*(.064+.06*sin(PI*on)),0,0);
      const f=gnd.clone().lerp(p,on); f.y+=.095*air+.03*sin(PI*on); f.x+=g*.045*sin(PI*on); legTo({body,legs,knees,ankles:ctx.ankles},i,f,{fwd:V(g*(.10+.25*on),.55*on,1),pitch:.10*sin(ph+(i?PI:0))*ride+.25*air,yaw:g*.12+steer*.5*on,rest}); });
    /* 手：握把手；按鈴 */
    const grip=s=>local(toMe(K.fork.localToWorld(V(s*.110,.350,.036)))), bellAt=()=>local(toMe(K.bell.getWorldPosition(V()).add(V(0,.022*SC,0)))), ring=W(3.45,3.7,4.5,4.8)+W(28.45,28.7,29.05,29.3)+W(13.5,13.75,14.4,14.7), tap=.012*max(0,sin(t*17));
    const hands=W(2.55,2.95,36.5,36.85), out1=W(.95,1.25,1.5,1.85);
    rigs.forEach((r,i)=>{ const s=i?-1:1; if(!i&&out1>0) poseHand(r,V(.255,.440,.110),out1,true);   // 指一下車子
      if(air>0&&hands<.5) poseHand(r,V(s*.270,.430,.080),air,true);
      if(hands>.001){ const q=grip(s); if(i) q.lerp(bellAt().add(V(0,.016+tap,0)),ring); out.easeHand(r,q,hands,V(s*.9,-.6,-.35)); } });
    K.bell.rotation.z=.10*sin(t*46)*ring; K.bell.scale.setScalar(1+.10*ring*abs(sin(t*17)));
    /* 頭：看車、看前面、看彎道裡面；聞花 */
    const h=head.rotation, look=W(.6,1.0,1.9,2.4), hap=W(10.4,10.8,11.6,12.0)+W(17.0,17.4,18.4,18.8);
    h.set(-lean*.55+.13*look+.10*on*(1-ride)*(1-smell)-.10*hap-.12*smell*sniff+.10*smell,.60*look+.30*clamp(P.k,-2,2)*ride*.55-.25*steer*on,-.4*roll+.06*hap*sin(t*7)); h.z+=.10*W(27.2,27.6,28.2,28.6);
    skirt?.drape({body,legs,knees,sit:0,t,rods:on>.01?[{a:local(toMe(K.fork.localToWorld(V(0,.170,-.026)))),b:local(toMe(K.fork.localToWorld(V(0,.236,.004)))),r:.018,w:ease(.5,.95,on)},{a:local(toMe(K.fork.localToWorld(V(0,.232,.002)))),b:local(toMe(K.fork.localToWorld(V(0,.322,.062)))),r:.018,w:ease(.5,.95,on)}]:[]});
    /* 12-24 兩隻蝴蝶：騎八字形時從遠處飛來 → 她停下來，兩隻在她前面互相繞圈（不繞到背後，頭才不會忽然甩過去）→ 藍的停在把手上、粉紅的在旁邊飛 → 一起飛起來跟著她騎一小段再飛走 */
    { const vis=t>18.6&&t<35.4; F.visible=F2.visible=vis; if(vis){ const me=V(P.x+X0,0,P.z), fy=P.yaw, rot=v=>v.applyAxisAngle(V(0,1,0),fy).add(me), bar=root.worldToLocal(K.fork.localToWorld(V(.0,.352,.066)));
      const q=(tt,n)=>{ const a=(tt-23.4)*2.05+n*PI, sd=n?-1:1, ring=rot(V(.27*sin(a),.545+.06*cos(a)+.015*sin(tt*3.1),.40+.05*cos(a*.5))), far=n?V(1.55,1.05,1.45):V(1.35,.95,1.75), ahead=rot(V(sd*.29+.04*sin(tt*2.3+n),.60+.045*sin(tt*4.1+n*2),.36+.04*n)), side=rot(V(-.27+.035*sin(tt*2.1),.56+.03*sin(tt*3.3),.34));
        let p=far.clone().lerp(ahead,ease(18.6,21.6,tt)); p.lerp(ring,ease(22.8,23.9,tt)); p.lerp(n?side:bar,ease(26.1,27.0,tt)*(1-ease(28.7,29.3,tt))); p.lerp(ahead,ease(28.7,29.6,tt)); p.lerp(n?V(-.1,1.25,2.1):V(-.4,1.15,2.0),ease(32.6,35.4,tt)); return p; };
      [F,F2].forEach((B,n)=>{ const p=q(t,n), d=q(t+.05,n).sub(p), rest=n?0:W(26.8,27.1,28.6,28.8); p.y+=.012*sin(t*9+n*2)*(1-rest);
        /* 臉朝著飛的方向，轉彎慢慢轉 */
        const mv=Math.hypot(d.x,d.z), want=rest>.5||mv<.002?fy+PI:Math.atan2(d.x,d.z), dt=t-(B.t0??-9), k=dt>0&&dt<.1?1-Math.exp(-dt*7):dt===0?0:1; B.yw=(B.yw??want)+wrapA(want-(B.yw??want))*k; B.t0=t;
        B.position.copy(p); B.rotation.set(-.25*(1-rest)-.1,B.yw,0); const fl=lerp(.25+.95*sin(t*22+n*1.7),.75+.45*sin(t*3.2),rest); B.w.forEach((w,i)=>w.rotation.z=(i?-1:1)*fl); B.scale.setScalar(1.35*ease(18.6,19.1,t)*(1-ease(34.9,35.4,t))+1e-3); B.at=p; });
      /* 頭看兩隻中間，停在把手上時看藍的 */
      const p=F.at.clone().lerp(F2.at,.5*(1-W(26.3,27.0,28.7,29.3))), lk=W(20.6,21.4,32.0,32.8)*(.45+.55*W(22.4,23.4,29.0,30.2)); if(lk>0){ const v=p.sub(me).applyAxisAngle(V(0,1,0),-fy), yaw2=clamp(Math.atan2(v.x,max(.05,v.z)),-.75,.75), pit=clamp(-Math.atan2(v.y-.68,Math.hypot(v.x,v.z)),-.35,.30); h.x=lerp(h.x,pit-lean*.8,lk); h.y=lerp(h.y,yaw2,lk); } } }
  }
  function end(){ if(!root) return; root.visible=false; skirt?.restore(); inner.position.set(0,0,0); inner.rotation.set(0,0,0); body.rotation.set(0,0,0); body.position.set(0,0,0); legs.forEach((l,i)=>{ l.position.copy(rest[i]); l.rotation.set(0,0,0); }); }
  return {pose,end,debug:{get skirt(){return skirt},where,get K(){return K},get F(){return F},L1,L2,SC}}; }
