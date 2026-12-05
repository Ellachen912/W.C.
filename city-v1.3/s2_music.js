import * as THREE from 'three';
import { ROOT, add, anims, canvasTex, hexPad } from './lib.js';
import { kit } from './s1_kit.js';
import { createCherryPetals } from './concert-effects.js';

const modelUrl=new URL('../concert-preview/concert-hall.glb',import.meta.url);
const trackUrl=new URL('../concert-preview/spring.mp3',import.meta.url);
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const LOT_SCALE=.77, AUDIO_RANGE=7, AUDIO_PEAK=.07;   /* 12-05 家長：太大聲、太久 → 音量降到原本約 4 成；每次只播 12 秒（最後 2 秒淡出），播完 30 秒內不再播 */
const PLAY_SEC=12, FADE_SEC=2, REST_SEC=30;
let startedAt=0, restUntil=0, offset=0;
const signCanvas=document.createElement('canvas');
signCanvas.width=384;
signCanvas.height=192;
const signText=signCanvas.getContext('2d');
signText.textAlign='center';
signText.textBaseline='middle';
signText.fillStyle='#f4d58d';
signText.font='bold 118px "PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif';
signText.fillText('音樂廳',192,100);
const sign=new THREE.CanvasTexture(signCanvas);
sign.colorSpace=THREE.SRGBColorSpace;
const noteMaps=['♪','♫'].map((glyph,index)=>canvasTex((ctx,size)=>{
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 174px serif';
  ctx.strokeStyle='#fff4d6';ctx.lineWidth=10;ctx.strokeText(glyph,size/2,size/2);
  ctx.fillStyle=index?'#be657e':'#9c5c1f';ctx.fillText(glyph,size/2,size/2);
}));

function music(){
  hexPad('#ddd8cb',.42,.073);
  const root=new THREE.Group();
  root.scale.set(LOT_SCALE,1,LOT_SCALE);
  ROOT.add(root);
  const lot=kit(modelUrl.href,0,0,{parent:root,then:model=>{
    // Keep the exported origin so the façades, trees and effects share coordinates.
    model.parent.position.set(0,0,0);
  }});
  const emblem=add(new THREE.Mesh(new THREE.PlaneGeometry(1.10,.55),
    new THREE.MeshBasicMaterial({map:sign,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),root);
  emblem.position.set(-.49,.72,1.43);
  // Tip the sign toward the usual elevated camera view to preserve letter height.
  emblem.rotation.x=-.22;
  emblem.castShadow=false;
  const petals=createCherryPetals(root);
  const notes=Array.from({length:4},(_,i)=>{
    const sprite=new THREE.Sprite(new THREE.SpriteMaterial({
      map:noteMaps[i%2],transparent:true,depthWrite:false,
    }));
    sprite.name='飄浮音符';sprite.userData.moving=1;sprite.visible=false;sprite.raycast=()=>{};
    root.add(sprite);return sprite;
  });
  anims.push(t=>{
    const enabled=lot.children.length>0&&!motion.matches;
    petals(t,enabled);
    notes.forEach((sprite,i)=>{
      const age=(t+i*2.19)%9.6;
      sprite.visible=enabled&&age<2.7;
      if(!sprite.visible) return;
      const p=age/2.7;
      sprite.position.set(-.75+(i%3)*.38+Math.sin(p*3+i)*.20,.72+p*1.53,1.52+p*.49);
      sprite.scale.setScalar(.27+p*.18);
      sprite.material.opacity=Math.min(1,p*7,(1-p)*4);
    });
  });
}
export const MUSIC_LV=[['music','音樂廳',music,'whole']];
export const MUSIC_TOP=[0,2.95];

const entrance=new THREE.Vector3();
let ctx,gain,recording,loading,source,quietSince=0,muted=false,level=0;
export function unlockMusic(){
  const AudioContext=window.AudioContext||window.webkitAudioContext;
  if(!AudioContext) return;
  if(!ctx){
    ctx=new AudioContext();
    gain=ctx.createGain();gain.gain.value=0;gain.connect(ctx.destination);
  }
  if(ctx.state==='suspended') void ctx.resume().catch(()=>{});
}
function stopMusic(){
  if(!source) return;
  source.stop();source.disconnect();source=null;
}
export function toggleMusic(){
  muted=!muted;
  if(!muted) unlockMusic();
  return muted;
}
export function muteHiddenMusic(){
  if(!document.hidden||!ctx) return;
  gain.gain.cancelScheduledValues(ctx.currentTime);
  gain.gain.setValueAtTime(0,ctx.currentTime);
  level=0;
  stopMusic();
}
export function updateMusic(camera,root,focus){
  const distance=root?root.localToWorld(entrance.set(-.49*LOT_SCALE,.8,1.45*LOT_SCALE)).distanceTo(camera):Infinity;
  const lookAtHall=root&&(!focus||Math.hypot(root.position.x-focus.x,root.position.z-focus.z)<3.05);
  const near=lookAtHall&&distance<AUDIO_RANGE;
  if(!ctx||ctx.state!=='running') return near;
  const active=near&&!muted&&!document.hidden;
  if(active&&!recording&&!loading){
    loading=fetch(trackUrl).then(res=>{
      if(!res.ok) throw Error('音樂廳音軌載入失敗');
      return res.arrayBuffer();
    }).then(bytes=>ctx.decodeAudioData(bytes)).then(data=>{recording=data;}).catch(console.warn);
  }
  if(active&&recording&&!source&&ctx.currentTime>=restUntil){
    source=ctx.createBufferSource();source.buffer=recording;source.loop=true;
    source.connect(gain);source.start(0,offset%recording.duration);startedAt=ctx.currentTime;quietSince=0;   // 下次從上次停的地方接著播
  }
  const played=source?ctx.currentTime-startedAt:0;
  if(source&&played>=PLAY_SEC){ offset+=played; stopMusic(); level=0; gain.gain.setValueAtTime(0,ctx.currentTime); restUntil=ctx.currentTime+REST_SEC; }
  const fade=source?THREE.MathUtils.clamp((PLAY_SEC-played)/FADE_SEC,0,1)*THREE.MathUtils.clamp(played/1.5,0,1):0;
  const target=active&&source?THREE.MathUtils.clamp((AUDIO_RANGE-distance)*.085,0,AUDIO_PEAK)*fade:0;
  if(Math.abs(level-target)>.004||(target===0&&level!==0)){
    level=target;
    gain.gain.setTargetAtTime(target,ctx.currentTime,.15);
  }
  if(active) quietSince=0;
  else if(source){
    quietSince ||= ctx.currentTime;
    if(ctx.currentTime-quietSince>.72){ offset+=ctx.currentTime-startedAt; stopMusic(); }
  }
  return near;
}
window.__mus=()=>({t:ctx?+ctx.currentTime.toFixed(1):null,playing:!!source,level:+level.toFixed(3),rest:+(restUntil-(ctx?ctx.currentTime:0)).toFixed(0)});
