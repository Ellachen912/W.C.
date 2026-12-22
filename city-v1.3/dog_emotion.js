/* 小狗專用符號（12-22 23:47 家長：第一版貼圖風太俗，重做）。兩種風格給家長選，選定後刪掉另一種：
   clay＝立體霧面小玩具，和小狗同一種質感；book＝繪本手繪，細線＋淡淡的顏色、故意沒對齊。
   woof＝叫（只有聲音線，沒有字）；heart＝喜歡；bone＝想吃。
   用法：const sym=dogReactions(pet,head,風格); 每一格 sym(代號,開始後幾秒,鏡頭)，不要符號就 sym()。同時只出現一種。 */
import * as T from 'three';
export const DOG_SYMBOL_LIFE={woof:1.0,heart:1.9,bone:1.5};
const C={rose:'#e59c94',bone:'#f2e4c9',honey:'#d99a5b',ink:'#7d5540'};
function heartPath(p){ p.moveTo(0,-.46); p.bezierCurveTo(-.20,-.30,-.50,-.10,-.50,.16); p.bezierCurveTo(-.50,.42,-.14,.50,0,.22); p.bezierCurveTo(.14,.50,.50,.42,.50,.16); p.bezierCurveTo(.50,-.10,.20,-.30,0,-.46); }
function bonePath(p){ p.moveTo(-.24,.10); p.bezierCurveTo(-.08,.075,.08,.075,.24,.10);
  p.bezierCurveTo(.22,.32,.50,.32,.47,.12); p.bezierCurveTo(.46,.05,.42,.03,.40,0); p.bezierCurveTo(.42,-.03,.46,-.05,.47,-.12); p.bezierCurveTo(.50,-.32,.22,-.32,.24,-.10);
  p.bezierCurveTo(.08,-.075,-.08,-.075,-.24,-.10); p.bezierCurveTo(-.22,-.32,-.50,-.32,-.47,-.12); p.bezierCurveTo(-.46,-.05,-.42,-.03,-.40,0); p.bezierCurveTo(-.42,.03,-.46,.05,-.47,.12); p.bezierCurveTo(-.50,.32,-.22,.32,-.24,.10); }
/* ---- 立體 ---- */
const geos={};
function puff(path,inset,bevel){ const s=new T.Shape(); path(s); const g=new T.ExtrudeGeometry(s,{depth:.02,curveSegments:14,bevelEnabled:true,bevelThickness:bevel,bevelSize:inset,bevelOffset:-inset,bevelSegments:9}); g.center(); return g; }
function strokeGeo(){ const g=new T.CapsuleGeometry(.085,.27,6,14), p=g.attributes.position; for(let i=0;i<p.count;i++){ const y=p.getY(i), k=.72+.9*(y+.2); p.setX(i,p.getX(i)*k); p.setZ(i,p.getZ(i)*k); } g.computeVertexNormals(); return g; }
const geo=k=>geos[k]??=k==='heart'?puff(heartPath,.13,.17):k==='bone'?puff(bonePath,.055,.11):strokeGeo();
const mats={}; const mat=k=>mats[k]??=new T.MeshStandardMaterial({color:C[k==='heart'?'rose':k==='bone'?'bone':'honey'],emissive:C[k==='heart'?'rose':k==='bone'?'bone':'honey'],emissiveIntensity:.34,roughness:.9});
/* ---- 手繪 ---- */
const maps={};
function drawn(kind){ if(maps[kind]) return maps[kind];
  const c=document.createElement('canvas'); c.width=c.height=256; const g=c.getContext('2d'); g.lineCap=g.lineJoin='round';
  const trace=(path,dx,dy,rot,wob)=>{ const P=new T.Path(); path(P); const pts=P.getSpacedPoints(90); g.save(); g.translate(128+dx,128+dy); g.rotate(rot); g.beginPath(); pts.forEach((q,i)=>{ const w=wob*Math.sin(i*.33)+wob*.6*Math.sin(i*.81); g[i?'lineTo':'moveTo'](q.x*200+w,-q.y*200+w*.7); }); g.restore(); };
  if(kind==='woof'){ g.strokeStyle=C.ink; g.lineWidth=19; g.beginPath(); g.moveTo(118,184); g.quadraticCurveTo(121,130,134,76); g.stroke(); }
  else { const path=kind==='heart'?heartPath:bonePath, r=kind==='heart'?-.05:.03;
    trace(path,7,8,r,0); g.fillStyle=kind==='heart'?'#eeb0a6':'#fbf1dc'; g.fill();          // 顏色和線故意錯開一點，像印刷的繪本
    trace(path,0,0,r,1.6); g.strokeStyle=C.ink; g.lineWidth=9; g.stroke(); }
  const m=new T.CanvasTexture(c); m.colorSpace=T.SRGBColorSpace; m.anisotropy=4; return maps[kind]=m; }
/* 每一個小東西：[左右, 上下, 角度, 大小, 晚幾秒出現]（畫面方向，頭頂是 0,0） */
const LAYOUT={
  woof:[[.135,.035,-1.02,.115,0],[.105,.095,-.62,.135,.04],[.045,.13,-.22,.105,.08]],
  heart:[[.10,.075,-.16,.115,0],[-.075,.085,.20,.070,.34]],
  bone:[[.140,.115,.42,.155,0]] };
const ease=x=>{ x=Math.min(1,Math.max(0,x)); return x*x*(3-2*x); };
export function dogReactions(pet,head,style='clay'){
  const holder=new T.Group(), items={}, top=new T.Vector3(), q=new T.Quaternion(); holder.userData.moving=true; pet.add(holder);
  const make=kind=>items[kind]??=LAYOUT[kind].map(()=>{ const o=style==='clay'?new T.Mesh(geo(kind),mat(kind)):new T.Mesh(new T.PlaneGeometry(1.28,1.28),new T.MeshBasicMaterial({map:drawn(kind),transparent:true,depthWrite:false,toneMapped:false})); o.userData.noRay=o.userData.noBake=o.userData.moving=true; holder.add(o); return o; });
  return (kind,t=0,camera)=>{
    for(const o of holder.children) o.visible=false;
    if(!LAYOUT[kind]||t<0) return;
    pet.updateWorldMatrix(true,true); pet.worldToLocal(head.localToWorld(top.set(0,.24,.05))); holder.position.copy(top);
    if(camera) holder.quaternion.copy(pet.getWorldQuaternion(q).invert()).multiply(camera.quaternion);   // 永遠正對鏡頭，位置固定在頭的斜上方
    make(kind).forEach((o,i)=>{ const [x,y,r,size,late]=LAYOUT[kind][i], u=t-late, life=DOG_SYMBOL_LIFE[kind]-late; if(u<0||u>life) return;
      const s=ease(u/.24)*(1-ease((u-life+.28)/.28)); if(s<.01) return; o.visible=true;      // 慢慢長出來、慢慢縮回去，不閃、不彈
      let dx=0,dy=0,rz=r,ry=0;
      if(kind==='woof'){ const k=.022*ease(u/.35); dx=-Math.sin(r)*k; dy=Math.cos(r)*k; }
      else if(kind==='heart'){ dy=.05*u; dx=.008*Math.sin(u*3+i*2); ry=.38*Math.sin(u*2.4+i); }
      else { dy=.010*Math.sin(u*4); rz+=.07*Math.sin(u*4); ry=.30*Math.sin(u*2.6); }
      o.position.set(x+dx,y+dy,.02); o.rotation.set(style==='clay'?-.12:0,style==='clay'?ry:0,rz); o.scale.setScalar(size*s); });
  };
}
