/* 農曆年廣場布置（家長 12-11）：燈籠串、鞭炮、元寶堆。全部用 three.js 零件組出來，沒有外部模型。
   座標：雕塑在原點，前方（羊）是 +z，鞭炮與元寶在後方 -z；地磚面高 y≈.064；六角半徑 R=3.9。 */
import * as THREE from 'three';

const Y0 = .064;
const gold = new THREE.MeshStandardMaterial({ color: '#f0c43c', roughness: .4, metalness: .35, emissive: '#7a5410', emissiveIntensity: .35 });
const goldDark = new THREE.MeshStandardMaterial({ color: '#a8761c', roughness: .5, metalness: .5 });
const red = new THREE.MeshStandardMaterial({ color: '#c8281e', roughness: .6 });
const m = (g, mat, p = [0, 0, 0], r = [0, 0, 0]) => { const o = new THREE.Mesh(g, mat); o.position.set(...p); o.rotation.set(...r); o.castShadow = true; return o; };
const tube = (pts, r, mat, seg = 40, closed = false) => m(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(...p)), closed), seg, r, 6, closed), mat);

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

/* 元寶：側面是船形（兩端上翹）擠出，上面一個圓丘 */
function makeIngot(s = 1) {
  const g = new THREE.Group(), sh = new THREE.Shape();
  sh.moveTo(-.30, .10); sh.bezierCurveTo(-.34, .17, -.30, .20, -.25, .17); sh.lineTo(-.20, .08);
  sh.bezierCurveTo(-.10, .02, .10, .02, .20, .08); sh.lineTo(.25, .17); sh.bezierCurveTo(.30, .20, .34, .17, .30, .10);
  sh.lineTo(.22, -.04); sh.lineTo(-.22, -.04); sh.closePath();
  const body = new THREE.ExtrudeGeometry(sh, { depth: .22, bevelEnabled: true, bevelSize: .02, bevelThickness: .025, bevelSegments: 3 });
  body.translate(0, 0, -.11); g.add(m(body, gold));
  const dome = m(new THREE.SphereGeometry(.17, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), gold, [0, .06, 0]); dome.scale.set(1.15, .55, .62); g.add(dome);
  g.add(m(new THREE.TorusGeometry(.12, .006, 6, 24), goldDark, [0, .10, 0], [Math.PI / 2, 0, 0]));
  g.scale.setScalar(s); return g;
}
function makeCoin() { const g = new THREE.Group(); g.add(m(new THREE.CylinderGeometry(.085, .085, .014, 24), gold)); g.add(m(new THREE.BoxGeometry(.04, .02, .04), goldDark, [0, 0, 0])); return g; }

/* 鞭炮：紅色圓筒＋金邊＋直排金字＋頂端紙捻與引線 */
function makeCracker(text, h = .95, r = .16) {
  const g = new THREE.Group();
  const tex = canvasTex(256, 256, (c, w, hh) => {
    c.fillStyle = '#c8281e'; c.fillRect(0, 0, w, hh);
    c.fillStyle = '#d8392c'; for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 6, hh);
    c.fillStyle = '#e0b030'; c.fillRect(0, 0, w, 22); c.fillRect(0, hh - 22, w, 22);
    c.fillStyle = '#a8761c'; c.fillRect(0, 22, w, 3); c.fillRect(0, hh - 25, w, 3);
    c.fillStyle = '#f2cf5a'; c.font = 'bold 44px serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    for (const cx of [64, 192]) for (let i = 0; i < text.length; i++) c.fillText(text[i], cx, 52 + i * 46);
  });
  tex.wrapS = THREE.RepeatWrapping;
  g.add(m(new THREE.CylinderGeometry(r, r, h, 32), new THREE.MeshStandardMaterial({ map: tex, roughness: .6 }), [0, h / 2, 0]));
  for (const y of [.01, h - .01]) g.add(m(new THREE.CylinderGeometry(r * 1.04, r * 1.04, .02, 32), gold, [0, y, 0]));
  g.add(m(new THREE.CylinderGeometry(r * .15, r * .6, .12, 12), red, [0, h + .06, 0]));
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
  g.scale.setScalar(s); return g;
}

export function addCnyDeco(group) {
  const root = new THREE.Group(); group.add(root);

  // ── 雕塑後方：鞭炮三支靠在一起＋元寶堆＋金幣＋紅包 ──
  const back = new THREE.Group(); back.position.set(0, Y0, -1.95); root.add(back);
  for (const [t, x, z, h, ry, lean] of [['大吉大利', 0, 0, 1.0, 0, 0], ['恭喜發財', -.31, .06, .86, .5, .10], ['新年快樂', .31, .06, .86, -.5, -.10]]) {
    const c = makeCracker(t, h); c.position.set(x, 0, z); c.rotation.set(0, ry, lean); back.add(c);
  }
  // 引線纏在一起
  back.add(tube([[-.28, .98, .05], [-.1, 1.12, .02], [.1, 1.16, .02], [.28, .98, .05]], .006, goldDark, 30));
  // 元寶金字塔（前面三個、後面兩個、上面一個）
  const pile = [[-.42, .0, .42], [0, .0, .5], [.42, .0, .42], [-.2, .15, .46], [.2, .15, .46], [0, .3, .46]];
  for (const [x, y, z] of pile) { const i = makeIngot(1.05); i.position.set(x, y, z); i.rotation.y = (x * 1.2); back.add(i); }
  for (const [x, z, ry] of [[-.85, .15, .5], [.85, .15, -.5], [-.7, .5, .9], [.72, .52, -.8]]) { const i = makeIngot(.9); i.position.set(x, 0, z); i.rotation.y = ry; back.add(i); }
  // 金幣散在地上、疊成小堆
  for (let k = 0; k < 14; k++) { const c = makeCoin(); const a = k * 2.4, r = .5 + (k % 5) * .12; c.position.set(Math.cos(a) * r * 1.5, .007 + (k % 3 === 0 ? .016 : 0), .5 + Math.sin(a) * r * .7); c.rotation.y = a; back.add(c); }
  for (let k = 0; k < 6; k++) back.add(m(new THREE.CylinderGeometry(.085, .085, .014, 24), gold, [-1.15, .007 + k * .015, .55]));
  // 紅包（紅色小板子＋金色 福 圈）
  for (const [x, z, ry] of [[-1.2, 1.0, .3], [1.15, 1.05, -.2], [.55, 1.2, .1]]) {
    const e = new THREE.Group(); e.add(m(new THREE.BoxGeometry(.22, .012, .32), red)); e.add(m(new THREE.CylinderGeometry(.045, .045, .014, 20), gold, [0, .007, -.02]));
    e.position.set(x, .006, z); e.rotation.y = ry; back.add(e);
  }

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
