import sys
from playwright.sync_api import sync_playwright
pages=sys.argv[1:] or ['belajar-php-sistem','belajar-regex','kamus','latihan']
with sync_playwright() as p:
    b=p.chromium.launch()
    for w in (1366,390):
        c=b.new_context(viewport={'width':w,'height':800},service_workers='block')
        c.add_init_script("localStorage.setItem('lang','en')")
        for pg in pages:
            P=c.new_page();errs=[]
            P.on('pageerror',lambda e:errs.append(str(e)))
            P.goto(f'http://localhost:8770/katalog-efek-html/{pg}.html');P.wait_for_timeout(700)
            ov=P.evaluate("document.documentElement.scrollWidth>innerWidth+2")
            print(w,pg,'overflow' if ov else 'ok',errs[:2])
            if w==1366: P.screenshot(path=f'/tmp/shots/en-{pg}.png')
            P.close()
    b.close()
