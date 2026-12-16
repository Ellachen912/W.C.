import * as THREE from 'three';

const doors = new WeakMap();
const moving = new Set();

export function registerVisitDoor(entrance, apply) {
  for (const hinge of entrance.children) {
    if (hinge.userData.moving) hinge.traverse(part=>{ part.userData.noRay = true; });
  }
  doors.set(entrance, {entrance, apply, progress: 0, hold: 0});
}

// Leave a wider lobby beyond the narrower entrance, inside the existing footprint.
export function recessedEntryWall(box, x, y, z, w, h, d, material, entry) {
  if (!entry) {
    box(w,h,d,material,x,y,z,.04);
    return;
  }
  const {width,height} = entry;
  const front=z+d/2, frontThickness=.115;
  const lobbyWidth=width+.48, flank=(w-lobbyWidth)/2;
  const lobbyDepth=d-.12, rear=front-lobbyDepth;
  const hallDepth=lobbyDepth-.27, openingZ=front-hallDepth;
  const portalWidth=width*.88, portalHeight=height*.83;
  for (const side of [-1,1]) {
    box(flank,h,d,material,x+side*(lobbyWidth+flank)/2,y,z,.015);
    const jamb=(lobbyWidth-width)/2;
    box(jamb+.008,height,frontThickness,material,
      x+side*(width+jamb)/2,y,front-frontThickness/2,.008);
    const portalPier=(lobbyWidth-portalWidth)/2;
    box(portalPier+.008,portalHeight,.065,'#b9a58d',
      x+side*(portalWidth+portalPier)/2,y,openingZ,.007);
    box(.021,.095,hallDepth-frontThickness,'#81644e',
      x+side*(lobbyWidth/2-.015),y,front-(hallDepth+frontThickness)/2,.004);
    box(.024,.46,hallDepth-frontThickness,'#ddd1ba',
      x+side*(lobbyWidth/2-.016),y+.096,front-(hallDepth+frontThickness)/2,.005);
  }
  box(lobbyWidth+.008,h-height,d,material,x,y+height,z,.008);
  box(lobbyWidth+.008,height,d-lobbyDepth,'#5d5149',x,y,rear-(d-lobbyDepth)/2,.008);
  box(lobbyWidth+.008,height-portalHeight,.065,'#b9a58d',x,y+portalHeight,openingZ,.007);
  box(lobbyWidth,.012,lobbyDepth,'#d7c7b2',x,y,front-lobbyDepth/2,.004);
  // Narrow runner and floor seams make the space behind the threshold visible.
  box(width*.72,.006,hallDepth-.20,'#926648',x,y+.013,front-hallDepth/2-.025,.008);
  for (let joint=.14; joint<hallDepth-.10; joint+=.18) {
    box(lobbyWidth-.07,.003,.008,'#b2a18a',x,y+.012,front-joint,.001);
  }
  box(width*.67,.021,.09,'#fff0cf',x,y+height-.033,front-.30,.006);
}

export function visitorArchDoor(parent, box, mat, sphere, gold, {x=0,y,z,width,height,color,frame}) {
  const entrance = new THREE.Group();
  entrance.name = 'Visitor entrance';
  entrance.position.set(x,y,z);
  parent.add(entrance);
  for (const sign of [-1,1]) {
    box(.058,height,.075,frame,sign*(width/2+.029),0,.008,.013,entrance);
  }
  const rim = new THREE.Mesh(new THREE.CircleGeometry(width/2+.058,20,0,Math.PI),mat(frame));
  const inset = new THREE.Mesh(new THREE.CircleGeometry(width/2,20,0,Math.PI),mat(color));
  rim.position.set(0,height,.046);
  inset.position.set(0,height,.049);
  entrance.add(rim,inset);
  const hinges = [-1,1].map(sign => {
    const hinge = new THREE.Group();
    hinge.position.set(sign*width/2,0,.026);
    hinge.userData.moving = true;
    entrance.add(hinge);
    const panel = box(width/2-.009,height-.018,.034,color,-sign*width/4,.005,0,.007,hinge);
    panel.castShadow = false;
    const knob = sphere(.025,gold(),-sign*(width/2-.061),height*.5,.024,{},hinge);
    knob.castShadow = false;
    return hinge;
  });
  registerVisitDoor(entrance, progress => {
    hinges[0].rotation.y = progress*1.44;
    hinges[1].rotation.y = -progress*1.44;
  });
  return entrance;
}

export function visitDoorFor(lot) {
  const entrance = lot.getObjectByName('Visitor entrance');
  if (!entrance) return null;
  const door = doors.get(entrance);
  if (!door) return null;
  const point = entrance.getWorldPosition(new THREE.Vector3());
  return {door, x: point.x, z: point.z};
}

export function approachVisitDoor(entry, position) {
  if (!entry || (position.x-entry.x)**2+(position.z-entry.z)**2 > .68**2) return;
  entry.door.hold = .55;
  moving.add(entry.door);
}

export function updateVisitDoors(dt) {
  for (const door of moving) {
    if (!door.entrance.parent) {
      moving.delete(door);
      continue;
    }
    door.hold = Math.max(0,door.hold-dt);
    const target = door.hold>0 ? 1 : 0;
    const progress = THREE.MathUtils.damp(door.progress,target,target?19:9,dt);
    door.progress = Math.abs(progress-target)<.001 ? target : progress;
    door.apply(door.progress);
    if (door.progress===0 && target===0) moving.delete(door);
  }
}
