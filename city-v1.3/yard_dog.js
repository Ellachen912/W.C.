/* 市長家庭院的小狗（12-23：原本 xmas_villa.js 和 spring/mayor.js 各有一份一樣的，合成這一份；平常、聖誕、春節、元宵都用它）。
   window 是那個檔自己的（裡面的測試開關不會影響到遊戲）；晚上用遊戲真正的 globalThis.__wcNight。 */
import * as THREE from 'three';
import {dogXmasHat} from './dog_hat.js?v=2';
import {dogHome} from './dog-home.js?v=lie1223b';
import {createDogYield, createDogWalk} from './dog-yield.js?v=dogWalk1220c';
import {findYardPath} from './yard-path.js?v=yard3';
import {dogFace} from './dog_face.js?v=5';
import {dogReactions} from './dog_emotion.js?v=9';
import {registerDog, TRIP} from './dog_trip.js?v=1';   // 12-24 小狗出門
import {dogGames,playingDog,chaseTail,plantPaws} from './dog-games.js?v=lie1223b';
export function makeYardDog({afterKit,festive,map,yuan,xmas,window}){
/* 市長家的小狗（12-10 家長：放棄原本的貓和狗，專心做新的狗；小狗只在「右邊靠樹的空地」活動，市長、Avery 要跟牠玩就走過去那邊）。
   模型：models/ipad-pets/toy-dog.glb（blender/sdf_dog.py 產生；身體、頭、尾巴、四條腿各自一塊）。
   ─ 自己玩：在活動區裡走走停停；停下來隨機坐下、趴下、低頭聞地上、伏地邀玩、歪頭。
   ─ 市長或 Avery 在院子裡（離活動區遠）：小狗跑到活動區靠他那一邊，坐著看他、搖尾巴，不跑出活動區。
   ─ 市長或 Avery 走到活動區旁邊（visits/mayor.js 的 dogPlay 會讓他們過來站著陪牠）：小狗跑過去，跳一跳、轉一圈，他們開心大笑；
     接著坐在面前抬頭看，市長輪流餵零食或丟球，Avery 餵零食（都在活動區裡），一直玩到他們離開。
   ─ 蓋好、升級（wc-cheer）：小狗原地開心地跳。
   座標都是市長家的地塊座標（大門朝 +z）。不用球疊（照《建築風格與做法》二之六）。 */




const V = new THREE.Vector3(), Q = new THREE.Vector3();
const rnd = (a, b) => a + Math.random() * (b - a);
const ang = a => Math.atan2(Math.sin(a), Math.cos(a));
const HEX = (x, z) => Math.min(3.78 - Math.abs(z) / Math.sqrt(3) - Math.abs(x), 3.45 - Math.abs(z));   // 離地塊邊緣多遠（<0 在外面）

/* opts：zone（活動區 [x0,x1,z0,z1]）、obstacles（[[x,z,r],…] 要繞開的東西，例如樹幹） */
// 12-10 家長：跑步時前兩腳一起、後兩腳一起（像兔子跳那樣的「彈跳步」），走路才是四腳交替
// gait 0 站、1 走（對角交替）、2 跑（前後成對）；負的角度＝腳往前伸
function gaitLegs(gait, ph) {
  const g = Math.min(1, gait), r = Math.max(0, Math.min(1, gait - 1)), w = Math.sin(ph) * .42 * g * (1 - r);
  const fA = -Math.sin(ph) * .7 * r, bA = Math.sin(ph - .55) * .75 * r;
  return { FL: w + fA, FR: -w + fA, BL: -w + bA, BR: w + bA,
    rock: Math.sin(ph - 1.6) * .12 * r, lift: Math.abs(Math.sin(ph)) * .012 * g * (1 - r) + Math.max(0, Math.sin(ph - .3)) * .045 * r };
}

function yardDog(root, anims, height, opts) {
  const pet = new THREE.Group(); pet.name = '市長家的小狗'; pet.userData.moving = true; root.add(pet);   // moving：perf.js 不要把小狗合併成不會動的一塊
  const Z = opts.zone, fixed = opts.obstacles || [], obs = fixed.map(([x,z,r])=>[x,z,r+.15]);   // Z＝活動區 [x0,x1,z0,z1]
  const inZ = (x, z, m = 0) => [Math.min(Z[1] - m, Math.max(Z[0] + m, x)), Math.min(Z[3] - m, Math.max(Z[2] + m, z))];
  const zDist = (x, z) => { const [cx, cz] = inZ(x, z); return Math.hypot(x - cx, z - cz); };
  const rndZ = () => {for(let i=0;i<20;i++){const p=[rnd(Z[0]+.08,Z[1]-.08),rnd(Z[2]+.08,Z[3]-.08)];if(obs.every(([x,z,r])=>Math.hypot(p[0]-x,p[1]-z)>r+.025))return p;}return [1.40,2.35];};
  const st = { x: (Z[0] + Z[1]) / 2, z: (Z[2] + Z[3]) / 2, yaw: 0, goal: rndZ(), mode: 'patrol', t: 0, idle: null, idleT: 0, wait: rnd(1, 3), vip: null, greeted: new Set(), trick: 0 };
  pet.position.set(st.x, 0, st.z);
  // 姿勢參數（每一格往目標慢慢靠近，動作才順）
  const P = { gait: 0, ph: 0, sit: 0, lie: 0, bow: 0, paw: 0, hop: 0, spin: 0, hp: 0, ht: 0, hy: 0, wag: .22, wagF: 5, nap: 0 }, T = { ...P };
  let rig = null, look = null, sym = null, ctl = null, symKind = null, symT = 0;
  const F = { open: 0, tongue: 0, squeeze: 0, sleep: 0, want: 0 }, NOF = { ...F };
  const say = k => { if (symKind) return; symKind = k; symT = 0; };   // 冒一次符號（汪汪叫、愛心、骨頭）

  afterKit('models/ipad-pets/toy-dog.glb?v=dogProfile2', ({ scene }) => {
    const model = scene.clone(true), box = new THREE.Box3().setFromObject(model, true), k = height / (box.max.y - box.min.y);
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .85 });   // 12-10 家長：取消毛茸茸
    model.traverse(o => { if (o.isMesh) { o.material = mat; o.castShadow = true; o.receiveShadow = true; o.userData.noRay = true; o.userData.noBake = true; } });
    const scaler = new THREE.Group(); scaler.scale.setScalar(k); scaler.position.y = -box.min.y * k; pet.add(scaler); scaler.add(model);
    const n = s => model.getObjectByName(s);
    rig = { model, head: n('head'), tail: n('tail'), body: n('body'), FL: n('legFL'), FR: n('legFR'), BL: n('legBL'), BR: n('legBR') };
    // 聖誕跨年期間（家長 12-11）：小狗戴聖誕小帽（dog_hat.js），掛在頭上跟著頭一起動
    if(festive&&rig.head){
const scarf=new THREE.MeshStandardMaterial({color:0xb63329,roughness:.95,side:THREE.DoubleSide})
const wrap=new THREE.Mesh(new THREE.TorusGeometry(.144,.025,8,24),scarf);wrap.rotation.x=Math.PI/2;wrap.position.set(0,-.022,-.018);rig.head.add(wrap)
const fabric=new THREE.BufferGeometry();fabric.setAttribute('position',new THREE.Float32BufferAttribute([-.111,-.03,.103,0,-.03,.153,0,-.155,.163,0,-.03,.153,.111,-.03,.103,0,-.155,.163],3));fabric.computeVertexNormals();rig.head.add(new THREE.Mesh(fabric,scarf))
const pin=new THREE.Mesh(new THREE.SphereGeometry(.023,12,8),new THREE.MeshStandardMaterial({color:0xffd17b}));pin.position.set(0,-.079,.162);rig.head.add(pin)
const band=new THREE.Mesh(new THREE.TorusGeometry(.033,.004,5,18),pin.material);band.scale.y=.39;band.position.set(0,-.079,.179);band.rotation.z=.38;rig.head.add(band)
}
if (xmas && rig.head) dogXmasHat(rig.head);   // 12-23 家長：聖誕圍巾取消，只戴小帽
    for (const key of ['head', 'tail', 'FL', 'FR', 'BL', 'BR']) if (rig[key]) rig[key].userData.base = rig[key].position.clone();
    if (rig.head) { look = dogFace(rig.head); sym = dogReactions(pet, rig.head); }
  });

  /* ---------- 互動：找市長、Avery ---------- */
  const vips = () => { const L = map ? globalThis.__life?.() : window.__life?.(); const out = []; if (!L) return window.__dogFakeVips || out;
    for (const w of L.walkers || []) if (w.P && (w.P.mayor || w.P.avery)) out.push(w); if (window.__dogFakeVips) out.push(...window.__dogFakeVips); return out; };   // __dogFakeVips：測試用
  const local = obj => { obj.getWorldPosition(V); root.worldToLocal(Q.copy(V)); return [Q.x, Q.z]; };
  const visible = w => { let o = w.P.obj; for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const inYard = (x, z) => HEX(x, z) > -.2 && z > -.4;
  const happy = (w, wave) => { try { w.P.react?.('開心大笑', 2.6); } catch (e) { }
    if (wave && !w.vis && !(w.cheer > 0)) { pet.getWorldPosition(V); w.face = V.clone(); w.wave = 2.2; } };
  addEventListener('wc-cheer', () => { if (st.mode === 'patrol' || st.mode === 'watch') { st.mode = 'joy'; st.t = 2.2; st.vip = null; } });

  /* ---------- 移動：往目標走，繞開障礙物，不出院子、不進房子 ---------- */
  /* 直直走會撞到東西（噴水池、雪橇）：先走到那個東西旁邊的繞行點 */
  function detour(tx, tz) {
    const dx = tx - st.x, dz = tz - st.z, L = Math.hypot(dx, dz); if (L < 1e-3) return [tx, tz];
    let best = null;
    for (const [ox, oz, r] of obs) { const u = ((ox - st.x) * dx + (oz - st.z) * dz) / (L * L); if (u <= 0 || u >= 1) continue;
      const cx = st.x + dx * u, cz = st.z + dz * u, e = Math.hypot(cx - ox, cz - oz); if (e > r + .04) continue;
      if (!best || u < best.u) best = { u, ox, oz, r, cx, cz, e }; }
    if (!best) return [tx, tz];
    let sx = best.cx - best.ox, sz = best.cz - best.oz; if (best.e < 1e-3) { sx = -dz; sz = dx; } const k = Math.hypot(sx, sz) || 1;
    return [best.ox + sx / k * (best.r + .22), best.oz + sz / k * (best.r + .22)];
  }
  function stepTo(tx0, tz0, speed, dt, out = 0) {
    const [tx, tz] = detour(tx0, tz0), dx = tx - st.x, dz = tz - st.z, d = Math.hypot(dx, dz);
    const D0 = Math.hypot(tx0 - st.x, tz0 - st.z);
    if (D0 < .03) return true;
    if(d<1e-6)return false;
    const s = Math.min(d, speed * dt); let nx = st.x + dx / d * s, nz = st.z + dz / d * s;
    for (const [ox, oz, r] of obs) { const ex = nx - ox, ez = nz - oz, e = Math.hypot(ex, ez); if (e < r) { nx = ox + ex / (e || 1) * r; nz = oz + ez / (e || 1) * r; } }   // 碰到就沿著邊滑過去
    [nx, nz] = inZ(nx, nz, -out);   // 回到活動區時逐步走，不因避讓暫時離區而瞬移
    {const l=Math.hypot(nx-st.x,nz-st.z);if(l>s&&l>1e-6){nx=st.x+(nx-st.x)*s/l;nz=st.z+(nz-st.z)*s/l;}}
    const mx = nx - st.x, mz = nz - st.z; if (Math.hypot(mx, mz) > 1e-4) st.yaw += ang(Math.atan2(mx, mz) - st.yaw) * Math.min(1, dt * 8);
    st.x = nx; st.z = nz; return D0 < .06;
  }
  const face = (x, z, dt) => { st.yaw += ang(Math.atan2(x - st.x, z - st.z) - st.yaw) * Math.min(1, dt * 6); };

  /* ---------- 自己玩：停下來時的小動作 ---------- */
  const homeTick=dogHome(root,pet,st);
  const yielding=createDogYield(st,fixed), samples=new Map();
  const casual=map?createDogWalk(st,fixed):null;
  let casualMode='',watchAt=null,settled=false,blockedFor=0,casualAttempt=false;
  function casualStep(mode,dt,actor){
    if(casualMode!==mode || (actor&&(!watchAt||Math.hypot(actor[0]-watchAt[0],actor[1]-watchAt[1])>.34))){
      casual.reset();casualMode=mode;settled=false;watchAt=actor||null;blockedFor=0;
    }
    if(settled)return {done:true,moved:false};
    if(!casual.hasGoal()&&!casual.plan(mode,actor)){settled=true;return {done:true,moved:false};}
    casualAttempt=true;
    const result=casual.step(mode==='watch'?.45:.17,dt);
    if(result.done)settled=true;
    return result;
  }
  function nearbyActors(dt){const result=[];for(const p of vips()){
    if(!p.P?.obj||!visible(p)){samples.delete(p);continue;}
    const [x,z]=local(p.P.obj);const old=samples.get(p),rawX=old?(x-old.x)/dt:0,rawZ=old?(z-old.z)/dt:0;
    const speed=Math.hypot(rawX,rawZ),valid=speed<2.2;const vx=valid?(old?.vx||0)*.45+rawX*.55:0,vz=valid?(old?.vz||0)*.45+rawZ*.55:0;
    samples.set(p,{x,z,vx,vz});
    if(Q.y>.55||Q.y<-.15||!inYard(x,z)|| (p===st.vip&&playingDog(p)))continue;
    result.push({x,z,vx,vz});
  }return result;}
  const game=dogGames(root,pet,st,Z,obs,stepTo,face);
  const IDLES = ['tail','sit', 'lie', 'sniff', 'bow', 'tilt', 'sit', 'sniff'];
  function pickIdle() { st.idle = IDLES[Math.floor(Math.random() * IDLES.length)]; if(st.idle==='tail') st.wait=4.4; st.idleT = { tail:4.4, sit: rnd(4, 7), lie: rnd(6, 10), sniff: rnd(2, 3.5), bow: 1.6, tilt: 2.2 }[st.idle]; }

  let tick = 0, near = null, tailPh = 0;
  /* 12-23 一起玩（dog_play.js）：市長和 Avery 要來玩時先 call 小狗到起點坐好；演出中由 dog_play.js 直接擺姿勢（take／apply／give） */
  let route = null, routeT = 0;
  ctl = pet.userData.control = { pet, st, on: false, idle: 0, rig: () => rig, get ready() { return !!(rig && look); },
    /* 出門時項圈後面扣牽繩的位置（世界座標） */ collar() { const b = rig.body || rig.head; rig.head.updateWorldMatrix(true, false); return rig.head.localToWorld(new THREE.Vector3(0, -.085, -.085)); },
    call(x, z, yaw) { if (this.away) { const g = TRIP.goal; if (g && g.x === x && g.z === z) g.keep = 1.5; else TRIP.goal = { x, z, yaw, keep: 1.5, there: false }; return; } const c = st.called; if (!c || c.away || c.x !== x || c.z !== z) { st.called = { x, z, yaw, there: false, t: 0 }; route = null; } st.called.keep = 1.5; },
    get there() { if (this.away) return !!TRIP.goal?.there; return !!(st.called && !st.called.away && st.called.there); },
    take() { this.on = true; this.idle = 0; st.called = null; st.vip = null; st.mode = 'patrol'; st.idle = null; st.homePhase = ''; symKind = null; },
    apply(s, dt) { this.idle = 0; st.x = s.x; st.z = s.z; st.yaw = s.yaw; pet.position.set(s.x, (s.y || 0) + (this.away ? this.gy : 0), s.z); pet.rotation.order = 'YXZ'; pet.rotation.set(0, s.yaw, s.roll || 0);
      Object.assign(P, { gait: 0, hop: 0, spin: 0, paw: 0 }, s.P); plantPaws(rig, P, s.G);
      const pt = -.42 * P.sit + .3 * P.bow; rig.head.rotation.set(P.hp + pt * .4 - rig.model.rotation.x, P.hy, P.ht);
      tailPh += (dt || 0) * (3 + s.wagF * .9); if (rig.tail) rig.tail.rotation.z = Math.sin(tailPh) * Math.min(s.wag, .42) + (rig.tailLie || 0);
      look(s.F); sym(s.sym && s.sym[0], s.sym ? s.sym[1] : 0); pet.updateMatrixWorld(true); },
    give(q) { this.on = false; if (this.away) { if (q) { st.x = q.x; st.z = q.z; st.yaw = q.yaw; } look(NOF); sym(null); return; } if (q) { st.x = q.x; st.z = q.z; st.yaw = q.yaw; } pet.rotation.set(0, st.yaw, 0); st.mode = 'patrol'; st.wait = 2.5; st.idle = 'sit'; st.idleT = 2.4; st.goal = rndZ(); look(NOF); sym(null); if (q) leave(); } };
  if (map) registerDog(ctl, root);
  const peopleAt = () => vips().filter(w => visible(w)).map(w => local(w.P.obj)), inside = p => p.z < 3.31 && p.z > .4 && Math.abs(p.x) + p.z / 1.732 < 3.64;   // 不走出庭院
  const seg = (px, pz, a, b) => { const x = b.x - a.x, z = b.z - a.z, l = x * x + z * z, u = l ? Math.max(0, Math.min(1, ((px - a.x) * x + (pz - a.z) * z) / l)) : 0; return Math.hypot(a.x + x * u - px, a.z + z * u - pz); };
  /* 找一條不碰到人和庭院東西的路；空間窄時一步一步放寬 */
  function pathTo(c, people) { const lim = (x, z, r, a) => Math.min(r, Math.hypot(a.x - x, a.z - z) - .002, Math.hypot(c.x - x, c.z - z) - .01);
    for (const [body, cut] of [[.30, 0], [.26, .04], [.22, .07]]) { const free = (a, b) => (inside(b) || !inside(a)) && obs.every(([x, z, r]) => seg(x, z, a, b) >= lim(x, z, r - cut, a)) && people.every(([x, z]) => seg(x, z, a, b) >= lim(x, z, body, a));
      const R = findYardPath({ p: { x: st.x, z: st.z }, q: { x: c.x, z: c.z }, m: { x: 99, z: 99 }, valid: free, body: .1, strict: true }); if (R) return R; } return null; }
  /* 演完：小狗先跑開到離兩人遠一點的空地，人要走的時候才不會擦到牠 */
  function leave() { const people = peopleAt(), L = [];
    for (let x = -.4; x < 1.7; x += .15) for (let z = 2.2; z < 3.28; z += .12) { const d = Math.hypot(x - st.x, z - st.z); if (people.every(([a, b]) => Math.hypot(a - x, b - z) > .72) && obs.every(([a, b, r]) => Math.hypot(a - x, b - z) > r + .03) && inside({ x, z })) L.push({ x, z, d }); }
    L.sort((a, b) => a.d - b.d); for (const c of L.slice(0, 5)) { const R = pathTo(c, people); if (R) { const f = people[0] || [0, 3]; st.called = { x: c.x, z: c.z, yaw: Math.atan2(f[0] - c.x, f[1] - c.z), there: false, t: 0, keep: 3.4, away: true }; route = R; routeT = 9; return; } } }
  function goCalled(dt) { const c = st.called; c.t += dt; const d = Math.hypot(c.x - st.x, c.z - st.z);
    if (d < .02) { const turn = ang(c.yaw - st.yaw); st.yaw += turn * Math.min(1, dt * 6); c.there = Math.abs(turn) < .06; T.sit = c.there ? 1 : 0; T.wag = .3; T.wagF = 9; if (c.there && c.away) { st.called = null; route = null; } return c.there ? 0 : Math.abs(turn) > .12 ? 1 : 0; }
    if (!route || (routeT -= dt) <= 0) { routeT = 2.5; route = pathTo(c, peopleAt()) || [{ x: c.x, z: c.z }]; }
    while (route.length > 1 && Math.hypot(route[0].x - st.x, route[0].z - st.z) < .03) route.shift();
    const q = route[0], dx = q.x - st.x, dz = q.z - st.z, e = Math.hypot(dx, dz) || 1, turn = ang(Math.atan2(dx, dz) - st.yaw), sp = Math.min(e, dt * (.12 + .46 * Math.max(0, Math.cos(turn))));
    st.yaw += turn * Math.min(1, dt * 9); st.x += dx / e * sp; st.z += dz / e * sp; T.wag = .34; T.wagF = 11; return d > .5 ? 2 : 1; }
  anims.push((time, dt) => {
    dt = Math.min(dt || 0, .1); if (!dt || ctl.away || (TRIP.on && TRIP.ctl !== ctl && TRIP.home === ctl)) return;   // 出門了：由 dog_trip.js 管
    if (ctl.on) { if ((ctl.idle += dt) < .6) return; ctl.give(null); }   // 演出中斷（例如建築升級）就自己恢復
    if (st.called && (st.called.keep -= dt) <= 0) { st.called = null; route = null; }
    if (window.__dogTS) dt *= window.__dogTS;   // 測試用：加快時間
    if (window.__dogFakeTick) window.__dogFakeTick(dt);   // 測試用：假的市長/Avery 跟著遊戲時間走
    // 每 .3 秒找最近的市長／Avery
    if ((tick -= dt) <= 0) { tick = .3; near = null; st.expectPlay=false; let best = 1e9;
      for (const w of vips()) { if (!visible(w)) continue;
        if(w.vis?.G?.family==='dog'){
          if(w.vis.phase==='go'||w.vis.phase==='stay')st.expectPlay=true;
        }
        if(w.vis && w.vis.phase!=='stay')continue;
        const [x, z] = local(w.P.obj); if (!inYard(x, z)) continue;
        const d = zDist(x, z); const rank=d-(playingDog(w)?4:w===st.vip&&d<1.5?1.6:0); if (rank < best) { best = rank; near = { w, x, z, d }; } }
      for (const w of [...st.greeted]) if (!near || near.w !== w) st.greeted.delete(w);   // 離開了，下次再來還會迎接
      { let mine = false; for (let o = root; o; o = o.parent) if (o.userData && o.userData.pid) { mine = o; break; }
        st.napWanted = vips().some(w => w.vis && w.vis.G && w.vis.G.inside && w.vis.phase === 'inside' && (!mine || w.vis.g === mine));
        const V=vips(), dark=(globalThis.__wcNight||0)>.5; st.asleepNow = V.some(w => w.vis?.asleep); if (dark && !V.some(w => w.vis?.G?.family === 'dog')) st.napWanted = true; }   // 12-22 家長：晚上小狗一定在狗屋睡覺，不用等市長和 Avery 走到家   // 12-19 22:28：市長、Avery 在這棟屋子裡休息 → 小狗回狗屋睡
      if(near && near.w.vis?.gname==='yardTea' && !yuan && near.w.vis.phase==='stay')st.teaVisit=near.w.vis;else st.teaVisit=null;
      if (near && ['patrol', 'watch'].includes(st.mode)) {
        if (playingDog(near.w) && near.d < 1.0 && (!st.greeted.has(near.w) || (playingDog(near.w) && st.lastDogVisit!==near.w.vis))) { if(playingDog(near.w))st.lastDogVisit=near.w.vis; st.mode = 'run'; st.vip = near.w; st.t = 5; st.idle = null; }
        else if (!playingDog(near.w) && near.d >= 1.0 && st.mode === 'patrol' && Math.random() < .5) { st.mode = 'watch'; st.t = rnd(4, 8); st.idle = null; } }
      if (st.vip && (!near || near.w !== st.vip || near.d > 1.5) && ['run', 'joy', 'play', 'bowplay', 'zoom'].includes(st.mode)) { st.mode = 'watch'; st.t = 3; st.vip = null; } }
    if (st.called) st.expectPlay = true;
    for (const k in T) T[k] = 0; T.wag = .22; T.wagF = 5; let moving = 0;
    const w = st.vip, vp = w && near && near.w === w ? [near.x, near.z] : null;
    const actors=map?nearbyActors(dt):[];
    const protectedHome=st.mode==='home'&&['enter','turn','sleep','exit'].includes(st.homePhase);
    casualAttempt=false;
    if(casual&&(!['watch','patrol'].includes(st.mode)||casualMode!==st.mode)){casual.reset();casualMode='';settled=false;blockedFor=0;}
    const before=[st.x,st.z], avoidGait=map&&rig&&!st.called?yielding.tick(dt,actors,protectedHome,P):null;
    const gameGait=avoidGait===null?game(dt,T,w,vp,rig):null;
    const homeGait=avoidGait===null&&gameGait===null&&rig?homeTick(dt,T,near):null;
    if(avoidGait!==null){moving=avoidGait;T.wag=.18;if(casual){casual.reset();settled=false;blockedFor=0;}}
    else if(homeGait!==null)moving=homeGait;
    else if(st.called)moving=goCalled(dt);
    else if(gameGait!==null) moving=gameGait;
    else switch (st.mode) {
      case 'patrol': {
        if (st.wait > 0) { st.wait -= dt; if (st.idle) { st.idleT -= dt; const I = st.idle;
            if(I==='tail') moving=chaseTail(st,T,dt); else if (I === 'sit') { T.sit = 1; T.hp = -.15; } else if (I === 'lie') { T.lie = 1; T.wag = .1; T.wagF = 2; } else if (I === 'sniff') { T.hp = .55; T.hy = .25 * Math.sin(time * 2); }
            else if (I === 'bow') { T.bow = 1; T.wag = .4; T.wagF = 11; } else if (I === 'tilt') { T.ht = .35 * Math.sign(Math.sin(time * .9)); }
            if (st.idleT <= 0) st.idle = null; } break; }
        if(casual){
          const r=casualStep('patrol',dt);moving=r.moved?1:0;
          if(r.done){settled=false;casual.reset();st.wait=rnd(2,5);pickIdle();}
        }else{
          moving = 1;
          if (stepTo(st.goal[0], st.goal[1], .17, dt)) { st.goal = rndZ(); if (Math.random() < .6) { st.wait = rnd(3, 7); pickIdle(); } }
        }
        break; }
      case 'watch': {   // 市長／Avery 在院子別處：跑到活動區靠他那邊，坐著看他、搖尾巴
        if (!near) { st.mode = 'patrol'; break; }
        const [gx, gz] = inZ(near.x, near.z, .1);
        const r=casual?casualStep('watch',dt,[near.x,near.z]):{done:stepTo(gx,gz,.45,dt),moved:true};
        if (!r.done) { moving = r.moved?2:0; T.wag = .35; T.wagF = 10; }
        else { face(near.x, near.z, dt); T.sit = 1; T.hp = -.3; T.wag = .32; T.wagF = 9; }
        if ((st.t -= dt) <= 0) { st.mode = 'patrol'; st.wait = rnd(1, 3); }
        break; }
      case 'run': {   // 他走到活動區旁邊：跑過去迎接
        if (!vp || (st.t -= dt) <= 0) { st.mode = 'patrol'; st.vip = null; break; }
        const [gx, gz] = inZ(vp[0], vp[1], .05); moving = 2; T.wag = .35; T.wagF = 12;
        if (Math.hypot(st.x-vp[0],st.z-vp[1])<.5 || stepTo(gx,gz,.62,dt)) { if(playingDog(w)&&!w.vis.greetOnly){
            if(Math.hypot(st.x-vp[0]-.40,st.z-vp[1])>.03001){moving=1;stepTo(vp[0]+.40,vp[1],.46,dt,.2);break;}
            st.mode='play';st.trick=w.vis.patDog?5.9:3.5;face(...vp,dt);
          }else{st.mode='joy';st.t=2.6;happy(w,true);} st.greeted.add(w); }
        break; }
      case 'joy': {   // 開心：跳兩三下、轉一圈、尾巴搖很快
        if (vp) {
          if(playingDog(w) && st.t>1.65 && Math.hypot(st.x-vp[0]-.40,st.z-vp[1])>.012){
            moving=1; stepTo(vp[0]+.40,vp[1],.44,dt,.2);
          }
          face(vp[0], vp[1], dt);
        }
        T.hop = Math.max(0, Math.sin(time * 9)) * .09; T.wag = .35; T.wagF = 13; T.hp = -.25; T.spin = st.t > .72 && st.t < 1.60 ? 1 : 0;
        if ((st.t -= dt) <= 0) { st.mode = st.vip ? 'play' : 'patrol'; st.trick = rnd(3, 5); }
        break; }
      case 'play': {   // 坐在他面前抬頭看；過一下就表演（市長邀玩、Avery 繞圈跑）
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        const cx = (Z[0] + Z[1]) / 2, cz = (Z[2] + Z[3]) / 2, dd = Math.hypot(cx - vp[0], cz - vp[1]) || 1, gx = vp[0] + (playingDog(w) ? (w.vis.patDog?.292:.39) : (cx - vp[0]) / dd * .3), gz = vp[1] + (playingDog(w) ? 0 : (cz - vp[1]) / dd * .3);   // 坐在他面前（讓他摸得到頭）
        if (Math.hypot(gx - st.x, gz - st.z) > (w.vis?.patDog?.031:.1)) { moving = 1; stepTo(gx, gz, .35, dt, .2); }
        else { face(vp[0], vp[1], dt); T.sit = w.vis?.patDog?.13:1; T.hp = -.4; T.ht = .12 * Math.sin(time * 1.3); T.wag = .3; T.wagF = 8; }   // 坐著抬頭給他摸，頭輕輕蹭
        if ((st.trick -= dt) <= 0) { if (w.P.avery) { st.mode = 'zoom'; st.t = 3.2; const c = inZ(vp[0], vp[1], .32); st.cz = c; st.a0 = Math.atan2(st.x - c[0], st.z - c[1]); } else { st.mode = 'bowplay'; st.t = 2.6; } }
        break; }
      case 'bowplay': {   // 跟市長玩：伏地邀玩（前低後高）再跳一下（12-10 家長：握手太小看不清楚，拿掉）
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        face(vp[0], vp[1], dt); if (st.t > 1.0) { T.bow = 1; T.wag = .35; T.wagF = 12; } else { T.hop = Math.max(0, Math.sin(time * 9)) * .08; T.wag = .35; T.wagF = 12; T.hp = -.25; }
        if (Math.abs(st.t - 1.0) < dt) happy(w, false);
        if ((st.t -= dt) <= 0) { st.mode = 'play'; st.trick = rnd(7, 11); }
        break; }
      case 'zoom': {   // 在活動區裡繞一小圈跑給 Avery 看
        if (!vp) { st.mode = 'patrol'; st.vip = null; break; }
        st.a0 += dt * 2.6; const r = .28, gx = st.cz[0] + Math.sin(st.a0) * r, gz = st.cz[1] + Math.cos(st.a0) * r;
        moving = 2; stepTo(gx, gz, 1.2, dt); T.wag = .35; T.wagF = 13;
        if (Math.abs(st.t - 2.0) < dt) happy(w, false);
        if ((st.t -= dt) <= 0) { st.mode = 'play'; st.trick = rnd(6, 10); }
        break; }
    }
    if(map&&!st.called&&avoidGait===null&&!yielding.guard(before,[st.x,st.z],actors,protectedHome)){st.x=before[0];st.z=before[1];moving=0;}
    if(casual&&casualAttempt){
      const displacement=Math.hypot(st.x-before[0],st.z-before[1]);
      if(displacement<.001&&!settled){moving=0;blockedFor+=dt;}else blockedFor=0;
      if(blockedFor>=1){
        casual.reset();casualMode='';settled=false;blockedFor=0;
        st.mode='patrol';st.wait=.35;st.idle=null;moving=0;
      }
    }
    if (!map&&window.__dogPose) { Object.assign(T, window.__dogPose); moving = T.gait || 0; }   // 測試用：直接指定姿勢
    if(avoidGait===null)game.track(w,rig,T); if(avoidGait===null && st.mode==="play" && w?.vis?.patDog){if(typeof DOG_PREVIEW==='undefined'||!DOG_PREVIEW)w.vis.patAge=(w.vis.patAge||0)+dt;
      const a=w.vis.patAge||0;
      const k=THREE.MathUtils.smoothstep(a,0,.72)-THREE.MathUtils.smoothstep(a,4.55,5.22);
      T.sit=1;T.bow=(w.P.avery?1.12:.92)*k;T.hp=THREE.MathUtils.lerp(-.32,.84+.035*Math.sin(a*5),k);T.ht=.04*k;T.hy=0;T.wag=.24;}
    // 走路的腳步
    T.gait = moving; const f = moving === 2 ? 10.5 : moving === 1 ? 7.5 : 0; P.ph += dt * f;
    for (const k in P) if (k !== 'ph') P[k] += (T[k] - P[k]) * Math.min(1, dt * (k === 'spin' ? 3 : 7));
    pet.position.set(st.x, P.hop, st.z); pet.rotation.y = st.yaw + (st.mode === 'joy' ? THREE.MathUtils.smoothstep(1.60-st.t,0,.88) * Math.PI * 2 : 0);
    if(!map&&pet.userData.visit>0){const u=pet.userData.visit*4,i=Math.min(3,Math.floor(u)),p=pet.userData.patio?[[st.x,st.z],[.82,3.12],[.13,3.25],[-.64,3.255],[-1.56,3.15]]:[[st.x,st.z],[.73,3.13],[-.7,3.22],[-1.79,3.12],[-2.27,2.25]],a=p[i],b=p[i+1];pet.position.set(a[0]+(b[0]-a[0])*(u-i),0,a[1]+(b[1]-a[1])*(u-i));pet.rotation.y=u>=3.99?(pet.userData.patio?-2.93:2.76):Math.atan2(b[0]-a[0],b[1]-a[1])+(pet.userData.returning?Math.PI:0)}
    if (!rig) return;
    const G = gaitLegs(P.gait, P.ph);
    // 身體前後傾：坐（抬頭）、伏地邀玩（前低）、跑步的前後起伏；繞後腳附近轉，後腳踩在地上
    const pitch = -.42 * P.sit + .3 * P.bow, m = rig.model, pv = new THREE.Vector3(0, .12, -.2);
    m.rotation.x = pitch + G.rock; m.position.copy(pv).sub(pv.clone().applyAxisAngle(new THREE.Vector3(1, 0, 0), pitch + G.rock)); m.position.y += G.lift - .1 * P.lie;
    const leg = (o, base) => { if (o) o.rotation.x = base; };
    const fr = -pitch * .9 * (1 - P.bow) - .9 * P.bow - 1.35 * P.lie, br = -.95 * P.sit - .25 * P.bow + 1.35 * P.lie;
    leg(rig.FL, G.FL + fr); leg(rig.FR, G.FR + fr); leg(rig.BL, G.BL + br); leg(rig.BR, G.BR + br);
    plantPaws(rig,P,G);
    if (rig.head) { rig.head.rotation.set(P.hp + pitch*.4 - m.rotation.x, P.hy, P.ht); }
    if (rig.tail) { tailPh += dt * (3 + P.wagF * .4); rig.tail.rotation.z = Math.sin(tailPh) * Math.min(P.wag, .35) + (rig.tailLie || 0); }   // 12-10 家長：尾巴不要搖太快太大（相位累加，換動作時才不會突然甩很快）
    /* 12-23 平常的表情：睡覺閉眼＋Zzz（在狗屋裡時從門口飄出來）、開心時張嘴、看到人來汪一聲 */
    { const asleep = P.nap > .5, joy = ['joy', 'zoom', 'bowplay'].includes(st.mode), run = st.mode === 'run' || (st.mode === 'watch' && P.gait > 1.4);
      const to = { open: joy ? .85 : run ? .5 : 0, tongue: joy ? .9 : run ? .5 : 0, sleep: asleep ? 1 : 0, squeeze: 0, want: 0 };
      for (const k in F) F[k] += (to[k] - F[k]) * Math.min(1, dt * 7); if (look) look(F);
      if (asleep) { if (symKind !== 'zzz') { symKind = 'zzz'; symT = 0; } } else if (symKind === 'zzz') symKind = null;
      if (st.mode === 'watch' && st._was !== 'watch' && Math.random() < .5) say('woof'); st._was = st.mode;
      symT += dt; if (symKind && symKind !== 'zzz' && symT > (symKind === 'heart' ? 2.8 : 1.5)) symKind = null;
      if (sym) sym(symKind, symT, null, asleep && st.homePhase === 'sleep' ? .30 : 0); }
  });
  pet.userData.dog = st; window.__yardDog = { st, pet };
  return pet;
};
return yardDog;
}
