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
add('head', TAN, ellipsoid((0, .75, .27), (.205, .18, .18)), .0)
add('muzzle', CREAM, ellipsoid((0, .675, .425), (.105, .078, .095)), .05)
for s in (-1, 1):
    add('cheek', CREAM, ellipsoid((s * .105, .672, .355), (.075, .062, .065)), .05)
    add('brow', CREAM, ellipsoid((s * .065, .835, .405), (.024, .016, .014)), .015)   # 柴犬的白眉點
    add('ear', TAN, flat(capsule((s * .10, .84, .25), (s * .15, 1.01, .245), .088, .010), (s * .125, .92, .25), .5), .05)   # 三角形、前後扁的立耳
v, n, c, f = build(P, (-.26, .55, .05), (.26, 1.06, .58), STEP, tau=.01)

# 臉：大黑眼睛＋白色高光、黑鼻子、微笑；耳朵內側粉色；紅項圈＋金色名牌
D = []
for s in (-1, 1):
    D += [uv_ellipsoid((s * .074, .772, .445), (.030, .035, .016), INK, nu=14, nv=10)]
    D += [uv_ellipsoid((s * .068, .785, .458), (.009, .010, .005), '#ffffff', nu=8, nv=6)]
    D += [uv_ellipsoid((s * .122, .905, .272), (.036, .066, .008), PINK, rot=(0, 0, -s * .29), nu=12, nv=8)]   # 耳朵內側（貼在耳朵正面）
D += [uv_ellipsoid((0, .695, .52), (.036, .026, .022), INK, nu=14, nv=10)]
pts = []
for i in range(15):
    t = (i - 7) / 7.0; x = t * .045; y = .652 + .012 * t * t
    z = .425 + .095 * np.sqrt(max(1 - (x / .105) ** 2 - ((y - .675) / .078) ** 2, 0)) + .003
    pts.append((x, y, z))
D += [tube(pts, .0055, '#7a4a3a')]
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
    # 每一節：(y, z, 半徑)；從屁股往上、再往前捲到背上，尾尖收細並帶一點奶油色
    key = np.array([(0, 0, .062), (.08, -.05, .066), (.17, -.07, .066), (.25, -.04, .060), (.29, .03, .052), (.28, .10, .042), (.23, .14, .032), (.18, .135, .018), (.155, .11, .004)])
    K = np.vstack([key[0], key, key[-1]]); ring = []   # Catmull-Rom 平滑曲線：關鍵節點之間補成一節一節，彎的地方才圓順、不會一折一折
    for i in range(len(key) - 1):
        p0, p1, p2, p3 = K[i], K[i + 1], K[i + 2], K[i + 3]
        for t in np.linspace(0, 1, 5, endpoint=False):
            ring.append(tuple(.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3)))
    ring.append(tuple(key[-1]))
    m = 14; V = []; N = []; C = []; F = []
    pts = np.array([[0, y, z] for y, z, _ in ring], float)
    T = np.gradient(pts, axis=0); T /= np.linalg.norm(T, axis=1, keepdims=True)
    tan, cream = srgb(TAN), srgb(CREAM)
    for i, (y, z, r) in enumerate(ring):
        a = np.array([1.0, 0, 0]); b = np.cross(T[i], a); b /= np.linalg.norm(b)
        mix = max(0, (i / (len(ring) - 1) * 8 - 5) / 3)
        for j in range(m + 1):
            th = 2 * np.pi * j / m; rr = r * (1 + .05 * np.sin(i * .5 + j * 3))   # 毛邊一點點起伏
            d = np.cos(th) * a + np.sin(th) * b
            V.append(pts[i] + d * rr); N.append(d); C.append(tan * (1 - mix) + cream * mix)
    for i in range(len(ring) - 1):
        for j in range(m):
            p = i * (m + 1) + j; q = p + m + 1; F += [[p, q, p + 1], [p + 1, q, q + 1]]
    return np.array(V, np.float32), np.array(N, np.float32), np.array(C, np.float32), np.array(F, np.uint32)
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
