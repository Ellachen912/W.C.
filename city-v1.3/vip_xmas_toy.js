/* 12-23 家長：聖誕禮物還是小兔子，但不要原本那隻 → 重新設計：淺灰藍色的小兔子，一隻耳朵站著、一隻耳朵折下來，穿紅色小毛衣（胸口一片雪花），圓圓的白尾巴。自己設計的。 */
import * as THREE from 'three';
export function makeLop(){
  const g=new THREE.Group(), M=(c,r=.95,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}), fur=M('#b9c6d8'), cream=M('#ffffff'), ink=M('#2d2a3a',.3), nose=M('#ee7f95'), red=M('#d0383f'), knit=M('#fff4e2'), blush=M('#f7a9b4'), inner=M('#f6bcc6');
  const geo=new THREE.SphereGeometry(1,28,20), put=(p,m,x,y,z,a,b=a,c=a,r=[0,0,0])=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.scale.set(a,b,c); o.rotation.set(...r); p.add(o); return o; }, grp=(p,x,y,z)=>{ const q=new THREE.Group(); q.position.set(x,y,z); p.add(q); return q; };
  /* 身體：紅毛衣，下襬和領口是米白羅紋 */
  put(g,fur,0,.032,0,.036,.032,.032); put(g,red,0,.046,0,.0385,.032,.0345); const ring=(y,r,t,m)=>{ const o=new THREE.Mesh(new THREE.TorusGeometry(r,t,12,32),m); o.position.y=y; o.rotation.x=Math.PI/2; o.scale.y=.90; g.add(o); return o; }; ring(.026,.0335,.0062,knit); ring(.0745,.0225,.0062,knit); put(g,cream,0,.030,-.034,.0165);
  { const f=new THREE.Group(); f.position.set(0,.049,.0345); f.rotation.x=-.05; g.add(f); for(let i=0;i<3;i++){ const b=new THREE.Mesh(new THREE.BoxGeometry(.0028,.021,.0022),knit); b.rotation.z=i*Math.PI/3; f.add(b); } for(let i=0;i<6;i++) put(f,knit,.0105*Math.sin(i*Math.PI/3),.0105*Math.cos(i*Math.PI/3),0,.0021,.0021,.0016); }
  const feet=[1,-1].map(s=>{ const f=grp(g,s*.022,.011,.012); put(f,fur,0,0,.008,.0155,.012,.022); put(f,inner,0,.001,.0275,.0085,.0075,.004); return f; });
  const arms=[1,-1].map(s=>{ const a=grp(g,s*.032,.062,.004); put(a,red,s*.008,-.010,.005,.0125,.018,.0125,[0,0,s*.45]); put(a,cream,s*.0145,-.026,.008,.0098); return a; });
  const head=grp(g,0,.080,0); put(head,fur,0,.030,0,.043,.038,.039); put(head,cream,0,.019,.022,.024,.0175,.0195); put(head,cream,0,.048,.031,.0075,.014,.007,[-.35,0,0]);
  for(const s of [1,-1]){ put(head,ink,s*.0185,.034,.0350,.0056,.0070,.0036); put(head,cream,s*.0168,.0372,.0382,.0020,.0020,.0011); put(head,cream,s*.0202,.0318,.0383,.0010,.0010,.0007); put(head,blush,s*.030,.021,.0275,.0075,.0048,.003); } put(head,nose,0,.0255,.0415,.0052,.0038,.003);
  for(const s of [1,-1]) put(head,ink,s*.0036,.0172,.0408,.0036,.0011,.0010,[0,0,s*.45]);
  /* 左耳站直、右耳從中間折下來 */
  const ears=[1,-1].map(s=>{ const e=grp(head,s*.0185,.058,-.004); put(e,fur,s*.002,.026,0,.0120,.032,.0085); put(e,inner,s*.002,.026,.0052,.0068,.024,.0048); if(s<0){ e.children.forEach((o,i)=>{ o.position.y=.016; o.scale.y=i?.014:.020; }); put(e,fur,-.012,.029,.004,.0115,.020,.0085,[.25,0,1.75]); put(e,inner,-.013,.0275,.0105,.0066,.0145,.0042,[.25,0,1.75]); } return {e,s}; });
  g.traverse(o=>{ if(o.isMesh) o.castShadow=true; }); return {g,head,arms,feet,ears}; }
/* 想像泡泡裡畫的同一隻（畫布 320×320） */
export function drawLop(g,E2){
  E2(160,226,46,26,'#d0383f'); E2(160,206,34,9,'#fff4e2');
  E2(196,78,17,46,'#93a3ba',.10); E2(196,78,14,43,'#b9c6d8',.10); E2(197,80,7,31,'#f6bcc6',.10);
  E2(122,100,16,24,'#93a3ba',-.1); E2(122,100,13,21,'#b9c6d8',-.1); E2(100,92,28,14,'#93a3ba',.35); E2(100,92,25,11,'#b9c6d8',.35); E2(98,94,16,5.5,'#f6bcc6',.35);
  E2(160,150,60,51,'#93a3ba'); E2(160,150,56.5,47.5,'#b9c6d8'); E2(160,116,8,15,'#fff'); E2(160,171,29,21,'#fff');
  for(const s of [-1,1]){ E2(160+s*24,146,7,9,'#2d2a3a'); E2(160+s*24-2.4,142.5,2.6,3,'#fff'); E2(160+s*40,164,9,5.5,'#f7a9b4'); }
  E2(160,162,7,5,'#ee7f95'); g.strokeStyle='#5b5566'; g.lineWidth=3; g.lineCap='round'; g.beginPath(); g.arc(152,169,8,.1,2.6); g.moveTo(175,170); g.arc(168,169,8,.5,3.0); g.stroke(); }
