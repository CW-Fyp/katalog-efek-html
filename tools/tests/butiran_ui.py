# butiran-ui.html (togol 9 butiran benar-benar mengubah gaya) dan sedia-lancar.html (tanda kekal, salin baki, kosongkan).
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        ctx = b.new_context(viewport={'width': w, 'height': 800}, service_workers='block'); ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
        P = ctx.new_page(); errs = []; P.on('pageerror', lambda e: errs.append(str(e))); P.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        J = P.evaluate; lim = lambda n: ok(J('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{w} {n} limpahan'); clip = lambda: J('navigator.clipboard.readText()')
        P.goto(B + 'butiran-ui.html'); ok(P.locator('.bu-k').count() == 9, '9 kad'); lim('butiran')
        G = """()=>{const c=(s,k)=>getComputedStyle(document.querySelector(s))[k];return [c('.d-sudut i','borderRadius'),c('.d-main svg','translate'),c('.d-digit','fontVariantNumeric'),c('.d-teks','textWrapStyle'),c('.d-garis','borderTopWidth'),c('.d-ikon .b','opacity'),c('.d-kosong .b','opacity'),c('.d-aksi .x','backgroundColor'),c('.d-fokus .f','outlineWidth')]}"""
        a = J(G); kod = J("[...document.querySelectorAll('.bu-c code')].map(x=>x.textContent)")
        P.click('#bu-t button:nth-child(2)'); P.wait_for_timeout(700); c = J(G); kod2 = J("[...document.querySelectorAll('.bu-c code')].map(x=>x.textContent)")
        for i in range(9): ok(a[i] != c[i], f'{w} butiran {i} tidak berubah: {a[i]}'); ok(kod[i] != kod2[i], f'kod {i} sama')
        P.click('.bu-k:first-child [data-a=salin]'); P.wait_for_timeout(200); ok('calc(' in clip(), 'salin butiran')
        P.click('.bu-k:first-child [data-a=tukar]'); ok(J("[...document.querySelectorAll('#bu-t button')].every(b=>b.getAttribute('aria-pressed')==='false')"), 'togol campuran')
        P.goto(B + 'sedia-lancar.html'); ok(P.locator('.sl-l li').count() == 20, '20 perkara'); lim('sedia')
        P.check('#sl0'); P.check('#sl19'); P.reload(); ok('2 daripada 20' in P.inner_text('#sl-n') and P.is_checked('#sl19'), 'tanda tidak kekal')
        P.click('#sl-p'); P.wait_for_timeout(200); t = clip(); ok(t.count('\n- ') == 18 and '404' not in t, 'salin baki')
        J("document.querySelectorAll('details').forEach(d=>d.open=true)"); lim('sedia terbuka')
        J("document.querySelectorAll('.sl-r input:not(:checked)').forEach(x=>x.click())"); ok('Semua 20' in P.inner_text('#sl-n'), 'semua siap')
        P.click('#sl-r'); ok('0 daripada' in P.inner_text('#sl-n'), 'kosongkan'); ok(not errs, f'{w} {errs[:3]}'); ctx.close()
    b.close()
print('GAGAL ' + str(bad) if bad else 'butiran UI & sedia lancar OK'); sys.exit(bool(bad))
