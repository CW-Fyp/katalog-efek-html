# Halaman direktori, komponen salin, corak susun atur dan laman bagus: tiada ralat JS, tiada limpahan, carian/tapis/salin berfungsi.
import os, re
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/'
DIR = ['direktori-ui', 'direktori-ai', 'direktori-aset', 'direktori-js', 'direktori-api']
bad = []
os.makedirs('/tmp/shots', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        ctx = b.new_context(viewport={'width': w, 'height': 800}, service_workers='block'); ctx.grant_permissions(['clipboard-read', 'clipboard-write'])
        for pg in DIR + ['komponen-salin', 'corak-susun-atur', 'layout-unik', 'prinsip-animasi', 'dashboard-ui-lanjutan', 'react-tailwind-motion', 'belajar-laman-bagus']:
            P = ctx.new_page(); errs = []
            P.on('pageerror', lambda e: errs.append(str(e)) if 'serviceWorker' not in str(e) else None); P.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'serviceWorker' not in m.text else None)
            P.goto(B + pg + '.html'); P.wait_for_timeout(700)
            ov = P.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth")
            txt = P.evaluate("document.body.innerText")
            if re.search(r'undefined|\bNaN\b|\[object', txt): bad.append((pg, w, 'teks rosak'))
            if ov > 1: bad.append((pg, w, 'overflow', ov))
            info = ''
            if pg in DIR:
                n0 = P.evaluate("document.querySelectorAll('.dcard').length")
                P.fill('#dq', 'zzzxqq'); P.wait_for_timeout(300)
                n1 = P.evaluate("document.querySelectorAll('.dcard').length")
                P.fill('#dq', ''); P.wait_for_timeout(300)
                P.click('#dc button:nth-child(2)'); P.wait_for_timeout(200)
                n2 = P.evaluate("document.querySelectorAll('.dcard').length")
                P.click('#dc button:nth-child(1)')
                P.check('#df'); P.wait_for_timeout(200)
                n3 = P.evaluate("document.querySelectorAll('.dcard').length")
                bad_links = P.evaluate("[...document.querySelectorAll('.dcard a.go')].filter(a=>{const h=a.getAttribute('href');return !h||h==='#'}).length")
                if not (n0 > 20 and n1 == 0 and 0 < n2 < n0 and 0 < n3 <= n0): bad.append((pg, w, 'tapis', n0, n1, n2, n3))
                if bad_links: bad.append((pg, w, 'pautan kosong', bad_links))
                info = f'kad {n0} cari0={n1} kat={n2} percuma={n3}'
            elif pg in ('komponen-salin', 'corak-susun-atur', 'layout-unik', 'prinsip-animasi', 'dashboard-ui-lanjutan', 'react-tailwind-motion'):
                n = P.evaluate("document.querySelectorAll('.kcard').length"); P.wait_for_timeout(500)
                loaded = P.evaluate("[...document.querySelectorAll('.kcard iframe')].filter(f=>f.getAttribute('data-ok')).length")
                P.click('.kcard .kcp[data-a=all]'); P.wait_for_timeout(300)
                clip = P.evaluate("navigator.clipboard.readText()")
                if '<!DOCTYPE html>' not in clip or 'undefined' in clip: bad.append((pg, w, 'salin gagal'))
                P.fill('#dq', 'zzzxqq'); P.wait_for_timeout(300)
                if P.evaluate("document.querySelectorAll('.kcard').length") != 0: bad.append((pg, w, 'cari'))
                P.fill('#dq', '')
                if n < 8 or loaded < 1: bad.append((pg, w, 'kad/iframe', n, loaded))
                if pg == 'corak-susun-atur':
                    P.evaluate("var e=document.getElementById('tr');e.value=24;e.dispatchEvent(new Event('input'))")
                    code = P.evaluate("document.getElementById('tcode').textContent")
                    if '--sudut: 24px' not in code: bad.append((pg, w, 'token'))
                info = f'kad {n} iframe dimuat {loaded}'
            else:
                P.click('.lbt button[data-m=good]'); 
                if 'good' not in P.evaluate("document.querySelector('.lbd').className"): bad.append((pg, w, 'togol'))
                info = 'togol ok'
            errs = [e for e in errs if 'serviceWorker' not in e]
            if errs: bad.append((pg, w, 'ralat konsol', errs[:2]))
            if w == 1366 or pg in ('komponen-salin', 'direktori-ui'):
                P.screenshot(path=f'/tmp/shots/{pg}-{w}.png')
            print(pg, w, 'ov', ov, info); P.close()
        ctx.close()
    b.close()
print('direktori', 'GAGAL' if bad else 'ok', bad[:8])
