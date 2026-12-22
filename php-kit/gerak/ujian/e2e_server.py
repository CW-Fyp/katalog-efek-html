"""Ujian mod server dari hujung ke hujung. PADAM semua data dalam pangkalan data yang diberi.
   GERAK_DB=gerak_ujian GERAK_DBU=gerak GERAK_DBP=... python3 ujian/e2e_server.py"""
import json, os, secrets, shutil, subprocess, sys, tempfile, time, socket
from playwright.sync_api import sync_playwright

SINI = os.path.dirname(os.path.abspath(__file__)); ASAL = os.path.dirname(SINI)
DB, DBU, DBP = (os.environ[k] for k in ('GERAK_DB', 'GERAK_DBU', 'GERAK_DBP'))
PW = secrets.token_urlsafe(12)
ok = []; gagal = []
def semak(nama, syarat, info=''):
    (ok if syarat else gagal).append(nama); print(('  lulus ' if syarat else '  GAGAL ') + nama + ('' if syarat else f'  -> {info}'))
def sql(q): return subprocess.run(['mysql', '-N', '-B', f'-u{DBU}', f'-p{DBP}', DB, '-e', q], capture_output=True, text=True, check=True).stdout.strip()

for t in ('hab', 'rider', 'pelanggan', 'pesanan', 'bayaran', 'sejarah', 'minggu', 'tetapan', 'pengguna', 'cubaan'): sql(f'DROP TABLE IF EXISTS {t}')
dir_ = tempfile.mkdtemp(); srv = os.path.join(dir_, 'app')
shutil.copytree(ASAL, srv, ignore=shutil.ignore_patterns('config.php', 'gambar'))
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
log = open(os.path.join(dir_, 'php.log'), 'w')
php = subprocess.Popen(['php', '-S', f'127.0.0.1:{port}', '-t', srv], stdout=log, stderr=log, env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '4', 'GERAK_UJIAN': '1'}, start_new_session=True)
B = f'http://127.0.0.1:{port}/'; time.sleep(1)

ralat = []
def pantau(g): g.on('pageerror', lambda e: ralat.append(e.stack or str(e)))
def api(g, a, body=None, token=True):
    return g.evaluate('''async ([a, body, token]) => {
      const j0 = await (await fetch('api.php?a=keadaan')).json();
      const r = await fetch('api.php?a=' + a, body === null ? {} : {method: 'POST', headers: {'Content-Type': 'application/json', 'X-CSRF': token ? j0.csrf : 'salah'}, body: JSON.stringify(body)});
      return {kod: r.status, j: await r.json()}; }''', [a, body, token])
def keadaan(g): return api(g, 'keadaan')['j']
def uji_enjin(nama):
    # tutup dahulu semua halaman yang membaca server, supaya ujian enjin tidak berebut kunci
    for c in br.contexts:
        for pg in c.pages: pg.goto('about:blank')
    r = subprocess.run(['php', os.path.join(srv, 'ujian', 'enjin_test.php')], capture_output=True, text=True, timeout=300)
    semak(f'enjin PHP 3 hari simulasi konsisten ({nama}): ' + r.stdout.splitlines()[0] if r.stdout else nama, r.returncode == 0, (r.stdout + r.stderr)[-800:])
def masuk(ctx, nama, kata=PW):
    g = ctx.new_page(); pantau(g); g.goto(B + 'login.php'); g.fill('[name=login]', nama); g.fill('[name=kata]', kata); g.click('button.hot'); g.wait_for_load_state(); return g

try:
  with sync_playwright() as p:
    br = p.chromium.launch(args=['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    A = br.new_context(viewport={'width': 1440, 'height': 900}); g = A.new_page(); pantau(g)

    print('Pemasangan')
    g.goto(B); semak('belum dipasang dibawa ke pemasang', g.url.endswith('pasang.php'), g.url)
    for n, v in [('db', DB), ('user', DBU), ('pass', DBP), ('nama', 'Pentadbir'), ('login', 'admin'), ('kata', 'pendek')]: g.fill(f'[name={n}]', v)
    g.click('button.hot'); semak('kata laluan pendek ditolak', '8 aksara' in g.inner_text('main'))
    g.fill('[name=pass]', DBP); g.fill('[name=kata]', PW); g.click('button.hot'); g.wait_for_selector('.mapc canvas', timeout=40000); g.wait_for_timeout(2500)
    semak('data awal masuk ke MySQL', int(sql('SELECT COUNT(*) FROM rider')) == 44 and int(sql('SELECT COUNT(*) FROM pelanggan')) == 260 and int(sql('SELECT COUNT(*) FROM sejarah')) == 180)
    semak('kata laluan disimpan sebagai hash', sql('SELECT hash FROM pengguna').startswith('$') and PW not in sql('SELECT hash FROM pengguna'))
    g.goto(B + 'pasang.php'); semak('pemasang terkunci selepas dipasang', 'pasang' not in g.url, g.url)

    print('Data kekal')
    g.goto(B + '#/pesanan'); g.wait_for_selector('.ocard')
    g.click('[data-act=new]'); g.fill('[data-in="f.name"]', 'Ujian Kekal'); g.select_option('[data-ch="f.area"]', 'kota'); g.click('[data-act="fq:telur:1"]'); g.click('[data-act=fsend]')
    g.wait_for_selector('.toast'); oid = sql("SELECT id FROM pesanan WHERE name='Ujian Kekal'")
    semak('pesanan baru tersimpan dalam DB', oid.startswith('GK-'), oid)
    g.reload(); g.wait_for_selector('.ocard'); g.fill('[data-in=oq]', 'Ujian Kekal'); g.wait_for_timeout(800)
    semak('pesanan masih ada selepas muat semula', oid in g.inner_text('#main'))
    api(g, 'tetapan', {'promise': 25, 'demo': False}); g.reload(); g.wait_for_selector('.ocard'); k = keadaan(g)
    semak('tetapan kekal di server', k['promise'] == 25 and k['demo'] is False)
    g.goto(B + '#/tetapan'); g.wait_for_selector('[data-in="s.promise"]'); semak('tetapan tunjuk peratus tepat masa', 'tepat masa' in g.inner_text('#main'))
    n0 = int(sql('SELECT COUNT(*) FROM pesanan')); g.wait_for_timeout(5000); keadaan(g)
    semak('pesanan contoh ditutup: tiada pesanan rekaan baru', int(sql('SELECT COUNT(*) FROM pesanan')) == n0)
    t0 = keadaan(g)['t']; g.wait_for_timeout(3000); t1 = keadaan(g)['t']
    semak('masa server bergerak', t1 > t0, (t0, t1))

    uji_enjin('bandar rekaan'); g.goto(B); g.wait_for_selector('#main h1'); api(g, 'tetapan', {'demo': False, 'speed': 20})

    ms, kb = g.evaluate('''async () => { const j = await (await fetch('api.php?a=keadaan')).json(), t = performance.now(); const r = await fetch('api.php?a=keadaan&v=' + j.ver); const x = await r.text(); return [Math.round(performance.now() - t), Math.round(x.length / 1024)]; }''')
    print(f'  bacaan berkala: {ms} ms, {kb} KB'); semak('bacaan berkala bawah 1 saat', ms < 1000, ms)

    print('Keselamatan')
    semak('POST tanpa token CSRF ditolak', api(g, 'tetapan', {'promise': 30}, token=False)['kod'] == 403)
    anon = br.new_context().new_page(); anon.goto(B + 'login.php')
    r = anon.evaluate("async () => (await fetch('api.php?a=keadaan')).status"); semak('API tanpa log masuk = 401', r == 401, r)
    anon.goto(B); semak('halaman utama minta log masuk', anon.url.endswith('login.php'))
    for i in range(6):
        anon.fill('[name=login]', 'admin'); anon.fill('[name=kata]', 'salah-salah'); anon.click('button.hot'); anon.wait_for_load_state()
    semak('had cubaan log masuk', 'Terlalu banyak' in anon.inner_text('main'), anon.inner_text('main'))
    sql('DELETE FROM cubaan')
    r = api(g, 'pesanan_baru', {'name': '<img src=x onerror=window.xss=1>', 'area': 'kota', 'lines': [{'id': 'roti', 'q': 1}]}); g.wait_for_timeout(2500)
    semak('nama berbahaya dipaparkan sebagai teks', r['kod'] == 200 and not g.evaluate('window.xss') and g.locator('#main img').count() == 0)

    print('Akaun dan peranan')
    k = keadaan(g); rider = next(x for x in k['riders'] if x['hub'] == 'KTL' and x['on'])
    for u in [{'login': 'hab.ktl', 'peranan': 'hab', 'hub': 'KTL'}, {'login': 'rider1', 'peranan': 'rider', 'rider': rider['id']}]:
        semak(f"admin tambah akaun {u['peranan']}", api(g, 'pengguna_tambah', {**u, 'kata': PW, 'nama': u['login']})['kod'] == 200)
    g.goto(B + '#/tetapan'); g.reload(); g.wait_for_selector('#u-login')
    g.fill('#u-nama', 'Borang'); g.fill('#u-login', 'hab.psb'); g.fill('#u-kata', PW); g.select_option('#u-hub', 'PSB'); g.wait_for_timeout(1300)
    semak('borang akaun tidak dipadam oleh kemas kini berkala', g.input_value('#u-login') == 'hab.psb' and g.input_value('#u-hub') == 'PSB')
    g.click('[data-act=utambah]'); g.wait_for_selector('text=Akaun ditambah')
    semak('tambah akaun melalui borang', sql("SELECT peranan,hub FROM pengguna WHERE login='hab.psb'") == 'hab\tPSB')

    H = br.new_context(viewport={'width': 1280, 'height': 800}); h = masuk(H, 'hab.ktl'); h.wait_for_selector('.mapc canvas'); k = keadaan(h)
    semak('staf hab hanya terima data habnya', {x['id'] for x in k['hubs']} == {'KTL'} and {o['hub'] for o in k['orders'] + k['done']} <= {'KTL'} and {x['hub'] for x in k['riders']} == {'KTL'})
    semak('staf hab tidak terima pelanggan atau bayaran', k['payouts'] == [] and k.get('statik', {}).get('customers') == [])
    semak('menu staf hab tiada bayaran/analitik', h.locator('#rail a[href="#/bayaran"], #rail a[href="#/analitik"]').count() == 0)
    semak('staf hab tiada butang pesanan baru', not h.locator('[data-act=new]').is_visible())
    lain = sql("SELECT id FROM pesanan WHERE hub<>'KTL' AND state<>'done' LIMIT 1")
    semak('staf hab tidak boleh sentuh pesanan hab lain', bool(lain) and api(h, 'terima', {'id': lain})['kod'] == 403, lain)
    semak('staf hab tidak boleh tutup hab lain', api(h, 'hab_buka', {'id': 'PSB', 'open': False})['kod'] == 403)
    semak('staf hab tidak boleh ubah tetapan / bayaran / akaun', all(api(h, a, b)['kod'] == 403 for a, b in [('tetapan', {'promise': 40}), ('bayar', {'ids': ['B301']}), ('pengguna_tambah', {}), ('peta', {'roads': []})]))
    h.goto(B + '#/bayaran'); h.wait_for_timeout(600); semak('alamat halaman admin jatuh ke utama', 'Upah rider' not in h.inner_text('#main'))
    h.goto(B + '#/hab'); h.wait_for_selector('[data-act^="restock:"], [data-act^="hopen:"]')
    before = sql("SELECT open FROM hab WHERE id='KTL'"); h.click('[data-act="hopen:KTL"]'); h.wait_for_timeout(1200)
    semak('staf hab boleh tutup habnya', before == '1' and sql("SELECT open FROM hab WHERE id='KTL'") == '0'); h.click('[data-act="hopen:KTL"]'); h.wait_for_timeout(1200)

    print('Rider dan seret kad')
    # pesanan hab KTL, diterima melalui seret tetikus, diberi kepada rider ujian
    r = api(g, 'pesanan_baru', {'name': 'Seret Tetikus', 'area': 'kota', 'lines': [{'id': 'roti', 'q': 1}]}); sid = r['j']['order']['id']
    shub = sql(f"SELECT hub FROM pesanan WHERE id='{sid}'")
    semak('pesanan kawasan Kota Lama pergi ke hab KTL', shub == 'KTL', shub)
    semak('tanpa pesanan contoh, pesanan menunggu diterima', sql(f"SELECT state FROM pesanan WHERE id='{sid}'") == 'new')
    api(g, 'tetapan', {'auto': False})
    def seret(pg, pid, col):
        a = pg.locator(f'.ocard[data-id="{pid}"]'); a.scroll_into_view_if_needed(); s1 = a.bounding_box(); s2 = pg.locator(f'.bcol[data-col={col}] header').bounding_box()
        pg.mouse.move(s1['x'] + 60, s1['y'] + 16); pg.mouse.down(); pg.mouse.move(s1['x'] + 90, s1['y'] + 30, steps=4); pg.mouse.move(s2['x'] + 40, s2['y'] + 20, steps=10); pg.mouse.up(); pg.wait_for_timeout(1500)
    h.goto(B + '#/pesanan'); h.wait_for_selector(f'.ocard[data-id="{sid}"]'); seret(h, sid, 'packing')
    semak('seret tetikus: Baharu ke Dibungkus', sql(f"SELECT state FROM pesanan WHERE id='{sid}'") in ('packing', 'ready'))
    semak('seret tidak membuka laci pesanan', not h.evaluate("document.querySelector('#dlg').open"))

    # telefon: tekan lama lalu seret
    r = api(g, 'pesanan_baru', {'name': 'Seret Jari', 'area': 'kota', 'lines': [{'id': 'roti', 'q': 1}]}); jid = r['j']['order']['id']
    T = br.new_context(**p.devices['Pixel 7']); t = masuk(T, 'hab.ktl'); t.goto(B + '#/pesanan'); t.wait_for_selector(f'.ocard[data-id="{jid}"]'); cdp = T.new_cdp_session(t)
    def sentuh(jenis, x=0, y=0): cdp.send('Input.dispatchTouchEvent', {'type': jenis, 'touchPoints': [] if jenis == 'touchEnd' else [{'x': x, 'y': y}]})
    def tengah():
        a = t.locator(f'.ocard[data-id="{jid}"]'); a.evaluate("e => e.scrollIntoView({block: 'center'})"); t.wait_for_timeout(200); b = a.bounding_box(); return b['x'] + b['width'] / 2, b['y'] + 16
    x, y = tengah(); y0 = t.evaluate('scrollY + document.querySelector(".bcol .bl").scrollTop')
    sentuh('touchStart', x, y)
    for i in range(1, 9): sentuh('touchMove', x, y - i * 22); t.wait_for_timeout(16)
    sentuh('touchEnd'); t.wait_for_timeout(900)
    semak('leret biasa di telefon tidak mengangkat kad', t.locator('.ocard.ghost').count() == 0 and sql(f"SELECT state FROM pesanan WHERE id='{jid}'") == 'new')
    x, y = tengah(); sentuh('touchStart', x, y); t.wait_for_timeout(450)
    semak('tekan lama mengangkat kad', t.locator('.ocard.ghost').count() == 1)
    vw = t.viewport_size['width']
    for i in range(40):   # tahan di tepi kanan supaya papan menatal ke lajur sebelah
        sentuh('touchMove', vw - 12, y + (i % 2)); t.wait_for_timeout(40)
        b = t.locator('.bcol[data-col=packing]').bounding_box()
        if b['x'] < vw - 150: break
    sentuh('touchMove', max(b['x'] + 30, 40), y); t.wait_for_timeout(150); t.screenshot(path=os.path.join(dir_, 'seret.png')); sentuh('touchEnd'); t.wait_for_timeout(1600)
    semak('seret jari: Baharu ke Dibungkus', sql(f"SELECT state FROM pesanan WHERE id='{jid}'") in ('packing', 'ready'), sql(f"SELECT state FROM pesanan WHERE id='{jid}'"))
    semak('bayang kad dibuang selepas lepas', t.locator('.ocard.ghost').count() == 0)

    api(g, 'syif', {'id': rider['id'], 'on': True}); g.wait_for_timeout(300)
    sql(f"DELETE FROM pesanan WHERE rider='{rider['id']}' AND state<>'done'")
    sql(f"UPDATE rider SET state='hub', `order`=NULL, path=NULL, d=0, bat=90, `on`=1, ending=0 WHERE id='{rider['id']}'")
    r = api(g, 'hantar', {'id': sid, 'rider': rider['id']}); semak('admin beri pesanan kepada rider', r['kod'] == 200, r)
    R = br.new_context(**p.devices['Pixel 7']); m = masuk(R, 'rider1'); m.wait_for_selector('.tugas'); k = keadaan(m)
    semak('rider hanya terima data sendiri', [x['id'] for x in k['riders']] == [rider['id']] and {o['rider'] for o in k['orders'] + k['done']} <= {rider['id']} and k['feed'] == [] and k['statik']['history'] == [])
    semak('rider nampak tugasannya', sid in m.inner_text('#main'), m.inner_text('#main')[:200])
    semak('rider tidak boleh terima/hantar pesanan', api(m, 'terima', {'id': jid})['kod'] == 403 and api(m, 'hantar', {'id': jid})['kod'] == 403)
    semak('rider tidak boleh tanda pesanan orang lain', api(m, 'sampai', {'id': lain})['kod'] == 403)
    api(g, 'tetapan', {'speed': 60}); sql(f"UPDATE rider SET d=999 WHERE id='{rider['id']}'"); m.wait_for_timeout(4500)
    semak('tiba di rumah: tunggu pengesahan rider', sql(f"SELECT state FROM pesanan WHERE id='{sid}'") == 'way')
    m.screenshot(path=os.path.join(dir_, 'rider.png'))
    m.click(f'[data-act="deliver:{sid}"]'); m.wait_for_timeout(1500)
    semak('rider sahkan sampai', sql(f"SELECT state FROM pesanan WHERE id='{sid}'") == 'done')
    m.click('[data-act^="shift:"]'); m.wait_for_timeout(1200)
    semak('rider tamat syif sendiri', sql(f"SELECT CONCAT(`on`,ending) FROM rider WHERE id='{rider['id']}'") in ('00', '11'))
    uid = sql("SELECT id FROM pengguna WHERE login='rider1'"); api(g, 'pengguna_buang', {'id': uid})
    semak('akaun dibuang hilang akses serta-merta', m.evaluate("async () => (await fetch('api.php?a=keadaan')).status") == 401)

    print('Peta sebenar (data contoh)')
    api(g, 'tetapan', {'demo': True, 'auto': True, 'speed': 20})
    g.goto(B + '#/tetapan'); g.reload(); g.wait_for_selector('#p-koord'); g.fill('#p-koord', 'abc'); g.click('[data-act=pmuat]')
    semak('koordinat salah ditolak', 'Isi koordinat' in g.inner_text('#p-msg'))
    fixture = open(os.path.join(SINI, 'peta-contoh.json')).read(); permintaan = []
    def palsu(route): permintaan.append(route.request.post_data); route.fulfill(status=200, body=fixture, headers={'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json'})
    g.route('https://overpass-api.de/**', palsu)
    g.fill('#p-nama', 'Kawasan Contoh'); g.fill('#p-koord', '3.0000, 101.5000')
    with g.expect_navigation(timeout=40000): g.click('[data-act=pmuat]')
    g.wait_for_selector('#p-koord'); g.wait_for_timeout(1500)
    semak('pertanyaan Overpass mengandungi koordinat dan jejari', permintaan and 'around%3A1200%2C3%2C101.5' in permintaan[0], permintaan[:1])
    k = keadaan(g)
    semak('nama kawasan baharu', k['statik']['bandar'] == 'Kawasan Contoh' and len(k['statik']['kawasan']) == 4)
    g.wait_for_timeout(6000); k = keadaan(g)
    nodes = {tuple(n) for n in json.loads(sql("SELECT v FROM tetapan WHERE k='graf'"))['pos']}
    laluan = [o['path'] for o in k['orders']]
    semak('pesanan baharu dijana di peta sebenar', len(laluan) > 0)
    semak('setiap laluan ikut nod jalan sebenar', all((q['x'], q['z']) in nodes for l in laluan for q in l['p']))
    semak('hab berada di atas jalan', all((x['x'], x['z']) in nodes for x in k['hubs']))
    api(g, 'tetapan', {'speed': 60})
    for _ in range(30):
        k = keadaan(g); jalan = [x for x in k['riders'] if x['state'] == 'deliver']
        if jalan: break
        g.wait_for_timeout(1000)
    semak('rider bergerak di peta sebenar', jalan and all((q['x'], q['z']) in nodes for x in jalan for q in x['path']['p']))
    g.goto(B + '#/peta'); g.wait_for_selector('.map-labels .osm'); g.wait_for_timeout(3500); g.screenshot(path=os.path.join(dir_, 'peta-sebenar.png'))
    semak('atribusi OpenStreetMap dipaparkan', 'OpenStreetMap' in g.inner_text('.map-labels'))
    g.goto(B + '#/pusat'); g.wait_for_timeout(2500); g.screenshot(path=os.path.join(dir_, 'pusat-sebenar.png'))
    g.click('[data-act=new]'); g.fill('[data-in="f.name"]', 'Jalan Sebenar'); g.select_option('[data-ch="f.area"]', 'k0'); g.click('[data-act="fq:roti:1"]'); g.click('[data-act=fsend]'); g.wait_for_timeout(1500)
    semak('borang pesanan berfungsi di peta sebenar', sql("SELECT COUNT(*) FROM pesanan WHERE name='Jalan Sebenar'") == '1')
    g.goto(B + '#/tetapan'); g.wait_for_selector('#p-fail')
    with g.expect_navigation(timeout=40000): g.set_input_files('#p-fail', os.path.join(SINI, 'peta-contoh.json'))
    g.wait_for_selector('#p-koord'); semak('muat naik fail Overpass', keadaan(g)['statik']['geo'] is not None)

    uji_enjin('peta sebenar'); g.goto(B); g.wait_for_selector('#main h1')

    print('Telefon dan log keluar')
    t.goto(B + '#/pusat'); t.reload(); t.wait_for_selector('.mapc canvas'); t.wait_for_timeout(1500)
    for hal in ['pusat', 'peta', 'pesanan', 'rider', 'hab']:
        t.goto(B + '#/' + hal); t.wait_for_timeout(500)
        semak(f'telefon {hal}: tiada limpahan', t.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'))
    g.goto(B + '#/tetapan'); g.click('[data-act=keluar]'); g.wait_for_url('**/login.php'); g.goto(B); semak('log keluar', g.url.endswith('login.php'))
    semak('tiada ralat JavaScript', not ralat, ralat[:4])
    br.close()
finally:
    os.killpg(php.pid, 15)
    teks = open(os.path.join(dir_, 'php.log')).read()
    buruk = [l for l in teks.splitlines() if 'PHP Warning' in l or 'PHP Fatal' in l or 'PHP Deprecated' in l or 'PHP Notice' in l or '[500]' in l]
    semak('log PHP bersih', not buruk, buruk[:5])
    print(f'\n{len(ok)} lulus, {len(gagal)} gagal. Gambar: {dir_}')
sys.exit(1 if gagal else 0)
