import { CatmullRomCurve3, Vector3 } from 'three';

export const START_X = -2.85;
export const FLIGHT_END = 34;
export const ROUTE_Z = 2.94;
const cruiseHeight = 5.8;
const groundHeight = .14;
const liftX = 6.45;
const touchdownX = -6.4;
const route = new CatmullRomCurve3([
  [17,cruiseHeight,ROUTE_Z], [21,cruiseHeight,ROUTE_Z], [24,cruiseHeight,-3], [15,cruiseHeight,-23],
  [-13,cruiseHeight,-39], [-36,cruiseHeight,-39], [-48,cruiseHeight,-32],
  [-50,cruiseHeight,-19], [-40,cruiseHeight,-3], [-27,cruiseHeight,ROUTE_Z],
  [-20,cruiseHeight,ROUTE_Z],
].map(point=>new Vector3(...point)));
export const routePoints = route.getSpacedPoints(80);
export const ease = t => {
  const k=Math.max(0,Math.min(1,t));
  return k*k*(3-2*k);
};
const lerp=(a,b,k)=>a+(b-a)*k;

export function sampleFlight(t){
  let x=START_X,y=groundHeight,z=ROUTE_Z,yaw=0,pitch=0,bank=0;
  if(t>=0&&t<4){
    x=lerp(START_X,liftX,(t/4)**2);
  }else if(t>=4&&t<7){
    const k=(t-4)/3;
    x=lerp(liftX,17,k);
    y=lerp(groundHeight,cruiseHeight,ease(k));
    pitch=.22*Math.sin(Math.PI*k);
  }else if(t>=7&&t<25){
    const k=(t-7)/18;
    ({x,y,z}=route.getPointAt(k));
    const tangent=route.getTangentAt(k), ahead=route.getTangentAt(Math.min(1,k+.015));
    yaw=-Math.atan2(tangent.z,tangent.x);
    bank=Math.max(-.27,Math.min(.27,(tangent.x*ahead.z-tangent.z*ahead.x)*2.4))*ease(k/.05)*ease((1-k)/.06);
  }else if(t>=25&&t<30){
    const k=(t-25)/5;
    x=lerp(-20,touchdownX,k);
    y=lerp(groundHeight,cruiseHeight,1-ease(k));
    pitch=-.18*Math.sin(Math.PI*k);
  }else if(t>=30&&t<FLIGHT_END){
    const k=(t-30)/(FLIGHT_END-30);
    x=lerp(touchdownX,START_X,1-(1-k)**2);
  }
  return {x,y,z,yaw,pitch,bank,wide:ease((t-1)/5)*ease((32-t)/6)};
}
