"""市長家的小狗（12-10 家長：原本的狗太寫實、和遊戲風格不搭 → 自己做一隻玩具感的柴犬）。
照《建築風格與做法》二之六「有曲線的東西不要用球疊」：
  · 身體、頭、口鼻、耳朵用距離場平滑融成一整個表面（sdf_balloon.py 的 build），接縫自然圓滑；
  · 眼睛、鼻子、嘴巴、項圈、耳朵內側另外生成小零件貼上去，邊緣和顏色才乾淨；
  · 尾巴沿著一條捲起來的剖面曲線「掃」出連續曲面（尾尖收細、毛邊有一點起伏）；
  · 四條腿各自一塊、原點在髖關節，遊戲裡讓牠走路時前後擺（ipad_assets.js）。
用法：python3 -I blender/sdf_dog.py  →  city-v1.3/models/ipad-pets/toy-dog.glb（正面朝 +z、腳踩 y=0，高約 1；遊戲裡再縮放）"""
import os, sys, json, struct, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sdf_balloon import Part, ellipsoid, capsule, build, uv_ellipsoid, uv_torus, tube, merge, srgb

OUT = os.environ.get('DOG_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'city-v1.3', 'models', 'ipad-pets', 'toy-dog.glb')
TAN, CREAM, INK, PINK, RED, GOLD = '#e29a5a', '#f7e9d2', '#2d2420', '#f0b3a3', '#d9534f', '#f2c14e'
STEP = .0165
DY = -.06   # 整隻身體往下移：腿短一點、比較圓胖可愛

def flat(fn, c, k):
    """把零件沿 z（前後）壓扁：耳朵這種薄薄的形狀"""
    c = np.array(c, float)
    def g(P):
        Q = P.copy(); Q[..., 2] = c[2] + (P[..., 2] - c[2]) / k
        return fn(Q) * k
    return g

# ---------- 身體＋頭（一整塊） ----------
P = []
def add(n, c, fn, k=.06): P.append(Part(n, c, fn, k))
add('torso', TAN, ellipsoid((0, .43, -.03), (.19, .18, .29)), .0)
add('chest', CREAM, ellipsoid((0, .41, .17), (.145, .16, .12)), .07)
add('belly', CREAM, ellipsoid((0, .33, -.03), (.13, .075, .22)), .05)
add('neck', TAN, capsule((0, .50, .16), (0, .63, .24), .12), .07)
v, n, c, f = build(P, (-.32, .2, -.42), (.32, .80, .40), STEP, tau=.01)   # 身體（不含頭）
BODY0 = (v, n, c, f)
# 頭另外一塊（原點在脖子上端），遊戲裡可以抬頭、歪頭、低頭聞；脖子伸進頭裡，轉的時候不會露縫
P = []
add('head', TAN, ellipsoid((0,.770,.255),(.195,.164,.163)),.0)
add('bridge',TAN,capsule((0,.724,.389),(0,.724,.474),.035,.032),.023)
add('jaw_fur',CREAM,ellipsoid((0,.661,.409),(.100,.053,.086)),.055)
add('lower_cheek_fur',CREAM,ellipsoid((0,.668,.315),(.163,.084,.122)),.060)
add('muzzle', CREAM, ellipsoid((0,.689,.446),(.095,.057,.075)), .05)
for s in (-1, 1):
    add('cheek', CREAM, ellipsoid((s*.106,.695,.324),(.079,.076,.096)), .05)
    # White brow marks are added as clean surface details below. #   # 柴犬的白眉點
    add('ear', TAN, flat(capsule((s * .10, .84, .25), (s * .15, .981, .245), .084, .024), (s * .125, .92, .25), .5), .05)   # 三角形、前後扁的立耳
v, n, c, f = build(P, (-.26, .55, .05), (.26, 1.06, .58), .019, tau=.01)

# Place facial lines on the final fused fur surface, so added cheek volume cannot hide the smile.
def front_surface(x,y):
    tri=v[f];a=tri[:,0];u=tri[:,1]-a;w=tri[:,2]-a
    det=u[:,0]*w[:,1]-u[:,1]*w[:,0]
    safe=np.where(abs(det)>1e-10,det,1)
    qx=x-a[:,0];qy=y-a[:,1]
    b=(qx*w[:,1]-qy*w[:,0])/safe;c=(u[:,0]*qy-u[:,1]*qx)/safe
    ok=(abs(det)>1e-10)&(b>=-1e-5)&(c>=-1e-5)&(b+c<=1.00001)
    z=a[:,2]+b*u[:,2]+c*w[:,2]
    return float(z[ok].max())

# 臉：大黑眼睛＋白色高光、黑鼻子、微笑；耳朵內側粉色；紅項圈＋金色名牌
D = []
for s in (-1, 1):
    D += [uv_ellipsoid((s * .082, .774, .408), (.031, .033, .016), INK, nu=14, nv=10)]
    D += [uv_ellipsoid((s * .076, .786, .422), (.009, .010, .005), '#ffffff', nu=8, nv=6)]
    D += [uv_ellipsoid((s * .127, .901, .277), (.034, .050, .008), PINK, rot=(0, 0, -s * .29), nu=12, nv=8)]   # 耳朵內側（貼在耳朵正面）
for s in (-1,1):
    D += [uv_ellipsoid((s*.073,.839,.390),(.025,.016,.008),CREAM,rot=(0,0,s*.23),nu=12,nv=8)]
NOSE = uv_ellipsoid((0,.712,.517),(.038,.026,.021),INK,nu=16,nv=10)
NOSE[0][:,0] *= .8 + .2 * np.clip((NOSE[0][:,1]-.69)/.048,0,1)
D += [NOSE,uv_ellipsoid((-.010,.723,.533),(.010,.004,.002),'#ac9280',nu=8,nv=6)]
# Split gentle smile follows the surface of the short muzzle.
for side in (-1,1):
    pts=[]
    for t in np.linspace(0,1,16):
        x=side*t*.067;y=.669-.012*np.sin(t*np.pi)+.007*t
        z=front_surface(x,y)+.004
        pts.append((x,y,z))
    D += [tube(pts,.0037,'#654535')]
D += [tube([(0,y,front_surface(0,y)+.004) for y in [.691,.678,.669]],.003,'#654535')]
HEAD_AT = np.array([0, .62, .22])
HEAD = merge((v, n, c, f), *D); HEAD[0][:] -= HEAD_AT
BODY = merge(BODY0, uv_torus((0, .565, .205), .118, .022, RED, nu=36, nv=8), uv_ellipsoid((0, .515, .315), (.03, .03, .012), GOLD, nu=10, nv=8)); BODY[0][:, 1] += DY

# ---------- 腿（各自一塊，原點在髖關節） ----------
LEG_TOP = .36 + DY
def leg():
    Q = [Part('leg', TAN, capsule((0,0,0),(0,-.222,0),.07,.047),0),
         Part('ankle',CREAM,capsule((0,-.174,0),(0,-.248,.012),.049,.046),.025),
         Part('paw',CREAM,ellipsoid((0,-.253,.025),(.055,.047,.058)),.025)]
    # Four softly joined toes give the broad paw a clear front edge.
    for i,x in enumerate([-.039,-.013,.013,.039]):
        front=.060 if i in (0,3) else .071
        Q.append(Part('toe'+str(i),CREAM,ellipsoid((x,-.269,front),(.018,.030,.029)),.008))
    mesh=build(Q,(-.11,-.31,-.09),(.11,.09,.175),.019,tau=.006)
    # Short, warm-toned toe creases on the forward surface; no claws.
    details=[]
    for x in [-.026,0,.026]:
        pts=[(x,-.259,.091),(x,-.246,.079),(x,-.237,.064)]
        details.append(tube(pts,.0015,'#d9c5a7'))
    return merge(mesh,*details)

LEG = leg()
HIPS = {'legFL': (.105, LEG_TOP, .17), 'legFR': (-.105, LEG_TOP, .17), 'legBL': (.105, LEG_TOP, -.19), 'legBR': (-.105, LEG_TOP, -.19)}

# ---------- 尾巴（沿捲曲的曲線掃出來，原點在尾巴根部） ----------
def tail():
    """12-10 家長：尾巴和屁股沒接起來、尾巴尖端像三角形太尖 →
    改成距離場：沿著捲曲的曲線一節一節膠囊平滑融成一條，根部埋進屁股裡，尾巴尖是圓的（不是尖的）。"""
    key = np.array([(-.03, .08, .066), (0, 0, .064), (.08, -.05, .067), (.17, -.07, .066), (.25, -.04, .060), (.29, .03, .053), (.28, .10, .046), (.235, .14, .040), (.19, .145, .034)])
    K = np.vstack([key[0], key, key[-1]]); pts = []
    for i in range(len(key) - 1):
        p0, p1, p2, p3 = K[i], K[i + 1], K[i + 2], K[i + 3]
        for t in np.linspace(0, 1, 4, endpoint=False):
            pts.append(.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    pts.append(key[-1])
    Q = []
    for i in range(len(pts) - 1):
        (y0, z0, r0), (y1, z1, r1) = pts[i], pts[i + 1]
        col = CREAM if i >= len(pts) - 5 else TAN   # 尾巴尖一小段奶油色
        Q.append(Part('tail%d' % i, col, capsule((0, y0, z0), (0, y1, z1), r0, r1), .025))
    return build(Q, (-.1, -.12, -.16), (.1, .4, .24), .0125, tau=.012)
TAIL = tail(); TAIL_AT = (0, .50 + DY, -.29)

# ---------- 寫出 GLB（多個節點，同一個頂點色材質） ----------
def write(path, nodes):
    blob = b''; views = []; accs = []; meshes = []; gnodes = []
    def put(arr, target):
        nonlocal blob
        b = arr.tobytes(); pad = (4 - len(blob) % 4) % 4; blob += b'\0' * pad
        views.append({"buffer": 0, "byteOffset": len(blob), "byteLength": len(b), "target": target}); blob += b; return len(views) - 1
    for name, (v, n, c, f), t in nodes:
        v = v.astype(np.float32); n = n.astype(np.float32); c4 = np.concatenate([c, np.ones((len(c), 1))], 1).astype(np.float32); idx = f.flatten().astype(np.uint32)
        a0 = len(accs)
        accs += [{"bufferView": put(v, 34962), "componentType": 5126, "count": len(v), "type": "VEC3", "min": v.min(0).tolist(), "max": v.max(0).tolist()},
                 {"bufferView": put(n, 34962), "componentType": 5126, "count": len(v), "type": "VEC3"},
                 {"bufferView": put(c4, 34962), "componentType": 5126, "count": len(v), "type": "VEC4"},
                 {"bufferView": put(idx, 34963), "componentType": 5125, "count": len(idx), "type": "SCALAR"}]
        meshes.append({"name": name, "primitives": [{"attributes": {"POSITION": a0, "NORMAL": a0 + 1, "COLOR_0": a0 + 2}, "indices": a0 + 3, "material": 0}]})
        gnodes.append({"name": name, "mesh": len(meshes) - 1, "translation": list(map(float, t))})
    j = {"asset": {"version": "2.0", "generator": "sdf_dog.py"}, "scene": 0, "scenes": [{"nodes": [len(gnodes)]}],
         "nodes": gnodes + [{"name": "toy_dog", "children": list(range(len(gnodes)))}], "meshes": meshes,
         "materials": [{"name": "dog", "pbrMetallicRoughness": {"baseColorFactor": [1, 1, 1, 1], "metallicFactor": 0.0, "roughnessFactor": .85}}],
         "buffers": [{"byteLength": len(blob) + (4 - len(blob) % 4) % 4}], "bufferViews": views, "accessors": accs}
    blob += b'\0' * ((4 - len(blob) % 4) % 4)
    js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * ((4 - len(js) % 4) % 4)
    with open(path, 'wb') as fh:
        fh.write(struct.pack('<III', 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(blob))); fh.write(struct.pack('<II', len(js), 0x4E4F534A)); fh.write(js)
        fh.write(struct.pack('<II', len(blob), 0x004E4942)); fh.write(blob)

nodes = [('body', BODY, (0, 0, 0)), ('head', HEAD, (HEAD_AT[0], HEAD_AT[1] + DY, HEAD_AT[2])), ('tail', TAIL, TAIL_AT)] + [(k, LEG, h) for k, h in HIPS.items()]
write(OUT, nodes)
tri = sum(len(m[3]) for _, m, _ in nodes)
print('toy dog', tri, 'tris', os.path.getsize(OUT) // 1024, 'KB')
