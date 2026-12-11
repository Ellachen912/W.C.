/* 市長的家聖誕：屋頂上方「偶爾」飄一陣小雪（家長 12-11 改：不在雪橇，改在屋頂）。
   - 不是從天上下：雪從屋頂上方約 1.1 才出現，頂端慢慢淡入，落到屋頂前淡出；範圍只罩屋頂。
   - 偶爾：每 45 秒下一陣（12 秒，前後 3 秒淡入淡出），其他時間完全不畫。網址 ?sleighsnow=1 一直下（測試用）。
   - 一個 THREE.Points（一次繪製），雪花位置在 shader 裡算，不吃 CPU。只在聖誕期間由 addMayorChristmas 建立。 */
import * as THREE from 'three';
import { anims } from './lib.js';

const N = 260, CYCLE = 45, ON = 12, FADE = 3;
const always = typeof location !== 'undefined' && new URLSearchParams(location.search).get('sleighsnow') === '1';

function flakeTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 30);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.45, 'rgba(255,255,255,.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* parent：房子的群組；(cx,cz)：屋頂中心；y：雪最低處（屋頂中段高度）；top：雪落的高度；rx、rz：範圍 */
export function addRoofSnow(parent, { cx = 0, cz = 0, y = 0, top = 1.1, rx = 1, rz = .6 } = {}) {
  const pos = new Float32Array(N * 3), seed = new Float32Array(N * 4);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random());
    pos[i * 3] = cx + Math.cos(a) * r * rx; pos[i * 3 + 1] = 0; pos[i * 3 + 2] = cz + Math.sin(a) * r * rz;
    seed[i * 4] = Math.random();                 // 起始高度（相位）
    seed[i * 4 + 1] = .16 + Math.random() * .12; // 下落速度（每秒）
    seed[i * 4 + 2] = Math.random() * 6.28;      // 左右飄的相位
    seed[i * 4 + 3] = .028 + Math.random() * .022; // 雪花大小（遠看也看得到）
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTime: { value: 0 }, uAmp: { value: 0 }, uTex: { value: flakeTex() }, uPx: { value: 800 }, uH: { value: top } },
    vertexShader: `
      attribute vec4 seed; uniform float uTime, uAmp, uPx, uH; varying float vA;
      void main(){
        float H=uH;
        float h=fract(seed.x - uTime*seed.y/H);            // 1＝最上面、0＝地面
        vec3 p=position; p.y=h*H+.02;
        p.x+=sin(uTime*.9+seed.z)*.06; p.z+=cos(uTime*.7+seed.z*1.3)*.05;
        vA=uAmp*smoothstep(1.,.72,h)*smoothstep(0.,.08,h);  // 頂端淡入、落地前淡出
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=seed.w*projectionMatrix[1][1]*uPx/max(-mv.z,.1);
      }`,
    fragmentShader: `
      uniform sampler2D uTex; varying float vA;
      void main(){ vec4 c=texture2D(uTex,gl_PointCoord); float a=c.a*vA; if(a<.01) discard; gl_FragColor=vec4(vec3(.97,.98,1.),a); }`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.name = '屋頂上的小雪'; pts.position.set(0, y, 0); pts.frustumCulled = false; pts.renderOrder = 5;
  pts.userData.noRay = true; pts.userData.noBake = true; pts.userData.keep = true; pts.userData.noCheck = 1;
  parent.add(pts);
  const off = Math.random() * CYCLE;            // 每次載入從不同時間點開始，不會一開就下
  anims.push(t => {
    let amp = 1;
    if (!always) { const k = (t + off) % CYCLE; amp = k > ON ? 0 : Math.min(1, k / FADE, (ON - k) / FADE); }
    mat.uniforms.uTime.value = t; mat.uniforms.uAmp.value = amp;
    mat.uniforms.uPx.value = (typeof innerHeight !== 'undefined' ? innerHeight : 800) * .5 * Math.min(devicePixelRatio || 1, 2);
    pts.visible = amp > .001;
  });
  return pts;
}
