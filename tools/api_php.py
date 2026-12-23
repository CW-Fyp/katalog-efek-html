#!/usr/bin/env python3
"""8 contoh PHP dalam tools/api-php/: jalankan pada pelayan PHP sebenar, semak jawapan, kemudian jana js/api-php-data.js
(dikongsi oleh belajar-api-baik.html dan Komponen salin). Guna: python3 tools/api_php.py [--semak]  (--semak = uji sahaja)"""
import http.client, json, os, re, shutil, socket, subprocess, sys, tempfile, time
from concurrent.futures import ThreadPoolExecutor
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); S = os.path.join(R, 'tools/api-php')
TAJUK = {1: ('API: satu nama, empat tindakan', 'GET, POST, PUT dan DELETE untuk satu jadual produk.'), 2: ('API: bayar sekali sahaja', 'Idempotency-Key menghalang bayaran berganda.'),
         3: ('API: halaman offset dan cursor', 'Pulangkan senarai panjang sedikit demi sedikit.'), 4: ('API: tapis dan susun', 'Lajur susunan disemak dengan senarai dibenarkan.'),
         5: ('API: laluan bersarang', 'Item hanya dibaca jika milik troli itu.'), 6: ('API: had permintaan (429)', '5 permintaan setiap 10 saat bagi setiap IP.'),
         7: ('API: versi v1 dan v2', 'Bentuk lama kekal, bentuk baharu di sebelahnya.'), 8: ('API: token, 401 dan 403', 'Semak siapa dahulu, kemudian semak hak akses.')}
T = tempfile.mkdtemp(); fail = sorted(f for f in os.listdir(S) if f.endswith('.php')); gagal = []
def ok(c, m):
    if not c: gagal.append(m); print(' GAGAL ', m)
for f in fail:
    shutil.copy(os.path.join(S, f), T); r = subprocess.run(['php', '-l', os.path.join(T, f)], capture_output=True, text=True); ok(r.returncode == 0, f + r.stdout)
s = socket.socket(); s.bind(('127.0.0.1', 0)); PORT = s.getsockname()[1]; s.close()
P = subprocess.Popen(['php', '-d', 'display_errors=1', '-d', 'error_reporting=-1', '-S', f'127.0.0.1:{PORT}', '-t', T], env={**os.environ, 'PHP_CLI_SERVER_WORKERS': '6'}, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
LOG = {}
def minta(n, k, laluan='', badan=None, h=None, log=True):
    f = next(x for x in fail if x.startswith(f'{n}-')); c = http.client.HTTPConnection('127.0.0.1', PORT, timeout=10); c.request(k, '/' + f + laluan, json.dumps(badan) if badan is not None else None, h or {})
    r = c.getresponse(); t = r.read().decode(); ok('<b>' not in t and 'Warning' not in t, f'{f} amaran PHP: {t[:200]}')
    if log: LOG.setdefault(n, []).append(f'{k} {f}{laluan}' + ''.join(f'\n{a}: {b}' for a, b in (h or {}).items()) + (f'\n{json.dumps(badan, ensure_ascii=False)}' if badan is not None else '') + f'\n→ {r.status} {t}'.rstrip())
    return r.status, (json.loads(t) if t else None), r.headers
try:
    for _ in range(50):
        try: socket.create_connection(('127.0.0.1', PORT), .2).close(); break
        except OSError: time.sleep(.1)
    # 1
    k, d, _ = minta(1, 'GET', log=False); ok(k == 200 and len(d) == 7, '1 senarai')
    k, d, _ = minta(1, 'GET', '/3'); ok((k, d['nama']) == (200, 'Kasut'), '1 baca')
    k, d, _ = minta(1, 'POST', '', {'nama': "Tali'; DROP TABLE produk;--", 'harga_sen': 1200}, log=False); ok(k == 201, '1 buat'); n = d['id']
    ok(minta(1, 'GET', f'/{n}', log=False)[1]['nama'].startswith("Tali'"), '1 suntikan jadi teks biasa')
    k, d, _ = minta(1, 'PUT', f'/{n}', {'nama': 'Tali', 'harga_sen': 1300}); ok((k, d['nama']) == (200, 'Tali'), '1 kemas kini')
    ok(minta(1, 'DELETE', f'/{n}')[0] == 204, '1 padam'); ok(minta(1, 'GET', f'/{n}', log=False)[0] == 404, '1 sudah tiada'); ok(minta(1, 'POST', '', {}, log=False)[0] == 422, '1 kosong'); ok(minta(1, 'PATCH', log=False)[0] == 405, '1 405')
    ok(minta(1, 'POST', '', {'nama': ['x'], 'harga_sen': 1}, log=False)[0] == 422, '1 jenis salah')
    # 2
    H = {'Idempotency-Key': 'bayar-0001'}
    a = minta(2, 'POST', '', {'jumlah_sen': 2500}, H); b = minta(2, 'POST', '', {'jumlah_sen': 2500}, H); ok((a[0], b[0], a[1]['bayaran'] == b[1]['bayaran'], b[1]['ulangan']) == (201, 200, True, True), '2 sekali')
    ok(minta(2, 'POST', '', {'jumlah_sen': 9900}, H, log=False)[0] == 422, '2 jumlah lain'); ok(minta(2, 'POST', '', {'jumlah_sen': 1}, log=False)[0] == 400, '2 tanpa kunci'); ok(minta(2, 'POST', '', {'jumlah_sen': -5}, {'Idempotency-Key': 'bayar-0002'}, log=False)[0] == 422, '2 negatif')
    with ThreadPoolExecutor(6) as X: z = list(X.map(lambda _: minta(2, 'POST', '', {'jumlah_sen': 700}, {'Idempotency-Key': 'serentak-1'}, log=False), range(12)))
    ok(sum(x[0] == 201 for x in z) == 1 and len({x[1]['bayaran'] for x in z}) == 1, f'2 serentak {[x[0] for x in z]}')
    # 3
    k, d, _ = minta(3, 'GET', '?had=3&langkau=3'); ok([x['id'] for x in d['data']] == [4, 5, 6] and d['seterusnya'] == 'langkau=6', '3 offset')
    k, d, _ = minta(3, 'GET', '?had=3&selepas=3'); ok([x['id'] for x in d['data']] == [4, 5, 6] and d['seterusnya'] == 'selepas=6', '3 cursor')
    ok(minta(3, 'GET', '?had=3&selepas=6', log=False)[1]['seterusnya'] is None, '3 akhir'); ok(len(minta(3, 'GET', '?had=9999&langkau=0', log=False)[1]['data']) == 7, '3 had besar'); ok(minta(3, 'GET', '?had=3&selepas=99', log=False)[1] == {'data': [], 'seterusnya': None}, '3 kosong')
    # 4
    k, d, _ = minta(4, 'GET', '?saiz=10&susun=-tarikh'); ok([x['nama'] for x in d] == ['Selipar', 'Jaket', 'Kasut', 'Baju'], '4 tapis susun')
    ok(minta(4, 'GET', '?susun=harga', log=False)[1][0]['nama'] == 'Stokin', '4 harga'); ok(minta(4, 'GET', '?susun=id;DROP%20TABLE%20produk')[0] == 400, '4 lajur haram'); ok(minta(4, 'GET', '?susun[]=x', log=False)[0] == 200, '4 tatasusunan')
    # 5
    ok(minta(5, 'GET', '/carts/123/items/321')[1]['nama'] == 'Baju', '5 betul'); ok(minta(5, 'GET', '/carts/123/items/400')[0] == 404, '5 troli lain'); ok(len(minta(5, 'GET', '/carts/123/items', log=False)[1]) == 2, '5 senarai'); ok(minta(5, 'GET', '/carts/x', log=False)[0] == 404, '5 laluan')
    # 6
    while time.time() % 10 > 6: time.sleep(.2)
    z = [minta(6, 'GET', log=i in (0, 5)) for i in range(7)]; ok([x[0] for x in z] == [200] * 5 + [429] * 2, f'6 had {[x[0] for x in z]}'); ok(1 <= int(z[5][2]['Retry-After']) <= 10, '6 Retry-After')
    time.sleep(int(z[6][2]['Retry-After']) + .3); ok(minta(6, 'GET', log=False)[0] == 200, '6 pulih')
    # 7
    ok(minta(7, 'GET', '/v1/users/7')[1] == {'name': 'Aina Rahman'}, '7 v1'); ok(minta(7, 'GET', '/v2/users/7')[1] == {'first': 'Aina', 'last': 'Rahman'}, '7 v2'); ok(minta(7, 'GET', '/v3/users/7', log=False)[0] == 404, '7 v3'); ok(minta(7, 'GET', '/v1/users/99', log=False)[0] == 404, '7 tiada')
    # 8
    A = {'Authorization': 'Bearer token-contoh-aina'}
    ok(minta(8, 'GET', '/orders/1')[0] == 401, '8 tanpa token'); ok(minta(8, 'GET', '/orders/1', None, {'Authorization': 'Bearer palsu'}, log=False)[0] == 401, '8 token palsu')
    ok(minta(8, 'GET', '/orders/1', None, A)[1]['barang'] == 'Baju', '8 milik sendiri'); ok(minta(8, 'GET', '/orders/2', None, A)[0] == 403, '8 milik orang'); ok(minta(8, 'GET', '/orders/9', None, A, log=False)[0] == 404, '8 tiada')
finally: P.terminate(); shutil.rmtree(T, ignore_errors=True)
baca = lambda f: open(os.path.join(S, f), encoding='utf8').read().rstrip()
D = {'mula': baca('mula.php'), 'item': [{'f': f, 'n': TAJUK[int(f[0])][0], 'd': TAJUK[int(f[0])][1], 'kod': baca(f), 'hasil': '\n\n'.join(LOG[int(f[0])])} for f in fail if f != 'mula.php']}
js = '/* DIJANA oleh tools/api_php.py daripada tools/api-php/*.php (semua dijalankan pada PHP sebenar). Jangan edit terus. */\nwindow.API_PHP = ' + json.dumps(D, ensure_ascii=False, indent=1).replace('</', '<\\/') + ';\n'
o = os.path.join(R, 'js/api-php-data.js')
if '--semak' in sys.argv: ok(os.path.exists(o) and open(o, encoding='utf8').read() == js or print('nota: hasil berubah (jalankan tanpa --semak)') is None, 'data')
elif not gagal: open(o, 'w', encoding='utf8').write(js)
print(f'API PHP: {len(fail)} fail,', 'GAGAL ' + str(gagal) if gagal else 'OK'); sys.exit(bool(gagal))
