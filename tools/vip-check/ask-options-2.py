import json,math
q=json.load(open('q.json')); O,Y='#ec8233','#fbd64f'
def poly(cx,cy,r,a0,a1,wf,tail,n=60):
    P=[]
    for k in range(n+1):
        a=math.radians(a0+(a1-a0)*k/n); P.append((cx+r*math.cos(a),cy+r*math.sin(a)))
    (x0,y0)=P[-1]; (x1,y1),(x2,y2)=tail
    for k in range(1,n+1):
        t=k/n; P.append(((1-t)**2*x0+2*t*(1-t)*x1+t*t*x2,(1-t)**2*y0+2*t*(1-t)*y1+t*t*y2))
    L=[];R=[]
    for i,(x,y) in enumerate(P):
        a=P[max(0,i-1)];b=P[min(len(P)-1,i+1)];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy) or 1;w=wf(i/(len(P)-1))/2
        L.append((x-dy/l*w,y+dx/l*w));R.append((x+dy/l*w,y-dx/l*w))
    return 'M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y in L+R[::-1])+'Z'
def dot(x,y,r): return f'M{x-r} {y} a{r} {r} 0 1 0 {2*r} 0 a{r} {r} 0 1 0 {-2*r} 0Z'
sq=lambda x,y,s: f'M{x-s} {y-s} L{x+s} {y-s} L{x+s*.8} {y+s} L{x-s*.8} {y+s}Z'
def lerp(*k):
    def f(t):
        for (a,v),(b,w) in zip(k,k[1:]):
            if t<=b: u=(t-a)/(b-a); u=u*u*(3-2*u); return v+(w-v)*u
        return k[-1][1]
    return f
S=[
 ('上粗下細','和驚嘆號同一個畫法：上面寬、往下收窄，尾端切平',poly(0,-42,44,188,395,lerp((0,34),(.35,46),(.6,42),(1,23)),((7.5,24),(3,42)))+dot(0,80,17)),
 ('一樣粗','粗細從頭到尾一樣，轉彎乾淨，頭尾都切平',poly(0,-44,42,180,390,lerp((0,33),(1,33)),((10,22),(5,44)))+dot(0,80,19)),
 ('斜切','開頭斜斜切一刀，比較有精神',q['grandstander']),
 ('方點','字形最挺，下面的點是方的',q['lilita-one']),
 ('高瘦','比較瘦長，像驚嘆號一樣直直站著',poly(0,-56,33,185,392,lerp((0,29),(.35,36),(1,21)),((3,2),(0,40)))+dot(0,80,16)),
 ('折角','轉彎的地方是尖角，最俐落',f'M-52 -88 L22 -98 L56 -62 L50 -26 L16 4 L13 42 L-13 42 L-16 -10 L16 -34 L20 -56 L8 -64 L-46 -52Z'+sq(0,80,17)),
 ('彎刀','兩頭尖、中間粗，像一筆畫下去',poly(2,-42,46,196,398,lerp((0,8),(.38,46),(.68,36),(1,15)),((6,16),(1,46)))+dot(0,80,16)),
 ('短鉤長尾','上面的彎小小的，下面直直一根',poly(0,-62,30,180,390,lerp((0,31),(1,31)),((3,-15),(1,42)))+dot(0,80,18)),
 ('大彎','彎很大、尾巴很短，遠遠看最清楚',poly(-4,-34,54,190,400,lerp((0,32),(.4,40),(1,26)),((8,28),(4,46)))+dot(2,86,17)),
 ('直角尾','彎完直接轉直角往下，乾乾淨淨','M-60 -46 C-60 -84 -34 -102 0 -102 C36 -102 60 -80 60 -48 C60 -20 42 -4 17 2 L17 42 L-17 42 L-17 -26 L-2 -26 C14 -26 25 -34 25 -48 C25 -61 15 -69 0 -69 C-16 -69 -25 -60 -26 -46Z'+dot(0,80,19)),
 ('方方的','整個字是圓角方形，像積木','M-60 -108 L56 -108 L56 -6 L17 -6 L17 42 L-17 42 L-17 -36 L22 -36 L22 -76 L-26 -76 L-26 -62 L-60 -62Z'+sq(0,80,18)),
 ('卡通體','左右寬度有變化，活潑一點但邊很清楚',q['bubblegum-sans'])]
def mark(p,t,w=20): return f'<g transform="{t}" stroke-linejoin="round" fill-rule="nonzero"><path d="{p}" fill="{O}" stroke="{O}" stroke-width="{w}"/><path d="{p}" fill="{Y}" stroke="{Y}" stroke-width="3"/></g>'
pair=lambda p: mark(p,'translate(-34 14) rotate(-10)')+mark(p,'translate(76 -34) rotate(16) scale(.60)',22)
EX='M-24 -84 L24 -84 L12 34 L-12 34Z'+dot(0,80,18)
head='<ellipse cx="0" cy="0" rx="62" ry="56" fill="#e9b98f"/><path d="M-62 -4 C-66 -84 66 -84 62 -4 C42 -36 -42 -36 -62 -4Z" fill="#4a3024"/><circle cx="-20" cy="4" r="6" fill="#51352b"/><circle cx="24" cy="4" r="6" fill="#51352b"/><ellipse cx="3" cy="26" rx="6" ry="7" fill="#a5523f"/>'
card=''.join(f'''<section class="c"><h2><b>{i}</b>{n}</h2><div class="p"><svg viewBox="-150 -140 300 280" role="img" aria-label="{n}">{pair(p)}</svg><svg class="s" viewBox="-110 -170 220 250" role="img" aria-label="放在頭上的樣子"><g transform="translate(0 10) rotate(-6)">{head}</g><g transform="translate(34 -98) scale(.50)">{pair(p)}</g></svg></div><p>{d}</p></section>''' for i,(n,d,p) in enumerate(S,1))
css=open('/home/claude/ellachen912/w.c._/city-v1.3/ask-options.html').read().split('<style>')[1].split('</style>')[0]
open('/home/claude/ellachen912/w.c._/city-v1.3/ask-options-2.html','w').write(f'''<!DOCTYPE html><html lang="zh-Hant"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>問號 一大一小</title><style>{css}.ref{{width:170px;margin:0 0 18px}}</style></head><body><main><h1>「咦？」一大一小，線條俐落版（十二個）</h1><p>顏色、外框都和驚嘆號同一組。下面這個是現在的驚嘆號，拿來比較。</p><svg class="ref" viewBox="-150 -140 300 280" role="img" aria-label="現在的驚嘆號">{mark(EX,'translate(-34 10) rotate(-10)')}{mark(EX,'translate(70 -20) rotate(16) scale(.7)')}</svg><div class="g">{card}</div></main></body></html>''')
