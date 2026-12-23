/* 12-22 市長家院子的聖誕動作 40 秒版：摸麋鹿＋餵紅蘿蔔（Lv1～5）、薑餅人下午茶（Lv4、5）。引擎在 vip_xmas_acts.js。
   麋鹿是院子裡本來的兩隻（xmas_yard.js 給的 yard.deer(i)，低頭由這裡控制）；茶桌、椅子也是本來的，兩個馬克杯先收起來、換成拿得到的位置。 */
import { deerAct } from './vip_xmas_deer.js?v=x1';
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);

/* ===== 薑餅人下午茶 ===== */
/* 薑餅人分六塊，一口一口少掉。市長先吃手腳，Avery 從腳開始吃，最後只剩頭 */
const EAT={m:[[11.9,'legL'],[14.6,'legR'],[18.6,'armL'],[21.2,'armR'],[35.0,'body'],[36.6,'head']],a:[[13.4,'legL'],[16.0,'legR'],[19.4,'armL'],[20.6,'armR'],[22.2,'body'],[35.8,'head']]};
const biteW=(k,t)=>{ let s=0; for(const [b] of EAT[k]) s=max(s,W(b-.85,b-.12,b+.18,b+.75,t)); return s; }, chewW=(k,t)=>{ let s=0; for(const [b] of EAT[k]) s=max(s,W(b+.25,b+.45,b+1.35,b+1.7,t)); return s; };
const sip=(k,t)=>k==='m'?W(25.6,26.4,28.2,29.0,t):W(26.0,26.8,28.5,29.2,t), blow=(k,t)=>k==='m'?W(24.0,24.4,25.2,25.6,t):W(24.2,24.6,25.5,25.9,t);
const TZ=-.065, side=k=>k==='m'?-1:1, topY=()=>HH().props.top??.325, plate=k=>HH().V(side(k)*.260,topY()+.014,TZ-side(k)*.055), mug=k=>HH().V(side(k)*.276,topY(),TZ+side(k)*.070);
/* 靠桌子的那隻手（市長左手 0、Avery 右手 1）負責拿，餅乾拿起來再換到外側的手 */
const IN=k=>k==='m'?0:1, OUT=k=>1-IN(k), SX=k=>k==='m'?1:-1;
const cookieHand=k=>t=>{ const b=biteW(k,t), d=k==='m'?W(7.4,7.8,10.0,10.5,t):0, sh=k==='a'?W(29.6,30.2,32.6,33.2,t):0, x=-.085+.040*b+d*.035*sin(t*7.5), y=.415+.108*b+d*(.035+.018*abs(sin(t*7.5)))+sh*.055, z=.165+.018*b+sh*.03; return HH().S.worldToLocal(PP()[k].body.localToWorld(HH().V(SX(k)*x,y,z))); };
const mugHand=k=>t=>{ const s=sip(k,t), b=blow(k,t); return HH().S.worldToLocal(PP()[k].body.localToWorld(HH().V(SX(k)*(.075-.030*s),.395+.105*s+.055*b,.165+.012*s))); };
const reachW=(k,t)=>{ const o=k==='m'?0:.35; return W(4.9+o,5.6+o,6.0+o,6.8+o,t)+W(23.0+o*.5,23.5+o*.5,23.8+o*.5,24.3+o*.5,t)+W(28.9+o*.6,29.3+o*.6,29.6+o*.6,30.0+o*.6,t); };
/* 薑餅人一直被手指捏著：腳吃掉就捏身體、身體吃掉就捏頭的下緣，不會懸空 */
const hold=(k,t)=>{ const at=n=>EAT[k].find(q=>q[1]===n)[0], legs=max(at('legL'),at('legR')), z=k==='m'?1.25:1.12; return (.034+(.018-.034)*E(legs+.1,legs+.6,t)+(-.015-.018)*E(at('body')+.1,at('body')+.6,t))*z; };
/* 斜斜坐：從正對桌子往鏡頭轉這麼多（腿伸平，腳才不會踢進桌子） */
export const TEA_TURN=.75;
const teaAct={ sit:true,
  move:{m:[[-.52,TZ,PI/2-TEA_TURN]],a:[[.52,TZ,-PI/2+TEA_TURN]]},
  slide:(k,t)=>{ const s=.0*reachW(k,t); return [(k==='m'?1:-1)*sin(TEA_TURN)*s,cos(TEA_TURN)*s]; },
  lean:{m:[[4.9,5.6,6.0,6.8,.42],[23.0,23.5,23.8,24.3,.42],[28.9,29.3,29.6,30.0,.42],[1.2,1.7,3.6,4.2,.12],[31.2,31.6,32.6,33.1,.12]],a:[[5.25,5.95,6.35,7.15,.44],[23.18,23.68,23.98,24.48,.44],[29.1,29.5,29.8,30.2,.44],[1.4,1.9,3.8,4.4,.14]]},
  side:{m:[4.9,23.0,28.9].map(a=>[a,a+.7,a+1.1,a+1.9,-.56]),a:[5.25,23.18,29.1].map(a=>[a,a+.7,a+1.1,a+1.9,.70])},   // 往桌子那邊側彎，屁股留在椅子上
  headTilt:{a:[[7.6,8,9.6,10.1,.12],[27.0,27.4,28.4,28.9,.08]],m:[[7.0,7.4,7.8,8.2,-.10]]},
  nod:{m:[[17.9,18.2,18.3,18.6-.2,.10],[20.0,20.3,20.4,20.7,.12]],a:[[17.4,17.7,17.8,18.1,.12],[21.2,21.5,21.6,21.9,.12]]},
  face:{m:[[0,'normal'],[1.4,'smile'],[4.8,'normal'],[6.6,'smile'],[8.0,'talk'],[9.8,'smile'],[11.1,'normal'],[13.0,'smile'],[14.0,'normal'],[16.0,'smile'],[17.2,'talk'],[18.0,'normal'],[19.8,'talk'],[20.6,'normal'],[22.2,'smile'],[23.4,'normal'],[28.2,'smile'],[31.0,'normal'],[33.0,'laugh'],[34.2,'normal'],[37.8,'smile'],[38.6,'smile'],[39.3,'smile']],
        a:[[0,'normal'],[1.5,'smile'],[3.8,'talk'],[5.2,'normal'],[7.0,'smile'],[10.0,'talk'],[11.0,'smile'],[12.6,'normal'],[14.6,'smile'],[15.4,'normal'],[17.0,'smile'],[18.4,'talk'],[18.9,'normal'],[21.8,'normal'],[23.0,'smile'],[24.0,'normal'],[28.6,'smile'],[30.4,'normal'],[32.0,'talk'],[33.0,'laugh'],[34.8,'normal'],[37.0,'smile'],[38.8,'smile']]},
  /* 12-22 家長：這裡就是兩個人聊天吃點心，不用驚訝；吃到的那一刻用美味符號 */
  fx:{m:[[3.0,'flower',null,3],[8.2,'laugh'],[12.05,'yummy'],[18.75,'yummy'],[28.6,'flower',null,3],[33.1,'laugh'],[36.75,'yummy'],[38.4,'flower',null,3]],a:[[3.08,'flower',null,3],[8.28,'laugh'],[13.55,'yummy'],[19.55,'yummy'],[28.68,'flower',null,3],[33.18,'laugh'],[35.95,'yummy'],[38.46,'flower',null,3]]},
  look:{m:[[0,()=>HH().V(0,topY()+.02,0)],[2.0,'mate'],[5.0,()=>plate('m')],[6.0,'mate'],[11.0,null],[12.9,'mate'],[14.0,null],[15.4,'mate'],[20.9,null],[21.7,'mate'],[23.0,()=>mug('m')],[24.2,()=>HH().palm('m',0)],[28.2,'mate'],[30.6,()=>HH().palm('a',0)],[32.4,'mate'],[34.5,null],[37.0,()=>HH().palms('m')],[38.2,'mate']],
        a:[[0,()=>HH().V(0,topY()+.02,0)],[2.4,'mate'],[5.4,()=>plate('a')],[6.4,'mate'],[12.6,null],[14.4,'mate'],[15.4,null],[17.2,'mate'],[21.7,null],[22.8,'mate'],[23.3,()=>mug('a')],[24.4,()=>HH().palm('a',1)],[28.5,'mate'],[29.5,'mate'],[35.2,null],[36.8,()=>HH().palms('a')],[38.3,'mate']]},
  hands:{m:[[[4.9,5.6,()=>plate('m').add(HH().V(0,.018,0))],[6.0,6.6,t=>cookieHand('m')(t).add(HH().V(.012,0,0))],[7.1,7.6,null],[23.0,23.6,()=>mug('m').add(HH().V(-.012,.030,.012))],[23.6,24.2,mugHand('m')],[28.9,29.5,()=>mug('m').add(HH().V(-.012,.030,.012))],[29.7,30.2,null],[37.0,37.3,t=>pat('m',1,t)],[38.5,39.0,null]],
            [[5.9,6.6,cookieHand('m')],[36.75,37.1,t=>pat('m',-1,t)],[38.5,39.0,null]]],
         a:[[[6.25,6.95,cookieHand('a')],[36.4,36.8,t=>pat('a',1,t)],[38.4,38.9,null]],
            [[5.2,5.9,()=>plate('a').add(HH().V(0,.018,0))],[6.35,6.95,t=>cookieHand('a')(t).add(HH().V(-.012,0,0))],[7.45,7.95,null],[23.2,23.8,()=>mug('a').add(HH().V(.012,.030,.012))],[23.8,24.4,mugHand('a')],[29.1,29.7,()=>mug('a').add(HH().V(.012,.030,.012))],[29.9,30.4,null],[36.7,37.1,t=>pat('a',-1,t)],[38.4,38.9,null]]]},
  build(S,H,K){ const {group,oval,cyl,put,M,THREE}=K, P={}; let tea=null; H.lot.traverse(o=>{ if(!tea&&o.userData.gardenAction==='tea') tea=o; }); P.top=tea?S.worldToLocal(tea.localToWorld(H.V(.0,.3205,.0))).y:.325; H.props=P;
    P.hide=[]; if(H.yard?.teaMugs) for(const m of H.yard.teaMugs()) if(m){ P.hide.push(m); m.visible=false; }
    const white=M(0xfff6e8,.55), gold=M(0xf0c45a,.4), cocoa=M(0x8a4b20,.6);
    P.set=['m','a'].map(k=>{ const o={}, pl=plate(k), mg=mug(k); const d=group(S,pl.x,P.top,pl.z); cyl(d,white,0,.004,0,.042,.007,.032); const rr=put(d,new THREE.TorusGeometry(.041,.0022,8,36),gold,0,.0078,0); rr.rotation.x=PI/2;
      o.mug=group(S); cyl(o.mug,k==='m'?M(0xc8353c,.55):M(0x2f7d5a,.55),0,.0245,0,.0235,.049,.0195); const rim=put(o.mug,new THREE.TorusGeometry(.0232,.0022,8,30),white,0,.049,0); rim.rotation.x=PI/2; cyl(o.mug,cocoa,0,.0465,0,.0215,.003); for(let i=0;i<3;i++) oval(o.mug,0xffffff,.009*cos(i*2.1),.049,.009*sin(i*2.1),.0062,.004,.0062); const hd=put(o.mug,new THREE.TorusGeometry(.0125,.0036,8,20),white,0,.025,(k==='m'?1:-1)*.028); hd.rotation.y=PI/2; oval(o.mug,0xffffff,side(k)*-.0,.028,.0,.001);
      o.steam=Array.from({length:3},()=>{ const q=oval(o.mug,new THREE.MeshStandardMaterial({color:0xffffff,transparent:true,opacity:.42,depthWrite:false}),0,0,0,.008); q.castShadow=false; return q; });
      /* 薑餅人：頭、身體、兩手、兩腳，正面朝 +z，腳在下 */
      const c=o.cookie=group(S), dough=M(0xb9682f,.85), ice=M(0xfff8e6,.6), th=.0095, part=(n)=>{ const g=group(c); o[n]=g; return g; }, disc=(g,x,y,a,b,r=0)=>{ const q=put(g,new THREE.CylinderGeometry(1,1,th,26),dough,x,y,0); q.scale.set(a,1,b); q.rotation.set(PI/2,0,0); q.rotation.order='ZXY'; q.rotation.z=r; return q; };
      const h=part('head'); disc(h,0,.031,.0185,.0180); for(const s of [-1,1]){ oval(h,0x3a231a,s*.0066,.035,.0058,.0022,.0026,.0014); oval(h,0xf08b80,s*.0108,.0285,.0055,.0028,.0018,.001); } for(let i=-2;i<3;i++) oval(h,ice,i*.0027,.0245+.0008*i*i,.0056,.0015,.0012,.001);
      const b=part('body'); disc(b,0,0,.0165,.0205); for(const y of [.008,-.004]) oval(b,k==='m'?0xd2373a:0x3d8f63,0,y,.0060,.0031,.0031,.0018); for(let i=-2;i<3;i++) oval(b,ice,i*.0036,.0152-.0006*i*i,.0056,.0018,.0014,.001);
      for(const [n,s] of [['armL',1],['armR',-1]]){ const g=part(n); disc(g,s*.0215,.0085,.0135,.0080,s*.35); oval(g,ice,s*.0285,.0112,.0055,.0012,.0050,.001); } for(const [n,s] of [['legL',1],['legR',-1]]){ const g=part(n); disc(g,s*.0095,-.0255,.0095,.0135,s*.22); oval(g,ice,s*.0118,-.0325,.0055,.0056,.0012,.001); }
      o.crumb=K.puff(S,7,(g,i)=>oval(g,dough,0,0,0,.0028)); return o; });
    return P; },
  props(t,H,K,P){ ['m','a'].forEach((k,i)=>{ const o=P.set[i], A=PP()[k], yaw=H.pos(k).yaw, V=H.V; if(!A) return;
      /* 薑餅人：盤子上躺著 → 拿在右手，臉朝自己（跳舞時朝對方） */
      const r=k==='m'?0:.35, g=E(5.65+r,6.1+r,t), hand=H.palm(k,IN(k)).lerp(H.palm(k,OUT(k)),E(6.6+r,7.0+r,t)), fw=V(sin(yaw),0,cos(yaw)), c=hand.clone().add(V(0,hold(k,t),0)).addScaledVector(fw,.010); o.cookie.position.copy(plate(k)).lerp(c,g); const d=k==='m'?W(7.4,7.9,10.0,10.5,t):0, sh=k==='a'?W(29.7,30.4,32.6,33.2,t):0, flip=PI*(1-max(d,sh)); o.cookie.rotation.set(-PI/2*(1-g),yaw+flip*g,d*.45*sin(t*7.5),'YXZ'); const last=EAT[k].at(-1)[0]; o.cookie.visible=t<last+.05; o.cookie.scale.setScalar(k==='m'?1.25:1.12);
      if(biteW(k,t)>.001){ const n=EAT[k].find(q=>t<q[0]+.05); if(n&&n[1]!=='head'&&n[1]!=='body') o.cookie.rotation.z+=biteW(k,t)*(n[1].startsWith('leg')?PI*.92:(n[1]==='armL'?1.35:-1.35)); }
      for(const [b,n] of EAT[k]) o[n].visible=t<b; const nb=EAT[k].filter(q=>t>=q[0]).at(-1); o.crumb.at(nb?t-nb[0]:-1,c.clone().add(V(0,.02,0)),{v:.08,g:.7,life:.6});
      const u=k==='m'?W(23.5,23.9,29.3,29.7,t):W(23.7,24.1,29.5,29.9,t); const at=H.palm(k,IN(k)).add(V(0,-.030,0)).addScaledVector(fw,.016); o.mug.position.copy(mug(k)).lerp(at,u); o.mug.rotation.set(0,0,0); o.mug.rotation.order='YXZ'; o.mug.rotation.y=0; o.mug.rotation.z=(k==='m'?1:-1)*.42*sip(k,t);
      o.steam.forEach((q,j)=>{ const e=(t*.62+j/3)%1; q.position.set(.010*sin(5*e+j)-side(k)*.05*blow(k,t)*e,.055+.085*e,0); q.scale.setScalar(.008*(.4+.9*sin(PI*e))*(1-.6*sip(k,t))); }); }); },
  actor(k,t,A,H,K){ const b=biteW(k,t), c=chewW(k,t), s=sip(k,t); A.head.rotation.x+=.20*b+.035*c*sin(t*15)-.10*s+.10*blow(k,t); 
    if(k==='a'&&s>.5) A.out.v?.(); },
  end(H){ for(const m of H.props.hide||[]) m.visible=true; for(const A of Object.values(PP())) A.out.obj.children[0].position.x=A.out.obj.children[0].position.z=0; }
};
const pat=(k,s,t)=>{ const H=HH(), w=sin(t*13); return H.S.worldToLocal(PP()[k].body.localToWorld(H.V(s*(.045+.020*max(0,w*s)),.375+.012*w*s,.155))); };

export const YARD={xDeer:deerAct,xTea:teaAct};
