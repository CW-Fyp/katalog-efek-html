# skrin-memuat.html + 10 fail: setiap skrin sampai ke keadaan siap, tiada ralat/limpahan, permainan bertindak balas.
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
IDS = {'rangka': 'Aina', 'cincin': 'Laporan anda siap', 'air': 'Jom mula', 'titik': 'Roti Pagi', 'gumpal': 'Gambar anda siap', 'permainan': 'Buka sekarang', 'roket': 'Lepas landas', 'teks': 'KEMBALI, AINA.', 'orbit': 'selaras', 'tirai': 'RM 4,210'}
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        ctx = b.new_context(viewport={'width': w, 'height': 800}, service_workers='block'); ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
        P = ctx.new_page(); errs = []; P.on('pageerror', lambda e: errs.append(str(e))); P.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None); J = P.evaluate
        for i, t in IDS.items():
            P.goto(B + f'skrin-memuat/{i}.html'); ok(t not in P.inner_text('body') or i == 'tirai', f'{i} siap terlalu awal')
            if i == 'permainan':
                P.keyboard.press('Space'); P.wait_for_timeout(150); ok('translate(44px, 0px)' not in J("document.getElementById('kucing').style.transform"), f'{w} lompat')
            try: P.wait_for_selector('html[data-siap]', timeout=25000, state='attached')
            except Exception: bad.append(f'{w} {i} tidak siap')
            P.wait_for_timeout(1300); ok(t in P.inner_text('body'), f'{w} {i} teks siap')
            ok(J('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{w} {i} limpahan')
            if i == 'tirai': ok(J("[...document.querySelectorAll('.tirai')].every(t=>t.getBoundingClientRect().bottom<=0)"), 'tirai tertutup')
            if i == 'permainan': P.click('#buka'); ok('dibuka' in P.inner_text('body'), 'butang buka')
        P.goto(B + 'skrin-memuat.html'); ok(P.locator('#sm-l button').count() == 10, '10 pilihan')
        P.click('#sm-l button:nth-child(6)'); ok('permainan' in P.get_attribute('#sm-f', 'src') and P.inner_text('#sm-n') == 'Permainan kecil', 'pilih')
        P.click('#sm-s'); ok('roket' in P.get_attribute('#sm-f', 'src'), 'seterusnya'); P.click('#sm-c'); P.wait_for_timeout(400); ok('Pelancaran roket' in J('navigator.clipboard.readText()'), 'salin')
        ok(J('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{w} limpahan halaman'); ok(not errs, f'{w} {errs[:3]}'); ctx.close()
    b.close()
print('GAGAL ' + str(bad) if bad else 'skrin memuat OK'); sys.exit(bool(bad))
