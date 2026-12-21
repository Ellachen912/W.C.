import * as THREE from 'three';
export function buildExpressions({originalMouth,P,HR,face,mInk,mouthPitch,lashes=false}){
const mouths={原版:originalMouth,微笑:originalMouth,閉眼:originalMouth};
function surfacePoint(yaw,pitch,x,y,depth=.003){const c=P(yaw,pitch),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),c.clone().normalize());return new THREE.Vector3(x,y,0).applyQuaternion(q).add(c).normalize().multiplyScalar(HR+depth);}
// Project mouth vertices onto the actual cheek/chin surface, keeping the tongue above the fill.
function mouthPoint(yaw,pitch,x,y,depth){
  const v=surfacePoint(yaw,pitch,x,y,0).normalize();
  return P(Math.atan2(v.x,v.z),Math.asin(v.y)).addScaledVector(v,depth);
}
function faceFill(yaw,pitch,pts,color,depth,subdiv=8){const contour=pts.map(p=>new THREE.Vector2(...p));if(contour[0].distanceTo(contour.at(-1))<1e-7)contour.pop();const triangles=THREE.ShapeUtils.triangulateShape(contour,[]),pos=[];for(const tri of triangles){const [a,b,c]=tri.map(i=>contour[i]);const N=subdiv;function p(i,j){const u=i/N,v=j/N;return mouthPoint(yaw,pitch,a.x+(b.x-a.x)*u+(c.x-a.x)*v,a.y+(b.y-a.y)*u+(c.y-a.y)*v,depth).toArray();}for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){pos.push(...p(i,j),...p(i+1,j),...p(i,j+1));if(i+j<N-1)pos.push(...p(i+1,j),...p(i+1,j+1),...p(i,j+1));}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.computeVertexNormals();const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}));face.add(m);return m;}
function mouthGroup(pts, tongue){const g=new THREE.Group();face.add(g);const base=faceFill(0,mouthPitch,pts,'#793b2c',.004);g.add(base);if(tongue){const t=faceFill(0,mouthPitch,tongue,'#e77e68',.005);g.add(t);}return g;}
const laughShape=new THREE.Shape();laughShape.moveTo(-.042,-.018);laughShape.quadraticCurveTo(0,-.032,.042,-.018);laughShape.bezierCurveTo(.039,-.052,.022,-.072,0,-.073);laughShape.bezierCurveTo(-.022,-.072,-.039,-.052,-.042,-.018);laughShape.closePath();
const tongueShape=new THREE.Shape();tongueShape.moveTo(-.025,-.057);tongueShape.quadraticCurveTo(0,-.043,.025,-.057);tongueShape.quadraticCurveTo(.015,-.070,0,-.070);tongueShape.quadraticCurveTo(-.015,-.070,-.025,-.057);tongueShape.closePath();
mouths['開心大笑']=mouthGroup(laughShape.getPoints(24).map(p=>[p.x,p.y]),tongueShape.getPoints(24).map(p=>[p.x,p.y]));
// 唱歌時保留睜眼，沿用開心大笑的嘴形。
mouths.singOpen=mouths['開心大笑'];
const soft=p=>[p.x*.88,-.023+(p.y+.023)*.58];
mouths.singSoft=mouthGroup(laughShape.getPoints(24).map(soft),tongueShape.getPoints(24).map(soft));
const smileEyes=[];for(const s of [-1,1]){const pts=Array.from({length:25},(_,i)=>{const x=(i/24*2-1)*.023;return surfacePoint(s*.33,-.03,x,.014*(1-(x/.023)**2)-.005,.006);});const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),32,.0045,8,false),mInk);face.add(m);smileEyes.push(m);if(lashes){const lashPts=[surfacePoint(s*.33,-.03,s*.021,-.004,.006),surfacePoint(s*.33,-.03,s*.031,.003,.006),surfacePoint(s*.33,-.03,s*.036,.009,.006)];const lash=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lashPts),12,.003,8,false),mInk);face.add(lash);smileEyes.push(lash);}}

const calmEyes=[-1,1].map(side=>{
  const points=Array.from({length:17},(_,i)=>{
    const u=i/8-1;
    return surfacePoint(side*.33,-.03,u*.024,.012*u*u-.009,.007);
  });
  const line=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),20,.0038,6,false),mInk);
  face.add(line);
  return line;
});
for(const [name,w,h] of [['sayA',.031,.016],['sayB',.038,.026],['sayC',.041,.035],['proudSmile',.037,.006],['blow',.012,.023]]){
 const pts=[];
 for(let i=0;i<32;i++){
  const x=Math.cos(i*Math.PI/16),s=Math.sin(i*Math.PI/16);
  pts.push([w*x,-.042+(name==='blow'?h*s/2:name==='proudSmile'?.012*x*x+.003*s:s>0?.003*s:-h*(-s))]);
 }
 mouths[name]=faceFill(0,mouthPitch,pts,'#63322a',.005);
 if(name.startsWith('say'))mouths[name].add(faceFill(0,mouthPitch,pts.map(([x,y])=>[x*.87,-.044+(y+.042)*.77]),'#e97260',.006));
}
// 得意：原本眼睛不變，僅 proudSmile 使用另一組貼合臉面的半瞇眼與俏皮挑眉。
const proudEyes=[], proudBrows=[];
for(const side of [-1,1]){
  const yaw=side*.33,pitch=-.02;
  const g=new THREE.Group(); face.add(g); g.name="proudEye"; proudEyes.push(g);
  function clippedOval(rx,ry,cx,cy,top){
    return Array.from({length:40},(_,i)=>{const a=i*Math.PI/20;return [cx+rx*Math.cos(a),Math.min(top,cy+ry*Math.sin(a))];});
  }
  const cap=.007;
  const patch=(pts,color,d)=>g.add(faceFill(yaw,pitch,pts,color,d,2));
  patch(clippedOval(.027,.030,0,-.002,cap),'#49342e',.007);
  patch(clippedOval(.024,.026,0,-.002,cap-.002),'#fff2dc',.008);
  patch(clippedOval(.018,.025,0,-.006,cap-.002),'#765342',.009);
  patch(clippedOval(.012,.019,0,-.007,cap-.002),'#46312d',.010);
  patch(clippedOval(.004,.004,-.006,.001,cap-.002),'#fff9ef',.011);
  // 上眼皮平緩、角落圓潤；不往眉心斜壓，避免生氣感。
  const line=Array.from({length:17},(_,i)=>{const u=i/8-1;return surfacePoint(yaw,pitch,u*.026,cap+.0018*(1-u*u),.012);});
  g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line),20,.0027,6,false),mInk));
  if(lashes){const lash=[surfacePoint(yaw,pitch,side*.024,cap,.012),surfacePoint(yaw,pitch,side*.033,cap+.006,.012)];g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lash),8,.0023,6,false),mInk));}
  // B：單側微挑眉。維持現有眉眼比例，不改其他表情。
  const browPitch=(lashes?.21:.19)+(side===1?.044:.012);
  const browTop=[],browBottom=[];
  for(let i=0;i<=20;i++){
    const u=i/20*2-1,x=u*.026,arc=.009*(1-u*u),thick=.0036*Math.sqrt(Math.max(0,1-u*u));
    browTop.push([x,arc+thick]);browBottom.unshift([x,arc-thick]);
  }
  const brow=faceFill(yaw,browPitch,[...browTop,...browBottom],'#51403a',.008,2);brow.name='proudBrow';proudBrows.push(brow);
}
return {mouths,smileEyes,calmEyes,proudEyes,proudBrows};
}

const faces={singOpen:'singOpen',singSoft:'singSoft',sayA:'sayA',sayB:'sayB',sayC:'sayC',blow:'blow',proudSmile:'proudSmile',normal:'原版',smile:'微笑',laugh:'開心大笑',calm:'閉眼'};
export function expressionController(setExpr){
  let current='原版',requested='原版',hold=0;
  setExpr(current);
  return {
    react(expression,seconds=3){
      if(!Object.values(faces).includes(expression)) return;
      hold=Math.max(0,seconds);
      requested=current=expression;
      setExpr(current);
    },
    tick(dt,wave,face,actionFace){
      hold=Math.max(0,hold-dt);
      const next=faces[face] ?? faces[actionFace] ?? (wave?'開心大笑':hold>0?requested:'原版');
      if(next!==current){ current=next; setExpr(next); }
    }
  };
}

