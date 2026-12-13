import { shopSign } from './logos.js';
import * as THREE from 'three';
import * as L from './lib.js';

export const TEA_COLORS={wall:'#ffe7bd',frame:'#ae643b',cream:'#fff5dc',tea:'#c79f7c',pearl:'#321919'};
const {wall,frame,cream,tea,pearl}=TEA_COLORS;
const {rbox,cyl,mat,add}=L;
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
  cup.position.set(0,facadeY(1.519),-.21);cup.scale.setScalar(.913);cup.rotation.z=-.047;
  cup.userData.foodSign=1;cup.userData.moving=true;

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
  const curl=[];
  for(let i=0;i<=64;i++){
    const u=i/64,a=u*17;
    curl.push(new THREE.Vector3(.49*(1-u)*Math.cos(a),1.2+.47*u+.09*u**8,.49*(1-u)*Math.sin(a)));
  }
  const swirl=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(curl),68,.134,8);
  const pos=swirl.attributes.position;
  for(let i=0;i<pos.count;i++){
    const u=Math.floor(i/9)/68,v=new THREE.Vector3().fromBufferAttribute(pos,i).lerp(swirl.parameters.path.getPointAt(u),u**8);
    pos.setXYZ(i,v.x,v.y,v.z);
  }
  add(new THREE.Mesh(swirl,mat('#fff3dc')),cup);
  cyl(.47,.56,.18,'#fff1db',0,1.17,0,24,cup);
  const pivot=new THREE.Group();cup.add(pivot);pivot.position.y=1.18;
  const straw=cyl(.077,.077,.67,'#e6a18a',0,0,0,12,pivot);
  cyl(.056,.056,.006,pearl,0,.67,0,12,pivot);
  pivot.position.x=.265;pivot.rotation.z=-.27;
  for(let j=0;j<4;j++)cyl(.078,.078,.082,cream,0,.08+j*.16,0,12,pivot);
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


const vanilla='#fff1d5', oak='#a56848', mint='#87bba7', rose='#ebaa9c', brass='#d99b56';
function orb(x,y,z,r,c,sy=1){
  const m=add(new THREE.Mesh(new THREE.SphereGeometry(r,10,7),c.isMaterial?c:mat(c)));
  m.position.set(x,y,z);m.scale.y=sy;return m;
}
function line(pts,r,c){
  add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),pts.length*2,r,6),mat(c)));
}
function icing(x,y,z,w){
  const shape=new THREE.Shape();shape.moveTo(-w/2,.08);shape.lineTo(w/2,.08);
  const n=Math.round(w/.18),d=w/n;
  shape.lineTo(w/2,0);
  for(let j=0;j<n;j++){
    const a=w/2-j*d,h=j%4===1?.163:.05+.03*Math.sin(j*7);
    shape.bezierCurveTo(a-d*.38,.008,a-d*.19,-h,a-d*.5,-h);
    shape.bezierCurveTo(a-d*.81,-h,a-d*.62,.008,a-d,0);
  }
  shape.closePath();
  const m=add(new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.047,curveSegments:3,bevelSize:.009,bevelThickness:.012,bevelSegments:1}),mat('#fff7e5')));
  m.position.set(x,y,z);
}
function sign(){
  const cv=document.createElement('canvas');cv.width=768;cv.height=192;
  const c=cv.getContext('2d');c.textAlign='center';c.lineJoin='round';
  for(const [word,font,y] of [['BOBA TEA','900 103px sans-serif',96],['珍 珠 奶 茶','bold 62px sans-serif',171]]){
    c.font=font;c.strokeStyle='#77432c';c.lineWidth=14;c.strokeText(word,384,y);c.fillStyle='#fff5d7';c.fillText(word,384,y);
  }
  const map=new THREE.CanvasTexture(cv);map.colorSpace=THREE.SRGBColorSpace;
  rbox(1.62,.405,.108,oak,0,1.258,.484,.049);
  rbox(1.57,.364,.102,'#f4c792',0,1.279,.514,.048);
  add(new THREE.Mesh(new THREE.PlaneGeometry(1.33,.352),new THREE.MeshBasicMaterial({map,transparent:true}))).position.set(0,1.465,.573);
  for(const x of [-.699,.699])orb(x,1.46,.58,.054,pearl);
}
// 只調整建築立面，保留地坪、外帶檯、道具及座椅的遊戲尺度。
const facadeY=y=>.188+(y-.188)*1.24;
function bubbleTea(){
  paving();
  const start=L.ROOT.children.length;
  rbox(3.94,.124,1.72,'#d09c74',0,.088,-.57,.046);
  rbox(3.68,1.22,.19,oak,0,.188,-1.263,0);
  const glow=mat('#ffda95',{emissive:0xffbd66,emissiveIntensity:.28});
  rbox(1.82,.93,.066,glow,0,.329,-.828,0);
  for(const side of [-1,1]){
    const x=side*1.393;
    rbox(1.004,2.077,1.573,'#ffe2bf',x,.188,-.557,.065);
    for(const y of [.21,1.26,2.217])rbox(1.072,.087,1.656,oak,x,y,-.557,.032);
    rbox(1.091,.085,1.695,vanilla,x,2.295,-.557,.036);
    icing(x,2.31,.332,1.079);
    for(const dx of [-.225,.225]){
      const u=x+dx;
      rbox(.364,.397,.068,oak,u,1.581,.242,.019);
      rbox(.307,.374,.052,glow,u,1.607,.277,0);
      for(const [r,col,z] of [[.182,oak,.274],[.154,glow,.306]]){
        const m=add(new THREE.Mesh(new THREE.CircleGeometry(r,14,0,Math.PI),col.isMaterial?col:mat(col)));m.position.set(u,1.978,z);
      }
      rbox(.024,.508,.027,vanilla,u,1.61,.313,0);rbox(.32,.023,.027,vanilla,u,1.933,.315,0);
      rbox(.397,.105,.157,'#ca805f',u,1.544,.331,.019);
      for(let j=-1;j<=1;j++){orb(u+j*.101,1.66,.36,.074,'#789654',.74);orb(u+j*.101,1.701,.397,.034,j?rose:vanilla)}
    }
    rbox(.72,.882,.074,side<0?mint:oak,x,.214,.239,.036);
    rbox(.57,.579,.034,glow,x,.466,.289,.016);
    rbox(.031,.595,.034,vanilla,x,.461,.313,0);
    rbox(.582,.03,.034,vanilla,x,.79,.313,0);
    for(let j=-3;j<=3;j++){
      const col=j%2?vanilla:mint;
      rbox(.151,.045,.51,col,x+j*.15,1.153,.453,0).rotation.x=.32;
      cyl(.075,.075,.048,col,x+j*.15,1.065,.69,10).rotation.x=Math.PI/2;
    }
    const pane=side*1.906;
    rbox(.04,.985,1.045,oak,pane,.391,-.555,0);
    for(let j=-1;j<=1;j++)rbox(.043,.859,.301,glow,pane+side*.012,.45,-.555+j*.335,0);
    rbox(.075,.053,1.07,vanilla,pane,.992,-.555,0);
    const wire=[];
    for(let j=0;j<=6;j++){
      const pt=[x+(j-3)*.16,2.288-.094*Math.sin(j*Math.PI/6),.37];
      wire.push(pt);if(j%2)orb(pt[0],pt[1]-.037,.37,.035,glow);
    }
    line(wire,.006,oak);
  }
  rbox(1.83,1.02,.65,wall,0,1.268,-1.008,.032);
  rbox(1.97,.16,1.944,brass,0,1.346,-.488,.044);
  icing(0,1.466,.495,1.91);
  for(let j=-6;j<=6;j++){
    const z=.424-.187*(j/6)**2;
    cyl(.019,.023,.239,oak,j*.139,1.514,z,7);
  }
  line([[-.86,1.762,.226],[0,1.762,.424],[.86,1.762,.226]],.034,oak);
  sign();
  const facade=new THREE.Group();
  facade.add(...L.ROOT.children.slice(start));
  L.ROOT.add(facade);
  facade.scale.set(.94,1.24,1);
  facade.position.y=facadeY(0);
  rooftopCup();
  rbox(1.69,.427,.318,'#efbf92',0,.194,.118,.023);
  rbox(1.76,.078,.464,vanilla,0,.61,.149,.029);
  for(const s of [-1,1]){
    rbox(.087,1.44,.136,oak,s*.83,.196,.278,.015);
    orb(s*.802,1.238,.404,.07,glow);
    cyl(.012,.012,.235,oak,s*.802,1.30,.404,6);
  }
  for(let j=-2;j<=2;j++){
    const x=j*.322;
    rbox(.275,.267,.041,[rose,vanilla,mint,'#ceadd5','#ffcc7b'][j+2],x,1.09,.018,0);
    cyl(.048,.033,.112,oak,x,1.157,.052,8);
    cyl(.007,.007,.052,oak,x,1.267,.052,5);
  }
  for(let j=0;j<3;j++){
    const x=-.657+j*.168;
    cyl(.059,.047,.155,[rose,mint,'#d39d64'][j],x,.689,.209,12);
    cyl(.066,.066,.017,cream,x,.841,.209,12);
    cyl(.008,.008,.055,oak,x,.858,.209,5);
  }
  for(const x of [-.644,.923]){
    cyl(.098,.129,.036,oak,x,.104,.732,10);
    cyl(.029,.038,.188,brass,x,.14,.732,8);
    orb(x,.374,.732,.145,pearl,.83);
  }
  rbox(1.65,.331,.056,'#b17854',0,1.058,-.024,0);
  for(let i=-6;i<=6;i++)rbox(.014,.352,.019,'#cd855d',i*.129,.217,.283,0);
  shopSign('boba',0,.404,.313,.731);
  for(const x of [.416,.585]){
    cyl(.073,.072,.145,x>.5?pearl:'#f29c53',x,.689,.165,12);
    cyl(.078,.077,.023,brass,x,.834,.165,12);
  }
  rbox(.186,.214,.124,mint,.197,.689,.066,.02);
  rbox(.192,.046,.191,vanilla,.197,.884,.113,.012);
  for(const side of [-1,1]){
    const x=side*1.398;
    rbox(.929,.036,1.491,'#efbd87',x,2.38,-.552,.015);
    rbox(.834,.022,1.394,'#ffdfb4',x,2.417,-.552,.009);
    for(const dz of [-1.218,.114])rbox(.058,1.915,.071,'#cf946a',side*1.897,.299,dz,0);
    rbox(.056,.063,1.58,oak,side*1.901,1.495,-.55,0);
    for(let j=-2;j<=2;j++)rbox(.09,.13,.108,'#cd9067',side*1.914,2.088,-.55+j*.298,.012);
  }
  menu();
  for(const s of [-1,1]){
    const x=s*2.417;
    cyl(.29,.29,.049,vanilla,x,.469,-.315,20);
    cyl(.049,.083,.395,oak,x,.095,-.315,8);
    cyl(.017,.017,1.037,oak,x,.517,-.315,7);
    for(let j=0;j<10;j++){
      const m=add(new THREE.Mesh(new THREE.ConeGeometry(.507,.209,3,1,true,j*Math.PI/5,Math.PI/5),mat(j%2?vanilla:rose,{side:THREE.DoubleSide})));
      m.position.set(x,1.507,-.315);
    }
    orb(x,1.621,-.315,.038,brass);
    for(const dz of [-.448,.448]){
      cyl(.151,.131,.06,mint,x,.313,-.315+dz,14);
      cyl(.044,.1,.22,oak,x,.096,-.315+dz,8);
    }
    rbox(.536,.204,.295,vanilla,x,.096,.565,.026);
    for(let j=-2;j<=2;j++){orb(x+j*.103,.342,.564,.106,'#7a995c');orb(x+j*.103,.418,.608,.046,j%2?rose:'#ffdc84')}
  }
}
export const BUBBLETEA_LV=[['boba','珍珠奶茶店',bubbleTea,'half']];
export const BUBBLETEA_TOP=[0,3.54];
