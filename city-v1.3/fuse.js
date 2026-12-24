/* 12-24 晚 優化：把一個小群組裡「不會自己動」的零件，照材質合成一塊，少畫很多次；樣子完全一樣。
   pivots＝會動的關節（例如手臂），各自合在自己身上；keep＝要留著的零件（別的程式會去找它的位置）。
   tint＝沒有貼圖、同樣粗糙度的素色材質也合在一起（顏色寫進每個點）。 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
export function fuse(root, { pivots = [], keep = [], tint = false, prune = false } = {}) {
  root.updateMatrixWorld(true);
  const P = new Set([root, ...pivots]), K = new Set(keep), groups = new Map(), shared = new Map(), inv = new THREE.Matrix4(), M = new THREE.Matrix4();
  root.traverse(m => {
    if (!m.isMesh || m.isInstancedMesh || m.isSkinnedMesh || K.has(m) || m.children.length || P.has(m) || Array.isArray(m.material)) return;
    let p = m, hidden = !m.visible; while (p && !P.has(p)) { p = p.parent; if (p && !p.visible && !P.has(p)) hidden = true; }
    if (!p || hidden || !m.geometry.attributes.normal || Object.keys(m.geometry.morphAttributes).length) return;
    M.multiplyMatrices(inv.copy(p.matrixWorld).invert(), m.matrixWorld); if (M.determinant() <= 0) return;
    const mt = m.material, plain = tint && mt.type === 'MeshStandardMaterial' && !mt.map && !mt.transparent && !mt.vertexColors && !mt.emissive.getHex();
    let use = mt; if (plain) { const k = [mt.roughness, mt.metalness, mt.side, mt.flatShading].join(); if (!shared.has(k)) { const c = mt.clone(); c.color.set(0xffffff); c.vertexColors = true; shared.set(k, c); } use = shared.get(k); }
    const k = [p.uuid, use.uuid, m.castShadow, m.receiveShadow, m.renderOrder].join(); if (!groups.has(k)) groups.set(k, { p, use, plain, list: [] }); groups.get(k).list.push([m, M.clone()]);
  });
  for (const { p, use, plain, list } of groups.values()) {
    if (list.length < 2) continue;
    const gs = list.map(([m, X]) => { const s = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(), want = ['position', 'normal', ...(use.map ? ['uv'] : []), ...(use.vertexColors && !plain ? ['color'] : [])];
      for (const a of Object.keys(s.attributes)) if (!want.includes(a)) s.deleteAttribute(a); s.applyMatrix4(X);
      if (plain) { const n = s.attributes.position.count, c = new Float32Array(n * 3), q = m.material.color; for (let i = 0; i < n; i++) { c[i * 3] = q.r; c[i * 3 + 1] = q.g; c[i * 3 + 2] = q.b; } s.setAttribute('color', new THREE.BufferAttribute(c, 3)); }
      return s; });
    const g = mergeGeometries(gs, false); gs.forEach(s => s.dispose()); if (!g) continue;
    const f = list[0][0], one = new THREE.Mesh(g, use); one.castShadow = f.castShadow; one.receiveShadow = f.receiveShadow; one.renderOrder = f.renderOrder; one.name = f.name; Object.assign(one.userData, f.userData);
    for (const [m] of list) m.removeFromParent(); p.add(one);
  }
  if (prune) { const empty = []; root.traverse(o => { if (!o.isMesh && !P.has(o) && !K.has(o) && !o.children.length) empty.push(o); }); for (let o of empty) while (o && !P.has(o) && !o.isMesh && !o.children.length) { const p = o.parent; o.removeFromParent(); o = p; } }
  return root;
}
