/* 飛天雪橇的動作（12-12）：麋鹿腿／脖子／身體的蒙皮動畫＋缰繩＋聖誕老公公的手（揮手、甩缰繩）。
   sleigh_fly.js（遊戲）和獨立測試頁共用，所以放在這支。座標都是 flying-sleigh.glb 的原始座標。 */
import * as THREE from 'three';

export const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const NECK_Y = .55;

// ---------- 麋鹿：每個頂點依位置給權重（前腳／後腳／膝蓋／頭頸），像骨架蒙皮，接縫不會斷 ----------
export function rigDeer(mesh, c, xc, ph) {
  const pos = mesh.geometry.attributes.position, nor = mesh.geometry.attributes.normal, n = pos.count;
  const rest = pos.array.slice(), nrest = nor ? nor.array.slice() : null;
  const wF = new Float32Array(n), wR = new Float32Array(n), wk = new Float32Array(n), wH = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const y = rest[i * 3 + 1], z = rest[i * 3 + 2];
    // Blend the root into the chest/rump. Below the elbow the whole limb follows.
    const limb = 1 - sm(.126,.354,y)
    wF[i]=limb*sm(c-.047,c+.047,z)
    wR[i]=limb*(1-sm(c-.27,c-.145,z))
    wk[i]=1-sm(.009,.109,y)
    wH[i] = sm(c + .22, c + .46, z) * sm(.3, .45, y);      // 頭和脖子上半
  }
  return { mesh, pos, nor, rest, nrest, wF, wR, wk, wH, ph, c, xc };
}
// 一隻鹿現在的整體狀態（身體上下起伏、前後點頭）
export function deerState(ph) { return { bob: Math.sin(ph - .8) * .04, pitch: Math.sin(ph - 1.3) * .05 }; }
// 鹿身上某一點（原座標）目前的位置，缰繩接環用
export function deerPoint(c, ph, x, y, z, out) {
  const st = deerState(ph), cs = Math.cos(st.pitch), sn = Math.sin(st.pitch), dy = y - .3, dz = z - c;
  out.set(x, .3 + dy * cs - dz * sn + st.bob, c + dy * sn + dz * cs); return out;
}
const o2 = [0, 0];
const rotYZ = (y, z, ang, py, pz) => { const cs = Math.cos(ang), sn = Math.sin(ang), a = y - py, b = z - pz; o2[0] = py + a * cs - b * sn; o2[1] = pz + a * sn + b * cs; };

export function poseDeer(d, ph) {
  // A suspended stride. Flexion peaks on the recovery stroke.
  // Each joint is applied in its parent's rest space, from hoof back to shoulder.
  const lift=.5+.5*Math.cos(ph+.42)
  const reach=.5+.5*Math.cos(ph-1.20)
  const aF=-.34-.46*Math.cos(ph-.67)
  const kF=.09+.77*lift*lift
  const aR=.14+.39*Math.cos(ph-.28)
  const kR=.24+.42*(1-reach)
  const hock=-.27-.52*(1-reach)
  const fetlock=.05+.19*lift
  const st = deerState(ph);
  const head = .1 * Math.sin(ph + .4) + .03, yaw = .07 * Math.sin(ph * .5 + d.ph * 3);          // 點頭＋頭輕輕左右擺
  const { pos, nor, rest, nrest, wF, wR, wk, wH, c, xc } = d, a = pos.array, na = nor ? nor.array : null;
  const HZ = c + .28, cy = Math.cos(yaw), sy = Math.sin(yaw);
  for (let i = 0, n = pos.count; i < n; i++) {
    let x = rest[i * 3], y = rest[i * 3 + 1], z = rest[i * 3 + 2];
    const wf = wF[i], wr = wR[i], wh = wH[i];
    let ang = 0;
    if(wf>.0001 || wr>.0001){
      const front=wf>wr, w=front?wf:wr
      const distal=wk[i]*w
      const hoof=(1-sm(-.126,-.055,y))*w
      if(front){
        rotYZ(y,z,fetlock*hoof,-.106,c+.122);y=o2[0];z=o2[1]
        rotYZ(y,z,kF*distal,.064,c+.075);y=o2[0];z=o2[1]
        rotYZ(y,z,aF*w,.285,c+.11);y=o2[0];z=o2[1]
        ang=fetlock*hoof+kF*distal+aF*w
      }else{
        const thigh=kR*w*(1-sm(.117,.196,y))
        rotYZ(y,z,hock*distal,.061,c-.324);y=o2[0];z=o2[1]
        rotYZ(y,z,thigh,.158,c-.345);y=o2[0];z=o2[1]
        rotYZ(y,z,aR*w,.302,c-.36);y=o2[0];z=o2[1]
        ang=hock*distal+thigh+aR*w
      }
      // Small change in shoulder and haunch volume at the soft attachment only.
      x+=(x-xc)*w*(1-w)*.13*(front?lift:reach)
    }
    if (wh > .001) {                                              // 頭頸：繞脖子根點頭＋轉一點點
      rotYZ(y, z, head * wh, NECK_Y, HZ); y = o2[0]; z = o2[1];
      const dx = x - xc, dz = z - HZ, yw = yaw * wh, cs = Math.cos(yw), sn = Math.sin(yw);
      x = xc + dx * cs + dz * sn; z = HZ - dx * sn + dz * cs;
    }
    ang+=st.pitch;y += .005 * Math.sin(ph * 1 - (z - c) * 3) * (1 - Math.max(wf, wr));          // 背脊像波浪一樣起伏（肌肉的韻律）
    rotYZ(y, z, st.pitch, .3, c); y = o2[0] + st.bob; z = o2[1];                   // 整隻鹿前後俯仰＋上下
    a[i * 3] = x; a[i * 3 + 1] = y; a[i * 3 + 2] = z;
    if (na) { const ny = nrest[i * 3 + 1], nz = nrest[i * 3 + 2], cs = Math.cos(ang), sn = Math.sin(ang); na[i * 3 + 1] = ny * cs - nz * sn; na[i * 3 + 2] = ny * sn + nz * cs; }
  }
  pos.needsUpdate = true; if (nor) nor.needsUpdate = true;
}

// ---------- 缰繩：4 條，從每隻鹿背上的小金環接到聖誕老公公手上；前排鹿的繩子穿過後排鹿的環 ----------
const N1 = 14, TUBE_R = .011;
export class Reins {
  // deers: [{c, xc, row:'A'|'B', phOff}]
  constructor(parent, deers) {
    this.deers = deers; this.parent = parent;
    this.leather = new THREE.MeshStandardMaterial({ color: 0x7a2c1c, roughness: .75 });
    this.goldM = new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(.85, .55, .15, THREE.LinearSRGBColorSpace), roughness: .45 });
    this.ropes = []; this.rings = [];
    for (const d of deers) {
      const rg = new THREE.Mesh(new THREE.TorusGeometry(.04, .012, 8, 16), this.goldM); rg.rotation.y = Math.PI / 2; rg.userData.noBake = true; parent.add(rg); this.rings.push(rg);
      const pts = d.row === 'B' ? 2 * N1 - 1 : N1;
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pts * 4 * 3), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(pts * 4 * 3), 3));
      const idx = []; for (let i = 0; i < pts - 1; i++) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + (k + 1) % 4, c2 = (i + 1) * 4 + k, d2 = (i + 1) * 4 + (k + 1) % 4; idx.push(a, c2, b, b, c2, d2); }
      geo.setIndex(idx);
      const m = new THREE.Mesh(geo, this.leather); m.frustumCulled = false; m.userData.noBake = true; parent.add(m);
      this.ropes.push({ mesh: m, pts, d });
    }
    this._a = new THREE.Vector3(); this._r = new THREE.Vector3(); this._p = [];
    for (let i = 0; i < 2 * N1; i++) this._p.push(new THREE.Vector3());
  }
  // t：時間；ph：步伐相位；handL/handR：手的位置（雪橇座標）；kf：甩繩力度 0~1；bw：右手放開去揮手的程度 0~1；hook：右手揮手時繩子掛的位置
  update(t, ph, handL, handR, hook, kf, bw) {
    const ringA = {}, tmp = this._a;
    for (let i = 0; i < this.deers.length; i++) {      // 環跟著鹿動
      const d = this.deers[i]; deerPoint(d.c, ph + d.phOff * .8, d.xc, .47, d.c + .13, tmp); this.rings[i].position.copy(tmp); d.anchor = d.anchor || new THREE.Vector3(); d.anchor.copy(tmp);
    }
    for (const r of this.ropes) {
      const d = r.d, A = d.anchor, left = d.xc < 0;
      const H = left ? handL : this._r.copy(handR).lerp(hook, bw);
      let ringP = A;
      const P = this._p; let n = 0;
      if (d.row === 'B') {       // 前排：先拉過後排同側鹿的環（拱起來越過牠的背）
        const ra = this.deers.find(q => q.row === 'A' && (q.xc < 0) === left); ringP = ra.anchor;
        n = this._seg(P, n, A, ringP, .08, 0, t, kf, true); P[n - 1].y += .0;
      }
      const from = d.row === 'B' ? ringP : A;
      n = this._seg(P, n, from, H, .07 * (1 - .6 * kf), d.row === 'B' ? 1 : 0, t, kf, false, d.row === 'B');
      this._tube(r.mesh.geometry, P, n);
    }
  }
  _seg(P, n, A, B, sag, ph0, t, kf, arch, offs) {
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2 + (arch ? .1 : -sag), mz = (A.z + B.z) / 2;
    const start = n > 0 ? 1 : 0;
    for (let i = start; i < N1; i++) {
      const s = i / (N1 - 1), u = 1 - s;
      const w = arch ? 0 : Math.sin(s * Math.PI * 3 - t * 16 + ph0) * .05 * kf * Math.sin(Math.PI * s);   // 甩繩：波從手傳到鹿
      P[n].set(u * u * A.x + 2 * s * u * mx + s * s * B.x + (offs ? .012 : 0), u * u * A.y + 2 * s * u * my + s * s * B.y + w, u * u * A.z + 2 * s * u * mz + s * s * B.z); n++;
    }
    return n;
  }
  _tube(geo, P, n) {
    const pa = geo.attributes.position.array, na = geo.attributes.normal.array;
    for (let i = 0; i < n; i++) {
      const p0 = P[Math.max(0, i - 1)], p1 = P[Math.min(n - 1, i + 1)];
      let tx = p1.x - p0.x, ty = p1.y - p0.y, tz = p1.z - p0.z; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      let sx = ty * 0 - tz * 1, sy = tz * 0 - tx * 0, sz = tx * 1 - ty * 0;      // side = tan × up(0,1,0)
      sx = -tz; sy = 0; sz = tx; const sl = Math.hypot(sx, sz) || 1; sx /= sl; sz /= sl;
      const ux = ty * sz - tz * sy, uy = tz * sx - tx * sz, uz = tx * sy - ty * sx;   // up2 = tan × side
      for (let k = 0; k < 4; k++) {
        const ang = k * Math.PI / 2, cs = Math.cos(ang), sn = Math.sin(ang), nx = sx * cs + ux * sn, ny = sy * cs + uy * sn, nz = sz * cs + uz * sn, o = (i * 4 + k) * 3;
        pa[o] = P[i].x + nx * TUBE_R; pa[o + 1] = P[i].y + ny * TUBE_R; pa[o + 2] = P[i].z + nz * TUBE_R; na[o] = nx; na[o + 1] = ny; na[o + 2] = nz;
      }
    }
    // 沒用到的點（前排比後排長）收在最後一點
    geo.attributes.position.needsUpdate = true; geo.attributes.normal.needsUpdate = true;
  }
}

// ---------- 聖誕老公公的手：平常握著缰繩、每幾秒甩一下；偶爾右手放開揮手 ----------
export function santaFlick(t) { const p = t % 5; return p < 1 ? Math.pow(Math.sin(p * Math.PI), 2) : 0; }    // 每 5 秒甩一下
export function santaWave(t) { const p = t % 16; return p > 10 && p < 15 ? sm(10, 10.6, p) * (1 - sm(14.4, 15, p)) : 0; }    // 每 16 秒揮手約 4 秒
export function poseSantaArms(sa, t) {
  const kf = santaFlick(t), bw = santaWave(t), lift = -(1.28 + .42 * kf);
  sa.armL.rotation.set(lift + Math.sin(t * 2.1) * .03, 0, -.16);
  const xr = lift + Math.sin(t * 2.1 + .5) * .03, zr = .16;
  sa.armR.rotation.set(xr + (Math.sin(t * 3.5) * .12 - xr) * bw, 0, zr + (2.45 + Math.sin(t * 7) * .28 - zr) * bw);
  return { kf, bw };
}

// ---------- 鈴鐺：每隻鹿胸前兩邊各掛一顆金鈴鐺，晚上會發光（跟著鹿動、輕輕晃） ----------
export class Bells {
  constructor(parent, deers) {
    this.deers = deers; this.items = [];
    this.bellM = new THREE.MeshStandardMaterial({ color: new THREE.Color().setRGB(.9, .62, .15, THREE.LinearSRGBColorSpace), roughness: .35, metalness: .3, emissive: 0xffa820, emissiveIntensity: 0 });
    this.haloM = new THREE.MeshBasicMaterial({ color: 0xffc860, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false });
    const slitM = new THREE.MeshBasicMaterial({ color: 0x3a2008 });
    const bg = new THREE.SphereGeometry(.034, 14, 10), hg = new THREE.SphereGeometry(.085, 12, 8), sg = new THREE.TorusGeometry(.022, .005, 6, 14);
    for (const d of deers) for (const s of [-1, 1]) {
      const g = new THREE.Group(); const b = new THREE.Mesh(bg, this.bellM), h = new THREE.Mesh(hg, this.haloM), sl = new THREE.Mesh(sg, slitM);
      sl.position.y = -.012; sl.rotation.x = Math.PI / 2; h.renderOrder = 5;
      for (const o of [b, h, sl]) o.userData.noBake = true; g.add(b, sl, h); parent.add(g); this.items.push({ g, d, s, ph: Math.random() * 6 });
    }
    this._v = new THREE.Vector3();
  }
  update(t, ph, night) {
    this.bellM.emissiveIntensity = night * 1.9; this.haloM.opacity = night * .42;
    for (const it of this.items) {
      const d = it.d; deerPoint(d.c, ph + d.phOff * .8, d.xc + it.s * .125, .17, d.c + .27, this._v); it.g.position.copy(this._v);
      it.g.rotation.z = Math.sin(t * 9 + it.ph) * .35; it.g.rotation.x = Math.sin(t * 7 + it.ph * 2) * .25;   // 叮噹晃
    }
  }
}

// ---------- 夜晚：雪橇燈籠發光、聖誕老公公身上有月光（偏藍的光＋上方灑下的光柱） ----------
export class Moonlight {
  constructor(parent, santaMats) {
    this.mats = santaMats;
    const geo = new THREE.CylinderGeometry(.5, .3, 2.2, 24, 1, true); const pa = geo.attributes.position, col = new Float32Array(pa.count * 3);
    for (let i = 0; i < pa.count; i++) { const f = (pa.getY(i) + 1.1) / 2.2; col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = Math.pow(f, 1.6); }   // 越上面越淡
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.beamM = new THREE.MeshBasicMaterial({ color: 0xb4c8ff, vertexColors: true, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    this.beam = new THREE.Mesh(geo, this.beamM); this.beam.position.set(0, 1.7, -.34); this.beam.userData.noBake = true; this.beam.renderOrder = 4; parent.add(this.beam);
    this.lamps = [];
  }
  addLamp(mat) { this.lamps.push(mat); }
  update(night) {
    this.beamM.opacity = night * .14; this.beam.visible = night > .02;
    for (const m of this.mats) { m.emissive.setRGB(.34, .42, .72); m.emissiveIntensity = night * .025; }
    for (const m of this.lamps) { m.emissive.set(0xff8a20); m.emissiveIntensity = night * 2.2; }
  }
}
