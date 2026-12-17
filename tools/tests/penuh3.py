# Ujian generik 20 laman penuh kit: setiap laluan nav, borang alat (nilai lalai), admin semua tab, tiada ralat JS / limpahan.
import sys, json
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/templates/penuh-'
NAMA = sys.argv[1:] or []
bad = []
def run(n):
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        for w, h in ((1366, 800), (390, 844)):
            P = b.new_context(viewport={'width': w, 'height': h}, service_workers='block').new_page()
            P.on('pageerror', lambda e: errs.append(str(e))); P.on('dialog', lambda d: d.accept())
            P.goto(B + n + '.html'); P.wait_for_timeout(400)
            navs = P.eval_on_selector_all('nav.m a', 'a=>a.map(x=>x.getAttribute("href"))')
            arg=set()
            for hr in navs:
                if hr == '#/akaun': continue
                P.evaluate(f"location.hash='{hr[1:]}'"); P.wait_for_timeout(350)
                arg.update(x for x in P.eval_on_selector_all('#app a[href^="#/"]','a=>a.map(x=>x.getAttribute("href"))') if x.count('/')>=3)
                ov = P.evaluate('document.documentElement.scrollWidth-innerWidth')
                if ov > 1: bad.append((n, w, hr, 'limpahan', ov))
                for f in P.query_selector_all('#app form[data-sub]'):
                    try:
                        f.evaluate('x=>x.requestSubmit()'); P.wait_for_timeout(250)
                    except Exception as e: errs.append('submit '+str(e)[:80])
                if P.query_selector('#out') and not P.inner_text('#out').strip() and P.query_selector('#app form[data-sub]'):
                    bad.append((n, w, hr, 'keluaran kosong'))
            # laluan beraguman (cth #/belajar/r0): dilawat sekali, mesti ada kandungan, tiada limpahan
            for hr in sorted(arg - set(navs))[:12]:
                P.evaluate(f"location.hash='{hr[1:]}'"); P.wait_for_timeout(350)
                tx = P.inner_text('#app').strip()
                if len(tx) < 20 or 'tidak dijumpai' in tx.lower(): bad.append((n, w, hr, 'kosong/tidak dijumpai'))
                if P.evaluate('document.documentElement.scrollWidth-innerWidth') > 1: bad.append((n, w, hr, 'limpahan'))
            if w == 1366:
                P.evaluate("location.hash='#/akaun'"); P.wait_for_timeout(300)
                P.fill('[name=email]', 'admin@contoh.my'); P.fill('[name=pass]', 'admin123'); P.click('form[data-sub=login] button'); P.wait_for_timeout(400)
                P.evaluate("location.hash='#/admin'"); P.wait_for_timeout(400)
                tabs = P.eval_on_selector_all('.tabs a', 'a=>a.map(x=>x.getAttribute("href"))')
                for t in tabs:
                    P.evaluate(f"location.hash='{t[1:]}'"); P.wait_for_timeout(300)
                if len(tabs) < 2: bad.append((n, 'tab admin kurang', len(tabs)))
                n0 = P.evaluate('document.querySelectorAll("tbody tr").length')
                ab = P.query_selector('[data-act=add]')
                if ab:
                    ab.click(); P.wait_for_timeout(300)
                    for e in P.query_selector_all('dialog [name]'):
                        t = e.get_attribute('type') or e.evaluate('x=>x.tagName.toLowerCase()')
                        if t == 'select': e.select_option(index=0)
                        elif t == 'number': e.fill('3')
                        elif t == 'date': e.fill('2027-01-05')
                        elif t == 'email': e.fill('a@b.my')
                        else: e.fill('Ujian rekod')
                    P.click('dialog button[type=submit], dialog .btn:not(.o)'); P.wait_for_timeout(400)
                    n1 = P.evaluate('document.querySelectorAll("tbody tr").length')
                    if n1 != n0 + 1: bad.append((n, 'tambah rekod', n0, n1))
            P.context.close()
        b.close()
    for e in errs:
        bad.append((n, 'ralat', e[:140]))
for n in NAMA: run(n)
print('bad', bad if bad else '[]')
print('OK' if not bad else 'GAGAL')
