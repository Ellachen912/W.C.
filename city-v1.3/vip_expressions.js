import * as THREE from 'three';
export function buildExpressions({originalMouth,P,HR,face,mInk,mouthPitch,lashes=false}){
const mouths={原版:originalMouth,微笑:originalMouth,閉眼:originalMouth};
function surfacePoint(yaw,pitch,x,y,depth=.003){const c=P(yaw,pitch),q=new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),c.clone().normalize());return new THREE.Vector3(x,y,0).applyQuaternion(q).add(c).normalize().multiplyScalar(HR+depth);}
// Project mouth vertices onto the actual cheek/chin surface, keeping the tongue above the fill.
function mouthPoint(yaw,pitch,x,y,depth){
  const v=surfacePoint(yaw,pitch,x,y,0).normalize();
  return P(Math.atan2(v.x,v.z),Math.asin(v.y)).addScaledVector(v,depth);
}
function faceFill(yaw,pitch,pts,color,depth){const contour=pts.map(p=>new THREE.Vector2(...p));if(contour[0].distanceTo(contour.at(-1))<1e-7)contour.pop();const triangles=THREE.ShapeUtils.triangulateShape(contour,[]),pos=[];for(const tri of triangles){const [a,b,c]=tri.map(i=>contour[i]);const N=8;function p(i,j){const u=i/N,v=j/N;return mouthPoint(yaw,pitch,a.x+(b.x-a.x)*u+(c.x-a.x)*v,a.y+(b.y-a.y)*u+(c.y-a.y)*v,depth).toArray();}for(let i=0;i<N;i++)for(let j=0;j<N-i;j++){pos.push(...p(i,j),...p(i+1,j),...p(i,j+1));if(i+j<N-1)pos.push(...p(i+1,j),...p(i+1,j+1),...p(i,j+1));}}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.computeVertexNormals();const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color,side:THREE.DoubleSide}));face.add(m);return m;}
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
/* 用力閉眼 ＞＜（12-23 12:52 家長：洗澡躲水時，眼睛像小狗拔河用力那樣） */
const squeezeEyes=[-1,1].map(side=>{
  const g=new THREE.Group(), pt=(x,y)=>surfacePoint(side*.33,-.03,side*x,y,.007), path=[];
  for(const [a,b] of [[[.024,.017],[-.021,0]],[[-.021,0],[.024,-.017]]]) for(let i=0;i<=6;i++) path.push(pt(a[0]+(b[0]-a[0])*i/6,a[1]+(b[1]-a[1])*i/6));
  for(const L of [path.slice(0,7),path.slice(7)]){ g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L),12,.0046,8,false),mInk)); for(const e of [L[0],L.at(-1)]){ const d=new THREE.Mesh(new THREE.SphereGeometry(.0046,10,8),mInk); d.position.copy(e); g.add(d); } }
  g.visible=false; face.add(g); return g;
});
mouths['用力閉眼']=originalMouth;
for(const [name,w,h] of [['sayA',.031,.016],['sayB',.038,.026],['sayC',.041,.035],['proudSmile',.037,.006],['blow',.012,.023],['oh',.017,.030]]){
 const pts=[];
 for(let i=0;i<32;i++){
  const x=Math.cos(i*Math.PI/16),s=Math.sin(i*Math.PI/16);
  pts.push([w*x,-.042+(name==='blow'||name==='oh'?h*s/2:name==='proudSmile'?.018*x*x+.003*s:s>0?.003*s:-h*(-s))]);
 }
 mouths[name]=faceFill(0,mouthPitch,pts,'#63322a',.005);
 if(name.startsWith('say'))mouths[name].add(faceFill(0,mouthPitch,pts.map(([x,y])=>[x*.87,-.044+(y+.042)*.77]),'#e97260',.006));
}
/* 打哈欠（01-02 家長同意的新表情）：眼睛瞇緊、嘴巴張得圓圓大大，看得到舌頭；小、大兩格接起來 */
for(const [name,w,h,cy] of [['哈欠小',.026,.040,-.049],['哈欠大',.043,.086,-.060]]){ const pts=Array.from({length:36},(_,i)=>{ const a=i*Math.PI/18, y=Math.sin(a); return [w*Math.cos(a)*(1-.10*y),cy+h/2*y]; }); mouths[name]=faceFill(0,mouthPitch,pts,'#63322a',.005); mouths[name].add(faceFill(0,mouthPitch,Array.from({length:24},(_,i)=>{ const a=i*Math.PI/12; return [w*.66*Math.cos(a),cy-h*.27+h*.17*Math.sin(a)]; }),'#e97260',.006)); }
mouths.sipSmile=mouths.blow;   // 12-30 家長：吸珍珠＝嘟嘴＋微笑眼睛
/* 好冰（12-25 家長選 臉1）：眼睛瞇緊 ＞＜、抿嘴偷笑、臉頰粉紅 */
{ const g=new THREE.Group(); face.add(g); g.visible=false;
  for(const s of [-1,1]){ const L=Array.from({length:13},(_,i)=>{ const u=i/12; return mouthPoint(0,mouthPitch,s*.021*(1-2*u)+s*.0205,-.030-.0125*Math.sin(Math.PI*u),.006); }); g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(L),16,.0042,8,false),mInk));
    const pts=Array.from({length:28},(_,i)=>{ const a=i*Math.PI/14; return [.036*Math.cos(a),.023*Math.sin(a)]; }), c=faceFill(s*.56,-.21,pts,'#f58f96',.0022); c.material.transparent=true; c.material.opacity=.62; c.material.depthWrite=false; g.add(c); }
  mouths['好冰']=g; }
// 專注表情：沿用市長投球「選球」時的抿嘴，而非投球用力的瞇眼。
const lipBox=new THREE.Box3(), vertex=new THREE.Vector3();
face.updateWorldMatrix(true,true);
const invFace=face.matrixWorld.clone().invert();
originalMouth.traverse(mesh=>{if(!mesh.isMesh)return;const mat=invFace.clone().multiply(mesh.matrixWorld),pos=mesh.geometry.attributes.position;for(let i=0;i<pos.count;i++)lipBox.expandByPoint(vertex.fromBufferAttribute(pos,i).applyMatrix4(mat));});
const lipPitch=Math.asin(THREE.MathUtils.clamp(lipBox.getCenter(vertex).y/(HR*1.005),-1,1));
const lipPoints=Array.from({length:9},(_,i)=>P((i-4)*.031,lipPitch,HR*1.005));
const focusMouth=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lipPoints),12,.0038,8,false),new THREE.MeshBasicMaterial({color:0x56362c}));
focusMouth.name='專注表情 mouth';focusMouth.visible=false;face.add(focusMouth);mouths['專注表情']=focusMouth;
return {mouths,smileEyes,calmEyes,squeezeEyes};
}
export const CALM=new Set(['閉眼','哈欠小','哈欠大']);
export const SQUEEZE=new Set(['用力閉眼','好冰']);

const faces={focus:'專注表情',singOpen:'singOpen',singSoft:'singSoft',sayA:'sayA',sayB:'sayB',sayC:'sayC',blow:'blow',sipSmile:'sipSmile',oh:'oh',proudSmile:'proudSmile',normal:'原版',smile:'微笑',laugh:'開心大笑',calm:'閉眼',squeeze:'用力閉眼',cold:'好冰',yawnS:'哈欠小',yawnL:'哈欠大'};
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


/* 12-22 小嚇一跳：眼睛稍微睜大、眉毛抬高、嘴巴小小的 o。w＝0～1；0 時全部回到原本的表情 */
export function makeStartleFace({face,eyes,brows,lashes=[],mouths,hide,show,restore}){
  const rest=eyes.map(e=>e.scale.clone()), axis=new THREE.Vector3(1,0,0), q=new THREE.Quaternion(); let on=false;
  return w=>{
    if(w<=.001){ if(on){ on=false; eyes.forEach((e,i)=>e.scale.copy(rest[i])); restore(); } return; }
    on=true; for(const o of hide())o.visible=false; for(const o of show())o.visible=true;
    eyes.forEach((e,i)=>e.scale.set(rest[i].x*(1+.12*w),rest[i].y*(1+.17*w),rest[i].z));
    q.setFromAxisAngle(axis,-.085*w); for(const b of brows){ b.position.applyQuaternion(q); b.quaternion.premultiply(q); }
    q.setFromAxisAngle(axis,-.020*w); for(const l of lashes){ l.position.applyQuaternion(q); l.quaternion.premultiply(q); }
    if(w>.25){ for(const m of new Set(Object.values(mouths)))m.visible=false; mouths.oh.visible=true; } };
}

/* 專注表情：眉毛沿用選球 .15 弧度。每幀從原位計算，不能累積旋轉。
   Avery 的眉毛網格頂點以整張臉為原點，需在眉毛自己的中心及曲面切線旋轉。 */
export function makeFocusBrows(brows,avery=false){
 const rest=brows.map(b=>{
   const p=b.position.clone(),q=b.quaternion.clone(),c=new THREE.Vector3();
   if(avery){b.geometry.computeBoundingBox();b.geometry.boundingBox.getCenter(c);}
   return {b,p,q,c,n:c.clone().normalize()};
 });
 const rot=new THREE.Quaternion();
 return (weight=1,effort=0)=>rest.forEach(({b,p,q,c,n},i)=>{
   const a=(i?1:-1)*(.15*weight+.21*effort);
   b.position.copy(p);b.quaternion.copy(q);
   if(!avery)b.rotateZ(a);
   else {rot.setFromAxisAngle(n,a);b.quaternion.multiply(rot);b.position.add(c.clone().sub(c.clone().applyQuaternion(rot)).applyQuaternion(q));}
 });
}
// 得意：裁去原眼睛上緣，保留原眼睛模型、材質、大小和下緣；眉毛只轉動原本物件。
export function makeProudPose(face,eyes,brows,lashes=[]){
  const axis=new THREE.Vector3(1,0,0), q=new THREE.Quaternion(), temp=new THREE.Vector3();
  const rel=new THREE.Matrix4();
  function relative(o){rel.identity();for(let n=o;n&&n!==face;n=n.parent){n.updateMatrix();rel.premultiply(n.matrix);}return rel;}
  const rest=o=>({o,p:o.position.clone(),q:o.quaternion.clone()});
  const browRest=brows.map(rest), lashRest=lashes.map(rest);
  function rotate(r,a){q.setFromAxisAngle(axis,a);r.o.position.copy(r.p).applyQuaternion(q);r.o.quaternion.copy(q).multiply(r.q);}
  const data=eyes.map(eye=>{
    let lo=Infinity,hi=-Infinity; const parts=[];
    eye.traverse(m=>{
      if(!m.isMesh)return;
      const orig=m.geometry, pos=orig.attributes.position, r=relative(m);
      for(let i=0;i<pos.count;i++){temp.fromBufferAttribute(pos,i).applyMatrix4(r);lo=Math.min(lo,temp.y);hi=Math.max(hi,temp.y);}
      parts.push({m,orig,clipped:null,last:null});
    });
    return {lo,hi,parts};
  });
  function clip(part,cut){
    const {m,orig}=part, e=relative(m).elements, plane=[e[1],e[5],e[9],e[13]-cut];
    if(part.last&&plane.every((v,i)=>Math.abs(v-part.last[i])<1e-6)){m.geometry=part.clipped;return;}
    part.last=plane;
    const index=orig.index, n=index?index.count:orig.attributes.position.count;
    if(!part.clipped){
      part.clipped=new THREE.BufferGeometry();
      for(const [key,a] of Object.entries(orig.attributes))part.clipped.setAttribute(key,new THREE.BufferAttribute(new Float32Array(n*2*a.itemSize),a.itemSize).setUsage(THREE.DynamicDrawUsage));
      if(!orig.boundingSphere)orig.computeBoundingSphere();
      part.clipped.boundingSphere=orig.boundingSphere.clone();
    }
    const g=part.clipped, attrs=Object.entries(orig.attributes), pos=orig.attributes.position;let count=0;
    const ix=i=>index?index.getX(i):i;
    const dist=i=>pos.getX(i)*plane[0]+pos.getY(i)*plane[1]+pos.getZ(i)*plane[2]+plane[3];
    function emit(a,b=a,t=0){
      for(const [key,v] of attrs){const dest=g.attributes[key].array;for(let j=0;j<v.itemSize;j++)dest[count*v.itemSize+j]=v.array[a*v.itemSize+j]*(1-t)+v.array[b*v.itemSize+j]*t;}count++;
    }
    for(let i=0;i<n;i+=3){
      const a=ix(i),b=ix(i+1),c=ix(i+2),da=dist(a),db=dist(b),dc=dist(c);
      if(da<=0&&db<=0&&dc<=0){emit(a);emit(b);emit(c);continue;}
      if(da>0&&db>0&&dc>0)continue;
      const vs=[a,b,c],ds=[da,db,dc],poly=[];
      for(let j=0;j<3;j++){const k=(j+1)%3;if(ds[j]<=0)poly.push([vs[j],vs[j],0]);if((ds[j]<=0)!==(ds[k]<=0))poly.push([vs[j],vs[k],ds[j]/(ds[j]-ds[k])]);}
      for(let j=1;j+1<poly.length;j++){emit(...poly[0]);emit(...poly[j]);emit(...poly[j+1]);}
    }
    g.setDrawRange(0,count);for(const a of Object.values(g.attributes))a.needsUpdate=true;m.geometry=g;
  }
  return (weight,blink=false)=>{
    const w=THREE.MathUtils.clamp(weight,0,1);
    // 同一眉毛，右眉稍抬，左眉維持原型；睫毛隨眼皮下降。
    browRest.forEach((r,i)=>rotate(r,-w*(i===1?.073:.010)));
    lashRest.forEach(r=>rotate(r,w*.027));
    for(const d of data)for(const part of d.parts){
      if(w<.001||blink){part.m.geometry=part.orig;continue;}
      clip(part,d.hi-(d.hi-d.lo)*.20*w);
    }
  };
}

/* 12-22 家長：講話時眼睛和嘴巴跳來跳去很不自然 → 全部動作共用這一套嘴形：
   眼睛不換（一直睜著），嘴巴一個字一個字「小→大→小」，字有長有短，講幾個字停一下。
   原本是 0.05 秒就換一次，還會和瞇瞇眼的笑臉輪流閃。 */
const SYL=[[.36,'sayB'],[.30,'sayA'],[.44,'sayC'],[.32,'sayB'],[.34,'sayA'],[.48,'sayB'],[.52,''],[.32,'sayB'],[.42,'sayC'],[.30,'sayA'],[.46,'sayB'],[.40,'']], SYLT=SYL.reduce((a,b)=>a+b[0],0);
export function talkFace(t){ let u=((t%SYLT)+SYLT)%SYLT; for(const [d,big] of SYL){ if(u<d) return !big?'normal':u<.09||u>d-.10?'sayA':big; u-=d; } return 'normal'; }
