/* 12-22 市長家院子的聖誕動作 40 秒版：摸麋鹿＋餵紅蘿蔔（Lv1～5）、薑餅人下午茶（Lv4、5）。引擎在 vip_xmas_acts.js。
   麋鹿是院子裡本來的兩隻（xmas_yard.js 給的 yard.deer(i)，低頭由這裡控制）；茶桌、椅子也是本來的，兩個馬克杯先收起來、換成拿得到的位置。 */
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);

/* ===== 摸麋鹿、餵紅蘿蔔 ===== */
const BITE={a:[21.8,23.1,24.4],m:[27.3,28.5,29.7]}, DI={m:0,a:1};
const M0=[-.830,2.995], A0=[-.550,2.575], MF=[-.866,3.020], AF=[-.590,2.600], AE=[-.576,2.606], AC=[-.420,2.885];   // AC：兩個人互動時 Avery 站出來的位置（離麋鹿遠一點，和市長面對面）
//   // 站在麋鹿頭的後側面：臉朝鏡頭，不會和麋鹿的頭重疊
const deerX=(k,t)=>{ const pet=(k==='m'?.40:.38)+.06*sin(t*2.1+(k==='m'?0:2)); const feed=k==='m'?W(25.6,26.4,30.4,31.2,t):W(16.6,17.6,25.6,26.4,t); let x=pet+(.50-pet)*feed; const at=BITE[k]; for(const b of at) x+=.10*W(b-.35,b-.08,b+.05,b+.3,t); const chew=k==='m'?W(27.5,27.7,31.6,32.2,t):W(22,22.2,27,27.6,t); x+=.030*sin(t*13)*chew-.16*(k==='m'?W(30.6,31,32.4,33,t):W(25.6,26,27.4,28,t)); if(k==='a') x+=W(31.0,31.5,34.2,34.9,t)*(.26+.09*sin(t*6)); if(k==='m') x-=.10*W(8,8.6,11,12,t); return x+(1-E(0,.8,t))*(.05-x)*1-(E(38.6,39.9,t))*(x-.05); };
const deerY=(k,t)=>.52*E(.2,1.4,t)*(1-E(38.4,39.8,t))+(k==='a'?.10*sin(t*6)*W(31.2,31.7,34.2,34.8,t):.06*sin(t*3)*W(17,18,20.5,21,t));
const MZ=(k)=>{ const H=HH(), d=H.yard?.deer?.(DI[k]); if(!d) return H.front(k,0,.4,.3); return H.S.worldToLocal(d.neck.localToWorld(H.V(0,.058,.208))); };
const petP=(k,t)=>{ const H=HH(), d=H.yard?.deer?.(DI[k]); if(!d) return H.front(k,0,.45,.25); const u=t*2.1+(k==='m'?0:2), q=H.pos(k); const p=H.S.worldToLocal(d.neck.localToWorld(H.V(k==='m'?.018:.020,.108+.014*cos(u),.166+.014*sin(u)))); return p; };
const LEN=.085, left=(k,t)=>{ let n=0; for(const b of BITE[k]) if(t>=b) n++; return 1-n*.21; };
const feedHand=k=>t=>{ const H=HH(), m=MZ(k), q=H.pos(k), away=(1-W(k==='a'?18.4:26.4,k==='a'?19.6:27.0,99,100,t))*.05, L=LEN*left(k,t); return m.clone().add(H.V(-sin(q.yaw)*(L*.82+away),-.012,-cos(q.yaw)*(L*.82+away))); };
const mid=()=>HH().V(-.600,.215,2.935);
const deerAct={ cam:1.25, mateCam:1.35, rate:.9,
  move:{m:[[...M0,-.50],[.2,1.0,...MF,-.60,1],[6.1,7.0,...MF,1.20,1],[12.0,12.8,...M0,.35],[14.1,15.2,-.765,2.970,1.15,1],[16.9,17.9,...MF,.25,1],[22.6,23.4,...MF,1.0,1],[25.0,25.8,...MF,-.60,1],[30.9,31.8,...MF,1.05,1],[34.6,35.4,...MF,1.20,1],[37.0,37.9,...MF,.62]],a:[[...A0,-.50],[.2,1.0,...AF,-.58,1],[5.9,7.1,...AC,-1.20],[14.2,15.1,-.440,2.905,-1.15,1],[16.6,17.9,...AE,-.58],[25.7,26.9,...AC,-1.05],[29.6,30.8,...AF,-.58],[34.2,35.4,...AC,-1.20],[37.0,37.9,...AC,-.62]]},
  lean:{m:[[1.0,1.8,11.6,12.2,.20],[25.8,26.6,30.4,31.0,.36],[15.3,15.6,16.3,16.7,.04]],a:[[1.2,2.0,5.4,6.0,.20],[15.2,15.6,16.3,16.7,.04],[17.8,18.5,25.2,25.8,.36],[30.7,31.2,33.8,34.4,.32]]},
  headTilt:{a:[[9.0,9.4,11.0,11.5,-.13]],m:[[20.2,20.6,22.4,22.9,.10]]},
  nod:{m:[[10.6,10.9,11.0,11.3,.13]],a:[[15.9,16.2,16.3,16.6,.13],[10.9,11.2,11.3,11.6,.12]]},
  face:{m:[[0,'normal'],[2.4,'smile'],[8.6,'talk'],[10.2,'smile'],[11.6,'normal'],[13.0,'singOpen'],[14.2,'smile'],[15.4,'talk'],[16.4,'smile'],[19.0,'normal'],[22.3,'smile'],[26.2,'normal'],[27.6,'smile'],[29.0,'talk'],[30.2,'smile'],[33.0,'laugh'],[34.6,'smile'],[37.8,'smile'],[38.6,'laugh'],[39.6,'smile']],
        a:[[0,'normal'],[2.0,'smile'],[7.4,'smile'],[9.8,'talk'],[11.2,'smile'],[14.8,'smile'],[17.6,'normal'],[21.9,'singOpen'],[23.0,'smile'],[25.2,'talk'],[26.4,'smile'],[31.4,'normal'],[32.9,'laugh'],[34.8,'smile'],[37.6,'smile'],[38.4,'smile']]},
  fx:{m:[[3.0,'flower',null,3],[8.6,'laugh'],[12.75,'idea',[0,1]],[16.6,'flower',null,3],[24.9,'flower',null,3],[30.0,'flower',null,3],[33.2,'laugh'],[38.0,'flower',null,3]],a:[[3.12,'flower',null,3],[8.72,'laugh'],[14.9,'star'],[16.72,'flower',null,3],[25.02,'flower',null,3],[30.12,'flower',null,3],[33.32,'laugh'],[38.12,'flower',null,3]]},
  look:{m:[[0,()=>MZ('m')],[2.8,'mate'],[4.4,()=>MZ('m')],[6.4,'mate'],[12.4,'cam'],[14.0,'mate'],[21.6,()=>MZ('a')],[22.8,'mate'],[26.2,()=>MZ('m')],[28.9,'mate'],[30.2,()=>MZ('m')],[31.4,'mate'],[37.4,'cam'],[38.8,'mate']],
        a:[[0,()=>MZ('a')],[3.0,'mate'],[4.6,()=>MZ('a')],[6.6,'mate'],[17.4,()=>MZ('a')],[22.8,'mate'],[23.9,()=>MZ('a')],[25.4,'mate'],[31.0,()=>MZ('a')],[32.4,'mate'],[37.4,'cam'],[38.8,'mate']]},
  hands:{m:[[[1.2,1.9,[.105,.300,.105]],[11.8,12.3,null],[14.6,14.9,[.115,.27,.03]],[15.1,15.7,()=>mid()],[16.4,16.9,null],[17.9,18.6,[.105,.300,.105]],[31.0,31.5,null]],
            [[1.2,2.1,t=>petP('m',t)],[5.9,6.4,[-.105,.300,.105]],[11.8,12.3,null],[14.6,14.9,[-.125,.25,.02]],[15.1,15.5,[-.09,.35,.15]],[17.9,18.6,[-.09,.33,.15]],[25.6,26.4,feedHand('m')],[30.4,31.2,null],[37.4,37.8,t=>HH().front('m',-.225+.035*sin(t*13),.55,.10)],[39.2,39.7,null]]],
         a:[[[1.4,2.1,[.105,.300,.105]],[5.3,5.9,null],[17.4,18.0,[.105,.300,.105]],[21.8,21.9,null],[23.3,23.8,[.105,.300,.105]],[25.4,25.9,null]],
            [[1.4,2.3,t=>petP('a',t)],[5.3,5.9,null],[15.2,15.8,()=>mid()],[16.4,16.9,[-.07,.40,.15]],[17.6,18.6,feedHand('a')],[25.3,25.8,null],[30.7,31.3,()=>MZ('a').add(HH().V(.012,-.012,-.004))],[33.7,34.2,null],[37.6,38.0,t=>HH().front('a',-.20+.035*sin(t*13+1),.555,.10)],[39.3,39.8,null]]]},
  build(S,H,K){ const {group,cyl,oval}=K, P={}; P.c=['m','a'].map(()=>{ const g=group(S); g.b=group(g); const c=cyl(g.b,0xff8a2b,0,-LEN/2,0,.0125,LEN,.0045); for(const y of [-.018,-.036,-.054]) cyl(g.b,0xe56f18,0,y,0,.0127+y*.085,.0016); g.lf=group(g); for(let i=0;i<4;i++){ const a=i*1.57+.4, l=oval(g.lf,0x59a24a,.007*cos(a),.014,.007*sin(a),.0035,.017,.0035); l.rotation.set(.35*sin(a),0,-.35*cos(a)); } g.visible=false; return g; });
    /* 美味符號：麋鹿吃到紅蘿蔔時，頭上冒出「紅蘿蔔＋愛心」 */
    { const T=K.THREE, c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d'), blob=(q,k)=>{ g.fillStyle=q; for(const [x,y,a] of [[128,112,78],[70,120,50],[186,120,50],[96,72,46],[160,72,46],[128,206,14],[128,234,8]]){ g.beginPath(); g.arc(x,y,a+k,0,7); g.fill(); } }; blob('#f0c9a8',6); blob('#ffffff',0);
      g.save(); g.translate(96,124); g.rotate(.62); for(const a of [-.45,0,.45]){ g.save(); g.translate(0,-38); g.rotate(a); g.fillStyle='#5cad4f'; g.beginPath(); g.ellipse(0,-17,7,20,0,0,7); g.fill(); g.restore(); } g.fillStyle='#ff8d2e'; g.beginPath(); g.moveTo(-21,-32); g.quadraticCurveTo(0,-46,21,-32); g.quadraticCurveTo(18,14,0,50); g.quadraticCurveTo(-18,14,-21,-32); g.fill(); g.strokeStyle='#e06f18'; g.lineWidth=5; g.lineCap='round'; for(const [y,a,b] of [[-14,-14,-2],[4,2,12],[20,-9,0]]){ g.beginPath(); g.moveTo(a,y); g.lineTo(b,y+2); g.stroke(); } g.restore();
      const hrt=(x,y,k)=>{ g.fillStyle='#ff6f8e'; g.beginPath(); g.moveTo(x,y+k); g.bezierCurveTo(x-1.5*k,y,x-.9*k,y-1.05*k,x,y-.35*k); g.bezierCurveTo(x+.9*k,y-1.05*k,x+1.5*k,y,x,y+k); g.fill(); }; hrt(168,98,30); hrt(196,142,15);
      const tx=new T.CanvasTexture(c); tx.colorSpace=T.SRGBColorSpace; P.yum=['m','a'].map(()=>{ const o=new T.Sprite(new T.SpriteMaterial({map:tx,transparent:true,depthWrite:false})); o.center.set(.5,.05); S.add(o); o.visible=false; return o; }); }
    P.crumb=['m','a'].map(()=>K.puff(S,8,(g,i)=>oval(g,0xff9a3e,0,0,0,.0035))); return P; },
  props(t,H,K,P){ const Y=H.yard; if(Y?.deerHold) for(const k of ['m','a']) { const x=deerX(k,t), y=deerY(k,t), d=Y.deer(DI[k]); Y.deerHold[DI[k]]={x,y}; if(d){ d.rotation.y=d.userData.yaw; d.neck.rotation.set(x,y,0); d.updateMatrixWorld(true); } }
    P.yum.forEach((o,i)=>{ const k=i?'a':'m', w=k==='a'?W(22.2,22.5,25.2,25.5,t):W(27.7,28.0,30.7,31.0,t), d=Y?.deer?.(DI[k]); o.visible=w>.01&&!!d; if(!o.visible) return; const p=H.S.worldToLocal(d.neck.localToWorld(H.V(0,.30,.10))); o.position.set(p.x-.01,p.y+.008*sin(t*3),p.z); o.scale.setScalar(.19*w*(1+.06*sin(t*6))); });
    ['m','a'].forEach((k,i)=>{ const g=P.c[i], end=BITE[k].at(-1)+.55, own=k==='a'?E(15.75,16.0,t):0; g.visible=t>14.85&&t<end; if(g.visible){ const hm=H.palm('m',k==='a'?0:1).add(H.V(0,.010,0)), p=k==='m'?hm:hm.lerp(H.palm('a',1).add(H.V(0,.008,0)),own); g.position.copy(p); const f=W(k==='a'?17.6:25.6,k==='a'?18.6:26.4,99,100,t), q=H.pos(k); g.rotation.set(-1.45*f+ .25*(1-f),q.yaw,k==='a'&&own<1?.25:0,'YXZ'); const s=left(k,t); g.b.scale.set(1,max(.05,s),1); g.scale.setScalar(E(14.85,15.1,t)*(1-E(end-.25,end,t))+1e-4); }
      const n=BITE[k].findLast?.(b=>t>=b); P.crumb[i].at(n?t-n:-1,P.cp?.[k]||(n?MZ(k):H.V()),{v:.12,g:.9,life:.6}); }); },
  end(H){ if(H.yard?.deerHold) H.yard.deerHold.fill(null); }
};

/* ===== 薑餅人下午茶 ===== */
/* 薑餅人分六塊，一口一口少掉。市長先吃手腳，Avery 從腳開始吃，最後只剩頭 */
const EAT={m:[[11.9,'legL'],[14.6,'legR'],[18.6,'armL'],[21.2,'armR'],[35.0,'body'],[36.6,'head']],a:[[13.4,'legL'],[16.0,'legR'],[19.4,'armL'],[20.6,'armR'],[22.2,'body'],[35.8,'head']]};
const biteW=(k,t)=>{ let s=0; for(const [b] of EAT[k]) s=max(s,W(b-.85,b-.12,b+.18,b+.75,t)); return s; }, chewW=(k,t)=>{ let s=0; for(const [b] of EAT[k]) s=max(s,W(b+.25,b+.45,b+1.35,b+1.7,t)); return s; };
const sip=(k,t)=>k==='m'?W(25.6,26.4,28.2,29.0,t):W(26.0,26.8,28.5,29.2,t), blow=(k,t)=>k==='m'?W(24.0,24.4,25.2,25.6,t):W(24.2,24.6,25.5,25.9,t);
const TZ=-.065, side=k=>k==='m'?-1:1, topY=()=>HH().props.top??.325, plate=k=>HH().V(side(k)*.262,topY()+.014,TZ-side(k)*.075), mug=k=>HH().V(side(k)*.262,topY(),TZ+side(k)*.078);
const cookieHand=k=>t=>{ const b=biteW(k,t), d=k==='m'?W(7.4,7.8,10.0,10.5,t):0, sh=k==='a'?W(29.6,30.2,32.6,33.2,t):0, x=-.085+.040*b+d*.035*sin(t*7.5), y=.415+.108*b+d*(.035+.018*abs(sin(t*7.5)))+sh*.055, z=.165+.018*b+sh*.03; return HH().S.worldToLocal(PP()[k].body.localToWorld(HH().V(x,y,z))); };
const mugHand=k=>t=>{ const s=sip(k,t), b=blow(k,t); return HH().S.worldToLocal(PP()[k].body.localToWorld(HH().V(.075-.030*s,.395+.105*s+.055*b,.165+.012*s))); };
const reachW=(k,t)=>{ const o=k==='m'?0:.35; return W(4.9+o,5.6+o,6.0+o,6.8+o,t)+W(23.0+o*.5,23.5+o*.5,23.8+o*.5,24.3+o*.5,t)+W(28.9+o*.6,29.3+o*.6,29.6+o*.6,30.0+o*.6,t); };
const teaAct={ sit:true,
  move:{m:[[-.52,TZ,PI/2]],a:[[.52,TZ,-PI/2]]},
  slide:(k,t)=>(k==='m'?.075:.105)*reachW(k,t)+(k==='m'?.0:.0),
  lean:{m:[[4.9,5.6,6.0,6.8,.42],[23.0,23.5,23.8,24.3,.42],[28.9,29.3,29.6,30.0,.42],[1.2,1.7,3.6,4.2,.12],[31.2,31.6,32.6,33.1,.12]],a:[[5.25,5.95,6.35,7.15,.44],[23.18,23.68,23.98,24.48,.44],[29.1,29.5,29.8,30.2,.44],[1.4,1.9,3.8,4.4,.14]]},
  twist:{m:[[17.6,18.0,38.9,39.6,.0]],a:[]},
  headTilt:{a:[[7.6,8,9.6,10.1,.12],[27.0,27.4,28.4,28.9,.08]],m:[[7.0,7.4,7.8,8.2,-.10]]},
  nod:{m:[[17.9,18.2,18.3,18.6-.2,.10],[20.0,20.3,20.4,20.7,.12]],a:[[17.4,17.7,17.8,18.1,.12],[21.2,21.5,21.6,21.9,.12]]},
  face:{m:[[0,'normal'],[1.4,'smile'],[4.8,'normal'],[6.6,'smile'],[8.0,'talk'],[9.8,'smile'],[11.1,'normal'],[13.0,'smile'],[14.0,'normal'],[16.0,'smile'],[17.2,'talk'],[18.0,'normal'],[19.8,'talk'],[20.6,'normal'],[22.2,'smile'],[23.4,'normal'],[28.2,'smile'],[31.0,'normal'],[33.0,'laugh'],[34.2,'normal'],[37.8,'smile'],[38.6,'smile'],[39.3,'smile']],
        a:[[0,'normal'],[1.7,'singOpen'],[2.9,'smile'],[5.2,'normal'],[7.0,'smile'],[10.0,'talk'],[11.0,'smile'],[12.6,'normal'],[14.6,'smile'],[15.4,'normal'],[17.0,'smile'],[18.4,'talk'],[18.9,'normal'],[21.8,'normal'],[23.0,'smile'],[24.0,'normal'],[28.6,'smile'],[30.4,'normal'],[32.0,'talk'],[33.0,'laugh'],[34.8,'normal'],[37.0,'smile'],[38.8,'smile']]},
  fx:{m:[[1.75,'exclaim',[]],[4.4,'flower',null,3],[8.0,'laugh'],[12.6,'flower',null,3],[16.6,'flower',null,3],[20.0,'laugh'],[23.0,'flower',null,3],[28.6,'flower',null,3],[30.6,'startle',[]],[33.3,'laugh'],[37.8,'flower',null,3]],a:[[1.87,'exclaim',[]],[4.52,'flower',null,3],[8.12,'laugh'],[12.72,'flower',null,3],[16.72,'flower',null,3],[20.12,'laugh'],[23.12,'flower',null,3],[28.72,'flower',null,3],[30.72,'startle',[]],[33.42,'laugh'],[37.92,'flower',null,3]]},
  look:{m:[[0,()=>HH().V(0,topY()+.02,0)],[2.0,'mate'],[5.0,()=>plate('m')],[6.0,'mate'],[11.0,null],[12.9,'mate'],[14.0,null],[15.4,'mate'],[20.9,null],[21.7,'mate'],[23.0,()=>mug('m')],[24.2,()=>HH().palm('m',0)],[28.2,'mate'],[30.6,()=>HH().palm('a',1)],[32.4,'mate'],[34.5,null],[37.0,()=>HH().palms('m')],[38.2,'mate']],
        a:[[0,()=>HH().V(0,topY()+.02,0)],[2.4,'mate'],[5.4,()=>plate('a')],[6.4,'mate'],[12.6,null],[14.4,'mate'],[15.4,null],[17.2,'mate'],[21.7,null],[22.8,'mate'],[23.3,()=>mug('a')],[24.4,()=>HH().palm('a',0)],[28.5,'mate'],[29.5,'mate'],[35.2,null],[36.8,()=>HH().palms('a')],[38.3,'mate']]},
  hands:{m:[[[23.0,23.6,()=>mug('m').add(HH().V(-.012,.030,.012))],[23.6,24.2,mugHand('m')],[28.9,29.5,()=>mug('m').add(HH().V(-.012,.030,.012))],[29.7,30.2,null],[37.0,37.3,t=>pat('m',1,t)],[38.5,39.0,null]],
            [[4.9,5.6,()=>plate('m').add(HH().V(-.008,.018,0))],[6.0,6.6,cookieHand('m')],[36.75,37.1,t=>pat('m',-1,t)],[38.5,39.0,null]]],
         a:[[[23.2,23.8,()=>mug('a').add(HH().V(.012,.030,-.012))],[23.8,24.4,mugHand('a')],[29.1,29.7,()=>mug('a').add(HH().V(.012,.030,-.012))],[29.9,30.4,null],[36.7,37.1,t=>pat('a',1,t)],[38.4,38.9,null]],
            [[5.2,5.9,()=>plate('a').add(HH().V(.008,.018,0))],[6.3,6.9,cookieHand('a')],[36.4,36.8,t=>pat('a',-1,t)],[38.4,38.9,null]]]},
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
  props(t,H,K,P){ ['m','a'].forEach((k,i)=>{ const o=P.set[i], A=PP()[k], yaw=side(k)*-PI/2, V=H.V; if(!A) return;
      /* 薑餅人：盤子上躺著 → 拿在右手，臉朝自己（跳舞時朝對方） */
      const r=k==='m'?0:.35, g=E(5.65+r,6.1+r,t), hand=H.palm(k,1), fw=V(sin(yaw),0,cos(yaw)), c=hand.clone().add(V(0,.040,0)).addScaledVector(fw,.010); o.cookie.position.copy(plate(k)).lerp(c,g); const d=k==='m'?W(7.4,7.9,10.0,10.5,t):0, sh=k==='a'?W(29.7,30.4,32.6,33.2,t):0, flip=PI*(1-max(d,sh)); o.cookie.rotation.set(-PI/2*(1-g),yaw+flip*g,d*.45*sin(t*7.5),'YXZ'); const last=EAT[k].at(-1)[0]; o.cookie.visible=t<last+.05; o.cookie.scale.setScalar(k==='m'?1.25:1.12);
      if(biteW(k,t)>.001){ const n=EAT[k].find(q=>t<q[0]+.05); if(n&&n[1]!=='head'&&n[1]!=='body') o.cookie.rotation.z+=biteW(k,t)*(n[1].startsWith('leg')?PI*.92:(n[1]==='armL'?1.35:-1.35)); }
      for(const [b,n] of EAT[k]) o[n].visible=t<b; const nb=EAT[k].filter(q=>t>=q[0]).at(-1); o.crumb.at(nb?t-nb[0]:-1,c.clone().add(V(0,.02,0)),{v:.08,g:.7,life:.6});
      const u=k==='m'?W(23.5,23.9,29.3,29.7,t):W(23.7,24.1,29.5,29.9,t); const at=H.palm(k,0).add(V(0,-.030,0)).addScaledVector(fw,.016); o.mug.position.copy(mug(k)).lerp(at,u); o.mug.rotation.set(0,0,0); o.mug.rotation.order='YXZ'; o.mug.rotation.y=0; o.mug.rotation.z=(k==='m'?1:-1)*.42*sip(k,t);
      o.steam.forEach((q,j)=>{ const e=(t*.62+j/3)%1; q.position.set(.010*sin(5*e+j)-side(k)*.05*blow(k,t)*e,.055+.085*e,0); q.scale.setScalar(.008*(.4+.9*sin(PI*e))*(1-.6*sip(k,t))); }); }); },
  actor(k,t,A,H,K){ const b=biteW(k,t), c=chewW(k,t), s=sip(k,t); A.head.rotation.x+=.20*b+.035*c*sin(t*15)-.10*s+.10*blow(k,t); 
    if(k==='a'&&s>.5) A.out.v?.(); },
  end(H){ for(const m of H.props.hide||[]) m.visible=true; for(const A of Object.values(PP())) A.out.obj.children[0].position.z=0; }
};
const pat=(k,s,t)=>{ const H=HH(), w=sin(t*13); return H.S.worldToLocal(PP()[k].body.localToWorld(H.V(s*(.045+.020*max(0,w*s)),.375+.012*w*s,.155))); };

export const YARD={xDeer:deerAct,xTea:teaAct};
