"""恐龍博物館的恐龍氣球 v2（12-10）：三角龍頭的充氣氣球，用距離場把頭、頸盾、角、嘴喙平滑融成一體（不再是一顆一顆橢球疊）。
用法：python3 blender/dino_balloon_v2.py  →  city-v1.3/models/dino-balloon.glb（正面朝 +z；尺寸和原本的橢球版相同，遊戲裡再放大 3.25 倍）"""
import os, sys, numpy as np
sys.path.insert(0, os.path.dirname(__file__))
from sdf_balloon import *
OUT=os.path.join(os.path.dirname(__file__),'..','city-v1.3','models','dino-balloon.glb')
SUN,CORAL,TEAL,CREAM,INK='#efb952','#e77b61','#318e78','#fff2cd','#30474b'
P=[]
def add(n,c,fn,k=.04): P.append(Part(n,c,fn,k))
add('frill',SUN,ellipsoid((0,.04,-.04),(.30,.29,.075)),0)
# 頸盾邊緣一圈扇貝狀的圓突
for i in range(17):
    a=np.pi*(-.12+1.24*i/16)
    add('rim%d'%i,CORAL,sphere((np.cos(a)*.285,.04+np.sin(a)*.275,-.04),.052),.03)
for x,y,r in [(0,.20,.045),(-.13,.13,.04),(.13,.13,.04),(-.2,.02,.035),(.2,.02,.035)]:
    add('spot',TEAL,sphere((x,y,.025),r),.012)
# 身體（在頸盾後面）、尾巴、四隻短腿
add('body',SUN,ellipsoid((0,-.03,-.30),(.25,.22,.40)),.07)
add('tail',SUN,capsule((0,-.01,-.55),(0,.04,-.78),.14,.085),.08)
add('tail2',SUN,capsule((0,.04,-.78),(0,.15,-.98),.085,.03),.05)
add('belly',CREAM,ellipsoid((0,-.15,-.28),(.16,.08,.30)),.05)
for x in (-.135,.135):
    for z in (-.14,-.53):
        add('leg',CORAL,capsule((x,-.12,z),(x,-.205,z),.075,.062),.05)
add('head',SUN,ellipsoid((0,-.06,.14),(.18,.155,.18)),.06)
add('beak',CREAM,ellipsoid((0,-.115,.28),(.105,.08,.095)),.04)
add('beak_lip',CORAL,ellipsoid((0,-.165,.27),(.085,.02,.075)),.02)
add('nose_horn',CREAM,capsule((0,-.04,.335),(0,.035,.415),.04,.012),.03)
for s in (-1,1):
    add('brow%d'%s,CREAM,capsule((s*.115,.05,.205),(s*.2,.255,.325),.048,.011),.04)
    add('cheek%d'%s,CORAL,sphere((s*.135,-.12,.225),.04),.025)
    add('eye%d'%s,INK,ellipsoid((s*.095,-.012,.285),(.04,.05,.028)),.01)
v,n,c,f=build(P,(-.55,-.4,-1.1),(.55,.5,.6),.0135,tau=.006)
write_glb(OUT,v,n,c,f,'dino_balloon',rough=.3)
print('dino',len(v),'verts',len(f),'tris',os.path.getsize(OUT)//1024,'KB',v.min(0),v.max(0))
