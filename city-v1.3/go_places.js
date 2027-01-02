/* 出去玩（階段15）：每個地方可以點什麼、框哪裡、站哪裡。家長 01-01 的規則：
   坐下來吃→框椅子；不坐、進店裡→框建築物底座；特殊建築或道具→框那個道具的底座；市民廣場→全部框雕像底座（三角形）。
   框照底座真正的形狀，數量不限制。座標＝建築圖紙 x、z（跟 visits/*.js 一樣），都是從上往下剖開量的。
   entry：gns＝點了做哪個動作（好幾個就輪流）、area＝可以點的範圍 [左,右,後,前]、h＝高度、fr＝一個或多個框。
   spot＝兩人一出現站的地方（沒寫＝第一個動作開始的位置）。go_ 開頭的動作組在最下面 goGroups，只給「去這裡玩」用，平常排程不會做。 */
import { pairStart, PAIR_DUR, BENCH_SNACK_SEC } from './vip_pair.js?v=pair25';
import { CHAT_SECONDS } from './vip_emotion.js';
import { hopSeconds } from './vip_hop.js?v=m1224x';
import { ixHold } from './vip_ix.js?v=s1';
import { realSeconds, BAT_SECONDS } from './vip_v6.js?v=v6d';
const RECT=(a,b,c,d)=>[[b,d],[a,d],[a,c],[b,c]];
const poly=(P,gap=.10,wide=.12)=>({poly:P,rad:gap,wide}), ring=(x,z,r,wide=.07)=>({rect:[x-r,x+r,z-r,z+r],rad:r,wide}), square=(a,b,c,d)=>poly(RECT(a,b,c,d),.05,.07);
const box=P=>[Math.min(...P.map(p=>p[0])),Math.max(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[1]))];
const shop=(gns,P,y=.13,h=2.4)=>({gns:[].concat(gns),area:box(P),h,y,fr:[poly(P)]});            // 建築物底座
const seat=(gns,area,h,...fr)=>({gns:[].concat(gns),area,h,y:.13,fr});                            // 椅子
const disc=(gns,x,z,r,y,h=.9)=>({gns:[].concat(gns),area:[x-r,x+r,z-r,z+r],h,y,fr:[ring(x,z,r+.07,.09)]});   // 圓形底座（噴泉、圓頂、樹）
const mat=(x,z,y,gns=['go_picnic'])=>({gns,area:[x-.53,x+.53,z-.53,z+.53],h:.25,y,fr:[square(x-.53,x+.53,z-.53,z+.53)]});   // 野餐墊要鋪的地方
const at=(e,y)=>({...e,y});

/* 市政廳：Lv1、Lv2 主樓＋前台階；Lv3 起中間後面凸出去 */
const HALL={1:[[1.18,.35],[.75,.35],[.75,1.10],[-.76,1.10],[-.76,.35],[-1.20,.35],[-1.20,-1.26],[1.18,-1.26]],
  2:[[1.45,.35],[1.0,.35],[1.0,1.15],[-1.0,1.15],[-1.0,.35],[-1.45,.35],[-1.45,-1.34],[1.45,-1.34]],
  3:[[2.25,.28],[1.2,.28],[1.2,1.18],[-1.2,1.18],[-1.2,.28],[-2.25,.28],[-2.25,-1.21],[-1.6,-1.21],[-1.6,-1.45],[1.6,-1.45],[1.6,-1.21],[2.25,-1.21]],
  5:[[2.25,.0],[1.26,.0],[1.26,.94],[-1.26,.94],[-1.26,.0],[-2.25,.0],[-2.25,-1.62],[-1.64,-1.62],[-1.64,-1.85],[1.65,-1.85],[1.65,-1.62],[2.25,-1.62]]};
HALL[4]=HALL[3];
/* 市長的家：一級一級往左、往右長出去 */
const HOME={1:[[1.26,0],[.36,0],[.36,.35],[-.36,.35],[-.36,0],[-1.26,0],[-1.26,-1.81],[1.26,-1.81]],
  2:[[1.26,0],[.36,0],[.36,.35],[-.36,.35],[-.36,0],[-2.46,0],[-2.46,-1.48],[-1.26,-1.48],[-1.26,-1.81],[1.26,-1.81]],
  3:[[1.26,-.35],[.45,-.35],[.45,0],[-.45,0],[-.45,-.35],[-2.47,-.35],[-2.47,-1.81],[-1.26,-1.81],[-1.26,-2.17],[1.26,-2.17]],
  4:[[1.26,-.35],[.45,-.35],[.45,0],[-.45,0],[-.45,-.35],[-2.47,-.35],[-2.47,-1.81],[-1.26,-1.81],[-1.26,-2.17],[.58,-2.17],[.58,-2.46],[1.61,-2.46],[1.61,-1.46],[1.26,-1.46]],
  5:[[2.68,-.35],[.45,-.35],[.45,0],[-.45,0],[-.45,-.35],[-2.68,-.35],[-2.68,-1.81],[-1.46,-1.81],[-1.46,-2.17],[.79,-2.17],[.79,-2.46],[1.80,-2.46],[1.80,-1.34],[2.68,-1.34]]};
const SWING=(...P)=>({gns:['yardSwing'],area:box(P),h:1.5,y:.15,fr:[poly(P,.06,.08)]});
const TRI=(r,P=[90,210,330])=>P.map(a=>[r*Math.cos(a*Math.PI/180),r*Math.sin(a*Math.PI/180)]);   // 一個角朝正前方
/* 圓頂＋門口凸出來的一塊 */
const DOME=(x,z,r,w,front)=>{ const a=Math.asin(w/r)*180/Math.PI, P=[[x+w,front],[x-w,front]]; for(let i=0;i<=20;i++){ const t=(90+a+(360-2*a)*i/20)*Math.PI/180; P.push([x+r*Math.cos(t),z+r*Math.sin(t)]); } return P; };
/* 跑道：兩頭半圓、中間直的。x、z＝中心，a＝半長，r＝半圓半徑 */
const TRACK=(x,z,a,r)=>[...Array(26)].map((_,i)=>{ const L=i>=13, t=(L?90+(i-13)*15:-90+i*15)*Math.PI/180; return [x+(L?-1:1)*(a-r)+r*Math.cos(t),z+r*Math.sin(t)]; });
/* 轉了角度的長方形（長椅）：ry＝模型的 rotation.y，a、b＝半長、半深 */
const TILT=(x,z,ry,a,b)=>{ const c=Math.cos(ry), n=Math.sin(ry); return [[a,b],[-a,b],[-a,-b],[a,-b]].map(([u,v])=>[x+c*u+n*v,z-n*u+c*v]); };
const PLAY=['go_bubbleDuo','go_bubbles','go_feedBird'], front=(x=.25,z=3.0,c=0)=>[[c-x,z],[c+x,z]];

/* ★ 地方表：type → 等級 → {spot,list}。沒寫的等級用比較低的那一級 */
/* 星象館的底座：圓形＋前面凸出去的入口大廳（圓心 4.29,-.9、半徑 1.91；大廳左右各 1.12、到 z 1.63） */
const PLANETARIUM=(()=>{ const r=1.91, a0=Math.asin(1.12/r), L=[[1.12,2.53],[-1.12,2.53]], n=20; for(let i=0;i<=n;i++){ const a=-a0-(2*Math.PI-2*a0)*i/n; L.push([Math.sin(a)*r,Math.cos(a)*r]); } return L.map(([x,z])=>[+(4.29+x).toFixed(3),+(z-.9).toFixed(3)]); })();
const P={
  /* 01-01 23:22 家長：吃的店一律框店的底座，不框桌椅；站著吃、坐著吃點店面輪流 */
  breakfast:{1:{list:[shop('vipBreakfast',RECT(-1.91,1.91,-1.56,-.31))]}},
  icecream:{1:{list:[shop(['vipFood','vipFoodSit'],RECT(-1.73,1.43,-1.59,-.10))]}},
  donut:{1:{list:[shop(['vipFood','vipFoodSit'],RECT(-1.51,1.31,-1.56,-.10))]}},
  japanese:{1:{list:[shop(['vipJapanese','vipJapaneseSit'],[[1.52,.24],[.46,.24],[.46,.44],[-.36,.44],[-.36,.24],[-1.82,.24],[-1.82,-1.18],[1.52,-1.18]])]}},
  /* 漢堡和披薩在左右兩邊，所以站中間；右邊的店＝漢堡、左邊的店＝披薩；via＝點了以後從桌子前面繞過去 */
  burger:{1:{spot:[[-.2,1.52],[.2,1.52]],via:{vipBurger:[[1.6,1.55]],vipPizza:[[-1.6,1.55]]},
    list:[shop('vipBurger',RECT(.35,2.33,-1.40,0)),shop('vipPizza',RECT(-1.91,-.43,-1.39,-.16))]}},
  boba:{1:{list:[shop('vipFood',RECT(-1.85,1.85,-1.45,.29),.12)]}},
  hotpot:{1:{list:[shop('vipFood',RECT(-1.61,1.61,-1.51,-.10))]}},
  /* 菜園自己有一整套點選（vip_cart.js）：一到就在入口搖晃等，點菜、水井、小麥、推車、倉庫、風車 */
  garden:{1:{direct:'vipGarden',list:[]}},
  /* 01-02 果園也自己有一整套點選（vip_orchard.js）：一到就在入口搖晃等，點果樹 → 農舍或果汁攤（Lv2） */
  orchard:{1:{direct:'vipOrchard',list:[]}},
  /* 購物 */
  conv:{1:{list:[shop('vipConv',RECT(-2.0,1.25,-1.5,-.22))]}},   // 01-01 便利商店：點了先挑兩樣商品（index.html 的 openMart）
  bookstore:{1:{list:[shop('vipShop',RECT(-1.56,1.54,-1.18,1.08))]}},
  stationery:{1:{list:[shop('vipShop',RECT(-1.48,1.09,-1.36,.14))]}},
  clothing:{1:{list:[shop('vipShop',[[1.81,.08],[1.54,.08],[1.54,.44],[-1.61,.44],[-1.61,.08],[-1.81,.08],[-1.81,-1.42],[1.81,-1.42]])]}},
  shoe:{1:{list:[shop('vipShop',[[1.79,.17],[.58,.17],[.58,.42],[-.59,.42],[-.59,.17],[-1.79,.17],[-1.89,.07],[-1.89,-1.31],[-1.79,-1.41],[1.79,-1.41],[1.89,-1.31],[1.89,.07]])]}},
  library:{1:{list:[shop('vipShop',[[1.65,.31],[.66,.31],[.66,.91],[-.66,.91],[-.66,.31],[-1.65,.31],[-1.65,-1.78],[1.65,-1.78]])]},
    2:{spot:front(.25,2.95),list:[shop('vipDoor',[[2.99,-.05],[1.68,-.05],[1.68,.31],[.66,.31],[.66,.91],[-.66,.91],[-.66,.31],[-1.68,.31],[-1.68,-.05],[-2.99,-.05],[-2.99,-1.65],[-1.68,-1.65],[-1.68,-1.78],[1.68,-1.78],[1.68,-1.65],[2.99,-1.65]]),
      /* 01-01 家長：行動書車、外面的書架另外框 */
      {gns:['vipShop'],area:[.65,2.42,1.55,2.62],h:1.05,y:.13,fr:[poly(TILT(1.538,2.08,-.2,.845,.385),.05,.08)]},
      {gns:['vipShelf'],area:[-2.52,-1.60,.50,1.06],h:1.0,y:.13,fr:[poly(TILT(-2.06,.78,.293,.41,.16),.05,.07)]}]}},
  mall:{1:{list:[shop('vipShop',[[2.42,1.50],[-2.75,1.50],[-2.90,1.35],[-2.90,-1.16],[-2.75,-1.31],[2.42,-1.31],[2.57,-1.16],[2.57,1.35]])]}},
  market:{1:{list:[shop('vipShop',[[1.68,1.05],[-1.50,1.05],[-1.50,-.52],[-2.10,-.52],[-2.10,-1.92],[2.33,-1.92],[2.33,-.52],[1.68,-.52]],.18,1.6)]},
    2:{list:[shop('vipShop',[[2.28,.11],[2.05,.11],[2.05,1.28],[1.02,1.28],[1.02,.11],[-1.04,.11],[-1.04,1.28],[-2.13,1.28],[-2.13,.11],[-2.27,.11],[-2.27,-2.05],[2.28,-2.05]])]},
    3:{list:[shop('vipShop',RECT(-2.44,2.44,-2.13,.75))]}},
  /* 廣場：所有互動都框雕像底座 */
  plaza:{1:{spot:front(.25,2.75),list:[{gns:[...PLAY,'go_paintPlaza','go_trike'],area:[-.6,.6,-.5,.7],h:3,y:.125,fr:[poly(TRI(.58),.10,.12)]}]}},
  /* 01-01 家長：泡泡、吹泡泡、餵鳥是草地上的互動 → 框草地；公園噴泉以後要做自己的動作，先不框 */
  park:{1:{spot:front(.22,2.8,.1),list:[mat(-1.45,2.35,.13,PLAY),mat(1.225,2.3,.13)]},2:{spot:front(.22,2.8),list:[mat(-1.45,2.35,.13,PLAY),mat(1.225,2.3,.13)]}},
  hall:{1:{spot:front(),list:[shop(['go_stationChat','vipOffice'],HALL[1],.07)]},
    2:{spot:front(),list:[shop(['go_stationChat','vipOffice'],HALL[2],.07),at(seat('vipBenchSnack',[.85,1.56,1.75,2.12],.6,square(.90,1.51,1.84,2.05)),.05)]},
    3:{spot:front(),list:[shop(['go_stationChat','vipOffice'],HALL[3],.07),at(seat('vipBenchSnack',[.74,1.45,1.55,1.92],.6,square(.79,1.40,1.64,1.84)),.05)]},
    4:{spot:front(),list:[shop(['go_stationChat','vipOffice'],HALL[4],.07),disc(['v_wish','t_splash'],0,1.78,.43,.07)]},
    5:{spot:front(.25,3.05),list:[shop(['go_stationChat','vipOffice'],HALL[5],.07),disc('v_wish',0,1.72,.70,.07)]}},
  /* 01-01 家長：市長的家取消野餐（右前方是狗屋）；泡泡、吹泡泡、餵鳥用左邊草地 */
  mayor:{1:{spot:front(.25,3.05),list:[shop(['go_home','go_blocks','go_bunny'],HOME[1],.125),mat(-1.585,2.38,.095,PLAY)]},
    2:{spot:front(.25,3.05),list:[shop(['go_home','go_blocks','go_bunny'],HOME[2],.125),mat(-1.585,2.38,.095,PLAY)]},
    3:{spot:front(.25,3.05),list:[shop(['go_home','go_blocks','go_bunny'],HOME[3],.125),mat(-1.62,2.46,.095,PLAY),SWING([2.50,1.13],[1.43,.55],[1.73,0],[2.80,.60]),disc('yardLemon',-2.83,.56,.16,.095,1.6)]},
    4:{spot:front(.25,3.05),list:[shop(['go_home','go_blocks','go_bunny'],HOME[4],.125),mat(-1.62,2.46,.095,PLAY),SWING([2.50,1.13],[1.43,.55],[1.73,0],[2.80,.60]),disc('yardLemon',-2.83,.56,.16,.095,1.6),seat('yardTea',[-2.45,-1.07,.70,2.0],.9,ring(-2.28,1.29,.19),ring(-1.24,1.29,.19))]},
    5:{spot:front(.25,3.1),list:[shop(['go_home','go_blocks','go_bunny'],HOME[5],.125),mat(-1.62,2.46,.095,PLAY),SWING([2.49,.79],[1.28,.71],[1.34,.06],[2.54,.16]),disc('yardLemon',-2.83,.56,.16,.095,1.6),disc('yardScope',1.15,-1.95,.38,3.09,4.25),seat('yardTea',[-2.45,-1.07,.70,2.0],.9,ring(-2.28,1.29,.19),ring(-1.24,1.29,.19))]}},
  art:{1:{spot:[[-1.38,2.98],[-.95,2.98]],list:[shop('go_paintPlanets',RECT(-1.05,2.37,-2.25,-.41),.11)]}},
  music:{1:{spot:front(),list:[shop('go_singAvery',RECT(-2.05,2.10,-1.50,.99),.11)]}},
  observatory:{1:{spot:front(.25,3.05,-4.1),list:[shop('go_jupiter',DOME(-4.08,-.57,1.09,.30,.74),.13,2.6),
    {gns:['go_bench'],area:[-3.35,-2.63,1.25,1.85],h:.55,y:.13,fr:[poly(TILT(-2.99,1.55,-.5,.32,.12),.05,.07)]}]},
    /* 01-02 家長：Lv2 起右邊的星象館可以夜宿。兩人先站在星象館門口；點左邊的圓頂、長椅時直接換到那邊（at） */
    2:{spot:[[4.09,2.45],[4.49,2.45]],list:[{...shop('vipPlanetNight',PLANETARIUM,.13,2.7)},
      {...shop('go_jupiter',DOME(-4.08,-.57,1.09,.30,.74),.13,2.6),at:front(.25,3.05,-4.1)},
      {gns:['go_bench'],at:front(.25,3.05,-4.1),area:[-3.35,-2.63,1.25,1.85],h:.55,y:.13,fr:[poly(TILT(-2.99,1.55,-.5,.32,.12),.05,.07)]}]}},
  pier:{1:{spot:front(.22,-.72,.12),list:[shop('go_hula',RECT(.72,2.50,-1.82,-.85),.36)]}},
  school:{1:{spot:front(),list:[shop(['go_blocks','go_hop'],RECT(-1.46,1.50,.05,1.86),.10)]},2:{spot:front(),list:[shop(['go_blocks','go_hop'],[[2.12,1.67],[.45,1.67],[.45,2.32],[-.45,2.32],[-.45,1.67],[-2.12,1.67],[-2.12,.24],[2.12,.24]],.10),
    /* 01-01 家長：操場另外框一個 → 接力賽＋頒獎（做完接力自動接） */
    {gns:['schoolRelay'],always:true,area:[-2.31,2.31,-3.16,-.74],h:.3,y:.13,fr:[poly(TRACK(0,-1.95,2.31,1.21),.03,.12)]}]}},
  /* 運動中心：只框足球場。01-01 家長：泳池館、棒球場不用框；足球場點了輪流做運球、揮棒、投球 */
  gym:{1:{spot:front(.25,2.35,-4.4),list:[{gns:['go_dribble','go_batSwing','go_pretendPitch'],area:[-6.5,-2.3,.35,2.76],h:.3,y:.16,fr:[poly(RECT(-6.5,-2.3,.35,2.76),.04,.12)]}]}},
};
const lvPick=(T,lv)=>{ let b=null; if(T) for(const k of Object.keys(T).map(Number).sort((x,y)=>x-y)) if(k<=lv) b=T[k]; return b; };
export const placeOf=(t,lv)=>lvPick(P[t],lv);
/* 01-01 家長：遊玩模式（家長頁進去測試用）：可以遊玩的建築一次全部蓋好，都從 Lv1 開始，自己點升級 */
const PLAY_AT={hall:'026',mayor:'027',plaza:'025',park:'037-A+037-B',garden:'002',orchard:'004',school:'017',library:'018',art:'019',music:'020',gym:'029+030',observatory:'009+010',pier:'051',bookstore:'022',mall:'023',market:'032',
  clothing:'045-A',shoe:'045-B',stationery:'016-A',conv:'016-B',breakfast:'035-A',icecream:'036-B',donut:'036-A',japanese:'044-A',burger:'044-B',boba:'046-A',hotpot:'046-B'};
export const playCity=()=>Object.fromEntries(Object.keys(P).map(t=>{ const [a,b]=PLAY_AT[t].split('+'); return ['HEX-'+a,{t,lv:1,...(b?{occ:['HEX-'+b]}:{})}]; }));
export const FEST_RANDOM=new Set(['plaza','hall','mayor']);   // 01-01 家長：節慶期間這三個地方只用節慶動作，隨機挑一個

/* ---------- go_ 動作組：位置照《動作位置總表》12-31。C＝兩人中間（或主角）站的地方 ---------- */
const G0={
  plaza:{1:{bubbleDuo:[-.325,2.15],paintPlaza:[-.325,2.15],bubbles:[.05,1.60],feedBird:[.05,1.60],trike:[.05,1.78]}},   /* 01-01 19:02 家長：三輪車放廣場（市長在旁邊看） */
  park:{1:{bubbleDuo:[-1.45,2.35],bubbles:[-1.02,2.30],feedBird:[-1.24,2.35],picnic:[1.225,2.3]}},
  hall:{1:{stationChat:[-1.125,2.35]},2:{stationChat:[-1.175,2.6]},3:{stationChat:[-1.125,2.45]},4:{stationChat:[-1.395,1.65]},5:{stationChat:[-.725,2.98]}},
  mayor:{1:{bubbleDuo:[-1.585,2.38],bubbles:[-1.135,2.38],feedBird:[-1.375,2.38],blocks:[1.6,2.38],bunny:[1.6,2.38]},
    /* 三級以上：下午茶桌前面那塊草地，離小狗走的路遠一點 */
    3:{bubbleDuo:[-1.62,2.46],bubbles:[-1.17,2.46],feedBird:[-1.41,2.46],blocks:[-1.33,2.46],bunny:[-1.33,2.46]}},
  art:{1:{paintPlanets:[-1.175,2.5]}}, music:{1:{singAvery:[0,2.62]}}, observatory:{1:{jupiter:[-4.0,2.45]}}, pier:{1:{hula:[.12,-1.1]}},
  school:{1:{blocks:[.95,2.65],hop:[.95,2.65]},2:{blocks:[1.25,2.65],hop:[1.25,2.65]}},   /* 01-01 家長：跳格子和堆積木同一個框輪流 */
  gym:{1:{dribble:[-4.9,1.60],batSwing:[-4.6,1.85],pretendPitch:[-4.6,1.85]}},
};
const R=v=>+v.toFixed(3), same=n=>[n,n];
const SOLO={ // [市長做什麼, Avery 做什麼, 市長相對主角的位置, Avery 相對主角的位置, 秒數]；看的人跟著主角演（vip_support.js）
  feedBird:()=>['look','feedBird',[-.42,0],[0,0],40+ixHold('feedBird')], bubbles:()=>['look','bubbles',[-.91,.11],[0,0],PAIR_DUR.bubbles+ixHold('bubbles')],
  blocks:()=>['look','blocks',[-.57,.09],[0,0],hopSeconds('blocks')+ixHold('blocks')], bunny:()=>['look','bunny',[-.57,.09],[0,0],hopSeconds('bunny')+ixHold('bunny')],
  trike:()=>['look','trike',[.47,0],[0,0],hopSeconds('trike')+ixHold('trike')],
  dribble:()=>['dribble','look',[0,0],[1.10,0],40+ixHold('dribble')], batSwing:()=>['batSwing','look',[0,0],[.90,-.85],realSeconds('batSwing',BAT_SECONDS)+ixHold('batSwing')],
  pretendPitch:()=>['pretendPitch','look',[0,0],[.90,-.85],realSeconds('pretendPitch',hopSeconds('pretendPitch'))+ixHold('pretendPitch')] };
function goGroup(act,C,door){ const base={who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,actionOnly:true,pool:'special',door,in:[],out:[]};
  if(SOLO[act]){ const [ma,aa,mo,ao,s]=SOLO[act](), M=[R(C[0]+mo[0]),R(C[1]+mo[1])], A=[R(C[0]+ao[0]),R(C[1]+ao[1])], sec=same(s), one=(at,a,other)=>({at,act:a,face:a==='look'&&act!=='feedBird'&&act!=='bubbles'&&act!=='trike'?other:[at[0],at[1]+1],go:[],sec,...(a==='look'&&act!=='bubbles'?{support:act}:{}),...(a==='batSwing'?{field:[.44,180]}:{})});
    return {...base,sec,stay:[one(M,ma,A),one(A,aa,M)]}; }
  const s=same(act==='stationChat'?CHAT_SECONDS:act==='hula'?38:PAIR_DUR[act]), q=act==='stationChat'?{m:[.225,0,-Math.PI/2],a:[-.225,0,Math.PI/2]}:act==='hula'?{m:[-.225,0,0],a:[.225,0,0]}:pairStart(act);
  return {...base,sec:s,stay:[q.m,q.a].map(p=>{ const at=[R(C[0]+p[0]),R(C[1]+p[1])]; return {at,act,face:[at[0]+Math.sin(p[2]),at[1]+Math.cos(p[2])],...(act==='paintPlaza'?{center:[0,0],rim:[1,0]}:{}),go:[],sec:s}; })}; }
/* 長椅點心（和市政廳同一套）：seat＝椅面高度（從地塊算起）。lowBench：天文台的地面比較高，椅面離地其實只有 .19，可以用一般長椅的坐法 */
function benchGo(x,z,yaw,seat,door){ const fx=Math.sin(yaw), fz=Math.cos(yaw), sec=same(BENCH_SNACK_SEC);
  return {who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,actionOnly:true,bench:true,lowBench:true,door,in:[],out:[],sec,
    stay:[-.165,.165].map(o=>{ const sx=x+Math.cos(yaw)*o, sz=z-fx*o; return {at:[R(sx),R(sz)],act:'sit',treat:'benchSnack',seat,face:[R(sx+fx),R(sz+fz)],pair:'go-bench',go:[[R(sx+fx*.45),R(sz+fz*.45)]],sec}; })}; }
/* 包一層：多出 go_ 動作組（actionOnly，只有「去這裡玩」會叫） */
export function withGo(file,type){ if(!G0[type]||!file) return file; const lv={};
  for(const k of Object.keys(file.lv)){ const L=file.lv[k], W=Object.create(L), D=lvPick(G0[type],+k)||{};
    Object.defineProperty(W,'groups',{get(){ const g=L.groups, door=Object.values(g).find(G=>G.door)?.door||[0,3.4], out={...g}; for(const a in D) out['go_'+a]=goGroup(a,D[a],door); if(type==='observatory') out.go_bench=benchGo(-2.99,1.55,-.5,.30,door); if(g.vipHome) out.go_home={...g.vipHome,max:2,actionOnly:true}; return out;   /* go_home：兩人一起進屋休息 */  },enumerable:true,configurable:true}); lv[k]=W; }
  return {...file,lv}; }
