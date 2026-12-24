import sys,glob,cv2,numpy as np
out,n,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]); f=sorted(sum([glob.glob(a) for a in sys.argv[4:]],[])); I=[cv2.imread(x) for x in f]; I=[cv2.resize(i,(w,int(i.shape[0]*w/i.shape[1])),interpolation=cv2.INTER_AREA) for i in I]; h=max(i.shape[0] for i in I)
I=[cv2.copyMakeBorder(i,0,h-i.shape[0],0,4,cv2.BORDER_CONSTANT) for i in I]
while len(I)%n: I.append(np.zeros_like(I[0]))
cv2.imwrite(out,np.vstack([np.hstack(I[k:k+n]) for k in range(0,len(I),n)]))
