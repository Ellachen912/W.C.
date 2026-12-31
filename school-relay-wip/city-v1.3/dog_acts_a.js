/* 小狗一起玩 1～3（12-23 家長同意的分鏡）：dogFetch 撿球「給誰呢？」、dogSnack 點心時間「等一下喔」、dogTug 拔河「誰的力氣大？」。引擎在 dog_play.js。
   座標＝市長家庭院（x 右、z 往大門）；m 市長、a Avery、d 小狗。 */
import * as THREE from 'three';
const {sin,cos,PI,min,max,abs,hypot,atan2}=Math, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const E=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b), W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t), bump=(a,l,t)=>t>a&&t<a+l?sin((t-a)/l*PI):0;
/* ---------- 小狗常用的樣子 ---------- */
export const bark=(s,t,a,sit=0)=>{ const b=bump(a,.26,t)+bump(a+.34,.26,t); s.F.open=max(s.F.open,.85*Math.pow(b,.6)); s.P.hp-=.20*b; s.y+=.020*b*(1-sit); if(t>=a&&t<a+1.3) s.sym=['woof',t-a]; };
export const happy=(s,t,w)=>{ s.F.open=max(s.F.open,w*(.80+.10*sin(t*11))); s.F.tongue=max(s.F.tongue,w); s.P.hp+=.014*w*sin(t*11); s.wag+=.18*w; s.wagF=max(s.wagF,7+5*w); };
export const sym=(s,t,k,a)=>{ if(t>=a&&t<a+(k.startsWith('heart')?2.8:1.9)) s.sym=[k,t-a]; };
export const blink=(s,t,list)=>{ for(const a of list) s.F.sleep=max(s.F.sleep,W(a,a+.07,a+.12,a+.20,t)>.5?1:0); };
/* 摸小狗的背：手掌貼著背輕輕前後滑（小狗身體的座標，會跟著小狗的姿勢動） */
export const rub=(H,side,t,z=-.02,y=.505,x=.085,sp=2.6)=>H.body(side*(x+.012*sin(t*sp*.7)),y,z+.055*sin(t*sp)).add(V(0,.006,0));
/* 真的要碰到的手（自動檢查會量有沒有碰到） */
export const T=f=>{ const g=t=>f(t); g.touch=1; return g; };
/* 兩人一起跳一下（道具在落地那一刻出現／收走；人跳，不是道具跳）：開始、結束的起跳時間 */
export const jump=(t,list,h=.085)=>{ for(const a of list) if(t>a&&t<a+.42) return h*sin(PI*(t-a)/.42); return 0; };
export const UPH=i=>[i*.16,.52,.10];
/* 拋物線 */
const arc=(a,b,u,h)=>a.clone().lerp(b,u).add(V(0,4*h*u*(1-u),0));

/* ===== 1 撿球 ===== */
const BALL=.036;
const BP=t=>FH().props.ball.position.clone();
const TH1=8.00, TH2=28.70, GOT=22.25, TH3=36.00;   // 市長丟、Avery 丟、小狗把球交給 Avery、市長再丟一次
const LAND=V(1.03,BALL,3.73), M1=[1.10,2.72];   // 球落在前面的草地；市長走過去等的地方
/* 12-23 14:07～14:11 家長重新分鏡：前段強調「應該給市長，卻給 Avery」。小狗先走到市長面前、把頭一撇不給，叼著球繞市長一圈，再走去給 Avery。
   Avery 遠遠揮手、小狗汪汪回應（不走過去、不擊掌）；Avery 不摀嘴、不指自己，只有驚訝的嘴型；市長不攤手，笑就好 */
/* 14:23 家長：最後市長再丟一次，小狗撿回來直接給市長；結尾兩人撒小花、小狗撒愛心（不蹲下摸）。球很小，開頭和結尾不用跳一下，從口袋拿出來、放回口袋 */
const PKT=[-.128,.235,-.045];
const fetchAct={ seconds:46.8, stretch:[[11.2,12.9,.4],[14.8,21.3,1.6],[39.4,41.7,.4]], hop:(k,t)=>.045*(bump(30.05,.36,t)+bump(30.5,.36,t)+bump(43.4,.36,t)+bump(43.85,.36,t))+(k==='a'?.035*(bump(1.95,.34,t)+bump(3.75,.34,t)):0), at:[.14,-.62], leanMax:.42, assist:{m:.05,a:.09},
  move:{m:[[.86,2.70,.95],[1.7,2.4,.86,2.70,.45,1],[4.2,4.9,.86,2.70,.95,1],[6.5,7.2,.86,2.70,.20,1],[10.0,11.5,M1[0],M1[1],.20,1],[14.9,16.0,M1[0],M1[1],-.75,1],[17.0,18.6,M1[0],M1[1],1.15,1],[19.6,21.2,M1[0],M1[1],-.35,1],[24.4,25.8,.86,2.70,.40,1],[29.5,30.4,.86,2.70,.62,1],[34.4,35.1,.86,2.70,.20,1],[40.6,41.5,.86,2.70,.60,1],[42.8,43.6,.86,2.70,.42,1]],
        a:[[.64,3.07,1.30],[1.3,1.9,.64,3.07,.72,1],[4.6,5.4,.64,3.07,1.70,1],[7.8,8.6,.64,3.07,.55,1],[10.6,11.6,.64,3.07,.85,1],[15.0,16.0,.60,3.09,.85,1],[20.8,21.6,.690,3.075,1.50,1],[23.3,24.0,.64,3.07,1.50,1],[36.0,36.8,.64,3.07,.60,1],[39.6,40.6,.64,3.07,1.35,1],[42.8,43.6,.64,3.07,.85,1]]},
  squat:{m:[[11.3,12.2,14.8,15.7,.80],[31.0,31.9,33.7,34.4,.30],[40.8,41.7,42.4,43.1,.30]],a:[[21.4,22.0,22.7,23.3,.45]]},
  lean:{m:[[6.8,7.4,7.8,8.0,-.12],[7.85,8.15,8.5,9.1,.24],[13.2,13.7,14.1,14.6,.12],[20.6,21.2,22.4,23.2,.10],[25.9,26.5,27.4,28.0,.13],[34.9,35.4,35.8,36.0,-.12],[35.85,36.15,36.5,37.1,.24]],a:[[1.9,2.3,4.0,4.5,.08],[21.6,22.1,22.5,23.1,.22],[27.8,28.3,28.5,28.65,-.10],[28.5,28.8,29.1,29.7,.18]]},
  tilt:{a:[0,1,2].map(i=>[1.95+i*.79,2.25+i*.79,2.4+i*.79,2.74+i*.79,-.09])},
  headTilt:{m:[],a:[[2.0,2.3,2.8,3.1,.10],[3.6,3.9,4.2,4.5,-.08]]},
  face:{m:[[0,'normal'],[1.0,'singOpen'],[1.9,'smile'],[3.1,'laugh'],[4.4,'normal'],[4.8,'singOpen'],[6.0,'normal'],[8.2,'smile'],[11.4,'singOpen'],[12.4,'laugh'],[13.75,'singOpen'],[14.9,'normal'],[16.4,'singOpen'],[17.4,'normal'],[23.6,'laugh'],[25.4,'normal'],[29.6,'laugh'],[31.3,'smile'],[34.1,'laugh'],[35.3,'normal'],[36.2,'smile'],[40.8,'singOpen'],[42.2,'laugh'],[45.4,'smile']],
        a:[[0,'normal'],[1.7,'singOpen'],[2.8,'smile'],[3.7,'laugh'],[4.9,'normal'],[8.2,'singOpen'],[9.0,'smile'],[11.6,'laugh'],[13.75,'singOpen'],[14.7,'laugh'],[20.5,'singOpen'],[22.45,'laugh'],[25.4,'smile'],[27.5,'normal'],[29.0,'singOpen'],[29.7,'laugh'],[32.9,'smile'],[36.1,'singOpen'],[37.0,'smile'],[42.2,'laugh'],[45.4,'smile']]},
  fx:{m:[[21.0,'ask'],[23.7,'laugh'],[43.5,'flower',3]],a:[[23.75,'laugh'],[43.5,'flower',3]]},
  look:{m:[[0,'dog'],[1.1,BP],[1.9,'mate'],[2.9,'dog'],[4.7,BP],[5.4,'dog'],[7.9,BP],[9.4,'dog'],[22.5,'mate'],[24.6,'dog'],[28.6,BP],[29.9,'dog'],[34.2,BP],[37.4,'dog'],[44.2,'mate'],[45.2,'dog']],
        a:[[0,'dog'],[1.1,BP],[1.6,'dog'],[6.9,BP],[9.4,'dog'],[14.1,'mate'],[15.0,'dog'],[22.6,BP],[23.6,'mate'],[25.0,'dog'],[28.7,BP],[29.9,'dog'],[34.4,BP],[37.4,'dog'],[44.2,'mate'],[45.2,'dog']]},
  hands:{m:[[[11.6,12.3,t=>FH().front('m',.085,.37,.28)],[13.15,13.75,t=>reach(1,t)],[13.9,14.1,t=>FH().front('m',.030,.40,.34)],[14.9,15.6,t=>FH().front('m',.10,.39,.24)],[18.6,19.4,null],[20.4,21.0,t=>FH().front('m',.075,.42,.28)],[22.4,23.1,null],[29.7,30.05,t=>clap('m',1,t)],[31.25,32.0,t=>FH().front('m',.050,.42,.215)],[34.3,35.0,null],[41.0,41.8,t=>FH().front('m',.050,.42,.215)],[42.9,43.5,null]],
            [[0,.12,PKT],[.75,1.45,[-.10,.38,.21]],[4.5,4.9,t=>FH().front('m',-.10+.035*sin(t*9),.53+.012*sin(t*18),.21)],[6.2,6.7,[-.11,.36,.18]],[6.9,7.5,[-.20,.52,-.10]],[7.75,8.02,[-.09,.52,.24]],[8.7,9.4,null],[11.6,12.3,t=>FH().front('m',-.085,.37,.28)],[13.15,13.75,t=>reach(-1,t)],[13.9,14.1,t=>FH().front('m',-.030,.40,.34)],[14.9,15.6,t=>FH().front('m',-.10,.39,.24)],[18.6,19.4,null],[20.4,21.0,t=>FH().front('m',-.075,.42,.28)],[22.4,23.1,null],[29.7,30.05,t=>clap('m',-1,t)],[31.25,32.0,T(t=>FH().front('m',-.040,.42,.215))],[34.2,34.6,t=>FH().front('m',-.10+.035*sin(t*9),.53+.012*sin(t*18),.21)],[34.95,35.5,[-.20,.52,-.10]],[35.75,36.02,[-.09,.52,.24]],[36.8,37.5,null],[41.0,41.8,T(t=>FH().front('m',-.040,.42,.215))],[42.9,43.4,t=>FH().front('m',-.17,.60+.010*sin(t*9),.14)],[44.9,45.7,PKT],[46.1,46.6,null]]],
         a:[[[11.7,12.05,t=>clapA(1,t)],[13.4,13.9,null],[21.5,22.15,T(t=>take(1))],[22.6,23.2,[.050,.42,.195]],[27.0,27.5,null],[29.7,30.05,t=>clapA(1,t)],[33.7,34.3,null],[42.4,42.75,t=>clapA(1,t)],[45.6,46.2,null]],
            [[1.55,1.95,t=>bigWave('a',t-1.55)],[4.3,4.8,null],[11.7,12.05,t=>clapA(-1,t)],[13.4,13.9,null],[21.5,22.15,T(t=>take(-1))],[22.6,23.2,[-.050,.42,.195]],[27.0,27.5,[-.10,.40,.18]],[27.7,28.25,[-.19,.47,-.06]],[28.45,28.72,[-.07,.52,.22]],[29.55,29.9,t=>clapA(-1,t)],[33.7,34.3,null],[42.4,42.75,t=>clapA(-1,t)],[45.6,46.2,null]]]},
  dog:{ start:[1.32,3.06,-2.15],
    move:[[1.32,3.06,-2.15],[1.0,1.7,1.34,3.05,-1.75,1],[4.4,5.1,1.32,3.05,-2.2,1],{t0:8.2,t1:10.0,curve:[[1.32,3.05],[1.27,3.24],[1.14,3.38],[1.045,3.505]],yaw:-.03,turn:.34},{t0:11.2,t1:12.9,curve:[[1.045,3.505],[1.16,3.60],[1.27,3.50],[1.235,3.33],[1.20,3.16]],yaw:-2.95,turn:.34},[13.05,13.5,1.185,3.120,-2.95,1],[13.75,14.2,1.205,3.165,-2.90,1],
      {t0:14.8,t1:21.3,curve:[[1.205,3.165],[1.02,3.06],[.845,2.90],[.775,2.68],[.85,2.44],[1.08,2.31],[1.33,2.38],[1.48,2.60],[1.48,2.86],[1.36,3.06],[1.20,3.135],[1.065,3.130]],yaw:-1.60,turn:.10},[22.9,23.7,1.13,3.135,-1.60,1],
      [26.5,27.6,1.24,3.115,-1.60,1],[30.8,31.8,1.085,3.020,-2.50,1],{t0:36.2,t1:38.3,curve:[[1.085,3.020],[1.22,3.13],[1.19,3.36],[1.045,3.505]],yaw:-.03,turn:.49},{t0:39.4,t1:41.7,curve:[[1.045,3.505],[1.16,3.60],[1.25,3.48],[1.18,3.24],[1.090,3.030]],yaw:-2.55,turn:.30},[42.7,43.4,1.120,3.075,-.40,1]],
    look:[[0,'m'],[.9,BP],[2.45,'a'],[4.4,'m'],[5.1,BP],[9.9,null],[11.9,'m'],[13.7,null],[15.6,null],[20.7,'a'],[26.5,null],[27.1,BP],[29.7,'a'],[30.9,'m'],[34.2,BP],[36.05,null],[40.4,'m'],[42.8,null],[44.0,'m'],[45.0,'a']],
    pose(t,s,H){ const P=s.P;
      P.sit=1-E(4.4,4.9,t); s.wagF=11;
      /* Avery 遠遠揮手 → 轉頭看她、尾巴搖起來、汪汪回應 */ s.wag+=.22*W(2.5,2.8,6.8,7.4,t); bark(s,t,3.05,1); happy(s,t,W(3.75,4.0,4.5,4.9,t)); P.ht+=.12*W(2.5,2.8,3.0,3.2,t);
      /* 市長晃球：趴低搖屁股 */ P.bow+=.95*W(5.1,5.6,6.8,7.4,t); P.hp-=.25*W(5.1,5.6,6.7,7.2,t);
      /* 叼起來，得意地搖尾巴 */ P.bow+=1.0*W(9.95,10.35,10.65,11.05,t); P.hp+=.62*W(9.95,10.35,10.65,11.05,t); s.F.open=max(s.F.open,.95*W(10.1,10.35,10.5,10.65,t),.62*W(10.5,10.7,GOT+.05,GOT+.25,t)); s.wag+=.26*W(10.9,11.2,22.4,22.9,t); s.wagF=max(s.wagF,13*W(10.9,11.2,22.4,22.9,t));
      /* 往前遞一點 → 把頭一撇，不給 */ P.hp+=.06*W(13.05,13.4,13.65,13.75,t); { const w=W(13.66,13.86,14.55,14.95,t); P.hy+=1.05*w; P.hp-=.22*w; P.ht-=.12*w; }
      /* 抬著頭得意地繞市長一圈 */ P.hp-=.13*W(14.9,15.4,20.8,21.3,t);
      /* 直接交給 Avery，再得意地坐下 */ P.hp-=.10*W(21.0,21.4,22.4,22.7,t); P.sit+=W(23.5,24.0,26.1,26.5,t); happy(s,t,W(22.7,23.0,26.1,26.5,t)); P.ht+=.16*W(23.3,23.7,24.3,24.6,t);
      /* 坐著伸手討：再丟一次嘛 */ { const w=W(24.4,24.8,25.9,26.3,t); s.G.FL-=w*(1.12+.20*sin((t-24.4)*8.5)); P.hp-=.08*w; }
      /* 跳起來接球 */ const j=min(1,max(0,(t-29.22)/.74)), a=sin(PI*j); s.y+=.155*a; P.hp-=.30*W(28.9,29.25,29.6,29.9,t); P.bow+=.30*W(28.85,29.1,29.2,29.28,t); s.G.FL-=.55*a; s.G.FR-=.55*a; s.G.BL+=.62*a; s.G.BR+=.62*a; s.F.open=max(s.F.open,1.0*W(29.15,29.35,29.56,29.66,t),.62*W(29.54,29.7,33.3,33.6,t));
      P.hp-=.10*W(32.7,33.1,33.5,33.9,t);
      /* 市長再丟一次：興奮地趴低 → 跑去咬 → 這次直接給市長 */ P.bow+=.75*W(34.3,34.7,35.4,35.9,t); s.wag+=.2*W(34.1,34.5,36.0,36.5,t); P.bow+=1.0*W(38.25,38.65,38.95,39.35,t); P.hp+=.62*W(38.25,38.65,38.95,39.35,t); s.F.open=max(s.F.open,.95*W(38.4,38.65,38.8,38.95,t),.62*W(38.8,39.0,42.1,42.3,t)); P.hp-=.10*W(41.2,41.6,42.2,42.6,t);
      /* 坐在前面開心笑，撒愛心 */ P.sit+=E(43.1,43.6,t); happy(s,t,W(42.5,42.9,47,48,t)); sym(s,t,'heart',43.5); P.ht+=.12*sin(t*3)*W(43.4,43.8,46,46.6,t); } },
  build(S,H,K){ const P={}; P.ball=K.group(S); const g=new THREE.SphereGeometry(BALL,28,20).toNonIndexed(), p=g.attributes.position, c=new Float32Array(p.count*3), pal=[0xf2683c,0xfff3d6].map(x=>new THREE.Color(x)); for(let i=0;i<p.count;i+=3){ const y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3; for(let j=0;j<3;j++) pal[abs(y)<BALL*.26?1:0].toArray(c,(i+j)*3); } g.setAttribute('color',new THREE.BufferAttribute(c,3)); K.put(P.ball,g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62})); return P; },
  props(t,H,K,P){ const b=P.ball, inHand=(k,i)=>H.palm(k,i).add(V(0,BALL*.72,0)).addScaledVector(V(sin(H.pos(k).yaw),0,cos(H.pos(k).yaw)),BALL*.55), mouth=()=>H.mouth(0,.012,.352); let p;
    const both=()=>H.palms('a').add(V(0,BALL*.35,0)).addScaledVector(V(sin(H.pos('a').yaw),0,cos(H.pos('a').yaw)),BALL*.55);
    if(t<TH1) p=inHand('m',1); else if(t<TH1+.85){ const u=(t-TH1)/.85; p=arc(P.from1||inHand('m',1),LAND.clone().add(V(-.02,0,-.17)),u,.22); } else if(t<10.55){ const u=min(1,(t-TH1-.85)/.65); p=LAND.clone().add(V(-.02*(1-u),abs(sin(u*PI*2))*.05*(1-u),-.17*(1-u))); p.lerp(mouth(),E(10.33,10.55,t)); }
    else if(t<GOT) p=mouth(); else if(t<27.6) p=mouth().lerp(both(),E(GOT,GOT+.25,t)).lerp(inHand('a',1),E(27.0,27.5,t));
    else if(t<TH2) p=inHand('a',1); else if(t<TH2+.88){ const u=(t-TH2)/.88; p=arc(P.from2||inHand('a',1),mouth(),u,.13); } else if(t<33.65) p=mouth(); else if(t<TH3) p=mouth().lerp(inHand('m',1),E(33.65,34.05,t)); else if(t<TH3+.85){ const u=(t-TH3)/.85; p=arc(P.from3||inHand('m',1),LAND.clone().add(V(-.02,0,-.17)),u,.26); } else if(t<38.85){ const u=min(1,(t-TH3-.85)/.65); p=LAND.clone().add(V(-.02*(1-u),abs(sin(u*PI*2))*.05*(1-u),-.17*(1-u))); p.lerp(mouth(),E(38.63,38.85,t)); } else if(t<42.0) p=mouth(); else p=mouth().lerp(inHand('m',1),E(42.0,42.4,t));
    if(t>34.3&&t<TH3) P.from3=p.clone();
    if(t<TH1) P.from1=p.clone(); if(t>27.6&&t<TH2) P.from2=p.clone();
    b.position.copy(p); b.rotation.set(t<TH1?.3:p.x*18,0,.35-p.z*12*(t<11||t>36&&t<39?1:0)); const s=E(.45,.80,t)*(1-E(45.45,45.8,t));  /* 手在口袋邊的時候拿出來、收回去 */ b.scale.setScalar(max(1e-4,s)); b.visible=s>.01; } };
const FH=()=>globalThis.__dogShow();
/* 市長伸手去拿：兩手靠近球的兩邊，差一點點碰到 */
const reach=(i,t)=>{ const H=FH(), y=H.pos('m').yaw; return H.front('m',i*.085,.37,.28).lerp(H.mouth(0,.012,.352).add(V(cos(y)*i*.050-sin(y)*.030,-.004,-sin(y)*i*.050-cos(y)*.030)),.95); };
/* 大大地揮手：整隻手臂從身體旁邊甩到頭旁邊（12-23 14:13 家長：手揮大一點才清楚） */
const bigWave=(k,u)=>{ const a=.45-.50*cos(u*8); return FH().front(k,-.105-.205*cos(a),.455+.205*sin(a),.075); };
const take=i=>{ const H=FH(), m=H.mouth(0,.012,.352), y=H.pos('a').yaw; return m.add(V(cos(y)*i*.030-sin(y)*.022,-.012,-sin(y)*i*.030-cos(y)*.022)); };   // Avery 兩手從球的兩邊接過來

/* ===== 2 點心時間 ===== */
const SU0=.45, SU1=42.85, JAR=V(.395,0,3.105), JH=.074;
/* 握手的順序（12-23 18:11 家長）：人先把手伸出來等 → 小狗看看手、把腳抬起來放到手上 → 大家開心 → 才一起上下搖。
   OFFER＝手先伸出來等的位置，就是小狗的腳等一下會放下來的地方；PUT＝腳放上去的那一刻 */
const PUT=[9.25,14.2,18.7], OFFER=[V(.565,.082,3.009),V(.598,.082,2.926),V(.864,.129,2.903)], under=i=>FH().paw(i?1:0,0,0,0).add(V(0,-.034,0));
const offer=n=>t=>OFFER[n].clone().lerp(under(n),E(PUT[n]-.10,PUT[n]+.05,t));
const snackAct={ seconds:44.1, hop:(k,t)=>jump(t,[SU0,SU1]), at:[.42,-.62], leanMax:.36, assist:{a:.10},
  move:{a:[[0.44,2.92,1.05],[35,35.8,0.395,2.900,1.02,1],[37.8,38.6,0.432,2.912,1.02,1],[41.8,42.7,0.424,2.912,.65,1]],m:[[0.88,2.755,-.75],[15.9,16.8,0.892,2.722,-.42,1],[22.1,23,0.88,2.755,-.70,1],{t0:37.3,t1:38.9,curve:[[0.88,2.755],[0.935,2.88],[0.888,3.010]],yaw:-1.76,turn:.3}]},
  squat:{a:[[1.05,1.6,2.4,3.0,1],[6.6,7.4,16.1,16.9,.75],[26,26.8,28.8,29.6,.75],[37.5,38.4,41.6,42.6,.42]],m:[[2.0,2.8,5.4,6.3,.50],[16.3,17.1,21.2,22.1,.72],[25.9,26.8,28.8,29.7,.75],[39,39.8,41.6,42.5,.60]]},
  lean:{a:[[1.1,1.6,2.3,2.8,.30],[23.6,24.4,25.4,26.2,-.02],[37.6,38.4,41.5,42.2,.13]],m:[[31,31.5,35.4,36,.06],[39,39.8,41.5,42.2,.05]]},
  nod:{a:[[22.8,23.05,23.15,23.45,.17],[23.45,23.65,23.7,23.95,.10]],m:[[10.5,10.7,10.75,10.95,.16],[11.1,11.3,11.35,11.55,.16]]},
  headTilt:{a:[[7.6,8.0,9.0,9.4,.07]],m:[]},
  face:{a:[[0,'normal'],[1.0,'singOpen'],[2.2,'normal'],[7.3,'smile'],[9.25,'singOpen'],[10.4,'laugh'],[12.2,'smile'],[14.25,'laugh'],[16.0,'smile'],[18.75,'singOpen'],[19.5,'laugh'],[21.8,'normal'],[22.8,'singOpen'],[23.6,'normal'],[27.2,'laugh'],[29,'smile'],[31.6,'laugh'],[34.4,'normal'],[39.6,'laugh'],[41,'normal']],
        m:[[0,'smile'],[2.6,'singOpen'],[3.6,'smile'],[5.6,'normal'],[7.6,'smile'],[9.25,'singOpen'],[10.4,'laugh'],[12.2,'smile'],[14.25,'laugh'],[16.0,'smile'],[18.75,'singOpen'],[19.5,'laugh'],[21.2,'normal'],[27.3,'laugh'],[29,'smile'],[31.2,'laugh'],[33.6,'normal'],[39.4,'laugh'],[40.8,'normal']]},
  fx:{a:[[9.35,'exclaim','near'],[32,'flower',3]],m:[[9.35,'exclaim',{near:[0,1]}],[32,'flower',3]]}   /* 12-23 12:45 家長：小狗伸手時，市長、Avery 要有驚嘆反應 */,
  look:{a:[[0,'dog'],[.95,t=>JAR.clone()],[2.6,'dog'],[16.4,'mate'],[17.6,'dog'],[32.2,'mate'],[33.4,'dog'],[39.6,'mate'],[40.9,'dog']],m:[[0,'mate'],[1.0,t=>JAR.clone()],[5.6,'dog'],[21.5,'mate'],[22.8,'dog'],[39.6,t=>FH().head(0,.10,.42)]]},
  hands:{a:[[[SU0-.05,SU0+.2,UPH(1)],[SU0+.35,SU0+.75,null],[7.3,7.95,T(offer(0))],[12.6,13.2,T(offer(1))],[16.4,17.0,null],[26.5,27.1,[.085,.30,.17]],[28.9,29.6,null],[30.8,31.2,t=>clapA(1,t)],[34.4,35,null],[38.6,39.4,T(t=>FH().head(-.100+.012*sin(t*2.2),.235,-.075+.035*sin(t*3)).add(V(-.004,.010,0)))],[41.4,42.1,null],[SU1-.05,SU1+.2,UPH(1)],[SU1+.35,SU1+.75,null]],
            [[SU0-.05,SU0+.2,UPH(-1)],[1.05,1.55,T(t=>JAR.clone().add(V(-.006,JH+.012+.020*(1-E(1.4,1.7,t)),-.006)))],[2.15,2.8,t=>FH().front('a',-.085,.50+.008*sin(t*6),.215)],[5.8,6.6,[-.115,.36,.15]],[23.5,24.5,T(t=>bite())],[25.15,25.9,null],[26.5,27.1,[-.085,.30,.17]],[28.9,29.6,null],[30.8,31.2,t=>clapA(-1,t)],[34.4,35,null],[SU1-.05,SU1+.2,UPH(-1)],[SU1+.35,SU1+.75,null]]],
         m:[[[SU0-.05,SU0+.2,UPH(1)],[SU0+.35,SU0+.75,null],[2.3,2.9,[.10,.30,.16]],[5.3,6.0,null],[14.4,14.8,t=>clap('m',1,t)],[15.7,16.2,null],[17.0,17.65,T(offer(2))],[21.2,21.8,null],[26.6,27.2,[.10,.30,.16]],[28.9,29.6,null],[30.8,31.2,t=>clap('m',1,t)],[33.2,33.8,null],[39.2,39.9,[.10,.30,.17]],[41.6,42.2,null],[SU1-.05,SU1+.2,UPH(1)],[SU1+.35,SU1+.75,null]],
            [[SU0-.05,SU0+.2,UPH(-1)],[SU0+.35,SU0+.75,null],[2.3,2.9,[-.10,.30,.16]],[5.3,6.0,null],[14.4,14.8,t=>clap('m',-1,t)],[15.7,16.2,null],[17.0,17.6,[-.10,.30,.16]],[21.2,21.8,null],[26.6,27.2,[-.10,.30,.16]],[28.9,29.6,null],[30.8,31.2,t=>clap('m',-1,t)],[33.2,33.8,null],[39.4,40.1,T(t=>rub(FH(),1,t,.04,.465,.150))],[41.5,42.2,null],[SU1-.05,SU1+.2,UPH(-1)],[SU1+.35,SU1+.75,null]]]},
  dog:{ start:[1.34,3.12,-1.75],
    move:[[1.34,3.12,-1.75],{t0:1.1,t1:3.2,curve:[[1.34,3.12],[1.06,3.09],[0.76,3.040]],yaw:-1.90,turn:.12},[6.2,6.9,0.744,3.033,-1.95,1],[16.4,17.4,0.742,3.030,-3.65,1],[21.7,22.7,0.76,3.040,-1.90,1],[35.2,36.4,0.642,2.895,.02,1]],
    spin:[[31.5,34.3,1]],
    look:[[0,'a'],[1.6,t=>FH().props.b.position.clone()],[7.4,t=>FH().palm('a',0)],[9.2,'a'],[12.7,t=>FH().palm('a',0)],[14.2,'a'],[16.5,'m'],[17.4,t=>FH().palm('m',0)],[18.7,'m'],[21.8,'a'],[22.8,t=>FH().props.b.position.clone()],[25,'a'],[31.2,null],[34.6,'a'],[37.2,null]],
    pose(t,s,H){ const P=s.P, up=0;
      /* 握手：人的手先伸好，腳抬高一點再放下去，停一下讓大家開心，再一起搖 */ const sw=(t0,t1)=>.17*sin((t-t0)*9.0)*W(t0,t0+.25,t1-.3,t1,t), up2=n=>1+.17*W(PUT[n]-.5,PUT[n]-.22,PUT[n]-.2,PUT[n],t);
      P.hp-=.12*W(8.5,9.0,16.0,16.5,t); const r1=W(8.55,9.05,12.2,12.7,t), r2=W(13.5,14.0,16.0,16.5,t), r3=W(18.0,18.5,20.9,21.4,t);
      s.G.FL-=r1*(1.24*up2(0)+sw(10.4,12.0)); s.G.FR-=r2*(1.24*up2(1)+sw(14.5,15.9)); s.G.FR-=r3*(1.60*up2(2)+sw(19.4,20.8));
      P.ht+=.16*W(7.7,8.0,8.4,8.7,t); happy(s,t,.9*(W(9.3,9.7,12.0,12.5,t)+W(14.2,14.6,20.9,21.5,t)));
      P.sit=E(3.1,3.6,t)*(1-.62*up)*(1-E(30.9,31.5,t)); s.F.want=W(1.4,2.0,25,25.6,t); s.F.open=max(s.F.open,.62*W(3.1,3.5,13.0,13.4,t)*(1-bump(5.4,.5,t))*(1-W(7.5,7.8,9.1,9.3,t))); s.F.tongue=max(s.F.tongue,.48*W(3.1,3.5,13.0,13.4,t)*(1-bump(5.4,.5,t))*(1-W(7.5,7.8,9.1,9.3,t))); P.hp+=.12*bump(5.4,.5,t);
      s.wag+=.16; s.wagF=10; sym(s,t,'boneUp',3.7); P.ht+=.14*W(9.5,10,11.6,12.1,t); P.bow-=.10*W(6.9,7.5,16.0,16.5,t)+.04*W(12.9,13.5,16.0,16.5,t); 
      /* 伸過去，張嘴，慢慢嚼 */ const r=W(23.8,24.6,25.3,26,t); P.sit*=1-.45*r; P.bow+=.20*r; P.hp-=.02*r; s.F.open=max(s.F.open,.90*W(24.2,24.55,24.85,25.05,t),.62*W(25.6,25.8,25.88,25.96,t),.62*W(27,27.2,27.28,27.36,t),.30*(W(26.1,26.2,26.9,27,t)+W(27.5,27.6,28.8,29,t))*(.5+.5*sin(t*11))); P.hp+=.03*sin(t*10.5)*W(25.3,25.6,29,29.4,t); s.F.sleep=max(s.F.sleep,W(27.6,27.65,28.7,28.75,t)>.5?1:0); happy(s,t,W(29.5,29.9,34.8,35.3,t));
      P.lie=W(37.6,38.4,45.6,46.6,t); sym(s,t,'heartJar',39.6); const c=W(38.4,39.2,41.9,42.7,t); P.nap=.50*c; happy(s,t,.8*c); s.F.sleep=max(s.F.sleep,W(39.5,39.55,41.6,41.65,t)>.5?1:0); P.ht+=.13*c; } },
  build(S,H,K){ const P={}; P.b=K.group(S); const sh=new THREE.Shape(); const L=.021,h=.0065; sh.moveTo(-L,h); sh.lineTo(L,h); sh.bezierCurveTo(L-.001,h+.012,L+.017,h+.011,L+.012,.001); sh.bezierCurveTo(L+.017,-h-.011,L-.001,-h-.012,L,-h); sh.lineTo(-L,-h); sh.bezierCurveTo(-L+.001,-h-.012,-L-.017,-h-.011,-L-.012,-.001); sh.bezierCurveTo(-L-.017,h+.011,-L+.001,h+.012,-L,h);
      const half=k=>{ const q=new THREE.Shape(); if(k<0){ q.moveTo(0,h); q.lineTo(.004,.002); q.lineTo(-.002,-.002); q.lineTo(.002,-h); q.lineTo(-L,-h); q.bezierCurveTo(-L+.001,-h-.012,-L-.017,-h-.011,-L-.012,-.001); q.bezierCurveTo(-L-.017,h+.011,-L+.001,h+.012,-L,h); } else { q.moveTo(0,h); q.lineTo(L,h); q.bezierCurveTo(L-.001,h+.012,L+.017,h+.011,L+.012,.001); q.bezierCurveTo(L+.017,-h-.011,L-.001,-h-.012,L,-h); q.lineTo(.002,-h); q.lineTo(-.002,-.002); q.lineTo(.004,.002); } const e=new THREE.ExtrudeGeometry(q,{depth:.007,bevelEnabled:true,bevelThickness:.003,bevelSize:.002,bevelSegments:2,curveSegments:10}); e.translate(0,0,-.0035); return e; };
      const g=new THREE.ExtrudeGeometry(sh,{depth:.007,bevelEnabled:true,bevelThickness:.003,bevelSize:.003,bevelSegments:3,curveSegments:10}); g.center(); P.whole=K.group(P.b); K.put(P.whole,g,K.M(0xd9964e,.85)); for(const x of [-.012,0,.012]) K.oval(P.whole,0xa9652d,x,0,.0062,.0018,.0018,.001); P.half=[-1,1].map(k=>K.put(P.b,half(k),K.M(0xd9964e,.85))); /* 餅乾罐：奶油色陶罐＋藍邊，裡面插著幾塊骨頭餅乾 */ const jar=P.jar=K.group(S,JAR.x,0,JAR.z); K.cyl(jar,0xfdf3dc,0,JH*.46,0,.036,JH*.92,.031,36); K.cyl(jar,0x7fbfd0,0,JH*.34,0,.0365,.012,.0355,36); K.cyl(jar,0x7fbfd0,0,JH*.93,0,.038,.009,.038,36); K.cyl(jar,0x8a5a34,0,JH*.985,0,.032,.002,.032,30); [[-.013,.004,.35],[.012,-.008,-.30],[.004,.013,.1]].forEach(([x,z,r],i)=>{ const o=K.put(jar,g,K.M(0xd9964e,.85),x,JH+.006+.004*i,z); o.rotation.set(.2-.2*i,i*1.1,PI/2+r); o.scale.setScalar(.82); });
P.crumbs=Array.from({length:22},(_,i)=>{ const o=K.oval(S,[0xd9964e,0xe9b06c,0xb8762f][i%3],0,0,0,.0052+.0030*K.hash(i,5),.0042,.0048); o.visible=false; o.userData.b=o.scale.clone(); return o; }); return P; },
  props(t,H,K,P){ const js=K.pop(t,SU0+.36,SU1+.40); P.jar.visible=js>.02; P.jar.scale.setScalar(max(1e-3,js)); const b=P.b, y=H.pos('a').yaw, hand=H.palm('a',1).add(V(0,.020,0)).addScaledVector(V(sin(y),0,cos(y)),.022), u=E(24.82,25.02,t), IN=E(25.05,25.4,t), m=H.mouth(0,.016-.004*IN,.330-.030*IN);
    b.position.copy(hand).lerp(m,u); b.rotation.set(0,y*(1-u)+(H.dog?.yaw||0)*u+(1-u)*.2,.25*(1-u)); const s=E(1.62,1.72,t); b.scale.setScalar(max(1e-4,s)); b.visible=s>.02&&t<BITES[1]+.12;
    /* 兩口吃完：嘴巴合起來的那一刻，一半不見、碎屑彈出來掉到地上 */ P.whole.visible=t<BITES[0]; P.half[0].visible=false; P.half[1].visible=t>=BITES[0]; P.half[1].position.z=-.012*E(BITES[1]-.25,BITES[1]+.1,t);
    P.crumbs.forEach((o,i)=>{ const k=i%2, a=BITES[k], u=t-a; if(u<0||u>3.2){ o.visible=false; return; } const from=P['at'+k]??=m.clone(); if(u<.05) from.copy(m); const an=i*2.4, r=.030+.050*K.hash(i,7), T0=.34+.10*K.hash(i,8), q=min(1,u/T0); o.visible=true; o.position.set(from.x+cos(an)*r*q,max(.004,from.y+(.10+.10*K.hash(i,9))*q*T0*(1-q)*4*.6-(from.y-.004)*q*q),from.z+sin(an)*r*q); o.scale.copy(o.userData.b).multiplyScalar(max(1e-3,1-E(2.4,3.2,u))); }); } };
const BITES=[25.95,27.35];
const bite=()=>{ const H=FH(), m=H.mouth(0,.016,.330), q=H.pos('a'); return m.add(V(-sin(q.yaw)*.026,-.018,-cos(q.yaw)*.026)); };
const clap=(k,i,t)=>{ const H=FH(), w=.018+.045*(.5+.5*cos(t*11)); return H.front(k,i*w/.56,.46,.24); };

/* ===== 3 拔河 ===== */
/* 僵持時的特效（12-23 12:47 家長要）：畫法照表情符號（平塗、細邊）。sweat 汗珠、dust 腳邊的塵土、force 繩子中間的用力線 */
const fxTex={}, fxDraw={ sweat(g){ const p=new Path2D('M0 -46 C20 -14 34 4 34 20 A34 34 0 0 1 -34 20 C-34 4 -20 -14 0 -46Z'); g.lineJoin='round'; g.lineWidth=14; g.strokeStyle='#5aa9dc'; g.stroke(p); g.fillStyle='#bfe8fb'; g.fill(p); g.fillStyle='#ffffff'; g.beginPath(); g.ellipse(-12,20,7,12,.3,0,7); g.fill(); },
  dust(g){ const P=[[-26,10,20],[2,-4,26],[28,10,19],[2,16,20]]; g.fillStyle='#c9a877'; for(const [x,y,r] of P){ g.beginPath(); g.arc(x,y,r+6,0,7); g.fill(); } g.fillStyle='#fbeed3'; for(const [x,y,r] of P){ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); } },
  force(g){ g.lineCap='round'; for(const [w,c] of [[15,'#ec8233'],[7,'#fbd64f']]) for(let i=0;i<8;i++){ if(i===0||i===4) continue; const a=i*PI/4, r0=30, r1=i%2?56:50; g.lineWidth=w; g.strokeStyle=c; g.beginPath(); g.moveTo(r0*cos(a),r0*sin(a)); g.lineTo(r1*cos(a),r1*sin(a)); g.stroke(); } } };
const fxMap=k=>{ if(!fxTex[k]){ const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); g.translate(64,64); fxDraw[k](g); const m=new THREE.CanvasTexture(c); m.colorSpace=THREE.SRGBColorSpace; fxTex[k]=m; } return fxTex[k]; };
export const tugSweatMap=()=>fxMap('sweat');
const TUGFX=['sweat','force'];   // 12-23 12:53 家長從三種裡選 1 汗珠＋3 用力線
function tugFx(S){ const pool={}, put=(k,i,p,w,rot,op)=>{ const L=pool[k]??=[], o=L[i]??=(()=>{ const q=new THREE.Sprite(new THREE.SpriteMaterial({map:fxMap(k),transparent:true,depthWrite:false})); S.add(q); return q; })(); o.visible=op>.02; o.position.copy(p); o.scale.set(w,w,1); o.material.rotation=rot; o.material.opacity=op; };
  return (t,H,mid)=>{ const kinds=globalThis.__tugFx||TUGFX, on=W(19.4,19.9,27.9,28.2,t), hard=.6+.4*E(22,23,t); for(const L of Object.values(pool)) for(const o of L) o.visible=false; if(on<=.02) return;
    /* 汗：每人一次兩滴（一大一小），從額頭旁邊甩出去；尖端朝著頭、圓的那頭朝外（12-23 16:36 家長：太多太小、方向不對）。三個輪流冒，不會擠在一起 */
    if(kinds.includes('sweat')) [[H.toS(H.PP.m.head,0,0,0),.146,1,0],[H.toS(H.PP.a.head,0,0,0),.118,-1,.55],[H.head(0,.16,0),.100,1,1.05]].forEach(([c,r,sd,off],j)=>{ const per=1.6, k=t-19.5-off; if(k<0) return; const u=(k%per)/1.05; if(u>=1) return;
      [[.30,.124,0],[.84,.090,.08]].forEach(([a,sz,late],i)=>{ sz*=.65; const v=(u-late)/(1-late); if(v<=0) return; const out=1-Math.pow(1-min(1,v*1.5),2), ox=sd*sin(a), oy=cos(a), h=sz*min(1,v/.16)*(1-E(.78,1,v)), d=r+.004+sz*.42+.050*out; put('sweat',j*2+i,c.clone().add(V(ox*d,oy*d-.030*v*v,.07)),max(.001,h),Math.atan2(ox,-oy),on); }); });
    if(kinds.includes('dust')){ const m=H.pos('m'), a=H.pos('a'), d=H.dog; [[m.x+.05,m.z+.05,-1],[m.x-.04,m.z+.09,-1],[a.x+.03,a.z+.05,-1],[d.x+.13,d.z+.06,1],[d.x-.10,d.z+.07,1]].forEach(([x,z,sd],j)=>{ for(let i=0;i<2;i++){ const per=.95, u=((t-19.4+j*.23+i*.48)%per)/per; put('dust',j*2+i,V(x+sd*(.02+.085*u),.018+.040*u,z+.03),(.035+.050*u)*hard,sd*.3*u,on*.95*E(0,.12,u)*(1-E(.55,1,u))); } }); }
    if(kinds.includes('force')){ const b=.5+.5*sin(t*13); put('force',0,mid.clone().add(V(0,.004,.05)),(.150+.030*b)*hard,.10*sin(t*5),on*(.75+.25*b)); } }; }
const GX=.15, RLEN=.64;   // 整組往右一點，春節的舞獅、聖誕的麋鹿都碰不到
const pull=t=>.030*sin(t*2.3)*W(8.8,9.6,13.6,14.4,t)+.012*sin(t*5.1)*W(19.6,20.4,27.6,28.2,t);
const ropeY=.205;
const RP=(f,t)=>{ const R=FH().props.R; return R?R.at(f).clone():V(.5,.2,3); };
const tugAct={ seconds:49.6, at:[.24,-.43], leanMax:.42, leanBack:.30,
  move:{m:[[.45,2.87,1.10],[6.0,6.6,.47,2.88,1.25,1],[8.2,8.9,.45,2.87,1.42,1],[14.4,15.4,.525,2.875,1.42,1],[15.8,16.8,.60,2.88,1.42,1],[28.35,29.0,.555,2.87,1.35,1],[33.6,34.6,.555,2.87,.55,1],[37.0,38.6,.570,2.87,.40,1],[45.0,46.2,.570,2.87,.95,1]],
        a:[[.09,3.00,1.15],{t0:16.6,t1:18.6,curve:[[.09,3.00],[.18,3.07],[.303,3.062]],yaw:1.50,turn:.2},[28.35,29.0,.305,3.045,1.30,1],[33.6,34.6,.280,3.045,.80,1],[37.0,38.6,.268,3.045,.35,1],[45.0,46.2,.268,3.045,1.0,1]]},
  squat:{m:[[6.2,7.0,7.5,8.4,.95]],a:[]},
  brace:{m:[[8.8,9.5,14.2,14.6,1],[16.8,17.3,28.3,28.6,1]],a:[[18.9,19.5,28.3,28.6,1]]},
  lean:{m:[[6.4,7.1,7.5,8.2,.30],[8.8,9.5,14.1,14.6,-.17],[14.5,15.0,16.4,17.0,.12],[16.9,17.5,28.3,28.55,-.19],[28.4,28.7,29.0,29.6,-.06]],a:[[5.0,5.7,7.4,8.1,.17],[18.9,19.5,28.3,28.55,-.17],[28.4,28.7,29.0,29.6,-.06]]},
  face:{m:[[0,'normal'],[4.0,'singOpen'],[5.2,'normal'],[8.6,'proudSmile'],[11.0,'normal'],[14.4,'singOpen'],[16.8,'normal'],[20.6,'proudSmile'],[23.6,'normal'],[28.4,'smile'],[30.2,'laugh'],[32.2,'normal'],[33.2,'singOpen'],[34.4,'laugh'],[36.0,'singOpen'],[37.0,'laugh'],[40.6,'smile'],[42.6,'smile'],[45.2,'laugh'],[48.8,'normal']],
        a:[[0,'smile'],[8.8,'laugh'],[10.4,'normal'],[14.6,'singOpen'],[16.2,'normal'],[19.2,'normal'],[21.4,'laugh'],[22.6,'normal'],[28.4,'smile'],[30.3,'laugh'],[32.3,'normal'],[33.3,'singOpen'],[34.4,'laugh'],[36.2,'singOpen'],[37.1,'laugh'],[40.7,'smile'],[42.7,'smile'],[45.3,'laugh'],[48.9,'normal']]},
  fx:{m:[[14.55,'startle'],[30.4,'laugh'],[35.6,'star']],a:[[30.48,'laugh'],[35.68,'star']]},
  look:{m:[[0,'dog'],[4.6,t=>RP(.72,t)],[7.8,'dog'],[17.4,'mate'],[18.8,'dog'],[30.8,'mate'],[31.8,'dog'],[34.3,'mate'],[35.5,'dog'],[38.6,'mate'],[39.9,'dog']],a:[[0,'dog'],[14.6,'mate'],[17.6,'dog'],[30.8,'mate'],[31.8,'dog'],[34.4,'mate'],[35.6,'dog'],[38.7,'mate'],[40.0,'dog']]},
  hands:{m:[[[6.3,7.1,t=>RP(.80,t).add(V(0,.014,-.010))],[7.3,8.4,t=>FH().front('m',.005,.395,.205)],[28.25,28.45,t=>FH().front('m',.10,.42,.24)],[28.9,29.5,null],[35.3,35.7,t=>clap('m',1,t)],[38.3,38.9,null]],
            [[6.3,7.1,t=>RP(.90,t).add(V(0,.014,.010))],[7.3,8.4,t=>FH().front('m',-.065,.375,.145)],[28.25,28.45,t=>FH().front('m',-.10,.42,.24)],[28.9,29.5,null],[35.3,35.7,t=>clap('m',-1,t)],[38.3,38.9,null],[45.4,45.9,t=>FH().front('m',-.27+.035*sin(t*9),.60,.06)],[48.7,49.2,null]]],
         a:[[[9.0,9.6,t=>FH().front('a',.095,.40+.035*sin(t*9),.17)],[13.8,14.4,null],[18.5,19.2,t=>FH().front('a',.085,.365,.125)],[28.25,28.45,t=>FH().front('a',.10,.42,.24)],[28.9,29.5,null],[35.4,35.8,t=>clapA(1,t)],[38.3,38.9,null]],
            [[9.0,9.6,t=>FH().front('a',-.095,.40+.035*sin(t*9),.17)],[13.8,14.4,null],[18.5,19.2,t=>FH().front('a',.030,.385,.195)],[28.25,28.45,t=>FH().front('a',-.10,.42,.24)],[28.9,29.5,null],[35.4,35.8,t=>clapA(-1,t)],[38.3,38.9,null],[45.5,46.0,t=>FH().front('a',-.250+.040*sin(t*9.4),.56,.06)],[48.7,49.2,null]]]},
  dog:{ start:[1.64,3.07,-.9],
    move:[[1.64,3.07,-.9],{t0:.7,t1:3.05,curve:[[1.64,3.07],[1.42,3.01],[1.18,3.03],[.965,3.005]],yaw:-1.70,turn:.14,go:1},[4.3,5.1,1.045,3.01,-1.70,1],[6.5,7.2,.985,3.005,-1.68,1],[8.1,8.9,1.075,3.0,-1.68,1],[14.4,16.8,1.225,3.0,-1.68,1],[28.32,28.72,1.36,3.0,-1.68,1],
      {t0:33.0,t1:41.6,curve:[[1.36,3.0],[1.22,3.14],[.98,3.29],[.70,3.36],[.44,3.36],[.36,3.52],[.56,3.64],[.86,3.56],[.95,3.40],[.76,3.29],[.445,3.25]],yaw:.03,turn:.10,go:1},{t0:44.9,t1:49.2,curve:[[.445,3.25],[.62,3.33],[.95,3.25],[1.30,3.07],[1.64,3.05]],yaw:1.2,turn:.2,go:1}],
    look:[[0,'m'],[6.4,t=>RP(.10,t)],[8.2,'m'],[30.6,'m'],[33.0,null],[43.2,'m'],[44.0,null]],
    pose(t,s,H){ const P=s.P, hold=t<3.55||t>7.25&&t<42.6||t>44.65;
      P.sit=1-E(.2,.7,t); P.bow+=.95*W(3.0,3.5,3.8,4.4,t); P.hp+=.60*W(3.0,3.5,3.8,4.4,t); bark(s,t,5.15); s.wag+=.14; s.wagF=10;
      P.bow+=.95*W(6.7,7.15,7.4,8.0,t); P.hp+=.50*W(6.7,7.15,7.4,8.0,t); s.F.open=max(s.F.open,.95*W(6.85,7.1,7.22,7.34,t)); if(hold) s.F.open=max(s.F.open,.30);
      /* 往後拉：前腳撐、屁股低、發抖 */ const pl=W(8.6,9.4,28.28,28.42,t), hard=pl*(.72+.28*W(22,23,28.1,28.3,t)), sh=sin(t*43)*hard*(.35+.65*W(22,23,28.1,28.3,t)); P.sit+=.30*hard; P.bow+=.46*hard; P.hp+=.02*hard-.05*hard*sin(t*2.3); P.ht+=.018*sh+.07*hard*sin(t*2.9); s.roll+=.007*sh; s.x+=pull(t); if(t>8.6&&t<28.4){ P.hy*=.4; s.F.squeeze=pl*(W(9.4,9.5,12.2,12.3,t)+W(14.6,14.7,17.8,17.9,t)+W(20.4,20.5,28.25,28.3,t)>.5?1:0); }
      /* 坐倒、眨眨眼 */ P.sit+=W(28.4,28.62,32.6,33.2,t); P.bow*=1-W(28.32,28.5,32,32.5,t); P.hp-=.16*bump(28.4,.6,t); blink(s,t,[29.2,29.6,31.0]); P.ht+=.14*W(29.6,30.0,31.6,32.0,t);
      if(t>33&&t<42.6){ P.hp-=.16*W(33.2,33.8,41.6,42.2,t); s.wag+=.12; }
      P.sit+=W(42.1,42.7,44.0,44.4,t); happy(s,t,W(42.85,43.2,43.9,44.2,t)); P.bow+=.95*W(44.05,44.5,44.7,45.1,t); P.hp+=.60*W(44.05,44.5,44.7,45.1,t); s.F.open=max(s.F.open,.9*W(44.3,44.5,44.6,44.7,t)); } },
  build(S,H,K){ const N=44,RD=10,n=(N+1)*RD, geo=new THREE.BufferGeometry(), pa=new THREE.BufferAttribute(new Float32Array(n*3),3), na=new THREE.BufferAttribute(new Float32Array(n*3),3), co=new Float32Array(n*3), I=[], c1=new THREE.Color(0xf6ead2), c2=new THREE.Color(0x4f86c6), c3=new THREE.Color(0xe2604c);
      for(let i=0;i<=N;i++) for(let j=0;j<RD;j++){ const u=((i/N*13+j/RD)%1), c=u<.42?c1:u<.71?c2:c3; c.toArray(co,(i*RD+j)*3); if(i<N){ const a=i*RD+j,b=i*RD+(j+1)%RD; I.push(a,b,a+RD,b,b+RD,a+RD); } } geo.setAttribute('position',pa); geo.setAttribute('normal',na); geo.setAttribute('color',new THREE.BufferAttribute(co,3)); geo.setIndex(I);
      const m=K.put(S,geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.9})); m.frustumCulled=false; const knot=[0,1].map(()=>{ const g=K.group(S); K.oval(g,0xe2604c,0,0,0,.0165,.0165,.0150); K.oval(g,0xf6ead2,0,0,0,.0175,.0060,.0160); for(let i=0;i<7;i++){ const a=i/7*2*PI; const f=K.put(g,new THREE.CapsuleGeometry(.0032,.020,3,6),i%2?0x4f86c6:0xf6ead2,.006*cos(a),-.022,.006*sin(a)); f.rotation.set(.30*sin(a),0,-.30*cos(a)); } return g; });
      const R={pts:[],L:1,at(f){ const p=this.pts; if(!p.length) return V(); let d=f*this.L, i=1; while(i<p.length-1&&this.cum[i]<d) i++; const u=(d-this.cum[i-1])/max(1e-6,this.cum[i]-this.cum[i-1]); return p[i-1].clone().lerp(p[i],min(1,max(0,u))); },
        set(ctrl,rad=.0082){ const cv=new THREE.CatmullRomCurve3(ctrl,false,'centripetal'); this.pts=cv.getSpacedPoints(N); this.cum=[0]; for(let i=1;i<=N;i++) this.cum.push(this.cum[i-1]+this.pts[i].distanceTo(this.pts[i-1])); this.L=this.cum[N]; let nx=V(0,0,1); const T=V(),B=V(); for(let i=0;i<=N;i++){ T.copy(this.pts[min(N,i+1)]).sub(this.pts[max(0,i-1)]).normalize(); nx.addScaledVector(T,-nx.dot(T)); if(nx.lengthSq()<1e-6) nx.set(0,1,.2).addScaledVector(T,-T.y); nx.normalize(); B.crossVectors(T,nx); for(let j=0;j<RD;j++){ const a=j/RD*2*PI, r=rad*(1+.10*cos(3*(a-i/N*26*PI))), x=cos(a),y=sin(a), k=i*RD+j; na.setXYZ(k,nx.x*x+B.x*y,nx.y*x+B.y*y,nx.z*x+B.z*y); pa.setXYZ(k,this.pts[i].x+na.getX(k)*r,max(.004,this.pts[i].y+na.getY(k)*r),this.pts[i].z+na.getZ(k)*r); } } pa.needsUpdate=na.needsUpdate=true;
          for(const e of [0,1]){ const p=this.pts[e?N:0], q=this.pts[e?N-1:1], d=p.clone().sub(q).normalize(); knot[e].position.copy(p); knot[e].quaternion.setFromUnitVectors(V(0,-1,0),d); } } };
      return {R,m,knot,fx:tugFx(S)}; },
  props(t,H,K,P){ const R=P.R, m=H.mouth(0,.026,.322), dy=H.dog?.yaw||0, sd=V(cos(dy),0,-sin(dy)), fw=V(sin(dy),0,cos(dy)), G=.010, low=(p,y=G)=>{ p.y=max(G,y); return p; };
    /* 叼著走：短的一頭垂在嘴邊，長的一頭拖在旁邊（離腳一段距離） */
    const carry=()=>{ const o=m.clone(), side=1, w=.012*sin(t*8); return [o.clone().addScaledVector(sd,-.075*side).add(V(0,-.115,0)).addScaledVector(fw,.012+w),o.clone().addScaledVector(sd,-.058*side).add(V(0,-.050,0)).addScaledVector(fw,.012),o.clone().addScaledVector(sd,-.022).add(V(0,-.002,0)),o.clone().addScaledVector(sd,.022).add(V(0,-.002,0)),o.clone().addScaledVector(sd,.082).add(V(0,-.055,0)).addScaledVector(fw,-.012),low(o.clone().addScaledVector(sd,.128).addScaledVector(fw,-.095),.055),low(o.clone().addScaledVector(sd,.140).addScaledVector(fw,-.18)),low(o.clone().addScaledVector(sd,.140).addScaledVector(fw,-.26)),low(o.clone().addScaledVector(sd,.136+w).addScaledVector(fw,-.34))].map(p=>{ const x=p.x-1.38, z=p.z-3.22, r=hypot(x,z); if(p.y<.09&&r<.135){ p.x=1.38+x/r*.135; p.z=3.22+z/r*.135; } return p; }); };   // 繩子繞過水盆
    const lie=()=>[[.795,3.03],[.745,3.055],[.70,3.03],[.655,3.0],[.61,2.985],[.57,3.0],[.545,3.02],[.515,3.035],[.47,3.035]].map(([x,z])=>V(x,G,z));
    const mix=(A,B,u)=>A.map((p,i)=>p.clone().lerp(B[i],u));
    /* 拉直：嘴 → 市長兩手 → 往後的尾巴（Avery 來了就被她握住） */
    const taut=()=>{ const q=H.pos('m'), tight=W(8.6,9.4,28.2,28.3,t), slack=.034*(1-tight), sh=.006*sin(t*37)*W(22,23,28.1,28.3,t), av=E(18.6,19.3,t), a=m.clone(), g=V(0,.004,0), ml=H.palm('m',0).add(g), mr=H.palm('m',1).add(g), ar=H.palm('a',1).add(g), al=H.palm('a',0).add(g);
      const side=V(q.x-.015,.186,q.z+.098), loose=[V(q.x-.075,.120,q.z+.118),V(q.x-.125,.045,q.z+.125),V(q.x-.190,G,q.z+.130)], held=[ar,al,al.clone().add(V(-.075,-.055,.004))];
      return [a.clone().addScaledVector(sd,-.045).add(V(0,-.030,0)),a.clone().addScaledVector(sd,-.014),a.clone().lerp(ml,.5).add(V(0,-slack+sh,sh)),ml,mr,side.lerp(mr.clone().lerp(ar,.45).add(V(0,-.004,.012)),av*.6),...loose.map((p,i)=>p.lerp(held[i],av))]; };
    let C; if(t<3.5) C=carry(); else if(t<4.2) C=mix(carry(),lie(),E(3.5,4.1,t)); else if(t<6.9) C=lie(); else if(t<8.4) C=mix(lie(),taut(),E(7.0,8.3,t)); else if(t<28.3) C=taut(); else if(t<29.2) C=mix(P.last||taut(),carry(),E(28.3,29.0,t)); else if(t<42.55) C=carry(); else { P.fall||(P.fall=carry().map(p=>low(p.clone().add(V(0,0,.05)),G)).map(p=>(p.y=G,p))); C=mix(P.fall,carry(),1-E(42.55,42.95,t)+E(44.5,44.75,t)); } if(t>27.9&&t<28.3) P.last=C.map(p=>p.clone());
    R.set(C); P.fx(t,H,t>19&&t<28.4?R.at(.22):V()); const s=K.pop(t,-1,99); for(const o of [P.m,...P.knot]) o.visible=s>.02; for(const k of P.knot) k.scale.setScalar(max(1e-3,s)); } };
const clapA=(i,t)=>{ const H=FH(), w=.016+.040*(.5+.5*cos(t*11.6+.8)); return H.front('a',i*w/.448,.46,.24); };
export const PLAY_A={dogFetch:fetchAct,dogSnack:snackAct,dogTug:tugAct};
