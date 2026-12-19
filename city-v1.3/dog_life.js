import {dogGames,playingDog,chaseTail} from './dog-games.js';
/* 市長家的小狗（12-10 家長：放棄原本的貓和狗，專心做新的狗；小狗只在「右邊靠樹的空地」活動，市長、Avery 要跟牠玩就走過去那邊）。
   模型：models/ipad-pets/toy-dog.glb（blender/sdf_dog.py 產生；身體、頭、尾巴、四條腿各自一塊）。
   ─ 自己玩：在活動區裡走走停停；停下來隨機坐下、趴下、低頭聞地上、伏地邀玩、歪頭。
   ─ 市長或 Avery 在院子裡（離活動區遠）：小狗跑到活動區靠他那一邊，坐著看他、搖尾巴，不跑出活動區。
   ─ 市長或 Avery 走到活動區旁邊（visits/mayor.js 的 dogPlay 會讓他們過來站著陪牠）：小狗跑過去，跳一跳、轉一圈，他們開心大笑；
     接著坐在面前抬頭看，市長輪流餵零食或丟球，Avery 餵零食（都在活動區裡），一直玩到他們離開。
   ─ 蓋好、升級（wc-cheer）：小狗原地開心地跳。
   座標都是市長家的地塊座標（大門朝 +z）。不用球疊（照《建築風格與做法》二之六）。 */
import * as THREE from 'three';
import { afterKit } from './s1_kit.js';
import { activeFestival } from './festival.js?v=1ef';

const V = new THREE.Vector3(), Q = new THREE.Vector3();
const rnd = (a, b) => a + Math.random() * (b - a);
const ang = a => Math.atan2(Math.sin(a), Math.cos(a));
const HEX = (x, z) => Math.min(3.78 - Math.abs(z) / Math.sqrt(3) - Math.abs(x), 3.45 - Math.abs(z));   // 離地塊邊緣多遠（<0 在外面）

/* opts：zone（活動區 [x0,x1,z0,z1]）、obstacles（[[x,z,r],…] 要繞開的東西，例如樹幹） */
// 12-10 家長：跑步時前兩腳一起、後兩腳一起（像兔子跳那樣的「彈跳步」），走路才是四腳交替
// gait 0 站、1 走（對角交替）、2 跑（前後成對）；負的角度＝腳往前伸
export function gaitLegs(gait, ph) {
  const g = Math.min(1, gait), r = Math.max(0, Math.min(1, gait - 1)), w = Math.sin(ph) * .42 * g * (1 - r);
  const fA = -Math.sin(ph) * .7 * r, bA = Math.sin(ph - .55) * .75 * r;
  return { FL: w + fA, FR: -w + fA, BL: -w + bA, BR: w + bA,
    rock: Math.sin(ph - 1.6) * .12 * r, lift: Math.abs(Math.sin(ph)) * .012 * g * (1 - r) + Math.max(0, Math.sin(ph - .3)) * .045 * r };
}

export function yardDog(root, anims, height, opts) {
  const pet = new THREE.Group(); pet.name = '市長家的小狗'; pet.userData.moving = true; root.add(pet);   // moving：perf.js 不要把小狗合併成不會動的一塊
  const Z = opts.zone, obs = opts.obstacles || [];   // Z＝活動區 [x0,x1,z0,z1]
  const inZ = (x, z, m = 0) => [Math.min(Z[1] - m, Math.max(Z[0] + m, x)), Math.min(Z[3] - m, Math.max(Z[2] + m, z))];
  const zDist = (x, z) => { const [cx, cz] = inZ(x, z); return Math.hypot(x - cx, z - cz); };
  const rndZ = () => [rnd(Z[0] + .08, Z[1] - .08), rnd(Z[2] + .08, Z[3] - .08)];
  const st = { x: (Z[0] + Z[1]) / 2, z: (Z[2] + Z[3]) / 2, yaw: 0, goal: rndZ(), mode: 'patrol', t: 0, idle: null, idleT: 0, wait: rnd(1, 3), vip: null, greeted: new Set(), trick: 0 };
  pet.position.set(st.x, 0, st.z);
  // 姿勢參數（每一格往目標慢慢靠近，動作才順）
  const P = { gait: 0, ph: 0, sit: 0, lie: 0, bow: 0, paw: 0, hop: 0, spin: 0, hp: 0, ht: 0, hy: 0, wag: .22, wagF: 5 }, T = { ...P };
  let rig = null;

  afterKit('models/ipad-pets/toy-dog.glb?v=dogProfile2', ({ scene }) => {
    const model = scene.clone(true), box = new THREE.Box3().setFromObject(model, true), k = height / (box.max.y - box.min.y);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 });   // 12-10 家長：取消毛茸茸
    model.traverse(o => { if (o.isMesh) { o.material = mat; o.castShadow = true; o.receiveShadow = true; o.userData.noRay = true; o.userData.noBake = true; } });
    const scaler = new THREE.Group(); scaler.scale.setScalar(k); scaler.position.y = -box.min.y * k; pet.add(scaler); scaler.add(model);
    const n = s => model.getObjectByName(s);
    rig = { model, head: n('head'), tail: n('tail'), body: n('body'), FL: n('legFL'), FR: n('legFR'), BL: n('legBL'), BR: n('legBR') };
    // 聖誕跨年期間（家長 12-11）：小狗戴聖誕帽、脖子圍紅綠格紋圍巾＋金鈴鐺；都掛在頭上，跟著頭一起動
    if (activeFestival() === 'xmas' && rig.head) {
      const H = rig.head, red = new THREE.MeshStandardMaterial({ color: '#c4262e', roughness: .85 }), wh = new THREE.MeshStandardMaterial({ color: '#f6f1e6', roughness: .9 });
      const hat = new THREE.Group(); hat.name = '小狗聖誕帽'; hat.position.set(0, .285, .0); hat.rotation.x = -.18; H.add(hat);
      const mk = (g, m, p, r = [0, 0, 0], sc = [1, 1, 1]) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.rotation.set(...r); o.scale.set(...sc); o.userData.noBake = true; hat.add(o); return o; };
      mk(new THREE.TorusGeometry(.115, .034, 10, 24), wh, [0, 0, 0], [Math.PI / 2, 0, 0], [1, .92, 1]);
      mk(new THREE.CylinderGeometry(.06, .105, .15, 18), red, [0, .075, 0]);
      const tip = new THREE.Group(); tip.position.set(0, .145, 0); tip.rotation.z = -.8; hat.add(tip);
      const t1 = new THREE.Mesh(new THREE.CylinderGeometry(.012, .06, .14, 14), red); t1.position.y = .055; tip.add(t1);
      const pom = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), wh); pom.position.y = .125; tip.add(pom);
      const cv = document.createElement('canvas'); cv.width = cv.height = 64; const c = cv.getContext('2d'); c.fillStyle = '#c4262e'; c.fillRect(0, 0, 64, 64); c.fillStyle = 'rgba(30,110,60,.85)'; c.fillRect(0, 16, 64, 12); c.fillRect(16, 0, 12, 64); c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(0, 44, 64, 3); c.fillRect(44, 0, 3, 64);
      const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.repeat.set(5, 1);
      const sc = new THREE.Mesh(new THREE.TorusGeometry(.125, .036, 10, 28), new THREE.MeshStandardMaterial({ map: tx, roughness: .95 }));
      sc.name = '小狗圍巾'; sc.position.set(0, .0, -.02); sc.rotation.x = Math.PI / 2; sc.scale.set(1, 1, 1); sc.userData.noBake = true; H.add(sc);
      const bell = new THREE.Mesh(new THREE.SphereGeometry(.022, 10, 8), new THREE.MeshStandardMaterial({ color: '#e8b53a', metalness: .5, roughness: .35 })); bell.position.set(0, -.04, .115); bell.userData.noBake = true; H.add(bell);
    }
    for (const key of ['head', 'tail', 'FL', 'FR', 'BL', 'BR']) if (rig[key]) rig[key].userData.base = rig[key].position.clone();
  });

  /* ---------- 互動：找市長、Avery ---------- */
  const vips = () => { const L = window.__life && window.__life(); const out = []; if (!L) return window.__dogFakeVips || out;
    for (const w of L.walkers || []) if (w.P && (w.P.mayor || w.P.avery)) out.push(w); if (window.__dogFakeVips) out.push(...window.__dogFakeVips); return out; };   // __dogFakeVips：測試用
  const local = obj => { obj.getWorldPosition(V); root.worldToLocal(Q.copy(V)); return [Q.x, Q.z]; };
  const visible = w => { let o = w.P.obj; for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const inYard = (x, z) => HEX(x, z) > -.2 && z > -.4;
  const happy = (w, wave) => { try { w.P.react?.('開心大笑', 2.6); } catch (e) { }
    if (wave && !w.vis && !(w.cheer > 0)) { pet.getWorldPosition(V); w.face = V.clone(); w.wave = 2.2; } };
  addEventListener('wc-cheer', () => { if (st.mode === 'patrol' || st.mode === 'watch') { st.mode = 'joy'; st.t = 2.2; st.vip = null; } });

  /* ---------- 移動：往目標走，繞開障礙物，不出院子、不進房子 ---------- */
  /* 直直走會撞到東西（噴水池、雪橇）：先走到那個東西旁邊的繞行點 */
  function detour(tx, tz) {
    const dx = tx - st.x, dz = tz - st.z, L = Math.hypot(dx, dz); if (L < 1e-3) return [tx, tz];
    let best = null;
    for (const [ox, oz, r] of obs) { const u = ((ox - st.x) * dx + (oz - st.z) * dz) / (L * L); if (u <= 0 || u >= 1) continue;
      const cx = st.x + dx * u, cz = st.z + dz * u, e = Math.hypot(cx - ox, cz - oz); if (e > r + .04) continue;
      if (!best || u < best.u) best = { u, ox, oz, r, cx, cz, e }; }
    if (!best) return [tx, tz];
    let sx = best.cx - best.ox, sz = best.cz - best.oz; if (best.e < 1e-3) { sx = -dz; sz = dx; } const k = Math.hypot(sx, sz) || 1;
    return [best.ox + sx / k * (best.r + .22), best.oz + sz / k * (best.r + .22)];
  }
  function stepTo(tx0, tz0, speed, dt, out = 0) {
    const [tx, tz] = detour(tx0, tz0), dx = tx - st.x, dz = tz - st.z, d = Math.hypot(dx, dz);
    const D0 = Math.hypot(tx0 - st.x, tz0 - st.z);
    if (D0 < .03) return true;
    if(d<1e-6)return false;
    const s = Math.min(d, speed * dt); let nx = st.x + dx / d * s, nz = st.z + dz / d * s;
    for (const [ox, oz, r] of obs) { const ex = nx - ox, ez = nz - oz, e = Math.hypot(ex, ez); if (e < r) { nx = ox + ex / (e || 1) * r; nz = oz + ez / (e || 1) * r; } }   // 碰到就沿著邊滑過去
    [nx, nz] = inZ(nx, nz, -out);   // 不出活動區（陪人玩的時候可以往他那邊多出去一點）
    const mx = nx - st.x, mz = nz - st.z; if (Math.hypot(mx, mz) > 1e-4) st.yaw += ang(Math.atan2(mx, mz) - st.yaw) * Math.min(1, dt * 8);
    st.x = nx; st.z = nz; return D0 < .06;
  }
  const face = (x, z, dt) => { st.yaw += ang(Math.atan2(x - st.x, z - st.z) - st.yaw) * Math.min(1, dt * 6); };

  /* ---------- 自己玩：停下來時的小動作 ---------- */
  const game=dogGames(root,pet,st,Z,obs,stepTo,face);
  const IDLES = ['tail','sit', 'lie', 'sniff', 'bow', 'tilt', 'sit', 'sniff'];
  function pickIdle() { st.idle = IDLES[Math.floor(Math.random() * IDLES.length)]; if(st.idle==='tail') st.wait=4.4; st.idleT = { tail:4.4, sit: rnd(4, 7), lie: rnd(6, 10), sniff: rnd(2, 3.5), bow: 1.6, tilt: 2.2 }[st.idle]; }

  let tick = 0, near = null, tailPh = 0;
  anims.push((time, dt) => {
    dt = Math.min(dt || 0, .1); if (!dt) return;
    if (window.__dogTS) dt *= window.__dogTS;   // 測試用：加快時間
    if (window.__dogFakeTick) window.__dogFakeTick(dt);   // 測試用：假的市長/Avery 跟著遊戲時間走
    // 每 .3 秒找最近的市長／Avery
    if ((tick -= dt) <= 0) { tick = .3; near = null; let best = 1e9;
      for (const w of vips()) { if (!visible(w)) continue; const [x, z] = local(w.P.obj); if (!inYard(x, z)) continue; if(w.vis?.gname==='dogPlay' && w.vis.phase==='stay' && rig?.head)w.P.yardDogHead=rig.head;
        const d = zDist(x, z); const rank=d-(playingDog(w)?4:w===st.vip&&d<1.5?1.6:0); if (rank < best) { best = rank; near = { w, x, z, d }; } }
      for (const w of [...st.greeted]) if (!near || near.w !== w) st.greeted.delete(w);   // 離開了，下次再來還會迎接
      if (near && ['patrol', 'watch'].includes(st.mode)) {
        if (near.d < 1.0 && (!st.greeted.has(near.w) || (playingDog(near.w) && st.lastDogVisit!==near.w.vis))) { if(playingDog(near.w))st.lastDogVisit=near.w.vis; st.mode = 'run'; st.vip = near.w; st.t = 5; st.idle = null; }
        else if (near.d >= 1.0 && st.mode === 'patrol' && Math.random() < .5) { st.mode = 'watch'; st.t = rnd(4, 8); st.idle = null; } }
      if (st.vip && (!near || near.w !== st.vip || near.d > 1.5) && ['run', 'joy', 'play', 'bowplay', 'zoom'].includes(st.mode)) { st.mode = 'watch'; st.t = 3; st.vip = null; } }
    for (const k in T) T[k] = 0; T.wag = .22; T.wagF = 5; let moving = 0;
    const w = st.vip, vp = w && near && near.w === w ? [near.x, near.z] : null;
    const gameGait=game(dt,T,w,vp,rig);
    if(gameGait!==null) moving=gameGait;
    else switch (st.mode) {
      case 'patrol': {
        if (st.wait > 0) { st.wait -= dt; if (st.idle) { st.idleT -= dt; const I = st.idle;
            if(I==='tail') moving=chaseTail(st,T,dt); else if (I === 'sit') { T.sit = 1; T.hp = -.15; } else if (I === 'lie') { T.lie = 1; T.wag = .1; T.wagF = 2; } else if (I === 'sniff') { T.hp = .55; T.hy = .25 * Math.sin(time * 2); }
            else if (I === 'bow') { T.bow = 1; T.wag = .4; T.wagF = 11; } else if (I === 'tilt') { T.ht = .35 * Math.sign(Math.sin(time * .9)); }
            if (st.idleT <= 0) st.idle = null; } break; }
        moving = 1;
        if (stepTo(st.goal[0], st.goal[1], .17, dt)) { st.goal = rndZ(); if (Math.random() < .6) { st.wait = rnd(3, 7); pickIdle(); } }
        break; }
      case 'watch': {   // 市長／Avery 在院子別處：跑到活動區靠他那邊，坐著看他、搖尾巴
        if (!near) { st.mode = 'patrol'; break; }
        const [gx, gz] = inZ(near.x, near.z, .1);
        if (!stepTo(gx, gz, .45, dt)) { moving = 2; T.wag = .35; T.wagF = 10; }
        else { face(near.x, near.z, dt); T.sit = 1; T.hp = -.3; T.wag = .32; T.wagF = 9; }
        if ((st.t -= dt) <= 0) { st.mode = 'patrol'; st.wait = rnd(1, 3); }
        break; }
      case 'run': {   // 他走到活動區旁邊：跑過去迎接
        if (!vp || (st.t -= dt) <= 0) { st.mode = 'patrol'; st.vip = null; break; }
        const [gx, gz] = inZ(vp[0], vp[1], .05); moving = 2; T.wag = .35; T.wagF = 12;
        if (stepTo(gx, gz, .62, dt) || Math.hypot(st.x - vp[0], st.z - vp[1]) < .5) { st.mode = 'joy'; st.t = 2.6; happy(w, true); st.greeted.add(w); }
        break; }
      case 'joy': {   // 開心：跳兩三下、轉一圈、尾巴搖很快
        if (vp) {
          if(playingDog(w) && st.t>1.65 && Math.hypot(st.x-vp[0]-.40,st.z-vp[1])>.035){
            moving=1; stepTo(vp[0]+.40,vp[1],.44,dt,.2);
          }
          face(vp[0], vp[1], dt);
        }
        T.hop = Math.max(0, Math.sin(time * 9)) * .09; T.wag = .35; T.wagF = 13; T.hp = -.25; T.spin = st.t > .72 && st.t < 1.60 ? 1 : 0;
        if ((st.t -= dt) <= 0) { st.mode = st.vip ? 'play' : 'patrol'; st.trick = rnd(3, 5); }
        break; }
      case 'play': {   // 坐在他面前抬頭看；過一下就表演（市長邀玩、Avery 繞圈跑）
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        const cx = (Z[0] + Z[1]) / 2, cz = (Z[2] + Z[3]) / 2, dd = Math.hypot(cx - vp[0], cz - vp[1]) || 1, gx = vp[0] + (playingDog(w) ? .39 : (cx - vp[0]) / dd * .3), gz = vp[1] + (playingDog(w) ? 0 : (cz - vp[1]) / dd * .3);   // 坐在他面前（讓他摸得到頭）
        if (Math.hypot(gx - st.x, gz - st.z) > .1) { moving = 1; stepTo(gx, gz, .35, dt, .2); }
        else { face(vp[0], vp[1], dt); T.sit = 1; T.hp = -.4; T.ht = .12 * Math.sin(time * 1.3); T.wag = .3; T.wagF = 8; }   // 坐著抬頭給他摸，頭輕輕蹭
        if ((st.trick -= dt) <= 0) { if (w.P.avery) { st.mode = 'zoom'; st.t = 3.2; const c = inZ(vp[0], vp[1], .32); st.cz = c; st.a0 = Math.atan2(st.x - c[0], st.z - c[1]); } else { st.mode = 'bowplay'; st.t = 2.6; } }
        break; }
      case 'bowplay': {   // 跟市長玩：伏地邀玩（前低後高）再跳一下（12-10 家長：握手太小看不清楚，拿掉）
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        face(vp[0], vp[1], dt); if (st.t > 1.0) { T.bow = 1; T.wag = .35; T.wagF = 12; } else { T.hop = Math.max(0, Math.sin(time * 9)) * .08; T.wag = .35; T.wagF = 12; T.hp = -.25; }
        if (Math.abs(st.t - 1.0) < dt) happy(w, false);
        if ((st.t -= dt) <= 0) { st.mode = 'play'; st.trick = rnd(7, 11); }
        break; }
      case 'zoom': {   // 在活動區裡繞一小圈跑給 Avery 看
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        st.a0 += dt * 2.6; const r = .28, gx = st.cz[0] + Math.sin(st.a0) * r, gz = st.cz[1] + Math.cos(st.a0) * r;
        moving = 2; stepTo(gx, gz, 1.2, dt); T.wag = .35; T.wagF = 13;
        if (Math.abs(st.t - 2.0) < dt) happy(w, false);
        if ((st.t -= dt) <= 0) { st.mode = 'play'; st.trick = rnd(6, 10); }
        break; }
    }
    if (window.__dogPose) { Object.assign(T, window.__dogPose); moving = T.gait || 0; }   // 測試用：直接指定姿勢
    game.track(w,rig,T);
    // 走路的腳步
    T.gait = moving; const f = moving === 2 ? 10.5 : moving === 1 ? 7.5 : 0; P.ph += dt * f;
    for (const k in P) if (k !== 'ph') P[k] += (T[k] - P[k]) * Math.min(1, dt * (k === 'spin' ? 3 : 7));
    /* 12-19 22:28 家長：市長、Avery（和來院子的人）不可以直接穿過小狗 → 人走近時小狗自己讓開（站起來往旁邊退），人走過去再回來。
       在狗屋裡睡覺、正在被摸／餵的時候不讓（那時本來就靠在人旁邊）。 */
    if (rig && !(st.mode === 'home' && ['enter','turn','sleep','exit'].includes(st.homePhase)) && !(w && playingDog(w))) {
      const Lf = window.__life && window.__life(); let pushed = false;
      for (const p of (Lf && Lf.walkers) || []) { const o = p.P && p.P.obj; if (!o || !o.visible || !visible(p)) continue;
        const [px, pz] = local(o), ex = st.x - px, ez = st.z - pz, e = Math.hypot(ex, ez), R = .32; if (e >= R) continue;
        const k = e > 1e-4 ? 1 / e : 0, ux = e > 1e-4 ? ex * k : Math.cos(st.yaw + 1.6), uz = e > 1e-4 ? ez * k : Math.sin(st.yaw + 1.6);
        st.x = px + ux * R; st.z = pz + uz * R; pushed = true; }
      if (pushed) { for (const [ox, oz, r] of obs) { const ex = st.x - ox, ez = st.z - oz, e = Math.hypot(ex, ez); if (e < r) { st.x = ox + ex / (e || 1) * r; st.z = oz + ez / (e || 1) * r; } }
        if (st.mode === 'patrol') { st.wait = 0; st.idle = null; } moving = Math.max(moving, 1); T.sit = 0; T.lie = 0; } }
    pet.position.set(st.x, P.hop, st.z); pet.rotation.y = st.yaw + (st.mode === 'joy' ? THREE.MathUtils.smoothstep(1.60-st.t,0,.88) * Math.PI * 2 : 0);
    if (!rig) return;
    const G = gaitLegs(P.gait, P.ph);
    // 身體前後傾：坐（抬頭）、伏地邀玩（前低）、跑步的前後起伏；繞後腳附近轉，後腳踩在地上
    const pitch = -.42 * P.sit + .3 * P.bow, m = rig.model, pv = new THREE.Vector3(0, .12, -.2);
    m.rotation.x = pitch + G.rock; m.position.copy(pv).sub(pv.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), pitch + G.rock)); m.position.y += G.lift - .1 * P.lie;
    const leg = (o, base) => { if (o) o.rotation.x = base; };
    const fr = -pitch * .9 * (1 - P.bow) - .9 * P.bow - 1.35 * P.lie, br = -.95 * P.sit - .25 * P.bow + 1.35 * P.lie;
    leg(rig.FL, G.FL + fr); leg(rig.FR, G.FR + fr); leg(rig.BL, G.BL + br); leg(rig.BR, G.BR + br);
    if (rig.head) { rig.head.rotation.set(P.hp - pitch * .6, P.hy, P.ht); }
    if (rig.tail) { tailPh += dt * (3 + P.wagF * .4); rig.tail.rotation.z = Math.sin(tailPh) * Math.min(P.wag, .35); }   // 12-10 家長：尾巴不要搖太快太大（相位累加，換動作時才不會突然甩很快）
  });
  pet.userData.dog = st; window.__yardDog = { st, pet };
  return pet;
}
