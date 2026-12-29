from pathlib import Path
s=Path('template').read_text().replace('let flags=[],gate;',"""const parts={},pivot=(name,parent,x=0,y=0,z=0)=>{let g=parts[name]=new T.Group();parent.add(g);g.position.set(x,y,z);return g};
const a=pivot('Actor',island),v=pivot('Head',a,0,1.7),eyes=pivot('Eyes',v,0,.58);
pivot('Tail',a,-1.42,.05);pivot('Basket',a,0,1.16,.56);pivot('Cape',a,0,1.61);pivot('Wolf',island);
for(let j of [-1,1]){pivot('Leg'+j,a,j*.18,.77);pivot('Fin'+j,a,.26,-.08,-j*.44)}
for(let n of ['Girl','Whale'])pivot(n,a);
for(let n of ['Boat','Bird','Sea','Wave0','Wave1','Wave2','Wave3','Wave4'])pivot(n,island);
const drops=[];
if(ocean)for(let i=0;i<32;i++){let m=new T.Mesh(new T.OctahedronGeometry(1),new T.MeshStandardMaterial({color:i%2?0xc5faff:0x78c9e5}));island.add(m);drops.push(m)}
""")
s=s[:s.index(" m.castShadow")]+""" m.castShadow=m.receiveShadow=true;
 const group=parts[key.slice(0,-6)];
 if(group){const p=group.getWorldPosition(new T.Vector3());g.translate(-p.x,-p.y,-p.z);group.add(m)}
 else (key.startsWith('Book')?scene:island).add(m);
"""+s[s.index('}\nconst sun'):]
s=s[:s.index('gate.scale')]+"""
const {sin,cos,PI}=Math;
if(ocean){
 const q=t*1.08,up=.5-.5*cos(q),arc=sin(q);
 a.position.set(.14*arc,.68+1.49*up,.04);a.rotation.set(.13*sin(q),-.15+.12*arc,.26+.51*arc);
 parts.Tail.rotation.z=.46*sin(q*3);
 for(let j of [-1,1])parts['Fin'+j].rotation.x=j*.45*sin(q*2+.2);
 parts.Boat.position.y=.057*sin(q*2);parts.Boat.rotation.x=.072*sin(q*2);
 parts.Bird.position.set(.52*sin(q*.5),.15*sin(q*2),.33*cos(q));
 for(let i=0;i<5;i++)parts['Wave'+i].position.set(.055*sin(q+i),.06*sin(q*2+i),0);
 drops.forEach((m,i)=>{let spray=i<18,w=(t/5.818+.999)%1,f=spray?(w-.35-i*.003)*3.3:((w+.08)%1-i*.002+.04)*3;
 m.visible=f>0&&f<1;if(!m.visible)return;
 let pos=spray?new T.Vector3(.68,.58,0).applyQuaternion(a.quaternion).add(a.position):new T.Vector3(-.9,.1,0);
 let radius=f*(spray?.67:1.3);m.position.set(pos.x+cos(i*2.4)*radius,pos.y+4*f*(1-f)*(.69+.34*sin(i*37)),pos.z+sin(i*2.4)*radius);m.scale.set(.046,.09,.046).multiplyScalar(sin(f*PI))})
}else{
 const q=t*3.6,walk=sin(q),peek=(1-cos(t*1.2))*.5;
 a.position.set(.125*sin(t*.8),.035*walk*walk,.22+.13*sin(t*.8));a.rotation.y=.17*sin(t*.8)-.1;
 for(let j of [-1,1])parts['Leg'+j].rotation.x=j*.28*walk;
 parts.Cape.rotation.x=.09+.069*sin(q+.4);parts.Basket.rotation.z=.07*walk;
 v.rotation.y=-.39*peek+.12;v.rotation.z=.07*sin(t*1.8);eyes.scale.y=1-.94*Math.pow(Math.max(0,cos(t*2.4)),80);
 parts.Wolf.position.set(-1.79+.62*peek,.69+.26*peek,-.39+.58*peek);parts.Wolf.rotation.z=-.21*peek;parts.Wolf.rotation.y=.38;
}
"""+s[s.index(' stars.forEach'):]
for n,name in [('whale','躍浪藍鯨'),('forest','小紅帽的森林')]:
 a=s.replace('雲上城堡',name).replace('const data=MESH;', 'const ocean='+str(n=='whale').lower()+';const data='+Path(n+'.json').read_text()+';').replace('17.3/camera','16.9/camera').replace('az=.23','az=.09')
 Path(n+'.html').write_text(a)
