/* Winston City 市長與 Avery：花園小劇場的動作（另一個 AI 做的測試頁，GitHub 分支 vip-actions 67ecc52 的 vip-actions/pair/actions.js），照原樣搬進遊戲。
   一般／特殊動作：bubbles 吹泡泡 14 秒、benchSnack 長椅點心 20 秒（用場景本來的長椅）、wish 噴泉許願 13 秒（用場景本來的噴泉）、flower 撿花送市長 14 秒、hop 跳格子 12 秒。
   接續動作：smileEach 互看笑 3 秒、nodEach 微笑點頭 3 秒、swayEach 左右晃 3.6 秒、clapShort 拍手 3 秒、takeHand 牽起手 4 秒。
   搬的原則：公式、數字、時間點和 actions.js 的 frame() 一樣。只改「接到遊戲的地方」：
   ① 測試頁兩人站在原點左右，遊戲裡用兩人實際站的位置算出一個「舞台」，測試頁的座標都換算到舞台上；人物的移動、轉身用 inner（wrapUp 裡那層）做，
     動作結束時把位移交回人物本身，不會跳回原位。剛開始 0.4 秒從實際站的位置滑到測試頁的起點（站點本來就照測試頁的起點排，通常看不出來）。
   ② 長椅點心：坐下、起身用遊戲原本的坐法（長椅高度才對），手、餅乾、飲料、咬、喝照測試頁 2.8～17.4 秒那段。
   ③ 噴泉許願：硬幣丟進場景本來的噴泉（路線檔給落點），測試頁自己畫的小噴泉不搬。
   ④ 手臂用午後花園 V6 的手臂解法（vip_common.js 的 poseHandV6），和測試頁一樣。 */
import * as THREE from 'three';
import { dialogue } from './vip_emotion.js';
import { makePlazaEasel } from './vip_paint_plaza.js?v=pp4';   // 12-18 畫市民廣場
import { makePlanetEasel } from './vip_paint_planets.js?v=pl1';   // 12-19 畫八大行星
import { createSkirt } from './vip_skirt.js?v=x1';   // 12-22 裙子自然垂放
import { faceAt, playFx, fxTables } from './vip_act_fx.js?v=g1';
import { hopMap, hopSeconds } from './vip_hop.js?v=g1';   // 12-23 道具出現、收走時人跳一下
import { makePicnic } from './vip_picnic.js?v=pn1';   // 12-19 草地野餐

const {sin,cos,PI}=Math, V=(...p)=>new THREE.Vector3(...p), ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const SNACK_EXTRA=10.5, SNACK_END=17.72+SNACK_EXTRA;
const BENCH_READ=11.52, BENCH_STRETCH=3.2, BENCH_EAT=(SNACK_END-2.2)/1.25; // 只增加聊天空檔，吃喝速度不變
const PICNIC_GAP=4.5, PICNIC_EXTRA=3*PICNIC_GAP; // 增加三段聊天時間，保留原本吃喝、小鳥及收尾速度
const JUP_END=43.4;   // 12-22 木星旅行：22 秒以後照家長同意的新分鏡重做（實際秒數）
const RAW_DUR={bubbleDuo:40,bubbles:hopSeconds('bubbles'),benchSnack:(BENCH_READ+BENCH_STRETCH+BENCH_EAT)*1.25,wish:13,flower:16,hop:38,smileEach:3,nodEach:3,swayEach:3.6,clapShort:3,takeHand:4,jupiter:JUP_END*1.5,paintPlaza:26,plazaWalk:50,
  singMayor:hopSeconds('singMayor'),singAvery:hopSeconds('singAvery'),paintPlanets:26,picnic:46.5+PICNIC_EXTRA,readBook:16};   // 原版長度。12-19 家長：草地音樂會還沒接進遊戲的五個（市長唱歌、Avery 唱歌、畫八大行星、草地野餐、一起看書）照原樣接進來（還沒放到任何地點）
/* 12-18 12:41 家長：另一個 AI 的動作太慢，「比照遊戲其他動作決定」→ 整段照比例加快（姿勢、先後順序都不變）。
   比照：遊戲裡站著做的動作 12～16 秒（草裙舞、揮棒 12 秒，發紅包 14～16 秒，郵筒 12 秒）；坐著、安靜的動作比較長（新春茶座 23 秒）；Avery 平常走路每秒約 .22。
   撿花 1.5 倍（14→9.3 秒；拿花走過去每秒 .12，比平常走路慢，像小心捧著花）、跳格子 16 秒、木星旅行 1.5 倍（21→14 秒）、畫市民廣場 1.25 倍（26→20.8 秒，家長要畫畫稍微慢一點）；
   噴泉許願 1.25 倍（閉眼許願要安靜，13→10.4 秒）、長凳點心 1.25 倍（原 16 秒，12-21 只延長聊天至 24.4 秒）；接續動作 3～4 秒不變。 */
export const PAIR_SPEED={flower:1.5,hop:1,jupiter:1.5,paintPlaza:1.25,wish:1.25,benchSnack:1.25,paintPlanets:1.25};   // 12-19 畫八大行星和畫市民廣場一樣 1.25 倍   // 12-18 12:51 家長：畫畫再稍微慢一點（1.5→1.25 倍）
export const PAIR_DUR=Object.fromEntries(Object.entries(RAW_DUR).map(([k,v])=>[k,+(v/(PAIR_SPEED[k]||1)).toFixed(1)]));   // 遊戲裡實際的秒數（排程用）
export const BENCH_SNACK_SEC=+(1.9+BENCH_READ+BENCH_STRETCH+BENCH_EAT).toFixed(1);   // 12-18：爬上椅子 1.8 秒（原本坐下 .9 秒）   // 長凳點心：坐好後幾秒起身（原版 15.52 秒）＋坐下 1 秒
export const READ_SEC=+(1.9+11.52).toFixed(1);   // 12-19 一起看書：坐好後幾秒起身（測試頁 2.2 秒坐好、13.72 秒開始起身）＋坐下
export const PAIR_ACTS=new Set(Object.keys(RAW_DUR));
const MODE={bubbleDuo:18,bubbles:0,benchSnack:1,wish:2,flower:3,hop:4,smileEach:5,nodEach:6,swayEach:7,clapShort:8,takeHand:9,jupiter:10,paintPlaza:11,plazaWalk:12,singMayor:14,singAvery:14,paintPlanets:15,picnic:16,readBook:17};
const STAGE=new Set(['bubbleDuo','bubbles','flower','hop','smileEach','nodEach','swayEach','clapShort','takeHand','jupiter','paintPlaza','plazaWalk','singMayor','singAvery','paintPlanets','picnic']);   // 要用舞台（兩人一起、會移動）的
/* 測試頁 t=0 時兩人的位置和轉向（舞台座標）：路線檔照這個排站位 */
export function pairStart(act){
  if(act==='bubbleDuo') return {m:[-.21,0,1.02],a:[.32,0,-.75]};
  if(act==='flower') return {m:[-.188,0,1.1],a:[.398,0,-.55]};
  if(act==='hop') return {m:[-.188,0,1.12],a:[.17-.034,-.45,0]};
  if(act==='takeHand') return {m:[-.164,0,.09],a:[.164,0,-.09]};
  if(act==='jupiter') return {m:[-.274,0,.25],a:[.26,0,-.25]};      // 草地音樂會 木星旅行
  if(act==='plazaWalk') return {m:[-.137,0,0],a:[.137,0,0]};          // 牽手繞廣場（並排、面向 +z，跟牽起手一樣）
  if(act==='paintPlaza') return {m:[-.35,.084,1.11],a:[.354,0,-.92]}; // 畫市民廣場（畫八大行星的站位）
  if(act==='paintPlanets') return {m:[-.35,.084,1.11],a:[.354,0,-.92]}; // 12-19 畫八大行星
  if(act==='picnic') return {m:[-.229,-.635,0],a:[.229,-.635,0]};    // 12-19 草地野餐（從墊子後面走過去）
  return {m:[-.188,0,.25],a:[.188,0,-.25]};
}

const sphere=new THREE.SphereGeometry(1,16,12), mats=new Map();
function group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; }
function oval(p,c,x,y,z,a,b=a,d=a,geo=sphere){ if(!mats.has(c)) mats.set(c,c.isMaterial?c:new THREE.MeshStandardMaterial({color:c}));
  const o=new THREE.Mesh(geo,mats.get(c)); o.scale.set(a,b,d); o.position.set(x,y,z); p.add(o); return o; }
function flowerM(p,x,y,z,s,c){ const g=group(p,x,y,z); for(let j=0;j<5;j++){ const a=j*1.257; oval(g,c,s*sin(a),s*cos(a),0,s*.78,s,s*.54).rotation.z=-a; } oval(g,0xffc34b,0,0,s*.4,s*.68); return g; }
function box(g,c,x,y,z,w,h,d){ return oval(g,c,x,y,z,1,1,1,new THREE.BoxGeometry(w,h,d)); }
function cyl(g,c,x,y,z,r,h){ return oval(g,c,x,y,z,1,1,1,new THREE.CylinderGeometry(r,r,h,28)); }
function ring(g,c,x,y,z,r,w){ return oval(g,c,x,y,z,1,1,1,new THREE.TorusGeometry(r,w,8,32)); }
// 舞台後側留出退步和蹲下的空間，前方只留要摘的那朵。
export function flowerBed(parent,planted=true){
  const bed=group(parent);
  for(const [x,z,h,c] of [[.18,-.26,.08,0xffdd77],[.29,-.34,.107,0xff98b3],[.4,-.255,.07,0xfff4da],[.52,-.305,.093,0xffd95a],[.61,-.21,.082,0xffaac6],[.65,-.107,.066,0xfff1d4]]){
    const f=group(bed,x,0,z);
    cyl(f,0x51884d,0,h/2,0,.003,h);
    oval(f,0x83bb55,.011,.032,0,.018,.006,.008).rotation.z=.6;
    flowerM(f,0,h,0,h*.19,c).rotation.x=-.65;
    if(planted) tuft(bed,x,z,.9+h*3);
  }
  if(planted){
    tuft(bed,.4595,.144,1.15);
    const pick=group(bed,.475,.043,.144);
    pick.rotation.z=-.36;
    addStem(pick);
  }
  bed.traverse(o=>{o.userData.noRay=true;});
  return bed;
}
/* 12-23 06:15 家長截圖「懸空」：花莖直直切在草地上、沒有根，看起來浮著 → 每朵花腳下一小叢草和一小塊陰影，真的長在地上（花床往下沉 .014，所以從 .016 開始） */
const SHADE=new THREE.MeshBasicMaterial({color:0x55803c,transparent:true,opacity:.55,depthWrite:false});
function tuft(bed,x,z,k){ const g=group(bed,x,.0155,z); g.scale.setScalar(k); oval(g,SHADE,0,0,0,.020,.0006,.015).userData.shade=1;
  for(let i=0;i<7;i++){ const a=i*.9+x*20, o=group(g,.006*Math.sin(a),0,.005*Math.cos(a)); o.rotation.set(Math.cos(a)*.55,0,-Math.sin(a)*.55); oval(o,i%2?0x6da548:0x5a9140,0,.011+.002*(i%3),0,.0030,.0130+.002*(i%3),.0022); } }
function addStem(stem){
  cyl(stem,0x468449,0,.008,0,.004,.104); flowerM(stem,0,.064,0,.023,0xff7798); oval(stem,0x79b649,.012,.02,0,.02,.008,.006).rotation.z=.5;
}
const keepAll=o=>o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; });

/* 兩個人共用的狀態 */
const P={mayor:null,avery:null};
let stage=null, stageAct=null, props=null, startPos=null;
export function resetPairStage(){ stageAct=null; if(props) props.st.visible=false; }   // 測試頁換動作、重播用（遊戲不會呼叫）

function buildProps(root){
  const st=group(root), bub=group(st), bloom=group(st), tiles=group(st);
  const wand=group(bub); const shaft=cyl(wand,0xff9354,0,.027,0,.005,.06); const hoop=ring(wand,0xf89b47,0,.078,0,.023,.004);
  const allBubbles=Array.from({length:13},(_,i)=>{ const g=group(bub); oval(g,new THREE.MeshPhongMaterial({color:[0xa6ffff,0xffbfee,0xbcbfff][i%3],transparent:true,opacity:.42,depthWrite:false}),0,0,0,.038); oval(g,0xffffff,-.014,.019,.027,.008,.004,.004); return g; });
  const stem=group(bloom); addStem(stem);
  const squares=Array.from({length:6},(_,i)=>{ const x=.17+(i%2?.034:-.034), z=-.45+i*.18; const cell=group(tiles,x,0,z); box(cell,[0xffae76,0xfde49a,0x8cd2cd][i%3],0,.004,0,.168,.007,.168);
    for(let j=0;j<=i;j++) oval(cell,0xfff7e2,(j%3-1)*.036,.009,(Math.floor(j/3)-.5)*.044,.011,.002,.011); return cell; });
  const doubleSquares=[1,3,5].map(i=>{
    const g=group(tiles,.254,0,-.45+i*.18);
    box(g,0x8cd2cd,0,.004,0,.168,.007,.168);
    oval(g,0xfff7e2,0,.009,0,.012,.002,.012); return g;
  });
  const easel=makePlazaEasel(st);
  /* 12-19 唱歌：麥克風和飄起來的音符（草地音樂會原樣；[0] 市長唱、[1] Avery 唱） */
  const songs=[0,1].map(j=>{ const g=group(st), mic=group(g); cyl(mic,0x283959,0,0,0,.012,.069); cyl(mic,j?0xe9624a:0x247e90,0,.023,0,.013,.018);
    oval(mic,0x545067,0,.05,0,.025); cyl(mic,0xffc24a,0,.049,0,.026,.004);
    const notes=Array.from({length:5},(_,i)=>{ const q=group(g), c=[0xffc24a,0xe9624a,0x247e90][i%3]; oval(q,c,0,0,0,.016,.011,.007).rotation.z=.36; box(q,c,.012,.025,0,.006,.054,.005); box(q,c,.021,.048,0,.022,.009,.005).rotation.z=-.4; return q; });
    return {g,mic,notes}; });
  const micStand=group(songs[0].g); cyl(micStand,0x545067,0,.004,0,.030,.008); cyl(micStand,0x6b6780,0,.085,0,.0055,.155); cyl(micStand,0x283959,0,.163,0,.0150,.012);
  const planetsEasel=makePlanetEasel(st), picnic=makePicnic(st);
  const jupiterFx=group(st);
  const jstars=Array.from({length:24},(_,i)=>{
    const o=new THREE.Mesh(new THREE.OctahedronGeometry(.022,0),new THREE.MeshBasicMaterial({color:[0xffda74,0xfff4ce,0xffa86e][i%3]}));
    jupiterFx.add(o); return o;
  });
  jupiterFx.visible=false;
  /* 12-18 泡泡被拍破時散開的小水珠（三顆被拍的泡泡各一組） */
  const bubbles=allBubbles.slice(0,9);
  const bursts=Array.from({length:3},()=>{ const g=group(bub); g.drops=Array.from({length:8},(_,j)=>oval(g,new THREE.MeshPhongMaterial({color:[0xa6ffff,0xffbfee,0xffffff][j%3],transparent:true,opacity:.75,depthWrite:false}),0,0,0,.006)); g.visible=false; return g; });
  keepAll(st); st.visible=false; st.userData.pairStage=1;   // 12-19 測試頁換人時認得出舞台（不刪）
  return {allBubbles,st,bub,bloom,tiles,wand,shaft,hoop,bubbles,bursts,stem,squares,doubleSquares,easel,songs,micStand,jupiterFx,jstars,planetsEasel,picnic,all:[bub,bloom,tiles,easel.art,songs[0].g,songs[1].g,planetsEasel.art,picnic.g]};
}

export function installPair(out,ctx){
  const {avery,body,head,legs,knees,ankles,rigs,dress,poseHand}=ctx;
  const me=avery?'avery':'mayor'; P[me]=out;
  const inner=out.obj.children[0];
  const hips=legs.map(l=>l.position.clone());
  /* 測試頁的 p：r（骨架）、obj（舞台上的位置和轉向，換算成 inner）、hips、s、holdHand */
  const proxy={r:{head,body,legs,knees,ankles,rigs,dress,poseHand},obj:{position:V(),rotation:{y:0}},hips,s:avery?.448:.56,inner,out,
    holdHand:(side,target,w)=>{ applyProxy(proxy); poseHand(rigs[side>0?0:1],body.worldToLocal(stage.localToWorld(target.clone())),w,true); }};
  out.pairProxy=proxy;
  let cur=null, el=0, startW=null, coin=null, cookie=null, cup=null, blend=0, book=null;

  function applyProxy(p){   // 舞台座標 → inner 的位移和轉向
    const o=p.out.obj; o.updateMatrixWorld(true);
    const want=stage.localToWorld(p.obj.position.clone());
    if(p.startW&&p.blend<1) want.copy(p.startW.world.clone().lerp(want,p.blend));   // 開始 0.4 秒從實際站的位置滑到起點
    p.inner.position.copy(o.worldToLocal(want));
    const oy=new THREE.Euler().setFromQuaternion(o.getWorldQuaternion(new THREE.Quaternion()),'YXZ').y;
    let yw=stage.rotation.y+p.obj.rotation.y-oy; if(p.startW&&(p.turn??1)<1){ /* 12-23 自檢：接續動作一開始整個人瞬間轉向 → 從原本面向花 .6 秒轉過去 */ yw=Math.atan2(Math.sin(yw),Math.cos(yw)); yw*=p.turn; } p.inner.rotation.y=yw;
    p.inner.updateMatrixWorld(true);
  }
  proxy.apply=()=>applyProxy(proxy);

  function commit(){   // 動作結束：把 inner 的位移交回人物本身，不跳回原位
    const o=out.obj; o.updateMatrixWorld(true);
    const w=inner.getWorldPosition(V()); if(o.parent) o.parent.worldToLocal(w);
    o.position.x=w.x; o.position.z=w.z; o.rotation.y+=inner.rotation.y;
    inner.position.set(0,0,0); inner.rotation.y=0;
  }
  function end(){
    const old=cur; out.pairCur=null;
    if(STAGE.has(old)) commit();
    if(old==='jupiter'){
      const J=P.mayor.jupiter;
      J.jup.scale.setScalar(1); J.jup.userData.ball.material.emissiveIntensity=.25;
      if(props)props.jupiterFx.visible=false;
    }
    if(coin) coin.visible=false; if(cookie) cookie.visible=false; if(cup) cup.visible=false; if(book) book.g.visible=false;
    const mate=avery?P.mayor:P.avery;
    if(stageAct===old&&props&&mate?.pairCur!==old){ props.st.visible=false; stageAct=null; }
  }

  /* 長椅點心（家長 12-18：改用另一個 AI 的新版，分支 vip-meadow-six 8503b06 的 vip-actions/meadow/actions.js「長凳點心」，含錯開節奏、上身輕擺）：
     一手拿飲料、一手拿餅乾，交替喝一口、咬一口三次，吃完互看、點頭微笑。每個人自己做（Avery 晚 0.19 秒），坐下、起身用遊戲原本的坐法。 */
  function snack(t,k){
    const j=avery?1:0, d=j?-1:1, u=t, F=(a,b)=>ease(a,b,u), L=(a,b,c,e)=>F(a,b)-F(c,e);
    const social=snackState(t,j), {sip,bite,chew,talk,listen,gaze,yummyAge,yummyNod,laugh,laughAge}=social;
    const chat=gaze;
    const nod=a=>.25*sin(PI*F(a,a+.68))+.125*sin(PI*F(a+.67,a+1.22));
    const root=out.obj.parent, yaw=out.obj.rotation.y, R=v=>v.applyAxisAngle(V(0,1,0),yaw);
    const toRoot=w=>root.worldToLocal(w), pw=i=>toRoot(rigs[i].palm.getWorldPosition(V()));
    if(!cookie){
      cookie=group(root); for(let n=0;n<3;n++){ const x=(n-1)*.016; oval(cookie,0xeaa44d,x,0,0,.013,n===1?.031:.025,.009); for(const q of [-1,1]) oval(cookie,0x753b2b,x,.012*q,.008,.004); }
      const dd=avery?1:-1;   // 測試頁 benchCups[0]（市長）是 d=-1 那個、[1]（Avery）是 d=1
      cup=group(root);
      const bar=(c,a,b,r)=>{ const v=b.clone().sub(a), o=cyl(cup,c,0,0,0,r,v.length()); o.position.copy(a).lerp(b,.5); o.quaternion.setFromUnitVectors(V(0,1,0),v.normalize()); };
      cyl(cup,dd>0?0xef8b82:0xf4ad4f,0,.057,0,.042,.112); cyl(cup,0xfff9e6,0,.114,0,.047,.011); cyl(cup,0xffedbd,0,.02,0,.0425,.006);
      bar(0x247e90,V(0,.117,0),V(.012*dd,.177,0),.005); bar(0x247e90,V(.012*dd,.177,0),V(.038*dd,.187,0),.005);
      keepAll(cookie); keepAll(cup);
    }
    head.rotation.set(0,0,0);
    const grip=L(2.25,3.24,16.33+SNACK_EXTRA,17.48+SNACK_EXTRA);
    const sway=L(2.1,3.48,16.7+SNACK_EXTRA,17.7+SNACK_EXTRA)*((j?.054:.042)*sin((j?2.17:1.83)*t+j*1.9)+.016*sin(3.26*t+j))*(1-.6*sip);   // 8503b06：上身輕擺
    body.rotation.z=sway; body.position.x=.26*sin(sway);
    head.rotation.y=d*(.45*chat+.10*laugh); head.rotation.z=-.32*sway;
    head.rotation.x+=.24*bite+.030*sin(9.5*u)*chew+.045*talk*sin(4.5*t+j)+.065*listen*sin(3.5*t+j)+.12*yummyNod-.095*laugh;
    body.rotation.x+=.035*chat; body.position.y+=.005*laugh*(1-cos(12*t+j));
    if(yummyAge>=0&&yummyAge<1.22)out.reaction('yummy',yummyAge);
    if(laughAge>=0&&laughAge<.96)out.reaction('laugh',laughAge);
    poseHand(rigs[j],V(d*(.152-.111*bite),.363+.166*bite,.142+.046*bite),L(2.25,3.24,15.5+SNACK_EXTRA,16.28+SNACK_EXTRA),true);
    head.updateMatrixWorld(true); rigs[j].palm.updateMatrixWorld(true);
    const lip=toRoot(head.localToWorld(V(.014*d,j?-.067:-.094,.243)));
    cookie.position.copy(pw(j)).add(R(V(-d*.011,.021,.009))).lerp(lip,.38*bite);
    cookie.rotation.set(0,yaw,-d*1.32,'YXZ');
    cookie.scale.setScalar((j?.84:1)*F(2.36,3.08)); cookie.visible=cookie.scale.x>.001;
    cookie.children.forEach((o,n)=>o.visible=t<snackBites[j][Math.floor(n/3)][0]+.75);
    head.rotation.x+=.132*sip+nod(16.36+SNACK_EXTRA);
    const reach=grip;
    if(reach>0){
      poseHand(rigs[1-j],V(-d*(.15-.061*sip),.323+.078*sip,.153+.031*sip),reach,true);
      cup.position.copy(pw(1-j)).add(R(V(d*.026,-.042,.018)));
    }
    cup.rotation.set(-.19*sip,PI+yaw,0,'YXZ');
    cup.scale.setScalar(Math.max(.001,(j?.69:.81)*grip)); cup.visible=grip>.001; cup.updateMatrixWorld(true);
    if(sip>0){
      head.updateMatrixWorld(true);
      const mouth=toRoot(head.localToWorld(V(0,j?-.067:-.094,.228)));
      const tipOffset=V(-d*.038,.187,0).multiplyScalar(cup.scale.x).applyQuaternion(cup.quaternion);
      const atLip=mouth.sub(tipOffset), hold=atLip.clone().add(R(V(-d*.027,.049,-.018)));
      poseHand(rigs[-d>0?0:1],body.worldToLocal(root.localToWorld(hold.clone())),sip,true);
      cup.position.lerp(atLip,sip);
    }
  }
  /* 12-19 一起看書（草地音樂會「一起看書」原樣）：坐在長椅上打開書、一起讀、翻一頁、闔上書相視而笑。每個人自己做，坐下、起身用遊戲原本的長椅坐法。 */
  function readBook(t){
    const j=avery?1:0, d=j?-1:1, E=(a,b)=>ease(a,b,t), W=(a,b,c,e)=>E(a,b)-E(c,e);
    const root=out.obj.parent, yaw=out.obj.rotation.y, R=v=>v.applyAxisAngle(V(0,1,0),yaw);
    const pw=i=>root.worldToLocal(rigs[i].palm.getWorldPosition(V()));
    if(!book){
      const g=group(root), page=group(g,0,.015,0), wood=0xad653b, gold=0xffc24a, cream=0xffedbd;
      for(const dd of [-1,1]){
        const leaf=group(g); leaf.rotation.z=.19*dd;
        box(leaf,j?0xe9624a:0x247e90,dd*.044,0,0,.089,.009,.114);
        if(dd===1){ oval(leaf,gold,.045,-.006,0,.024,.001,.024); ring(leaf,cream,.045,-.008,0,.031,.002).rotation.x=PI/2; for(let n=0;n<3;n++) oval(leaf,cream,.023+.019*n,-.007,.039,.003); }
        box(leaf,cream,dd*.044,.007,0,.081,.008,.105);
        oval(leaf,dd===1?gold:0x8bcda9,dd*.043,.012,.019,.019,.001,.019);
        for(let n=0;n<3;n++) box(leaf,wood,dd*.044,.012,-.01-n*.012,.051,.001,.003);
      }
      box(page,0xfff6db,.043,0,0,.081,.003,.105);
      for(const side of [-1,1]){ oval(page,side>0?gold:0x8bcda9,.043,side*.002,.019,.019,.001,.019); for(let n=0;n<3;n++) box(page,wood,.043,side*.002,-.01-n*.012,.051,.0008,.003); }
      keepAll(g); book={g,page};
    }
    const held=W(2.2,3.35,10.13,11.25), look=W(11.23,12.04,13.31,13.92), share=W(4.95,5.6,7.25,7.8), giggle=W(5.6,5.85,6.9,7.3);   // share：12-23 Avery 看到好笑的圖，把書轉給市長看，兩人一起笑
    head.rotation.set(.387*held*(1-.25*share)+d*.13*look-.12*giggle+.03*giggle*sin(t*13),d*.94*look+.12*held*(1-share)*sin(t*2.1)+(j?-.18:.62)*share,.05*d*look);
    const tw=j?-.46*share:0; for(const r of [0,1]) poseHand(rigs[r],V((r?-.152:.152)*cos(tw)+(j?-.030*share:0),.383+.015*share*j,.166-(r?-.152:.152)*sin(tw)*.8),held,true);
    if(t>=5.75&&t<6.97) out.reaction('laugh',t-5.75);
    const g=book.g; g.position.copy(pw(0)).lerp(pw(1),.5).add(R(V(0,.019,.012))); g.rotation.set(-.81,yaw+tw,0,'YXZ');
    g.scale.setScalar(Math.max(.001,held)); g.visible=held>.001;
    const flip=E(7.95+j*.3,9.15+j*.3);
    book.page.visible=flip>0&&flip<1; book.page.rotation.z=.19+(PI-.38)*flip;
    g.children.slice(1).forEach((o,i)=>o.rotation.z=(i?1:-1)*(.19+1.27*(1-held)));
  }
  /* 噴泉許願：每個人自己（照測試頁 case 2；硬幣丟到路線檔給的落點） */
  function wish(t,k,target){
    const E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d), i=avery?1:0;
    const r=W(.5,2,3.3,4.6), pray=W(4.8,6,9.4,11), q=ease(3,4.2,t);
    head.rotation.x=.23*(pray+r);
    for(const j of [0,1]) poseHand(rigs[j],V((j?-1:1)*(.116-.087*pray),.444+.13*q*r,.155),pray+(i===j?r:0),true);
    const root=out.obj.parent;
    if(!coin){ coin=cyl(root,0xffb900,0,0,0,.019,.006); keepAll(coin); }
    const from=root.worldToLocal(rigs[i].palm.getWorldPosition(V())), to=target?root.worldToLocal(target.clone()):from.clone();
    coin.position.copy(from).lerp(to,q); coin.position.y+=.2*sin(q*PI); coin.rotation.x=t*9; coin.scale.setScalar(Math.max(.001,W(.6,1,4.14,4.3))); coin.visible=coin.scale.x>.01;
  }

  const base=out.anim;
  out.anim=(dt,st)=>{
    const act=!st.walk&&PAIR_ACTS.has(st.act)?st.act:null;
    if(act!==cur){ if(cur) end(); proxy.skirt?.restore(); cur=act; out.pairCur=act; el=0; proxy.startW=null; }
    if(!act){ base(dt,st); return; }
    el+=dt*(PAIR_SPEED[act]||1);   // 12-18 照倍數加快
    const D=RAW_DUR[act], mode=MODE[act];
    if(act==='benchSnack'){
      const t=el/PAIR_SPEED.benchSnack;
      if(t<BENCH_READ){
        base(dt,{...st,face:t>3.5&&t<5.0?'laugh':t>5&&t<6||t>8.8?'smile':'normal'}); readBook(2.2+t); return;
      }
      if(book)book.g.visible=false;
      if(t<BENCH_READ+BENCH_STRETCH){
        const u=t-BENCH_READ-(avery?.25:0), stretch=ease(0,.9,u)-ease(1.9,2.8,u);
        base(dt,{...st,face:stretch>.4?'calm':'smile'});
        head.rotation.x=-.15*stretch;
        body.rotation.x=-.07*stretch;
        for(const i of [0,1])poseHand(rigs[i],V((i?-1:1)*.254,.615,.08),stretch,true);
        return;
      }
      const q=Math.min(SNACK_END,2.2+(t-BENCH_READ-BENCH_STRETCH)*PAIR_SPEED.benchSnack);
      base(dt,{...st,face:snackState(q,avery?1:0).face}); snack(q,1); return;
    }
    if(act==='readBook'){ const t=Math.min(13.72,2.2+el), k=ease(0,.55,t)-ease(D-.55,D,t); base(dt,{...st,face:t<11?'normal':k>.3?'smile':'normal'}); readBook(t); return; }   // 測試頁 2.2 秒坐好，13.72 秒開始起身
    if(act==='wish'){ const t=Math.min(D,el), k=ease(0,.55,t)-ease(D-.55,D,t); base(dt,{...st,face:t>6&&t<9?'calm':k>.3?'smile':'normal'}); wish(t,k,st.coin); return; }
    /* 舞台動作：時間跟市長走（兩人同步） */
    const M=P.mayor?.pairProxy, A=P.avery?.pairProxy, mate=avery?P.mayor:P.avery;
    const both=mate&&mate.pairCur===act;
    /* 12-19 09:08 家長：吹泡泡回復單人，把市長那段拿掉 → Avery 自己做（舞台只用 Avery 的位置算；泡泡全部自己飄走，不拍破；最後不轉頭看市長） */
    if(act==='bubbles'&&avery&&!both){
      const t=Math.min(D,el), k=ease(0,.55,t)-ease(D-.55,D,t);
      const hb=hopMap('bubbles',t); base(dt,{...st,face:hb.u!=null?'smile':faceAt(BUBBLE_FACES,hb.t)});
      if(!A) return;
      if(stageAct!==act||!stage){ const root=out.obj.parent; if(!props){ props=buildProps(root); stage=props.st; }
        for(const b of props.bursts)b.visible=false;
        const aw=out.obj.getWorldPosition(V()), ry=new THREE.Euler().setFromQuaternion(root.getWorldQuaternion(new THREE.Quaternion()),'YXZ').y;
        const yaw=new THREE.Euler().setFromQuaternion(out.obj.getWorldQuaternion(new THREE.Quaternion()),'YXZ').y-ry+.25;   // 測試頁 Avery 轉 -.25：舞台跟著她現在面向
        const o=root.worldToLocal(aw).sub(V(.188,0,0).applyAxisAngle(V(0,1,0),yaw)); stage.position.copy(o); stage.rotation.set(0,yaw,0); stage.updateMatrixWorld(true);
        A.startW={world:aw}; stageAct=act; props.all.forEach((g,i)=>g.visible=i===0); stage.visible=true; }
      A.blend=ease(0,.4,t); A.turn=ease(0,.6,t); pose(0,t,dt,null,A); applyProxy(A); playFx(out,BUBBLE_FX,hb.t); return; }
    let t=(avery&&both)?P.mayor.pairT:Math.min(D,el); if(!avery) out.pairT=t;
    const k=ease(0,.55,t)-ease(D-.55,D,t), j=avery?1:0;
    const pw=mode===12&&stageAct===act&&props?.walk?props.walk:null, wu=pw?walkU(t):0;
    base(dt,{...st,...(mode===15&&!avery?{planetGaze:ease(19.47,19.86,t)-ease(21.03,21.38,t)}:{}),face:mode===11?plazaFace(t,avery):mode===15?planetFace(t,avery):mode===4?hopFace(t,avery):mode===10?jupiterFace(t,avery):mode===3&&t>(avery?11.38:10.84)&&t<(avery?13.18:12.72)?'laugh':mode===18?duoFace(t,avery):mode===9?(t>3.14+j*.1?'smile':'normal'):mode===0&&!avery&&popFace(t)?'laugh':(mode===13||mode===14)?(hopMap('singAvery',t).u!=null?'smile':duetFace(hopMap('singAvery',t).t,j)):mode===16?picnicSocial(t,j).face:k>.3?'smile':'normal',...(pw&&t>PW.a+.05&&t<PW.b-.05?{walk:true,ph:wu*2*PI*pw.Rw*25/(avery?.45:.56)}:{})});
    if(!both||!M||!A) return;   // 等兩人都開始
    /* 舞台：兩人都開始的那一刻，用兩人實際的位置算一次 */
    if(stageAct!==act||!stage){ const root=P.mayor.obj.parent; if(!props){ props=buildProps(root); stage=props.st; }
      const mw=P.mayor.obj.getWorldPosition(V()), aw=P.avery.obj.getWorldPosition(V()), s0=pairStart(act);
      const d=aw.clone().sub(mw), e=V(s0.a[0]-s0.m[0],0,s0.a[1]-s0.m[1]);
      const yaw=Math.atan2(d.x,d.z)-Math.atan2(e.x,e.z);
      const mid=mw.clone().add(aw).multiplyScalar(.5), cm=V((s0.m[0]+s0.a[0])/2,0,(s0.m[1]+s0.a[1])/2).applyAxisAngle(V(0,1,0),yaw);
      const o=root.worldToLocal(mid.sub(cm)); stage.position.copy(o); stage.rotation.set(0,yaw,0); stage.updateMatrixWorld(true);
      for(const p of [M,A]) p.startW={world:p.out.obj.getWorldPosition(V())}; stageAct=act;
      for(const b of props.bursts)b.visible=false;
      if(act==='flower'&&!st.flowerPlot) props.previewBed??=flowerBed(props.bloom,false);
      if(props.previewBed)props.previewBed.visible=!st.flowerPlot;
      for(const b of props.allBubbles.slice(9))b.visible=false;
      if(act==='bubbleDuo'){
        for(const b of props.allBubbles)b.userData.flight=null;
      }
      /* 12-19 09:08 家長：會合後接續動作時兩人「平行移動了一下」（測試頁站位兩人距離 .376，遊戲裡站 .45，開始 0.4 秒會滑過去）→
         原地做的接續動作（互看笑、點頭、左右晃、拍手）不滑：照實際站的位置做，舞台座標只加一個固定的差 */
      const still=mode>=5&&mode<=8;
      for(const [j,p] of [M,A].entries()){ if(!still){ p.off=null; continue; } const q=stage.worldToLocal(p.startW.world.clone()); p.off=V(q.x-(j?.188:-.188),0,q.z); }
      props.all.forEach((g,i)=>g.visible=i===[0,3,4,11,13,14,15,16].indexOf(mode===18?0:mode)); if(mode===11) props.easel.reset(); if(mode===15) props.planetsEasel.reset(); if(mode===16) props.picnic.reset(); stage.visible=true;
      if(mode!==10)props.jupiterFx.visible=false;
      if(mode===10){ const J=P.mayor.jupiter; J.a0=J.angle(); J.t0=J.time(); }
      if(mode===12){   // 繞廣場：舞台原點放在廣場中心（路線檔給的 center），半徑用 rim
        const ry=new THREE.Euler().setFromQuaternion(root.getWorldQuaternion(new THREE.Quaternion()),'YXZ').y, yw=ob=>new THREE.Euler().setFromQuaternion(ob.getWorldQuaternion(new THREE.Quaternion()),'YXZ').y-ry;
        const c=st.center?root.worldToLocal(st.center.clone()):o.clone(), rim=st.rim?root.worldToLocal(st.rim.clone()):null;
        stage.position.set(c.x,o.y,c.z); stage.rotation.set(0,0,0); stage.updateMatrixWorld(true);
        const md=stage.worldToLocal(mw.clone().add(aw).multiplyScalar(.5));
        props.walk={th0:Math.atan2(md.z,md.x),R0:Math.hypot(md.x,md.z),Rw:rim?Math.hypot(rim.x-c.x,rim.z-c.z):Math.hypot(md.x,md.z),yaw:[yw(P.mayor.obj),yw(P.avery.obj)]}; } }
    for(const p of [M,A]){ p.blend=ease(0,.4,t); p.turn=ease(0,.6,t); }
    if(mode===3&&st.flowerPlot)st.flowerPlot.children.at(-1).scale.setScalar(0);
    pose(mode,t,dt,M,A);
    for(const p of [M,A]){ if(p.off&&mode>=5&&mode<=8) p.obj.position.add(p.off);
      /* 12-19：要挪過去的（例如牽起手要靠近一點）不要整個人平移，邊挪邊踏一步 */
      if(mode===9&&p.startW&&p.blend<1){ const d=stage.localToWorld(p.obj.position.clone()).distanceTo(p.startW.world); if(d>.02){ const s=Math.sin(PI*p.blend)*Math.min(1,d/.06);
        p.r.legs.forEach((l,i)=>{ l.rotation.x+=(i?-1:1)*.32*s; p.r.knees[i].rotation.x+=.25*s*(i?1:0); }); p.r.body.position.y+=.006*s; } }
      // pose() resets both actors. The caller receives its motion on return.
      if(mode!==13&&mode!==14&&mode!==3&&mode!==18&&p.out!==out)p.out.applyBodyMotion?.();
      applyProxy(p); }
  };
  out.pairActive=()=>cur;
}

/* 12-18 08:15 家長：「市民廣場蛮大的，做 Avery 和市長牽手，繞著市民廣場散步一圈」（市民廣場特殊動作）。
   0～1.6 秒牽起手、轉向前進方向；1.6～46.4 秒繞廣場中心走一圈（前後 1.5 秒加速、減速，Avery 走外圈）；最後互看微笑、放手。 */
const PW={a:1.6,b:46.4,r:1.5};
function walkU(t){ const T=PW.b-PW.a, r=PW.r, G=T-r, x=Math.max(0,Math.min(T,t-PW.a));
  const g=x<r?x*x/(2*r):x<T-r?x-r/2:G-(T-x)**2/(2*r); return g/G; }
const angTo=(a,b,k)=>{ const d=((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI; return a+d*k; };
/* 12-18 吹泡泡：市長拍破的三顆泡泡（第幾顆、幾秒拍破、拍破的位置（舞台座標）、市長面向） */
const BUBBLE_POPS=[{i:1,t:4.9,p:[-.03,.355,.22],yaw:.6},{i:3,t:6.9,p:[-.38,.375,.2],yaw:-.35},{i:5,t:8.9,p:[-.17,.33,.33],yaw:.1}];
export function popFace(t){ return BUBBLE_POPS.some(q=>t>q.t-.12&&t<q.t+.9); }

/* 吹泡泡後半段：手的位置、轉身、看哪裡 */
function bubbleLate(t,A,W,E,hand,look){
  const dip=W(31.75,32.35,32.75,33.2), sweep=W(33.1,33.9,36.6,37.8), blow=W(15,16,20.4,21.3);
  /* 先往左轉一點，再往右把泡泡揮出去，最後轉回來；轉身時兩腳輪流踏一下 */
  const turn=.85*E(33.0,33.95)-2.15*E(34.0,36.3)+1.05*E(37.2,38.5), mv=W(33.05,33.3,33.7,33.95)+W(34.05,34.4,35.9,36.3)+W(37.25,37.6,38.1,38.5);
  A.obj.rotation.y=.35+turn; const st=.30*sin(2*PI*1.55*(t-33.05))*mv; A.r.legs[0].rotation.x=st; A.r.legs[1].rotation.x=-st; A.r.body.position.y+=.006*Math.abs(sin(2*PI*1.55*(t-33.05)))*mv;
  A.r.body.rotation.z=-.06*sweep*sin(PI*E(34,36.3)); A.r.body.rotation.x=.06*W(26,26.6,26.95,27.15)-.05*W(27.0,27.12,27.5,28.1);
  A.r.head.rotation.set(.16*blow-.03*W(16.4,17,19.2,19.6),-.39*blow,0);
  const h=V(-.091,.46,.21).lerp(V(-.085,.500,.150),E(31.0,31.8)).lerp(V(-.262,.470,.085),E(33.1,33.9)); h.y+=.045*sweep*sin((t-34)*PI*1.75);
  /* 看：大泡泡 → 瓶子 → 一整排泡泡 */
  const big=props.allBubbles[12].position, up=V(0,0,0);
  look(A,big,W(20.2,20.8,27.05,27.7),.42);
  if(props.bottle) look(A,props.bottle.position,W(31.3,31.8,32.9,33.3)*.8,.42);
  const o=V(-.02,.42,.30).applyAxisAngle(V(0,1,0),A.obj.rotation.y).add(A.obj.position); look(A,o,W(34.4,35.2,38.6,39.4)*.85);
  A.r.head.rotation.x+=-.14*W(28.3,28.6,29.9,30.2)+.05*W(28.3,28.6,29.9,30.2)*sin(t*11);
  /* 左手：伸出去戳泡泡 → 嚇一跳縮回來 → 拿瓶子 */
  const poke=W(25.7,26.75,27.05,27.45), hold=W(30.9,31.6,33.2,33.9);
  if(poke>.001) hand(A,0,.075,.505+.02*E(26.75,27.0),.150+.050*E(26.3,27.0),poke);
  if(hold>.001) hand(A,0,.055,.385,.165,hold);
  return {h,dip,sweep}; }
function bubbleBottle(t,A,W,palm){
  if(!props.bottle){ const g=props.bottle=group(props.bub); cyl(g,0x7fd3e8,0,.010,0,.017,.042); cyl(g,0xffffff,0,.012,0,.0174,.016); cyl(g,0xf89b47,0,.034,0,.0135,.008); oval(g,0xff8fb8,0,.012,.0172,.005,.005,.002); keepAll(g); }
  const s=W(30.95,31.45,33.3,33.75); props.bottle.visible=s>.01; props.bottle.scale.setScalar(Math.max(.001,s)); props.bottle.position.copy(palm(A,0)).add(V(0,.012,0).applyAxisAngle(V(0,1,0),A.obj.rotation.y)); }
function bubbleFly(t,A,hp,forward,palm,lip){
  const E=(a,b)=>ease(a,b,t), all=props.allBubbles, big=all[12];
  all.forEach((o,i)=>{ if(i<12) o.visible=false; });
  /* 前面第六到九顆還在飄 */
  for(let i=5;i<9;i++){ const o=all[i], u=(t-8.1-(i-5)*.86)/3.1; if(u<=0||u>=1||!o.userData.a0) continue; const a=o.userData.a0.clone(), end=a.clone().add(V(-.1+.1*cos(i*1.7),.36+.06*sin(i),.12+.05*sin(i*2.3))); o.visible=true; o.position.copy(a).addScaledVector(o.userData.dir,.115*ease(0,.26,u)).lerp(end,ease(0,1,u)); o.position.y+=.045*sin(PI*u); o.scale.setScalar(Math.max(.001,(.8+.23*sin(i))*ease(0,.17,u)*(1-ease(.93,1,u)))); }
  /* 特別大的那顆：黏在圈圈上慢慢變大 → 離開、往上飄 → 飄回面前 → 被戳破 */
  const k=ease(...BIG.grow,t), R=BIG.r0+(BIG.r1-BIG.r0)*k, wob=.05*sin(t*7.5)*(.4+.6*k)*(t<BIG.off?1:Math.exp(-(t-BIG.off)*1.1)+.35);
  const yaw=A.obj.rotation.y, at=(x,y,z)=>V(x,y,z).applyAxisAngle(V(0,1,0),yaw).add(A.obj.position);
  big.visible=t>=BIG.grow[0]&&t<BIG.pop;
  if(big.visible){ const f=R/.038; big.scale.set(f*(1+wob),f*(1-wob),f*(1+.5*wob));
    if(t<BIG.off){ big.position.copy(hp).addScaledVector(forward,R*.93); big.userData.from=big.position.clone(); }
    else { const p0=big.userData.from||hp, top=at(.05,.50,.33), face=at(.035,.262,.176), u1=E(BIG.off,22.8), u2=E(22.4,26.6);
      big.position.copy(p0).lerp(top,u1).lerp(face,u2); big.position.x+=.014*sin(t*1.9)*u1*(1-u2); big.position.y+=.010*sin(t*2.6)*u1; } big.userData.at=big.position.clone(); }
  const b=props.bursts[0], e=(t-BIG.pop)/.42; b.visible=e>0&&e<1;
  if(b.visible){ b.position.copy(big.userData.at||hp); b.drops.forEach((d,j)=>{ const a=j*PI/4+.3, r=.05+.085*ease(0,1,e); d.position.set(r*cos(a),r*sin(a)*.9-.05*e*e,.03*sin(a*2)); d.scale.setScalar(.0095*(1-e)+.0005); }); }
  /* 揮出來的一整排 */
  for(let i=0;i<12;i++){ const o=all[i], born=34.12+i*.175, age=t-born; if(i>=5&&t<14) continue; if(age<0){ o.userData.w=null; continue; }
    if(!o.userData.w) o.userData.w={p:hp.clone(),d:hp.clone().sub(A.obj.position).setY(0).normalize()};
    const u=age/(3.4+.3*(i%3)), {p,d}=o.userData.w; if(u>=1) continue; o.visible=true;
    o.position.copy(p).addScaledVector(d,.20*(1-(1-Math.min(1,u*1.6))**2)); o.position.y+=.30*ease(0,1,u)+.012*sin(t*3+i); o.position.x+=.02*sin(t*1.7+i*2)*u;
    o.scale.setScalar(Math.max(.001,(.42+.34*((i*7)%5)/4)*ease(0,.10,u)*(1-ease(.90,1,u)))); }
}
/* ---------- 測試頁 frame() 的 case 0、3、4、5～9（舞台動作），兩個人一起擺 ---------- */
/* 合唱收尾的花瓣：從兩人上面慢慢飄下來，繞在外圍，不從臉前面過 */
let petal=null;
function singPetals(t){ if(!petal||petal.parent!==props.st){ petal=group(props.st); const cs=[0xff9dbb,0xffd9e6,0xffd66b]; petal.sets=cs.map(c=>{ const m=new THREE.InstancedMesh(sphere,new THREE.MeshStandardMaterial({color:c,roughness:.8,emissive:c,emissiveIntensity:.18}),16); m.frustumCulled=false; petal.add(m); return m; }); keepAll(petal); petal.traverse(o=>o.userData.noRay=true); }
  petal.visible=t>35&&t<41.4; if(!petal.visible) return; const m4=new THREE.Matrix4(), q=new THREE.Quaternion(), e=new THREE.Euler();
  petal.sets.forEach((m,c)=>{ for(let i=0;i<16;i++){ const n=i*3+c, a=n*2.4, R=.40+.30*((n*.618)%1), T0=35.0+((n*.381)%1)*2.2, u=(t-T0)/3.9, on=u>0&&u<1; const s=on?ease(0,.08,u)*(1-ease(.88,1,u)):0; e.set(t*1.7+n,t*1.1+n*2,.5*sin(t*2+n)); q.setFromEuler(e); m4.compose(V(R*sin(a)*1.05+.05*sin(t*1.4+n),1.02-1.0*Math.max(0,Math.min(1,u)),R*cos(a)*.8+.04*cos(t*1.2+n)),q,V(.0165*s+1e-5,.0035*s+1e-5,.0110*s+1e-5)); m.setMatrixAt(i,m4); } m.instanceMatrix.needsUpdate=true; }); }
function duetFace(t,j){
  if(t>35.3+j*.17&&t<37.0+j*.12||t>39.0&&t<41.0)return 'laugh';   // 12-23 唱完 → 一起敬禮 → 開心
  if(t<(j?1.4:12.7))return songFace(t,false);
  if(t>35)return 'smile';
  const phrase=(t-(j?.1:.29))%4.6;
  if(phrase>4.18)return 'smile';
  return sin((t-1.4)*PI*3.4+(j?.21:-.21))>-.12?'singOpen':'singSoft';
}
function songFace(t,lead){
  if(t>(lead?12.59:12.37)&&t<(lead?13.83:13.66))return 'laugh';
  if(!lead)return (t>.42&&t<1.12)||(t>5.15&&t<5.86)||(t>9.47&&t<10.18)?'smile':'normal';
  if(t<1.4)return t<.94?'smile':'singSoft';
  if(t>11.96)return 'normal';
  if((t>8.34&&t<9.05)||(t>11.06&&t<11.83))return 'laugh';
  if((t>4.21&&t<4.46)||(t>7.74&&t<8.01))return 'normal';
  const pulse=sin((t-1.4)*PI*3.4+.32*sin(3*t));
  return pulse>-.12?'singOpen':'singSoft';
}
function planetFace(t,avery){
  if(avery&&t>20.13&&t<22.26)return 'laugh';
  if(!avery&&t>19.66&&t<21.24)return 'proudSmile';
  if(t>21.33&&t<23.95||avery&&t>11.25&&t<12.25)return 'smile';
  return 'normal';
}
// 畫市民廣場：畫完才得意，Avery 先欣賞再拍手大笑；最後一起微笑。
function plazaFace(t,avery){
  if(!avery&&t>=19.66&&t<21.24)return 'proudSmile';
  if(avery&&t>=20.13&&t<21.92)return 'laugh';
  if(t>=21.33&&t<24.45||avery&&((t>4.2&&t<5.7)||(t>10.8&&t<12.1)||(t>16.5&&t<17.9)))return 'smile';
  return 'normal';
}
// 沿用既有聊天嘴形；兩人輪流說話，吃東西及喝水時不說話。
const picnicTalk=[
  [[16.17,17.45],[29.4,30.62],[42.25,43.55]],
  [[17.52,18.95],[30.7,32.0],[43.63,45.1]]
];
function picnicSocial(t,j){
  const c=t-j*.86-6.68, u=t-PICNIC_GAP-j*.55, drink=t-2*PICNIC_GAP-j*.55;
  const inSpan=(x,a,b)=>x>=a&&x<b, W=(a,b,c,d)=>ease(a,b,t)-ease(c,d,t);
  const window=(a,b)=>W(a,a+.25,b-.25,b);
  const cookie=[1,3.2,5.4].some(a=>inSpan(c,a,a+1.62));
  const sandwich=[[17,18.94],[19.1,20.88],[20.97,22.52]].some(([a,b])=>inSpan(u,a,b));
  const sip=inSpan(drink,27.13,30.48), busy=cookie||sandwich||sip;
  const own=picnicTalk[j].find(([a,b])=>inSpan(t,a,b));
  const other=picnicTalk[1-j].find(([a,b])=>inSpan(t,a,b));
  const gaze=W(15.52,16.17,19.05,19.7)+W(28.75,29.4,32.07,32.72)+W(41.6,42.25,46.45,47.1);
  const laughStart=(j?38.55:38.28)+PICNIC_EXTRA, laughEnd=(j?40.02:39.94)+PICNIC_EXTRA;
  const happyStart=(j?32.85:32.72)+PICNIC_EXTRA, happyEnd=33.55+PICNIC_EXTRA;
  const laugh=inSpan(t,laughStart,laughEnd)||inSpan(t,happyStart,happyEnd);
  const laughing=window(laughStart,laughEnd)+window(happyStart,happyEnd);
  const talk=own&&!busy?window(...own):0, listen=other&&!busy?window(...other):0;
  const yummyAge=t-(j?14.62:13.76);
  const yummyNod=W(j?14.62:13.76,j?14.8:13.94,j?15.02:14.16,j?15.23:14.37);
  let face='normal';
  if(laugh&&!busy)face='laugh';
  else if(own&&!busy)face=dialogue((j?3.22:.7)+(t-own[0])*.62,!!j,false).face;
  else if(busy)face=!sip&&sin(9.5*t+j)>.35?'sayA':'normal';   // 12-22 家長：嚼得太快 → 放慢
  else if(other||yummyNod>0||inSpan(t,4.6,6.18)||inSpan(t,33.55+PICNIC_EXTRA,34.1+PICNIC_EXTRA)||inSpan(t,40+PICNIC_EXTRA,43.8+PICNIC_EXTRA)||inSpan(t,44.4+PICNIC_EXTRA,45.7+PICNIC_EXTRA))face='smile';
  return {face,talk,listen,gaze,laughing,yummyAge,yummyNod,birdLook:W(laughStart,laughStart+.65,laughEnd-.65,laughEnd)};
}
// 長凳：仍然交替喝、咬三次，錯開手到嘴的時間，空檔沿用聊天嘴形。
// 第二、三輪整段後移，不拉長手到嘴的時間。
const snackSips=[[[3.35,4.65],[11.9,13.2],[20.3,21.6]],[[4.15,5.45],[12.75,14.05],[20.75,22.05]]];
const snackBites=[[[4.9,6.3],[13.4,14.8],[21.8,23.2]],[[5.8,7.2],[14.25,15.65],[22.5,23.9]]];
const snackTalk=[[[8.02,9.42],[16.48,17.83],[24.70,25.70]],[[9.50,10.96],[17.92,19.35]]];
function snackState(t,j){
 const W=(a,b,c,d)=>ease(a,b,t)-ease(c,d,t);
 const pulse=(a,b)=>W(a,a+.44,b-.43,b);
 const sip=snackSips[j].reduce((v,s)=>v+pulse(...s),0),bite=snackBites[j].reduce((v,s)=>v+pulse(...s),0);
 const chew=snackBites[j].reduce((v,[a,b])=>v+W(a+.8,a+.92,b,b+.1),0);
 const busy=sip>0||bite>0||chew>0;
 const speech=snackTalk[j].find(([a,b])=>t>=a&&t<b), hear=snackTalk[1-j].find(([a,b])=>t>=a&&t<b);
 const look=s=>s?W(s[0],s[0]+.25,s[1]-.25,s[1]):0;
 // 共用的互看時段，不受說話人切換影響；轉頭約 0.56 秒。
 const gaze=W(7.32,8.02,11.05,11.75)+W(15.78,16.48,19.45,20.15)+W(24.02,24.72,27.52,SNACK_END);
 const talk=busy?0:look(speech), listen=busy?0:look(hear);
 const yummyStart=(t>12?8.55:0)+(j?7.24:6.34), yummyAge=(t-yummyStart)/1.25;
 const yummyNod=W(yummyStart,yummyStart+.17,yummyStart+.35,yummyStart+.66);
 const laughStart=(j?15.8:15.61)+SNACK_EXTRA, laughEnd=(j?17.1:16.92)+SNACK_EXTRA;
 const laugh=W(laughStart,laughStart+.17,laughEnd-.18,laughEnd);
 let face='normal';
 if(laugh>0)face='laugh';
 else if(speech&&!busy)face=dialogue((j?3.22:.7)+(t-speech[0])*.62,!!j,false).face;
 else if(chew>0)face=sin(9.5*t+j)>.35?'sayA':'normal';
 else if(!busy&&(yummyNod>0||hear||t<3.2||t>15.5+SNACK_EXTRA))face='smile';
 return {sip,bite,chew,talk,listen,gaze,yummyAge,yummyNod,laugh,laughAge:(t-laughStart)/1.25,face};
}
function jupiterFace(t,avery){
  if(avery&&t>=22.1&&t<23.8)return 'singOpen';
  if(!avery&&t>=18.96&&t<21.1)return 'singOpen';
  if(t>=33) return faceAt(avery?JUP_FACE_A:JUP_FACE_M,t/1.5);
  if(t>=(avery?30.4:30.05)&&t<33)return 'laugh';
  if(avery&&t>=24&&t<29.5)return 'singOpen';
  return t>1.1?'normal':'smile';
}
/* 12-22 木星旅行 22 秒以後（實際秒數） */
const JUP_FACE_M=[[0,'laugh'],[22.4,'smile'],[23.9,'laugh'],[25.2,'smile'],[26.05,'laugh'],[27.3,'smile'],[36.6,'normal'],[37.6,'smile'],[39.75,'laugh'],[41.6,'smile']];
const JUP_FACE_A=[[0,'laugh'],[22.5,'smile'],[25.0,'laugh'],[26.4,'smile'],[28.6,'singOpen'],[30.2,'smile'],[37.05,'singOpen'],[38.4,'smile'],[39.75,'laugh'],[41.6,'smile']];
const JUP_WALK=[[27.2,34.7,PI],[28.5,36.0,0]];   // [市長, Avery]：開始走、走完、起點角度
const jupRamp=(s,a,b)=>{ const r=.6,T=b-a,u=Math.max(0,Math.min(T,s-a)),v=1/(T-r); return u<r?v*u*u/(2*r):u<T-r?v*(u-r/2):1-v*(T-u)**2/(2*r); };
const JUP_R=.27;
function hopFace(t,avery){
  if((avery&&t>=12.52&&t<13.33)||(!avery&&t>=33.02&&t<34.5))return 'proudSmile';
  if(t>(avery?34.55:34.3)&&t<(avery?36.2:35.98))return 'laugh';
  if((avery&&t>33.35&&t<34.3)||(!avery&&t>12.85&&t<13.4))return 'singOpen';
  return t>.15&&t<37.75?'normal':'smile';
}
const DUO_LATE=[[[18.2,'laugh'],[19.8,'normal'],[23.0,'smile'],[25.0,'singOpen'],[26.2,'smile'],[27.05,'normal'],[27.75,'laugh'],[29.4,'smile'],[30.6,'singOpen'],[32.6,'smile'],[36.6,'laugh'],[38.8,'smile']],
  [[18.0,'laugh'],[19.6,'normal'],[20.1,'blow'],[23.25,'smile'],[27.05,'normal'],[27.75,'laugh'],[28.9,'smile'],[31.2,'singOpen'],[33.0,'smile'],[36.6,'laugh'],[38.8,'smile']]];
function duoFace(t,a){
  if(t>=(a?18:18.2)) return faceAt(DUO_LATE[a?1:0],t);
  if(a&&((t>1.92&&t<5)||(t>10.62&&t<13)))return 'blow';
  if(a&&t>7.96&&t<9.51)return 'laugh';
  if(!a&&t>16.42&&t<17.98)return 'proudSmile';
  return (a&&t<1.12)||(!a&&t>7.81&&t<8.66)?'smile':'normal';
}
const catches=[
  {i:4,time:7.52,at:[-.703,.31,.39]},
  {i:8,time:15.32,at:[-.014,.61,.231]}
];
function chase(t,M,A,look,palm,world,hand,jump){
  const e=(a,b)=>ease(a,b,t),w=(a,b,c,d)=>e(a,b)-e(c,d);
  const one=e(5,7.08),two=e(13,14.82);
  const yaw=1.02-1.89*e(4.58,5.25)+1.95*e(7.7,8.6)+.79*e(12.65,13.23)-.58*e(14.43,14.96)-.37*e(15.85,16.48);
  M.obj.position.set(-.21-.324*one+.376*two,0,.38*one-.19*two);
  M.obj.rotation.y=yaw;
  const run=w(5,5.4,6.68,7.08)+w(13,13.36,14.45,14.82);
  if(run)M.out.jogPose(2*PI*(2*one+2*two),run,.42);
  if(t>14.65&&t<16.08){jump(M,14.665);const u=e(14.985,15.655);M.obj.position.y+=.235*4*u*(1-u);}
  const proud=w(16.1,16.54,17.89,18.24);
  M.r.head.rotation.set(-.172*run-.087*proud-.23*w(12.35,14.82,15.48,16.12)+.10*w(6.75,7.36,7.6,8.06),.22*w(4.3,4.8,5.1,5.67)-.16*w(12.1,12.7,13.1,13.68),0);
  M.r.head.rotation.z=0;
  const aimA=w(0,.57,2.3,3.1)+w(7.91,8.62,10.85,11.48)+w(15.94,16.65,19.45,20);
  look(M,world(A.r.head),aimA*(1-proud));
  look(A,world(M.r.head),w(5.42,6.15,9.3,9.78)+w(13.55,14.28,19.43,20));
  for(const q of catches){
    const reach=q.i===8?w(15.02,15.32,15.32,15.62):w(q.time-.49,q.time-.08,q.time+.13,q.time+.55);
    if(reach){
      const gap=.018+.095*(1-w(15.235,15.32,15.34,15.47));
      for(const sign of [-1,1]){
        if(q.i===4&&sign===1)continue;
        const target=V(...q.at).addScaledVector(V(cos(yaw),0,-sin(yaw)),q.i===4?0:gap*sign);
        M.holdHand(sign,target,reach);
      }
    }
  }
  M.out.applyBodyMotion();
  if(proud)M.out.reaction('star',t-16.45);
  else if(t>18.2&&t<19.42)M.out.reaction('laugh',t-18.2);
  if(t>7.96&&t<9.51||t>18.2&&t<19.42)A.out.reaction('laugh',t-(t>18?18.2:7.96));
  if(t>19) duoLate(t,M,A,look,palm,world,hand);
}
/* 12-22 一起吹泡泡加長到 40 秒（家長：中間空的縮短，最後「很多可愛泡泡」拉長）：
   19～23 Avery 再吹出一串小泡泡 → 23～27 一顆泡泡輕輕停在市長手心，兩人一起看 → 27 自己破掉，小嚇一跳、笑 →
   29～35 Avery 拿著泡泡棒慢慢轉身，揮出一大片泡泡，市長張開雙手 → 泡泡圍著兩個人往上飄，一起抬頭看。 */
const DL={n:46,burst:27.0,swing:[29.3,34.0]};
function duoLate(t,M,A,look,palm,world,hand){
  const e=(a,b)=>ease(a,b,t), w=(a,b,c,d)=>e(a,b)-e(c,d);
  /* Avery 轉身：吹的時候朝兩人前面，揮的時候先往市長那邊、再慢慢轉到另一邊；轉的時候兩腳輪流踏 */
  A.obj.rotation.y+=.42*e(19.2,20.0)-.75*e(28.5,29.3)+1.85*e(29.5,33.8)-1.35*e(34.6,35.9);
  const st=w(19.2,19.4,19.8,20)*.6+w(28.5,28.7,29.1,29.3)+w(29.6,30,33.3,33.7)*.75+w(34.6,34.9,35.5,35.9);
  A.r.legs.forEach((l,i)=>{ const f=Math.max(0,sin(t*8+(i?PI:0)))*st; l.rotation.x-=.34*f; A.r.knees[i].rotation.x+=.66*f; A.r.ankles[i].rotation.x-=.32*f; });
  M.obj.rotation.y-=.50*e(18.9,19.9); { const mt=w(18.9,19.1,19.7,19.9); M.r.legs.forEach((l,i)=>{ const f=Math.max(0,sin(t*8+(i?PI:0)))*mt; l.rotation.x-=.34*f; M.r.knees[i].rotation.x+=.66*f; M.r.ankles[i].rotation.x-=.32*f; }); }
  /* 市長：伸手托泡泡、破掉時手一縮 → 雙手張開，跟著泡泡慢慢左右擺 */
  const cup=w(23.3,24.2,27.02,27.3), open_=w(30.2,31.2,36.3,37.4), sway=sin((t-30.2)*1.5)*open_;
  if(cup>.001) hand(M,0,.115,.395,.190,cup);
  if(open_>.001) for(const i of [0,1]) hand(M,i,(i?-1:1)*(.262+.012*sin(t*1.5)),.470+.022*sin(t*1.5+(i?1.4:0)),.085,open_);
  M.r.body.rotation.z+=.035*sway;
  const jolt=w(27.0,27.12,27.4,27.9); for(const p of [M,A]) p.r.body.rotation.x-=.05*jolt;
  M.apply(); A.apply(); DL.cup=palm(M,0).add(V(0,.050,.012));
  /* 看哪裡 */
  const b=DL.focus||DL.cup, up1=V(-.02,.66,.55), up2_=V(.30,.62,.50);
  look(M,V(.05,.36,.42),w(20,20.7,22.7,23.3)*.8,.25); look(M,b,w(23.0,23.7,27.3,27.8),.30); look(A,b,w(23.4,24.1,27.3,27.8),.25);
  look(M,world(A.r.head),w(27.7,28.2,29.0,29.6)+w(37.0,37.6,38.9,39.6)); look(A,world(M.r.head),w(27.7,28.2,28.7,29.2)+w(37.0,37.6,38.9,39.6));
  look(M,V(.05+.35*sin((t-30)*.55),.60,.45),w(29.6,30.4,36.6,37.2)*.9); look(A,up2_,w(34.8,35.7,36.6,37.2)*.8);
  if(t>=27&&t<28.2) for(const p of [M,A]) p.out.playReaction('startle',t-27,p===M?[0]:[1]);
  if(t>=28.0&&t<29.22) for(const p of [M,A]) p.out.reaction('laugh',t-28.0);
  if(t>=36.5&&t<39.5) for(const p of [M,A]) p.out.reaction('rainbow',t-36.5);   // 12-23 家長同意：小花換成彩虹
}
function duoMany(t,hp,forward){
  if(!DL.g||DL.g.parent!==props.bub){ const g=DL.g=group(props.bub), geo=new THREE.SphereGeometry(1,20,14);
    DL.sets=[0xa6ffff,0xffbfee,0xbcbfff,0xfff0a8].map(c=>{ const m=new THREE.InstancedMesh(geo,new THREE.MeshPhongMaterial({color:c,transparent:true,opacity:.44,depthWrite:false,shininess:70}),DL.n); m.frustumCulled=false; g.add(m); return m; });
    DL.hi=new THREE.InstancedMesh(sphere,new THREE.MeshBasicMaterial({color:0xffffff}),DL.n); DL.hi.frustumCulled=false; g.add(DL.hi); keepAll(g); g.traverse(o=>o.userData.noRay=true); DL.at=[]; }
  DL.g.visible=t>19; if(!DL.g.visible){ DL.at.length=0; return; }
  const m4=new THREE.Matrix4(), q=new THREE.Quaternion(), zero=new THREE.Matrix4().makeScale(0,0,0), cnt=[0,0,0,0]; let hi=0;
  for(let i=0;i<DL.n;i++){
    const first=i<12, k=i-12, born=first?20.35+i*.235:DL.swing[0]+.15+k*(DL.swing[1]-DL.swing[0])/(DL.n-12), age=t-born;
    if(age<0){ DL.at[i]=null; continue; }
    const f=DL.at[i]??={p:hp.clone(),d:forward.clone()}, land=i===5;
    const life=first?4.0+.25*(i%3):4.6+.35*(k%4), u=age/life, h1=(i*.618)%1, h2=(i*.381+.2)%1, h3=(i*.754+.5)%1;
    let r=(first?.015+.013*h1:.014+.024*h2*h2+.006*h1), P;
    if(land){ if(t>=DL.burst) continue; r=.036; const v=ease(born,25.0,t); P=f.p.clone().addScaledVector(f.d,.10*(1-(1-Math.min(1,age/.9))**2)).lerp(DL.cup,v).add(V(0,.13*sin(PI*v)+.004*sin(t*3)*v,.10*sin(PI*v))); DL.focus=P.clone(); DL.pop=P.clone(); }
    else { if(u>=1) continue;
/* 不從臉前面飄過去：一部分留在兩人中間，其他先往上升、到頭頂以後才散開 */
      const mid=first?k%2===0:k%5<2, end=mid?V(-.02+.17*h1,.30+.42*h3,.12+.34*h2):V(-.52+1.10*h1,.74+.20*h3,.02+.34*h2);
      const v=1-(1-u)**2, x=mid?v:v*v*v, c0=V(.10,0,.20); P=f.p.clone().addScaledVector(f.d,.07*(1-(1-Math.min(1,age/.8))**2)*(1-v));
      const go=1-(1-Math.min(1,u*2.2))**2; P.x+=(c0.x-P.x)*go*(1-x)+(end.x-P.x)*x; P.z+=(c0.z-P.z)*go*(1-x)+(end.z-P.z)*x; P.y+=(end.y-P.y)*(mid?v:1-(1-u)**1.7); P.x+=.018*sin(t*1.35+i*2)*u; P.y+=.016*sin(t*1.9+i)*u; }
    const s=r*ease(0,.45,age)*(land?1:1-ease(.93,1,u))*(land||u<.93?1:1.15), wob=.05*sin(t*5+i*1.7)*(1+Math.exp(-age)); if(s<.0008) continue;
    const c=i%4; m4.compose(P,q,V(s*(1+wob),s*(1-wob),s)); DL.sets[c].setMatrixAt(cnt[c]++,m4);
    m4.compose(P.clone().add(V(-.36*s,.50*s,.70*s)),q,V(s*.20,s*.11,s*.11)); DL.hi.setMatrixAt(hi++,m4);
  }
  DL.sets.forEach((m,c)=>{ m.count=cnt[c]; m.instanceMatrix.needsUpdate=true; }); DL.hi.count=hi; DL.hi.instanceMatrix.needsUpdate=true;
  const b=props.bursts[0], v=(t-DL.burst)/.40; if(v>0&&v<1&&DL.pop){ b.visible=true; b.position.copy(DL.pop); b.drops.forEach((d,j)=>{ const a=j*PI/4+.28,R=.03+.07*ease(0,1,v); d.position.set(R*cos(a),R*sin(a)-.05*v*v,.03*sin(a*2)); d.scale.setScalar(.0085*(1-v)); }); }
}
function fly(t,origin,forward,M,palm){
  const hands=[palm(M,0),palm(M,1)];
  props.allBubbles.forEach((b,i)=>{
    const age=t-(i<4?2+i*.115:i===4?4.28:i>=9?4.39+(i-9)*.115:10.7+(i-5)*.66);
    if(age<0){b.visible=false;b.userData.flight=null;return;}
    const q=catches.find(x=>x.i===i);
    const f=b.userData.flight??={from:origin.clone(),dir:forward.clone(),pop:null};
    const end=q?V(...q.at):V(-.52+.32*cos(4*i),.69+.15*sin(2*i),.31+.18*cos(i));
    const u=Math.min(1,age/(q?q.time-t+age:3.75));
    b.position.copy(f.from).addScaledVector(f.dir,.105*ease(0,.4,age)).lerp(end,ease(0,1,u));
    b.position.y+=(i===8 ? .018 : .082)*sin(PI*u);
    const arc=sin(PI*ease(0,1,u));
    b.position.z+=(q ? .31 : .29)*arc;
    if(!q)b.position.y+=.18*arc;
    b.scale.setScalar(.97*ease(0,.24,age)*(1-ease(q?3.4:3.12,3.75,age)));
    if(i<5||i>=9){
      const v=q ? u*(1.55-.55*u) : 1-(1-u)**2, drift=sin(PI*v);
      if(!q)end.set(-1.05+.25*cos(i*4),.82+.13*sin(i*2),.52+.28*cos(i*2));
      b.position.copy(f.from).lerp(end,v);
      b.position.z+=(q ? .43 : .32)*drift;
      b.position.y+=(q ? .17*(1-v) : .085)*drift;
      b.scale.multiplyScalar(q ? 1.14 : .72+.47*(i%3)/2);
    }
    b.visible=!f.pop&&age<3.75;
    if(!q)return;
    const burst=props.bursts[i===4?0:1];
    if(b.visible&&t>=q.time-1e-6&&hands[i===4?"some":"every"](h=>h.distanceTo(b.position)<.056)){
      f.pop={t,at:b.position.clone()};b.visible=false;
    }
    const v=f.pop?(t-f.pop.t)/.36:2;
    burst.visible=v<1;
    if(burst.visible){
      burst.position.copy(f.pop.at);
      burst.drops.forEach((d,j)=>{const a=j*PI/4+.28,r=.022+.079*ease(0,1,v);
        d.position.set(r*cos(a),r*sin(a)+.036*v-.065*v*v,.025*sin(a*2));d.scale.setScalar(.008*(1-v));});
    }
  });
}

/* 12-22 木星旅行後半（家長同意的分鏡）：22～27 木星慢慢降下來，市長、Avery 輪流伸手輕輕碰，木星輕輕彈開；
   27～36 木星帶著兩人慢慢繞一圈，後面拖著星光；36～43 木星變小、停在 Avery 掌心，她交給市長，最後回到平常的軌道。 */
function jupLate(t,M,A,{J,jup,par,look,hand,palm,world}){
  const S=PAIR_SPEED.jupiter, s=t/S, e=(a,b)=>ease(a,b,s), w=(a,b,c,d)=>e(a,b)-e(c,d), tau=2*PI;
  M.r.body.position.y=0;
  /* 走路：腳步和走的距離對得上（不滑步） */
  const near=e(36.1,37.0), at=[];
  for(const [j,p] of [M,A].entries()){
    const [a,b,th0]=JUP_WALK[j], go=jupRamp(s,a,b), th=th0+tau*go, x0=j?.26:-.274, out_=e(a-.1,a+1)-e(b-1,b+.1);
    const R=JUP_R, px=R*cos(th)+(x0-(j?R:-R))*(1-out_), pz=R*sin(th);
    p.obj.position.set(px-(j?.075:0)*near,0,pz);
    const y0=(j?-1:1)*(.25+.45*w(22.2,22.9,a-.3,a+.2)), y1=j?-tau*go:(-tau*go+PI);   // 市長先轉身再走
    let yaw; if(j) yaw=y0*(1-e(a-.2,a+.5))+y1*e(a-.2,a+.5); else yaw=y0*(1-e(a-.45,a+.65))+y1*e(a-.45,a+.65);
    const home=j?-tau-.55:-PI*2+.55; if(s>b-1.0) yaw+=(home-yaw)*(j?e(b-.7,b+.4):e(b-.9,b+.7));
    p.obj.rotation.y=yaw;
    const len=.203*p.s, step=2*len*sin(.40), dist=R*tau*go+(j?.075*near:0), ph=PI*dist/step;
    const turn=j?w(b-.3,b,b+.3,b+.6)*.5:w(a-.5,a-.2,a+.3,a+.6)*.7+w(b-.4,b,b+.4,b+.8)*.7, wk=Math.max(w(a,a+.4,b-.45,b-.02),j?w(36.1,36.3,36.8,37.0):0);
    p.r.legs.forEach((l,i)=>{ const q=ph+(i?PI:0), lift=Math.max(0,cos(q)), tq=s*9+(i?PI:0), tl=Math.max(0,sin(tq))*turn*(1-wk);
      l.rotation.x=-.40*sin(q)*wk-.30*lift*wk-.38*tl; p.r.knees[i].rotation.x=.62*lift*wk+.76*tl; p.r.ankles[i].rotation.x=-.12*lift*wk-.38*tl;
      p.r.rigs[i].arm.rotation.x+=.34*sin(q)*wk; });
    p.r.body.position.y+=.010*Math.abs(cos(ph))*wk-.010*wk; at.push({wk,th});
  }
  /* 手：市長原本托著的手放下 → 輪流碰 → 最後手心傳手心 */
  hand(M,0,.198,.405,.173,1-e(22,23.0));
  const give=e(38.2,39.0), upA=w(36.2,37.0,40.2,41.0), upM=w(38.1,38.9,41.0,41.9);
  if(upA>.001) hand(A,1,-.150-.045*give,.395+.03*give,.170-.01*give,upA);
  if(upM>.001) hand(M,0,.175,.385,.165,upM);
  M.apply(); A.apply(); par.updateWorldMatrix(true,false);
  const orbit=u=>{ const r=u*S; return stage.worldToLocal(par.localToWorld(V(...J.at(J.a0+2.1*r/S,J.t0+r/S)))); };
  const inA=palm(A,1).add(V(-.004,.052,.012)), inM=palm(M,0).add(V(.010,.060,.014));
  const TM=V(-.055,.262,.165), TA=V(.082,.226,.135), S0=V(-.274,0,0).add(V(.198,.405,.173).multiplyScalar(.56)).add(V(.10,.22,.10));
  const from=jupLate.p33??=S0, mid=V(0,.40,.235);
  const hopTo=(a,b,u,h)=>a.clone().lerp(b,u).add(V(0,4*h*u*(1-u),0));
  const ring=q=>{ const th=tau*jupRamp(q,...JUP_WALK[1].slice(0,2))+1.12+.45*(1-ease(28.2,30,q)); return V(.275*cos(th),.325+.018*sin(q*2.2)-.085*ease(34.0,35.1,q),.275*sin(th)); };
  const pos=q=>{
    if(q<23.9) return from.clone().lerp(TM,ease(22,23.8,q));
    if(q<25.0) return hopTo(TM,TA,(q-23.9)/1.1,.115);
    if(q<26.1) return hopTo(TA,TM,(q-25.0)/1.1,.115);
    if(q<27.5) return TM.clone().lerp(ring(q),ease(26.1,27.5,q)).add(V(0,.09*sin(PI*Math.min(1,(q-26.1)/1.4)),0));
    if(q<35.7) return ring(q);
    if(q<37.1) return ring(q).lerp(inA,ease(35.7,37.1,q)).add(V(0,-.02*sin(PI*ease(35.7,37.1,q)),0));
    if(q<39.1) return inA.clone();
    if(q<39.75) return hopTo(inA,inM,ease(39.1,39.75,q),.05);
    if(q<41.0) return inM.clone();
    return inM.clone().lerp(orbit(q),ease(41.0,42.9,q)).add(V(0,.05*sin(PI*ease(41.0,42.9,q)),0));
  };
  const toPar=v=>par.worldToLocal(stage.localToWorld(v.clone()));
  const pt=pos(s), circle=w(27.2,28.2,35.2,36.4), size=2.85-1.05*e(22,23.5)-.25*e(26.8,28.2)-.55*e(35.2,36.8);
  const squash=[23.9,25.0,26.1].reduce((v,a)=>v+(s>=a-.10&&s<a+.22?sin(PI*(s-a+.10)/.32):0),0);
  jup.position.copy(toPar(pt)); jup.scale.setScalar(size*(1-.09*squash));
  const glow=1-e(35.6,37);
  jup.userData.ball.material.emissiveIntensity=.25+.95*glow+.35*squash+.24*(.5+.5*sin(t*2.1));
  /* 碰木星：手掌貼到球的邊緣，碰到就跟著輕輕推一下 */
  const RAD=.031*size;
  const touch=(p,sign,a,target)=>{ const g=w0(a-.75,a-.12,a+.12,a+.62); if(g<=.001) return; const sh=world(p.r.rigs[sign>0?0:1].arm), d=target.clone().sub(sh).normalize(), push=.022*Math.max(0,sin(PI*Math.min(1,Math.max(0,(s-a)/.4)))); p.holdHand(sign,target.clone().addScaledVector(d,-RAD-.012+push),g); };
  const w0=(a,b,c,d)=>ease(a,b,s)-ease(c,d,s);
  touch(M,1,23.9,TM); touch(A,-1,25.0,TA); touch(M,1,26.1,TM);
  /* 星光：繞圈時跟在木星後面拖成一長條，其他時候圍著木星 */
  const show=1-e(41,42.6);
  props.jupiterFx.visible=show>.001;
  props.jstars.forEach((o,i)=>{ const phase=((t-17.65)*.32+i/24+2)%1, a=i*PI*(3-Math.sqrt(5))+t*.24, r=.022*size+.014+.045*phase;
    const cloud=pt.clone().add(V(r*cos(a),r*sin(a)*.85,.6*r*sin(a*2)));
    const back=.16+(i+((s*2.4)%1))*.036, tail=pos(Math.max(27.0,s-back)).add(V(.020*sin(i*2.4+s),.026*sin(i*1.7+s*1.3)-.010*back,.020*cos(i*3.1)));
    o.position.copy(cloud).lerp(tail,circle); o.rotation.set(a,phase*PI,PI*.25);
    o.scale.setScalar(Math.max(.001,show*((1-circle)*sin(PI*phase)**2*.75*(.55+.45*glow)+circle*(1-back/1.06)*.95)*(i%3===0?1.3:.8))); });
  J.orbit.tick(2.1*t/S,t/S,(a,u)=>toPar(pos(s+(a-2.1*t/S)/2.1)).toArray());
  /* 眼神：看木星；兩個人玩開心時互看一下 */
  const each=w(38.0,38.5,38.9,39.2)+w(39.9,40.4,41.1,41.6)+w(42.3,42.8,43.0,43.35);
  const mh=world(M.r.head), ah=world(A.r.head), kM=(1-each)*(1-e(42.9,43.35))*(1-.0*circle);
  look(M,pt,kM,.24); look(A,pt,kM,.24);
  for(const [j,p] of [M,A].entries()){ const m=at[j].wk; p.r.head.rotation.y=THREE.MathUtils.clamp(p.r.head.rotation.y,-1.25+.55*m,1.25-.55*m); }
  look(M,ah,each*.8,.2); look(A,mh,each*.8,.2);
  if(s>=26.15&&s<27.7) for(const p of [M,A]) p.out.reaction('flower',s-26.15,3);
  if(s>=39.8&&s<42.4) for(const p of [M,A]) p.out.playReaction('joystar',s-39.8,[]);   // 12-23 家長同意：小花換成超開心，只出現星星，手和身體不動
}

/* 12-22 Avery 吹泡泡 40 秒版（家長同意的分鏡）：0～13 秒照原樣 → 15～23 吹一顆特別大的 → 23～31 飄到面前、伸手戳破 → 31～40 沾泡泡水、轉身揮出一整排 */
const BUBBLE_FACES=[[0,'smile'],[1.15,'normal'],[1.88,'blow'],[5.91,'smile'],[7.2,'normal'],[8,'blow'],[11.63,'smile'],[12.2,'laugh'],[13.7,'smile'],[15.0,'normal'],[16.3,'blow'],[19.6,'normal'],[20.3,'singOpen'],[21.7,'smile'],[23.6,'smile'],[25.9,'normal'],[28.25,'laugh'],[30.2,'smile'],[31.2,'normal'],[33.2,'smile'],[34.0,'singOpen'],[36.2,'smile'],[37.4,'laugh'],[38.8,'smile']];
const BUBBLE_FX=fxTables.bubbles=[[12.3,'flower',null,3],[20.35,'exclaim',[0]],[27.0,'startle'],[29.0,'laugh'],[34.6,'rainbow']];   // 12-23 家長同意：大笑、彩虹
const BIG={r0:.012,r1:.074,grow:[16.45,19.5],off:19.6,pop:27.0};
function pose(mode,t,dt,M,A){
  const D=[40,20,13,16,38,3,3,3.6,3,4,JUP_END*1.5,26,50,45,45,26,46.5+PICNIC_EXTRA,16,40][mode];
  const HP=mode===14?hopMap('singAvery',t):mode===0&&!M?hopMap('bubbles',t):null; if(HP) t=HP.t;   // 12-23 開始、結束人跳一下，道具才出現、收走
  const E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d), k=W(0,.55,D-.55,D), w=sin(t*PI*2);
  const world=o=>{ M?.apply(); A.apply(); return stage.worldToLocal(o.getWorldPosition(V())); };
  const palm=(p,i)=>{ p.apply(); return stage.worldToLocal(p.r.rigs[i].palm.getWorldPosition(V())); };
  const hand=(p,i,x,y,z,kk)=>p.r.poseHand(p.r.rigs[i],V(x,y,z),kk,true);
  const look=(p,tg,w,down=.62)=>{ if(w<=.001) return; p.apply(); const hd=p.r.head, par=hd.parent; par.updateMatrixWorld(true);
    const l=par.worldToLocal(stage.localToWorld(tg.clone())).sub(hd.position);
    const yaw=THREE.MathUtils.clamp(Math.atan2(l.x,l.z),-1.25,1.25), pit=THREE.MathUtils.clamp(-Math.atan2(l.y,Math.hypot(l.x,l.z)),-.6,down);
    hd.rotation.x+=(pit-hd.rotation.x)*w; hd.rotation.y+=(yaw-hd.rotation.y)*w; hd.rotation.z*=1-w; };
  const {wand,hoop,bubbles,stem,squares}=props;
  for(const [j,p] of [M,A].entries()){ if(!p) continue;
    const {head,body,legs,knees,ankles,dress}=p.r;
    p.obj.position.set(j?.188:-.188,0,0); p.obj.rotation.y=(j?-1:1)*.25;
    legs.forEach((leg,i)=>leg.position.copy(p.hips[i]));
    head.rotation.set(0,0,0); body.position.set(0,.004*sin(3*t+j),0); body.rotation.set(0,0,0);
    legs.forEach((l,i)=>{ l.rotation.set(0,0,0); knees[i].rotation.set(0,0,0); ankles[i].rotation.set(0,0,0); });
    if(dress){ dress.scale.z=1; dress.morphTargetInfluences[0]=0; }
  }
  function clap(p,f){ for(const i of [0,1]) hand(p,i,(i?-1:1)*(.03+.082*(1+cos(f))),.445,.152,k); }
  /* 草地音樂會的 jump、beat（照原樣） */
  function jump(p,start){
    const u=ease(start+.32,start+.99,t),air=4*u*(1-u);
    const bend=.62*(W(start,start+.24,start+.24,start+.36)+W(start+.95,start+1.08,start+1.08,start+1.38));
    p.obj.position.y+=air*.103;p.r.body.position.y-=.203*(1-cos(bend));
    p.r.legs.forEach((l,i)=>{l.rotation.x=-bend;p.r.knees[i].rotation.x=2*bend;p.r.ankles[i].rotation.x=-bend});
    if(mode!==18)for(const i of [0,1])hand(p,i,i?-.28:.28,.49,.05,air);
  }
  function beat(p,q,f){
    for(const i of [0,1])hand(p,i,(i?-1:1)*(.028+.073*(1+cos(f))),.445+.021*sin(f),.153,q);
    p.r.head.rotation.x+=.093*q*(1-cos(f));
  }
  switch(mode){
  case 18:
  case 0:{   /* 吹泡泡。12-18 家長改：市長追著泡泡、用兩手拍破（拍三顆），身體和眼神跟著泡泡走；拍完轉頭看 Avery，Avery 也看市長，再結束。
              動作原則（上網查的）：眼睛先動、頭跟著、身體再轉過去（overlapping action）；拍之前兩手先張開、身體微蹲（anticipation）；
              快速合掌拍破，手再彈開一點、慢慢放鬆（follow through）；泡泡在另一邊就轉身、手跨過身體中線去拍。 */
    if(!M||mode===18){   /* 12-19 16:32 家長：Avery 單人吹泡泡——吹五顆以後走兩三步、換個位置，再抬頭、換個角度吹（不要一直同一個姿勢） */
      const duo=mode===18;
      const h=W(.5,2,13.4,14.6), walkW=duo?0:W(6.1,6.35,7.35,7.6), wk=duo?0:E(6.1,7.6), up2=duo?E(9.63,10.54):E(7.3,8.1);
      A.obj.position.set(.188+.1*wk,0,.11*wk); A.obj.rotation.y=-.25+.6*wk;
      const sw=.38*sin(2*PI*1.5*(t-6.1))*walkW; A.r.legs[0].rotation.x=sw; A.r.legs[1].rotation.x=-sw; A.r.body.position.y+=.004*Math.abs(sin(2*PI*1.5*(t-6.1)))*walkW;
      const aim=duo?W(1,1.9,4.97,5.64)+W(9.77,10.61,12.96,13.65)+W(19.5,20.2,23.1,23.6):W(1.05,1.86,5.91,6.42)+W(7.32,7.98,11.64,12.45)+W(15.5,16.3,19.7,20.6);
      const late=!duo&&t>13, B=late?bubbleLate(t,A,W,E,hand,look):null;
      const raise=duo?W(.42,1.74,5.03,5.86)+W(9.5,10.53,13,13.79)+W(19.3,20.1,23.2,24.0)+W(28.4,29.3,34.3,35.6):W(.42,1.74,11.7,12.65)+W(15,16.1,20.9,22.0)+W(31.1,31.9,38.4,39.4);
      A.r.head.rotation.set(h*(.16*(1-up2)-.42*up2)+.23*E(11.8,13.65)*h,h*(-.39*(1-up2)+.08*up2),0);
      if(duo){
        A.obj.position.set(.32,0,0);
        A.obj.rotation.y=-.75+.36*up2-.53*E(13.1,14.25);
        A.r.head.rotation.set(.09*aim-.43*up2*aim*(1-E(16,18)),-.25*aim*(1-E(16,18)),0);
        chase(t,M,A,look,palm,world,hand,jump);
      }
      if(HP&&HP.u!=null) jump(A,t-HP.u);
      // Resolve the prop after breathing, using the actual shaped lip surface.
      A.out.applyBodyMotion();
      A.apply();
      const lip=stage.worldToLocal(A.out.blowPoint());
      const rot=stage.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(A.r.head.getWorldQuaternion(new THREE.Quaternion()));
      const forward=V(0,0,1).applyQuaternion(rot);
      const target=lip.clone().addScaledVector(forward,.036);
      const ds=duo?W(28.4,29.3,34.3,35.6):0, dl=duo?E(16,18):0;   // 後半：先平平地吹，再伸長手揮
      if(late) hand(A,1,B.h.x,B.h.y,B.h.z,raise); else if(dl>0) hand(A,1,-.085-.165*ds,.47+.02*ds+.03*ds*sin((t-29.3)*PI*1.1),.20-.10*ds,raise); else hand(A,1,-.091+.05*up2,.46+.155*up2-.16*walkW,.21+.01*up2,raise);
      const grip=palm(A,1), size=Math.max(.001,duo?W(.3,.94,38.2,38.9):HP?HP.pop:0);
      if(late) bubbleBottle(t,A,W,palm);
      const tip=grip.clone().add(V(-.012,.082,.052).lerp(V(-.088,.045,.012),late?B.sweep:ds).applyAxisAngle(V(0,1,0),A.obj.rotation.y)).lerp(target,aim);
      if(late&&B.dip>0) tip.lerp(props.bottle.position.clone().add(V(0,.034+.05*(1-B.dip),0)),Math.min(1,B.dip*1.6));
      const rim=grip.clone().sub(tip);
      rim.addScaledVector(forward,-rim.dot(forward)).normalize();
      const joint=tip.clone().addScaledVector(rim,.023);
      const axis=joint.clone().sub(grip).normalize();
      // The hand slides along a rigid handle. Keep the ring round and face it into the air stream.
      wand.scale.setScalar(size); wand.quaternion.setFromUnitVectors(V(0,1,0),axis);
      wand.position.copy(grip).lerp(joint,size);
      hoop.position.copy(rim).multiplyScalar(-.023).applyQuaternion(wand.quaternion.clone().invert());
      props.shaft.scale.y=.125/.06;props.shaft.position.y=-.061;
      hoop.quaternion.copy(wand.quaternion).invert().multiply(rot);
      stage.updateMatrixWorld(true);
      const hp=world(hoop);
      if(!duo)for(let i=9;i<props.allBubbles.length;i++)props.allBubbles[i].visible=false;
      if(late){ bubbleFly(t,A,hp,forward,palm,lip); break; }
      if(duo){fly(t,hp,forward,M,palm); const outw=hp.clone().sub(A.obj.position).setY(0).normalize(); duoMany(t,hp,ds>.5?outw:forward); break;}
      bubbles.forEach((o,i)=>{ const born=i<5?2+i*.86:8.1+(i-5)*.86, age=t-born, u=age/3.1; o.visible=u>0&&u<1;
        if(age<0){ o.userData.a0=null; return; } if(!o.userData.a0){o.userData.a0=hp.clone();o.userData.dir=forward.clone();}   // 從吹出來的地方飄走（人走開了泡泡不跟著走）
        const a=o.userData.a0.clone(), end=i<5?V(-.37+.15*cos(i),.61+.11*sin(i),.24+.037*cos(i)):a.clone().add(V(-.1+.1*cos(i*1.7),.36+.06*sin(i),.12+.05*sin(i*2.3)));
        o.position.copy(a).addScaledVector(o.userData.dir,.115*ease(0,.26,u)).lerp(end,ease(0,1,u)); o.position.y+=.045*sin(PI*u); o.scale.setScalar(Math.max(.001,(.8+.23*sin(i))*ease(0,.17,u)*(1-ease(.93,1,u)))); });
      break; }
    hoop.position.set(0,.078,0);hoop.quaternion.identity();props.shaft.scale.y=1;props.shaft.position.y=.027;
    const h=W(.5,2,10,12); hand(A,1,-.091,.472,.205,h); A.r.head.rotation.set(.16*h,-.39*h,0);
    wand.position.copy(palm(A,1)); wand.scale.setScalar(Math.max(.001,W(.3,1,11.6,12.5))); wand.rotation.set(.57,-.64,0,'YXZ');
    stage.updateMatrixWorld(true);
    const POP=M?BUBBLE_POPS:[];   // 單人（沒有市長）：不拍破，泡泡全部自己飄走
    bubbles.forEach((o,i)=>{ const k=POP.findIndex(q=>q.i===i), born=2+i*.86, a=world(hoop).add(V(-.006,0,.009));
      if(k>=0){ const q=POP[k], u=(t-born)/(q.t-born); o.visible=u>0&&u<1;
        const s=1-Math.pow(1-Math.min(1,Math.max(0,u)),1.6), P=V(...q.p);
        o.position.copy(a.lerp(P,s)); o.position.y+=.05*sin(PI*s)+.006*sin(7*t+i); o.position.x+=.008*sin(5*t+i*2);
        o.scale.setScalar(Math.max(.001,(.95+.1*sin(i))*ease(0,.12,u)*(1+.18*ease(.94,1,u))));
        const b=props.bursts[k], e=(t-q.t)/.32; b.visible=e>0&&e<1;
        if(b.visible){ b.position.copy(P); b.drops.forEach((d,j)=>{ const an=j*PI/4+.3, r=.018+.055*ease(0,1,e); d.position.set(r*cos(an),r*sin(an)*.8+.01*e,.012*sin(an*2)); d.scale.setScalar(.006*(1-e)+.0005); }); }
        return; }
      const age=t-born, u=age/3.1; o.visible=u>0&&u<1;
      const end=V(-.37+.15*cos(i),.61+.11*sin(i),.24+.037*cos(i));
      o.position.copy(a).addScaledVector(o.userData.dir,.115*ease(0,.26,u)).lerp(end,ease(0,1,u)); o.position.y+=.045*sin(PI*u); o.scale.setScalar(Math.max(.001,(.8+.23*sin(i))*ease(0,.17,u)*(1-ease(.93,1,u)))); });
    if(!M) break;   // 單人：市長那段全部不做
    /* 市長站的位置、面向：每顆泡泡拍之前 1.1～0.45 秒走過去 */
    const spots=[[-.188,0,.25],...POP.map(q=>[q.p[0]-.125*sin(q.yaw),q.p[2]-.125*cos(q.yaw),q.yaw]),[-.188,0,.55]];
    const moves=[...POP.map(q=>q.t-1.1),9.35], mv=moves.map(s=>E(s,s+.65));
    let x=spots[0][0],z=spots[0][1],yw=spots[0][2], moving=0, stepPh=0;
    mv.forEach((m,n)=>{ const B=spots[n+1]; x+=(B[0]-x)*m; z+=(B[1]-z)*m; yw=angTo(yw,B[2],m); const lift=m*(1-m)*4; if(lift>moving){ moving=lift; stepPh=m; } });
    M.obj.position.set(x,0,z); M.obj.rotation.y=yw;
    const swing=.42*sin(2*PI*1.5*stepPh)*moving;
    M.r.legs.forEach((l,i)=>l.rotation.x=(i?-1:1)*swing);
    /* 現在追的是第幾顆 */
    const kk=t<POP[0].t+.9?0:t<POP[1].t+.9?1:2, q=POP[kk], T=q.t;
    const live=bubbles[q.i].visible?bubbles[q.i].position.clone():V(...q.p);
    const reach=W(T-.85,T-.42,T+.3,T+.85), dip=W(T-.55,T-.22,T-.2,T+.02), bounce=Math.max(0,sin(PI*Math.min(1,Math.max(0,(t-T)/.4))));
    const low=Math.max(0,.34-q.p[1])*4;
    M.r.body.rotation.x=(.1+.12*low)*reach; M.r.body.position.y+=-.012*dip-.01*low*reach+.014*bounce;
    M.r.legs.forEach((l,i)=>{ l.rotation.x+=-.22*dip; M.r.knees[i].rotation.x=.44*dip; M.r.ankles[i].rotation.x=-.22*dip; });
    /* 眼神：先看 Avery 吹 → 每顆泡泡從吹出來就盯著它 → 拍破後停在那裡一下 → 下一顆 → 拍完看 Avery */
    const aHead=()=>world(A.r.head).add(V(0,.05,0));
    look(M,aHead(),W(.3,.9,2.9,3.4));
    POP.forEach((p,n)=>{ const b=bubbles[p.i], tgt=b.visible?b.position.clone():V(...p.p); look(M,tgt,W(p.t-1.55,p.t-1.25,p.t+.35,p.t+.7),.38); });   // 頭往下最多 .38（再低帽簷會擋住臉）
    look(M,aHead(),W(9.4,9.9,13.3,13.8)); look(A,world(M.r.head).add(V(0,.04,0)),W(9.85,10.35,13.3,13.8));
    M.r.head.rotation.z+=.1*bounce;
    /* 兩手：準備（胸前微開）→ 張開 → 快速合掌拍破 → 彈開一點、放鬆 */
    const lat=V(cos(yw),0,-sin(yw)), fwd=V(sin(yw),0,cos(yw));
    const ready=V(x,.27,z).addScaledVector(fwd,.08);
    const center=ready.clone().lerp(live.clone().addScaledVector(fwd,-.025*(1-E(T-.14,T))),reach);
    const spread=t<T-.55?.1:t<T-.14?.1+.1*ease(T-.55,T-.14,t):t<T?.2-.2*Math.pow((t-(T-.14))/.14,2):.045*ease(T,T+.16,t)+.045*ease(T+.16,T+.7,t);
    const armW=W(3.5,4.1,9.4,10);
    center.addScaledVector(fwd,-.03*(spread-.1));   // 手張開時往身體收一點，合掌時往前推（弧線）
    M.holdHand(1,center.clone().addScaledVector(lat,spread/2),armW); M.holdHand(-1,center.clone().addScaledVector(lat,-spread/2),armW);
    break; }
  case 3:{  // 撿花、送花、相視而笑、面向市長退兩步
    const bend=W(.75,2.2,2.7,4.1), walk=E(4.12,7.12), step=sin(4*PI*walk);
    const offer=W(6.45,7.7,8.9,10), take=W(7.27,8.17,9.06,10.36);
    const left=E(12.46,13.69),right=E(13.69,15.04),back=(left+right)/2;
    const liftL=sin(PI*left), liftR=sin(PI*right);
    const happy=W(10.62,11.46,12.42,13.08), sway=happy*sin(PI*(t-10.65));
    A.obj.position.x=.398-.234*walk+.234*back-.049*offer;
    A.obj.rotation.y=-.55-.55*walk-.53*offer+.55*E(14.1,15.96);
    M.obj.rotation.y=1.1+.53*take; M.obj.position.x+=.049*take;
    const b=1.16*bend;
    A.r.body.position.y=-.203*(1-cos(b))+.014*Math.abs(step)+.009*(liftL+liftR);
    A.r.body.rotation.x=.48*bend+.065*happy;
    A.r.body.rotation.z=.054*sway+.031*(liftL-liftR);
    A.r.legs.forEach((l,i)=>{
      const lift=i?liftR:liftL;
      l.rotation.x=-b-.48*bend+(i?1:-1)*(.42*step-.32*(liftL-liftR));
      A.r.knees[i].rotation.x=2*b+.27*lift;
      A.r.ankles[i].rotation.x=-b-.14*lift;
    });
    A.r.head.rotation.x=.24*W(.18,1.1,2.75,4.2)-.14*W(6.7,7.9,14.44,15.92);
    A.r.head.rotation.y=.58*W(.12,.83,2.79,4.1)-.21*W(12.47,14.26,15.18,16);
    M.r.head.rotation.x=.17*k+.29*W(8.61,9.68,10.22,11.18)-.15*W(11,11.6,12.62,13.45);
    A.out.applyBodyMotion(); M.out.applyBodyMotion();
    const ground=V(.475,.043,.144), meet=V(-.005,.223,.067);
    const carry=V(.122,.146,.165).applyAxisAngle(V(0,1,0),A.obj.rotation.y).add(A.obj.position);
    carry.lerp(ground,bend).lerp(meet,offer);
    A.holdHand(1,carry,W(.66,2.12,9.05,10.21));
    const admire=V(-.126,.237,.143).lerp(V(-.132,.185,.118),E(10.35,14.42));
    M.holdHand(-1,admire.lerp(meet,take),W(7.27,8.17,15.14,15.96));
    stem.position.copy(ground).lerp(palm(A,0),E(2.13,2.47)).lerp(palm(M,1),E(8.19,8.8));
    stem.rotation.x=.5*W(1.93,2.44,5.8,7.32);
    stem.rotation.z=-.36+.74*E(3.8,6.5)-.56*E(7.95,9.68);
    stem.scale.setScalar(Math.max(.001,1-E(14.83,15.56)));
    if(t>10.83&&t<13.1)M.out.reaction('flower',(t-10.83)/1.5);
    break; }
  case 4:{
    const finish=36.4, dual=t>=15.5;
    const x=q=>.17-.034*cos(PI*q), z=q=>-.45+.18*q;
    const route=(t,a,b,c,d)=>5*THREE.MathUtils.clamp((t-a)/(b-a),0,1)-5*THREE.MathUtils.clamp((t-c)/(d-c),0,1);
    const u=route(t,2,6.45,7.35,11.45), v=route(t,18,24.5,25.55,31.8);
    const show=(g,k)=>{g.visible=k>.001;g.scale.setScalar(Math.max(.001,k));};
    squares.forEach((g,i)=>{
      const k=W(1.31+i*.092,1.5+i*.092,finish+.32+(5-i)*.084,finish+.5+(5-i)*.084);
      const shift=E(14.6,15.5);
      g.position.x=THREE.MathUtils.lerp(x(i),i%2?.086:.17,shift);
      g.scale.setScalar(Math.max(.001,k));g.visible=k>.001;
    });
    props.doubleSquares.forEach((g,i)=>show(g,W(15.5+i*.13,15.85+i*.13,finish+.32,finish+.5)));
    const spectator=V(.46,0,-.18), start=V(x(0),0,z(0)), escape=V(.46,0,-.56), waiting=V(-.188,0,0);
    function hop(p,q,active,hard,back){
      const n=Math.floor(q),f=q-n,air=4*f*(1-f);
      const center=i=>hard?.17:x(i);
      p.obj.position.set(center(n)+(center(Math.min(5,n+1))-center(n))*f,.01+.096*air,z(q));
      p.obj.rotation.y=PI*back;
      const double=i=>hard&&i%2===1?1:0, spread=double(n)*(1-f)+double(Math.min(5,n+1))*f;
      const single=active*(1-spread)*(.72+.18*air);
      const raised=n%2;
      p.obj.position.y-=.203*(1-cos(.45*spread))*p.s;
      p.r.head.rotation.x=.21*active;
      p.r.legs.forEach((l,i)=>{
        const lift=(i===raised?single*(1-f):0)+(i!==raised?single*f:0)+.16*air;
        l.rotation.x=-.4*lift; l.rotation.z=Math.sign(p.hips[i].x)*.45*spread;
        p.r.knees[i].rotation.x=1.36*lift; p.r.ankles[i].rotation.set(-.36*lift,0,-l.rotation.z);
        hand(p,i,(i?-1:1)*.309,.41+.08*air,.03,active);
      });
    }
    // 每次轉身以交替落腳完成：支撐腳維持在原地，另一隻腳抬起踏到新方向。
    // 兩段腿骨長度固定為原模型 .12/.083；腳掌保持落地朝向，沒有拉伸。
    function stepTurn(p,a,b,from,to,spread=0){
      if(t<a||t>b)return;
      const delta=Math.atan2(sin(to-from),cos(to-from));
      /* 12-22 家長：轉身很奇怪 → 微微蹲低、踮著腳，小碎步噠噠噠噠轉過去；八字腳先收回來再轉 */
      const u=THREE.MathUtils.clamp((t-a)/(b-a),0,1), n=Math.max(4,Math.min(Math.round(Math.abs(delta)/.38),Math.round((b-a)*8))), K0=ease(0,.14,u)*(1-ease(.86,1,u)); spread*=1-ease(0,.16,u);
      const j=Math.min(n-1,Math.floor(u*n)), f=u*n-j, e=ease(0,1,f);
      const fractions=Array.from({length:n},(_,k)=>Math.min(1,(k+1)/(n-1)));
      const footYaw=[from,from], moveIndex=k=>(k+(delta>0?0:1))%2;
      for(let k=0;k<j;k++)footYaw[moveIndex(k)]=from+delta*fractions[k];
      const swinging=moveIndex(j), previous=footYaw[swinging];
      footYaw[swinging]=previous+(from+delta*fractions[j]-previous)*e;
      // 每一步的軀幹角度與踏步一起變化，最後雙腳都朝新方向。
      const yaw=from+delta*(j+e)/n;
      p.obj.rotation.y=yaw;
      const dip=.046*K0+.005*K0*Math.abs(sin(PI*f));
      p.r.body.position.y=-dip;
      for(const i of [0,1]){
        const l=p.r.legs[i], knee=p.r.knees[i], ankle=p.r.ankles[i], side=Math.sign(p.hips[i].x);
        const r=Math.abs(p.hips[i].x)+.203*sin(spread);
        const lift=(i===swinging?.032*sin(PI*f):0)+.012*K0;
        const target=V(side*r,0,0).applyAxisAngle(V(0,1,0),footYaw[i]-yaw);
        target.x-=p.hips[i].x; target.y=-.203*cos(spread)+dip+lift;
        const distance=THREE.MathUtils.clamp(target.length(),.05,.2029), axis=target.normalize();
        const pole=V(0,0,1).addScaledVector(axis,-axis.z).normalize();
        const along=(.12**2-.083**2+distance**2)/(2*distance);
        const upper=axis.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,.12**2-along**2)));
        const lower=axis.clone().multiplyScalar(distance).sub(upper);
        const xx=upper.clone().cross(lower).normalize(), yy=upper.clone().normalize().negate(), zz=xx.clone().cross(yy).normalize();
        l.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xx,yy,zz));
        knee.rotation.set(Math.acos(THREE.MathUtils.clamp(upper.dot(lower)/(.12*.083),-1,1)),0,0);
        ankle.quaternion.copy(l.quaternion.clone().multiply(knee.quaternion).invert()).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(.24*K0,footYaw[i]-yaw,0,'YXZ')));
        hand(p,i,(i?-1:1)*(.205+.012*sin(PI*2*(j+f)*.5+i*PI)),.375+.014*sin(PI*(j+f)+i*PI),.075,K0);
      }
      p.r.body.rotation.x=.07*K0;
    }
    function move(p,from,to,a,b,fromYaw,toYaw){
      const f=E(a,b),d=to.clone().sub(from);
      p.obj.position.copy(from).lerp(to,f);
      const yaw=Math.atan2(d.x,d.z), blendYaw=(a,b,k)=>a+Math.atan2(sin(b-a),cos(b-a))*k;
      p.obj.rotation.y=blendYaw(fromYaw??yaw,yaw,E(a,a+.35));
      if(toYaw!=null)p.obj.rotation.y=blendYaw(p.obj.rotation.y,toYaw,E(b-.36,b));
      const walk=W(a,a+.2,b-.2,b)*sin((t-a)*PI*3.2);
      p.r.legs.forEach((l,i)=>{l.rotation.x=(i?1:-1)*.48*walk;p.r.knees[i].rotation.x=Math.max(0,-l.rotation.x)*.48;});
    }
    M.obj.position.copy(waiting); M.obj.rotation.y=1.12;
    A.obj.position.copy(start); A.obj.rotation.y=0;
    const faceA=Math.atan2(waiting.x-start.x,waiting.z-start.z), faceM=Math.atan2(start.x-waiting.x,start.z-waiting.z);
    const faceEnd=Math.atan2(spectator.x-.17,spectator.z+.45);
    if(t<11.7){
      hop(A,u,W(1.83,2.26,11.15,11.45)*(1-W(6.17,6.45,7.35,7.58)),false,E(6.45,7.35));
      stepTurn(A,6.45,7.35,0,PI);
      if(t>1.8)beat(M,W(1.8,2.1,11.45,11.7),9*t);
      look(M,A.obj.position.clone().add(V(0,.35,0)),1);
    }else if(t<13.5){
      const pride=W(12.35,12.58,13.12,13.4); A.obj.rotation.y=faceA;
      stepTurn(A,11.7,12.55,PI,faceA);
      A.r.head.rotation.x=-.12*pride;
      if(t>=12.52&&t<13.5)for(const p of [M,A])p.out.reaction('star',t-12.52);   // 12-23 家長同意：兩人同一種星光
      M.obj.rotation.y=t<12.12?1.12:faceM;
      if(t<12.95)look(M,A.obj.position.clone().add(V(0,.35,0)),E(11.8,12.12));
      stepTurn(M,12.12,12.95,1.12,faceM);
      beat(M,W(12.85,13.05,13.2,13.45),9*t);
    }else if(t<18){
      if(t<15.15)move(A,start,escape,13.5,15.15,faceA,0);
      else move(A,escape,spectator,15.15,16.7,0,-2.32);
      if(t>=15.85)move(M,waiting,V(.17,0,-.45),15.85,18,faceM,0);
      else { M.obj.rotation.y=faceM;look(M,A.obj.position.clone().add(V(0,.35,0)),.8); }
      if(t>16.7){ A.obj.position.copy(spectator);A.obj.rotation.y=-2.32;beat(A,W(16.7,17.1,17.6,18),8*t); }
    }else{
      A.obj.position.copy(spectator); A.obj.rotation.y=-2.32;
      hop(M,v,W(18,18.4,31.55,31.8),true,E(24.5,25.55));
      stepTurn(M,24.5,25.55,0,PI,.45);
      beat(A,W(18,18.3,32,32.4),9*t+.4);
      if(t<32.1)look(A,M.obj.position.clone().add(V(0,.4,0)),.85);
      if(t>32.1){
        M.obj.rotation.y=faceEnd;
        stepTurn(M,32.1,32.95,PI,faceEnd);
        const proud=W(32.85,33.08,34.15,34.6);
        M.r.head.rotation.x=-.12*proud;
        for(const i of [0,1])hand(M,i,(i?-1:1)*.26,.39,.075,proud);
        if(t>33.02&&t<34.85)for(const p of [M,A])p.out.reaction('star',t-33.02); if(t>34.9&&t<36.1)for(const p of [M,A])p.out.reaction('laugh',t-34.9);
        beat(A,W(33.35,33.57,34.2,34.55),8*t);
        if(t>34.3){beat(M,W(34.35,34.65,35.7,36.1),7*t);beat(A,W(34.55,34.8,35.9,36.2),7*t+.5);}
      }
    }
    if(t<1.7||t>=finish)for(const p of [M,A])jump(p,t<1.7?.32:finish);
    break; }
  case 10:{   /* 木星旅行（草地音樂會 mode 6）：原本繞市長的木星飛到掌心、去繞 Avery、再回軌道。
              遊戲版：起點、終點接的是遊戲裡木星原本的軌道（同一個角度、同樣每秒 2.1），光尾用遊戲原本的光尾。 */
    const J=M.out.jupiter, jup=J.jup, par=jup.parent, tau=2*PI;
    M.obj.position.x=-.274; A.obj.position.x=.26; M.r.body.position.y=0;
    const showStart=17.65, extra=36, showEnd=showStart+extra;
    const show=W(showStart,showStart+3,showEnd-3,showEnd);
    if(t>=33){ jupLate(t,M,A,{J,jup,par,look,hand,palm,world}); break; }
    const up=W(.72,2.94,18.26+extra,19.62+extra);
    hand(M,0,.198,.405,.173,up);
    // 跟餵鳥一樣向前伸，而不是高舉。
    const center=palm(M,0).add(V(.018,.069,.022));
    M.apply(); par.updateWorldMatrix(true,false);
    const S=PAIR_SPEED.jupiter||1;   // 加快時，接回遊戲軌道的部分照真實時間（不然結束時木星會跳）
    const orbit=u=>stage.worldToLocal(par.localToWorld(V(...J.at(J.a0+2.1*u/S,J.t0+u/S))));
    const palmLoop=u=>{ const f=(u-3.6)/2.6, a=-PI/2+tau*(f+f*f-f*f*f); return center.clone().add(V(.042*cos(a),.009*sin(a*2),.039*sin(a))); };
    const around=u=>{ const a=PI+tau*(u-9)/3; return V(.26+.206*cos(a),.288+.044*sin(a+.34)+.013*sin(2*a),.194*sin(a)); };
    const rest=u=>center.clone().add(V(0,-.012+.003*cos((u-16.6)*3.7),0));
    const enlarge=u=>ease(21.4,24.3,u)-ease(48.2,52.7,u);
    const showcase=u=>rest(showStart).add(V(.084*enlarge(u),.17*enlarge(u)+.015*sin((u-showStart)*.7)*enlarge(u),.085*enlarge(u)));
    const flight=time=>{
      function join(a,b,f,g){ const x=(time-a)/(b-a),y=1-x; const vel=(cv,u)=>cv(u+.001).sub(cv(u-.001)).multiplyScalar((b-a)*500);
        return f(a).multiplyScalar(y*y*(1+2*x)).addScaledVector(g(b),x*x*(3-2*x)).addScaledVector(vel(f,a),x*y*y).addScaledVector(vel(g,b),-x*x*y); }
      if(time<2.1) return orbit(time); if(time<3.6) return join(2.1,3.6,orbit,palmLoop); if(time<6.2) return palmLoop(time);
      if(time<7.6) return palmLoop(6.2); if(time<9) return join(7.6,9,()=>palmLoop(6.2),around); if(time<15) return around(time);
      if(time<16.6) return join(15,16.6,around,rest); if(time<showStart) return rest(time); if(time<showEnd)return showcase(time); if(time<18.7+extra) return join(showEnd,18.7+extra,showcase,orbit); return orbit(time);
    };
    const pt=flight(t), toPar=v=>par.worldToLocal(stage.localToWorld(v.clone()));
    jup.position.copy(toPar(pt));
    const big=enlarge(t), shimmer=(.5+.5*sin(t*2.1))*show;
    const flare=W(21.8,23.1,25.4,27.1)+W(37.8,38.5,40.3,41.4);
    jup.scale.setScalar(1+1.85*big+.12*flare);
    jup.userData.ball.material.emissiveIntensity=.25+.95*big+.55*flare+.24*shimmer;
    props.jupiterFx.visible=show>.001;
    props.jstars.forEach((o,i)=>{
      const phase=((t-showStart)*.32+i/24+2)%1, a=i*PI*(3-Math.sqrt(5))+t*.24;
      const r=.087+.088*big+(.10+.11*flare)*phase;
      o.position.copy(pt).add(V(r*cos(a),r*sin(a)*.85,.09*sin(a*2)+.055*(phase-.5)));
      o.rotation.set(a,phase*PI,PI*.25);
      o.scale.setScalar(Math.max(.001,show*sin(PI*phase)**2*(.5+.65*big+.55*flare)*(i%3===0?1.35:.72)));
    });
    J.orbit.tick(2.1*t/S,t/S,(a,u)=>toPar(flight(t+(a-2.1*t/S)/2.1*S)).toArray());
    const watch=W(.5,2.6,18.1+extra,19.78+extra);
    M.r.head.rotation.y=watch*(.75+.36*W(7.65,9.1,14.9,16.4));
    M.r.head.rotation.x=watch*(.084-(pt.y-.32)*.96)+.29*sin(PI*E(6.37,7.44));
    const joy=Math.max(W(8.15,8.97,15.23,16.12),W(showStart+9,showStart+11,showEnd-5,showEnd-3));
    A.r.head.rotation.y=-.65*watch*(1-joy)+.79*joy*cos(PI+(t-9)*PI*2/3);
    if(t>=showStart)A.r.head.rotation.y=-.85*watch;
    A.r.head.rotation.x=watch*(-.21+.14*joy+.12*joy*sin((t-9)*PI*2/3));
    if(t>=showStart)A.r.head.rotation.x=-.10*show;
    if(t>=8.85&&t<11.6)A.out.reaction('flower',(t-8.85)/S,3);
    for(const at of [9.15,11.19,13.27]) if(t>=at&&t<at+1.4) jump(A,at);
    const angle=(t-9.83)*PI*2/.69, lift=A.obj.position.y/.103;
    for(const i of [0,1]) hand(A,i,(i?-1:1)*(.029+.081*(1-cos(angle))),.436+.096*lift,.151,joy);
    // 真實秒數傳入共用反應；拿木星的手保持原位置。
    if(t>=18.3&&t<21.4)M.out.playReaction('idea',(t-18.3)/S,[1]);
    if(t>=22.1&&t<24.05)A.out.playReaction('exclaim',(t-22.1)/S);
    if(t>=23.9&&t<29.5){beat(A,W(23.9,24.45,28.95,29.5),t*7.1);look(A,pt,1);}
    if(t>=30){
      const w=W(30,30.5,32.3,32.98);
      look(A,M.obj.position.clone().add(V(0,.46,0)),w);look(M,A.obj.position.clone().add(V(0,.39,0)),w);
      beat(A,w,t*4.9);hand(M,1,-.12,.43,.16,w*(.7+.3*sin(t*3.1)));
      if(t<32.1)A.out.reaction('laugh',(t-30.4)/S,true);
      if(t<32)M.out.reaction('flower',(t-30.05)/S,3);
    }
    jupLate.p33=pt.clone();
    break; }
  case 11:{   /* 畫市民廣場（草地音樂會「畫八大行星」mode 2，畫架打直、畫廣場尖塔） */
    const {stand,brush,paint,planets}=props.easel;
    stand.scale.setScalar(W(.57,.92,23.55,23.95));
    const work=W(1.48,2.39,18.47,19.86), applause=W(19.91,20.27,21.94,22.54);
    const q=Math.max(0,Math.min(8,(t-2.4)/2)), i=Math.min(7,Math.floor(q)), u=q-i;
    paint(q);
    const [x,y,r]=planets[i], next=planets[Math.min(7,i+1)], shift=ease(.84,1,u), radius=r*.78*ease(0,.85,u);
    const px=(x+radius*cos(4*PI*u))*(1-shift)+shift*next[0], py=(y+radius*sin(4*PI*u))*(1-shift)+shift*next[1];
    const tip=V((px-330)*.354/900,.347+(.5-py/900)*.354,-.069);
    const travel=(x+(next[0]-x)*ease(.6,1,u)-150)*.354/900, stride=.36*sin(travel*PI*18)*work;
    M.obj.position.set(-.35+work*(.099+travel),.006*Math.abs(stride),.084); A.obj.position.x=.354;
    M.obj.rotation.y=1.11+work*.1; A.obj.rotation.y=-.92;
    const back=E(18.47,19.86), step=.37*sin(4*PI*back);
    M.obj.position.y+=.012*Math.abs(step);
    M.r.legs[0].rotation.x=stride+step; M.r.legs[1].rotation.x=-stride-step;
    const proud=W(19.35,19.75,21.05,21.56), share=W(21.05,21.68,22.47,23);
    M.obj.rotation.y+=-1.03*proud+.12*share;
    M.r.head.rotation.y=.74*work+.44*share;
    M.r.head.rotation.x=(.29-tip.y)*2*work-.147*proud+.12*share;
    const lean=W(3.32,4.19,5.16,6.08)+W(9.94,10.75,12.02,12.9)+W(16,16.75,17.34,18.19);
    A.r.body.rotation.x=.105*lean;
    A.r.head.rotation.y=-.4*k-.07*work+.18*applause;
    A.r.head.rotation.x=-.07*lean+.13*sin(PI*E(5.17,5.95))+.15*sin(PI*E(11.48,12.29))-.095*share;
    if(t>=19.66&&t<21.65)M.out.reaction('star',t-19.66);
    const shoulder=world(M.r.rigs[0].arm), axis=tip.clone().sub(shoulder), dist=axis.length(); axis.normalize();
    const offset=V(0,-1,0).addScaledVector(axis,axis.y).normalize();
    const along=(dist*dist+.121**2-.119**2)/(2*dist);
    const grip=tip.clone().addScaledVector(axis,-along).addScaledVector(offset,Math.sqrt(Math.max(0,.121**2-along**2)));
    M.holdHand(1,grip,work);
    brush.position.copy(palm(M,0)); brush.visible=t>1.63&&t<19.19;
    brush.quaternion.setFromUnitVectors(V(0,1,0),tip.clone().sub(brush.position).normalize());
    beat(A,applause,PI*4*(t-19));
    if(t<1.4||t>=23) for(const p of [M,A]) jump(p,t<1.4?0:23);
    break; }
  case 12:{   /* 牽手繞廣場散步一圈（舞台原點＝廣場中心） */
    const G=props.walk, u=walkU(t), th=G.th0+2*PI*u, edge=Math.min(1,u/.1,(1-u)/.1), rr=G.R0+(G.Rw-G.R0)*edge*edge*(3-2*edge);
    const cx=rr*cos(th), cz=rr*sin(th), psi=Math.atan2(-sin(th),cos(th));
    const joined=E(.3,1.3)-E(D-1.3,D-.5), turn=E(.15,1.5), walking=E(PW.a,PW.a+1.2)-E(PW.b-1.2,PW.b), face=E(D-3.4,D-2.6);
    const step=sin(u*2*PI*G.Rw*25/.56);
    const meet=W(.3,.9,1.6,2.2)+W(12,12.7,14,14.6)+W(30,30.7,32,32.6)+face, sculpt=W(21,21.8,23.8,24.6);
    for(const [j,p] of [M,A].entries()){
      const sign=j?-1:1, h=angTo(G.yaw[j],psi,turn), sx=cos(h), sz=-sin(h);
      p.obj.position.set(cx-sign*(.137-.02*face)*sx,0,cz-sign*(.137-.02*face)*sz); p.obj.rotation.y=h+sign*.45*face;
      p.r.head.rotation.set((j?-.19:.19)*meet-.32*sculpt+.03*walking*sin(2*step),sign*1.04*meet-(j?.7:.95)*sculpt,sign*.07*meet);
      const swing=.35*walking*step, z=.024+.055*swing, y=.186+.014*swing*swing+.01*face;
      p.holdHand(sign,V(cx+z*sin(h),y,cz+z*cos(h)),joined);
    }
    break; }
  case 13: case 14:{
    const join=E(11.7,13.1), end=E(34.7,35.6);
    const duet=W(12.6,13.5,34.7,35.6);
    for(const [i,p] of [M,A].entries()){
      const {g,mic,notes}=props.songs[i], dir=i?-1:1;
      const enter=i?.32:11.7, ready=i?1.4:13.1;
      const hold=W(enter,ready,35.5+i*.12,37+i*.12), grab=i?1:E(12.05,12.4);   // 市長的麥克風先插在旁邊的小架子上，要合唱時才拿起來
      const play=W(ready,ready+.45,34.7,35.6);
      const f=(t-ready)*PI*3.4;
      p.obj.rotation.y=dir*(.25+.19*duet);
      p.r.head.rotation.y=dir*(.14*duet+.12*sin(f*.24)*play);
      p.r.head.rotation.x=-.105*play+.05*sin(f)*play;
      p.r.body.rotation.z=.058*play*sin(f*.25+i*.3);
      if(i===0&&join<1)beat(p,W(1,1.5,10.9,11.6),t*PI*3.4);
      if(hold>.001){ const g1=i?1:E(12.35,13.1); hand(p,i,.073*dir+(.205-.073*dir)*(1-g1),(.469+.009*sin(f))*g1+.345*(1-g1),.193*g1+.150*(1-g1),i?hold:Math.max(hold,W(11.5,12.1,35.5,37))); }
      if(HP.u!=null) jump(p,t-HP.u);
      const wave=W(39.35,39.8,41.4,41.9); if(wave>.001) hand(p,1-i,-dir*(.235+.040*sin((t-39.4)*PI*2*1.5)),.585,.105,wave);
      if(play>.001)hand(p,1-i,-dir*.275,.452+.098*sin(f/2),.075,play);
      const joy=W(35.3+i*.17,35.7+i*.17,37.3,37.8);
      p.r.head.rotation.x+=joy*(-.09+.045*sin(t*15+i*.6));
      /* 12-23 家長：唱完要有收尾：兩人一起向大家敬禮，花瓣飄下來、音符往上飄 */
      const bow=W(37.0+i*.06,37.7+i*.06,38.3+i*.06,39.1+i*.06); p.r.body.rotation.x+=.30*bow; p.r.body.position.z-=.04*bow; p.r.legs.forEach(l=>{ l.rotation.x-=.30*bow; });
      p.out.applyBodyMotion();
      const fin=W(34.9,35.4,38.6,39.8);
      g.visible=HP.pop>.001||play>.001||fin>.001;
      mic.position.copy(palm(p,i)); mic.rotation.set(.34*hold,0,dir*.39*hold); mic.scale.setScalar(Math.max(.001,HP.pop));
      if(!i){ const S=props.micStand, at=V(.205*.56,0,.150*.56).applyAxisAngle(V(0,1,0),.25).add(V(-.188,0,0)); S.position.copy(at); S.scale.setScalar(Math.max(.001,HP.pop)); S.visible=HP.pop>.001; mic.position.lerp(at.clone().add(V(0,.196*HP.pop,0)),1-grab); mic.rotation.x*=grab; mic.rotation.z*=grab; }
      notes.forEach((o,n)=>{const u=((t+n*.49+i*.18)%2.45)/2.45;
        o.position.set(p.obj.position.x+dir*(.14+.14*u),.37+.33*u+(i?-.072:0),.126+.025*sin(f));
        o.position.x+=dir*.16*fin*u; o.position.y+=.30*fin*u; o.scale.setScalar(Math.max(.001,Math.max(play,fin*1.25)*sin(PI*u)));o.rotation.z=.22*sin(f*.4+n);
      });
      if(t>15+i*.16&&t<16.2+i*.16)p.out.reaction('flower',t-15-i*.16,3);
      if(t>29&&t<30.9)p.out.reaction('star',t-29);
      if(t>39.0&&t<42)p.out.reaction('cheer',t-39.0);   // 12-23 家長同意：星光、拉炮
      if(t>35.65+i*.18&&t<36.6+i*.18)p.out.reaction('laugh',t-35.65-i*.18);
    }
    singPetals(t);
    break; }
  case 15:{   /* 12-19 畫八大行星：草地音樂會 mode 2 原樣（橫的畫布、畫八大行星；畫市民廣場是從這個改的） */
    const {stand,brush,paint,planets}=props.planetsEasel;
    stand.scale.setScalar(W(.57,.92,23.55,23.95));
    const work=W(1.48,2.39,18.47,19.86), applause=W(19.91,20.27,21.94,22.54);
    const q=Math.max(0,Math.min(8,(t-2.4)/2)), i=Math.min(7,Math.floor(q)), u=q-i;
    paint(q);
    const [x,y,r]=planets[i], next=planets[Math.min(7,i+1)], shift=ease(.84,1,u), radius=r*.78*ease(0,.85,u);
    const px=(x+radius*cos(4*PI*u))*(1-shift)+shift*next[0], py=(y+radius*sin(4*PI*u))*(1-shift)+shift*next[1];
    const tip=V((px-450)*.354/900,.347+(.5-py/660)*.26,-.069);
    const travel=(x+(next[0]-x)*ease(.6,1,u)-118)*.354/900, stride=.36*sin(travel*PI*18)*work;
    M.obj.position.set(-.35+work*(.041+travel),.006*Math.abs(stride),.084); A.obj.position.x=.354;
    M.obj.rotation.y=1.11+work*.1; A.obj.rotation.y=-.92;
    const back=E(18.47,19.86), step=.37*sin(4*PI*back);
    M.obj.position.y+=.012*Math.abs(step);
    M.r.legs[0].rotation.x=stride+step; M.r.legs[1].rotation.x=-stride-step;
    const proud=W(19.12,19.75,21.05,21.56), share=W(21,21.68,22.47,23.24);
    M.obj.rotation.y+=-.87*proud+.12*share;
    M.r.head.rotation.y=.74*work+.22*share;
    M.r.head.rotation.x=(.29-tip.y)*2*work-.147*proud+.12*share;
    const lean=W(3.32,4.19,5.16,6.08)+W(9.94,10.75,12.02,12.9)+W(16,16.75,17.34,18.19);
    A.r.body.rotation.x=.105*lean;
    A.r.head.rotation.y=-.4*k-.07*work+.18*applause;
    A.r.head.rotation.x=-.07*lean+.13*sin(PI*E(5.17,5.95))+.15*sin(PI*E(11.48,12.29))-.095*share;
    if(q>=4&&q<5)M.out.reaction('jupiter',(q-4)*1.22);
    if(t>=19.62&&t<21.22)M.out.reaction('star',t-19.62);
    const shoulder=world(M.r.rigs[0].arm), axis=tip.clone().sub(shoulder), dist=axis.length(); axis.normalize();
    const offset=V(0,-1,0).addScaledVector(axis,axis.y).normalize();
    const along=(dist*dist+.121**2-.119**2)/(2*dist);
    const grip=tip.clone().addScaledVector(axis,-along).addScaledVector(offset,Math.sqrt(Math.max(0,.121**2-along**2)));
    M.holdHand(1,grip,work);
    brush.position.copy(palm(M,0)); brush.visible=t>1.63&&t<19.19;
    brush.quaternion.setFromUnitVectors(V(0,1,0),tip.clone().sub(brush.position).normalize());
    beat(A,applause,PI*4*(t-19));
    if(t<1.4||t>=23) for(const p of [M,A]) jump(p,t<1.4?0:23);
    break; }
  case 16:{   /* 12-19 草地野餐：草地音樂會 mode 5 原樣。跳起來鋪墊子、走到墊子上坐下、吃餅乾、吃三明治、舉杯喝飲料、小鳥飛來偷吃草莓、起身跳起收拾。
                 舞台座標＝測試頁座標（墊子在兩人起點前面 .68），需要比較大的空地。 */
    const PK=props.picnic, {mat,cups,sandwiches,dish,cookies}=PK;
    PK.visitor(t-PICNIC_EXTRA); mat.scale.setScalar(W(.55,.98,44.94+PICNIC_EXTRA,45.36+PICNIC_EXTRA)); PK.g.updateMatrixWorld(true);
    const toMat=v=>mat.worldToLocal(stage.localToWorld(v.clone())), toDish=v=>dish.worldToLocal(stage.localToWorld(v.clone()));
    const sitG=(p,s)=>{ const {body,legs,knees,ankles,dress}=p.r;
      if(dress){   // 12-22 Avery：真的坐到墊子上（腿放平、腳跟著地面滑出去），裙子用 vip_skirt.js 自然垂放，不再硬拉長
        const matY=(.012-p.obj.position.y)/p.s, hip=.26+(matY+.074-.26)*s, ank=.057+(matY+.022)*s, a=Math.acos(THREE.MathUtils.clamp((hip-ank)/.203,-1,1));
        body.position.y+=hip-.26;
        legs.forEach((l,i)=>{ l.rotation.x=-a; l.rotation.z=(i?-1:1)*.29*s; knees[i].rotation.x=0; ankles[i].rotation.x=a-.96*s; }); return; }
      body.position.y+=(.051/p.s-.26)*s;
      legs.forEach((l,i)=>{ l.rotation.x=-1.41*s; l.rotation.z=(i?-1:1)*.29*s; knees[i].rotation.x=.25*s; ankles[i].rotation.x=.22*s; });
      };
    const eat=(p,u,c)=>{ const F=(a,b)=>ease(a,b,u), bite=a=>F(a,a+.69)-F(a+1.05,a+1.62);
      const lift=bite(1)+bite(3.2)+bite(5.4), grip=F(0,.9)-F(6.6,7.52);
      hand(p,0,.133-.073*lift,.335+.157*lift,.146+.039*lift,grip);
      p.r.head.rotation.x+=.17*lift+.025*sin(14*u)*grip+.245*sin(PI*F(7.14,7.94))+.135*sin(PI*F(7.94,8.62));
      c.position.copy(palm(p,0)).add(V(-.019,.022+.028*lift,.012));
      c.scale.setScalar(Math.max(.001,F(.36,.86))); c.rotation.z=-.45*lift;
      c.children.forEach((o,i)=>o.visible=u<1.96+i*2.2); };
    for(const [j,p] of [M,A].entries()){
      const d=j?-1:1, s=W(4.52,6.18,42.35+PICNIC_EXTRA,44.23+PICNIC_EXTRA);
      p.obj.rotation.y=d*.32*s;
      const go=E(1.2,4.75), stride=sin(go*6*PI);
      p.obj.position.set(-d*(.229-.032*go),.016*go+.014*Math.abs(stride),-.635+.657*go);
      p.r.legs.forEach((l,i)=>{ l.rotation.x=(i?-1:1)*stride*.44; p.r.rigs[i].arm.rotation.x=(i?1:-1)*stride*.34; });
      if(t<1.4||t>=44.4+PICNIC_EXTRA) jump(p,t<1.4?0:44.4+PICNIC_EXTRA);
      if(s>0) sitG(p,s);
      const u=t-PICNIC_GAP-j*.55, F=(a,b)=>ease(a,b,u), L=(a,b,c,e)=>F(a,b)-F(c,e);
      const du=t-2*PICNIC_GAP-j*.55, DF=(a,b)=>ease(a,b,du), DL=(a,b,c,e)=>DF(a,b)-DF(c,e);
      const nod=(a,f=F)=>.25*sin(PI*f(a,a+.68))+.125*sin(PI*f(a+.67,a+1.22));
      const head=p.r.head, body=p.r.body;
      const sway=.066*sin(2.75*t+j*.48)*s;
      body.rotation.z=sway; body.position.x=.26*sin(sway);
      head.rotation.y=d*.84*DL(25,25.76,26.75,27.31);
      const BW=(a,b,c,d)=>W(a+PICNIC_EXTRA,b+PICNIC_EXTRA,c+PICNIC_EXTRA,d+PICNIC_EXTRA), BE=(a,b)=>E(a+PICNIC_EXTRA,b+PICNIC_EXTRA);
      const follow=BW(33.65,35.4,41.46,42.25);
      head.rotation.y+=follow*((j?.09:.42)-.86*(1-BE(33.78,35.4))+.76*BE(39.4,41.48));
      head.rotation.x+=follow*(.34*BW(34.21,35.53,39.4,41.36)-.12);
      const social=picnicSocial(t,j), chat=social.gaze, laugh=social.laughing;
      // 不轉到完全側面；正在咬或喝時 chat 為零，保留原來的接觸姿勢。
      head.rotation.y+=(d*.45-head.rotation.y)*chat;
      head.rotation.x+=.045*social.talk*sin(4*t+j)+.065*social.listen*sin(3*t+j);
      body.rotation.x=.035*chat;
      head.rotation.y+=(d*.45-head.rotation.y)*social.birdLook*.75;
      head.rotation.x+=.10*social.yummyNod-.16*laugh; head.rotation.z+=d*.055*laugh;
      body.position.y+=.008*laugh*(1-cos(12*t+j*1.7));
      if(social.yummyAge>=0&&social.yummyAge<1.22)p.out.reaction('yummy',social.yummyAge);
      /* 12-23 家長：美味符號多用、同一件事兩個人同一種符號：坐好 → 花、三明治吃完 → 美味、喝完 → 花 */
      for(const [at,kind] of [[6.3,'sun'],[27.7,'yummy'],[35.35,'star'],[40.6,'yummy']]) if(t>=at&&t<at+({sun:2.6,star:1.9}[kind]||1.22))p.out.reaction(kind,t-at);
      if(t>=32.85+PICNIC_EXTRA&&t<34.35+PICNIC_EXTRA)p.out.reaction('ask',t-32.85-PICNIC_EXTRA);   // 12-23 小鳥偷吃草莓：咦？
      if(t>=38.55+PICNIC_EXTRA&&t<39.77+PICNIC_EXTRA)p.out.reaction('laugh',t-38.55-PICNIC_EXTRA);
      if(t>5&&t<15.52) eat(p,t-j*.86-6.68,cookies[j]); else cookies[j].scale.setScalar(.001);
      cookies[j].visible=t>5&&t<15.52;
      const food=sandwiches[j], pick=F(15.92,16.86), lift=L(17,17.82,18.27,18.94)+L(19.1,19.85,20.25,20.88)+L(20.97,21.58,21.94,22.52);
      const lean=L(15.34,15.99,16.11,16.83);
      body.rotation.x=.38*lean+.035*chat;
      head.rotation.x+=.21*lean+.16*lift+nod(22.52);
      if(u>15.31&&u<23.64) hand(p,j,d*(.148-.087*lift),.348-.066*lean+.144*lift,.157+.035*lift,L(15.32,15.96,22.18,23.48));
      food.position.copy(food.userData.home);
      if(pick>0&&u<22.3) food.position.lerp(toDish(palm(p,j).add(V(.013*d,.004+.018*lift,.01))),pick);
      food.rotation.set(-.63*lift,-d*.52*(1-pick),.17*d*(1-pick));
      food.scale.setScalar(Math.max(.001,1-.18*pick-.19*F(18,18.24)-.23*F(20,20.26)-.4*F(21.72,21.96)));
      const cup=cups[j], grip=DL(24.25,25.26,30.48,31.59), sip=DL(27.13,28.02,29.68,30.48), toast=DL(25.23,25.98,26.62,27.18);
      head.rotation.x+=.132*sip+nod(32,DF);
      const reach=DL(23.84,24.45,30.97,31.97);
      if(reach>0){
        hand(p,1-j,-d*(.15-.061*sip-.123*toast),.323+.078*sip+(.146+(j?.045:0))*toast,.153+.031*sip,reach);
        const target=palm(p,1-j).add(V(d*.026,-.042,.018));
        cup.position.copy(cup.userData.home).lerp(toMat(target),grip);
      } else cup.position.copy(cup.userData.home);
      cup.rotation.set(-.19*sip,PI,d*.08*toast,'YXZ');
      cup.scale.setScalar(j?.69:.81);
      if(sip>0){
        p.apply(); head.updateWorldMatrix(true,false);
        const mouth=stage.worldToLocal(head.localToWorld(V(0,j?-.067:-.094,.228)));
        const tipOffset=V(-d*.038,.187,0).multiplyScalar(cup.scale.x).applyQuaternion(cup.quaternion);
        const atLip=mouth.sub(tipOffset), hold=atLip.clone().add(V(-d*.027,.049,-.018));
        p.holdHand(-d,hold,sip);
        cup.position.lerp(toMat(atLip),sip);
      }
      if(p.r.dress&&s>0) p.r.legs.forEach(l=>{ l.rotation.x-=body.rotation.x; });   // 彎腰時腿留在墊子上，不跟著上身往下沉
      if(p.r.dress){ if(s>0) (p.skirt??=createSkirt(p.r.dress)).drape({body,legs:p.r.legs,knees:p.r.knees,sit:s,t,ground:(.012-p.obj.position.y)/p.s*Math.min(1,s*4)}); else p.skirt?.restore(); }
    }
    break; }
  default:
    for(const [j,p] of [M,A].entries()){
      const sign=j?-1:1, h=p.r.head;
      if(mode<=6){ h.rotation.y=sign*.76*k; h.rotation.x=(j?-.18:.18)*k+(mode===6?.27*k*(1-cos(4*PI*E(.55,2.4)))/2:0); h.rotation.z=sign*.09*k; }
      if(mode===7){
        const {body,legs}=p.r, waist=.315, wave=4*PI*(t-.09*j)/D, a=(j?.122:.106)*sin(wave)*k;
        body.rotation.z=a; body.position.set(waist*sin(a),waist*(1-cos(a)),0);
        legs.forEach((leg,i)=>{ leg.position.copy(p.hips[i]).sub(body.position).applyAxisAngle(V(0,0,1),-a); leg.rotation.z=-a; });
        h.rotation.z=.038*k*sin(wave-.43)-.52*a;
      }
      if(mode===8) clap(p,6*PI*t/D);
      if(mode===9){
        const joined=E(.18,1.1), swing=sin(2*PI*(t-1.08)/1.32)*W(1.05,1.41,2.39,2.88), look=E(2.52+.12*j,3.21+.12*j);
        p.obj.rotation.y=sign*.09; p.obj.position.x=-sign*(.164-.027*E(0,.85));
        h.rotation.set((j?-.19:.19)*look,sign*1.04*look,sign*.068*E(3.13,3.65));
        p.holdHand(sign,V(0,.186+.014*swing*swing,.024+.055*swing),joined);
      }
    }
  }
}
