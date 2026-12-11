/* 農曆年廣場布置（家長 12-11）：燈籠串、鞭炮、元寶堆。全部用 three.js 零件組出來，沒有外部模型。
   座標：雕塑在原點，前方（羊）是 +z，鞭炮與元寶在後方 -z；地磚面高 y≈.064；六角半徑 R=3.9。 */
import * as THREE from 'three';
import { makeIngot } from './cny_ingot.js?v=i4';

const Y0 = .064;
export const STAGE = { z: 1.8, r: 1.2, h: .34 };   // 廣場前緣（平邊）在 z≈3.38，舞台＋台階前緣 ≈3.13，不壓到人行道   // 舞台：中心 z、半徑、高度（羊站在台面上）
const gold = new THREE.MeshStandardMaterial({ color: '#f0c43c', roughness: .4, metalness: .35, emissive: '#7a5410', emissiveIntensity: .35 });
const goldDark = new THREE.MeshStandardMaterial({ color: '#a8761c', roughness: .5, metalness: .5 });
const red = new THREE.MeshStandardMaterial({ color: '#c8281e', roughness: .6 });
const m = (g, mat, p = [0, 0, 0], r = [0, 0, 0]) => { const o = new THREE.Mesh(g, mat); o.position.set(...p); o.rotation.set(...r); o.castShadow = true; return o; };
const tube = (pts, r, mat, seg = 40, closed = false) => noShadow(m(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), seg, r, 6, closed), mat));
// 細東西（繩子、燈籠、金幣、紅包）不投影子：細影子在 iPad 上會一閃一閃（家長 12-11 錄影）
const noShadow = o => { o.traverse(c => { c.castShadow = false; c.receiveShadow = false; }); return o; };

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t; }

function makeCoin() { const g = new THREE.Group(); queueMicrotask(() => noShadow(g)); g.add(m(new THREE.CylinderGeometry(.085, .085, .014, 24), gold)); g.add(m(new THREE.BoxGeometry(.04, .02, .04), goldDark, [0, 0, 0])); return g; }

/* 鞭炮：紅色圓筒＋金邊＋直排金字＋頂端紙捻與引線 */
function makeCracker(text, h = .95, r = .16) {
  const g = new THREE.Group();
  const tex = canvasTex(256, 256, (c, w, hh) => {
    c.fillStyle = '#c8281e'; c.fillRect(0, 0, w, hh);
    
    c.fillStyle = '#e0b030'; c.fillRect(0, 0, w, 22); c.fillRect(0, hh - 22, w, 22);
    c.fillStyle = '#a8761c'; c.fillRect(0, 22, w, 3); c.fillRect(0, hh - 25, w, 3);
    c.fillStyle = '#f2cf5a'; c.font = 'bold 44px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const cx of [64, 192]) for (let i = 0; i < text.length; i++) c.fillText(text[i], cx, 52 + i * 46);
  });
  tex.wrapS = THREE.RepeatWrapping;
  g.add(m(new THREE.CylinderGeometry(r, r, h, 32), new THREE.MeshStandardMaterial({ map: tex, roughness: .6 }), [0, h / 2, 0]));
  // 金邊上下各凸出一點點，不和筒身頂面疊在同一高度（同高會在 iPad 上紅金亂閃）
  g.add(m(new THREE.CylinderGeometry(r * 1.04, r * 1.04, .024, 32), gold, [0, .010, 0]));
  g.add(m(new THREE.CylinderGeometry(r * 1.04, r * 1.04, .024, 32), gold, [0, h - .008, 0]));
  g.add(m(new THREE.CylinderGeometry(r * .15, r * .6, .12, 12), red, [0, h + .066, 0]));
  g.add(tube([[0, h + .1, 0], [.03, h + .2, .02], [.08, h + .26, .0], [.16, h + .24, -.03]], .008, goldDark, 20));
  g.add(m(new THREE.SphereGeometry(.022, 10, 8), gold, [.16, h + .24, -.03]));
  return g;
}

/* 紅燈籠：橢圓燈身＋金色上下蓋＋流蘇 */
const lanternTex = canvasTex(256, 128, (c, w, h) => {
  c.fillStyle = '#d02a20'; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(120,10,10,.45)'; c.lineWidth = 3; for (let x = 0; x <= w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
  c.fillStyle = '#f2cf5a'; c.font = 'bold 64px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillText('福', 64, 66); c.fillText('春', 192, 66);
});
function makeLantern(s = 1) {
  const g = new THREE.Group();
  const body = m(new THREE.SphereGeometry(.14, 28, 18), new THREE.MeshStandardMaterial({ map: lanternTex, roughness: .55, emissive: '#d03020', emissiveIntensity: .25 }));
  body.scale.set(1, .82, 1); g.add(body);
  for (const sy of [1, -1]) g.add(m(new THREE.CylinderGeometry(.06, .05, .035, 20), gold, [0, sy * .12, 0]));
  g.add(m(new THREE.TorusGeometry(.028, .006, 6, 14), gold, [0, .155, 0], [Math.PI / 2, 0, 0]));
  g.add(m(new THREE.CylinderGeometry(.012, .012, .08, 8), gold, [0, -.17, 0]));
  const tas = m(new THREE.CylinderGeometry(.018, .05, .17, 16), red, [0, -.29, 0]); g.add(tas);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; g.add(tube([[Math.cos(a) * .014, -.22, Math.sin(a) * .014], [Math.cos(a) * .042, -.32, Math.sin(a) * .042], [Math.cos(a) * .046, -.40, Math.sin(a) * .046]], .004, red, 8)); }
  g.add(m(new THREE.SphereGeometry(.026, 10, 8), gold, [0, -.2, 0]));
  g.scale.setScalar(s); return noShadow(g);
}

/* 舞台＋背景板（鞭炮、元寶、金幣、紅包）。獨立測試頁 stage-test.html 也用這個。 */
export function addCnyStage(root, z = STAGE.z) {
  // ── 舞台（家長 12-11 14:25）：雕塑正前方一座紅色圓舞台；鞭炮＋元寶當羊的背景板，羊站在舞台前半 ──
  const st = new THREE.Group(); st.position.set(0, Y0, z); root.add(st);
  const SR = STAGE.r, SH = STAGE.h;
  st.add(m(new THREE.CylinderGeometry(SR, SR + .05, SH, 48), red, [0, SH / 2, 0]));                       // 台身
  st.add(m(new THREE.CylinderGeometry(SR + .02, SR + .02, .03, 48), gold, [0, SH - .011, 0]));            // 上緣金邊（頂面比台身高 .004，不疊在同一高度）
  st.add(m(new THREE.CylinderGeometry(SR + .07, SR + .07, .03, 48), gold, [0, .015, 0]));                 // 下緣金邊
  const topTex = canvasTex(512, 512, (c, w) => { c.fillStyle = '#b8231b'; c.fillRect(0, 0, w, w); c.strokeStyle = '#e0b030'; c.lineWidth = 10; c.beginPath(); c.arc(w / 2, w / 2, w * .46, 0, 7); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(w / 2, w / 2, w * .40, 0, 7); c.stroke(); });
  st.add(m(new THREE.CylinderGeometry(SR - .01, SR - .01, .012, 48), new THREE.MeshStandardMaterial({ map: topTex, roughness: .7 }), [0, SH + .006, 0]));   // 台面紅毯
  for (const [k, d] of [[1, .26], [2, .13]]) {   // 前面兩階（家長 12-11：舞台再高一點）
    const hh = SH * k / 3, sw = .84 - k * .04; st.add(m(new THREE.BoxGeometry(sw, hh, .14), red, [0, hh / 2, SR - .04 + d]));   // 兩階寬度不同，側面不疊在同一平面
    st.add(m(new THREE.BoxGeometry(sw + .006, .02, .146), gold, [0, hh + .01, SR - .04 + d])); }
  const deck = SH + .012;
  // 背景板：三支鞭炮（放大）站在舞台最後面，元寶堆在鞭炮前
  const back = new THREE.Group(); back.position.set(0, deck, -SR * .62); st.add(back);
  for (const [t, x, z, h, ry, lean] of [['大吉大利', 0, 0, 1.35, 0, 0], ['恭喜發財', -.40, .06, 1.15, .45, .08], ['新年快樂', .40, .06, 1.15, -.45, -.08]]) {
    const c = makeCracker(t, h, .2); c.position.set(x, 0, z); c.rotation.set(0, ry, lean); back.add(c);
  }
  back.add(tube([[-.36, 1.28, .05], [-.12, 1.48, .02], [.12, 1.52, .02], [.36, 1.28, .05]], .007, goldDark, 30));
  const pile = [[-.42, 0, .36], [0, 0, .42], [.42, 0, .36], [-.21, .2, .34], [.21, .2, .34], [0, .4, .32]];
  for (const [x, y, z] of pile) { const i = makeIngot(.85); i.position.set(x, y, z); i.rotation.y = x * .8; back.add(i); }
  for (const [x, z, ry] of [[-.85, .15, .5], [.85, .15, -.5]]) { const i = makeIngot(.75); i.position.set(x, 0, z); i.rotation.y = ry; back.add(i); }
  // 金幣、紅包散在舞台前緣兩側（避開羊站的位置）
  for (let k = 0; k < 10; k++) { const c = makeCoin(); const sd = k % 2 ? 1 : -1, a = k * 1.7; c.position.set(sd * (.85 + (k % 3) * .08), deck + .008 + (k % 4 === 0 ? .015 : 0), .25 + Math.sin(a) * .35); c.rotation.y = a; st.add(c); }
  for (const [x, z, ry] of [[-.95, .55, .3], [.95, .5, -.2]]) {
    const e = new THREE.Group(); e.add(m(new THREE.BoxGeometry(.18, .012, .26), red)); e.add(m(new THREE.CylinderGeometry(.038, .038, .014, 20), gold, [0, .007, -.02]));
    e.position.set(x, deck + .008, z); e.rotation.y = ry; st.add(noShadow(e));
  }

  return st;
}

export function addCnyDeco(group) {
  const root = new THREE.Group(); group.add(root);

  addCnyStage(root);

  // ── 燈籠串：雕塑腰上拉到六個角的小柱，每條掛 5 個燈籠 ──
  const R = 3.5, top = new THREE.Vector3(0, 3.9, 0);
  for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3, px = Math.cos(a) * R, pz = Math.sin(a) * R;
    const pole = new THREE.Group(); pole.position.set(px, Y0, pz); root.add(pole);
    pole.add(m(new THREE.CylinderGeometry(.045, .06, 2.1, 12), red, [0, 1.05, 0]));
    pole.add(m(new THREE.CylinderGeometry(.075, .075, .05, 16), gold, [0, .05, 0]));
    pole.add(m(new THREE.SphereGeometry(.07, 14, 10), gold, [0, 2.14, 0]));
    const end = new THREE.Vector3(px, Y0 + 2.14, pz), pts = [];
    for (let j = 0; j <= 12; j++) { const t = j / 12; const p = top.clone().lerp(end, t); p.y -= Math.sin(t * Math.PI) * .75; pts.push(p); }
    root.add(tube(pts.map(p => [p.x, p.y, p.z]), .012, goldDark, 60));
    for (const t of [.2, .36, .52, .68, .84]) { const k = pts[Math.round(t * 12)]; const L = makeLantern(.85 - t * .15); L.position.set(k.x, k.y - .12, k.z); root.add(L); }
  }
  root.add(m(new THREE.SphereGeometry(.1, 16, 12), gold, [top.x, top.y, top.z]));
  return root;
}
