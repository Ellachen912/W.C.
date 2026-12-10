"""聖誕老公公大氣球 v2（12-10）：主體（身體、頭、帽子、手臂、腿）用距離場平滑融成一整個充氣造型，
臉、鬍子、腰帶、毛邊、手套、靴子這些要「邊緣清楚、顏色乾淨」的地方，用另外生成的小零件貼在上面（避免顏色糊成一團）。
用法：python3 blender/santa_balloon_v2.py  →  city-v1.3/models/santa-balloon.glb（正面朝 +z，肚子下的結在 y≈-.72）"""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from sdf_balloon import *
OUT=os.path.join(os.path.dirname(__file__),'..','city-v1.3','models','santa-balloon.glb')
RED,WHITE,SKIN,BLACK,GOLD,PINK='#d8403a','#fbf6ee','#f7caa8','#2b2d35','#e7be4a','#f2998f'
P=[]
def add(n,c,fn,k=.05): P.append(Part(n,c,fn,k))
# --- 平滑的主體（一整個充氣造型）---
add('body',RED,ellipsoid((0,0,0),(.55,.58,.50)),0)
add('head',SKIN,ellipsoid((0,.72,.10),(.33,.31,.30)),.07)
add('hat',RED,capsule((0,.97,.05),(-.2,1.25,-.14),.27,.09),.07)
add('hat_tip',RED,capsule((-.2,1.25,-.14),(-.36,1.19,-.3),.09,.065),.05)
for s in (-1,1):
    add('arm%d'%s,RED,capsule((s*.47,.22,.02),(s*.86,.58,.12),.19,.15),.08)
    add('leg%d'%s,RED,ellipsoid((s*.21,-.57,.06),(.18,.16,.18)),.08)
    add('mitten%d'%s,WHITE,capsule((s*.86,.60,.125),(s*.99,.76,.145),.17,.155),.07)                                   # 手套：和手臂連成一體，不是一顆球
    add('thumb%d'%s,WHITE,capsule((s*.9,.7,.17),(s*.84,.84,.2),.075,.06),.05)
add('knot',RED,capsule((0,-.58,0),(0,-.70,0),.06,.045),.05)
v,n,c,f=build(P,(-1.3,-.95,-.65),(1.3,1.5,.8),.045,tau=.016)
D=[]   # --- 邊緣清楚的小零件 ---
E=lambda *a,**k: uv_ellipsoid(*a,**{'nu':16,'nv':11,**k}); T=uv_torus
D+=[T((0,-.10,0),.545,.07,BLACK,squash=1.0), E((0,-.10,.585),(.115,.09,.03),GOLD), E((0,-.10,.605),(.062,.048,.022),BLACK)]          # 腰帶與帶扣
D+=[E((0,-.50,0),(.53,.115,.48),WHITE), E((0,-.02,.495),(.07,.46,.06),WHITE)]                                                      # 外套下擺、胸前白毛條
D+=[T((0,.90,.07),.30,.1,WHITE,squash=1.0), E((-.39,1.17,-.33),(.125,.125,.125),WHITE)]                                              # 帽邊、毛球
for s in (-1,1):
    D+=[E((s*.115,.765,.385),(.045,.06,.03),BLACK), E((s*.105,.785,.405),(.014,.018,.01),'#ffffff')]                                 # 眼睛、眼睛高光
    D+=[E((s*.17,.66,.345),(.065,.055,.04),PINK)]                                                                                    # 臉頰
    D+=[E((s*.12,.835,.37),(.085,.032,.045),WHITE,rot=(0,0,s*.3))]                                                                   # 眉毛
    D+=[E((s*.1,.62,.395),(.125,.055,.065),WHITE,rot=(0,0,-s*.35))]                                                                  # 小鬍子
    D+=[E((s*.865,.595,.125),(.215,.085,.215),BLACK,rot=(0,0,s*.82),nu=16,nv=10)]                                                   # 手套、袖口
    D+=[E((s*.22,-.72,.13),(.2,.12,.28),BLACK)]                                                                                      # 靴子
D+=[E((0,.69,.405),(.085,.08,.08),PINK)]                                                                                            # 鼻子
# 鬍子：下巴一圈毛茸茸的白色圓突
D+=[E((0,.50,.24),(.30,.20,.22),WHITE)]
for i in range(9):
    a=np.pi*(1.08+.84*i/8)
    D+=[E((np.cos(a)*.27,.50+np.sin(a)*.0-.06+(.02 if i in (0,8) else 0),.2+np.sin(a)*-.15-.0),(.085,.11,.085),WHITE)]
D+=[T((0,-.715,0),.05,.017,GOLD)]
v,n,c,f=merge((v,n,c,f),*D)
write_glb(OUT,v,n,c,f,'santa_balloon',rough=.28)
print('santa',len(v),'verts',len(f),'tris', os.path.getsize(OUT)//1024,'KB', v.min(0),v.max(0))
