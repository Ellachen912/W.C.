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

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'city-v1.3', 'models', 'ipad-pets', 'toy-dog.glb')
TAN, CREAM, INK, PINK, RED, GOLD = '#e6a466', '#f7e9d2', '#2d2420', '#f0b3a3', '#d9534f', '#f2c14e'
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
# 12-10 家長給的參考圖：頭更圓更寬、口鼻短、下半臉和兩頰白色蓬蓬的、白眉點、大圓眼睛、微笑、粉紅腮紅、耳朵內側奶油色
add('head', TAN, ellipsoid((0, .75, .27), (.228, .192, .186)), .0)
add('muzzle', CREAM, ellipsoid((0, .672, .405), (.108, .074, .085)), .05)
add('chin', CREAM, ellipsoid((0, .632, .34), (.13, .055, .09)), .05)
for s in (-1, 1):
    add('cheek', CREAM, ellipsoid((s * .118, .688, .345), (.10, .082, .08)), .05)   # 兩頰蓬蓬的白毛
    add('brow', CREAM, ellipsoid((s * .07, .842, .418), (.03, .02, .012)), .006)   # 柴犬的白眉點（麻呂眉）
    add('ear', TAN, flat(capsule((s * .112, .855, .245), (s * .168, 1.0, .238), .086, .014), (s * .14, .925, .245), .5), .05)   # 立耳：三角形、尖端圓一點、稍微往外張
v, n, c, f = build(P, (-.28, .55, .05), (.28, 1.06, .58), STEP, tau=.01)

def surf(x, y):
    """頭的表面：(x, y) 正前方那一點的 z 和法線（貼眼睛、腮紅、嘴巴用）"""
    d = (v[:, 0] - x) ** 2 + (v[:, 1] - y) ** 2; m = (d < .012 ** 2) & (v[:, 2] > .2)
    i = np.where(m)[0][np.argmax(v[m, 2])]; return v[i, 2], n[i] / np.linalg.norm(n[i])
def facing(nr):
    """讓貼片的「厚度方向」對準表面法線"""
    ay = np.arctan2(nr[0], nr[2]); ax = -np.arcsin(np.clip(nr[1], -1, 1))
    best = None
    for sx in (1, -1):
        for sy in (1, -1):
            R = np.array(__import__('sdf_balloon')._R((sx * ax, sy * ay, 0)))
            z = np.array([0, 0, 1.]) @ R.T; e = np.dot(z, nr)
            if best is None or e > best[0]: best = (e, (sx * ax, sy * ay, 0))
    return best[1]
def decal(x, y, r, col, lift=0., nu=16, nv=10):
    z, nr = surf(x, y); c = np.array([x, y, z]) + nr * (lift - r[2] * .35)
    return uv_ellipsoid(c, r, col, rot=facing(nr), nu=nu, nv=nv)

D = []
BLUSH, EARIN = '#f4a9a0', '#f8e2d2'
for s in (-1, 1):
    D += [decal(s * .084, .762, (.036, .037, .02), INK, lift=.004, nu=18, nv=12)]             # 大圓眼睛
    D += [decal(s * .076, .778, (.012, .013, .006), '#ffffff', lift=.013, nu=10, nv=6)]      # 大高光
    D += [decal(s * .093, .748, (.006, .006, .004), '#ffffff', lift=.012, nu=8, nv=5)]       # 小高光
    D += [decal(s * .148, .69, (.032, .022, .006), BLUSH, lift=.002, nu=14, nv=8)]          # 腮紅
    D += [uv_ellipsoid((s * .136, .915, .27), (.04, .062, .008), EARIN, rot=(0, 0, -s * .33), nu=12, nv=8)]   # 耳朵內側（奶油色）
D += [decal(0, .698, (.036, .025, .021), INK, lift=.004, nu=14, nv=10)]                          # 小黑鼻子
# 嘴巴：鼻子下一小段，再往兩邊彎上去的微笑
def mouth_pts(xs, ys):
    out = []
    for x, y in zip(xs, ys):
        z, nr = surf(x, y); out.append(tuple(np.array([x, y, z]) + nr * .003))
    return out
# 12-10 家長：狗的嘴巴有特別的弧度，不是單純微笑。照參考圖和畫狗的教學：
#   鼻子下面先一小段直線（人中），到底分成兩邊（像倒過來的 Y），
#   每一邊順著口鼻鼓起來的地方往外、稍微往下彎，再繞上去到臉頰，嘴角有一個往回勾的小彎（嘴角的口袋）
def spline(P, k=8):
    P = np.array(P, float); P = np.vstack([P[0], P, P[-1]]); out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for t in np.linspace(0, 1, k, endpoint=False):
            out.append(.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    out.append(P[-2]); return np.array(out)
LIP = '#5e3529'
D += [tube(mouth_pts([0, 0], [.678, .657]), .0045, LIP)]                                    # 人中
for s in (-1, 1):
    C = spline([(0, .657), (.016, .650), (.034, .647), (.055, .650), (.072, .658), (.082, .666), (.083, .672)])
    D += [tube(mouth_pts(s * C[:, 0], C[:, 1]), .0045, LIP)]
HEAD_AT = np.array([0, .62, .22])
HEAD = merge((v, n, c, f), *D); HEAD[0][:] -= HEAD_AT
BODY = merge(BODY0, uv_torus((0, .565, .205), .118, .022, RED, nu=36, nv=8), uv_ellipsoid((0, .515, .315), (.03, .03, .012), GOLD, nu=10, nv=8)); BODY[0][:, 1] += DY

# ---------- 腿（各自一塊，原點在髖關節） ----------
LEG_TOP = .36 + DY
def leg():
    Q = [Part('leg', TAN, capsule((0, 0, 0), (0, -.235, .0), .07, .06), 0),
         Part('sock', CREAM, capsule((0, -.17, 0), (0, -.245, .01), .062, .062), .04),
         Part('paw', CREAM, ellipsoid((0, -.258, .03), (.068, .042, .086)), .04)]
    return build(Q, (-.11, -.32, -.11), (.11, .09, .15), .019, tau=.008)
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
