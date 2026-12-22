# corak-skrol.html + 9 fail corak: setiap corak benar-benar berkesan apabila diskrol, auto-skrol, salin, tiada limpahan.
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
IDS = 'sticky snap triggered infinite driven zoom parallax horizontal scrollytelling'.split()
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        ctx = b.new_context(viewport={'width': w, 'height': 800}, service_workers='block'); ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
        P = ctx.new_page(); errs = []
        P.on('pageerror', lambda e: errs.append(str(e))); P.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        Y = lambda i: P.evaluate("i=>document.querySelector('#cs-'+i+' iframe').contentWindow.scrollY", i)
        P.goto(B + 'corak-skrol.html'); ok(P.locator('.cs-k').count() == 9, 'bukan 9 kad')
        for i in IDS:
            P.locator(f'#cs-{i} .cs-v').scroll_into_view_if_needed(); P.wait_for_timeout(2600); ok(Y(i) > 20, f'{w} {i} tidak auto-skrol')
        babak = set()
        for _ in range(28): babak.add(P.evaluate("document.querySelector('#cs-scrollytelling iframe').contentDocument.getElementById('cerita').dataset.langkah||''")); P.wait_for_timeout(500)
        ok({'1', '2', '3'} <= babak, f'{w} babak dalam pratonton {babak}')
        P.click('#cs-main'); P.wait_for_timeout(900); y = Y('parallax'); P.wait_for_timeout(500); ok(Y('parallax') == y, f'{w} jeda gagal')
        P.click('#cs-sticky [data-a=salin]'); P.wait_for_timeout(500); t = P.evaluate('navigator.clipboard.readText()'); ok(t.startswith('<!DOCTYPE html>') and 'position: sticky' in t, 'salin')
        P.click('#cs-sticky [data-a=cuba]'); ok(P.evaluate("getComputedStyle(document.querySelector('#cs-sticky iframe')).pointerEvents") == 'auto', 'cuba sendiri')
        ok(P.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{w} limpahan')
        def buka(i): P.goto(B + f'corak-skrol/{i}.html'); P.wait_for_timeout(700); ok(P.evaluate('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{w} {i} limpahan')
        def ke(js): P.evaluate(f'scrollTo(0,{js})'); P.wait_for_timeout(900)
        J = P.evaluate
        buka('sticky'); ke("document.querySelectorAll('section')[2].offsetTop+60"); ok(abs(J("document.querySelectorAll('h2')[2].getBoundingClientRect().top")) < 2, 'sticky')
        buka('snap'); ke('innerHeight*1.4'); ok(J('Math.abs(scrollY/innerHeight-Math.round(scrollY/innerHeight))') < .01, 'snap')
        buka('triggered'); a = J("document.querySelectorAll('.nampak').length"); ke('9999'); ok(0 < a < 9 and J("document.querySelectorAll('.nampak').length") > a, f'triggered {a}')
        buka('infinite'); n = J("document.querySelectorAll('li').length"); [ke('99999') for _ in range(4)]; ok(J("document.querySelectorAll('li').length") == 24 > n and P.is_visible('#lagi'), f'infinite {n}'); P.click('#lagi'); P.wait_for_timeout(800); ok(J("document.querySelectorAll('li').length") == 32, 'muat lagi')
        SX = "new DOMMatrix(getComputedStyle(document.querySelector('%s')).transform).%s"
        buka('driven'); ok(J(SX % ('#bar', 'a')) < .02, 'driven mula'); ke('99999'); ok(J(SX % ('#bar', 'a')) > .98, 'driven akhir')
        buka('zoom'); T = "document.querySelectorAll('figure')[1].offsetTop"; ke(T + '-innerHeight+40'); F = 'figure:nth-of-type(2)'; a, g = J(SX % (F, 'a')), J(SX % (F + ' svg', 'a')); ke(T + '-150'); ok(J(SX % (F, 'a')) > a + .1 and J(SX % (F + ' svg', 'a')) > g + .05, f'zoom {a} {g}')
        buka('parallax'); ke('300'); ok(abs(J(SX % ('.matahari', 'f')) - 210) < 2, 'parallax')
        buka('horizontal'); ke("document.getElementById('trek').offsetTop+document.getElementById('trek').offsetHeight-innerHeight"); ok(J("document.querySelector('.kad:last-child').getBoundingClientRect().right<=innerWidth+1"), 'horizontal: kad akhir tidak kelihatan')
        buka('scrollytelling')
        for k in (1, 2, 3): ke(f"document.querySelectorAll('.langkah')[{k-1}].offsetTop-innerHeight*.5"); ok(J("document.getElementById('cerita').dataset.langkah") == str(k), f'{w} babak {k}')
        P.goto(B + 'efek.html'); P.locator('#infb').scroll_into_view_if_needed(); P.wait_for_timeout(500); J("document.getElementById('infb').scrollTop=9999"); P.wait_for_timeout(800); ok(J("document.querySelectorAll('#infb .il p').length") >= 10, 'efek infinite')
        J("document.getElementById('cerb').scrollTop=9999"); P.wait_for_timeout(200); ok(J("document.getElementById('cerb').dataset.n") == '3', 'efek scrollytelling')
        ok(not errs, f'{w} {errs[:3]}'); ctx.close()
    b.close()
print('GAGAL ' + str(bad) if bad else 'corak skrol OK'); sys.exit(bool(bad))
