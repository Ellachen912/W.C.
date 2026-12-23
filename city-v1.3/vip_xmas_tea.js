/* 市長家的下午茶：薑餅人下午茶（聖誕 xTea，40 秒）、一般下午茶（平常 xTeaDay）。Lv4、Lv5。引擎在 vip_xmas_acts.js。
   12-23 14:32 家長：杯子、薑餅人都用茶桌上本來的，不可以自己另外做（會跳圖）；拿東西時屁股先往前移一點、拿到再往後坐回去，不要歪著身體。
   本來的東西由場景給：yard.teaMugs()＝[市長的杯子, Avery 的杯子]，yard.teaGinger()＝[市長的薑餅人, Avery 的薑餅人]（xmas_yard.js、spring/mayor.js）。 */
const PI=Math.PI, {sin,cos,min,max,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, W=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);
const near=(a,b)=>{ const d=((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI; return a+d; };
/* 斜斜坐：從正對桌子往鏡頭轉這麼多（腿伸平，腳才不會踢進桌子） */
export const TEA_TURN=1.0;
const TZ=-.065, SX=k=>k==='m'?1:-1, SC={m:.56,a:.448}, IN=k=>k==='m'?0:1, OUT=k=>1-IN(k), YAW=k=>SX(k)*(PI/2-TEA_TURN), OFF={m:0,a:.35};
const body=(k,x,y,z)=>HH().S.worldToLocal(PP()[k].body.localToWorld(HH().V(x,y,z)));
/* 屁股往前移：SL＝[開始,到前面,開始退,坐回去]，往桌子 x、往鏡頭 z */
const slideOf=(k,w)=>{ const q=YAW(k), X=SX(k)*(k==="m"?.080:.102)*w, Z=.068*w; return [X*cos(q)-Z*sin(q),X*sin(q)+Z*cos(q)]; };
const reach=(list,o=0)=>(t)=>{ let w=0; for(const [a,b,c,d] of list) w=max(w,W(a+o,b+o,c+o,d+o,t)); return w; };

const LAP=[.112,.330,.125];   // Avery 另一隻手放在腿上（不插進裙子裡）
/* ===== 桌上本來的杯子 ===== c：[手碰到, 舉起來, 收回胸前, 開始放回, 放到桌上]；sips：[[舉起,到嘴,放下,回胸前]…] */
function cupKit(C){ const home={}, sip=(k,t)=>{ let s=0; for(const [a,b,c,d] of C.sips) s=max(s,W(a+C.o[k],b+C.o[k],c+C.o[k],d+C.o[k],t)); return s; }, blow=(k,t)=>C.blow?W(...C.blow.map(v=>v+C.o[k]),t):0;
  const at=(k,t)=>{ const o=C.o[k], c=C.c.map(v=>v+o), h=home[k]||HH().V(-SX(k)*.23,.33,0), s=sip(k,t), b=blow(k,t);
    const up=W(c[0]+.05,c[1],c[4]-.35,c[4],t), hold=W(c[1]-.05,c[2],c[3],c[4]-.30,t), g=k==='m'?1:0;
    const p=h.clone(); p.y+=.052*up; p.lerp(body(k,SX(k)*(.040-.030*s),(g?.385:.372)+(g?.070:.066)*s+.030*b,(g?.220:.232)+.004*s),hold);
    /* 手扶在杯子靠自己的那一側 → 拿到胸前時在外側（杯子跟著手一起轉，不會手轉杯子不轉） */
    const q=HH().pos(k).yaw, a0=k==='m'?-PI/2+.35:PI/2-.35, a1=near(a0,q+SX(k)*PI/2), a=a0+(a1-a0)*hold; return {p,a,turn:a-a0,s,yaw:q}; };
  return { sip, blow, grip:k=>t=>{ const c=at(k,t); return c.p.clone().add(HH().V(sin(c.a)*.040,.022,cos(c.a)*.040)); }, look:k=>()=>at(k,HH().t).p,
    begin(){ (HH().yard?.teaMugs?.()||[]).forEach((m,i)=>{ if(m){ const k=i?'a':'m'; m.userData.teaHome??=m.position.clone(); home[k]=HH().S.worldToLocal(m.parent.localToWorld(m.userData.teaHome.clone())); m.parent.userData.inUse=true; } }); },
    draw(t){ (HH().yard?.teaMugs?.()||[]).forEach((m,i)=>{ if(!m) return; const k=i?'a':'m', c=at(k,t); m.position.copy(m.parent.worldToLocal(HH().S.localToWorld(c.p.clone()))); 
      /* 喝的時候杯口往自己倒 */ m.quaternion.setFromAxisAngle(HH().V(cos(c.yaw),0,-sin(c.yaw)),-.55*c.s).multiply(m.quaternion.clone().setFromAxisAngle(HH().V(0,1,0),c.turn)); }); },
    end(){ (HH().yard?.teaMugs?.()||[]).forEach(m=>{ if(m?.userData.teaHome){ m.position.copy(m.userData.teaHome); m.quaternion.identity(); m.parent.userData.inUse=false; } }); } }; }

/* ===== 桌上本來的薑餅人 ===== 整個拿起來就是桌上那一個；咬第一口的那一刻才換成一樣形狀、分成六塊的，一口一口少掉。市長先吃手腳，Avery 從腳開始吃，最後只剩頭 */
const EAT={m:[[11.9,'legL'],[14.6,'legR'],[18.6,'armL'],[21.2,'armR'],[35.0,'body'],[36.6,'head']],a:[[13.4,'legL'],[16.0,'legR'],[19.4,'armL'],[20.6,'armR'],[22.2,'body'],[35.8,'head']]}, GS=1.12;
const biteW=(k,t)=>{ let s=0; for(const [b] of EAT[k]) s=max(s,W(b-.85,b-.12,b+.18,b+.75,t)); return s; }, chewW=(k,t)=>{ let s=0; for(const [b] of EAT[k]) s=max(s,W(b+.25,b+.45,b+1.35,b+1.7,t)); return s; };
const danceW=t=>W(7.4,7.8,10.0,10.5,t), showW=t=>W(31.0,31.6,32.8,33.3,t);
const cookieHand=k=>t=>{ const b=biteW(k,t), d=k==='m'?danceW(t):0, sh=k==='a'?showW(t):0, whole=1-E(EAT[k][1][0]+.1,EAT[k][1][0]+.7,t); return body(k,SX(k)*(-.085+.040*b+d*.035*sin(t*7.5)),.400+(.123-(k==='m'?.045:.070)*whole)*b+d*(.035+.018*abs(sin(t*7.5)))+sh*.055,.165+.018*b+sh*.03); };
/* 一直被手指捏著：腳吃掉就捏身體、身體吃掉就捏頭的下緣，不會懸空 */
const hold=(k,t)=>{ const at=n=>EAT[k].find(q=>q[1]===n)[0], legs=max(at('legL'),at('legR')); return (.046+(.020-.046)*E(legs+.1,legs+.6,t)+(-.018-.020)*E(at('body')+.1,at('body')+.6,t))*GS; };
const ghome={}, gpick=k=>()=>(ghome[k]||HH().V(-SX(k)*.21,.335,.10)).clone().add(HH().V(-SX(k)*(k==='m'?.052:.068),.014,.010));
function gingerParts(S,K,k){ const {group,oval,put,M,THREE}=K, o={g:group(S)}, dough=M(0xbc652e), ice=M(0xfff4da), V=(x,y,z)=>new THREE.Vector3(x,y,z);
  const piece=(n,draw)=>{ const g=o[n]=group(o.g), s=new THREE.Shape(); draw(s); s.closePath(); put(g,new THREE.ExtrudeGeometry(s,{depth:.008,bevelThickness:.002,bevelSize:.0015,bevelSegments:2,curveSegments:9}),dough,0,0,-.004); return g; };
  const rod=(g,a,b,r)=>{ const d=b.clone().sub(a), m=put(g,new THREE.CylinderGeometry(r,r,d.length(),8),ice); m.position.copy(a).addScaledVector(d,.5); m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); };
  const head=piece('head',s=>{ s.moveTo(-.012,.016); s.bezierCurveTo(-.04,.059,.04,.059,.012,.016); }), bd=piece('body',s=>{ s.moveTo(-.019,.0172); s.lineTo(.019,.0172); s.lineTo(.019,-.006); s.lineTo(.0245,-.018); s.lineTo(0,-.027); s.lineTo(-.0245,-.018); s.lineTo(-.019,-.006); });
  for(const [a,l,s1] of [['armL','legL',1],['armR','legR',-1]]){ const ag=piece(a,s=>{ s.moveTo(s1*.019,.0172); s.lineTo(s1*.034,.019); s.bezierCurveTo(s1*.051,.022,s1*.053,-.001,s1*.037,-.003); s.lineTo(s1*.019,-.006); }), lg=piece(l,s=>{ s.moveTo(s1*.0245,-.018); s.lineTo(s1*.031,-.032); s.bezierCurveTo(s1*.038,-.048,s1*.018,-.055,s1*.01,-.042); s.lineTo(0,-.027); });
    rod(ag,V(s1*.03,.017,.007),V(s1*.033,-.002,.007),.0016); rod(lg,V(s1*.009,-.036,.007),V(s1*.029,-.026,.007),.0016); oval(head,0x3c2016,s1*.008,.034,.007,.0026,.0031,.0017); oval(bd,0xc6232a,s1*.006,.012,.008,.006,.0048,.0025); }
  const u=q=>V(q*.0035,.023+.001*q*q,.007); for(let q=-2;q<2;q++) rod(head,u(q),u(q+1),.0012); for(let i=0;i<2;i++) oval(bd,i?0x327552:0xfff4da,0,-i*.01,.008,.0034,.0034,.0024);
  o.crumb=K.puff(S,7,(g)=>oval(g,dough,0,0,0,.0028)); return o; }

/* ----- 薑餅人下午茶（聖誕） ----- */
const COOKIE_T=[4.7,5.4,6.0,6.8], CX=cupKit({o:{m:0,a:.3},c:[23.5,23.95,24.75,28.75,30.0],sips:[[25.9,26.7,28.0,28.6]],blow:[24.8,25.1,25.6,25.9]});
const XS={m:reach([COOKIE_T,[22.5,23.3,23.9,24.7],[28.7,29.5,30.1,30.9]]),a:t=>max(reach([COOKIE_T],.35)(t),reach([[22.5,23.3,23.9,24.7],[28.7,29.5,30.1,30.9]],.3)(t))};
const win3=(k,v)=>[COOKIE_T.map(x=>x+OFF[k]),[22.5,23.3,23.9,24.7].map(x=>x+(k==='a'?.3:0)),[28.7,29.5,30.1,30.9].map(x=>x+(k==='a'?.3:0))].map(w=>[...w,v]);
export const teaAct={ sit:true, legsKeep:true, leanMax:.45,
  move:{m:[[-.52,TZ,YAW('m')]],a:[[.52,TZ,YAW('a')]]}, slide:(k,t)=>slideOf(k,XS[k](t)),
  lean:{m:[...win3('m',.26),[1.2,1.7,3.6,4.2,.10],[31.4,31.8,32.6,33.1,.10]],a:[...win3('a',.30),[1.4,1.9,3.8,4.4,.12]]}, twist:{m:win3('m',.40),a:win3('a',-.22)},   // 上半身轉向桌子，不往旁邊歪；Avery 轉少一點，裙子才蓋得住腿
  headTilt:{a:[[7.6,8,9.6,10.1,.12],[27.0,27.4,28.0,28.5,.08]],m:[[7.0,7.4,7.8,8.2,-.10]]},
  nod:{m:[[17.9,18.2,18.3,18.6-.2,.10],[20.0,20.3,20.4,20.7,.12]],a:[[17.4,17.7,17.8,18.1,.12],[21.2,21.5,21.6,21.9,.12]]},
  face:{m:[[0,'normal'],[1.4,'smile'],[4.8,'normal'],[6.6,'smile'],[8.0,'talk'],[9.8,'smile'],[11.1,'normal'],[13.0,'smile'],[14.0,'normal'],[16.0,'smile'],[17.2,'talk'],[18.0,'normal'],[19.8,'talk'],[20.6,'normal'],[22.2,'smile'],[23.4,'normal'],[28.2,'smile'],[31.0,'normal'],[33.0,'laugh'],[34.2,'normal'],[37.8,'smile'],[38.6,'smile'],[39.3,'smile']],
        a:[[0,'normal'],[1.5,'smile'],[3.8,'talk'],[5.2,'normal'],[7.0,'smile'],[10.0,'talk'],[11.0,'smile'],[12.6,'normal'],[14.6,'smile'],[15.4,'normal'],[17.0,'smile'],[18.4,'talk'],[18.9,'normal'],[21.8,'normal'],[23.0,'smile'],[24.0,'normal'],[28.6,'smile'],[30.4,'normal'],[32.0,'talk'],[33.0,'laugh'],[34.8,'normal'],[37.0,'smile'],[38.8,'smile']]},
  /* 12-22 家長：這裡就是兩個人聊天吃點心，不用驚訝；吃到的那一刻用美味符號 */
  fx:{m:[[3.0,'flower',null,3],[8.2,'laugh'],[12.05,'yummy'],[18.75,'yummy'],[28.6,'flower',null,3],[33.1,'laugh'],[36.75,'yummy'],[38.4,'flower',null,3]],a:[[3.08,'flower',null,3],[8.28,'laugh'],[13.55,'yummy'],[19.55,'yummy'],[28.68,'flower',null,3],[33.18,'laugh'],[35.95,'yummy'],[38.46,'flower',null,3]]},
  look:{m:[[0,()=>HH().V(0,.34,0)],[2.0,'mate'],[4.8,()=>gpick('m')()],[6.2,'mate'],[11.0,null],[12.9,'mate'],[14.0,null],[15.4,'mate'],[20.9,null],[21.7,'mate'],[22.7,CX.look('m')],[28.2,'mate'],[29.0,CX.look('m')],[30.5,()=>HH().palm('a',0)],[32.4,'mate'],[34.5,null],[37.0,()=>HH().palms('m')],[38.2,'mate']],
        a:[[0,()=>HH().V(0,.34,0)],[2.4,'mate'],[5.2,()=>gpick('a')()],[6.6,'mate'],[12.6,null],[14.4,'mate'],[15.4,null],[17.2,'mate'],[21.7,null],[22.5,'mate'],[23.0,CX.look('a')],[28.5,'mate'],[29.3,CX.look('a')],[30.9,'mate'],[35.2,null],[36.8,()=>HH().palms('a')],[38.3,'mate']]},
  hands:{m:[[[4.8,5.5,gpick('m')],[5.9,6.5,t=>cookieHand('m')(t).add(HH().V(.012,0,0))],[7.0,7.5,null],[22.7,23.45,CX.grip('m')],[30.05,30.6,null],[37.0,37.3,t=>pat('m',1,t)],[38.5,39.0,null]],
            [[5.9,6.5,cookieHand('m')],[36.75,37.1,t=>pat('m',-1,t)],[38.5,39.0,null]]],
         a:[[[4.6,5.1,LAP],[6.25,6.85,cookieHand('a')],[36.4,36.8,t=>pat('a',1,t)],[38.4,38.9,null]],
            [[5.15,5.85,gpick('a')],[6.25,6.85,t=>cookieHand('a')(t).add(HH().V(-.012,0,0))],[7.35,7.85,null],[23.0,23.75,CX.grip('a')],[30.35,30.9,null],[36.7,37.1,t=>pat('a',-1,t)],[38.4,38.9,null]]]},
  build(S,H,K){ CX.begin(); const g=H.yard?.teaGinger?.()||[]; const P={orig:g}; ['m','a'].forEach((k,i)=>{ if(g[i]){ g[i].userData.teaHome??=g[i].position.clone(); ghome[k]=S.worldToLocal(g[i].parent.localToWorld(g[i].userData.teaHome.clone())); } }); P.set=['m','a'].map(k=>gingerParts(S,K,k)); return P; },
  props(t,H,K,P){ CX.draw(t); const {THREE}=K, V=H.V, flat=new THREE.Quaternion().setFromEuler(new THREE.Euler(PI/2,0,0));
    ['m','a'].forEach((k,i)=>{ const o=P.set[i], G=P.orig[i], A=PP()[k], yaw=H.pos(k).yaw, r=OFF[k]; if(!A||!ghome[k]) return;
      const g=E(5.5+r,6.2+r,t), hand=H.palm(k,IN(k)).lerp(H.palm(k,OUT(k)),E(6.5+r,6.9+r,t)), fw=V(sin(yaw),0,cos(yaw)), c=hand.clone().add(V(0,hold(k,t),0)).addScaledVector(fw,.012), p=ghome[k].clone(); p.y+=.03*W(5.5+r,5.7+r,6.0+r,6.2+r,t); p.lerp(c,g);
      const d=k==='m'?danceW(t):0, sh=k==='a'?showW(t):0, ry=near(0,yaw+PI*(1-max(d,sh))), rot=new THREE.Euler(-PI/2*(1-g),ry*g,d*.45*sin(t*7.5),'YXZ');
      if(biteW(k,t)>.001){ const n=EAT[k].find(q=>t<q[0]+.05); if(n&&n[1]!=='head'&&n[1]!=='body') rot.z+=biteW(k,t)*(n[1].startsWith('leg')?PI*.92:(n[1]==='armL'?1.35:-1.35)); }
      const Q=new THREE.Quaternion().setFromEuler(rot), eaten=t>=EAT[k][0][0], last=EAT[k].at(-1)[0];
      if(G){ G.visible=!eaten; G.position.copy(G.parent.worldToLocal(H.S.localToWorld(p.clone()))); G.quaternion.copy(Q).multiply(flat); }
      o.g.visible=(eaten||!G)&&t<last+.05; o.g.position.copy(p); o.g.quaternion.copy(Q); o.g.scale.setScalar(GS);
      for(const [b,n] of EAT[k]) o[n].visible=t<b; const nb=EAT[k].filter(q=>t>=q[0]).at(-1); o.crumb.at(nb?t-nb[0]:-1,c.clone().add(V(0,.02,0)),{v:.08,g:.7,life:.6}); }); },
  actor(k,t,A,H,K){ const b=biteW(k,t), c=chewW(k,t); A.head.rotation.x+=.20*b+.035*c*sin(t*15)-.10*CX.sip(k,t)+.08*CX.blow(k,t); },
  end(H){ CX.end(); for(const g of H.props?.orig||[]) if(g){ g.visible=true; if(g.userData.teaHome) g.position.copy(g.userData.teaHome); g.quaternion.identity(); } for(const A of Object.values(PP())) A.out.obj.children[0].position.x=A.out.obj.children[0].position.z=0; }
};
const pat=(k,s,t)=>{ const H=HH(), w=sin(t*13); return H.S.worldToLocal(PP()[k].body.localToWorld(H.V(s*(.045+.020*max(0,w*s)),.375+.012*w*s,.155))); };

/* ----- 一般下午茶（平常）：內容和以前一樣，坐著喝兩次茶、互看笑；杯子改用桌上本來的。12-23 新分鏡（倒茶、方糖）家長還沒確認，不在這裡做 ----- */
const CD=cupKit({o:{m:0,a:.35},c:[2.0,2.45,3.25,13.0,14.3],sips:[[4.2,5.0,6.4,7.2],[9.0,9.8,11.2,12.0]]});
const DR=[[1.0,1.8,2.4,3.2],[13.0,13.8,14.4,15.2]], dw=(k,v)=>DR.map(w=>[...w.map(x=>x+OFF[k]),v]), DS={m:reach(DR),a:reach(DR,.35)};
export const TEA_DAY_SEC=16.4;
export const teaDayAct={ sit:true, legsKeep:true, leanMax:.45, seconds:16.4, move:teaAct.move, slide:(k,t)=>slideOf(k,DS[k](t)), lean:{m:dw('m',.26),a:dw('a',.30)}, twist:{m:dw('m',.40),a:dw('a',-.22)},
  face:{m:[[0,'smile'],[4.4,'normal'],[6.9,'smile'],[9.2,'normal'],[11.7,'smile']],a:[[0,'smile'],[4.7,'normal'],[7.2,'smile'],[9.5,'normal'],[12.0,'smile']]}, fx:{m:[],a:[]},
  look:{m:[[0,'mate'],[1.1,CD.look('m')],[2.9,'mate'],[4.4,null],[6.9,'mate'],[9.2,null],[11.8,'mate'],[13.1,CD.look('m')],[14.7,'mate']],a:[[0,'mate'],[1.4,CD.look('a')],[3.2,'mate'],[4.7,null],[7.2,'mate'],[9.5,null],[12.1,'mate'],[13.4,CD.look('a')],[15.0,'mate']]},
  hands:{m:[[[1.2,1.95,CD.grip('m')],[14.35,14.9,null]],[]],a:[[[1.0,1.5,LAP],[3.3,3.8,null],[12.9,13.4,LAP],[15.4,15.9,null]],[[1.55,2.3,CD.grip('a')],[14.7,15.25,null]]]},
  build(){ CD.begin(); return {}; }, props(t){ CD.draw(t); }, actor(k,t,A){ A.head.rotation.x-=.10*CD.sip(k,t); },
  end(){ CD.end(); for(const A of Object.values(PP())) A.out.obj.children[0].position.x=A.out.obj.children[0].position.z=0; } };
