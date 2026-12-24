#!/usr/bin/env python3
"""SEO + SMO semua halaman akar: canonical, Open Graph, Twitter, JSON-LD, sitemap.xml, robots.txt.
Sumber tunggal ialah <title> dan <meta name="description"> setiap halaman; tag lain dijana semula (blok <!--seo-->).
Gambar kongsi: img/og/<halaman>.png, jana dengan tools/build_og.py. Jalankan dari akar repo, selamat diulang."""
import re, glob, hashlib, html, json, os, subprocess, datetime
BASE = 'https://kataloghtml.unisoc.cc/'   # alamat rasmi; salinan GitHub Pages menunjuk ke sini
SAH = 'c96NyodaozHE-vDUHZZY7UaX4G1535kJ9M1oVDnckps'   # pengesahan Google Search Console (awam, jangan buang)
BELAJAR = ('belajar', 'mula', 'kamus', 'rujukan', 'sumber', 'makmal', 'idea', 'fungsi', 'ralat', 'latihan', 'tip', 'prinsip')
q = lambda x: html.escape(x, quote=True)
g = lambda rx, s: html.unescape((re.search(rx, s, re.S) or ['', ''])[1]).strip()
# Tarikh kemas kini SEBENAR: hanya berubah bila isi halaman berubah (abaikan ?v=, warna dan blok SEO). Google tidak percaya
# lastmod yang bertukar pada setiap keluaran. Rekod: tools/seo_tarikh.json = {halaman: [cap isi, tarikh]}.
REKOD = 'tools/seo_tarikh.json'
TARIKH = json.load(open(REKOD)) if os.path.exists(REKOD) else {}
def cap(s):
    s = re.sub(r'<!--(seo)-->.*?<!--/\1-->|<style.*?</style>|<script.*?</script>|<link[^>]*>|\?v=\d+', '', s, flags=re.S)
    return hashlib.sha1(re.sub(r'\s+', ' ', s).encode()).hexdigest()[:12]
def tarikh(p, s):
    c = cap(s)
    if TARIKH.get(p, [''])[0] != c: TARIKH[p] = [c, datetime.date.today().isoformat()]
    return TARIKH[p][1]
# Direktori dibina oleh JS; senarai HTML biasa ini untuk enjin carian dan pelawat tanpa JS. js/direktori.js menggantikannya.
def statik(k):
    J = subprocess.run(['node', '-e', f"global.window={{}};require('./js/dir-{k}.js');console.log(JSON.stringify(window.DIR))"], capture_output=True, text=True, check=True).stdout
    D = json.loads(J); o = ''
    for c, n in D['cats']:
        L = [i for i in D['items'] if i[0] == c]
        if L: o += f'<h3>{html.escape(n)}</h3><ul>' + ''.join('<li>' + (f'<a href="{q(i[2])}" rel="noopener">{html.escape(i[1])}</a>' if i[2] else html.escape(i[1])) + ': ' + html.escape(i[3]) + '</li>' for i in L) + '</ul>'
    return '<!--statik-->' + o + '<!--/statik-->'
urls, isu, tajuk, huraian = [], [], {}, {}
for p in sorted(glob.glob('*.html')):
    s = asal = open(p, encoding='utf-8').read(); k = p[:-5]
    if k.startswith('direktori-'): s = re.sub(r'<div id="dir">(?:<!--statik-->.*?<!--/statik-->)?</div>', lambda _: '<div id="dir">' + statik(k[10:]) + '</div>', s, flags=re.S)
    i = s.index('</head>'); h, sisa = s[:i], s[i:]
    h = re.sub(r'<!--seo-->.*?<!--/seo-->\n?', '', h, flags=re.S)
    h = re.sub(r'<meta (?:property="og:|name="(?:twitter:|google-site-verification))[^>]*>|<link rel="canonical"[^>]*>', '', h)
    h = re.sub(r'\n(?:[ \t]*\n)+', '\n', h)
    t, d = g(r'<title>(.*?)</title>', h), g(r'<meta name="description" content="(.*?)"', h); pendek = re.sub(r' — Katalog Web$', '', t)
    if k == '404': blok = ''
    else:
        u = BASE + ('' if k == 'index' else p); img = f'{BASE}img/og/{k}.png'
        if not os.path.isfile(f'img/og/{k}.png'): isu.append((p, 'tiada gambar kongsi: jalankan tools/build_og.py'))
        m = [('og:type', 'website' if k == 'index' else 'article'), ('og:site_name', 'Katalog Web'), ('og:locale', 'ms_MY'), ('og:url', u), ('og:title', pendek), ('og:description', d),
             ('og:image', img), ('og:image:type', 'image/png'), ('og:image:width', '1200'), ('og:image:height', '630'), ('og:image:alt', pendek)]
        ld = {'@context': 'https://schema.org', '@type': 'WebSite' if k == 'index' else 'LearningResource' if k.startswith(BELAJAR) else 'WebPage', 'name': 'Katalog Web' if k == 'index' else pendek, 'description': d, 'url': u,
              'image': img, 'inLanguage': 'ms', 'dateModified': tarikh(p, s), 'isAccessibleForFree': True, 'publisher': {'@type': 'Organization', 'name': 'Katalog Web', 'url': BASE, 'logo': BASE + 'icons/icon-512.png'}}
        L = [ld]
        if k != 'index':
            if ld['@type'] == 'LearningResource': ld.update(learningResourceType='Tutorial', educationalLevel='Beginner')
            ld['isPartOf'] = {'@type': 'WebSite', 'name': 'Katalog Web', 'url': BASE}
            L.append({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Katalog Web', 'item': BASE}, {'@type': 'ListItem', 'position': 2, 'name': pendek, 'item': u}]})
        blok = '<!--seo--><meta name="robots" content="index,follow,max-image-preview:large">' + f'<link rel="canonical" href="{u}">' + ''.join(f'<meta property="{a}" content="{q(b)}">' for a, b in m) \
            + f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{q(pendek)}"><meta name="twitter:description" content="{q(d)}"><meta name="twitter:image" content="{img}"><meta name="twitter:image:alt" content="{q(pendek)}">' \
            + (f'<meta name="google-site-verification" content="{SAH}">' if k == 'index' else '') \
            + ''.join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False).replace('</', '<\\/') + '</script>' for x in L) + '<!--/seo-->\n'
        urls.append(p)
        if t in tajuk: isu.append((p, 'tajuk sama dengan ' + tajuk[t]))
        if d in huraian: isu.append((p, 'huraian sama dengan ' + huraian[d]))
        tajuk[t] = p; huraian[d] = p
        if not 20 <= len(pendek) <= 60: isu.append((p, f'tajuk {len(pendek)} aksara'))
        if not 70 <= len(d) <= 170: isu.append((p, f'huraian {len(d)} aksara'))
        if '<h1' not in s: isu.append((p, 'tiada h1'))
    s = h.rstrip('\n') + '\n' + blok + sisa
    if s != asal: open(p, 'w', encoding='utf-8').write(s)
with open('sitemap.xml', 'w') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{BASE}{"" if p == "index.html" else p}</loc><lastmod>{TARIKH[p][1]}</lastmod></url>\n' for p in urls) + '</urlset>\n')
open('robots.txt', 'w').write(f'User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n')
json.dump({p: TARIKH[p] for p in sorted(urls)}, open(REKOD, 'w'), indent=0)
print(len(urls), 'halaman; isu:', isu)
