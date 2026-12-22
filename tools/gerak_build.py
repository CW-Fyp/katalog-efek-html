#!/usr/bin/env python3
"""Bina templates/penuh-gerak.html (demo satu fail) dan php-kit/gerak-php-kit.zip daripada php-kit/gerak/.
Ubah kod di php-kit/gerak/ sahaja, kemudian: python3 tools/gerak_build.py && python3 tools/sync_catalog.py
Three.js (565 KB) dan fon tidak dibenam; templat merujuk ../php-kit/gerak/."""
import os, re, zipfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); G = os.path.join(R, 'php-kit', 'gerak')
rd = lambda f: open(os.path.join(G, f), encoding='utf-8').read()
h = rd('index.html')
css = rd('css/style.css').replace('../fonts/', '../php-kit/gerak/fonts/')
# body asal ialah flex; dalam katalog ada blok maklumat di bawah, jadi aplikasi dibalut sendiri
css += '\nbody { display: block; } .gerak-app { display: flex; min-height: 100dvh; }\n'
h = h.replace('<link rel="stylesheet" href="css/style.css">', '<style>\n' + css + '</style>')
h = h.replace('href="favicon.svg"', 'href="../php-kit/gerak/favicon.svg"').replace('src="vendor/', 'src="../php-kit/gerak/vendor/')
h = re.sub(r'<script src="(js/[^"]+)"></script>', lambda m: f'<script>\n/* {m[1]} */\n{rd(m[1])}</script>', h)
h = h.replace('<aside class="rail"', '<div class="gerak-app">\n<aside class="rail"', 1).replace('<nav class="tabs"', '</div>\n<nav class="tabs"', 1)
h = re.sub(r'<!-- Setiap halaman satu fail.*?-->\n', '', h)
assert 'src="js/' not in h and h.count('gerak-app"') == 1
open(os.path.join(R, 'templates', 'penuh-gerak.html'), 'w', encoding='utf-8').write(h)
with zipfile.ZipFile(os.path.join(R, 'php-kit', 'gerak-php-kit.zip'), 'w', zipfile.ZIP_DEFLATED) as z:
    for dp, ds, fs in os.walk(G):
        ds[:] = sorted(d for d in ds if d not in ('ujian', '__pycache__'))
        for f in sorted(fs):
            if f != 'config.php': p = os.path.join(dp, f); z.write(p, os.path.join('gerak', os.path.relpath(p, G)))
print('penuh-gerak.html', len(h) // 1024, 'KB')
