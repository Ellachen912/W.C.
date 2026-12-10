"""羊年玩偶羊（家長 12-11：花燈羊像「外國邪惡的羊」→ 全部捨棄，改做圓滾滾的可愛玩偶羊）。
照《建築風格與做法》二之六「有曲線的東西不要用球疊」：
  · 身體是一整塊用距離場吹出來的曲面，表面加很淺的起伏當作捲毛（不是一顆顆球疊）；
  · 頭、口鼻、耳朵、短腿同樣融成一體；眼睛、鼻子、微笑、腮紅、帽子、圍巾、鈴鐺另外生成小零件貼上去，邊緣和顏色才乾淨。
用法：python3 -I blender/sdf_sheep.py  →  city-v1.3/models/festival/sheep.glb（正面朝 +z、腳踩 y=0，高約 0.75；遊戲裡再縮放。大羊小羊用同一個模型，小羊縮小）"""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sdf_balloon import Part, ellipsoid, capsule, build, uv_ellipsoid, uv_torus, tube, merge, srgb, write_glb

OUT = os.environ.get('SHEEP_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'city-v1.3', 'models', 'festival', 'sheep.glb')
WOOL, FACE, BLUSH, LEG, RED, GOLD, INK = '#fbf6ec', '#f6e6d3', '#f4a9a0', '#6a5650', '#d63a34', '#f2c14e', '#2a1f1c'
STEP = float(os.environ.get('SHEEP_STEP', .0115))

def wooly(fn, amp=.010, f=62.0):
    """在表面上加很淺的、軟軟的起伏（捲毛）：把距離場減掉一個平滑的三角函數雜訊"""
    def g(P):
        d = fn(P)
        n = np.sin(P[..., 0] * f + 1.3) * np.sin(P[..., 1] * f * 1.1 + .4) * np.sin(P[..., 2] * f * .9 + 2.1)
        return d - amp * n
    return g
def flat(fn, c, k, ax=1):
    c = np.array(c, float)
    def g(P):
        Q = P.copy(); Q[..., ax] = c[ax] + (P[..., ax] - c[ax]) / k
        return fn(Q) * k
    return g

P = []
def add(n, col, fn, k=.05): P.append(Part(n, col, fn, k))
add('wool', WOOL, wooly(ellipsoid((0, .365, -.01), (.255, .225, .29))), .0)
add('woolF', WOOL, wooly(ellipsoid((0, .40, .12), (.20, .20, .19))), .06)
add('woolB', WOOL, wooly(ellipsoid((0, .38, -.15), (.22, .21, .20))), .06)
add('cap', WOOL, wooly(ellipsoid((0, .655, .19), (.135, .075, .12), (.25, 0, 0)), .008), .05)   # 頭頂一小團捲毛
add('head', FACE, ellipsoid((0, .52, .27), (.125, .120, .125), (.1, 0, 0)), .04)
add('muzzle', FACE, ellipsoid((0, .485, .365), (.068, .052, .062)), .04)
for s in (-1, 1):
    add('ear', FACE, flat(capsule((s * .105, .55, .235), (s * .225, .475, .215), .055, .034), (s * .16, .51, .225), .45), .04)
    add('legF', LEG, capsule((s * .105, .17, .15), (s * .105, .028, .16), .062, .052), .04)
    add('legB', LEG, capsule((s * .105, .17, -.16), (s * .105, .028, -.15), .066, .054), .04)
add('tail', WOOL, wooly(ellipsoid((0, .43, -.31), (.07, .07, .07)), .006), .03)
lo, hi = (-.34, 0, -.42), (.34, .78, .50)
v, n, c, f = build(P, lo, hi, STEP, tau=.006)

D = []
for s in (-1, 1):
    D += [uv_ellipsoid((s * .062, .545, .366), (.031, .038, .019), INK, rot=(.1, 0, 0), nu=16, nv=12)]   # 大大圓圓的眼睛
    D += [uv_ellipsoid((s * .056, .561, .382), (.0105, .012, .006), '#ffffff', nu=8, nv=6)]
    D += [uv_ellipsoid((s * .096, .498, .346), (.028, .018, .009), BLUSH, rot=(0, s * .3, 0), nu=12, nv=8)]   # 腮紅
    D += [uv_ellipsoid((s * .155, .496, .222), (.026, .020, .009), BLUSH, rot=(0, 0, -s * .3), nu=10, nv=8)]   # 耳朵裡面的粉色
D += [uv_ellipsoid((0, .510, .415), (.026, .019, .018), INK, nu=14, nv=10)]   # 鼻子
pts = []
for i in range(13):
    t = (i - 6) / 6.0; x = t * .034; y = .455 + .012 * t * t
    z = .365 + .058 * np.sqrt(max(1 - (x / .068) ** 2 - ((y - .485) / .052) ** 2, 0)) + .004
    pts.append((x, y, z))
D += [tube(pts, .0042, '#7a4a3a')]   # 微笑

# 新年：紅色小帽＋金色小球、紅圍巾＋金鈴鐺
def cone(base_c, r0, h, color, tilt=(0.0, 0.0), nu=24, nv=10, tipbend=.05):
    """帽子：一個彎彎的圓錐（尖端往一邊垂下來），用參數曲面掃出來"""
    ts = np.linspace(0, 1, nv + 1); ph = np.linspace(0, 2 * np.pi, nu + 1)
    V = []; Nn = []
    for t in ts:
        r = r0 * (1 - t) ** .85 + .004
        cx = base_c[0] + tilt[0] * t * t + tipbend * t ** 3 * 2; cy = base_c[1] + h * t * (1 - .25 * t); cz = base_c[2] + tilt[1] * t * t - tipbend * t ** 3
        for a in ph:
            V.append((cx + r * np.cos(a), cy, cz + r * np.sin(a))); Nn.append((np.cos(a), .35, np.sin(a)))
    V = np.array(V); Nn = np.array(Nn); Nn /= np.linalg.norm(Nn, axis=1, keepdims=True)
    I = []
    for i in range(nv):
        for j in range(nu):
            a = i * (nu + 1) + j; b = a + nu + 1; I += [a, a + 1, b, a + 1, b + 1, b]
    return V, Nn, np.tile(srgb(color), (len(V), 1)), np.array(I, np.uint32).reshape(-1, 3), (V[-1])
hv, hn, hc, hf, tip = cone((0, .645, .20), .115, .20, RED, tilt=(0, -.02), tipbend=.06)
D += [(hv, hn, hc, hf)]
D += [uv_torus((0, .655, .20), .112, .032, WOOL, axis='y', squash=.9, nu=30, nv=10)]   # 帽簷（白色毛毛一圈）
D += [uv_ellipsoid(tuple(tip + np.array([0, .01, 0])), (.034, .034, .034), GOLD, nu=12, nv=10)]   # 帽尖金色小球
D += [uv_torus((0, .425, .205), .128, .030, RED, axis='y', squash=1.0, nu=36, nv=10)]   # 圍巾（掛在脖子上的一圈）
D += [uv_ellipsoid((0, .40, .335), (.030, .034, .028), GOLD, nu=12, nv=10)]   # 金鈴鐺
M = merge((v, n, c, f), *D)
write_glb(OUT, *M, name='sheep', rough=.8)
print('sheep', len(M[3]), 'tris', os.path.getsize(OUT) // 1024, 'KB', 'height', M[0][:, 1].max())
