# dash-tekad (peraturan status, peranan, seret, simpanan, XSS) & dash-arus (jumlah, tempoh, gelongsor hari, eksport CSV, mod bentang), 1366 & 390.
import sys, re
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/templates/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
X = '<img src=x onerror=window.__x=1>'
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        ctx = b.new_context(viewport={'width': w, 'height': 850}, service_workers='block', accept_downloads=True); P = ctx.new_page(); errs = []
        P.on('pageerror', lambda e: errs.append(str(e))); P.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        J = P.evaluate; toast = lambda: P.inner_text('#toast'); lim = lambda m: ok(J('document.documentElement.scrollWidth-innerWidth') <= 0, f'{w} {m} limpahan')
        klik = lambda s: J("s=>document.querySelector(s).click()", s); siapa = lambda n: (P.select_option('#siapa' if w > 860 else '#siapa2', str(n)), P.wait_for_timeout(60))
        P.goto(B + 'dash-tekad.html'); L = lambda s: P.locator(f'[data-laj={s}] .kd').count()
        ok([L(s) for s in ('baru', 'buat', 'semak', 'siap')] == [3, 2, 1, 1], f'lajur asal {[L(s) for s in ("baru","buat","semak","siap")]}')
        klik('[data-a=terima][data-id="4101"]'); ok(L('buat') == 3 and 'diterima' in (P.wait_for_timeout(60) or toast()), f'terima {L("buat")} {toast()}'); klik('[data-a=undur]'); ok(L('buat') == 2, 'buat asal')
        klik('[data-a=tolak][data-id="4102"]'); J("document.querySelector('#dlg form').noValidate=true"); P.click('#dlg .b.u'); ok('sebab' in P.inner_text('#dlg .ralat').lower(), 'tolak tanpa sebab'); P.fill('#dlg textarea', X); P.click('#dlg .b.u'); ok(L('baru') == 2, 'tolak')
        def maju(i, v): J("([i,v])=>{const r=document.querySelector(`[data-maju='${i}']`);r.value=v;r.dispatchEvent(new Event('input',{bubbles:true}));r.dispatchEvent(new Event('change',{bubbles:true}))}", [i, v])
        ok(P.locator('[data-a=hantar]').count() == 0, 'hantar sebelum 100%'); maju('4105', 100); klik('[data-a=hantar][data-id="4105"]'); ok(L('semak') == 2 and P.locator('[data-a=lulus]').count() == 0, 'hantar / pelaksana tak boleh lulus')
        if w > 860:
            P.drag_and_drop('[data-kd="4104"]', '[data-laj=semak]', source_position={'x': 40, 'y': 60}); ok(L('semak') == 2 and '100%' in toast(), 'seret belum 100%: ' + toast())
            P.drag_and_drop('[data-kd="4103"]', '[data-laj=buat]', source_position={'x': 40, 'y': 60}); ok(L('buat') == 2, 'seret terima'); P.click('.lipat'); ok(P.locator('.kecil').count() == 1, 'lipat')
        siapa(1); J("location.hash='minta'"); P.wait_for_timeout(100); ok(P.locator('.kd').count() == 3, 'permintaan ketua'); klik('[data-a=lulus][data-id="4105"]'); ok('Diluluskan' in toast(), 'lulus')
        klik('[data-a=balik]'); P.fill('#dlg textarea', 'Betulkan tajuk'); P.click('#dlg .b.u'); ok(P.locator('.kd').count() == 1, 'pulangkan')
        siapa(0); J("location.hash='saya'"); P.wait_for_timeout(100); P.click('[data-a=baru]'); P.click('#dlg .b.u'); ok('diperlukan' in P.inner_text('#dlg .ralat'), 'nama kosong'); P.fill('#dlg [name=n]', X); P.fill('#dlg [name=tt]', '2020-01-01'); P.click('#dlg .b.u'); ok('sebelum hari ini' in P.inner_text('#dlg .ralat'), 'tarikh lama'); P.fill('#dlg [name=tt]', '2099-01-01'); P.click('#dlg .b.u'); P.fill('#q', 'onerror'); ok(L('baru') == 1, 'tambah + cari'); lim('papan')
        P.reload(); P.fill('#q', 'onerror'); ok(L('baru') == 1, 'simpanan'); klik('[data-laj=baru] [data-a=buka]'); P.fill('#dlg [name=k]', X); P.click('#dlg .tk .b'); ok('Komen (1)' in P.inner_text('#dlg'), 'komen'); P.click('#dlg [data-a=padam]'); ok(L('baru') == 0, 'padam'); P.fill('#q', '')
        for v in ('senarai', 'kalendar', 'papan'): P.click(f'[data-v={v}]'); P.wait_for_timeout(60); lim(v); ok(len(P.inner_text('#isi')) > 60, v)
        for h in ('semua', 'bual', 'analitik', 'pasukan', 'minta'): J("h=>location.hash=h", h); P.wait_for_timeout(80); lim(h); ok(len(P.inner_text('#main')) > 60, h)
        ok(J('window.__x') is None, 'XSS tekad')
        P.goto(B + 'dash-arus.html'); P.wait_for_timeout(900); no = lambda: int(P.get_attribute('#kv', 'aria-label').replace(',', '')); a = no()
        ok(''.join(J("[...document.querySelectorAll('#kv .d i')].map(i=>i.style.getPropertyValue('--n'))")) == str(a), 'digit bergolek tidak sama jumlah')
        P.click('#pl'); P.click('#men button:nth-child(2)'); P.wait_for_timeout(100); ok(no() != a and 'jurnalreka' in P.inner_text('#nl'), 'tukar laman'); ok(''.join(J("[...document.querySelectorAll('#kv .d i')].map(i=>i.style.getPropertyValue('--n'))")) == str(no()), 'digit selepas tukar')
        s30 = no(); P.click('[data-a=n][data-v="7"]'); ok(no() < s30, '7 hari'); P.click('[data-a=n][data-v="90"]'); ok(no() > s30, '90 hari'); lim('arus'); ok(J("document.querySelector('.carta path.ln').getAttribute('d').split('C').length") == 90, 'titik carta')
        P.focus('#rh'); P.keyboard.press('Home'); ok(P.is_visible('.tip') and P.locator('#kosong').is_enabled(), 'gelongsor hari'); P.click('#kosong'); ok(not P.is_visible('.tip'), 'kosongkan')
        ok(P.locator('.ld').count() == 1, 'garis dulu'); P.locator('#sd').click(); ok(P.locator('.ld').count() == 0, 'suis tempoh')
        for m in 'hmp': P.click(f'[data-a=m][data-v={m}]')
        P.click('[data-a=n][data-v="30"]'); P.click('[data-a=eksport]'); P.wait_for_timeout(300); t = P.locator('.gs .tb').bounding_box(); g = P.locator('.gs').bounding_box()
        P.mouse.move(t['x'] + 20, t['y'] + 20); P.mouse.down(); P.mouse.move(t['x'] + 100, t['y'] + 20, steps=4); P.mouse.up(); ok('CSV siap' not in P.inner_text('#gs'), 'geser separuh patut kembali'); P.wait_for_timeout(350)
        with P.expect_download() as d: P.mouse.move(t['x'] + 20, t['y'] + 20); P.mouse.down(); P.mouse.move(g['x'] + g['width'] - 8, t['y'] + 20, steps=8); P.mouse.up()
        c = open(d.value.path(), encoding='utf-8-sig').read().splitlines(); ok(len(c) == 31 and sum(int(x.split(',')[1].strip('"')) for x in c[1:]) == no(), 'CSV mesti sama dengan jumlah'); P.click('[data-a=tutup]')
        P.click('[data-a=bentang]'); P.wait_for_timeout(500); ok('Slaid 1' in P.inner_text('#ss'), 'bentang'); [P.keyboard.press('ArrowRight') for _ in range(5)]; ok('Slaid 4' in P.inner_text('#ss') and P.locator('#sn').is_disabled(), 'slaid akhir'); P.keyboard.press('Escape'); ok(not P.is_visible('#ben'), 'keluar bentang')
        P.click('[data-a=tab][data-v=halaman] >> nth=0'); P.fill('#q', 'arkib'); ok(P.locator('#jd tbody tr').count() == 1, 'cari halaman'); P.click('.atas [data-v=saluran]'); ok(P.locator('#jd tbody tr').count() == 5, 'saluran'); lim('saluran')
        ok(not errs, f'{w} {errs[:3]}'); ctx.close()
    b.close()
print(' GAGAL ' + str(bad) if bad else 'tekad & arus OK'); sys.exit(bool(bad))
