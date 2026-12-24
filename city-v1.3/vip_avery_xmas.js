import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, add } from './people.js?v=nb1224d';

const palette={
  shirt:'#bf8eaf',rib:'#aa759c',skirt:'#754461',check:'#54354f',line:'#d19cbd',green:'#495a55',lace:'#dcaede',
};
const cloth=new Map();

function snowflake(g,x,y,r,color){
  g.save();
  g.translate(x,y);
  g.strokeStyle=color;
  g.lineWidth=Math.max(1.3,r*.17);
  g.lineCap='round';
  g.beginPath();
  for(let i=0;i<6;i++){
    g.moveTo(0,0); g.lineTo(0,-r);
    g.moveTo(-r*.26,-r*.71); g.lineTo(0,-r*.47); g.lineTo(r*.26,-r*.71);
    g.rotate(Math.PI/3);
  }
  g.stroke();
  g.restore();
}

function tree(g){
  g.fillStyle='#8a5d40';
  g.fillRect(-7,125,14,18);
  for(const [y,w,shade] of [[92,56,'#536e48'],[70,45,'#617b50'],[48,34,'#708957']]){
    g.fillStyle=shade;
    g.beginPath();
    g.moveTo(0,y); g.quadraticCurveTo(w*.40,y+25,w,y+37);
    g.quadraticCurveTo(w*.76,y+48,0,y+44);
    g.quadraticCurveTo(-w*.76,y+48,-w,y+37);
    g.quadraticCurveTo(-w*.40,y+25,0,y); g.fill();
    g.strokeStyle='#f0d4a6'; g.lineWidth=2.8; g.setLineDash([2,3]);
    g.beginPath(); g.moveTo(-w*.66,y+36); g.quadraticCurveTo(0,y+42,w*.63,y+24); g.stroke();
    g.setLineDash([]);
  }
  g.fillStyle='#f2c76e';
  g.beginPath();
  for(let i=0;i<10;i++){
    const a=i*Math.PI/5-Math.PI/2,r=i%2?5.4:11;
    if(i===0)g.moveTo(r*Math.cos(a),44+r*Math.sin(a));
    else g.lineTo(r*Math.cos(a),44+r*Math.sin(a));
  }
  g.closePath(); g.fill();
  for(const [x,y,color] of [[-13,74,'#eaa3af'],[16,91,'#f1c773'],[-23,108,'#dd859b'],[26,124,'#edb6c5'],[-5,130,'#f1c773']]){
    g.fillStyle=color; g.beginPath(); g.arc(x,y,4.2,0,Math.PI*2); g.fill();
  }
}

function textile(key,draw){
  if(!cloth.has(key)){
    const canvas=document.createElement('canvas');
    canvas.width=512; canvas.height=256;
    draw(canvas.getContext('2d'));
    const map=new THREE.CanvasTexture(canvas);
    map.colorSpace=THREE.SRGBColorSpace;
    map.wrapS=THREE.RepeatWrapping;
    map.anisotropy=4;
    cloth.set(key,map);
  }
  return M('#ffffff',{map:cloth.get(key),roughness:.89,side:THREE.DoubleSide});
}

function shirtMaterial(){
  return textile('shirt',g=>{
    g.fillStyle=palette.shirt; g.fillRect(0,0,512,256);
    g.fillStyle=palette.rib; g.fillRect(0,0,512,21); g.fillRect(0,232,512,24);
    for(let x=2;x<512;x+=6){
      g.fillStyle='rgba(96,51,67,.08)'; g.fillRect(x,0,1,256);
      g.strokeStyle='rgba(255,239,232,.15)'; g.lineWidth=1; g.beginPath();
      for(let y=24;y<230;y+=7){g.moveTo(x-1,y);g.lineTo(x+1,y+4);g.lineTo(x+3,y);}
      g.stroke();
    }
    for(const x of [0,512]){
      g.save(); g.translate(x,28); g.scale(.82,1.12);
      snowflake(g,-51,59,13,'#fff1dc'); snowflake(g,51,59,13,'#fff1dc');
      tree(g); g.restore();
    }
  });
}

function skirtMaterial(){
  return textile('skirt',g=>{
    g.fillStyle=palette.skirt;g.fillRect(0,0,512,256);
    for(let x=0;x<512;x+=64){
      g.fillStyle=palette.check;g.fillRect(x,0,24,256);
      g.fillStyle=palette.green;g.globalAlpha=.76;g.fillRect(x+28,0,9,256);g.globalAlpha=1;
      g.fillStyle=palette.line;g.fillRect(x+12,0,2,256);g.fillRect(x+48,0,2,256);
    }
    for(let y=5;y<256;y+=51){
      g.globalAlpha=.43;g.fillStyle=palette.check;g.fillRect(0,y,512,23);
      g.fillStyle=palette.green;g.fillRect(0,y+25,512,10);
      g.globalAlpha=.85;g.fillStyle=palette.line;g.fillRect(0,y+43,512,2);g.fillRect(0,y+48,512,1);
    }
    g.globalAlpha=1;
    for(let y=0;y<256;y+=3){g.fillStyle='rgba(250,231,222,.045)';g.fillRect(0,y,512,1);}
  });
}

function pleats(){
  const positions=[],uv=[],indices=[],steps=96;
  const profile=[[.128,.392,0],[.140,.359,.006],[.154,.325,.011],[.170,.278,.016],[.180,.231,.020],[.182,.210,.021],[.170,.208,.012]];
  const folds=[0,.30,.63,.92,1,.57,.15,0];
  for(const [row,[radius,y,depth]] of profile.entries()){
    for(let i=0;i<=steps;i++){
      const angle=i/steps*2*Math.PI;
      const r=radius+depth*folds[i%8];
      positions.push(r*Math.sin(angle),y+.004*folds[i%8]*depth/.021,.81*r*Math.cos(angle));
      uv.push(i/steps,(y-.208)/.184);
      if(row===0||i===steps)continue;
      const a=(row-1)*(steps+1)+i,b=a+steps+1;
      indices.push(a,b,a+1,b,b+1,a+1);
    }
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export function averyChristmasClothes(){
  const knit=shirtMaterial();
  const trim=M(palette.rib,{roughness:.88});
  const sleeve=M(palette.shirt,{roughness:.88});
  const leather=M('#a9754d',{roughness:.74});
  const toe=M('#b98457',{roughness:.70});
  const sole=M('#60422f',{roughness:.82});
  const lace=M(palette.lace,{roughness:.86});
  const badge=textile('boot-snowflake',g=>{
    g.scale(2,1);
    snowflake(g,128,128,105,palette.lace);
  });
  badge.transparent=true;
  badge.depthWrite=false;

  return {
    torso(body,lathe){
      add(body,lathe([[0,.375],[.134,.375],[.142,.389],[.139,.421],[.127,.472],
        [.111,.503],[.064,.523],[.048,.524],[0,.523]]),knit,[0,0,0],[0,0,0],[1,1,.8]).name='Avery Christmas shirt';
      add(body,new THREE.TorusGeometry(.053,.006,8,36),trim,[0,.521,0],[Math.PI/2,0,0],[1,.80,1]);
      const skirt=add(body,pleats(),skirtMaterial());
      skirt.name='Avery Christmas plaid skirt';
      return skirt;
    },
    sleeve(arm,lathe){
      add(arm,lathe([[0,-.089],[.047,-.089],[.052,-.080],[.053,-.027],[.047,.013],
        [.032,.034],[0,.040]],22),sleeve,[0,0,0],[0,0,0],[1,1,1.04]);
      add(arm,new THREE.TorusGeometry(.047,.006,8,22),trim,[0,-.083,0],[Math.PI/2,0,0],[1,1.04,1]);
    },
    boots(leg,side){
      add(leg,new RoundedBoxGeometry(.111,.021,.147,3,.009),sole,[0,-.249,.024]).name='Avery Christmas boots';
      add(leg,new RoundedBoxGeometry(.106,.052,.139,4,.025),leather,[0,-.224,.024]);
      add(leg,new RoundedBoxGeometry(.097,.043,.075,4,.020),toe,[0,-.222,.060]);
      add(leg,new RoundedBoxGeometry(.087,.088,.088,4,.022),leather,[0,-.176,-.004]);
      add(leg,new THREE.TorusGeometry(.041,.004,8,24),leather,[0,-.151,-.005],[Math.PI/2,0,0]);
      for(const [y,z] of [[-.160,.043],[-.172,.044],[-.184,.047],[-.196,.054]]){
        for(const flip of [-1,1]){
          const route=new THREE.LineCurve3(new THREE.Vector3(-.023,-.004*flip,0),new THREE.Vector3(.023,.004*flip,0));
          add(leg,new THREE.TubeGeometry(route,1,.0024,6),lace,[0,y,z+flip*.0007]);
        }
      }
      for(const flip of [-1,1]){
        const ribbon=new THREE.CatmullRomCurve3([
          [0,0,0],[.014,.007,0],[.026,.008,-.003],[.021,-.003,-.003],[0,0,0],
        ].map(([x,y,z])=>new THREE.Vector3(flip*x,y,z)));
        add(leg,new THREE.TubeGeometry(ribbon,10,.0025,6),lace,[0,-.156,.053]);
      }
      add(leg,new THREE.PlaneGeometry(.024,.024),badge,[side*.040,-.179,.036],[0,side*.68,0]);
    },
  };
}
