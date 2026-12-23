# 10 tip UX (tip-ux.html), entri Katalog (efek.html), tips.html, menu baharu dan 8 gaya penomboran.
import html, os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); B = 'http://localhost:8770/katalog-efek-html/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
rd = lambda f: open(os.path.join(R, f), encoding='utf8').read()
IDS = ['pulse', 'expand', 'crossfade', 'band', 'mask', 'stage', 'freq', 'fitts', 'hick', 'doherty']
with sync_playwright() as p:
    b = p.chromium.launch()
    def buka(u, w, **k):
        c = b.new_context(viewport={'width': w, 'height': 844}, service_workers='block', **k); c.grant_permissions(['clipboard-read', 'clipboard-write']); P = c.new_page(); P.e = []
        P.on('pageerror', lambda e: 'serviceWorker' in str(e) or P.e.append(str(e))); P.on('console', lambda m: P.e.append(m.text) if m.type == 'error' and 'serviceWorker' not in m.text else None)
        P.goto(B + u); P.wait_for_timeout(500); P.w = w; P.u = u; return P
    def tamat(P):
        ok(P.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{P.u} {P.w} limpahan'); ok(not P.e, f'{P.u} {P.w} {P.e[:2]}'); P.context.close()
    for w in (1366, 390, 320):
        P = buka('tip-ux.html', w); ok(P.locator('.tux-p').count() == 20, 'bukan 10 pasang demo')
        J = P.evaluate; T = lambda i: P.locator(f'#tip-{IDS.index(i) + 1}')
        ya = T('pulse').bounding_box; kiri = T('pulse').locator('.tux-p').nth(0).bounding_box(); kanan = T('pulse').locator('.tux-p').nth(1).bounding_box()
        ok((abs(kiri['y'] - kanan['y']) < 2) == (w > 640), f'{w} susunan sebelum/selepas')
        for i in IDS: T(i).locator('.tux-c button').first.click()
        P.wait_for_timeout(4200)
        ok(T('pulse').locator('.tx-b.ok').count() == 2, 'pulse'); ok(T('expand').locator('.tx-k.buka').count() == 2, 'expand'); ok(T('crossfade').locator('.tx-i.ok').count() == 2, 'crossfade'); ok(T('mask').locator('.tx-m.ok').count() == 2, 'mask')
        ok(T('stage').locator('.baru .pilih').count() == 1 and T('stage').locator('.lama .pilih').count() == 0, 'stage'); ok(T('freq').locator('li', has_text='kedai').count() == 2, 'freq'); ok(T('hick').locator('.tx-h .ok').count() == 2, 'hick')
        s = [float(x.split()[1]) for x in T('fitts').locator('.tx-f p').all_inner_texts()]; ok(s[0] > s[1], f'fitts {s}')
        m = [int(x.split()[0]) for x in T('doherty').locator('.tx-w p').all_inner_texts()]; ok(1390 <= m[0] < 1800 and m[1] < 400, f'doherty {m}')
        y = [J(f"document.querySelectorAll('#tip-4 .tx-l')[{n}].firstChild.style.transform") for n in (0, 1)]; ok(y[0] == y[1], f'rubber tidak kembali {y}')
        # papan kekunci
        l = T('band').locator('.baru .tx-l'); l.focus(); P.keyboard.press('ArrowUp'); P.wait_for_timeout(500); ok(J("document.querySelectorAll('#tip-4 .tx-l')[1].firstChild.style.transform") != y[1], 'rubber papan kekunci')
        T('hick').locator('[data-lagi]').click(); ok(T('hick').locator('.baru .tx-h button').count() == 8, 'hick Lagi')
        T('pulse').locator('.tux-c button').nth(1).click(); P.wait_for_timeout(100); ok(T('pulse').locator('.tx-b.ok').count() == 0, 'ulang tidak set semula'); P.wait_for_timeout(600); ok(T('pulse').locator('.tx-b.ok').count() == 2, 'ulang tidak main')
        ok(J("[...document.querySelectorAll('.tux-c button')].every(b=>b.offsetHeight>=44)"), 'butang < 44px')
        ok(J("[...document.querySelectorAll('.tux-d')].every(d=>[...d.querySelectorAll('button')].every(b=>{const r=b.getBoundingClientRect(),q=d.getBoundingClientRect();return b.closest('.tx-l')||r.bottom<=q.bottom+1&&r.right<=q.right+1}))"), f'{w} butang terpotong')
        for q in P.locator('.qzb').all(): q.locator('.o').first.click()
        ok(P.locator('.qzb[data-a]').count() == 5, 'kuiz'); tamat(P)
    P = buka('tip-ux.html', 390, reduced_motion='reduce'); P.locator('#tip-1 .tux-c button').first.click(); P.wait_for_timeout(60)
    ok(P.evaluate("getComputedStyle(document.querySelector('#tip-1 .baru .tx-b')).animationName") == 'none', 'reduced-motion'); tamat(P)
    # Katalog: pautan dua hala, salin, dan setiap kod benar-benar berjalan
    s = rd('efek.html'); t = rd('tip-ux.html')
    for n, i in enumerate(IDS): ok(f'id="e-{i}"' in s and f'tip-ux.html#tip-{n + 1}"' in s and f'efek.html#e-{i}"' in t, 'pautan ' + i)
    kod = {i: html.unescape(re.search(rf'id="e-{i}".*?<pre class="code">(.*?)</pre>', s, re.S)[1]) for i in IDS}
    P = buka('efek.html', 390); ok(P.locator('#ux .fx').count() == 4 and P.locator('.cat .cat').count() == 0, 'kategori Prinsip UX'); ok(P.locator('.catcard').count() == 21, '21 kategori')
    P.locator('#e-hick summary').click(); P.locator('#e-hick .copy').click(); P.wait_for_timeout(200); ok(P.evaluate('navigator.clipboard.readText()').strip() == kod['hick'].strip(), 'salin kod')
    P.locator('#e-expand').scroll_into_view_if_needed(); P.locator('#e-expand .tx-k').click(); P.wait_for_timeout(500); ok(P.locator('#e-expand .tux-p').bounding_box()['width'] > 200, 'demo mengecil'); tamat(P)
    UJI = {'pulse': ".simpan|.simpan.ok", 'expand': ".kad|.kad.buka", 'crossfade': ".ikon|.ikon.ok", 'stage': ".pentas button|[aria-pressed=true]", 'hick': "summary|details[open]"}
    for i, k in kod.items():
        P = b.new_page(); e = []; P.on('pageerror', lambda x: e.append(str(x))); P.set_content('<!DOCTYPE html><meta charset="utf-8">' + k)
        if i in UJI: a, z = UJI[i].split('|'); P.locator(a).first.click(position={'x': 90, 'y': 110} if i == 'expand' else None); ok(P.locator(z).count() == 1, 'kod ' + i)
        if i == 'freq': P.fill('#cari', 'ka'); ok(P.locator('#hasil li').count() == 1, 'kod freq')
        if i == 'doherty': P.click('#hantar'); ok('Dihantar' in P.inner_text('#hantar'), 'kod doherty'); P.wait_for_timeout(1600); ok(P.inner_text('#status_') == 'Disimpan', 'kod doherty siap')
        if i == 'band': P.focus('.senarai'); P.keyboard.press('ArrowDown'); ok('-60' in P.evaluate("document.querySelector('.senarai ol').style.transform"), 'kod band')
        P.wait_for_timeout(100); ok(not e, f'kod {i}: {e[:1]}'); P.close()
    # Semua tip
    for w in (1366, 390):
        P = buka('tips.html', w); n = P.locator('.tp-k').count(); ok(n >= 70, 'tip kurang'); ok(P.inner_text('#tp-n') == f'{n} tip', 'kiraan')
        P.fill('#tp-q', 'butang'); v = P.locator('.tp-k:visible').count(); ok(0 < v < n, 'carian tip'); P.fill('#tp-q', 'zzzz'); ok(P.is_visible('#tp-0'), 'mesej kosong'); P.fill('#tp-q', '')
        P.click('.tp-c [data-k=borang]'); ok(P.locator('.tp-g:visible').count() == 1, 'topik'); tamat(P)
    # Menu: tiada halaman hilang, tiada yang berulang (kecuali tip-ux), carian, papan kekunci
    P = buka('index.html', 1366); h = P.eval_on_selector_all('.sitenav .dl a', 'a=>a.map(x=>x.getAttribute("href"))')
    ada = {x.split('?')[0] for x in h}; fail = {f for f in os.listdir(R) if f.endswith('.html')} - {'404.html', 'index.html', 'mula.html'}; ok(not fail - ada, f'tiada dalam menu {fail - ada}')
    ok([x for x in set(h) if h.count(x) > 1] == ['tip-ux.html'], 'pautan berulang'); ok(P.locator('.sitenav .mn > *').first.inner_text() == 'Mula', 'Mula bukan paling awal')
    P.click('.tdd button.top:has-text("Belajar")'); ok(P.locator('.tdd.open .dg:visible').count() == 1, 'satu kumpulan sahaja'); P.click('.tdd.open .dk:has-text("ralat")'); ok(P.is_visible('.tdd.open a[href="kamus-ralat.html"]'), 'tukar kumpulan')
    P.fill('.tdd.open .dd-q', 'react'); ok(P.locator('.tdd.open a.mi:visible').count() >= 1, 'carian menu'); P.fill('.tdd.open .dd-q', 'zzzz'); ok(P.is_visible('.tdd.open .dd-0'), 'menu kosong'); P.keyboard.press('Escape'); ok(P.locator('.tdd.open').count() == 0, 'Esc'); tamat(P)
    for w in (390, 320):
        P = buka('index.html', w); P.click('#mnu')
        for m in ('Belajar', 'Katalog', 'Tips'):
            P.click(f'.bnav [data-t={m}]'); P.wait_for_timeout(400); ok(P.locator('.bsheet .bs-d').count() >= 1, 'helaian ' + m)
            if m == 'Belajar':
                ok(P.locator('.bs-d[open]').count() == 0, 'semua kumpulan patut tertutup'); P.click('.bs-d summary >> nth=0'); P.click('.bs-d summary >> nth=1'); P.wait_for_timeout(100); ok(P.locator('.bs-d[open]').count() == 1, 'satu kumpulan terbuka')
                P.fill('.bs-q', 'sql'); P.wait_for_timeout(100); ok(P.is_visible('.bsheet a[href="fungsi-sql.html"]') and P.is_visible('.bsheet a[href="belajar-sql.html"]'), 'carian helaian'); P.fill('.bs-q', '')
            P.click('.bs-x'); P.wait_for_timeout(350)
        ok(P.evaluate("[...document.querySelectorAll('.bnav .bi')].every(b=>b.offsetWidth>=44&&b.offsetHeight>=44&&b.scrollWidth<=b.offsetWidth+1)"), f'{w} bar bawah sempit'); tamat(P)
    # 8 gaya penomboran
    P = buka('komponen-salin.html', 1366); K = P.evaluate("KOMP.items.filter(i=>i.k==='halaman').map(i=>[i.n,'<!DOCTYPE html><style>'+KOMP.base+i.c+'</style>'+i.h+'<script>'+i.j+'<\\/script>'])"); ok(len(K) == 8, '8 penomboran'); tamat(P)
    for w in (320, 700):
        for n, d in K:
            P = b.new_page(viewport={'width': w, 'height': 120}); e = []; P.on('pageerror', lambda x: e.append(str(x))); P.set_content(d); nx, pv = P.locator('button').last, P.locator('button').first
            a = P.inner_html('.pg') + str(P.get_attribute('.pg', 'style')); nx.click(); ok(P.inner_html('.pg') + str(P.get_attribute('.pg', 'style')) != a, n + ' tidak bergerak')
            for _ in range(25):
                if P.locator('button').last.is_disabled(): break
                P.locator('button').last.click()
            ok(P.locator('button').last.is_disabled() and not P.locator('button').first.is_disabled(), n + ' hujung')
            ok(P.evaluate('document.documentElement.scrollWidth<=innerWidth'), f'{n} {w} limpahan'); ok(not e, f'{n} {e[:1]}'); P.close()
    b.close()
print('GAGAL ' + str(bad) if bad else 'tip UX, tips, menu & penomboran OK'); sys.exit(bool(bad))
