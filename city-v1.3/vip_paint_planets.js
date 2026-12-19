/* 畫八大行星：畫架、畫布、畫筆和畫的內容（12-19 家長：還沒接進遊戲的動作現在接進遊戲的動作程式）。
   程式和原本動作庫 草地音樂會（meadow/actions.js）的「畫八大行星」一樣，只把建立物件的小工具換成遊戲用的。
   動作本身（市長走、畫、退後欣賞、Avery 拍手）在 vip_pair.js 的 paintPlanets。 */
import * as THREE from 'three';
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
let sky=canvas(900,660),skyMap=printOn(surface,sky),lastQ=-1
const planets=PLANETS
function paint(q){
 if(lastQ===q)return;lastQ=q
 const c=sky
 function disk(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,2*PI);c.fill()}
 let bg=c.createLinearGradient(0,0,350,660);bg.addColorStop(0,'#0b1436');bg.addColorStop(.6,'#213871');bg.addColorStop(1,'#552d67')
 c.fillStyle=bg;c.fillRect(0,0,900,660)
 for(let i=1;i<270;i++)disk((i*419.3)%900,(i*i*29.736)%660,i%8?.92:2.4,'#f3edff')
 let sun=c.createRadialGradient(-43,525,38,-43,525,230)
 ;['#fffbc4','#ffad2b','#f97424','#ff67353b','#ff763000'].forEach((v,i)=>sun.addColorStop([0,.48,.5,.67,1][i],v));disk(-43,525,230,sun)
 for(let [x,y] of planets){c.beginPath();c.ellipse(-43,525,Math.hypot(x+43,(525-y)*1.83),Math.hypot((x+43)/1.83,525-y),0,0,2*PI);c.strokeStyle='#9dbde863';c.lineWidth=2;c.stroke()}
 planets.forEach(([x,y,r,color],i)=>{
 if(i>=q)return
 c.save();c.translate(x,y);c.rotate(i===5?-.41:.16)
 c.beginPath();c.arc(0,0,r*(i===5?1.92:1.04)*ease(0,.88,q-i),0,2*PI);c.clip()
 function rings(a,b){for(let j=0;j<3;j++){c.beginPath();c.ellipse(0,0,r*(1.29+j*.23),r*(.31+j*.065),0,a,b);c.strokeStyle=['#e9b578','#ffeab9','#ddb49d'][j];c.lineWidth=[5,10,3][j];c.stroke()}}
 if(i===5)rings(PI,2*PI)
 disk(0,0,r,color);c.save();c.clip()
 if(i===4||i===5||i===1)for(let n=-7;n<8;n++){c.fillStyle=['#fff3d185','#b7563590','#fae1bd70','#9d46244a'][(n+8)%4];c.fillRect(-r,n*r/7,2*r,r*(n%2?.13:.07))}
 if(i===4){c.fillStyle='#b4563e';c.beginPath();c.ellipse(-23,23,19,9,0,0,PI*2);c.fill()}
 if(i===2){for(let j=0;j<10;j++)disk(sin(j*.74)*16,cos(j*1.2)*19,6+j%4,'#83cc83');disk(0,-28,9,'white')}
 if(i===0||i===3)for(let j=0;j<7;j++)disk(.72*r*sin(j*9),.65*r*cos(j*7),.19*r,'#5a253c55')
 let grad=c.createRadialGradient(-r*.57,r*.35,0,-r*.48,r*.3,1.55*r);grad.addColorStop(0,'#ffffff66');grad.addColorStop(.43,'#ffffff00');grad.addColorStop(1,'#02072bd9');disk(0,0,r,grad)
 c.restore();if(i===5)rings(0,PI);c.restore()
 });skyMap.needsUpdate=true
}
cyl(brush,0x245c68,0,.013,0,.007,.108);oval(brush,0x245c68,0,-.04,0,.007)
cyl(brush,0xd99739,0,.07,0,.009,.03);cyl(brush,cream,0,.078,0,.0095,.004)
oval(brush,0x84432a,0,.098,0,.011,.021,.008);oval(brush,0xffc563,0,.112,0,.006,.009,.005)
art.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; });
return {art,stand,brush,paint,planets,labels:PLANET_LABELS,reset(){ lastQ=-1; }};
}
