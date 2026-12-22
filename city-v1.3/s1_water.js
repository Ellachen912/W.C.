/* Winston City 2 自來水廠 Lv1–5：白藍牆＋水藍屋頂、大水滴標誌。照真正的淨水步驟長大：
   Lv1 淨水池＋一根細水管 → Lv2 河邊抽水站＋圓筒沉澱槽 → Lv3 兩座透明過濾塔＋水質實驗室＋兩根水管 → Lv4 廠房加蓋二樓、加壓抽水機（會轉、會亮）
   → Lv5 玻璃淨水高塔、小水壩、水資源教室、發光水滴、粗大水管加閥門和流動藍光。（家長 11:51：不要噴泉廣場；12:11：不要水塔；12:11 定稿）
   自來水廠在西北上游，河在建地西邊（x≈-3.7）。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, sphere, mat, hip, prism, glassMat, tree, bush, bench, lamp, shade, drops, ripples, canvasTex, spinners, wallMat } from './lib.js';
import { WATER, waterTop, drop, pool, block, win, door, beam, fence, rotors } from './stage1.js';
import { bed, flowerHedge } from './flowers.js?v=1222f';
import { vaultRoof, pavilion, meadow, flat, walk, ringRail, reeds, CLEAR } from './plant_kit.js?v=1222f';
import { flatRoof, corners, plinth, hood, lintel, wallText, vent } from './trim_kit.js?v=1222';
import { water as waterV1 } from './s1_water_v1.js?v=1222g';
const WHITE='#fbfaf6';
function pumpHouse(x,z){                 // 取水口抽水站：河邊的小房子＋伸進河裡的取水管
  const t=block(x,z,.8,.7,.6,WATER.wall,{base:'#cfd9de'}); vaultRoof(x,z,1.0,.92,t-.02,.3,WATER.main,{axis:'x',ribs:4,end:WATER.wall}); void t;
  door(x+.4+.005,.16,z,.24,.42,WATER.main,Math.PI/2); hood(x+.405,.66,z,.24,WATER.main,Math.PI/2,null,.18);
  corners(x,z,.8,.7,.16,.6,WHITE,.08); plinth(x,z,.8,.7,.16,'#a9c3d2',.07); win(x,.36,z-.355,.24,.24,Math.PI); win(x,.36,z+.355,.22,.24);
  for(let i=0;i<2;i++){ const w=add(new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.12,20),mat('#6d7a88'))); w.rotation.z=Math.PI/2; w.position.set(x+.5,.24+i*.0,z+.2-i*.4); }
  beam([x-.4,.18,z],[x-1.1,.02,z],.07,WATER.main,12);
}
function lab(x,z){                      // 水質實驗室：白色小屋＋屋頂燒瓶標誌
  const t=block(x,z,.95,.7,.65,WHITE,{base:'#d9d6ce',trim:WHITE}); const rt=t+.2; vaultRoof(x,z,1.12,.9,t-.02,.26,WATER.main,{axis:'x',ribs:4,end:WHITE});
  corners(x,z,.95,.7,.16,.62,'#dbe9f0',.08); plinth(x,z,.95,.7,.16,'#a9c3d2',.07); hood(x-.22,.66,z+.355,.24,WATER.main,0,null,.18); lintel(x+.2,.66,z+.355,.24,WATER.main);
  for(const s of [-.22,.22]) win(x+s,.38,z-.355,.24,.24,Math.PI); void rt;
  door(x-.22,.16,z+.355,.24,.42,WATER.main); win(x+.2,.38,z+.355,.24,.22);
  const g=sphere(.14,mat('#bfeefa',{roughness:.1,transparent:true,opacity:.85}),x,t+.44,z); cyl(.04,.05,.18,'#e6f6fb',x,t+.54,z,10); cyl(.1,.13,.08,WHITE,x,t+.26,z,18);
  sphere(.1,mat('#5fc6e8',{roughness:.2}),x,t+.41,z);
}
function dam(x,z){                      // 河上游的小水壩：白色壩體、三道洩洪的白色水花
  rbox(1.7,.9,.45,'#eceae4',x,0,z,.05); rbox(1.8,.1,.55,'#d9d6ce',x,.9,z,.03);
  for(const dx of [-.5,0,.5]){ rbox(.22,.5,.06,'#fbfaf6',x+dx,.3,z+.25,.02);
    const sp=new THREE.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.85,roughness:.6}); [[0,.15,.12],[.05,.08,.1],[-.06,.06,.09]].forEach(([a,b,r])=>sphere(r,sp,x+dx+a,b,z+.4+b)); }
  rbox(1.6,.02,1.4,waterTop(),x,.08,z-.95,.006);               // 壩後面的水
  for(const s of [-1,1]) rbox(.2,.24,.2,'#d9d6ce',x+s*.95,.9,z,.03);
}
function classroom(x,z){ const y=pavilion(x,z,.56,WATER.main,'水資源教室',WATER.main,'#ffffff'); drop(x,y+.1,z,.55,'#ffffff');
  for(const [dx,c] of [[-.25,'#8fd3f0'],[.05,'#3d9ad1'],[.3,'#bfeefa']]) cyl(.07,.07,.24,c,x+dx,.12,z+.1,12); }
function settleCyl(x,z){               // Lv2 高高的圓筒沉澱槽：中間一圈玻璃窗看得到混濁的水
  cyl(.58,.6,.16,'#d9d6ce',x,0,z,28); cyl(.55,.55,1.3,'#eef1f3',x,.16,z,28);
  cyl(.56,.56,.32,mat('#a9c7a3',{roughness:.2,transparent:true,opacity:.9}),x,.55,z,28);
  cyl(.6,.58,.08,WATER.main,x,1.46,z,28); const d=add(new THREE.Mesh(new THREE.SphereGeometry(.55,28,10,0,Math.PI*2,0,Math.PI/2),mat('#eef1f3'))); d.position.set(x,1.54,z); d.scale.y=.3;
  for(let i=0;i<7;i++) rbox(.16,.02,.03,'#9fb3c0',x+.58,.25+i*.18,z,.005); beam([x+.62,.2,z-.06],[x+.62,1.5,z-.06],.012,'#9fb3c0',4); beam([x+.62,.2,z+.06],[x+.62,1.5,z+.06],.012,'#9fb3c0',4);
}
function filterTower(x,z,h=1.6){       // Lv3 透明過濾塔：看得到砂石分層，水一滴一滴往下流
  cyl(.38,.4,.14,'#d9d6ce',x,0,z,24);
  cyl(.3,.3,.3,'#a99a85',x,.14,z,24); cyl(.3,.3,.38,'#e3cf9e',x,.44,z,24); cyl(.3,.3,.5,mat('#7fd0ea',{roughness:.15}),x,.82,z,24);
  cyl(.34,.34,h-.14,mat('#dff6fd',{roughness:.05,transparent:true,opacity:.35}),x,.14,z,24);
  cyl(.37,.37,.08,WATER.main,x,h,z,24); const cap=add(new THREE.Mesh(new THREE.ConeGeometry(.37,.22,24),mat(WATER.main))); cap.position.set(x,h+.19,z);
  for(const y of [.14,h*.5]) { const r=add(new THREE.Mesh(new THREE.TorusGeometry(.345,.02,6,28),mat(WHITE))); r.rotation.x=Math.PI/2; r.position.set(x,y,z); }
  const dm=new THREE.MeshStandardMaterial({color:'#bfeefa',transparent:true,opacity:.85,emissive:0x5bbfe0,emissiveIntensity:.4});
  for(let k=0;k<3;k++){ const dd=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),dm); ROOT.add(dd); dd.position.set(x+(k-1)*.1,1.1-k*.3,z+.22);
    drops.push({d:dd,curve:new THREE.LineCurve3(new THREE.Vector3(x+(k-1)*.1,1.3,z+.22),new THREE.Vector3(x+(k-1)*.1,.5,z+.22)),o:k/3}); }
}
function pressPump(x,z){               // Lv4 加壓抽水機：會轉的藍色輪子＋綠燈紅燈
  rbox(.7,.45,.5,'#dfe4e8',x,0,z,.05); rbox(.72,.06,.52,WATER.main,x,.45,z,.02);
  const g=new THREE.Group(); g.position.set(x-.12,.28,z+.27); ROOT.add(g); rotors.push(g);
  const w=add(new THREE.Mesh(new THREE.TorusGeometry(.15,.03,8,24),mat(WATER.main)),g);
  for(let k=0;k<3;k++){ const sp=rbox(.03,.28,.02,WATER.main,0,-.14,0,.005,g); sp.rotation.z=k/3*Math.PI; }
  blinkers.push(sphere(.04,mat('#5bdc6a',{emissive:0x3cff5a,emissiveIntensity:.8}),x+.18,.36,z+.26)); sphere(.04,mat('#ff6b6b',{emissive:0xff3030,emissiveIntensity:.5}),x+.28,.36,z+.26);
}
function cityPipes(lv){                 // 通往城市的水管：Lv1–2 一根細管 → Lv3–4 兩根 → Lv5 一根粗管＋閥門＋流動的藍光
  const z0=1.55, z1=3.35;
  if(lv<3){ beam([.95,.2,z0],[.95,.2,z1],.06,WATER.main,12); for(let z=z0+.4;z<z1;z+=.7) rbox(.16,.14,.08,'#cfd6dc',.95,0,z,.02); return; }
  if(lv<5){ for(const x of [.82,1.08]) beam([x,.22,z0],[x,.22,z1],.07,WATER.main,12); for(let z=z0+.4;z<z1;z+=.7) rbox(.46,.16,.1,'#cfd6dc',.95,0,z,.02); return; }
  beam([.95,.34,z0],[.95,.34,z1],.15,WATER.main,20);
  beam([.95,.49,z0],[.95,.49,z1],.025,mat('#bff3ff',{emissive:0x40d0ff,emissiveIntensity:.9}),8);
  for(let z=z0+.3;z<z1;z+=.6){ rbox(.36,.22,.12,'#cfd6dc',.95,0,z,.02); const r=add(new THREE.Mesh(new THREE.TorusGeometry(.17,.02,6,24),mat(WHITE))); r.position.set(.95,.34,z); }
  for(const z of [z0+.6,z0+1.5]){ cyl(.025,.025,.2,'#6d7a88',.95,.48,z,6); const vw=add(new THREE.Mesh(new THREE.TorusGeometry(.11,.025,6,20),mat('#e5484d'))); vw.rotation.x=Math.PI/2; vw.position.set(.95,.7,z); }
}
function glassTower(x,z){              // Lv5 玻璃淨水高塔：裡面一根發光的藍色水柱
  cyl(.58,.62,.18,'#d9d6ce',x,0,z,28);
  cyl(.22,.22,2.3,mat('#6fd8ff',{emissive:0x2fb8ff,emissiveIntensity:.55,roughness:.2}),x,.18,z,20);
  cyl(.5,.5,2.3,mat('#dff6fd',{roughness:.05,transparent:true,opacity:.3}),x,.18,z,28);
  for(const y of [.18,.95,1.7,2.45]){ const r=add(new THREE.Mesh(new THREE.TorusGeometry(.5,.03,6,32),mat(WHITE))); r.rotation.x=Math.PI/2; r.position.set(x,y,z); }
  const d=add(new THREE.Mesh(new THREE.SphereGeometry(.5,28,12,0,Math.PI*2,0,Math.PI/2),mat(WATER.main))); d.position.set(x,2.48,z); d.scale.y=.45;
  drop(x,2.78,z,.45,'#ffffff');
}
export const blinkers=[];
/* 12-22 新版廠房（家長：上一版改得不明顯）：海浪屋頂、正面一整面大拱窗（看得到裡面的水）、屋頂上一顆立體大水滴、轉角冒泡泡的玻璃水塔 */
function waveHall(lv){ const P=WATER, cx=-1.0, cz=-.85, W=1.8, D=1.3, H=lv>=4?2.05:1.2, zf=cz+D/2, T=.16+H;
  rbox(W+.2,.16,D+.2,'#b7ccd8',cx,0,cz,.03); rbox(W,H,D,wallMat(P.wall,W,H),cx,.16,cz,.03); rbox(W+.05,.12,D+.05,'#8fb6cc',cx,.16,cz,.006);
  corners(cx,cz,W,D,.16,H,WHITE,.13); if(lv>=4) rbox(W+.09,.08,D+.09,P.main,cx,1.2,cz,.006);
  // 正面大拱窗：外框、水、白窗格；門在拱窗下面正中間
  { const r=.5, y1=H-r-.04, sh=(rr,yy)=>{ const q=new THREE.Shape(); q.moveTo(-rr,0); q.lineTo(rr,0); q.lineTo(rr,yy); q.absarc(0,yy,rr,0,Math.PI,false); q.closePath(); return q; }, g=new THREE.Group(); g.position.set(cx,.16,zf); ROOT.add(g);
    const fr=new THREE.ExtrudeGeometry(sh(r+.09,y1),{depth:.09,bevelEnabled:false}); add(new THREE.Mesh(fr,mat(WHITE)),g).position.z=-.02;
    const wt=canvasTex((c,S)=>{ const q=c.createLinearGradient(0,0,0,S); q.addColorStop(0,'#c9f0fb'); q.addColorStop(.45,'#7fd3ee'); q.addColorStop(1,'#3d9ad1'); c.fillStyle=q; c.fillRect(0,0,S,S); c.strokeStyle='rgba(255,255,255,.55)'; c.lineWidth=5; for(let j=0;j<4;j++){ c.beginPath(); for(let x=0;x<=S;x+=8) c[x?'lineTo':'moveTo'](x,S*(.42+j*.14)+Math.sin(x/S*Math.PI*4+j)*9); c.stroke(); } c.fillStyle='rgba(255,255,255,.6)'; [[.2,.8],[.27,.66],[.74,.86],[.8,.6],[.68,.5],[.35,.5]].forEach(([x,y],i)=>{ c.beginPath(); c.arc(x*S,y*S,5+i%3*3,0,7); c.fill(); }); },256);
    const gg=new THREE.ShapeGeometry(sh(r,y1)), uv=gg.attributes.uv, pp=gg.attributes.position; for(let i=0;i<uv.count;i++) uv.setXY(i,(pp.getX(i)+r)/(2*r),pp.getY(i)/(y1+r));
    const gl=add(new THREE.Mesh(gg,new THREE.MeshStandardMaterial({map:wt,emissiveMap:wt,emissive:0xffffff,emissiveIntensity:lv>=5?.28:.12,roughness:.15})),g); gl.position.z=.078; gl.castShadow=false;
    for(const x of [-.25,.25]) rbox(.03,y1+r*.84,.03,WHITE,x,0,.085,.005,g); for(let y=.62;y<=y1+.05;y+=.36) rbox(r*2,.03,.03,WHITE,0,y,.085,.005,g);
    rbox(.6,.74,.06,WHITE,0,0,.085,.006,g); for(const x of [-.115,.115]) rbox(.21,.64,.03,P.main,x,0,.115,.006,g); for(const x of [-.115,.115]) rbox(.12,.3,.012,'#cfeefa',x,.26,.13,.004,g); rbox(.84,.05,.3,P.main,0,.76,.16,.006,g); rbox(.88,.03,.33,WHITE,0,.81,.16,.008,g); }
  // 其他三面的窗
  const ys=lv>=4?[.45,1.4]:[.45]; for(const y of ys){ for(const x of [-1.6,-1.0,-.4]){ win(x,y,cz-D/2-.01,.3,.42,Math.PI); lintel(x,y+.46,cz-D/2-.01,.3,WHITE,Math.PI); } win(cx-W/2-.01,y,cz,.36,.42,-Math.PI/2); win(cx+W/2+.01,y,cz-.3,.32,.42,Math.PI/2); }
  // 海浪屋頂：左低右高、右邊捲起浪頭；白色浪花邊
  const X0=-1.14, X1=1.14, yy=x=>{ const u=(x-X0)/(X1-X0); return .13+.10*Math.sin(u*Math.PI*2.6-.5)+.52*u*u; }, N=36, pt=Array.from({length:N+1},(_,i)=>{ const x=X0+(X1-X0)*i/N; return [x,yy(x)]; });
  { const g=new THREE.Group(); g.position.set(cx,T,cz); ROOT.add(g); const q=new THREE.Shape(); pt.forEach(([x,y],i)=>i?q.lineTo(x,y+.1):q.moveTo(x,y+.1)); [...pt].reverse().forEach(([x,y])=>q.lineTo(x,y)); q.closePath();
    const e=new THREE.ExtrudeGeometry(q,{depth:D+.34,bevelEnabled:false}); e.translate(0,0,-(D+.34)/2); add(new THREE.Mesh(e,mat(P.main,{roughness:.45})),g);
    const w=new THREE.Shape(); w.moveTo(-W/2,-.05); pt.filter(([x])=>Math.abs(x)<=W/2).forEach(([x,y])=>w.lineTo(x,y+.02)); w.lineTo(W/2,-.05); w.closePath(); const we=new THREE.ExtrudeGeometry(w,{depth:D-.02,bevelEnabled:false}); we.translate(0,0,-(D-.02)/2); add(new THREE.Mesh(we,mat('#d3ebf5')),g);
    const line=(z,r,c,dy)=>add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pt.map(([x,y])=>new THREE.Vector3(x,y+dy,z))),44,r,6),mat(c)),g);
    for(const s of [-1,1]) line(s*(D/2+.17),.036,WHITE,.06); for(let k=-2;k<=2;k++) line(k*.27,.014,P.light,.1);
    for(const s of [-1,1]) rbox(.05,.14,D+.36,s<0?WHITE:P.light,s*1.14,yy(s*1.14)-.02,0,.006,g);
  }
  // 屋頂上的立體大水滴
  { const m=mat('#4fb4ea',{roughness:.12,metalness:.1,emissive:0x2a9de0,emissiveIntensity:lv>=5?.55:.18}), dx=-1.45, dz=-.58, R=lv>=3?.27:.23, y0=T+.30; cyl(R*.62,R*.75,.2,WHITE,dx,y0-.12,dz,24);
    const th=2.12, a=Math.PI-th, pr=[]; for(let i=0;i<=16;i++){ const q=th*i/16; pr.push(new THREE.Vector2(Math.sin(q)*R,R-Math.cos(q)*R)); } const ex=Math.sin(th)*R, ey=R-Math.cos(th)*R, tip=R*3.0; for(let i=1;i<=8;i++){ const t=i/8; pr.push(new THREE.Vector2(ex*(1-t)*(1-t*.35),ey+(tip-ey)*t)); } void a;   // 圓肚子＋尖尖的頭
    const d=add(new THREE.Mesh(new THREE.LatheGeometry(pr,18),m)); d.position.set(dx,y0+.05,dz); const hl=sphere(R*.16,'#ffffff',dx-R*.45,y0+.05+R*1.25,dz+R*.78); hl.scale.set(1,1.7,.5); }
  // 轉角的玻璃水塔：水和泡泡
  if(lv>=3){ const x=.04, z=-.3, h=T-.02; cyl(.29,.32,.16,'#b7ccd8',x,0,z,24); cyl(.2,.2,h-.2,mat('#6fd0f2',{roughness:.15,emissive:0x2fa8dd,emissiveIntensity:.3}),x,.16,z,20); cyl(.25,.25,h-.16,CLEAR('#dff6fd',.32),x,.16,z,24);
    for(let y=.2;y<h;y+=.5){ const r=add(new THREE.Mesh(new THREE.TorusGeometry(.252,.022,5,18),mat(WHITE))); r.rotation.x=Math.PI/2; r.position.set(x,y,z); } cyl(.29,.27,.08,P.main,x,h,z,24); const c=add(new THREE.Mesh(new THREE.SphereGeometry(.27,20,8,0,Math.PI*2,0,Math.PI/2),mat(P.main))); c.position.set(x,h+.08,z); c.scale.y=.7; sphere(.05,WHITE,x,h+.3,z);
    const bm=mat('#ffffff',{transparent:true,opacity:.8,roughness:.2}); for(let k=0;k<4;k++){ const b=new THREE.Mesh(new THREE.SphereGeometry(.035,8,6),bm); ROOT.add(b); const a=k*1.7; drops.push({d:b,curve:new THREE.LineCurve3(new THREE.Vector3(x+Math.cos(a)*.215,.3,z+Math.sin(a)*.215),new THREE.Vector3(x+Math.cos(a)*.215,h-.1,z+Math.sin(a)*.215)),o:k/4}); } } }
/* 新版水池：藍色馬賽克池壁、白池緣、池邊欄杆；後面那池高一階，水從水槽流到前面那池 */
let _mz=null; const mosaic=()=>_mz||(_mz=(()=>{ const t=canvasTex((g,S)=>{ const C=['#2f86bd','#3d9ad1','#5bb2e2','#8fd3f0','#e9f7fc'], n=16,q=S/n; g.fillStyle='#d6e8f0'; g.fillRect(0,0,S,S); for(let i=0;i<n;i++) for(let j=0;j<n;j++){ g.fillStyle=C[(i*7+j*11+(i*j)%5)%5]; g.fillRect(i*q+1,j*q+1,q-2,q-2); } },256); t.repeat.set(6,.6); return new THREE.MeshStandardMaterial({map:t,roughness:.35}); })());
function basin(x,z,r,h,rail){ const m=add(new THREE.Mesh(new THREE.CylinderGeometry(r,r+.02,h,36,1,true),mosaic())); m.position.set(x,h/2,z); cyl(r+.08,r+.1,.08,'#dfe9ee',x,0,z,44);
  const c=add(new THREE.Mesh(new THREE.TorusGeometry(r-.02,.06,6,36),mat(WHITE))); c.rotation.x=Math.PI/2; c.position.set(x,h,z); const w=add(new THREE.Mesh(new THREE.CylinderGeometry(r-.05,r-.05,.02,44),waterTop())); w.position.set(x,h-.02,z); ripples(x,h+.005,z,r*.8); if(rail) ringRail(x,z,r-.02,h+.04,'#ffffff',18,.16,...rail); }
function yard(lv){ const b=bed(11);
  meadow([[-3.0,-.2],[-2.3,-.9],[-2.2,.3],[-1.55,.35],[-1.5,1.2],[-2.0,1.5],[-2.4,1.45]]); meadow([[-.45,.15],[.0,.3],[.0,1.35],[-.55,1.45],[-.7,.8]]); meadow([[1.75,-2.7],[2.9,-1.9],[3.2,-.3],[2.2,-.3],[1.8,-1.3]]);
  walk([[-2.2,2.95],[-2.15,2.05],[-1.25,1.85],[-1.0,1.0],[-1.0,-.02]],.42,'#eaf3f7','#8fc4de'); if(lv>=3) walk([[-.07,3.55],[-.07,2.36]],.38,'#eaf3f7','#8fc4de');
  flowerHedge(b,-1.85,-.02,-1.4,-.02,['#ffffff','#8fb8ff']); flowerHedge(b,-.62,.02,-.42,.02,['#ffffff','#8fb8ff']); if(lv<5) flowerHedge(b,.35,1.75,1.2,1.8,['#ffffff','#8fb8ff']); b.done(); }
export function water(lv){
  const P=WATER; yard(lv); waveHall(lv);
  // 淨水池（兩座）＋水管
  basin(.95,.65,.85,.34,[-2.3,2.1]); basin(1.05,-1.25,.6,.62,[Math.PI*.72,Math.PI*2.28]);
  { const g=new THREE.Group(); g.position.set(1.02,.56,-.44); g.rotation.x=.52; ROOT.add(g); for(const s of [-1,1]) rbox(.04,.1,.62,WHITE,s*.16,-.02,0,.008,g); rbox(.32,.03,.62,mat('#9fe3f8',{roughness:.1,emissive:0x5bc4e8,emissiveIntensity:.35}),0,-.01,0,.006,g); for(let k=0;k<5;k++) sphere(.045+.012*(k%2),'#ffffff',.9+k*.06,.36,-.1+.03*(k%2)); }   // 高池流到低池的水槽＋水花
  cyl(.05,.05,.3,'#cfd6dc',.95,.3,.65,10);
  beam([.12,.3,-.1],[.35,.3,.18],.07,P.main,12); beam([.5,.35,-1.25],[-.08,.35,-1.1],.07,P.main,12);
  tree(-1.7,1.25,.8,'#6fc463');                       // 家長 12:11：不要水塔
  cityPipes(lv);
  // Lv2：河邊取水口抽水站、圓筒沉澱槽
  if(lv>=2){ pumpHouse(-2.8,.95); settleCyl(2.55,-1.1); beam([-2.4,.2,.95],[-1.9,.2,.95],.07,P.main,12); beam([1.97,.3,-1.15],[1.65,.3,-1.25],.07,P.main,12); }
  // Lv3：兩座透明過濾塔、水質實驗室
  if(lv>=3){ filterTower(2.35,.45); filterTower(2.75,1.25,1.4); lab(.15,1.95); beam([1.97,.4,.45],[1.8,.4,.55],.06,P.main,10); }
  // Lv4：二樓（上面）、加壓抽水機
  if(lv>=4) pressPump(1.85,2.4);
  // Lv5：玻璃淨水高塔、小水壩、水資源教室
  if(lv>=5){ glassTower(.6,-2.55); beam([.6,.3,-2.0],[.95,.3,-1.75],.07,P.main,10); dam(-3.75,-.55); classroom(-1.3,2.75); lamp(-.4,3.0); }
  if(lv<3) tree(1.95,1.85,.7);  tree(-2.0,-1.8,.8);
  tree(2.4,-2.4,.7,'#6fc463');
}
export const WATER_MAP=[0,1,3,5];   // 家長 2026-11-11 12:41 改成 3 級：新 Lv1＝舊 Lv1、新 Lv2＝舊 Lv3、新 Lv3＝舊 Lv5
export const WATER_LV=[1,2,3].map(l=>['water'+(l>1?l:''),'自來水廠 Lv'+l,()=>(l<3?waterV1:water)(WATER_MAP[l])   /* 12-22 家長：Lv1、Lv2 第一版，Lv3 新版 */,'whole']);
