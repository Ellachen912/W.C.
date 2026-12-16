/* 復古文藝路燈（12-10 家長：舊的路燈晚上不太會亮 → 重做一盞「真的會亮」的；光要淡淡的、溫暖的，不要白光）
   造型：深墨綠鑄鐵燈柱（車削的底座、線腳、上下兩道金色環）、頂上一盞四面玻璃的燈籠（上寬下窄、金色窗框、
   四角斜屋頂＋小尖頂），燈籠裡一顆暖黃燈芯。
   光：不用真的點光源（全城很多盞會讓 iPad 變慢），改用三層「假光」：
     1. 燈籠玻璃自己發暖黃光（emissive）
     2. 燈籠外一圈柔柔的光暈（貼圖做的漸層，永遠面向鏡頭，加色混合、很淡）
     3. 地上一圈暖色光池（漸層圓，加色混合、很淡）
   用法：const L = makeStreetLamp(THREE); scene.add(L.group); 每格 L.setNight(0～1)。高約 1.25（遊戲單位）。
   這些都是曲面：燈柱、底座用 LatheGeometry 車出來，不用球疊（《建築風格與做法》二之六）。 */
import * as THREE from 'three';

const IRON = '#2f3d38', IRON_HI = '#3f504a', GOLD = '#c9a55a';
const WARM_GLASS = new THREE.Color('#ffd9a8'), WARM_GLOW = '#ffe0b8';   // 12-10 家長：不要太黃、自然一點，像球場外牆小窗那種淡淡的暖米色光（也不要白光）
const GLASS_DAY = new THREE.Color('#eef5f8'), GLASS_NIGHT = new THREE.Color('#fff2de');   // 白天：乾淨的透明玻璃（家長：原本白天看起來髒髒的）

let GLOW_TEX = null, POOL_TEX = null;
function radial(stops, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d');
  const gr = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  for (const [o, col] of stops) gr.addColorStop(o, col);
  g.fillStyle = gr; g.fillRect(0, 0, size, size); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const glowTex = () => GLOW_TEX || (GLOW_TEX = radial([[0, 'rgba(255,236,205,1)'], [.25, 'rgba(255,222,180,.55)'], [.6, 'rgba(255,210,160,.16)'], [1, 'rgba(255,205,150,0)']]));
const poolTex = () => POOL_TEX || (POOL_TEX = radial([[0, 'rgba(255,230,195,1)'], [.45, 'rgba(255,215,170,.45)'], [1, 'rgba(255,205,150,0)']]));

const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .55, metalness: .35, ...o });
function lathe(pts, mat, seg = 28) { return new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), mat); }

export function makeStreetLamp(opt = {}) {
  const S = opt.scale || 1, g = new THREE.Group(); g.name = 'retroStreetLamp';
  const iron = M(IRON), ironHi = M(IRON_HI), gold = M(GOLD, { metalness: .6, roughness: .35 });

  // 底座：方方的台階＋車削的鐘形底（上窄下寬，兩道線腳）
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(.2, .04, .2), ironHi); plinth.position.y = .02; g.add(plinth);
  g.add(lathe([[0, .04], [.085, .04], [.088, .055], [.075, .065], [.072, .09], [.058, .13], [.045, .17], [.05, .18], [.05, .195], [.034, .205], [0, .205]], iron));
  // 燈柱：微微收細的圓柱，上下兩道金環、中間一個小鼓起的柱節
  const poleRise = .24;
  g.add(lathe([[0, .2], [.03, .2], [.026, .5], [.034, .52], [.034, .545], [.025, .565], [.021, .93], [0, .93]].map(([r,y])=>[r,y+Math.max(0,y-.2)*poleRise/.73]), iron, 20));
  for (const y of [.215, .92]) { const r = new THREE.Mesh(new THREE.TorusGeometry(y < .5 ? .036 : .026, .007, 8, 24), gold); r.rotation.x = Math.PI / 2; r.position.y = y + (y>.5 ? poleRise : 0); g.add(r); }
  const headStart=g.children.length;
  // 燈籠托：往上張開的小杯子＋四根捲起來的小支架
  g.add(lathe([[0, .93], [.024, .93], [.05, .975], [.068, .985], [.068, .995], [0, .995]], iron));
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4;
    const pts = []; for (let t = 0; t <= 1.001; t += .125) pts.push(new THREE.Vector3(Math.cos(a) * (.02 + .05 * t), .9 + .085 * t + .02 * Math.sin(t * Math.PI), Math.sin(a) * (.02 + .05 * t)));
    const br = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, .0055, 6), iron); g.add(br); }

  // 燈籠：四面玻璃（下窄上寬），金色窗框
  const y0 = .995, h = .19, rB = .058, rT = .082;
  const glassMat = new THREE.MeshStandardMaterial({ color: GLASS_DAY.clone(), emissive: WARM_GLASS.clone(), emissiveIntensity: 0, roughness: .08, metalness: 0, transparent: true, opacity: .35, side: THREE.DoubleSide, depthWrite: false });
  glassMat.userData.night = true; glassMat.userData.keep = true;
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(rT * .97, rB * .97, h, 4, 1, true), glassMat); glass.rotation.y = Math.PI / 4; glass.position.y = y0 + h / 2; g.add(glass);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(.018, .022, .06, 12), new THREE.MeshStandardMaterial({ color: '#fbf7ef', emissive: new THREE.Color('#ffd9a8'), emissiveIntensity: 0, roughness: .4 }));
  core.position.y = y0 + .06; g.add(core);
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2;   // 四根角柱
    const p0 = new THREE.Vector3(Math.cos(a) * rB, y0, Math.sin(a) * rB), p1 = new THREE.Vector3(Math.cos(a) * rT, y0 + h, Math.sin(a) * rT);
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, p0.distanceTo(p1), 6), gold); bar.position.copy(p0).add(p1).multiplyScalar(.5);
    bar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize()); g.add(bar); }
  for (const [y, r] of [[y0, rB], [y0 + h, rT]]) { const ring = new THREE.Mesh(new THREE.CylinderGeometry(r + .006, r + .006, .012, 4, 1), gold); ring.rotation.y = Math.PI / 4; ring.position.y = y; g.add(ring); }
  // 屋頂：四角、邊緣往外翹一點的斜屋頂＋小尖頂
  const roof = lathe([[0, y0 + h], [.1, y0 + h], [.104, y0 + h + .012], [.07, y0 + h + .045], [.03, y0 + h + .085], [.016, y0 + h + .1], [0, y0 + h + .1]], iron, 4); roof.rotation.y = Math.PI / 4; g.add(roof);
  const fin = lathe([[0, y0 + h + .1], [.014, y0 + h + .1], [.02, y0 + h + .118], [.01, y0 + h + .14], [.003, y0 + h + .16], [0, y0 + h + .165]], gold, 12); g.add(fin);

  // 假光：光暈（面向鏡頭的漸層）＋地上的光池
  const glowMat = new THREE.SpriteMaterial({ map: glowTex(), color: WARM_GLOW, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const glow = new THREE.Sprite(glowMat); glow.scale.setScalar(.62); glow.position.y = y0 + h * .5; g.add(glow);
  for(const node of g.children.slice(headStart))node.position.y+=poleRise;
  const poolMat = new THREE.MeshBasicMaterial({ map: poolTex(), color: WARM_GLOW, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending });
  const pool = new THREE.Mesh(new THREE.CircleGeometry(.85, 40), poolMat); pool.rotation.x = -Math.PI / 2; pool.position.y = .012; pool.renderOrder = 2; g.add(pool);
  for (const o of [glow, pool]) { o.userData.noBake = true; o.userData.noRay = true; }

  g.traverse(o => { if (o.isMesh && o !== pool) o.castShadow = true; });
  g.scale.setScalar(S);
  const strength = { glow: .88, pool: .51, glass: 1.1 };   // 12-10 家長：亮度調到 160%（光暈 .55→.88、光池 .32→.51）
  function setNight(k, mul = 1) {
    k = Math.max(0, Math.min(1, k));
    glassMat.emissiveIntensity = strength.glass * k; glassMat.opacity = .35 + .5 * k; glassMat.color.copy(GLASS_DAY).lerp(GLASS_NIGHT, k);
    core.material.emissiveIntensity = 1.4 * k;
    glowMat.opacity = strength.glow * k * mul; poolMat.opacity = strength.pool * k * mul;
    glow.visible = pool.visible = k > .01;
  }
  setNight(0);
  return { group: g, setNight, strength };
}
