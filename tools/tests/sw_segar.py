"""Pelawat lama mesti dapat CSS baru selepas kemas kini, walaupun hosting menyimpan CSS 7 hari dalam cache pelayar."""
import http.server, os, re, shutil, subprocess, sys, tempfile, threading
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
T = tempfile.mkdtemp(); W = os.path.join(T, 'w')
shutil.copytree(R, W, ignore=shutil.ignore_patterns('.git', 'tools', 'php-kit'))
class H(http.server.SimpleHTTPRequestHandler):
    def __init__(s, *a): super().__init__(*a, directory=W)
    def end_headers(s):
        s.send_header('Cache-Control', 'public, max-age=604800' if s.path.split('?')[0].endswith('.css') else 'no-cache'); super().end_headers()
    def log_message(s, *a): pass
S = http.server.ThreadingHTTPServer(('127.0.0.1', 0), H); threading.Thread(target=S.serve_forever, daemon=True).start()
U = f'http://127.0.0.1:{S.server_port}/tips.html'
CSS, SW = os.path.join(W, 'css/site.css'), os.path.join(W, 'sw.js')
asal, sw = open(CSS).read(), open(SW).read()
TUNGGU = """async v => { for (let i = 0; i < 120; i++) { const k = await caches.keys();
  if (k.length === 1 && k[0] === v && await caches.match('/css/site.css', { ignoreSearch: true })) return true; await new Promise(r => setTimeout(r, 250)); } return false; }"""
V = re.search(r"VERSION = '([^']+)'", sw)[1]; Vb = 'katalog-v' + str(int(V.split('-v')[1]) + 1)
with sync_playwright() as p:
    b = p.chromium.launch(); P = b.new_page()
    open(CSS, 'a').write('\n:root{--uji:lama}'); P.goto(U); a = P.evaluate(TUNGGU, V)
    open(CSS, 'w').write(asal + '\n:root{--uji:baru}'); subprocess.run([sys.executable, os.path.join(R, 'tools/versi.py')], env={**os.environ, 'AKAR': W}, check=True, stdout=subprocess.DEVNULL)
    P.goto(U)   # kunjungan PERTAMA selepas keluaran baharu, ketika service worker lama masih mengawal halaman
    n1 = P.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--uji').trim()"); c = P.evaluate(TUNGGU, Vb); P.goto(U)
    n = P.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--uji').trim()"); b.close()
S.shutdown(); shutil.rmtree(T)
print('CSS selepas kemas kini:', n) if a and c and n == n1 == 'baru' else print('sw_segar GAGAL : CSS lama masih dipakai', a, c, n1, n)
