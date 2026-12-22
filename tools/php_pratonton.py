#!/usr/bin/env python3
"""Pratonton statik sistem PHP sebenar (GitHub Pages tidak boleh menjalankan PHP).
Setiap sistem dipasang pada pelayan PHP sementara, dilog masuk, dilawati, dan HTML yang DIJANA PHP disimpan di pratonton/<k>/.
Guna: python3 tools/php_pratonton.py [k ...]     Kit MySQL (starter, restoran, homestay) perlu mysqld tempatan (root tanpa kata laluan).
Turut menjana js/sistem-php-data.js."""
import hashlib, html, json, os, re, shutil, subprocess, sys, tempfile, time
from urllib.parse import urljoin, urlsplit, parse_qsl, urlencode
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import php_sistem
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(R, 'pratonton'); MAKS = 60
EMEL, KATA = 'admin@contoh.test', 'KataLaluan123'
# k: (nama, ikon, jenis, pangkalan data, ringkasan, templat demo, halaman awam)
S = {
 'ruai': ('Ruai', '🗂️', 'sistem', 'SQLite', 'Studio kecil: projek, temu janji, mesej pasukan dan invois.', 'dash-ruai', []),
 'lengkung': ('Lengkung', '🌙', 'sistem', 'SQLite', 'Perancang harian: tugasan, acara, nota dan analitik.', 'dash-lengkung', []),
 'rumahsewa': ('RumahSewa', '🏠', 'sistem', 'SQLite', 'Tuan rumah: penyewa, resit bayaran, tunggakan dan aduan.', 'penuh-rumahsewa', []),
 'kurierku': ('KurierKu', '🚚', 'sistem', 'SQLite', 'Kurier: tempahan, agihan rider, jejak bungkusan dan COD.', 'penuh-kurierku', ['jejak.php']),
 'tiketacara': ('TiketAcara', '🎟️', 'sistem', 'SQLite', 'Jual tiket acara dan imbas di pintu masuk.', 'penuh-tiketacara', ['acara.php', 'tiket.php']),
 'posku': ('PosKu', '🧾', 'sistem', 'SQLite', 'Kaunter jualan, stok, resit dan tutup hari.', 'penuh-posku', []),
 'stokku': ('StokKu', '📦', 'sistem', 'SQLite', 'Inventori dengan lejar stok dan pesanan belian.', 'penuh-stokku', []),
 'invoisku': ('Invoisku', '📄', 'sistem', 'SQLite', 'Invois, bayaran separa, SST dan umur hutang.', 'penuh-invoisku', []),
 'klinikq': ('KlinikQ', '🏥', 'sistem', 'SQLite', 'Giliran dan temu janji klinik, dengan papan paparan.', 'penuh-klinikq', ['ambil.php', 'status.php', 'paparan.php']),
 'hadirpintar': ('HadirPintar', '🕘', 'sistem', 'SQLite', 'Kehadiran PIN, cuti dan slip gaji.', 'penuh-hadirpintar', ['kiosk.php']),
 'projekflow': ('ProjekFlow', '📊', 'sistem', 'SQLite', 'Tugas, kebergantungan, Gantt dan laluan kritikal.', 'penuh-projekflow', []),
 'crmringkas': ('CRMRingkas', '🤝', 'sistem', 'SQLite', 'Pelanggan, saluran jualan, susulan dan ramalan.', 'penuh-crmringkas', []),
 'gerak': ('Gerak', '🛵', 'sistem', 'MySQL', 'Pusat kawalan penghantaran dengan peta 3D dan 3 peranan.', 'penuh-gerak', []),
 'homestay': ('Teratak.my', '🏡', 'sistem', 'MySQL', 'Tempahan homestay: laman awam, akaun, ulasan dan admin.', 'homestay', ['index.php', 'login.php', 'register.php']),
 'restoran': ('Restoran', '🍛', 'kit', 'MySQL', 'Laman restoran, tempahan meja dan panel admin.', 'restoran', ['index.php', 'menu.php', 'tempah.php']),
 'korporat': ('Korporat', '🏢', 'kit', 'Tiada (CSV)', 'Laman syarikat 4 halaman dengan borang sebut harga.', 'korporat', ['index.php', 'produk.php', 'tentang.php', 'hubungi.php']),
 'starter': ('Starter PHP 8.2', '🧱', 'kit', 'MySQL', 'Asas untuk projek baharu: daftar, log masuk, CRUD dan API.', '', ['login.php', 'register.php']),
 'telegram-borang': ('Borang Telegram', '✉️', 'kit', 'Tiada (CSV)', 'Borang pertanyaan yang menghantar notis ke Telegram.', '', ['index.php']),
 'galeri-upload': ('Galeri muat naik', '🖼️', 'kit', 'Tiada (fail)', 'Muat naik gambar dengan semakan jenis dan saiz fail.', '', ['index.php']),
}
AKAR = {'homestay': '/homestaybookingsystem/'}

def norm(u):
    p = urlsplit(u); return p.path + ('?' + urlencode(sorted(parse_qsl(p.query))) if p.query else '')
def fail(u, akar, awal):
    p = u[len(akar):] if u.startswith(akar) else u; n = re.sub(r'\.php', '', p) or 'index'; n = 'index' if n == '' else n
    if n.endswith('/'): n += 'index'
    n = re.sub(r'[^a-zA-Z0-9]+', '-', n).strip('-').lower()
    if len(n) > 60: n = n[:48] + hashlib.md5(n.encode()).hexdigest()[:8]
    return awal + n + '.html'
def utama(u):   # halaman dahulu, kemudian borang/butiran, akhir sekali navigasi tarikh
    q = urlsplit(u).query; return 0 if not q else 2 if re.search(r'(^|&)(hari|bln|bulan|tarikh|minggu|dari|page|sort|susun)=', q) else 1

def rangkak(ctx, asal, akar, mula, awal, simpan, had):
    """Lawat dengan kuki sesi ctx; pulangkan {url: html}."""
    beratur, dapat, nampak = [(utama(norm(urljoin(asal + akar, m))), i, norm(urljoin(asal + akar, m))) for i, m in enumerate(mula)], {}, set(); n = len(beratur)
    nampak = {b[2] for b in beratur}
    while beratur and len(dapat) < had:
        beratur.sort(); _, _, u = beratur.pop(0); r = ctx.request.get(asal + u)
        if r.status >= 400 or 'text/html' not in r.headers.get('content-type', ''): continue
        akhir = norm(r.url); t = r.text(); assert not re.search(r'(Warning|Fatal error|Notice|Deprecated)</b>:|Ralat dalaman', t), (u, t[:300])
        dapat[u] = (akhir, t); nampak.add(akhir)
        for h in re.findall(r'<a\b[^>]*?\bhref="([^"]*)"', t):
            h = html.unescape(h); v = urljoin(asal + akhir, h).split('#')[0]
            if not v.startswith(asal + akar) or not re.search(r'(\.php|/)(\?|$)', v) or re.search(r'logout|csv|eksport|export|padam|delete|api/', v): continue
            v = norm(v)
            if v not in nampak: nampak.add(v); n += 1; beratur.append((utama(v), n, v))
    return dapat

def tulis(k, asal, akar, docroot, set_):
    d = os.path.join(OUT, k); fs = {}
    for awal, dapat in set_:
        for u, (akhir, t) in dapat.items(): fs[(awal, u)] = fail(u, akar, awal)
    if ('', akar + 'index.php') in fs: fs[('', akar)] = fs[('', akar + 'index.php')]
    aset = set()
    for awal, dapat in set_:
        lain = [a for a, _ in set_ if a != awal]
        for u, (akhir, t) in dapat.items():
            def ganti(m):
                at, v = m[1], html.unescape(m[2])
                if at == 'action': return 'action="#"'
                if v.startswith(('#', 'data:', 'mailto:', 'tel:', 'javascript:')) or v == '': return m[0]
                f = urljoin(asal + akhir, v)
                if not f.startswith(asal): return m[0]
                f, _, ank = f.partition('#'); p = urlsplit(f).path
                if at == 'src' or not re.search(r'(\.php|/)$', p):
                    l = os.path.join(docroot, p.lstrip('/'))
                    if os.path.isfile(l) and not l.endswith('.php') and '/data/' not in l:
                        rel = p[len(akar):]; aset.add((l, rel)); return f'{at}="{html.escape(rel)}"'
                    return f'{at}="#" data-tiada'
                g = fs.get((awal, norm(f))) or next((fs[(a, norm(f))] for a in lain if (a, norm(f)) in fs), None)
                return f'{at}="{g}{"#" + ank if ank else ""}"' if g else f'{at}="#" data-tiada'
            t = re.sub(r'\b(href|src|action|poster)="([^"]*)"', ganti, t)
            t = re.sub(r'(<input[^>]*name="_?csrf[^"]*"[^>]*value=")[^"]*', r'\1', t); t = re.sub(r'(<meta[^>]*csrf[^>]*content=")[^"]*', r'\1', t)
            t = re.sub(r'(window\.\w*CSRF\w*\s*=\s*")[^"]*', r'\1', t, flags=re.I); t = re.sub(r' data-segar="[^"]*"', '', t)
            t = re.sub(r"navigator\.serviceWorker\.register\([^)]*\)", 'Promise.resolve()', t)
            t = t.replace('</body>', f'<script src="../pratonton.js" data-k="{k}"></script>\n</body>') if '</body>' in t else t + f'<script src="../pratonton.js" data-k="{k}"></script>'
            if 'noindex' not in t: t = t.replace('<head>', '<head><meta name="robots" content="noindex">', 1)
            os.makedirs(d, exist_ok=True); open(os.path.join(d, fs[(awal, u)]), 'w', encoding='utf-8').write(t)
    for l, rel in aset: os.makedirs(os.path.dirname(os.path.join(d, rel)) or d, exist_ok=True); shutil.copy(l, os.path.join(d, rel))
    return sorted(set(fs.values()))

def mysql(sql, db=''): subprocess.run(['mysql', '-uroot'] + ([db] if db else []), input=sql, text=True, check=True)
def sedia(k, tmp):
    """Pulangkan (docroot, env). Setiap kit disalin ke tmp, repo tidak disentuh."""
    akar = AKAR.get(k, '/'); d = os.path.join(tmp, akar.strip('/')) if akar != '/' else tmp; env = dict(os.environ)
    if k in php_sistem.sistem(): _, bad = php_sistem.bina(k, d); assert not bad, bad; return tmp, env
    shutil.copytree(os.path.join(R, 'php-kit', k), d, dirs_exist_ok=True); rd = lambda f: open(os.path.join(d, f), encoding='utf-8').read()
    u = "CREATE USER IF NOT EXISTS pratonton@'localhost' IDENTIFIED BY 'x'; CREATE USER IF NOT EXISTS pratonton@'127.0.0.1' IDENTIFIED BY 'x'; GRANT ALL ON *.* TO pratonton@'localhost'; GRANT ALL ON *.* TO pratonton@'127.0.0.1';"
    if k in ('starter', 'restoran'): mysql(u + f'DROP DATABASE IF EXISTS pv_{k}; CREATE DATABASE pv_{k} CHARACTER SET utf8mb4;')
    if k == 'starter': mysql(rd('database/install.sql'), 'pv_starter'); env.update(DB_HOST='127.0.0.1', DB_NAME='pv_starter', DB_USER='pratonton', DB_PASS='x')
    if k == 'restoran': mysql(rd('install.sql') + open(os.path.join(R, 'php-kit/sql/restoran-2-contoh-data.sql')).read(), 'pv_restoran'); env.update(DB_DSN='mysql:host=127.0.0.1;dbname=pv_restoran;charset=utf8mb4', DB_USER='pratonton', DB_PASS='x')
    if k == 'homestay': mysql(u + rd('database.sql')); f = os.path.join(d, 'config.php'); s = open(f).read().replace("'DB_HOST', 'localhost'", "'DB_HOST', '127.0.0.1'").replace("'DB_USER', 'root'", "'DB_USER', 'pratonton'").replace("'DB_PASS', ''", "'DB_PASS', 'x'"); open(f, 'w').write(s)
    if k == 'telegram-borang': shutil.copy(os.path.join(d, 'config.sample.php'), os.path.join(d, 'config.php'))
    return tmp, env
def masuk(k, P, U, ctx, tmp):
    """Pasang/log masuk; pulangkan halaman mula untuk paparan staf ([] jika laman awam sahaja)."""
    if k in php_sistem.sistem():
        P.goto(U); [P.fill(f'[name={a}]', v) for a, v in (('nama', 'Danish Hakim'), ('email', EMEL), ('pass', KATA), ('pass2', KATA))]; P.click('form button'); P.fill('[name=email]', EMEL); P.fill('[name=pass]', KATA); P.click('form button')
        assert 'login' not in P.url and 'pasang' not in P.url, P.url; return ['index.php']
    if k == 'homestay':
        P.goto(U + 'login.php'); P.fill('[name=email]', 'user@homestay.com'); P.fill('[name=password]', 'user123'); P.click('form[method=post] button[type=submit]')
        P.goto(U + 'admin/login.php'); P.fill('[name=email]', 'admin@homestay.com'); P.fill('[name=password]', 'admin123'); P.click('form button[type=submit]'); assert 'login' not in P.url, P.url; return ['admin/index.php', 'admin/bookings.php', 'admin/homestays.php', 'my_bookings.php']
    if k == 'restoran':
        P.goto(U + 'admin/login.php'); P.locator('input[type=text],input:not([type])').first.fill('admin'); P.fill('input[type=password]', 'tukar-kata-laluan-ini'); P.click('form button'); assert 'login' not in P.url, P.url; return ['admin/index.php']
    if k == 'starter':
        P.goto(U + 'register.php'); P.locator('form [name=nama]').fill('Danish Hakim'); P.locator('form [name=emel]').fill(EMEL); [e.fill(KATA) for e in P.locator('form input[type=password]').all()]; P.locator('form[method=post] button').last.click()
        if 'login' in P.url: P.locator('[name=emel]').fill(EMEL); P.locator('input[type=password]').fill(KATA); P.locator('form[method=post] button').last.click()
        mysql("INSERT INTO rekod (pengguna_id,tajuk,kategori,status,nota) VALUES (1,'Laman utama kedai','Reka bentuk','Selesai','Sudah diluluskan'),(1,'Borang tempahan','Pembangunan','Dalam Proses','Tunggu nombor telefon'),(1,'Gambar produk','Kandungan','Baru','20 keping');", 'pv_starter'); return ['rekod.php', 'index.php']
    if k == 'galeri-upload':
        from PIL import Image, ImageDraw
        for i, (a, c) in enumerate((('#0f766e', '#f97316'), ('#7c2d5a', '#fbbf24'), ('#1e3a5f', '#93c5fd'))):
            im = Image.new('RGB', (640, 480), a); g = ImageDraw.Draw(im); g.ellipse((380, 70, 500, 190), fill=c); g.polygon([(0, 480), (220, 200), (420, 480)], fill=c); g.polygon([(250, 480), (470, 280), (640, 480)], fill='#ffffff'); f = os.path.join(tmp, f'../gambar-{os.getpid()}-{i}.png'); im.save(f)
            P.goto(U); P.set_input_files('input[type=file]', f); P.locator('form[enctype] button').first.click(); P.wait_for_timeout(500); os.remove(f)
    return []

def main(ks):
    from PIL import Image
    os.makedirs(OUT, exist_ok=True); man = os.path.join(OUT, 'senarai.json'); M = json.load(open(man)) if os.path.exists(man) else {}
    with sync_playwright() as pw:
        b = pw.chromium.launch()
        for i, k in enumerate(ks):
            if k == 'gerak': M[k] = {'n': 9}; continue
            tmp = tempfile.mkdtemp(); root = os.path.join(tmp, 'www'); os.makedirs(root); akar = AKAR.get(k, '/'); docroot, env = sedia(k, root); port = 8950 + i
            p = subprocess.Popen(['php', '-S', f'127.0.0.1:{port}', '-t', docroot], env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8)
            try:
                asal = f'http://127.0.0.1:{port}'; ctx = b.new_context(viewport={'width': 1280, 'height': 800}); P = ctx.new_page(); P.on('dialog', lambda x: x.accept())
                staf = masuk(k, P, asal + akar, ctx, root); set_ = []; awam = S[k][6] + (['login.php'] if k in php_sistem.sistem() else [])
                if staf: set_.append(('', rangkak(ctx, asal, akar, staf, '', None, MAKS)))
                c2 = b.new_context(); set_.append(('awam-' if staf else '', rangkak(c2, asal, akar, awam, '', None, 25)))
                shutil.rmtree(os.path.join(OUT, k), ignore_errors=True); fs = tulis(k, asal, akar, docroot, set_)
                mula = fail(norm(urljoin(asal + akar, (staf or awam)[0])), akar, ''); aw = 'awam-' + fail(norm(urljoin(asal + akar, awam[0])), akar, '') if staf and S[k][6] else ''
                assert mula in fs and (not aw or aw in fs), (k, mula, aw, fs[:5])
                P.goto(asal + akar + ((aw and k in ('homestay', 'restoran') and awam or staf or awam)[0])); P.wait_for_timeout(700); P.screenshot(path='/tmp/pv.png'); Image.open('/tmp/pv.png').convert('RGB').resize((640, 400), Image.LANCZOS).save(os.path.join(OUT, k, 'thumb.jpg'), quality=82)
                M[k] = {'n': len(fs), 'mula': mula, 'awam': aw, 'log': 'awam-login.html' if 'awam-login.html' in fs else ''}; json.dump(M, open(man, 'w'), indent=1, sort_keys=True); print(k, M[k], flush=True)
            finally: p.terminate(); shutil.rmtree(tmp, ignore_errors=True)
        b.close()
    json.dump(M, open(man, 'w'), indent=1, sort_keys=True)
    assert set(M) >= set(S), ('belum dibina', set(S) - set(M))
    data = [dict(k=k, nama=n, ikon=ik, jenis=j, db=db, info=inf, templat=t, zip=f'php-sistem/dist/{k}-php.zip' if k in php_sistem.sistem() else f'php-kit/{k}-php-kit.zip', panduan=f"php-sistem/{k}/README.md" if k in php_sistem.sistem() else {'starter': 'php-kit/starter/README-PHP-KIT.md', 'korporat': 'php-kit/README.md', 'restoran': 'php-kit/README.md'}.get(k, f'php-kit/{k}/README.md'),
        thumb=f'templates/thumbs/{t}.jpg' if k in ('gerak', 'homestay') else f'pratonton/{k}/thumb.jpg', mula='templates/penuh-gerak.html' if k == 'gerak' else f"pratonton/{k}/{M[k]['mula']}", awam=f"pratonton/{k}/{M[k]['awam']}" if M[k].get('awam') else '', n=M[k]['n'], laman=k in ('homestay', 'restoran')) for k, (n, ik, j, db, inf, t, _) in S.items() if k in M]
    for x in data: assert os.path.isfile(os.path.join(R, x['zip'])) and os.path.isfile(os.path.join(R, x['panduan'])), x
    open(os.path.join(R, 'js/sistem-php-data.js'), 'w', encoding='utf-8').write('/* Dijana oleh tools/php_pratonton.py. Jangan edit. */\nwindow.SISTEM_PHP = ' + json.dumps(data, ensure_ascii=False, indent=0) + ';\n')
if __name__ == '__main__': main(sys.argv[1:] or list(S))
