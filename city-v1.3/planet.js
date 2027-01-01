/* 市長身邊的行星換班（家長 01-02 定案）
   第一次天文館夜宿結束 → 提示卡（只一次）→ 關掉後先抽一次（排除木星）→ 之後每次重開遊戲抽一次；動作中途不重抽。
   球一樣大；土星環外徑＝球的 1.6 倍、斜 25 度；天王星不加環；地球有月亮。
   非木星時：木星旅行不啟動。夜宿程式做完時呼叫 window.__wcAfterStayover()。
   看樣子用：?planet=saturn（指定行星，不存檔）、?planetcard=1（跳提示卡）。 */
import * as THREE from 'three';
const KEY='wcPlanetSwap', Q=new URLSearchParams(location.search);
export const W={jupiter:60,saturn:11,uranus:11,earth:8,mercury:2.5,venus:2.5,mars:2.5,neptune:2.5};
const LINE={
  jupiter:'今天是木星陪我，它是太陽系最大的行星！',
  saturn:'看到這圈土星光環了嗎？裡面有好多冰塊和石頭。',
  uranus:'天王星是躺著轉的，好像在打滾！',
  earth:'這是我們的家地球，旁邊還有月亮呢。',
  mercury:'水星離太陽最近，繞一圈也最快！',
  venus:'金星是最熱的行星，可不能摸喔。',
  mars:'火星紅紅的，因為表面有像鐵鏽的東西。',
  neptune:'藍藍的海王星，上面的風超級強！'};
export const BLOCKED='咦？好像沒反應？等木星回來再試試看！';
const draw=skip=>{ const L=Object.entries(W).filter(([k])=>k!==skip); let r=Math.random()*L.reduce((s,[,w])=>s+w,0); for(const [k,w] of L){ r-=w; if(r<0) return k; } return L[0][0]; };
const forced=W[Q.get('planet')]?Q.get('planet'):null;
let on=!!forced; if(!on) try{ on=localStorage.getItem(KEY)==='on'; }catch(e){}
let now=forced||(on?draw():'jupiter');
const subs=new Set();
export const planetOn=()=>on, isJupiter=()=>now==='jupiter', planetLine=()=>LINE[now];
export const noJupiter=gn=>now!=='jupiter'&&/(^|_)jupiter$/.test(gn);
export function onPlanet(f){ subs.add(f); f(now); }

/* ---------- 外觀 ---------- */
const TRAIL={ saturn:['#ffefbd','#c9a566'], uranus:['#d5f7f8','#4fc0ca'], earth:['#d2eaff','#3f86d6'], mercury:['#ebe8e3','#8f8b86'],
  venus:['#fff0b8','#e0a23c'], mars:['#ffc9ad','#cf532c'], neptune:['#c3d6ff','#3a66d0']};   // 拖尾、光暈、小星光：[亮色,深色]；木星維持原本金色
const R=.068;
const LOOK={ // 底色、橫紋 [y,高,色]、斑塊 [x,y,rx,ry,色]
  saturn:['#ecd9a6',[[30,30,'#d9bd7f'],[96,22,'#f7ebc6'],[140,34,'#cfae70'],[200,30,'#e2c98e']]],
  uranus:['#9fdbe0',[[70,20,'#aee3e7'],[150,26,'#90d2d9']]],
  earth:['#3f86d6',[[0,18,'#f4f8ff'],[240,16,'#f4f8ff']],[[90,90,46,34,'#5fae54'],[130,150,24,40,'#5fae54'],[280,80,70,30,'#5fae54'],[300,140,30,36,'#b9a462'],[440,170,40,24,'#5fae54']]],
  mercury:['#a9a5a0',[],[[70,80,18,14,'#87837e'],[190,160,26,20,'#8f8b86'],[300,70,14,12,'#c4c0ba'],[390,140,22,18,'#87837e'],[470,90,16,12,'#c4c0ba']]],
  venus:['#edc976',[[50,30,'#f6dc9c'],[110,18,'#dfac57'],[165,34,'#f6dc9c']]],
  mars:['#d5653c',[[0,14,'#f6e8dc']],[[110,120,50,24,'#b04c2c'],[300,150,60,20,'#a8452a'],[420,80,30,18,'#b9532f']]],
  neptune:['#3f6fd8',[[60,18,'#5b8ae6'],[150,24,'#3358b8']],[[320,110,30,16,'#27448f']]]};
const mats={};
function matOf(name){ if(mats[name]) return mats[name]; const [base,bands,spots=[]]=LOOK[name], cv=document.createElement('canvas'); cv.width=512; cv.height=256; const g=cv.getContext('2d');
  g.fillStyle=base; g.fillRect(0,0,512,256);
  for(const [y,h,c] of bands){ g.fillStyle=c; g.fillRect(0,y,512,h); }
  for(const [x,y,rx,ry,c] of spots){ g.fillStyle=c; g.beginPath(); g.ellipse(x,y,rx,ry,0,0,7); g.fill(); }
  const t=new THREE.CanvasTexture(cv); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=4;
  return mats[name]=new THREE.MeshStandardMaterial({map:t,roughness:.55,emissive:base,emissiveIntensity:.12}); }
function makeRing(){ const g=new THREE.Group();
  for(const [a,b,c] of [[1.15,1.36,'#f1dfae'],[1.36,1.43,'#8d7448'],[1.43,1.6,'#e8d29a']]){ const m=new THREE.Mesh(new THREE.RingGeometry(R*a,R*b,48),new THREE.MeshStandardMaterial({color:c,roughness:.6,side:THREE.DoubleSide,emissive:c,emissiveIntensity:.15})); g.add(m); }
  g.rotation.x=-Math.PI/2+THREE.MathUtils.degToRad(25); return g; }
/* 裝到市長的小木星上：jup＝整組（動作收起、移位時一起動），ball＝原本的木星球。回傳每格更新（月亮繞地球） */
export function installPlanet(jup,ball,extra){ const orig=ball.material; jup.userData.jupiterMat=orig;
  const ring=makeRing(), moon=new THREE.Mesh(new THREE.SphereGeometry(.017,18,12),new THREE.MeshStandardMaterial({color:'#dcd8cf',roughness:.8,emissive:'#77746c',emissiveIntensity:.25}));
  moon.castShadow=true; jup.add(ring,moon);
  onPlanet(n=>{ ball.material=n==='jupiter'?orig:matOf(n); ring.visible=n==='saturn'; moon.visible=n==='earth'; extra?.(n,TRAIL[n]); });
  let a=0; return dt=>{ if(!moon.visible) return; a+=dt*2.4; moon.position.set(Math.cos(a)*.108,.022*Math.sin(a),Math.sin(a)*.108); }; }

/* ---------- 提示卡（第一次夜宿後，只一次） ---------- */
export function showPlanetCard(zt){ if(document.querySelector('.lvup')) return false;
  const c=document.createElement('div'); c.className='lvup'; c.setAttribute('role','dialog'); c.setAttribute('aria-modal','true');
  c.innerHTML=`<div class="lvbox" style="line-height:2;font-size:20px;font-weight:700"><p>${zt('市長身邊的行星從現在開始會換班囉！')}</p><p>${zt('看看今天是誰來陪他？')}</p><button class="go" type="button">${zt('好了')}</button></div>`;
  document.body.append(c);
  c.querySelector('button').onclick=()=>{ c.remove(); on=true; try{ localStorage.setItem(KEY,'on'); }catch(e){} now=draw('jupiter'); for(const f of subs) f(now); };
  return true; }
export function initPlanet(zt){
  const later=()=>{ if(!on&&!showPlanetCard(zt)) setTimeout(later,1000); };
  window.__wcAfterStayover=later;
  if(Q.has('planetcard')) setTimeout(()=>showPlanetCard(zt),1500);
}
