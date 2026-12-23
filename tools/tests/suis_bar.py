# 10 suis + 6 menu bawah (Komponen UI, belajar-suis, belajar-bar) dan jubin meluncur dalam bar bawah laman ini.
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
def ai(f, i, w):
    # setiap interaksi: tekan, tunggu, semak hasil akhir
    L = f.locator; T = lambda s: L(s).first.inner_text(); s = {1: '.orb', 7: '.ic', 9: '.su', 10: '.cp button', 11: '.kd button', 13: '.ic', 14: '.ic', 15: '.l', 16: '.ic', 17: '.ic', 18: '.ic', 19: '[data-j="0"]'}.get(i, '.bb')
    h = f.evaluate('document.documentElement.scrollHeight-innerHeight'); L(s).first.click(); t = {0: 2300, 1: 200, 2: 2900, 3: 6500, 4: 1700, 7: 200, 8: 2500, 10: 600, 13: 2200, 14: 4300, 16: 1900, 18: 4500}.get(i, 250); f.wait_for_timeout(t)
    if i == 5: L('.ty').click()
    if i == 7: L('.ic').click(); f.wait_for_timeout(100)
    if i == 12: L('.vr button').nth(2).click()
    if i == 15: L('input').fill('Jadikan biru'); L('.in .ic').click(); f.wait_for_timeout(900)
    if i == 17: L('input').press('ArrowDown'); L('input').press('Enter')
    if i == 19: L('.sb button').first.click()
    H = [lambda: L('.jw').is_visible(), lambda: 'Mendengar' in T('.st'), lambda: L('.gb.sp').count(), lambda: L('.lg .ok').count() == 4, lambda: 'antara mereka' in T('.jw'), lambda: 'Token' in T('.jw'), lambda: L('input').input_value() == 'Terima kasih atas bantuan', lambda: L('.ic').get_attribute('aria-label') == 'Jana semula', lambda: '3 sumber dicari' in T('.al'), lambda: L('.ks').is_visible(), lambda: L('input').input_value() == 'Rancang cuti', lambda: 'Disalin' in T('.kd'), lambda: L('.vr.s .on').count() == 1, lambda: L('.fl.sd').count(), lambda: 'Meja' in L('input').input_value(), lambda: 'biru' in T('.hs'), lambda: 'retro' in T('.ed'), lambda: L('input').input_value() == '/terjemah ', lambda: T('.pm .mu') == '100%', lambda: 'Terima kasih' in T('.jm')]
    ok(H[i](), f'{w} AI {i} tidak berfungsi'); ok(h <= 0 and f.evaluate('document.documentElement.scrollHeight-innerHeight') <= 0, f'{w} AI {i} terpotong')
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1300, 390):
        c = b.new_context(viewport={'width': w, 'height': 900}, service_workers='block'); P = c.new_page(); E = []; P.on('pageerror', lambda e: E.append(str(e)[:90]) if 'sandbox' not in str(e) else None)
        for u, k, n in (('komponen-salin.html?k=suis', 'suis', 10), ('komponen-salin.html?k=bawah', 'bawah', 6), ('belajar-suis.html', 'suis', 10), ('belajar-interaksi-ai.html', 'ai', 20), ('belajar-bar.html', 'bawah', 6)):
            P.goto(B + u); P.wait_for_timeout(500)
            for q in P.query_selector_all('.kcard iframe'): q.scroll_into_view_if_needed(); P.wait_for_timeout(90)
            F = [f for f in P.frames[1:] if f.locator('.sw,.bn,.x').count()]; ok(len(F) == n, f'{w} {u} {len(F)}/{n} pratonton')
            for i, f in enumerate(F):   # skrol laman 'smooth': tunggu berhenti sebelum klik
                if k == 'suis':
                    x = f.locator('input'); x.focus(); x.press('Space'); ok(x.is_checked() and f.locator('small.on').is_visible() and not f.locator('small.of').is_visible(), f'{w} suis {i} tidak hidup'); f.wait_for_timeout(700)
                    t = f.locator('.th').last.bounding_box(); s = f.locator('.sw').bounding_box(); ok(t['x'] + t['width'] / 2 > s['x'] + s['width'] / 2, f'{w} suis {i} tombol tidak di kanan')
                elif k == 'ai': ai(f, i, w)
                else: f.frame_element().scroll_into_view_if_needed(); f.wait_for_timeout(600); f.locator('.it').nth(3).click(); ok(f.locator('.it').nth(3).get_attribute('aria-current') == 'page' and f.locator('[aria-current]').count() == 1, f'{w} bar {i}')
                ok(f.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0, f'{w} {k} {i} limpahan')
            ok(P.evaluate('document.documentElement.scrollWidth-innerWidth') <= 0, f'{w} {u} limpahan')
        if w == 390:
            X = "(()=>{const p=document.querySelector('.bn-p').getBoundingClientRect(),i=document.querySelector('.bi.sel,.bi.on:not(.bnav:has(.sel) .on)').getBoundingClientRect();return Math.abs(p.x-i.x)})()"
            P.goto(B + 'mula.html'); P.wait_for_timeout(700); P.goto(B + 'templat.html'); P.wait_for_timeout(900); ok(P.evaluate(X) < 2, 'jubin tidak pada Templat')
            P.click('.bnav [data-t=Belajar]'); P.wait_for_timeout(500); ok(P.evaluate(X) < 2, 'jubin tidak meluncur ke Belajar'); P.click('.bs-x'); P.wait_for_timeout(500); ok(P.evaluate(X) < 2, 'jubin tidak kembali')
        ok(not E, f'{w} {E[:3]}'); c.close()
    b.close()
print(' GAGAL ' + str(bad) if bad else 'suis & bar OK'); sys.exit(bool(bad))
