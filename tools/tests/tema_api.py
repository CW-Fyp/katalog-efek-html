"""Tema (cerah/gelap), interaktif halaman dalaman, halaman 8 Peraturan API dan snippet PHP dalam Katalog."""
import json, re, sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/'; bad = []; n = 0
def ok(c, m):
    global n; n += 1
    if not c: bad.append(m)
with sync_playwright() as p:
    b = p.chromium.launch()
    def buka(f, w=1280, h=900, **k):
        c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block', permissions=['clipboard-read', 'clipboard-write'], **k); P = c.new_page()
        P.on('pageerror', lambda e: ok('serviceWorker' in str(e), f'{f} EXC {e}')); P.goto(B + f); P.wait_for_timeout(700); return P
    G = "document.documentElement.classList.contains('gelap')"; LA = "getComputedStyle(document.body).backgroundColor"
    # tema: ikut peranti, butang menukar, kekal ke halaman lain, teks bertukar bersama latar
    P = buka('kamus.html', color_scheme='dark'); ok(P.evaluate(G), 'ikut peranti gelap'); g = P.evaluate(LA); P.click('.temabtn'); ok(not P.evaluate(G) and P.evaluate(LA) != g, 'tukar cerah')
    P.goto(B + 'index.html'); P.wait_for_timeout(400); ok(not P.evaluate(G), 'kekal cerah'); P.click('.temabtn'); ok(P.evaluate(G) and P.locator('.temabtn').get_attribute('aria-pressed') == 'true', 'utama gelap'); P.context.close()
    P = buka('kamus.html'); ok(not P.evaluate(G), 'lalai cerah')
    # pilih rawak + Teka
    P.click('.alat button >> nth=0'); ok(P.locator('.terpilih').count() == 1, 'pilih rawak'); P.click('.alat button >> nth=1'); k = P.locator('.tk-i:visible').first
    vis = lambda: k.evaluate("e=>getComputedStyle(e.children[1]).visibility"); ok(vis() == 'hidden', 'teka sorok'); k.click(); ok(vis() == 'visible', 'teka buka'); P.context.close()
    # jejak bacaan kekal
    P = buka('belajar-js.html'); P.click('.faham >> nth=0'); ok(P.locator('.jejak .sudah').count() == 1, 'jejak'); P.reload(); P.wait_for_timeout(700); ok(P.locator('.jejak .sudah').count() == 1, 'jejak kekal'); P.click('.faham >> nth=0'); ok(P.locator('.jejak .sudah').count() == 0, 'jejak batal'); P.context.close()
    P = buka('efek.html'); P.locator('.bsr').first.click(); ok(P.locator('.fx.besar').count() == 1 and P.locator('.fx.besar .demo').bounding_box()['height'] > 300, 'besarkan efek'); P.context.close()
    # 8 peraturan API
    JK = {1: [('buat', '201'), ('baca', '200'), ('ubah', '200'), ('padam', '204'), ('baca', '404')], 2: [('tiada', '201'), ('tiada', '201'), ('ada', '201'), ('ada', '200')], 3: [('offset', '200'), ('cursor', '200')], 4: [('saiz=10', '200')], 5: [('/carts/123/items/321', '200'), ('/carts/123/items/400', '404'), ('/users/7/carts/123/items/321/warna/2', '404')], 6: [('1', '200'), ('8', '429')], 7: [('v1', '200'), ('v2', '200'), ('x', '200')], 8: [('http', '403'), ('tiada', '401'), ('saya', '200'), ('orang', '403')]}
    for w in (1280, 390, 320):
        P = buka('belajar-api-baik.html', w, reduced_motion='reduce'); ok(P.evaluate("document.documentElement.scrollWidth") <= w, f'api limpah {w}')
        P.click('#ak-0 .ak-h'); P.wait_for_timeout(700); ok('Itulah API' in P.inner_text('#ak-0 .ak-n'), 'kartun')
        for i, L in JK.items():
            for v, st in L:
                e = P.locator(f'#ak-{i}'); r = e.locator(f'input[name=ak{i}][value="{v}"]')
                if not r.is_checked(): r.evaluate("e=>e.click()")
                e.locator('.ak-h').click(); P.wait_for_function(f"!document.querySelector('#ak-{i} .ak-h').disabled"); ok(e.locator('.ak-st').inner_text() == st, f'demo {i} {v}: {e.locator(".ak-st").inner_text()} bukan {st}')
                if (i, v, st) == (2, 'tiada', '201'): duit = e.locator('.ak-j').inner_text()
            if i == 2: ok(duit == 'RM50.00' and P.inner_text('#ak-2 .ak-j') == 'RM25.00', f'kesan sekali {duit}')
        # offset mengulang barang, cursor tidak
        for v, u in (('offset', 1), ('cursor', 0)):
            e = P.locator('#ak-3'); e.locator('input[value=cursor]' if v == 'offset' else 'input[value=offset]').evaluate("e=>e.click()"); e.locator(f'input[value={v}]').evaluate("e=>e.click()"); D = []
            for z in range(2):
                e.locator('.ak-h').click(); P.wait_for_function("!document.querySelector('#ak-3 .ak-h').disabled"); D.append(json.loads(e.locator('.ak-r').inner_text())['data'])
                if not z: e.locator('.ak-x').click()
            ok(bool(set(D[0]) & set(D[1])) == bool(u), f'pagination {v} {D}')
        P.locator('.php >> nth=2').evaluate('d=>d.open=true'); P.locator('.php >> nth=2').locator('.copy').first.click(); P.wait_for_timeout(200); t = P.evaluate('navigator.clipboard.readText()'); ok(t.startswith('<?php') and 'Idempotency' in t and 'Salin' not in t, 'salin PHP')
        ok(P.locator('.qzb').count() == 6 and P.locator('details.php pre').count() == 17, 'kuiz & kod'); P.context.close()
    P = buka('belajar-api-baik.html'); P.click('#ak-1 .ak-h'); P.wait_for_timeout(300); ok(P.locator('#ak-1 .ak-s').is_visible() and 'POST /produk' in P.inner_text('#ak-1 .ak-q'), 'status < 400 ms'); P.context.close()
    # Katalog
    P = buka('komponen-salin.html?k=api'); K = P.locator('.kcard'); ok(K.count() == 8 and P.locator('.kcard iframe').count() == 0, f'8 snippet {K.count()}'); ok(K.nth(7).locator('header a').get_attribute('href') == 'belajar-api-baik.html#s-8', 'pautan balik')
    K.nth(1).locator('.kcp').click(); P.wait_for_timeout(200); ok(P.evaluate('navigator.clipboard.readText()').startswith('<?php'), 'salin katalog'); K.nth(1).locator('[data-t=o]').click(); ok('201' in K.nth(1).locator('code').inner_text(), 'tab hasil'); P.click('[data-c=semua]'); ok(K.count() == 73, f'semua {K.count()}'); P.context.close()
print(f' GAGAL {bad}' if bad else f'Tema, interaktif & 8 API: {n} semakan OK'); sys.exit(bool(bad))
