/* 市長家的小狗（12-10 家長：放棄原本的貓和狗，專心做新的狗，多設計一些動作可以和市長、Avery 互動）。
   模型：models/ipad-pets/toy-dog.glb（blender/sdf_dog.py 產生；身體、頭、尾巴、四條腿各自一塊）。
   ─ 自己玩（沒有市長、Avery 在附近）：沿著院子裡的散步路線走走停停；停下來時隨機做：坐下、趴下、低頭聞地上、伏地邀玩、歪頭。
   ─ 市長或 Avery 走進院子：小狗跑過去迎接 → 原地跳兩三下、轉一圈、尾巴搖很快；市長、Avery 會開心大笑（沒有在走固定路線時還會停下來面向小狗揮手）。
   ─ 迎接完：跟在旁邊走（不擋路，在側後方）；他們停下來，小狗就坐在旁邊抬頭看；跟市長時偶爾「握手」舉起前腳，跟 Avery 時偶爾繞著她跑一圈。
   ─ 他們進屋：小狗跑到門口坐著等一下，再回去散步。
   ─ 蓋好、升級（wc-cheer）：小狗原地開心地跳。
   座標都是市長家的地塊座標（大門朝 +z）。不用球疊（照《建築風格與做法》二之六）。 */
import * as THREE from 'three';
import { afterKit } from './s1_kit.js';

const V = new THREE.Vector3(), Q = new THREE.Vector3();
const rnd = (a, b) => a + Math.random() * (b - a);
const ang = a => Math.atan2(Math.sin(a), Math.cos(a));
const HEX = (x, z) => Math.min(3.78 - Math.abs(z) / Math.sqrt(3) - Math.abs(x), 3.45 - Math.abs(z));   // 離地塊邊緣多遠（<0 在外面）

/* opts：route（散步路線 {pts,loop}）、obstacles（[[x,z,r],…] 要繞開的東西）、zMin（房子前緣，狗不走到房子裡）、door（門口的位置） */
export function yardDog(root, anims, height, opts) {
  const pet = new THREE.Group(); pet.name = '市長家的小狗'; pet.userData.moving = true; root.add(pet);   // moving：perf.js 不要把小狗合併成不會動的一塊
  const route = opts.route, pts = route.pts, obs = opts.obstacles || [], zMin = opts.zMin ?? .6, door = opts.door || [0, .95];
  const st = { x: pts[0][0], z: pts[0][1], yaw: 0, i: 1 % pts.length, dir: 1, mode: 'patrol', t: 0, idle: null, idleT: 0, wait: rnd(1, 3), vip: null, cool: new Map(), lastVip: null };
  pet.position.set(st.x, 0, st.z);
  // 姿勢參數（每一格往目標慢慢靠近，動作才順）
  const P = { gait: 0, ph: 0, sit: 0, lie: 0, bow: 0, paw: 0, hop: 0, spin: 0, hp: 0, ht: 0, hy: 0, wag: .22, wagF: 5 }, T = { ...P };
  let rig = null;

  afterKit('models/ipad-pets/toy-dog.glb', ({ scene }) => {
    const model = scene.clone(true), box = new THREE.Box3().setFromObject(model, true), k = height / (box.max.y - box.min.y);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 });
    model.traverse(o => { if (o.isMesh) { o.material = mat; o.castShadow = true; o.receiveShadow = true; o.userData.noRay = true; o.userData.noBake = true; } });
    const scaler = new THREE.Group(); scaler.scale.setScalar(k); scaler.position.y = -box.min.y * k; pet.add(scaler); scaler.add(model);
    const n = s => model.getObjectByName(s);
    rig = { model, head: n('head'), tail: n('tail'), body: n('body'), FL: n('legFL'), FR: n('legFR'), BL: n('legBL'), BR: n('legBR') };
    for (const key of ['head', 'tail', 'FL', 'FR', 'BL', 'BR']) if (rig[key]) rig[key].userData.base = rig[key].position.clone();
  });

  /* ---------- 互動：找市長、Avery ---------- */
  const vips = () => { const L = window.__life && window.__life(); const out = []; if (!L) return window.__dogFakeVips || out;
    for (const w of L.walkers || []) if (w.P && (w.P.mayor || w.P.avery)) out.push(w); if (window.__dogFakeVips) out.push(...window.__dogFakeVips); return out; };   // __dogFakeVips：測試用
  const local = obj => { obj.getWorldPosition(V); root.worldToLocal(Q.copy(V)); return [Q.x, Q.z]; };
  const visible = w => { let o = w.P.obj; for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const inYard = (x, z) => HEX(x, z) > -.2 && z > zMin - .4;
  const happy = (w, wave) => { try { w.P.react?.('開心大笑', 2.6); } catch (e) { }
    if (wave && !w.vis && !(w.cheer > 0)) { pet.getWorldPosition(V); w.face = V.clone(); w.wave = 2.2; } };
  addEventListener('wc-cheer', () => { if (st.mode === 'patrol') { st.mode = 'joy'; st.t = 2.2; st.vip = null; } });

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
  function stepTo(tx0, tz0, speed, dt) {
    const [tx, tz] = detour(tx0, tz0), dx = tx - st.x, dz = tz - st.z, d = Math.hypot(dx, dz);
    const D0 = Math.hypot(tx0 - st.x, tz0 - st.z);
    if (D0 < .03) return true;
    const s = Math.min(d, speed * dt); let nx = st.x + dx / d * s, nz = st.z + dz / d * s;
    for (const [ox, oz, r] of obs) { const ex = nx - ox, ez = nz - oz, e = Math.hypot(ex, ez); if (e < r) { nx = ox + ex / (e || 1) * r; nz = oz + ez / (e || 1) * r; } }   // 碰到就沿著邊滑過去
    for (let k = 0; k < 30 && HEX(nx, nz) < .22; k++) { nx *= .96; nz = 1.4 + (nz - 1.4) * .96; }   // 不出院子（往院子中間拉回來）
    if (nz < zMin && Math.abs(nx) > .35) nz = zMin;
    const mx = nx - st.x, mz = nz - st.z; if (Math.hypot(mx, mz) > 1e-4) st.yaw += ang(Math.atan2(mx, mz) - st.yaw) * Math.min(1, dt * 8);
    st.x = nx; st.z = nz; return D0 < .06;
  }
  const face = (x, z, dt) => { st.yaw += ang(Math.atan2(x - st.x, z - st.z) - st.yaw) * Math.min(1, dt * 6); };

  /* ---------- 自己玩：停下來時的小動作 ---------- */
  const IDLES = ['sit', 'lie', 'sniff', 'bow', 'tilt', 'sit', 'sniff'];
  function pickIdle() { st.idle = IDLES[Math.floor(Math.random() * IDLES.length)]; st.idleT = { sit: rnd(4, 7), lie: rnd(6, 10), sniff: rnd(2, 3.5), bow: 1.6, tilt: 2.2 }[st.idle]; }

  let tick = 0;
  anims.push((time, dt) => {
    dt = Math.min(dt || 0, .1); if (!dt) return;
    if (window.__dogTS) dt *= window.__dogTS;   // 測試用：加快時間
    if (window.__dogFakeTick) window.__dogFakeTick(dt);   // 測試用：假的市長/Avery 跟著遊戲時間走
    // 每 .3 秒看一下市長、Avery 有沒有走進院子
    if ((tick -= dt) <= 0) { tick = .3;
      for (const [w, c] of st.cool) if (c - .3 <= 0) st.cool.delete(w); else st.cool.set(w, c - .3);
      if (st.mode === 'patrol' || st.mode === 'joy' && !st.vip) for (const w of vips()) {
        if (!visible(w) || st.cool.has(w)) continue; const [x, z] = local(w.P.obj);
        if (inYard(x, z) && Math.hypot(x - st.x, z - st.z) < 3.6) { st.mode = 'run'; st.vip = w; st.t = 6; st.idle = null; break; } } }
    for (const k in T) T[k] = 0; T.wag = .22; T.wagF = 5; let moving = 0;
    const w = st.vip, vp = w && visible(w) ? local(w.P.obj) : null;
    switch (st.mode) {
      case 'patrol': {
        if (st.wait > 0) { st.wait -= dt; if (st.idle) { st.idleT -= dt; const I = st.idle;
            if (I === 'sit') { T.sit = 1; T.hp = -.15; } else if (I === 'lie') { T.lie = 1; T.wag = .1; T.wagF = 2; } else if (I === 'sniff') { T.hp = .55; T.hy = .25 * Math.sin(time * 2); }
            else if (I === 'bow') { T.bow = 1; T.wag = .4; T.wagF = 11; } else if (I === 'tilt') { T.ht = .35 * Math.sign(Math.sin(time * .9)); }
            if (st.idleT <= 0) st.idle = null; } break; }
        const [tx, tz] = pts[st.i]; moving = 1;
        if (stepTo(tx, tz, .17, dt)) { if (route.loop) st.i = (st.i + 1) % pts.length; else { if (st.i + st.dir < 0 || st.i + st.dir >= pts.length) st.dir = -st.dir; st.i += st.dir; }
          if (Math.random() < .55) { st.wait = rnd(3, 7); pickIdle(); } }
        break; }
      case 'run': {   // 跑過去迎接（停在他側邊一點）
        if (!vp || (st.t -= dt) <= 0) { st.mode = 'patrol'; st.vip = null; break; }
        const dx = st.x - vp[0], dz = st.z - vp[1], d = Math.hypot(dx, dz) || 1, gx = vp[0] + dx / d * .45, gz = vp[1] + dz / d * .45;
        moving = 2; T.wag = .45; T.wagF = 14;
        if (stepTo(gx, gz, .62, dt) || d < .5) { st.mode = 'joy'; st.t = 2.6; happy(w, true); st.cool.set(w, 40); }
        break; }
      case 'joy': {   // 開心：跳兩三下、轉一圈、尾巴搖很快
        if (vp) face(vp[0], vp[1], dt);
        T.hop = Math.max(0, Math.sin(time * 9)) * .09; T.wag = .5; T.wagF = 16; T.hp = -.25; T.spin = st.t > 1.6 && st.t < 2.4 ? 1 : 0;
        if ((st.t -= dt) <= 0) { st.mode = st.vip ? 'heel' : 'patrol'; st.t = 0; st.trick = rnd(4, 8); }
        break; }
      case 'heel': {   // 跟在旁邊；他停下來就坐下抬頭看；偶爾握手（市長）、繞圈跑（Avery）
        if (!vp) { st.mode = 'door'; st.t = rnd(4, 6); break; }
        if (!inYard(vp[0], vp[1])) { st.mode = 'patrol'; st.vip = null; break; }
        const yaw = w.P.obj.getWorldQuaternion(new THREE.Quaternion()), fwd = new THREE.Vector3(0, 0, 1).applyQuaternion(yaw);
        root.getWorldQuaternion(yaw).invert(); fwd.applyQuaternion(yaw);
        const side = st.x - vp[0] >= 0 ? 1 : -1, gx = vp[0] - fwd.x * .15 + fwd.z * .45 * side, gz = Math.max(zMin + .08, vp[1] - fwd.z * .15 - fwd.x * .45 * side);   // 在旁邊稍後一點；不要算到房子裡
        const moved = st.lastVip ? Math.hypot(vp[0] - st.lastVip[0], vp[1] - st.lastVip[1]) / dt : 0; st.lastVip = vp.slice();
        if (Math.hypot(gx - st.x, gz - st.z) > .16) { moving = moved > .3 ? 2 : 1; stepTo(gx, gz, moved > .3 ? .5 : .25, dt); T.wag = .35; T.wagF = 10; }
        else { face(vp[0], vp[1], dt); T.sit = 1; T.hp = -.45; T.wag = .3; T.wagF = 8;
          if ((st.trick -= dt) <= 0) { st.mode = w.P.avery ? 'zoom' : 'paw'; st.t = w.P.avery ? 3.2 : 2.6; st.a0 = Math.atan2(st.x - vp[0], st.z - vp[1]); } }
        break; }
      case 'paw': {   // 坐著舉起前腳「握手」
        if (!vp || !inYard(vp[0], vp[1])) { st.mode = 'door'; st.t = 5; break; }
        face(vp[0], vp[1], dt); T.sit = 1; T.paw = 1; T.hp = -.4; T.ht = .2; T.wag = .45; T.wagF = 12;
        if (Math.abs(st.t - 1.3) < dt) happy(w, false);
        if ((st.t -= dt) <= 0) { st.mode = 'heel'; st.trick = rnd(8, 14); }
        break; }
      case 'zoom': {   // 繞著 Avery 跑一圈
        if (!vp || !inYard(vp[0], vp[1])) { st.mode = 'door'; st.t = 5; break; }
        st.a0 += dt * 2.2; const r = .62, gx = vp[0] + Math.sin(st.a0) * r, gz = vp[1] + Math.cos(st.a0) * r;
        moving = 2; stepTo(gx, gz, 1.4, dt); T.wag = .5; T.wagF = 16;
        if (Math.abs(st.t - 2.0) < dt) happy(w, false);
        if ((st.t -= dt) <= 0) { st.mode = 'heel'; st.trick = rnd(8, 14); }
        break; }
      case 'door': {   // 他們進屋了：跑到門口坐著等
        const at = stepTo(door[0], door[1], .45, dt); moving = at ? 0 : 2;
        if (at) { face(0, door[1] - 1, dt); T.sit = 1; T.hp = -.3; T.wag = .25; T.wagF = 6; if ((st.t -= dt) <= 0) { st.mode = 'patrol'; st.vip = null; st.wait = rnd(1, 3); } }
        break; }
    }
    if (window.__dogPose) { Object.assign(T, window.__dogPose); moving = T.gait || 0; }   // 測試用：直接指定姿勢
    // 走路的腳步
    T.gait = moving; const f = moving === 2 ? 13 : moving === 1 ? 7.5 : 0; P.ph += dt * f;
    for (const k in P) if (k !== 'ph') P[k] += (T[k] - P[k]) * Math.min(1, dt * (k === 'spin' ? 3 : 7));
    pet.position.set(st.x, P.hop, st.z); pet.rotation.y = st.yaw + (st.mode === 'joy' ? Math.min(1, Math.max(0, (2.4 - st.t) / .8)) * Math.PI * 2 * (st.t < 2.4 && st.t > 1.6 ? 1 : 0) : 0);
    if (!rig) return;
    const g = Math.min(1, P.gait), amp = (P.gait > 1.2 ? .62 : .42) * g, s = Math.sin(P.ph) * amp;
    // 身體前後傾：坐（抬頭）、伏地邀玩（前低）；繞後腳附近轉，後腳踩在地上
    const pitch = -.42 * P.sit + .3 * P.bow, m = rig.model, pv = new THREE.Vector3(0, .12, -.2);
    m.rotation.x = pitch; m.position.copy(pv).sub(pv.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), pitch)); m.position.y -= .1 * P.lie + Math.abs(Math.sin(P.ph)) * .012 * g;
    const leg = (o, base) => { if (o) o.rotation.x = base; };
    leg(rig.FL, s - pitch * .9 * (1 - P.bow) - .9 * P.bow - 1.35 * P.lie - 1.15 * P.paw + Math.sin(P.ph * 0 + performance.now() / 180) * .25 * P.paw);
    leg(rig.BR, s - .95 * P.sit - .25 * P.bow + 1.35 * P.lie);
    leg(rig.FR, -s - pitch * .9 * (1 - P.bow) - .9 * P.bow - 1.35 * P.lie);
    leg(rig.BL, -s - .95 * P.sit - .25 * P.bow + 1.35 * P.lie);
    if (rig.head) { rig.head.rotation.set(P.hp - pitch * .6, P.hy, P.ht); }
    if (rig.tail) rig.tail.rotation.z = Math.sin(performance.now() / 1000 * P.wagF) * P.wag;
  });
  pet.userData.dog = st; window.__yardDog = { st, pet };
  return pet;
}
