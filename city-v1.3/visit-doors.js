import * as THREE from 'three';

const doors = new WeakMap();
const moving = new Set();

export function registerVisitDoor(entrance, apply) {
  for (const hinge of entrance.children) {
    if (hinge.userData.moving) hinge.traverse(part=>{ part.userData.noRay = true; });
  }
  doors.set(entrance, {entrance, apply, progress: 0, hold: 0});
}

// Leave a wider lobby beyond the narrower entrance, inside the existing footprint.
export function recessedEntryWall(box, x, y, z, w, h, d, material, entry) {
  if (!entry) {
    box(w,h,d,material,x,y,z,.04);
    return;
  }
  const {width,height} = entry;
  const front=z+d/2, frontThickness=.115;
  const lobbyWidth=width+.48, flank=(w-lobbyWidth)/2;
  const lobbyDepth=d-.12, rear=front-lobbyDepth;
  const hallDepth=lobbyDepth-.27, openingZ=front-hallDepth;
  const portalWidth=width*.88, portalHeight=height*.83;
  for (const side of [-1,1]) {
    box(flank,h,d,material,x+side*(lobbyWidth+flank)/2,y,z,.015);
    const jamb=(lobbyWidth-width)/2;
    box(jamb+.008,height,frontThickness,material,
      x+side*(width+jamb)/2,y,front-frontThickness/2,.008);
    const portalPier=(lobbyWidth-portalWidth)/2;
    box(portalPier+.008,portalHeight,.065,'#b9a58d',
      x+side*(portalWidth+portalPier)/2,y,openingZ,.007);
    box(.021,.095,hallDepth-frontThickness,'#81644e',
      x+side*(lobbyWidth/2-.015),y,front-(hallDepth+frontThickness)/2,.004);
    box(.024,.46,hallDepth-frontThickness,'#ddd1ba',
      x+side*(lobbyWidth/2-.016),y+.096,front-(hallDepth+frontThickness)/2,.005);
  }
  box(lobbyWidth+.008,h-height,d,material,x,y+height,z,.008);
  box(lobbyWidth+.008,height,d-lobbyDepth,'#5d5149',x,y,rear-(d-lobbyDepth)/2,.008);
  box(lobbyWidth+.008,height-portalHeight,.065,'#b9a58d',x,y+portalHeight,openingZ,.007);
  box(lobbyWidth,.012,lobbyDepth,'#d7c7b2',x,y,front-lobbyDepth/2,.004);
  // Narrow runner and floor seams make the space behind the threshold visible.
  box(width*.72,.006,hallDepth-.20,'#926648',x,y+.013,front-hallDepth/2-.025,.008);
  for (let joint=.14; joint<hallDepth-.10; joint+=.18) {
    box(lobbyWidth-.07,.003,.008,'#b2a18a',x,y+.012,front-joint,.001);
  }
  box(width*.67,.021,.09,'#fff0cf',x,y+height-.033,front-.30,.006);
}

export function visitorArchDoor(parent, box, mat, sphere, gold, {x=0,y,z,width,height,color,frame}) {
  const entrance = new THREE.Group();
  entrance.name = 'Visitor entrance';
  entrance.position.set(x,y,z);
  parent.add(entrance);
  for (const sign of [-1,1]) {
    box(.058,height,.075,frame,sign*(width/2+.029),0,.008,.013,entrance);
  }
  const rim = new THREE.Mesh(new THREE.CircleGeometry(width/2+.058,20,0,Math.PI),mat(frame));
  const inset = new THREE.Mesh(new THREE.CircleGeometry(width/2,20,0,Math.PI),mat(color));
  rim.position.set(0,height,.046);
  inset.position.set(0,height,.049);
  entrance.add(rim,inset);
  const hinges = [-1,1].map(sign => {
    const hinge = new THREE.Group();
    hinge.position.set(sign*width/2,0,.026);
    hinge.userData.moving = true;
    entrance.add(hinge);
    const panel = box(width/2-.009,height-.018,.034,color,-sign*width/4,.005,0,.007,hinge);
    panel.castShadow = false;
    const knob = sphere(.025,gold(),-sign*(width/2-.061),height*.5,.024,{},hinge);
    knob.castShadow = false;
    return hinge;
  });
  registerVisitDoor(entrance, progress => {
    hinges[0].rotation.y = progress*1.44;
    hinges[1].rotation.y = -progress*1.44;
  });
  return entrance;
}

export function visitDoorFor(lot,kind) {
  let entrance; if(kind)lot.traverse(o=>{if(o.userData.doorKind===kind)entrance=o;});else entrance=lot.getObjectByName('Visitor entrance');
  if (!entrance) return null;
  const door = doors.get(entrance);
  if (!door) return null;
  const point = entrance.getWorldPosition(new THREE.Vector3());
  return {door, x: point.x, z: point.z};
}

export function approachVisitDoor(entry, position) {
  if (!entry || (position.x-entry.x)**2+(position.z-entry.z)**2 > .68**2) return;
  entry.door.hold = .55;
  moving.add(entry.door);
}

export function updateVisitDoors(dt) {
  for (const door of moving) {
    if (!door.entrance.parent) {
      moving.delete(door);
      continue;
    }
    door.hold = Math.max(0,door.hold-dt);
    const target = door.hold>0 ? 1 : 0;
    const progress = THREE.MathUtils.damp(door.progress,target,target?19:9,dt);
    door.progress = Math.abs(progress-target)<.001 ? target : progress;
    door.apply(door.progress);
    if (door.progress===0 && target===0) moving.delete(door);
  }
}

/* 12-25 家長：圖書館、百貨公司走進去之前門要打開。
   opening：門洞裡看得到的室內（一張暖色的圖貼在牆前面，人走過去就被它擋住，看起來像走進去）
   leaves：'swing' 兩扇往外推開、'slide' 兩片玻璃往左右滑開。座標、大小都是呼叫的人那一層的比例。 */
let inside={};
function insideTex(kind){ if(inside[kind]) return inside[kind]; const c=document.createElement('canvas'); c.width=256; c.height=256; const g=c.getContext('2d'), R=(x,y,w,h,f)=>{ g.fillStyle=f; g.fillRect(x,y,w,h); };
  const wall=g.createLinearGradient(0,0,0,256); wall.addColorStop(0,'#7c5a3c'); wall.addColorStop(.72,'#c79a66'); R(0,0,256,256,kind==='books'?wall:'#e8d3ae');
  g.fillStyle=kind==='books'?'#8d6240':'#c9b08a'; g.beginPath(); g.moveTo(0,256); g.lineTo(58,186); g.lineTo(198,186); g.lineTo(256,256); g.fill();
  const C=['#d9694f','#f0bd55','#7fb6cf','#8cc08a','#f3a9a0','#6a5aa8'];
  if(kind==='stars'){ R(0,0,256,256,'#2a3a78'); g.fillStyle='#39457f'; g.beginPath(); g.moveTo(0,256); g.lineTo(58,186); g.lineTo(198,186); g.lineTo(256,256); g.fill(); g.fillStyle='#fff3c0'; for(let i=0;i<40;i++){ g.beginPath(); g.arc((i*67)%250+3,(i*41)%176+4,1+(i%3)*.8,0,7); g.fill(); } g.fillStyle='#e0aa6c'; g.beginPath(); g.arc(128,92,30,0,7); g.fill(); g.fillStyle='#c98a55'; g.fillRect(99,86,58,7); g.fillRect(103,104,50,5); }
  else if(kind==='ice'||kind==='donut'){ const ice=kind==='ice'; R(0,0,256,190,ice?'#f8e3e4':'#dcebf2'); R(58,34,140,152,ice?'#fdf3ee':'#f3f8fa'); g.fillStyle=ice?'#f3e6cf':'#ead9bf'; g.beginPath(); g.moveTo(0,256); g.lineTo(58,186); g.lineTo(198,186); g.lineTo(256,256); g.fill();
    for(let r=0;r<2;r++){ R(66,64+r*34,124,5,'#c79a66'); for(let q=0;q<5;q++){ const x=78+q*25, y=52+r*34, k=['#f4a7b9','#c9b6e6','#f6d57a','#b9dca8','#bfe0e8'][(q+r*2)%5]; g.fillStyle=k; g.beginPath(); g.arc(x,y,ice?9:11,0,7); g.fill(); if(ice){ g.fillStyle='#e0ac66'; g.beginPath(); g.moveTo(x-7,y+3); g.lineTo(x+7,y+3); g.lineTo(x,y+13); g.fill(); } else { g.fillStyle='#f3f8fa'; g.beginPath(); g.arc(x,y,4,0,7); g.fill(); } } }
    R(64,136,128,50,ice?'#7fb8a4':'#7a5442'); R(64,130,128,9,'#fbf6ec'); for(let q=0;q<4;q++) R(72+q*29,146,24,30,ice?'#cfe8dc':'#d9b48f'); }
  else if(kind==='books'){ R(58,34,140,152,'#5b3d28'); for(let r=0;r<4;r++){ R(64,40+r*36,128,31,'#3f2a1c'); let x=66,i=r*2; while(x<186){ const w=7+(i*5%6), h=20+(i*7%9); R(x,71+r*36-h,w,h,C[i%6]); x+=w+1.5; i++; } } for(const s of [0,1]){ g.fillStyle='#4a3120'; g.beginPath(); g.moveTo(s*256,0); g.lineTo(s?198:58,34); g.lineTo(s?198:58,186); g.lineTo(s*256,256); g.fill(); } }
  else { R(58,40,140,146,'#f4e6cb'); for(let r=0;r<2;r++) for(let q=0;q<3;q++){ R(68+q*42,70+r*56,36,40,'#d8bd90'); R(76+q*42,82+r*56,20,24,C[(q+r*2)%6]); } for(const s of [0,1]){ g.fillStyle='#d5bb91'; g.beginPath(); g.moveTo(s*256,0); g.lineTo(s?198:58,40); g.lineTo(s?198:58,186); g.lineTo(s*256,256); g.fill(); } g.fillStyle='#e07a5f'; g.beginPath(); g.moveTo(88,256); g.lineTo(112,186); g.lineTo(144,186); g.lineTo(168,256); g.fill(); }
  for(let i=0;i<3;i++){ const x=74+i*54, q=g.createRadialGradient(x,18,2,x,18,34); q.addColorStop(0,'rgba(255,246,210,.95)'); q.addColorStop(1,'rgba(255,226,150,0)'); g.fillStyle=q; g.fillRect(x-36,0,72,56); }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; return inside[kind]=t; }
export function shopEntrance(parent, box, {x=0,y,z,width:w,height:h,kind='shop',style='slide',color,frame,handle='#d8b56a',glass,leaf}) {
  const entrance=new THREE.Group(); entrance.name='Visitor entrance'; entrance.position.set(x,y,z); parent.add(entrance);
  const t=insideTex(kind), room=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:t,emissive:0xffffff,emissiveMap:t,emissiveIntensity:.35,roughness:1,userData:{noNightGlow:true}})); room.position.set(0,h/2,.001); room.userData.noRay=true; entrance.add(room);
  /* single：一扇門往外推開（原本門的樣子由 leaf 畫，門的中間＝原點） */
  if(style==='single'){ const g=new THREE.Group(); g.userData.moving=true; g.position.set(-w/2,0,.004); entrance.add(g); const c=new THREE.Group(); c.position.x=w/2; g.add(c); leaf(c); registerVisitDoor(entrance,p=>{ g.rotation.y=-p*1.75; }); return entrance; }
  const half=w/2, leaves=[-1,1].map(s=>{ const g=new THREE.Group(); g.userData.moving=true; entrance.add(g);
    if(style==='swing'){ g.position.set(s*half,0,.020); const c=-s*half/2; box(half-.006,h-.012,.030,color,c,.006,0,.006,g); for(const k of [.10,.54]) box(half*.66,h*.34,.036,frame,c,h*k,0,.004,g); box(.018,h*.15,.05,handle,-s*(half-.035),h*.42,0,.006,g); }
    else { g.position.set(s*half/2,0,.022); const pw=half-.004; box(pw,h-.012,.008,glass,0,.006,0,.002,g); for(const k of [-1,1]) box(.014,h-.012,.018,frame,k*(pw/2-.007),.006,0,.003,g); for(const k of [0,h-.026]) box(pw,.014,.018,frame,0,.006+k,0,.003,g); box(.014,h*.16,.022,handle,-s*(pw/2-.030),h*.40,.004,.004,g); }
    return g; });
  registerVisitDoor(entrance,p=>leaves.forEach((g,i)=>{ const s=i?1:-1; if(style==='swing') g.rotation.y=s*p*1.75; else { g.position.x=s*(half/2+p*(half-.03)); g.position.z=.022+.012*Math.min(1,p*6); } }));
  return entrance;
}
