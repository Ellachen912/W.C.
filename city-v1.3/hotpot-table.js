/* 正式火鍋店外的雙人餐桌與椅子：尺度與動作共用。 */
import * as THREE from 'three';
import * as L from './lib.js';
export const HOTPOT_TABLE=Object.freeze({at:[-.22,1.04],x:.30,z:.045,seat:.354,top:.49,sink:{m:.110,a:.095},yaw:{m:.98,a:-.98}});
export function addHotpotTable(parent){
 const {at:[x,z],x:dx,z:dz,seat,top,yaw}=HOTPOT_TABLE,g=new THREE.Group();
 g.name='Hotpot outdoor dining';g.position.set(x,0,z);parent.add(g);
 const wood='#b98156',frame='#744832',cushion='#b76051';
 L.cyl(.223,.223,.035,wood,0,top-.035,0,24,g);
 L.cyl(.038,.050,top-.16,frame,0,.09,0,12,g);
 L.cyl(.115,.13,.03,frame,0,.09,0,16,g);
 for(const [k,s] of [['m',-1],['a',1]]){
   const c=new THREE.Group();c.position.set(s*dx,0,dz);c.rotation.y=yaw[k];g.add(c);
   L.rbox(.225,.035,.205,cushion,0,seat-.035,0,.017,c);
   for(const a of [-1,1])for(const b of [-1,1])L.rbox(.032,seat-.125,.032,frame,a*.078,.09,b*.066,.005,c);
   for(const a of [-1,1])L.rbox(.033,.18,.037,frame,a*.085,seat-.025,-.086,.006,c);
   L.rbox(.207,.095,.034,wood,0,seat+.079,-.086,.009,c);
 }
 return g;
}
