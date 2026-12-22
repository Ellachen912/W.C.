/* Winston City 4 污水處理廠 Lv1–5：灰藍牆＋石板藍屋頂、圓形沉澱池和會轉的刮泥橋（每一級都看得出是污水處理廠）。
   一級比一級高、往智慧化發展（家長 2026-11-11 12:17 定方向，不要無人機和機器人）：
   Lv1 控制房＋沉澱池＋乾淨水池＋放流管 → Lv2 兩層樓攔污柵機房＋沉砂池＋水質感測器 → Lv3 冒泡泡的曝氣池＋鼓風機房
   → Lv4 兩顆蛋形消化槽（沼氣發電、頂燈）＋屋頂太陽能板 → Lv5 智慧控制塔（亮燈帶，全場最高）＋膜過濾塔＋紫色再生水管。
   污水處理廠在西南河口，南邊是海。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, hip, glassMat, tree, bush, lamp, spinners, shade, wallMat } from './lib.js';
import { SEWAGE, waterTop, pool, block, win, door, beam, solar, rotors } from './stage1.js';
import { kit, IND } from './s1_kit.js';
import { vaultRoof, pavilion, meadow, flat, walk, ringRail, reeds, CLEAR, grassM, dot } from './plant_kit.js?v=1222c';
import { bed, flowerHedge, koi } from './flowers.js?v=1222d';
import { flatRoof, corners, plinth, hood, lintel, wallText, vent } from './trim_kit.js?v=1222';
const WHITE='#fbfaf6', P=SEWAGE, PURPLE='#9b72d0';
export const sewBlink=[];                 // 會閃的指示燈（遊戲迴圈裡讓它們亮暗）
const led=(c,hex)=>mat(c,{emissive:hex,emissiveIntensity:.8});
function sensor(x,z){                     // 水質感測器：藍色小柱子＋綠燈
  cyl(.05,.06,.5,P.roof,x,0,z,10); rbox(.16,.12,.1,WHITE,x,.42,z,.02); sewBlink.push(sphere(.04,led('#5bdc6a',0x3cff5a),x,.6,z));
}
function screenHouse(x,z){                // Lv2 兩層樓攔污柵機房（平屋頂）＋前面的沉砂池
  const t=block(x,z,1.0,.9,1.45,P.wall,{base:'#9fb0c4'}); const rt=flatRoof(x,z,1.0,.9,t-.1,WHITE,P.roof,{out:.1,up:.14});
  /* 12-22 收邊：三間小房子原本長得一樣 → 這間加深藍樓層帶、轉角壁柱、屋頂機房和通風機 */
  corners(x,z,1.0,.9,.16,1.4,'#eef1f5',.1); plinth(x,z,1.0,.9,.16,P.roof,.1); rbox(1.05,.1,.95,P.roof,x,.79,z,.006);
  rbox(.98,.05,.88,GR(),x,rt-.02,z,.006); { const b=FB, y=rt+.03;   // 屋頂花園：後排薰衣草、中間鬱金香、前排雛菊，兩角灌木
    for(let i=0;i<9;i++) b.lavender(x-.36+i*.09,y,z-.30+.02*(i%2),{h:.2}); for(let i=0;i<6;i++) b.tulip(x-.34+i*.136,y,z-.09+.03*(i%2),{h:.15,c:['#ef5a5f','#ffc93c','#f58fb4'][i%3],base:['#ffd9a0','#ff9d3c','#fff0f4'][i%3]}); for(let i=0;i<7;i++) b.daisy(x-.36+i*.12,y,z+.13+.04*(i%2),{h:.09}); for(let i=0;i<8;i++) b.tuft(x-.37+i*.105,y,z+.02+.05*(i%2),{s:.6,n:4}); b.bush(x-.33,y,z+.30,.10,{c:['#ff8fb0','#ffffff'],n:4,leaves:34}); b.bush(x+.33,y,z+.30,.10,{c:['#ffffff','#ff8fb0'],n:4,leaves:34}); }
  hood(x-.25,.7,z+.455,.28,P.roof,0,null); for(const dx of [-.22,.22]){ lintel(x+dx,1.31,z+.455,.26,WHITE); for(const y of [.36,.98]) win(x+dx,y,z-.455,.26,.3,Math.PI); } win(x+.505,.98,z,.26,.3,Math.PI/2);
  rbox(1.06,.06,.96,WHITE,x,.86,z,.02);
  door(x-.25,.16,z+.455,.28,.5,P.roof); win(x+.22,.36,z+.455,.26,.3); win(x-.22,.98,z+.455,.26,.3); win(x+.22,.98,z+.455,.26,.3);
  win(x-.505,.98,z,.26,.3,-Math.PI/2);
  // 沉砂池：長長的水道，砂色的水；入口一排灰色攔污柵
  const cz=z+1.0; rbox(1.5,.28,.45,'#e6eaee',x-.1,0,cz,.03); rbox(1.38,.02,.33,mat('#c9b98a',{roughness:.3}),x-.1,.27,cz,.006);
  for(let i=0;i<7;i++) rbox(.02,.34,.02,'#7b8191',x+.5-i*.045,.1,cz,.004); rbox(.36,.04,.06,'#7b8191',x+.38,.44,cz,.006);
  beam([x+.7,.2,cz],[x+1.2,.2,cz],.08,P.roof,12);            // 從城市流進來的污水管
  return t;
}
function aeration(cx,cz,w,d){             // Lv3 曝氣池：長方形，水面一直冒泡泡
  rbox(w,.32,d,'#e6eaee',cx,0,cz,.04); rbox(w-.14,.02,d-.14,mat('#93a86a',{roughness:.25}),cx,.31,cz,.006);
  rbox(.05,.06,d-.1,'#dfe4e8',cx,.3,cz,.006);
  const bm=new THREE.MeshStandardMaterial({color:'#ffffff',roughness:.3});
  for(let i=0;i<40;i++){ const a=((i%10)+.5+.35*Math.sin(i*12.9898))/10, b=((Math.floor(i/10))+.5+.35*Math.sin(i*78.233))/4; const bb=dot(.05+.05*((i*.37)%1),bm,cx-w/2+.14+a*(w-.28),.33,cz-d/2+.12+b*(d-.24)); bb.scale.y=.6; }
}
function blowerHouse(x,z,tx,tz){         // Lv3 鼓風機房：一層小樓＋兩根大風管接到曝氣池
  const t=block(x,z,.85,.7,.75,P.wall,{base:'#9fb0c4'}); flatRoof(x,z,.85,.7,t-.1,WHITE,P.roof,{out:.08,up:.05});
  corners(x,z,.85,.7,.16,.7,'#eef1f5',.09); plinth(x,z,.85,.7,.16,P.roof,.08); hood(x-.15,.66,z+.355,.26,P.roof,0,null,.2);
  { const f=add(new THREE.Mesh(new THREE.CylinderGeometry(.17,.17,.05,24),mat('#eef1f5'))); f.rotation.x=Math.PI/2; f.position.set(x,.56,z-.36); const f2=add(new THREE.Mesh(new THREE.CylinderGeometry(.13,.13,.06,24),mat('#59677c'))); f2.rotation.x=Math.PI/2; f2.position.set(x,.56,z-.36); for(let k=0;k<4;k++){ const b=rbox(.05,.22,.02,'#aeb9c8',x,.45,z-.395,.005); b.rotation.z=k*Math.PI/4; } }   // 背面大排風扇
  door(x-.15,.16,z+.355,.26,.46,P.roof); { const g=new THREE.Group(); g.position.set(x+.2,.5,z+.37); ROOT.add(g); const o=add(new THREE.Mesh(new THREE.TorusGeometry(.17,.03,8,28),mat('#f3f5f8')),g); void o; const bk=add(new THREE.Mesh(new THREE.CircleGeometry(.165,28),mat('#3c4a5e')),g); bk.position.z=-.005; const f=new THREE.Group(); f.position.z=.02; g.add(f); rotors.push(f); for(let k=0;k<4;k++){ const a=new THREE.Group(); a.rotation.z=k*Math.PI/2; f.add(a); rbox(.075,.14,.012,'#9fd0f0',.02,.015,0,.004,a); } sphere(.03,'#ffffff',0,0,.01,{},f); }
  for(const dz of [-.15,.15]){ beam([x+.42,.55,z+dz],[x+.7,.55,z+dz],.09,'#8fa3bf',12); beam([x+.7,.55,z+dz],[tx,.42,tz+dz],.09,'#8fa3bf',12); }
  return t;
}
function eggTank(x,z,h=2.2){              // Lv4 蛋形消化槽：銀白色的大蛋，頂上有走道和亮燈
  for(let k=0;k<4;k++){ const a=k/4*Math.PI*2+.4; beam([x+Math.cos(a)*.45,0,z+Math.sin(a)*.45],[x+Math.cos(a)*.3,.6,z+Math.sin(a)*.3],.05,'#9aa3b2',8); }
  cyl(.62,.66,.12,'#c4ccd6',x,0,z,24);
  const e=sphere(.62,mat('#e4e8ef',{metalness:.35,roughness:.35}),x,h*.52,z); e.scale.set(1,h/1.3,1);
  for(const y of [h*.35,h*.7]){ const r=add(new THREE.Mesh(new THREE.TorusGeometry(.6*Math.sin(Math.acos((y-h*.52)/(h*.62/1.3*1.3))||1)||.55,.02,6,32),mat(P.roof))); r.rotation.x=Math.PI/2; r.position.set(x,y,z); }
  for(const [a0,a1,c] of [[1.32,1.82,P.roof],[1.9,2.02,'#7cc46d'],[1.12,1.24,'#7cc46d']]){ const q=add(new THREE.Mesh(new THREE.SphereGeometry(.628,32,8,0,Math.PI*2,a0,a1-a0),mat(c,{roughness:.4}))); q.position.set(x,h*.52,z); q.scale.set(1,h/1.3,1); }
  for(let k=0;k<22;k++){ const t=k/21, y=.35+t*(h*.52+h*.4-.35), v=(y-h*.52)/(.62*h/1.3), rr=.62*Math.sqrt(Math.max(0,1-v*v))+.07, a=t*4.6+.6; const st=rbox(.16,.02,.09,'#f3f5f8',x+Math.cos(a)*rr,y,z+Math.sin(a)*rr,.004); st.rotation.y=-a; if(k%2===0) cyl(.008,.008,.15,'#ffffff',x+Math.cos(a)*(rr+.07),y,z+Math.sin(a)*(rr+.07),5); }
  cyl(.22,.22,.1,P.roof,x,h*.52+h*.47,z,16); sewBlink.push(sphere(.07,led('#ffd23a',0xffc21a),x,h+.12,z));
  return h+.1;
}
function controlTower(x,z){              // Lv5 智慧控制塔：全場最高，三圈亮藍燈帶，頂上玻璃控制室＋天線
  cyl(.6,.66,.2,'#c4ccd6',x,0,z,28);
  cyl(.38,.46,2.7,P.wall,x,.2,z,28);
  for(const y of [.8,1.6,2.4]){ const r=add(new THREE.Mesh(new THREE.TorusGeometry(.44-(y/2.7)*.07,.03,8,36),led('#7fe0ff',0x30c8ff))); r.rotation.x=Math.PI/2; r.position.set(x,y,z); }
  for(let k=0;k<6;k++){ const a=k/6*Math.PI*2; const w=add(new THREE.Mesh(new THREE.PlaneGeometry(.12,.5),glassMat)); w.position.set(x+Math.sin(a)*.43,1.25,z+Math.cos(a)*.43); w.rotation.y=a; }
  cyl(.62,.5,.14,WHITE,x,2.9,z,28); cyl(.55,.55,.5,mat('#bfe6f5',{roughness:.1,transparent:true,opacity:.6}),x,3.04,z,28);
  cyl(.64,.6,.1,P.roof,x,3.54,z,28); cyl(.02,.02,.6,'#9aa3b2',x,3.64,z,6); sewBlink.push(sphere(.05,led('#ff6b6b',0xff3030),x,4.26,z));
}
function membraneTower(x,z){             // Lv5 膜過濾塔：透明外殼，裡面一排白色膜管，做出再生水
  cyl(.42,.45,.14,'#c4ccd6',x,0,z,24);
  for(let i=0;i<7;i++){ const a=i/7*Math.PI*2; cyl(.05,.05,1.5,'#f4f4f0',x+Math.cos(a)*.18,.14,z+Math.sin(a)*.18,10); }
  cyl(.08,.08,1.5,mat(PURPLE,{roughness:.3}),x,.14,z,10);
  cyl(.36,.36,1.55,mat('#e4f6fb',{roughness:.05,transparent:true,opacity:.3}),x,.14,z,24);
  cyl(.4,.38,.1,PURPLE,x,1.69,z,24); const d=add(new THREE.Mesh(new THREE.SphereGeometry(.38,24,10,0,Math.PI*2,0,Math.PI/2),mat(P.wall))); d.position.set(x,1.79,z); d.scale.y=.4;
}
/* 12-22 新版（家長：上一版改得不明顯）：會長草的綠屋頂控制房、有錦鯉和蘆葦的生態池、草地步道——看得出「髒水變乾淨、魚住得很開心」 */
let FB=null;   // 這一座的花（flowers.js，全部併成一個模型）
let _gr=null; const GR=()=>_gr||(_gr=grassM(1));
function ecoHouse(lv){ const cx=-1.35, cz=-1.25, W=1.5, D=1.1, H=lv>=4?1.35:1.05, zf=cz+D/2, T=.16+H;
  rbox(W+.16,.16,D+.16,'#8fa0b5',cx,0,cz,.03); rbox(W,H,D,wallMat(P.wall,W,H),cx,.16,cz,.03); rbox(W+.05,.14,D+.05,P.roof,cx,.16,cz,.006); corners(cx,cz,W,D,.16,H,'#f3f5f8',.12);
  // 正面：門兩邊整面落地玻璃，看得到裡面的控制螢幕
  for(const s of [-1,1]){ rbox(.46,H-.34,.05,'#f3f5f8',cx+s*.45,.34,zf,.006); const g=rbox(.38,H-.42,.03,'#2d4460',cx+s*.45,.38,zf+.02,.008); g.material=mat('#33506f',{roughness:.2}); for(let i=0;i<2;i++) for(let j=0;j<2;j++) rbox(.13,.12,.015,mat(['#7fe0ff','#8ff0b0','#ffd76a','#7fe0ff'][i*2+j],{emissive:new THREE.Color(['#30c8ff','#3cdc7a','#e0a020','#30c8ff'][i*2+j]),emissiveIntensity:.5}),cx+s*.45-.085+i*.17,.46+j*.2,zf+.036,.004); rbox(.03,H-.42,.05,'#f3f5f8',cx+s*.45,.38,zf+.025,.005); }
  door(cx,.16,zf+.01,.34,.62,P.roof); hood(cx,.84,zf+.01,.4,P.roof,0,null);
  for(const x of [-.45,0,.45]){ win(cx+x,.48,cz-D/2-.01,.28,.36,Math.PI); lintel(cx+x,.88,cz-D/2-.01,.28,WHITE,Math.PI); } for(const s of [-1,1]) win(cx+s*(W/2+.01),.48,cz,.34,.36,s*Math.PI/2);
  // 綠屋頂：大圓弧、長滿草、小花；深藍邊
  vaultRoof(cx,cz,W+.36,D+.34,T,.5,'#8fcf72',{axis:'x',ribs:1,edge:P.roof,end:'#c3d2e3',thick:.11,map:GR()});
  { const b=FB, S=(D+.34)/2, RR=(S*S+.25)/1, top=v=>Math.sqrt((RR+.11)**2-(v*S)**2)-RR+.5;   // 屋頂草原：一叢叢雛菊、波斯菊、薰衣草，中間有草
    for(let i=0;i<46;i++){ const u=((.5+i*.569840)%1*2-1)*.94, v=Math.sin(((.5+i*.754878)%1*1.86-.88)*Math.asin(S/RR))*(RR+.11)/S;   // 照圓弧平均撒，前面斜坡也有花
      if(lv>=3&&Math.abs(Math.abs(cx+u*(W/2+.06)-cx)-.42)<.16&&Math.abs(v)<.32) continue; const x=cx+u*(W/2+.06), z=cz+v*S, y=T+top(v)-.008, k=i%5;
      if(k===0){ b.cosmos(x,y,z,{s:1.05,h:.13}); b.cosmos(x+.07,y,z+.04,{s:.9,h:.10,c:'#ffd0e0',base:'#f07fa8'}); } else if(k===1){ b.daisy(x,y,z,{s:1.1,h:.10}); b.daisy(x-.07,y,z+.05,{s:.95,h:.08}); b.daisy(x+.05,y,z+.08,{s:.85,h:.07}); } else if(k===2){ for(const q of [-.04,0,.045]) b.lavender(x+q,y,z+q*.6,{s:.95,h:.15}); } else if(k===3) b.daisy(x,y,z,{s:1.05,h:.10,c:'#ffd24d',base:'#ff9d3c',eye:'#8a5426',n:13}); else b.tuft(x,y,z,{s:.9}); b.tuft(x+.05,y,z-.05,{s:.7,n:4}); } }
  if(lv>=3) for(const s of [-1,1]){ const g=cyl(.13,.15,.16,'#f3f5f8',cx+s*.42,T+.55,cz,20); void g; const d=add(new THREE.Mesh(new THREE.SphereGeometry(.13,18,8,0,Math.PI*2,0,Math.PI/2),CLEAR('#bfe6f5',.75))); d.position.set(cx+s*.42,T+.71,cz); } }
/* 生態池：石頭圍邊、睡蓮、蘆葦、錦鯉游圈圈 */
function ecoPond(x,z,r){ const pts=k=>Array.from({length:9},(_,i)=>{ const a=i/9*Math.PI*2, q=r*k*(1+.1*Math.sin(a*2+.6)+.05*Math.cos(a*3)); return [x+Math.cos(a)*q,z+Math.sin(a)*q*.94]; });
  flat(pts(1.02),mat('#c9bd9f'),.13); flat(pts(.86),mat('#5cc4e2',{roughness:.08,metalness:.1,emissive:0x2a8fb0,emissiveIntensity:.25}),.02,.125);
  for(let i=0;i<20;i++){ const a=i/20*Math.PI*2+.1, q=r*.96*(1+.1*Math.sin(a*2+.6)+.05*Math.cos(a*3)); const s=add(new THREE.Mesh(new THREE.IcosahedronGeometry(.07+.03*((i*7)%4)/4,0),mat(['#d9dbe0','#c3c7cf','#e8e4da','#b5bcc8'][i%4]))); s.position.set(x+Math.cos(a)*q,.14,z+Math.sin(a)*q*.94); s.scale.y=.7; s.rotation.y=i; }
  for(const [dx,dz,k,yw,fl] of [[-.33,-.22,1.15,.4,1],[-.13,-.36,.8,2.2,0],[.31,.27,1.1,4,2],[.40,.02,.75,1,0],[-.42,.06,.7,5,0],[.12,.42,.7,3,0]]){ const X=x+dx*r/.72, Z=z+dz*r/.72; FB.pad(X,.152,Z,.105*k,yw); if(fl) FB.lily(X+.01,.166,Z,{s:1.05,c:fl===1?'#ffd3e4':'#ffffff',base:fl===1?'#ff8db8':'#ffe3ee'}); }
  for(const [dx,dz,t] of [[-.98,-.42,'d'],[-.82,-.68,'c'],[.55,.86,'d'],[.78,.66,'l'],[.2,1.02,'c'],[-.1,1.04,'d'],[-1.08,.02,'l'],[.68,-.78,'d']]){ const X=x+dx*r/.9, Z=z+dz*r/.9; if(t==='d'){ FB.daisy(X,.1,Z); FB.daisy(X+.07,.1,Z+.03,{s:.85,h:.11}); } else if(t==='c'){ FB.cosmos(X,.1,Z); FB.cosmos(X+.06,.1,Z-.04,{s:.9,h:.15,c:'#ffffff',base:'#f7b3cc'}); } else for(const q of [-.04,0,.04]) FB.lavender(X+q,.1,Z+q*.5); FB.tuft(X-.05,.1,Z+.04); }
  for(const [rad,a0,c,sp] of [[.38,0,'#f5863c',1],[.42,2.2,'#ffffff',1],[.3,4.2,'#f04f3e',1]]){ const g=new THREE.Group(); g.position.set(x,.162,z); g.rotation.y=a0; ROOT.add(g); spinners.push(g); const R=rad*r/.72; koi(g,R,-.004,0,c==='#ffffff'?'#f5863c':c,'#ffffff',1.05); void sp; }
  reeds(x-r*.98,z+r*.3,8); reeds(x-r*.55,z+r*.88,7); reeds(x+r*.95,z-r*.35,6); }
/* 白鷺鷥：站在水邊，表示水很乾淨 */
function egret(x,z,ry){ const g=new THREE.Group(); g.position.set(x,.1,z); g.rotation.y=ry; ROOT.add(g); for(const s of [-1,1]) cyl(.006,.006,.17,'#4d4a4a',s*.022,0,0,5,g); const b=sphere(.06,'#ffffff',0,.21,0,{},g); b.scale.set(.75,.8,1.45); const n=cyl(.014,.022,.15,'#ffffff',0,.23,.07,8,g); n.rotation.x=.25; sphere(.03,'#ffffff',0,.39,.09,{},g); const k=add(new THREE.Mesh(new THREE.ConeGeometry(.009,.08,6),mat('#f2b53c')),g); k.rotation.x=Math.PI/2; k.position.set(0,.387,.15); }
function grounds(lv){ meadow([[-2.0,1.85],[-1.95,.75],[-1.35,.12],[-.3,.05],[.15,.75],[-.05,1.6],[-.9,1.75]]); meadow([[-.45,-2.9],[.8,-2.75],[2.1,-2.2],[1.9,-1.7],[.4,-2.1],[-.4,-2.0]]); meadow([[1.7,2.0],[2.8,1.9],[2.6,2.35],[1.75,2.55]]);
  walk([[-3.1,2.35],[-3.0,1.6],[-2.25,.8],[-1.95,.4],[-1.5,.0],[-1.35,-.62]],.4,'#e9edf3','#9fb0c6'); flowerHedge(FB,-2.02,-.55,-1.72,-.55,['#ff8fb0','#ffffff']); flowerHedge(FB,-.98,-.55,-.68,-.55,['#ffffff','#ff8fb0']);
  flowerHedge(FB,-.2,-2.55,1.0,-2.55,['#ffffff','#ff8fb0','#ffd9e4']); for(let i=0;i<9;i++) FB[i%3===1?'cosmos':'daisy'](-.2+i*.15,.1,-2.32+.05*(i%2),i%3===2?{c:'#ffd24d',base:'#ff9d3c',eye:'#8a5426'}:{});
  if(lv>=3) for(let i=0;i<8;i++) FB.tulip(1.85+i*.1,.1,2.12+.07*(i%2),{c:['#ef5a5f','#ffc93c','#f58fb4','#ffffff'][i%4],base:['#ffd9a0','#ff9d3c','#fff0f4','#e6f2c4'][i%4]}); }
export function sewage(lv){ FB=bed(7); sewageBody(lv); FB.done(); FB=null; }
function sewageBody(lv){
  grounds(lv); ecoHouse(lv);
  // 沉澱池＋會轉的刮泥橋
  const dx=.75, dz=-.85, r=1.05;
  const h=pool(dx,dz,r,mat(P.dirty,{roughness:.3}),'#e6eaee',.36); cyl(r+.045,r+.045,.2,P.roof,dx,.05,dz,48); ringRail(dx,dz,r-.02,h+.04,'#ffffff',26,.17);
  for(let k=0;k<44;k++){ const a=k/44*Math.PI*2; rbox(.05,.05,.02,'#ffffff',dx+Math.cos(a)*(r-.13),h+.005,dz+Math.sin(a)*(r-.13),.003).rotation.y=-a+Math.PI/2; }
  cyl(.12,.12,.2,'#e6eaee',dx,h-.05,dz,16);
  const br=new THREE.Group(); br.position.set(dx,h+.15,dz); ROOT.add(br); spinners.push(br);
  rbox(r*2-.1,.06,.16,P.roof,0,0,0,.02,br); rbox(r*2-.1,.04,.03,'#f2c230',0,.12,.07,.01,br); rbox(r*2-.1,.04,.03,'#f2c230',0,.12,-.07,.01,br);
  // 乾淨水池＋放流管（往南邊海裡）
  ecoPond(-.95,.88,.74); egret(-.42,1.42,-2.4); if(lv>=3) egret(-1.55,1.3,1.2);
  beam([-.35,.22,.42],[.12,.22,-.12],.06,P.roof,10);
  beam([-1.6,.15,1.15],[-2.9,.15,1.75],.08,P.roof,12);
  // Lv2：攔污柵機房＋沉砂池、水質感測器
  if(lv>=2){ screenHouse(2.4,.95); for(const [x,z] of [[2.15,-.55],[-.05,.35],[-1.75,.4]]) sensor(x,z); }
  // Lv3：曝氣池＋鼓風機房
  if(lv>=3){ aeration(.45,2.3,1.9,.85); const t=blowerHouse(-1.45,2.35,-.5,2.3); if(lv>=4) kit(IND('solar-panel-landscape-group'),-1.45,2.35,{w:.85,y0:t+.02,rot:Math.PI}); }   // Kenney 太陽能板
  // Lv4：兩顆蛋形消化槽
  if(lv>=4){ eggTank(-2.75,-.35,2.3); eggTank(-2.5,-1.6,2.0); beam([-2.7,2.3,-.35],[-2.5,2.0,-1.6],.04,'#9aa3b2',6); beam([-2.2,.3,-.6],[-2.05,.3,-1.0],.06,P.roof,10); }
  // Lv5：智慧控制塔、膜過濾塔、紫色再生水管（送回城市澆花、洗街道）
  if(lv>=5){ controlTower(2.35,-1.2); membraneTower(1.55,-2.25);
    beam([1.95,.35,-2.1],[2.5,.35,-2.1],.08,PURPLE,12); beam([2.5,.35,-2.1],[2.5,.35,2.0],.08,PURPLE,12);   // 12-06：再生水管往內移（原本 x 3.3 壓到人行道）
    for(let z=-1.8;z<2.0;z+=.7) rbox(.18,.28,.1,'#cfd6dc',2.5,0,z,.02); }
  if(lv<2) tree(1.95,1.4,.75);
  if(lv>=2&&lv<5) tree(2.6,-1.9,.7);
}
export const SEWAGE_MAP=[0,1,3,5];   // 家長 2026-11-11 12:41 改成 3 級：新 Lv1＝舊 Lv1、新 Lv2＝舊 Lv3、新 Lv3＝舊 Lv5
export const SEWAGE_LV=[1,2,3].map(l=>['sewage'+(l>1?l:''),'污水處理廠 Lv'+l,()=>sewage(SEWAGE_MAP[l]),'whole']);
