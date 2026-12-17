/* Winston City 市長與 Avery：午後花園 V6 四個動作（家長 12-17 定案，照原樣搬進遊戲，不重新設計、不簡化）。
   原始碼：GitHub 分支 vip-actions 的 vip-actions/garden/src/garden.js（原版 415086e2ee9a2c608eb4ebb52ef645f5db1cf0ba）。
   動作名稱（路線檔 stay 的 act）：feedBird＝Avery 餵鳥；hula＝草裙舞（市長、Avery 各自跳）；batSwing＝市長揮棒。三個都是 12 秒固定長度。
   分類：一般動作（pool:'general'）。另一個人 12 秒站著拍手、看向做動作的人（vip_common.js 的 clapWatch）。
   搬動的原則：公式、數字、時間點和 garden.js 一樣；只改「接到遊戲的地方」——
   ① 小鳥放在 out.obj 底下（原本放在場景），位置用人物座標算，所以人物轉向、在別棟建築都對；
   ② 跳起來改成移動 inner（原本移動整個 obj，遊戲裡 obj 的位置歸路線程式管）；
   ③ 換衣服用貼圖標記 userData.vipTag（原本用圖檔名）。 */
import * as THREE from 'three';

const {sin,cos,PI}=Math, V=(...p)=>new THREE.Vector3(...p), ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const sphere=new THREE.SphereGeometry(1,16,12), mats=new Map();
const leaf=[0x74b780,0x519974,0x9acc79], pink=[0xff8666,0xfff8df,0xffb5a6];
export const V6_ACTS=new Set(['feedBird','hula','batSwing']);
export const V6_SECONDS=12;

function group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; }
function oval(p,c,x,y,z,a,b=a,d=a,geo=sphere){
  if(!mats.has(c)) mats.set(c,c.isMaterial?c:new THREE.MeshStandardMaterial({color:c}));
  const o=new THREE.Mesh(geo,mats.get(c)); o.scale.set(a,b,d); o.position.set(x,y,z); p.add(o); return o; }
function flower(p,x,y,z,s,c){ const g=group(p,x,y,z);
  for(let j=0;j<5;j++){ const a=j*1.257; oval(g,c,s*sin(a),s*cos(a),0,s*.78,s,s*.54).rotation.z=-a; }
  oval(g,0xffc34b,0,0,s*.4,s*.68); return g; }
/* perf.js 不要把這些道具合併掉 */
const keepAll=o=>o.traverse(x=>{ x.userData.noMerge=1; x.userData.keep=1; });

/* ctx：{avery, body, head, legs, knees, ankles, rigs, dress, poseHand（V6 版手臂，三個動作專用）} */
export function installV6(out,ctx){
  const {avery,body,head:h,legs,knees,ankles,rigs,dress,poseHand}=ctx;
  const inner=out.obj.children[0];            // wrapUp 裡縮小的那層；跳起來移動它
  let costume=null, hula=null, hand=null, feed=null, grains=null, bird=null, chest=null, bhead=null, wings=null, bat=null, sparks=null, up=null;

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
    for(let i=0;i<9;i++){ const a=(i-4)*.345, x=.067*sin(a), y=.502-.088*cos(a), radius=(avery?.108:.113)+.018*cos(a);
      flower(g,x,y,Math.sqrt(radius*radius-x*x)*(avery?1:.8)+.008,.0115,pink[i%3]).rotation.y=.46*sin(a); }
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
    keepAll(sparks); keepAll(bat); bat.visible=false; sparks.visible=false;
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

  /* ---------- 餵鳥（Avery 的手、小米、小鳥） ---------- */
  function feedBird(t,open){
    const E=(a,b)=>ease(a,b,t), palm=rigs[1].palm;
    poseHand(rigs[1],V(-.198,.405,.173),open,true);
    hand.visible=open>.001; hand.scale.setScalar(open);
    feed.scale.setScalar(E(1.66,2.09));
    h.rotation.x=.47*open;
    const land=E(2.15,4.2), leave=E(8.25,10.15), fly=1-land+leave;
    /* 以下的位置全部換算成 out.obj 的座標（原本是場景座標，Avery 站在原點、朝 +z，兩者在原版裡是同一個座標） */
    const L=v=>out.obj.worldToLocal(v), unitScale=out.obj.getWorldScale(V()).x;
    const wrist=L(palm.getWorldPosition(V())), along=wrist.clone().sub(L(rigs[1].forearm.getWorldPosition(V()))).normalize();
    const unit=palm.getWorldScale(V()).x/unitScale;
    const goal=wrist.clone().addScaledVector(along,-.083*unit);
    goal.y+=.032*unit;
    const target=L(feed.localToWorld(V(0,.043,.002))).sub(goal);
    const yaw=Math.atan2(target.x,target.z);
    bird.position.copy(goal).add(V(-.86*(1-land)-.96*leave,.39*fly+.075*sin(PI*fly),.19*fly));
    bird.rotation.y=yaw+.8*(1-land)-1.65*E(8.25,8.96); bird.visible=t>2&&t<10.3;
    const flap=1-E(4.05,4.55)+E(7.95,8.36);
    wings.forEach((w,i)=>w.rotation.set(0,(i?1:-1)*1.48*(1-flap),(i?1:-1)*(-.17*(1-flap)+flap*sin(t*35)*.97),'YXZ'));
    let dip=0; grains.forEach((g,i)=>{ let u=t-4.8-i*.49; dip+=ease(0,.2,u)-ease(.22,.42,u); g.visible=u<.21; });
    const d=Math.hypot(target.x,target.z)/.58, drop=.04-target.y/.58;
    chest.rotation.x=.44*dip;
    const pitch=Math.asin(THREE.MathUtils.clamp((drop+.022*cos(.44)-.025*sin(.44))/.0632,-1,1));
    bhead.rotation.x=(pitch-.44-.079)*dip+.09*sin(6*t)*(1-dip);
    chest.position.z=dip*(d-.025*cos(.44)-.022*sin(.44)-.0632*cos(pitch));
  }

  /* ---------- garden.js 的 pose()：mode 0 餵鳥、1 Avery 草裙舞、2 市長草裙舞、3 揮棒 ---------- */
  function pose(kind,t){
    const mode=kind==='feedBird'?0:kind==='batSwing'?3:avery?1:2;
    if(mode===3&&!bat) buildBat();
    if(mode===0&&!bird) buildBird();
    if(mode>=1&&mode<=2&&!hula) buildHula();
    const E=(a,b)=>ease(a,b,t), dance=mode===1||mode===2;
    const active=dance?E(1.47,2.1)-E(9.18,9.64):E(.25,1.55)-E(10.35,11.8), open=E(.24,1.55)-E(10.32,11.68);
    const q=(t-1)*PI*(mode===2?1.22:1.48), s=sin(q), c=cos(q), j=t<6?t:t-9.55, air=dance&&j>.53&&j<1.17?sin(PI*(j-.53)/.64):0;
    const bend=dance?.46*(ease(.09,.41,j)-ease(.41,.57,j))+.32*(ease(1.1,1.23,j)-ease(1.23,1.46,j)):0;
    const b=bend+active*(mode?.35+.14*cos(2*q):0);
    inner.position.y=.085*air;     // 原本是 p.obj.position.y；遊戲裡 obj 的位置歸路線程式管，所以改移動 inner
    body.position.set(0,-.203*(1-cos(b)),0); body.rotation.set(0,0,0);
    let sway=mode?active*s*.21:0;
    body.position.x=.203*sin(sway)*cos(b); body.position.y-=.203*(1-cos(sway))*cos(b);
    legs.forEach((leg,i)=>{ leg.rotation.set(-b,0,-sway,'ZXY'); knees[i].rotation.set(2*b,0,0); ankles[i].rotation.set(-b,0,sway); });
    if(dress){ dress.scale.z=1; dress.morphTargetInfluences[0]=0; }
    if(hula) changeClothes(dance&&t>=.85&&t<10.4);
    if(bat) bat.visible=sparks.visible=false;
    if(mode===3){ baseball(t); return; }
    h.rotation.set(mode?.065*c*active:.34*open, mode?.3*s*active:-.45*open, mode?-.14*s*active:.075*open);
    if(mode){
      const {sk,fronds}=hula;
      sk.rotation.y=.26*c*active; sk.rotation.z=.12*s*active; fronds.forEach((l,i)=>l.rotation.x=-.57-.09*sin(q+i*.3)*active);
      for(let i=0;i<2;i++){ let d=i?-1:1, w=q+i*.55, y=mode===2?.48+.094*sin(w*.5):.45+.078*cos(w), x=.14*d+.135*sin(w), z=.163+.018*cos(w);
        poseHand(rigs[i],air?V(d*.286,.42,.085):V(x,y,z),Math.max(active,air*air),true); }
      return;
    }
    feedBird(t,open);
  }
  function end(){   // 動作結束或被打斷：道具收好、衣服換回、跳起來的高度歸零
    inner.position.y=0;
    knees.forEach(k=>k.rotation.set(0,0,0)); ankles.forEach(a=>a.rotation.set(0,0,0)); rigs.forEach(r=>r.arm.rotation.set(0,0,0));   // 揮棒用旋轉量直接擺膝蓋、腳踝；手臂用 IK 擺，收尾時全部歸零，不留側歪
    if(hula) changeClothes(false);
    if(bat) bat.visible=sparks.visible=false;
    if(bird) bird.visible=hand.visible=false;
  }

  /* ---------- 接在 out.anim 外面：照 garden.js 的順序「先跑基本動畫、再用動作覆蓋姿勢」 ---------- */
  const base=out.anim; let cur=null, el=0;
  out.anim=(dt,st)=>{
    const act=!st.walk&&V6_ACTS.has(st.act)&&(st.act!=='feedBird'||avery)&&(st.act!=='batSwing'||!avery)?st.act:null;
    if(act!==cur){ if(cur) end(); cur=act; el=0; }
    if(!act){ base(dt,st); return; }
    el=Math.min(V6_SECONDS,el+dt);
    base(dt,act==='hula'?{...st,face:'smile'}:st);
    pose(act,el);
  };
  out.v6Active=()=>cur;
}
