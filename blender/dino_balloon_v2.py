"""恐龍博物館的恐龍氣球 v2（12-10）：三角龍頭的充氣氣球，用距離場把頭、頸盾、角、嘴喙平滑融成一體（不再是一顆一顆橢球疊）。
用法：python3 blender/dino_balloon_v2.py  →  city-v1.3/models/dino-balloon.glb（正面朝 +z；尺寸和原本的橢球版相同，遊戲裡再放大 3.25 倍）"""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from sdf_balloon import *
OUT=os.path.join(os.path.dirname(__file__),'..','city-v1.3','models','dino-balloon.glb')
SUN,CORAL,TEAL,CREAM,INK='#a9d6a0','#f4b894','#318e78','#fff2cd','#1d2528'  # SUN=淡綠身體 CORAL=蜜桃色（頸盾邊/腳）
P=[]
def add(n,c,fn,k=.04): P.append(Part(n,c,fn,k))
# ── 側面看要像真三角龍：圓桶身體、粗柱腿、前伸的長眉角、斜向後的大頸盾、往後漸細的尾巴 ──
add('body',SUN,ellipsoid((0,.0,-.30),(.28,.25,.48)),.08)
add('belly',CREAM,ellipsoid((0,-.17,-.30),(.19,.10,.40)),.05)
add('tail',SUN,capsule((0,.0,-.62),(0,-.05,-.92),.18,.10),.09)
add('tail2',SUN,capsule((0,-.05,-.92),(0,.0,-1.2),.10,.035),.06)
# 四隻粗腿（前腿在前、後腿在後），腳掌＋三顆腳趾
for x in (-.15,.15):
    for z in (.0,-.60):
        add('leg',SUN,capsule((x,-.06,z),(x*1.08,-.36,z+.02),.115,.088),.06)
        add('foot',CORAL,ellipsoid((x*1.08,-.395,z+.06),(.095,.045,.12)),.03)
        for tx in (-.055,0,.055):
            add('toe',CREAM,sphere((x*1.08+tx,-.395,z+.175),.028),.012)
# 頭與嘴喙
add('head',SUN,ellipsoid((0,-.02,.31),(.215,.185,.22)),.07)
add('beak',CREAM,ellipsoid((0,-.095,.47),(.11,.085,.10)),.04)
add('beak_lip',CORAL,ellipsoid((0,-.15,.46),(.09,.02,.08)),.02)
add('nose_horn',CREAM,capsule((0,.01,.54),(0,.10,.63),.048,.02),.03)
# 兩根長眉角：往前上方斜出去
for s_ in (-1,1):
    add('brow%d'%s_,CREAM,capsule((s_*.125,.13,.36),(s_*.16,.34,.68),.058,.016),.05)
# 頸盾：斜向後的大圓盤（幾顆扁橢球沿斜線疊成斜板），邊緣一圈蜜桃色扇貝圓突
for k in range(4):
    t=k/3.0
    add('frill%d'%k,SUN,ellipsoid((0,.06+.12*t,.12-.12*t),(.33-.01*t,.31,.085)),.0 if k==0 else .02)
for i in range(19):
    a_=np.pi*(-.10+1.20*i/18)
    y=.15+np.sin(a_)*.31; z=.06-(y-.15)*.55
    add('rim%d'%i,CORAL,sphere((np.cos(a_)*.32,y+.02,z),.056),.03)
v,n,c,f=build(P,(-.5,-.56,-1.4),(.5,.52,.82),.0155,tau=.006)
# 臉：圓圓的大黑眼睛（兩個白色高光）＋微笑，親切不兇。眼睛放在頭兩側偏前、眼距寬一點。
D=[]
for s_ in (-1,1):
    D+=[uv_ellipsoid((s_*.150,.045,.415),(.030,.034,.018),INK,nu=14,nv=10)]
    D+=[uv_ellipsoid((s_*.152,.058,.428),(.009,.010,.005),'#ffffff',nu=8,nv=6)]
pts=[]
for i in range(21):
    t=(i-10)/10.0
    x=t*.08; y=-.145+.03*t*t; z=.46+.10*np.sqrt(max(1-(x/.11)**2-((y+.095)/.085)**2,.0))+.003
    pts.append((x,y,z))
D+=[tube(pts,.0075,'#c9745a')]
v,n,c,f=merge((v,n,c,f),*D)
write_glb(OUT,v,n,c,f,'dino_balloon',rough=.88)
print('dino',len(v),'verts',len(f),'tris',os.path.getsize(OUT)//1024,'KB',v.min(0),v.max(0))
