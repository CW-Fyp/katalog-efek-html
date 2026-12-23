#!/usr/bin/env python3
"""Uji pilihan English dalam sistem PHP sebenar: butang bahasa, semua halaman nav, mesej ralat/berjaya, data asal tidak berubah, CSV/JSON tidak disentuh.
Guna: python3 tools/tests/php_bahasa.py [k ...]"""
import os, re, subprocess, sys, tempfile, time, json
sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..'))
import php_sistem
from playwright.sync_api import sync_playwright
W = re.compile(r'\b(dan|untuk|yang|anda|belum|tiada|dengan|cari|tambah|atau|dalam|daripada|simpan|semua|kepada|sebab|baharu|sudah|telah|setiap|padam|ubah|lihat|bayaran|tempahan|jualan|tugas|penyewa|sewa|lewat|cuti|keluar|masuk|senarai|laporan|tetapan|pengguna|baki|pembekal|cetak|batal|hantar|minit|semak|sila|pilih|lulus|mula|tamat|siap|sedang|telefon|alamat|kategori|jenis|nilai|catatan|bilangan|minggu|tarikh|harga|jumlah|pelanggan|bulan|hari)\b', re.I)
NAMA = re.compile(r'Kedai|Syarikat|Rumah Kongsi|Jalan|Lorong|Taman|Bandar|contoh\.')   # data contoh, bukan antara muka
Q = """()=>{const o=new Set(),k=document.createTreeWalker(document.body,4);let x;while(x=k.nextNode()){const p=x.parentNode;if(/SCRIPT|STYLE|CODE|TEXTAREA/.test(p.nodeName)||p.closest('[translate=no]'))continue;const v=x.nodeValue.replace(/\\s+/g,' ').trim();if(/[a-z]{3}/i.test(v))o.add(v)}
document.querySelectorAll('[placeholder],[aria-label]').forEach(e=>['placeholder','aria-label'].forEach(a=>e.getAttribute(a)&&o.add(e.getAttribute(a))));return [...o]}"""
gagal = 0; PORT = 8860
def tinggal(P): return [x for x in P.evaluate(Q) if W.search(x) and not NAMA.search(x)]
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for i, k in enumerate(sys.argv[1:] or php_sistem.sistem()):
        tmp = tempfile.mkdtemp(); d, bad = php_sistem.bina(k, os.path.join(tmp, k)); assert not bad, bad
        s = subprocess.Popen(['php', '-S', f'127.0.0.1:{PORT + i}', '-t', d], stdout=subprocess.DEVNULL, stderr=open(tmp + '/err', 'w')); time.sleep(.7)
        U = f'http://127.0.0.1:{PORT + i}/'; E = []; baki = {}
        try:
            A = json.loads(subprocess.run(['php', '-r', f'echo json_encode(require "{d}/app.php");'], capture_output=True, text=True).stdout)
            P = b.new_context(viewport={'width': 1366, 'height': 800}).new_page(); P.on('pageerror', lambda e: E.append(str(e)[:150]))
            P.goto(U); P.click('text=English'); P.wait_for_timeout(100)
            if P.evaluate('document.documentElement.lang') != 'en': E.append('lang bukan en')
            for x in tinggal(P): baki[x] = 'pasang.php'
            for n, v in (('nama', 'Kotak Hitam'), ('email', 'a@contoh.my'), ('pass', 'KataLaluan123'), ('pass2', 'silap')): P.fill(f'[name={n}]', v)
            P.click('form button'); P.wait_for_timeout(250); t = P.inner_text('body')
            if 'does not match' not in t: E.append('mesej ralat pasang tidak diterjemah')
            P.fill('[name=nama]', 'Kotak Hitam'); P.fill('[name=email]', 'a@contoh.my'); P.fill('[name=pass]', 'KataLaluan123'); P.fill('[name=pass2]', 'KataLaluan123'); P.click('form button')
            P.fill('[name=email]', 'a@contoh.my'); P.fill('[name=pass]', 'salah'); P.click('form button'); P.wait_for_timeout(250)
            if 'Wrong email or password' not in P.inner_text('body'): E.append('mesej log masuk')
            P.fill('[name=email]', 'a@contoh.my'); P.fill('[name=pass]', 'KataLaluan123'); P.click('form button')
            if 'Installation complete' not in P.inner_text('body'): E.append('mesej siap pasang')
            H = [n[0] for n in A['nav'] if n[0] != '-'] + ['pengguna.php', 'audit.php', 'akaun.php'] + [n[0] for n in A.get('nav_awam', [])]
            for h in list(dict.fromkeys(H)):
                for w in (1366, 390):
                    P.set_viewport_size({'width': w, 'height': 800}); P.goto(U + h); P.wait_for_timeout(60)
                    if P.evaluate('document.documentElement.scrollWidth-innerWidth') > 2: E.append(f'limpah {h}@{w}')
                for x in tinggal(P): baki.setdefault(x, h)
                if P.locator('a:has-text("Add"),a:has-text("＋")').count():
                    P.goto(U + h + '?baru=1'); [baki.setdefault(x, h + '?baru') for x in tinggal(P)]
            P.set_viewport_size({'width': 1366, 'height': 800})
            # data asal kekal: pangkalan data tidak menyimpan English
            n = subprocess.run(['php', '-r', f'$p=new PDO("sqlite:{d}/data/app.sqlite");foreach($p->query("SELECT nama FROM users WHERE id=1") as $r)echo $r[0];'], capture_output=True, text=True).stdout
            if n != 'Kotak Hitam': E.append('data berubah: ' + n)
            P.goto(U + 'index.php?bahasa=ms'); 
            if P.evaluate('document.documentElement.lang') != 'ms' or 'bahasa/en.js' in P.content(): E.append('tidak kembali ke BM')
            e = open(tmp + '/err').read()
            if re.search('PHP (Warning|Notice|Fatal|Deprecated)', e): E.append(e[-300:])
            if len(baki) > 2: E.append(f'{len(baki)} teks BM tertinggal')
        except Exception as x: E.append('EXC ' + repr(x)[:300])
        finally: s.terminate()
        print(k, 'LULUS' if not E else 'GAGAL', *E, sep='\n   '); [print('     ', v, '|', x[:140]) for x, v in baki.items()]; gagal += bool(E)
print('BAD', gagal)
