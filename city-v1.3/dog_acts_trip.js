/* 小狗出門（12-24 10:09 家長同意的分鏡）：dogLeash 出門扣牽繩（家裡）、dogWrap 牽繩纏住了、dogRun 小狗遛市長（市民廣場）。引擎在 dog_play.js，出門和牽繩在 dog_trip.js。
   座標：dogLeash＝市長家庭院；另外兩個＝市民廣場（中心是行星雕塑，+z 往正前方）。m 市長、a Avery、d 小狗。
   家長：摸小狗時小狗一律用坐姿，不要躺下。 */
import * as THREE from 'three';
import { bark, happy, sym, blink, rub, T } from './dog_acts_a.js?v=1';
import { makeButterfly } from './vip_trike.js?v=xm1223';
const {sin,cos,PI,min,max,abs,hypot,atan2,acos}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t), bump=(a,l,t)=>t>a&&t<a+l?sin((t-a)/l*PI):0;
const FH=()=>globalThis.__dogShow();
/* 項圈後面 */
const collar=H=>H.head(0,-.085,-.085);
/* 手到項圈的一段繩子：slack 越大垂越多 */
const line=(a,b,slack)=>{ const d=a.distanceTo(b); return [a,...[.28,.55,.8].map(k=>{ const p=a.clone().lerp(b,k); p.y=max(.014,p.y-slack*sin(PI*k)*min(.16,d*.5)); return p; }),b]; };
const wave=(k,u,s=-1)=>{ const a=.45-.50*cos(u*8); return FH().front(k,s*(.105+.205*cos(a)),.455+.205*sin(a),.075); };

/* ===== 0 出門：扣上牽繩（12 秒） ===== */
const CLIP=7.0;
const leashAct={ seconds:12.2, at:[.30,-.20], leanMax:.36, assist:{m:.10},
  move:{m:[[.62,3.02,.75],[9.0,9.8,.62,3.02,.35,1]],a:[[.24,3.12,.95],[9.2,10.0,.24,3.12,.45,1]]},
  squat:{m:[[4.2,5.1,8.0,8.9,.80]],a:[[4.6,5.2,7.4,8.0,.28]]}, lean:{m:[[4.4,5.2,7.8,8.6,.05]],a:[]},
  face:{m:[[0,'smile'],[2.6,'laugh'],[4.4,'normal'],[7.2,'smile'],[9.6,'laugh'],[11.4,'normal']],a:[[0,'smile'],[2.6,'laugh'],[4.2,'smile'],[5.0,'laugh'],[7.4,'smile'],[9.6,'laugh'],[11.4,'normal']]},
  fx:{m:[],a:[]}, look:{m:[[0,'dog'],[9.4,'mate'],[10.8,null]],a:[[0,'dog'],[9.4,'mate'],[10.8,null]]},
  hands:{m:[[],[[.3,.8,[-.128,.235,-.045]],[1.0,1.5,t=>FH().front('m',-.10,.40+.030*sin(t*9)*W(1.4,1.7,3.4,3.8,t),.20)],[5.1,6.3,T(t=>FH().head(0,-.105,.055))],[7.7,8.6,t=>FH().front('m',-.12,.32,.10)]]],
         a:[[],[[4.9,5.3,t=>wave('a',t-4.9)],[7.2,7.7,null]]]},
  dog:{ start:[1.34,3.12,-1.75], move:[[1.34,3.12,-1.75],{t0:1.6,t1:3.4,curve:[[1.34,3.12],[1.12,3.26],[.905,3.245]],yaw:-2.20,turn:.2}], look:[[0,'m'],[9.6,null]],
    pose(t,s){ const P=s.P; P.sit=(1-E(1.2,1.6,t))+E(3.3,3.9,t)*(1-E(11.2,11.9,t)); bark(s,t,1.0,1); s.wag+=.16; s.wagF=11; happy(s,t,.8*W(3.6,4.0,10.8,11.4,t)); P.hp-=.08; } },
  after:ctl=>ctl.startTrip?.(),
  leash(t,H){ if(t<.75) return null; const a=H.palm('m',1), k=E(.75,1.1,t), c=collar(H); if(t<CLIP-.7){ /* 拿在手上晃 */ const q=E(5.0,6.3,t), w=.035*sin(t*8)*W(1.2,1.6,4.0,4.6,t); return [a,a.clone().add(V(w*.6,-.05*k,.012)),a.clone().add(V(w+.018,-.10*k,.020)),a.clone().add(V(w+.036,-.055*k,.026)),a.clone().add(V(.020,-.006-.02*q,.022))]; }
    const u=E(CLIP-.7,CLIP,t); return line(a,a.clone().add(V(.02,-.01,.02)).lerp(c,u),1*u); },
  props(){} };

/* ===== A 牽繩纏住了 =====
   繩子繞著兩人小腿的橢圓。角度：0＝左（市長那邊）、90 度＝前面、180＝右、270＝後面。小狗從左前方出發，走快一圈半，停在右前方（不擋住兩人） */
const CX=0, CZ=2.10, RX=.262, RZ=.108, DX=.50, DZ=.41, A0=.35, A1=PI*3-.42, WRAP=[4.2,17.4], UN=[28.6,41.8];
const at=(a,rx,rz,y=0)=>V(CX-cos(a)*rx,y,CZ+sin(a)*rz);
const loop=(a0,a1,n=26)=>Array.from({length:n+1},(_,i)=>{ const p=at(a0+(a1-a0)*i/n,DX,DZ); return [p.x,p.z]; });
const DOG0=at(A0,DX,DZ), DOG1=at(A1,DX,DZ);
/* 小狗現在繞到幾度（從位置算，來回兩趟都對） */
const wound=(H,t)=>{ const q=H.pos('d',t); let a=atan2((q.z-CZ)/DZ,-(q.x-CX)/DX); const w=t<WRAP[1]+.05?A0+(A1-A0)*E2((t-WRAP[0])/(WRAP[1]-WRAP[0])):t<UN[0]?A1:A1-(A1-A0)*E2((t-UN[0])/(UN[1]-UN[0])); while(a<w-PI) a+=2*PI; while(a>w+PI) a-=2*PI; return a; };
const E2=u=>max(0,min(1,u));
const wrapAct={ seconds:51.6, leanMax:.34, leanBack:.20, tiltMax:.17,
  hop:(k,t)=>.085*(bump(42.95,.42,t)+bump(43.65,.42,t)),
  move:{m:[[CX-.19,CZ,1.12],[17.9,18.7,CX-.19,CZ,.10,1],[46.4,47.2,CX-.19,CZ,.42,1]],a:[[CX+.19,CZ,-1.12],[18,18.8,CX+.19,CZ,-.10,1],[46.5,47.3,CX+.19,CZ,-.42,1]]},
  squat:{m:[[47.3,48.2,50.3,51.2,.62]],a:[[47.4,48.3,50.3,51.2,.55]]},
  /* 走不動：身體往前衝，被拉回來；再一起左搖右晃 */
  lean:{m:[[18.8,19.05,19.35,19.8,.30],[19.9,20.15,20.4,20.8,.24],[21.1,21.7,22.7,23.3,.09],[47.4,48.2,50.2,50.9,.08]],a:[[18.85,19.1,19.4,19.85,.30],[19.95,20.2,20.45,20.85,.24],[21.2,21.8,22.7,23.3,.09],[47.4,48.2,50.2,50.9,.08]]},
  tilt:{m:[[23.1,23.45,23.65,24.05,.15],[23.65,24.05,24.3,24.7,-.15],[24.3,24.7,24.9,25.3,.15],[24.9,25.3,25.5,26,-.13]],a:[[23.1,23.45,23.65,24.05,.15],[23.65,24.05,24.3,24.7,-.15],[24.3,24.7,24.9,25.3,.15],[24.9,25.3,25.5,26,-.13]]},
  face:{m:[[0,'smile'],[2.2,'sayA'],[2.9,'smile'],[4.4,'normal'],[8.2,'singOpen'],[9.4,'smile'],[13,'normal'],[18.9,'singOpen'],[20.5,'normal'],[23.1,'laugh'],[26.1,'smile'],[30.4,'singOpen'],[31.6,'smile'],[42.4,'laugh'],[45.6,'smile'],[48,'laugh'],[50.6,'normal']],
        a:[[0,'smile'],[4.6,'normal'],[8.6,'singOpen'],[9.8,'smile'],[13.2,'normal'],[18.95,'singOpen'],[20.5,'normal'],[23.1,'laugh'],[26.1,'smile'],[30.6,'singOpen'],[31.8,'smile'],[42.4,'laugh'],[45.6,'smile'],[48,'laugh'],[50.6,'normal']]},
  fx:{m:[[18.95,'startle'],[23.3,'laugh'],[42.8,'joystar',[]]],a:[[18.95,'startle'],[23.3,'laugh'],[42.8,'joystar',[0,1]]]},
  /* 抬頭看上面轉動的行星（在兩人中間上方，臉還是看得到），沒發現繩子 */
  look:{m:[[0,'mate'],[3.6,()=>V(.10,1.55,CZ+.35)],[17.8,()=>V(-.1,.5,CZ+2)],[20.7,()=>V(-.10,.05,CZ+.30)],[23.3,'mate'],[25.9,'dog'],[42.4,'mate'],[45.8,'dog']],
        a:[[0,'mate'],[3.8,()=>V(-.10,1.55,CZ+.35)],[17.9,()=>V(.1,.5,CZ+2)],[20.8,()=>V(.10,.05,CZ+.30)],[23.3,'mate'],[25.9,'dog'],[42.4,'mate'],[45.8,'dog']]},
  hands:{m:[[[18.8,19.1,t=>FH().front('m',.235,.46+.030*sin(t*15),.10)],[20.6,21.1,null],[23,23.4,t=>FH().front('m',.240,.44+.030*sin(t*10),.06)],[25.9,26.5,null],[48,48.8,T(t=>rub(FH(),-1,t,-.02,.50,.09))],[50.4,51.1,null]],
            [[.2,.8,t=>FH().front('m',-.115,.34,.13)],[18.8,19.1,t=>FH().front('m',-.200,.40+.020*sin(t*15),.13)],[20.6,21.1,t=>FH().front('m',-.115,.34,.13)],[23,23.4,t=>FH().front('m',-.215,.40+.030*sin(t*10),.09)],[25.9,26.5,t=>FH().front('m',-.115,.34,.13)],[47.3,48,t=>FH().front('m',-.13,.33,.12)]]],
         a:[[[18.85,19.15,t=>FH().front('a',.225,.46+.030*sin(t*15+1),.10)],[20.65,21.15,null],[23,23.4,t=>FH().front('a',.230,.44+.030*sin(t*10+1),.06)],[25.9,26.5,null]],
            [[18.85,19.15,t=>FH().front('a',-.225,.46+.030*sin(t*15+2),.10)],[20.65,21.15,null],[23,23.4,t=>FH().front('a',-.230,.44+.030*sin(t*10+2),.06)],[25.9,26.5,null],[48.2,49,T(t=>rub(FH(),1,t+.6,.02,.50,.09))],[50.4,51.1,null]]]},
  dog:{ start:[DOG0.x,DOG0.z,PI*.25],
    move:[[DOG0.x,DOG0.z,PI*.25],{t0:WRAP[0],t1:WRAP[1],curve:loop(A0,A1),yaw:PI*.5,turn:.03},[17.45,18.7,DOG1.x,DOG1.z,-PI*.62,1],{t0:UN[0],t1:UN[1],curve:loop(A1,A0),yaw:-PI*.5,turn:.03},{t0:43.4,t1:46.0,curve:[[DOG0.x,DOG0.z],[-.36,CZ+.40],[-.17,CZ+.42],[.0,CZ+.235]],yaw:.62,turn:.35}],
    look:[[0,'m'],[4.0,null],[18.3,'m'],[21.9,'a'],[25.5,'m'],[29,null],[42,'m'],[46.6,null]],
    pose(t,s){ const P=s.P; P.sit=(1-E(3.7,4.2,t))+W(18.7,19.3,28.8,29.35,t)+E(46.1,46.7,t); s.wag+=.14; s.wagF=9; happy(s,t,.75*W(5,5.6,15.6,16.4,t)); sym(s,t,'ask',26.2); P.ht+=.24*W(26,26.4,27.5,28.5,t); happy(s,t,.75*W(30.4,31,41,41.6,t)); blink(s,t,[20.3,22.7]);
      happy(s,t,W(47,47.6,53.4,54.4,t)); s.F.sleep=max(s.F.sleep,W(48.9,48.95,50.2,50.25,t)>.5?1:0); P.ht+=.07*sin(t*2.4)*W(48.4,48.9,50.4,51,t); sym(s,t,'heartOut',48.4); } },
  /* 牽繩：手 → 小腿的橢圓繞幾圈 → 小狗項圈。還沒繞到時就是直直一條 */
  leash(t,H){ const a=H.palm('m',1), c=collar(H), th=wound(H,t), r=RX/DX, out=acos(min(1,r))*.62, a0=PI*.36, a1=th-out, n=a1-a0; if(n<=.02) return line(a,c,.55);
    const k=E(0,.9,n), pts=[a], L=max(1,Math.ceil(n/.30)), low=x=>.088+.020*((x-a0)/(2*PI)); const f=at(a0,RX,RZ,low(a0)); pts.push(a.clone().lerp(f,.55).add(V(0,-.02*k,.02*k)));
    for(let i=0;i<=L;i++){ const x=a0+n*i/L, p=at(x,RX,RZ,low(x)); if(k<1){ const u=.35+.5*i/L, q=a.clone().lerp(c,u); p.lerp(q,1-k); } pts.push(p); }
    const e=pts[pts.length-1]; pts.push(e.clone().lerp(c,.5).add(V(0,-.022,0)),c); return pts; },
  after:ctl=>ctl.tripDone?.(), props(){} };

/* ===== D 小狗遛市長 =====
   三個排成一排繞雕塑一圈（順時鐘：左 → 後 → 右 → 前）。小跑步每秒約 .34（家長 10:09 同意）。 */
const R=1.50, ring=(from,to,n=20,r=R)=>Array.from({length:n+1},(_,i)=>{ const a=from+(to-from)*i/n; return [sin(a)*r,cos(a)*r]; });   // 角度 0＝正前面，負的往左
const dP=[[-.40,2.24],[-.72,1.98],...ring(-.68,-2*PI+.42),[.36,1.80],[-.04,2.02],[-.50,2.16]];
const mP=[[-.02,2.14],[-.40,2.06],[-.76,1.84],...ring(-.72,-2*PI+.52),[.52,1.68],[.24,1.96],[.06,2.10]];
const aP=[[.38,2.12],[.02,2.10],[-.42,2.00],[-.76,1.80],...ring(-.74,-2*PI+.72),[.78,1.62],[.56,1.94]];
const len=P=>{ const c=new THREE.CatmullRomCurve3(P.map(([x,z])=>V(x,0,z)),false,'centripetal'); c.arcLengthDivisions=400; return c.getLength(); };
const SP=.345, Ld=len(dP), Lm=len(mP), La=len(aP), D0=4.6, M0=5.0, A00=6.3, dT=Ld/SP*1.02, D1=D0+dT, M1=M0+Lm/SP*1.02, AT1=max(M1+.9,A00+La/SP*1.02);   // 照長度算時間，速度固定
const FALL=M1+.15, SIT=FALL+.75, PANT=SIT+.35, LAUGH=max(PANT+3.0,AT1+.5), PET=LAUGH+1.5, END=PET+8.6;
const flyAt=(H,t)=>{ /* 蝴蝶：從右邊飛過小狗面前，一路在牠前面，最後往上飛走 */ const q=H.pos('d',max(0,t)), f=V(sin(q.yaw),0,cos(q.yaw)), h=.30+.035*sin(t*5.2)+.02*sin(t*8.7); const lead=V(q.x,h,q.z).addScaledVector(f,.36+.05*sin(t*2.1));
  if(t<D0+.6){ const u=E(.5,3.4,t), p=V(.75-1.55*u,.52-.20*u+.03*sin(t*5),2.62+.02*sin(t*4)); return p.lerp(lead,E(D0-1.0,D0+.6,t)); }
  const g=E(D1-1.6,D1+2.2,t); return lead.add(V(-.35*g,1.15*g*g,-.10*g)); };
const running=(a,b)=>t=>W(a,a+.35,b-.5,b,t);
const jm=running(M0,M1), ja=running(A00,AT1), jd=running(D0,D1);
const runAct={ seconds:END, leanMax:.42, leanBack:.32, tiltMax:.12, assist:{m:.05,a:.10},
  jog:(k,t)=>k==='m'?jm(t):ja(t),
  move:{m:[[-.02,2.14,-1.15],{t0:M0,t1:M1,curve:mP,yaw:-1.05,turn:.02},[FALL-.05,FALL+.55,-.02,2.13,-.22,1]],
        a:[[.38,2.12,-1.35],{t0:A00,t1:AT1,curve:aP,yaw:-1.0,turn:.03},[LAUGH-.4,LAUGH+.3,.50,1.99,-.95,1],[PET+1.9,PET+3.0,.405,2.17,-.80,1]]},
  sit:{m:[[FALL+.30,SIT,END-2.3,END-1.2,1]]},
  squat:{a:[[PET+2.8,PET+3.6,END-2.0,END-1.1,.50]],m:[[FALL+.05,FALL+.35,FALL+.40,SIT,.45]]},
  /* 被拉著跑：身體往後仰；停下來煞不住往前踉蹌 */
  lean:{m:[[D0+.15,D0+.55,M1-.6,M1-.1,-.30],[M1-.25,M1+.1,FALL+.25,FALL+.6,.30],[FALL+.3,SIT,END-2.6,END-1.6,-.10]],a:[[A00,A00+.4,AT1-.5,AT1,.06],[PET+2.8,PET+3.6,END-2.2,END-1.4,.10]]},
  face:{m:[[0,'smile'],[1.6,'normal'],[D0+.3,'singOpen'],[D0+3,'normal'],[D0+6,'singOpen'],[D0+9,'normal'],[D0+13,'singOpen'],[D0+17,'normal'],[D0+21,'singOpen'],[M1,'singOpen'],[SIT,'singOpen'],[LAUGH,'laugh'],[LAUGH+1.7,'smile'],[PET+3.8,'laugh'],[END-1.4,'normal']],
        a:[[0,'smile'],[1.8,'singOpen'],[3.0,'smile'],[D0+.5,'singOpen'],[A00+3,'normal'],[A00+6,'singOpen'],[A00+9,'smile'],[A00+14,'singOpen'],[A00+18,'normal'],[AT1-1,'singOpen'],[LAUGH,'laugh'],[LAUGH+1.7,'smile'],[PET+4,'laugh'],[END-1.4,'normal']]},
  fx:{m:[[D0+.45,'startle'],[PANT,'pant','flip'],[LAUGH+.05,'laugh']],a:[[LAUGH+.05,'laugh']]},
  look:{m:[[0,'mate'],[1.4,t=>flyAt(FH(),t)],[D0+.2,'dog'],[SIT+.2,()=>V(-.35,.30,2.9)],[LAUGH-.4,'mate'],[PET,'dog'],[END-1.2,null]],a:[[0,'mate'],[1.4,t=>flyAt(FH(),t)],[D0+.4,'mate'],[PET+.2,'dog'],[END-1.2,null]]},
  hands:{m:[[[D0+.05,D0+.4,t=>FH().front('m',-.010,.40+.012*sin(t*17),.225)],[M1-.2,M1+.15,t=>FH().front('m',.23,.43,.12)],[FALL+.5,SIT+.2,t=>FH().front('m',.155,.20,.02)],[PET+3.4,PET+4.2,T(t=>rub(FH(),-1,t,-.02,.50,.09))],[END-2.3,END-1.6,null]],
            [[.2,.8,t=>FH().front('m',-.115,.34,.13)],[D0+.05,D0+.4,t=>FH().front('m',-.055,.385+.012*sin(t*17),.205)],[M1-.2,M1+.15,t=>FH().front('m',-.20,.42,.14)],[FALL+.5,SIT+.2,t=>FH().front('m',-.125,.235,.10)],[END-1.4,END-.8,t=>FH().front('m',-.115,.34,.13)]]],
         a:[[[A00+1.0,A00+1.4,t=>wave('a',t,1)],[A00+4.0,A00+4.5,null],[A00+11,A00+11.4,t=>wave('a',t,1)],[A00+14,A00+14.5,null],[A00+19,A00+19.4,t=>wave('a',t,1)],[A00+22,A00+22.5,null],[END-2.3,END-1.6,null]],[[PET+3.7,PET+4.5,T(t=>rub(FH(),1,t+.5,-.02,.50,.09))],[END-2.3,END-1.6,null]]]},
  dog:{ start:[dP[0][0],dP[0][1],-1.0], run:()=>0,
    move:[[dP[0][0],dP[0][1],-1.0],{t0:D0,t1:D1,curve:dP,yaw:-1.35,turn:.02},[D1+.2,D1+.9,dP[dP.length-1][0],dP[dP.length-1][1],-.35,1],{t0:PET-.2,t1:PET+3.0,curve:[dP[dP.length-1],[-.44,1.93],[-.10,1.79],[.16,1.93],[.20,2.33]],yaw:-.55,turn:.30}],
    look:[[0,t=>flyAt(FH(),t)],[D0,null],[D1+.1,t=>flyAt(FH(),t)],[D1+2.2,'m'],[PET-.1,null]],
    pose(t,s){ const P=s.P, j=jd(t); P.sit=(1-E(2.4,2.8,t))+W(D1+.05,D1+.55,PET-.7,PET-.25,t)+E(PET+2.9,PET+3.5,t); bark(s,t,3.2); P.bow+=.7*W(3.9,4.25,4.4,4.7,t); s.wag+=.16; s.wagF=11; happy(s,t,.9*j); P.hp-=.10*j;
      s.y+=.012*j*abs(sin(s.q.len*30)); happy(s,t,.8*W(D1+2.4,D1+2.9,PET-.8,PET-.3,t)); happy(s,t,W(PET+3.4,PET+3.9,END+1,END+2,t)); s.F.sleep=max(s.F.sleep,W(PET+4.9,PET+4.95,PET+6.1,PET+6.15,t)>.5?1:0); P.ht+=.07*sin(t*2.4)*W(PET+4.3,PET+4.8,END-2.2,END-1.6,t); sym(s,t,'heartOut',PET+4.4); } },
  leash(t,H){ const a=H.palm('m',1), tight=W(D0+.1,D0+.5,D1,D1+.5,t); return line(a,collar(H),1-.94*tight); },
  build(S,H,K){ const f=makeButterfly(); f.rotation.order='YXZ'; f.scale.setScalar(1.75); S.add(f); return {f}; },
  props(t,H,K,P){ const f=P.f, p=flyAt(H,t), n=flyAt(H,t+.06); f.visible=t>.3&&t<D1+2.6; f.position.copy(p); f.rotation.set(-.25,atan2(n.x-p.x,n.z-p.z),0); f.scale.setScalar(1.75*max(.001,E(.3,.8,t)*(1-E(D1+2.0,D1+2.6,t)))); const w=.25+.95*abs(sin(t*13)); f.w[0].rotation.z=w; f.w[1].rotation.z=-w; },
  after:ctl=>ctl.tripDone?.() };
export const RUN_TIMES={D0,D1,M0,M1,A00,AT1,FALL,SIT,PANT,LAUGH,PET,END};
export const PLAY_TRIP={dogLeash:leashAct,dogWrap:wrapAct,dogRun:runAct};
