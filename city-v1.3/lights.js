/* 傍晚與晚上的打燈系統（家長 2026-12-09 起）
   原則（見《建築風格與做法》二之四）：低位暖白投射燈、從主體前面往上打、中心向外柔和漸淡、照出立體感。
   效能：真的聚光燈只有 POOL 盞（白天完全沒亮時整組 visible=false，不然白天也在算；傍晚才打開，開關那一下會重編 shader 一次），
   每一格畫面指派給鏡頭最近、而且現在該亮的建築；其他建築只有「假光」（柔光貼圖，幾乎不花效能）。
   每棟建築在 NIGHT_LIGHTS[建築代號] 登記：燈具位置、照哪裡（建築自己的座標，原點是那塊地的中心，正面 +z）。 */
import * as THREE from 'three';
import { NIGHT } from './lib.js';

export const POOL = 4;   // 12-09 優化：6→4，真聚光燈每盞都讓整座城每個像素多算一次
const COL = '#ffd9a8';

/* tier：'A' 傍晚和晚上都亮；'B' 只在傍晚亮。fix：[燈位 x,y,z, 照向 x,y,z]；pool：地上柔光 [中心 x,z, 寬, 深] */
export const NIGHT_LIGHTS = {
  hall:        { tier: 'A', fix: [[-2.4, .4, 2.6, -.6, 1.4, .6], [2.4, .4, 2.6, .6, 1.4, .6]], pool: [0, 1.6, 5, 3] },
  nightmarket: { tier: 'A', boost: .75, fix: [[-3.4, .7, 3.4, -.9, 1.0, .5], [3.4, .7, 3.4, .9, 1.0, .5]], back: [[-3.4, .7, -3.4, -.9, 1.0, -.5], [3.4, .7, -3.4, .9, 1.0, -.5]], pool: [0, -.2, 6.4, 5] },   // 12-09 家長：從六角形邊緣往中間打，不要探照燈
  firedept   : { tier: 'A', fix: [[-2.1, 0.4, 1.8, -0.6, 1.5, 0.5], [2.1, 0.4, 1.8, 0.6, 1.5, 0.5]], pool: [0.0, 1.0, 7.1, 3.2] },   // 消防總局（12-09 補）
  police     : { tier: 'A', fix: [[-2.1, 0.4, 1.8, -0.6, 1.5, 0.5], [2.1, 0.4, 1.8, 0.6, 1.5, 0.5]], pool: [0.0, 1.0, 7.1, 3.2] },   // 警察總部（12-09 補）
  zoo:         { tier: 'B', fix: [[-6.4, .4, 2.3, -5.2, 1.0, 1.0], [-3.4, .4, 2.4, -3.0, 1.0, .7]], pool: [-5, 1.5, 10, 4.5] },
  mayor:       { tier: 'A', boost: .6, fix: [[-1.7, .4, 1.9, -.6, 1.2, -.1], [1.9, .4, 1.9, .8, 1.2, -.1], [2.9, .5, 3.1, 1.8, .2, 1.7]], back: [[-1.7, .4, -1.9, -.6, 1.2, .1], [1.9, .4, -1.9, .8, 1.2, .1]], pool: [1.0, 1.8, 7, 4.4] },
  plaza      : { tier: 'A', fix: [[-2.2, 0.4, 3.4, -0.7, 1.5, 1.1], [2.2, 0.4, 3.4, 0.7, 1.5, 1.1]], pool: [0.0, 2.8, 7.6, 3.2] },
  conv       : { tier: 'A', fix: [[-2.0, 0.4, 1.4, -0.6, 1.1, 0.2], [2.0, 0.4, 1.4, 0.6, 1.1, 0.2]], pool: [0.0, 0.6, 6.7, 3.2] },
  hospital   : { tier: 'A', fix: [[-1.8, 0.4, 2.9, -0.6, 1.5, 0.8], [1.6, 0.4, 2.9, 0.4, 1.5, 0.8]], pool: [-0.1, 2.1, 5.7, 3.2] },
  policebox  : { tier: 'A', fix: [[-2.1, 0.4, 1.5, -0.6, 1.4, 0.3], [2.1, 0.4, 1.5, 0.6, 1.4, 0.3]], pool: [0.0, 0.8, 7.1, 3.2] },
  firestation: { tier: 'A', fix: [[-2.1, 0.4, 1.8, -0.6, 1.5, 0.5], [2.1, 0.4, 1.8, 0.6, 1.5, 0.5]], pool: [0.0, 1.0, 7.1, 3.2] },
  train      : { tier: 'A', fix: [[-2.6, 0.4, 3.0, -0.8, 1.5, 0.9], [2.6, 0.4, 3.0, 0.8, 1.5, 0.9]], pool: [0.0, 2.2, 9, 3.2] },
  airport    : { tier: 'A', fix: [[-2.6, 0.4, 3.4, -0.8, 1.5, 1.5], [2.6, 0.4, 3.4, 0.8, 1.5, 1.5]], pool: [0.0, 2.8, 9, 3.2] },
  mall       : { tier: 'A', fix: [[-2.1, 0.4, 3.4, -0.7, 1.5, 1.0], [2.0, 0.4, 3.4, 0.6, 1.5, 1.0]], pool: [-0.1, 2.7, 7.0, 3.2] },
  music      : { tier: 'A', fix: [[-1.4, 0.4, 2.5, -0.4, 1.4, 0.7], [1.4, 0.4, 2.5, 0.4, 1.4, 0.7]], pool: [0.0, 1.7, 4.8, 3.2] },
  observatory: { tier: 'A', fix: [[-2.8, 0.4, 3.2, -0.9, 1.1, 1.1], [2.4, 0.4, 3.2, 0.6, 1.1, 1.1]], pool: [-0.2, 2.5, 9, 3.2] },
  home       : { tier: 'B', fake: true, fix: [[-1.9, 0.4, 3.0, -0.6, 1.0, 0.7], [1.9, 0.4, 3.0, 0.6, 1.0, 0.7]], pool: [0.0, 2.2, 6.5, 3.2] },
  market     : { tier: 'B', fix: [[-1.5, .4, 2.5, -.5, 1.0, .4], [1.5, .4, 2.5, .5, 1.0, .4]], pool: [0, 1.6, 6, 3] },
  dino       : { tier: 'B', fix: [[-3.5, .4, 4.3, -1.2, 1.6, 1.0], [3.5, .4, 4.3, 1.2, 1.6, 1.0]], pool: [0, 2.5, 12, 4.5] },
  breakfast  : { tier: 'B', fix: [[-2.0, 0.4, 2.0, -0.6, 1.3, 0.6], [2.0, 0.4, 2.0, 0.6, 1.3, 0.6]], pool: [0.0, 1.2, 6.7, 3.2] },
  bakery     : { tier: 'B', fix: [[-1.9, 0.4, 2.0, -0.6, 1.4, 0.6], [1.9, 0.4, 2.0, 0.6, 1.4, 0.6]], pool: [0.0, 1.2, 6.5, 3.2] },
  icecream   : { tier: 'B', fix: [[-2.0, 0.4, 1.6, -0.6, 1.5, 0.4], [2.0, 0.4, 1.6, 0.6, 1.5, 0.4]], pool: [0.0, 0.9, 6.9, 3.2] },
  burger     : { tier: 'B', fix: [[-2.0, 0.4, 2.0, -0.6, 0.8, 0.6], [2.0, 0.4, 2.0, 0.6, 0.8, 0.6]], pool: [0.0, 1.2, 6.9, 3.2] },
  japanese   : { tier: 'B', fix: [[-1.8, 0.4, 1.9, -0.8, 1.2, 0.6], [1.1, 0.4, 1.9, 0.1, 1.2, 0.6]], pool: [-0.4, 1.1, 4.9, 3.2] },
  donut      : { tier: 'B', fix: [[-2.0, 0.4, 1.5, -0.6, 1.5, 0.3], [2.0, 0.4, 1.5, 0.6, 1.5, 0.3]], pool: [0.0, 0.8, 6.9, 3.2] },
  boba       : { tier: 'B', fix: [[-1.3, 0.4, 1.0, -0.4, 1.3, 0.1], [1.2, 0.4, 1.0, 0.3, 1.3, 0.1]], pool: [-0.1, 0.3, 4.1, 3.2] },
  art        : { tier: 'B', fix: [[-2.0, 0.4, 3.1, -0.7, 1.0, 1.2], [1.7, 0.4, 3.1, 0.4, 1.0, 1.2]], pool: [-0.2, 2.4, 6.4, 3.2] },
  library    : { tier: 'B', fix: [[-1.5, 0.4, 2.5, -0.4, 1.4, 0.5], [1.5, 0.4, 2.5, 0.4, 1.4, 0.5]], pool: [0.0, 1.7, 5.0, 3.2] },
  bookstore  : { tier: 'B', fix: [[-1.7, 0.4, 3.1, -0.5, 1.5, 0.9], [1.6, 0.4, 3.1, 0.4, 1.5, 0.9]], pool: [-0.1, 2.3, 5.6, 3.2] },
  bank       : { tier: 'B', fix: [[-1.6, 0.4, 2.9, -0.5, 1.5, 1.0], [1.6, 0.4, 2.9, 0.5, 1.5, 1.0]], pool: [0.0, 2.1, 5.2, 3.2] },
  pier       : { tier: 'B', fix: [[-1.8, 0.4, 3.2, 0.1, 1.5, 1.0], [3.5, 0.4, 3.2, 1.6, 1.5, 1.0]], pool: [0.8, 2.5, 9, 3.2] },
  temple     : { tier: 'B', fix: [[-1.9, 0.4, 2.4, -0.6, 1.0, 0.9], [1.9, 0.4, 2.4, 0.6, 1.0, 0.9]], pool: [0.0, 1.6, 6.3, 3.2] },
  aquarium   : { tier: 'B', fix: [[-1.6, 0.4, 3.2, -0.5, 1.5, 1.1], [1.6, 0.4, 3.2, 0.5, 1.5, 1.1]], pool: [0.0, 2.5, 5.2, 3.2] },
};

let glowT = null;
/* 晚上的建築背面也要亮（家長 12-09）：沒有另外寫 back 的，就把前面的燈對 z=0 鏡射到後面；柔光地面也鏡射一片 */
for (const t in NIGHT_LIGHTS) {
  const sp = NIGHT_LIGHTS[t];
  if (sp.back === undefined) sp.back = sp.fix.map(f => [f[0], f[1], -f[2], f[3], f[4], -f[5]]);
  sp.fix = [...sp.fix, ...sp.back];
  sp.pool2 = sp.pool2 || [sp.pool[0], -sp.pool[1], sp.pool[2], sp.pool[3]];
}

const glowTex = () => glowT || (glowT = (() => {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128; const g = cv.getContext('2d');
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  [[0, 1], [.15, .72], [.3, .46], [.45, .26], [.6, .12], [.8, .035], [1, 0]].forEach(([o, a]) => r.addColorStop(o, `rgba(255,255,255,${a})`));
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t; })());

const baseGeo = new THREE.CylinderGeometry(.04, .05, .04, 8), lensGeo = new THREE.SphereGeometry(.036, 8, 6);
const baseMat = new THREE.MeshStandardMaterial({ color: '#3a3f48', roughness: .5, metalness: .3 });
const lensMat = new THREE.MeshStandardMaterial({ color: '#ffd27a', emissive: '#ffa63d', emissiveIntensity: .5 });
const poolGeo = new THREE.PlaneGeometry(1, 1);

/* 這棟建築現在該亮多少（0～1）：A 組傍晚約一半、晚上全亮；B 組只有傍晚 */
export function lightFactor(tier) {
  const d = NIGHT.dusk || 0, n = NIGHT.k || 0;
  return tier === 'A' ? Math.max(d * .55, n) : d * .55;
}

let lightsOn = true, lim = POOL;
const slots = [];   // 真的燈池
let fixtureKey = '';

export function initNightLights(scene) {
  for (let i = 0; i < POOL; i++) {
    const l = new THREE.SpotLight(COL, 0, 7, 1.3, 1, 1.4); l.castShadow = false;
    const tg = new THREE.Object3D(); scene.add(l); scene.add(tg); l.target = tg;
    slots.push({ l, tg, key: null, want: 0, cur: 0 });
  }
}

/* 每棟建築的燈具（小底座、燈頭、假光），第一次需要時才畫，掛在那塊地的 group 上；group 被重畫就跟著重建 */
function ensureFixtures(g, spec) {
  if (g.userData.nlFix) return g.userData.nlFix;
  const grp = new THREE.Group(); grp.name = '夜間燈具'; 
  for (const f of spec.fix) {
    const b = new THREE.Mesh(baseGeo, baseMat); b.position.set(f[0], f[1] - .06, f[2]); b.userData.noRay = true; b.userData.noBake = true; grp.add(b);
    const m = new THREE.Mesh(lensGeo, lensMat); m.position.set(f[0], f[1] - .01, f[2]); m.userData.noRay = true; m.userData.noBake = true; grp.add(m);
  }
  const pm = new THREE.MeshBasicMaterial({ map: glowTex(), color: '#ffb25a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
  const pool = new THREE.Mesh(poolGeo, pm); pool.rotation.x = -Math.PI / 2; pool.position.set(spec.pool[0], .03, spec.pool[1]); pool.scale.set(spec.pool[2] * 1.5, spec.pool[3] * 1.5, 1); pool.userData.noRay = true; pool.userData.noBake = true; pool.renderOrder = 3; grp.add(pool);
  const pm2 = pm.clone(); const pool2 = new THREE.Mesh(poolGeo, pm2); pool2.rotation.x = -Math.PI / 2; pool2.position.set(spec.pool2[0], .03, spec.pool2[1]); pool2.scale.set(spec.pool2[2] * 1.5, spec.pool2[3] * 1.5, 1); pool2.userData.noRay = true; pool2.userData.noBake = true; pool2.renderOrder = 3; grp.add(pool2);
  g.add(grp); g.userData.nlFix = { grp, pm, pm2, pool, pool2, s1: pool.scale.clone(), s2: pool2.scale.clone() }; return g.userData.nlFix;
}

const cand = [], wp = new THREE.Vector3(), wt = new THREE.Vector3();
let acc = 0;
/* 每一格畫面呼叫：B 是目前的建築表、groupOf 是 pid→group、focus 是鏡頭看的位置（Vector3） */
export function tickNightLights(dt, B, groupOf, plotPos, focus, camDist = 10) {
  /* 12-09：拉遠看全城時，沒有真聚光燈的遠處建築也要看得出來亮著（家長：遠看要有熱鬧感）→ 地上光暈跟著鏡頭距離加亮加大 */
  const far = Math.min(1, Math.max(0, (camDist - 16) / 30));
  const lensK = .5 + Math.max(NIGHT.k || 0, (NIGHT.dusk || 0) * .55) * 1.1; lensMat.emissiveIntensity = lensK;
  /* 12-09：傍晚只開 2 盞真燈（省效能），天黑透了才開到 POOL 盞；用兩個門檻避免在邊界上一直開關 */
  const nk = NIGHT.k || 0; const wantLim = nk > .3 ? POOL : nk < .15 ? 2 : lim; if (wantLim !== lim) lim = wantLim;
  acc += dt;
  const reassign = acc > .25; if (reassign) { acc = 0; cand.length = 0; }
  for (const pid in B) {
    const rec = B[pid], spec = NIGHT_LIGHTS[rec.t], g = groupOf[pid]; if (!spec || !g) continue;
    const f = lightFactor(spec.tier), fx = g.userData.nlFix;
    if (f <= .01) { if (fx) fx.grp.visible = false; continue; }
    const dd = Math.hypot(g.position.x - focus.x, g.position.z - focus.z); if (dd > 140) { if (fx) fx.grp.visible = false; continue; }
    const x = ensureFixtures(g, spec); x.grp.visible = true;
    x.pm.opacity = x.pm2.opacity = Math.min(1, f * .34 * (spec.boost || 1) * (1 + far * .8));
    const zs = 1 + far * .35; x.pool.scale.set(x.s1.x * zs, x.s1.y * zs, 1); x.pool2.scale.set(x.s2.x * zs, x.s2.y * zs, 1);
    if (reassign && !spec.fake) cand.push({ pid, g, spec, f, d: dd });
  }
  if (reassign) {
    cand.sort((a, b) => a.d - b.d);
    let i = 0; const used = new Set();
    for (const c of cand) {
      for (let k = 0; k < c.spec.fix.length && i < lim; k++) {
        if (c.d > 40) break;
        const s = slots[i++], key = c.pid + ':' + k; used.add(s);
        if (s.key !== key) { s.key = key; s.cur = 0; }
        const f = c.spec.fix[k]; s.g = c.g; s.fx = f; s.want = c.f * (c.spec.boost || 1);
      }
    }
    for (const s of slots) if (!used.has(s)) { s.key = null; s.want = 0; }
  }
  for (const s of slots) {
    s.cur += (s.want - s.cur) * Math.min(1, dt * 1.2);
    if (s.key == null && s.cur < .005) { s.l.intensity = 0; continue; }
    if (s.g) {
      s.g.updateWorldMatrix(true, false);
      wp.set(s.fx[0], s.fx[1], s.fx[2]).applyMatrix4(s.g.matrixWorld); wt.set(s.fx[3], s.fx[4], s.fx[5]).applyMatrix4(s.g.matrixWorld);
      s.l.position.copy(wp); s.tg.position.copy(wt); s.tg.updateMatrixWorld();
      const d = wp.distanceTo(wt);
      s.l.intensity = s.cur * 4.4 * Math.pow(d, 1.4);   /* 12-09 家長：太亮 → 6 降到 4.4 */   // 照到目標的亮度和距離無關：遠的燈自動加強
      s.l.distance = d * 3;
    }
  }
  /* 12-09：白天全部沒亮就整組關掉，shader 少算 POOL 盞燈；有任何一盞在亮或在淡出就全開（不會一盞一盞開關，免得一直重編） */
  const anyOn = slots.some(s => s.key != null || s.cur >= .005);
  lightsOn = anyOn; slots.forEach((s, j) => { const v = anyOn && j < lim; if (s.l.visible !== v) s.l.visible = v; });
}
