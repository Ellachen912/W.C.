/* 金元寶（家長 12-11 說專心做元寶）。用參數曲面做，不是拼積木：
   - 身體：兩端高高翹起（像船），中段低；上面是圓弧頂、側邊鼓、底面窄而平，每個斷面都是上寬下窄的半橢圓
   - 中間凸起的圓丘，丘上有一圈一圈的波紋（真的元寶上那種鎚紋）
   - 沿著側邊有一條細的亮金邊，表面有鎚打的細微凹凸（bumpMap）
   makeIngot(s)：s=1 時長約 .6；其他地方（吊飾、廣場元寶堆）直接用比例縮放。 */
import * as THREE from 'three';

const LEN = 1, HW = .31;
const halfW = u => HW * Math.pow(Math.max(1 - Math.pow(Math.abs(u), 3), 0), 1 / 3);
const topY = u => .17 + .27 * Math.pow(Math.abs(u), 2.0);       // 兩端翹起
const botY = u => -.36;                        // 底面是平的（家長畫圖：下面是實心底座，兩側往下收窄）
function bodyGeometry() {
  const NU = 72, NP = 56, pos = [], uv = [], idx = [];
  for (let i = 0; i <= NU; i++) {
    const t = i / NU, u = Math.sign(t - .5) * Math.pow(Math.abs(t - .5) * 2, .8);   // 兩端取樣較密
    const hw = halfW(u), f = hw / HW, tp0 = topY(u), bt0 = botY(u), mid = bt0 + (tp0 - bt0) * .68, tp = mid + (tp0 - mid) * f, bt = mid - (mid - bt0) * f;   // 斷面越靠兩端越小，兩端收成圓頭
    for (let k = 0; k <= NP; k++) {
      const p = k / NP * Math.PI * 2, c = Math.cos(p), s = Math.sin(p);
      let x, y, ux = u;
      if (s >= 0) { x = hw * c; y = mid + (tp - mid) * Math.pow(s, .62); }                   // 上半：圓弧頂
      else { const q = Math.pow(-s, .30), inset = 1 - .40 * q;   // 往下越收越窄（長度與寬度都縮），底面平
        x = hw * c * inset; y = mid - (mid - bt) * q; ux = u * inset; }
      pos.push(ux * LEN / 2, y, x); uv.push(t * 3, k / NP);
    }
  }
  for (let i = 0; i < NU; i++) for (let k = 0; k < NP; k++) { const a = i * (NP + 1) + k, b = a + NP + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
/* 圓丘：橢圓平面、中間高；表面一圈圈的波紋 */
function moundGeometry() {
  const NR = 22, NT = 72, pos = [], idx = [], RX = .30, RZ = .235, H = .21;
  for (let r = 0; r <= NR; r++) for (let t = 0; t <= NT; t++) {
    const rho = r / NR, a = t / NT * Math.PI * 2, x = Math.cos(a) * RX * rho, z = Math.sin(a) * RZ * rho;
    let y = H * Math.pow(Math.max(1 - rho * rho, 0), .75);
    y += .0032 * Math.sin(rho * 13 * Math.PI) * Math.min(rho * 3, 1) * (1 - rho * .5);   // 波紋
    pos.push(x, y, z);
  }
  for (let r = 0; r < NR; r++) for (let t = 0; t < NT; t++) { const a = r * (NT + 1) + t, b = a + NT + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
let hammer = null;
function hammerTex() {
  if (hammer) return hammer;
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#808080'; g.fillRect(0, 0, 256, 256);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 380; i++) { const x = rnd() * 256, y = rnd() * 256, r = 5 + rnd() * 9, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, rnd() < .5 ? 'rgba(255,255,255,.28)' : 'rgba(0,0,0,.28)'); gr.addColorStop(1, 'rgba(128,128,128,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  hammer = new THREE.CanvasTexture(c); hammer.wrapS = hammer.wrapT = THREE.RepeatWrapping; return hammer;
}
const goldMat = () => new THREE.MeshStandardMaterial({ color: '#f2c63e', roughness: .32, metalness: .5, emissive: '#6e4a08', emissiveIntensity: .32, bumpMap: hammerTex(), bumpScale: 1.1 });
const rimMat = new THREE.MeshStandardMaterial({ color: '#ffe27a', roughness: .28, metalness: .5, emissive: '#7a5410', emissiveIntensity: .35 });
export function makeIngot(s = 1) {
  const g = new THREE.Group(), L = .6 * s, m = goldMat(), k = L / LEN;
  const body = new THREE.Mesh(bodyGeometry(), m); body.castShadow = true; g.add(body);
  const mound = new THREE.Mesh(moundGeometry(), m); mound.position.y = topY(0) - .02; mound.castShadow = true; g.add(mound);
  // 側邊一圈亮邊（沿著身體最寬的那條線，跟著兩端翹起）
  for (const sd of [-1, 1]) {
    const pts = []; for (let i = 0; i <= 60; i++) { const u = (i / 60) * 2 - 1, b = botY(u), mid = b + (topY(u) - b) * .68; pts.push(new THREE.Vector3(u * LEN / 2 * .995, mid + .006, sd * halfW(u) * 1.0)); }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 90, .0085, 6, false), rimMat); g.add(tube);
  }
  g.scale.setScalar(k); g.position.y = .36 * k;   // 底面放在 y=0
  const out = new THREE.Group(); out.add(g); return out;
}
