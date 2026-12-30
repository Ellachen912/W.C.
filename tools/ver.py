"""換版本號（只動 importmap）：python3 tools/ver.py 新版號
和 origin/main 不同的 .js，所有引用它的寫法都在 index.html 的 importmap 指到同一個新版號，不會載入兩份。"""
import re,subprocess as sp,sys,os,posixpath as pp,json
ver=sys.argv[1];os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','city-v1.3'))
g=lambda *a:sp.check_output(['git','-c','core.quotepath=off',*a],text=True).split('\n')
skip={'review-app.js','review.js','review-list.js','vip-act-test.js'}
files=[f for f in set(g('ls-files','-c','-o','--exclude-standard','.')) if f.endswith('.js') and os.path.exists(f)]
new=set(g('ls-files','-o','--exclude-standard','.'))
ch=({f for f in g('diff','--name-only','--relative','origin/main','--','.') if f.endswith('.js')}|{f for f in new if f.endswith('.js')})-skip
html=open('index.html',encoding='utf8').read()
m=re.search(r'<script type="importmap">\s*(\{.*?\})\s*</script>',html,re.S)
pairs=re.findall(r'"([^"]+)"\s*:\s*"([^"]+)"',m[1]); mp={k:v for k,v in pairs if k!='imports'}
R=re.compile(r"""(?:from|import)\s*\(?\s*(['"])(\.\.?/[^'"?$]+\.js)(\?v=[\w.-]*)?\1""")
spec=set()
for f,t in [(f,open(f,encoding='utf8').read()) for f in files if f!='review-app.js']+[('index.html',html)]:
    for x in R.finditer(t): spec.add((pp.normpath(pp.join(pp.dirname(f),x[2])),x[3] or ''))
V=open('visit.js',encoding='utf8').read();assert "?'eat1230':" in V
for t in ['hotpot','boba','burger','breakfast']: spec.add((f'visits/{t}.js','?v=eat1230'))
n=0
for f,q in sorted(spec):
    if f in ch: mp[f'./{f}{q}']=f'./{f}?v={ver}';n+=1
for k,v in list(mp.items()):
    f=v[2:].split('?')[0]
    if f in ch: mp[k]=f'./{f}?v={ver}'
html=html[:m.start(1)]+json.dumps({'imports':mp},ensure_ascii=False,indent=2)+html[m.end(1):]
open('index.html','w',encoding='utf8').write(html);print(len(ch),'個模組',n,'種寫法 →',ver,sorted(ch))
