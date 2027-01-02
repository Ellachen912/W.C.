/* 01-02 家長：茶席（參考家長給的茶席照片，自己設計）。模型（s2_farm2.js）和動作（vip_tea.js）共用同一份，一開始就放在桌上，喝茶時接手不會跳。
   座標＝桌子中心；人坐在桌子後面（-z），鏡頭在前面（+z）。只有兩個杯子。 */
import * as THREE from 'three';
const {PI,sin,cos}=Math, mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.8,...o});
export const put=(p,g,m,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(g,m); o.position.set(x,y,z); o.castShadow=o.receiveShadow=true; p.add(o); return o; };
export const ring=(p,r,w,m,y)=>{ const o=put(p,new THREE.TorusGeometry(r,w,6,30),m,0,y); o.rotation.x=PI/2; return o; };
const lathe=(L,n=30)=>new THREE.LatheGeometry(L.map(a=>new THREE.Vector2(...a)),n);
const china=()=>new THREE.MeshPhysicalMaterial({color:'#fbfaf5',roughness:.16,clearcoat:1,clearcoatRoughness:.06,side:THREE.DoubleSide,emissive:'#fff6ea',emissiveIntensity:.05});
/* 01-02 20:00～20:04 家長：茶壺平常放前面，要用才拉過來（WP＝泡茶的位置），用完推回去；茶葉先裝到圓圓的小罐子（茶荷 jar）再遞給市長（JR＝市長用完放的地方）；
   爐子做高，熱水壺本來就在高處；兩個茶點排在同一條線；紅茶罐（can）由 Avery 捧過來，一直放在她那邊 */
export const MAT=.0045, REST={pot:[.235,-.080],ket:[.350,-.195],can:[-.300,-.180],lid:[-.325,-.108],jar:[-.200,-.185],jr:[.064,-.100],wp:[.205,-.168],cup:{m:[.060,-.158],a:[-.045,-.158]},cake:{m:[.125,-.100],a:[-.125,-.100]}};
export const TEA_TABLE=[2.20,.15], STOOL={dx:{m:.200,a:-.190},dz:-.315,y:.13}, KET_Y=.072, POT_S=.84;
export function pot(c,big){ const g=new THREE.Group(), m=mat(c,{roughness:.42}); const b=put(g,new THREE.SphereGeometry(.044,26,18),m,0,.036); b.scale.set(1,.84,1); ring(g,.026,.004,m,.003); const s=put(g,new THREE.CylinderGeometry(.006,.011,.046,12),m,-.054,.046); s.rotation.z=.95; const h=put(g,new THREE.TorusGeometry(.023,.0055,8,20),m,.050,.040); h.scale.y=1.1;
  const lid=new THREE.Group(), l=put(lid,new THREE.SphereGeometry(.024,18,8,0,PI*2,0,PI/2),m); l.scale.y=.45; put(lid,new THREE.SphereGeometry(.007,10,8),m,0,.014); if(big){ const H=put(g,new THREE.TorusGeometry(.040,.005,8,22,PI),mat('#6b4a2e'),0,.066); H.scale.y=.9; } return {g,lid}; }
export const mkPot=()=>{ const p=pot('#9a4a30'); p.g.scale.setScalar(POT_S); p.lid.scale.setScalar(POT_S); return p; };
/* 大熱水壺：黑鐵壺，肚子大、有顆粒、提把在上面（和小茶壺一看就不一樣）。壺嘴口在 KSP */
export const KSP=[-.094,.074];
export function mkKettle(){ const g=new THREE.Group(), m=mat('#33353a',{roughness:.55,metalness:.25}), b=mat('#8a6a42'); put(g,lathe([[.002,0],[.034,0],[.052,.012],[.062,.030],[.060,.048],[.046,.062],[.026,.068],[.002,.068]],34),m);
  for(let k=0;k<2;k++) for(let i=0;i<18;i++){ const a=(i+k*.5)*PI/9, o=put(g,new THREE.SphereGeometry(.0028,6,5),m,sin(a)*(k?.0575:.0615),k?.050:.036,cos(a)*(k?.0575:.0615)); o.castShadow=false; }
  const s=put(g,new THREE.CylinderGeometry(.0075,.014,.056,12),m,-.074,.056); s.rotation.z=.86; const h=put(g,new THREE.TorusGeometry(.050,.0055,8,26,PI),b,0,.062); h.scale.y=.90; for(const x of [-.050,.050]) put(g,new THREE.SphereGeometry(.008,8,6),m,x,.062);
  const lid=new THREE.Group(); put(lid,new THREE.CylinderGeometry(.025,.027,.007,22),m,0,.002); put(lid,new THREE.SphereGeometry(.0075,10,8),b,0,.011); lid.position.y=.068; g.add(lid); return {g,lid}; }
/* 白瓷杯：有圈足、薄杯口、亮亮的釉 */
export function cupOf(){ const g=new THREE.Group(); put(g,lathe([[.002,.005],[.013,.005],[.0135,0],[.0165,0],[.0165,.005],[.022,.011],[.0265,.022],[.0275,.034],[.0262,.0345],[.0245,.023],[.019,.013],[.002,.009]],36),china()); const tea=put(g,new THREE.CircleGeometry(.0235,24),mat('#c98a3a',{roughness:.12}),0,.026); tea.rotation.x=-PI/2; tea.visible=false; return {g,tea}; }
export function canister(){ const g=new THREE.Group(), red=mat('#b8483a',{roughness:.5}), gold=mat('#e6bd62',{metalness:.3,roughness:.4}); put(g,new THREE.CylinderGeometry(.034,.034,.070,24),red,0,.035); ring(g,.034,.003,gold,.068); ring(g,.034,.003,gold,.004);
  const l=put(g,new THREE.CylinderGeometry(.0345,.0345,.030,22,1,true,-.75,1.5),mat('#fff3d6'),0,.035); l.scale.set(1.012,1,1.012); const lf=put(g,new THREE.SphereGeometry(1,10,8),mat('#5f9448'),0,.035,.0355); lf.rotation.z=.5; lf.scale.set(.005,.011,.002);
  const lid=new THREE.Group(); put(lid,new THREE.CylinderGeometry(.036,.036,.018,24),red,0,.009); put(lid,new THREE.SphereGeometry(.008,10,8),gold,0,.022); return {g,lid}; }
/* 茶荷：白瓷圓圓的小罐，開口，和茶杯同一套 */
export function jarOf(){ const g=new THREE.Group(); put(g,lathe([[.002,.004],[.012,.004],[.0125,0],[.0155,0],[.0165,.003],[.0255,.014],[.0270,.022],[.0235,.032],[.0215,.0345],[.0200,.0335],[.0215,.031],[.0245,.022],[.0225,.014],[.012,.007],[.002,.006]],36),china()); return g; }
/* 茶點：一人一個白瓷小碟，碟上一個花糕（Avery 粉紅、市長淡綠） */
export function cakes(k){ const g=new THREE.Group(); put(g,lathe([[.002,.004],[.022,.004],[.034,.010],[.035,.0085],[.024,0],[.002,0]],32),china());
  const c=new THREE.Group(), pk=mat(k==='m'?'#b9cf7c':'#f3a9b8'); for(let i=0;i<5;i++){ const a=i*PI*.4, o=put(c,new THREE.SphereGeometry(.0108,14,10),pk,sin(a)*.0112,.010,cos(a)*.0112); o.scale.y=.85; } put(c,new THREE.SphereGeometry(.0062,10,8),mat('#f7d774'),0,.018); c.position.set(0,.005,0); g.add(c); return {g,cake:c}; }
/* 桌上可以拿起來的：茶壺、熱水壺、杯子、茶點。動作時整組收起來，換成動作用的同一套 */
export function wareSet(){ const g=new THREE.Group(), at=(o,[x,z],y=MAT)=>{ o.position.set(x,y,z); g.add(o); return o; }, p=mkPot(), k=mkKettle(); at(p.g,REST.pot); at(p.lid,REST.pot,MAT+.070*POT_S); at(k.g,REST.ket,KET_Y); at(jarOf(),REST.jar); for(const w of ['m','a']){ at(cupOf().g,REST.cup[w]); at(cakes(w).g,REST.cake[w]); } return g; }
/* 不會動的佈置：茶巾、壺托、爐子、花瓶和花枝 */
export function dressing(){ const g=new THREE.Group(), clay=mat('#3d332d',{roughness:.6}), wood=mat('#6a4128'); put(g,new THREE.BoxGeometry(.570,.0036,.215),mat('#e6dcc2'),.010,.0018,-.108); for(const z of [-.2085,-.0075]) put(g,new THREE.BoxGeometry(.570,.0040,.006),mat('#b88f62'),.010,.0021,z); for(const x of [-.268,.288]) put(g,new THREE.BoxGeometry(.006,.0040,.215),mat('#b88f62'),x,.0021,-.108);
  put(g,new THREE.BoxGeometry(.104,.0035,.080),wood,REST.pot[0],.0040,REST.pot[1]);
  const [kx,kz]=REST.ket, br=new THREE.Group(); br.position.set(kx,0,kz); g.add(br); put(br,lathe([[.002,0],[.040,0],[.041,.006],[.035,.011],[.034,.020],[.046,.036],[.052,.054],[.052,.064],[.046,.070],[.041,.060],[.002,.050]],30),clay); ring(br,.0525,.0028,mat('#57493f'),.061); const gl=put(br,new THREE.CylinderGeometry(.0515,.0475,.016,14,1,true,-.55,1.1),new THREE.MeshBasicMaterial({color:'#ff9a45'}),0,.045); gl.castShadow=false; for(const a of [-.28,0,.28]){ const q=put(br,new THREE.BoxGeometry(.004,.018,.004),clay,sin(a)*.0505,.045,cos(a)*.0505); q.rotation.y=a; }
  const v=new THREE.Group(); v.position.set(-.415,0,-.020); g.add(v); put(v,lathe([[.002,0],[.018,0],[.027,.022],[.027,.045],[.012,.074],[.011,.086],[.015,.092],[.012,.092],[.009,.084]],24),mat('#4a3c33',{roughness:.5}));
  const br1=[[0,.085,0],[-.012,.14,.004],[.006,.19,0],[-.010,.255,.006]], br2=[[-.003,.155,.002],[-.040,.19,.010],[-.055,.235,.012]], br3=[[.004,.185,0],[.036,.215,.004],[.048,.245,0]], bark=mat('#5b4331'), T=(L,r)=>put(v,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L.map(a=>new THREE.Vector3(...a))),14,r,6),bark); T(br1,.0035); T(br2,.0024); T(br3,.0024);
  const pet=mat('#fff4f1'), yc=mat('#f2c14e'); for(const [x,y,z,s] of [[-.010,.255,.006,1],[-.055,.235,.012,1],[.048,.245,0,1],[-.036,.187,.014,.9],[.008,.196,.006,.8],[.030,.210,.008,.75],[-.010,.150,.008,.75]]){ const f=new THREE.Group(); f.position.set(x,y,z); f.rotation.set(.9,x*20,0); f.scale.setScalar(s); v.add(f); for(let i=0;i<5;i++){ const a=i*PI*.4, o=put(f,new THREE.SphereGeometry(.0062,8,6),pet,sin(a)*.0066,0,cos(a)*.0066); o.scale.y=.45; } put(f,new THREE.SphereGeometry(.0034,8,6),yc,0,.002); } return g; }
/* 圓鼓椅：整張原木色（01-02 19:06 家長：不要一粉一藍）；高 STOOL.y */
export function stool(c='#b98a58'){ const g=new THREE.Group(), w=mat('#9a6a3e'), d=mat('#6e4627'); put(g,lathe([[.002,0],[.056,0],[.060,.006],[.071,.035],[.074,.055],[.071,.078],[.062,.104],[.002,.106]],32),w); ring(g,.0615,.004,d,.008); ring(g,.066,.004,d,.098); for(let i=0;i<8;i++){ const a=i*PI/4, o=put(g,new THREE.SphereGeometry(.0055,8,6),mat('#e0b860'),sin(a)*.068,.088,cos(a)*.068); } const s=put(g,new THREE.SphereGeometry(1,28,14),mat(c),0,.112); s.scale.set(.066,.018,.066); ring(g,.064,.0035,d,.111); ring(g,.040,.0012,mat('#a47546'),.1285); ring(g,.020,.0012,mat('#a47546'),.1300); return g; }
