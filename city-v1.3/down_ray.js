/* 12-24 晚 優化：量「腳下的地有多高」。
   原本每量一點，就把整棟建築的十幾萬個三角形全部檢查一遍，市長和 Avery 每次出發去新地點，畫面會頓一下。
   改成：每個大零件第一次用到時，把三角形依位置分進格子；之後只查腳下那一格。結果和原本完全一樣。
   只用在「直直往下」的光線；其他方向、會變形的零件照舊用引擎的方法。 */
import * as THREE from 'three';
const BIG = 600, grids = new WeakMap(), inv = new THREE.Matrix4(), o = new THREE.Vector3(), d = new THREE.Vector3(), lr = new THREE.Ray(), hit = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
function grid(g) {
  const p = g.attributes.position, ix = g.index, n = (ix ? ix.count : p.count) / 3 | 0; let G = grids.get(g);
  if (G && G.p === p && G.v === p.version && G.n === n) return G;
  const box = new Float32Array(n * 4); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (let t = 0; t < n; t++) { let a = 1e9, b = -1e9, c = 1e9, e = -1e9; for (let k = 0; k < 3; k++) { const i = ix ? ix.getX(t * 3 + k) : t * 3 + k, x = p.getX(i), z = p.getZ(i); if (x < a) a = x; if (x > b) b = x; if (z < c) c = z; if (z > e) e = z; }
    box[t * 4] = a; box[t * 4 + 1] = b; box[t * 4 + 2] = c; box[t * 4 + 3] = e; if (a < x0) x0 = a; if (b > x1) x1 = b; if (c < z0) z0 = c; if (e > z1) z1 = e; }
  const N = Math.min(64, Math.max(4, Math.ceil(Math.sqrt(n / 4)))), sx = N / Math.max(1e-6, x1 - x0), sz = N / Math.max(1e-6, z1 - z0), ce = v => v < 0 ? 0 : v >= N ? N - 1 : v | 0, cells = Array.from({ length: N * N }, () => []), E = 1e-4;
  for (let t = 0; t < n; t++) { const i0 = ce((box[t * 4] - E - x0) * sx), i1 = ce((box[t * 4 + 1] + E - x0) * sx), j0 = ce((box[t * 4 + 2] - E - z0) * sz), j1 = ce((box[t * 4 + 3] + E - z0) * sz); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) cells[j * N + i].push(t); }
  G = { p, v: p.version, n, N, sx, sz, x0, x1, z0, z1, ce, cells }; grids.set(g, G); return G;
}
/* 回傳最近的一個碰撞點（沒有就是 undefined），和 ray.intersectObjects(list,false)[0] 一樣 */
export function firstDown(ray, list) {
  let best; const take = h => { if (h && (!best || h.distance < best.distance)) best = h; };
  for (const m of list) {
    const g = m.geometry, p = g?.attributes.position, mt = m.material, n = p ? (g.index ? g.index.count : p.count) / 3 : 0;
    if (n < BIG || m.isInstancedMesh || m.isSkinnedMesh || m.isBatchedMesh || Array.isArray(mt) || !mt || m.raycast !== THREE.Mesh.prototype.raycast || g.morphAttributes.position || g.drawRange.start || g.drawRange.count !== Infinity || p.isInterleavedBufferAttribute) { take(ray.intersectObject(m, false)[0]); continue; }
    if (!m.layers.test(ray.layers)) continue;
    inv.copy(m.matrixWorld).invert(); lr.copy(ray.ray).applyMatrix4(inv); if (Math.abs(lr.direction.x) > 1e-5 || Math.abs(lr.direction.z) > 1e-5) { take(ray.intersectObject(m, false)[0]); continue; }
    const G = grid(g), x = lr.origin.x, z = lr.origin.z; if (x < G.x0 - 1e-3 || x > G.x1 + 1e-3 || z < G.z0 - 1e-3 || z > G.z1 + 1e-3) continue;
    for (const t of G.cells[G.ce((z - G.z0) * G.sz) * G.N + G.ce((x - G.x0) * G.sx)]) {
      const i = g.index; A.fromBufferAttribute(p, i ? i.getX(t * 3) : t * 3); B.fromBufferAttribute(p, i ? i.getX(t * 3 + 1) : t * 3 + 1); C.fromBufferAttribute(p, i ? i.getX(t * 3 + 2) : t * 3 + 2);
      const h = mt.side === THREE.BackSide ? lr.intersectTriangle(C, B, A, true, hit) : lr.intersectTriangle(A, B, C, mt.side === THREE.FrontSide, hit); if (!h) continue;
      hit.applyMatrix4(m.matrixWorld); const dist = ray.ray.origin.distanceTo(hit); if (dist < ray.near || dist > ray.far) continue;
      if (!best || dist < best.distance) best = { distance: dist, point: hit.clone(), object: m };
    }
  }
  return best;
}
