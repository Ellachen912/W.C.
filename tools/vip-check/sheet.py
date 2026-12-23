import cv2,glob,numpy as np,sys,os
o=os.environ.get('OUT','/tmp/v'); f=[]
for x in sorted(glob.glob(o+'/s_*.jpg')+glob.glob(o+'/s_*.png')):
    i=cv2.imread(x); h,w=i.shape[:2]
    if x.endswith('.png'): s=min(h,w); i=i[(h-s)//2:(h-s)//2+s,(w-s)//2:(w-s)//2+s]; h=w=s
    i=cv2.resize(i,(400,int(h*400/w))); cv2.putText(i,os.path.basename(x)[2:-4],(6,24),0,.7,(0,0,255),2); f.append(i)
while len(f)%5: f.append(np.zeros_like(f[0]))
cv2.imwrite(o+'/sheet.jpg',np.vstack([np.hstack(f[i:i+5]) for i in range(0,len(f),5)])); print(o+'/sheet.jpg')
