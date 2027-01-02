/* Winston City 市長與 Avery：午後花園 V6 四個動作（家長 12-17 定案，照原樣搬進遊戲，不重新設計、不簡化）。
   原始碼：GitHub 分支 vip-actions 的 vip-actions/garden/src/garden.js（原版 415086e2ee9a2c608eb4ebb52ef645f5db1cf0ba）。
   動作名稱（路線檔 stay 的 act）：feedBird＝Avery 餵鳥；hula＝草裙舞（市長、Avery 各自跳）；batSwing＝市長揮棒。三個都是 12 秒固定長度。
   分類：一般動作（pool:'general'）。另一個人 12 秒站著拍手、看向做動作的人（vip_common.js 的 clapWatch）。
   搬動的原則：公式、數字、時間點和 garden.js 一樣；只改「接到遊戲的地方」——
   ① 小鳥放在 out.obj 底下（原本放在場景），位置用人物座標算，所以人物轉向、在別棟建築都對；
   ② 跳起來改成移動 inner（原本移動整個 obj，遊戲裡 obj 的位置歸路線程式管）；
   ③ 換衣服用貼圖標記 userData.vipTag（原本用圖檔名）。 */
import * as THREE from 'three';
import { installDribble, dribbleFace, dribbleFx, DRIBBLE_SECONDS, DRIBBLE_PROUD } from './vip_dribble.js?v=astro0102u';   // 12-22 市長運球
import { installBlocks, blocksFace, blocksFx, BLOCKS_SECONDS } from './vip_blocks.js?v=astro0102u';   // 12-22 Avery 堆木星積木
import { HOP, hopMap, hopShape, hopSeconds, HOP_HAND, hopArm } from './vip_hop.js?v=m1224x';   // 12-23 道具出現、收走時人跳一下
export { DRIBBLE_SECONDS, BLOCKS_SECONDS };
export const SOLO_SECONDS={bunny:hopSeconds('bunny'),trike:hopSeconds('trike'),splash:hopSeconds('splash')};

const {sin,cos,PI}=Math, V=(...p)=>new THREE.Vector3(...p), ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const sphere=new THREE.SphereGeometry(1,16,12), mats=new Map();
const leaf=[0x74b780,0x519974,0x9acc79], pink=[0xff8666,0xfff8df,0xffb5a6];
import { installFeed, feedFace, feedFx, FEED_SECONDS } from './vip_feed.js?v=astro0102u';
import { installBunny, bunnyFace, bunnyFx } from './vip_bunny.js?v=astro0102u';
import { installTrike, trikeFace, trikeFx } from './vip_trike.js?v=astro0102u';
import { installSplash, splashFace, splashFx } from './vip_splash.js?v=astro0102u';
import { faceAt, playFx, fxTables } from './vip_act_fx.js?v=astro0102u';   // 12-22 Avery 餵鳥 40 秒版
import { installSupportProps } from './vip_support_props.js?v=astro0102u';
import { IX, SPL, SPL_ADD, splWarp } from './vip_ix.js?v=s1';
import { installSupport, mateFx, mateFace } from './vip_support.js?v=s1';
export const V6_ACTS=new Set(['support','feedBird','hula','batSwing','feedHelp','pretendPitch','dribble','blocks','bunny','trike','splash']);
const SOLO40={bunny:[bunnyFace,bunnyFx],trike:[trikeFace,trikeFx],splash:[splashFace,splashFx]};   // 12-22 Avery 單人 40 秒新動作   // 12-18 feedHelp：餵鳥時市長幫 Avery 拿飼料袋（新動作）
const V6P={};   // 12-18：市長、Avery 互相看得到（餵鳥時市長要知道小鳥和 Avery 的手在哪）
const clampN=THREE.MathUtils.clamp;
const angTo=(a,b,k)=>{ const d=((b-a+PI)%(2*PI)+2*PI)%(2*PI)-PI; return a+d*k; };
const yawOf=o=>new THREE.Euler().setFromQuaternion(o.getWorldQuaternion(new THREE.Quaternion()),'YXZ').y;
export const V6_SECONDS=12;
export const HULA_SECONDS=38;
export const PITCH_SECONDS=hopSeconds('pretendPitch');   // 12-22 家長：重做（選球 → 連投兩球 → 再選球 → 投最後一球），以動作自然為主
/* 12-19 16:31 家長：餵鳥加長——小鳥吃完先飛到 Avery 眼前偏前上方、繞三圈，再飛走，Avery 揮手說拜拜（原本 12 秒） */
export { FEED_SECONDS };   // 12-22 家長：40 秒版在 vip_feed.js；下面舊的 17 秒寫法留著參考，不再播放
/* 12-19 10:03 家長：揮棒改成揮兩次再收棒 → 揮棒那一段（2.95 秒握好棒～9.32 秒回到握棒姿勢，一模一樣的一輪）做兩次，其他時間點都不動；總長 12＋6.37＝18.37 秒 */
/* 12-24 16:15 家長：揮棒一開始、投球有點慢 → 這幾段整體快一點（手、頭、道具、符號一起快）。[從, 到, 幾倍]，用分鏡原本的秒數；其他時間照原速。標準見 docs/動作自檢標準.md「速度」 */
const TEMPO={batSwing:[[1.5,5.0,1.5],[6.3,9.3,1.5],[9.3,11.4,1.45],[20.1,21.9,.70]], pretendPitch:[[1.5,8.3,1.4],[8.3,45.0,1.25]]};
const tempo=(act,el)=>{ let k=1; for(const [a,b,r] of TEMPO[act]||[]) k+=(r-1)*(THREE.MathUtils.smoothstep(el,a-.15,a+.15)-THREE.MathUtils.smoothstep(el,b-.15,b+.15)); return k; };
/* 分鏡秒數 → 真的演幾秒 */
export const realSeconds=(act,sec)=>{ let n=0; for(let t=.005;t<sec;t+=.01) n+=.01/tempo(act,t); return +n.toFixed(1); };
export const BAT_LOOP=9.32-2.95, BAT_SECONDS=36;   // 12-22 家長：40 秒，揮三次（第三次全壘打）

function group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; }
function oval(p,c,x,y,z,a,b=a,d=a,geo=sphere){
  if(!mats.has(c)) mats.set(c,c.isMaterial?c:new THREE.MeshStandardMaterial({color:c}));
  const o=new THREE.Mesh(geo,mats.get(c)); o.scale.set(a,b,d); o.position.set(x,y,z); p.add(o); return o; }
function flower(p,x,y,z,s,c){ const g=group(p,x,y,z);
  for(let j=0;j<5;j++){ const a=j*1.257; oval(g,c,s*sin(a),s*cos(a),0,s*.78,s,s*.54).rotation.z=-a; }
  oval(g,0xffc34b,0,0,s*.4,s*.68); return g; }
/* perf.js 不要把這些道具合併掉 */
const keepAll=o=>o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; });

const PITCH_FACES=[[0,'normal'],[5.4,'smile'],[7.0,'normal'],[13.0,'smile'],[15.0,'normal'],[23.0,'smile'],[25.4,'normal'],[29.6,'smile'],[31.0,'normal'],[37.2,'singOpen'],[38.8,'laugh'],[40.4,'proudSmile']];
const PITCH_FX=fxTables.pretendPitch=[[13.1,'flower',null,3],[23.1,'flower',null,3],[29.3,'idea',[]],[37.3,'exclaim',[]]];   // 41 起是得意星光（proudJoy 自己會出星星）
const BAT_FACES=[[0,'normal'],[12.3,'singOpen'],[13.9,'normal'],[15.75,'laugh'],[17.5,'smile'],[20.1,'singOpen'],[21.2,'smile'],[24.6,'laugh'],[25.8,'smile'],[27.15,'laugh'],[29.4,'smile'],[30.0,'proudSmile'],[35.0,'normal']];
const BAT_FX=fxTables.batSwing=[[12.35,'exclaim',[]],[20.7,'flower',null,3],[27.3,'joystar',[]],[31.0,'star']]   /* 20.7 會改成真正踩到一壘的那一刻 */;
/* ctx：{avery, body, head, legs, knees, ankles, rigs, dress, poseHand（V6 版手臂，三個動作專用）} */
export function installV6(out,ctx){
  const {avery,body,head:h,legs,knees,ankles,rigs,dress,poseHand}=ctx;
  out.actBody=body;   // 12-24 鏡頭跟著真正的身體走（騎車、運球時人會離開原本的站點）
  const inner=out.obj.children[0];            // wrapUp 裡縮小的那層；跳起來移動它
  let costume=null, hula=null, hand=null, feed=null, grains=null, bird=null, chest=null, bhead=null, wings=null, bat=null, sparks=null, up=null;
  let bag=null, pour=null, lastBird=null;
  V6P[avery?'avery':'mayor']=out;
  /* 頭轉向世界座標的某一點（w＝轉過去的程度）：頭的上下、左右，各有上限 */
  function look(target,w,yMax=1.25,pMax=.62){ if(!target||w<=.001) return;
    const par=h.parent; par.updateMatrixWorld(true);
    const l=par.worldToLocal(target.clone()).sub(h.position);
    const yaw=clampN(Math.atan2(l.x,l.z),-yMax,yMax), pit=clampN(-Math.atan2(l.y,Math.hypot(l.x,l.z)),-.6,pMax);
    h.rotation.x+=(pit-h.rotation.x)*w; h.rotation.y+=(yaw-h.rotation.y)*w; h.rotation.z*=1-w; }
  const headW=()=>h.localToWorld(V(0,.12,.05));
  out.v6State=()=>({cur,el,ixI,ixU,headW,palmW:()=>rigs[1].palm.getWorldPosition(V()),feedW:()=>feed?feed.getWorldPosition(V()):rigs[1].palm.getWorldPosition(V()),
    birdW:()=>bird&&bird.visible?bird.getWorldPosition(V()).add(V(0,.02,0)):lastBird,fwd:()=>V(0,0,1).transformDirection(out.obj.matrixWorld).setY(0).normalize()});

  /* ---------- 換衣服（草裙舞）：garden.js 的 costume 清單，改用貼圖標記找衣服 ---------- */
  function findCostume(){
    costume=[];
    out.obj.traverse(o=>{
      const m=o.material;
      if(o.userData.averySleeve){ const alt=m.clone(); alt.color.set(0xff7048); costume.push([o,m,alt]); return; }
      const tag=m?.map?.userData?.vipTag;
      if(!tag||!['dress','cotton','print','legs','waist'].includes(tag)) return;
      const holiday=m.clone(); holiday.bumpMap=null;
      if(tag==='print') holiday.visible=false;
      else if(tag==='legs'||tag==='waist'){ holiday.map=null; holiday.color.set(0xe6bc7c); }
      else{ holiday.map=null; holiday.color.set(avery?0xff7048:0x28a8a0); }
      costume.push([o,m,holiday]);
    });
  }
  function buildHula(){
    findCostume();
    const g=hula=group(body), sk=group(g,0,.36,0); hula.sk=sk; hula.fronds=[];
    for(let i=0;i<32;i++){ const a=i*PI/16, k=group(sk,.136*sin(a),0,.136*cos(a)); k.rotation.y=a; const l=group(k); hula.fronds.push(l);
      oval(l,[0x388460,0x75bd65,0x4ca359,0xb7d958][i%4],0,-.115,0,.032,.134,.012); }
    oval(sk,0xfdb949,0,0,0,.158,.028,.158);
    for(let i=0;i<9;i++){ const a=(i-4)*.345, slim=(out.slim||0)*THREE.MathUtils.smoothstep(.502-.088*cos(a),.32,.45), x=.067*sin(a)*(1-slim), y=.502-.088*cos(a), radius=(avery?.108:.113)+.018*cos(a);
      flower(g,x,y,Math.sqrt(radius*radius-x*x)*(avery?1:.8)*(1-.6*slim)+.008,.0115,pink[i%3]).rotation.y=.46*sin(a); }
    flower(sk,.09,0,.134,.024,0xff7456);
    keepAll(g); g.visible=false;
  }
  function changeClothes(on){
    hula.visible=on;
    for(const [o,base,alt] of costume) o.material=on?alt:base;
  }

  /* ---------- Avery 餵鳥的小米和小鳥 ---------- */
  function buildBird(){
    const palm=rigs[1].palm;
    hand=group(palm); feed=group(hand);
    grains=Array.from({length:6},(_,i)=>oval(feed,0xffc821,.014*cos(i*2.4),.043,.002+.012*sin(i*2.4),.008,.006,.009));
    bird=group(out.obj); chest=group(bird,0,.04,0); bhead=group(chest,0,.022,.025); wings=[];
    oval(chest,0x478bbe,0,0,0,.034,.033,.052); oval(chest,0xffe6a3,0,-.006,.014,.031,.029,.04);
    oval(bhead,0x539dcc,0,0,0,.034,.033,.034); oval(bhead,0xffeed0,0,-.009,.012,.032,.023,.026);
    oval(bhead,0xf79c30,0,-.005,.041,.009,.022,.009,new THREE.ConeGeometry(1,1,10)).rotation.x=PI/2;
    for(const s of [-1,1]){
      oval(bhead,0x202c42,.022*s,.003,.025,.006); oval(bhead,0xffffff,.024*s,.005,.029,.002);
      oval(chest,0x255985,s*.009,.006,-.052,.012,.008,.044).rotation.x=.24;
      const wing=group(chest,.027*s,.009,-.006); wings.push(wing); oval(wing,0x276e9e,.033*s,0,0,.045,.009,.025);
      for(let i=0;i<3;i++) oval(wing,0x529dce,.061*s,0,-.02+i*.015,.03,.006,.009);
      oval(bird,0xe99838,s*.012,.012,0,.003,.013,.003); oval(bird,0xe99838,s*.012,.003,.003,.004,.003,.012); }
    bird.scale.setScalar(.58);
    keepAll(hand); keepAll(bird); hand.visible=false; bird.visible=false;
  }
  /* ---------- 市長的球棒和火花 ---------- */
  function buildBat(){
    sparks=group(body);
    for(let i=0;i<9;i++) oval(sparks,i%2?0xffbd37:0xfff5ad,0,0,0,.011,.028,.011,new THREE.OctahedronGeometry(1));
    bat=group(body);
    const barrel=new THREE.LatheGeometry([[0,-.1],[.023,-.1],[.024,-.09],[.015,-.085],[.015,.087],[.018,.14],[.032,.26],[.036,.36],[.036,.421],[.032,.43],[0,.432]].map(v=>new THREE.Vector2(...v)),24);
    oval(bat,0xe5a75c,0,0,0,1,1,1,barrel);
    const band=(y,r,len,color)=>oval(bat,color,0,y,0,1,1,1,new THREE.CylinderGeometry(r,r,len,20));
    band(-.004,.016,.16,0x244c57); band(.354,.0369,.026,0xb84032); band(.382,.037,.012,0xffefcb); band(-.094,.025,.014,0x234758);
    out.handProps=[bat,sparks]; keepAll(sparks); keepAll(bat); bat.visible=false; sparks.visible=false;
    up=V(0,1,0);
  }

  /* ---------- 揮棒（garden.js 的 baseball，座標點一個數字都沒動） ---------- */
  function baseball(t){
    const E=(a,b)=>ease(a,b,t), out_=E(.12,1.06)-E(11.16,11.92), grip=E(2.38,2.96)-E(9.39,10.1), ready=E(2.85,3.7)-E(8.25,9.32), load=E(4.03,4.86)-E(5.1,5.58), step=E(4.6,5.23)-E(8.05,8.85), lift=E(4.29,4.81)-E(4.88,5.21)+E(7.96,8.21)-E(8.33,8.85);
    const hip=E(5.09,5.69)-E(7.1,8.26), turn=E(5.24,5.94)-E(7,8.3), finish=E(5.77,6.43)-E(6.94,8.42), yaw=-.39*ready-.21*load+1.49*turn;
    body.rotation.y=yaw; body.position.x=-.035*load+.042*hip; body.position.y=-.035*grip-.011*load+.009*finish;
    h.rotation.y=1.05*ready-yaw*.88; h.rotation.x=.07*ready; h.rotation.z=0;
    legs.forEach((leg,i)=>{
      const side=i?-1:1, shift=.064*side, ang=-.17*ready+.91*hip;
      const hx=shift*cos(ang), hz=-shift*sin(ang);
      leg.position.set(hx*cos(yaw)-hz*sin(yaw),.26,hx*sin(yaw)+hz*cos(yaw));
      const dx=side*(.064+.026*grip)+(i?0:.05*step)-hx-body.position.x, dy=-.203-body.position.y+(i?.014*hip:.046*lift), dz=-hz;
      const vec=V(dx,dy,dz), d=vec.length(), axis=vec.normalize(), fwd=V(sin(ang),0,cos(ang));
      fwd.addScaledVector(axis,-axis.dot(fwd)).normalize();
      const a=THREE.MathUtils.clamp((d*d+.12**2-.083**2)/(2*d),0,.12), thigh=axis.clone().multiplyScalar(a).addScaledVector(fwd,Math.sqrt(.12**2-a*a)), lower=axis.multiplyScalar(d).sub(thigh), down=V(0,-1,0);
      const world=new THREE.Quaternion().setFromUnitVectors(down,thigh.normalize()), shin=new THREE.Quaternion().setFromUnitVectors(down,lower.normalize());
      leg.quaternion.copy(body.quaternion).invert().multiply(world); knees[i].quaternion.copy(world).invert().multiply(shin);
      ankles[i].quaternion.copy(shin).invert().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(i?.31*hip:0,i?.94*hip:.38*step,0,'YXZ')));
    });
    const u=t>9.32?Math.max(.2,2.95-(t-9.32)*1.08):t;
    const points=[
      [0,-.184,.429,.17,-.31,.94,.12],
      [1.08,-.184,.429,.17,-.31,.94,.12],
      [1.65,-.198,.454,.176,-.49,.84,.21],
      [2.17,-.179,.395,.18,-.92,.35,.24],
      [2.95,0,.411,.142,-.74,.28,.68],
      [3.7,-.026,.476,.156,-.79,.573,.23],
      [4.91,-.035,.49,.143,-.77,.59,.24],
      [5.23,-.035,.487,.145,-.82,.52,.22],
      [5.48,-.024,.442,.152,-.946,.23,.31],
      [5.72,0,.404,.155,-.58,-.145,.80],
      [5.92,.024,.423,.156,.04,-.06,1],
      [6.4,.021,.487,.151,.79,.48,.29],
      [6.95,.021,.487,.151,.79,.48,.29],
      [7.68,.01,.407,.15,.14,.18,.97],
      [8.38,0,.39,.149,-.57,.09,.82],
      [9.32,0,.411,.142,-.74,.28,.68]];
    let j=points.findIndex(v=>v[0]>=u); j=Math.max(1,j);
    let a=points[j-1], z=points[j], mix=(u-a[0])/(z[0]-a[0]);
    let arr=a.map((v,k)=>{ const hh=z[0]-a[0], prev=points[j-2]||a, nxt=points[j+1]||z;
      return v+(z[k]-v)*mix*mix*(3-2*mix)+hh*mix*(1-mix)*((1-mix)*(z[k]-prev[k])/(z[0]-prev[0])-mix*(nxt[k]-v)/(nxt[0]-a[0])); });
    let center=V(...arr.slice(1,4)), axis=V(...arr.slice(4)).normalize();
    const appear=E(1.24,1.52)-E(10.55,10.83);
    bat.visible=appear>0; bat.scale.setScalar(appear);
    sparks.visible=appear>0&&appear<1;
    sparks.children.forEach((o,i)=>{ let a=i*2.4, r=.045+.095*appear; o.position.set(r*cos(a),r*sin(a),.045); o.rotation.z=a; o.scale.set(.012,.027,.012).multiplyScalar(sin(PI*appear)); });
    bat.quaternion.setFromUnitVectors(up,axis);
    // Keep both grips on a single handle within both reach spheres.
    if(grip>.001){
      let goal=center.clone();
      for(let n=0;n<6;n++) for(let i=0;i<2;i++){
        const base=rigs[i].arm.position.clone().addScaledVector(axis,i?-.035:.035);
        goal.sub(base).clampLength(0,.215).add(base);
      }
      center.lerp(goal,grip);
    }
    const top=center.clone().addScaledVector(axis,.035), bottom=center.clone().addScaledVector(axis,-.035);
    poseHand(rigs[1],top,out_,true); poseHand(rigs[0],bottom,grip,true);
    const actual=body.worldToLocal(rigs[1].palm.getWorldPosition(V()));
    sparks.position.copy(actual); bat.position.copy(actual).addScaledVector(axis,-.035*appear);
  }

  /* 12-23 20:02 家長：跑壘像空跑、缺少手放眼睛上看球、丟棒不像全壘打 → 重做後半段。
     0～12 照舊（.7 秒跳一下，球棒和壘包出現）→ 12.35 打中、整個人定住 → 13～16 單手舉起球棒指著飛出去的球（手放眼睛上面碰不到），球在天上閃一下不見
     → 16～17.6 單手把球棒往旁邊高高甩出去，轉兩圈落地 → 18～27 跑一圈真的壘包（一壘握拳、二壘飛機手、三壘揮手）→ 兩腳跳回本壘 → 得意 → 跳一下收走。
     12-24 15:35 家長：要四個壘包（本壘＋一二三壘）都看得到、靠近一點，不要碰到花台 → 原本距離多放大了 1.8 倍，二壘跑進花台。
     改成一個圓：FLD＝[圓的半徑, 圓心在本壘的哪個方向（度，0＝朝鏡頭、90＝右、180＝後面）]，每個站點一組，寫在 visits/stations.js 的 BAT_FIELD，量過整圈都沒有東西。逆時針跑，和真的棒球一樣。 */
  const BYAW=.62, HIT=12.35, WATCH=13.05, TOSS=16.72, RUN0=17.95, RUN1=27.2, HOP2=34.2;
  let field=null, FLD=[.44,180], lapAt, SPD, AT, CYCLE; const RAMP=.8;
  function setField(F){ FLD=F; const [r,deg]=F, d0=deg*PI/180, cx=r*sin(d0), cz=r*cos(d0), a0=Math.atan2(-cz,-cx), L=2*PI*r;
    lapAt=d=>{ d=clampN(d,0,L); const a=a0-d/r; return {x:cx+r*cos(a),z:cz+r*sin(a),yaw:d0-PI/2+d/r}; };   // yaw：一路加上去，跑一圈剛好多 360 度
    lapAt.L=L; lapAt.base=[.25,.5,.75].map(k=>L*k); SPD=L/(RUN1-RUN0-RAMP/2); AT=lapAt.base.map(runT); CYCLE=SPD*1.0;   // CYCLE＝跑兩步前進多少，一秒兩步，腳才不會打滑
    BAT_FX[1][0]=AT[0]-.05; if(field) placeBags(); }
  const runD=el=>{ const u=clampN(el-RUN0,0,RUN1-RUN0); return SPD*(u<RAMP?u*u/(2*RAMP):u-RAMP/2); }, runT=d=>RUN0+(d<SPD*RAMP/2?Math.sqrt(2*RAMP*d/SPD):d/SPD+RAMP/2);
  function batTime(el){ if(el<9.32) return el; if(el<12.97) return 2.95+el-9.32; return 6.6; }
  setField(FLD);
  let loose=null, tossQ=null, tossP=null, snapB=null;
  const jointsB=()=>[body,h,...legs,...knees,...ankles,...rigs.flatMap(r=>[r.arm,r.palm,r.forearm,r.upper].filter(Boolean))];
  function makeField(){ const g=group(out.obj), M=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o}), white=M(0xfffdf6), rim=M(0xc98d55);
    const bag=new THREE.Shape(), r=.018, q=.062; bag.moveTo(-q+r,-q); bag.lineTo(q-r,-q); bag.quadraticCurveTo(q,-q,q,-q+r); bag.lineTo(q,q-r); bag.quadraticCurveTo(q,q,q-r,q); bag.lineTo(-q+r,q); bag.quadraticCurveTo(-q,q,-q,q-r); bag.lineTo(-q,-q+r); bag.quadraticCurveTo(-q,-q,-q+r,-q);
    const home=new THREE.Shape(); [[-.075,.055],[.075,.055],[.075,-.015],[0,-.085],[-.075,-.015]].forEach(([x,y],i)=>home[i?'lineTo':'moveTo'](x,y));
    const put=(sh,dep,x,z,ry)=>{ const o=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:dep,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:3,curveSegments:6}),white); o.rotation.set(-PI/2,0,ry); o.position.set(x,.008,z); o.receiveShadow=true; const w=group(g); w.add(o); const e=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.004,bevelEnabled:true,bevelSize:.020,bevelThickness:.003,bevelSegments:2,curveSegments:6}),rim); e.rotation.copy(o.rotation); e.position.set(x,.003,z); e.receiveShadow=true; w.add(e); return w; };
    const bags=[put(home,.006,0,0,0),...[0,1,2].map(()=>put(bag,.020,0,0,0))];
    const dust=Array.from({length:9},()=>{ const d=group(g); d.m=M(0xe9dcc4,{transparent:true,opacity:.6,depthWrite:false}); d.b=[0,1,2].map(i=>{ const o=new THREE.Mesh(new THREE.SphereGeometry(1,12,9),d.m); d.add(o); return o; }); return d; });
    const ball=new THREE.Mesh(new THREE.SphereGeometry(.036,18,14),M(0xfffdf6,{emissive:0xfff6dd,emissiveIntensity:.25})); g.add(ball); const seam=new THREE.Mesh(new THREE.TorusGeometry(.0365,.0035,6,28),M(0xd8433c)); ball.add(seam);
    const wink=group(g), wm=new THREE.MeshBasicMaterial({color:0xfff2b0,transparent:true,depthWrite:false,side:THREE.DoubleSide}), st=new THREE.Shape(); for(let i=0;i<8;i++){ const a=i*PI/4, rr=i%2?.16:1; st[i?'lineTo':'moveTo'](rr*sin(a),rr*cos(a)); } wink.add(new THREE.Mesh(new THREE.ShapeGeometry(st),wm)); wink.m=wm;
    keepAll(g); g.traverse(o=>{ o.userData.noRay=true; }); return {g,bags,dust,ball,wink}; }
  function placeBags(){ field.bags.forEach((b,i)=>{ if(!i) return; const p=lapAt(lapAt.base[i-1]); b.position.set(p.x,0,p.z); b.rotation.y=p.yaw+PI/4; }); }
  /* 球：打中後往右上方越飛越遠、越來越小，15.75 秒在天上閃一下不見 */
  const ballAt=el=>{ const u=clampN((el-HIT)/3.4,0,1), k=1-(1-u)**1.7; return V(.10+2.35*k,.46+2.75*k-.55*k*k,.32-.55*k); };
  function fieldStep(el){ if(!field){ field=makeField(); placeBags(); } const {bags,dust,ball,wink,g}=field; g.visible=true; const on=ease(1.02,1.42,el)-ease(HOP2+.50,HOP2+.78,el);
    bags.forEach((b,i)=>{ b.visible=on>.002; const hit=i?clampN((el-AT[i-1])/.3,0,1):clampN((el-RUN1)/.35,0,1), sq=hit>0&&hit<1?sin(PI*hit):0; b.scale.set(on*(1+.10*sq),Math.max(.001,on*(1-.35*sq)),on*(1+.10*sq)); });
    const u=clampN((el-HIT)/3.4,0,1); ball.visible=el>HIT&&u<1; ball.position.copy(ballAt(el)); ball.scale.setScalar(1-.72*u); ball.rotation.set(el*14,el*3,0);
    const w=(el-HIT-3.32)/.62; wink.visible=w>0&&w<1; if(wink.visible){ wink.position.copy(ballAt(99)); wink.scale.setScalar(.150*sin(PI*w)+.001); wink.rotation.z=1.1*w; wink.m.opacity=Math.min(1,3*(1-w)); }
    /* 腳踩到的地方揚起一點灰塵；最後兩腳落地大一點 */
    const n=Math.floor(runD(el)/(CYCLE/2)); dust.forEach((d,i)=>{ const land=i===8, k=n-i, d0=k*CYCLE/2, t0=land?RUN1+.02:runT(d0), a=(el-t0)/(land?.75:.55); d.visible=land?a>0&&a<1:k>0&&a>0&&a<1&&d0<lapAt.L-.40; if(!d.visible) return; const p=land?{x:0,z:0}:lapAt(d0), y=p.yaw||0, R=land?.050:.030;
      d.position.set(p.x-.05*sin(y),0,p.z-.05*cos(y)); d.m.opacity=.62*(1-a)**1.3; d.b.forEach((o,q)=>{ const an=q*2.1+k*1.3, s=land?.17:.055; o.position.set(cos(an)*s*(.35+a),.022+.050*a+.012*q,sin(an)*s*(.35+a)); o.scale.setScalar(R*(.55+.75*a)*(1-.16*q)); }); }); }
  /* 右手（rigs[0]）單手拿棒：下垂 → 往旁邊、往上一甩 */
  const oneHand=el=>{ const down=V(.185,.285,.075), back=V(.150,.300,.130), top=V(.262,.560,.060), a=ease(16.05,16.38,el), b=ease(16.42,TOSS+.04,el); return down.lerp(V(.232,.535,.130),aimK(el)).lerp(back,a).lerp(top,b); }, aimK=el=>ease(13.25,13.85,el)-ease(15.75,16.15,el);
  function batting(el){ const F=(a,b,c,d)=>ease(a,b,el)-ease(c,d,el); fieldStep(el);
    const j0=clampN((el-.72)/.66,0,1);
    if(el<WATCH){ baseball(batTime(el)); inner.position.set(0,j0>0&&j0<1?.52*j0*(1-j0):0,0); 
      /* 12-24 15:35 家長：揮棒的手有問題 → 整個人（連腳、球棒）側過來面對投手，頭就不用轉那麼多；手和球棒不會分開 */
      const by=BYAW*ease(.80,1.30,el); inner.rotation.y=by; h.rotation.y-=by*.9; if(loose) loose.visible=false;   // 開始跳一下，球棒、壘包出現
      const wag=F(9.7,9.95,10.3,10.6); if(wag>.001) bat.rotateZ(.10*sin(el*22)*wag);
      snapB=[...jointsB(),bat].map(o=>[o,o.position.clone(),o.quaternion.clone(),o.scale.clone()]); tossQ=null; return; }
    if(!loose){ loose=bat.clone(true); keepAll(loose); out.obj.add(loose); }
    sparks.visible=false;
    body.rotation.set(0,0,0); body.position.set(0,0,0); h.rotation.set(0,0,0); legs.forEach((l,i)=>{ l.position.copy(pitchHips[i]); l.rotation.set(0,0,0); knees[i].rotation.set(0,0,0); ankles[i].rotation.set(0,0,0); });
    const d=runD(el), P=lapAt(d), run=ease(RUN0-.05,RUN0+.5,el)*(1-ease(RUN1-.50,RUN1-.36,el)), jH=clampN((el-(RUN1-.62))/.62,0,1), jE=clampN((el-HOP2-.32)/.66,0,1), hop=jH<1&&jH>0?4*jH*(1-jH):0, hopE=jE<1&&jE>0?4*jE*(1-jE):0;
    /* 面向：看球（轉向右邊）→ 甩棒轉回前面 → 跑（切線方向）→ 本壘那一跳在空中轉回正面 */
    const y=P.yaw; let yaw=BYAW*(1-ease(16.0,16.55,el))+.12*F(WATCH,WATCH+.8,16.0,16.55); yaw=lerpN(yaw,y,ease(RUN0-.45,RUN0+.55,el)); yaw=lerpN(yaw,2*PI,ease(RUN1-.85,RUN1-.02,el)); if(el>RUN1) yaw=0;
    inner.position.set(P.x,.17*hop+.13*hopE,P.z); inner.rotation.y=yaw; if(el>=RUN1) inner.position.x=inner.position.z=0;
    /* 轉身時腳踏步 */
    const st=F(WATCH,WATCH+.15,WATCH+.7,WATCH+.85)+F(15.98,16.1,16.45,16.58)+F(RUN0-.42,RUN0-.3,RUN0-.05,RUN0+.1); if(st>.001) legs.forEach((l,i)=>{ const q=Math.max(0,sin(el*13+(i?PI:0)))*st; l.rotation.x-=.30*q; knees[i].rotation.x+=.60*q; ankles[i].rotation.x-=.30*q; });
    if(run>.001){ const ph=2*PI*d/CYCLE, fly=Math.max(0,(-cos(2*ph)-.50)/.50); out.jogPose(ph,run,CYCLE); inner.position.y+=.040*fly*run; body.rotation.x+=.05*run; h.rotation.x-=.05*run; }
    if(hop>0||hopE>0) legs.forEach((l,i)=>{ const q=hop+.7*hopE; l.rotation.x-=.42*q; knees[i].rotation.x+=.78*q; });
    const sink=F(RUN1-.02,RUN1+.10,RUN1+.14,RUN1+.42); if(sink>.001){ const b=.55*sink; body.position.y-=.203*(1-cos(b)); legs.forEach((l,i)=>{ l.rotation.x-=b; knees[i].rotation.x+=2*b; ankles[i].rotation.x-=b; }); }
    /* 看球：手放眼睛上面試過三個位置，頭大手短碰不到 → 單手舉起球棒，一直指著飛出去的球，另一手叉腰，抬頭跟著球 */
    const shade=F(13.25,13.85,15.85,16.25), hold=ease(WATCH,WATCH+.45,el)*(1-ease(17.35,17.85,el)); body.rotation.x-=.07*F(13.4,14.0,15.8,16.3);
    if(shade>.001) poseHand(rigs[1],V(-.172,.300,.045),shade,true,V(-1.2,-.10,-.75));   // 另一手叉腰
    if(hold>.001) poseHand(rigs[0],oneHand(el),hold,true);
    out.obj.updateMatrixWorld(true);
    const eyeW=F(13.3,13.9,16.0,16.5); if(eyeW>.001){ look(out.obj.localToWorld(ballAt(Math.min(el,HIT+3.4))),eyeW*.9,.72,.3); }
    const eyeB=F(TOSS+.05,TOSS+.25,17.4,17.8); if(eyeB>.001&&tossQ) look(loose.getWorldPosition(V()),eyeB*.55,.8,.3);
    /* 球棒：手上 → 離手往上翻兩圈 → 落在右邊、彈一下、躺平 */
    if(el<TOSS){ tossQ=null; loose.visible=false; bat.visible=true; bat.scale.setScalar(1); const p=body.worldToLocal(rigs[0].palm.getWorldPosition(V())), a=ease(16.05,16.38,el), b=ease(16.42,TOSS+.04,el), ax=V(.34,-.90,.30).normalize().lerp(body.worldToLocal(out.obj.localToWorld(ballAt(el))).sub(p).normalize(),aimK(el)).lerp(V(.10,-.75,.75),a).lerp(V(.80,.55,.12),b).normalize(), q=new THREE.Quaternion().setFromUnitVectors(up,ax); bat.quaternion.copy(q); bat.position.copy(p).addScaledVector(ax,-.030).addScaledVector(ax,.092);   /* 單手握在最下面，握把才不會從手腕穿出來 */
     
      const k=ease(WATCH,WATCH+.45,el), s=snapB?.at(-1); if(k<1&&s){ bat.position.lerpVectors(s[1],bat.position.clone(),k); bat.quaternion.copy(s[2].clone().slerp(q,k)); } }
    else { bat.visible=false; if(!tossQ){ const p=V(.262+.02,.560,.060).addScaledVector(V(.80,.55,.12).normalize(),.062); tossP=p; tossQ=new THREE.Quaternion().setFromUnitVectors(up,V(.80,.55,.12).normalize()); loose.userData.s=1; }
      const T=1.12, u=clampN((el-TOSS)/T,0,1), v=clampN((el-TOSS-T)/.34,0,1), end=V(.42,.026,.06), bye=ease(HOP2+.50,HOP2+.78,el), lie=new THREE.Quaternion().setFromEuler(new THREE.Euler(PI/2,0,-1.05));
      loose.visible=bye<.99; loose.position.lerpVectors(tossP,end,u); loose.position.y=tossP.y+(end.y-tossP.y)*u+4*.62*u*(1-u)+.075*sin(PI*v);
      const spin=new THREE.Quaternion().setFromAxisAngle(V(.15,0,1).normalize(),-4*PI*u); loose.quaternion.copy(tossQ.clone().slerp(lie,ease(.55,1,u))).premultiply(spin); loose.rotateZ(.22*sin(PI*v)); loose.scale.setScalar(Math.max(.001,1-bye)); }
    /* 一壘：外側的手握拳往上舉；二壘：兩手張開像飛機、身體往彎道裡傾；三壘：對大家揮手 */
    const g1=paired()?0:F(AT[0]-.25,AT[0]+.05,AT[0]+.75,AT[0]+1.1), g2=F(AT[1]-.45,AT[1],AT[1]+1.0,AT[1]+1.4), g3=F(AT[2]-.25,AT[2]+.10,AT[2]+1.0,AT[2]+1.35), grab=(r,p,k,pole)=>{ if(k>.001) out.easeHand?out.easeHand(rigs[r],p,k,pole):poseHand(rigs[r],p,k,true,pole); };
    grab(0,V(.225,.600+.030*sin((el-AT[0])*PI*4),.075),g1); for(const r of [0,1]) grab(r,V((r?-1:1)*.300,.425-(r?-1:1)*.035,.010),g2); body.rotation.z+=.10*g2; h.rotation.z-=.05*g2;
    grab(1,V(-.235+.040*sin((el-AT[2])*PI*4.4),.600,.080),g3); h.rotation.y-=.75*g3;
    /* 回到本壘：雙手握拳往下拉兩下 → 手叉腰、得意 */
    const cheer=F(RUN1-.45,RUN1,29.1,29.6), up_=1-ease(RUN1+.10,RUN1+.45,el), pump=Math.max(0,sin((el-RUN1-.45)*PI*2*1.05))*cheer*ease(RUN1+.3,RUN1+.5,el), hips_=F(29.6,30.1,33.3,33.9);
    if(cheer>.001){ for(const i of [0,1]) grab(i,V((i?-1:1)*(.150+.10*up_),.505+.05*up_-.075*pump,.150-.05*up_-.02*pump),cheer); body.position.y-=.012*pump; legs.forEach((l,i)=>{ l.rotation.x-=.20*pump; knees[i].rotation.x+=.40*pump; ankles[i].rotation.x-=.20*pump; }); }
    if(hips_>.001) for(const i of [0,1]) grab(i,V((i?-1:1)*.172,.300,.045),hips_,V((i?-1:1)*1.2,-.10,-.75));
    h.rotation.x-=.10*hips_;
    /* 從揮完定住的姿勢慢慢接過來 */
    const w=ease(WATCH,WATCH+.55,el); if(w<1&&snapB) for(const [o,p0,q0,k0] of snapB){ if(o===bat) continue; o.position.lerpVectors(p0,o.position.clone(),w); o.quaternion.copy(q0.clone().slerp(o.quaternion.clone(),w)); o.scale.lerpVectors(k0,o.scale.clone(),w); }
  }
  out.batTime=batTime;

  const hopS={pop:1,arm:1,after:0,y:0};   // 跳一下的狀態（vip_hop.js），兔子、積木、三輪車、紙船都看這個
  // 左投，右手套。局部 +Y 指尖、+X 拇指、-Z 接球面。
  let mitt;
  const pitchHips=legs.map(l=>l.position.clone());
  function makeMitt(){
    const g=group(rigs[1].palm);g.name='Mayor pitching glove';
    const navy=0x233968, blue=0x385893, edge=0x142344, lace=0xd99a55;
    const geo=new THREE.SphereGeometry(1,12,8);
    function pad(c,x,y,z,w,b,d,r=0){
      const o=oval(g,c,x,y,z,w,b,d,geo);o.rotation.z=r;return o;
    }
    pad(navy,0,0,.006,.068,.063,.05);
    pad(edge,0,.014,-.026,.055,.052,.019);
    // 弧形指背、指尖包邊與穿繩
    for(let i=0;i<4;i++){
      const x=-.056+i*.026,y=.046+.012*sin(i*.85),r=.34-i*.16;
      pad(i%2?navy:blue,x,y,.005,.021,.056,.028,r);
      pad(edge,x-.041*sin(r),y+.041*cos(r),-.006,.021,.01,.026,r);
      pad(lace,x-.041*sin(r),y+.041*cos(r),.019,.012,.003,.003,r);
    }
    pad(blue,.059,.016,-.016,.026,.064,.035,-.57);
    pad(navy,-.054,.01,-.025,.021,.058,.031,.37);
    for(let i=0;i<3;i++){
      pad(navy,.05+i*.004,.043+i*.017,-.012,.03,.012,.012,-.22);
      pad(lace,.05+i*.004,.043+i*.017,.001,.026,.002,.003,-.22);
    }
    pad(edge,0,-.036,.006,.056,.024,.049);
    pad(blue,0,-.035,.037,.05,.018,.021);
    pad(lace,0,-.035,.057,.017,.009,.002);
    for(let i=-2;i<=2;i++)pad(lace,.015*i,-.022,.052-.002*i*i,.004,.0016,.002);
    keepAll(g);return g;
  }
  /* 12-22 40 秒版：投第一球（照原樣）→ 甩手、轉肩膀 → 第二球抬腿更高、更用力 → 看球飛遠、握拳、得意星光、脫手套。
     el 是實際秒數，t 是原本那一輪的時間；第二球跳過搖頭點頭（那段的姿勢完全一樣，接得起來） */
  
  /* 12-22 家長重做：實際秒數 → 原本投一球的時間 t（0～5 舉手套、看暗號；5～12.6 抬腿、投球；12.6～14.8 收回來） */
  const PMAP=[[0,0,1],[2.0,1.9,1],[7.2,5.0,1],[13.6,12.6,1],[15.3,14.8,1],[15.31,.3,2],[17.3,5.0,2],[23.7,12.6,2],[25.4,14.8,2],[25.41,.3,3],[27.2,1.9,3],[31.2,5.0,3],[37.6,12.6,3],[39.4,14.8,3],[99,14.8,3]];
  function pitchTime(el){ let i=1; while(i<PMAP.length-1&&el>=PMAP[i][0]) i++; const a=PMAP[i-1], b=PMAP[i]; return [a[1]+(b[1]-a[1])*Math.max(0,Math.min(1,(el-a[0])/(b[0]-a[0]))),a[2]]; }
  function pretendPitch(el){ const [t,round]=pitchTime(el), hard=round===2?1:0;
    if(!mitt)mitt=makeMitt();
    const E=(a,b)=>ease(a,b,t), pulse=(a,b,c,d)=>E(a,b)-E(c,d);
    const F=(a,b,c,d)=>ease(a,b,el)-ease(c,d,el), wear=hopS.pop;   // 12-23 人跳起來的時候手套才出現、收走
    /* 選球：先搖頭（這球不要），再點頭（好，就這球） */
    const no=F(2.3,2.7,4.0,4.5)+F(27.0,27.4,28.4,28.9), yes=F(5.0,5.3,6.2,6.6)+F(29.5,29.8,30.6,31.0), nodA=yes*.15*Math.max(0,sin((el<20?el-5.0:el-29.5)*PI*2*1.35));
    mitt.visible=wear>0;mitt.scale.setScalar(Math.max(.001,wear));
    const w=pulse(.2,1.6,13,14.8);
    const set=pulse(5.15,6.9,8.88,9.57), lift=pulse(5.4,6.72,7.38,8.94);
    const stride=pulse(7.3,8.95,12.1,14.35), rear=pulse(9.26,10.42,10.78,11.98);
    const step=pulse(10.66,12,12.45,14.35), follow=pulse(9.65,11.85,12.45,14.35);
    const finish=pulse(9.12,9.96,11.5,14), lean=pulse(9.3,10.28,11.45,13.8);
    const yaw=1.01*set-.83*finish, pitch=.085*pulse(1.5,2.3,4.85,5.55)+(.49+.07*hard)*lean;
    const hipsYaw= .52*pulse(5.15,6.88,8.34,9.14)-.44*pulse(8.82,9.42,11.65,14);
    if(t<14.8){
    body.rotation.set(pitch,yaw,0,'YXZ');
    const center=V(0,.26,0);
    body.position.copy(center).sub(center.clone().applyQuaternion(body.quaternion))
      .add(V(.055*lift-.038*finish+.038*step,-.009*w-.014*set-.033*stride,.095*stride+.075*follow));
    h.rotation.set(-pitch*.72+.17*pulse(4.9,5.16,5.25,5.57),
      -.9*yaw+.27*no*sin((el<20?el-2.3:el-27.0)*PI*2*1.15),0); h.rotation.x+=nodA;
    // 髖、膝、踝均用原長度。支撐腳留在地面，抬腿和退步以平滑足尖路徑完成。
    legs.forEach((leg,i)=>{
      const hip=pitchHips[i], side=i?-1:1;
      leg.position.copy(hip).sub(center).applyAxisAngle(V(0,1,0),hipsYaw)
        .applyQuaternion(body.quaternion.clone().invert()).add(center);
      const foot=V(hip.x+side*.017*w,hip.y-.203+(hip.x<0?(.151+.020*hard)*lift+.016*sin(PI*stride): .111*rear),hip.x<0?.175*stride+.113*lift:-.078*rear+.233*step);
      const pos=leg.position.clone().applyQuaternion(body.quaternion).add(body.position);
      const delta=foot.sub(pos), d=clampN(delta.length(),.045,.2028), axis=delta.normalize();
      const pole=V(0,0,1);pole.addScaledVector(axis,-axis.dot(pole)).normalize();
      const a=(d*d+.12**2-.083**2)/(2*d);
      const thigh=axis.clone().multiplyScalar(a).addScaledVector(pole,Math.sqrt(Math.max(0,.12**2-a*a)));
      const shin=axis.clone().multiplyScalar(d).sub(thigh), down=V(0,-1,0);
      const tq=new THREE.Quaternion().setFromUnitVectors(down,thigh.normalize());
      const sq=new THREE.Quaternion().setFromUnitVectors(down,shin.normalize());
      leg.quaternion.copy(body.quaternion).invert().multiply(tq);
      knees[i].quaternion.copy(tq).invert().multiply(sq);
      ankles[i].quaternion.copy(sq).invert().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(hip.x>0?1.04*rear:.28*lift,hip.x>0?-.35*finish:-.12*stride,0)));
    });
    }
    const open=pulse(7.18,8.6,8.94,9.58);
    const tuck=pulse(8.95,9.65,14.8,15);
    const gloveHand=V(-.036,.435,.174).lerp(V(-.199,.49,.207),open)
      .lerp(V(-.163,.405,.178),tuck);
    const gloveRig=rigs[1];
    gloveRig.arm.rotation.z-=.23*(1-w)*F(12.8,14.1,44.0,44.6);
    poseHand(gloveRig,gloveHand,w,true,V(-1,-.65,0)); softPalm(gloveRig,w);
    // 先由前臂決定腕口方向，再讓球袋在合手時朝向左掌。
    const axis=gloveRig.palm.position.clone().sub(gloveRig.forearm.position)
      .applyQuaternion(gloveRig.arm.quaternion).normalize();
    const fingers=V(0,-cos(2.88*w),sin(2.88*w)).lerp(axis,.32*w).normalize();
    const back=V(-1,.12,.28+.73*open);
    const across=fingers.clone().cross(back).normalize();
    back.crossVectors(across,fingers);
    mitt.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(across,fingers,back));
    mitt.quaternion.premultiply(gloveRig.arm.quaternion.clone().multiply(gloveRig.palm.quaternion).invert());   // 手套方向不受手掌影響，不會一格跳掉
    // 左手抽出、下繞、抬肘。右腳落地，髖先轉、肩再轉，手從肩上越過。
    const path=[
      [0,-.19,.29,.045],[1.15,-.115,.392,.152],[1.88,-.026,.45,.157],
      [7.12,-.026,.45,.157],[7.57,-.134,.369,.151],[8.02,-.258,.353,.018],
      [8.52,-.292,.445,-.126],[8.97,-.285,.58,-.097],[9.27,-.26,.65,-.046],
      [9.49,-.218,.642,.116],[9.67,-.136,.542,.215],[9.88,-.048,.408,.185],
      [10.41,-.026,.366,.177],[11.42,-.026,.366,.177],[12.74,-.132,.312,.151],
      [14.8,-.18,.27,.02],[20,-.18,.27,.02]];
    let j=1;while(j<path.length-1&&path[j][0]<t)j++;
    const a=path[j-1],b=path[j],prev=path[j-2]||a,next=path[j+1]||b;
    const span=b[0]-a[0],u=(t-a[0])/span;
    const xyz=[1,2,3].map(i=>{
      const slope=(l,m,r)=>(m[i]-l[i])*(r[i]-m[i])>0?(r[i]-l[i])/(r[0]-l[0]):0;
      return a[i]+(b[i]-a[i])*u*u*(3-2*u)+span*u*(1-u)*((1-u)*slope(prev,a,b)-u*slope(a,b,next));
    });
    const wr=pulse(.28,1.18,12.9,14.8); poseHand(rigs[0],V(-xyz[0],xyz[1],xyz[2]),wr,true,V(1,-.72+1.05*open,-.4*open)); softPalm(rigs[0],wr);
    /* 最後一球投完：抬頭看球飛遠，握拳用力拉一下 */
    const watch=F(37.0,37.8,40.3,41.0), fist=F(38.7,39.1,40.4,40.9), pull=ease(39.2,39.42,el);
    if(watch>.001){ h.rotation.x=lerpN(h.rotation.x,-.20+.10*pull,watch); h.rotation.y=lerpN(h.rotation.y,.22,watch); }
    if(fist>.001){ const R=rigs[0], w0=R.arm.quaternion.clone().multiply(R.palm.quaternion), T=V(.15,.505-.085*pull,.165-.02*pull); if(R.forearm.visible&&out.easeHand) out.easeHand(R,T,fist); else poseHand(R,T,fist,true); R.palm.quaternion.copy(R.arm.quaternion).invert().multiply(w0.slerp(new THREE.Quaternion(),ease(0,.8,fist))); }
  }
  /* 12-23 20:15 家長：會閃。手剛開始舉、快放下的那一格，手掌會一下子轉 20 度（垂手時順著手臂、舉手時朝身體前面）→ 慢慢轉過去 */
  function softPalm(r,k){ if(!r.forearm.visible||k>=.45) return; const q=r.palm.quaternion.clone(); r.palm.quaternion.identity().slerp(q,ease(0,.45,k)); }
  const lerpN=(a,b,k)=>a+(b-a)*k;
  out.pitchTime=pitchTime;

  /* ---------- 餵鳥（Avery 的手、小米、小鳥） ---------- */
  function feedBird(t,open){
    const E=(a,b)=>ease(a,b,t), palm=rigs[1].palm;
    poseHand(rigs[1],V(-.198,.405,.173),open,true);
    hand.visible=open>.001; hand.scale.setScalar(open);
    feed.scale.setScalar(E(1.66,2.09));
    h.rotation.x=.47*open;
    const land=E(2.15,4.2), leave=0, fly=1-land;   // 12-19：8.25 秒以後的飛法改在下面（繞三圈再飛走）
    /* 以下的位置全部換算成 out.obj 的座標（原本是場景座標，Avery 站在原點、朝 +z，兩者在原版裡是同一個座標） */
    const L=v=>out.obj.worldToLocal(v), unitScale=out.obj.getWorldScale(V()).x;
    const wrist=L(palm.getWorldPosition(V())), along=wrist.clone().sub(L(rigs[1].forearm.getWorldPosition(V()))).normalize();
    const unit=palm.getWorldScale(V()).x/unitScale;
    const goal=wrist.clone().addScaledVector(along,-.083*unit);
    goal.y+=.032*unit;
    const target=L(feed.localToWorld(V(0,.043,.002))).sub(goal);
    const yaw=Math.atan2(target.x,target.z);
    /* 12-18：市長改站在 Avery 旁邊拿飼料袋，原本小鳥從市長那一側飛來飛走會穿過市長 → 改成從前面飛來（其他照原樣） */
    const from=V(.18,0,.86), away=V(-.22,0,.94);
    const perch=goal.clone().add(V(from.x*(1-land),.39*fly+.075*sin(PI*fly),from.z*(1-land)));
    const inYaw=Math.atan2(-from.x,-from.z), outYaw=Math.atan2(away.x,away.z), lt=E(3.4,4.2);
    let bYaw=angTo(inYaw,yaw,lt);
    /* 12-19 16:31 家長：吃完飛到 Avery 眼前偏前上方（C），繞三圈，再往前上方飛走 */
    if(!feedBird.C||t<8.2){ const hd=L(h.localToWorld(V(0,.12,.05))); feedBird.C=hd.add(V(.2,.2,.62)); }   // Avery 眼前偏左上方
    const C=feedBird.C, R=.17, T0=9.3, T1=13.8, ring=a=>C.clone().add(V(R*sin(a),.035*cos(2*a),.75*R*cos(a)));
    if(t<8.25) bird.position.copy(perch);
    else if(t<T0){ const e=ease(8.25,T0,t); bird.position.copy(perch).lerp(ring(0),e); bird.position.y+=.06*sin(PI*e);
      const d=ring(0).sub(perch); bYaw=angTo(bYaw,Math.atan2(d.x,d.z),E(8.25,8.7)); }
    else if(t<T1){ const a=2*PI*3*(t-T0)/(T1-T0); bird.position.copy(ring(a)); bYaw=Math.atan2(cos(a),-.75*sin(a)); }
    else { const e=ease(T1,15.9,t), p0=ring(0); const go=V(.45,0,.9); bird.position.copy(p0).add(V(go.x*e*1.2,.45*e+.4*e*e,go.z*e*1.2)); bYaw=angTo(Math.atan2(1,0),Math.atan2(go.x,go.z),E(T1,T1+.5)); }   // 往 Avery 的左前上方飛走（不經過市長那邊）
    bird.rotation.y=bYaw; bird.visible=t>2&&t<15.9;
    const flap=1-E(4.05,4.55)+E(7.95,8.36);
    wings.forEach((w,i)=>w.rotation.set(0,(i?1:-1)*1.48*(1-flap),(i?1:-1)*(-.17*(1-flap)+flap*sin(t*35)*.97),'YXZ'));
    let dip=0; grains.forEach((g,i)=>{ let u=t-4.8-i*.49; dip+=ease(0,.2,u)-ease(.22,.42,u); g.visible=u<.21; });
    const d=Math.hypot(target.x,target.z)/.58, drop=.04-target.y/.58;
    chest.rotation.x=.44*dip;
    const pitch=Math.asin(THREE.MathUtils.clamp((drop+.022*cos(.44)-.025*sin(.44))/.0632,-1,1));
    bhead.rotation.x=(pitch-.44-.079)*dip+.09*sin(6*t)*(1-dip);
    chest.position.z=dip*(d-.025*cos(.44)-.022*sin(.44)-.0632*cos(pitch));
    /* 12-18 家長：小鳥飛走時揮手說再見；過程都看著小鳥。12-19：手在小鳥飛起來後就收好（不維持餵鳥的手）；看小鳥時頭不要轉太多（原本轉到像斷掉）；最後不再轉頭看市長（單人動作） */
    if(bird.visible){ bird.updateMatrixWorld(true); lastBird=bird.getWorldPosition(V()).add(V(0,.02,0)); }
    const wave=E(13.95,14.35)-E(15.45,15.95);
    if(wave>.001){ const f=open/(open+wave);
      poseHand(rigs[1],V(-.198,.405,.173).lerp(V(-.225+.045*sin(2*PI*2.3*(t-13.95)),.6,.13),1-f),Math.max(open,wave),true); }
    look(lastBird,E(2.0,2.55)-E(15.9,16.5),.45,.36);
  }

  /* ---------- 12-18 新動作：餵鳥時市長幫 Avery 拿飼料袋（Avery 風格：淡紫色兔子袋、粉紅蝴蝶結）----------
     0～2.7 秒：轉向 Avery、走近、把飼料倒進 Avery 手心、退回；2～4.8 秒：小鳥飛來，看著牠、伸手指；
     4.8～8 秒：看小鳥啄食；8.3～10.9 秒：小鳥飛走，看著牠揮手說再見；10.8 秒起：和 Avery 互看。 */
  function buildBag(){
    bag=group(out.obj); const b=group(bag,0,-.064,0); bag.inner=b;
    const lav=0xcdb6f2, lav2=0xb79de8, pinkB=0xff8fb8, cream=0xfff3e6;
    oval(b,lav,0,.034,0,.03,.034,.026); oval(b,lav2,0,.066,0,.018,.011,.016);
    const tie=new THREE.Mesh(new THREE.TorusGeometry(.0175,.0035,8,20),new THREE.MeshStandardMaterial({color:pinkB})); tie.rotation.x=PI/2; tie.position.y=.064; b.add(tie);
    for(const s of [-1,1]){ oval(b,pinkB,.011*s,.068,.017,.009,.006,.003).rotation.z=.35*s; }
    oval(b,0xff6fa3,0,.068,.018,.0035);
    for(const s of [-1,1]){ const e=group(b,.009*s,.084,-.002); e.rotation.z=-.28*s; oval(e,0xfffafc,0,.012,0,.0075,.019,.005); oval(e,0xffb6cf,0,.012,.004,.0038,.012,.002); }
    oval(b,cream,0,.03,.022,.017,.014,.006);
    for(const s of [-1,1]){ oval(b,0x3b2d4a,.0068*s,.034,.027,.0032,.0038,.002); oval(b,0xff9fbf,.012*s,.027,.026,.0042,.0026,.0015); }
    oval(b,0xff7fa8,0,.03,.028,.0022,.0016,.0015);
    for(let i=0;i<3;i++) oval(b,0xffc821,(i-1)*.006,.077,.002*i,.0045,.0035,.0045);
    pour=Array.from({length:7},()=>oval(out.obj,0xffc821,0,0,0,.0045,.0035,.0045));
    keepAll(bag); pour.forEach(keepAll); bag.visible=false; pour.forEach(g=>g.visible=false);
  }
  function feedHelp(t){
    if(!bag) buildBag();
    const E=(a,b)=>ease(a,b,t), W=(a,b,c,d)=>E(a,b)-E(c,d);
    const AV=V6P.avery?.v6State?.(), o=out.obj; o.updateMatrixWorld(true);
    const me=o.getWorldPosition(V());
    /* 轉向 Avery 手的前方，走近倒飼料再退回 */
    const palmA=AV?AV.palmW():me.clone().add(V(.3,.2,.1)), fwdA=AV?AV.fwd():V(0,0,1);
    const face=palmA.clone().addScaledVector(fwdA,.16), turn=W(0,.7,11.2,11.9);
    inner.rotation.y=angTo(0,Math.atan2(face.x-me.x,face.z-me.z)-yawOf(o),turn);
    const potW=palmA.clone().add(V(0,.075,0)), toward=potW.clone().sub(me).setY(0), gap=toward.length(); toward.normalize();
    const near=W(.3,1.15,2.05,2.75), go=Math.max(0,gap-.155)*near;
    inner.position.copy(o.worldToLocal(me.clone().addScaledVector(toward,go))); inner.position.y=0;
    const stepQ=E(.3,1.15)*(1-E(2.05,2.75))+E(2.05,2.75)*(1-E(.3,1.15)), moving=W(.3,.5,.95,1.15)+W(2.05,2.25,2.55,2.75);
    const swing=.42*sin(2*PI*1.5*(t<1.6?E(.3,1.15):E(2.05,2.75)))*moving;
    legs.forEach((l,i)=>l.rotation.x=(i?-1:1)*swing);
    /* 看：先看 Avery 的手（倒飼料），小鳥出現就一直看小鳥（飛走後看牠飛去的方向），最後看 Avery */
    o.updateMatrixWorld(true); body.rotation.set(.06*W(4.5,5.2,7.8,8.4),0,0);
    const bw=AV?AV.birdW():null;
    let lookBird=E(2.05,2.45)-E(10.75,11.25);
    if(bw){ const par=body; body.updateMatrixWorld(true); const l=par.worldToLocal(bw.clone()); const yaw=Math.atan2(l.x,l.z);
      body.rotation.y=clampN(yaw*.45,-.55,.55)*lookBird; }   // 頭轉不夠時身體跟著轉一點
    body.updateMatrixWorld(true);
    look(palmA,W(.15,.55,1.9,2.3)); look(bw,lookBird); look(AV?AV.headW():null,E(10.75,11.25));
    h.rotation.z+=.06*sin(PI*E(5.2,6))*W(4.8,5.2,7.6,8);   // 看小鳥吃，頭輕輕歪一下
    /* 左手：拿飼料袋（倒進 Avery 手心 → 抱在胸前） */
    const holdW=W(.05,.5,11.3,11.8), atPot=W(.55,1.2,1.95,2.5);
    const chestL=V(.07,.42,.17);
    const potLocal=body.worldToLocal(potW.clone().addScaledVector(toward,-.03));
    poseHand(rigs[0],chestL.clone().lerp(potLocal,atPot),holdW,true);
    o.updateMatrixWorld(true);
    const palmM=rigs[0].palm.getWorldPosition(V());
    bag.visible=holdW>.01; bag.position.copy(o.worldToLocal(palmM.clone()));
    const tilt=W(1.2,1.5,1.95,2.25);
    const want=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),V(0,1,0).lerp(V(toward.x,-.9,toward.z).normalize(),tilt).normalize());
    const yawQ=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.atan2(toward.x,toward.z));
    bag.quaternion.copy(o.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(want).multiply(yawQ));
    bag.scale.setScalar(Math.max(.001,E(.05,.45)*(1-E(11.35,11.8))));
    /* 飼料一粒粒倒進手心 */
    const mouth=bag.inner.localToWorld(V(0,.075,0)), dst=AV?AV.feedW():palmA;
    pour.forEach((g,i)=>{ const u=(t-1.42-i*.07)/.28; g.visible=u>0&&u<1;
      if(g.visible){ const p=mouth.clone().lerp(dst,u); p.y+=.02*sin(PI*u)-.01*u*u; g.position.copy(o.worldToLocal(p)); } });
    /* 右手：小鳥飛來時伸手指著牠；小鳥飛走時揮手說再見 */
    const sh=body.worldToLocal(rigs[1].arm.getWorldPosition(V()));
    const point=W(2.35,2.8,4.3,4.85), wave=W(8.35,8.75,10.4,10.95);
    if(bw&&point>.001){ const dir=body.worldToLocal(bw.clone()).sub(sh).normalize(); poseHand(rigs[1],sh.clone().addScaledVector(dir,.31),point,true); }
    else if(wave>.001){ const dir=bw?body.worldToLocal(bw.clone()).sub(sh).setY(0).normalize():V(-1,0,.4).normalize();
      poseHand(rigs[1],sh.clone().add(V(0,.17,0)).addScaledVector(dir,.07).add(V(.045*sin(2*PI*2.2*(t-8.35)),0,0)),wave,true); }
  }

  /* ---------- garden.js 的 pose()：mode 0 餵鳥、1 Avery 草裙舞、2 市長草裙舞、3 揮棒 ---------- */
  function pose(kind,t){
    const mode=kind==='feedBird'?0:kind==='batSwing'?3:avery?1:2;
    if(mode===3&&!bat) buildBat();
    if(mode===0&&!bird) buildBird();
    if(mode>=1&&mode<=2&&!hula) buildHula();
    const E=(a,b)=>ease(a,b,t), dance=mode===1||mode===2;
    const active=dance?E(1.47,2.1)-E(HULA_SECONDS-2.82,HULA_SECONDS-2.36):E(.25,1.55)-E(10.35,11.8), open=E(.24,1.55)-(mode===0?E(8.5,9.3):E(10.32,11.68));   // 12-19 餵鳥：鳥 8.25 飛起來，手 8.5 就收（不維持餵鳥的手）
    const q=(t-1)*PI*(mode===2?1.22:1.48), s=sin(q), c=cos(q), j=t<6?t:t-(dance?HULA_SECONDS-2.45:9.55), air=dance&&j>.53&&j<1.17?sin(PI*(j-.53)/.64):0;
    const bend=dance?.46*(ease(.09,.41,j)-ease(.41,.57,j))+.32*(ease(1.1,1.23,j)-ease(1.23,1.46,j)):0;
    const b=bend+active*(mode?.35+.14*cos(2*q):0);
    inner.position.y=.085*air;     // 原本是 p.obj.position.y；遊戲裡 obj 的位置歸路線程式管，所以改移動 inner
    body.position.set(0,-.203*(1-cos(b)),0); body.rotation.set(0,0,0);
    let sway=mode?active*s*.21:0;
    body.position.x=.203*sin(sway)*cos(b); body.position.y-=.203*(1-cos(sway))*cos(b);
    legs.forEach((leg,i)=>{ leg.rotation.set(-b,0,-sway,'ZXY'); knees[i].rotation.set(2*b,0,0); ankles[i].rotation.set(-b,0,sway); });
    if(dress){ dress.scale.z=1; dress.morphTargetInfluences[0]=0; }
    if(hula) changeClothes(dance&&t>=.85&&t<HULA_SECONDS-1.6);
    if(bat) bat.visible=sparks.visible=false;
    if(mode===3){ batting(t); return; }
    h.rotation.set(mode?.065*c*active:.34*open, mode?.3*s*active:-.45*open, mode?-.14*s*active:.075*open);
    if(mode){
      const turn=E(11,12)*(1-E(24,25)), yaw=2*PI*E(11,25);
      inner.rotation.y=yaw;
      for(const [i,l] of legs.entries()){
        const step=Math.max(0,sin(q+(i?PI:0)))*turn;
        l.rotation.x-=.32*step; knees[i].rotation.x+=.45*step; ankles[i].rotation.x-=.13*step;
      }
      const {sk,fronds}=hula;
      sk.rotation.y=.26*c*active; sk.rotation.z=.12*s*active; fronds.forEach((l,i)=>l.rotation.x=-.57-.09*sin(q+i*.3)*active);
      for(let i=0;i<2;i++){ let d=i?-1:1, w=q+i*.55, y=mode===2?.48+.094*sin(w*.5):.45+.078*cos(w), x=.14*d+.135*sin(w), z=.163+.018*cos(w);
        poseHand(rigs[i],air?V(d*.286,.42,.085):V(x,y,z),Math.max(active,air*air),true); }
      return;
    }
    feedBird(t,open);
  }
  const dribble=avery?null:installDribble({out,body,head:h,legs,knees,ankles,rigs,poseHand,inner});
  out.dribble=dribble;
  const blocks=avery?installBlocks({out,body,head:h,legs,knees,ankles,rigs,dress,poseHand,hopS}):null;
  out.blocks=blocks;
  const feedAct=avery?installFeed({out,body,head:h,legs,knees,ankles,rigs,dress,poseHand,group,oval,keepAll,look,setLast:v=>{ lastBird=v; }}):null;
  out.feedAct=feedAct;
  const cx={out,body,head:h,legs,knees,ankles,rigs,dress,poseHand,inner,hopS}, solo=avery?{bunny:installBunny(cx),trike:installTrike(cx),splash:installSplash(cx)}:{};
  out.solo40=solo;
  /* 12-24 輔助的人（vip_support.js）：主角是誰、現在幾秒、眼睛要看哪裡 */
  const support=installSupport({...cx,avery,look,props:installSupportProps({...cx,look,bagKit:()=>{ if(!bag) buildBag(); return {bag,pour}; }})}), FACE_OF={feedBird:q=>feedFace(q),blocks:q=>blocksFace(q),dribble:q=>q>=DRIBBLE_PROUD[0]&&q<DRIBBLE_PROUD[1]?'proudSmile':dribbleFace(q),pretendPitch:q=>q>=41&&q<44?'proudSmile':faceAt(PITCH_FACES,q),batSwing:q=>faceAt(BAT_FACES,q),bunny:bunnyFace,trike:trikeFace,splash:splashFace};
  out.support=support; let mateList=null, mateKey='';
  out.mateDir=()=>{ const o=out.obj.worldToLocal(V6P[avery?'mayor':'avery'].actBody.getWorldPosition(V())), p=inner.position; return Math.atan2(o.x-p.x,o.z-p.z); };
  out.given=()=>V6P[avery?'mayor':'avery']?.v6State?.().cur==='support';
  out.v6Main={out, flies:()=>{ const F=solo.trike?.debug.F; return F?.visible?F.getWorldPosition(V()):null; }, boatHold:()=>solo.splash.debug.boats?.[0].parent.localToWorld((out.boatHold||V(0,.4,.17)).clone()), birds:()=>{ const L=(feedAct?.birds()||[]).filter(b=>b.g.visible); if(!L.length) return lastBird?.clone(); const p=V(); L.forEach(b=>p.add(b.g.getWorldPosition(V()))); return p.divideScalar(L.length); },  fwd:()=>V(0,0,1).transformDirection(out.obj.matrixWorld).setY(0).normalize(), focus:()=>body.getWorldPosition(V()).add(V(0,.22*body.getWorldScale(V()).y,0)).lerp(headW(),.6), ball:()=>cur==='batSwing'?out.obj.localToWorld(ballAt(Math.min(el,HIT+3.4))):headW().add(V(0,.55,0)).add(V(0,0,1).transformDirection(out.obj.matrixWorld).multiplyScalar(1.6))};
  /* 12-24 20:16 家長：木星不要在做動作時自己消失 → 不收起來，慢慢飄到市長外側肩膀旁邊繞小圈（side：1 左邊、-1 右邊、2 背後），做完再飄回胸前 */
  const jupAside=(k,side)=>{ const J=out.jupiter, at=(a,u)=>{ const p=J.at(a,u), q=[(side===2?.10:side*.42)+.070*Math.cos(a),(side===2?.70:.60)+.018*Math.sin(u*1.8),(side===2?-.46:-.12)+.075*Math.sin(a)]; return p.map((v,i)=>v+(q[i]-v)*k); }; J.jup.position.set(...at(J.angle(),J.time())); J.orbit.tick(J.angle(),J.time(),at); };
  function supporting(dt,st){ const M=V6P[avery?'mayor':'avery'], s=M?.v6State?.(), act=st.support, on=s&&s.cur===act;
    if(!on){ base(dt,{...st,act:'look'}); return; }
    el=s.el; const sw=act==='splash'?splWarp(el):null, S9=sw&&sw.s>=0&&sw.s<90?sw.s:-1; const H=HOP[act]?hopMap(act,sw?sw.el:el):null, q=H?H.t:el, len=actLen(act)+(sw?SPL_ADD:0), k=ease(.05,.7,el)*(1-ease(len-.75,len-.1,el));
    base(dt,{...st,act:undefined,look:undefined,face:S9>=0?(S9>1.7&&S9<2.5?'normal':S9<1.5?'smile':'laugh'):IX[act]?.[s.ixI]&&s.ixU>.2?IX[act][s.ixI].face:H?.u!=null?'smile':mateFace(FACE_OF[act](q))});
    support.pose(act,q,el,dt,M.v6Main,k,H,{i:s.ixI,u:s.ixU,spl:S9}); if(s.ixI>=0) meetEyes('mate');
    if(!avery&&out.jupiter&&(act==='feedBird'||act==='splash'||act==='trike'||act==='bunny'||act==='blocks')) jupAside(ease(.05,.95,el)*(1-ease(len-1.1,len-.1,el)),act==='bunny'||act==='blocks'?2:act==='splash'?1:-1);   // 讓開手、小鳥、紙船；站在 Avery 的另一邊
    if(mateKey!==act){ mateKey=act; mateList=null; } mateList=mateFx(act,fxTables[act],act==='dribble'?DRIBBLE_PROUD[0]:act==='pretendPitch'?41:null);
    if(S9>=0) playFx(out,[[1.78,'startle'],[4.25,'laugh'],[6.25,'rainbow']],S9); else if(H?.u==null) playFx(out,mateList,q); }
  /* 12-24 21:16 互動（vip_ix.js）：兩人同一刻看著對方。停下來的互動由主角的時鐘控制，輔助的人跟著 */
  const paired=()=>V6P[avery?'mayor':'avery']?.v6State?.().cur==='support', offOf=act=>HOP[act]?hopSeconds(act)-1.4-(HOP[act].end-HOP[act].from)-HOP[act].from:0;
  const yawD=()=>{ const o=V6P[avery?'mayor':'avery'].actBody.getWorldPosition(V()), b=body.getWorldPosition(V()), f=V(0,0,1).transformDirection(body.matrixWorld); return angTo(0,Math.atan2(o.x-b.x,o.z-b.z)-Math.atan2(f.x,f.z),1); };
  let ixUndo=null, ixTurn=0; const unIx=()=>{ if(ixUndo){ ixUndo(); ixUndo=null; } };
  /* 強度：開頭、結尾各 .4 秒慢慢進出（腳要轉身的 .75 秒） */
  const ixW=(x,u,r=.40)=>u<0?0:ease(0,r,u)*(1-ease((x.hold||x.dur)-r,x.hold||x.dur,u));
  function meetEyes(role){ unIx(); const M=role==='main'?out:V6P[avery?'mayor':'avery'], s=M.v6State(), x=IX[s.cur]?.[s.ixI]; if(!x||s.ixU<0) return; const g=x[role], u=s.ixU, w=ixW(x,u); if(w<=.001) return;
    const L=x.hold||x.dur; out.obj.updateMatrixWorld(true);
    /* 主角轉身：腳踏步，轉到對方在身體前面 40 度左右 */
    let add=0; if(role==='main'&&x.turn){ if(u<.1||ixTurn===0){ const a=yawD(); ixTurn=Math.sign(a)*Math.max(0,Math.abs(a)-.62); } const k=ixW(x,u,.80); add=ixTurn*k; const mv=sin(PI*Math.min(1,u/.8))*(u<.8?1:0)+sin(PI*Math.min(1,Math.max(0,(u-L+.8)/.8))), st=legs.map((l,i)=>.34*Math.max(0,sin(u*13+(i?PI:0)))*mv*Math.min(1,Math.abs(ixTurn)*2));
      inner.rotation.y+=add; legs.forEach((l,i)=>{ l.rotation.x-=st[i]; knees[i].rotation.x+=2*st[i]; ankles[i].rotation.x-=st[i]; });
      const a0=add; ixUndo=()=>{ inner.rotation.y-=a0; legs.forEach((l,i)=>{ l.rotation.x+=st[i]; knees[i].rotation.x-=2*st[i]; ankles[i].rotation.x+=st[i]; }); }; }
    /* 跳一下 */
    if(g.hop){ const h2=hopShape(u-.45>0&&u-.45<1.4?u-.45:null), b=h2.bend; if(h2.air||b){ const y=.085*h2.air, d=.203*(1-cos(b)), prev=ixUndo; inner.position.y+=y; body.position.y-=d; legs.forEach((l,i)=>{ l.rotation.x-=b; knees[i].rotation.x+=2*b; ankles[i].rotation.x-=b; }); ixUndo=()=>{ inner.position.y-=y; body.position.y+=d; legs.forEach((l,i)=>{ l.rotation.x+=b; knees[i].rotation.x-=2*b; ankles[i].rotation.x+=b; }); prev?.(); }; } }
    out.obj.updateMatrixWorld(true); const a=yawD(), side=g.h??(a>0?0:1), P=(r,p,k,q)=>out.easeHand(rigs[r],p,k,q), sg=r=>r?-1:1;
    if(g.k==='wave') P(side,V(sg(side)*(.225+.045*sin(2*PI*2.1*u)),.590,.12),w,V(sg(side)*.65,-1,.05));
    if(g.k==='cheer') for(const r of [0,1]) P(r,V(sg(r)*(.240+.012*sin(u*17)),.565+.022*sin(u*17+r),.085),w,V(sg(r)*.65,-1,.05));
    if(g.k==='fist') for(const r of [0,1]) P(r,V(sg(r)*.095,.445-.060*(.5+.5*sin(2*PI*2.0*u)),.165),w,V(sg(r)*.65,-1,.05));
    if(g.k==='show') P(0,V(.120,.450+.012*sin(u*7),.200),w,V(.65,-1,.05));
    if(g.bunny){ const B=solo.bunny?.debug?.B?.g; if(B) B.rotateY(THREE.MathUtils.clamp(a,-.8,.8)*w); }
    /* 眼睛：看對方的臉 */
    { const near=s.cur==='feedBird'; look(V6P[avery?'mayor':'avery'].v6State().headW(),w*.96,near?Math.max(.45,1.18-Math.abs(angTo(0,inner.rotation.y,1))):1.12,.30); }   // 站很近的時候轉到側前方就好，臉才看得到
    if(g.k==='nod') for(const n of [.35,.85]) h.rotation.x+=.20*w*(ease(n,n+.16,u)-ease(n+.18,n+.42,u));
    if(x.face==='laugh') h.rotation.x+=.018*sin(u*15)*w; }
  const ixFace=(act,f)=>{ const x=IX[act]?.[ixI]; return x&&ixU>.15&&ixU<(x.hold||x.dur)-.1&&paired()?x.face:f; };
  function end(){   // 動作結束或被打斷：道具收好、衣服換回、跳起來的高度歸零
    if(mitt)mitt.visible=false;
    if(cur==='dribble') dribble.end();
    if(cur==='blocks') blocks.end();
    if(cur==='feedBird') feedAct.end();
    if(solo[cur]) solo[cur].end();
    if(cur==='support') support.end(supAct);
    inner.position.y=0;
    knees.forEach(k=>k.rotation.set(0,0,0)); ankles.forEach(a=>a.rotation.set(0,0,0)); rigs.forEach(r=>r.arm.rotation.set(0,0,0));   // 揮棒用旋轉量直接擺膝蓋、腳踝；手臂用 IK 擺，收尾時全部歸零，不留側歪
    if(hula){ changeClothes(false); if(cur==='hula')inner.rotation.y=0; }
    if(bat) bat.visible=sparks.visible=false;
    if(loose) loose.visible=false;
    if(cur==='batSwing'){ inner.position.set(0,0,0); inner.rotation.y=0; body.rotation.set(0,0,0); body.position.set(0,0,0); snapB=tossQ=null; if(field) field.g.visible=false; if(loose) loose.visible=false; }
    if(bird) bird.visible=hand.visible=false;
    if(bag){ bag.visible=false; pour.forEach(g=>g.visible=false); inner.position.set(0,0,0); inner.rotation.y=0; body.rotation.set(0,0,0); legs.forEach(l=>l.rotation.x=0); }
    lastBird=null;
  }

  /* ---------- 接在 out.anim 外面：照 garden.js 的順序「先跑基本動畫、再用動作覆蓋姿勢」 ---------- */
  const base=out.anim; let cur=null, el=0, supAct=null, ixI=-1, ixU=-1, ixDone=[];
  const actLen=act=>HOP[act]?hopSeconds(act):act==='dribble'?DRIBBLE_SECONDS:act==='batSwing'?BAT_SECONDS:act==='hula'?HULA_SECONDS:act==='feedBird'||act==='feedHelp'?FEED_SECONDS:V6_SECONDS;
  const animMain=(dt,st)=>{
    const act=!st.walk&&V6_ACTS.has(st.act)&&(st.act!=='pretendPitch'||!avery)&&(st.act!=='dribble'||!avery)&&(st.act!=='blocks'||avery)&&(!SOLO40[st.act]||avery)&&(st.act!=='feedBird'||avery)&&(st.act!=='batSwing'||!avery)&&(st.act!=='feedHelp'||!avery)?st.act:null;
    if(act!==cur){ if(cur) end(); cur=act; el=0; ixI=ixU=-1; ixDone=[]; out.shareYaw=1; if(act==='dribble') dribble.start(); if(act==='support'){ supAct=st.support; support.start(); } }
    if(!act){ base(dt,st); return; }
    if(act==='support'){ supporting(dt,st); return; }
    { const L=paired()&&IX[act]||[], off=offOf(act), more=act==='splash'&&L.length?SPL_ADD:0; let nx=Math.min(actLen(act)+more,el+dt*tempo(act,el)); ixI=-1; ixU=-1;
      for(let i=0;i<L.length;i++){ const x=L[i], a=x.at+off+(more&&x.at>SPL.at?more:0); if(x.hold){ if((ixDone[i]||0)<x.hold&&nx>=a){ ixDone[i]=(ixDone[i]||0)+dt; if(ixDone[i]===dt) ixTurn=0; nx=a; ixI=i; ixU=Math.min(x.hold,ixDone[i]); break; } }
        else if(nx>=a&&(ixDone[i]||0)<x.dur){ ixDone[i]=(ixDone[i]||0)+dt; ixI=i; ixU=ixDone[i]; } }
      el=nx; }
    const sw=act==='splash'&&paired()?splWarp(el):null; out.splS=sw?sw.s:-1; const H=HOP[act]?hopMap(act,sw?sw.el:el):null, q=H?H.t:el, sh=hopShape(H?.u); if(H) Object.assign(hopS,H,{y:sh.air*.103});
    const jump=held=>{ if(!H||H.u==null) return; inner.position.y+=sh.air*.103; body.position.y-=.203*(1-cos(sh.bend)); legs.forEach((l,i)=>{ l.rotation.x-=sh.bend; knees[i].rotation.x+=2*sh.bend; ankles[i].rotation.x-=sh.bend; });
      if(!held) for(const i of [0,1]) { if(act==='blocks'){ if(hopArm(H.u)>.001) out.easeHand(rigs[i],V(...HOP_HAND(i)),hopArm(H.u),V(i?-.9:.9,-.6,-.3)); } else poseHand(rigs[i],V(...HOP_HAND(i)),hopArm(H.u),true); if(act==='pretendPitch') softPalm(rigs[i],hopArm(H.u)); } };   // 手上抱著東西時手不張開
    if(H) inner.position.y=0;
    if(act==='blocks'){
      base(dt,{...st,act:undefined,face:ixFace(act,H.u!=null?'smile':blocksFace(q))});
      blocks.pose(q); jump(); 
      blocksFx(out,q);
      return;
    }
    if(SOLO40[act]){ const [face,fx]=SOLO40[act];
      base(dt,{...st,act:undefined,face:out.splS>=0&&out.splS<90?(out.splS<1.3?'smile':'laugh'):ixFace(act,H.u!=null?'smile':face(q))}); solo[act].pose(q,st); jump(act==='bunny'); { const z=out.splS; if(act==='splash'&&z>=0&&z<90){ let w=0; for(const [a,b] of [[.15,1.05],[1.75,3.3],[4.05,5.7],[6.5,8.9]]) w=Math.max(w,ease(a,a+.35,z)-ease(b-.3,b,z)); out.obj.updateMatrixWorld(true); look(V6P[avery?'mayor':'avery'].v6State().headW(),w*.95,1.12,.25); h.rotation.x+=.018*sin(z*15)*w; playFx(out,[[4.15,'laugh'],[6.15,'rainbow']],z); return; } }  fx(out,q); return; }
    if(act==='feedBird'){
      base(dt,{...st,act:undefined,face:ixFace(act,feedFace(el))});
      feedAct.pose(el);
      feedFx(out,el);
      return;
    }
    if(act==='dribble'){
      const proud=el>=DRIBBLE_PROUD[0]&&el<DRIBBLE_PROUD[1];
      base(dt,{...st,act:proud?'proudJoy':undefined,face:proud?undefined:ixFace(act,dribbleFace(el))});
      dribble.pose(el);  dribbleFx(out,el);
      return;
    }
    if(act==='pretendPitch'){
      const proud=q>=41&&q<44;
      base(dt,{...st,act:proud?'proudJoy':undefined,face:proud?undefined:ixFace(act,H.u!=null?(el<5?'normal':'proudSmile'):faceAt(PITCH_FACES,q))});
      pretendPitch(q); jump();  playFx(out,PITCH_FX,q);
      return;
    }
    if(act==='feedHelp'){ const A=V6P.avery?.v6State?.(); if(A&&A.cur==='feedBird') el=A.el;   // 時間跟 Avery 的餵鳥走
      base(dt,{...st,act:undefined,face:'smile'}); feedHelp(el); return; }
    if(act==='batSwing'){ const F=st.field||[.44,180]; if(F[0]!==FLD[0]||F[1]!==FLD[1]) setField(F); out.shareYaw=el<WATCH+.4?0:1; base(dt,{...st,act:undefined,face:ixFace(act,faceAt(BAT_FACES,el))}); pose(act,el); playFx(out,BAT_FX,el); return; }
    const social=el-(avery?.22:0);
    const happy=act==='hula'&&[[5.2,7.7],[13.3,15.4],[20.9,27],[34.1,37.4]].some(([a,b])=>social>=a&&social<b);
    const smiling=act==='hula'&&[[2,5.2],[8.9,12],[16,19],[28.3,31.8]].some(([a,b])=>social>=a&&social<b);
    base(dt,act==='hula'?{...st,face:happy?(social>34.1?'laugh':'singOpen'):smiling?'smile':'normal'}:st);
    pose(act,el);
    if(act==='hula')for(const [at,k,len] of [[5.6,'sun',2.6],[13.7,'flower',1.22],[21.2,'rainbow',3],[25.1,'star',1.9],[33.9,'flower',1.22],[35.4,'flower',1.22]]){   // 12-22 家長：結尾小花多一點；12-23 家長同意：小太陽、星光；12-24 小花後面加彩虹再接星光
      if(social>=at&&social<at+len)out.reaction(k,social-at,k==='flower'?3:false);
    }
  };
  out.anim=(dt,st)=>{ unIx(); animMain(dt,st); if(cur&&cur!=='support'&&ixI>=0&&paired()) meetEyes('main'); };
  out.v6Active=()=>cur;
}
