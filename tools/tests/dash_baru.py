# dash-ruai & dash-lengkung: setiap paparan, tambah/ubah/padam, peraturan, simpanan, XSS, 1366 & 390.
import sys, datetime
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/templates/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
X = '<img src=x onerror=window.__x=1>'; H = datetime.date.today().isoformat()
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        ctx = b.new_context(viewport={'width': w, 'height': 850}, service_workers='block', accept_downloads=True); P = ctx.new_page(); errs = []
        P.on('pageerror', lambda e: errs.append(str(e))); P.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        J = P.evaluate; T = lambda: P.inner_text('#main')
        def pergi(n, h): P.goto('about:blank'); P.goto(B + n + '.html#' + h); P.wait_for_timeout(200); ok(J('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{w} {n} {h} limpahan')
        def isi(**k):
            for a, v in k.items():
                e = P.locator(f'#dlg [name={a}]'); e.select_option(v) if e.evaluate('e=>e.tagName') == 'SELECT' else e.fill(v)
        def simpan(): J("document.querySelector('#dlg form').noValidate=true"); P.click('#dlg .b.u'); P.wait_for_timeout(80)
        ralat = lambda: P.inner_text('#dlg .ralat'); tutup = lambda: P.click('#dlg [data-tutup]')
        # RUAI
        n = 'dash-ruai'
        for h in ('projek', 'projek/1', 'projek/999', 'mesej', 'mesej/22', 'invois', 'tetapan'): pergi(n, h); ok(len(T()) > 20, f'{n} {h} kosong')
        pergi(n, 'projek'); P.click('#main .kepala .b.u'); simpan(); ok('diperlukan' in ralat(), 'projek tanpa nama'); isi(n='Aplikasi Gim'); simpan(); ok('sudah digunakan' in ralat(), 'nama projek pendua'); isi(n=X, akhir='2020-01-01'); simpan(); ok('berlalu' in ralat(), 'tarikh lampau')
        isi(akhir=(datetime.date.today() + datetime.timedelta(9)).isoformat()); simpan(); ok('<img' in T(), 'projek baharu'); P.fill('[data-f^=tg] input', 'Satu'); P.keyboard.press('Enter'); P.fill('[data-f^=tg] input', 'Dua'); P.keyboard.press('Enter'); P.check('[data-tg$=":0"]'); ok('50%' in T(), 'kemajuan projek'); P.reload(); ok('50%' in T(), 'projek tidak disimpan')
        pergi(n, 'projek'); P.click('#main .kal .ini'); P.click('#main [data-a=temu]'); isi(n='Uji', t=H, j='11:00'); simpan(); ok('Sudah ada' in ralat(), 'temu janji bertindih'); isi(j='12:15'); simpan(); ok('12:15' in T(), 'temu janji')
        pergi(n, 'mesej/22'); P.fill('[data-f^=bual] input', X); P.keyboard.press('Enter'); ok('<img' in P.inner_text('#sembang li:last-child'), 'mesej')
        pergi(n, 'invois'); P.click('[data-a=inv]'); isi(r='0'); simpan(); ok('lebih daripada 0' in ralat(), 'invois 0'); isi(r='99.5'); simpan(); ok('INV-004' in T() and 'RM 4,399.50' in T(), 'invois: ' + T()[:120]); P.locator('[data-a^=bayar]').first.click(); ok('RM 3,299.50' in T(), 'bayar')
        with P.expect_download() as d: P.click('[data-a=csvinv]')
        ok('INV-004' in open(d.value.path(), encoding='utf-8-sig').read(), 'csv invois')
        # LENGKUNG
        n = 'dash-lengkung'
        for h in ('utama', 'analitik', 'notis', 'kalendar', 'nota'): pergi(n, h); ok(len(T()) > 20, f'{n} {h} kosong')
        pergi(n, 'utama'); P.click('.atas [data-a=tugas]'); isi(n=X, p='150'); simpan(); ok('0 hingga 100' in ralat(), 'kemajuan 150'); isi(p='50'); simpan(); ok('<img' in T(), 'tugasan'); P.reload(); ok('<img' in T(), 'tugasan tidak disimpan')
        P.click('.cepat[data-a=acara]'); isi(n='Uji', t=H, j='10:15'); simpan(); ok('Bertindih dengan "Mesyuarat pasukan"' in ralat(), 'acara bertindih'); isi(j='10:30'); simpan(); ok('10:30 – 11:30' in T(), 'acara bersebelahan patut dibenarkan')
        a = int(P.locator('#nav .bil').inner_text()); pergi(n, 'notis'); P.click('[data-a=bacasemua]'); ok(a > 0 and P.locator('#nav .bil').count() == 0, 'baca semua')
        pergi(n, 'analitik'); s = T(); pergi(n, 'utama'); P.locator('#main [data-s]:not(:checked)').first.click(); pergi(n, 'analitik'); ok(T() != s, 'analitik tidak ikut data')
        pergi(n, 'nota'); P.click('.kepala [data-a=nota]'); isi(n='Nota uji', i='isi khas'); simpan(); P.fill('#cari', 'khas'); P.wait_for_timeout(80); ok('Nota uji' in T(), 'carian'); pergi(n, 'nota'); P.locator('.nt button', has_text='Nota uji').click(); P.click('[data-buang]'); ok('Nota uji' not in T(), 'padam nota')
        P.click('#tema'); P.reload(); ok(J('document.documentElement.dataset.tema') == 'gelap', 'tema')
        ok(J('window.__x') is None, 'XSS'); ok(not errs, f'{w} {errs[:3]}'); ctx.close()
    b.close()
print('GAGAL ' + str(bad) if bad else 'dash baru OK'); sys.exit(bool(bad))
