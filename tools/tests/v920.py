import sys,glob,os
from playwright.sync_api import sync_playwright
NEW="sis-lms-kursus sis-rekod-pesakit sis-sewa-hartanah sis-acara-tiket dok-api-docs biz-linkbio biz-katering shop-farmasi port-fyp-showcase util-status-changelog util-borang-wizard konten-pusat-bantuan".split()
B="http://localhost:8770/katalog-efek-html/"
bad=0
with sync_playwright() as p:
    br=p.chromium.launch()
    for vw,vh in ((1366,800),(390,844)):
        ctx=br.new_context(viewport={'width':vw,'height':vh},service_workers='block')
        for n in NEW:
            pg=ctx.new_page(); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
            pg.goto(B+f'templates/{n}.html',wait_until='load'); pg.wait_for_timeout(300)
            ov=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
            # click every button once (skip anchors) to catch JS errors
            for b in pg.query_selector_all('button')[:40]:
                try: b.click(timeout=300,force=True)
                except Exception: pass
                pg.keyboard.press('Escape')
            pg.wait_for_timeout(200)
            if errs or ov>2: bad+=1
            print(vw,n,'overflow',ov,'errs',errs[:2])
            pg.close()
        # belajar pages + templat + index
        for u in ('belajar-struktur-projek.html','belajar-php-sistem.html','templat.html','index.html','mula.html'):
            pg=ctx.new_page(); errs=[]
            pg.on('pageerror',lambda e:errs.append(str(e)))
            pg.goto(B+u,wait_until='load'); pg.wait_for_timeout(500)
            ov=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
            extra=''
            if u=='templat.html': extra=pg.evaluate("document.querySelectorAll('.tp').length")
            print(vw,u,'overflow',ov,'errs',errs[:2],extra)
            if errs or ov>2: bad+=1
            pg.close()
        ctx.close()
    br.close()
print('BAD',bad)
