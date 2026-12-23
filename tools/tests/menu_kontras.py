# Kontras teks menu: setiap kumpulan dropdown (desktop) dan laci (telefon), cerah + gelap, setiap halaman.
# Pernah berlaku: item halaman semasa jadi hijau gelap atas hijau gelap.
import glob,sys,json
from multiprocessing import Pool
Q="""()=>{const P=c=>{const m=c.match(/[\\d.]+/g)||[0,0,0,0];return m.length<4?[...m.map(Number),1]:m.map(Number)};
const L=c=>{const f=v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(c[0])+.7152*f(c[1])+.0722*f(c[2])};
const O=[];document.querySelectorAll('.sitenav,.bnav,.dd,.drop,.bsheet,.bs,header').forEach(R=>R.querySelectorAll('*').forEach(e=>{if(!e.checkVisibility({opacityProperty:true,visibilityProperty:true}))return;if(![...e.childNodes].some(x=>x.nodeType==3&&/[A-Za-z]{2}/.test(x.nodeValue)))return;
let b=null,p=e;while(p){const s=getComputedStyle(p);if(s.backgroundImage!='none'){b='img';break}const c=P(s.backgroundColor);if(c[3]>.9){b=c;break}p=p.parentElement}if(b=='img'||!b)return;
const f=P(getComputedStyle(e).color);const a=L(f),d=L(b),k=(Math.max(a,d)+.05)/(Math.min(a,d)+.05);if(k<4.5)O.push((e.closest('a,button,summary')||e).className+'|'+e.textContent.trim().slice(0,28)+'|'+k.toFixed(2)+'|'+(e.closest('[aria-current]')?'semasa':''))}));return [...new Set(O)]}"""
def g(a):
    from playwright.sync_api import sync_playwright
    L,O=a,[]
    with sync_playwright() as p:
        b=p.chromium.launch()
        for n in L:
            for w in (1280,390):
              for t in ('cerah','gelap'):
                c=b.new_context(viewport={'width':w,'height':850},service_workers='block',reduced_motion='reduce');c.add_init_script(f"localStorage.setItem('tema','{t}')")
                c.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url else r.abort());P=c.new_page()
                P.goto(f'http://localhost:8770/katalog-efek-html/{n}',wait_until='domcontentloaded');P.wait_for_timeout(300);P.add_style_tag(content='*{transition:none!important}')
                R=set();buka=0
                P.evaluate("document.querySelector('.utama')&&document.documentElement.classList.add('menu-on')")
                for s in P.query_selector_all('.sitenav .tdd>.top' if w>900 else '.bnav .bi[data-t]'):
                    if w<900 and s.get_attribute('data-t') not in ('Belajar','Katalog','Tips'): continue
                    if not s.is_visible(): continue
                    penuh=n in ('index.html','templat.html','alat-crud-php.html','belajar.html')
                    if not penuh and not s.evaluate("e=>!!e.closest('.on')"): continue   # menu sama di semua halaman; yang lain cukup menu halaman itu sendiri
                    s.click(timeout=2000);P.wait_for_timeout(60);R|=set(P.evaluate(Q));buka+=1
                    if penuh:
                     for q in P.query_selector_all('.tdd.open .dk,.bsheet.open .bs-d:not([open]) summary'):
                         if q.is_visible(): q.click(timeout=1500);R|=set(P.evaluate(Q))
                    for q in P.query_selector_all('.mi[aria-current]'):
                        if q.is_visible(): q.hover(timeout=1500);R|=set(P.evaluate(Q))
                    if w>900: P.keyboard.press('Escape')
                    else: P.evaluate("document.querySelector('.bs-x').click()")
                if n in ('index.html','templat.html') and not buka: R.add('tiada menu dibuka')
                c.close()
                if R: O.append((n,w,t,sorted(R)))
    return O
if __name__=='__main__':
    N=sys.argv[1:] or [f for f in sorted(glob.glob('*.html')) if 'js/site.js' in open(f).read()]
    with Pool(2) as q:
        A=sorted(sum(q.map(g,[N[i::8] for i in range(8)]),[]))
    for x in A: print(*x)
    print(len(N),'halaman');print('BAD',len(A))
