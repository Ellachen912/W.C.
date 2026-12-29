from pathlib import Path
import json, subprocess
# Cut exported triangles at the midship seam, preserving each material.
def cut(a,sign):
 out=[]
 for j in range(0,len(a),9):
  tri=[a[i:i+3] for i in range(j,j+9,3)]
  poly=[]
  for u,v in zip(tri,tri[1:]+tri[:1]):
   if u[0]*sign>=0:poly.append(u)
   if u[0]*v[0]<0:
    t=u[0]/(u[0]-v[0]);poly.append([0]+[round(u[i]+(v[i]-u[i])*t,5) for i in (1,2)])
  for i in range(2,len(poly)):out.extend(poly[0]+poly[i-1]+poly[i])
 return out
from pathlib import Path as P
import json
for n,title,az,el in [('wreck','鐵達尼號・冰山',-.32,.27),('rex','藍色暴龍',0,.21),('trike','三角龍',0,.21)]:
 s=P('template').read_text().replace('雲上城堡',title).replace('az=.23,el=.29',f'az={az},el={el}').replace('az=.23;el=.29',f'az={az};el={el}').replace('width<.02?', 'width<.03?').replace('17.3/camera.aspect','15.95/camera.aspect')
 s=s.replace('u*3.06','u*2.11').replace('?.91:','?.56:').replace('17,15.95','18.6,15.95')
 s=s.replace('let flags=[],gate;',"""let flags=[],gate;const parts={},glows=[],orbit=new T.Group();island.add(orbit);orbit.position.y=1;orbit.rotation.z=.24;
 function group(k){let p=new T.Group();parts[k]=p;if(/^P[0-7]$|^Orbit$/.test(k))orbit.add(p);else island.add(p);return p}
 """).replace("(key.startsWith('Book')?scene:island).add(m);","""const k=key.slice(0,-6);
 if(k==='Book')scene.add(m);else{let p=parts[k]||group(k);p.add(m);if(p.parent===orbit)m.position.y=-1;
 if(k==='Head'||k==='Tail'||k==='Fire'||k==='Ship'){p.position.set(...({Head:[.65,1.45,0],Tail:[-.93,1.14,0],Fire:[-.81,3.75,0],Ship:[0,.1,0]})[k]);m.position.copy(p.position).negate()}
 if(['Halo','Fire','Sun','Orbit'].includes(k)){m.material.emissive.copy(m.material.color);glows.push(m.material);m.castShadow=false}}""")
 s=s[:s.index('gate.scale')]+"""for(const mat of glows)mat.emissiveIntensity=.32+.19*Math.sin(t*3);
 const q=parts;if(q.Sun){for(let i=0;i<8;i++)q['P'+i].rotation.y=t*.38/(1+.45*i);q.Sun.rotation.z=t*.12}
 if(q.Head){q.Head.rotation.z=-.06-.94*Math.pow((1-Math.cos(t*1.65))/2,3);q.Tail.rotation.y=.32*Math.sin(2.65*t)}
 if(q.Boat){q.Boat.position.x=.32*Math.sin(.8*t);q.Boat.position.y=.028*Math.sin(3*t)}
 if(q.Ship){q.Ship.rotation.z=.037*Math.sin(t*1.6);q.Ship.position.y=.15+.043*Math.sin(2*t)}
 if(q.Fire){q.Fire.scale.y=1+.14*Math.sin(9*t);q.Fire.rotation.z=.12*Math.sin(6*t)}
 """+s[s.index(' stars.forEach'):]
 s=s.replace('let flags=[],gate;',"""let flags=[],gate;const seaLevel=new T.Plane(new T.Vector3(0,1,0),0);r.localClippingEnabled=true;""").replace("if(['Halo'", """if(k==='Skull'||k==='Rudder'){p.position.set(...(k==='Skull'?[.6,2.3,0]:[-.84,1.37,0]));m.position.copy(p.position).negate()}
 if(k==='Bow'||k==='Stern'){m.position.y=-.1;m.material.clippingPlanes=[seaLevel];m.material.clipShadows=true}
 if(['Halo'""")
 s=s.replace(" if(q.Fire)", """ if(q.Skull){q.Skull.rotation.z=.085*Math.sin(t*2.6)-.1;q.Skull.rotation.y=.17*Math.sin(t*1.9);q.Rudder.rotation.y=.27*Math.sin(t*2.2)}
 if(q.Ice){
 const ease=(a,b)=>{let x=clamp((t-a)/(b-a),0,1);return x*x*(3-2*x)},hit=ease(2,2.2),tilt=ease(2.36,4.1),fold=ease(4.1,5.05),front=ease(5.05,6.15),settle=ease(5.05,5.66),bob=ease(5.66,6.06),tip=ease(6.53,7.67),sink=ease(7.29,8.52);
 seaLevel.constant=-island.position.y-.009;
 const x=.81-.9*ease(.48,2.08)+.09*hit-.12*tilt;
 const y=.095+.015*Math.sin(4*t)*(1-tilt)+.029*tilt;
 const angle=.019*Math.sin(3*t)*(1-tilt)+.095*(hit-ease(2.2,2.52))+.54*tilt;
 const {Bow:A,Stern:B}=q;
 A.scale.setScalar(.73);B.scale.setScalar(.73);
 // Both halves rotate about the same keel point until the deck tears open.
 const keel=.73*(.02-.1),hx=x-keel*Math.sin(angle),hy=y+keel*Math.cos(angle);
 function pivotHalf(part,pitch,drop){
  part.rotation.z=pitch;
  part.position.set(hx+keel*Math.sin(pitch),hy-keel*Math.cos(pitch)-drop,0);
 }
 pivotHalf(A,angle+.18*fold+.36*front,1.64*front);
 // Settle to the waterline, then let the broken end dive first.
 const pitch=angle-.39*fold-.15*settle+.022*bob+1.11*tip;
 const draft=.222*settle-.044*bob+.72*tip+1.53*sink;
 pivotHalf(B,pitch,draft);
 B.position.x+=.45*tip;
 A.visible=t<6.15;B.visible=t<8.52;
 if(!q.Ripples){
  q.Ripples=new T.Group();island.add(q.Ripples);
  for(let i=0;i<5;i++){
   const ring=new T.Mesh(new T.RingGeometry(.96,1,44),new T.MeshBasicMaterial({color:0xb8f6ff,transparent:true,depthWrite:false,side:T.DoubleSide}));
   ring.rotation.x=-Math.PI/2;q.Ripples.add(ring)
  }
 }
 q.Ripples.children.forEach((m,i)=>{
  const f=clamp((t-[2,4.74,5.48,5.33,7.66][i])/1.1,0,1);
  m.position.set([-1.42,0,-.56,.74,.65][i],.018,0);m.scale.set(.08+.8*f,.04+.47*f,1);m.material.opacity=.83*Math.sin(Math.PI*f)
 });
 q.Ice.position.x=-.085*hit;
 if(!q.Spray){q.Spray=new T.Group();island.add(q.Spray);for(let i=0;i<21;i++){const m=new T.Mesh(new T.OctahedronGeometry(.061),new T.MeshBasicMaterial({color:0xdffaff}));q.Spray.add(m)}}
 q.Spray.children.forEach((m,i)=>{let f=(t-2-.04*(i%5))/.79;m.visible=f>0&&f<1;if(m.visible){m.position.set(-1.47+f*.73*Math.cos(i*8),.02+4*f*(1-f)*(.44+.17*(i%6)),.18+f*Math.sin(i*8)*.7);m.scale.setScalar(1-f*.83)}})
 }
 if(q.Fire)""")
 if n in ('rex','trike'):
  s=s.replace('island.scale.set(u,.001+u,u);island.position.y=-1.7*(1-u)+.045*Math.sin(t*1.7);','''island.rotation.y=-Math.PI/4;
  const rise=1-Math.pow(1-Math.min(t/.25,1),2);
  island.scale.setScalar(.45+.55*rise);
  island.position.y=-3.36*(1-rise)+.045*Math.sin(t*1.7)*rise;
  seaLevel.constant=1.51;
  ''').replace("if(k==='Bow'||k==='Stern'){m.position.y=-.1;", "if(k!=='Book'){")
 data={}
 raw=json.loads(P(n+'.json').read_text())
 for key in list(raw):
  if not key.startswith('Ship'):continue
  original=raw.pop(key)
  for name,side in [('Bow',-1),('Stern',1)]:
   frag=cut(original,side)
   if frag:raw[name+key[-6:]]=frag
 if n=='wreck':
  for name,x in [('Bow',-.003),('Stern',.003)]:
   cap=[]
   for y,Y,w in [(.025,.63,.388),(.63,.74,.44),(.74,1.24,.3)]:
    cap.extend([x,y,-w,x,Y,-w,x,Y,w,x,y,-w,x,Y,w,x,y,w])
   raw[name+'693f34']=cap
 for k,a in raw.items():
  d={};f=[]
  for i in range(0,len(a),3):f.append(d.setdefault(tuple(a[i:i+3]),len(d)))
  data[k]=[[v for pt in d for v in pt],f]
 s=s.replace('Float32BufferAttribute(a,3));g.computeVertexNormals();','Float32BufferAttribute(a[0],3));g.setIndex(a[1]);').replace('const m=new T.Mesh(g,new T.MeshStandardMaterial','const m=new T.Mesh(g.toNonIndexed(),new T.MeshStandardMaterial').replace('m.castShadow=m.receiveShadow','m.geometry.computeVertexNormals();m.castShadow=m.receiveShadow')
 P(n+'.html').write_text(s.replace('MESH',json.dumps(data,separators=(',',':'))))
