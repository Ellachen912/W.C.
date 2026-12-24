/* 畫八大行星：畫架、畫布、畫筆和畫的內容（12-19 家長：還沒接進遊戲的動作現在接進遊戲的動作程式）。
   程式和原本動作庫 草地音樂會（meadow/actions.js）的「畫八大行星」一樣，只把建立物件的小工具換成遊戲用的。
   動作本身（市長走、畫、退後欣賞、Avery 拍手）在 vip_pair.js 的 paintPlanets。 */
import * as THREE from 'three';
import { planetsWater, planetInk, WP } from './paint_styles.js?v=all1224k';
const {sin,cos,PI}=Math, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const sphere=new THREE.SphereGeometry(1,16,12), mats=new Map();
function mat(c){ if(!mats.has(c)) mats.set(c,new THREE.MeshStandardMaterial({color:c})); return mats.get(c); }
function group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; }
function mesh(p,c,geo,x,y,z){ const o=new THREE.Mesh(geo,mat(c)); o.position.set(x,y,z); p.add(o); return o; }
const box=(p,c,x,y,z,w,h,d)=>mesh(p,c,new THREE.BoxGeometry(w,h,d),x,y,z);
const cyl=(p,c,x,y,z,r,h)=>mesh(p,c,new THREE.CylinderGeometry(r,r,h,28),x,y,z);
const oval=(p,c,x,y,z,a,b=a,d=a)=>{ const o=mesh(p,c,sphere,x,y,z); o.scale.set(a,b,d); return o; };
const bar=(g,c,a,b,r)=>{ const d=b.clone().sub(a),o=cyl(g,c,0,0,0,r,d.length()); o.position.copy(a).lerp(b,.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()); return o; };
const V=(...p)=>new THREE.Vector3(...p), wood=0xad653b, gold=0xffc24a, cream=0xffedbd;
function canvas(w,h){ const el=document.createElement('canvas'); el.width=w; el.height=h; return el.getContext('2d'); }
function printOn(o,c){ const map=new THREE.CanvasTexture(c.canvas); map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=4; o.material=o.material.clone(); o.material.map=map; return map; }

export const PLANETS=[[118,408,13,'#bdb7bb'],[175,360,23,'#ffd278'],[237,426,27,'#479dfb'],[299,312,18,'#f77746'],[418,367,77,'#ffcb91'],[594,237,56,'#ffe29b'],[713,352,39,'#7ae6e8'],[819,207,37,'#4266ff']];
export const PLANET_LABELS=['水星','金星','地球','火星','木星','土星','天王星','海王星'];

export function makePlanetEasel(parent){
const art=group(parent);
const stand=group(art,0,0,-.09),brush=group(art)
for(let d of [-1,1])bar(stand,wood,V(d*.14,0,0),V(d*.035,.56,0),.011)
bar(stand,wood,V(0,0,-.18),V(0,.49,0),.012)
box(stand,wood,0,.347,0,.38,.283,.026)
const surface=box(stand,0xffffff,0,.347,.016,.354,.26,.009)
box(stand,0xe59e51,0,.208,.018,.4,.022,.05)
box(stand,gold,0,.482,.026,.066,.025,.012)
/* 12-23 家長：水彩（B2 深藍夜空），八顆大小協調、木星不特別大；顏色先點一下再慢慢暈開。畫法在 paint_styles.js */
const sky=canvas(900,660), skyMap=printOn(surface,sky), planets=WP; let bg=null, full=null, key='';
/* q：畫到第幾顆（小數＝正在暈開）；gone：{第幾顆:0～1} 從畫裡跳出去多少（只剩淡淡水痕）；glow：八顆一起亮一下 */
function paint(q,gone={},glow=0){ if(!bg){ bg=planetsWater('night',canvas(900,660),0).canvas; full=planetsWater('night',canvas(900,660),8).canvas; }
 const k=Math.round(q*60)+JSON.stringify(gone,(_,v)=>typeof v==='number'?Math.round(v*20):v)+Math.round(glow*20); if(k===key) return; key=k;
 sky.globalAlpha=1; sky.drawImage(bg,0,0);
 planets.forEach(([x,y,r],i)=>{ const u=Math.max(0,Math.min(1,q-i)); if(u<=0) return; const a=Math.min(1,u*1.6)*(1-.84*(gone[i]||0)), R=i===5?r*(u<.72?1.12*ease(0,.60,u)+.06:1.12+.95*ease(.72,1,u)):r*(.12+1.30*ease(0,.92,u));
  sky.save(); sky.beginPath(); for(let n=0;n<=30;n++){ const t=n/30*2*PI, w=1+.10*(1-u)*(sin(3*t+i)+.6*sin(5*t+2*i)); sky.lineTo(x+R*w*cos(t),y+R*w*sin(t)); } sky.closePath(); sky.clip(); sky.globalAlpha=a; sky.drawImage(full,0,0); sky.restore();
  if(glow>0){ const g=sky.createRadialGradient(x,y,r*.4,x,y,r*1.9); g.addColorStop(0,'rgba(255,248,214,.55)'); g.addColorStop(1,'rgba(255,248,214,0)'); sky.globalAlpha=glow; sky.fillStyle=g; sky.beginPath(); sky.arc(x,y,r*1.9,0,2*PI); sky.fill(); sky.globalAlpha=1; } });
 skyMap.needsUpdate=true; }
cyl(brush,0x2f6f73,0,.016,0,.0056,.092); cyl(brush,0xd9dde2,0,.071,0,.0070,.018); oval(brush,0x6b4a35,0,.090,0,.0078,.014); const tip=oval(brush,0x9c8f98,0,.103,0,.0050,.011); tip.material=tip.material.clone(); brush.tip=tip;
/* 跳出畫布的小行星：圓球貼上水彩的顏色 */
const balls=planets.map(([, ,],i)=>{ const g=group(art), c=canvas(256,128), [a,b]=planetInk[i]; c.fillStyle=a; c.fillRect(0,0,256,128);
 const blot=(x,y,rx,ry,f,al)=>{ for(const d of [-256,0,256]) for(let n=0;n<5;n++){ c.globalAlpha=al/3; c.fillStyle=f; c.beginPath(); c.ellipse(x+d,y,rx*(1.1-n*.12),ry*(1.1-n*.12),0,0,2*PI); c.fill(); } c.globalAlpha=1; };
 if([1,4,5].includes(i)) for(const [y,h] of [[22,9],[46,13],[74,10],[98,9]]){ c.globalAlpha=.5; c.fillStyle=b; c.beginPath(); c.moveTo(0,y); for(let x=0;x<=256;x+=8) c.lineTo(x,y+2.5*sin(x*PI/64+y)); for(let x=256;x>=0;x-=8) c.lineTo(x,y+h+2.5*sin(x*PI/64+y+1)); c.fill(); c.globalAlpha=1; } else for(let n=0;n<9;n++) blot((n*97)%256,24+(n*53)%84,18+(n*7)%14,10+(n*5)%8,b,.42);
 for(let n=0;n<6;n++) blot((n*83+30)%256,20+(n*41)%80,16,9,'#ffffff',.16); if(i===4) blot(72,86,17,9,'#bb5638',.9);
 const m=mesh(g,0xffffff,new THREE.SphereGeometry(1,32,20),0,0,0), map=new THREE.CanvasTexture(c.canvas); map.colorSpace=THREE.SRGBColorSpace; m.material=new THREE.MeshStandardMaterial({map,roughness:.6,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.32});
 if(i===5) for(const [r1,r2,f] of [[1.32,1.60,'#f0d38c'],[1.66,1.88,'#d9a860']]){ const q=mesh(g,0xffffff,new THREE.RingGeometry(r1,r2,48),0,0,0); q.material=new THREE.MeshStandardMaterial({color:f,side:THREE.DoubleSide,roughness:.7,emissive:f,emissiveIntensity:.25}); q.rotation.x=PI/2; } g.ball=m; g.visible=false; return g; });
art.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; });
return {art,stand,brush,surface,balls,paint,planets,labels:PLANET_LABELS,reset(){ key=''; balls.forEach(b=>b.visible=false); }};
}
