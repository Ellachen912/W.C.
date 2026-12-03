import * as THREE from 'three';

export function keeperHat(head,radius,material) {
  const hat=new THREE.Group();
  hat.name='飼育員工作帽';
  hat.scale.setScalar(radius/.15);
  head.add(hat);

  function mesh(geometry,color) {
    const part=new THREE.Mesh(geometry,material(color));
    part.castShadow=true;
    hat.add(part);
    return part;
  }
  // Work from the inside of the crown, along the underside of the brim, then up the outside.
  const silhouette=[
    [0,.093],[.138,.093],[.158,.073],[.181,.045],
    [.189,.048],[.190,.053],[.172,.078],[.147,.106],
    [.141,.143],[.126,.177],[.120,.182],[.092,.185],[0,.185],
  ];
  const fabric=mesh(new THREE.LatheGeometry(silhouette.map(p=>new THREE.Vector2(...p)),48),'#825537');
  fabric.scale.z=.98;

  // Two close rows of tone-on-tone stitching follow the brim all the way around.
  for(const [r,y] of [[.166,.085],[.179,.069]]){
    const stitch=mesh(new THREE.TorusGeometry(r,.00135,5,48),'#a07453');
    stitch.rotation.x=-Math.PI/2;
    stitch.position.y=y;
    stitch.scale.y=.98;
  }
  return hat;
}
