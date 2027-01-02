"""天文館室內貼圖（01-02）：八大行星、土星環、地球的雲、絨布牆、地毯。全部自己算出來的，沒有用別人的圖；
地球陸地輪廓來自 Natural Earth（公有領域，npm world-atlas land-50m 轉成 GeoJSON）。
用法：python3 make_textures.py land.json 輸出資料夾"""
import sys,json,os,numpy as np
from scipy.ndimage import map_coordinates,gaussian_filter,distance_transform_edt
from PIL import Image,ImageDraw
LAND,OUT=sys.argv[1],sys.argv[2]; os.makedirs(OUT,exist_ok=True); W,H=1024,512
rs=np.random.RandomState
lon=(np.arange(W)+.5)/W*2*np.pi-np.pi; lat=np.pi/2-(np.arange(H)+.5)/H*np.pi; LO,LA=np.meshgrid(lon,lat); D=np.stack([np.cos(LA)*np.cos(LO),np.sin(LA),np.cos(LA)*np.sin(LO)])
VOL={}
def noise(p,seed):
    v=VOL.setdefault(seed,rs(seed).rand(48,48,48)); q=p%48; f=np.floor(q); s=q-f; s=s*s*(3-2*s); return map_coordinates(v,(f+s).reshape(3,-1),order=1,mode='grid-wrap').reshape(p.shape[1:])*2-1
def fbm(p,seed,o=5,g=.5):
    a,t,n=1.,0.,0.
    for i in range(o): t=t+a*noise(p*2**i+i*7.3+50,seed+i); n+=a; a*=g
    return t/n
def warp(p,k,seed,s=1.): return p+k*np.stack([fbm(p*s+11*i,seed+10*i,3) for i in range(3)])
hx=lambda c:np.array([int(c[i:i+2],16) for i in (1,3,5)])/255.
def ramp(t,stops):
    t=np.clip(t,0,1); x=[s[0] for s in stops]; C=np.array([hx(s[1]) for s in stops]); return np.stack([np.interp(t,x,C[:,i]) for i in range(3)],-1)
mix=lambda a,b,k:a+(b-a)*np.clip(k,0,1)[...,None]
ss=lambda a,b,x:(lambda q:q*q*(3-2*q))(np.clip((x-a)/(b-a),0,1))
def save(n,c,q=90): Image.fromarray((np.clip(c,0,1)*255).astype('uint8')).save(f'{OUT}/{n}.jpg',quality=q,subsampling=0); print(n,os.path.getsize(f'{OUT}/{n}.jpg')//1024,'KB')
def spot(la,lo,ra,rb):
    """橢圓斑：回傳離中心的距離（1＝邊緣）和角度"""
    d=(LO-np.radians(lo)+np.pi)%(2*np.pi)-np.pi; x=d*np.cos(np.radians(la))/np.radians(ra); y=(LA-np.radians(la))/np.radians(rb); return np.hypot(x,y),np.arctan2(y,x)
# --- 有坑洞的星球 ---
def craters(n,seed,rmin,rmax):
    r=rs(seed); h=np.zeros((H,W)); ray=np.zeros((H,W)); L=np.array([-.55,.65,.0])
    for i in range(n):
        v=r.normal(size=3); v/=np.linalg.norm(v); R=rmin*(rmax/rmin)**(r.rand()**2.6); c=np.clip(np.tensordot(v,D,1),-1,1); d=np.arccos(c)/R; m=d<2.2
        h[m]+=R*(np.where(d<1,(d**2-1)*.9,0)+.42*np.exp(-((d-1)/.20)**2)*(1))[m]
        if R>rmax*.55 and r.rand()<.55:
            t=np.cross(v,[0,1,0]); t/=np.linalg.norm(t); b=np.cross(v,t); a=np.arctan2(np.tensordot(b,D,1),np.tensordot(t,D,1)); ray+=np.exp(-d/2.6)*(.5+.5*np.sin(a*9+r.rand()*6)*np.sin(a*5+2))*(d>.8)
    return h,ray
def relief(h,k):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))/np.maximum(.15,np.cos(LA)); gy=np.gradient(h,axis=0); return np.clip(1+k*(gx*.7+gy*.9),.45,1.5)
b=fbm(D*2.2,1,6); h,ray=craters(420,4,.018,.17); c=ramp(.5+.9*b,[(0,'#5d5751'),(.45,'#8b837a'),(.75,'#a89d90'),(1,'#c6bbac')]); c=mix(c,hx('#d9d0c2'),ray*.5); c*=relief(h+.012*fbm(D*9,40,4),26)[...,None]; save('mercury',c)
# --- 金星：厚厚的雲，往兩極斜斜地流 ---
p=warp(D*np.array([1.1,2.6,1.1])[:,None,None],.75,60); t=fbm(np.stack([p[0],p[1]+.5*np.abs(D[1])*2,p[2]])*1.3,61,6); t2=fbm(warp(D*np.array([1.6,5,1.6])[:,None,None],.5,70),71,5); c=ramp(.5+.75*t+.35*t2,[(0,'#9c6a35'),(.3,'#c79350'),(.55,'#e0b878'),(.8,'#f0d7a4'),(1,'#faeccb')]); save('venus',c)
# --- 地球 ---
im=Image.new('L',(W*2,H*2),0); dr=ImageDraw.Draw(im); G=json.load(open(LAND)); F=G['features'] if 'features' in G else [G]
for f in F:
    g=f['geometry']
    for poly in (g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]):
        for k,ring in enumerate(poly):
            R=[list(ring[0])]   # 跨過換日線的輪廓先接成連續的，再左右各畫一次（不然會拉出橫線）
            for x,y in ring[1:]: R.append([x+360*round((R[-1][0]-x)/360),y])
            if abs(R[-1][0]-R[0][0])>180: R+=[[R[-1][0],-90],[R[0][0],-90]]
            for o in (-360,0,360): dr.polygon([((x+o+180)/360*W*2,(90-y)/180*H*2) for x,y in R],fill=0 if k else 255)
m=np.asarray(im.resize((W,H),Image.LANCZOS))/255.; land=ss(.35,.65,m); dist=distance_transform_edt(m<.5); inland=distance_transform_edt(m>=.5)
n=fbm(D*3.5,80,6); n2=fbm(D*9,90,5); al=np.abs(np.degrees(LA)); sea=ramp(np.exp(-dist/9)+.10*n,[(0,'#163f78'),(.35,'#1f5c98'),(.7,'#3b8cb8'),(1,'#6fbcc9')])
dry=np.exp(-((al-23)/9.5)**2)*ss(-.25,.35,n+.25)*ss(1,14,inland); green=ramp(.5+.8*n2,[(0,'#3c6b3a'),(.5,'#568a48'),(1,'#7da75c')]); g=mix(green,ramp(.5+.7*n2,[(0,'#b08d55'),(1,'#dcc088')]),dry*1.25); g=mix(g,hx('#6f7d57'),ss(46,64,al)*.8); g*=relief(.05*fbm(D*7,95,5),7)[...,None]
c=mix(sea,g,land); ice=ss(66,76,al+7*n2)*(.25+.75*land)+ss(77,84,al+5*n2); c=mix(c,hx('#f3f7f8'),ice); save('earth',c)
q=warp(D*np.array([2.1,3.6,2.1])[:,None,None],1.1,100); cl=fbm(q,101,6); cl=ss(.06,.48,cl+.13*np.cos(np.radians(al)*6)); A=Image.fromarray(np.dstack([np.full((H,W,3),255,'uint8'),(cl*225).astype('uint8')])); A.save(f'{OUT}/earth-clouds.webp',quality=82); print('clouds',os.path.getsize(f'{OUT}/earth-clouds.webp')//1024)
# --- 火星 ---
b=fbm(warp(D*1.5,.5,110),111,6); f=fbm(D*8,115,5); c=ramp(.5+.55*b+.22*f,[(0,'#7c3a22'),(.35,'#a9502c'),(.6,'#c56a3c'),(.85,'#dc8f5d'),(1,'#edb483')]); dark=ss(.10,.45,fbm(warp(D*1.9,.7,120),121,5)-.25*np.abs(D[1])); c=mix(c,hx('#5b3428'),dark*.62)
d=(LO-np.radians(-40)); yv=np.radians(-9)+.05*np.sin(d*5)+.035*fbm(D*6,125,4); val=np.exp(-((LA-yv)/.022)**2)*ss(.62,.42,np.abs(d)); c=mix(c,hx('#4a2317'),val*.95); h,_=craters(150,8,.014,.07); c*=relief(h*.8+.03*f+.10*-val*.2,20)[...,None]; cap=ss(77,82,np.degrees(LA)+5*f)+ss(80,85,-np.degrees(LA)+5*f); c=mix(c,hx('#f6efe8'),cap); save('mars',c)
# --- 木星：帶、亂流、大紅斑 ---
s,a=spot(-21,40,17,9.5); pull=np.exp(-(s/1.5)**2); turb=fbm(warp(D*np.array([3,7,3])[:,None,None],.9,130),131,6); fine=fbm(D*np.array([5,26,5])[:,None,None],140,5); y=np.degrees(LA)+2.5*turb*(.35+np.abs(np.sin(np.radians(LA*57.3*7))))+1.1*fine-9*pull*np.sin(a)*np.exp(-s*.2)*.55
B=[(-90,'#7b7068'),(-68,'#9a8a7a'),(-55,'#bfa88d'),(-47,'#d9c5a6'),(-41,'#a9805c'),(-36,'#e5d5ba'),(-29,'#efe3cc'),(-24,'#cf9f72'),(-17,'#9c5f3a'),(-11,'#b9784a'),(-7,'#efe2c8'),(0,'#f8efdd'),(6,'#eedcbd'),(9,'#a96339'),(15,'#8d4e2f'),(20,'#c08a5f'),(25,'#eddfc6'),(32,'#dcc6a4'),(37,'#b58e69'),(44,'#dac7a9'),(54,'#b09c86'),(68,'#918275'),(90,'#756b65')]
c=ramp((y+90)/180,[((k+90)/180,v) for k,v in B]); c*=(1+.10*turb+.07*fine)[...,None]
sw=np.sin(s*9-a*1.6+2*turb); core=ss(1.08,.85,s); red=ramp(.55+.25*sw-.25*(1-s),[(0,'#8f3a22'),(.5,'#bd5836'),(1,'#dd8a5f')]); c=mix(c,hx('#f4e8d2'),ss(1.5,1.12,s)*.75); c=mix(c,red,core)
for lo,la,r in [(-120,-33,3.4),(-95,-33,2.9),(-70,-33.5,3.1),(-45,-33,2.6),(120,-33,3.3),(150,-40,2.3),(-20,40,2.8)]:
    e,_=spot(la,lo,r*1.5,r); c=mix(c,hx('#fbf4e4'),ss(1.15,.7,e)*.85); c*=(1-.14*np.exp(-((e-1.2)/.18)**2))[...,None]
save('jupiter',c,92)
# --- 土星：柔和的細帶 ---
y=np.degrees(LA)+1.2*fbm(D*np.array([2,9,2])[:,None,None],150,5); B=[(-90,'#a08f6b'),(-70,'#b9a67e'),(-52,'#d8c494'),(-40,'#c9ae79'),(-30,'#e6d3a3'),(-20,'#d6ba82'),(-10,'#f0dfb4'),(0,'#f7ebc8'),(9,'#ecd8a8'),(18,'#d3b57c'),(28,'#e5d09c'),(40,'#c8ad78'),(55,'#d2bd8d'),(72,'#ab9a75'),(90,'#8f8468')]
c=ramp((y+90)/180,[((k+90)/180,v) for k,v in B]); c*=(1+.045*np.sin(np.radians(y)*46)+.05*fbm(D*np.array([1.5,30,1.5])[:,None,None],155,4))[...,None]; save('saturn',c)
N=1024; u=np.linspace(0,1,N); r=rs(5); gr=gaussian_filter(r.rand(N),1.2)*2.2+gaussian_filter(r.rand(N),7)*2; gr=(gr-gr.min())/(gr.max()-gr.min())
al=np.where(u<.20,.10+.25*u/.20,np.where(u<.64,.80+.18*gr,np.where(u<.70,.05,np.where(u<.985,.55+.22*gr,0)))); al=np.where((u>.915)&(u<.928),.06,al); al=gaussian_filter(al,1.3); col=ramp(.25+.75*gr*np.where(u<.2,.5,1),[(0,'#8a7350'),(.5,'#c9b083'),(1,'#f3e4bd')]); row=np.dstack([col[None],al[None,:,None]]); Image.fromarray((np.repeat(row,4,0)*255).astype('uint8')).save(f'{OUT}/saturn-ring.webp',lossless=True)
# --- 天王星、海王星 ---
t=fbm(D*np.array([1.2,5,1.2])[:,None,None],160,5); y=np.sin(LA); c=ramp(.5+.34*y+.12*t+.035*np.sin(LA*17),[(0,'#6fb0b9'),(.35,'#8ecbd0'),(.65,'#aedfe0'),(1,'#d6f1ee')]); save('uranus',c)
t=fbm(warp(D*np.array([1.6,6,1.6])[:,None,None],.6,170),171,6); c=ramp(.5+.28*np.sin(LA*5.2+.6)+.45*t,[(0,'#1b3272'),(.4,'#2c50a4'),(.7,'#4673c6'),(1,'#7ea5e2')]); s,a=spot(-20,-60,14,7.5); c=mix(c,hx('#172a5e'),ss(1.15,.6,s)*.85); w=ss(.18,.5,fbm(warp(D*np.array([2.2,20,2.2])[:,None,None],.5,180),181,5))*(np.exp(-((np.degrees(LA)+31)/4)**2)+.7*np.exp(-((np.degrees(LA)-27)/5)**2)); w+=np.exp(-((s-1.28)/.13)**2)*(np.sin(a)<-.2)*.75; c=mix(c,hx('#eaf2ff'),w*.85); save('neptune',c)
# --- 牆：吸光的絨布吸音板＋上面一整片霧面圓頂（暖灰黑，不偏藍） ---
WW,WH=2048,1024; X,Y=np.meshgrid(np.arange(WW),np.arange(WH)); r=rs(12); f1=gaussian_filter(r.randn(WH,WW),(.7,.7),mode='wrap'); f2=gaussian_filter(r.randn(WH,WW),(7,1.1),mode='wrap'); f3=gaussian_filter(r.randn(WH,WW),26,mode='wrap'); nz=lambda q:q/q.std(); fib=.030*nz(f1)+.030*nz(f2)+.045*nz(f3)
v=Y/WH; base=ramp(v,[(0,'#0d0c0f'),(.4,'#141216'),(.66,'#1b191e'),(1,'#211e23')]); K=np.ones((WH,WW)); ph=WW/24; x=(X%ph)/ph; top=.665*WH; P=Y>top; yy=(Y-top)/(WH-top)
edge=np.minimum(np.minimum(x,1-x)*ph,np.minimum(yy,np.maximum(0,1-yy)+.05)*(WH-top)); puff=.66+.42*(1-np.exp(-np.maximum(0,edge)/9)); K=np.where(P,puff*(1.10-.10*np.abs(x-.42)*2),K); base=np.where(P[...,None],base*hx('#fbf1ea')*1.12,base)
c=base*K[...,None]*(1+fib*1.9)[...,None]; c=c+np.exp(-np.abs(yy-1.0)/.16)[...,None]*np.where(P,1,0)[...,None]*hx('#54402e')*.13
im=Image.fromarray((np.clip(c,0,1)*255).astype('uint8')); big=np.zeros((WH,WW)); r=rs(77); pts=[]
while len(pts)<74:
    px,py=r.rand()*WW,WH*(.10+.52*r.rand()); k=1/max(.35,np.sin(np.pi*.5*min(1,(py/WH)/.66)))
    if all(np.hypot((px-a+WW/2)%WW-WW/2,(py-b)*1.1)>74 for a,b,_ in pts): pts.append((px,py,k))
c=np.asarray(im)/255.
for i,(px,py,k) in enumerate(pts):
    R=(4.4 if i<7 else 3.1 if i<26 else 2.1); amp=(.95 if i<7 else .78 if i<26 else .58); dx=(X-px+WW/2)%WW-WW/2; m=(np.abs(dx)<44*k)&(np.abs(Y-py)<44); dd=np.hypot(dx[m]/k,(Y-py)[m]); g=amp*(np.exp(-(dd/R)**2)+(.16 if i<26 else .06)*np.exp(-dd/(R*3.2))); col=hx('#fff1d2') if i%3 else hx('#e9ecf4'); c[m]=c[m]+(col-c[m])*np.clip(g,0,1)[:,None]
save('wall',c,88)
S=1024; r=rs(31); X,Y=np.meshgrid(np.arange(S)-S/2,np.arange(S)-S/2); R=np.hypot(X,Y)/(S/2); f=.045*nz(gaussian_filter(r.randn(S,S),.8))+.018*nz(gaussian_filter(r.randn(S,S),3))+.03*nz(gaussian_filter(r.randn(S,S),24)); c=ramp(R,[(0,'#3a3431'),(.55,'#322d2b'),(.82,'#282422'),(1,'#1d1a19')])
for rr,ww,k in [(.60,.0045,.30),(.618,.002,.22)]: c=mix(c,hx('#a98f63'),np.exp(-((R-rr)/ww)**2)*k)
c*=(1+f)[...,None]; save('carpet',c,88)
