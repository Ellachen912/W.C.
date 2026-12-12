/* Winston City 市長的家聖誕布置（12-09 家長：屋頂屋簷和地板有自然的積雪、門口空地放雪橇（裡面有禮物）、掛節慶小燈串）。
   只在聖誕跨年期間（festival.js 的 xmas）出現；villa() 畫完後呼叫 addMayorChristmas(lv)。座標和 mayor.js 的 villa() 相同（已抬到地面上，地面 y=0）。
   積雪：不是一坨一坨的小丘，而是「貼著屋面／地面的高度場」：厚度由雜訊決定，屋簷邊緣留一圈薄薄的、不規則的空隙，
   邊緣厚度漸漸變成 0（像真的雪蓋在屋頂上），屋脊稍厚；步道、水池、涼亭地板、露台桌子等地方挖掉不蓋。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { activeFestival } from './festival.js?v=1ef';
import { PET_XMAS as PET } from './mayor_pets.js?v=n1210b';
import { addReindeerTeam, addSantaBalloon, softGlowTex } from './festival_mayor_extras.js?v=n1210';
import { santaSeason } from './santa_season.js';
import { fillSleighGifts } from './plaza_gifts.js?v=3';
import { addRoofSnow } from './festival_roof_snow.js?v=1';
import { ROOT, rbox, cyl, sphere, mat, anims, canvasTex, NIGHT } from './lib.js';
/* 12-09：聖誕燈什麼時候亮：傍晚（d 倍）、晚上、下雨；白天全部關掉 */
const lampK = (d = .6) => Math.max((NIGHT.dusk || 0) * d, NIGHT.k || 0, window.__wcRain ? .5 : 0);

export const mayorChristmasActive = () => activeFestival() === 'xmas';

const SNOW = new THREE.MeshStandardMaterial({ color: 0xf3f8ff, roughness: .94 });

/* ---------- 雜訊（固定的，每次畫出來都一樣） ---------- */
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7 + 17.3) * 43758.5453; return s - Math.floor(s); };
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
function vnoise(x, z) {
  const i = Math.floor(x), j = Math.floor(z), fx = x - i, fz = z - j, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  return hash(i, j) * (1 - u) * (1 - v) + hash(i + 1, j) * u * (1 - v) + hash(i, j + 1) * (1 - u) * v + hash(i + 1, j + 1) * u * v;
}
const fbm = (x, z, seed = 0) => .6 * vnoise(x * 5 + seed, z * 5 - seed) + .4 * vnoise(x * 11 - seed * 2, z * 11 + seed);   // 0..1

/* ---------- 高度場積雪 ----------
   surf(x,z)：底下那個面的高度；sd(x,z)：離「雪的邊界」的距離（正＝在雪裡面）；T(x,z)：雪厚。
   沒有雪的格點被放在面底下一點點（藏起來），所以邊緣是一條自然的、漸薄的線。 */
function snowField({ x0, x1, z0, z1, step, surf, sd, T, seed = 0, name = '市長的家積雪' }) {
  const nx = Math.ceil((x1 - x0) / step) + 1, nz = Math.ceil((z1 - z0) / step) + 1;
  const pos = new Float32Array(nx * nz * 3), has = new Uint8Array(nx * nz);
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = x0 + i * step, z = z0 + j * step, k = j * nx + i;
    const d = sd(x, z) + (fbm(x, z, seed) - .5) * .06;                       // 邊界稍微彎彎曲曲
    const th = T(x, z) * sstep(0, .13, d) * (.75 + .5 * fbm(x * 1.7, z * 1.7, seed + 5));
    const t = th + Math.min(d, 0) * .5;                                      // 邊界外慢慢沉到面下
    const y = surf(x, z) + Math.max(t, -.06) + (t > 0 ? .008 : 0);
    pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; has[k] = t > .002 ? 1 : 0;
  }
  const idx = [];
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1;
    if (!(has[a] || has[b] || has[c] || has[d])) continue;
    idx.push(a, c, b, b, c, d);
  }
  if (!idx.length) return null;
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, SNOW); m.name = name; m.receiveShadow = true; m.userData.noRay = true; m.userData.noBake = true;
  ROOT.add(m); return m;
}
/* 屋面高度（和 lib.js hipGeom 同一個形狀）：屋脊沿 x，w×d 的底，高 h */
const hipH = (w, d, h) => { const hw = w / 2, hd = d / 2, r = Math.min(hw, hd); return (x, z) => h * Math.max(0, Math.min(1 - Math.abs(z) / hd, (hw - Math.abs(x)) / r)); };
/* 矩形：離邊的距離（正＝在裡面） */
const inRect = (cx, cz, hw, hd) => (x, z) => Math.min(hw - Math.abs(x - cx), hd - Math.abs(z - cz));
const outCircle = (cx, cz, r) => (x, z) => Math.hypot(x - cx, z - cz) - r;   // 圓外為正

/* 融雪：屋頂上不是整片均勻的雪，而是一塊一塊、靠屋簷（下面）比較容易先融掉，屋脊（上面）留得比較多；
   融掉的地方露出屋瓦，邊緣是彎彎曲曲的。n 是低頻雜訊（一大塊一大塊），thr 是「這裡的雪留不留得住」的門檻。 */
const meltSd = (x, z, seed, up) => {
  const n = .65 * vnoise(x * 2.4 + seed * 3.1, z * 2.4 - seed * 1.7) + .35 * vnoise(x * 6.5 - seed, z * 6.5 + seed * 2);
  const thr = .36 - .24 * up;                       // up：0＝屋簷、1＝屋脊
  return (n - thr) * .8;
};
function hipRoofSnow(cx, cz, w, d, h, y0, seed) {
  const f = hipH(w, d, h), hw = w / 2, hd = d / 2;
  snowField({
    x0: cx - hw, x1: cx + hw, z0: cz - hd, z1: cz + hd, step: .05, seed, name: '市長的家屋頂積雪',
    surf: (x, z) => y0 + f(x - cx, z - cz),
    sd: (x, z) => Math.min(inRect(cx, cz, hw, hd)(x, z) - (.02 + .06 * fbm(x, z, seed + 9)), (f(x - cx, z - cz) / h > .3 ? 1 : meltSd(x, z, seed, f(x - cx, z - cz) / h))),
    T: (x, z) => .05 + .03 * fbm(x * .8, z * .8, seed + 2) + .03 * (f(x - cx, z - cz) / h),
  });
}
function flatSnow(cx, cz, hw, hd, y, seed, { thick = .05, holes = [], margin = .03 } = {}) {
  snowField({
    x0: cx - hw, x1: cx + hw, z0: cz - hd, z1: cz + hd, step: .04, seed, name: '市長的家平台積雪',
    surf: () => y,
    sd: (x, z) => { let s = Math.min(inRect(cx, cz, hw, hd)(x, z) - margin, meltSd(x, z, seed, .55) + .08); for (const [hx, hz, r] of holes) s = Math.min(s, outCircle(hx, hz, r)(x, z)); return s; },
    T: (x, z) => thick * (.8 + .4 * fbm(x, z, seed)),
  });
}

/* ---------- 燈串 ---------- */
const LIGHT_COLORS = ['#ffc65a', '#ff6f62', '#6fd88a', '#68b4f0'];
function lightsBuilder() {
  const wires = [], bulbs = LIGHT_COLORS.map(() => []);
  let n = 0;
  /* 兩個固定點之間垂下來一條弧線，每隔一小段掛一顆燈 */
  function swag(a, b, dip = .07, gap = .13) {
    const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), len = A.distanceTo(B);
    const mid = A.clone().lerp(B, .5); mid.y -= dip * 2;                       // 二次貝茲：最低點約 dip
    const curve = new THREE.QuadraticBezierCurve3(A, mid, B);
    wires.push(new THREE.TubeGeometry(curve, 6, .004, 3, false));
    const cnt = Math.max(2, Math.round(len / gap));
    for (let i = 0; i <= cnt; i++) {
      const p = curve.getPoint(i / cnt), g = new THREE.OctahedronGeometry(.024, 0);
      g.translate(p.x, p.y - .018, p.z); bulbs[n++ % LIGHT_COLORS.length].push(g);
    }
  }
  /* 沿一條線掛一整串：points 是 [x,y,z] 的折線，每段掛一個弧 */
  function strand(points, spanLen = .42, dip = .07) {
    for (let i = 0; i < points.length - 1; i++) {
      const A = new THREE.Vector3(...points[i]), B = new THREE.Vector3(...points[i + 1]), L = A.distanceTo(B), k = Math.max(1, Math.round(L / spanLen));
      for (let s = 0; s < k; s++) { const p = A.clone().lerp(B, s / k), q = A.clone().lerp(B, (s + 1) / k); swag([p.x, p.y, p.z], [q.x, q.y, q.z], dip); }
    }
  }
  /* 樹上的燈：一條燈串螺旋繞著樹冠由下往上纏，上面再加一圈頂端的小燈 */
  function treeBulbs(x, y, z, r, count) {
    const turns = 4.5, pts = [], N = 48;
    for (let i = 0; i <= N; i++) {
      const f = i / N, u = -.7 + 1.55 * f, a = f * turns * Math.PI * 2 + hash(count, 1.7) * 6, s = Math.sqrt(Math.max(0, 1 - u * u)) * 1.04;
      pts.push(new THREE.Vector3(x + Math.cos(a) * s * r, y + u * r * .95, z + Math.sin(a) * s * r));
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    wires.push(new THREE.TubeGeometry(curve, 64, .004, 3, false));
    const cnt = Math.round(curve.getLength() / .11);
    for (let i = 0; i <= cnt; i++) {
      const p = curve.getPoint(i / cnt), g = new THREE.OctahedronGeometry(.028, 0);
      g.translate(p.x, p.y, p.z); bulbs[n++ % LIGHT_COLORS.length].push(g);
    }
  }
  function finish() {
    if (wires.length) {
      const m = new THREE.Mesh(mergeGeometries(wires), mat('#2f5a3c', { roughness: .8 })); m.name = '燈串電線'; m.userData.noRay = true; ROOT.add(m);
    }
    const mats = [], halos = [];
    bulbs.forEach((list, k) => {
      if (!list.length) return;
      const mt = new THREE.MeshStandardMaterial({ color: LIGHT_COLORS[k], emissive: LIGHT_COLORS[k], emissiveIntensity: .9, roughness: .4 });
      mt.userData.keep = true; mats.push(mt);
      const m = new THREE.Mesh(mergeGeometries(list), mt); m.name = '燈串小燈'; m.userData.noRay = true; ROOT.add(m);
      /* 晚上的光暈：比小燈大一圈的半透明加亮球，只有夜晚才看得到 */
      const hg = list.map(g => { const b = g.clone(); b.computeBoundingBox(); const c = b.boundingBox.getCenter(new THREE.Vector3()); const o = new THREE.OctahedronGeometry(.045, 0); o.translate(c.x, c.y, c.z); return o; });
      const hm = new THREE.MeshBasicMaterial({ color: LIGHT_COLORS[k], transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
      hm.userData.keep = true; halos.push(hm);
      const h = new THREE.Mesh(mergeGeometries(hg), hm); h.name = '燈串光暈'; h.userData.noRay = true; h.renderOrder = 5; ROOT.add(h);
    });
    anims.push(t => { mats.forEach((mt, k) => { mt.emissiveIntensity = (.75 + .3 * Math.sin(t * 2.4 + k * 1.9)) * 1.45 * lampK(); });   /* 12-09：白天不亮（灰灰的），傍晚、晚上、下雨才亮 */
      halos.forEach((hm, k) => { hm.opacity = NIGHT.k * (.15 + .04 * Math.sin(t * 2.4 + k * 1.9)); hm.visible = NIGHT.k > .02; }); });   // 四種顏色輪流輕輕閃
  }
  return { swag, strand, treeBulbs, finish };
}

/* ---------- 雪橇旁的地面投射燈：兩盞小燈，晚上一盞就把雪橇和麋鹿整片照亮（柔光，沒有硬邊的光柱） ---------- */
function addSleighSpots(rig) {
  const body = mat('#3a3f48', { roughness: .5, metalness: .3 }), lensMats = [];
  [[1.55, .55], [1.55, -.55]].forEach(([x, z]) => {   // 12-10：燈放在麋鹿兩側（雪橇隊往前挪了，放前面會超出院子）
    const g = new THREE.Group(); g.position.set(x, 0, z); rig.add(g);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, .035, 8), body); base.position.y = .018; base.userData.noRay = true; g.add(base);
    const lm = new THREE.MeshStandardMaterial({ color: '#ffd27a', emissive: '#ffa63d', emissiveIntensity: .6 }); lm.userData.keep = true; lensMats.push(lm);
    const lens = new THREE.Mesh(new THREE.SphereGeometry(.032, 8, 6), lm); lens.position.y = .05; lens.userData.noRay = true; g.add(lens);
  });
  /* 雪地上一大片柔光 + 雪橇隊周圍一團柔光 */
  const pm = new THREE.MeshBasicMaterial({ map: softGlowTex(), color: '#ffb25a', transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); pm.userData.keep = true;
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), pm); pool.rotation.x = -Math.PI / 2; pool.position.set(.9, .014, 0);   /* 12-10 家長：地上一大片光很怪 → 只留雪橇隊腳下一小圈 */ pool.userData.noRay = true; pool.renderOrder = 3; rig.add(pool);
  /* 真的投射燈（低位暖白）：從麋鹿前面往上打在麋鹿身上，中心最亮、往外慢慢淡掉（penumbra=1），照出角和身體的立體感；
     同時也會自然地照到雪橇和雪地。只有兩盞、不產生陰影，晚上才有亮度 */
  const lights = [];
  /* 12-10 家長：麋鹿的燈照到地面一大片 → 光束收窄（.95→.5）、距離縮短（4.2→2.4），燈稍微抬高、往麋鹿和雪橇的身體打，地面只帶到一點 */
  [[1.55, .5], [1.55, -.5]].forEach(([x, z]) => {
    const sp = new THREE.SpotLight('#ffd9a8', 0, 2.4, .55, .85, 1.4); sp.position.set(x, .2, z); sp.castShadow = false;
    const tg = new THREE.Object3D(); tg.position.set(.6, .5, 0); rig.add(tg); sp.target = tg; rig.add(sp); lights.push(sp);
  });
  anims.push(() => {
    /* 傍晚約一半、晚上全亮；全部是固定在世界裡的真燈和貼地柔光，不用會跟著鏡頭轉的 Sprite */
    const k = lampK(.55), on = k > .02;
    lights.forEach(l => { l.intensity = k * 2.6;   /* 12-10 光束收窄後稍微提高，主體一樣亮 */ l.visible = on; });
    lensMats.forEach(m => { m.emissiveIntensity = k * 1.3; });
    pm.visible = on; pm.opacity = k * .16;
  });
}

/* ---------- 雪橇（照家長 12-09 給的圖：紅色車身、金色滾邊和滑板、綠色絨面座椅、格紋毯、禮物、小燈籠） ---------- */
const RED = '#c9372f', GOLD = '#e2b04c', GREEN = '#2f7a4a', WOOD = '#b27c48';
let plaidTex = null;
const plaid = () => plaidTex || (plaidTex = canvasTex((g, s) => {
  g.fillStyle = '#b32d2b'; g.fillRect(0, 0, s, s);
  g.fillStyle = 'rgba(30,90,50,.55)'; for (let i = 0; i < 4; i++) { g.fillRect(i * s / 4 + s / 16, 0, s / 12, s); g.fillRect(0, i * s / 4 + s / 16, s, s / 12); }
  g.fillStyle = 'rgba(240,200,90,.8)'; for (let i = 0; i < 4; i++) { g.fillRect(i * s / 4, 0, 3, s); g.fillRect(0, i * s / 4, s, 3); }
}, 128));
const goldMat = () => mat(GOLD, { roughness: .35, metalness: .45 });

function present(parent, w, h, d, body, ribbon, x, y, z, rotY = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = rotY; parent.add(g);
  const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(body)); box.position.y = h / 2; box.castShadow = true; g.add(box);
  const r1 = new THREE.Mesh(new THREE.BoxGeometry(w * .2, h + .006, d + .006), mat(ribbon)); r1.position.y = h / 2; g.add(r1);
  const r2 = new THREE.Mesh(new THREE.BoxGeometry(w + .006, h + .006, d * .2), mat(ribbon)); r2.position.y = h / 2; g.add(r2);
  for (const s of [-1, 1]) { const loop = new THREE.Mesh(new THREE.TorusGeometry(Math.min(w, d) * .13, .007, 5, 10), mat(ribbon)); loop.position.set(s * Math.min(w, d) * .14, h + .02, 0); loop.rotation.set(Math.PI / 2 * .35, 0, s * .5); g.add(loop); }
  const knot = new THREE.Mesh(new THREE.SphereGeometry(Math.min(w, d) * .08, 6, 5), mat(ribbon)); knot.position.y = h + .008; g.add(knot);
  return g;
}

export function buildSleigh() {
  const G = new THREE.Group(); G.name = '聖誕雪橇';
  const add = (m, p = G) => { m.castShadow = true; m.receiveShadow = true; p.add(m); return m; };
  /* 車身側板：外形是一條封閉的曲線（後面低、中間凹、前面翹起來），擠出一點點厚度 */
  const outline = [[-.47, .31], [-.40, .25], [-.28, .205], [-.12, .19], [.06, .195], [.22, .235], [.34, .30], [.42, .39], [.49, .45],
    [.50, .40], [.45, .30], [.38, .19], [.28, .115], [.12, .085], [-.2, .085], [-.36, .115], [-.45, .19]];
  const pts = outline.map(p => new THREE.Vector2(p[0], p[1]));
  const loop = new THREE.SplineCurve([...pts, pts[0]]).getPoints(90);
  const shape = new THREE.Shape(loop);
  const sideGeo = new THREE.ExtrudeGeometry(shape, { depth: .03, bevelEnabled: false, curveSegments: 1 });
  const topEdge = new THREE.CatmullRomCurve3(outline.slice(0, 9).map(p => new THREE.Vector3(p[0], p[1], 0)));
  for (const s of [-1, 1]) {
    const side = add(new THREE.Mesh(sideGeo, mat(RED, { roughness: .55 }))); side.position.z = s * .19 - .015;
    const trim = add(new THREE.Mesh(new THREE.TubeGeometry(topEdge, 30, .014, 6, false), goldMat())); trim.position.z = s * .19 + s * .016;
    const scroll = add(new THREE.Mesh(new THREE.TorusGeometry(.034, .012, 6, 14, Math.PI * 1.6), goldMat())); scroll.position.set(.49, .465, s * .19 + s * .016); scroll.rotation.z = -.6;
    // 側板上的金色冬青葉小圖案
    const em = add(new THREE.Mesh(new THREE.CircleGeometry(.04, 6), goldMat())); em.position.set(.17, .15, s * .19 + s * .0165); em.rotation.y = s > 0 ? 0 : Math.PI;
  }
  /* 車底、前後擋板 */
  add(new THREE.Mesh(new THREE.BoxGeometry(.8, .03, .35), mat(WOOD))).position.set(-.02, .095, 0);
  add(new THREE.Mesh(new THREE.BoxGeometry(.03, .2, .38), mat(RED, { roughness: .55 }))).position.set(-.45, .2, 0);
  add(new THREE.Mesh(new THREE.BoxGeometry(.03, .22, .38), mat(RED, { roughness: .55 }))).position.set(.40, .2, 0);
  const bar = add(new THREE.Mesh(new THREE.CylinderGeometry(.034, .034, .44, 12), mat(RED, { roughness: .5 }))); bar.rotation.x = Math.PI / 2; bar.position.set(-.47, .335, 0);   // 後面捲起來的紅色橫條
  for (const s of [-1, 1]) { const cap = add(new THREE.Mesh(new THREE.TorusGeometry(.034, .014, 6, 12), goldMat())); cap.position.set(-.47, .335, s * .222); }
  /* 座椅：綠色絨面、椅背有釦子；紅綠格紋毯披在座椅上 */
  add(new THREE.Mesh(new THREE.BoxGeometry(.27, .07, .31), mat(GREEN, { roughness: .9 }))).position.set(-.14, .145, 0);
  const back = add(new THREE.Mesh(new THREE.BoxGeometry(.07, .2, .31), mat(GREEN, { roughness: .9 }))); back.position.set(-.29, .24, 0); back.rotation.z = -.08;
  for (const z of [-.08, 0, .08]) for (const y of [.21, .27]) { const b = add(new THREE.Mesh(new THREE.SphereGeometry(.009, 6, 5), goldMat())); b.position.set(-.252, y, z); }
  const blanket = add(new THREE.Mesh(new THREE.BoxGeometry(.15, .014, .2), new THREE.MeshStandardMaterial({ map: plaid(), roughness: .95 }))); blanket.position.set(-.1, .184, .06); blanket.rotation.set(0, .12, -.1);
  /* 後板上的小燈籠（會發暖光） */
  const lan = new THREE.Group(); lan.position.set(-.485, .24, 0); G.add(lan);
  add(new THREE.Mesh(new THREE.BoxGeometry(.045, .06, .045), goldMat()), lan);
  const glow = new THREE.Mesh(new THREE.BoxGeometry(.034, .05, .034), new THREE.MeshStandardMaterial({ color: '#ffd89a', emissive: '#ffa63d', emissiveIntensity: .9 })); glow.material.userData.keep = true; lan.add(glow); anims.push(() => { glow.material.emissiveIntensity = .15 + lampK() * 1.4; });
  const cap2 = add(new THREE.Mesh(new THREE.ConeGeometry(.035, .03, 4), goldMat()), lan); cap2.position.y = .045; cap2.rotation.y = Math.PI / 4;
  const ring = add(new THREE.Mesh(new THREE.TorusGeometry(.014, .004, 5, 10), goldMat()), lan); ring.position.y = .075;
  /* 金色滑板：兩端往上捲起來，加三根支柱和兩條橫桿 */
  const runnerPath = new THREE.CatmullRomCurve3([[-.55, .17], [-.54, .1], [-.46, .045], [-.36, .03], [.36, .03], [.47, .05], [.55, .11], [.56, .18]].map(p => new THREE.Vector3(p[0], p[1], 0)));
  for (const s of [-1, 1]) {
    const r = add(new THREE.Mesh(new THREE.TubeGeometry(runnerPath, 40, .017, 8, false), goldMat())); r.position.z = s * .225;
    for (const x of [-.55, .56]) { const c = add(new THREE.Mesh(new THREE.TorusGeometry(.03, .013, 6, 14, Math.PI * 1.5), goldMat())); c.position.set(x, .2, s * .225); c.rotation.z = x < 0 ? Math.PI * .9 : -Math.PI * .4; }
    for (const x of [-.25, .0, .25]) { const st = add(new THREE.Mesh(new THREE.CylinderGeometry(.013, .013, .08, 6), goldMat())); st.position.set(x, .068, s * .21); }
  }
  for (const x of [-.3, .3]) { const cb = add(new THREE.Mesh(new THREE.CylinderGeometry(.011, .011, .47, 6), goldMat())); cb.rotation.x = Math.PI / 2; cb.position.set(x, .045, 0); }
  return G;
}

/* ---------- 各級的尺寸（照 mayor.js villa()） ---------- */
/* 雪橇隊的位置和方向（mayor.js 的小狗也用它來繞開雪橇） */
const H = a => Math.atan2(-Math.cos(a * Math.PI / 180), Math.sin(a * Math.PI / 180));   // 車頭方向：從 +z（朝街道）往 +x 偏 a 度
export function sleighPose(lv) {   /* 12-10 家長畫箭頭：Lv3、Lv4 麋鹿再朝街道一點（30°→15°） */
  /* 12-10 家長：Lv1～4 統一放左邊（俯視圖的左手邊），離房子遠一點（往街道挪）；右邊空地留給小狗 */
  return ({ 1: [-2.0, 1.35, H(30)], 2: [-1.85, 1.55, H(30)], 3: [-1.85, 1.6, H(15)], 4: [-1.85, 1.6, H(15)], 5: [-1.65, 2.7, -.6435] })[lv];
}
export function addMayorChristmas(lv) {
  const W = lv >= 5 ? 2.8 : 2.4, D = 1.7, cz = -.9, front = cz + D / 2;
  const top1 = .26 + 1.0, topM = lv >= 3 ? top1 + .9 : top1;
  const roofW = (lv >= 3 ? W - .3 : W) + .3, roofD = (lv >= 3 ? 1.5 : D) + .3;
  const L = lightsBuilder();

  /* --- 屋頂積雪 --- */
  hipRoofSnow(0, cz, roofW, roofD, .55, topM, 1);
  addRoofSnow(ROOT, { cx: 0, cz, y: topM + .3, top: 1.1, rx: roofW * .38, rz: roofD * .38 });   // 12-11 家長：偶爾在屋頂上飄一陣小雪（雪橇不下雪）
  const eaveZ = cz + roofD / 2, hw = roofW / 2;
  // 煙囪頂
  flatSnow(W / 2 - .5, cz - .2, .12, .12, topM + .12 + .5 + .06 + .0, 3, { thick: .035, margin: .01 });
  if (lv >= 3) {   // 二樓陽台地板
    flatSnow(0, front + .12 - .05, .5, .15, top1 + .07, 4, { thick: .035 });
  }
  if (lv >= 4) {   // 門廊頂（柱子上的小屋頂）
    flatSnow(0, front + .2, .72, .27, 1.10, 5, { thick: .05 });
  }
  if (lv >= 2) {   // 左翼：Lv2、3 是小屋頂，Lv4 起是露台
    const wx = -(W / 2 + .55), wz = -.75, topW = .26 + .8;
    if (lv >= 4) flatSnow(wx, wz, .68, .68, topW + .1, 6, { thick: .06, holes: [[wx - .2, wz, .1], [wx + .25, wz + .2, .17]], margin: .09 });
    else hipRoofSnow(wx, wz, 1.6, 1.6, .45, topW, 6);
    // 拱廊的斜屋頂（前面高、後面低）
    const f = (x, z) => 1.10 + .12 * (z - .3);
    snowField({ x0: wx - .75, x1: wx + .75, z0: .3 - .425, z1: .3 + .425, step: .05, seed: 7, name: '市長的家拱廊積雪',
      surf: f, sd: (x, z) => Math.min(inRect(wx, .3, .75, .425)(x, z) - (.03 + .05 * fbm(x, z, 7)), meltSd(x, z, 7, .4)), T: (x, z) => .045 + .02 * fbm(x, z, 8) });
  }
  if (lv >= 5) hipRoofSnow(W / 2 + .55, -.75, 1.6, 1.6, .45, .26 + .8, 8);   // 右翼
  if (lv >= 4) {   // 塔樓
    const tx = W / 2 - .1, tz = -1.95, th = lv >= 5 ? 2.75 : 2.45;
    if (lv >= 5) flatSnow(tx, tz, .42, .42, .26 + th + .0, 9, { thick: .03, holes: [[tx, tz, .3]], margin: .06 });
    else hipRoofSnow(tx, tz, 1.15, 1.15, .75, .26 + th, 9);
  }

  /* --- 地面積雪：整個前院和後院都蓋，挖掉步道、噴水池、拱廊地磚、涼亭、花圃 --- */
  const r0 = [0, 0, .5, .62, .7, .8][lv];
  const WALK = ({ 1: [[0, 3.43], [0, .72]], 2: [[0, 3.43], [0, 2.95], [.82, 2.57], [.86, 1.49], [.49, 1.02], [0, .72]], 3: [[0, 3.43], [0, 3.0], [.91, 2.62], [.93, 1.46], [.51, 1.02], [0, .72]],
    4: [[0, 3.43], [0, 3.05], [1.01, 2.65], [1.02, 1.45], [.51, 1.03], [0, .72]], 5: [[0, 3.43], [0, 3.1], [1.08, 2.67], [1.11, 1.88], [.96, 1.29], [.5, 1.01], [0, .72]] })[lv];
  const segDist = (x, z, a, b) => { const dx = b[0] - a[0], dz = b[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (z - a[1]) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - a[0] - t * dx, z - a[1] - t * dz); };
  const cut = (x, z) => {
    // 步道（x ±.4、z 從門口到 2.7，往兩邊多留一點）
    const path = (z > front - .1 && z < 2.78) ? Math.abs(x) - .46 : 9;
    // 門口台階、花盆旁
    const door = (z > front - .1 && z < front + .45) ? Math.abs(x) - .82 : 9;
    let g = Math.min(path, door);
    /* 12-09 家長：積雪蓋住市長和 Avery 的腳 → 他們走的路線（visits/mayor.js 的 approach）沿線挖掉一條走道，邊緣自然變薄 */
    for (let i = 0; i + 1 < WALK.length; i++) g = Math.min(g, segDist(x, z, WALK[i], WALK[i + 1]) - .34);
    for (const rt of [PET[lv].dog]) for (let i = 0; i + 1 < rt.pts.length; i++) g = Math.min(g, segDist(x, z, rt.pts[i], rt.pts[i + 1]) - .3);   // 貓、狗的散步路線（mayor_pets.js）
    if (lv >= 2) {
      g = Math.min(g, outCircle(0, 2.0, r0 + .14)(x, z));                      // 噴水池
      const wx = -(W / 2 + .55);
      g = Math.min(g, Math.max(Math.abs(x - wx) - .76, Math.abs(z - .3) - .42) );   // 拱廊地磚
    }
    if (lv >= 5) {
      g = Math.min(g, outCircle(-2.1, 1.6, .7)(x, z));                           // 涼亭
      for (const s of [-1, 1]) g = Math.min(g, Math.max(Math.abs(x - s * 1.55) - .32, Math.abs(z - 1.9) - .32));   // 花圃
    }
    return g;
  };
  const hexLimit = (x, z) => Math.min(3.78 - Math.abs(z) / Math.sqrt(3) - Math.abs(x), 3.45 - Math.abs(z)) - .12;
  snowField({
    x0: -3.7, x1: 3.7, z0: -3.5, z1: 3.5, step: .11, seed: 11, name: '市長的家地面積雪',
    surf: () => 0,
    sd: (x, z) => Math.min(hexLimit(x, z), cut(x, z)),
    T: (x, z) => .035 + .04 * fbm(x * .6, z * .6, 20),
  });

  /* --- 雪橇（門口前院的空地）：旁邊堆一點雪 --- */
  /* 雪橇隊：雪橇車頭朝左（-x 方向）、稍微朝向房子，麋鹿在前面拉；放在前院左下方的空地，不擋步道 */
  /* 每一級的擺放不同。方向：從正門看出去要看到麋鹿的臉，所以雪橇靠房子、麋鹿在前面（朝街道方向）。
     Lv1 靠房子（門口左邊）、Lv2～4 在拱廊前面、Lv5 院子很滿，斜著放在前面左下的空地 */
  /* 12-10 家長畫線：Lv1–4 雪橇隊斜放——雪橇在後、靠房子左邊，麋鹿往前、斜斜朝步道和街道（約往右偏 30 度）。
     Lv2 有兩個方案給家長選：a＝步道左邊（同 Lv3）；b＝右邊燈飾樹附近（不在樹下），方向照家長在右邊畫的線（朝前、稍微往步道偏）。 */
  const [sx, sz, sr] = sleighPose(lv);   /* Lv5：左前方；它擋住「大門→涼亭」和繞噴水池的路線，所以聖誕期間 Lv5 不走涼亭那條路線（見 visits/mayor.js、life.js COURT.mayor） */ 
  const rig = new THREE.Group(); rig.name = '雪橇隊'; rig.position.set(sx, .035, sz); rig.rotation.y = sr; ROOT.add(rig);
  const sleigh = buildSleigh(); sleigh.scale.setScalar(1.05); rig.add(sleigh); fillSleighGifts(sleigh, lv);   // 禮物抄市民廣場的，越高級越多，Lv5 堆滿
  addReindeerTeam(rig);
  if (santaSeason()) addSantaBalloon();   // 老公公氣球只到 12/25
  addSleighSpots(rig);
  {
    const c = Math.cos(sr), s = Math.sin(sr);
    const ex = sx + c * .45, ez = sz - s * .45;   // 雪橇隊的中心（在雪橇和麋鹿中間）
    const loc = (x, z) => { const dx = x - ex, dz = z - ez; return [dx * c - dz * s, dx * s + dz * c]; };
    snowField({ x0: ex - 1.6, x1: ex + 1.6, z0: ez - 1.6, z1: ez + 1.6, step: .07, seed: 31, name: '雪橇旁的雪',
      surf: () => .0, sd: (x, z) => { const [u, v] = loc(x, z); return 1 - Math.hypot(u / 1.9, v / .42); },
      T: (x, z) => { const [u, v] = loc(x, z); return .05 * (1 - Math.min(1, Math.abs(v) / .38)); } });
  }

  /* --- 燈串 --- */
  const eaveY = topM - .005;
  // 主屋頂：前面一排、左右兩側各一排
  L.strand([[-hw, eaveY, eaveZ + .01], [hw, eaveY, eaveZ + .01]], .4);
  L.strand([[hw + .01, eaveY, eaveZ], [hw + .01, eaveY, cz - roofD / 2]], .42);
  L.strand([[-hw - .01, eaveY, eaveZ], [-hw - .01, eaveY, cz - roofD / 2]], .42);
  if (lv >= 3) L.strand([[-.52, top1 + .3, front + .33], [.52, top1 + .3, front + .33]], .3, .05);   // 二樓陽台欄杆
  if (lv >= 4) L.strand([[-.75, 1.09, front + .5], [.75, 1.09, front + .5]], .3, .05);               // 門廊屋簷
  if (lv >= 2) {
    const wx = -(W / 2 + .55), wz = -.75, topW = .26 + .8;
    if (lv >= 4) L.strand([[wx - .72, topW + .1, wz + .76], [wx + .72, topW + .1, wz + .76]], .4, .06);
    else L.strand([[wx - .8, topW, wz + .81], [wx + .8, topW, wz + .81]], .4, .06);
    L.strand([[wx - .75, 1.0, .75], [wx + .75, 1.0, .75]], .38, .05);                       // 拱廊的前緣
  }
  if (lv >= 5) { const wx = W / 2 + .55, wz = -.75, topW = .26 + .8; L.strand([[wx - .8, topW, wz + .81], [wx + .8, topW, wz + .81]], .4, .06); }
  if (lv >= 4) {
    const tx = W / 2 - .1, tz = -1.95, th = lv >= 5 ? 2.75 : 2.45;
    if (lv >= 5) L.strand([[tx - .46, .26 + th + .27, tz + .46], [tx + .46, .26 + th + .27, tz + .46]], .3, .05);
    else L.strand([[tx - .57, .26 + th, tz + .58], [tx + .57, .26 + th, tz + .58]], .3, .05);
  }
  // 門口：沿著門框掛一圈（門寬 .46、高 .78，從地面 .16 起）
  { const y0 = .16, pts = []; for (let i = 0; i <= 8; i++) { const a = Math.PI * i / 8; pts.push([Math.cos(a) * .3, y0 + .62 + Math.sin(a) * .26, front + .03]); }
    L.strand([[-.3, y0 + .02, front + .03], ...pts.reverse(), [.3, y0 + .02, front + .03]], .16, .0); }
  // 檸檬樹上也掛燈
  const trees = lv === 1 ? [[2.0, front + .9, 1.05]] : lv <= 3 ? [[W / 2 + .9, front + .9, 1.05]] : [[W / 2 + .8, front + .7, 1], [W / 2 + 1.15, front + 1.45, .85], ...(lv >= 5 ? [[W / 2 + .45, front + 1.95, .9]] : [])];
  for (const [x, z, s] of trees) L.treeBulbs(x, .88 * s, z, .47 * s, Math.round(s * 10));
  L.finish();
}
