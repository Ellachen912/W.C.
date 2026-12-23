/* 平常的下午茶 xTeaDay（市長的家 Lv4、Lv5，約 46 秒）。引擎在 vip_xmas_acts.js。
   家長 12-23：18:16 分鏡同意；18:43 方糖碗 2 號、夾子 A；19:17 並排坐在桌子後面，中間的聊天換成分餅乾（最早的版本 Avery 就會拿餅乾給市長）。
   茶壺、杯子、餅乾、方糖、夾子、湯匙都是桌上本來就擺著的那一個（spring/mayor.js 的 yard.teaSet()），拿起來、放回去，不會忽然變出來。
   東西照時間表走，手跟著東西走（手的目標＝東西的位置），所以不會抓空。舞台座標：原點＝桌子中間，+z 朝小朋友。 */
import * as THREE from 'three';
export const SEAT_X=.17, SEAT_Z=-.375, TEA_DAY_SEC=46.2;
const {PI,sin,cos,min,max,abs}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z), HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t), mix=(a,b,k)=>a+(b-a)*k;
const X=k=>k==='m'?-SEAT_X:SEAT_X, IN=k=>k==='m'?0:1, OUT=k=>1-IN(k), S1=k=>k==='m'?1:-1;   // S1：往對方那邊的方向（市長往右 +x、Avery 往左）
const body=(k,x,y,z)=>HH().S.worldToLocal(PP()[k].body.localToWorld(V(x,y,z)));
/* 一串位置：[開始, 到, 位置（向量或函式）, 中間抬多高] */
const track=(list,t)=>{ let p=null; for(const [a,b,to,arc] of list){ if(t<a&&p) break; const q=typeof to==='function'?to(t):to.clone(); if(!p){ p=q; continue; } const k=E(a,b,t); p=p.lerp(q,k); if(arc) p.y+=arc*sin(PI*k); } return p; };
const num=(list,t)=>{ let v=list[0][2]; for(const [a,b,to] of list.slice(1)){ if(t<a) break; v=mix(v,to,E(a,b,t)); } return v; };

/* ===== 時間表 ===== */
const POT={take:2.0,A:[3.5,5.3],own:[6.9,8.4],put:9.9};                                   // 倒 Avery 的、倒自己的
const CUP1={m:[10.9,11.4,12.2],a:[10.7,11.2,12.0]}, BLOW=[[12.3,12.6,13.0,13.2],[13.4,13.7,14.1,14.3]], SIP1=[14.6,15.3,16.4,17.1], DOWN1={m:[17.3,18.2],a:[17.4,18.3]};
const COOK={take:19.6,up:20.1,give:21.5,got:21.9,bites:[23.2,25.2]};                       // 分餅乾
const TA={take:26.9,pinch:27.7,lift:28.2,over:29.8,slip:30.5,plop:30.72,back:32.9};       // Avery 夾方糖，滑掉
const TM={take:34.4,pinch:35.1,lift:35.6,over:37.0,low:37.8,drop:38.1,back:39.5};         // 市長夾方糖，成功
const STIR={take:40.3,go:40.9,end:42.4,back:43.0};
const CL={take:43.7,up:44.2,meet:45.0,hit:45.3,mouth:46.4,off:47.5,down:48.8};            // 碰杯、喝一口、放好
const H0={}, home=n=>(H0[n]||V(0,.29,-.2)).clone();

/* ===== 茶壺 ===== 握把點＝grip；yaw：握把朝哪邊；tilt：往壺嘴那邊倒 */
const GRIP=V(.092,.064,0), TIP=V(-.085,.115,0);
const potYaw=t=>num([[0,0,PI/2],[2.5,3.5,PI-.55],[5.5,6.8,.62],[8.6,9.6,PI/2]],t), potTilt=t=>.62*W(POT.A[0]-.35,POT.A[0]+.05,POT.A[1]-.05,POT.A[1]+.35,t)+.62*W(POT.own[0]-.35,POT.own[0]+.05,POT.own[1]-.05,POT.own[1]+.35,t);
const potQ=t=>new THREE.Quaternion().setFromAxisAngle(V(0,1,0),potYaw(t)).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),potTilt(t)));
/* 倒的時候壺嘴要在杯子正上方 → 從壺嘴倒推握把 */
const gripFor=(c,yaw,tilt)=>{ const q=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),yaw).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,0,1),tilt)); const d=TIP.clone().sub(GRIP).applyQuaternion(q), n=V(d.x,0,d.z).normalize(); return c.clone().add(V(0,.083,0)).addScaledVector(n,-.010).sub(d); };
const potGrip=t=>{ const h=home('pot').add(GRIP.clone().applyAxisAngle(V(0,1,0),PI/2)), a=gripFor(home('a'),PI-.55,.62), b=gripFor(home('m'),.62,.62), up=h.clone().add(V(0,.075,0)), mid=a.clone().lerp(b,.5).add(V(0,.035,.02));
  return track([[0,0,h],[2.1,2.8,up],[2.8,3.5,a],[5.5,6.1,mid],[6.1,6.85,b],[8.7,9.3,up],[9.25,9.9,h]],t); };

/* ===== 杯子 ===== */
const sipW=(k,t)=>W(...SIP1,t)+W(CL.hit+.25,CL.mouth,CL.off,CL.off+.6,t), blowW=t=>BLOW.reduce((s,b)=>s+W(...b,t),0);
const chest=k=>t=>{ const s=sipW(k,t), g=k==='m', b=W(12.1,12.6,14.1,14.5,t); return body(k,k==='m'?-.030*(1-s):-(.052-.044*s),(g?.385:.372)+(g?.205:.215)*s+.030*b*(1-s),(g?.205:.212)+.024*s); };
const MEET=k=>V(-S1(k)*.0335-.002,.385,-.245), clinkOff=t=>.012*W(CL.meet-.1,CL.meet+.1,CL.hit-.16,CL.hit,t)+.010*W(CL.hit,CL.hit+.12,CL.hit+.15,CL.hit+.4,t);
const cupPos=(k,t)=>{ const h=home(k), u=h.clone().add(V(0,.05,-.01)), c=CUP1[k], d=DOWN1[k], o=k==='a'?.08:0;
  return track([[0,0,h],[c[0]+.05,c[1],u],[c[1]-.1,c[2],chest(k)],[d[0],d[0]+.6,u],[d[0]+.5,d[1],h],[CL.take+.05+o,CL.up+o,u],[CL.up-.05,CL.meet,t=>MEET(k).add(V(-S1(k)*clinkOff(t),0,0))],[CL.hit+.15,CL.hit+.75,chest(k)],[CL.down-1.2,CL.down-.5,u],[CL.down-.6,CL.down,h]],t); };
const held=(k,t)=>W(CUP1[k][1]-.1,CUP1[k][2],DOWN1[k][0],DOWN1[k][0]+.55,t)+W(CL.hit+.15,CL.hit+.75,CL.down-1.2,CL.down-.5,t);
const cupGrip=k=>t=>{ const a=PI-S1(k)*(.35+1.05*held(k,t)); return cupPos(k,t).add(V(sin(a)*.040,.023,cos(a)*.040)); };   // 平常手在杯子靠自己那邊；拿到胸前時在側面，不會擋在杯子和嘴巴中間

/* ===== 餅乾 ===== */
const biteK=t=>COOK.bites.reduce((s,b)=>max(s,W(b-.8,b-.1,b+.2,b+.75,t)),0);
const cookA=t=>track([[0,0,home('cookie').add(V(0,.004,-.030))],[COOK.take+.05,COOK.up,home('cookie').add(V(0,.05,-.045))],[COOK.up,COOK.give-.35,V(.070,.365,-.250)]],t);
const cookM=t=>{ const b=biteK(t); return body('m',-.020+.026*b,.395+.150*b,.170+.045*b); };
const cookiePos=t=>{ const a=cookA(t), g=E(COOK.up,COOK.give-.35,t), off=V(-.027*g,.006,.030*(1-g)), m=cookM(t); return a.add(off).lerp(m,E(COOK.got,COOK.got+.7,t)); };

/* ===== 夾子和方糖 ===== 夾子頂端＝top；夾子尖端在頂端下面 .058 */
const TL=.058, tongRot=t=>{ const w=W(TA.take+.1,TA.take+.5,TA.back-.45,TA.back,t)+W(TM.take+.1,TM.take+.5,TM.back-.45,TM.back,t); return {w,x:-.10*w,z:0}; };
const over=(k,h)=>home(k).add(V(0,.047+h,0));
const tipPath=t=>{ const c0=home('cube0').add(V(0,.003,0)), c1=home('cube1').add(V(0,.003,0)), sh=.004*sin(t*23)*W(TA.lift+.3,TA.lift+.7,TA.slip-.1,TA.slip,t)+.003*sin(t*19)*W(TM.lift+.3,TM.lift+.7,TM.low,TM.low+.2,t);
  const T0=home('tongs').add(V(0,-TL,0)), up=home('tongs').add(V(0,.03-TL,0));
  const p=track([[0,0,T0],[TA.take+.1,TA.take+.45,up],[TA.take+.4,TA.pinch-.05,c0],[TA.pinch+.12,TA.lift+.2,c0.clone().add(V(0,.06,0))],[TA.lift+.1,TA.over,over('a',.034)],[TA.plop+.75,TA.back-.45,up],[TA.back-.45,TA.back,T0],
    [TM.take+.1,TM.take+.45,up],[TM.take+.4,TM.pinch-.05,c1],[TM.pinch+.12,TM.lift+.2,c1.clone().add(V(0,.06,0))],[TM.lift+.1,TM.over,over('m',.040)],[TM.over,TM.low,over('m',.012)],[TM.drop+.15,TM.drop+.6,over('m',.040)],[TM.drop+.55,TM.back-.35,up],[TM.back-.45,TM.back,T0]],t); p.x+=sh; return p; };
const tongTop=t=>tipPath(t).add(V(0,TL,0)), tongGrip=k=>t=>tongTop(t).add(V(-S1(k)*.006,-.012,-.019));
const open=t=>.16*(W(TA.take+.4,TA.pinch-.2,TA.pinch,TA.pinch+.12,t)+W(TA.slip-.06,TA.slip,TA.back-.7,TA.back-.4,t)+W(TM.take+.4,TM.pinch-.2,TM.pinch,TM.pinch+.12,t)+W(TM.drop-.05,TM.drop+.05,TM.back-.7,TM.back-.4,t));

/* ===== 湯匙 ===== */
const stirP=(k,t)=>{ const a=(t-STIR.go)*5.4*S1(k); return home(k).add(V(.011*cos(a),.080,.011*sin(a)-.004)); };
const spoonPos=(k,t)=>{ const h=home('spoon'+k), o=k==='a'?.12:0; return track([[0,0,h],[STIR.take+.05+o,STIR.take+.45+o,home(k).add(V(0,.112,-.012))],[STIR.go-.25+o,STIR.go+o,t=>stirP(k,t)],[STIR.end+o,STIR.end+.3+o,home(k).add(V(0,.112,-.012))],[STIR.end+.28+o,STIR.back+o,h]],t); };
const spoonUp=(k,t)=>{ const o=k==='a'?.12:0; return W(STIR.take+.05+o,STIR.take+.45+o,STIR.end+.25+o,STIR.back+o,t); };
const spoonGrip=k=>t=>spoonPos(k,t).add(V(0,.022*spoonUp(k,t)+.006,-.012));

const clapHand=(s)=>t=>body('a',s*(.020+.052*(.5+.5*cos(t*13))),.395,.175);
const LAPA=[.070,.292,.115], LAPM=[-.085,.300,.110];
/* 伸手時上半身往前、屁股往前一點 */
const REACH={m:[[1.4,2.0,9.9,10.5,.16],[10.1,10.8,11.5,12.1,.32],[17.4,18.0,18.3,18.9,.30],[21.0,21.5,22.0,22.6,.27],[33.9,34.5,35.7,36.6,.34],[35.7,36.6,38.6,39.2,.14],[38.6,39.2,39.5,40.0,.30],[40.0,40.5,42.9,43.3,.30],[42.9,43.5,43.9,44.6,.32],[44.0,44.7,45.4,45.9,.24],[47.7,48.4,48.9,49.4,.30]],
  a:[[10.0,10.6,11.4,12.0,.42],[17.5,18.1,18.4,19.0,.36],[18.9,19.5,20.1,20.7,.54],[20.5,21.0,21.9,22.5,.27],[26.4,27.0,28.3,29.2,.36],[28.3,29.2,32.9,33.4,.18],[40.1,40.6,43.0,43.4,.36],[42.9,43.5,43.9,44.6,.40],[44.0,44.7,45.4,45.9,.26],[47.5,48.1,49.0,49.5,.42]]};
/* 上半身往前彎時，屁股會跟著往前跑、離開椅子 → 往後補回來，屁股留在椅墊上 */
const hipBack=(k,t)=>{ let w=0; for(const [a,b,c,d,v] of REACH[k]) w+=v*W(a,b,c,d,t); return -.92*(k==='m'?.112:.108)*sin(min(.55,w)); };
const END=49.6;
export const teaDayAct={ sit:true, legsKeep:true, leanMax:.55, seconds:END, rate:1.08,
  move:{m:[[X('m'),SEAT_Z,0]],a:[[X('a'),SEAT_Z,0]]}, slide:(k,t)=>[0,hipBack(k,t)], lean:REACH,
  twist:{m:[[2.8,3.4,5.4,6.2,.10],[21.2,21.7,22.0,22.6,.16],[33.9,34.5,36.4,37.2,.14],[43.9,44.6,45.4,45.9,.14]],a:[[18.9,19.5,20.1,20.7,.35],[21.0,21.4,21.9,22.5,-.18],[26.4,27.0,28.4,29.0,-.12],[43.9,44.6,45.4,45.9,-.14]]},
  nod:{m:[[24.2,24.45,24.55,24.8,.12],[26.0,26.25,26.35,26.6,.12]]},
  face:{m:[[0,'smile'],[1.6,'normal'],[5.6,'smile'],[6.6,'normal'],[8.8,'smile'],[14.5,'normal'],[17.0,'smile'],[21.6,'laugh'],[22.5,'smile'],[23.0,'normal'],[26.0,'smile'],[28.4,'normal'],[30.7,'singOpen'],[31.9,'smile'],[33.0,'laugh'],[34.3,'normal'],[38.3,'smile'],[40.4,'normal'],[42.6,'smile'],[45.2,'laugh'],[46.1,'normal'],[47.6,'smile']],
        a:[[0,'smile'],[2.4,'normal'],[5.4,'smile'],[12.2,'blow'],[14.4,'normal'],[17.0,'smile'],[19.2,'normal'],[20.6,'smile'],[21.6,'laugh'],[22.5,'smile'],[26.6,'normal'],[30.7,'singOpen'],[31.9,'smile'],[33.0,'laugh'],[34.4,'smile'],[36.0,'normal'],[38.2,'laugh'],[39.8,'smile'],[40.5,'normal'],[42.6,'smile'],[45.2,'laugh'],[46.1,'normal'],[47.6,'smile']]},
  /* 家長同意的符號：喝到、吃到＝美味；方糖滑掉＝小嚇一跳；互看＝大笑；碰杯＝星光 */
  fx:{m:[[16.2,'yummy'],[25.45,'yummy'],[TA.plop+.04,'startle',[1]],[33.0,'laugh'],[CL.hit,'star']],a:[[16.2,'yummy'],[TA.plop+.04,'startle',[0]],[33.0,'laugh'],[CL.hit,'star']]},
  look:{m:[[0,'mate'],[1.4,()=>home('pot').add(V(0,.06,0))],[3.2,()=>home('a')],[5.6,'mate'],[6.5,()=>home('m')],[8.7,()=>home('pot').add(V(0,.06,0))],[10.2,'mate'],[10.8,t=>cupPos('m',t)],[12.3,'mate'],[14.5,null],[16.6,'mate'],[17.4,t=>cupPos('m',t)],[18.4,'mate'],[20.8,t=>cookiePos(t)],[21.9,'mate'],[23.0,null],[25.4,'mate'],[27.0,t=>tipPath(t)],[31.0,()=>home('a').add(V(0,.03,0))],[32.4,'mate'],[34.1,t=>tipPath(t)],[38.5,'mate'],[39.3,t=>tipPath(t)],[40.2,()=>home('m')],[42.3,'mate'],[43.5,t=>cupPos('m',t)],[44.7,'mate'],[46.1,null],[47.6,'mate'],[48.0,t=>cupPos('m',t)],[49.1,'mate']],
        a:[[0,'mate'],[1.8,()=>home('pot').add(V(0,.10,0))],[3.3,()=>home('a')],[5.7,'mate'],[6.8,()=>home('m')],[8.8,'mate'],[10.6,t=>cupPos('a',t)],[14.4,null],[16.6,'mate'],[17.5,t=>cupPos('a',t)],[18.4,'mate'],[19.0,t=>cookiePos(t)],[20.7,'mate'],[26.4,t=>tipPath(t)],[31.0,()=>home('a').add(V(0,.03,0))],[32.6,'mate'],[34.7,t=>tipPath(t)],[38.5,'mate'],[40.2,()=>home('a')],[42.3,'mate'],[43.5,t=>cupPos('a',t)],[44.7,'mate'],[46.1,null],[47.6,'mate'],[48.1,t=>cupPos('a',t)],[49.2,'mate']]},
  hands:{m:[[[1.3,2.05,potGrip],[9.95,10.9,cupGrip('m')],[18.25,18.8,null],[20.9,21.6,t=>cookM21(t)],[25.5,26.0,null],[33.7,34.4,tongGrip('m')],[39.55,40.3,spoonGrip('m')],[43.02,43.7,cupGrip('m')],[48.85,49.4,null]],
            [[.3,.9,LAPM],[49.0,49.5,null]]],
         a:[[[.3,.9,LAPA],[38.1,38.4,clapHand(1)],[39.7,40.1,LAPA],[49.0,49.5,null]],
            [[10.1,10.7,cupGrip('a')],[18.35,19.6,cookGripA],[22.0,22.6,null],[26.1,26.9,tongGrip('a')],[32.95,33.5,null],[38.1,38.4,clapHand(-1)],[39.7,40.42,spoonGrip('a')],[43.14,43.8,cupGrip('a')],[48.9,49.45,null]]]},
  build(S,H,K){ const P=H.yard?.teaSet?.(); if(!P) return {}; S.updateMatrixWorld(true); P.tea.userData.inUse=true;
    const all={pot:P.pot,m:P.mugs[0],a:P.mugs[1],cookie:P.cookie,cube0:P.cubes[0],cube1:P.cubes[1],tongs:P.tongs,spoonm:P.spoons[0],spoona:P.spoons[1]};
    for(const n in all){ const o=all[n]; o.userData.teaHome??={p:o.position.clone(),q:o.quaternion.clone()}; o.position.copy(o.userData.teaHome.p); o.quaternion.copy(o.userData.teaHome.q); H0[n]=S.worldToLocal(P.tea.localToWorld(o.position.clone())); }
    const tea=K.M(0xffd252,.35); const R={P,all}; R.stream=K.put(S,new THREE.CylinderGeometry(.0042,.0032,1,10),tea); R.stream.visible=false;
    R.splash=K.puff(S,9,g=>K.oval(g,tea,0,0,0,.0052)); R.crumb=K.puff(S,7,g=>K.oval(g,0xc4783c,0,0,0,.0030));
    R.half=K.group(S); K.put(R.half,new THREE.CylinderGeometry(.026,.026,.012,20,1,false,.95,PI*2-1.9),0xd78a4d); for(const a of [3.2,4.2,5.4]) K.oval(R.half,0x6c402c,.014*sin(a),.007,.014*cos(a),.0032);
    const wm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,depthWrite:false}); R.steam=[0,1].map(()=>[0,1,2].map(()=>{ const o=K.put(S,new THREE.SphereGeometry(.009,10,8),wm); o.castShadow=false; o.visible=false; return o; })); return R; },
  props(t,H,K,R){ if(!R.P) return; const {P,all}=R, S=H.S, tm=P.tea, put=(o,p)=>o.position.copy(tm.worldToLocal(S.localToWorld(p.clone())));
    /* 茶壺：握把在手上 */
    const q=potQ(t); all.pot.quaternion.copy(q); const po=potGrip(t).sub(GRIP.clone().applyQuaternion(q)); put(all.pot,po);
    const pour=[[POT.A,'a'],[POT.own,'m']].map(([w,k])=>[W(w[0],w[0]+.15,w[1]-.12,w[1]+.05,t),k,w]); R.stream.visible=false;
    for(const [w,k] of pour) if(w>.02){ const tip=po.clone().add(TIP.clone().applyQuaternion(q)), c=cupPos(k,t).add(V(0,.044,0)), a=tip.clone(), b=V(mix(tip.x,c.x,.75),c.y,mix(tip.z,c.z,.75)), d=b.clone().sub(a), L=d.length(); R.stream.visible=true; R.stream.position.copy(a).addScaledVector(d,.5); R.stream.scale.set(w,L,w); R.stream.quaternion.setFromUnitVectors(V(0,-1,0),d.normalize()); }
    ['m','a'].forEach((k,i)=>{ const o=all[k], w=k==='a'?POT.A:POT.own, s=sipW(k,t), full=E(w[0]+.1,w[1],t)*(1-.35*E(SIP1[1],SIP1[2],t))*(1-E(CL.mouth-.1,CL.off,t)); put(o,cupPos(k,t)); o.quaternion.setFromAxisAngle(V(1,0,0),-.62*s); const top=P.teaTop[i]; top.visible=full>.03; top.scale.setScalar(.35+.65*full);
      /* 熱氣：剛倒好的時候 */ const on=W(w[1]-.3,w[1]+.5,SIP1[0]-.9,SIP1[0]-.2,t); R.steam[i].forEach((m,j)=>{ const u=(t*.42+j/3)%1; m.visible=on>.02; m.position.copy(cupPos(k,t)).add(V(.011*sin(5*u+j),.058+u*.085,0)); m.scale.setScalar(on*(.35+.55*sin(u*PI))); }); });
    /* 餅乾：桌上那一塊，咬第一口才換成缺一角的 */
    { const [b1,b2]=COOK.bites, p=cookiePos(t), up=W(COOK.take+.1,COOK.up,99,100,t), b=biteK(t); all.cookie.visible=t<b1; put(all.cookie,p); all.cookie.rotation.set(up*(1.05+.35*b),0,0); R.half.visible=t>=b1&&t<b2; R.half.position.copy(p); R.half.rotation.set(1.05+.35*b,0,0); const nb=t>=b2?b2:t>=b1?b1:99; R.crumb.at(t-nb,p.clone().add(V(0,.01,.006)),{v:.07,g:.7,life:.6}); }
    /* 夾子、方糖 */
    { const r=tongRot(t), hq=all.tongs.userData.teaHome.q; put(all.tongs,tongTop(t)); all.tongs.quaternion.copy(hq).slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.10,0,0)),min(1,r.w)); const o=open(t); P.legs[0].rotation.z=-o; P.legs[1].rotation.z=o;
      const tip=tipPath(t), c0=all.cube0, c1=all.cube1, u=t-TA.slip, fall=over('a',.034); 
      if(t<TA.pinch+.12) put(c0,home('cube0')); else if(u<0) put(c0,tip.clone().add(V(0,-.003,0))); else put(c0,V(fall.x+.012*min(1,u/.22),fall.y-.003-.5*2.6*u*u,fall.z)); c0.visible=t<TA.plop; c0.rotation.z=u>0?6*u:0;
      if(t<TM.pinch+.12) put(c1,home('cube1')); else if(t<TM.drop) put(c1,tip.clone().add(V(0,-.003,0))); else put(c1,over('m',.009-.02*E(TM.drop,TM.drop+.3,t))); c1.visible=t<TM.drop+.28;
      R.splash.at(t-TA.plop,home('a').add(V(.008,.052,0)),{v:.20,g:1.5,life:.62,up:.30}); }
    /* 湯匙：躺在桌上 → 直著拿，在杯子裡攪 */
    for(const k of ['m','a']){ const o=all['spoon'+k], w=spoonUp(k,t); put(o,spoonPos(k,t)); o.quaternion.copy(o.userData.teaHome.q).slerp(new THREE.Quaternion().setFromEuler(new THREE.Euler(-.22,0,-S1(k)*.10)),w); } },
  actor(k,t,A,H,K){ A.head.rotation.x+=-.11*sipW(k,t)+(k==='a'?.09*blowW(t):0)+(k==='m'?.10*biteK(t)+.03*W(23.4,23.6,24.1,24.3,t)*sin(t*15)+.03*W(25.4,25.6,25.9,26.1,t)*sin(t*15):0); },
  end(H){ const R=H.props; if(R?.P){ for(const o of Object.values(R.all)){ o.position.copy(o.userData.teaHome.p); o.quaternion.copy(o.userData.teaHome.q); o.visible=true; } R.P.teaTop.forEach(d=>d.visible=false); R.P.legs.forEach(l=>l.rotation.z=0); R.P.tea.userData.inUse=false; } for(const A of Object.values(PP())) A.out.obj.children[0].position.x=A.out.obj.children[0].position.z=0; }
};
function cookGripA(t){ return cookA(t); }
/* 市長先伸手等在 Avery 的手旁邊，接到以後跟著餅乾走 */
function cookM21(t){ return V(.016,.367,-.250).lerp(cookM(t).add(V(.022,-.006,-.004)),E(COOK.got,COOK.got+.7,t)); }
