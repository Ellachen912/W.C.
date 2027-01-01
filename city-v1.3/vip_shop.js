import { reading } from "./vip_read.js?v=lib1229live";
import {makeMartBag} from './mart-bag.js?v=mart0101g';
import {names,grocery} from './convGoods.js?v=mart0101g'
/* 12-25 購物組（家長 04:48 同意的分鏡）：書店 xShopBook、文具店 xShopStat、圖書館 xShopLib、市場 xShopMarket、百貨公司 xShopMall。
   一句話：兩人進去買東西，出來各自把戰利品正面秀給玩家看，再一起高舉購物袋。
   門口對看點頭 → 進去 → 帶著袋子出來 → Avery 秀 → 市長秀 → 放回袋子 → 一起舉購物袋 → 跳一下，袋子消失。
   市場沒有門：走到攤位旁跳一下，拿到袋子再走回來。
   引擎在 vip_xmas_acts.js（舞台 +z 朝玩家）；道具在 vip_shop_props.js；站位、路線在 visits/shop-acts.js（寫在 stageInfo）。
   座標：手 [x,y,z] 是自己身體的比例；k＝m 市長（畫面左）、a Avery（畫面右）；o＝外側（市長 -1、Avery +1）。 */
import * as THREE from 'three';
import { makeBag, makeItem } from './vip_shop_props.js?v=mart0101g';
import { visitDoorFor, approachVisitDoor } from './visit-doors.js?v=fd5';
const {sin,cos,PI,min,max,hypot,abs}=Math, HH=()=>globalThis.__xshow().show, PP=()=>globalThis.__xshow().PP;
const E=(a,b,t)=>{ const x=min(1,max(0,(t-a)/(b-a))); return x*x*(3-2*x); }, IN=(a,b,c,d,t)=>E(a,b,t)-E(c,d,t);
const V=(x,y,z)=>new THREE.Vector3(x,y,z), SC={m:.56,a:.448}, OUT={m:-1,a:1};
/* 每一種店：袋子、戰利品（多個一組＝隨機拿一個；two＝兩手各拿一樣） */
import {fashionItem} from './vip_fashion_loot.js?v=shop29';
const KIND={conv:{bag:{m:'martPlastic',a:'martPlastic'},item:{m:names,a:names}},
  shoe:{bag:{m:'paper',a:'paper'},item:{m:['M-S01','M-S02','M-S03'],a:['A-S01','A-S02','A-S03']}},
  clothing:{bag:{m:'paper',a:'paper'},item:{m:['M-C01','M-C02','M-C03'],a:['A-C01','A-C02','A-C03']}},
  book:{bag:{m:'toteBook',a:'toteLeaf'},item:{m:['solar'],a:[['dinoBook','flowerBook']]}},
  stat:{bag:{m:'toteCrayon',a:'toteCrayon'},item:{m:[['notebook','pencil']],a:['crayons']}},
  lib:{bag:{m:'toteStack',a:'toteStack'},item:{m:['jupiterBook'],a:['bearBook']}},
  market:{bag:{m:'plastic',a:'plastic'},item:{m:['bananas'],a:['apple']}},
  mall:{bag:{m:'paper',a:'paper'},item:{m:['sneaker','camera','globe','robot','glove'],a:['bunny','hat']}},
};
/* 隨機拿：同一個人不會連續兩次一樣 */
/* 01-01 家長：便利商店、文具店、百貨由小朋友挑（picker.js），第一件市長、第二件 Avery。每人一件；沒有挑（主角自己去）就照原本的 */
const picked=kind=>{ const C=globalThis.__martChoice; return C&&(C.type||'conv')===({stat:'stationery'}[kind]||kind)?C:null; };
const lastPick={}; function choose(kind,k){ const P=picked(kind); if(P?.[k]) return P[k]; const L=KIND[kind].item[k]; if(L.length===1) return L[0]; const force=new URLSearchParams(location.search).get('buy'), f=force&&L.find(x=>force.split(',').includes(x)); if(f) return f; const key=kind+k, M=L.filter(x=>x!==lastPick[key]), p=M[Math.floor(Math.random()*M.length)]; return lastPick[key]=p; }

const len=L=>{ let s=0; for(let i=1;i<L.length;i++) s+=hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]); return s; }, SPD=.205, IN_SPD=.36, OUT_SPD=.21, secs=(L,v=SPD)=>len(L)/v/(1-.12), dir=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1]);
const BS=1.3, IS=1.75, sizeOf=(k,n)=>k==='a'&&/Book$/.test(n)?1.2:IS;   // Avery 的書小一點（12-25 家長：太大、會擋住她）   // 袋子、戰利品大小（縮到手機大小也看得清楚）
const near=a=>a*.62;   // 一開始身體半側向對方，頭轉過去對看
const GAP=.29;   // 兩人離中間多遠（中心相距 .58）

export function shopAct(kind){
  const def=info=>{
    const tote=KIND[kind].bag.m.startsWith('tote'), market=kind==='market'&&!info.enter, at={m:[-GAP,0],a:[GAP,0]}, W={}, rev=L=>[...L].reverse();
    for(const k of ['m','a']) W[k]=[at[k],...info.way[k]]; const WI=info.from;   /* 12-25 家長：進去、出來太慢 → 一開始就站在門口旁邊（WI），小跑步進去；出來用走的（家長 11:20） */
    const d0=k=>dir(WI[k][0],WI[k][1]), dE=k=>{ const L=rev(W[k]); return dir(L[0],L[1]); }, home={m:.80,a:-.80};
    /* 進去：市長先、Avery 跟在後面；出來：Avery 先、市長跟上。市場兩個人同時走去各自的攤位 */
    const go={m:1.0,a:market?1.0:1.85}, arr={m:go.m+secs(WI.m,IN_SPD),a:go.a+secs(WI.a,IN_SPD)}, TIN=max(arr.m,arr.a), HOPB=TIN+.75;
    const back=market?{m:HOPB+1.5,a:HOPB+1.35}:{a:TIN+.7,m:TIN+2.55}, home1={m:back.m+secs(W.m,OUT_SPD),a:back.a+secs(W.a,OUT_SPD)}, B=max(home1.m,home1.a);
    const T0=B+0-6, Q=q=>q+T0+(q>=21.8?1.2:0), two=k=>!picked(kind)&&KIND[kind].item[k].some(Array.isArray), OUTAT={m:market?HOPB+.65:back.m-.5,a:market?HOPB+.65:back.a-.5};
    const io={m:1,a:0}, ii={m:0,a:1};   // 外側、內側是哪一隻手
    const stall=info.face||{m:PI,a:PI};
    const move={}, look={}, face={}, fx={}, hands={}, nod={}, lean={}, twist={};
    /* 四段：[伸進袋子, 拿出來, 舉好, 放低]；秀的人 S0 */
    const S0={a:Q(6.2),m:Q(15.0)}, UP={a:Q(8.6),m:Q(17.6)}, DOWN={a:Q(13.6),m:Q(21.7)}, PUT=Q(22.4), RAISE=Q(25.0), LOW=Q(30.2);
    for(const k of ['m','a']){ const o=OUT[k], K=k==='m'?'a':'m', x=at[k][0], end=W[k].at(-1), first=k==='a';
      const curve=(L,t0,yaw,v)=>({t0,t1:t0+secs(L,v),curve:L,yaw,steady:true});
      const f0=WI[k][0], hy=near(home[k]); move[k]=[[...f0,hy],[go[k]-.75,go[k]+.05,...f0,d0(k)],curve(WI[k],go[k]+.05,market?stall[k]:PI,IN_SPD)];
      if(market) move[k].push([back[k]-.95,back[k],...end,dE(k)]); else move[k].push([TIN+.12,TIN+.6,...end,dE(k)]);
      move[k].push(curve(rev(W[k]),back[k],first?(market?.45:-.35):.50,OUT_SPD)); if(first) move[k].push([home1.a+.1,home1.a+.9,x,0,0]);
      if(first) move[k].push([Q(13.0),Q(13.8),x,0,-.45],[Q(22.0),Q(22.8),x,0,-.62],[Q(26.5),Q(27.3),x,0,0],[Q(30.4),Q(31.2),x,0,-.55],[Q(31.7),Q(32.5),x,0,0]);
      else move[k].push([Q(14.0),Q(14.9),x,0,0],[Q(22.0),Q(22.8),x,0,.62],[Q(26.5),Q(27.3),x,0,0],[Q(30.4),Q(31.2),x,0,.55],[Q(31.7),Q(32.5),x,0,0]);
      /* 看哪裡 */
      const bagAt=j=>()=>HH().props?.[j]?.mouth?.clone()||HH().front(j,0,.36,.15), itemAt=j=>()=>HH().props?.[j]?.itemP?.clone()||HH().front(j,0,.40,.18), cam=()=>HH().front(k,0,.80,1.6), shelf=()=>HH().front(k,0,.25,.35);
      look[k]=[[0,'mate'],[go[k]-.6,null],...(market?[[arr[k]-.4,shelf],[HOPB+.6,bagAt(k)],[back[k]-.5,null]]:[]),[home1[k]-.7,'mate'],
        ...(first?[[Q(6.0),bagAt(k)],[Q(8.0),itemAt(k)],[Q(8.8),cam],[Q(13.0),'mate'],[Q(15.3),bagAt(K)],[Q(17.9),itemAt(K)],[Q(21.0),'mate']]:[[Q(6.2),bagAt(K)],[Q(8.6),itemAt(K)],[Q(12.6),'mate'],[Q(14.8),bagAt(k)],[Q(17.0),itemAt(k)],[Q(17.8),cam],[Q(21.9),'mate']]),
        [Q(22.5),bagAt(k)],[Q(23.7),'mate'],[Q(26.6),cam],[Q(30.4),'mate'],[Q(32.2),cam]];
      nod[k]=[[.25,.48,.52,.8,.13],...(first?[[Q(21.79)+.1,Q(21.79)+.35,Q(21.79)+.4,Q(21.79)+.7,.10]]:[[Q(13.7),Q(13.95),Q(14),Q(14.3),.12]]),[Q(31.0),Q(31.2),Q(31.25),Q(31.55),.12]];
      lean[k]=[[S0[k],S0[k]+.5,S0[k]+1.3,S0[k]+1.9,.06],[PUT,PUT+.4,PUT+.9,PUT+1.4,.05],...(first?[[Q(17.8),Q(18.6),Q(20.6),Q(21.4),.05]]:[[Q(8.8),Q(9.6),Q(12),Q(12.8),.07]]),...(market?[[arr[k]-.2,arr[k]+.3,HOPB-.1,HOPB+.2,.08]]:[])];
      face[k]=[[0,'smile'],...(first?[[Q(6.4),'normal'],[Q(7.9),'smile'],[Q(9.0),'laugh'],[Q(11.2),'smile'],[Q(20.9),'singOpen'],[Q(21.79)+.5,'smile']]:[[Q(11.9),'singOpen'],[Q(13.2),'smile'],[Q(15.2),'normal'],[Q(16.9),'smile'],[Q(18.0),'proudSmile'],[Q(21.9),'smile']]),[Q(23.6),'laugh'],[Q(24.8),'smile'],[Q(26.0),'laugh'],[Q(29.8),'smile']];
      /* 符號（家長 04:44）：秀的人星光、看的人驚嘆；一起舉袋子時兩人超開心（手上有袋子，只有星星） */
      fx[k]=first?[[Q(9.0),'star'],[Q(20.9),'exclaim',[]],[Q(26.0),'joystar',[]]]:[[Q(11.9),'exclaim',[]],[Q(18.0),'star'],[Q(26.0),'joystar',[]]];
      /* 手 */
      const t0=OUTAT[k], outer=[], inner=[], carry=tote?[o*.135,.405,.105]:[o*.172,.292,.045], pair=two(k), hw=k==='a'&&kind==='lib'?.071:.098;
      if(market){ for(const [L,s] of [[outer,o],[inner,-o]]) L.push([arr[k]-.2,arr[k]+.35,[s*.11,.33,.17]],[HOPB-.1,HOPB+.25,null]); }
      outer.push([t0-.1,market?t0+.6:t0,carry]);
      if(tote){
        const dig=pair?[[o*.095,.345,.170],[-o*.005,.345,.170]]:[[o*.125,.325,.165],[o*.005,.350,.172]], show=pair?[[o*.106,.352,.185],[-o*.106,.352,.185]]:[[o*hw,.352,.185],[-o*hw,.352,.185]], low=show.map(([a,b,c])=>[a,b-.050,c-.030]);
        [outer,inner].forEach((L,j)=>L.push([S0[k],S0[k]+.75,dig[j]],[S0[k]+1.4,UP[k],show[j]],[DOWN[k],DOWN[k]+.7,low[j]],[PUT,PUT+.6,dig[j]]));
        outer.push([PUT+1.2,PUT+1.9,carry]); inner.push([PUT+1.2,PUT+1.9,null]);
      } else {
        outer.push([S0[k],S0[k]+.75,[o*.045,.392,.150]],[S0[k]+1.5,UP[k],carry],[PUT-.1,PUT+.6,[o*.045,.392,.150]],[PUT+1.2,PUT+1.9,carry]);
        inner.push([S0[k]+.1,S0[k]+.85,[-o*.012,.372,.165]],[S0[k]+1.4,UP[k],[-o*.030,.345,.190]],[DOWN[k],DOWN[k]+.7,[-o*.055,.310,.165]],[PUT,PUT+.65,[-o*.012,.372,.165]],[PUT+1.2,PUT+1.9,null]);
      }
      /* 高舉到頭旁邊，輕輕上下晃 */
      const hi=t=>{ const H=HH(), b=.016*sin((t-RAISE)*6.2)*IN(RAISE+1.0,RAISE+1.4,LOW-.5,LOW,t); return H.front(k,o*.240,.672+b,.060); };
      outer.push([RAISE,RAISE+.85,hi],[LOW,LOW+.8,carry]); hands[k]=[]; hands[k][io[k]]=outer; hands[k][ii[k]]=inner; }
    const HOPE=Q(32.0);
    return { jupKeep:true, absY:true, cam:1.3, mateCam:1.15, camF:1.5, leanMax:.12, seconds:Q(33.7), hopEnd:HOPE, hops:market?[HOPB]:[], move, look, face, fx, hands, nod, lean,
      fade:info.fade??.30,
      gaze:(k,t)=>max(.75*IN(S0[k],S0[k]+.4,UP[k]-.5,UP[k],t),.75*IN(PUT,PUT+.3,PUT+1.1,PUT+1.5,t)),
      run:(k,t,q)=>t>go[k]&&t<arr[k]?IN(go[k]+.05,go[k]+.4,99,100,t):0,
      hop(k,t){ return ground(k,t); },
      T:{S0,UP,DOWN,PUT,RAISE,LOW,OUTAT,HOPE,ZA:[Q(8.45),Q(9.05),Q(11.6),Q(12.3)],ZM:kind==='shoe'||kind==='clothing'||kind==='conv'?[Q(17.2),Q(17.8),Q(21.05),Q(21.75)]:[Q(17.45),Q(18.05),Q(20.6),Q(21.3)],ZB:[Q(25.8),Q(26.4),Q(29.3),Q(30.1)],HOPB,B,TIN,back,arr},
      end(){ const c=globalThis.__actClose; if(c){ c.k=0; c.cine=0; c.front=0; } },
      build(S,H,K){ const P={kind,tote}; P.y=heights(S,H,W,{m:[go.m,home1.m],a:[go.a,home1.a]},info.deep||0); for(const k of ['m','a']){ const pick=choose(kind,k), G=new THREE.Group(); S.add(G);
          P[k]={bag:kind==='conv'?makeMartBag(S):makeBag(KIND[kind].bag[k],S),items:[].concat(pick).map(n=>{ const o=kind==='conv'?grocery(n):(kind==='shoe'||kind==='clothing'||kind==='conv')?fashionItem(n):makeItem(n); G.add(o.g); return o; }),pick,mouth:null,itemP:null,sw:0,vs:0}; } P.door=market?null:visitDoorFor(H.lot); return P; },
      actor(k,t,A,H,K){ const P=H.props; if(!P?.m) return;
        /* 進門慢慢看不見、出門慢慢出現（和其他人進建築一樣） */
        let a=1; if(!market){ const t1=arr[k], q=H.pos(k), e=W[k].at(-1), d=hypot(q.x-e[0],q.z-e[1]); a=t>go[k]&&t<home1[k]?(t>=t1-.02&&t<back[k]+.02?0:min(1,d/(info.fade??.30))):1; if(P.door&&(t>go[k]&&t<t1+.3||t>back[k]-.4&&t<home1[k])) approachVisitDoor(P.door,A.out.obj.position); }
        P[k].a=a; fade(A,a);
        if(k==='m'&&A.out.jupiter) aside(A.out,E(0,.9,t)*(1-E(HOPE+.3,HOPE+1.6,t))); },
      actorEnd(k,A){ fade(A,1); },
      props(t,H,K,P){ for(const k of ['m','a']) if(PP()[k]?.on) bagAndItems(k,t,H,P,this); closeCam(t,H,P,this.T); }
    };
    function ground(k,t){ const H=HH(), P=H?.props; if(!P?.y) return 0; return P.y(k,t); }
  };
  def.soft=true; return def;
}

/* 木星小玩具：不消失，飄到市長頭的旁後方，讓開手和袋子 */
function aside(out,k){ const J=out.jupiter, at=(a,u)=>{ const p=J.at(a,u), q=[.20+.060*cos(a),.80+.016*sin(u*1.8),-.34+.065*sin(a)]; return p.map((v,i)=>v+(q[i]-v)*k); }; J.jup.position.set(...at(J.angle(),J.time())); J.orbit.tick(J.angle(),J.time(),at); }

/* 鏡頭（家長給的動物森友會影片）：戰利品舉出來時很快推近那個人（.6 秒），停 2.5 秒，退回來看另一個人驚嘆；一起舉袋子時推近兩個人 */
function closeCam(t,H,P,T){ const c=globalThis.__actClose??={k:0,at:V(0,0,0)}, za=IN(...T.ZA,t), zm=IN(...T.ZM,t), zb=IN(...T.ZB,t), k=max(za,zm,zb); c.cine=1; c.front=1; c.k=k; if(k<=0) return; const w=k===zb?'b':k===za?'a':'m', S=H.S, q=w==='b'?null:H.pos(w,t), at=w==='b'?V(0,.31+(T.LIFT?.b||0),T.ZOFF||0):V(q.x+OUT[w]*.025,(w==='a'?.235:.295)+(T.LIFT?.[w]||0),q.z);
  c.at.copy(S.localToWorld(at)); const f=S.localToWorld(V(0,0,1)).sub(S.localToWorld(V(0,0,0))); c.yaw=Math.atan2(f.x,f.z); c.el=(w==='b'?12:9)*PI/180; c.w=w==='b'?T.W||1.06:w==='a'?.45:.55; c.h=w==='b'?T.H||.90:w==='a'?.62:.76;
  if(w==='m'&&(P.kind==='shoe'||P.kind==='clothing')){ c.w=.465; c.h=.69; } }

/* 腳踩的高度：照兩個人實際會走過的每一點往下量（一開始量一次），上台階前就先抬腳，不會陷進去 */
function heights(S,H,W,span,deep){ const list=[], ray=new THREE.Raycaster(), T={}, dt=.1; H.lot.updateMatrixWorld(true); S.updateMatrixWorld(true);
  H.lot.traverse(o=>{ if(!o.isMesh||o.userData.noRay) return; for(let n=o;n;n=n.parent) if(n.visible===false) return; list.push(o); });
  const y0=(x,z)=>{ ray.set(S.localToWorld(V(x,.34,z)),V(0,-1,0)); ray.far=.8; const h=ray.intersectObjects(list,false)[0]; return h?S.worldToLocal(h.point.clone()).y+.008:null; };
  for(const k of ['m','a']){ const [t0,t1]=span[k], n=Math.ceil((t1-t0)/dt)+1, raw=[]; let last=null; for(let i=0;i<=n;i++){ const q=H.pos(k,t0+i*dt), r=.045, e=W[k].at(-1); if(hypot(q.x-e[0],q.z-e[1])<deep){ raw.push(last??0); continue; } /* 已經在門裡面：高度不變，不要量到牆裡的東西 */ let y=null; for(const [dx,dz] of [[0,0],[r,0],[-r,0],[0,r],[0,-r]]){ const v=y0(q.x+dx,q.z+dz); if(v!=null) y=y==null?v:max(y,v); } if(y==null) y=last??0; last=y; raw.push(y); }
    const G=(a,i)=>a[min(a.length-1,max(0,i))], up=raw.map((_,i)=>max(G(raw,i-1),G(raw,i),G(raw,i+1))), sm=up.map((_,i)=>(G(up,i-1)+2*G(up,i)+G(up,i+1))/4); T[k]={t0,sm}; }
  return (k,t)=>{ const {t0,sm}=T[k], u=min(sm.length-1,max(0,(t-t0)/dt)), i=Math.floor(u); return sm[i]+((sm[i+1]??sm[i])-sm[i])*(u-i); }; }

/* 人的淡入淡出：換成自己的透明材質，淡完換回來 */
function fade(A,a){ const o=A.out.obj; if(a>=1){ if(A._fm){ for(const [m,mat] of A._fm){ for(const c of [].concat(m.material)) c.dispose(); m.material=mat; } A._fm=null; } o.visible=true; return; }
  if(a<=0){ o.visible=false; return; } o.visible=true;
  if(!A._fm){ A._fm=[]; o.traverse(m=>{ if(!m.isMesh||!m.material) return; const mat=m.material; A._fm.push([m,mat]); const c=Array.isArray(mat)?mat.map(x=>x.clone()):mat.clone(); for(const x of [].concat(c)){ x.userData={op0:x.transparent?x.opacity:1}; x.transparent=true; x.depthWrite=false; } m.material=c; }); }
  for(const [m] of A._fm) for(const x of [].concat(m.material)) x.opacity=a*x.userData.op0; }

const qY=new THREE.Quaternion(), Y=V(0,1,0);
function bagAndItems(k,t,H,P,def){ const D=def.T, A=PP()[k], p=P[k], s=SC[k], o=OUT[k], io=k==='m'?1:0, ii=1-io, S=H.S, tote=P.tote, conv=P.kind==='conv';
  const B=(x,y,z)=>S.worldToLocal(A.body.localToWorld(V(x,y,z))), palm=i=>H.palm(k,i), yaw=H.pos(k,t).yaw, F=(x,y,z)=>V(x,y,z).multiplyScalar(s).applyAxisAngle(Y,yaw);
  const show=E(D.OUTAT[k]-.2,D.OUTAT[k]+.2,t)*(1-E(D.HOPE+.45,D.HOPE+.85,t)), vis=show>.01&&(p.a??1)>.35; p.bag.g.visible=vis; if(p.bag.strap) p.bag.strap.visible=vis;
  const dig=IN(D.S0[k]+.05,D.S0[k]+.7,D.S0[k]+1.5,D.UP[k]+.2,t)+IN(D.PUT,D.PUT+.55,D.PUT+1.2,D.PUT+1.9,t), up=IN(D.RAISE,D.RAISE+.5,D.LOW+.4,D.LOW+.95,t), q=H.pos(k,t);
  const swing=.10*sin(q.len*25/s*.5)*min(1,q.v/.12)+.10*sin((t-D.RAISE)*6.2)*IN(D.RAISE+.7,D.RAISE+1.2,D.LOW-.4,D.LOW,t);
  let mouth;
  if(tote){ /* 背在外側肩膀；要拿東西時轉到身體前面；高舉時背帶握在手上 */
    const L=.185*s, T=B(o*.092,.512,-.004), side=B(o*.192,.318,.050), front=B(o*.045,.318,.158), hand=palm(io);
    const anchor=T.clone().lerp(hand,up), pos=side.clone().lerp(front,dig); pos.lerp(anchor.clone().add(V(0,-L,.012*s)),up);
    const y=yaw+o*.85*(1-dig)*(1-up); p.bag.g.position.copy(pos); p.bag.g.rotation.set(0,y,swing*(.4+.6*up)); p.bag.g.scale.setScalar(BS*s*show+1e-4); p.bag.setStrap(anchor,BS*s*show,up,yaw); mouth=pos.clone();
  } else { const hand=palm(io); p.bag.g.position.copy(hand).add(V(0,-.012*s,0)); p.bag.g.rotation.set(0,yaw+o*.30*(1-dig)*(1-up),swing); p.bag.g.scale.setScalar(conv?.66:BS*s*show+1e-4); if(conv){p.bag.g.updateMatrix();mouth=V(0,-p.bag.top,0).applyMatrix4(p.bag.g.matrix);} else mouth=hand.clone().add(V(0,-p.bag.top*s*BS,0)); }
  p.mouth=mouth;
  /* 戰利品：從袋口拿出來時跟著手，正面朝玩家；放回去時縮進袋子 */
  const g0=D.S0[k]+1.05, g1=D.PUT+.55, on=E(g0,g0+.55,t)*(1-E(g1,g1+.45,t)), n=p.items.length, ps=[];
  p.items.forEach((it,j)=>{ const dress=P.kind==='clothing', z=conv?1/s:sizeOf(k,it.name)*(dress?1.32:1), vis2=on>.02&&vis; it.g.visible=vis2;if(vis2)it.g.userData.steam?.(t); let at; if(n===2) at=palm(j?ii:io).add(F(0,it.up*z,.024)); else if(tote) at=palm(0).lerp(palm(1),.5).add(F(0,(it.mid??.030)*z,.026)); else if(dress) at=palm(ii).add(F(0,it.up*(2*IS-z)-.048,.042)); // 衣服加大時向下延伸，領口離開下巴
    else at=palm(ii).add(F(0,it.up*z,.014));
    const inBag=mouth.clone().add(V(0,-.05*s,0)); at.lerp(inBag,1-on); it.g.position.copy(at); it.g.rotation.set(it.tilt||0,yaw+(it.yaw||0),0); it.g.scale.setScalar(conv?1:z*s*(.45+.55*on)*(vis2?1:1e-3)); ps.push(at); });
  p.itemP=ps[0].clone().lerp(ps.at(-1),.5); }

export const SHOPS={xShopConv:shopAct('conv'),xShopBook:shopAct('book'),xShopStat:shopAct('stat'),xShopLib:Object.assign(info=>info.lv>=2?reading(info.lv,closeCam):shopAct('lib')(info),{soft:true}),xShopMarket:shopAct('market'),xShopMall:shopAct('mall'),xShopShoe:shopAct('shoe'),xShopClothing:shopAct('clothing')};
/* 走路、鏡頭、淡入淡出、量腳的高度：美食組（vip_food.js）共用 */
export const SHOPKIT={E,IN,SC,OUT,GAP,HH,PP,secs,dir,near,IN_SPD,OUT_SPD,heights,fade,aside,closeCam};

