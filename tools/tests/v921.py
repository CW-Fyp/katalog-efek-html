from playwright.sync_api import sync_playwright
T="sis-veterinar-haiwan dok-pdpa-terma biz-pindah-rumah biz-kereta-sewa komuniti-alumni biz-pelamin-dekor sis-undi-polling sis-kantin-preoder alat-dev-harian sis-armada-kenderaan sis-servis-baiki komuniti-persatuan dok-kontrak-freelance sis-dobi-tracker sis-projek-freelance alat-seo-preview shop-produk-digital alat-erd-builder alat-kalkulator-web sis-tempah-bilik ".split(); P="belajar-bayaran-my.html belajar-prestasi-cache.html belajar-upload-selamat.html belajar-ujian-uat.html pakej-industri.html belajar-erd.html belajar-php-laravel.html belajar-cron-backup.html belajar-auth-rbac.html alat-crud-php.html makmal-debug.html ".split()
B="http://localhost:8770/katalog-efek-html/"
bad=0
def chk(ctx,url,btn=True):
    global bad
    pg=ctx.new_page(); errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and '404' not in m.text else None)
    pg.goto(B+url,wait_until='load'); pg.wait_for_timeout(350)
    if btn:
        for b in pg.query_selector_all('button')[:45]:
            try: b.click(timeout=250,force=True)
            except Exception: pass
            pg.keyboard.press('Escape')
        pg.wait_for_timeout(200)
    ov=pg.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
    if errs or ov>2: bad+=1; print('BAD',url,ov,errs[:2])
    pg.close()
with sync_playwright() as p:
    br=p.chromium.launch()
    for vw in (1366,390):
        ctx=br.new_context(viewport={'width':vw,'height':820},service_workers='block',permissions=['clipboard-read','clipboard-write'])
        for n in T: chk(ctx,'templates/'+n+'.html')
        for u in P: chk(ctx,u)
        for u in ('templat.html','index.html','mula.html','belajar-struktur-projek.html'): chk(ctx,u,False)
        ctx.close(); print('vw',vw,'done')
    br.close()
print('BAD total',bad)
