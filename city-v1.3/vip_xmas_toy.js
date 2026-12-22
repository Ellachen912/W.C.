/* 12-22 家長：聖誕禮物的小兔子要換一隻，不要和「玩兔子布偶」同一隻。這隻是奶茶色的垂耳兔，圍綠色小圍巾、掛一顆小鈴鐺（自己設計的）。 */
import * as THREE from 'three';
export function makeLop(){
  const g=new THREE.Group(), M=(c,r=.95,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m}), fur=M('#d9a877'), cream=M('#fff1dc'), dark=M('#b98254'), ink=M('#33262a',.3), nose=M('#d8707a'), green=M('#2f8a5b'), white=M('#fff8ea'), gold=M('#f2be4c',.3,.4), blush=M('#f2a08f');
  const geo=new THREE.SphereGeometry(1,28,20), put=(p,m,x,y,z,a,b=a,c=a,r=[0,0,0])=>{ const o=new THREE.Mesh(geo,m); o.position.set(x,y,z); o.scale.set(a,b,c); o.rotation.set(...r); p.add(o); return o; }, grp=(p,x,y,z)=>{ const q=new THREE.Group(); q.position.set(x,y,z); p.add(q); return q; };
  put(g,fur,0,.040,0,.040,.041,.035); put(g,cream,0,.036,.011,.028,.031,.026); put(g,cream,0,.028,-.036,.015);
  const feet=[1,-1].map(s=>{ const f=grp(g,s*.024,.012,.014); put(f,fur,0,0,.008,.016,.013,.022); put(f,cream,0,0,.026,.010,.009,.005); return f; });
  const arms=[1,-1].map(s=>{ const a=grp(g,s*.033,.062,.006); put(a,fur,s*.010,-.014,.006,.012,.021,.012,[0,0,s*.45]); return a; });
  const head=grp(g,0,.078,0); put(head,fur,0,.030,0,.045,.038,.040); put(head,cream,0,.018,.024,.024,.017,.019); put(head,fur,0,.064,.004,.014,.010,.012);
  for(const s of [1,-1]){ put(head,ink,s*.019,.036,.0345,.0050,.0062,.0034); put(head,white,s*.0175,.0385,.0375,.0016,.0016,.0010); put(head,blush,s*.031,.022,.0275,.0075,.0048,.003); } put(head,nose,0,.026,.0425,.0052,.0038,.003);
  /* 垂下來的長耳朵 */
  const ears=[1,-1].map(s=>{ const e=grp(head,s*.034,.052,-.002); put(e,dark,s*.012,-.022,0,.0135,.034,.0095,[0,0,s*.22]); put(e,blush,s*.0145,-.026,.0045,.0072,.022,.0060,[0,0,s*.22]); return {e,s}; });
  const sc=new THREE.Mesh(new THREE.TorusGeometry(.030,.0085,12,30),green); sc.position.y=.075; sc.rotation.x=Math.PI/2; sc.scale.set(1.05,.98,.9); g.add(sc); put(g,green,.014,.058,.033,.0085,.020,.0045,[-.1,0,.2]); put(g,white,.0165,.0455,.0350,.0088,.0034,.0048,[-.1,0,.2]); put(g,gold,-.004,.066,.038,.0072); put(g,ink,-.004,.0635,.0446,.0018,.0012,.0010);
  g.traverse(o=>{ if(o.isMesh) o.castShadow=true; }); return {g,head,arms,feet,ears}; }
/* 想像泡泡裡畫的同一隻（畫布 320×320） */
export function drawLop(g,E2){
  E2(160,206,36,15,'#2f8a5b'); E2(160,150,60,50,'#c08c5c'); E2(160,150,56.5,46.5,'#d9a877');
  for(const s of [-1,1]){ E2(160+s*58,158,17,42,'#a87348',-s*.18); E2(160+s*58,158,14,39,'#b98254',-s*.18); E2(160+s*59,164,7,25,'#f2a08f',-s*.18); }
  E2(160,170,29,21,'#fff1dc'); for(const s of [-1,1]){ E2(160+s*24,144,6.5,8,'#33262a'); E2(160+s*24-2,141,2.3,2.6,'#fff'); E2(160+s*39,163,9,5.5,'#f2a08f'); }
  E2(160,162,7,5,'#d8707a'); g.strokeStyle='#8a5a44'; g.lineWidth=3; g.lineCap='round'; g.beginPath(); g.arc(152,169,8,.1,2.6); g.moveTo(175,170); g.arc(168,169,8,.5,3.0); g.stroke(); E2(160,212,9,9,'#f2be4c'); E2(160,214,2.5,2,'#33262a'); }
