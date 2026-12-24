/* 聖誕飛天雪橇（12-12 家長）：聖誕老公公坐雪橇，4 隻麋鹿拉著，每隔一陣子繞市民廣場、市政廳、市長的家上方飛一圈。
   麋鹿前腳一起動、後腳一起動（頂點蒙皮：繞肩／髖轉、膝蓋會彎，腿和身體接縫不會斷）。只在聖誕跨年期間建立。
   模型：Santa's sleigh (WIP) by UlissesVinicios，CC-BY 4.0（https://sketchfab.com/3d-models/santa-s-sleigh-wip-83d87df1b937482ba57792bac8830d9c） */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildCuteSanta } from './santa_cute.js?v=11';
import { rigDeer, poseDeer, Reins, Bells, Moonlight, poseSantaArms } from './sleigh_anim.js?v=gpu1';
import { NIGHT } from './lib.js';
import { fuse } from './fuse.js?v=1';
import { santaSeason } from './santa_season.js';
import { sleighMusic } from './ambient.js?v=sl1';
import { activeFestival } from './festival.js?v=1ef';

const FORCE = new URLSearchParams(location.search).get('sleighfly') === '1';   // 測試：一直飛
const EVERY = 90, DUR = 50, FIRST = 6, SCALE = .7;   // 每 90 秒飛一次、一圈 50 秒（家長 12-15：飛久一點）、載入後 6 秒第一次、模型縮放
const RING_SCALE = 1.7, RING_MIN = 12, FADE = 2.5;   // 家長 12-15：飛大圈一點（路線從中心往外放大 1.7 倍、半徑至少 12）；出現／消失用淡入淡出 2.5 秒，不再縮放

export function initSleighFlight({ scene, curB, plotPos, camera }) {
  if (!santaSeason() && !FORCE) return { update() {} };   // 只到 12/25
  const root = new THREE.Group(); root.visible = false; root.name = '飛天雪橇'; scene.add(root);
  const deer = [], deerInfo = {}; let SA = null, reins = null, bells = null, moon = null, mRoot = null; const hL = new THREE.Vector3(), hR = new THREE.Vector3(), hook = new THREE.Vector3();   // {mesh, pos, nor, rest, nrest, wF, wR, wk, ph}
  let ready = false, curve = null, lastKey = '';
  Promise.all([new GLTFLoader().loadAsync('models/xmas/flying-sleigh.glb?v=5'),new GLTFLoader().loadAsync('models/xmas/flying-elk.glb?v=1')]).then(([gltf, elkModel]) => {
    const m = gltf.scene; m.scale.setScalar(SCALE); root.add(m);
    m.traverse(o=>{if(/^D[AB][LR]_/.test(o.name))o.visible=false})
    for(let row of ['A','B'])for(let side of ['L','R']){
      const c=row==='A'?1.505:2.86, xc=side==='L'?-.37:.37,po=(row==='A'?0:.5)+(side==='L'?0:.25)
      deerInfo[row+side]={c,xc,row,phOff:po}
      elkModel.scene.traverse(piece=>{
        if(!piece.isMesh)return
        const o=piece.clone();o.geometry=piece.geometry.clone().translate(xc,0,c)
        o.frustumCulled=false;m.add(o);deer.push(rigDeer(o,c,xc,po))
      })
    }
    // 聖誕老公公：用廣場那隻可愛的（同一支程式 santa_cute.js），坐在長椅上，右手揮手
    const lin = (r, g, b, rough = .7, metal = 0) => new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(r, g, b, THREE.LinearSRGBColorSpace), roughness: rough, metalness: metal });
    const SM = { 'Santa warm skin': lin(.86, .53, .32, .6), 'Red velvet ribbons': lin(.86, .009, .018), 'Fresh snow': lin(.91, .95, 1, .85), 'Coal': lin(.012, .018, .018, .6), 'Champagne brass': lin(.85, .55, .15, .5, 0) };
    const sa = buildCuteSanta(SM, { seated: true, face: 'real' });
    if (sa) {
      sa.group.scale.setScalar(.65); sa.group.position.set(0, .03, -.34); sa.group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.userData.noBake = true; } }); m.add(sa.group); SA = sa; mRoot = m;
      reins = new Reins(m, Object.values(deerInfo)); bells = new Bells(m, Object.values(deerInfo));
      moon = new Moonlight(m, Object.values(SM)); m.traverse(o => { if (o.isMesh && /^S_lamps_Material002/.test(o.name)) { o.material = o.material.clone(); moon.addLamp(o.material); } });
      fuse(sa.group, { pivots: [sa.armL, sa.armR], keep: [sa.armL.userData.hand, sa.armR.userData.hand] });   // 12-24 優化：老公公 43 個零件照材質合起來，手臂照樣會動
      poseSantaArms(SA, 0); handPos(); hook.copy(hR).add(new THREE.Vector3(0, -.06, .02));
    }
    ready = true;
  }).catch(e => console.warn('飛天雪橇載入失敗', e));

  // 手在雪橇座標的位置（缰繩接手用）
  const tv = new THREE.Vector3();
  function handPos() {
    mRoot.updateWorldMatrix(true, true);
    SA.armL.userData.hand.getWorldPosition(hL); mRoot.worldToLocal(hL);
    SA.armR.userData.hand.getWorldPosition(hR); mRoot.worldToLocal(hR);
  }
  const buildCurve = () => {
    const B = curB(), pts = [];
    for (const pid in B) { const t = B[pid] && B[pid].t; if (t === 'plaza' || t === 'hall' || t === 'mayor') { const p = plotPos(pid, B[pid]); pts.push({ x: p.x, z: p.z, y: t === 'plaza' ? 11 : 9.5 }); } }
    const key = pts.map(p => p.x.toFixed(1) + ',' + p.z.toFixed(1)).join(';');
    if (key === lastKey && curve) return; lastKey = key;
    if (!pts.length) { curve = null; return; }
    let cx = 0, cz = 0; for (const p of pts) { cx += p.x; cz += p.z; } cx /= pts.length; cz /= pts.length;
    let ring = pts.slice();
    if (ring.length < 3) { const r = RING_MIN; ring = []; for (let i = 0; i < 4; i++) { const a = i / 4 * Math.PI * 2; ring.push({ x: cx + Math.cos(a) * r, z: cz + Math.sin(a) * r, y: 7 }); } }
    { let avg = 0; for (const p of ring) avg += Math.hypot(p.x - cx, p.z - cz); avg /= ring.length;   // 圈子放大：從中心往外推，最小半徑 RING_MIN
      const f = Math.max(RING_SCALE, avg > 0.01 ? RING_MIN / avg : 1); ring = ring.map(p => ({ x: cx + (p.x - cx) * f, z: cz + (p.z - cz) * f, y: p.y })); }
    ring.sort((a, b) => Math.atan2(a.z - cz, a.x - cx) - Math.atan2(b.z - cz, b.x - cx));
    const v = [];   // 每兩個目標中間再加一個往外凸一點的點，轉彎比較圓
    for (let i = 0; i < ring.length; i++) { const a = ring[i], b = ring[(i + 1) % ring.length]; v.push(new THREE.Vector3(a.x, a.y, a.z)); const mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, dx = mx - cx, dz = mz - cz, d = Math.hypot(dx, dz) || 1; v.push(new THREE.Vector3(mx + dx / d * 5, (a.y + b.y) / 2 + 1, mz + dz / d * 5)); }
    curve = new THREE.CatmullRomCurve3(v, true, 'centripetal');
  };

  // 淡出：整台雪橇（麋鹿、雪橇、老公公、缰繩、鈴鐺）的材質一起調透明度；飛行中維持不透明（不影響效能和排序）
  let lastA = 1;
  function setAlpha(a) {
    if (Math.abs(a - lastA) < .003 && !(a >= 1 && lastA < 1)) return; lastA = a;
    root.traverse(o => {
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; if (!o.isMesh && !o.isSprite && !o.isLine && !o.isPoints) return;
      for (const m of ms) {
        if (m.userData._fo === undefined) { m.userData._fo = m.opacity; m.userData._ft = m.transparent; }
        const need = m.userData._ft || a < 1;
        if (m.transparent !== need) { m.transparent = need; m.needsUpdate = true; }
        m.opacity = m.userData._fo * a;
      }
    });
  }
  const tmp = new THREE.Vector3(), tan = new THREE.Vector3();
  let prevYaw = 0, roll = 0;
  return {
    update(t, dt) {
      if (!ready) return;
      const k = window.__sleighU != null ? window.__sleighU : FORCE ? (t % DUR) / DUR : ((t - FIRST) % EVERY) / DUR;
      if (!FORCE && (t < FIRST || k > 1)) { root.visible = false; sleighMusic(0, false); return; }
      buildCurve(); if (!curve) { root.visible = false; sleighMusic(0, false); return; }
      root.visible = true;
      const u = Math.min(k, .9999), alpha = Math.max(0, Math.min(1, u * DUR / FADE, (1 - u) * DUR / FADE));   // 淡入淡出
      setAlpha(alpha);
      { const d = camera ? camera.position.distanceTo(root.position) : 30, f = Math.max(0, Math.min(1, (d - 10) / 60)); sleighMusic((1 - .75 * f * f * (3 - 2 * f)) * alpha, true); }   // 離鏡頭近（<10）全音量、遠（>70）剩 25%，永遠聽得到
      curve.getPointAt(u, tmp); curve.getTangentAt(u, tan);
      root.position.copy(tmp); root.position.y += Math.sin(t * 2.2) * .12;
      const yaw = Math.atan2(tan.x, tan.z); let dy = yaw - prevYaw; while (dy > Math.PI) dy -= 2 * Math.PI; while (dy < -Math.PI) dy += 2 * Math.PI;
      prevYaw = yaw; roll += ((-dy / Math.max(dt, .001)) * .35 - roll) * Math.min(1, dt * 3);
      root.rotation.set(-tan.y * .6, yaw, Math.max(-.25, Math.min(.25, roll)), 'YXZ');
      const ph = t * 4.15;   // 一個步伐約 1 秒（之前太快，看起來像甩腳）
      for (const d of deer) poseDeer(d, ph + d.ph * .8);
      if (SA && reins) { const { kf, bw } = poseSantaArms(SA, t); handPos(); reins.update(t, ph, hL, hR, hook, kf, bw); bells.update(t, ph, NIGHT.k); moon.update(NIGHT.k); }   // 握缰繩甩一甩、偶爾揮手
    },
  };
}
