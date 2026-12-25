/* 12-26 優化（家長：新年版做動作的時候會卡）：傍晚聖誕投射燈打開的那一刻，整座城市的材質要換成「有 5 盞投射燈」的畫法，
   三十幾種一次準備，畫面會整個停住（新年倒數第 20 秒、每天傍晚第一次都會）。
   改成白天就在背後一次準備一種，傍晚直接拿來用。畫出來的樣子完全一樣。
   做法：另外放一個只有燈的小場景，請引擎用「另一種燈數」先把材質準備好（renderer.compile），不會動到真正的燈。 */
import * as THREE from 'three';
export function createPrewarm({renderer,scene,camera}){
  const pre=new THREE.Scene(), done=new Map(); let key='', queue=[], wait=10, scan=0, ripe=1; const read=new WeakSet();
  const flags=o=>[o.isInstancedMesh?1:0,o.instanceColor?1:0,o.isSkinnedMesh?1:0,o.receiveShadow?1:0,o.geometry?.morphAttributes?.position?.length||0,o.geometry?.attributes?.color?o.geometry.attributes.color.itemSize:0,o.geometry?.attributes?.tangent?1:0].join('');
  function refill(){ const spots=[], other=[]; scene.traverse(o=>{ if(o.isSpotLight) spots.push(o); else if(o.isLight&&o.visible) other.push(o); }); if(!spots.length){ queue=[]; return; }
    const on=spots.some(l=>l.visible), n=on?0:spots.length, k=n+'/'+other.length; if(!done.has(k)) done.set(k,new WeakMap()); const seen=done.get(k); if(k!==key){ key=k; pre.clear();
      for(const l of other){ const c=l.clone(false); if(l.shadow){ c.shadow=l.shadow; c.castShadow=l.castShadow; } pre.add(c); if(c.target) c.target=l.target; } for(const l of spots.slice(0,n)){ const c=new THREE.SpotLight(l.color,1,l.distance,l.angle,l.penumbra,l.decay); pre.add(c); } }
    pre.fog=scene.fog; pre.environment=scene.environment; pre.background=scene.background; queue=[]; const now=new Set();
    scene.traverse(o=>{ if(!o.material||!(o.isMesh||o.isSprite||o.isPoints||o.isLine)) return; const f=flags(o); for(const m of [].concat(o.material)){ const s=seen.get(m); if(s&&s.v===m.version&&s.f.has(f)) continue; const id=m.uuid+f; if(now.has(id)) continue; now.add(id); queue.push([o,m,f,seen]); } }); }
  return {
    get left(){ return queue.length+renderer.info.programs.filter(p=>!read.has(p)).length; }, flush(){ refill(); while(queue.length) one(); },
    /* 每一格最多 2 毫秒；真的要新做一種畫法，就休息 .15 秒再做下一種 */
    tick(dt){ if((wait-=dt)>0) return;
      /* 顯示卡在背後做好了，再把它的欄位讀出來（第一次讀要花時間），一次一種 */
      if((ripe-=dt)<=0){ ripe=.12; const p=renderer.info.programs.find(p=>!read.has(p)&&(!p.isReady||p.isReady())); if(p){ read.add(p); p.getUniforms(); p.getAttributes(); wait=.05; return; } } if(!queue.length){ if((scan-=dt)>0) return; scan=15; refill(); if(!queue.length) return; }
      const t=performance.now(), n=renderer.info.programs.length; for(let i=0;i<40&&queue.length&&performance.now()-t<2;i++){ one(); if(renderer.info.programs.length!==n){ wait=.15; break; } } } };
  function one(){ const [o,m,f,seen]=queue.shift(); let s=seen.get(m); if(!s||s.v!==m.version) seen.set(m,s={v:m.version,f:new Set()}); s.f.add(f); if(!o.parent) return;
    const only={material:m,geometry:o.geometry}; const as=new Proxy(o,{get:(q,p)=>p==='material'?only.material:p==='traverse'?fn=>fn(as):p==='traverseVisible'?()=>{}:q[p]}); try{ renderer.compile(as,camera,pre); }catch(e){ console.warn('prewarm',e); queue=[]; wait=1e9; } }
}
