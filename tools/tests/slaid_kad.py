# slaid-kad-buka: maju/undur (clicker), hujung, ubah + gambar sendiri, simpanan, fail HTML mandiri, nota, PDF, XSS. 1366 & 390.
import os, re, sys, tempfile
from playwright.sync_api import sync_playwright
U = 'http://localhost:8770/katalog-efek-html/templates/slaid-kad-buka.html'; bad = []
def ok(c, m):
    if not c: bad.append(m)
X = '<img src=x onerror=window.__x=1>'; T = tempfile.mkdtemp()
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        c = b.new_context(viewport={'width': w, 'height': 800}, service_workers='block', accept_downloads=True); P = c.new_page(); E = []
        for q in [P]: q.on('pageerror', lambda e: E.append(str(e)[:120])); q.on('console', lambda m: E.append(m.text[:120]) if m.type == 'error' and 'ERR_' not in m.text and '404' not in m.text else None)
        P.goto(U); P.wait_for_timeout(1200); no = lambda: P.inner_text('#no'); H = lambda: P.inner_text('#isi h1')
        tunggu = lambda: P.wait_for_timeout(1000)
        P.keyboard.press('ArrowLeft'); ok(no() == '1', 'undur di awal'); P.keyboard.press('PageDown'); tunggu(); ok(no() == '2' and 'Perhentian' in H() and P.locator('.buka').count() == 0, 'maju'); ok(P.evaluate("document.querySelector('.bg img').src===document.querySelector('[data-s=\"1\"] img').src"), 'latar salah')
        P.keyboard.press('ArrowLeft'); tunggu(); ok(no() == '1' and 'Kinabalu' in H(), 'undur')
        for _ in range(4): P.keyboard.press('ArrowRight')
        tunggu(); ok(no() == '5' and P.locator('.buka').count() == 0, 'tekan laju ' + no()); P.keyboard.press('6'); tunggu(); P.keyboard.press(' '); P.wait_for_timeout(120); ok(no() == '6' and 'terakhir' in P.inner_text('#toast'), 'hujung'); P.locator('.kd[data-s="0"]').click(); tunggu(); ok(no() == '1', 'klik kad')
        P.keyboard.press('b'); ok(P.is_visible('.hitam'), 'gelap'); P.keyboard.press('ArrowRight'); tunggu(); ok(not P.is_visible('.hitam') and no() == '2', 'terang semula'); P.keyboard.press('1'); tunggu()
        P.keyboard.press('e'); P.fill('[name=t]', X); P.fill('[name=n]', 'nota rahsia'); P.fill('[name=b]', 'Klik'); P.fill('[name=u]', 'javascript:alert(1)')
        P.set_input_files('#gf', 'templates/thumbs/dash-ruai.jpg'); P.wait_for_timeout(700); ok(P.input_value('[name=t]') == X, 'gambar memadam teks'); P.click('#fb .u'); ok('<img' in H() and P.locator('#isi a').count() == 0, 'teks / pautan javascript'); ok(P.get_attribute('.bg img', 'src').startswith('data:image/jpeg'), 'gambar sendiri')
        P.reload(); P.wait_for_timeout(1000); ok('<img' in H(), 'simpanan'); P.keyboard.press('e'); P.click('[data-a=tambah]'); P.fill('[name=t]', 'Baharu'); P.click('#fb .u'); ok(P.locator('.kd').count() == 7 and H() == 'Baharu', 'tambah'); P.keyboard.press('e'); P.click('[data-a=kiri]'); ok('slaid 1' in P.inner_text('#dt'), 'susun')
        with P.expect_download() as d: P.click('[data-a=fail]')
        f = f'{T}/{w}.html'; d.value.save_as(f); P.click('[data-a=padam]'); P.click('#fb .u'); ok(P.locator('.kd').count() == 6, 'padam')
        with c.expect_page() as pg: P.click('[data-a=nota]')
        nt = pg.value; P.wait_for_timeout(700); ok('nota rahsia' in nt.inner_text('body'), 'nota'); nt.click('#m'); P.wait_for_timeout(900); ok(no() == '2' and 'Slaid 2' in nt.inner_text('body') and re.search(r'00:0[0-9]', nt.inner_text('#j')), 'nota maju'); nt.close()
        ok(P.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0, f'{w} limpahan'); ok(P.evaluate('window.__x') is None, 'XSS')
        if w == 1366:
            P.pdf(path=f'{T}/a.pdf', prefer_css_page_size=True, print_background=True); n = len(re.findall(rb'/Type\s*/Page\b', open(f'{T}/a.pdf', 'rb').read())); ok(n == 6, f'PDF {n} halaman')
        c2 = b.new_context(viewport={'width': w, 'height': 800}, offline=True); Q = c2.new_page(); Q.on('pageerror', lambda e: E.append('fail ' + str(e)[:120])); Q.goto('file://' + f); Q.wait_for_timeout(1000); ok(Q.locator('.kd').count() == 7 and Q.inner_text('#isi h1') == 'Baharu', 'fail mandiri'); Q.keyboard.press('ArrowRight'); Q.wait_for_timeout(1000); ok('<img' in Q.inner_text('#isi h1') and Q.get_attribute('.bg img', 'src').startswith('data:'), 'fail mandiri maju'); ok('TPL-INFO' not in open(f).read(), 'blok info ikut dimuat turun')
        ok(not E, f'{w} {E[:3]}'); c.close(); c2.close()
    b.close()
print(' GAGAL ' + str(bad) if bad else 'slaid kad OK'); sys.exit(bool(bad))
