import { addVisitBalloonStand } from './visit-balloon.js';
import { prepareMarineLife } from './aq_marine.js?v=1';
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ROOT, anims, setRoot, textPlate } from './lib.js';
import { stripAquariumGround, aquariumPad, aquariumLift, aquariumSign, aquariumInnerSign, whaleSpout } from './aq_fix.js';   // 家長 11-27 14:45：拿掉模型自帶地台、改鋪我們的石板地、模型墊高

const url = new URL('./models/aquarium-animated.glb?v=slim1', import.meta.url);
const trimUrl = new URL('./models/aquarium-trims.glb?v=3', import.meta.url);
const loader = new GLTFLoader();
const mixers = new WeakMap();
let assetBytes;

function loadBytes() {
  if (!assetBytes) {
    assetBytes = fetch(url).then(response => {
      if (!response.ok) throw new Error(`Aquarium GLB returned HTTP ${response.status}`);
      return response.arrayBuffer();
    }).catch(error => {
      assetBytes = undefined;
      throw error;
    });
  }
  return assetBytes;
}

export function drawAquarium() {
  const lot = ROOT;
  const exhibit = new THREE.Group();
  exhibit.name = 'Tidepool 海生館';
  exhibit.userData.aquarium = 'loading';
  // The GLB is already batched. Preserve animated parents and separately sorted acrylic panes.
  exhibit.userData.moving = true;
  aquariumPad();   // 我們自己的六角石板地（畫在 ROOT＝這塊地上，會被合併；海生館模型本身另外放、不合併）
  lot.add(exhibit);
  addVisitBalloonStand(lot,'aquarium');
  let mixer, duration = 0, spout = null, marine;
  let cancelled = false;
  mixers.set(exhibit, () => {
    cancelled = true;
    mixer?.stopAllAction();
    mixer?.uncacheRoot(exhibit);
  });
  anims.push(time => {
    if (mixer) mixer.setTime(time % duration);
    marine?.update(time);
    spout?.update(time);   // 鯨魚偶爾噴水
  });

  loadBytes()
    .then(bytes => {
      if (!cancelled) return loader.parseAsync(bytes, new URL('.', url).href);
    })
    .then(async gltf => {
      if (!gltf) return;
      const [clip] = gltf.animations;
      if (!clip || !clip.tracks.length || clip.duration <= 0) throw new Error('Aquarium animation is missing');
      let replacement;
      if (!cancelled) {
        try { replacement = await prepareMarineLife(gltf.scene,clip); }
        catch (error) { if (!cancelled) console.warn('Using original aquarium animals',error); }
      }
      if (cancelled) {
        replacement?.dispose();
        const materials = new Set();
        gltf.scene.traverse(object => {
          object.geometry?.dispose();
          if (object.material) [].concat(object.material).forEach(material => materials.add(material));
        });
        materials.forEach(material => material.dispose());
        return;
      }
      marine = replacement;
      marine?.mount();
      exhibit.userData.marineLife = marine ? 'reduced' : 'original';
      gltf.scene.traverse(object => {
        if (!object.isMesh) return;
        object.castShadow = false;
        object.receiveShadow = true;
        /* 家長 11-28 加速：模型裡有一個「透光」材質（玩具外殼），three.js 只要畫面上有透光材質，
           每一格都要把整座城多畫一次給它透光用 → 改成一般半透明，看起來差不多，整座城少畫一半 */
        for (const material of [].concat(object.material)) {
          if (material && material.transmission > 0) {
            material.transmission = 0; material.transparent = true;
            material.opacity = Math.min(material.opacity ?? 1, .5); material.depthWrite = false; material.needsUpdate = true;
          }
        }
      });
      const { minY } = stripAquariumGround(gltf.scene);
      gltf.scene.position.y = aquariumLift(minY);
      gltf.scene.add(aquariumSign(), aquariumInnerSign());   // 英文招牌換中文
      /* 12-07 家長：海生館用 Blender 修飾：屋頂板邊緣改成圓弧收邊＋青綠細飾條、水族箱和屋頂板接縫加圓弧凹線腳、
         水池加圓弧壓頂（外圈波浪飾帶家長說不要，已拿掉）。另外一個檔案，跟著模型一起擺。 */
      loader.loadAsync(trimUrl.href).then(t=>{ if(cancelled) return; t.scene.traverse(o=>{ if(o.isMesh){ o.castShadow=false; o.receiveShadow=true; } }); gltf.scene.add(t.scene); }).catch(e=>console.warn('aquarium trims',e));
      spout = whaleSpout(); gltf.scene.add(spout.group);   // 家長 11-27：鯨魚頭頂偶爾噴水柱（不高）
      exhibit.add(gltf.scene);
      mixer = new THREE.AnimationMixer(exhibit);
      duration = clip.duration;
      mixer.clipAction(marine?.clip ?? clip).play();
      exhibit.userData.aquarium = 'ready';
      try { window.__ngLate && window.__ngLate(gltf.scene,'aquarium'); } catch (e) {}   // 12-10：模型載好後，一樓大廳玻璃補登記晚上的窗戶燈（night_glow.js）
    })
    .catch(error => {
      if (cancelled) return;
      exhibit.userData.aquarium = 'error';
      const previous = ROOT;
      setRoot(exhibit);
      try { textPlate('海生館暫時無法載入', 2.2, .48, '#fff2d8', '#453d51', 0, 1, 0); }
      finally { setRoot(previous); }
      console.error('Aquarium model failed to load', error);
    });
}

export function disposeAquariums(lot) {
  lot.traverse(object => {
    mixers.get(object)?.();
    mixers.delete(object);
  });
}
