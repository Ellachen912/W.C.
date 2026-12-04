import * as THREE from 'three';

const coatSwatches=new Set(['250,215,160','237,187,153']);

// The spots use rest-space coordinates so they wrap around the model and move with it.
export function applyGiraffeCoat(mesh,coordinates,mask,count) {
  const attribute=new Float32Array(count*4);
  for(let i=0;i<count;i++){
    const j=i*3;
    attribute.set([coordinates[j],coordinates[j+1],coordinates[j+2],mask[i]],i*4);
  }
  mesh.geometry.setAttribute('coatPosition',new THREE.BufferAttribute(attribute,4));
  mesh.material.onBeforeCompile=shader=>{
    shader.uniforms.coatBase={value:new THREE.Color('#e4c288')};
    shader.uniforms.coatDark={value:new THREE.Color('#794528')};
    shader.uniforms.coatLight={value:new THREE.Color('#a26634')};
    shader.vertexShader=shader.vertexShader.replace('#include <common>',
      '#include <common>\nattribute vec4 coatPosition;\nvarying vec4 giraffeCoat;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\ngiraffeCoat = coatPosition;');
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>',`#include <common>
varying vec4 giraffeCoat;
uniform vec3 coatBase;
uniform vec3 coatDark;
uniform vec3 coatLight;

vec3 coatHash(vec3 p) {
  return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),
    dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);
}

vec3 coatColor(vec3 surface) {
  vec3 p=surface*vec3(13.4,12.4,13.4);
  p+=.19*sin(p.yzx*2.45+sin(p.zxy*2.15))+.10*sin(p.zxy*6.1);
  vec3 cell=floor(p);
  vec3 pos=fract(p);
  float nearest=10.0, second=10.0, third=10.0, patchTone=0.0;
  for(int x=-1;x<=1;x++){
    for(int y=-1;y<=1;y++){
      for(int z=-1;z<=1;z++){
        vec3 offset=vec3(float(x),float(y),float(z));
        vec3 random=coatHash(cell+offset);
        vec3 delta=offset+.12+random*.76-pos;
        float distance=dot(delta,delta);
        if(distance<nearest){
          third=second;
          second=nearest;
          nearest=distance;
          patchTone=random.y;
        }else if(distance<second){
          third=second;
          second=distance;
        }else{
          third=min(third,distance);
        }
      }
    }
  }
  float outline=sqrt(second)-sqrt(nearest);
  float junction=sqrt(third)-sqrt(second);
  float spot=smoothstep(.069,.113,outline-max(0.0,.115-junction)*.48);
  float coverage=smoothstep(.10,.32,surface.y)*(1.0-smoothstep(.86,.985,surface.y));
  vec3 brown=mix(coatDark,coatLight,patchTone);
  return mix(coatBase,brown,spot*coverage);
}
`).replace('#include <color_fragment>',`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,coatColor(giraffeCoat.xyz),giraffeCoat.w);`);
  };
}

export function giraffeCoatMask(key) {
  return coatSwatches.has(key)?1:0;
}
