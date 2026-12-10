"""羊年玩偶羊（家長 12-11：花燈羊像「外國邪惡的羊」→ 全部捨棄，改做圓滾滾的可愛玩偶羊）。
照《建築風格與做法》二之六「有曲線的東西不要用球疊」：
  · 身體是一整塊用距離場吹出來的曲面，表面加很淺的起伏當作捲毛（不是一顆顆球疊）；
  · 頭、口鼻、耳朵、短腿同樣融成一體；眼睛、鼻子、微笑、腮紅、帽子、圍巾、鈴鐺另外生成小零件貼上去，邊緣和顏色才乾淨。
用法：python3 -I blender/sdf_sheep.py  →  city-v1.3/models/festival/sheep.glb（正面朝 +z、腳踩 y=0，高約 0.75；遊戲裡再縮放。大羊小羊用同一個模型，小羊縮小）"""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sdf_balloon import Part, ellipsoid, capsule, build, uv_ellipsoid, uv_torus, tube, merge, srgb, write_glb

OUT = os.environ.get('SHEEP_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'city-v1.3', 'models', 'festival', 'sheep.glb')
WOOL, FACE, BLUSH, LEG, RED, GOLD, INK = '#fbf6ec', '#f9ecdc', '#f4a9a0', '#f3e4d0', '#d63a34', '#f2c14e', '#2a1f1c'
HOOF, NOSE = '#e6bfae', '#f0a2a0'   # 家長 12-11 參考圖：奶油色的腿、粉米色的蹄、粉紅鼻子
STEP = float(os.environ.get('SHEEP_STEP', .0115))

def wooly(fn, amp=.016, f=40.0):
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
add('woolF', WOOL, wooly(ellipsoid((0, .40, .12), (.21, .20, .19))), .06)
add('woolB', WOOL, wooly(ellipsoid((0, .38, -.15), (.22, .21, .20))), .06)
# 頭：臉周圍一圈捲毛（參考圖：毛把小臉框起來），臉從毛裡露出來
add('ruff', WOOL, wooly(ellipsoid((0, .55, .20), (.175, .165, .15), (.1, 0, 0)), .014, 44.0), .06)
add('cap', WOOL, wooly(ellipsoid((0, .675, .21), (.15, .085, .12), (.25, 0, 0)), .012, 46.0), .05)
add('head', FACE, ellipsoid((0, .52, .285), (.125, .118, .12), (.1, 0, 0)), .03)
add('muzzle', FACE, ellipsoid((0, .485, .375), (.068, .052, .060)), .03)
for s in (-1, 1):
    add('ear', FACE, flat(capsule((s * .135, .575, .245), (s * .275, .505, .225), .062, .036), (s * .20, .54, .235), .42), .035)
    add('legF', LEG, capsule((s * .105, .17, .15), (s * .105, .034, .16), .062, .050), .04)
    add('legB', LEG, capsule((s * .105, .17, -.16), (s * .105, .034, -.15), .066, .052), .04)
    add('hoofF', HOOF, capsule((s * .105, .040, .165), (s * .105, .020, .168), .054, .054), .02)
    add('hoofB', HOOF, capsule((s * .105, .040, -.145), (s * .105, .020, -.142), .056, .056), .02)
add('tail', WOOL, wooly(ellipsoid((0, .43, -.31), (.075, .075, .075)), .010, 44.0), .03)
lo, hi = (-.34, 0, -.42), (.34, .78, .50)
v, n, c, f = build(P, lo, hi, STEP, tau=.006)

D = []
for s in (-1, 1):
    D += [uv_ellipsoid((s * .066, .548, .392), (.031, .038, .019), INK, rot=(.1, 0, 0), nu=16, nv=12)]   # 大大圓圓的眼睛
    D += [uv_ellipsoid((s * .060, .564, .408), (.0105, .012, .006), '#ffffff', nu=8, nv=6)]
    D += [uv_ellipsoid((s * .100, .497, .352), (.030, .020, .010), BLUSH, rot=(0, s * .3, 0), nu=12, nv=8)]   # 腮紅
    D += [uv_ellipsoid((s * .205, .515, .212), (.040, .020, .010), BLUSH, rot=(0, 0, -s * .3), nu=10, nv=8)]   # 耳朵裡面的粉色
    # 眉毛
    pb = [(s * (.040 + .05 * i / 6), .606 + .008 * np.sin(np.pi * i / 6), .385 - .008 * i / 6) for i in range(7)]
    D += [tube(pb, .0028, '#b98e78')]
D += [uv_ellipsoid((0, .497, .430), (.027, .020, .018), NOSE, nu=14, nv=10)]   # 粉紅鼻子
# 微笑：貓咪嘴（兩個小弧，像 ω）
def arc(sg):
    pts = []
    for i in range(9):
        t = i / 8.0; x = sg * (.001 + .048 * t); y = .468 - .018 * np.sin(np.pi * t) + .012 * t
        zz = .375 + .060 * np.sqrt(max(1 - (x / .069) ** 2 - ((y - .485) / .052) ** 2, 0)) + .004
        pts.append((x, y, zz))
    return tube(pts, .0042, '#8a5a4a')
D += [arc(-1), arc(1)]
D += [tube([(0, .478, .434), (0, .468, .436)], .0035, '#8a5a4a')]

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
# 家長 12-11 參考圖沒有帽子 → 先不戴帽子
D += [uv_torus((0, .425, .215), .132, .030, RED, axis='y', squash=1.0, nu=36, nv=10)]   # 圍巾（掛在脖子上的一圈）
D += [uv_ellipsoid((0, .395, .345), (.030, .034, .028), GOLD, nu=12, nv=10)]   # 金鈴鐺
M = merge((v, n, c, f), *D)
write_glb(OUT, *M, name='sheep', rough=.8)
print('sheep', len(M[3]), 'tris', os.path.getsize(OUT) // 1024, 'KB', 'height', M[0][:, 1].max())
