/* 草地野餐：野餐墊、籃子、杯子、三明治、草莓碗、餅乾、來偷吃草莓的小鳥（12-19 家長：還沒接進遊戲的動作現在接進遊戲的動作程式）。
   程式和原本動作庫 草地音樂會（meadow/actions.js）的「草地野餐」一樣，只把建立物件的小工具換成遊戲用的。
   動作本身（走到墊子上、坐下、吃、舉杯、看小鳥、起身收拾）在 vip_pair.js 的 picnic。 */
import * as THREE from 'three';
const {sin,cos,PI}=Math, ease=(a,b,t)=>THREE.MathUtils.smoothstep(t,a,b);
const sphere=new THREE.SphereGeometry(1,16,12), mats=new Map();
function mat(c){ if(!mats.has(c)) mats.set(c,new THREE.MeshStandardMaterial({color:c})); return mats.get(c); }
function group(p,x=0,y=0,z=0){ const g=new THREE.Group(); p.add(g); g.position.set(x,y,z); return g; }
function mesh(p,c,geo,x,y,z){ const o=new THREE.Mesh(geo,mat(c)); o.position.set(x,y,z); p.add(o); return o; }
const box=(p,c,x,y,z,w,h,d)=>mesh(p,c,new THREE.BoxGeometry(w,h,d),x,y,z);
const cyl=(p,c,x,y,z,r,h)=>mesh(p,c,new THREE.CylinderGeometry(r,r,h,28),x,y,z);
const ring=(p,c,x,y,z,r,w)=>mesh(p,c,new THREE.TorusGeometry(r,w,8,32),x,y,z);
const oval=(p,c,x,y,z,a,b=a,d=a)=>{ const o=mesh(p,c,sphere,x,y,z); o.scale.set(a,b,d); return o; };
const V=(...p)=>new THREE.Vector3(...p);
const bar=(g,c,a,b,r)=>{ const d=b.clone().sub(a),o=cyl(g,c,0,0,0,r,d.length()); o.position.copy(a).lerp(b,.5); o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize()); return o; };
const cream=0xffedbd,red=0xe9624a,blue=0x247e90;
function canvas(w,h){ const el=document.createElement('canvas'); el.width=w; el.height=h; return el.getContext('2d'); }
function printOn(o,c){ const map=new THREE.CanvasTexture(c.canvas); map.colorSpace=THREE.SRGBColorSpace; map.anisotropy=4; o.material=o.material.clone(); o.material.map=map; return map; }
export function biscuit(parent){
 const g=group(parent)
 for(let j=0;j<3;j++){let x=(j-1)*.016
 oval(g,0xeaa44d,x,0,0,.013,j===1?.031:.025,.009)
 for(let i of [-1,1])oval(g,0x753b2b,x,.012*i,.008,.004)}
 return g
}
function wedge(g,col,y,h){
 let o=box(g,col,0,y,0,.113,h,.102),p=o.geometry.attributes.position
 for(let i=0;i<p.count;i++)if(p.getZ(i)<0)p.setX(i,p.getX(i)*.03)
 p.needsUpdate=true;o.geometry.computeVertexNormals()
}

export function makePicnic(parent){
const picnic=group(parent)
const mat=group(picnic,0,0,.047)
function checks(n){let c=canvas(512,512);for(let y=0;y<n;y++)for(let x=0;x<n;x++){c.fillStyle=['#fff4dc','#f59887','#df5c54'][x%2+y%2];c.fillRect(x*512/n,y*512/n,512/n,512/n)}return c}
printOn(box(mat,0xffffff,0,.006,0,1.06,.012,1.06),checks(16))
const basket=group(mat,0,.015,-.254);basket.rotation.y=-.27
const weave=canvas(512,256)
weave.fillStyle='#87461f';weave.fillRect(0,0,512,256)
for(let i=0;i<11;i++)for(let j=-1;j<12;j++){
 let y=i*24,x=j*48+24*(i%2),c=weave.createLinearGradient(x,y,x,y+23)
 c.addColorStop(0,'#ae612c');c.addColorStop(.3,'#f7c47a');c.addColorStop(.65,'#dc9147');c.addColorStop(1,'#8e4921')
 weave.fillStyle=c;weave.beginPath();weave.roundRect(x,y,47,23,8);weave.fill()
}
let basketBody=cyl(basket,0xffffff,0,.065,0,.135,.123);basketBody.scale.z=.68;printOn(basketBody,weave)
for(let y of [.012,.12,.136]){let rim=ring(basket,0xb96a30,0,y,0,.132,.007);rim.rotation.x=PI/2;rim.scale.y=.685}
let lid=cyl(basket,0xffffff,0,.134,0,.13,.009);lid.scale.z=.68;printOn(lid,weave)
for(let i=0;i<20;i++){let point=a=>V(.119*cos(a),.13+.154*sin(a),0);bar(basket,i%2?0xbd7437:0xd7914e,point(i*PI/20),point((i+1)*PI/20),.01)}
let cloth=checks(6);printOn(box(basket,0xffffff,-.009,.144,.047,.108,.006,.114),cloth)
let fold=box(basket,0xffffff,-.009,.105,.098,.108,.09,.006);fold.rotation.x=-.14;printOn(fold,cloth)
const cups=[],sandwiches=[]
for(let d of [-1,1]){
 let g=group(mat,d*.331,.016,.044)
 cyl(g,d>0?0xef8b82:0xf4ad4f,0,.057,0,.042,.112)
 cyl(g,0xfff9e6,0,.114,0,.047,.011)
 cyl(g,cream,0,.02,0,.0425,.006)
 bar(g,blue,V(0,.117,0),V(.012*d,.177,0),.005);bar(g,blue,V(.012*d,.177,0),V(.038*d,.187,0),.005)
 g.scale.setScalar(.8);cups.push(g)
 g.userData.home=g.position.clone()
}
const dish=group(mat,0,.021,.216)
cyl(dish,0xb57136,0,0,0,.133,.017);ring(dish,0xe6a255,0,.01,0,.131,.007).rotation.x=PI/2
for(let j of [-1,1]){let g=group(dish,.054*j,.012,0);g.rotation.y=j*.52;g.rotation.z=-j*.17;sandwiches.push(g);g.userData.home=g.position.clone()
 ;[0xdb934e,cream,0x7ab546,red,0xffcd55,cream,0xd79146].forEach((c,i)=>wedge(g,c,.007+i*.012,.013))}
const bowl=group(mat,.192,.019,.338)
oval(bowl,0xc78343,0,.032,0,.092,.045,.092);ring(bowl,0xeab278,0,.054,0,.088,.007).rotation.x=PI/2
for(let i=0;i<7;i++){
 let a=i*1.047,g=group(bowl,i===6?0:.052*sin(a),i===6?.095:.072,i===6?0:.052*cos(a));g.rotation.z=.55*cos(a)
 oval(g,i%2?0xec3b35:0xd42627,0,0,0,.028,.034,.028)
 for(let j=0;j<5;j++){let b=j*1.257;oval(g,0x53823b,.011*sin(b),.031,.011*cos(b),.009,.004,.01);oval(g,cream,.026*sin(b),.006*cos(2*b),.026*cos(b),.002,.003,.002)}
}
const bird=group(picnic),chest=group(bird,0,.04,0),head=group(chest,0,.022,.025),wings=[]
oval(chest,0x478bbe,0,0,0,.034,.033,.052);oval(chest,0xffe6a3,0,-.006,.014,.031,.029,.04)
oval(head,0x539dcc,0,0,0,.034,.033,.034);oval(head,0xffeed0,0,-.009,.012,.032,.023,.026)
oval(head,0xf79c30,0,-.005,.041,.009,.022,.009).rotation.x=PI/2
for(let s of [-1,1]){
oval(head,0x202c42,.022*s,.003,.025,.006);oval(head,0xffffff,.024*s,.005,.029,.002)
oval(chest,0x255985,s*.009,.006,-.052,.012,.008,.044).rotation.x=.24
let wing=group(chest,.027*s,.009,-.006);wings.push(wing);oval(wing,0x276e9e,.033*s,0,0,.045,.009,.025)
for(let i=0;i<3;i++)oval(wing,0x529dce,.061*s,0,-.02+i*.015,.03,.006,.009)
oval(bird,0xe99838,s*.012,.012,0,.003,.013,.003);oval(bird,0xe99838,s*.012,.003,.003,.004,.003,.012)}
bird.scale.setScalar(.92)
const berry=bowl.children[7]
function visitor(t){
 const F=(a,b)=>ease(a,b,t),land=F(33.6,35.55),out=F(39.4,41.87),air=1-land+out
 const peck=a=>F(a,a+.28)-F(a+.34,a+.68)
 const bite=peck(35.91)+peck(36.84)+peck(37.72)
 bird.visible=t>=33.6&&t<41.87
 bird.position.set(.105-.99*(1-land)+1.03*out,.077+.424*air+.065*sin(PI*air),.429+.18*air)
 bird.rotation.y=1.62+.49*F(35,35.8)-1.56*F(38.72,39.51)
 chest.rotation.x=.43*bite-.16*air
 head.rotation.x=.32*bite-.14*F(38.35,38.78)
 head.rotation.z=.23*(F(38.36,38.66)-F(39,39.32))
 const flap=1-F(35.34,35.75)+F(39.13,39.6)
 wings.forEach((w,i)=>w.rotation.set(0,(i?1:-1)*1.48*(1-flap),(i?1:-1)*(-.17*(1-flap)+flap*sin(t*34)*.97),'YXZ'))
 berry.scale.setScalar(Math.max(0,1-.3*F(36.17,36.32)-.32*F(37.14,37.3)-.38*F(38,38.14)))
}
const cookies=[biscuit(picnic),biscuit(picnic)]
picnic.traverse(o=>{ o.userData.noMerge=1; o.userData.keep=1; });
function reset(){ for(const c of cups) c.position.copy(c.userData.home); for(const s of sandwiches){ s.position.copy(s.userData.home); s.scale.setScalar(1); } berry.scale.setScalar(1); bird.visible=false; }
return {g:picnic,mat,cups,sandwiches,dish,bowl,berry,bird,cookies,visitor,reset};
}
