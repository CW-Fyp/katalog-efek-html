import re
from playwright.sync_api import sync_playwright
import sys
names=sys.argv[1:] or ['penuh-kedai','penuh-restoran','penuh-klinik','penuh-akademi','penuh-hartanah']
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':1280,'height':800},service_workers='block')
    c.grant_permissions(['clipboard-read','clipboard-write'])
    for n in names:
        P=c.new_page();errs=[];P.on('pageerror',lambda e:errs.append(str(e)));P.on('dialog',lambda d:d.dismiss())
        P.add_init_script("window.print=()=>{};window.open=()=>null")
        P.goto(f'http://localhost:8770/katalog-efek-html/templates/{n}.html');P.wait_for_timeout(700)
        routes=['']+sorted(set(re.findall(r'href="#(/?[\w/-]+)"',P.content())))[:14]
        clicks=0
        for r in routes:
            P.evaluate(f"location.hash='{r}'");P.wait_for_timeout(250)
            for i in range(25):
                btns=P.query_selector_all('main button:visible, dialog[open] button:visible')
                if i>=len(btns):break
                try:
                    btns[i].click(timeout=800,no_wait_after=True);clicks+=1;P.wait_for_timeout(60)
                    P.keyboard.press('Escape')
                    if not P.url.split('/')[-1].startswith(n): P.goto(f'http://localhost:8770/katalog-efek-html/templates/{n}.html#{r}')
                except Exception: pass
        print(n,'clicks',clicks,'errs',errs[:3]);P.close()
    b.close()
