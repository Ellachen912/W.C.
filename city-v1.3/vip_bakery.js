/* 01-02 麵包店 xBakery（分鏡：專案《麵包店分鏡與選購系統》，家長 22:16 選好樣子）：不進店、站著吃。
   從店門口小跑步到前面 → 對看點頭、一起跳一下，落地時手上有麵包 → 舉給大家看、踮腳看對方的 → 聞香 → 一起咬一大口
   → 輪流遞給對方咬一口 → 大笑 → 吃光、摸肚子 → 超開心。
   麵包由小朋友挑（picker.js，第一個市長、第二個 Avery）；沒挑就用 BASE。引擎 vip_xmas_acts.js，站位 visits/bakery.js。 */
import * as THREE from 'three';
import { makeBread } from './vip_bread_props.js?v=bakery0102b';
import { makeSteam } from './vip_meal.js';
import { SHOPKIT } from './vip_shop.js?v=fd5';
const {sin,cos,PI,min,max}=Math, {E,IN,SC,OUT,HH,PP,secs,dir,near,IN_SPD,aside}=SHOPKIT, V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const BASE={m:'pineapple',a:'applePie'}, GAP=.27, CLOSE=.172, Z=1.30;
const act=info=>{
  const go={m:.15,a:.35}, arr={m:go.m+secs(info.from.m,IN_SPD),a:go.a+secs(info.from.a,IN_SPD)}, B=max(arr.m,arr.a)+.25, Q=q=>B+q, K=['m','a'];
  const HOP=Q(.75), GET=HOP+.45, UP=Q(3.0), DOWN=Q(6.3), SNIFF=Q(7.2), AH=Q(8.6), BITE=Q(12.2), IN1=Q(16.8);
  /* 輪流：Avery 先請市長吃，再換市長請 Avery（兩隻手不會打架） */
  const GIVE={a:[Q(17.7),Q(18.5),Q(19.5),Q(20.2)],m:[Q(20.3),Q(21.1),Q(22.1),Q(22.8)]}, TASTE={m:Q(19.0),a:Q(21.6)}, FUN=Q(22.9), OUT1=Q(24.2), L1=Q(25.9), L2=Q(27.2), ATE=L2+.25, RUB=Q(28.1), JOY=Q(30.9), END=JOY+3.3;
  const bites={m:[BITE,TASTE.a,L1,L2],a:[BITE,TASTE.m,L1,L2]}, mouths={m:[BITE,TASTE.m,L1,L2],a:[BITE,TASTE.a,L1,L2]};
  const nOf=(k,t)=>bites[k].filter((b,i)=>t>b+.06).length, MY={m:-.100,a:-.094}, on=(k,t)=>E(GET,GET+.4,t)*(t<ATE?1:0);
  const mouth=(k,z=.235)=>HH().S.worldToLocal(PP()[k].head.localToWorld(V(0,MY[k],z)));
  /* 麵包中心要在哪裡（自己身體的座標）：胸前 → 舉高 → 湊近聞 → 往嘴巴送 → 遞給對方 */
  function want(k,t){ const A=PP()[k], o=OUT[k], S=HH().S, f=HH().props?.[k]?.f, loc=w=>A.body.worldToLocal(S.localToWorld(w)), p=V(0,.345,.185); if(!f) return p;
    p.lerp(V(0,.490,.205),IN(UP,UP+.7,DOWN,DOWN+.7,t));
    const n=min(nOf(k,t),3), nose=loc(mouth(k,.27)), e=n?f.edge[n-1]+(f.edge[n]-f.edge[n-1])*E(bites[k][n-1]+.06,bites[k][n-1]+.40,t):f.edge[0];
    p.lerp(nose.clone().add(V(0,-.100,.050)),IN(SNIFF,SNIFF+.7,AH,AH+.8,t));
    for(const b of [BITE,L1,L2]) p.lerp(nose.clone().add(V(0,-e*Z-.004,.010)),IN(b-.75,b-.06,b+.16,b+.75,t));
    const [a,b,c,d]=GIVE[k], g=IN(a,b,c,d,t); if(g>0){ const j=k==='m'?'a':'m', q=mouth(j,.275), s=SC[k]; q.y=min(q.y-(f.edge[1]*Z)*s,(k==='a'?.56:9)*s); p.lerp(loc(q),g*(.94+.06*IN(c-.75,c-.5,c-.4,c-.1,t))); }
    return p; }
  const hold=(k,i)=>{ const fn=t=>{ const f=HH().props?.[k]?.f, w=(f?min(f.w,.060):.06)*Z*(nOf(k,t)>=3?.62:.86); return want(k,t).add(V((i?-1:1)*w,-.016,-.030)); }; fn.local=true; return fn; };
  const rub=(k,i)=>{ const fn=t=>{ const u=(t-RUB)*2*PI/1.1; return V((i?-1:1)*(.046+.012*cos(u)),.330+.018*sin(u),.160); }; fn.local=true; return fn; };
  const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, squat={m:[],a:[]}, tw={};
  for(const k of K){ const o=OUT[k], j=k==='m'?'a':'m', x=o*GAP, W=info.from[k], f0=W[0], d=k==='a'?.10:0, toMate=-o*1.05;
    move[k]=[[...f0,near(k==='m'?.8:-.8)],[0,go[k]+.05,...f0,dir(W[0],W[1])],{t0:go[k]+.05,t1:go[k]+.05+secs(W,IN_SPD),curve:W,yaw:-o*.45,steady:true},
      [Q(2.2),Q(2.9),x,0,-o*.10],[DOWN-.9,DOWN-.2,x,0,-o*.40],[SNIFF-.2,SNIFF+.5,x,0,-o*.15],[IN1,IN1+.9,o*CLOSE,0,toMate],[OUT1,OUT1+.9,x,0,-o*.25],[JOY-.7,JOY-.1,x,0,0]];
    const cam=()=>HH().front(k,0,.74,1.6), item=q=>()=>HH().props?.[q]?.at?.clone()||HH().front(q,0,.36,.2), up=()=>HH().front(k,0,1.15,1.3);
    look[k]=[[0,null],[arr[k]-.2,'mate'],[GET+.9,item(k)],[UP+.2,cam],[UP+1.7,item(j)],[DOWN+.1,'mate'],[SNIFF-.1,item(k)],[AH,up],[Q(10.2),'mate'],[BITE-.9,null],[BITE+.6,cam],[Q(14.6),'mate'],
      [GIVE.a[0],k==='a'?'mate':item('a')],[GIVE.m[0],k==='m'?'mate':item('m')],[FUN,'mate'],[L1-.8,null],[L1+.35,'mate'],[L2-.7,null],[L2+.5,'mate'],[JOY-.6,cam]];
    const tip=mouths[k][1];
    nod[k]=[[Q(.05),Q(.25),Q(.28),Q(.55),.13],[DOWN+.25,DOWN+.45,DOWN+.5,DOWN+.75,.12],[AH+.1,AH+.7,Q(9.8),Q(10.2),-.10],...[BITE,L1,L2].map(b=>[b-.28+d,b+d,b+.06+d,b+.34+d,.13]),...[.75,1.35,1.95].map(q=>[BITE+q,BITE+q+.2,BITE+q+.24,BITE+q+.48,.07]),[tip-.25,tip,tip+.06,tip+.35,.10],[tip+.75,tip+.95,tip+1,tip+1.25,.11],[bites[k][1]+.9,bites[k][1]+1.1,bites[k][1]+1.15,bites[k][1]+1.4,.10]];
    lean[k]=[[SNIFF,SNIFF+.6,AH-.1,AH+.5,.06],[AH,AH+.6,Q(9.8),Q(10.3),-.05],...[BITE,L1,L2].map(b=>[b-.30+d,b+d,b+.06+d,b+.36+d,.07]),[tip-.55,tip-.05,tip+.1,tip+.6,.11],[GIVE[k][0],GIVE[k][1],GIVE[k][2],GIVE[k][3],.06]];
    /* Avery 手短：請市長吃的時候，市長真的蹲低一點，讓她遞得到 */
    squat[k]=[[BITE-.3+d,BITE+d,BITE+.06+d,BITE+.4+d,.20],...(k==='m'?[[GIVE.a[0]-.3,GIVE.a[1]-.1,GIVE.a[2]+.35,GIVE.a[3]+.45,.85]]:[])];
    face[k]=[[0,'smile'],[HOP+.3,'laugh'],[Q(2.4),'smile'],[UP+.3,'laugh'],[UP+1.8,'singOpen'],[UP+2.8,'smile'],[SNIFF+.4,'calm'],[Q(10.0),'smile'],...[BITE,L1,L2].flatMap(b=>[[b-.45+d,'singOpen'],[b+.05+d,'smile']]),[BITE+2.5,'laugh'],[BITE+3.7,'smile'],[tip-.60,'singOpen'],[tip+.05,'smile'],[FUN,'laugh'],[FUN+1.6,'smile'],[RUB+.2,'laugh'],[RUB+1.6,'smile'],[JOY,'laugh'],[JOY+2.7,'smile']].sort((p,q)=>p[0]-q[0]);
    fx[k]=[[UP+.6,'star'],[AH+.5,'flower',null,3],[BITE+.55,'yummy'],[FUN+.1,'laugh'],[RUB+.1,'yummy'],[JOY,'joystar',[0,1]]];
    hands[k]=[0,1].map(i=>[[GET+.15,GET+.75,hold(k,i)],[ATE+.02,ATE+.40,null],[RUB-.35,RUB+.1,rub(k,i)],[JOY-.75,JOY-.30,null]]); }
  return { jupKeep:true, cam:1.25, mateCam:.98, camF:1.5, leanMax:.13, seconds:END, hopEnd:null, hops:[HOP], move, look, face, fx, hands, nod, lean, squat,
    run:(k,t)=>t>go[k]&&t<arr[k]?IN(go[k]+.05,go[k]+.35,99,100,t):0,
    /* 踮腳看對方的麵包：兩人輪流踮一下 */
    toe:(k,t)=>.020*IN(UP+1.8+(k==='m'?.5:0),UP+2.15+(k==='m'?.5:0),UP+2.7+(k==='m'?.3:0),UP+3.1+(k==='m'?.2:0),t),
    /* 好吃，身體左右搖 */
    sway:(k,t)=>[IN(BITE+.8,BITE+1.3,Q(15.9),Q(16.5),t),t-BITE],
    gaze:(k,t)=>.5*IN(SNIFF,SNIFF+.4,AH-.4,AH,t),
    T:{B,HOP,GET,UP,DOWN,SNIFF,AH,BITE,GIVE,TASTE,FUN,L1,L2,ATE,RUB,JOY,END},
    build(S){ const C=globalThis.__martChoice, P={}; for(const k of K){ const f=makeBread(C?.type==='bakery'&&C[k]||BASE[k],-OUT[k]); S.add(f.g); P[k]={f,steam:makeSteam(S,4)}; } return P; },
    end(){ const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } },
    actor(k,t,A){ if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(END-1,END,t))); },
    props(t,H,_,P){ const bq=new THREE.Quaternion(), sq=new THREE.Quaternion();
      for(const k of K){ const A=PP()[k], p=P[k], f=p.f, s=SC[k], w=on(k,t); f.g.visible=w>.02&&!!A?.on; if(!A?.on) continue; f.bite(min(nOf(k,t),3));
        A.body.getWorldQuaternion(bq); H.S.getWorldQuaternion(sq).invert(); bq.premultiply(sq);
        /* 麵包跟著兩隻手掌的中間：手到哪裡、麵包就到哪裡，不會飄在空中 */
        const eat=max(...[BITE,L1,L2].map(b=>IN(b-.75,b-.06,b+.16,b+.75,t))), g=IN(...GIVE[k],t), flat=f.tilt*(1-.75*max(eat,g));
        const c=H.palms(k).add(V(0,.016*s+.012*s,.030*s).applyQuaternion(bq)); f.g.position.copy(c); f.g.quaternion.copy(bq).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(-flat,0,0))); f.g.scale.setScalar(Z*s*w+1e-4); p.at=c.clone();
        p.steam.update(t+(k==='a'?.4:0),c.clone().add(V(0,f.top*.55*Z*s,0)),w*(1-E(BITE-.9,BITE-.3,t))*.9,{r:.014,h:.085,size:.040}); }
      const c=globalThis.__actClose??={k:0,at:V()}, x=IN(IN1-.2,IN1+.9,FUN+.9,OUT1+1.0,t), v=IN(Q(2.2),Q(3.1),JOY+2.3,END-.1,t)*.7, F=H.S.localToWorld(V(0,0,1)).sub(H.S.localToWorld(V()));   /* 展示、聞香靠近一點；交換吃再近一點 */
      c.cine=1; c.front=1; c.k=max(x,v); c.at.copy(H.S.localToWorld(V(0,.30,0))); c.yaw=Math.atan2(F.x,F.z); c.el=12*PI/180; c.w=1.10-.12*x; c.h=.92-.06*x; } }; };
act.soft=true;
export const BAKERY={xBakery:act};
