# EN mesti guna fail kecil js/en/<halaman>.js. Fail penuh js/i18n.js hanya sebagai sandaran bila teks tertinggal.
import glob, subprocess, sys
from multiprocessing import Pool
from playwright.sync_api import sync_playwright
U = 'http://localhost:8770/katalog-efek-html/'
def satu(fs):
    O = []
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for f in fs:
            c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); c.add_init_script("localStorage.setItem('lang','en')")
            P = c.new_page(); R = []; E = []
            P.on('request', lambda r: R.append(r.url) if '/js/en/' in r.url or 'js/i18n.js' in r.url else None); P.on('pageerror', lambda e: E.append(str(e)[:100]))
            P.goto(U + f, wait_until='domcontentloaded'); P.wait_for_timeout(1500)
            for y in range(6): P.evaluate('scrollBy(0,innerHeight*3)'); P.wait_for_timeout(120)
            k = P.evaluate('window.I18N_KURANG || []'); penuh = any('js/i18n.js' in r for r in R); kecil = any('/js/en/' in r for r in R)
            E = [e for e in E if 'sandbox' not in e and 'Service worker' not in e and 'serviceWorker' not in e]
            if penuh or not kecil or E: O.append((f, 'penuh' if penuh else 'ok', kecil, str(k)[:160], E))
            c.close()
    return O
if __name__ == '__main__':
    r = subprocess.run([sys.executable, 'tools/i18n_halaman.py', '--semak'], capture_output=True, text=True); L = sorted(glob.glob('*.html'))
    with Pool(2) as q: X = sum(q.map(satu, [L[::2], L[1::2]]), [])
    for x in X: print(x)
    print(len(L), 'halaman'); print('BAD', len(X) + (r.returncode != 0))
