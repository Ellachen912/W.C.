import {CHAT_SECONDS} from '../vip_emotion.js';
/* Winston City 市長與 Avery：一般動作站點（家長 12-17 22:37）。
   只有市長、Avery 會去的區塊有站點：市民廣場、市政廳、市長的家、音樂廳＋美術館＋海生館、動物園＋恐龍館、公園、美食區八間店。
   每棟兩個站點 A、B，每次隨機擇一，兩人站在同一個站點（第 0 個位置市長、第 1 個 Avery）。座標照平面圖 artifact「市長與 Avery 一般動作站點平面圖（待確認）」。
   動作：
     vipFeed 餵鳥（一般，每個站點都有）：Avery 餵鳥，市長幫她拿飼料袋（12-18 家長改，原本站著拍手）。
     vipHula 草裙舞、vipBat 揮棒（特殊，家長 12-17 23:00：不適合每個地方都跳）：只在市民廣場、公園、市長的家院子。揮棒時 Avery 站著拍手看市長。
   分類（一般、特殊）不寫在這裡，排程查 vip_plan.js 的 ACT_POOL（家長 12-18：分類只寫一個地方）。
   動作要放到哪裡：改這個檔（站點、哪些區塊可以用哪些動作）。 */
import { hopSeconds } from '../vip_hop.js?v=m1224x';
import { ixHold } from '../vip_ix.js?v=s1';
import { realSeconds, BAT_SECONDS } from '../vip_v6.js?v=v6d';
import { PAIR_DUR, BENCH_SNACK_SEC, READ_SEC, pairStart } from '../vip_pair.js?v=pair25';
import { activeFestival } from '../festival.js?v=1ef';
import { soloActs } from '../vip_plan.js?v=plan60';
const D=.45;   // 市長和 Avery 左右相距
/* [門口, 進來的路, A 市長位置, B 市長位置, A 要繞的點, B 要繞的點]；Avery 在市長右邊 D */
const S={
  plaza:{1:{door:[0,3.38],A:[-.55,2.15],B:[-.22,-1.6],goA:[[0,2.6]],goB:[[0,2.6],[-1.6,1.6],[-1.95,0],[-1.25,-1.45]]}},
  /* 12-18 09:58 家長：市政廳一般動作站位要調整 → 原本 A、B 擠在正門前、貼著噴泉和長椅，改到左右兩邊的空地（避開正門的路、長椅、噴泉、路燈） */
  hall:{1:{door:[0,3.42],A:[-1.35,2.35],B:[1.15,1.15],goA:[[-.7,2.95]],goB:[[.5,2.9],[.5,1.6]],endB:[-.3,0]},
        2:{door:[0,3.42],A:[-1.4,2.6],B:[1.2,.70],goA:[[-.7,3.05]],goB:[[.6,3.05],[.6,1.65],[.75,.9]],endB:[-.3,0]},
        3:{door:[0,3.42],A:[-1.35,2.45],B:[1.15,2.35],goA:[[-.7,3.0]],goB:[[.6,3.0]],endB:[-.25,0]},
        4:{door:[0,3.42],A:[-1.62,1.65],B:[1.17,1.65],goA:[[-.7,3.0],[-1.0,2.2]],goB:[[.5,3.0],[.85,2.3]]},
        5:{door:[0,3.42],A:[-.95,2.98],B:[.95,2.85],goA:[[-.6,3.25]],goB:[[.5,3.25]]}},   // 11:40 家長畫圖：Lv5 站點 B 在右邊長椅前面的草地（右前角門柱左邊）   // 12-18 10:43 家長畫圖：站點 B 都在建築右邊的地磚（路燈、長椅、旗桿之間）；Lv4 站點 A 往市政廳靠

  /* 12-18 22:58 家長畫圖：市長的家每級只有一個站點 A（Lv1、Lv2 在右邊草地；Lv3 在噴泉左邊；Lv4、Lv5 在茶桌前面、噴泉左前方） */
  mayor:{1:{door:[0,3.43],A:[1.36,2.38],goA:[[.7,3.1]]},
         3:{door:[0,3.43],A:[-1.63,2.10],goA:[[-.9,3.15]]},
         4:{door:[0,3.43],A:[-1.12,2.56],goA:[[-.6,3.2]]},
         5:{door:[0,3.43],A:[-1.06,2.80],goA:[[-.6,3.25]]}},   // 12-19 20:04 家長：Lv5 站點往裡面（離前面人行道遠一點）挪一點（原本 -1.06,2.89）
  music:{1:{door:[0,3.43],A:[-1.3,2.85],B:[1.0,2.7],goA:[[-.8,3.2]],goB:[[.8,3.2]]}},
  art:{1:{door:[.1,3.42],A:[-1.4,2.5],B:[.95,2.5],goA:[[-1.2,2.97]],goB:[[1.3,2.96]]}},
  aquarium:{1:{door:[-.65,3.43],A:[-1.5,2.55],B:[1.3,2.85],goA:[[-.95,3.0]],goB:[[.6,3.2],[1.5,3.15]]}},
  zoo:{1:{door:[0,3.35],A:[-1.1,.6],B:[-.2,.55],goA:[[0,2.95],[0,2.45],[0,1.95],[-.6,1.0]],goB:[[0,2.95],[0,2.45],[0,1.95],[-.1,1.0]]}},   // 12-17 23:09 家長：移進園區裡面（建築前、步道旁草地）
  dino:{1:{door:[-5.28,3.47],A:[-6.2,2.2],B:[1.45,2.8],goA:[[-5.04,3.06],[-5.7,2.6]],goB:null,doorB:[2.72,2.97],goB2:[[2.3,3.15]]}},
  park:{1:{door:[0,3.38],A:[-1.0,2.3],B:[1.0,2.3],goA:[[-.3,3.0]],goB:[[.3,3.0]]},2:{door:[0,3.38],A:[-1.0,2.3],B:[1.0,2.3],goA:[[-.3,3.0]],goB:[[.3,3.0]]}},
  breakfast:{1:{door:[-1.31,1.6],A:[-2.1,1.7],B:[-1.15,1.7]}},   // 12-17 23:09 家長：往前移，離開座位區
  bakery:{1:{door:[-.1,1.45],A:[-1.45,1.3],B:[.5,1.3]}},
  icecream:{1:{door:[.15,1.53],A:[-.8,1.35],B:[.75,1.3]}},
  burger:{1:{door:[0,1.6],A:[-.45,1.4],B:[1.1,1.45]}},
  japanese:{1:{door:[.1,1.52],A:[-.9,1.35],B:[.6,1.35]}},
  donut:{1:{door:[-.4,1.55],A:[-1.75,1.4],B:[1.1,1.35]}},
  boba:{1:{door:[.26,1.58],A:[-.75,1.25],B:[.95,1.25]}},
  hotpot:{1:{door:[.25,1.53],A:[-.55,1.2],B:[1.15,1.2]}},
};
/* 12-19 08:23 家長：「各自做事」——同一個站點附近分開，Avery 站「A 之一」（或「B 之一」）：離市長的站位 1.2（家長選的五、六步），
   斜前方或斜後方（不在正左、正右），位置用遊戲裡的地面量過沒有東西擋（Claude 選，要拍照給家長看）。 */
/* 12-24 家長：找不會被擋住的站位 → 用 tools/vip-check/view.sh 量過：市政廳 Lv2、Lv3 的 B，Lv2～5 的「之一」被路燈、樹、長椅擋住，移到附近看得到的空地 */
const SOLO={
  plaza:{1:{A:[.35,1.30],B:[.63,-2.45]}},
  hall:{1:{A:[-.5,1.5],B:[2.24,.64]},2:{A:[-.4,1.75],B:[2.3,1.3]},3:{A:[-.66,1.47],B:[2.2,1.6]},4:{A:[-2.47,.8],B:[2.17,1.1]},5:{A:[-1.7,1.32],B:[1.64,1.42]}},
  mayor:{1:{A:[2.21,1.53]},3:{A:[-2.48,1.25]},4:{A:[-2.18,1.81]},5:{A:[-1.91,2.04]}},
};
const soloOf=(t,lv)=>{ const L=SOLO[t]; if(!L) return null; let best=null; for(const k of Object.keys(L).map(Number).sort((a,b)=>a-b)) if(k<=lv) best=L[k]; return best; };
const SPECIAL_HERE=new Set(['plaza','park','mayor']);   // 草裙舞只在這三個地方（揮棒 12-19 改一般，每個區塊都有）
const SEC=[12,12];

/* 12-18 23:10 家長：市長的家在聖誕節、春節（元宵用同一個新春庭院，也照這樣）前院左邊擺了雪橇麋鹿／舞獅，擠不出站點：
   Lv3～5 節慶時不要站點（一般、特殊動作都取消，只剩節慶動作）；Lv1、Lv2 照平常。 */
const FEST_ST={ mayor:{3:null,4:null,5:null} };
const FEST_ONLY=new Set(['plaza','hall']);   // 12-19 00:33 家長：節慶時只留節慶、接續動作的區塊   // 23:16 家長：節慶 Lv3 起只剩節慶動作，Lv3 站點也取消
function station(t,lv){ const fe=activeFestival(); if(['xmas','cny','lantern'].includes(fe)&&FEST_ST[t]&&lv in FEST_ST[t]) return FEST_ST[t][lv];
  const L=S[t]; if(!L) return null; let best=null; for(const k of Object.keys(L).map(Number).sort((a,b)=>a-b)) if(k<=lv) best=L[k]; return best; }
/* 隨機選 A 或 B；回傳 {door,in,out,m,a} */
function pick(st,solo,only){   // only＝'A' 或 'B'：指定站點
  const b=!!st.B&&(only?only==='B':Math.random()<.5), m=b?st.B:st.A,   // 沒有站點 B 就一定用 A
    a=[+(m[0]+D).toFixed(2),m[1]];
  const door=b&&st.doorB?st.doorB:st.door, go=(b?(st.goB2||st.goB):st.goA)||[];
  return {door,go,m,a,s1:solo?(b?solo.B:solo.A):null};
}
/* 12-24 揮棒的壘包：[半徑, 圓心在本壘的哪個方向]（0＝朝鏡頭、90＝右、180＝後面）。整圈左右各 .10 都量過沒有東西（vip_v6.js 的 setField）；市政廳 Lv4、5 只有站點 B 放得下 */
const BAT_FIELD={ plaza:{1:[.44,180]}, hall:{1:[.36,90],3:[.42,60],4:[.38,60],5:[.30,180]}, mayor:{1:[.36,90],3:[.44,180],4:[.42,60],5:[.42,90]} };
const batField=(t,lv)=>{ const L=BAT_FIELD[t]||{1:[.30,180]}; let b=null; for(const k of Object.keys(L).map(Number)) if(k<=lv) b=L[k]; return b; };
const same=n=>[n,n], BAT_SEC=same(realSeconds('batSwing',BAT_SECONDS)+ixHold('batSwing'));   // 12-19 10:03 家長：揮棒揮兩次再收棒（vip_v6.js 的 BAT_SECONDS 18.37 秒）
/* 單人動作的秒數：揮棒 18.4、餵鳥 40（vip_feed.js）；舞台動作照 PAIR_DUR；其他 12 */
const SOLO_SEC={hula:[38,38],batSwing:BAT_SEC,feedBird:same(40+ixHold('feedBird')),pretendPitch:same(realSeconds('pretendPitch',hopSeconds('pretendPitch'))+ixHold('pretendPitch'))};   // 12-22 餵鳥 40 秒（vip_feed.js 的 FEED_SECONDS）
const one=(at,act,face,go)=>({at,act,face,go,sec:SOLO_SEC[act]||(PAIR_DUR[act]?[PAIR_DUR[act],PAIR_DUR[act]]:SEC)});
/* 12-19 18:48 家長：特殊的單人動作放在哪些區塊（一般的單人動作每個有站點的區塊都有，不用寫）。現在沒有特殊的單人動作。 */
const SOLO_PLACE={plaza:['batSwing','pretendPitch','feedBird'],park:['feedBird'],mayor:['feedBird']};   // 12-24 家長：單人吹泡泡取消（已經有兩個人的一起玩泡泡）   // 12-24 家長確認的動作位置總表
function groupsFor(t,lv){
  const st=station(t,lv); if(!st) return {};
  const base=()=>({who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,in:[],out:[]});
  const g={};
  /* 每次讀 groups 都重新抽 A／B（同一次排程裡市長和 Avery 拿到的是同一個物件，所以會站同一個站點） */
  { const p=pick(st), front=[p.m[0]+.2,p.m[1]+1];
    /* 12-18 09:07 家長：餵鳥先從遊戲拿掉，交給其他 AI 重做（程式留著給對方參考：vip_v6.js 的 feedBird、feedHelp） */
    if(false) g.vipFeed={...base(),door:p.door,stay:[one(p.m,'feedHelp',p.a,[...p.go,[p.m[0],p.m[1]+.25]]),one(p.a,'feedBird',[p.a[0],p.a[1]+1],[...p.go,[p.a[0],p.a[1]+.25]])]}; }
  if(SPECIAL_HERE.has(t)){
    { const p=pick(st); g.vipHula={...base(),door:p.door,stay:[one(p.m,'hula',[p.m[0],p.m[1]+1],[...p.go,[p.m[0],p.m[1]+.25]]),one(p.a,'hula',[p.a[0],p.a[1]+1],[...p.go,[p.a[0],p.a[1]+.25]])]}; }
  }
  /* 12-19 18:48 家長：各自做事改成排程照分類表自己挑（vip_plan.js 的 ACT_WHO、ACT_POOL → soloActs）。
     每個市長單人動作一組：市長在站點做；有「A 之一」的地方 Avery 同時在「A 之一」做一個 Avery 單人動作（每次隨機挑一個），
     做完市長轉頭跟 Avery 揮手，Avery 揮手回應、走到市長旁邊會合，再接接續動作（visit.js 的 split、startMeet）。
     沒有「A 之一」的地方：Avery 在旁邊觀看（不拍手）。組名：揮棒照舊叫 vipSplit／vipBat，其他市長單人動作叫 vipSplit_代號／vipBat_代號。
     （12-19 01:02 揮棒改一般；08:23 各自做事；09:08 吹泡泡回復 Avery 單人） */
  /* 12-24 家長：拿掉單人各做各的。主角做動作，另一人在旁邊看；主角的動作和站位不變。
     有「A 之一」的地方（離得夠遠）：市長當主角時 Avery 在那裡看，Avery 當主角時在那裡做；做完照舊揮手會合。 */
  { const here=SOLO_PLACE[t]||[];
    for(const role of ['mayor','avery']) for(const act of soloActs(role,here)){
      const side=act==='batSwing'?(t==='hall'&&lv>=4?'B':'A'):null, p=pick(st,soloOf(t,lv),side), sfx=act==='batSwing'?'':'_'+act;   /* 揮棒要跑一圈：只用空地夠大的站點 */
      const M=role==='mayor', main=M||act!=='feedBird'?(M?p.m:(p.s1||p.a)):p.a; let other=M?(p.s1||p.a):p.m;
      const mine=one(main,act,[main[0],main[1]+1],[...p.go,[main[0],main[1]+.25]]); if(act==='batSwing') mine.field=batField(t,lv);
      if(act==='feedBird') other=[+(main[0]-.42).toFixed(2),main[1]];   /* 12-24 市長要把飼料倒給 Avery，站在她旁邊 */
      const watch=one(other,'look',act==='feedBird'?[other[0],other[1]+1]:main,[...p.go,[other[0],other[1]+.25]]); watch.sec=mine.sec; watch.support=act;   /* 12-24 輔助的人跟著主角演（vip_support.js） */
      g[(p.s1?'vipSplit':'vipBat')+sfx]={...base(),...(p.s1&&act!=='feedBird'?{split:true,meetAt:p.a}:{}),door:p.door,stay:M?[mine,watch]:[watch,mine]};
    } }
  Object.assign(g,pairTests(t,lv,st));
  Object.assign(g,placed(t,lv,st));
  return g;
}
/* ★ 各區塊可以做哪些動作（家長 12-18 逐區決定；動作要放到哪裡改這裡）。
   餵鳥、草裙舞、揮棒在上面 groupsFor 裡（照原本）；節慶動作在各建築自己的路線檔。分類查 vip_plan.js 的 ACT_POOL。 */
const PLACE={
  /* 12-19 19:16 家長：唱歌是一般動作 → 一般動作每個有站點的區塊都放，不用等家長決定地點 */
  plaza:['jupiter','hop','paintPlaza','singAvery','bubbleDuo'],
  hall:['jupiter','stationChat'],
  mayor:['bubbleDuo','hop','picnic'],
  art:['paintPlanets'],
  park:['bubbleDuo','hop','picnic'],   // 12-24 家長確認的動作位置總表
};
/* 只在某幾級做的動作（沒寫＝每一級都做）。12-19 19:43 家長：草地野餐（特殊）放市長的家 Lv1～3 和公園；墊子 1.06 見方，要量過空地 */
const PLACE_LV={picnic:{mayor:[1,2,3,4,5],park:[1,2]}};   // 12-19 20:04 家長：市長的家 Lv1～5 都放
/* 動作自己的位置（舞台中心，沒寫＝用站點）。12-19 20:04 家長：市長的家的草地野餐都在左邊草地。
   Lv1、Lv2 的站點在右邊草地 → 野餐另外放在左邊（和右邊對稱）；Lv3～5 的站點本來就在左邊。可以用網址 ?pk=x,z 暫時試位置。 */
export function flowerSpot(type,lv){
  if(!station(type,lv))return null;
  if(type==='park')return {at:[1.12,2.3],go:[[.3,3]]};
  if(type==='mayor')return lv<3?{at:[1.32,2.35],go:[[.7,3.1]]}:{at:[-1.64,2.72],go:[[-.68,3.24],[-1.25,3.02]]};
  return null;
}
const SPOT={picnic:{mayor:{1:{at:[-1.585,2.38],go:[[-.7,3.1]]},2:{at:[-1.585,2.38],go:[[-.7,3.1]]},
  5:{at:[-1.235,2.79],go:[[-.6,3.25]]}}}};   // Lv5 空間很擠：往左、往裡面挪，墊子不壓到前面人行道、噴泉、石板步道、下午茶地磚（12-19 20:04 拍照量過）
const spotTry=()=>{ try{ const q=new URLSearchParams(location.search).get('pk'); return q?q.split(',').map(Number):null; }catch(e){ return null; } };
/* 只用某一邊的站點（沒寫＝A、B 隨機）。12-19 19:58 家長：公園的草地野餐只用右邊 B（左邊 A 的墊子會壓到步道） */
const PLACE_SIDE={picnic:{park:'B'},paintPlaza:{plaza:'A'},paintPlanets:{art:'A'}};   // 12-23 畫市民廣場只在前面 A：尖塔在畫布後面，看得到要畫的東西；後面 B 會被尖塔擋住
/* 12-23 家長：合唱要有居民圍過來聽（和報佳音同一套）：站成左右兩邊的半圈，正前方留空 */
const singCrowd=(C,secs)=>({pair:'singAvery',secs,n:6,from:4.0,look:[C[0],C[1]],claps:[[13.3,15.3],[36.7,42.6]],sway:[16,35.6],at:[[-.92,.78],[.92,.78],[-1.32,.76],[1.32,.76],[-.62,1.00],[.62,1.00],[-1.02,1.05],[1.02,1.05],[-1.70,.80],[1.70,.80],[-1.40,1.02],[1.40,1.02],[-.75,1.24],[.75,1.24]].map(([a,d])=>[+(C[0]+d*Math.sin(a)).toFixed(3),+(C[1]+d*Math.cos(a)).toFixed(3)])});
function placed(t,lv,st){
  const out={};
  /* 12-18 09:58 家長：噴泉許願（特殊）放市政廳 Lv5（大噴泉）。站位、硬幣落點和測試組 t_wish 一樣 */
  const F=WISH_AT[t]?.includes(lv)&&FOUNTAIN[t]?.[lv];
  if(F){ const [fx,fz,r,wy]=F, D2=r+.175, z0=fz+.24, pos=sx=>[+(fx+sx*D2).toFixed(3),+z0.toFixed(3)];   /* 12-23 新分鏡：站噴泉左右兩邊、面對面（原本站正前面，背對鏡頭） */
    out.v_wish={who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,in:[],out:[],door:st.door,sec:[PAIR_DUR.wish,PAIR_DUR.wish],
      stay:[-1,1].map(sx=>({at:pos(sx),act:'wish',face:[fx,z0+.09],coin:[fx,fz,wy],rim:[fx+r,fz],go:[[pos(sx)[0]*.62,z0+.62],[pos(sx)[0]*.98,z0+.32]],sec:[PAIR_DUR.wish,PAIR_DUR.wish]}))}; }
  for(const act of PLACE[t]||[]){ if(PLACE_LV[act]&&!(PLACE_LV[act][t]||[]).includes(lv)) continue;
    const side=PLACE_SIDE[act]?.[t], b=side?side==='B'&&!!st.B:!!st.B&&Math.random()<.5, duration=act==='stationChat'?CHAT_SECONDS:PAIR_DUR[act], s0=act==='stationChat'?{m:[.225,0,-Math.PI/2],a:[-.225,0,Math.PI/2]}:pairStart(act), SP=act==='flower'?flowerSpot(t,lv):SPOT[act]?.[t]?.[lv], C=(act==='picnic'&&spotTry())||SP?.at||(b?[st.B[0]+D/2,st.B[1]]:[st.A[0]+D/2,st.A[1]]), go=SP?.go||(b?(st.goB2||st.goB):st.goA)||[], en=(b?st.endB:st.endA)||[0,.25];   // en：最後從哪個方向走進站點（預設從前面 .25；站點前面有長椅、灌木時從旁邊進來）
    const pt=q=>[+(C[0]+q[0]).toFixed(3),+(C[1]+q[1]).toFixed(3)], fc=q=>[pt(q)[0]+Math.sin(q[2]),pt(q)[1]+Math.cos(q[2])];
    out['v_'+act]={who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,in:[],out:[],door:b&&st.doorB?st.doorB:st.door,sec:[duration,duration],...(act==='singAvery'?{crowd:singCrowd(C,duration)}:{}),
      stay:[s0.m,s0.a].map(q=>({at:pt(q),act,face:fc(q),...(act==='plazaWalk'?{center:[0,0],rim:[2.2,0]}:act==='paintPlaza'?{center:[0,0],rim:[1,0]}:{}),go:[...go,...(act==='flower'&&q===s0.a?[[C[0]+.25,C[1]+.28],[C[0]+.25,C[1]]]:[[pt(q)[0]+en[0],pt(q)[1]+en[1]]])],sec:[duration,duration]}))};
  }
  return out;
}
/* 12-17 23:29 家長：花園小劇場的動作「先修好、放進真正的場景看」，還不進排程 → actionOnly（只有測試網址 ?vipgo=組名 會去做）。
   之後再照區塊決定哪裡可以用哪些。 */
const WISH_AT={hall:[4,5]};   // 噴泉許願放哪裡（建築: 等級）
const FOUNTAIN={ mayor:{2:[0,2.0,.5,.245],3:[0,2.0,.62,.245],4:[0,2.0,.7,.245],5:[0,2.0,.8,.245]}, hall:{4:[0,1.8,.42,.215],5:[0,1.72,.68,.262]} };   // 12-18 19:09 家長：Lv4 小噴泉也要許願（buildings.js smallFountain：中心 0,1.8、半徑 .42、水面 .215）   // 噴泉中心 x,z、半徑、水面高（mayor.js fountain、buildings.js grandFountain）
function pairTests(t,lv,st){
  const out={}, test=(_,stay,sec)=>({who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,actionOnly:true,in:[],out:[],sec:[sec,sec],stay});
  if(t==='mayor'||t==='hall'||t==='plaza'){   // 測試組（只能用 ?vipgo=t_動作名 叫出來）
    const C=[st.A[0]+D/2,st.A[1]];
    for(const act of ['bubbles','hop','smileEach','nodEach','swayEach','clapShort','takeHand']){
      const s0=pairStart(act), pt=q=>[+(C[0]+q[0]).toFixed(3),+(C[1]+q[1]).toFixed(3)], fc=q=>[pt(q)[0]+Math.sin(q[2]),pt(q)[1]+Math.cos(q[2])];
      out['t_'+act]={...test(['hop'].includes(act)?'special':'general',[
        {at:pt(s0.m),act,face:fc(s0.m),go:[...(st.goA||[]),[pt(s0.m)[0],pt(s0.m)[1]+.25]],sec:[PAIR_DUR[act],PAIR_DUR[act]]},
        {at:pt(s0.a),act,face:fc(s0.a),go:[...(st.goA||[]),[pt(s0.a)[0],pt(s0.a)[1]+.25]],sec:[PAIR_DUR[act],PAIR_DUR[act]]}],PAIR_DUR[act]),door:st.door};
    }
  }
  /* 12-23：單人動作的實景驗收（review.html）。還沒排進遊戲，家長決定地點後才放 */
  if(t==='plaza'){ const S1=(k,mAct,aAct,mAt,aAt,sec0)=>{ const sec=sec0+ixHold(k); out['t_'+k+(k==='bubbles'?'1':'')]={...test('general',[{at:mAt,act:mAct,face:mAct==='look'&&k!=='bubbles'&&k!=='feedBird'&&k!=='trike'?aAt:[mAt[0],mAt[1]+1],...(mAct==='look'&&k!=='bubbles'?{support:k}:{}),go:[...(st.goA||[]),[mAt[0],mAt[1]+.25]],sec:[sec,sec]},{at:aAt,act:aAct,face:aAct==='look'?mAt:[aAt[0],aAt[1]+1],...(aAct==='look'?{support:k}:{}),go:[...(st.goA||[]),[aAt[0],aAt[1]+.25]],sec:[sec,sec]}],sec),door:st.door}; };
    const A0=[.05,1.35], M0=[-.86,1.46], NEAR=[-.52,1.44];
    for(const k of ['feedBird','bubbles','blocks','bunny','trike']) S1(k,'look',k,k==='trike'?[-.42,1.78]:k==='bunny'||k==='blocks'?NEAR:k==='feedBird'?[A0[0]-.42,A0[1]]:M0,k==='trike'?[.05,1.78]:A0,k==='feedBird'?40:k==='bubbles'?PAIR_DUR.bubbles:k==='blocks'?hopSeconds('blocks'):hopSeconds(k));
    S1('dribble','dribble','look',[.05,1.75],[1.15,1.75],40); }
  return out;
}
/* 12-18 10:43 家長：長凳點心、一起看書放進長椅組（不限市政廳）。有長椅（vipBench）的地方：坐長椅、長凳點心都是長椅組（特殊，開始了就整組做完才走）。
   一起看書 12-19 19:16 加進來（vipBenchRead）。 */
function benchGroup(groups){
  const B=groups.vipBench; if(!B) return {};
  return {vipBench:{...B,bench:true},
    vipBenchSnack:{...B,bench:true,pool:undefined,fixed:true,sec:[BENCH_SNACK_SEC,BENCH_SNACK_SEC],stay:B.stay.map(s=>({...s,treat:'benchSnack',sec:[BENCH_SNACK_SEC,BENCH_SNACK_SEC]}))}};
}
/* 長椅點心：用場景本來的長椅（原本的 vipBench 坐位），坐下後吃餅乾、喝飲料（vip_pair.js 的 benchSnack） */
function snackTest(groups){
  const B=groups.vipBench; if(!B) return {};
  return {t_benchSnack:{...B,pool:undefined,actionOnly:true,fixed:true,sec:[BENCH_SNACK_SEC,BENCH_SNACK_SEC],stay:B.stay.map(s=>({...s,treat:'benchSnack',sec:[BENCH_SNACK_SEC,BENCH_SNACK_SEC]}))}};   // 12-18 新版長凳點心：坐好後 15.5 秒才起身
}
/* 包一層：每一級的 groups 多出站點的動作組，其餘（含原本的 getter）都不動 */
export function withStations(file,type){
  if(!S[type]) return file;   // 沒有站點的建築不動
  const lv={};
  for(const k of Object.keys(file.lv)){
    const L=file.lv[k], W=Object.create(L);
    Object.defineProperty(W,'groups',{get(){ const g=L.groups, all={...g,...groupsFor(type,+k),...snackTest(g),...benchGroup(g)};
      /* 12-19 00:33 家長：聖誕節、春節（元宵同一套新春布置）時，市民廣場、市政廳只留節慶動作和接續動作（市長、Avery 的一般、特殊動作都不做；居民不受影響） */
      if(FEST_ONLY.has(type)&&['xmas','cny','lantern'].includes(activeFestival())) for(const n of Object.keys(all)){ const G=all[n], who=Array.isArray(G.who)?G.who:[G.who]; if(n==='vipOffice') continue; if((who.includes('市長')||who.includes('Avery'))&&G.pool!=='festival') delete all[n]; }   // 00:42 家長：市長辦公要保留
      return all; },enumerable:true,configurable:true});
    lv[k]=W;
  }
  return {...file,lv};
}
export const STATIONS=S;
