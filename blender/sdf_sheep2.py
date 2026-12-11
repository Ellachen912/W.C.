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
FACE_C = (0, .452, .268); FACE_R = (.160, .120, .095)       # 臉：寬 .319、高 .241
P = []
def add(n, col, fn, k=.05): P.append(Part(n, col, fn, k))
add('face', FACE, ellipsoid(FACE_C, FACE_R, (.05, 0, 0)), .02)
add('muzzle', FACE, ellipsoid((0, .43, FACE_C[2]+.065), (.075, .055, .050)), .03)
for s in (-1, 1):
    add('legF', LEG, capsule((s * .12, .15, .13), (s * .12, .036, .135), .056, .049), .03)
    add('legB', LEG, capsule((s * .12, .15, -.19), (s * .12, .036, -.185), .057, .05), .03)
    add('hoofF', HOOF, capsule((s * .12, .034, .143), (s * .12, .016, .147), .049, .049), .015)
    add('hoofB', HOOF, capsule((s * .12, .034, -.177), (s * .12, .016, -.173), .051, .051), .015)
    add('ear', FACE, ellipsoid((s * .255, .53, FACE_C[2]-.085), (.075, .042, .012), (0, 0, -s * .22)), .02)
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
    D += [uv_ellipsoid((s * .235, .527, FACE_C[2]-.074), (.050, .030, .006), BLUSH, rot=(0, 0, -s * .22), nu=12, nv=8)]   # 耳朵內側粉色（在耳朵前面）
    kx = [s * (.060 + .045 * i / 6) for i in range(7)]   # 眉毛：細細短短的一小撇
    pb = []
    for i in range(7):
        x = kx[i]; y = .539 + .007 * np.sin(np.pi * i / 6) - s * 0
        zz = FACE_C[2] + FACE_R[2] * np.sqrt(max(1 - (x / FACE_R[0]) ** 2 - ((y - FACE_C[1]) / FACE_R[1]) ** 2, 0)) + .002
        pb.append((x, y, zz))
    D += [tube(pb, .0026, '#c9a58f')]
nz = FACE_C[2] + FACE_R[2] * .97
D += [uv_ellipsoid((0, .442, .358), (.026, .015, .014), NOSE, rot=(.5, 0, 0), nu=14, nv=10)]   # 粉紅鼻子（寬 .052、高 .03）
def arc(sg):
    """微笑：像「ᴗᴗ」兩個小弧，總寬 .104（臉寬的 33%），最低點在臉上緣往下 75%"""
    pts = []
    for i in range(10):
        t = i / 9.0; x = sg * (.001 + .052 * t); y = .418 - .020 * np.sin(np.pi * t * .92) + .012 * t
        zz = FACE_C[2]+.065 + .050 * np.sqrt(max(1 - (x / .075) ** 2 - ((y - .43) / .055) ** 2, 0)) + .003
        pts.append((x, y, zz))
    return tube(pts, .0038, '#8a5a4a')
D += [arc(-1), arc(1)]
D += [tube([(0, .428, .368), (0, .410, .371)], .0033, '#8a5a4a')]   # 鼻子下面那一小豎



# 新年：紅圍巾＋金鈴鐺（圍巾套在頭毛下緣、脖子上；鈴鐺掛在前面）。SHEEP_DECO=0 可關掉
if os.environ.get('SHEEP_DECO', '1') != '0':
    D += [uv_torus((0, .345, .13), .150, .042, RED)]
    # 頭頂紅色圓帽：白絨球、金邊、金流蘇（家長 12-11 參考圖）
    CP = [Part('c0', RED, ellipsoid((0, .735, .10), (.115, .062, .105)), .012),
          Part('c1', WOOL, ellipsoid((0, .792, .10), (.030, .030, .030)), .004)]
    D += [build(CP, (-.16, .66, -.02), (.16, .86, .22), .004, tau=.004)]
    D += [uv_torus((0, .706, .10), .108, .010, GOLD)]
    D += [tube([(.085, .70, .15), (.098, .655, .165), (.100, .630, .168)], .006, GOLD), uv_ellipsoid((.100, .622, .168), (.012, .018, .012), GOLD, nu=10, nv=8)]
    # 胸前金元寶吊飾＋紅流蘇
    IP = [Part('i0', GOLD, ellipsoid((0, .300, .292), (.050, .017, .028)), .010),
          Part('i1', GOLD, ellipsoid((-.034, .314, .292), (.020, .020, .026)), .010),
          Part('i2', GOLD, ellipsoid((.034, .314, .292), (.020, .020, .026)), .010),
          Part('i3', GOLD, ellipsoid((0, .312, .292), (.026, .012, .022)), .008)]
    D += [build(IP, (-.09, .24, .24), (.09, .37, .34), .003, tau=.004)]
    D += [tube([(0, .292, .292), (0, .250, .296)], .004, RED), uv_ellipsoid((0, .240, .297), (.009, .018, .009), RED, nu=10, nv=8)]
# ===== 毛：用家長給的 Cute Sheep 模型（Newt, CC-BY 4.0）的身體毛球與頭毛球，縮成參考圖的比例、改奶油白、減面 =====
import trimesh, fast_simplification as fs
SRC = os.environ.get('SHEEP_SRC', '/mnt/user-data/uploads/6c579766-cute_sheep.glb')
sc = trimesh.load(SRC); T, gn = sc.graph['Object_4']; W = sc.geometry[gn].copy(); W.apply_transform(T)
parts = sorted(W.split(only_watertight=False), key=lambda m: m.bounds[0][1])   # 最低的是身體，另一個是頭毛
WOOLN = os.environ.get('SHEEP_FACES', '16000')
def fit(m, sx, sy, sz, bottom, cx, cz, faces):
    V = m.vertices.copy(); b = m.bounds
    ctr = np.array([(b[0][0]+b[1][0])/2, b[0][1], (b[0][2]+b[1][2])/2])
    V = (V - ctr) * np.array([sx, sy, sz]) + np.array([cx, bottom, cz])
    vv, ff = fs.simplify(V.astype(np.float32), m.faces.astype(np.uint32), target_count=int(faces)) if False else fs.simplify(V.astype(np.float32), m.faces.astype(np.uint32), target_reduction=1 - int(faces) / len(m.faces))
    t = trimesh.Trimesh(vv, ff, process=False); t.fix_normals()
    return t.vertices.astype(np.float32), t.vertex_normals.astype(np.float32), np.tile(srgb(WOOL), (len(vv), 1)), np.array(ff, np.uint32)
BS = [float(x) for x in os.environ.get('SHEEP_BODY', '.098,.08,.082').split(',')]
HS = float(os.environ.get('SHEEP_HEAD', '.138'))
body = fit(parts[0], *BS, bottom=.025, cx=0, cz=-.03, faces=WOOLN)
head_w = fit(parts[1], HS, HS, HS, bottom=float(os.environ.get('SHEEP_HY', '.34')), cx=0, cz=float(os.environ.get('SHEEP_HZ', '.02')), faces=WOOLN)

# 紅色馬甲：包住背、兩側、胸前上半，在毛球外面；下緣一圈白毛邊、金線，毛不會從布裡穿出來
def vest_parts(OFF):
    body_d = rbox((0, .237, -.03), (.236, .19, .245), .14)
    def cut(P, d):
        return np.maximum(np.maximum(d, .165 - P[..., 1]), P[..., 2] - .40)   # 下緣 y .165（腿以上），前胸全包
    def cloth(P):
        return cut(P, np.abs(body_d(P) - OFF) - .007)
    def gold(P):
        return np.maximum(cut(P, np.abs(body_d(P) - OFF - .0005) - .0085), np.minimum(P[..., 1] - .196, .182 - P[..., 1]) * -1)
    def fur(P):
        d = np.abs(body_d(P) - OFF - .004) - .018
        return np.maximum(np.maximum(d, P[..., 1] - .182), .150 - P[..., 1])
    return [Part('cloth', RED, cloth, .004), Part('gold', GOLD, gold, .002), Part('fur', WOOL, fur, .006)]
# 用身體毛球的實際頂點量出「布要離身體多遠才不會被毛穿出來」
_bd = rbox((0, .237, -.03), (.236, .19, .245), .14)
_dv = _bd(body[0].astype(float)); OFF = float(np.percentile(_dv, 99.5)) + .010
print('body d p50/p99.5', np.percentile(_dv, 50), np.percentile(_dv, 99.5), 'off', OFF)
M = merge((v, n, c, f), body, head_w, *D)   # 衣服、帽子、飾品全部改在遊戲裡用 three.js 另外建（sheep_outfit.js），這裡只出裸羊
write_glb(OUT, *M, name='sheep', rough=.8)
print('sheep', len(M[3]), 'tris', os.path.getsize(OUT) // 1024, 'KB', 'height', M[0][:, 1].max())
