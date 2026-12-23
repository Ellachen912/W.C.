"""換版本號：python3 tools/bump.py 新版號 [比較的基準，預設 origin/main]
和基準不同的 .js，以及所有直接、間接引用它們的檔案，?v= 全部換成同一個新版號；importmap 的左邊（鑰匙）不動、只換右邊。"""
import re,subprocess as sp,sys,os,posixpath as pp
ver=sys.argv[1]; base=sys.argv[2] if len(sys.argv)>2 else 'origin/main'; os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','city-v1.3'))
files=[f for f in sp.check_output(['git','-c','core.quotepath=off','ls-files','-c','-o','--exclude-standard','.'],text=True).split('\n') if f.endswith(('.js','.html')) and os.path.exists(f)]; files=sorted(set(files))
changed=set(f for f in sp.check_output(['git','-c','core.quotepath=off','diff','--name-only','--relative',base,'--','.'],text=True).split('\n') if f.endswith('.js'))|{f for f in files if f.endswith('.js') and sp.run(['git','cat-file','-e',f'{base}:city-v1.3/{f}'],capture_output=True).returncode}
txt={f:open(f,encoding='utf8').read() for f in files}
keys={}
for f in files:
    if f.endswith('.html'):
        for m in re.finditer(r'<script type="importmap">(.*?)</script>',txt[f],re.S):
            for k in re.finditer(r'"(\./[^"]+)"\s*:\s*"(\./[^"]+)"',m[1]): keys[k[1]]=k[2]
R=re.compile(r"""((?:from|import)\s*\(?\s*|src=)(['"])(\.\.?/[^'"?$]+\.js)(\?v=[\w.-]*)?\2""")
def tgt(f,p): return pp.normpath(pp.join(pp.dirname(f),p))
dep={}
for f in files:
    for m in R.finditer(txt[f]): dep.setdefault(tgt(f,m[3]),set()).add(f)
    for k in re.finditer(r'"(\./[^"]+)"\s*:\s*"\./([^"?]+)',txt[f]) if f.endswith('.html') else []: pass
S=set(changed); st=list(S)
while st:
    for g in dep.get(st.pop(),()):
        if g.endswith('.js') and g not in S: S.add(g); st.append(g)
n=0
for f in files:
    def g(m):
        t=tgt(f,m[3]); 
        if t not in S or './'+t+(m[4] or '') in keys: return m[0]
        return f"{m[1]}{m[2]}{m[3]}?v={ver}{m[2]}"
    s=R.sub(g,txt[f])
    if f.endswith('.html'): s=re.sub(r'("\./[^"]+"\s*:\s*"\./)([^"?]+\.js)(\?v=[^"]*)?"',lambda m:f'{m[1]}{m[2]}?v={ver}"' if m[2] in S else m[0],s)
    if s!=txt[f]: open(f,'w',encoding='utf8').write(s); n+=1
print(len(S),'個模組換成',ver,'；改了',n,'個檔案')
