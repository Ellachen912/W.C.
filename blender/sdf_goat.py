"""羊年花燈（家長 12-11 農曆年廣場：大羊、小羊；參考台灣燈會羊年主燈的「紙燈籠」風格，畫成自己的設計）。
照《建築風格與做法》二之六「有曲線的東西不要用球疊」：
  · 身體、脖子、頭、腿用距離場平滑融成一整個表面（sdf_balloon.py 的 build），不是球一顆顆疊；
  · 捲角沿著一條螺旋曲線「掃」出連續的圓管（尖端收細），再跟頭平滑接起來；
  · 紙燈籠的菱格骨架線：用頂點色在表面畫出金色菱格（不是另外貼的小零件）；
  · 底座是多面體的圓角盒子，貼金紅格子。
用法：python3 -I blender/sdf_goat.py  →  city-v1.3/models/festival/goat-lantern.glb（正面朝 +z、腳底（底座底）在 y=0，高約 1.25）
環境變數 GOAT_OUT 可以改輸出位置。"""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sdf_balloon import Part, ellipsoid, capsule, rbox, build, uv_ellipsoid, merge, srgb, write_glb

OUT = os.environ.get('GOAT_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'city-v1.3', 'models', 'festival', 'goat-lantern.glb')
RED, GOLD, CREAM, INK, DKRED = '#d62a2f', '#f0b93a', '#f9ecd3', '#2b1f1c', '#a81d24'
STEP = float(os.environ.get('GOAT_STEP', .014))
BASE_H = .0   # 家長 12-11：不要底座

def horn(s):
    """一支捲角：從頭頂側邊出發，往上、往後、再往下往前捲（像公羊的角）"""
    pts = []
    N = 26
    for i in range(N + 1):
        t = i / N; a = t * 1.55 * np.pi
        R = .150 - .075 * t
        cx, cy, cz = s * .060, BASE_H + .93, .105
        x = s * (.070 + .075 * np.sin(np.pi * min(1, t * 1.25)) + .010 * t)
        y = cy + R * np.sin(a) * 1.0 - .02
        z = cz + R * np.cos(a)
        pts.append((x, y, z))
    r0, r1 = .062, .016
    parts = []
    for i in range(N):
        t = i / N
        parts.append(capsule(pts[i], pts[i + 1], r0 + (r1 - r0) * t, r0 + (r1 - r0) * (i + 1) / N))
    def f(P):
        d = parts[0](P)
        for p in parts[1:]: d = np.minimum(d, p(P))
        return d
    return f

def flat(fn, c, k):
    c = np.array(c, float)
    def g(P):
        Q = P.copy(); Q[..., 1] = c[1] + (P[..., 1] - c[1]) / k
        return fn(Q) * k
    return g

P = []
def add(n, col, fn, k=.05, solo=False): P.append(Part(n, col, fn, k, solo))
B = BASE_H
# 身體：胸挺高、屁股低，整隻像站直的公羊
add('torso', RED, ellipsoid((0, B + .50, -.03), (.205, .235, .30), (-.42, 0, 0)), 0)
add('chest', RED, ellipsoid((0, B + .60, .12), (.175, .215, .160)), .09)
add('rump', RED, ellipsoid((0, B + .43, -.19), (.175, .185, .175)), .08)
add('neck', RED, capsule((0, B + .64, .12), (0, B + .83, .21), .140, .105), .08)
add('head', RED, ellipsoid((0, B + .90, .26), (.118, .122, .148), (-.30, 0, 0)), .06)
add('muzzle', RED, ellipsoid((0, B + .85, .375), (.068, .064, .090), (-.30, 0, 0)), .04)
add('beard', GOLD, capsule((0, B + .79, .385), (0, B + .69, .372), .030, .014), .03)
for s in (-1, 1):
    add('ear', DKRED, flat(capsule((s * .10, B + .945, .235), (s * .245, B + .915, .19), .068, .020), (s * .17, B + .93, .21), .42), .05)
    # 前腿（直直站）、後腿（小小彎一下）
    add('legF', RED, capsule((s * .095, B + .48, .15), (s * .095, B + .045, .17), .088, .064), .05)
    add('hoofF', GOLD, rbox((s * .095, B + .020, .178), (.056, .022, .064), .014), .02)
    add('legB', RED, capsule((s * .115, B + .38, -.19), (s * .115, B + .20, -.255), .100, .072), .08)
    add('shin', RED, capsule((s * .115, B + .20, -.255), (s * .115, B + .045, -.215), .068, .054), .07)
    add('hoofB', GOLD, rbox((s * .115, B + .020, -.205), (.056, .022, .066), .014), .02)
add('tail', CREAM, capsule((0, B + .49, -.31), (0, B + .55, -.385), .034, .018), .04)
lo, hi = (-.50, 0, -.56), (.50, 1.28, .56)
v, n, c, f = build(P, lo, hi, STEP, tau=.005)

# ---- 低多邊形：把平滑的身體簡化成幾百個面（紙燈籠的面板），每個面是平的、顏色一致 ----
import fast_simplification as fsimp
from scipy.spatial import cKDTree
TARGET = int(os.environ.get('GOAT_FACES', 900))
v2, f2 = fsimp.simplify(v.astype(np.float32), f.astype(np.int32), target_count=TARGET, agg=7)
col_src = cKDTree(v).query(v2)[1]
c2 = c[col_src]
tri0 = v2[f2]; cen0 = tri0.mean(1)
fc = np.stack([p_.color for p_ in P])[np.argmin(np.stack([p_.fn(cen0) for p_ in P], 1), axis=1)]   # 每個面一個顏色：看這個面離哪個零件最近
tri = v2[f2]                                          # (F,3,3)
fn = np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]); fn /= np.maximum(np.linalg.norm(fn, axis=1, keepdims=True), 1e-9)
flip = np.zeros(len(fn), bool)   # marching cubes 的面方向本來就朝外，簡化後保持原樣
FV = tri.reshape(-1, 3); FN = np.repeat(fn, 3, 0); FC = np.repeat(fc, 3, 0)
FF = np.arange(len(FV), dtype=np.uint32).reshape(-1, 3)
BODY = (FV.astype(np.float32), FN.astype(np.float32), FC.astype(np.float32), FF)

# ---- 骨架線：沿著每個面的邊畫細細的金色骨條（像燈籠的竹骨架），貼在面板邊上、微微突出 ----
def skeleton(v2, f2, r=.0034, color=GOLD, lift=.0035):
    E = set()
    for a_, b_, c_ in f2:
        for p_, q_ in ((a_, b_), (b_, c_), (c_, a_)): E.add((min(p_, q_), max(p_, q_)))
    vn = np.zeros_like(v2)
    for a_, b_, c_ in f2:
        nn = np.cross(v2[b_] - v2[a_], v2[c_] - v2[a_])
        for k in (a_, b_, c_): vn[k] += nn
    vn /= np.maximum(np.linalg.norm(vn, axis=1, keepdims=True), 1e-9)
    # 法線朝外
    vflip = ((v2 - np.array([0, .55, 0.0])) * vn).sum(1) < 0; vn[vflip] *= -1
    col = srgb(color); V = []; N = []; I = []
    for (p_, q_) in E:
        A = v2[p_] + vn[p_] * lift; Bq = v2[q_] + vn[q_] * lift
        d = Bq - A; L = np.linalg.norm(d)
        if L < .022: continue   # 太短的邊（蹄、臉上的碎面）不畫，免得亂
        d /= L; u = (vn[p_] + vn[q_]); u -= d * (u @ d); u /= max(np.linalg.norm(u), 1e-9); w = np.cross(d, u)
        base = len(V)
        for end in (A, Bq):
            for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1)):
                off = (u * sy + w * sx) * r
                V.append(end + off); N.append((u * sy * .8 + w * sx * .8))
        for k in range(4):
            k2 = (k + 1) % 4
            I += [base + k, base + k2, base + 4 + k, base + k2, base + 4 + k2, base + 4 + k]
    V = np.array(V, np.float32); N = np.array(N, np.float32); N /= np.maximum(np.linalg.norm(N, axis=1, keepdims=True), 1e-9)
    return V, N, np.tile(col, (len(V), 1)).astype(np.float32), np.array(I, np.uint32).reshape(-1, 3)
SKEL = skeleton(v2, f2)

# ---- 捲角：平滑的金色圓管（沿螺旋曲線掃出，尖端收細） ----
HP = []
for s_ in (-1, 1): HP.append(Part('horn', GOLD, horn(s_), 0))
hv, hn, hc, hf = build(HP, (-.30, .8, -.10), (.30, 1.30, .40), .012, tau=.02)
HORNS = (hv, hn, hc, hf)

# ---- 臉：眼睛、鼻子 ----
D = []
for s in (-1, 1):
    D += [uv_ellipsoid((s * .078, B + .93, .352), (.028, .034, .016), INK, rot=(-.3, 0, 0), nu=14, nv=10)]
    D += [uv_ellipsoid((s * .072, B + .944, .366), (.008, .009, .005), '#ffffff', nu=8, nv=6)]
D += [uv_ellipsoid((0, B + .872, .455), (.034, .025, .022), INK, rot=(-.3, 0, 0), nu=14, nv=10)]
M = merge(BODY, HORNS, *D)   # 家長 12-11：骨架拿掉
write_glb(OUT, *M, name='goat_lantern', rough=.55)
print('goat', len(M[3]), 'tris', os.path.getsize(OUT) // 1024, 'KB', 'body faces', len(f2), 'height', M[0][:, 1].max())
