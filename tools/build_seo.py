#!/usr/bin/env python3
"""SEO + SMO semua halaman akar: canonical, Open Graph, Twitter, JSON-LD, sitemap.xml, robots.txt.
Sumber tunggal ialah <title> dan <meta name="description"> setiap halaman; tag lain dijana semula (blok <!--seo-->).
Gambar kongsi: img/og/<halaman>.png, jana dengan tools/build_og.py. Jalankan dari akar repo, selamat diulang."""
import re, glob, html, json, os, subprocess, datetime
BASE = 'https://cw-fyp.github.io/katalog-efek-html/'
BELAJAR = ('belajar', 'mula', 'kamus', 'rujukan', 'sumber', 'makmal', 'idea', 'fungsi', 'ralat', 'latihan', 'tip', 'prinsip')
q = lambda x: html.escape(x, quote=True)
g = lambda rx, s: html.unescape((re.search(rx, s, re.S) or ['', ''])[1]).strip()
ubah = set(re.findall(r'\S+\.html', subprocess.run(['git', 'status', '--porcelain'], capture_output=True, text=True).stdout))
def tarikh(p):
    d = subprocess.run(['git', 'log', '-1', '--format=%cs', '--', p], capture_output=True, text=True).stdout.strip()
    return datetime.date.today().isoformat() if p in ubah or not d else d
urls, isu, tajuk, huraian = [], [], {}, {}
for p in sorted(glob.glob('*.html')):
    s = asal = open(p, encoding='utf-8').read(); k = p[:-5]
    i = s.index('</head>'); h, sisa = s[:i], s[i:]
    h = re.sub(r'<!--seo-->.*?<!--/seo-->\n?', '', h, flags=re.S)
    h = re.sub(r'<meta (?:property="og:|name="twitter:)[^>]*>|<link rel="canonical"[^>]*>', '', h)
    h = re.sub(r'\n(?:[ \t]*\n)+', '\n', h)
    t, d = g(r'<title>(.*?)</title>', h), g(r'<meta name="description" content="(.*?)"', h); pendek = re.sub(r' — Katalog Web$', '', t)
    if k == '404': blok = ''
    else:
        u = BASE + ('' if k == 'index' else p); img = f'{BASE}img/og/{k}.png'
        if not os.path.isfile(f'img/og/{k}.png'): isu.append((p, 'tiada gambar kongsi: jalankan tools/build_og.py'))
        m = [('og:type', 'website' if k == 'index' else 'article'), ('og:site_name', 'Katalog Web'), ('og:locale', 'ms_MY'), ('og:url', u), ('og:title', pendek), ('og:description', d),
             ('og:image', img), ('og:image:type', 'image/png'), ('og:image:width', '1200'), ('og:image:height', '630'), ('og:image:alt', pendek)]
        ld = {'@context': 'https://schema.org', '@type': 'WebSite' if k == 'index' else 'LearningResource' if k.startswith(BELAJAR) else 'WebPage', 'name': 'Katalog Web' if k == 'index' else pendek, 'description': d, 'url': u,
              'image': img, 'inLanguage': 'ms', 'isAccessibleForFree': True, 'publisher': {'@type': 'Organization', 'name': 'Katalog Web', 'url': BASE, 'logo': BASE + 'icons/icon-512.png'}}
        L = [ld]
        if k != 'index':
            if ld['@type'] == 'LearningResource': ld.update(learningResourceType='Tutorial', educationalLevel='Beginner')
            ld['isPartOf'] = {'@type': 'WebSite', 'name': 'Katalog Web', 'url': BASE}
            L.append({'@context': 'https://schema.org', '@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Katalog Web', 'item': BASE}, {'@type': 'ListItem', 'position': 2, 'name': pendek, 'item': u}]})
        blok = '<!--seo--><meta name="robots" content="index,follow,max-image-preview:large">' + f'<link rel="canonical" href="{u}">' + ''.join(f'<meta property="{a}" content="{q(b)}">' for a, b in m) \
            + f'<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{q(pendek)}"><meta name="twitter:description" content="{q(d)}"><meta name="twitter:image" content="{img}">' \
            + ''.join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False).replace('</', '<\\/') + '</script>' for x in L) + '<!--/seo-->\n'
        urls.append(p)
        if t in tajuk: isu.append((p, 'tajuk sama dengan ' + tajuk[t]))
        if d in huraian: isu.append((p, 'huraian sama dengan ' + huraian[d]))
        tajuk[t] = p; huraian[d] = p
        if not 20 <= len(pendek) <= 60: isu.append((p, f'tajuk {len(pendek)} aksara'))
        if not 70 <= len(d) <= 170: isu.append((p, f'huraian {len(d)} aksara'))
        if '<h1' not in s: isu.append((p, 'tiada h1'))
    s = h.rstrip('\n') + '\n' + blok + sisa
    if s != asal: open(p, 'w', encoding='utf-8').write(s); ubah.add(p)
with open('sitemap.xml', 'w') as f:
    f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{BASE}{"" if p == "index.html" else p}</loc><lastmod>{tarikh(p)}</lastmod></url>\n' for p in urls) + '</urlset>\n')
open('robots.txt', 'w').write(f'User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n')
print(len(urls), 'halaman; isu:', isu)
