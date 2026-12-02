import * as THREE from 'three';
import { add, anims, cyl, drops, hexPad, mat, rbox, sphere } from './lib.js';

const frame='#367d6b', trim='#235c56', ivory='#f8efdb', soil='#82604b';
const glass=mat('#aadecf',{transparent:true,opacity:.20,depthWrite:false,side:THREE.DoubleSide});
const lamp=mat('#ff9ee2',{emissive:'#cc4ca2',emissiveIntensity:.65});
const foliage=['#5a9b50','#78ad55','#94bc53'].map(color=>mat(color,{flatShading:true}));
const leafShape=new THREE.SphereGeometry(.085,7,4);
const box=(w,h,d,c,x,y,z,p)=>rbox(w,h,d,c,x,y,z,.025,p);

const unitBox=new THREE.BoxGeometry();
function beam(w,h,d,color,x,y,z){
  const mesh=add(new THREE.Mesh(unitBox,typeof color==='string'?mat(color):color));
  mesh.scale.set(w,h,d);
  mesh.position.set(x,y+h/2,z);
  return mesh;
}

function greenhouse(width,depth,levels){
  const z=-.72, x=-.62, floor=.18, step=1.34;
  for(let level=0;level<levels;level++){
    const y=floor+level*step;
    beam(width,.12,depth,ivory,x,y-.12,z);
    for(const side of [-1,1]){
      const edge=x+side*width/2;
      beam(.025,step-.08,depth,glass,edge,y,z);
      for(const offset of [-depth/2,0,depth/2]) beam(.075,step,.075,frame,edge,y,z+offset);
      beam(.08,.075,depth,trim,edge,y+step-.075,z);
    }
    for(const side of [-1,1]){
      const edge=z+side*depth/2;
      beam(width,.07,.075,trim,x,y+step-.07,edge);
      beam(width,step-.1,.025,glass,x,y,edge);
      for(const divider of [-1,1]) beam(.055,step,.06,frame,x+divider*width/6,y,edge);
    }
    for(let row=0;row<3;row++){
      const rz=z+(row-1)*depth*.28;
      beam(width*.79,.15,.35,ivory,x,y+.24,rz);
      beam(width*.75,.045,.29,soil,x,y+.39,rz);
      for(const side of [-1,1]) beam(.10,.24,.14,trim,x+side*width*.31,y,rz);
      for(let plant=0;plant<7;plant++){
        const px=x+(plant-3)*width*.105;
        cyl(.018,.024,.14,frame,px,y+.43,rz,6);
        for(const side of [-1,1]){
          const leaf=add(new THREE.Mesh(leafShape,foliage[(row+plant+level)%3]));
          leaf.position.set(px+side*.052,y+.55,rz);
          leaf.scale.set(1,.47,.71); leaf.rotation.z=side*.45;
        }
      }
      beam(width*.72,.045,.085,lamp,x,y+1.05,rz);
    }
  }
  const roof=floor+step*levels;
  for(const side of [-1,1]){
    const roofSlope=.27, slope=Math.atan(roofSlope), length=width/2*Math.hypot(1,roofSlope);
    beam(length,.024,depth,glass,x+side*width/4,roof+width*roofSlope/4,z).rotation.z=-side*slope;
    for(const edge of [-1,1]){
      beam(length,.065,.08,frame,x+side*width/4,roof+width*roofSlope/4,z+edge*depth/2).rotation.z=-side*slope;
    }
  }
  beam(.075,.075,depth,trim,x,roof+width*.135,z);
  for(let panel=0;panel<2;panel++){
    const zPanel=z-.47+panel*.79;
    beam(.69,.055,.66,trim,x+width*.26,roof+width*.065+.035,zPanel).rotation.z=-.264;
    beam(.61,.024,.58,'#467399',x+width*.26,roof+width*.065+.093,zPanel).rotation.z=-.264;
  }
  for(const offset of [-.32,.32]) beam(.065,.96,.07,trim,x+offset,.13,z+depth/2+.025);
  beam(.70,.07,.075,trim,x,1.07,z+depth/2+.025);
}

function workshop(x,z,width){
  box(width,1.03,1.37,ivory,x,.08,z);
  box(width+.14,.16,1.51,trim,x,1.11,z);
  box(width+.11,.055,1.42,frame,x,1.27,z);
  for(const side of [-1,1]){
    box(.65,.58,.065,trim,x+side*.47,.34,z+.697);
    box(.56,.48,.071,'#d9e9b0',x+side*.47,.39,z+.714);
  }
  const wheel=cyl(.17,.17,.10,'#b7a78d',x-.47,.57,z+.80,14);
  wheel.rotation.x=Math.PI/2;
  for(const y of [.48,.67]) box(.42,.055,.08,'#ab754c',x+.47,y,z+.79);
  for(const offset of [-.12,.12]){
    const cheese=cyl(.072,.072,.075,'#ecc462',x+.47+offset,.72,z+.86,12);
    cheese.rotation.x=Math.PI/2;
  }
  for(const offset of [-.48,-.26]){
    const sack=sphere(.15,'#ccab80',x+offset,.21,z+1.02);
    sack.scale.set(.68,1,.76);
    box(.09,.04,.10,'#a9845b',x+offset,.34,z+1.02);
  }
  for(const offset of [.04,.28]) {
    cyl(.088,.10,.23,'#bfd3ce',x+offset,.06,z+1.01,10);
    cyl(.065,.069,.055,'#789f98',x+offset,.29,z+1.01,10);
  }
  for(const [offset,color] of [[-.55,'#c9934e'],[-.28,'#fff6dc'],[-.01,'#e4c183']]){
    box(.22,.21,.21,ivory,x+offset,.06,z+1.37);
    cyl(.070,.085,.045,color,x+offset,.27,z+1.37,9);
  }
  cyl(.145,.145,.09,'#e7b24f',x+.55,.06,z+1.02,14);
  cyl(.20,.20,.44,'#77aeb4',x+width*.41,.06,z-.83,12);
  cyl(.22,.22,.055,trim,x+width*.41,.50,z-.83,12);
}

function conveyor(){
  const x=2.18, start=-.25, end=2.49, length=end-start;
  box(.91,.11,length+.06,trim,x,.28,(start+end)/2);
  const colors=['#6d9e52','#dfe9e0','#d97860','#819a55'];
  for(let i=0;i<colors.length;i++){
    const lane=x+(i-1.5)*.198;
    box(.146,.026,length,colors[i],lane,.40,(start+end)/2);
    const cargo=i===1?cyl(.054,.062,.14,colors[i],lane,.44,end,8):
      sphere(.074,colors[i],lane,.52,end,{flatShading:true});
    drops.push({d:cargo,curve:new THREE.LineCurve3(new THREE.Vector3(lane,.52,end-.07),
      new THREE.Vector3(lane,.52,start+.07)),o:i*.23});
  }
}

function drone(){
  const body=new THREE.Group();
  add(body);body.userData.moving=1;
  box(.25,.09,.19,ivory,0,0,0,body);
  box(.08,.050,.23,'#6bd8bc',0,.08,0,body);
  const rotors=[];
  for(const x of [-.18,.18]) for(const z of [-.12,.12]){
    box(.18,.024,.035,trim,x*.65,.046,z,body);
    const rotor=box(.18,.015,.028,frame,x,.105,z,body);
    rotors.push(rotor);
  }
  anims.push(t=>{
    body.position.set(-.52+2.04*Math.cos(t*.63),4.66+.10*Math.sin(t*1.9),-.68+1.48*Math.sin(t*.63));
    body.rotation.y=-t*.63;
    for(const rotor of rotors) rotor.rotation.y=t*28;
  });
}

function build(level){
  const advanced=level===2;
  hexPad('#c6d29a');
  greenhouse(advanced?3.60:2.88,advanced?2.74:2.40,advanced?3:1);
  workshop(advanced?2.15:1.90,-1.00,advanced?1.79:1.48);
  box(1.10,.045,1.28,'#e4dcc2',-.62,.06,1.52);
  if(advanced){conveyor();drone();}
}

export const AGRI_LV=[1,2].map(level=>['agri','農產加工廠',()=>build(level),'whole']);
export const AGRI_TOP=[0,2.05,4.95];
