import json,random
q=json.load(open('q.json')); random.seed(4)
def g(p,layers,t=''): return f'<g transform="{t}">'+''.join(f'<path d="{p}" fill="{c}" stroke="{c}" stroke-width="{w}" stroke-linejoin="round" stroke-linecap="round"/>' for w,c in layers)
C='#fff8e8'
def v1():
    p=q['cherry-bomb-one']; return f'<defs><clipPath id="ID1"><path d="{p}"/></clipPath></defs>'+g(p,[(34,C),(16,'#c9705f'),(0,'#f0a08c')],'rotate(8)')+'<g clip-path="url(#ID1)"><path d="M-70 60 Q10 120 80 -20 L90 120 L-70 120Z" fill="#e48e7b"/></g><path d="M-44 -58 Q-34 -84 -8 -88" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none" opacity=".85"/><circle cx="-16" cy="62" r="6" fill="#fff" opacity=".85"/></g>'
def v2():
    p=q['chewy']; h=''.join(f'<path d="M{x+random.uniform(-3,3):.0f} -115 Q{x+10} {random.uniform(-20,20):.0f} {x+26+random.uniform(-4,4):.0f} 115" stroke="{c}" stroke-width="6" fill="none" stroke-linecap="round"/>' for x,c in zip(range(-95,75,9),['#d8503f','#ee7a62']*20))
    w=''.join(f'<path d="{d}" stroke="#fff4e6" stroke-width="{k}" fill="none" stroke-linecap="round"/>' for d,k in [('M-46 -62 Q-34 -84 -14 -90',6),('M44 -60 Q50 -40 34 -20',7),('M-6 6 L-4 40',5),('M-10 82 L2 76',5)])
    return f'<defs><clipPath id="ID2"><path d="{p}"/></clipPath></defs>'+g(p,[(32,C),(9,'#d24a3a'),(3,'#e4614d')],'rotate(6)')+f'<g clip-path="url(#ID2)">{h}{w}</g></g>'
def v3():
    p=q['grandstander']; return g(p,[(40,'#00000014')],'translate(5 9) rotate(7)')+'</g>'+g(p,[(40,'#ffffff'),(0,'#5f9ea0')],'rotate(7)')+'<path d="M-24 -76 Q0 -92 30 -84" stroke="#a9d0cf" stroke-width="8" stroke-linecap="round" fill="none"/></g>'
def v4():
    b='M0 -104 C74 -104 112 -64 112 -12 C112 40 74 72 18 76 C6 96 -14 110 -38 114 C-28 100 -26 88 -28 74 C-82 66 -112 34 -112 -12 C-112 -64 -74 -104 0 -104Z'
    return f'<path d="{b}" fill="#fff" stroke="#8a6a52" stroke-width="9" stroke-linejoin="round"/>'+g(q['cherry-bomb-one'],[(0,'#e9964f')],'translate(0 -14) rotate(7) scale(.62)')+'</g>'
def v5():
    p=q['dynapuff']; L=[(30,'#e2853a'),(6,'#fbd769')]; return g(p,L,'translate(-28 12) rotate(-9) scale(.86)')+'</g>'+g(p,L,'translate(74 -30) rotate(17) scale(.52)')+'</g>'
def v6():
    p=q['itim']; m=''.join(f'<path d="{d}" stroke="#5a4236" stroke-width="9" stroke-linecap="round" fill="none"/>' for d in ['M-88 -58 L-108 -72','M-94 -18 L-118 -18','M84 -78 L102 -94','M92 -40 L116 -46'])
    return g(p,[(26,C),(8,'#5a4236')],'rotate(9)')+'</g>'+m
V=[('圓胖泡泡糖','胖胖圓圓，淡珊瑚色，有亮面，像軟糖',v1),('手畫蠟筆','和剛剛的愛心同一種畫法，紅橘色蠟筆',v2),('白邊貼紙','粗白邊、湖水綠，乾淨、平的，像貼紙',v3),('對話泡泡','白色泡泡裡一個橘色問號，像心裡在想「咦？」',v4),('一大一小','兩個歪歪的問號，和驚嘆號同一組黃橘色',v5),('手寫小問號','深咖啡色細線，旁邊幾條小短線，像漫畫',v6)]
def head(ink): return '<ellipse cx="0" cy="0" rx="62" ry="56" fill="#e9b98f"/><path d="M-62 -4 C-66 -84 66 -84 62 -4 C42 -36 -42 -36 -62 -4Z" fill="#4a3024"/><circle cx="-20" cy="4" r="6" fill="#51352b"/><circle cx="24" cy="4" r="6" fill="#51352b"/><ellipse cx="3" cy="26" rx="6" ry="7" fill="#a5523f"/>'
card=''
for i,(n,d,f) in enumerate(V,1):
    a=f().replace('ID',f'a{i}x'); b=f().replace('ID',f'b{i}x')
    card+=f'''<section class="c"><h2><b>{i}</b>{n}</h2><div class="p"><svg viewBox="-150 -140 300 280" role="img" aria-label="{n}">{a}</svg><svg class="s" viewBox="-110 -170 220 250" role="img" aria-label="放在頭上的樣子"><g transform="translate(0 10) rotate(-6)">{head(0)}</g><g transform="translate({30 if i not in(4,) else 34} -100) scale(.50)">{b}</g></svg></div><p>{d}</p></section>'''
html=f'''<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>問號 六個版本</title><style>
body{{margin:0;background:#f6f1e6;color:#33443c;font-family:"PingFang TC","Noto Sans TC",sans-serif}}main{{max-width:900px;margin:0 auto;padding:22px 16px 50px}}h1{{font-size:26px;margin:0 0 6px}}main>p{{margin:0 0 18px;color:#6d7a70}}
.g{{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}}.c{{background:#fffdf7;border:1px solid #e4dcc8;border-radius:18px;padding:14px}}h2{{font-size:19px;margin:0 0 10px;display:flex;align-items:center;gap:10px}}h2 b{{background:#3f6b57;color:#fff;width:34px;height:34px;border-radius:50%;display:grid;place-items:center}}
.p{{display:grid;grid-template-columns:1.25fr 1fr;gap:8px}}svg{{width:100%;height:auto;display:block;background:#cfe6ef;border-radius:12px}}svg.s{{background:#d3dfae;height:100%}}.c p{{margin:10px 2px 0;font-size:15px;color:#5e6b62}}</style></head><body><main><h1>「咦？」六個版本</h1><p>左邊是放大的樣子，右邊是放在頭上的大小。出現的方式不變，一樣是忽然蹦出來。</p><div class="g">{card}</div></main></body></html>'''
open('/home/claude/ellachen912/w.c._/city-v1.3/ask-options.html','w').write(html)
