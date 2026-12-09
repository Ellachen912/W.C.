"""聖誕老公公大氣球（市長的家，12-09）：圓滾滾的充氣氣球造型，面向 Blender 的 -Y（匯出後是遊戲的 +z）。
用法：python3 -I blender/santa_balloon.py  →  輸出 city-v1.3/models/santa-balloon.glb
做法：全部用平滑的球體組合（身體、頭、鬍子、帽子、手腳），同顏色的合併成一個物件，用 PBR 材質（有點亮面像氣球）。
單位 = 遊戲單位（身體直徑約 1）；肚子最低點（綁繩的地方）在 z=-.68。"""
import bpy, math, os, sys
from mathutils import Vector

VARIANT = (sys.argv[-1] if sys.argv[-1] in ('a', 'b') else 'a')   # a＝瞇瞇笑眼，b＝圓圓亮眼＋張嘴笑；兩種都沒有眉毛
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'city-v1.3', 'models', f'santa-balloon-{VARIANT}.glb')
bpy.ops.wm.read_factory_settings(use_empty=True)

MATS = {}
def mat(name, color, rough=.28, metal=0.0, emit=None):
    if name in MATS: return MATS[name]
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*[c for c in color], 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = .6
    MATS[name] = m; return m

def hexc(h):
    h = h.lstrip('#'); r, g, b = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4   # sRGB → 線性
    return (f(r), f(g), f(b))

RED = mat('coat_red', hexc('#d8403a'), .26)
WHITE = mat('fur_white', hexc('#fbf6ee'), .5)
SKIN = mat('skin', hexc('#f7caa8'), .4)
BLACK = mat('black', hexc('#2b2d35'), .22)
GOLD = mat('gold', hexc('#e7be4a'), .3, .6)
PINK = mat('pink', hexc('#f2998f'), .4)
DARK = mat('dark', hexc('#1f2026'), .2)
EYEW = mat('eye_white', hexc('#ffffff'), .2)

parts = {}
def add(obj, m):
    obj.data.materials.append(m)
    parts.setdefault(m.name, []).append(obj)
    for p in obj.data.polygons: p.use_smooth = True
    return obj

def sph(loc, scale, m, seg=18, rings=12, rot=None):
    seg, rings = max(8, int(seg * .8)), max(6, int(rings * .8))   # 面數控制（整顆氣球約 1 萬個三角形）
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, radius=1, location=loc)
    o = bpy.context.active_object; o.scale = scale
    if rot: o.rotation_euler = rot
    return add(o, m)

def torus(loc, major, minor, scale, m, rot=None):
    bpy.ops.mesh.primitive_torus_add(major_segments=28, minor_segments=10, major_radius=major, minor_radius=minor, location=loc)
    o = bpy.context.active_object; o.scale = scale
    if rot: o.rotation_euler = rot
    return add(o, m)

def box(loc, size, m, bevel=.012):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.active_object; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    md = o.modifiers.new('b', 'BEVEL'); md.width = bevel; md.segments = 3
    bpy.ops.object.modifier_apply(modifier='b')
    return add(o, m)

F = -1   # 正面朝 -Y

# ---------- 身體：圓滾滾的紅色大外套 ----------
sph((0, 0, 0), (.54, .48, .58), RED, 28, 18)
sph((0, 0, -.5), (.5, .45, .1), WHITE, 24, 10)                      # 外套下擺白毛邊
sph((0, F * .43, -.02), (.07, .07, .46), WHITE, 16, 12)               # 前面中間的白毛條
torus((0, 0, -.1), .53, .062, (1, .9, 1), BLACK)                    # 黑腰帶
box((0, F * .47, -.1), (.26, .06, .2), GOLD, .02)                   # 金色腰帶扣
box((0, F * .5, -.1), (.14, .05, .11), DARK, .012)
# 肚子下面綁繩子的小結（像氣球的吹氣口）
sph((0, 0, -.66), (.075, .075, .06), RED, 12, 8)
torus((0, 0, -.72), .045, .015, (1, 1, 1), GOLD)
# 腳（短短的紅腿 + 黑靴子）
for s in (-1, 1):
    sph((s * .2, F * .02, -.58), (.14, .14, .16), RED, 14, 10)
    sph((s * .21, F * .07, -.72), (.17, .24, .12), BLACK, 16, 10)

# ---------- 手臂：往上揮 ----------
for s in (-1, 1):
    sph((s * .56, 0, .26), (.17, .16, .2), RED, 16, 10)
    sph((s * .7, F * .02, .46), (.15, .14, .22), RED, 16, 10, (0, s * .35, 0))
    sph((s * .78, F * .03, .66), (.19, .17, .09), WHITE, 16, 10)    # 白袖口
    sph((s * .8, F * .03, .78), (.14, .13, .14), BLACK, 16, 10)     # 黑手套

# ---------- 頭 ----------
H = Vector((0, F * .02, .84))
sph(H, (.33, .31, .31), SKIN, 24, 16)
def arc_eye(center, r, depth=.014):
    """彎彎的笑眼（^ ^）：一條往上拱的圓弧，用曲線加粗再轉成網格"""
    cu = bpy.data.curves.new('arc', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = depth * 1.15; cu.bevel_resolution = 4
    sp = cu.splines.new('POLY'); sp.points.add(10)
    for i in range(11):
        a = math.radians(165 - i * 15)            # 165°→ 15°，往上拱的一小段圓弧（^）
        sp.points[i].co = (math.cos(a) * r, 0, math.sin(a) * r * .8, 1)
    ob = bpy.data.objects.new('arc', cu); bpy.context.collection.objects.link(ob); ob.location = center
    bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    bpy.ops.object.convert(target='MESH')
    ob = bpy.context.active_object
    return add(ob, DARK)

for s in (-1, 1):
    sph(H + Vector((s * .18, F * .26, -.03)), (.065, .03, .045), PINK, 10, 8)                  # 腮紅
    if VARIANT == 'a':
        arc_eye(H + Vector((s * .115, F * .295, .035)), .062)                                   # 瞇瞇笑眼
    else:
        sph(H + Vector((s * .115, F * .28, .06)), (.055, .035, .075), DARK, 14, 10)            # 圓圓大眼睛
        sph(H + Vector((s * .13, F * .31, .09)), (.02, .014, .026), EYEW, 8, 6)                # 眼睛亮點
        sph(H + Vector((s * .09, F * .305, .045)), (.011, .008, .014), EYEW, 8, 6)
if VARIANT == 'b':   # 張開的笑嘴（在小鬍子下面、大鬍子中間）
    sph(H + Vector((0, F * .325, -.145)), (.085, .03, .05), mat('mouth', hexc('#8f2a2f'), .35), 14, 10)
    sph(H + Vector((0, F * .335, -.17)), (.05, .022, .025), PINK, 10, 8)
sph(H + Vector((0, F * .32, -.01)), (.07, .06, .06), PINK, 14, 10)                             # 圓圓的鼻子
# 小鬍子（兩撮往上翹）+ 大鬍子（一圈圓圓的白毛）
for s in (-1, 1):
    sph(H + Vector((s * .1, F * .3, -.075)), (.115, .07, .06), WHITE, 14, 10, (0, s * -.3, 0))
beard = [(-.31, -.02), (-.27, -.1), (-.19, -.17), (-.09, -.21), (0, -.23), (.09, -.21), (.19, -.17), (.27, -.1), (.31, -.02)]
for x, z in beard:
    sph(H + Vector((x, F * (.2 + .06 * (1 - abs(x) / .31)), z - .05)), (.11, .11, .11), WHITE, 12, 8)
sph(H + Vector((0, F * .2, -.3)), (.17, .13, .15), WHITE, 14, 10)                           # 下巴中間最長的一撮
# 耳朵
for s in (-1, 1):
    sph(H + Vector((s * .32, 0, -.02)), (.05, .06, .075), SKIN, 10, 8)

# ---------- 帽子：紅色、往後垂下來，白毛邊和毛球 ----------
chain = [((0, .03, .25), .30), ((0, .05, .34), .27), ((.02, .08, .43), .23), ((.07, .13, .49), .19), ((.15, .18, .51), .15), ((.23, .21, .47), .115)]
for (x, y, z), r in chain:
    sph(H + Vector((x, y, z)), (r, r, r * .95), RED, 16, 10)
sph(H + Vector((.3, .22, .41)), (.1, .1, .1), WHITE, 14, 10)                                # 帽尖白毛球
torus(H + Vector((0, .02, .205)), .32, .08, (1.02, 1.0, .75), WHITE, (math.radians(-8), 0, 0))                           # 帽子的白毛邊

# ---------- 合併同材質、匯出 ----------
for name, objs in parts.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    bpy.context.active_object.name = '聖誕老公公氣球_' + name
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.shade_smooth()
os.makedirs(os.path.dirname(OUT), exist_ok=True)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_apply=True, export_yup=True)
tris = sum(len(o.data.polygons) for o in bpy.data.objects if o.type == 'MESH')
print('exported', OUT, 'polygons', tris)
