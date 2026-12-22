/* 12-22 市民廣場的聖誕動作：堆小雪人、丟雪球、市長扮聖誕老公公。引擎在 vip_xmas_acts.js。m＝市長、a＝Avery，手 0＝左手、1＝右手。 */
import { createMayorChristmasHeadwear } from './vip_mayor_headwear.js?v=3';
const PI=Math.PI, {sin,cos,min,max}=Math;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); };
const KNEE=[[.105,.300,.105],[-.105,.300,.105]];
const LITE=[[.05,.36,.165],[-.05,.36,.165]];   // 兩手在胸前捧東西

/* ===== 1 堆小雪人 ===== */
const RB=.085, RT=.060, N=[0,-.10], HM=.045, NM=.030;   // HM：滾雪球的小雪堆高度；NM：雪人底下的雪
const snow1={
  move:{m:[[-.36,.05,.5],[9.0,10.6,-.125,-.02,2.14],[13.0,13.8,-.15,.0,1.45],[20.4,21.3,-.125,-.01,2.05],[25.0,25.8,-.16,.02,1.35],[28.6,29.2,-.125,-.01,2.05],[30.9,32.3,-.30,.12,1.75],[33.4,34.5,-.115,.12,1.57],[37.2,38.2,-.17,.14,.65]],
        a:[[.33,.05,-.5],[12.2,13.6,.12,-.01,-2.21],[15.8,16.5,.15,.03,-1.2],[17.0,17.8,.095,.045,-2.05],[19.6,20.4,.16,.03,-1.45],[28.5,29.1,.12,-.01,-2.21],[30.9,32.3,.28,.12,-1.75],[33.4,34.5,.092,.12,-1.57],[37.2,38.2,.15,.14,-.65]]},
  squat:{m:[[.3,1.2,8.6,9.4],[10.6,11.2,12.2,13.0]],a:[[.5,1.4,11.2,12.0]]},
  lean:{m:[[4.0,4.7,8.4,9.2,.60],[10.6,11.2,12.0,12.8,.30],[21.4,22,24.6,25.2,.16],[29.0,29.4,30.4,30.9,.16]],a:[[4.2,4.9,11.0,11.8,.58],[13.6,14.2,15.2,15.8,.24],[17.8,18.2,19.0,19.6,.25],[29.0,29.4,30.4,30.9,.2]]},
  headTilt:{m:[[32.6,33,33.3,33.7,.12]],a:[[32.5,32.9,33.3,33.7,-.14],[24.0,24.5,25.2,25.7,.12]]},
  nod:{m:[[15.2,15.5,15.6,15.9,.14]],a:[[25.3,25.6,25.7,26.0,.14]]},
  face:{m:[[0,'normal'],[1.6,'smile'],[3.4,'normal'],[5.6,'talk'],[6.8,'smile'],[8.6,'normal'],[12.0,'smile'],[14.9,'talk'],[16.2,'smile'],[21,'normal'],[24.2,'smile'],[26.8,'normal'],[29.0,'normal'],[30.5,'smile'],[32.4,'talk'],[33.4,'smile'],[35.5,'laugh'],[37.6,'smile']],
        a:[[0,'normal'],[2.0,'smile'],[3.4,'normal'],[6.9,'talk'],[8.0,'smile'],[11.4,'normal'],[15.0,'smile'],[17.2,'normal'],[18.7,'smile'],[22.0,'talk'],[23.0,'smile'],[25.0,'smile'],[26.8,'normal'],[30.5,'smile'],[35.5,'laugh'],[37.4,'smile'],[38.4,'talk'],[39.2,'smile']]},
  fx:{m:[[26.9,'startle'],[35.7,'laugh']],a:[[18.8,'flower',null,3],[27.15,'startle'],[31.2,'star'],[37.8,'flower',null,true]]},
  build(S,H,K){ const {group,oval,put,cyl,M,THREE}=K, snow=M(0xf4f8ff,.95), P={};
    P.big=group(S); P.top=group(S); for(const [g,r] of [[P.big,RB],[P.top,RT]]){ g.b=oval(g,snow,0,0,0,r,r*.95,r); g.r=r; for(let i=0;i<9;i++){ const a=i*2.4,u=((i*.618)%1)*1.4-.7,q=Math.sqrt(1-u*u); oval(g.b,snow,q*cos(a)*.9,u*.9,q*sin(a)*.9,.26); } }
    const f=P.top; f.face=group(f); for(const s of [-1,1]){ oval(f.face,0x23262d,s*.021,.012,.053,.0065); oval(f.face,0xffb3b0,s*.034,-.010,.046,.010,.006,.004); } for(let i=-2;i<3;i++) oval(f.face,0x23262d,i*.0085,-.021+.0022*i*i,.0535,.0032);
    for(const y of [.022,-.012]) oval(P.big,0x23262d,0,y+.015,.0835,.0065);
    P.heap=[['m',.088],['a',.072]].map(([k,r])=>{ const s0=snow1.move[k][0], d=k==='m'?.15:.115, g=group(S,s0[0]+sin(s0[2])*d,0,s0[1]+cos(s0[2])*d); oval(g,snow,0,0,0,r,HM,r*.92); oval(g,snow,r*.55,0,r*.2,r*.6,HM*.7,r*.6); oval(g,snow,-r*.5,0,-r*.25,r*.62,HM*.75,r*.6); return g; }); P.base=oval(S,snow,N[0],0,N[1],.125,NM,.115);
    P.carrot=group(S); const c=cyl(P.carrot,0xff8a2b,0,0,.022,.0015,.05,.0105); c.rotation.x=PI/2; oval(P.carrot,0x5aa04c,0,0,-.006,.005,.005,.008);
    P.scarf=group(S); P.sc=Array.from({length:26},(_,i)=>{ const o=oval(P.scarf,Math.floor(i/3)%2?0xfff3dc:0xd23a36,0,0,0,.0125,.0125,.0125); return o; });
    P.puff=K.puff(S,12,(g,i)=>oval(g,snow,0,0,0,.006+.003*(i%3))); P.puff2=K.puff(S,10,(g,i)=>oval(g,snow,0,0,0,.006)); return P; },
  /* 雪球在哪裡（舞台座標） */
  ball(H,k,t){ const m=k==='m', L=H.def, r=L.rad(k,t), V3=(x,y,z)=>H.track([[0,0,[x,y,z]]],1).p, s0=L.move[k][0], g=[s0[0]+sin(s0[2])*(m?.15:.115),s0[1]+cos(s0[2])*(m?.15:.115)], roll=.022*sin((t-3.1)*2.6+(m?0:1))*E(4.8,5.3,t)*(1-E(m?7.7:10.4,m?8.2:10.9,t));
    const hand=()=>H.palms(k), low=()=>V3(g[0]+sin(s0[2])*roll,HM+r*.9,g[1]+cos(s0[2])*roll), carry=()=>H.front(k,0,m?.34:.36,m?.258:.250);
    if(m) return H.track([[0,0,hand],[4.1,4.8,low],[8.5,9.4,carry],[10.7,11.9,()=>V3(N[0],NM+RB*.88,N[1])]],t).p;
    return H.track([[0,0,hand],[4.1,4.8,low],[11.1,12.1,carry],[13.7,14.9,()=>V3(N[0],(NM+RB*1.81)+RT*.72,N[1]),.02]],t).p; },
  rad:(k,t)=>k==='m'?.022+.036*E(.8,4.0,t)+(RB-.058)*E(4.8,8.0,t):.018+.028*E(1.0,4.1,t)+(RT-.046)*E(4.8,10.4,t),
  get hands(){ const L=this, H=()=>globalThis.__xshow().show;
    const on=(k,i,dn=.35)=>t=>{ const h=H(), c=L.ball(h,k,t), r=L.rad(k,t), q=h.pos(k), s=i?-1:1, b=E(4.1,4.8,t)*(1-E(k==='m'?8.5:11.1,k==='m'?9.4:12.1,t)); const side=.86*r, back=r*(.42-.12*b), up=r*(.05+dn*b); return c.clone().add(h.V(s*side*cos(q.yaw)-back*sin(q.yaw),up,-s*side*sin(q.yaw)-back*cos(q.yaw))); };
    const pack=(s,k)=>t=>{ const h=H(), r=L.rad(k,t), z=.3; return h.front(k,s*(r*.8+.012*Math.abs(sin(t*7)))/(k==='m'?.56:.448),(k==='m'?.31:.33)+s*.012*sin(t*7),k==='m'?.17:.16); };
    const top=(x,y,z)=>t=>{ const h=H(); return L.head(h,t).add(h.V(x,y,z)); };
    const scarf=i=>t=>{ const h=H(), p=L.scarfEnd(h,t,i); return p; };
    const pat=(k,s,y)=>t=>{ const h=H(), q=h.pos(k); return h.V(N[0]+(q.x-N[0])*.62+s*.05*cos(q.yaw),y+.008*sin(t*9+s),N[1]+(q.z-N[1])*.62-s*.05*sin(q.yaw)); };
    return {
      m:[0,1].map(i=>[[.4,1.2,pack(i?-1:1,'m')],[4.0,4.2,on('m',i)],[12.0,12.7,null],
        ...(i?[[14.9,15.3,[-.12,.40,.15]],[16.0,16.5,null]]:[]),
        [20.7,21.3,scarf(i)],[24.4,25.2,null],[28.9,29.4,top(i?-.035:-.045,0,i?.045:-.030)],[30.4,31.0,null],
        ...(i?[[34.4,34.9,[-.12,.50,.13]],[35.05,35.25,()=>H().V(-.004,.245,.18)],[35.6,36.1,null]]:[[33.0,33.4,null]])]),
      a:[0,1].map(i=>[[.6,1.4,pack(i?-1:1,'a')],[4.0,4.2,on('a',i)],[15.0,15.5,null],
        ...(i?[[16.4,16.9,[-.115,.30,.06]],[17.1,17.6,[-.05,.42,.165]],[18.0,18.6,()=>H().V(.018,(NM+RB*1.81)+RT*.72,N[1]+RT+.026)],[19.0,19.5,null]]:[]),
        [28.9,29.4,top(i?.045:.035,-.005,i?-.030:.040)],[30.4,31.0,null],
        ...(i?[]:[[34.4,34.9,[.11,.54,.12]],[35.05,35.25,()=>H().V(.004,.245,.18)],[35.6,36.1,null]]),
        ...(i?[[38.0,38.4,[-.17,.56,.10]],[39.2,39.7,null]]:[])])}; },
  /* 雪人的頭：26 秒慢慢歪掉，29.4 秒扶正 */
  wob:t=>E(26.0,27.0,t)*(1-E(29.4,30.2,t)),
  head(H,t){ const w=this.wob(t); return H.V(N[0]+.030*w,(NM+RB*1.81)+RT*.72-.007*w,N[1]+.006*w); },
  scarfEnd(H,t,i){ const u=E(22.2,24.2,t), a=i?1:-1; const hold=H.front('m',i?-.11:.11,.38,.17), c=H.V(N[0],(NM+RB*1.81)+.004,N[1]+.0), wrap=c.clone().add(H.V(-.058,.0,(i?.045:-.035))); return hold.lerp(wrap,u); },
  look:{m:[[0,t=>L1('m',t)],[5.6,'mate'],[6.8,t=>L1('m',t)],[12.6,'mate'],[13.6,t=>L1('a',t)],[15.0,'mate'],[17.0,t=>L1('a',t)],[27.6,'mate'],[28.6,t=>L1('a',t)],[32.4,'mate'],[33.4,t=>L1('a',t)],[34.2,'mate'],[37.6,'cam']],
        a:[[0,t=>L1('a',t)],[6.9,'mate'],[8.0,t=>L1('a',t)],[10.4,t=>L1('m',t)],[11.4,t=>L1('a',t)],[15.2,'mate'],[16.3,t=>L1('a',t)],[21.8,'mate'],[23,t=>L1('a',t)],[25,'mate'],[26.2,t=>L1('a',t)],[27.8,'mate'],[28.7,t=>L1('a',t)],[34.2,'mate'],[37.6,'cam']]},
  props(t,H,K,P){ const L=this; for(const k of ['m','a']){ const g=k==='m'?P.big:P.top, r=L.rad(k,t), c=k==='a'&&t>15?L.head(H,t):L.ball(H,k,t); if(!c) continue; g.position.copy(c); g.scale.setScalar(r/g.r); const rl=(t>4.8&&t<(k==='m'?8.2:10.9))?(t-4.8)*1.7:0; g.b.rotation.x=rl; }
    P.heap.forEach((g,i)=>{ const z=E(0,.6,t)*(1-.55*(i?E(10.8,12.0,t):E(8.4,9.4,t)))+1e-4; g.scale.set(z,z*(1-.3*(1-z)),z); }); P.base.scale.set(.125*E(.2,.9,t)+1e-4,NM*E(.2,.9,t)+1e-4,.115*E(.2,.9,t)+1e-4);
    P.top.rotation.z=-.42*L.wob(t); P.top.face.visible=true; P.top.face.scale.setScalar(max(.001,E(15.2,16.0,t))); P.big.children.slice(1).forEach(o=>{ o.visible=t>15.3; });
    const c=L.head(H,t); P.carrot.visible=t>16.75; if(t<18.5) P.carrot.position.copy(H.palm('a',1)).add(H.V(0,.012,0)); const goal=c.clone().add(H.V(0,0,RT*.93)); if(t>=18.0) P.carrot.position.lerp(goal,E(18.35,18.65,t)); P.carrot.rotation.set(0,E(18.0,18.5,t)<1?-.6*(1-E(18.0,18.5,t)):0,0); if(t>18.65){ P.carrot.position.copy(goal); }
    /* 圍巾：先拉在兩手中間，再繞到脖子上 */
    P.scarf.visible=t>21.0; const u=E(22.2,24.2,t), h0=H.palm('m',0), h1=H.palm('m',1), neck=H.V(N[0]+.006*L.wob(t),(NM+RB*1.81)+.002,N[1]); P.sc.forEach((o,i)=>{ const f=i/25; const hold=h0.clone().lerp(h1,f).add(H.V(0,-.045*sin(PI*f)+.01,0)); const a=PI*.12+f*2*PI*1.0; const ring=i<20?neck.clone().add(H.V(.052*sin(a*20/19*1.0),.0,.052*cos(a))):neck.clone().add(H.V(.026+.004*(i-20),-.006-.0125*(i-19),.058+.004*(i-20))); o.position.copy(hold.lerp(ring,E(i/60,.55+i/60,u))); o.scale.setScalar(.0125*E(21.0,21.5,t)); });
    P.puff.at(t-11.9,H.V(N[0],.01,N[1]),{v:.16,g:.3,life:.8}); P.puff2.at(t-14.9,H.V(N[0],.19,N[1]),{v:.14,g:.4,life:.7}); }
};
const L1=(k,t)=>{ const H=globalThis.__xshow().show; return k==='a'&&t>15?snow1.head(H,t):(snow1.ball(H,k,t)||H.V(0,.15,0)); };

/* ===== 2 丟雪球 ===== */
const THROW=[ // 誰丟、出手、到達、打到哪裡（舞台座標；null＝躲開，落在後面）
  {k:'a',t0:8.0,t1:8.55,hit:'m'},{k:'m',t0:14.2,t1:14.85,miss:[.80,.02,-.16]},{k:'a',t0:18.6,t1:19.25,miss:[-.82,.02,-.14]},{k:'m',t0:22.4,t1:22.95,hit:'a'},{k:'m',t0:28.2,t1:28.55,mid:1},{k:'a',t0:28.2,t1:28.55,mid:1}];
const MID=[0,.36,.02];
const packs={a:[[1.4,6.6],[15.9,17.6],[24.2,26.6]],m:[[11.4,13.0],[20.2,21.6],[24.2,26.6]]};
const holds={a:[[1.8,8.0],[16.2,18.6],[24.6,28.2]],m:[[11.7,14.2],[20.5,22.4],[24.6,28.2]]};
const bothP=(k)=>i=>{ const y=k==='m'?.33:.35, s=i?-1:1; return t=>globalThis.__xshow().show.front(k,s*(.035+.012*Math.abs(sin(t*7))),y+s*.02*sin(t*7),.17); };
const armOf=(k,i)=>{ const L=[]; for(const [n,[a,b]] of packs[k].entries()){ const t0=holds[k][n][1]; L.push([a,a+.5,bothP(k)(i)]); if(i) L.push([b,b+.5,[-.075,.40,.165]],[t0-.75,t0-.25,[-.20,.545,-.03]],[t0-.17,t0+.05,[-.07,.52,.19]],[t0+.35,t0+.9,null]); else L.push([b,b+.4,null]); } return L; };
const snow2={
  move:{m:[[-.50,0,.55],[8.9,9.6,-.50,0,1.45],[18.55,19.05,-.50,.14,1.9],[19.7,20.2,-.50,0,1.45],[29.4,30.0,-.44,.04,.9],[32.2,34.0,-.088,.05,1.45],[37.6,38.4,-.14,.06,.75]],
        a:[[.50,0,-.2],[.3,.9,.50,0,.45],[6.2,6.9,.50,0,-1.45],[14.15,14.65,.50,.15,-1.95],[15.2,15.7,.50,0,-1.45],[29.4,30.0,.43,.04,-.9],[32.2,34.0,.082,.05,-1.45],[37.6,38.4,.13,.06,-.75]]},
  squat:{m:[[11.0,11.7,12.7,13.3],[19.9,20.5,21.4,22.0],[23.9,24.5,26.4,27.1]],a:[[.9,1.6,5.4,6.1],[15.6,16.2,17.4,18.0],[23.9,24.5,26.4,27.1]]},
  lean:{m:[[13.95,14.15,14.5,14.9,.16],[22.15,22.35,22.7,23.1,.16],[27.95,28.15,28.5,28.9,.16],[18.7,18.95,19.4,19.8,-.12],[9.9,10.2,10.5,10.8,.08],[34.9,35.3,36.3,36.8,.14]],a:[[7.75,7.95,8.3,8.7,.16],[18.35,18.55,18.9,19.3,.16],[27.95,28.15,28.5,28.9,.16],[14.25,14.5,15.0,15.4,-.12],[9.3,9.7,10.5,10.9,.10],[34.3,34.8,36.3,36.8,.16]]},
  tilt:{m:[[18.6,18.95,19.5,19.9,-.16]],a:[[14.2,14.55,15.1,15.5,.16]]},
  face:{m:[[0,'normal'],[2.2,'smile'],[4.4,'normal'],[8.6,'normal'],[9.9,'smile'],[11.6,'smile'],[13.9,'normal'],[14.6,'smile'],[18.9,'smile'],[20.0,'laugh'],[21.2,'smile'],[22.2,'normal'],[23.2,'laugh'],[24.6,'smile'],[25.4,'talk'],[26.4,'smile'],[28.0,'normal'],[28.75,'singOpen'],[30.0,'smile'],[34.6,'talk'],[35.6,'smile'],[37.8,'laugh'],[39.1,'smile']],
        a:[[0,'normal'],[1.2,'smile'],[3.0,'normal'],[4.6,'smile'],[7.6,'normal'],[8.9,'laugh'],[10.8,'smile'],[14.0,'normal'],[15.1,'laugh'],[16.2,'smile'],[18.3,'normal'],[19.3,'smile'],[23.1,'laugh'],[24.6,'smile'],[28.0,'normal'],[28.75,'singOpen'],[30.0,'smile'],[35.8,'talk'],[36.8,'smile'],[37.8,'laugh'],[39.1,'smile']]},
  fx:{m:[[8.6,'startle'],[23.4,'laugh'],[38.0,'laugh']],a:[[9.1,'laugh'],[15.3,'laugh'],[28.75,'exclaim',[0,1]],[33.8,'flower',null,3]]},
  look:{m:[[0,[-.2,.7,1.6]],[3.2,[.1,.5,1.6]],[5.6,[-.6,.8,1.5]],[8.75,'mate'],[11.6,t=>H2('m')],[12.8,'mate'],[20.4,t=>H2('m')],[21.4,'mate'],[24.4,t=>H2('m')],[25.4,'mate'],[28.6,[0,.42,.02]],[30.2,t=>H2f(t)],[33.6,'mate'],[37.9,'cam']],
        a:[[0,'mate'],[1.4,t=>H2('a')],[3.2,'mate'],[4.3,t=>H2('a')],[5.6,'mate'],[16.1,t=>H2('a')],[17.4,'mate'],[24.4,t=>H2('a')],[25.8,'mate'],[28.6,[0,.42,.02]],[30.2,t=>H2f(t)],[33.6,'mate'],[37.9,'cam']]},
  hands:{ m:[[...armOf('m',0),[30.2,30.9,[.17,.45,.16]],[32.0,32.5,null],[35.0,35.4,t=>brush('m',t)],[36.4,36.9,null]],
             [...armOf('m',1),[9.0,9.3,[.06,.44,.13]],[10.0,10.4,null]].sort((a,b)=>a[0]-b[0])],
          a:[[...armOf('a',0),[8.9,9.3,[.02,.51,.155]],[10.4,10.9,null],[30.0,30.0,null]].sort((a,b)=>a[0]-b[0]),
             [...armOf('a',1),[30.2,30.9,[-.17,.46,.15]],[32.0,32.5,null],[34.3,34.8,t=>brush('a',t)],[36.4,36.9,null]]]},
  build(S,H,K){ const {oval,M}=K, snow=M(0xf4f8ff,.95), P={}; P.balls=THROW.map(()=>{ const o=oval(S,snow,0,0,0,.026,.025,.026); o.visible=false; return o; });
    const mk=(g,i)=>oval(g,snow,0,0,0,.007+.004*(i%3)); P.puffs=THROW.slice(0,4).map(()=>K.puff(S,14,mk)); P.boom=K.puff(S,22,mk); P.fl=K.puff(S,30,(g,i)=>K.flake(g,.035+.02*((i*.37)%1))); P.stick=[0,1].map(()=>{ const g=K.group(S); for(let i=0;i<5;i++) oval(g,snow,.012*cos(i*2.4),.010*sin(i*2.4),0,.010,.009,.006); g.visible=false; return g; }); return P; },
  props(t,H,K,P){ THROW.forEach((f,i)=>{ const o=P.balls[i], h=holds[f.k][[0,0,1,1,2,2][i]]; const s=f.k==='m'?1:.88; o.visible=t>h[0]&&t<f.t1; if(!o.visible) return; o.scale.setScalar(.026*s*E(h[0],h[0]+1.2,t)); const two=t<packs[f.k][[0,0,1,1,2,2][i]][1]+.2;
      const pw=E(packs[f.k][[0,0,1,1,2,2][i]][1],packs[f.k][[0,0,1,1,2,2][i]][1]+.4,t), c=H.palms(f.k).lerp(H.palm(f.k,1).add(H.V(0,.020,0)),pw); if(t<f.t0){ o.position.copy(c); f.from=c.clone(); return; } const u=(t-f.t0)/(f.t1-f.t0), a=f.from||c, b=this.aim(f,H); o.position.copy(a).lerp(b,u).add(H.V(0,.10*4*u*(1-u)*(f.mid?.4:1),0)); });
    [0,1,2,3].forEach(i=>{ const f=THROW[i]; P.puffs[i].at(t-f.t1,this.aim(f,H),{v:f.hit?.34:.24,g:1.1,life:.95,up:f.hit?.05:.16}); });
    P.boom.at(t-28.55,H.V(...MID),{v:.42,g:.7,life:1.3}); P.fl.at(t-28.6,H.V(MID[0],MID[1]+.12,MID[2]),{v:1.05,g:.043,life:8.6,up:.55,drag:2.1,sway:.02,size:1});
    /* 沾在肩膀上的雪，最後被拍掉 */
    [['m',8.55,35.6],['a',22.95,36.0]].forEach(([k,a,b],i)=>{ const g=P.stick[i]; g.visible=t>a&&t<b; if(!g.visible) return; const A=globalThis.__xshow().PP[k]; const p=A.body.localToWorld(H.V(k==='m'?.115:-.095,k==='m'?.505:.50,.045)); g.position.copy(H.S.worldToLocal(p)); g.scale.setScalar(max(.001,1-E(b-.9,b,t))*(k==='m'?1:.85)); }); },
  aim(f,H){ if(f.mid) return H.V(...MID); if(f.miss) return H.V(...f.miss); const m=f.hit==='m', A=globalThis.__xshow().PP[f.hit]; return H.S.worldToLocal(A.body.localToWorld(H.V(m?.115:-.095,m?.49:.485,.07))); }
};
const H2=k=>globalThis.__xshow().show.palms(k), H2f=t=>[0,.55-.03*(t-30),.1].reduce((v,x,i)=>v.setComponent(i,x),globalThis.__xshow().show.V());
/* 幫對方拍掉肩膀上的雪 */
const brush=(k,t)=>{ const H=globalThis.__xshow().show, o=k==='m'?'a':'m', m=o==='m', w=Math.max(0,sin(t*8)), q=H.pos(o); return H.front(o,m?.13:-.12,(m?.46:.50)-.02*w,.115); };

/* ===== 3 市長扮聖誕老公公 ===== */
const GIFT=t=>{ const H=globalThis.__xshow().show; return snow3.gift(H,t); };
const gHand=(k,i)=>t=>{ const H=globalThis.__xshow().show, c=snow3.gift(H,t), q=H.pos(k), s=i?-1:1; return c.clone().add(H.V(s*.040*cos(q.yaw)-.010*sin(q.yaw),-.012,-s*.040*sin(q.yaw)-.010*cos(q.yaw))); };
const snow3={
  move:{m:[[-.27,.0,.55],[6.6,7.4,-.27,0,1.05],[13.4,14.0,-.27,0,.35],[18.7,19.5,-.155,0,1.45],[23.4,24.0,-.27,.02,1.1],[33.2,33.9,-.14,.02,1.45],[36.5,37.1,-.24,.02,.55]],
        a:[[.27,.0,-.3],[7.2,7.8,.27,0,-1.05],[18.7,19.6,.095,0,-1.45],[23.4,24.0,.24,.02,-.75],[32.4,33.8,.010,.02,-1.5],[36.2,37.4,.19,.02,-1.0]]},
  jump:{m:[[2.5,2.8,2.85,3.2],[37.3,37.6,37.65,38.0]]},
  squat:{m:[[2.2,2.45,2.5,2.7,.35],[13.1,13.9,17.6,18.4],[37.0,37.25,37.3,37.5,.35]]},
  lean:{m:[[13.3,14.0,17.2,18.0,.34],[20.2,20.8,22.0,22.6,.14],[33.9,34.4,35.9,36.4,.16]],a:[[8.0,8.4,9.2,9.7,.08],[33.8,34.4,35.8,36.3,.10]]},
  spin:(k,t)=>k==='a'?2*PI*E(28.4,31.0,t):0,
  toe:(k,t)=>k==='a'?.012*E(28.3,28.6,t)*(1-E(30.8,31.1,t)):0,
  face:{m:[[0,'normal'],[.9,'smile'],[3.4,'laugh'],[5.0,'smile'],[9.2,'talk'],[11.6,'smile'],[14.6,'normal'],[17.8,'smile'],[20.4,'talk'],[21.8,'smile'],[28.8,'laugh'],[30.2,'smile'],[34.4,'laugh'],[35.8,'smile'],[38.0,'laugh'],[39.2,'smile']],
        a:[[0,'normal'],[1.5,'smile'],[2.9,'normal'],[3.5,'singOpen'],[4.8,'smile'],[8.0,'smile'],[11.0,'talk'],[12.4,'smile'],[15.4,'normal'],[18.4,'smile'],[22.8,'talk'],[23.8,'smile'],[25.6,'singOpen'],[27.2,'smile'],[28.6,'laugh'],[31.0,'smile'],[34.0,'laugh'],[35.8,'smile'],[38.2,'laugh'],[39.3,'smile']]},
  fx:{m:[[1.0,'idea',[0,1]],[34.6,'laugh']],a:[[3.45,'exclaim',[0,1]],[18.6,'flower',null,3],[25.7,'exclaim',[]],[28.9,'jupiter'],[38.3,'laugh']]},
  nod:{m:[[9.4,9.7,9.9,10.2,.12]],a:[[12.6,12.9,13.0,13.3,.12],[12.6+.8,13.7,13.8,14.1,.12]]},
  look:{m:[[0,'cam'],[4.8,'mate'],[13.8,t=>SK(t)],[17.8,t=>GIFT(t)],[20.0,'mate'],[25.6,t=>JP(t)],[29.0,'mate'],[37.0,'cam']],a:[[0,'mate'],[14.6,t=>SK(t)],[18.2,t=>GIFT(t)],[22.6,'mate'],[23.9,t=>GIFT(t)],[25.4,t=>JP(t)],[31.4,'mate']]},
  hands:{m:[[[3.2,3.7,[.115,.33,.125]],[5.6,6.1,null],[8.8,9.3,[.115,.33,.125]],[11.4,11.9,null],[18.2,18.8,gHand('m',0)],[21.9,22.5,null],[33.9,34.5,t=>HUG('m',0,t)],[36.0,36.6,null]],
           [[3.2,3.9,[-.10,.50,.07]],[13.2,13.9,t=>SK(t).add(globalThis.__xshow().show.V(-.0,.105,.02))],[14.4,14.9,t=>RUM(t)],[17.6,18.1,gHand('m',1)],[21.9,22.5,null],[28.8,29.2,[-.05,.42,.15]],[30.4,30.9,null],[33.9,34.5,t=>HUG('m',1,t)],[36.0,36.6,null],[38.2,38.6,[-.17,.55,.10]],[39.3,39.8,null]]],
         a:[[[8.0,8.5,[.03,.43,.145]],[9.6,10.1,null],[21.0,21.6,gHand('a',0)],[25.6,26.1,[.15,.42,.15]],[28.2,28.7,[.24,.47,.03]],[31.0,31.5,null],[33.7,34.3,t=>HUG('a',0,t)],[36.0,36.6,null],[38.0,38.4,[.03,.46,.15]],[39.3,39.8,null]],
            [[8.0,8.5,[-.03,.43,.145]],[9.6,10.1,null],[21.0,21.6,gHand('a',1)],[24.5,24.9,t=>GIFT(t).add(globalThis.__xshow().show.V(0,.045,0))],[25.6,26.1,[-.15,.42,.15]],[28.2,28.7,[-.24,.47,.03]],[31.0,31.5,null],[33.7,34.3,t=>HUG('a',1,t)],[36.0,36.6,null],[38.0,38.4,[-.03,.46,.15]],[39.3,39.8,null]]]},
  /* 禮物：袋子裡 → 市長拿出來 → 遞給 Avery → 打開 */
  gift(H,t){ return H.track([[0,0,()=>RUM(t).add(H.V(0,.0,0))],[17.6,18.7,()=>H.front('m',0,.38,.175)],[20.2,21.4,()=>H.front('m',0,.38,.215).lerp(H.front('a',0,.44,.22),.5)],[21.9,22.9,()=>H.front('a',0,.39,.215)],[25.9,27.2,()=>H.front('a',0,.0,.42).setY(.0)]],t).p; },
  build(S,H,K){ const {group,oval,cyl,box,put,M,THREE}=K, P={}, red=M(0xc3262b,.9), cream=M(0xfffaf0,.95);
    P.sack=group(S); const prof=[[0,.0],[.050,.002],[.072,.025],[.078,.055],[.066,.092],[.036,.122],[.022,.132],[.030,.150],[.034,.156]].map(p=>new THREE.Vector2(...p)); const sm=new THREE.MeshStandardMaterial({color:0xa9783f,roughness:.95,side:THREE.DoubleSide}); put(P.sack,new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(30),28),sm); const rope=put(P.sack,new THREE.TorusGeometry(.0245,.0045,8,24),0xf0c04e,0,.132,0); rope.rotation.x=PI/2; oval(P.sack,0xc3262b,.02,.06,.071,.014,.014,.006); oval(P.sack,0xc3262b,.0,.066,.072,.012,.012,.006);
    P.gift=group(S); P.boxG=group(P.gift); box(P.boxG,0x2f7d5a,0,0,0,.066,.050,.066); box(P.boxG,0xf4c24f,0,.0006,0,.013,.052,.068); box(P.boxG,0xf4c24f,0,.0006,0,.068,.052,.013); P.lid=group(P.gift,0,.029,0); box(P.lid,0x3a9169,0,0,0,.071,.014,.071); box(P.lid,0xf4c24f,0,.0005,0,.014,.0155,.073); box(P.lid,0xf4c24f,0,.0005,0,.073,.0155,.014); for(const s of [-1,1]){ const b=put(P.lid,new THREE.TorusGeometry(.0115,.0042,8,18),0xe2483f,s*.0115,.015,0); b.rotation.set(0,0,s*.5); b.scale.y=.72; } oval(P.lid,0xe2483f,0,.013,0,.006);
    P.jup=group(S); const c=document.createElement('canvas'); c.width=256; c.height=128; const g=c.getContext('2d'); ['#f7dcb0','#e9a567','#fbe9c8','#d98a4e','#f9dfb4','#e7b27a','#fff0d2','#dd9558','#f4cf9d'].forEach((q,i)=>{ g.fillStyle=q; g.fillRect(0,i*14.3,256,15); }); g.fillStyle='#d2603c'; g.beginPath(); g.ellipse(80,82,19,10,0,0,7); g.fill(); g.fillStyle='#eb8a5e'; g.beginPath(); g.ellipse(80,82,11,5,0,0,7); g.fill(); const tx=new THREE.CanvasTexture(c); tx.colorSpace=THREE.SRGBColorSpace;
    P.ball=put(P.jup,new THREE.SphereGeometry(.036,28,20),new THREE.MeshStandardMaterial({map:tx,emissiveMap:tx,emissive:0xffffff,emissiveIntensity:.55,roughness:.6})); const halo=new THREE.Mesh(new THREE.SphereGeometry(.049,20,14),new THREE.MeshBasicMaterial({color:0xffd98a,transparent:true,opacity:.24,depthWrite:false})); P.jup.add(halo); P.or=Array.from({length:5},(_,i)=>K.star(P.jup,[0xffe27a,0xffffff,0xffc56b][i%3],.0062));
    const st=(g,i)=>K.star(g,[0xffe27a,0xffffff,0xff9f6b,0xaee3ff][i%4],.009); P.s1=K.puff(S,20,st); P.s2=K.puff(S,20,st); P.s3=K.puff(S,16,st); return P; },
  /* 換裝：紅外套、白毛邊、皮帶、聖誕帽、白鬍子 */
  dress(A,H,K){ const {put,oval,M,THREE}=K, {out,rigs,body}=A, kit=[], swaps=[], red=new THREE.MeshStandardMaterial({color:0xc3262b,roughness:.92,side:THREE.DoubleSide}), cream=M(0xfffaf0,.96), black=M(0x25252b,.5), gold=M(0xf2be4c,.35);
    const add=(p,geo,mat,x=0,y=0,z=0)=>{ const m=put(p,geo,mat,x,y,z); m.userData.noMerge=1; m.userData.keep=1; kit.push(m); return m; }, lathe=(p,mat,pts)=>add(p,new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(q=>new THREE.Vector2(...q))).getPoints(36),56),mat);
    lathe(body,red,[[.158,.228],[.156,.26],[.150,.32],[.147,.38],[.143,.44],[.134,.478],[.118,.505],[.095,.523],[.068,.534]]).scale.z=.86;
    const hem=add(body,new THREE.TorusGeometry(.157,.0165,12,48),cream,0,.229,0); hem.rotation.x=PI/2; hem.scale.y=.86; const col=add(body,new THREE.TorusGeometry(.070,.0165,12,36),cream,0,.527,0); col.rotation.x=PI/2; col.scale.y=.88;
    const belt=add(body,new THREE.TorusGeometry(.1515,.011,10,48),black,0,.318,0); belt.rotation.x=PI/2; belt.scale.set(1,.86,1.7); add(body,new THREE.BoxGeometry(.046,.040,.010),gold,0,.318,.139); add(body,new THREE.BoxGeometry(.026,.021,.012),black,0,.318,.140);
    const fr=add(body,new THREE.CapsuleGeometry(.0125,.15,6,12),cream,0,.420,.1235); fr.rotation.x=-.07; fr.scale.z=.6;
    for(const r of rigs){ add(r.arm,new THREE.SphereGeometry(.0545,24,16),red); add(r.arm,new THREE.CylinderGeometry(.0525,.047,.10,24,4,true),red,0,-.048,0); swaps.push([r.forearm,r.forearm.material,red]); if(r.upper) swaps.push([r.upper,r.upper.material,red]); const cf=add(r.palm,new THREE.TorusGeometry(.034,.0125,10,28),cream,0,.030,0); cf.rotation.x=PI/2; }
    let face=null, old=null; out.obj.traverse(o=>{ if(o.name==='Mayor baseball lips') face=o.parent; if(o.name==='聖誕麋鹿髮箍') old=o; const tag=o.material?.map?.userData?.vipTag; if(o.isMesh&&!kit.includes(o)&&tag==='print'){ const m=o.material.clone(); m.visible=false; swaps.push([o,o.material,m]); } });
    const b=new THREE.Group(); face.add(b); kit.push(b); const f=(x,y,z,a,c=a,d=a)=>oval(b,cream,x,y,z,a,c,d); /* 臉半徑 .23：鬍子沿著下巴貼一圈，嘴巴露出來 */
    for(let i=0;i<=12;i++){ const a=(i/12-.5)*2.15, X=.205*sin(a), Y=-.125-.030*cos(a*1.3), Z=.165*cos(a); f(X,Y,Z,.044,.050,.040); } for(let i=0;i<7;i++){ const a=(i/6-.5)*1.25; f(.150*sin(a),-.192-.012*cos(a*2),.140*cos(a),.045,.046,.038); } f(0,-.225,.112,.042,.040,.034); for(const s of [-1,1]){ const u=f(s*.040,-.055,.221,.040,.0155,.018); u.rotation.z=s*-.28; }
    if(old){ const hat=createMayorChristmasHeadwear('santa'); face.add(hat); hat.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; }); kit.push(hat); }
    const wear=v=>{ if(wear.on===v) return; wear.on=v; kit.forEach(m=>m.visible=v); swaps.forEach(([o,a,c])=>o.material=v?c:a); if(old) old.visible=!v; }; kit.forEach(m=>m.visible=false); wear.on=false; return wear; },
  actor(k,t,A,H,K){ if(k!=='m') return; A.santa??=this.dress(A,H,K); A.santa(t>2.82&&t<37.62); },
  actorEnd(k,A){ if(k==='m') A.santa?.(false); },
  props(t,H,K,P){ const PPm=globalThis.__xshow().PP.m, q=H.pos('m');
    /* 袋子：變身時出現在背後 → 放到旁邊地上 */
    P.sack.visible=t>2.85&&t<37.62; const back=H.S.worldToLocal(PPm.body.localToWorld(H.V(-.045,.235,-.185))), g=E(13.3,14.2,t); P.sack.position.copy(back).lerp(SK(t),g); P.sack.position.y+=.05*sin(PI*g); P.sack.rotation.set(0,q.yaw,.10*(1-g)); const z=1.0*E(2.85,3.1,t); P.sack.scale.set(z*(1+.03*sin(t*9)*E(14.8,15.2,t)*(1-E(17.2,17.6,t))),z,z);
    P.gift.visible=t>17.5&&t<37.62; P.gift.position.copy(this.gift(H,t)); P.gift.position.y+=.025*E(25.9,27.2,t); P.gift.rotation.y=(t<21.6?H.pos('m').yaw:H.pos('a').yaw)*0+.4; P.gift.scale.setScalar(E(17.4,18.0,t)*(1-E(37.3,37.62,t))+1e-4);
    const o=E(24.9,25.5,t); P.lid.position.set(-.052*o,.029+.055*sin(PI*o)-.045*E(.6,1,o),0); P.lid.rotation.z=1.9*o;
    P.jup.visible=t>25.0&&t<38.4; P.jup.position.copy(JP(t)); P.jup.scale.setScalar(E(25.0,26.0,t)*(1+.05*sin(t*3))*(1-E(37.8,38.4,t))+1e-4); P.ball.rotation.y=t*1.1; P.ball.rotation.z=.12; P.or.forEach((s,i)=>{ const a=t*2.4+i*1.2566; s.position.set(.064*cos(a),.016*sin(a*2+i),.064*sin(a)); s.rotation.y=t*3; });
    const mid=H.front('m',0,.38,.0); P.s1.at(t-2.8,mid,{v:.42,g:.35,life:1.1}); P.s3.at(t-25.0,this.gift(H,t).add(H.V(0,.03,0)),{v:.24,g:.1,life:1.1,up:.1}); P.s2.at(t-37.6,mid,{v:.42,g:.35,life:1.1}); }
};
const SK=()=>globalThis.__xshow().show.V(-.355,0,.115), RUM=t=>SK().add(globalThis.__xshow().show.V(.012*sin(t*6),.135+.010*sin(t*9),.006*cos(t*7)));
/* 小木星：從盒子裡升起來，停在 Avery 面前；轉圈時繞著她，抱抱時飄在兩人上面 */
const JP=t=>{ const H=globalThis.__xshow().show; return H.track([[0,0,()=>snow3.gift(H,min(t,25.8)).add(H.V(0,.02,0))],[25.1,26.6,()=>H.front('a',0,.62,.30).add(H.V(0,.008*sin(t*2),0))],[32.2,33.6,()=>H.V(-.04,.60+.010*sin(t*2),.05)],[37.2,38.4,()=>H.V(-.02,.74,.05)]],t).p; };
const HUG=(k,i,t)=>{ const H=globalThis.__xshow().show, s=i?-1:1, p=.010*sin(t*7); return k==='a'?H.front('m',-s*.115,.33,.105):H.front('a',-s*.105,.455+(i?p:0),.045); };

export const PLAZA={xSnowman:snow1,xSnowball:snow2,xSanta:snow3};
