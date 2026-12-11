/* 羊年玩偶羊的新年裝扮（家長 12-11）。
   做法學市長新年頭飾（vip_2027_headband.js / vip_mayor_new_year.js）：不把裝飾塞進模型的頂點顏色，
   而是在遊戲裡用 three.js 一件一件另外建——
   · 布料用 canvas 畫貼圖（織紋、菱格縫線、團花）加凹凸；
   · 雲、盤扣、元寶、鈴鐺、流蘇用輪廓拉出厚度（ExtrudeGeometry）、曲線掃出圓管（TubeGeometry）、球和圈疊成；
   · 每件獨立材質、獨立位置。座標單位 = sheep.glb 的模型單位（羊高約 0.77，腳踩 y=0，臉朝 +z）。
   dressSheep(root)：把全套（帽、馬甲、頸繩、元寶吊飾）加到 root 底下。 */
import * as THREE from 'three';
import { makeIngot } from './cny_ingot.js?v=i4';

const RED = '#c8352f', DEEP = '#a82622', GOLD = '#f2c14e';
const goldMat = new THREE.MeshStandardMaterial({ color: GOLD, metalness: .42, roughness: .36 });
const furMat = new THREE.MeshStandardMaterial({ color: '#fbf6ec', roughness: 1 });
const redMat = new THREE.MeshStandardMaterial({ color: RED, roughness: .6 });

function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
const mesh = (g, m, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.rotation.set(...r); o.scale.set(...s); return o; };
const tube = (pts, r, m, closed = false, seg) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), seg || Math.max(16, pts.length * 4), r, 6, closed), m);

/* ---------- 布料貼圖：紅色織紋＋菱格縫線 ---------- */
function vestTexture() {
  const t = canvasTex(1024, 512, (g, W, H) => {
    g.fillStyle = RED; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 4) { g.fillStyle = y % 8 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,0,.05)'; g.fillRect(0, y, W, 2); }   // 織紋
    g.strokeStyle = DEEP; g.lineWidth = 3; g.lineCap = 'round';
    const step = 64;                                  // 菱格
    for (let k = -H; k < W + H; k += step) { g.beginPath(); g.moveTo(k, 0); g.lineTo(k + H, H); g.stroke(); g.beginPath(); g.moveTo(k, H); g.lineTo(k + H, 0); g.stroke(); }
    g.strokeStyle = 'rgba(255,230,200,.18)'; g.lineWidth = 1.5;        // 縫線旁邊一道亮邊，像車縫的凹凸
    for (let k = -H; k < W + H; k += step) { g.beginPath(); g.moveTo(k + 3, 0); g.lineTo(k + H + 3, H); g.stroke(); g.beginPath(); g.moveTo(k + 3, H); g.lineTo(k + H + 3, 0); g.stroke(); }
  });
  return t;
}

/* ---------- 馬甲：包住背、兩側、胸前；前後腿位置有袖洞 ---------- */
const CY = .237, RX = .300, RY = .236, RZ = .318, CZ = -.03, P_EXP = 2.3;
/* 馬甲貼身用：量實際羊毛身體的外形（每個角度、每個 z 的最大半徑），馬甲就長在毛球外面一層。量不到時用上面的橢圓當備案。 */
let PROF = null;
const PA0 = -.5, PA1 = Math.PI + .5, PNA = 64, PZ0 = -.36, PZ1 = .30, PNZ = 44;
function measureBody(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert(), v = new THREE.Vector3();
  const tab = new Float32Array(PNA * PNZ);
  root.traverse(m => {
    if (!m.isMesh || m.userData.outfit) return;
    const mt = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld), pos = m.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i).applyMatrix4(mt);
      if (v.z > .16 && v.y > .33) continue;   // 頭毛不算身體
      if (v.y < .03 || v.y > .475 || v.z > PZ1 || v.z < PZ0) continue;
      const ang = Math.atan2(v.y - CY, v.x), r = Math.hypot(v.x, v.y - CY);
      const ia = Math.round((ang - PA0) / (PA1 - PA0) * (PNA - 1)), iz = Math.round((v.z - PZ0) / (PZ1 - PZ0) * (PNZ - 1));
      if (ia < 0 || ia >= PNA) continue;
      const k = iz * PNA + ia; if (r > tab[k]) tab[k] = r;
    }
  });
  // 空格子：沿 z 從最近有值的格子補；再做一次最大值＋平滑，讓表面順
  for (let ia = 0; ia < PNA; ia++) { let last = 0; for (let iz = 0; iz < PNZ; iz++) { const k = iz * PNA + ia; if (tab[k] > 0) last = tab[k]; else tab[k] = last * .96; } last = 0; for (let iz = PNZ - 1; iz >= 0; iz--) { const k = iz * PNA + ia; if (tab[k] > 0) last = tab[k]; else tab[k] = last * .96; } }
  let t = tab;
  { const u = new Float32Array(t.length); for (let iz = 0; iz < PNZ; iz++) for (let ia = 0; ia < PNA; ia++) { let mx = 0; for (let dz = -2; dz <= 2; dz++) for (let da = -2; da <= 2; da++) { const z2 = iz + dz, a2 = ia + da; if (z2 < 0 || z2 >= PNZ || a2 < 0 || a2 >= PNA) continue; mx = Math.max(mx, t[z2 * PNA + a2]); } u[iz * PNA + ia] = mx; } t = u; }   // 先取最大（蓋住毛球突起）再平滑
  for (let pass = 0; pass < 3; pass++) { const u = new Float32Array(t.length); for (let iz = 0; iz < PNZ; iz++) for (let ia = 0; ia < PNA; ia++) { let sm = 0, c = 0; for (let dz = -2; dz <= 2; dz++) for (let da = -2; da <= 2; da++) { const z2 = iz + dz, a2 = ia + da; if (z2 < 0 || z2 >= PNZ || a2 < 0 || a2 >= PNA) continue; sm += t[z2 * PNA + a2]; c++; } u[iz * PNA + ia] = sm / c; } t = u; }
  PROF = t;
}
function profR(a, z) {
  const fa = Math.min(Math.max((a - PA0) / (PA1 - PA0), 0), 1) * (PNA - 1), fz = Math.min(Math.max((z - PZ0) / (PZ1 - PZ0), 0), 1) * (PNZ - 1);
  const ia = Math.min(Math.floor(fa), PNA - 2), iz = Math.min(Math.floor(fz), PNZ - 2), ta = fa - ia, tz = fz - iz, g = (i, j) => PROF[j * PNA + i];
  return g(ia, iz) * (1 - ta) * (1 - tz) + g(ia + 1, iz) * ta * (1 - tz) + g(ia, iz + 1) * (1 - ta) * tz + g(ia + 1, iz + 1) * ta * tz;
}
function surf(a, z) {
  if (PROF) { const r = profR(a, z) + .014; return new THREE.Vector3(Math.cos(a) * r, CY + Math.sin(a) * r, z); }
  const zn = (z - CZ) / RZ, k = Math.pow(Math.max(1 - Math.pow(Math.abs(zn), 4), 0), .25);
  const c = Math.cos(a), s = Math.sin(a), e = 2 / P_EXP;
  return new THREE.Vector3(RX * k * Math.sign(c) * Math.pow(Math.abs(c), e), CY + RY * k * Math.sign(s) * Math.pow(Math.abs(s), e), z);
}
const A0 = -.20, A1 = Math.PI + .20, Z0 = -.285, Z1 = .232, ZT = .055;   // ZT：前後兩端收成圓頂的長度
const HOLES = [];   // 袖洞中心 [y, z]，半徑 .078
const HR = .078;
function holeAt(p) { return Math.abs(p.x) > .12 && HOLES.some(([y, z]) => (p.y - y) ** 2 + (p.z - z) ** 2 < HR * HR); }
/* 胸前下擺往下延伸（家長畫的形狀：肩寬、往下收窄，下緣在兩隻前腳上方） */
const hemDrop = z => { const t = Math.min(Math.max((z - .02) / (Z1 + ZT - .02), 0), 1); return .50 * t * t * (3 - 2 * t); };
function vestGeometry() {
  const NA = 150, NZ = 84, pos = [], uv = [], idx = [];
  const ZS = Z0 - ZT, ZE = Z1 + ZT, ctr = new THREE.Vector3();
  const a0 = A0, a1 = A1;
  for (let j = 0; j <= NZ; j++) for (let i = 0; i <= NA; i++) {
    const zr = ZS + (ZE - ZS) * j / NZ, dp = hemDrop(zr), a = (A0 - dp) + ((A1 + dp) - (A0 - dp)) * i / NA, zc = Math.min(Math.max(zr, Z0), Z1), p = surf(a, zc);
    const n0 = p.clone().sub(ctr.set(0, CY, CZ)).normalize(), sArc = a * .27, dm = .052;
    const U = (sArc + zr) / dm, W2 = (sArc - zr) / dm, pil = Math.pow(Math.abs(Math.sin(Math.PI * U)), .45) * Math.pow(Math.abs(Math.sin(Math.PI * W2)), .45);
    p.addScaledVector(n0, .0075 * pil);   // 縫線是溝，菱格中間鼓起
    const d = zr < Z0 ? (Z0 - zr) / ZT : zr > Z1 ? (zr - Z1) / ZT : 0;   // 兩端收成圓頂，不再用扇形蓋子
    if (d > 0) { const f = Math.sqrt(Math.max(1 - d * d, 0)); p.x *= f; p.y = CY + (p.y - CY) * f; }
    p.z = zr; pos.push(p.x, p.y, p.z); uv.push(i / NA * 1.6, j / NZ);
  }
  const V = (i, j) => j * (NA + 1) + i, P = i => new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NA; i++) {
    const q = [V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)];
    const ctr = P(q[0]).add(P(q[1])).add(P(q[2])).add(P(q[3])).multiplyScalar(.25);
    if (holeAt(ctr)) continue;
    idx.push(q[0], q[1], q[2], q[0], q[2], q[3]);
  }
  // 前胸、臀部各補一個蓋子（扇形）
  const cap = (j, zc, flip) => {
    const c = pos.length / 3; pos.push(0, CY - .02, zc); uv.push(.8, j ? 1 : 0);
    for (let i = 0; i < NA; i++) flip ? idx.push(c, V(i, j), V(i + 1, j)) : idx.push(c, V(i + 1, j), V(i, j));
  };
  cap(NZ, Z1 + ZT, true); cap(0, Z0 - ZT, false);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}

/* ---------- 祥雲：形狀從家長的放大參考圖量出來（cloud_outline.js），不是自己編的 ---------- */
import { CLOUD_OUTLINE } from './cloud_outline.js?v=1';
const CLOUD_W = .082;   // 雲寬（模型單位）
const cloudShape = pts => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x * CLOUD_W, y * CLOUD_W))); return s; };
const darkGoldMat = new THREE.MeshStandardMaterial({ color: '#9a6f24', roughness: .55, metalness: .3 });
const curlMat = new THREE.MeshStandardMaterial({ color: '#b8862b', roughness: .5, metalness: .3 });
function makeCloud() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.ExtrudeGeometry(cloudShape(CLOUD_OUTLINE.under), { depth: .0012, bevelEnabled: false }), darkGoldMat));
  const top = mesh(new THREE.ExtrudeGeometry(cloudShape(CLOUD_OUTLINE.outer), { depth: .0026, bevelEnabled: true, bevelSize: .0014, bevelThickness: .0016, bevelSegments: 2 }), goldMat);
  top.position.z = .0014; g.add(top);
  return g;
}

/* ---------- 盤扣：座標從家長放大參考圖的格線量出來（1 px = .000112）。
   兩個水滴繩圈左右點對稱，軸線往右上斜約 33°；雙條帶子垂直穿過中間圓扣 ---------- */
function makeKnot() {
  const k = .000112, P = (x, y, z) => [x * k, y * k, z];
  const g = new THREE.Group();
  // 雙條帶子：兩條各約 55px 寬，中間一條深色細縫
  for (const dx of [-34, 34]) g.add(mesh(new THREE.BoxGeometry(55 * k, 620 * k, .0034), goldMat, [dx * k, 0, .0017]));
  g.add(mesh(new THREE.BoxGeometry(10 * k, 620 * k, .0040), darkGoldMat, [0, 0, .0017]));
  for (const sgn of [1, -1]) {
    const L = new THREE.Group();
    // 水滴繩圈：近圓扣處窄、遠端寬而圓；外圈粗繩＋內圈細繩（雙股）
    const loop = [[105, 0], [165, -52], [255, -92], [340, -84], [392, -20], [380, 52], [320, 92], [235, 80], [160, 50]];
    L.add(tube(loop.map(([x, y]) => P(x, y, .0058)), .0028, goldMat, true, 64));
    L.add(tube(loop.map(([x, y]) => P(262 + (x - 262) * .72, y * .66, .0064)), .0017, curlMat, true, 64));
    L.add(tube([P(110, -14, .0058), P(180, -30, .0058), P(250, -60, .0058)], .0030, goldMat));   // 根部兩股合在一起
    L.add(tube([P(110, 14, .0058), P(180, 30, .0058), P(250, 60, .0058)], .0030, goldMat));
    if (sgn < 0) L.rotation.z = Math.PI;
    g.add(L);
  }
  // 中間圓扣：外圈 r100px、內圈、中心凸起圓＋小螺旋
  g.add(mesh(new THREE.CylinderGeometry(100 * k, 104 * k, .0048, 36), goldMat, [0, 0, .0042], [Math.PI / 2, 0, 0]));
  g.add(mesh(new THREE.TorusGeometry(80 * k, .0012, 8, 36), curlMat, [0, 0, .0070]));
  g.add(mesh(new THREE.TorusGeometry(58 * k, .0014, 8, 36), curlMat, [0, 0, .0074]));
  g.add(mesh(new THREE.SphereGeometry(40 * k, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), goldMat, [0, 0, .0070], [Math.PI / 2, 0, 0]));
  const sp = []; for (let i = 0; i <= 24; i++) { const t = i / 24, an = t * Math.PI * 3.2, r = 30 * k * (1 - .75 * t); sp.push([Math.cos(an) * r, Math.sin(an) * r, .0108]); }
  g.add(tube(sp, .0009, curlMat, false, 40));
  g.rotation.z = .58;
  const wrap = new THREE.Group(); wrap.add(g); return wrap;
}

/* ---------- 放在馬甲表面上 ---------- */
function placeOn(group, obj, p, n, scale = 1, roll = 0) {
  obj.position.copy(p).addScaledVector(n, .0045); obj.scale.setScalar(scale);
  obj.up.set(0, Math.abs(n.y) > .85 ? 0 : 1, Math.abs(n.y) > .85 ? -1 : 0);
  obj.lookAt(obj.position.clone().add(n)); obj.rotateZ(roll); group.add(obj);
}
function normalAt(a, z) {
  const e = .002, p = surf(a, z), pa = surf(a + e, z).sub(p), pz = surf(a, z + e).sub(p), n = new THREE.Vector3().crossVectors(pa, pz).normalize();
  return n.dot(p.clone().sub(new THREE.Vector3(0, CY, CZ))) < 0 ? n.negate() : n;
}

/* ---------- 吊飾：金元寶、金鈴鐺、紅流蘇 ---------- */
function makeIngotOld() {
  const g = new THREE.Group(), prof = new THREE.Shape();
  prof.moveTo(-.034, .008); prof.bezierCurveTo(-.040, .014, -.044, .022, -.040, .028); prof.lineTo(-.024, .014);
  prof.lineTo(.024, .014); prof.lineTo(.040, .028); prof.bezierCurveTo(.044, .022, .040, .014, .034, .008); prof.lineTo(.024, -.010); prof.lineTo(-.024, -.010); prof.closePath();
  const geo = new THREE.ExtrudeGeometry(prof, { depth: .022, bevelEnabled: true, bevelSize: .004, bevelThickness: .004, bevelSegments: 3 });
  geo.translate(0, 0, -.011); g.add(mesh(geo, goldMat));
  g.add(mesh(new THREE.SphereGeometry(.014, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), goldMat, [0, .014, 0], [0, 0, 0], [1.4, .8, 1]));   // 上面的小丘
  return g;
}
function makeBell(r = .014) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.SphereGeometry(r, 18, 12), goldMat, [0, 0, 0], [0, 0, 0], [1, 1.06, 1]));
  g.add(mesh(new THREE.TorusGeometry(r, .0016, 6, 20), goldMat, [0, -.003, 0], [Math.PI / 2, 0, 0]));
  g.add(mesh(new THREE.BoxGeometry(.0022, .008, .001), new THREE.MeshStandardMaterial({ color: '#553420' }), [0, -r * .8, r * .99]));
  g.add(mesh(new THREE.TorusGeometry(.0042, .0012, 5, 12), goldMat, [0, r * 1.1, 0]));
  return g;
}
function makeTassel(len = .05, w = .009) {
  const g = new THREE.Group(), m = new THREE.MeshStandardMaterial({ color: '#d63a34', roughness: .8 });
  g.add(mesh(new THREE.CylinderGeometry(w * .7, w * .8, .008, 10), goldMat, [0, -.004, 0]));
  g.add(mesh(new THREE.SphereGeometry(w * .75, 10, 8), m, [0, -.012, 0]));
  for (let i = 0; i < 9; i++) { const x = (i - 4) * w * .22; g.add(tube([[x * .4, -.012, 0], [x * .8, -len * .5, 0], [x, -len, 0]], .0017, m)); }
  return g;
}

/* ---------- 紅帽（瓜皮帽）：畫貼圖的六片帽身、金色寬邊、白絨球、金結流蘇 ---------- */
function makeHat() {
  const g = new THREE.Group(), R = .056, H = .048;
  const tex = canvasTex(512, 256, (c, W, Hh) => {
    c.fillStyle = '#d23a33'; c.fillRect(0, 0, W, Hh);
    for (let y = 0; y < Hh; y += 3) { c.fillStyle = y % 6 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.05)'; c.fillRect(0, y, W, 1.5); }
    c.strokeStyle = GOLD; c.lineWidth = 3;
    for (let i = 0; i <= 6; i++) { c.beginPath(); c.moveTo(i * W / 6, 0); c.lineTo(i * W / 6, Hh); c.stroke(); }
    c.strokeStyle = '#e9b04a'; c.fillStyle = '#e9b04a'; c.lineWidth = 2;
    for (let i = 0; i < 6; i++) { const cx = (i + .5) * W / 6, cy = Hh * .55;   // 團花
      c.beginPath(); c.arc(cx, cy, 12, 0, 6.3); c.stroke(); c.beginPath(); c.arc(cx, cy, 4, 0, 6.3); c.fill();
      for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; c.beginPath(); c.moveTo(cx + Math.cos(a) * 5, cy + Math.sin(a) * 5); c.lineTo(cx + Math.cos(a) * 11, cy + Math.sin(a) * 11); c.stroke(); } }
  });
  const prof = []; for (let i = 0; i <= 14; i++) { const t = i / 14 * Math.PI / 2; prof.push(new THREE.Vector2(R * Math.cos(t), H * Math.sin(t))); }
  const dome = mesh(new THREE.LatheGeometry(prof, 48), new THREE.MeshStandardMaterial({ map: tex, roughness: .5, metalness: .08, side: THREE.DoubleSide })); dome.position.y = .006; g.add(dome);
  const bandTex = canvasTex(256, 32, (c, W, Hh) => { c.fillStyle = '#e8b64a'; c.fillRect(0, 0, W, Hh); c.fillStyle = '#c98f2a'; for (let x = 0; x < W; x += 16) c.fillRect(x, 4, 8, 3), c.fillRect(x + 8, Hh - 7, 8, 3); });
  g.add(mesh(new THREE.CylinderGeometry(R * 1.02, R * 1.1, .015, 48, 1, true), new THREE.MeshStandardMaterial({ map: bandTex, metalness: .4, roughness: .38, side: THREE.DoubleSide }), [0, .0075, 0]));   // 寬金邊
  g.add(mesh(new THREE.TorusGeometry(R * 1.06, .0024, 6, 48), goldMat, [0, .0008, 0], [Math.PI / 2, 0, 0]));
  g.add(mesh(new THREE.TorusGeometry(R * 1.02, .0024, 6, 48), goldMat, [0, .0152, 0], [Math.PI / 2, 0, 0]));
  g.add(mesh(new THREE.SphereGeometry(.0185, 20, 14), furMat, [0, H + .014, 0]));   // 白絨球
  const tz = new THREE.Group(); tz.position.set(R * .98, .017, .012); tz.rotation.z = -.12;   // 側邊流蘇
  tz.add(mesh(new THREE.SphereGeometry(.0058, 10, 8), goldMat)); const ts = makeTassel(.042, .008); ts.position.y = -.004; ts.children.forEach(c => c.material === goldMat || null); tz.add(ts); g.add(tz);
  return g;
}

export const PARTS = { makeHat, makeCloud, makeKnot, makeIngot, makeBell, makeTassel, vestGeometry, vestTexture, furMat, goldMat };
const WITH_VEST = false;
export function dressSheep(root) {
  const outfit = new THREE.Group(); outfit.name = '新年裝扮'; outfit.userData.outfit = 1; measureBody(root); root.add(outfit);
  if (WITH_VEST) {   // 家長 12-11 14:25：斗篷／馬甲拿掉（程式留著，改 true 會回來）
  // 馬甲
  const vest = mesh(vestGeometry(), new THREE.MeshStandardMaterial({ map: vestTexture(), roughness: .72, side: THREE.DoubleSide })); outfit.add(vest);
  // 下擺白毛邊＋金線
  const edge = (a, off, r, m) => { const pts = []; for (let j = 0; j <= 30; j++) { const z = Z0 + (Z1 - Z0) * j / 30, aa = a < 1.5 ? a - hemDrop(z) : a + hemDrop(z), p = surf(aa, z), n = normalAt(aa, z); if (holeAt(p)) { pts.push(null); continue; } pts.push(p.addScaledVector(n, off).toArray()); } let run = []; for (const p of pts.concat([null])) { if (p) run.push(p); else { if (run.length > 3) outfit.add(tube(run, r, m)); run = []; } } };
  const rollMat = new THREE.MeshStandardMaterial({ color: '#b3231c', roughness: .6 });
  for (const a of [A0, A1]) { edge(a, .002, .0125, rollMat); edge(a, .009, .0034, goldMat); }   // 捲起來的滾邊＋一條金線（照參考檔，不加白毛邊）
  // 腹側的帶子＋金扣環
  for (const sd of [-1, 1]) { const a = sd > 0 ? A0 + .20 : A1 - .20, z = .02, st = new THREE.Group();
    st.add(mesh(new THREE.BoxGeometry(.030, .095, .007), rollMat, [0, .0, 0]));
    st.add(mesh(new THREE.TorusGeometry(.0105, .0026, 8, 20), goldMat, [0, -.030, .006]));
    st.add(mesh(new THREE.BoxGeometry(.020, .004, .004), goldMat, [0, -.030, .007]));
    placeOn(outfit, st, surf(a, z), normalAt(a, z), 1, 0); }
  // 袖洞：白毛圈＋金線圈（洞裡露出羊毛）
  for (const [y, z] of HOLES) for (const s of [-1, 1]) {
    const p = new THREE.Vector3(s * RX, y, z), a = Math.atan2(y - CY, s * RX);
    const sx = surf(s > 0 ? Math.atan2(y - CY, 1e-3) : Math.PI - Math.atan2(y - CY, 1e-3), z);
    const x = Math.abs(sx.x) * s;
    outfit.add(mesh(new THREE.TorusGeometry(HR, .0135, 8, 36), furMat, [x, y, z], [0, Math.PI / 2, 0]));
    outfit.add(mesh(new THREE.TorusGeometry(HR + .0105, .0032, 6, 36), goldMat, [x + s * .004, y, z], [0, Math.PI / 2, 0]));
  }
  // 祥雲：背上兩朵、兩側各兩朵、胸前兩朵
  const cl = [[Math.PI / 2 - .5, -.12, 1.05], [Math.PI / 2 + .5, -.12, 1.05], [Math.PI / 2 - .5, .06, 1.0], [Math.PI / 2 + .5, .06, 1.0]];
  for (const [a, z, s] of cl) placeOn(outfit, makeCloud(), surf(a, z), normalAt(a, z), s, a > Math.PI / 2 ? .15 : -.15);
  for (const sd of [-1, 1]) for (const z of [-.04]) { const a = sd > 0 ? .10 : Math.PI - .10; placeOn(outfit, makeCloud(), surf(a, z), normalAt(a, z), .9, sd > 0 ? 0 : 0); }
  for (const sx of [-1, 1]) { const p = new THREE.Vector3(sx * .105, .30, .0), z = .232; p.z = z + .05; placeOn(outfit, makeCloud(), p, new THREE.Vector3(0, .1, 1).normalize(), 1.0, 0); }
  for (const sx of [-1, 1]) { const p = new THREE.Vector3(sx * .095, .215, .285); placeOn(outfit, makeCloud(), p, new THREE.Vector3(0, -.05, 1).normalize(), .9, 0); }
  // 盤扣：兩肩
  for (const sx of [-1, 1]) { const a = sx > 0 ? 1.18 : Math.PI - 1.18, z = .13; placeOn(outfit, makeKnot(), surf(a, z), normalAt(a, z), 1.15, sx > 0 ? .5 : -.5); }
  }
  // 頸邊紅繩 ＋ 吊飾（家長 12-11：鈴鐺打到下巴 → 繩子和吊飾往下放）
  const cordTex = canvasTex(128, 16, (c, W, Hh) => { c.fillStyle = '#c8352f'; c.fillRect(0, 0, W, Hh); c.strokeStyle = '#8f1f1b'; c.lineWidth = 3; for (let x = -16; x < W + 16; x += 12) { c.beginPath(); c.moveTo(x, Hh); c.lineTo(x + 12, 0); c.stroke(); } }, [14, 1]);
  // 紅繩完整繞脖子一圈（家長 12-11）：從脖子中心往外，在一個前低後高的斜面上打射線，找到毛的外表面，繩子貼在外面一點
  const cordPts = [], NC = 48, ctrN = new THREE.Vector3(0, .335, .12), ray = new THREE.Raycaster(), wool = [];
  root.updateMatrixWorld(true); root.traverse(m => { if (m.isMesh) { let p = m, inO = false; while (p) { if (p === outfit) inO = true; p = p.parent; } if (!inO) wool.push(m); } });
  const toW = v => v.clone().applyMatrix4(root.matrixWorld), toL = new THREE.Matrix4().copy(root.matrixWorld).invert();
  for (let i = 0; i < NC; i++) {
    const th = i / NC * Math.PI * 2, dir = new THREE.Vector3(Math.sin(th) * 1.05, -.40 * Math.cos(th), Math.cos(th)).normalize();
    const far = ctrN.clone().addScaledVector(dir, .6), o = toW(far), d = toW(ctrN).sub(o).normalize();
    ray.set(o, d); const hit = ray.intersectObjects(wool, false)[0];
    const p = hit ? hit.point.applyMatrix4(toL) : ctrN.clone().addScaledVector(dir, .17);
    p.addScaledVector(dir, .006); cordPts.push([p.x, p.y, p.z]);
  }
  // 平滑一下，避免毛球凹凸讓繩子抖
  for (let pass = 0; pass < 3; pass++) { const c = cordPts.map(q => q.slice()); for (let i = 0; i < NC; i++) for (let k = 0; k < 3; k++) cordPts[i][k] = (c[(i + NC - 1) % NC][k] + 2 * c[i][k] + c[(i + 1) % NC][k]) / 4; }
  const front = cordPts[0];
  outfit.add(tube(cordPts, .0075, new THREE.MeshStandardMaterial({ map: cordTex, roughness: .7 }), true, 120));
  const pend = new THREE.Group(); pend.position.set(front[0], front[1] - .004, front[2] + .006); outfit.add(pend);
  { const ig = makeIngot(.15); ig.rotation.x = .25; ig.position.y = .005; pend.add(ig); }
  const rope = tube([[0, -.012, 0], [0, -.026, .002]], .0016, goldMat); pend.add(rope);
  const bell = makeBell(.0145); bell.position.set(0, -.043, .002); pend.add(bell);
  const tas = makeTassel(.05, .009); tas.position.set(0, -.062, .002); pend.add(tas);
  // 帽
  const hat = makeHat(); hat.position.set(.03, .758, .10); hat.rotation.set(.08, 0, -.14); hat.scale.setScalar(1.12); outfit.add(hat);   // 家長 12-11：帽子卡在毛裡 → 抬高、放正一點
  return outfit;
}
