import bpy as b, math,json,random
from math import *
random.seed(4)
b.ops.wm.read_factory_settings(use_empty=True)
mats={}
iv='ffebc7';stone='e4ba91';red='c96347';blue='54869b';dark='61433d';gold='ffbc51';grass='94b766'
def shape(c,v,f,name='Paper'):
 m=b.data.meshes.new(name);m.from_pydata(v,[],f);m.update()
 o=b.data.objects.new(name,m);b.context.collection.objects.link(o)
 if c not in mats:
  a=b.data.materials.new(c);a.diffuse_color=[(i/255)**2.2 for i in bytes.fromhex(c)]+[1];a.roughness=.94;mats[c]=a
 m.materials.append(mats[c]);return o
def loft(c,rings,name='Paper'):
 n=len(rings[0]);v=sum(rings,[]);f=[list(reversed(range(n))),list(range(len(v)-n,len(v)))]
 for i in range(len(v)-n):
  j=i-i%n+(i+1)%n;f.append([i,j,j+n,i+n])
 return shape(c,v,f,name)
def box(c,x,y,z,w,d,h,name='Paper'):
 return loft(c,[[(x+i*w/2,y+j*d/2,k) for i,j in [(-1,-1),(1,-1),(1,1),(-1,1)]] for k in (z,z+h)],name)
def cone(c,x,y,z,r,R,h,n=8,name='Paper'):
 return loft(c,[[(x+a*cos((i+.5)*tau/n),y+a*sin((i+.5)*tau/n),q) for i in range(n)] for a,q in [(r,z),(R,z+h)]],name)
def arch(c,x,y,z,w,h,name='Paper'):
 p=[(-w,0),(w,0)]+[(w*cos(i*pi/10),h-w+w*sin(i*pi/10)) for i in range(11)]
 return loft(c,[[(x+u,j,z+v) for u,v in p] for j in [y+.023,y]],name)
def roof(x,y,z,w,d,h):
 for s in [-1,1]:
  loft(red,[[(x+a,y+q*d,z+u) for a,u in [(s*w,0),(0,h),(0,h+.045),(s*w,.045)]] for q in [-1,1]])
 for q in [-1,1]:shape(iv,[(x-w,y+q*d*.91,z),(x+w,y+q*d*.91,z),(x,y+q*d*.91,z+h)],[(0,1,2)])
def tower(x,y,r,h,c):
 cone(iv,x,y,0,r,r,h)
 for k in [.05,h-.52,h-.12,h-.055]:cone(stone if k<h-.1 else iv,x,y,k,r*1.07,r*1.07,.055)
 for k in [h-.43,h-1.04]:
  arch(dark,x,y-r*.94,k,r*.155,.24)
  box(dark,x+r*.93,y,k,.013,.09,.2)
 cone(c,x,y,h,r*1.35,.012,r*2.7)
 cone(c,x,y,h-.03,r*1.36,r*1.36,.04)
 z=h+r*2.7;cone(gold,x,y,z,.013,.013,.35)
 shape('e77b51',[(x,y,z+.32),(x+.31,y,z+.28),(x+.21,y,z+.21),(x+.31,y,z+.14),(x,y,z+.17)],[(0,1,2,3,4)],'Flag')
# island
p=[(2.55*cos(i*tau/15)*random.uniform(.93,1.04),1.85*sin(i*tau/15)) for i in range(15)]
for i,(x,y) in enumerate(p):
 X,Y=p[(i+1)%len(p)]
 shape(random.choice(['97654e','b7815c','d69d71']),[(x,y,-.1),(X,Y,-.1),(X*.6,Y*.6,-.54),(x*.6,y*.6,-.54),(0,0,-1.02)],[(0,1,3),(3,1,2),(3,2,4)])
loft(grass,[[(x,y,z) for x,y in p] for z in [-.11,0]])
box(iv,0,.23,0,1.47,1.21,2.04);roof(0,.23,2.04,.84,.74,.93)
for x in [-.39,0,.39]:arch(dark,x,-.389,1.46,.086,.32)
arch(dark,0,-.451,2.16,.09,.24)
for x,y,r,h,c in [(-.65,.51,.35,2.86,blue),(.43,.65,.41,3.31,blue),(1,.27,.33,2.38,red),(-.86,-.65,.27,1.79,blue),(.86,-.65,.27,1.79,blue)]:tower(x,y,r,h,c)
for s in [-1,1]:
 box(iv,1.05*s,.04,0,.29,1.63,1.03)
 for j in range(7):box(iv,1.05*s,-.7+j*.245,1.03,.3,.13,.15)
 for j in range(4):box(dark,1.2*s,-.48+j*.35,.53,.015,.07,.19)
box(iv,0,-.74,0,1.68,.31,1.1)
for j in range(9):box(iv,-.76+j*.19,-.74,1.1,.11,.3,.14)
for w,y,c in [(.345,-.91,stone),(.291,-.94,dark),(.25,-.965,'a15538')]:arch(c,0,y,0,w,.52+w,'Gate' if w==.25 else 'Paper')
for x in [-.52,.52]:arch(dark,x,-.92,.52,.054,.19)
box('66baca',0,-1.4,.008,.79,.85,.015)
box('80d8df',0,-1.824,-.54,.45,.024,.56)
for j in range(11):box(stone,0,-.98-j*.072,.03+.09*sin(j*pi/10),.56,.073,.045)
for s in [-1,1]:
 x=s*1.59;box(iv,x,-.54,0,.42,.44,.32);roof(x,-.54,.26,.28,.27,.26);arch(dark,x,-.78,0,.05,.17)
 for x,y,h in [(s*2,.02,.96),(s*1.53,.8,1.23),(s*1.86,-.76,.51)]:
  cone('88533f',x,y,0,.049,.028,h*.72)
  cone('689958',x,y,h*.35,h*.1,h*.27,h*.34,7);cone('87ad56',x,y,h*.69,h*.27,.02,h*.42,7)
 for j in range(14):
  x=s*random.uniform(.57,1.58);y=random.uniform(-1.24,-.98);cone(random.choice(['749c49','bcd35e','ffbd62']),x,y,0,.065,.015,random.uniform(.06,.16),5)
# folded book
for s in [-1,1]:
 box('385970',s*1.87,0,-2.14,3.79,4.43,.115)
 for j in range(6):
  z=-2.02+j*.047
  loft('fff1d4' if j%2 else 'e9cda9',[[(s*(.02+3.59*i/16),q,z+.23*sin(pi*i/16)**.78+dz) for q,dz in [(-2.1,0),(2.1,0),(2.1,.043),(-2.1,.043)]] for i in range(17)])
 for j in range(2):
  for y in [-1,1]:
   for i in range(16):
    def pt(k,t):return (s*(.21+3.19*k/16),y*(1.91-j*.06+t),-1.734+.23*sin(pi*(.19+3.19*k/16)/3.59)**.78)
    shape('bc9053',[pt(i,0),pt(i+1,0),pt(i+1,.013),pt(i,.013)],[(0,1,2,3)])
   box('bc9053',s*(3.4-j*.06),0,-1.67+j*.015,.014,3.82-j*.12,.009)
box('385970',0,0,-2.16,.22,4.45,.17)
data={}
for o in b.context.scene.objects:
 m=o.data;m.calc_loop_triangles();k=('Book' if max(v.co.z for v in m.vertices)<-1.2 else o.name.split('.')[0])+m.materials[0].name
 a=data.setdefault(k,[])
 for t in m.loop_triangles:
  for i in t.vertices:
   x,y,z=m.vertices[i].co;a.extend(round(q,4) for q in (x,z,-y))
json.dump(data,open('mesh.json','w'),separators=(',',':'))
b.ops.wm.save_as_mainfile(filepath=b.path.abspath('//castle.blend') if b.data.filepath else __import__('os').path.abspath('castle.blend'))
