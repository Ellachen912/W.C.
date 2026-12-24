import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, add } from './people.js?v=nb1224d';

const palette={
  shirt:'#d68e9c',rib:'#ba7284',skirt:'#a34c59',check:'#a34c59',line:'#f1cc77',green:'#a34c59',lace:'#a34c59',
};
const cloth=new Map();

function star(g,x,y,r,color){
 g.fillStyle=color;g.beginPath();
 for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,rr=i%2?r*.43:r;const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?g.lineTo(px,py):g.moveTo(px,py);}
 g.closePath();g.fill();
}
function snowflake(g,x,y,r,color){
 g.strokeStyle=color;g.lineWidth=1.5;
 for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(x+Math.cos(a)*r*.25,y+Math.sin(a)*r*.25);g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);g.stroke();}
}
function tree(g){snowflake(g,0,88,33,'#f8d486');star(g,-36,135,8,'#f8d486');star(g,31,44,7,'#f8d486');}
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
    for(let x=24;x<512;x+=70)for(let y=30;y<235;y+=62)star(g,x+(y%2?12:0),y,7,'#f2cf80');
    g.fillStyle='#e9bc67';g.fillRect(0,0,512,8);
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

export function averyNewYearClothes(){
  const knit=shirtMaterial();
  const trim=M(palette.rib,{roughness:.88});
  const sleeve=M(palette.shirt,{roughness:.88});
  const leather=M('#bd9b7a',{roughness:.74});
  const toe=M('#cbaa88',{roughness:.70});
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
