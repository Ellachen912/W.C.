import { shopSign } from './logos.js';
import * as THREE from 'three';
import * as L from './lib.js';

export const TEA_COLORS={wall:'#ffe7bd',frame:'#ae643b',cream:'#fff5dc',tea:'#c79f7c',pearl:'#321919'};
const {wall,frame,cream,tea,pearl}=TEA_COLORS;
const {rbox,cyl,mat,add}=L;
const glass=mat('#c5e4ed',{transparent:true,opacity:.44,depthWrite:false,roughness:.42});

const wallTiles=L.canvasTex((ctx,size)=>{
  ctx.fillStyle='#f2d18f';
  ctx.fillRect(0,0,size,size);
  const shades=[wall,'#ffe2b3','#fff1cf','#ffe8c8'];
  const w=size/4,h=size/6;
  for(let row=0;row<6;row++) for(let col=-1;col<4;col++){
    const x=col*w+(row%2)*w/2;
    const y=row*h;
    ctx.fillStyle=shades[(row*3+col+4)%4];
    ctx.fillRect(x+2,y+2,w-4,h-4);
    ctx.fillStyle='#fff7dc';
    ctx.fillRect(x+3,y+3,w-6,2);
  }
},256);
function tileWall(width,height){
  const map=wallTiles.clone();
  map.repeat.set(width*1.12,height*1.36);
  map.needsUpdate=true;
  return new THREE.MeshStandardMaterial({map,roughness:.9});
}

function paving(){
  const radius=4.2,h=Math.sqrt(3)*radius,offset=-h*.24,inset=.18;
  const back=offset+inset,front=offset+h/2-inset;
  const halfWidth=z=>radius-(z-offset)*radius/h-inset;
  const shape=new THREE.Shape([
    [-halfWidth(back),back],[halfWidth(back),back],[halfWidth(front),front],[-halfWidth(front),front],
  ].map(([x,z])=>new THREE.Vector2(x,-z)));
  const geometry=new THREE.ExtrudeGeometry(shape,{depth:.085,bevelEnabled:true,bevelThickness:.014,bevelSize:.026,bevelSegments:1});
  geometry.rotateX(-Math.PI/2);
  const tex=L.canvasTex((ctx,s)=>{
    ctx.fillStyle='#b0a4a4'; ctx.fillRect(0,0,s,s);
    const colors=['#e9ddcb','#d9cbbb','#e8ded4','#d3c4d4','#e4d4cc'];
    for(let row=0;row<4;row++) for(let col=-1;col<4;col++){
      const x=col*s/4+(row%2)*s/8,y=row*s/4;
      ctx.fillStyle=colors[((row%2)*2+(col+4)%4)%colors.length];
      ctx.fillRect(x+2,y+2,s/4-4,s/4-4);
      ctx.fillStyle='#f0e5d9';
      ctx.fillRect(x+4,y+4,s/4-8,2);
      ctx.fillStyle='#c1b2ae';
      ctx.fillRect(x+3,y+s/4-5,s/4-6,2);
    }
  },256);
  const p=geometry.attributes.position, uv=geometry.attributes.uv;
  for(let i=0;i<p.count;i++) uv.setXY(i,p.getX(i)*.79,p.getZ(i)*.79);
  add(new THREE.Mesh(geometry,new THREE.MeshStandardMaterial({map:tex,roughness:.9})));
}

const milk=L.canvasTex((c,n)=>{
  const grad=c.createLinearGradient(0,0,0,n);
  for(const [v,col] of [[0,'#fff3ce'],[.26,'#ffd993'],[.66,'#d38a4c'],[1,'#68301d']])grad.addColorStop(v,col);
  c.fillStyle=grad;c.fillRect(0,0,n,n);
  for(let i=0;i<19;i++){
    const x=i*n/19,h=n*(.12+.49*(.5+.5*Math.sin(i*17)));
    c.fillStyle='#9a451acf';c.beginPath();c.moveTo(x-15,0);
    c.bezierCurveTo(x+3,22,x-12,h,x,h);
    c.bezierCurveTo(x+8,h,x+1,18,x+16,0);c.fill();
  }
},512);
function rooftopCup(){
  const cup=add(new THREE.Group());
  cup.position.set(.22,1.48,-.46);cup.rotation.z=-.115;
  cup.userData.foodSign=1;cup.userData.moving=true;
  cyl(.44,.48,.09,frame,0,1.445,-.46,20);
  cyl(.595,.414,1.14,new THREE.MeshStandardMaterial({map:milk,roughness:.37}),0,0,0,28,cup);
  const beads=new THREE.InstancedMesh(new THREE.SphereGeometry(.079,7,5),mat(pearl,{roughness:.26}),34);
  cup.add(beads);
  const dummy=new THREE.Object3D();
  function stir(u){
    for(let i=0;i<34;i++){
      const a=(i%14)*Math.PI/7+Math.floor(i/14)*.21+u*6.2832,h=.077+.136*Math.floor(i/14)+.026*Math.sin(i*7)+Math.sin(u*Math.PI)*(.085+.065*Math.cos(i+u*7));
      dummy.position.set(0,h,0);dummy.rotation.set(0,a,0);dummy.translateZ(.409+h*.158);
      dummy.scale.set(1,1,.64);dummy.updateMatrix();beads.setMatrixAt(i,dummy.matrix);
    }
    beads.instanceMatrix.needsUpdate=true;
  }
  stir(0);
  cyl(.619,.62,.06,cream,0,1.115,0,28,cup);
  cyl(.565,.57,.035,'#bd7038',0,1.175,0,24,cup);
  for(let i=0;i<6;i++)rbox(.201,.14,.211,mat('#fffbe9',{transparent:true,opacity:.71}),.37*Math.sin(i*1.047),1.19,.37*Math.cos(i*1.047),0,cup).rotation.set(.12,i,.18);
  const pivot=new THREE.Group();cup.add(pivot);pivot.position.y=1.18;
  const straw=cyl(.077,.077,.67,'#f55f65',0,0,0,12,pivot);
  cyl(.056,.056,.006,pearl,0,.67,0,12,pivot);
  pivot.rotation.z=-.21;
  let elapsed=3;
  cup.userData.stirTea=()=>{elapsed=0};
  L.anims.push((t,dt)=>{
    if(elapsed>=3)return;
    elapsed=Math.min(3,elapsed+dt);
    const u=elapsed/3,phase=u*u*(3-2*u);
    pivot.rotation.y=phase*Math.PI*2;stir(phase);
  });
}

function menu(){
  const tex=L.canvasTex((ctx,size)=>{
    ctx.fillStyle='#f5ead9';ctx.fillRect(0,0,size,size);
    ctx.fillStyle='#834521';ctx.fillRect(14,14,size-28,49);
    ctx.fillStyle='#fff6ea';ctx.font='bold 29px sans-serif';
    ctx.fillText('茶飲',26,49);
    ctx.fillStyle='#613319';ctx.font='bold 26px sans-serif';
    ['珍珠奶茶','黑糖鮮奶','茉香奶茶'].forEach((text,i)=>ctx.fillText(text,25,109+i*45));
  },256);
  const board=add(new THREE.Mesh(new THREE.PlaneGeometry(.32,.34),new THREE.MeshBasicMaterial({map:tex})));
  rbox(.38,.402,.047,frame,-1.27,.187,1.082,0);
  for(const x of [-1.4,-1.14])rbox(.037,.47,.044,frame,x,.106,1.043,0);
  board.position.set(-1.27,.388,1.11);
}

function bubbleTea(){
  paving();
  rbox(2.87,.10,1.53,'#bd895c',0,.084,-.45,0);
  const backTiles=tileWall(2.78,1.15), sideTiles=tileWall(1.40,1.15);
  rbox(2.78,1.15,.13,backTiles,0,.16,-1.14,0);
  for(const side of [-1,1]) rbox(.14,1.15,1.40,sideTiles,side*1.32,.16,-.45,.048);
  rbox(2.78,.24,.15,tileWall(2.78,.24),0,1.07,.225,0);
  rbox(2.86,.065,1.53,cream,0,1.305,-.45,.030);
  rbox(2.96,.064,1.59,"#3fa993",0,1.365,-.45,0);
  rbox(2.79,.018,1.39,'#94dfc7',0,1.429,-.45,0);
  for(const x of [-1.08,-.43,.94,1.30]) rbox(.086,.91,.083,"#49bba6",x,.18,.25,0);
  rbox(.57,.83,.075,glass,-.76,.20,.25,0);
  rbox(.55,.425,.025,"#87dac7",-.76,.221,.296,0);
  rbox(.49,.035,.025,frame,-.76,.66,.297,.008);
  rbox(.026,.13,.028,cream,-.56,.49,.311,.008);
  rbox(.58,.044,.19,cream,-.76,.105,.34,.022);
  rbox(1.39,.053,.23,cream,.255,.621,.33,.024);
  for(const x of [-.24,.73]) rbox(.095,.12,.14,frame,x,.513,.27,.017);
  rbox(1.33,.38,.27,'#61c6ae',.245,.17,-.77,0);
  rbox(1.39,.043,.30,cream,.245,.54,-.77,.018);
  for(const x of [-.07,.26,.59]){
    rbox(.15,.04,.15,'#a0afb3',x,.58,-.74,.013);
    cyl(.064,.060,.14,glass,x,.62,-.74,12);
    cyl(.069,.069,.022,cream,x,.76,-.74,12);
  }
  rbox(1.353,.426,.088,'#70d8c1',.255,.192,.216,0);
  rbox(1.356,.052,.093,'#ffba49',.255,.222,.223,0);
  shopSign('boba',-.08,1.2,.32,1.2);   // 招牌（12-02 商標）
  const stripe=i=>[cream,'#ff8274',cream,'#ffca48',cream,'#54cbb5',cream,'#ff8274',cream][i];
  for(let i=0;i<9;i++){
    const piece=rbox(.318,.045,.45,stripe(i),-1.27+i*.318,.986,.50,0);
    piece.rotation.x=.09;
  }
  rbox(2.88,.071,.041,"#ffd263",0,.956,.72,.014);
  for(const x of [-1.18,1.18]) cyl(.025,.025,.84,frame,x,.109,.70,8);
  // 奶油波浪簷、黑糖滴紋
  for(let i=-4;i<=4;i++){
    const scallop=cyl(.157,.157,.052,stripe(i+4),i*.318,.867,.719,12);
    scallop.rotation.x=Math.PI/2;scallop.scale.z=.57;
  }
  for(const side of [-1,1]){
    rbox(.63,.061,.046,'#754025',side*1.12,1.36,.358,0);
    for(let i=0;i<3;i++)rbox(.08,[.106,.19,.13][i],.053,'#754025',side*(.902+i*.19),[1.277,1.193,1.253][i],.357,.034);
    cyl(.023,.023,.206,frame,side*1.18,.698,.69,6);
    const bulb=add(new THREE.Mesh(new THREE.SphereGeometry(.089,10,7),mat('#ffdf90',{emissive:0xffaa39,emissiveIntensity:.47})));
    bulb.position.set(side*1.18,.664,.69);
    const x=side*1.58;
    cyl(.105,.154,.191,"#ffab54",x,.103,1.041,10);
    const stool=add(new THREE.Mesh(new THREE.SphereGeometry(.169,12,8),mat(pearl,{roughness:.25})));
    stool.position.set(x,.305,1.041);stool.scale.y=.68;
  }
  for(const [i,c] of ['#c27d42','#8eaf73','#c89bbb'].entries()){
    const x=-.255+i*.163;
    cyl(.062,.045,.153,c,x,.674,.368,10);
    cyl(.067,.067,.015,cream,x,.827,.368,10);
    cyl(.009,.009,.057,frame,x,.842,.368,5);
  }
  rbox(.184,.199,.15,frame,.783,.674,.308,.01);
  rbox(.199,.056,.214,cream,.783,.854,.357,.01);
  cyl(.078,.078,.162,glass,.48,.674,.365,12);
  cyl(.07,.07,.102,pearl,.48,.676,.365,10);
  cyl(.082,.082,.023,frame,.48,.836,.365,10);
  // 外帶窗上緣圓拱
  const arch=new THREE.EllipseCurve(.255,.77,.676,.27,0,Math.PI);
  const path=new THREE.CatmullRomCurve3(arch.getPoints(16).map(v=>new THREE.Vector3(v.x,v.y,.305)));
  add(new THREE.Mesh(new THREE.TubeGeometry(path,16,.033,6),mat(frame)));
  menu();
  for(const x of [-1.87,1.79]){
    cyl(.17,.135,.18,'#ff8467',x,.10,.26,10);
    const previous=L.ROOT;
    const leaves=new THREE.Group();
    leaves.position.y=.20;
    previous.add(leaves);
    L.setRoot(leaves);
    try{L.bush(x,.26,.60,null);}finally{L.setRoot(previous);}
  }
  rooftopCup();
}

export const BUBBLETEA_LV=[['boba','珍珠奶茶店',bubbleTea,'half']];
export const BUBBLETEA_TOP=[0,3.39];
