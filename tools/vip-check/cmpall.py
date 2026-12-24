#!/usr/bin/env python3
"""新舊底模比對：OLD=舊版資料夾/ python3 cmpall.py 動作/等級/節慶 …（不寫就跑 review-list.js 全部，每個動作一個等級）
只印新的才有、或變嚴重的問題。手的位置用身體座標比（單位：人自己的比例，身高約 1）。"""
import subprocess as sp,sys,json,os,re
from concurrent.futures import ThreadPoolExecutor
T=os.path.dirname(os.path.abspath(__file__)); OLD=os.environ['OLD']; NEWR=T+'/../../'; OUT=os.environ.get('OUT','/tmp/cmp'); os.makedirs(OUT,exist_ok=True)
SH={'old':{'m':.138,'a':.118},'new':{'m':.113,'a':.106}}; HY={'m':.482,'a':.485}; U={'m':.115,'a':.112}
def acts():
    s=open(NEWR+'city-v1.3/review-list.js',encoding='utf8').read(); o=[]
    for m in re.finditer(r"\{k:'(\w+)'.*?lv:\[([\d,]+)\].*?fest:\['(\w+)'",s): o.append(f"{m[1]}/{m[2].split(',')[-1]}/{m[3]}")
    return o
def joints(a,R,pre):
    n=f"{OUT}/{a.replace('/','_')}_{'old' if R==OLD else 'new'}.json"
    if os.path.exists(n): return json.load(open(n))
    t=sp.run(['node','c90.mjs',*a.split('/'),T+'/joints.js'],cwd=T,env={**os.environ,'R':R,'PRE':pre},capture_output=True,text=True).stdout; i=t.find('JSON{')
    if i<0: return {'err':t[-300:]}
    d=json.loads(t[i+4:].splitlines()[0]); json.dump(d,open(n,'w')); return d
def std(a,R):
    n=f"{OUT}/{a.replace('/','_')}_{'old' if R==OLD else 'new'}.txt"
    if not os.path.exists(n): open(n,'w').write(sp.run(['python3','std.py',a],cwd=T,env={**os.environ,'R':R},capture_output=True,text=True).stdout)
    return open(n).read()
def runs(L,gap=.35):
    o=[]
    for t,v in L:
        if o and t-o[-1][1]<=gap: o[-1][1]=t; o[-1][2]=max(o[-1][2],v)
        else: o.append([t,t,v])
    return [x for x in o]
def scan(d,k,ver):
    """每 .1 秒：手肘比手高（手在胸口以上）、手肘或手在身體裡面"""
    r={'手肘比手高':[],'手肘在身體裡':[],'手在身體裡':[]}
    for x in d[k]:
        for j,q in enumerate(x['arm']):
            she,out,fz,el,nz,ny,nx,wx,wy,wz=q
            import math
            S=SH[ver][k]; ex=S+U[k]*math.sin(math.radians(out)); ey=HY[k]-U[k]*math.cos(math.radians(she)); ez=U[k]*math.sin(math.radians(fz)); px,py=S+wx,HY[k]+wy; h='左右'[j]
            if el>8 and py>.42 and ey>py+.012: r['手肘比手高'].append((x['t'],round(ey-py,3)))
            w=.105 if k=='m' else .10
            if ver=='new': w*=1-(.18 if k=='m' else .10)*.8
            if el>8 and .33<ey<.47 and ex<w-.02 and abs(ez)<.05: r['手肘在身體裡'].append((x['t'],round(w-ex,3)))
            if .30<py<.46 and px<w-.01 and abs(wz)<.055: r['手在身體裡'].append((x['t'],round(w-px,3)))
    return r
def one(a):
    o=[]; J={v:joints(a,R,'globalThis.__noShare=1;') for v,R in (('old',OLD),('new',NEWR))}
    for v in J:
        if 'err' in J[v]: return a,[f'{v} 跑不起來：'+J[v]['err'].replace('\n',' ')[:200]]
    for k,w in (('m','市長'),('a','Avery')):
        N,O=J['new'][k],J['old'][k]
        if not N: continue
        if abs(len(N)-len(O))>12: o.append(f'{w} 長度不同 {len(O)/10}→{len(N)/10} 秒')
        L=[[],[]]
        for x,y in zip(O,N):
            for j in (0,1):
                p,q=x['arm'][j],y['arm'][j]
                if p[3]<8 or q[3]<8: continue
                P=[SH['old'][k]+p[7],p[8],p[9]]; Q=[SH['new'][k]+q[7],q[8],q[9]]; e=sum((s-t)**2 for s,t in zip(P,Q))**.5
                if e>.03: L[j].append((y['t'],round(e,3)))
        for j in (0,1):
            r=[z for z in runs(L[j]) if z[1]-z[0]>=.3]
            if r: o.append(f"{w} {'左右'[j]}手位置變了 "+'、'.join(f'{s:.1f}～{e:.1f}（{v}）' for s,e,v in r[:7]))
        A,B=scan(J['old'],k,'old'),scan(J['new'],k,'new')
        for n in B:
            old={t for t,_ in A[n]}; r=[z for z in runs(B[n]) if z[1]-z[0]>=.1]
            if r: o.append(f'{w} {n} '+'、'.join(f'{s:.1f}～{e:.1f}（{v}{"，舊的也有" if any(s-.2<=t<=e+.2 for t in old) else ""}）' for s,e,v in r[:7]))
    s0,s1=std(a,OLD),std(a,NEWR); was={l[2:14] for l in s0.splitlines()[1:]}
    for l in s1.splitlines()[1:]:
        if l[0]=='❌': o.append(l+('（舊的也有）' if '❌'+l[1:12] in s0 else ''))
        elif l[0]=='👀' and ('45 度' in l or l[2:14] not in was): o.append(l)
    if not s1.strip(): o.append('std 沒有結果')
    return a,o
if __name__=='__main__':
    L=sys.argv[1:] or acts()
    with ThreadPoolExecutor(2) as ex:
        for a,o in ex.map(one,L): print('==',a,'沒問題' if not o else ''); [print('  ',x[:330]) for x in o]; sys.stdout.flush()
