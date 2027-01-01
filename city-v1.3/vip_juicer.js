/* 01-01 16:34 家長指定的款式：玻璃壺＋把手＋蓋子＋前面三顆按鈕的果汁機（自己設計，不是照描圖片）。
   底座原點＝檯面上底座中心；壺的原點＝壺底中心，壺嘴朝 +x、把手朝 -x；壺放在底座上 y=BASE_H。 */
import * as THREE from 'three';
export const BL=.88;   // 整台果汁機的大小（01-01：縮小一點，市長的手才在下巴下面）
export const BASE_H=.052, JUG_H=.092, SPOUT=[.056,.090];
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.55,...o});
const glassMat=(o=.30)=>new THREE.MeshStandardMaterial({color:'#dff1f8',transparent:true,opacity:o,roughness:.08,depthWrite:false,side:THREE.DoubleSide});
const add=(p,geo,m,x=0,y=0,z=0)=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.castShadow=!m.transparent; if(m.transparent) o.renderOrder=2; p.add(o); return o; };
const cyl=(a,b,h,n=28,open=false)=>new THREE.CylinderGeometry(a,b,h,n,1,open);
export function makeBlender(color){
  const base=new THREE.Group(), jug=new THREE.Group(), lid=new THREE.Group(), cream=mat('#f6efe0'), mint=mat('#7cc6b4'), grey=mat('#8d9499',{roughness:.35});
  /* 底座：奶油色、下寬上窄，薄荷綠腰帶，前面三顆按鈕 */
  add(base,cyl(.060,.066,.018),cream,0,.011); add(base,cyl(.0605,.0605,.005),mint,0,.0225); add(base,cyl(.046,.059,.021),cream,0,.0345); add(base,cyl(.043,.043,.008),grey,0,.048);
  const panel=add(base,new THREE.BoxGeometry(.060,.013,.006),mat('#ffffff'),0,.0115,.0635); panel.rotation.x=-.3;
  const lamps=[-.019,0,.019].map(x=>{ const m=mat(color,{emissive:new THREE.Color(color),emissiveIntensity:0}); const b=add(base,cyl(.0052,.0052,.006,12),m,x,.0120,.0675); b.rotation.x=Math.PI/2-.3; return m; });
  for(const [x,z] of [[-.045,-.035],[.045,-.035],[-.045,.035],[.045,.035]]) add(base,cyl(.006,.006,.004,10),grey,x,.001,z);
  /* 玻璃壺 */
  add(jug,cyl(.054,.041,JUG_H-.004,28,true),glassMat(),0,JUG_H/2); add(jug,cyl(.041,.041,.005),grey,0,.0025);
  const rim=add(jug,new THREE.TorusGeometry(.054,.0028,8,32),glassMat(.75),0,JUG_H); rim.rotation.x=Math.PI/2;
  for(const a of [.9,2.2,4.05,5.35]){ const r=add(jug,new THREE.BoxGeometry(.005,.062,.005),glassMat(.5),Math.cos(a)*.0475,.048,Math.sin(a)*.0475); r.rotation.y=-a; }
  for(let i=0;i<5;i++) add(jug,new THREE.BoxGeometry(i%2?.008:.014,.0016,.001),mat('#6f7a80'),0,.026+i*.012,.0455+i*.0017);
  const sp=add(jug,new THREE.ConeGeometry(.011,.020,3),glassMat(.7),.055,JUG_H-.009); sp.rotation.set(Math.PI,Math.PI/2,0);
  const H=new THREE.CatmullRomCurve3([[-.049,.078],[-.072,.080],[-.084,.066],[-.083,.044],[-.070,.030],[-.045,.026]].map(([x,y])=>new THREE.Vector3(x,y,0))); add(jug,new THREE.TubeGeometry(H,24,.0062,10),mint);
  const liqM=mat(color,{roughness:.25}), liq=add(jug,new THREE.CylinderGeometry(.0505,.0395,.078,28),liqM,0,.006); liq.geometry.translate(0,.039,0); liq.renderOrder=1;
  const foam=add(jug,cyl(.046,.046,.004),mat(new THREE.Color(color).lerp(new THREE.Color('#fff'),.45)),0,.01);
  const blade=new THREE.Group(); blade.position.y=.010; jug.add(blade); for(const r of [.4,-.4]){ const b=add(blade,new THREE.BoxGeometry(.050,.002,.008),grey); b.rotation.z=r; }
  /* 蓋子：原點＝蓋緣 */
  add(lid,cyl(.057,.057,.007),mint,0,.0035); add(lid,cyl(.036,.053,.009),mint,0,.0115); add(lid,cyl(.018,.021,.010),cream,0,.020);
  const level=u=>{ liq.visible=foam.visible=u>.02; liq.scale.y=Math.max(.02,u); const r=.0395+.011*u; liq.scale.x=liq.scale.z=1; foam.scale.x=foam.scale.z=r/.0475; foam.position.y=.006+.078*u; }; level(0);
  return {base,jug,lid,lamps,blade,level}; }
/* 杯子＋吸管：原點＝杯底；TIP＝吸管口（杯子自己的座標，-z 朝喝的人） */
export const TIP=[0,.104,-.016];
export function makeGlass(color,straw){ const g=new THREE.Group(); const gl=add(g,cyl(.028,.022,.060,20,true),glassMat(.42),0,.030); add(g,cyl(.022,.022,.005,20),glassMat(.7),0,.0025); const r=add(g,new THREE.TorusGeometry(.028,.0016,6,24),glassMat(.8),0,.060); r.rotation.x=Math.PI/2;
  const j=add(g,new THREE.CylinderGeometry(.0262,.0210,.048,20),mat(color,{roughness:.25}),0,.005); j.geometry.translate(0,.024,0); j.renderOrder=1;
  const C=new THREE.CatmullRomCurve3([[0,.008,-.006],[0,.050,.008],[0,.084,.018],[0,.099,.012],TIP].map(v=>new THREE.Vector3(...v))), s=add(g,new THREE.TubeGeometry(C,24,.0030,8),mat(straw));
  g.userData={level:u=>{ j.visible=u>.02; j.scale.y=Math.max(.02,u); },straw:s}; return g; }
/* 盤子、蓋子平常放在檯面上的位置（果園建地座標，y 從兩人腳踩的高度算） */
export const JUICER_AT=[1.17,.306,1.795], PLATE_AT=[1.28,.306,1.785], LID_AT=[1.062,.306,1.785], CUPS_AT=[[1.385,.306,1.790],[1.520,.306,1.790]];
export function makePlate(){ const g=new THREE.Group(), m=mat('#7cc6b4',{side:THREE.DoubleSide}), pr=[[.001,.004],[.030,.004],[.040,.010],[.052,.022],[.054,.021]].map(v=>new THREE.Vector2(...v)); add(g,new THREE.LatheGeometry(pr,28),m); return g; }
/* 平常擺著的一整組：果汁機、盤子、兩個空杯子（動作開始時藏起來，換成會動的那一組，位置一樣，所以看不出來） */
export function makeJuiceSet(color,base=JUICER_AT){ const g=new THREE.Group(), K=makeBlender(color), at=(o,p)=>{ o.position.set(p[0]-base[0],p[1]-base[1],p[2]-base[2]); g.add(o); return o; };
  for(const o of [K.base,K.jug,K.lid]) o.scale.setScalar(BL); K.jug.position.y=BASE_H*BL; g.add(K.base,K.jug); at(K.lid,LID_AT); at(makePlate(),PLATE_AT); CUPS_AT.forEach((p,i)=>{ const c=at(makeGlass(color,i?'#f27fa5':'#4f9ad6'),p); c.userData.level(0); }); return g; }
/* ---------- 原本水果攤的改法（家長 16:26、16:33：上層拆掉變檯面；頂棚留著但不要那麼斜、不要遮臉） ----------
   o＝載好的模型，掛在 g 裡（g 原點＝水果攤中心、y=0 是地面）。一塊一塊分開後：下層、木桶、柱子、彩旗不動；頂棚壓平抬高；吊秤跟著上移；上層拿掉。 */
export function restand(o){ const g=o.parent.parent; g.updateWorldMatrix(true,true); const inv=g.matrixWorld.clone().invert(), v=new THREE.Vector3();
  const list=[]; o.traverse(m=>{ if(m.isMesh) list.push(m); });
  for(const m of list){ const src=m.geometry, P=src.attributes.position, M=inv.clone().multiply(m.matrixWorld), back=M.clone().invert(), I=src.index?[...src.index.array]:[...Array(P.count).keys()];
    const ids=new Map(), par=[], id=[], at=[]; const f=a=>{ while(par[a]!==a) a=par[a]=par[par[a]]; return a; };
    for(let i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).applyMatrix4(M); at.push(v.toArray()); const k=at[i].map(n=>Math.round(n*400)).join(); if(!ids.has(k)){ ids.set(k,par.length); par.push(par.length); } id.push(ids.get(k)); }
    for(let i=0;i<I.length;i+=3){ const a=f(id[I[i]]); par[f(id[I[i+1]])]=a; par[f(id[I[i+2]])]=f(a); }
    const B={}; id.forEach((q,i)=>{ const b=B[f(q)]??={a:[9,9,9],b:[-9,-9,-9]}; for(let j=0;j<3;j++){ b.a[j]=Math.min(b.a[j],at[i][j]); b.b[j]=Math.max(b.b[j],at[i][j]); } });
    const kind=b=>{ const lo=b.a[1]-.025, hi=b.b[1]-.025; if(lo<.03&&hi>1.1||lo>1.04||hi<.30) return 'keep'; if(b.b[0]<-.23&&b.b[2]<-.13&&hi<.77&&lo>.3) return 'up'; if(lo>.70&&hi<.79) return 'up'; return lo>.58?'roof':'cut'; };
    const geo=src.clone(), F=new Float32Array(P.count*3), keep=[]; for(let i=0;i<P.count;i++){ v.fromBufferAttribute(P,i).toArray(F,i*3); } const Q=new THREE.BufferAttribute(F,3); geo.setAttribute('position',Q);   /* 原檔座標是壓縮過的整數，超出範圍會被切掉 → 換成一般小數 */ for(const b of Object.values(B)) b.k=kind(b);
    for(let i=0;i<P.count;i++){ const k=B[f(id[i])].k; if(k!=='up'&&k!=='roof') continue; v.fromArray(at[i]); if(k==='up') v.y+=.23; else v.y=1.085-(1.085-v.y)*.24; v.applyMatrix4(back); Q.setXYZ(i,v.x,v.y,v.z); }
    for(let i=0;i<I.length;i+=3) if(B[f(id[I[i]])].k!=='cut') keep.push(I[i],I[i+1],I[i+2]);
    geo.setIndex(keep); geo.computeBoundingBox(); geo.computeBoundingSphere(); m.geometry=geo; const ks=Object.values(B).map(b=>b.k); if(ks.includes('roof')&&!ks.includes('cut')) m.userData.shade=false; } }   // shade=false：頂棚不投影子，站在下面臉才不會暗暗的
