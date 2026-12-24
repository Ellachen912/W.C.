#!/usr/bin/env python3
"""動作自檢（量數字的部分）。合格線見 docs/動作自檢標準.md
用法：python3 std.py deer/5/xmas swing/4/none …      （動作/等級/節慶，看 city-v1.3/review-list.js）
three 放在 node_modules/three（npm i），或用 NM= 指定資料夾。要有 python 的 playwright。"""
import sys,os,json
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
H=os.path.dirname(os.path.abspath(__file__)); R=os.environ.get('R',H+'/../..'); NM=os.environ.get('NM',H+'/node_modules/three')
CT={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png'}
def route(r):
    u=urlparse(r.request.url); p=u.path
    f=NM+p.split('three@0.160.0',1)[1] if 'three@0.160.0/' in p else R+unquote(p) if u.hostname=='wc.test' else ''
    if not os.path.isfile(f): return r.fulfill(status=404,body='')
    r.fulfill(body=open(f,'rb').read(),content_type=CT.get(os.path.splitext(f)[1],'application/octet-stream'))
seg=lambda L:'、'.join(f'{a:.1f}～{b:.1f} 秒（{m:.2f}）' if m<5 else f'{a:.1f}～{b:.1f} 秒（{m:.0f} 度）' for a,b,m in L[:6])
def judge(d,err):
    """回傳 [(過不過, 項目, 說明)]；過不過：True 過、False 不過（一定要修）、None 要看（照片確認是故意的才算過）。
    數字是用家長驗收通過的 9 個動作校準的（12-24）；改合格線要重新跑那 9 個。"""
    o=[]; A=lambda ok,n,t='':o.append((ok,n,t)); W=(('m','市長'),('a','Avery')); E=d['sec']
    nm=lambda k:k.replace('m','市長',1) if k[0]=='m' else k.replace('a','Avery ',1)
    J=[(nm(k),a,b,m,'轉' in k) for k,v in d['jumps'].items() for a,b,m in v]
    say=lambda L:'；'.join(f"{n} {a:.1f} 秒（{m:.0f} 度）" if t else f"{n} {a:.1f} 秒（{m:.2f}）" for n,a,b,m,t in L[:6])
    A(not err and not d['nan'],'沒有程式錯誤',' '.join(err[:2])+d['nan'])
    x=[q for q in J if q[1]<E-.05 and (q[4] or q[3]>.075)]; A(not x,'做的時候沒有跳格（一格移動 .075、轉 18 度以內）',say(x))
    x=[q for q in J if q[1]>=E-.05 and (q[3]>30 if q[4] else q[3]>.075)]; y=[q for q in J if q[1]>=E-.05 and q not in x and q[4]]
    A(False if x else None if y else True,'做完接回走路是順的（一格轉 18 度以內，超過 30 度不過）',say(x or y))
    A(d['minHead'][0]>=.26,'兩人頭的距離 .26 以上',f"最近 {d['minHead'][0]}，在 {d['minHead'][1]} 秒")
    A(True if d['nearSec']<=8 else None,'頭貼近（.31 以內）加起來不超過 8 秒',f"{d['nearSec']} 秒")
    A(d['arm']<.02,'手的長度沒有變',f"差 {d['arm']}")
    r=[f'{w} '+seg([q for q in d[k]['roll'] if q[2]>25]) for k,w in W if any(q[2]>25 for q in d[k]['roll'])]; A(not r,'歪頭不超過 25 度','；'.join(r))
    def eye(key,n,ok=lambda q:False):
        t=[f'{w} '+seg([q for q in d[k][key] if not ok(q)]) for k,w in W if any(not ok(q) for q in d[k][key])]; A(None if t else True,n,'；'.join(t))
    eye('fast','走路每秒 .25 以內（跳上椅子、鞦韆擺動、開心跑可以）'); eye('down','低頭 25 度以內（鞠躬、撿東西可以）'); eye('downLong','沒有一直低頭（15 度以上連續 6 秒）')
    eye('roll','平常歪頭 14 度以內（大笑、超開心可以）',lambda q:q[2]>25); eye('hide','臉沒有背對主鏡頭 3 秒以上（面對東西做事可以）',lambda q:q[1]-q[0]<3)
    t=[f'{w} '+seg([q for q in d[k]['neck'] if q[2]>45]) for k,w in W if any(q[2]>45 for q in d[k]['neck'])]; A(None if t else True,'頭比身體多轉 45 度以內（超過 30 度身體就要跟著轉，必讀「六之一」）','；'.join(t))
    A(True if d['lookEach']>=40 else None,'雙人動作有看彼此（朝向對方的時間 40% 以上）',f"{d['lookEach']}%")
    t=[f"{w} {len(d[k]['turns'])} 次（{'、'.join(map(str,d[k]['turns']))} 秒）" for k,w in W]; A(True if max(len(d[k]['turns']) for k,_ in W)<=max(2,E/5.5) else None,'大轉身平均 5.5 秒以上才一次','；'.join(t))
    c=[f'{w} {a}→{b} 秒' for k,w in W for a,b in zip(d[k]['sym'],d[k]['sym'][1:]) if .05<b-a<1.3]; A(None if c else True,'同一人的符號沒有擠在一起（隔 1.3 秒以上）','、'.join(c[:6]))
    return o
def main():
    if not os.path.isfile(R+'/city-v1.3/review.html'): sys.exit('這個資料夾沒有 city-v1.3/review.html：請在 avery-blocks-1222（或從它開的分支）跑，或用 R= 指定那個資料夾')
    with sync_playwright() as p:
        kw=dict(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--no-sandbox','--ignore-gpu-blocklist'])
        if os.path.exists('/usr/bin/google-chrome'): kw['executable_path']='/usr/bin/google-chrome'
        b=p.chromium.launch(**kw); js=open(H+'/std.js',encoding='utf8').read(); bad=0; raw={}
        for a in sys.argv[1:]:
            g=b.new_page(viewport={'width':390,'height':700}); err=[]; g.on('pageerror',lambda e:err.append(str(e)[:200])); g.route('**/*',route); g.add_init_script('let q=7;Math.random=()=>(q=(q*16807)%2147483647)/2147483647;'+os.environ.get('PRE',''))
            try:
                g.goto('http://wc.test/city-v1.3/review.html#'+a); g.wait_for_function("window.__rv&&window.__rv.phase==='play'",timeout=100000,polling=500)
                g.set_default_timeout(200000); d=json.loads(g.evaluate('async s=>await (new (Object.getPrototypeOf(async function(){}).constructor)(s))()',js)); raw[a]=d
            except Exception as e: print(f'== {a}\n❌ 開不起來：{str(e)[:200]} {err[:1]}'); bad+=1; g.close(); continue
            J=judge(d,err); print(f"== {a}　{d['sec']} 秒　不過 {sum(x[0] is False for x in J)}　要看 {sum(x[0] is None for x in J)}")
            for ok,n,t in J:
                if ok is not True or os.environ.get('ALL'): print({True:'✅',False:'❌',None:'👀'}[ok],n,t)
            bad+=any(x[0] is False for x in J); g.close()
        if os.environ.get('RAW'): json.dump(raw,open(os.environ['RAW'],'w'),ensure_ascii=False)
        b.close(); sys.exit(1 if bad else 0)
if __name__=='__main__': main()
