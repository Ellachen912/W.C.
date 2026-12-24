"""動作速度整理：python3 speed.py 資料夾   （speed.js 量的 *.txt）
手：每一次「伸手、放手」（從動到停）算平均速度（自己的身高單位／秒）；也算兩人都幾乎不動的時間。"""
import sys,glob,json,os
import numpy as np
def load(f):
    for l in open(f,encoding='utf8',errors='ignore'):
        if l.startswith('SPD'):
            d=json.loads(l[3:]); return {k:np.array(d[k],float) for k in 'ma'} if d['m'] else None
def smooth(x,n=3):
    k=np.ones(n)/n; return np.apply_along_axis(lambda c:np.convolve(np.pad(c,n//2,'edge'),k,'valid'),0,x)
def yawrate(a): return np.abs(np.diff(np.unwrap(a)))*30*57.3
def moves(v,p,lo=.10,mind=.10):
    """速度超過 lo 的連續區段 → (開始秒, 秒數, 直線距離, 平均速度)"""
    out=[]; on=v>lo; i=0
    while i<len(on):
        if on[i]:
            j=i
            while j<len(on) and on[j]: j+=1
            path=v[i:j].sum()/30
            if path>mind: out.append((i/30,(j-i)/30,path,path/((j-i)/30)))
            i=j
        else: i+=1
    return out
def one(f):
    D=load(f)
    if D is None: return None
    R={'n':os.path.basename(f)[:-4]}; act=[]
    for k in 'ma':
        a=smooth(D[k]); H=[np.linalg.norm(np.diff(a[:,c:c+3],axis=0),axis=1)*30 for c in (0,3)]
        hv=np.maximum(*H); hd=np.degrees(np.arccos(np.clip((a[1:,6:9]*a[:-1,6:9]).sum(1)/np.linalg.norm(a[1:,6:9],axis=1)/np.linalg.norm(a[:-1,6:9],axis=1),-1,1)))*30
        by=yawrate(a[:,9]); root=np.linalg.norm(np.diff(a[:,[10,12]],axis=0),axis=1)*30; leg=np.abs(np.diff(a[:,13:15],axis=0)).max(1)*30*57.3; up=np.abs(np.diff(a[:,11]))*30
        M=[m for h,c in zip(H,(0,3)) for m in moves(h,a[:,c:c+3])]
        act.append((hv>.05)|(hd>8)|(by>8)|(root>.03)|(leg>12)|(up>.04))
        R[k]=dict(moves=M,hand=hv,head=hd,root=root,sec=len(hv)/30,mv=(hv>.05).mean())
    still=~(act[0]|act[1]); R['still']=[(i/30,j/30) for i,j in seg(still) if j-i>=45]; R['stillm']=[(i/30,j/30) for i,j in seg(~act[0]) if j-i>=90]; R['stilla']=[(i/30,j/30) for i,j in seg(~act[1]) if j-i>=90]
    return R
def seg(b):
    i=0
    while i<len(b):
        if b[i]:
            j=i
            while j<len(b) and b[j]: j+=1
            yield i,j; i=j
        else: i+=1
if __name__=='__main__':
    print('動作                 秒  | 市長手速 中位(慢10%) 次 最長 | Avery 手速 中位(慢10%) 次 最長 | 走路 最快m/a | 兩人都停')
    for f in sorted(glob.glob(sys.argv[1]+'/*.txt')):
        r=one(f)
        if not r: print(os.path.basename(f),'沒有資料'); continue
        s=f"{r['n']:20}{r['m']['sec']:5.1f} |"
        for k in 'ma':
            v=[m[3] for m in r[k]['moves']]; s+=(f" {np.median(v):.2f} ({np.percentile(v,10):.2f}) {len(v):3d} {max(m[1] for m in r[k]['moves']):4.1f}s |" if v else ' -- |')
        s+=f" {np.percentile(r['m']['root'],99):.2f}/{np.percentile(r['a']['root'],99):.2f} | "+' '.join(f'{a:.1f}-{b:.1f}' for a,b in r['still'])
        print(s)
