import * as THREE from 'three';
import {applyGiraffeCoat,giraffeCoatMask} from './giraffe-coat.js';

const palettes={
  giraffe:new Map([['250,215,160','#e4c288'],['237,187,153','#795034']]),
  elephant:new Map([['116,116,116','#78899a'],['197,197,197','#c6ced4']]),
  ostrich:new Map([['49,48,48','#34323c'],['241,148,138','#dc927c'],
    ['254,245,231','#fff3d9'],['237,187,153','#c99270']]),
};
const smooth=THREE.MathUtils.smoothstep;

export function colorAnimal(model,id){
  const deer=id==='doe'||id==='stag';
  const box=new THREE.Box3().setFromObject(model,true);
  const size=box.getSize(new THREE.Vector3()),mid=box.getCenter(new THREE.Vector3());
  const height=size.y, span=Math.max(size.x,size.z);
  const body=new THREE.Color(id==='doe'?'#bb7a45':'#a2633b');
  const back=new THREE.Color('#784526');
  const legs=new THREE.Color('#51372d');
  const belly=new THREE.Color('#eed6a7');
  const antler=new THREE.Color('#c6ae8c');
  const color=new THREE.Color(), point=new THREE.Vector3();
  model.traverse(mesh=>{
    if(!mesh.isMesh||!mesh.material.map?.image) return;
    const source=mesh.material.map;
    const canvas=document.createElement('canvas');
    canvas.width=source.image.width;canvas.height=source.image.height;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(source.image,0,0);
    const {data}=ctx.getImageData(0,0,canvas.width,canvas.height);
    const {position,uv}=mesh.geometry.attributes;
    const colors=new Float32Array(position.count*3);
    const coat=id==='giraffe'?new Float32Array(position.count*3):null;
    const mask=coat?new Float32Array(position.count):null;
    for(let i=0;i<position.count;i++){
      const x=Math.min(canvas.width-1,Math.max(0,Math.floor(uv.getX(i)*canvas.width)));
      const y=Math.min(canvas.height-1,Math.max(0,Math.floor(uv.getY(i)*canvas.height)));
      const px=(y*canvas.width+x)*4;
      const key=data.slice(px,px+3).join(',');
      if(coat){
        point.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);
        const h=(point.y-box.min.y)/height;
        coat.set([(point.x-mid.x)/height,h,(point.z-mid.z)/height],i*3);
        mask[i]=giraffeCoatMask(key)*(1-smooth(h,.885,.975));
      }
      if(deer&&key==='237,187,153'){
        point.fromBufferAttribute(position,i).applyMatrix4(mesh.matrixWorld);
        const h=(point.y-box.min.y)/height;
        const side=Math.abs(id==='doe'?.43*(point.x-mid.x)+.9*(point.z-mid.z):.92*(point.x-mid.x)-.4*(point.z-mid.z))/span;
        color.copy(body).lerp(back,smooth(h,.53,.81)*.72)
          .lerp(legs,1-smooth(h,.095,.30))
          .lerp(belly,smooth(h,.32,.43)*(1-smooth(h,.53,.67))*(1-smooth(side,.055,.185))*.81);
      }else if(deer&&key==='246,221,204') color.copy(antler);
      else if(deer&&key==='239,154,154') color.set('#b97467');
      else if(palettes[id]?.has(key)) color.set(palettes[id].get(key));
      else color.setRGB(data[px]/255,data[px+1]/255,data[px+2]/255,THREE.SRGBColorSpace);
      color.toArray(colors,i*3);
    }
    mesh.geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
    mesh.material=mesh.material.clone();
    mesh.material.map=null;
    mesh.material.color.set('#ffffff');
    mesh.material.vertexColors=true;
    mesh.material.roughness=.84;
    if(coat) applyGiraffeCoat(mesh,coat,mask,position.count);
  });
}
