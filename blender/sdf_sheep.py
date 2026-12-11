"""羊年玩偶羊（家長 12-11：花燈羊像「外國邪惡的羊」→ 全部捨棄，改做圓滾滾的可愛玩偶羊）。
照《建築風格與做法》二之六「有曲線的東西不要用球疊」：
  · 身體是一整塊用距離場吹出來的曲面，表面加很淺的起伏當作捲毛（不是一顆顆球疊）；
  · 頭、口鼻、耳朵、短腿同樣融成一體；眼睛、鼻子、微笑、腮紅、帽子、圍巾、鈴鐺另外生成小零件貼上去，邊緣和顏色才乾淨。
用法：python3 -I blender/sdf_sheep.py  →  city-v1.3/models/festival/sheep.glb（正面朝 +z、腳踩 y=0，高約 0.75；遊戲裡再縮放。大羊小羊用同一個模型，小羊縮小）"""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sdf_balloon import Part, ellipsoid, capsule, rbox, build, uv_ellipsoid, uv_torus, tube, merge, srgb, write_glb

OUT = os.environ.get('SHEEP_OUT') or os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'city-v1.3', 'models', 'festival', 'sheep.glb')
WOOL, FACE, BLUSH, LEG, RED, GOLD, INK = '#fbf6ec', '#fbebd8', '#f4a9a0', '#f3e4d0', '#d63a34', '#f2c14e', '#2a1f1c'
HOOF, NOSE = '#e6bfae', '#f0a2a0'   # 家長 12-11 參考圖：奶油色的腿、粉米色的蹄、粉紅鼻子
STEP = float(os.environ.get('SHEEP_STEP', .0115))

def wooly(fn, amp=.014, f=58.0):
    """在表面上加很淺的、軟軟的起伏（捲毛）：把距離場減掉一個平滑的三角函數雜訊。
    f=58 → 每一團捲毛大約 .05（參考圖量出來：身上一團捲毛約 50～65 像素，換成模型尺寸 ≈ .05）"""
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

# ============ 比例：全部從家長給的參考圖（毛氈羊玩偶）量出來 ============
# 量法：參考圖整隻羊從頭頂到腳底 ≈ 793 像素 → 模型高 0.75，所以 1 像素 = 0.000946。
#   頭（含毛）高 443px(56%)、寬 457px；臉（奶油色那塊）寬 337px、高 255px（寬:高 = 1.32）；
#   身體（頭以下到肚子）高 270px；腿露出來只有 83px（約 10%，非常短）；
#   眼睛直徑約臉寬的 13%、兩眼相距約臉寬的 52%、眼睛在臉上緣往下 34%；鼻子在 54%、嘴巴最低點在 75%；
#   嘴寬約臉寬的 33%、腮紅圓心在臉中心左右各 42% 處、直徑約 .055；耳朵長約臉寬的 40%、高約 .075、厚薄薄的，從臉側面橫著往外垂。
FACE_C = (0, .452, .235); FACE_R = (.160, .120, .095)       # 臉：寬 .319、高 .241
P = []
def add(n, col, fn, k=.05): P.append(Part(n, col, fn, k))
add('wool', WOOL, wooly(rbox((0, .255, -.085), (.235, .175, .28), .14), .011, 70.0), .0)   # 身體像圓角的方塊：肚子底是平的、腿很短（參考圖）              # 身體：高 .08～.46
add('collar', WOOL, wooly(ellipsoid((0, .365, .11), (.21, .085, .16)), .011, 70.0), .06)           # 脖子下面一圈毛（參考圖：臉下面有一圈捲毛領）
add('head', WOOL, wooly(ellipsoid((0, .54, .10), (.215, .205, .185), (.1, 0, 0)), .011, 70.0), .05)   # 頭的毛：寬 .43、高 .41，頂 .75
add('face', FACE, ellipsoid(FACE_C, FACE_R, (.05, 0, 0)), .02)                          # 臉從毛裡突出來
add('muzzle', FACE, ellipsoid((0, .43, .300), (.075, .055, .050)), .03)
for s in (-1, 1):
    add('legF', LEG, capsule((s * .095, .13, .165), (s * .095, .036, .17), .054, .047), .03)    # 腿很短：露出約 .08
    add('legB', LEG, capsule((s * .095, .13, -.22), (s * .095, .036, -.215), .055, .048), .03)
    add('hoofF', HOOF, capsule((s * .095, .034, .178), (s * .095, .016, .182), .047, .047), .015)
    add('hoofB', HOOF, capsule((s * .095, .034, -.212), (s * .095, .016, -.208), .049, .049), .015)
    # 耳朵：薄薄圓圓的一片，從臉側面橫著往外、微微下垂（長 .13、高 .075、厚 .02）
    add('ear', FACE, ellipsoid((s * .255, .53, .150), (.075, .042, .012), (0, 0, -s * .22)), .02)
add('tail', WOOL, wooly(ellipsoid((0, .38, -.36), (.085, .085, .085)), .010, 56.0), .04)
lo, hi = (-.42, 0, -.46), (.42, .80, .52)
v, n, c, f = build(P, lo, hi, STEP, tau=.006)

D = []
for s in (-1, 1):
    ex, ey = s * .083, .49   # 兩眼相距 ≈ 臉寬的 52%（.166），高度在臉上緣往下 34%
    ez = FACE_C[2] + FACE_R[2] * np.sqrt(max(1 - (ex / FACE_R[0]) ** 2 - ((ey - FACE_C[1]) / FACE_R[1]) ** 2, 0)) - .004
    D += [uv_ellipsoid((ex, ey, ez), (.0215, .0245, .012), INK, rot=(.05, 0, 0), nu=18, nv=14)]   # 眼睛：直徑約臉寬的 13%
    D += [uv_ellipsoid((ex - s * .004, ey + .009, ez + .008), (.0075, .0085, .004), '#ffffff', nu=8, nv=6)]   # 右上一點白色反光
    bx, by = s * .133, .432   # 腮紅：圓心在臉中心左右各 42%
    bz = FACE_C[2] + FACE_R[2] * np.sqrt(max(1 - (bx / FACE_R[0]) ** 2 - ((by - FACE_C[1]) / FACE_R[1]) ** 2, 0)) - .014
    D += [uv_ellipsoid((bx, by, bz), (.030, .023, .008), BLUSH, rot=(0, s * .75, 0), nu=14, nv=10)]
    D += [uv_ellipsoid((s * .235, .527, .161), (.050, .030, .006), BLUSH, rot=(0, 0, -s * .22), nu=12, nv=8)]   # 耳朵內側粉色（在耳朵前面）
    kx = [s * (.060 + .045 * i / 6) for i in range(7)]   # 眉毛：細細短短的一小撇
    pb = []
    for i in range(7):
        x = kx[i]; y = .539 + .007 * np.sin(np.pi * i / 6) - s * 0
        zz = FACE_C[2] + FACE_R[2] * np.sqrt(max(1 - (x / FACE_R[0]) ** 2 - ((y - FACE_C[1]) / FACE_R[1]) ** 2, 0)) + .002
        pb.append((x, y, zz))
    D += [tube(pb, .0026, '#c9a58f')]
nz = FACE_C[2] + FACE_R[2] * .97
D += [uv_ellipsoid((0, .442, .325), (.026, .015, .014), NOSE, rot=(.5, 0, 0), nu=14, nv=10)]   # 粉紅鼻子（寬 .052、高 .03）
def arc(sg):
    """微笑：像「ᴗᴗ」兩個小弧，總寬 .104（臉寬的 33%），最低點在臉上緣往下 75%"""
    pts = []
    for i in range(10):
        t = i / 9.0; x = sg * (.001 + .052 * t); y = .418 - .020 * np.sin(np.pi * t * .92) + .012 * t
        zz = .300 + .050 * np.sqrt(max(1 - (x / .075) ** 2 - ((y - .43) / .055) ** 2, 0)) + .003
        pts.append((x, y, zz))
    return tube(pts, .0038, '#8a5a4a')
D += [arc(-1), arc(1)]
D += [tube([(0, .428, .335), (0, .410, .338)], .0033, '#8a5a4a')]   # 鼻子下面那一小豎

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
# 完全照參考圖：先不放圍巾、鈴鐺、帽子（新年的小飾品等家長確認形狀後再加）
M = merge((v, n, c, f), *D)
write_glb(OUT, *M, name='sheep', rough=.8)
print('sheep', len(M[3]), 'tris', os.path.getsize(OUT) // 1024, 'KB', 'height', M[0][:, 1].max())
