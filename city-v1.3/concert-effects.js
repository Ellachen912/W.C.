import * as T from 'three';

export function createCherryPetals(parent){
  const trees=[
    [-2.36,1.57,2.18],[2.37,1.57,2.14],
    [-2.12,1.41,-2.42],[2.02,1.34,-2.43],
  ];
  const perTree=6;
  const shape=new T.Shape();
  shape.moveTo(0,-.56);
  shape.bezierCurveTo(-.29,-.31,-.51,.03,-.45,.31);
  shape.quadraticCurveTo(-.40,.66,-.04,.39);
  shape.quadraticCurveTo(.29,.65,.43,.33);
  shape.bezierCurveTo(.51,.06,.26,-.36,0,-.56);
  const geometry=new T.ShapeGeometry(shape,5);
  const fading=new T.InstancedBufferAttribute(new Float32Array(trees.length*perTree),1);
  fading.setUsage(T.DynamicDrawUsage);
  geometry.setAttribute('petalOpacity',fading);
  const material=new T.MeshBasicMaterial({side:T.DoubleSide,transparent:true,depthWrite:false});
  material.onBeforeCompile=shader=>{
    shader.vertexShader='attribute float petalOpacity; varying float vPetalOpacity;\n'+shader.vertexShader
      .replace('#include <color_vertex>','#include <color_vertex>\nvPetalOpacity=petalOpacity;');
    shader.fragmentShader='varying float vPetalOpacity;\n'+shader.fragmentShader
      .replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.a *= vPetalOpacity;');
  };
  const mesh=new T.InstancedMesh(geometry,material,fading.count);
  mesh.name='櫻花落瓣';
  mesh.userData.moving=1;
  mesh.raycast=()=>{};
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.frustumCulled=false;
  mesh.visible=false;
  const pose=new T.Object3D();
  const palette=['#ffc6d7','#f19ab8','#fff0e9','#e98cae'].map(c=>new T.Color(c));
  for(let i=0;i<fading.count;i++) mesh.setColorAt(i,palette[i%palette.length]);
  parent.add(mesh);

  return (time,visible)=>{
    mesh.visible=visible;
    if(!mesh.visible) return;
    for(let i=0;i<fading.count;i++){
      const tree=Math.floor(i/perTree);
      const [x,y,z]=trees[tree];
      const cycle=7.2+(i%4)*.47;
      const fall=4.4+(i%3)*.30;
      const age=(time+(i%perTree)*1.22+tree*.87)%cycle;
      const progress=Math.min(1,age/fall);
      const azimuth=i*2.39996;
      const size=.075+(i%5)*.009;
      pose.position.set(
        x+Math.cos(azimuth)*.31+.52*progress+.14*Math.sin(progress*8+azimuth),
        T.MathUtils.lerp(y+(i%3)*.10,.15,progress),
        z+Math.sin(azimuth)*.28+Math.sign(z)*.33*progress+.12*Math.cos(progress*9+azimuth),
      );
      pose.rotation.set(.74+Math.sin(age*2.2+azimuth)*.52,age*1.36+azimuth,age*1.53+azimuth);
      pose.scale.setScalar(size);
      pose.updateMatrix();
      mesh.setMatrixAt(i,pose.matrix);
      fading.setX(i,Math.min(1,progress*15,(1-progress)*5)*.92);
    }
    mesh.instanceMatrix.needsUpdate=true;
    fading.needsUpdate=true;
  };
}
