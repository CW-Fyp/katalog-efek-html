"""SEO & SMO: setiap halaman ada tajuk/huraian unik, canonical, gambar kongsi yang wujud, JSON-LD sah, dan pautan dari laman utama."""
import glob, html, json, os, re, sys
from PIL import Image
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); os.chdir(R); B = 'https://kataloghtml.unisoc.cc/'
bad = []; T, D = {}, {}; ok = lambda c, m: c or bad.append(m)
utama = set(re.findall(r'href="([\w-]+\.html)', open('index.html', encoding='utf8').read())); peta = open('sitemap.xml').read()
for f in sorted(glob.glob('*.html')):
    s = open(f, encoding='utf8').read(); h = s[:s.index('</head>')]
    if f == '404.html': ok('noindex' in h, '404 mesti noindex'); continue
    u = B + ('' if f == 'index.html' else f); m = lambda k: [html.unescape(x) for x in re.findall(r'<meta (?:property|name)="%s" content="([^"]*)"' % k, h)]
    for k in ('description', 'og:title', 'og:description', 'og:image', 'og:url', 'og:type', 'twitter:card', 'twitter:image', 'robots'): ok(len(m(k)) == 1, f'{f} {k} x{len(m(k))}')
    t = re.search(r'<title>(.*?)</title>', h, re.S)[1]; d = m('description')[0]
    ok(t not in T, f'{f} tajuk sama {T.get(t)}'); ok(d not in D, f'{f} huraian sama {D.get(d)}'); T[t] = D[d] = f
    ok(f'<link rel="canonical" href="{u}">' in h and h.count('rel="canonical"') == 1 and m('og:url') == [u], f + ' canonical'); ok(f'<loc>{u}</loc>' in peta, f + ' tiada dalam sitemap')
    g = m('og:image')[0].replace(B, ''); ok(os.path.isfile(g) and Image.open(g).size == (1200, 630) and os.path.getsize(g) < 300_000, f'{f} gambar kongsi {g}')
    ok(re.fullmatch(r'20\d\d-\d\d-\d\d', json.loads(re.search(r'ld\+json">(.*?)</script>', h, re.S)[1]).get('dateModified', '')), f + ' dateModified'); ok('github.io' not in h, f + ' alamat lama dalam <head>')
    if f.startswith('direktori-'): ok(s.split('<!--statik-->')[1].split('<!--/statik-->')[0].count('<li>') >= 30, f + ' senarai statik')
    for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S): json.loads(j)
    ok(f == 'index.html' or f in utama, f + ' tiada pautan dari laman utama')
ok('google-site-verification' in open('index.html').read(), 'tag pengesahan Google hilang'); ok(B + 'sitemap.xml' in open('robots.txt').read(), 'robots')
K = re.search(r"KUNCI = '(\w+)'", open('tools/indexnow.py').read())[1]; ok(open(K + '.txt').read() == K, 'kunci IndexNow')
sys.path.insert(0, 'tools'); import indexnow as N; x = '<loc>a</loc><lastmod>1</lastmod><loc>b</loc><lastmod>1</lastmod>'
ok(N.berubah(x, x) == [] and N.berubah(x, x.replace('<loc>b</loc><lastmod>1', '<loc>b</loc><lastmod>0')) == ['b'] and N.berubah(x, '') == ['a', 'b'], 'indexnow berubah')
B = iter([(200, '<html>sekatan'), (200, x)]); ok(N.tunggu(x, lambda n: next(B), 3, 0), 'indexnow tunggu berjaya selepas isi lain')
C = []; ok(N.tunggu(x, lambda n: C.append(n) or (200, '<!DOCTYPE html>\n<html>'), 5, 0) and len(C) == 1, 'indexnow semakan anti-bot: tidak diulang')
def _r(n): raise OSError('putus')
ok(not N.tunggu(x, _r, 2, 0) and not N.tunggu(x, lambda n: (200, 'lain'), 2, 0), 'indexnow tunggu tamat tanpa ranap')
print(f' GAGAL {bad}' if bad else f'SEO OK: {len(T)} halaman'); sys.exit(bool(bad))
