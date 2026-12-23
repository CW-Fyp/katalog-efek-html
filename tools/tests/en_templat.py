"""Salinan English templat: terkini, tiada ralat JS, tiada limpahan baharu, tiada perkataan BM biasa tertinggal, dan pautan mod English betul."""
import glob, os, re, subprocess, sys
from multiprocessing import Pool
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..')); B = 'http://localhost:8770/katalog-efek-html/'
BM = r'\b(untuk|dengan|yang|tiada|anda|kami|dalam|daripada|boleh|sila|pilih|tambah|simpan|hantar|padam|tempah(an)?|pesanan|harga|jumlah|pelanggan|senarai|kembali|tarikh|semak|belum|sudah|muat turun|salin)\b'
KIRA = """BM=>{const L=[],w=document.createTreeWalker(document.body,4,{acceptNode:x=>/^(SCRIPT|STYLE|TEXTAREA|CODE|PRE|NOSCRIPT)$/.test(x.parentNode.nodeName)?2:1});let x;const r=new RegExp(BM,'i');while(x=w.nextNode())if(r.test(x.nodeValue)&&!/[{}]|CREATE TABLE/.test(x.nodeValue))L.push(x.nodeValue.trim().slice(0,90));return L}"""
def satu(n):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); H = {}; e = []
        for d in ('templates', 'templates-en'):
            c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); P = c.new_page()
            if d[-3:] == '-en': P.on('pageerror', lambda x: e.append(str(x)[:100]))
            c.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
            P.goto(f'{B}{d}/{n}.html', wait_until='domcontentloaded'); P.wait_for_timeout(450)
            H[d] = P.evaluate('[document.documentElement.scrollWidth-innerWidth,document.documentElement.lang]')
            if d[-3:] == '-en': sisa = P.evaluate(KIRA, BM)
            c.close()
        b.close()
        if H['templates-en'][1] != 'en': e.append('lang')
        if H['templates-en'][0] > max(0, H['templates'][0]): e.append('limpahan %s' % H)
        return n, e, sisa
if __name__ == '__main__':
    print(subprocess.run([sys.executable, R + '/tools/en_templat.py', '--semak'], capture_output=True, text=True).stdout.strip())
    N = [os.path.basename(f)[:-5] for f in sorted(glob.glob(R + '/templates/*.html'))]; bad = 0; sisa = 0
    if {os.path.basename(f)[:-5] for f in glob.glob(R + '/templates-en/*.html')} != set(N): bad += 1; print('senarai fail tak sama')
    if subprocess.run([sys.executable, R + '/tools/en_templat.py', '--semak'], capture_output=True).returncode: bad += 1; print('salinan lapuk: jalankan python3 tools/en_templat.py')
    with Pool(2) as q:
        for n, e, s in q.imap_unordered(satu, N):
            if e: bad += 1; print(n, e)
            if s: sisa += len(s); print('  BM', n, s[:3])
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(); c = b.new_context(viewport={'width': 1300, 'height': 900}, service_workers='block'); P = c.new_page()
        P.goto(B + 'templat.html'); P.wait_for_timeout(500); ms = P.evaluate("document.querySelectorAll('a[href*=\"templates-en/\"]').length")
        P.evaluate("localStorage.setItem('lang','en')"); P.reload(); P.wait_for_function("window.I18N&&document.querySelector('.tp a')"); P.wait_for_timeout(500)
        en = P.evaluate("[...document.querySelectorAll('.tp a[href*=\"templates/\"]')].filter(a=>!/\\.sql/.test(a.href)).length"); P.click('[data-pv=kafe]'); P.wait_for_timeout(900)
        t = P.evaluate("document.querySelector('#pvFrame').contentDocument.documentElement.lang")
        if ms or en or t != 'en': bad += 1; print('pautan', ms, en, t)
        # kafe: tab kategori membaca teks butang; mesti masih bertukar
        P.goto(B + 'templates-en/kafe.html'); P.wait_for_timeout(400); P.click('#tabs button:nth-child(2)'); P.wait_for_timeout(200)
        if 'Toast' not in P.inner_text('#items'): bad += 1; print('kafe: tab tak bertukar')
        b.close()
    print('BAD', bad, '| teks BM tertinggal', sisa)
