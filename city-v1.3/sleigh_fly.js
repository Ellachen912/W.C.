/* 聖誕飛天雪橇（12-12 家長）：聖誕老公公坐雪橇，4 隻麋鹿拉著，每隔一陣子繞市民廣場、市政廳、市長的家上方飛一圈。
   麋鹿前腳一起動、後腳一起動（頂點蒙皮：繞肩／髖轉、膝蓋會彎，腿和身體接縫不會斷）。只在聖誕跨年期間建立。
   模型：Santa's sleigh (WIP) by UlissesVinicios，CC-BY 4.0（https://sketchfab.com/3d-models/santa-s-sleigh-wip-83d87df1b937482ba57792bac8830d9c） */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildCuteSanta } from './santa_cute.js?v=9';
import { activeFestival } from './festival.js?v=1ef';

const FORCE = new URLSearchParams(location.search).get('sleighfly') === '1';   // 測試：一直飛
const EVERY = 60, DUR = 30, FIRST = 6, SCALE = .7;   // 每 60 秒飛一次、一圈 30 秒、載入後 6 秒第一次、縮放

export function initSleighFlight({ scene, curB, plotPos }) {
  if (activeFestival() !== 'xmas' && !FORCE) return { update() {} };
  const root = new THREE.Group(); root.visible = false; root.name = '飛天雪橇'; scene.add(root);
  const deer = []; let wave = null;   // {mesh, pos, nor, rest, nrest, wF, wR, wk, ph}
  let ready = false, curve = null, lastKey = '';
  new GLTFLoader().load('models/xmas/flying-sleigh.glb?v=5', gltf => {
    const m = gltf.scene; m.scale.setScalar(SCALE); root.add(m);
    m.traverse(o => {
      if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; o.userData.noBake = true; }
      const mm = /^D([AB])([LR])_b_/.exec(o.name);
      if (mm && o.isMesh) deer.push(rigDeer(o, mm[1] === 'A' ? 1.505 : 2.86, (mm[1] === 'A' ? 0 : .5) + (mm[2] === 'L' ? 0 : .25)));
    });
    // 聖誕老公公：用廣場那隻可愛的（同一支程式 santa_cute.js），坐在長椅上，右手揮手
    const lin = (r, g, b, rough = .7, metal = 0) => new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(r, g, b, THREE.LinearSRGBColorSpace), roughness: rough, metalness: metal });
    const sa = buildCuteSanta({ 'Santa warm skin': lin(.86, .53, .32, .6), 'Red velvet ribbons': lin(.86, .009, .018), 'Fresh snow': lin(.91, .95, 1, .85), 'Coal': lin(.012, .018, .018, .6), 'Champagne brass': lin(.85, .55, .15, .5, 0) }, { seated: true });
    if (sa) { sa.group.scale.setScalar(.65); sa.group.position.set(0, .03, -.34); sa.group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.userData.noBake = true; } }); m.add(sa.group); wave = sa.wave; }
    ready = true;
  }, undefined, e => console.warn('飛天雪橇載入失敗', e));

  // 麋鹿腿：不把腿切開，改成每個頂點依高度／前後位置給權重，繞肩（髖）和膝轉（像骨架蒙皮），接縫處不會破
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const HIP = .27, KNEE = .14;
  function rigDeer(mesh, c, ph) {
    const pos = mesh.geometry.attributes.position, nor = mesh.geometry.attributes.normal, n = pos.count;
    const rest = pos.array.slice(), nrest = nor ? nor.array.slice() : null;
    const wF = new Float32Array(n), wR = new Float32Array(n), wk = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const y = rest[i * 3 + 1], z = rest[i * 3 + 2];
      const h = 1 - sm(.2, .36, y);                       // 越低（越靠近蹄）權重越大
      wF[i] = h * sm(c - .21, c - .13, z);                 // 前腳
      wR[i] = h * (1 - sm(c - .21, c - .13, z));           // 後腳
      wk[i] = 1 - sm(.1, .18, y);                         // 膝蓋以下
    }
    mesh.userData.zc = c; mesh.userData.baseY = mesh.position.y;
    return { mesh, pos, nor, rest, nrest, wF, wR, wk, ph, c };
  }
  const rotX = (a, b, ang, py, pz, out, i) => { const cs = Math.cos(ang), sn = Math.sin(ang), y = a - py, z = b - pz; out[0] = py + y * cs - z * sn; out[1] = pz + y * sn + z * cs; };
  function poseDeer(d, ph) {
    const A = .6, AR = .55, K = .85;
    const aF = Math.sin(ph) * A + .05, aR = -Math.sin(ph + 2.3) * AR - .04;            // 正＝腳往後
    const kF = K * Math.max(0, -Math.cos(ph)), kR = K * Math.max(0, Math.cos(ph + 2.3));  // 腳往前擺時膝蓋彎起來（把蹄抬起）
    const bob = Math.sin(ph - .8) * .035;
    const { pos, nor, rest, nrest, wF, wR, wk, c } = d, a = pos.array, na = nor ? nor.array : null, o = [0, 0];
    const fz = c + .1, rz = c - .38;
    for (let i = 0, n = pos.count; i < n; i++) {
      const x = rest[i * 3], y0 = rest[i * 3 + 1], z0 = rest[i * 3 + 2];
      const wf = wF[i], wr = wR[i];
      if (wf < .001 && wr < .001) { a[i * 3 + 1] = y0 + bob; a[i * 3 + 2] = z0; if (na) { na[i * 3 + 1] = nrest[i * 3 + 1]; na[i * 3 + 2] = nrest[i * 3 + 2]; } continue; }
      const front = wf >= wr, w = front ? wf : wr, pz = front ? fz : rz;
      const ak = (front ? kF : kR) * wk[i] * w, ah = (front ? aF : aR) * w, ang = ak + ah;
      let y = y0, z = z0;
      rotX(y, z, ak, KNEE, pz, o); y = o[0]; z = o[1];        // 先彎膝
      rotX(y, z, ah, HIP, pz, o);                              // 再轉肩／髖
      a[i * 3 + 1] = o[0] + bob; a[i * 3 + 2] = o[1];
      if (na) { const ny = nrest[i * 3 + 1], nz = nrest[i * 3 + 2], cs = Math.cos(ang), sn = Math.sin(ang); na[i * 3 + 1] = ny * cs - nz * sn; na[i * 3 + 2] = ny * sn + nz * cs; }
    }
    pos.needsUpdate = true; if (nor) nor.needsUpdate = true;
  }

  const buildCurve = () => {
    const B = curB(), pts = [];
    for (const pid in B) { const t = B[pid] && B[pid].t; if (t === 'plaza' || t === 'hall' || t === 'mayor') { const p = plotPos(pid, B[pid]); pts.push({ x: p.x, z: p.z, y: t === 'plaza' ? 9 : 6.2 }); } }
    const key = pts.map(p => p.x.toFixed(1) + ',' + p.z.toFixed(1)).join(';');
    if (key === lastKey && curve) return; lastKey = key;
    if (!pts.length) { curve = null; return; }
    let cx = 0, cz = 0; for (const p of pts) { cx += p.x; cz += p.z; } cx /= pts.length; cz /= pts.length;
    let ring = pts.slice();
    if (ring.length < 3) { const r = 5; ring = []; for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; ring.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, y: 7 }); } }
    ring.sort((a, b) => Math.atan2(a.z - cz, a.x - cx) - Math.atan2(b.z - cz, b.x - cx));
    const v = [];   // 每兩個目標中間再加一個往外凸一點的點，轉彎比較圓
    for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length]; v.push(new THREE.Vector3(a.x, a.y, a.z)); const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, dx = mx - cx, dz = mz - cz, d = Math.hypot(dx, dz) || 1; v.push(new THREE.Vector3(mx + dx / d * 2.5, (a.y + b.y) / 2 + 1, mz + dz / d * 2.5)); }
    curve = new THREE.CatmullRomCurve3(v, true, 'centripetal');
  };

  const tmp = new THREE.Vector3(), tan = new THREE.Vector3();
  let prevYaw = 0, roll = 0;
  return {
    update(t, dt) {
      if (!ready) return;
      const k = window.__sleighU != null ? window.__sleighU : FORCE ? (t % DUR) / DUR : ((t - FIRST) % EVERY) / DUR;
      if (!FORCE && (t < FIRST || k > 1)) { root.visible = false; return; }
      buildCurve(); if (!curve) { root.visible = false; return; }
      root.visible = true;
      const u = Math.min(k, .9999);
      curve.getPointAt(u, tmp); curve.getTangentAt(u, tan);
      root.position.copy(tmp); root.position.y += Math.sin(t * 2.2) * .12;
      const yaw = Math.atan2(tan.x, tan.z); let dy = yaw - prevYaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
      prevYaw = yaw; roll += ((-dy / Math.max(dt, .001)) * .35 - roll) * Math.min(1, dt * 3);
      root.rotation.set(-tan.y * .6, yaw, Math.max(-.25, Math.min(.25, roll)), 'YXZ');
      const s = Math.min(1, u * DUR / 1.5, (1 - u) * DUR / 1.5); root.scale.setScalar(Math.max(.001, s));
      const ph = t * 6;   // 一個步伐約 1 秒（之前太快，看起來像甩腳）
      for (const d of deer) poseDeer(d, ph + d.ph * .8);
      if (wave) { wave.rotation.z = 2.45 + Math.sin(t * 7) * .28; wave.rotation.x = Math.sin(t * 3.5) * .12; }   // 揮手
    },
  };
}
