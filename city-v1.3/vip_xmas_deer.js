/* 市長家院子：摸麋鹿、餵紅蘿蔔（Lv1～5）。引擎在 vip_xmas_acts.js；麋鹿是院子裡本來的（xmas_yard.js 給的 yard.deer(i)，頭由 deerHold 控制）。 */
import { icon } from './vip_emotion.js';
const PI=Math.PI, {sin,cos,max,min,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=Math.min(1,Math.max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);
const pat=(k,s,t)=>{ const H=HH(), w=sin(t*13); return H.S.worldToLocal(PP()[k].body.localToWorld(H.V(s*(.045+.020*max(0,w*s)),.375+.012*w*s,.155))); };

/* ===== 摸麋鹿、餵紅蘿蔔（12-23 08:02 家長同意的新分鏡，整段重做）=====
   原本：一人一隻、站同一邊、走來走去、頭身體一直轉 → 改成兩個人一起摸同一隻紅鼻子麋鹿，頭在中間、面對面站著，從頭到尾不走動，抬頭就看到對方。
   開頭跳一下（籃子出現）→ 1～8.6 一起摸、相視一笑 → 8.8～13 麋鹿聞籃子、兩人笑 → 13～16 一起蹲下各拿一根 → 16～22 Avery 餵三口，市長看著
   → 22.4～28.6 市長餵三口，Avery 看著、拍手 → 29～34.6 麋鹿蹭 Avery 的臉、大笑、愛心 → 35～37 跟麋鹿揮手 → 跳一下，籃子不見 */
const MP=[-1.372,3.272], AP=[-.872,3.250], BK={m:[-1.246,3.308],a:[-.988,3.305]};   // 市長、Avery 站的地方；一人一個小籃子放在自己腳前面，蹲下手就拿得到
const BITE={a:[18.2,19.5,20.8],m:[24.3,25.6,26.9]}, LEN=.085, FEED={a:[16.4,17.3,21.4,22.0],m:[22.5,23.4,27.5,28.1]};
const nib=(k,t)=>BITE[k].reduce((q,b)=>q+W(b-.30,b-.06,b+.06,b+.30,t),0), chew=(k,t)=>W(BITE[k][0]+.05,BITE[k][0]+.25,BITE[k][2]+1.1,BITE[k][2]+1.6,t);
/* 麋鹿的頭：x 正的是低頭、y 負的是轉向鏡頭（中間 -.85；轉向 Avery -.50、轉向市長 -1.12）。一段一段慢慢接，不抖 */
const deerX=t=>{ const on=E(-1.2,.6,t)*(1-E(37.8,39.2,t)); return on*(.14+.07*sin(t*1.7)*W(1,2,8,9,t)+.62*W(8.9,10.0,12.0,12.9,t)-.48*W(12.8,13.7,14.9,15.8,t)+.07*sin(t*7)*W(10.0,10.3,11.9,12.3,t)+.05*nib('a',t)+.05*nib('m',t)+.016*sin(t*11)*(chew('a',t)+chew('m',t))-.80*W(28.9,30.0,33.4,34.6,t)+.05*sin(t*5)*W(30,30.4,33,33.4,t)); };
const deerY=t=>E(-1.2,.6,t)*(1-E(37.8,39.2,t))*(-.85+.20*W(12.8,13.7,14.9,15.8,t)+.35*W(16.2,17.3,21.6,22.7,t)+.40*W(8.9,10.0,12.0,12.9,t)-.27*W(22.5,23.5,27.6,28.7,t)+.62*W(28.9,30.0,33.4,34.6,t)+.05*sin(t*1.3)*W(1,2,8,9,t)+.06*sin(t*5)*W(30,30.4,33,33.4,t));
const NK=(x,y,z)=>{ const H=HH(), d=H.yard?.deer?.(0); return d?H.S.worldToLocal(d.neck.localToWorld(H.V(x,y,z))):H.V(-1.1,.25,3.24); }, MZ=()=>NK(0,.058,.208), FACE=()=>NK(0,.12,.12), BSK=k=>()=>HH().V(BK[k][0],.05,BK[k][1]);
const petP=(k,t)=>{ const u=t*1.9+(k==='m'?0:1.6); return k==='m'?NK(-.078,.105+.022*cos(u),.045+.030*sin(u)):NK(.080,.080+.018*cos(u),.120+.026*sin(u)); };
const left=(k,t)=>{ let n=0; for(const b of BITE[k]) if(t>=b) n++; return 1-n*.21; };
const feedHand=k=>t=>{ const H=HH(), m=MZ(), q=H.pos(k), away=(1-E(FEED[k][1]-.1,FEED[k][1]+.7,t))*.045, L=LEN*left(k,t); return m.clone().add(H.V(-sin(q.yaw)*(L*.82+away),-.010,-cos(q.yaw)*(L*.82+away))); };
const CH={m:1,a:0};   // 靠鏡頭那一側的手（市長右手、Avery 左手）：摸、拿、餵都用這隻，看得清楚
const inBk=(k,up=0)=>()=>HH().V(BK[k][0],.085+up,BK[k][1]);
const hold=k=>[k==='m'?-.085:.085,.34,.165], other=k=>[k==='m'?.095:-.095,.300,.110];
const act=k=>{ const F=FEED[k]; return [[.4,1.2,t=>petP(k,t)],[8.4,9.0,null],[13.6,14.2,inBk(k)],[14.65,14.95,inBk(k,.085)],[14.95,15.6,hold(k)],[F[0],F[1],feedHand(k)],[F[2],F[3],null]]; };
const wave=k=>t=>HH().front(k,(k==='m'?-1:1)*(.225+.035*sin(t*11+(k==='m'?0:1))),.60,.09);
export const deerAct={ cam:1.25, mateCam:1.25, camF:1.18, rate:1, seconds:39.2, pre:1.45, hopEnd:37.3,
  move:{m:[[...MP,1.16]],a:[[...AP,-1.16]]},
  squat:{m:[[13.1,13.8,14.7,15.5,.92]],a:[[13.2,13.9,14.7,15.5],[29.2,29.9,33.4,34.2,.30]]},
  lean:{m:[[.6,1.4,8.2,8.8,.10],[22.6,23.4,27.4,28.0,.10]],a:[[.6,1.4,8.2,8.8,.10],[13.3,13.9,14.7,15.3,.08],[16.6,17.4,21.3,21.9,.10],[29.2,29.9,33.2,34.0,.09]]},
  nod:{m:[[21.6,21.85,21.95,22.2,.10]],a:[[28.0,28.2,28.25,28.5,.08]]},
  face:{m:[[0,'smile'],[5.6,'normal'],[7.2,'smile'],[9.4,'normal'],[11.9,'laugh'],[13.0,'smile'],[16.4,'normal'],[18.3,'smile'],[23.0,'normal'],[24.4,'smile'],[30.7,'laugh'],[32.4,'smile'],[36.0,'laugh'],[37.0,'smile']],
        a:[[0,'smile'],[5.8,'normal'],[7.0,'smile'],[9.4,'normal'],[11.9,'laugh'],[13.0,'smile'],[16.6,'normal'],[18.3,'singOpen'],[19.3,'smile'],[22.8,'normal'],[24.4,'smile'],[30.4,'laugh'],[32.6,'smile'],[36.0,'laugh'],[37.0,'smile']]},
  fx:{m:[[4.1,'flower',null,3],[12.0,'laugh'],[21.5,'star'],[27.9,'flower',null,3],[30.8,'laugh'],[32.2,'heart']],a:[[4.1,'flower',null,3],[12.0,'laugh'],[21.5,'star'],[27.9,'flower',null,3],[30.8,'laugh'],[32.2,'heart']]},
  look:{m:[[0,FACE],[3.5,'mate'],[5.4,FACE],[9.0,()=>MZ()],[11.6,'mate'],[13.2,BSK('m')],[15.4,'mate'],[17.0,()=>MZ()],[19.0,'mate'],[22.3,()=>MZ()],[27.3,'mate'],[29.2,FACE],[30.6,'mate'],[35.0,FACE],[36.2,'mate']],
        a:[[0,FACE],[3.5,'mate'],[5.4,FACE],[9.0,()=>MZ()],[11.6,'mate'],[13.2,BSK('a')],[15.4,'mate'],[16.5,()=>MZ()],[21.2,'mate'],[22.8,()=>MZ()],[25.2,'mate'],[29.2,FACE],[32.0,'mate'],[35.0,FACE],[36.2,'mate']]},
  hands:{ m:[[[16.0,16.6,null]],[...act('m'),[35.2,35.7,wave('m')],[36.7,37.2,null]]],
          a:[[...act('a'),[25.4,25.9,t=>pat('a',1,t)],[27.4,27.9,null],[29.4,30.1,t=>NK(.075,.07,.13)],[33.3,34.0,null],[35.3,35.8,wave('a')],[36.8,37.3,null]],
             [[25.4,25.9,t=>pat('a',-1,t)],[27.4,27.9,null]]]},
  build(S,H,K){ const {group,cyl,oval,put,THREE}=K, P={}; P.c=['m','a'].map(()=>{ const g=group(S); g.b=group(g); const c=cyl(g.b,0xff8a2b,0,-LEN/2,0,.0125,LEN,.0045); for(const y of [-.018,-.036,-.054]) cyl(g.b,0xe56f18,0,y,0,.0127+y*.085,.0016); g.lf=group(g); for(let i=0;i<4;i++){ const a=i*1.57+.4, l=oval(g.lf,0x59a24a,.007*cos(a),.014,.007*sin(a),.0035,.017,.0035); l.rotation.set(.35*sin(a),0,-.35*cos(a)); } return g; });
    { const mat=new THREE.MeshStandardMaterial({color:0xc08a52,roughness:.9,side:THREE.DoubleSide}); P.bk=['m','a'].map(k=>{ const G=group(S,BK[k][0],.004,BK[k][1]); put(G,new THREE.LatheGeometry([[0,.002],[.036,.002],[.042,.014],[.046,.030],[.050,.042]].map(p=>new THREE.Vector2(...p)),28),mat); for(const [y,r,c2] of [[.012,.0415,0xa8743f],[.026,.0450,0xa8743f],[.042,.0500,0xd9a566]]){ const o=put(G,new THREE.TorusGeometry(r,.0038,8,30),c2,0,y,0); o.rotation.x=PI/2; } cyl(G,0xf3e3c8,0,.024,0,.041,.004); return G; }); }
    /* 美味符號：麋鹿吃到紅蘿蔔時，頭上冒出美味符號（家長確認過的笑臉舔嘴） */
    { const T=K.THREE; P.yum=new T.Sprite(new T.SpriteMaterial({map:icon('yummy'),transparent:true,depthWrite:false})); P.yum.center.set(.5,.05); S.add(P.yum); P.yum.visible=false; }
    P.crumb=['m','a'].map(()=>K.puff(S,8,(g,i)=>oval(g,0xff9a3e,0,0,0,.0035))); return P; },
  props(t,H,K,P){ const Y=H.yard, d=Y?.deer?.(0); if(Y?.deerHold){ const x=deerX(t), y=deerY(t); Y.deerHold[0]={x,y}; if(d){ d.rotation.y=d.userData.yaw; d.neck.rotation.set(x,y,0); d.updateMatrixWorld(true); } }
    const z=K.show(t,this); for(const g of P.bk){ g.visible=z>.01; g.scale.setScalar(z+1e-4); }
    { const w=W(18.4,18.7,20.9,21.2,t)+W(24.5,24.8,27.0,27.3,t), o=P.yum; o.visible=w>.01&&!!d; if(o.visible){ const p=NK(0,.34,.06); o.position.set(p.x,p.y+.008*sin(t*3),p.z); o.scale.setScalar(.115*w*(1+.06*sin(t*6))); } }
    ['m','a'].forEach((k,i)=>{ const g=P.c[i], end=BITE[k][2]+.45, s=k==='m'?-1:1; g.visible=z>.01&&t<end; if(g.visible){ const own=E(14.45,14.65,t), b=H.V(BK[k][0],.004+.078*z,BK[k][1]), p=b.lerp(H.palm(k,CH[k]).add(H.V(0,.008,0)),own), f=E(FEED[k][0],FEED[k][1],t), q=H.pos(k); g.position.copy(p); g.rotation.set(-1.45*f+.12*(1-f)*own,q.yaw,(1-own)*s*.16,'YXZ'); g.b.scale.set(1,left(k,t),1); g.scale.setScalar(z*(1-E(end-.22,end,t))+1e-4); }
      const n=BITE[k].findLast?.(b=>t>=b); P.crumb[i].at(n?t-n:-1,n?MZ():H.V(),{v:.12,g:.9,life:.6}); }); },
  end(H){ if(H.yard?.deerHold) H.yard.deerHold.fill(null); }
};

