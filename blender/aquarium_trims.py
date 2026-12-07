import bpy, sys, json, math
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:]
src,ptsf,out=args[0],args[1],args[2]
G=json.load(open(ptsf))
bpy.ops.wm.read_factory_settings(use_empty=True)
def hull(P):
    P=sorted(set((round(p[0],4),round(p[1],4)) for p in P))
    def cr(o,a,b): return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
    lo=[];up=[]
    for p in P:
        while len(lo)>=2 and cr(lo[-2],lo[-1],p)<=0: lo.pop()
        lo.append(p)
    for p in reversed(P):
        while len(up)>=2 and cr(up[-2],up[-1],p)<=0: up.pop()
        up.append(p)
    return lo[:-1]+up[:-1]
def resample(poly,n,closed=True):
    pts=poly+[poly[0]] if closed else poly
    L=[0]
    for a,b in zip(pts,pts[1:]): L.append(L[-1]+math.dist(a,b))
    out=[]
    for i in range(n):
        s=L[-1]*i/n; j=max(k for k in range(len(L)) if L[k]<=s); j=min(j,len(pts)-2)
        t=(s-L[j])/max(1e-9,L[j+1]-L[j]); a,b=pts[j],pts[j+1]; out.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
    return out
def smooth(P,it=3):
    for _ in range(it): P=[((P[i-1][0]+2*P[i][0]+P[(i+1)%len(P)][0])/4,(P[i-1][1]+2*P[i][1]+P[(i+1)%len(P)][1])/4) for i in range(len(P))]
    return P
def offset(P,d):
    n=len(P); out=[]
    for i in range(n):
        a,b=P[i-1],P[(i+1)%n]; tx,ty=b[0]-a[0],b[1]-a[1]; l=math.hypot(tx,ty) or 1
        nx,ny=ty/l,-tx/l   # outward for CCW
        out.append((P[i][0]+nx*d,P[i][1]+ny*d))
    return out
def mat(name,rgb,rough=.6,metal=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*rgb,1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; return m
CREAM=mat('Trim cream',(0.94,0.82,0.68),.55); TEAL=mat('Trim teal',(0.19,0.57,0.47),.45,.1); PALE=mat('Trim pale',(1.0,0.87,0.64),.55); DTEAL=mat('Trim deep teal',(0.04,0.2,0.2),.5)
def tube(name,pts2,z,r,m,closed=True,res=2,zf=None):
    cu=bpy.data.curves.new(name,'CURVE'); cu.dimensions='3D'; cu.bevel_depth=r; cu.bevel_resolution=res; cu.use_fill_caps=True
    sp=cu.splines.new('POLY'); sp.points.add(len(pts2)-1)
    for i,(x,y) in enumerate(pts2): sp.points[i].co=(x,y,(zf(i) if zf else z),1)
    sp.use_cyclic_u=closed
    o=bpy.data.objects.new(name,cu); bpy.context.scene.collection.objects.link(o); o.data.materials.append(m); return o
def flat_ring(name,inner,outer,z,m):   # flat ribbon between two closed polylines
    me=bpy.data.meshes.new(name); n=len(inner); V=[(*p,z) for p in inner]+[(*p,z) for p in outer]
    F=[(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]; me.from_pydata(V,[],F); me.update()
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); me.materials.append(m); return o
def ellipse(cx,cy,rx,ry,n,wave=0,k=0,ph=0): return [(cx+(rx+wave*math.sin(k*a+ph))*math.cos(a),cy+(ry+wave*math.sin(k*a+ph))*math.sin(a)) for a in [2*math.pi*i/n for i in range(n)]]

# 1) 屋頂板邊緣：圓弧收邊（bullnose）＋下面一條細青綠飾條
slab=[p for p in G['slab'] if p[2]>1.0]; H=smooth(resample(hull(slab),160),2)
tube('Slab bullnose',offset(H,.035),.98,.075,CREAM,res=3)
tube('Slab teal bead',offset(H,.02),.885,.018,TEAL)
# 2) 水族箱和屋頂板接縫：圓弧的凹線腳（cove）
tf=G['tankframe']; xs=[p[0] for p in tf]; ys=[p[1] for p in tf]; x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys)
rr=[];R=.12
for cx,cy,a0 in [(x1-R,y1-R,0),(x0+R,y1-R,90),(x0+R,y0+R,180),(x1-R,y0+R,270)]:
    for i in range(9): a=math.radians(a0+i*90/8); rr.append((cx+R*math.cos(a),cy+R*math.sin(a)))
rr=resample(rr,120)
tube('Tank cove',offset(rr,.04),1.08,.05,PALE,res=3)
# 3) 水池：圓弧壓頂＋外圈波浪青綠飾帶（流線）
wat=G['water']; wx=[p[0] for p in wat]; wy=[p[1] for p in wat]; cx,cy=(min(wx)+max(wx))/2,(min(wy)+max(wy))/2; rx,ry=(max(wx)-min(wx))/2,(max(wy)-min(wy))/2
tube('Pool coping',ellipse(cx,cy,rx+.13,ry+.13,120),.185,.05,PALE,res=3)
flat_ring('Pool wave inlay',ellipse(cx,cy,rx+.3,ry+.3,240,.035,14),ellipse(cx,cy,rx+.37,ry+.37,240,.035,14),.112,TEAL)
flat_ring('Pool wave inlay 2',ellipse(cx,cy,rx+.42,ry+.42,240,.03,14,math.pi),ellipse(cx,cy,rx+.46,ry+.46,240,.03,14,math.pi),.111,DTEAL)
bpy.ops.export_scene.gltf(filepath=out,export_format='GLB',export_yup=True,export_apply=True)
print('center',cx,cy,rx,ry,'tank',x0,x1,y0,y1)
