import re
from playwright.sync_api import sync_playwright
import sys
names=sys.argv[1:] or ['penuh-kedai','penuh-restoran','penuh-klinik','penuh-akademi','penuh-hartanah']
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (1366,390):
        c=b.new_context(viewport={'width':w,'height':800},service_workers='block')
        for n in names:
            P=c.new_page();errs=[]
            P.on('pageerror',lambda e:errs.append(str(e)));P.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
            P.goto(f'http://localhost:8770/katalog-efek-html/templates/{n}.html');P.wait_for_timeout(900)
            routes=sorted(set(re.findall(r'href="#(/?[\w/-]+)"',P.content())))[:40]
            bad=[]
            for r in routes:
                P.evaluate(f"location.hash='{r}'");P.wait_for_timeout(250)
                ov=P.evaluate("document.documentElement.scrollWidth>innerWidth+2")
                txt=len(P.inner_text('body'))
                if ov or txt<200: bad.append((r,'ov' if ov else 'empty'))
            print(w,n,'routes',len(routes),'bad',bad[:6],'errs',errs[:3])
            if w==1366: P.screenshot(path=f'/tmp/shots/{n}.png')
            P.close()
        c.close()
    b.close()
