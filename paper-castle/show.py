from pathlib import Path as P
import json
for n,title,az,el in [('liner','鐵達尼號',-.56,.27),('solar','太陽系',0,.43),('liberty','自由女神',.24,.23),('lotus','蓮座佛像',.15,.25),('trike','三角龍',.52,.21)]:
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
 data={}
 for k,a in json.loads(P(n+'.json').read_text()).items():
  d={};f=[]
  for i in range(0,len(a),3):f.append(d.setdefault(tuple(a[i:i+3]),len(d)))
  data[k]=[[v for pt in d for v in pt],f]
 s=s.replace('Float32BufferAttribute(a,3));g.computeVertexNormals();','Float32BufferAttribute(a[0],3));g.setIndex(a[1]);').replace('const m=new T.Mesh(g,new T.MeshStandardMaterial','const m=new T.Mesh(g.toNonIndexed(),new T.MeshStandardMaterial').replace('m.castShadow=m.receiveShadow','m.geometry.computeVertexNormals();m.castShadow=m.receiveShadow')
 P(n+'.html').write_text(s.replace('MESH',json.dumps(data,separators=(',',':'))))
