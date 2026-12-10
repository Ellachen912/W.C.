"""氣球造型工具（12-10）：用「距離場」把橢球、膠囊、圓錐等零件平滑地融在一起，再用 marching cubes 取出一整張連續的表面。
為什麼不用球一顆一顆疊：球疊起來接縫是尖的、一塊一塊的；距離場是把形狀「吹」成一體，接縫會自然圓滑，像真的充氣氣球。
用法：from sdf_balloon import *（santa_balloon_v2.py、dino_balloon_v2.py 使用）。座標＝遊戲座標（y 朝上、正面朝 +z），直接輸出 GLB（頂點色）。"""
import numpy as np, json, struct
from skimage import measure

def srgb(h):
    h=h.lstrip('#'); c=np.array([int(h[i:i+2],16)/255 for i in (0,2,4)])
    return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)

def smin(a,b,k):
    if k<=0: return np.minimum(a,b)
    h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)

class Part:
    def __init__(s,name,color,fn,k=.05,solo=False): s.name,s.color,s.fn,s.k,s.solo=name,srgb(color),fn,k,solo

def ellipsoid(c,r,rot=None):
    c=np.array(c,float); r=np.array(r,float); R=None if rot is None else _rot(*rot)
    def f(P):
        q=P-c
        if R is not None: q=q@R
        k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1)
        return k0*(k0-1)/np.maximum(k1,1e-6)
    return f
def _rot(ax,ay,az):
    cx,sx,cy,sy,cz,sz=np.cos(ax),np.sin(ax),np.cos(ay),np.sin(ay),np.cos(az),np.sin(az)
    Rx=np.array([[1,0,0],[0,cx,-sx],[0,sx,cx]]); Ry=np.array([[cy,0,sy],[0,1,0],[-sy,0,cy]]); Rz=np.array([[cz,-sz,0],[sz,cz,0],[0,0,1]])
    return (Rz@Ry@Rx).T
def sphere(c,r): c=np.array(c,float); return lambda P: np.linalg.norm(P-c,axis=-1)-r
def capsule(a,b,r1,r2=None):
    a=np.array(a,float); b=np.array(b,float); r2=r1 if r2 is None else r2; ba=b-a
    def f(P):
        pa=P-a; h=np.clip((pa@ba)/(ba@ba),0,1); return np.linalg.norm(pa-h[...,None]*ba,axis=-1)-(r1+(r2-r1)*h)
    return f
def torus(c,R,r,axis='y'):
    c=np.array(c,float)
    def f(P):
        q=P-c
        if axis=='y': a=np.hypot(q[...,0],q[...,2])-R; b=q[...,1]
        elif axis=='z': a=np.hypot(q[...,0],q[...,1])-R; b=q[...,2]
        else: a=np.hypot(q[...,1],q[...,2])-R; b=q[...,0]
        return np.hypot(a,b)-r
    return f
def rbox(c,h,r):
    c=np.array(c,float); h=np.array(h,float)
    def f(P):
        q=np.abs(P-c)-h+r; return np.linalg.norm(np.maximum(q,0),axis=-1)+np.minimum(np.max(q,axis=-1),0)-r
    return f

def build(parts,lo,hi,step,tau=.035,inflate=0.0):
    """parts 依序平滑融合；顏色＝離各零件表面的遠近（tau 越小邊界越清楚）。回傳 (頂點, 法線, 顏色, 索引)"""
    xs=[np.arange(lo[i],hi[i]+step,step) for i in range(3)]
    G=np.stack(np.meshgrid(*xs,indexing='ij'),-1)
    def field(P):
        d=None
        for p in parts:
            v=p.fn(P)
            d=v if d is None else smin(d,v,p.k)
        return d-inflate
    F=field(G)
    v,f,_,_=measure.marching_cubes(F,0,spacing=(step,)*3)
    v=v+np.array(lo)
    e=step*.35; n=np.zeros_like(v)
    for i in range(3):
        o=np.zeros(3); o[i]=e
        n[:,i]=field(v+o)-field(v-o)
    n/=np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-9)
    ds=np.stack([p.fn(v) for p in parts],1)
    w=np.exp(-(ds-ds.min(1,keepdims=True))/tau)
    for j,p in enumerate(parts):
        if p.solo: w[:,j]*=1.0
    w/=w.sum(1,keepdims=True)
    col=w@np.stack([p.color for p in parts])
    return v.astype(np.float32),n.astype(np.float32),col.astype(np.float32),f.astype(np.uint32)

def write_glb(path,v,n,c,f,name='balloon',rough=.3):
    pos=v.tobytes(); nor=n.tobytes(); col=np.concatenate([c,np.ones((len(c),1),np.float32)],1).astype(np.float32).tobytes(); idx=f.flatten().astype(np.uint32).tobytes()
    blob=pos+nor+col+idx
    j={"asset":{"version":"2.0","generator":"sdf_balloon.py"},"scene":0,"scenes":[{"nodes":[0]}],"nodes":[{"mesh":0,"name":name}],
       "meshes":[{"name":name,"primitives":[{"attributes":{"POSITION":0,"NORMAL":1,"COLOR_0":2},"indices":3,"material":0}]}],
       "materials":[{"name":"balloon","pbrMetallicRoughness":{"baseColorFactor":[1,1,1,1],"metallicFactor":0.0,"roughnessFactor":rough}}],
       "buffers":[{"byteLength":len(blob)}],
       "bufferViews":[{"buffer":0,"byteOffset":0,"byteLength":len(pos),"target":34962},{"buffer":0,"byteOffset":len(pos),"byteLength":len(nor),"target":34962},
                      {"buffer":0,"byteOffset":len(pos)+len(nor),"byteLength":len(col),"target":34962},{"buffer":0,"byteOffset":len(pos)+len(nor)+len(col),"byteLength":len(idx),"target":34963}],
       "accessors":[{"bufferView":0,"componentType":5126,"count":len(v),"type":"VEC3","min":v.min(0).tolist(),"max":v.max(0).tolist()},
                    {"bufferView":1,"componentType":5126,"count":len(v),"type":"VEC3"},{"bufferView":2,"componentType":5126,"count":len(v),"type":"VEC4"},
                    {"bufferView":3,"componentType":5125,"count":len(f)*3,"type":"SCALAR"}]}
    js=json.dumps(j,separators=(',',':')).encode(); js+=b' '*((4-len(js)%4)%4); blob+=b'\0'*((4-len(blob)%4)%4)
    with open(path,'wb') as fh:
        fh.write(struct.pack('<III',0x46546C67,2,12+8+len(js)+8+len(blob))); fh.write(struct.pack('<II',len(js),0x4E4F534A)); fh.write(js); fh.write(struct.pack('<II',len(blob),0x004E4942)); fh.write(blob)

# ---- 細節用的小零件：直接生成參數化網格（邊緣乾淨、顏色清楚；放在平滑的主體上面，像貼上去的鼻子、眼睛、毛邊）----
def _R(rot): return np.eye(3) if rot is None else _rot(*rot)
def uv_ellipsoid(c,r,color,rot=None,nu=20,nv=14):
    c=np.array(c,float); r=np.array(r,float); R=_R(rot)
    th=np.linspace(0,np.pi,nv+1); ph=np.linspace(0,2*np.pi,nu+1)
    T,Pp=np.meshgrid(th,ph,indexing='ij')
    u=np.stack([np.sin(T)*np.cos(Pp),np.cos(T),np.sin(T)*np.sin(Pp)],-1).reshape(-1,3)
    pos=(u*r)@R.T+c; nor=((u/r)@R.T); nor/=np.linalg.norm(nor,axis=1,keepdims=True)
    idx=[]
    for i in range(nv):
        for j in range(nu):
            a=i*(nu+1)+j; b=a+nu+1; idx+=[a,a+1,b,a+1,b+1,b]
    return pos,nor,np.tile(srgb(color),(len(pos),1)),np.array(idx,np.uint32).reshape(-1,3)
def uv_torus(c,Rm,rm,color,axis='y',squash=1.0,nu=40,nv=12):
    c=np.array(c,float); u=np.linspace(0,2*np.pi,nu+1); w=np.linspace(0,2*np.pi,nv+1); U,W=np.meshgrid(u,w,indexing='ij')
    x=(Rm+rm*np.cos(W))*np.cos(U); z=(Rm+rm*np.cos(W))*np.sin(U); y=rm*np.sin(W)*squash
    nx=np.cos(W)*np.cos(U); nz=np.cos(W)*np.sin(U); ny=np.sin(W)/max(squash,1e-3)
    P=np.stack([x,y,z],-1).reshape(-1,3); N=np.stack([nx,ny,nz],-1).reshape(-1,3)
    if axis=='z': P=P[:,[0,2,1]]*np.array([1,1,1]); N=N[:,[0,2,1]]
    N/=np.linalg.norm(N,axis=1,keepdims=True)
    idx=[]
    for i in range(nu):
        for j in range(nv):
            a=i*(nv+1)+j; b=a+nv+1; idx+=[a,a+1,b,a+1,b+1,b]
    return P+c,N,np.tile(srgb(color),(len(P),1)),np.array(idx,np.uint32).reshape(-1,3)
def merge(*ms):
    v,n,c,f=[],[],[],[]; o=0
    for a,b,cc,ff in ms: v.append(a);n.append(b);c.append(cc);f.append(ff+o);o+=len(a)
    return np.concatenate(v).astype(np.float32),np.concatenate(n).astype(np.float32),np.concatenate(c).astype(np.float32),np.concatenate(f).astype(np.uint32)

def tube(points,r,color,n=8):
    """沿著一串點掃出一條連續的圓管（嘴巴微笑線這類細線用，不是一顆顆小球）"""
    P=np.array(points,float); m=len(P); T=np.gradient(P,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True)
    up=np.array([0,1.0,0]); V=[];N=[]
    for i in range(m):
        a=np.cross(T[i],up); a=a/np.linalg.norm(a) if np.linalg.norm(a)>1e-6 else np.array([1.0,0,0]); b=np.cross(a,T[i])
        for j in range(n+1):
            t=2*np.pi*j/n; d=np.cos(t)*a+np.sin(t)*b; V.append(P[i]+d*r*(1 if 0<i<m-1 else .6)); N.append(d)
    idx=[]
    for i in range(m-1):
        for j in range(n):
            a_=i*(n+1)+j; b_=a_+n+1; idx+=[a_,b_,a_+1,a_+1,b_,b_+1]
    return np.array(V),np.array(N),np.tile(srgb(color),(len(V),1)),np.array(idx,np.uint32).reshape(-1,3)
