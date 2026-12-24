/* 小狗專用符號（12-23 00:06 家長：風格照原本已經有的表情符號）。畫法、顏色、大小、動法全部照 vip_emotion.js：
   heart 愛心＝新系統的手繪西瓜紅，大大小小 8 顆陸續冒出來（家長：就是要很多才可愛），臉頰兩邊為主、飄到頭頂；ask 問號；bone 骨頭＝木星的奶油色＋星光的細橘邊；zzz 睡覺＝星光的黃色＋細橘邊，三個由小到大往上飄，睡著時一直重複；woof 叫＝開心大笑的橘色線，放在嘴巴旁邊。
   不要立體、不要手繪線、不要反光、不要粗外框、不要文字（前兩版家長都不要）。
   用法：const sym=dogReactions(pet,head); 每一格 sym(代號,開始後幾秒,鏡頭)，不要符號就 sym()。同時只出現一種，時間到自己淡掉。 */
import * as T from 'three';
import { handHeart, askT } from './vip_symbols_fx.js?v=x3';   // 12-23 10:32 家長：愛心用新的手繪西瓜紅、小狗專用；問號（躲貓貓找人）用同一個方方的問號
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
/* 愛心：x, y, 大小, 歪的角度, 第幾秒冒出來, 1＝繞著身體（不寫＝繞著頭）。12-23 10:34 家長：也可以放在身體旁邊，不一定只在臉 */
const HEARTS=[[.138,-.060,.062,.18,0],[-.150,-.165,.058,-.20,.12,1],[.150,-.185,.050,.22,.24,1],[-.142,-.040,.048,-.16,.36],[.262,-.195,.040,-.14,.48,1],[.200,-.100,.042,.20,.60,1],[-.195,-.090,.040,.24,.72,1],[-.020,-.235,.038,.12,.84,1]];
export const SYM_LEN={heart:2.8,ask:1.5};
const sm=(a,b,x)=>{ x=Math.max(0,Math.min(1,(x-a)/(b-a))); return x*x*(3-2*x); }, back=x=>{ x=Math.max(0,Math.min(1,x))-1; return 1+2.7*x*x*x+1.7*x*x; };
const LAYOUT={ heart:HEARTS, ask:[[.100,.030,.120],[.165,-.015,.084]], bone:[[.115,.055,.095]], boneUp:[[-.050,.075,.100]], heartJar:HEARTS.map((h,i)=>i===1?[.075,-.275,.052,-.20,.12,1]:i===2?[.262,-.250,.046,.22,.24,1]:i===4?[.300,-.150,.038,-.14,.48,1]:h), /* 12-24 出門摸小狗：市長、Avery 的臉就在小狗旁邊 → 臉頰那兩顆改放身體旁邊，不擋臉 */ heartOut:HEARTS.map(h=>h[5]?h:[h[0]>0?.185:-.185,-.055,h[2]*.8,h[3],h[4],1]), woof:[[.155,-.085,.080]], zzz:[[.10,.00,.052],[.10,.00,.052],[.10,.00,.052]] };
const Z=.30;   // 往鏡頭靠近一點，不會被旁邊的人擋掉一半
export function dogReactions(pet,head){
  const holder=new T.Group(), sprites=[], top=new T.Vector3(), mouth=new T.Vector3(), mid=new T.Vector3(), q=new T.Quaternion(); holder.userData.moving=true; pet.add(holder);
  let cam=null;
  return (kind,t=0,camera,ahead=0)=>{ camera=camera||cam;
    for(const s of sprites) s.visible=false;
    const L=LAYOUT[kind]; if(!L) return; const up=kind==='boneUp'; if(up) kind='bone'; else if(kind==='heartJar'||kind==='heartOut') kind='heart';   // boneUp：想吃的骨頭放頭頂正上方；heartJar：旁邊有餅乾罐時，愛心避開罐子
    pet.updateWorldMatrix(true,true); pet.worldToLocal(head.localToWorld(top.set(0,.24,.05))); top.z+=ahead; holder.position.copy(top);
    if(camera) holder.quaternion.copy(pet.getWorldQuaternion(q).invert()).multiply(camera.quaternion);   // 從哪邊看都在頭旁邊，不擋臉
    let side=1; if(kind==='woof'){ holder.updateWorldMatrix(true,false); holder.worldToLocal(head.localToWorld(mouth.set(0,.04,.31))); side=mouth.x<-.05?-1:1; }   // 聲音線從嘴巴那一側出來
    if(kind==='heart'){ holder.updateWorldMatrix(true,false); holder.worldToLocal(pet.localToWorld(mid.set(0,.17,.04))); }
    L.forEach(([x,y,size,rot,t0,low],i)=>{ if(low){ x+=mid.x; y+=mid.y; } const zz=kind==='zzz', life=zz?2.7:kind==='heart'?SYM_LEN.heart-t0-(7-i)*.04:kind==='ask'?1.5-i*.15:up?1.8:1.22; let u=t-(t0??i*(zz?.9:kind==='ask'?.09:.24)); if(u<0) return; if(zz) u%=2.7; if(u>life) return;
      const s=sprites[i]??=(()=>{ const o=new T.Sprite(new T.SpriteMaterial({transparent:true,depthWrite:false})); o.userData.noRay=o.userData.noBake=o.userData.moving=true; o.onBeforeRender=(r,sc,c)=>{ cam=c; }; holder.add(o); return o; })();
      s.visible=true; { const m=kind==='heart'?handHeart(i%3):kind==='ask'?askT():icon(kind); if(s.material.map!==m){ const fresh=!s.material.map; s.material.map=m; if(fresh) s.material.needsUpdate=true; } } s.material.opacity=Math.min(1,u*9,(life-u)*5);
      if(kind==='heart'){ const beat=i<2?[.5,.75,1.4,1.65].reduce((q,b)=>{ const e=u-b; return q+(e>0&&e<.3?.15*Math.sin(Math.PI*e/.3):0); },0):0; s.position.set(x*(1+.04*u),y+.022*u+.004*Math.sin(t*3.4+i*1.9),Z); s.material.rotation=rot+.10*Math.sin(t*3.1+i*2.3); s.material.opacity=sm(0,.25,life-u); s.scale.setScalar(size*Math.max(.001,back(u/.26))*(1+beat)); }
      else if(kind==='ask'){ const e=life-u, k=u<.10?1.28*(u/.10):u<.20?1.28-.36*(u-.10)/.10:u<.30?.92+.08*(u-.20)/.10:e<.10?Math.max(.001,e/.10):1, a=[-.30,-.52][i]+.15*Math.sin(u*38)*Math.exp(-u*5.5), h=size*k; s.position.set(x-Math.sin(a)*h*.5,y+Math.cos(a)*h*.5,Z); s.material.rotation=a; s.material.opacity=1; s.scale.set(h*256/360,h,1); }
      else if(kind==='zzz'){ const k=u/life; s.position.set(x+.10*k+.012*Math.sin(u*2.6),y+.20*k,Z); s.material.rotation=.12*Math.sin(u*2.2); s.material.opacity=Math.min(1,u*3,(life-u)*2.5); s.scale.setScalar(size*(.62+.75*k)); }
      else if(up){ s.position.set(x,y+.012*Math.sin(u*5),Z); s.material.rotation=-.35+.10*Math.sin(u*6); s.material.opacity=1; s.scale.setScalar(Math.max(.001,size*back(u/.24)*sm(0,.18,life-u))); }
      else if(kind==='bone'){ s.position.set(x,y+.05*u,Z); s.material.rotation=0; s.scale.setScalar(size*(1+.1*Math.sin(u*8))); }
      else { s.position.set(side*(Math.max(x,Math.abs(mouth.x)+.065)+.02*u),mouth.y+.012*Math.sin(u*15),Z); s.material.rotation=side<0?Math.PI:0; s.scale.setScalar(size*(1+.17*Math.sin(u*15))); } if(!camera) s.material.opacity=0; });   // 還不知道鏡頭在哪裡的第一格先不顯示，免得閃在別人頭上
  };
}
