#!/usr/bin/env python3
"""Uji sistem PHP: pasang, log masuk, lawat semua halaman nav (1366 & 390), semak tiada ralat PHP & limpahan,
kemudian aliran khusus dalam tools/tests/php_flows.py. Guna: python3 tools/tests/php_sistem_test.py rumahsewa ..."""
import os, re, subprocess, sys, tempfile, time, importlib.util
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import php_sistem
from playwright.sync_api import sync_playwright
BAD = re.compile(r'(Warning:|Fatal error|Parse error|Notice:|Deprecated:|Undefined (variable|index|array key)|Ralat dalaman|Stack trace)')
PORT0 = 8800
def jalan(k, port):
    tmp = tempfile.mkdtemp(); d, bad = php_sistem.bina(k, os.path.join(tmp, k))
    assert not bad, bad
    p = subprocess.Popen(['php', '-S', f'127.0.0.1:{port}', '-t', d], stdout=subprocess.DEVNULL, stderr=open(os.path.join(tmp, 'php.err'), 'w'))
    time.sleep(0.8); return p, d, tmp
def main(ks):
    spec = importlib.util.spec_from_file_location('flows', os.path.join(os.path.dirname(__file__), 'php_flows.py')); F = importlib.util.module_from_spec(spec); spec.loader.exec_module(F)
    gagal = 0
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for i, k in enumerate(ks):
            port = PORT0 + i; p, d, tmp = jalan(k, port); U = f'http://127.0.0.1:{port}/'; errs = []
            try:
                app = subprocess.run(['php', '-r', f'$a=require "{d}/app.php"; echo json_encode($a);'], capture_output=True, text=True).stdout
                import json; A = json.loads(app)
                ctx = b.new_context(viewport={'width': 1366, 'height': 800}); P = ctx.new_page(); P.on('pageerror', lambda e: errs.append(str(e)))
                P.goto(U); assert 'pasang.php' in P.url, P.url
                P.fill('[name=nama]', 'Admin Uji'); P.fill('[name=email]', 'admin@contoh.my'); P.fill('[name=pass]', 'KataLaluan123'); P.fill('[name=pass2]', 'KataLaluan123'); P.click('form button')
                assert 'login.php' in P.url, ('pasang gagal', P.url, P.inner_text('body')[:200])
                assert not os.path.exists(os.path.join(d, 'pasang.php')), 'pasang.php tidak memadam diri'
                P.fill('[name=email]', 'admin@contoh.my'); P.fill('[name=pass]', 'salah'); P.click('form button'); assert 'salah' in P.inner_text('body')
                P.fill('[name=email]', 'admin@contoh.my'); P.fill('[name=pass]', 'KataLaluan123'); P.click('form button')
                assert P.url.rstrip('/').endswith('index.php') or P.url.rstrip('/') == U.rstrip('/'), P.url
                pages = [n[0] for n in A['nav'] if n[0] != '-'] + ['pengguna.php', 'audit.php', 'akaun.php']
                for vp in ((1366, 800), (390, 800)):
                    P.set_viewport_size({'width': vp[0], 'height': vp[1]})
                    for pg in pages:
                        r = P.goto(U + pg); P.wait_for_timeout(120); t = P.inner_text('body')
                        m = BAD.search(P.content())
                        ov = P.evaluate('document.documentElement.scrollWidth - innerWidth')
                        if r.status >= 400 or m or ov > 2: errs.append(f'{pg}@{vp[0]} status={r.status} bad={m and m.group(0)} overflow={ov}')
                P.set_viewport_size({'width': 1366, 'height': 800})
                if hasattr(F, k): getattr(F, k)(P, U, d, errs)
                else: print('  (tiada aliran khusus)')
                perr = open(os.path.join(tmp, 'php.err')).read()
                if re.search(r'(PHP (Warning|Notice|Fatal|Deprecated))', perr): errs.append('php.err: ' + perr[-400:])
                el = open(os.path.join(d, 'data', 'error.log')).read() if os.path.exists(os.path.join(d, 'data', 'error.log')) else ''
                if el.strip(): errs.append('error.log: ' + el[-400:])
            except Exception as ex:
                errs.append('EXC ' + repr(ex)[:400])
            finally:
                p.terminate()
            print(k, 'LULUS' if not errs else 'GAGAL'); [print('   ', x[:300]) for x in errs]; gagal += bool(errs)
        b.close()
    sys.exit(1 if gagal else 0)
if __name__ == '__main__': main(sys.argv[1:] or php_sistem.sistem())
