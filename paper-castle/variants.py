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
if __import__('sys').argv[-1]!='solar':loft(grass,[[(x,y,z) for x,y in p] for z in [-.11,0]])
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
S=[-1,1]
def spike(c,a,q,r,n='Paper'):
 from mathutils import Vector as V
 u=(V(q)-V(a)).normalized();v=u.orthogonal().normalized()*r;w=u.cross(v)
 loft(c,[[tuple(V(p)+(v*cos(i*tau/8)+w*sin(i*tau/8))*k) for i in range(8)]for p,k in [(a,1),(q,.025)]],n)
def tree(x,y,h,c):
 cone(brown,x,y,0,.06,.04,h)
 for i in S:egg(c,x+.12*i,y,h,.23,.24,.32,N=7)
def sea():
 mats[grass].name='438ca7';mats[grass].diffuse_color=(.06,.28,.39,1)
 for i in range(17):
  x=1.84*sin(i*2.4);y=1.26*cos(i*2.4)
  paper('97d8da',[(x-.33,y,0),(x,y,.14),(x+.22,y,.015),(x,y,.065)])
def boat(x,y):
 box('334a5a',x,y,.03,.55,.22,.12,'Boat');box(iv,x,y,.15,.39,.18,.13,'Boat');box(red,x,y,.28,.42,.2,.025,'Boat')
 for j in range(4):box(blue,x-.14+.09*j,y-.094,.19,.06,.01,.05,'Boat')
if mode in ('liner','wreck'):
 sea();boat(.92,-1.16)
 for x,y in [(1.86,-.61),(-1.66,.81),(1.64,.76)]:cone('d6faff',x,y,0,.37,.06,.43,6)
 if mode=='wreck':
  for x,y,h,w in [(-1.89,0,1.14,.48),(-2.14,-.26,.56,.28),(-1.67,.26,.78,.33)]:
   cone('9cd8ed',x,y,0,w,w*.66,h*.43,6,'Ice')
   cone('eefaff',x,y,h*.43,w*.66,.063,h*.57,6,'Ice')
 navy='253849'
 for c,z,Z,w,W in [(red,.02,.21,.29,.39),(navy,.21,.63,.39,.45),(iv,.63,.73,.45,.45)]:
  loft(c,[[(x,s*d*k,h)for s in S for x,k in [(-2.17,.01),(-1.65,.84),(-1.15,1),(1.58,1),(1.99,.52)][:: -s]]for d,h in [(w,z),(W,Z)]],'Ship')
 for j in range(3):
  w=3.28-j*.38;d=.78-j*.09;z=.73+j*.17
  box(iv,0,0,z,w,d,.17,'Ship');box(stone,0,0,z+.16,w+.08,d+.04,.03,'Ship')
  for i in range(int(w/.112)):
   for s in S:box(navy,-w/2+.06+i*.112,s*d/2,z+.055,.071,.013,.078,'Ship')
 for s in S:
  for i in range(31):box(iv,-1.13+i*.087,s*.445,.5,.033,.015,.041,'Ship')
  x=s*1.59;cone(brown,x,0,.89,.035,.014,1.35,8,'Ship')
  for y in S:line(dark,[(s*2,.31*y,.73),(x,0,2.11),(s*.47,.32*y,1.26)],.009,'Ship')
  paper(red,[(x,0,2.24),(x+.24,0,2.17),(x,0,2.11)],'Ship')
 for x in [-.87,-.29,.29,.87]:
  for z,c in [(1.26,'e7a44b'),(1.74,navy)]:line(c,[(x+(z-1.26)*.18,0,z),(x+(z-1.26)*.18+.18*(.48 if z<1.7 else .19),0,z+(.48 if z<1.7 else .19))],.16,'Ship')
elif mode=='solar':
 b.ops.object.select_all(action='SELECT');b.ops.object.delete()
 egg('ffc843',0,0,1,.53,.53,.53,'Sun',16)
 for i in range(16):
  t=i*tau/16;spike(gold,(.49*cos(t),0,1+.49*sin(t)),(.64*cos(t),0,1+.64*sin(t)),.085,'Sun')
 for i,(r,h,t,c) in enumerate(zip([.81,1.12,1.49,1.83,2.22,2.65,3,3.33],[.074,.135,.2,.114,.37,.31,.21,.2],[.4,4.6,3.95,2.42,5.57,.81,2.91,3.68],['ad9280','e6ad60','4497bd','d45f35','dfab78','e8bd7e','67ccca','4972bc'])):
  n='P'+str(i);x=r*cos(t);y=r*sin(t)
  line('f7d997',[(r*cos(j*tau/72),r*sin(j*tau/72),1) for j in range(73)],.008,'Orbit')
  if i in [4,5]:
   for j in range(10):
    loft(([c,'bb7049',iv,c,'a95633'][j%5] if i==4 else [c,'ffdb9a'][j%2]),[[(x+h*sin(a)*cos(k*tau/16),y+h*sin(a)*sin(k*tau/16),1+h*cos(a))for k in range(16)]for a in [(j+.001)*pi/10,(j+.999)*pi/10]],n)
  else:egg(c,x,y,1,h,h,h,n)
  if i==2:
   for j in range(6):egg(grass,x+.15*cos(j),y+.15*sin(j),1+.08*sin(j*4),.085,.075,.088,n,6)
  if i==5:
   for j in range(4):line([stone,iv,'b28b69',gold][j],[(x+(.4+j*.057)*cos(a),y+(.4+j*.057)*sin(a),1+.085*cos(a))for a in [k*tau/44 for k in range(45)]],.026,n)
elif mode=='liberty':
 sea();boat(1.22,-1.02);cone(grass,0,0,0,1.55,1.47,.16,10)
 for i in S:
  for j in range(3):tree(i*(1.04+.3*sin(j)),.63-j*.51,.55-.08*j,'618856')
 for j,w in enumerate([1.76,1.52,1.18,1.05,1.01,1.21,.9]):
  box(stone if j%2 else 'c69772',0,0,.16+j*.123,w,w*.8,.126)
 for i in range(-3,4):box(dark,i*.13,-.43,.59,.062,.036,.13)
 c='73bba9';d='428778';l='a3d7bc'
 cone(c,0,0,1,.49,.285,1.4,13)
 for i in range(14):
  t=i*tau/14;spike(l if i%2 else d,(.41*cos(t),.41*sin(t),1.01),(.29*cos(t+.93),.29*sin(t+.93),2.28),.093)
 egg(c,0,0,2.42,.45,.29,.39)
 for j in range(4):line(l,[(-.36,-.13,2.62-j*.1),(0,-.31,2.33-j*.1),(.36,-.14,2.19-j*.1)],.047)
 line(c,[(-.32,0,2.43),(-.64,0,2.84),(-.81,0,3.47)],.119)
 line(c,[(.33,0,2.49),(.61,-.12,2.12),(.58,-.34,2.38)],.134)
 box(d,.53,-.33,2.26,.35,.12,.49);box(c,.53,-.401,2.29,.29,.03,.43)
 egg(d,0,0,2.98,.434,.344,.446);egg(c,0,-.13,2.97,.36,.31,.37)
 for i in S:egg('23524c',i*.132,-.42,2.98,.036,.02,.058)
 line(d,[(-.07,-.423,2.855),(0,-.433,2.83),(.07,-.423,2.855)],.013)
 cone(c,0,-.05,3.17,.456,.39,.17,16)
 for j in range(7):
  t=.14+j*(pi-.28)/6;spike(c,(.34*cos(t),0,3.16+.17*sin(t)),(.8*cos(t),0,3.16+.6*sin(t)),.087)
  box(d,.39*cos(t),-.06-.398*sin(t),3.2,.045,.03,.078)
 cone(d,-.81,0,3.31,.055,.1,.31);cone(c,-.81,0,3.59,.121,.215,.16)
 egg(gold,-.81,0,3.85,.139,.14,.18,'Fire');spike('ff922e',(-.81,0,3.86),(-.73,0,4.14),.125,'Fire')
elif mode=='lotus':
 c='dbad7a';l='f1c995';d='875537'
 for s in S:
  tree(s*1.81,-.33,.59,'f19d9e');tree(s*1.57,.68,1.08,'587648')
  cone('95947a',s*1.27,.45,0,.46,.17,1.23,5)
 for j in range(4):box(stone,0,-1.37+j*.16,0,1.17,.18,.09*(j+1))
 cone(stone,0,0,0,1.27,1.08,.36,14)
 for j in range(2):
  for i in range(16):
   a=tau*(i+j*.5)/16;spike(['ec9797','ffc3b6'][j],(.78*cos(a),.78*sin(a),.44+j*.12),(1.21*cos(a),1.21*sin(a),.57+j*.27),.208)
 cone('e38b80',0,0,.38,.85,1,.39,16)
 egg(c,0,0,1.48,.68,.47,.94)
 for s in S:
  egg(c,s*.51,0,.98,.56,.55,.315)
  egg(l,s*.338,-.416,1.035,.47,.22,.166)
  line(c,[(s*.51,0,1.93),(s*.71,-.15,1.44),(s*.27,-.56,1.25)],.169)
  egg(l,s*.12,-.569,1.295,.24,.16,.095)
  egg(c,s*.58,0,2.55,.109,.13,.23)
 for j in range(4):line(l,[(-.49,-.265,2.06-.1*j),(-.19,-.493,1.77-.1*j),(.16,-.488,1.75-.1*j),(.47,-.32,2.06-.1*j)],.036)
 egg(c,0,0,2.65,.62,.533,.695)
 for j in range(5):
  a=.27+j*.24
  for i in range(18):egg(d,.58*sin(a)*cos(i*tau/18),.496*sin(a)*sin(i*tau/18),2.74+.645*cos(a),.103,.103,.105,N=6)
 egg(d,0,0,3.41,.243,.231,.2)
 for s in S:
  line(d,[(s*.105,-.52,2.61),(s*.22,-.5,2.58),(s*.356,-.422,2.625)],.018)
  line(d,[(s*.095,-.542,2.73),(s*.219,-.514,2.79),(s*.342,-.432,2.755)],.014)
 egg(l,0,-.515,2.49,.066,.063,.112);egg(gold,0,-.535,2.83,.036,.024,.04)
 line(d,[(-.11,-.45,2.35),(0,-.48,2.328),(.11,-.45,2.35)],.015)
 for r in [.951,1.03]:line('ffdb89',[(r*cos(j*tau/60),.66,2.61+r*sin(j*tau/60))for j in range(61)],.021,'Halo')
 for i in range(24):
  a=i*tau/24;spike('ffdb89',(cos(a),.66,2.61+sin(a)),(1.24*cos(a),.66,2.61+1.24*sin(a)),.034,'Halo')
else:
 c='db7144';l='f59954';d='ab4235';n='Head'
 for x,h in [(1.56,1.22 if mode=='rex' else 1.79),(-.78,2.24)]:
  line(brown,[(x,1,0),(x-.21,1,h)],.081)
  for i in range(8):
   a=i*tau/8;u=cos(a);v=sin(a);X=x-.21
   shape('649745',[(X,1,h),(X+.42*u-.163*v,1+.42*v+.163*u,h+.14),(X+.85*u,1+.85*v,h-.25),(X+.42*u+.163*v,1+.42*v-.163*u,h+.14),(X+.46*u,1+.46*v,h+.19)],[(j,(j+1)%4,4)for j in range(4)])
 cone('815342',-1.52,.86,0,.704,.223,1.24);cone(red,-1.52,.86,1.14,.29,.218,.145)
 for s in S:
  for j in range(6):spike('60873e',(s*1.56,-.82,0),(s*1.56+.37*sin(j),-.82+.33*cos(j),.42-.036*j),.077)
 if mode=='rex':
  c='448fc9';l='84cde6';d='225584';n='Skull'
  egg(c,-.22,0,1.34,1,.616,.714)
  egg(l,.15,0,1.24,.704,.552,.56)
  line(c,[(.24,0,1.49),(.56,0,2.25),(.82,0,2.52)],.41)
  line(l,[(.57,0,1.41),(.89,0,2.31)],.162)
  spike(c,(-.84,0,1.37),(-2.46,0,1.685),.45,'Rudder')
  for i in range(7):
   x=-1.52+i*.255
   z=[1.65,1.68,1.71,1.80,1.93,1.98,1.94][i];spike(d,(x,0,z),(x-.067,0,z+.24),.115,'Rudder' if i<3 else 'Paper')
  for s in S:
   y=s*.433
   egg(c,-.31,y,1.04,.477,.31,.624)
   line(c,[(-.22,y,.99),(-.428,y,.493),(-.293,y,.19)],.202)
   egg(c,-.125,y,.155,.414,.248,.159)
   for i in [-1,0,1]:spike(iv,(.14,y+.119*i,.119),(.39-.044*abs(i),y+.137*i,.067),.078)
   line(c,[(.444,y,1.75),(.584,s*.58,1.474),(.81,s*.56,1.52)],.093)
   for j in [-1,1]:spike(iv,(.793,s*.56+j*.052,1.53),(.94,s*.56+j*.064,1.443),.041)
   for j in range(3):egg(d,-.66+.24*j,s*.529,1.555+.055*sin(j),.082,.055,.089,N=7)
  egg(c,.803,0,2.615,.705,.634,.703,n,12)
  egg(c,1.372,0,2.62,.727,.536,.407,n,12)
  egg('542f46',1.435,0,2.302,.585,.457,.146,n)
  egg(l,1.386,0,2.144,.621,.46,.175,n)
  for s in S:
   egg(ink,1.007,s*.58,2.804,.137,.078,.175,n)
   egg(white,1.055,s*.644,2.873,.046,.027,.052,n)
   egg('eea29d',.953,s*.617,2.583,.118,.023,.051,n)
   egg(d,1.898,s*.335,2.707,.064,.043,.05,n)
   for j in range(5):
    x=1.166+.17*j;y=s*(.451-.018*j*j)
    spike(iv,(x,y,2.463),(x+.022,y,2.299),.076,n)
    spike(white,(x+.078,y*.938,2.201),(x+.08,y*.938,2.301),.056,n)
 else:
  for s in S:
   for x in [-.73,.448]:
    cone(c,x,s*.388,.025,.234,.185,.92)
    for j in [-1,0,1]:egg(iv,x+.184,s*.388+j*.108,.081,.083,.062,.074,N=6)
  egg(c,-.164,0,1.094,1.101,.626,.674)
  egg(l,-.2,0,.853,.93,.566,.434)
  spike(c,(-.927,0,1.142),(-2.37,0,1.515),.37,'Tail')
  for j in range(7):egg(d,-.95+.208*j,0,1.1+.666*sqrt(1-((-.79+.208*j)/1.1)**2),.104,.085,.105,N=6)
  egg(d,.665,0,1.766,.235,.924,.98,n,14)
  for j in range(13):
   a=-.48+j*.34;y=.835*cos(a);z=1.766+.9*sin(a)
   egg(l,.77,y,z,.124,.152,.15,n,7)
   egg(gold,.881,y*.78,1.766+.697*sin(a),.058,.094,.105,n,6)
  egg(l,1.083,0,1.555,.606,.584,.543,n)
  egg('ffc078',1.552,0,1.333,.413,.45,.293,n)
  egg(brown,1.894,0,1.297,.177,.336,.158,n)
  for s in S:
   spike(iv,(1.17,s*.319,1.89),(1.65,s*.44,2.615),.145,n)
   egg(ink,1.336,s*.514,1.65,.113,.061,.143,n)
   egg(white,1.38,s*.57,1.695,.036,.018,.04,n)
   egg(d,1.746,s*.364,1.411,.046,.039,.042,n)
  spike(iv,(1.735,0,1.525),(1.923,0,1.906),.109,n)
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
