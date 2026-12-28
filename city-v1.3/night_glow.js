/* Winston City 夜晚熱鬧感（家長 12-09）：不用投射燈，改用「窗戶燈」和「路燈」。
   1. 窗戶燈：建築上本來就帶暖色發光的材質（窗、燈罩），晚上亮、傍晚亮六成、下雨亮五成、白天全部關掉；
      美術館、銀行、醫院這類窗戶是半透明玻璃的，晚上把窗戶變成暖黃色亮窗。
   2. 學校、市場、農場這類晚上不營業的（DARK）全部不亮，連共用的 glassMat 也換成不亮的。
   3. 書店、恐龍博物館、機場、漢堡店、披薩店窗戶少，旁邊補幾支路燈（亮度跟著 life.js 的 lampMats 走）。
   不要用 Sprite、不要用真的聚光燈（家長 12-09：投射燈不好看、也吃效能）。 */
import * as THREE from 'three';
import { mat, glassMat } from './lib.js';
import { makeStreetLamp } from './street_lamp.js?v=tall1';

const DARK = new Set(['school', 'market', 'agri', 'ranch', 'trash', 'sewage', 'water', 'power', 'garden', 'orchard', 'park']);
const WIN_TYPES = new Set(['art', 'bank', 'mayor', 'hospital', 'conv', 'library', 'bookstore', 'hall', 'firedept', 'police', 'policebox', 'firestation', 'music', 'bakery', 'japanese', 'icecream', 'donut', 'boba', 'breakfast', 'fastfood', 'burger', 'hotpot', 'tea', 'dino', 'airport', 'observatory', 'gym', 'stationery', 'clinic', 'train', 'home', 'pier', 'aquarium', 'mall', 'shoe', 'clothing']);   // 12-10 家長：學校晚上不要亮（放在 DARK）
/* 路燈位置（建築自己的座標，大門朝 +z，六角格大約 ±4.8 × ±3.9；放在建築外圍） */
const MASK_TYPES = new Set(['burger', 'fastfood']);
function buildMask(mt) {
  const im = mt.map && mt.map.image; if (!im || !(im.width > 0)) return false;
  const w = Math.min(im.width, 512), h = Math.min(im.height, 512), cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(im, 0, 0, w, h); const d = cx.getImageData(0, 0, w, h), a = d.data;
  for (let i = 0; i < a.length; i += 4) { const l = a[i] * .3 + a[i + 1] * .59 + a[i + 2] * .11, win = l < 62 && Math.max(a[i], a[i + 1], a[i + 2]) - Math.min(a[i], a[i + 1], a[i + 2]) < 40; a[i] = win ? 255 : 0; a[i + 1] = win ? 196 : 0; a[i + 2] = win ? 105 : 0; a[i + 3] = 255; }
  cx.putImageData(d, 0, 0); const t = new THREE.CanvasTexture(cv); t.flipY = mt.map.flipY; t.channel = mt.map.channel; t.colorSpace = THREE.SRGBColorSpace; mt.emissiveMap = t; mt.emissive.set(0xffffff); mt.emissiveIntensity = 0; mt.needsUpdate = true; return true;
}
const EXTRA_LAMPS = {
  // 12-10 家長：書店的跑到路上、恐龍博物館的亂放（插在展示台、圍欄裡、軌道旁）→ 先全部拿掉，新的位置先畫平面簡圖給家長同意才放
  airport:   [[-3.8, 3.1], [3.8, 3.1], [-4.1, -.5], [4.1, -.5], [-3, -3.3], [3, -3.3]],
  /* burger：12-11 04:31 家長：速食店（披薩店和漢堡店那一格）的燈刪除 */
  /* fastfood：同上，12-11 家長說刪除 */
};

const POLE = mat('#4d4a63'), BULB = mat('#fff3c4', { emissive: 0xffe08a, emissiveIntensity: .35 });   // BULB 和 lib.js 的 lamp() 同一個材質 → 亮度由 life.js 的 lampMats 控制
const poleGeo = new THREE.CylinderGeometry(.03, .04, 1.1, 10), bulbGeo = new THREE.SphereGeometry(.09, 12, 8), capGeo = new THREE.ConeGeometry(.11, .1, 12);
/* 12-10 新路燈（street_lamp.js：復古鑄鐵燈柱＋四面玻璃燈籠、淡暖米色假光）。位置家長看過平面簡圖同意（20:50）：
   盡量左右對稱、光平均分在整個六角形。座標：沒寫 frame 的是建築自己的座標（大門朝 +z）；有 frame 的是那個零件群組裡的座標 */
const RETRO_LAMPS = {
  park: [{ pts: [[2.6, -1.63], [-2.6, -1.63], [2.3, 1.85], [-2.3, 1.85]] }], // 公園前後四盞，左右各留兩盞。
  bookstore: [{ pts: [[-.95, 1.9], [.95, 1.9], [-2.45, -2], [2.45, -2]] }],   // 書店：前面步道兩旁、後面兩個角（窗戶調暗，用路燈補光）
  zoo: [{ frame: '疊石入口', pts: [[-1.05, 2.2], [1.05, 2.2]] }],   // 動物園：石頭大門外左右
  dino: [{ frame: 'Dinosaur museum hex', pts: [[3, 0], [-3, 0]] },   // 博物館只留左右外側兩盞，公園燈位另計
         { frame: 'Dinosaur park hex', pts: [[-2.5, 2.5], [2.5, 2.5]] }],   // 恐龍公園：前面左右兩邊（家長畫的位置）
};
const LAMP_SCALE = .8;   // 高約 1.0，跟舊路燈差不多
function addRetroLamps(g, specs) {
  for (const sp of specs) {
    let f = g; if (sp.frame) { f = null; g.traverse(o => { if (!f && o.name === sp.frame) f = o; }); if (!f) continue; }
    for (const [x, z] of sp.pts) {
      const L = makeStreetLamp({ scale: LAMP_SCALE }); L.group.position.set(x, 0, z);
      L.group.traverse(o => { o.userData.noRay = true; o.userData.noBake = true; });
      f.add(L.group); entries.push({ g, kind: 'lamp', L, lit: true });
    }
  }
}
function addLamps(g, list) {
  for (const [x, z] of list) {
    const a = new THREE.Mesh(poleGeo, POLE); a.position.set(x, .55, z);
    const b = new THREE.Mesh(bulbGeo, BULB); b.position.set(x, 1.17, z);
    const c = new THREE.Mesh(capGeo, POLE); c.position.set(x, 1.29, z);
    for (const m of [a, b, c]) { m.userData.noRay = true; m.userData.noBake = true; m.castShadow = false; g.add(m); }
  }
}

glassMat.userData.night = true;   // 12-10：共用玻璃不可以被 perf.js 烤成頂點色（烤了就不會亮），派出所、市政廳的窗戶就是這樣一直沒亮
const GLASS_EM = 0x1d4a5c;   // 全城玻璃的慣例：淡藍色＋暗青色自發光
const OFF_GLASS = glassMat.clone();   // 不營業的建築用：永遠是淡藍色的玻璃，不亮燈
OFF_GLASS.emissive.set(0x1d4a5c); OFF_GLASS.emissiveIntensity = .15;
const WARM = new THREE.Color('#ffbf55');
const hs = {};
const isWarm = m => { if (!m.emissive || !(m.emissiveIntensity > 0)) return false; const h = m.emissive.getHex(); if (!h) return false; if (/floodlight|lens|燈罩/i.test(m.name || '')) return true;   // 棒球場探照燈等：白天不亮、晚上亮
  const r = (h >> 16) & 255, g = (h >> 8) & 255, b = h & 255; return r > 150 && g / r > .55 && g / r <= 1 && b / r < .92; };
const isWindowGlass = m => m.transparent && m.opacity < .7 && !m.emissive?.getHex() && m.color && !/water|水|shallow|acrylic/i.test(m.name || '') && (m.color.getHSL(hs), hs.l > .75);

/* 合併之前先標記：窗戶材質（藍色小塊的玻璃）貼上 userData.night，perf.js 就不會把它烤成頂點色，合併後還找得到 */
const bb = new THREE.Box3(), sz = new THREE.Vector3();
export function markLot(g, type) {
  if (!g || DARK.has(type) || !WIN_TYPES.has(type)) return;
  g.updateMatrixWorld(true);
  markSigns(g);
  g.traverse(o => {
    if (!o.isMesh || o.children.length || Array.isArray(o.material)) return;
    const mt = o.material; if (!mt || !mt.isMeshStandardMaterial || mt.map || mt.userData.noNightGlow || mt.userData.shoeReflection || mt.userData.night || mt === glassMat) return;
    if (/玻璃|glass|窗|window|glazing/i.test(mt.name || '') && !/water|水|lens|鏡頭|指示燈|acrylic|pool/i.test(mt.name || '')) { mt.userData.night = true; return; }   // 12-10：模型裡名字叫玻璃／窗的（音樂廳青藍玻璃、日本料理店、百貨公司窗）
    if (mt.emissive?.getHex() === GLASS_EM) { if (!/water|水|shallow|acrylic|pool/i.test(mt.name || '')) mt.userData.night = true; return; }   // 12-10：各建築自己做的玻璃（和 glassMat 同一種淡藍、帶暗青自發光），不管多大都是窗戶
    if (mt.emissive?.getHex()) return;
    if (!mt.color) return; mt.color.getHSL(hs); const pale = mt.transparent && mt.opacity < .9;   // 淡淡的透明玻璃（披薩店、漢堡店的櫥窗）
    if (!(hs.h > .45 && hs.h < .64 && (pale ? hs.s >= .1 && hs.l < .985 : hs.s >= .22 && hs.l > .3 && hs.l < .92))) return;
    if (/water|水|shallow|acrylic|pool/i.test(mt.name || '')) return;
    const gm = o.geometry; if (!gm.boundingBox) gm.computeBoundingBox(); bb.copy(gm.boundingBox).applyMatrix4(o.matrixWorld); bb.getSize(sz);
    if (Math.max(sz.x, sz.y, sz.z) > 1.3) return;   // 太大的（水池、屋頂）不算窗戶
    mt.userData.night = true;
  });
}

/* 12-10 家長：食品店屋頂的食物招牌（大荷包蛋、可頌、咖啡杯、甜筒、甜甜圈、珍奶、鴛鴦鍋、漢堡）晚上自己亮，亮度不要太高、舒服為原則。
   各店把招牌的群組標 userData.foodSign；這裡把它的材質各複製一份（不影響別的零件），標成 'sign'，不給 perf.js 烤掉 */
const SIGN0 = new WeakMap();   // 招牌材質白天原本的自發光（晚上過了要還原）
function markSigns(g) {
  const copies = new Map();
  g.traverse(o => {
    if (!o.isMesh) return; let s = false; for (let p = o; p && p !== g.parent; p = p.parent) if (p.userData.foodSign) { s = true; break; }
    if (!s) return;
    o.material = [].concat(o.material).map(mt => { if (!mt || !mt.isMeshStandardMaterial) return mt; if (mt.userData.night === 'sign') return mt;
      let c = copies.get(mt); if (!c) { c = mt.clone(); c.userData.night = 'sign'; SIGN0.set(c, { em: mt.emissive.getHex(), ei: mt.emissiveIntensity, map: mt.emissiveMap }); copies.set(mt, c); } return c; });
    if (o.material.length === 1) o.material = o.material[0];
  });
}
const SIGN_K = .32;
const WIN_K = { bookstore: .5, shoe: .45 };   // 12-10 家長：書店原本太亮、.3 又太暗 → 原本亮度的一半，玻璃保持透明看得到裡面   // 招牌晚上的亮度（自己的顏色 × 0.32）：看得出亮、不刺眼
const entries = [];   // {g, m, kind:'warm'|'win', base, op0, lit}
export function registerLot(g, type) {
  if (!g || g.userData.ngDone) return; g.userData.ngDone = true;
  scan(g, g, type);
  if (EXTRA_LAMPS[type]) addLamps(g, EXTRA_LAMPS[type]);
  if (RETRO_LAMPS[type]) addRetroLamps(g, RETRO_LAMPS[type]);
}
function scan(g, root, type) {
  const dark = DARK.has(type), seen = new Set();
  root.traverse(o => {
    if (!o.isMesh || o.userData.noNightGlow) return;
    for (const mt of [].concat(o.material)) {
      if (!mt || mt.userData.noNightGlow || seen.has(mt) || entries.some(e => e.m === mt && e.g === g)) continue; seen.add(mt);
      if (mt === glassMat) { if (dark) o.material = OFF_GLASS; continue; }
      if (mt === BULB || mt.userData.keep && mt.userData.festival) continue;
      // 鞋店專用冷白燈帶及金屬反射：不被通用暖黃色窗燈覆寫。
      if (mt.userData.shoeLight) { entries.push({g,m:mt,kind:'shoeLight',base:mt.userData.shoeLightBase??(mt.userData.shoeLightBase=mt.emissiveIntensity),lit:true}); continue; }
      if (mt.userData.shoeReflection) { entries.push({g,m:mt,kind:'shoeReflection',base:mt.userData.shoeReflectionBase??(mt.userData.shoeReflectionBase=mt.envMapIntensity),lit:true}); continue; }
      if (mt.userData.night === 'sign') { if (!dark) entries.push({ g, m: mt, kind: 'sign', lit: true }); continue; }
      if (MASK_TYPES.has(type) && mt.isMeshStandardMaterial && mt.map && !dark) { entries.push({ g, m: mt, kind: 'mask', base: 0, lit: true }); continue; }   // 披薩店、漢堡店：窗戶是畫在貼圖上的深色塊 → 用貼圖的深色部分當自發光遮罩
      if (!mt.userData.night && /lobby glazing|清玻璃/i.test(mt.name || '')) mt.userData.night = true;   // 12-10：海生館一樓大廳玻璃、書店櫥窗（模型裡的名字）
      if (mt.userData.night && !dark) { mt.emissive = WARM.clone(); mt.emissiveIntensity = 0; entries.push({ g, m: mt, kind: mt.transparent ? 'win' : 'win2', base: 0, op0: mt.opacity, lit: true, wk: mt.userData.nightStrength ?? WIN_K[type] ?? 1, nightOpacity: mt.userData.nightOpacity, keepOp: !!WIN_K[type] }); }   // 半透明的玻璃晚上也變得比較不透明，才看得出亮
      else if (mt.isMeshStandardMaterial && isWarm(mt)) entries.push({ g, m: mt, kind: 'warm', base: mt.emissiveIntensity, lit: !dark });
      else if (!dark && WIN_TYPES.has(type) && mt.isMeshStandardMaterial && isWindowGlass(mt)) { mt.emissive = WARM.clone(); entries.push({ g, m: mt, kind: 'win', base: 0, op0: mt.opacity, lit: true, wk: mt.userData.nightStrength ?? WIN_K[type] ?? 1, nightOpacity: mt.userData.nightOpacity, keepOp: !!WIN_K[type] }); }
    }
  });
}
/* 12-10：晚一點才載好的模型（海生館）載好後再補登記一次 */
window.__ngLate = (root, type) => { let g = root; while (g.parent && !g.userData.pid) g = g.parent; if (g.userData.pid) scan(g, root, type); };

/* 每格畫面呼叫：n＝夜晚(0～1)、dk＝傍晚(0～1)、rain＝下雨 */
export function tickNightGlow(n, dk, rain) {
  const f = Math.max(n, dk * .6, rain ? .5 : 0);
  for (let i = entries.length - 1; i >= 0; i--) {
    const e = entries[i]; if (!e.g.parent) { entries.splice(i, 1); continue; }
    const k = e.lit ? f : 0;
    if (e.kind === 'shoeLight') { e.m.emissiveIntensity=e.base*(1+1.15*k); continue; }
    if (e.kind === 'shoeReflection') { e.m.envMapIntensity=e.base*(1-.65*k); continue; }
    if (e.kind === 'lamp') { e.L.setNight(k); continue; }
    if (e.kind === 'mask') { if (!e.ready) e.ready = buildMask(e.m); if (e.ready) e.m.emissiveIntensity = .9 * k; continue; }
    if (e.kind === 'sign') { const m = e.m, o0 = SIGN0.get(m) || { em: 0, ei: 1, map: null };
      if (k > .01) { if (!e.on) { e.on = 1; m.emissive.copy(m.color); m.emissiveMap = m.map || null; m.needsUpdate = true; } m.emissiveIntensity = SIGN_K * k; }
      else if (e.on) { e.on = 0; m.emissive.setHex(o0.em); m.emissiveMap = o0.map; m.emissiveIntensity = o0.ei; m.needsUpdate = true; }
      continue; }
    if (e.kind === 'warm') e.m.emissiveIntensity = Math.max(e.base, .9) * k;
    else if (e.kind === 'win2') e.m.emissiveIntensity = .8 * k * (e.wk ?? 1);
    else { e.m.emissiveIntensity = .9 * k * (e.wk ?? 1); if (!e.keepOp) e.m.opacity = e.op0 + ((e.nightOpacity ?? Math.max(e.op0, .8)) - e.op0) * k; }
  }
}
export const _entries = entries;
