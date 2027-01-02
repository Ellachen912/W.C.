/* buildings.js H1–H5. The three treads are .08, .16, .22 high.
   The west benches at Lv2/3/5 use the existing life.js COURT.hall seats and approach. */
import { hallChristmasActive } from '../festival_hall_xmas.js?v=7train';
import { xmasAct } from './xmas-acts.js?v=astro0102v';
import { hopSeconds } from '../vip_hop.js?v=m1224x'; import { ixHold } from '../vip_ix.js?v=s1'; const SPLASH_SEC=hopSeconds('splash')+ixHold('splash');
import { splashStart } from '../vip_splash.js?v=astro0102v';
import { countdownHeadwear } from '../vip_countdown.js?v=cd2';
import { activeFestival } from '../festival.js?v=1ef';

function benchVisit(x,z,yaw,pair='hall-west-bench',doorX=-.20){
  const fx=Math.sin(yaw), fz=Math.cos(yaw);
  const seats=[-.165,.165].map(offset=>[x+Math.cos(yaw)*offset,z-fx*offset]);
  const approach=seats.map(([sx,sz])=>[sx+fx*.45,sz+fz*.45]);
  const lead=[
    [[approach[0][0]*.55,3.35],approach[0]],
    [[(approach[1][0]-.2)/2,(approach[1][1]+3.25)/2],approach[1]],
  ];
  return {who:['市長','Avery'],max:2,byRole:true,door:[doorX,3.42],in:[],out:[],bench:true,   // 12-24 byRole：市長坐左、Avery 坐右，看對方、分享書的方向才對
       // 12-18 家長：長椅組（特殊；開始了就整組做完才走）
    stay:seats.map(([sx,sz],i)=>({at:[sx,sz],seat:.21,act:'sit',pair,
      face:[sx+fx,sz+fz],stand:approach[i],go:lead[i],sec:[10,10]}))};
}

function floor({lv,approach,steps,entry,meeting,bench,driver=false}){
  const door=[0,3.42];
  const way=[...approach,...steps,...entry];
  const inside={inside:true,stairs:true,door,in:way,out:way.slice(0,-1).reverse()};
  const [a,b]=meeting;
  // Two facing spots stay usable for a future handshake without occupying the steps.
  const plaza={door,in:[[(a[0]+b[0])/2,a[1]+.32]],out:[[(a[0]+b[0])/2,a[1]+.32]]};
  const groups = {
    visitors:{...inside,who:['大人'],no:['市長','Avery','郵差','公車司機'],max:1,sec:[8,16]},
    mayorOffice:{...inside,who:['市長'],max:1,sec:[30,60]},
    vipOffice:{...inside,who:['市長','Avery'],max:2,sec:[30,45],pool:'special'},   /* 12-17 家長：市長去辦公，Avery 跟著進去 */
    service:{...plaza,who:driver?['郵差','公車司機']:['郵差'],max:1,sec:[6,12],
      stay:[{at:b,act:'stand',face:a}]},
    mayorGreeting:{...plaza,who:['市長'],max:1,sec:[6,12],
      stay:[{at:a,act:'proud',face:b}]},
    vipPlaza:{...plaza,who:['市長','Avery'],max:2,sec:[8,15],
      stay:[{at:a,act:'stand',face:b},{at:b,act:'stand',face:a}]},
    ...(bench?{vipBench:benchVisit(...bench)}:{}),
  };
  /* 12-17 家長：春節專屬動作（原本只在「新春場景」）接進城裡：市長發紅包、Avery 拜年領紅包。節慶・特殊，只有春節（2/1～2/16）才有。
     動作、時間、座標都照新春場景 spring/hall.js 的「Avery 拜年領紅包」搬過來：站位 x -.155／.156、z＝meeting[0] z＋(Lv4 以上 .19，否則 .10) */
  const gz=a[1]+(lv>=4?.19:.10);
  const cny={
    vipRedEnvelope:{...plaza,pool:'festival',sync:true,fixed:true,byRole:true,who:['市長','Avery'],max:2,sec:[15,16],
      stay:[{at:[-.155,gz],act:'nyGive',face:[.156,gz]},{at:[.156,gz],act:'nyGet',face:[-.155,gz]}]},
  };
  /* 12-17 家長：新春場景「市長發紅包 · 小朋友鞠躬拜年」搬進城裡：市長站 x -.18，叫附近一位居民小朋友走到 x .215（同一條 z），兩人互相拜年、市長遞紅包、小朋友雙手接；時間照新春場景 give() 的 kind 5。
     城裡市長和 Avery 一起出門，所以 Avery 站在市長後面看（新春場景裡這段沒有 Avery）。附近沒有小朋友就不會選這組。 */
  cny.vipRedKid={...plaza,pool:'festival',fixed:true,kidGift:true,byRole:true,who:['市長','Avery'],max:2,sec:[18,20],
    stay:[{at:[-.18,gz],act:'stand',face:[.215,gz]},{at:[-.36,gz+.26],act:'look',face:[.02,gz]}]};
  /* 12-17 家長：郵筒收賀卡（新春場景按鈕「郵筒」）：市長和 Avery 走到郵筒前，郵筒打開、賀卡跳出來（郵筒的動畫在 spring/hall.js 的 mail.open） */
  { const [mx,mz]=[[1.23,2.25],[1.62,2.38],[1.52,2.39],[1.33,2.46],[1.51,2.72]][lv-1], r=-.34, fx=Math.sin(r), fz=Math.cos(r), px=Math.cos(r), pz=-Math.sin(r), cx=mx+fx*.5, cz=mz+fz*.5;
    cny.vipMail={...plaza,pool:'festival',sync:true,fixed:true,mail:true,who:['市長','Avery'],max:2,sec:[12,12],
      stay:[-1,1].map(s=>({at:[mx+s*px*.30+fx*.06,mz+s*pz*.30+fz*.06],act:'look',face:[mx+fx*.10,mz+fz*.10]}))}; }   // 12-22 家長：要有鏡頭意識 → 站在郵筒左右兩側，不背對鏡頭
  /* 12-17 家長：居民相互拜年（新春場景按鈕「居民拜年」）：兩位居民在市政廳門口面對面，雙手抱拳鞠躬拜年，再聊天（時間照新春場景 kind 8） */
  cny.nyResidents={...plaza,nyBow:true,who:'*',no:['市長','Avery','郵差','公車司機'],max:2,sec:[12,16],
    stay:[{at:a,act:'chat',face:b},{at:b,act:'chat',face:a}]};
  /* 12-22 家長：聖誕動作。樹的位置、樹高照 festival_hall_xmas.js 的 layouts，R＝樹下小火車軌道半徑（festival_hall_train.js） */
  /* 居民站成左右兩邊的半圈，正前方留空（不擋住市長和 Avery）：[角度, 離多遠] */
  const CROWD_AT=[[-.92,.74],[.92,.74],[-1.32,.70],[1.32,.70],[-.62,.96],[.62,.96],[-1.02,1.02],[1.02,1.02],[-1.72,.72],[1.72,.72],[-1.40,.98],[1.40,.98],[-.75,1.22],[.75,1.22]];
  const [tx,tz,h]=[[-1.23,2.00,1.6],[-1.38,2.04,1.9],[-1.23,2.11,2.2],[-1.36,1.75,2.55],[-1.51,1.48,3.144]][lv-1], R=[.568,.573,.493,.606,.697][lv-1];
  const xmas={ xmasTree:xmasAct('xTree',[tx,tz],{door,info:{R,h,lv},go:[[-.25,3.12]]}), xmasCarol:xmasAct('xCarol',[0,gz+.06],{door,go:[],extra:{crowd:{n:6,from:5.2,look:[0,gz+.06],claps:[[17.4,20.0],[36.6,39.8]],sway:[21,35],at:CROWD_AT.map(([a,d])=>[d*Math.sin(a),gz+.06+d*Math.cos(a)])}}}) };
  /* 12-22 Avery 撥水池的水（只有 Lv4 的水池高度剛好）：市長站在水池左前方看。聖誕期間那裡是聖誕樹，不做。
     還沒開放給遊戲自己選，只能從看動作的連結叫出來（組名 t_ 開頭），等家長說要放哪裡、什麼時候做 */
  if(lv===4){ const s=splashStart(); groups.t_splash={who:['市長','Avery'],max:2,byRole:true,sync:true,fixed:true,door,in:[],out:[],sec:[SPLASH_SEC,SPLASH_SEC],
    stay:[{at:[0.126,1.206],act:'look',support:'splash',face:[0,1.8],go:[[.62,2.85],[.82,1.95],[.50,1.28]],sec:[SPLASH_SEC,SPLASH_SEC]},{at:s.at,act:'splash',face:s.face,go:[[-.60,2.62],[-.82,2.02]],sec:[SPLASH_SEC,SPLASH_SEC]}]}; }
  /* 12-24 家長：元旦動作 12/26～1/1。升市旗＝右邊現有的旗桿（Lv1、2 只有左邊一支，被聖誕樹擋住；Lv5 旗桿貼著樹籬，人站不進去、旗子會插進樹籬 → 都不做）；大合照＝正門前面中間 */
  const pole=[null,null,[1.95,1.25,1.75,0],[1.95,1.25,1.9,-.30],null][lv-1], pz=gz+.06;
  /* 居民（只有 1/1 的提示卡片會叫：newyear_event.js）。at 第三個數字＝哪兩個一對 */
  const newYear={ newYearPhoto:xmasAct('xPhoto',[0,pz],{door,go:[],extra:{actionOnly:true,crowd:{n:6,from:.6,gap:.45,free:true,look:[-.1,pz+1.4],claps:[[32.6,35.0],[42.4,46.2]],raise:[29.1,32.0],at:[[-.50,-.14],[.74,-.16],[-.78,-.04],[1.00,-.06],[1.24,-.16],[-.70,-.36],[.92,-.40],[-1.04,-.12]].map(([x,z])=>[x,pz+z])}}}),
    ...(pole?{newYearFlag:xmasAct('xFlag',[pole[0],pole[1],pole[3]],{door,info:{h:pole[2],r:pole[3],lv},go:[[pole[0]-.75,2.75]],extra:{actionOnly:true,nyPole:pole,crowd:{n:8,from:-.6,gap:.45,free:true,look:[pole[0]-.05,pole[1]+.55],claps:[[26.2,28.6],[30.4,33.6]],raise:[[28.6,30.4],[34.5,37.2]],at:[[-.66,.02],[-.88,.20],[-.92,-.12],[-1.14,.06],[-1.12,.34],[-1.38,.22],[-1.36,-.08],[-1.36,.48],[-1.58,.04],[-1.60,.34],[-.66,.36],[-1.62,.58]].map(([x,z])=>[pole[0]+x,pole[1]+z]),
      party:{fx:[[26.3,0,'star'],[26.7,3,'laugh'],[27.2,5,'cheer'],[30.9,1,'laugh'],[31.3,4,'star'],[31.8,2,'flower']]}}}})}:{}) };
  const withCny=g=>activeFestival()==='cny'?{...g,...cny}:activeFestival()==='xmas'?{...g,...xmas,...(countdownHeadwear()?newYear:{})}:g;
  if (!bench) return { get groups() { return withCny(groups); } };
  const { vipBench, ...outdoor } = groups;
  /* 12-18 18:20 家長：「不是還有右邊的長椅嗎？」→ 聖誕期間左邊長椅換成聖誕樹，Lv2、3 改用右邊（東邊）長椅做長椅組；Lv5 聖誕期間兩張都拿掉，沒有長椅組 */
  const east=lv<5?{...outdoor,vipBench:benchVisit(-bench[0],bench[1],-bench[2],'hall-east-bench',.20)}:outdoor;
  return { get groups() { return withCny(hallChristmasActive() ? east : groups); } };
}

export default {t:'hall',lv:{
  1:floor({lv:1,approach:[[0,2.38],[0,1.42]],steps:[[0,1.06],[0,.96],[0,.86]],
    entry:[[0,.48],[0,.08]],meeting:[[-.43,2.42],[.43,2.42]]}),
  2:floor({lv:2,approach:[[0,2.43],[0,1.56]],steps:[[0,1.14],[0,1.04],[0,.94]],
    entry:[[0,.48],[0,.08]],meeting:[[-.43,2.61],[.43,2.61]],bench:[-1.2,1.95,0]}),
  3:floor({lv:3,approach:[[0,2.78],[0,2.26],[0,1.58]],steps:[[.23,1.18],[.23,1.08],[.23,.98]],
    entry:[[.23,.52],[0,.44],[0,.08]],meeting:[[-.43,2.65],[.43,2.65]],bench:[-1.1,1.75,0],driver:true}),
  4:floor({lv:4,approach:[[0,2.94],[.67,2.44],[.66,1.55],[.39,1.28]],
    steps:[[0,1.15],[0,1.05],[0,.95]],entry:[[0,.48],[0,.02]],
    meeting:[[-.40,2.55],[.40,2.55]],driver:true}),
  5:floor({lv:5,approach:[[0,3.03],[.98,2.72],[1.01,1.60],[.60,1.08]],
    steps:[[0,.92],[0,.82],[0,.72]],entry:[[0,.36],[0,-.23]],
    meeting:[[-.43,2.76],[.43,2.76]],bench:[-1.55,2.2,.35],driver:true}),
}};
