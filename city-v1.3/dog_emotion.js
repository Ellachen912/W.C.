/* 小狗專用符號（12-23 00:06 家長：風格照原本已經有的表情符號）。畫法、顏色、大小、動法全部照 vip_emotion.js：
   heart 愛心＝小花同一個粉紅、三顆、同樣的輕晃；bone 骨頭＝木星的奶油色＋星光的細橘邊；zzz 睡覺＝星光的黃色＋細橘邊，三個由小到大往上飄，睡著時一直重複；woof 叫＝開心大笑的橘色線，放在嘴巴旁邊。
   不要立體、不要手繪線、不要反光、不要粗外框、不要文字（前兩版家長都不要）。
   用法：const sym=dogReactions(pet,head); 每一格 sym(代號,開始後幾秒,鏡頭)，不要符號就 sym()。同時只出現一種，時間到自己淡掉。 */
import * as T from 'three';
const maps={};
function icon(kind){ if(maps[kind]) return maps[kind];
  const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); g.translate(64,64); g.lineCap=g.lineJoin='round';
  if(kind==='heart'){ g.fillStyle='#ff82ad'; g.beginPath(); g.moveTo(0,50); g.bezierCurveTo(-24,32,-54,10,-54,-16); g.bezierCurveTo(-54,-50,-12,-54,0,-24); g.bezierCurveTo(12,-54,54,-50,54,-16); g.bezierCurveTo(54,10,24,32,0,50); g.fill(); }
  else if(kind==='bone'){ g.rotate(-.5); const p=new Path2D(); p.rect(-34,-12,68,24); for(const x of [-36,36]) for(const y of [-14,14]){ p.moveTo(x+17,y); p.arc(x,y,17,0,7); }
    g.strokeStyle='#ed9419'; g.lineWidth=8; g.stroke(p); g.fillStyle='#fff5d9'; g.fill(p); }
  else if(kind==='zzz'){ const p=new Path2D('M-30 -32 L30 -32 L-30 32 L30 32'); g.lineWidth=31; g.strokeStyle='#ed9419'; g.stroke(p); g.lineWidth=21; g.strokeStyle='#ffe259'; g.stroke(p); }
  else for(let i=-1;i<=1;i++){ g.beginPath(); g.moveTo(-37,i*20); g.lineTo(i?28:47,i*48); g.lineWidth=20; g.strokeStyle='#fff9de'; g.stroke(); g.lineWidth=12; g.strokeStyle='#ff902b'; g.stroke(); }
  const m=new T.CanvasTexture(c); m.colorSpace=T.SRGBColorSpace; return maps[kind]=m; }
/* [左右, 上下, 大小]：畫面方向，頭頂是 0,0 */
const LAYOUT={ heart:[[-.120,.020,.062],[.125,.055,.054],[.030,.105,.044]], bone:[[.115,.055,.095]], woof:[[.155,-.085,.080]], zzz:[[.10,.00,.052],[.10,.00,.052],[.10,.00,.052]] };
const Z=.30;   // 往鏡頭靠近一點，不會被旁邊的人擋掉一半
export function dogReactions(pet,head){
  const holder=new T.Group(), sprites=[], top=new T.Vector3(), mouth=new T.Vector3(), q=new T.Quaternion(); holder.userData.moving=true; pet.add(holder);
  let cam=null;
  return (kind,t=0,camera,ahead=0)=>{ camera=camera||cam;
    for(const s of sprites) s.visible=false;
    const L=LAYOUT[kind]; if(!L) return;
    pet.updateWorldMatrix(true,true); pet.worldToLocal(head.localToWorld(top.set(0,.24,.05))); top.z+=ahead; holder.position.copy(top);
    if(camera) holder.quaternion.copy(pet.getWorldQuaternion(q).invert()).multiply(camera.quaternion);   // 從哪邊看都在頭旁邊，不擋臉
    let side=1; if(kind==='woof'){ holder.updateWorldMatrix(true,false); holder.worldToLocal(head.localToWorld(mouth.set(0,.04,.31))); side=mouth.x<-.05?-1:1; }   // 聲音線從嘴巴那一側出來
    L.forEach(([x,y,size],i)=>{ const zz=kind==='zzz', life=zz?2.7:1.22; let u=t-i*(zz?.9:.24); if(u<0) return; if(zz) u%=2.7; if(u>life) return;
      const s=sprites[i]??=(()=>{ const o=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false})); o.userData.noRay=o.userData.noBake=o.userData.moving=true; o.onBeforeRender=(r,sc,c)=>{ cam=c; }; holder.add(o); return o; })();
      s.visible=true; s.material.map=icon(kind); s.material.opacity=Math.min(1,u*9,(life-u)*5);
      if(kind==='heart'){ s.position.set(x*(1+.08*u),y+.09*u,Z); s.material.rotation=(i-1)*-.2; s.scale.setScalar(size*(1+.14*Math.sin(u*15))); }
      else if(kind==='zzz'){ const k=u/life; s.position.set(x+.10*k+.012*Math.sin(u*2.6),y+.20*k,Z); s.material.rotation=.12*Math.sin(u*2.2); s.material.opacity=Math.min(1,u*3,(life-u)*2.5); s.scale.setScalar(size*(.62+.75*k)); }
      else if(kind==='bone'){ s.position.set(x,y+.05*u,Z); s.material.rotation=0; s.scale.setScalar(size*(1+.1*Math.sin(u*8))); }
      else { s.position.set(side*(Math.max(x,Math.abs(mouth.x)+.065)+.02*u),mouth.y+.012*Math.sin(u*15),Z); s.material.rotation=side<0?Math.PI:0; s.scale.setScalar(size*(1+.17*Math.sin(u*15))); } });
  };
}
