/* 警察總部：一格六角地。正門朝 +z，兩翼沿街角向後展開。 */
import * as THREE from 'three';
import { ROOT, add, rbox, cyl, mat, hexPad, wallMat, roofUV, canvasTex, stoneTex, texMat, flag } from './lib.js';
import { stoneBollard } from './street-bollard.js';
import { cityTree } from './trees.js';

const brick='#c49372', stone='#f0e1c9', plinth='#c9b79d', rose='#a8775c';
const blue='#456571', glass=mat('#abd1dd',{roughness:.36});
const brass='#c0a071';
const badgeMap=new THREE.TextureLoader().load(new URL('./models/signs/taiwan-police-emblem.png',import.meta.url).href);
badgeMap.colorSpace=THREE.SRGBColorSpace;
const badgeM=new THREE.MeshStandardMaterial({map:badgeMap,alphaTest:.5,roughness:.8});
const titleMap=canvasTex((g,s)=>{
  g.fillStyle=blue; g.fillRect(0,0,s,s);
  g.strokeStyle='#d7b786'; g.lineWidth=4; g.strokeRect(8,14,s-16,s-28);
  g.fillStyle='#fff1d6'; g.font='bold 40px "PingFang TC","Noto Sans CJK TC",sans-serif';
  g.translate(s/2,s/2); g.scale(1,3.35);
  g.textAlign='center'; g.textBaseline='middle'; g.fillText('木星警察總部',0,0);
});
const titleM=new THREE.MeshStandardMaterial({map:titleMap,roughness:.77});

function footprint(){
  const s=new THREE.Shape();
  const points=[[-2.77,-.65],[-.88,1.48],[0,2.55],[.88,1.48],[2.77,-.65],[2.18,-1.72],[.7,-.68],[-.7,-.68],[-2.18,-1.72]];
  s.moveTo(points[0][0],-points[0][1]);
  s.lineTo(points[1][0],-points[1][1]);
  s.quadraticCurveTo(0,-points[2][1],points[3][0],-points[3][1]);
  for(const [x,z] of points.slice(4)) s.lineTo(x,-z);
  s.closePath();
  return s;
}

function solid(shape,y,h,material,scale=1,textured=false){
  const raw=new THREE.ExtrudeGeometry(shape,{depth:h,curveSegments:10,bevelEnabled:false});
  raw.rotateX(-Math.PI/2);
  const geometry=textured?roofUV(raw,1):raw;
  const mesh=add(new THREE.Mesh(geometry,material?.isMaterial?material:mat(material)));
  mesh.position.y=y;
  mesh.scale.set(scale,1,scale);
  return mesh;
}

function archShape(w,h){
  const r=w/2;
  const s=new THREE.Shape();
  s.moveTo(-r,0); s.lineTo(r,0); s.lineTo(r,h-r);
  s.absarc(0,h-r,r,0,Math.PI);
  s.closePath();
  return s;
}
const archFrame=new THREE.ShapeGeometry(archShape(.39,.65),8);
const archGlass=new THREE.ShapeGeometry(archShape(.305,.564),8);
function archWindow(x,y,z,angle){
  const g=new THREE.Group();
  g.position.set(x,y,z); g.rotation.y=angle;
  ROOT.add(g);
  add(new THREE.Mesh(archFrame,mat(stone)),g);
  const pane=add(new THREE.Mesh(archGlass,glass),g);
  pane.position.set(0,.035,.009);
  rbox(.021,.46,.028,blue,0,.042,.014,.003,g);
  rbox(.43,.045,.103,stone,0,-.032,.022,.008,g);
}

const potLeaf=new THREE.IcosahedronGeometry(.11,1);
const potGreens=['#6e985e','#80a76c','#91b778'].map(color=>mat(color,{flatShading:true}));
function planter(x,z,angle){
  const group=new THREE.Group();
  group.position.set(x,.091,z);
  group.rotation.y=angle;
  ROOT.add(group);
  rbox(.52,.135,.25,'#c1937c',0,0,0,.026,group);
  rbox(.55,.035,.28,stone,0,.13,0,.015,group);
  rbox(.46,.013,.20,'#867058',0,.164,0,.006,group);
  for(const [i,offset] of [-.15,0,.15].entries()){
    const shrub=add(new THREE.Mesh(potLeaf,potGreens[i]),group);
    shrub.position.set(offset,.21+(i===1?.035:0),0);
    shrub.scale.set(1,.84,.82);
  }
}

const lanternGlass=mat('#ffe4ac',{emissive:'#ffce87',emissiveIntensity:.28});
function entranceLamp(x){
  rbox(.081,.133,.03,blue,x,.73,2.337,.008);
  rbox(.063,.105,.054,lanternGlass,x,.752,2.374,.007);
  rbox(.086,.023,.071,brass,x,.856,2.374,.006);
  rbox(.087,.016,.067,blue,x,.737,2.374,.005);
}

const roofPavers=texMat('police-hq-roof',stoneTex('#b89680','#9c7e6b'),1,1);
function roofDetails(plan){
  // 沿屋頂外緣挖空女兒牆，保留屋面與轉角弧線。
  const parapet=plan.clone();
  parapet.holes.push(new THREE.Path(plan.getPoints(10).map(point=>point.multiplyScalar(.91))));
  solid(parapet,2.925,.13,rose,1.023);
  solid(parapet,3.055,.045,stone,1.028);

  const roof=solid(plan,2.927,.008,roofPavers,.97);
  const pos=roof.geometry.attributes.position, uv=roof.geometry.attributes.uv;
  for(let i=0;i<uv.count;i++) uv.setXY(i,pos.getX(i)*.68,pos.getZ(i)*.68);
  uv.needsUpdate=true;
  // 正面與斜邊等距，中央留給行人。
  const cornerX=1.84, frontZ=2.84, interval=1.06;
  for(const side of [-1,1]){
    stoneBollard(side*(cornerX-interval),frontZ);
    for(let i=0;i<3;i++) stoneBollard(side*(cornerX+i*interval/2),frontZ-i*interval*Math.sqrt(3)/2);
  }

  for(const side of [-1,1]){
    const skylight=new THREE.Group();
    skylight.position.set(side*1.58,2.935,.08);
    skylight.rotation.y=side*.84;
    ROOT.add(skylight);
    rbox(.77,.063,.43,stone,0,0,0,.018,skylight);
    rbox(.72,.073,.38,blue,0,.053,0,.014,skylight);
    for(const x of [-.231,0,.231]) rbox(.197,.019,.312,glass,x,.119,0,.008,skylight);
  }
}

function policeHQ(){
  const pad=hexPad(texMat('police-hq-paving',stoneTex('#e0d7c7','#c4b9a8'),1,1),.46,.085);
  const pos=pad.geometry.attributes.position, uv=pad.geometry.attributes.uv;
  for(let i=0;i<uv.count;i++) uv.setXY(i,pos.getX(i)*.84,pos.getZ(i)*.84);
  uv.needsUpdate=true;
  const plan=footprint();
  solid(plan,.09,.13,plinth,1.032);
  solid(plan,.22,2.47,wallMat(brick,2.3,2.4),1,true);
  for(const [y,h,scale] of [[.22,.09,1.015],[1.19,.1,1.018],[2.08,.085,1.017],[2.63,.13,1.029],[2.76,.06,1.05]]) solid(plan,y,h,stone,scale);
  solid(plan,2.82,.11,rose,1.023);
  roofDetails(plan);
  solid(plan,2.54,.028,plinth,1.012);

  // 兩側翼樓的窗和柱順著轉角排列。
  for(const side of [-1,1]){
    const angle=side*Math.atan2(2.13,1.89);
    for(const t of [.16,.43,.7,.94]){
      const x=side*(.88+1.89*t), z=1.48-2.13*t;
      archWindow(x+side*.016,.39,z+.015,angle);
      archWindow(x+side*.016,1.35,z+.015,angle);
      const g=new THREE.Group();
      g.position.set(x,2.25,z); g.rotation.y=angle; ROOT.add(g);
      rbox(.30,.235,.032,glass,0,0,.023,.008,g);
      rbox(.028,.26,.047,stone,0,-.012,.036,.005,g);
    }
    for(const t of [.36,.79]){
      planter(side*(.88+1.89*t+.27),1.48-2.13*t+.24,angle);
    }
    for(const t of [.03,.29,.56,.82]){
      const pier=rbox(.064,1.72,.069,stone,side*(.88+1.89*t),.32,1.48-2.13*t,.012);
      pier.rotation.y=angle;
    }
  }

  // 轉角門廊、陽臺與階梯狀冠頂。
  rbox(1.77,.053,.63,plinth,0,.092,2.20,.025);
  rbox(1.56,.060,.47,stone,0,.145,2.17,.019);
  rbox(1.07,.81,.12,stone,0,.205,2.018,.035);
  rbox(.88,.68,.08,blue,0,.236,2.076,.014);
  for(const x of [-.214,.214]){
    rbox(.388,.57,.036,glass,x,.273,2.128,.014);
    rbox(.024,.113,.026,brass,x*.34,.49,2.157,.005);
  }
  for(const x of [-.75,.75]){
    rbox(.16,.75,.18,stone,x,.205,2.24,.022);
    rbox(.24,.088,.24,plinth,x,.205,2.24,.013);
    rbox(.24,.075,.24,stone,x,.934,2.24,.013);
  }
  rbox(1.84,.135,.55,stone,0,1.005,2.09,.044);
  rbox(1.69,.14,.46,plinth,0,1.139,2.09,.033);
  const title=add(new THREE.Mesh(new THREE.PlaneGeometry(1.43,.34),titleM));
  title.position.set(0,1.315,2.343);
  rbox(1.49,.36,.105,blue,0,1.135,2.288,.016);
  rbox(.61,.61,.13,blue,0,1.665,2.033,.06);
  const badge=add(new THREE.Mesh(new THREE.PlaneGeometry(.465,.428),badgeM));
  badge.position.set(0,1.965,2.103);
  for(const side of [-1,1]){
    for(const x of [side*.52,side*.62,side*.72]) rbox(.028,.26,.077,stone,x,2.29,1.85,.005);
  }
  rbox(1.68,.29,.66,brick,0,2.84,1.69,.047);
  rbox(1.73,.063,.71,stone,0,3.13,1.69,.024);
  rbox(1.26,.17,.61,rose,0,3.19,1.68,.036);
  rbox(1.31,.063,.65,stone,0,3.35,1.68,.02);
  flag(-.21,1.67,.61,'city',3.42);
  for(const side of [-1,1]){
    entranceLamp(side*.75);
    const x=side*1.27;
    cyl(.24,.18,.20,plinth,x,.093,1.99,12);
    cyl(.259,.243,.045,stone,x,.27,1.99,12);
    cityTree(x,1.99,{kind:'p12',tint:'green',k:.43,y0:.29,rot:0});
  }
  for(const x of [-1.29,1.29]) cityTree(x,-1.75,{kind:'p12',tint:'green',k:.54,y0:.09,rot:0});
}

export const POLICE_HQ_LV=[['police','警察總部',policeHQ,'whole']];
export const POLICE_HQ_TOP=[0,4.11];
