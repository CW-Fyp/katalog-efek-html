"""Laman utama (dam petak): petak, carian, salin, Lagi, laman penuh, bar ibu jari, tanpa JS, gerakan dikurangkan."""
import os, re, sys
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); B = 'http://localhost:8770/katalog-efek-html/'; bad = []
def ok(c, m): c or bad.append(m)
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1920, 1440, 1200, 1024, 820, 390, 320):
        c = b.new_context(viewport={'width': w, 'height': 800}, service_workers='block', reduced_motion='reduce' if w == 1024 else 'no-preference'); c.grant_permissions(['clipboard-read', 'clipboard-write'])
        P = c.new_page(); P.on('pageerror', lambda e: bad.append(f'{w} {e}')); P.on('console', lambda m: m.type == 'error' and bad.append(f'{w} {m.text}')); P.goto(B + 'index.html'); P.wait_for_timeout(800); J = P.evaluate; m = lambda x: f'{w} {x}'
        muat = lambda x: ok(J('document.documentElement.scrollWidth<=innerWidth'), m('limpahan ' + x))
        muat('awal'); ok(P.locator('.q').count() == 15, m('15 petak')); ok(J("[...document.querySelectorAll('.q>span')].every(e=>e.scrollWidth<=e.clientWidth+1)"), m('nama petak terpotong'))
        if w > 700: ok(J('''(()=>{const s=document.querySelector('.tg'),b=s.getBoundingClientRect(),P=[...s.querySelectorAll('path')].flatMap(p=>{const n=p.getTotalLength(),m=p.getScreenCTM();return Array.from({length:80},(_,i)=>p.getPointAtLength(n*i/79).matrixTransform(m))});
          return ![...document.querySelectorAll('.q>span')].some(e=>{const r=document.createRange();r.selectNodeContents(e);return [...r.getClientRects()].some(t=>P.some(p=>p.x>t.left-3&&p.x<t.right+3&&p.y>t.top&&p.y<t.bottom))})})()'''), m('tangga menutup nama petak'))
        if w == 1024: ok(J("getComputedStyle(document.querySelector('.dm')).animationName") == 'none', m('gerakan tidak dikurangkan'))
        go = P.locator('[data-go]:visible'); ok(go.count() == 1, m('satu butang Mula')); bx = go.bounding_box(); ok(bx['height'] >= 64 and bx['y'] + bx['height'] <= 800, m('Mula tak nampak di skrin pertama'))
        go.click(); P.wait_for_timeout(700); ok(P.inner_text('.kd h2') == 'Apa itu website', m('petak 1')); ok(P.locator('.dm.buka').count() == 1, m('petak lain tidak malap'))
        k = P.locator('.kd').bounding_box(); ok(k['y'] >= 0 and k['y'] + k['height'] <= (800 if w > 900 else 712), m('kad petak terselindung'))
        ok(J("document.activeElement.className") == 'pg', m('fokus')); P.keyboard.press('Escape'); ok(P.locator('.kd').count() == 0 and 'q' in J('document.activeElement.className'), m('Esc'))
        for i in range(15):
            P.locator('.q').nth(i).click(); d = J("(()=>{const k=document.querySelector('.kd'),r=k.getBoundingClientRect(),d=document.querySelector('.dm').getBoundingClientRect();return [k.scrollHeight<=k.clientHeight+1&&r.left>=d.left&&r.right<=d.right+1&&r.bottom<=d.bottom+1,k.querySelector('.pg').getAttribute('href')]})()")
            ok(d[0], m(f'kad petak {i + 1} terkeluar')); f, _, h = d[1].partition('#'); ok(os.path.isfile(R + '/' + f) and (not h or f'id="{h}"' in open(R + '/' + f, encoding='utf8').read()), m('pautan ' + d[1])); P.click('.kd .tp')
        P.click('[data-petak="12"]'); ok(P.inner_text('.kd .no') == 'Petak 12' and go.inner_text() == 'Sambung petak 12', m('tangga')); P.keyboard.press('Escape')
        P.fill('#cari', 'butang'); P.wait_for_selector('#hasil a'); ok(1 <= P.locator('#hasil a').count() <= 5, m('carian')); muat('carian'); P.click('#hasil button'); ok(P.locator('.srch.on .rs a').count() > 5 and P.input_value('.srch input') == 'butang', m('lihat lagi hasil')); P.keyboard.press('Escape')
        P.fill('#cari', 'zzqqxx'); P.wait_for_timeout(200); ok('Tiada' in P.inner_text('#hasil'), m('carian kosong')); P.fill('#cari', ''); ok(not P.is_visible('#hasil'), m('hasil tidak ditutup'))
        P.click('.sl'); P.wait_for_timeout(100); ok(P.locator('.sl.ok').count() == 1 and 'scale(.96)' in J('navigator.clipboard.readText()'), m('salin'))
        ok(P.locator('.lp:visible').count() == 3, m('3 laman dahulu')); P.click('#spotMore'); ok(P.locator('.lp:visible').count() == 15, m('15 laman')); muat('15 laman'); P.click('#spotMore')
        ok(not P.locator('.hc').first.is_visible(), m('Lagi patut tertutup')); P.click('#lagi summary'); n = P.locator('.hc:visible').count(); ok(n >= 100, m('Lagi')); ok(str(n) in P.inner_text('#lagi summary'), m('kiraan Lagi')); muat('Lagi')
        P.click('[data-ht=belajar]'); a = P.locator('.hc:visible').count(); P.click('[data-ht=katalog]'); z = P.locator('.hc:visible').count(); ok(a and z and a + z == n, m('tapisan')); ok(P.locator('.kongsi a[href*="wa.me"]').count() == 1, m('kongsi'))
        if w <= 900:
            ok(not P.is_visible('.bnav'), m('bar biasa patut tersembunyi')); P.click('#mnu'); ok(P.is_visible('.bnav') and not P.is_visible('.ibu .go'), m('Menu')); P.click('.bnav [data-t=Belajar]'); P.wait_for_timeout(350); ok(P.is_visible('.bsheet .bs-d'), m('helaian')); P.click('.bs-x'); P.wait_for_timeout(350); P.keyboard.press('Escape'); ok(P.is_visible('.ibu .go'), m('kembali'))
        P.reload(); P.wait_for_timeout(300); ok(P.locator('[data-go]:visible').inner_text() == 'Sambung petak 12', m('petak diingati')); c.close()
    P = b.new_context(java_script_enabled=False).new_page(); P.goto(B + 'index.html'); P.click('.q >> nth=9'); ok(P.url.endswith('efek.html'), 'tanpa JS'); b.close()
print(f' GAGAL {bad}' if bad else 'laman utama OK'); sys.exit(bool(bad))
