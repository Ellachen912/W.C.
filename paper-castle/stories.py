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
import sys,os
mode=sys.argv[-1]
def egg(c,x,y,z,w,d,h,n='Paper',N=10):
 loft(c,[[(x+w*cos(tau*i/N)*sin(j*pi/7),y+d*sin(tau*i/N)*sin(j*pi/7),z-h*cos(j*pi/7)) for i in range(N)]for j in [.02,1,2,3,4,5,6,6.98]],n)
def line(c,points,r,n='Paper'):
 from mathutils import Vector
 for a,b1 in zip(points,points[1:]):
  u=(Vector(b1)-Vector(a)).normalized();v=u.orthogonal().normalized()*r;w=u.cross(v)
  loft(c,[[tuple(Vector(p)+v*cos(i*tau/6)+w*sin(i*tau/6)) for i in range(6)]for p in [a,b1]],n)
def paper(c,pts,n='Paper'):
 loft(c,[[(x,y+d,z)for x,y,z in pts]for d in [0,.026]],n)
white='fff6dc';ink='372627';brown='723f2c';rose='ed5846'
if mode=='whale':
 mats[grass].name='489fb7';mats[grass].diffuse_color=(.075,.445,.55,1)
 # faceted whale, pale pleated belly
 ribs=[(-1.78,.04,.06,.04),(-1.45,.055,.115,.12),(-1.1,.04,.2,.22),(-.6,.04,.39,.39),(0,0,.54,.57),(.54,.015,.57,.61),(1.04,.09,.45,.49),(1.47,.15,.27,.32),(1.64,.17,.07,.11),(1.65,.17,.01,.01)]
 for j in range(16):
  def at(k,i):
   x,z,a,h=ribs[k];return (x,a*cos(tau*i/16),z+h*sin(tau*i/16))
  for k in range(len(ribs)-1):
   co=('fff2cf' if j%2 else 'edddbc') if j in range(9,15) and k>=2 else ['4988af','528db6','689ec2','79adce','7db5d6','6da7ce','5799c1','498fb9','397da6'][min(8,j)]
   shape(co,[at(k,j),at(k+1,j),at(k+1,j+1),at(k,j+1)],[(0,1,2,3)],'Whale')
 for s in [-1,1]:
  n='Fin'+str(s)
  loft('4282ac',[[(x+a*cos(i*tau/7),s*y+.07*sin(i*tau/7),z)for i in range(7)]for x,y,z,a in [(.26,.44,-.08,.19),(.1,.72,-.47,.21),(-.27,.95,-.86,.014)]],n)
  loft('457fa5',[[(x+w*cos(i*tau/8),y+s*.04*sin(i*tau/8),z+h*sin(i*tau/8))for i in range(8)]for x,y,z,w,h in [(-1.64,0,.03,.17,.078),(-1.78,.43*s,.1,.24,.074),(-2.09,.86*s,.23,.02,.012)]],'Tail')
  egg(ink,.86,.493*s,.04,.059,.049,.067,'Whale');egg('ffffff',.88,.535*s,.056,.018,.016,.018,'Whale',6)
  line('305472',[(1.05,.446*s,-.006),(1.44,.266*s,.096),(1.628,.08*s,.17)],.014,'Whale')
 paper('457da3',[(-.94,0,.3),(-.72,0,.56),(-.52,0,.38)],'Whale')
 for j,(x,y,z,w) in enumerate([(-1.27,-.51,.1,.92),(.68,-.98,0,.88),(-.26,-1.25,0,.57),(1.54,.5,0,.5),(-1.95,.36,0,.46)]):
  for col,d,h in [('3685a6',0,0),('70ced2',.03,.085),(white,.055,.16)]:
   pts=[(x+w*a,y+d,z+w*b1+h)for a,b1 in [(-1,0),(-.47,.19),(-.21,.55),(.05,.72),(.32,.73),(.49,.56),(.45,.38),(.3,.33),(.23,.42),(.32,.5),(.19,.56),(.08,.42),(.16,.22),(.42,.09),(.76,0)]]
   paper(col,pts,'Wave'+str(j))
 for i in range(19):
  a=random.uniform(-1.9,1.8);y=random.uniform(-.96,.94);egg('9fe5e7',a,y,.035,.21,.035,.02,'Sea',6)
 box(brown,1.63,-.07,.08,.62,.27,.15,'Boat');cone(brown,1.63,-.07,.19,.018,.018,.84,6,'Boat')
 for s in [-1,1]:paper(white if s==1 else 'ffad68',[(1.63+.03*s,-.1,.92),(1.63+.03*s,-.1,.29),(1.63+.32*s,-.1,.29)],'Boat')
 for i in range(3):
  x,y,z=[(-1.75,.35,2.5),(-1.19,.54,2.83),(1.74,.72,1.9)][i]
  for s in [-1,1]:paper(white,[(x,y,z),(x+.12*s,y,z+.16),(x+.35*s,y,z+.13),(x+.15*s,y,z+.09)],'Bird')
else:
 skin='ffcd9e';cape='bd242c';hood='ec433b'
 for i in range(5):egg('d5b383',.26*sin(i*1.7),-1.56+i*.31,.02,.33,.145,.025,'Paper',7)
 for x,y,h in [(-1.7,.25,2.17),(-1.07,1.08,2.77),(.84,1.22,2.76),(1.84,.47,2.12),(-2.12,-.15,1.25)]:
  cone(brown,x,y,0,.105,.065,h*.8)
  for j in range(3):cone(['386650','538259','7aa461'][j],x,y,h*(.2+.2*j),h*(.235-.035*j),.005,h*.44,7)
 box(iv,1.43,-.2,0,.75,.65,.66);roof(1.43,-.2,.57,.47,.4,.49);arch(brown,1.4,-.54,.01,.116,.38);box(brown,1.63,-.08,.74,.13,.14,.36)
 for x in [1.17,1.69]:box('6c9998',x,-.54,.32,.105,.02,.16)
 for x,y,r in [(-1.64,-.84,.22),(-1.29,-1,.125),(1.54,-.99,.18),(1.23,-1.24,.116),(-1.96,-.74,.093)]:
  cone(iv,x,y,0,r*.43,r*.29,r);egg(rose,x,y,r,r,r,.67*r)
  for j in range(5):egg(white,x+.69*r*cos(j*tau/5),y+.69*r*sin(j*tau/5),r*1.45,.13*r,.13*r,.09*r,'Paper',6)
 for i in range(26):
  x=random.choice([-1,1])*random.uniform(.8,1.7);y=random.uniform(-1.15,-.7);cone(random.choice(['63964e','d7d462','608251']),x,y,.02,.06,.006,random.uniform(.09,.23),5)
 # grey wolf
 for s in [-1,1]:
  cone('616566',s*.204,0,.26,.145,.005,.39,5,'Wolf')
  egg('49484a',s*.135,-.259,.115,.034,.028,.044,'Wolf',7)
 egg('888889',0,0,.1,.37,.3,.35,'Wolf');egg(iv,0,-.235,-.016,.23,.19,.15,'Wolf');egg(ink,0,-.424,.025,.07,.04,.05,'Wolf')
 egg('717876',0,.08,-.41,.275,.23,.43,'Wolf')
 # hood and hair
 egg('b2262a',0,.2,2.33,.853,.739,.91,'Head',14)
 loft(hood,[[(r*cos(i*tau/14),y,2.33+r*sin(i*tau/14)+lift)for i in range(14)]for y,r,lift in [(.73,.52,.1),(.22,.88,.08),(-.26,.915,.047),(-.54,.818,0),(-.52,.744,-.015)]],'Head')
 egg(brown,0,-.27,2.31,.74,.519,.758,'Head',14);egg(skin,0,-.45,2.255,.645,.48,.621,'Head',16)
 for s in [-1,1]:
  egg(ink,s*.256,-.883,2.286,.053,.031,.082,'Eyes');egg(white,s*.243,-.912,2.313,.015,.012,.021,'Eyes',6)
  egg('f68e75',s*.408,-.804,2.158,.093,.014,.047,'Head')
  egg(brown,s*.589,-.581,2.345,.097,.122,.33,'Head')
  for j in range(3):egg(brown,s*(.506+.028*j),-.404,1.93-.141*j,.108,.123,.121,'Head')
  egg(rose,s*.566,-.422,1.596,.12,.129,.071,'Head')
  paper(brown,[(0,-.814,2.866),(s*.23,-.817,2.844),(s*.51,-.763,2.68),(s*.601,-.701,2.456),(s*.288,-.841,2.598)],'Head')
  n='Leg'+str(s);cone(white,s*.18,0,.14,.082,.1,.68,8,n);egg('623434',s*.18,-.068,.123,.131,.21,.111,n)
  line(cape,[(s*.298,0,1.41),(s*.407,-.26,1.22),(s*.199,-.476,1.19)],.108,'Girl')
  egg(skin,s*.16,-.492,1.174,.097,.084,.085,'Girl')
  egg(rose,s*.115,-.34,1.506,.135,.069,.074,'Girl')
 line('883e32',[(-.097,-.918,2.1),(0,-.93,2.06),(.097,-.918,2.1)],.016,'Head')
 cone('9d2432',0,0,.525,.565,.223,1.094,14,'Girl');cone(iv,0,0,.475,.54,.54,.062,14,'Girl')
 for j in range(14):
  a=-.68+j*(pi+1.36)/14;b1=a+(pi+1.36)/14
  def pt(t,r,z):return(r*cos(t),r*sin(t)+.052,z)
  shape(hood if j%2 else cape,[pt(a,.29,1.67),pt(b1,.29,1.67),pt(b1,.792,.58),pt(a,.792,.58)],[(0,1,2,3)],'Cape')
 cone('b57741',0,-.623,.68,.21,.3,.336,10,'Basket')
 for j in range(5):cone('eab374',0,-.623,.702+j*.073,.226+j*.02,.226+j*.02,.024,10,'Basket')
 line(brown,[(.258*cos(i*pi/12),-.58,1+.229*sin(i*pi/12))for i in range(13)],.026,'Basket')
 for i in range(3):egg([rose,'f0bc55','af2522'][i],(i-1)*.146,-.698,1.013,.092,.09,.092,'Basket',7)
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
json.dump(data,open(mode+'.json','w'),separators=(',',':'))
b.ops.wm.save_as_mainfile(compress=True,filepath=b.path.abspath('//castle.blend') if b.data.filepath else __import__('os').path.abspath(mode+'.blend'))
