#!/usr/bin/env python3
"""Keluaran baharu: python3 tools/versi.py 57   (tanpa nombor = tambah satu; --semak = periksa sahaja)
Menulis VERSION dalam sw.js dan ?v=NN pada setiap css/ dan js/ yang dipanggil halaman, supaya pelawat lama
terus dapat CSS/JS baharu pada kunjungan PERTAMA (alamat baharu = tidak diambil dari cache lama)."""
import glob, os, re, sys
R = os.environ.get('AKAR') or os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
sw = open('sw.js', encoding='utf8').read(); kini = int(re.search(r"VERSION = 'katalog-v(\d+)'", sw)[1])
A = re.compile(r'((?:src|href)=")((?:css|js)/[\w./-]+\.(?:css|js))(?:\?v=\d+)?(")'); I = re.compile(r'(@import url\()([\w-]+\.css)(?:\?v=\d+)?(\))')
if '--semak' in sys.argv:
    bad = [(f, m[0]) for f in glob.glob('*.html') for m in A.finditer(open(f, encoding='utf8').read()) if f'?v={kini}"' not in m[0]] + [(f, m[0]) for f in glob.glob('css/*.css') for m in I.finditer(open(f, encoding='utf8').read()) if f'?v={kini})' not in m[0]]
    print('versi', kini, 'GAGAL: jalankan python3 tools/versi.py ' + str(kini) + f' {bad[:3]}' if bad else 'OK'); sys.exit(bool(bad))
v = next((int(a) for a in sys.argv[1:] if a.isdigit()), kini + 1)
open('sw.js', 'w', encoding='utf8').write(sw.replace(f'katalog-v{kini}', f'katalog-v{v}'))
for f in glob.glob('*.html') + glob.glob('css/*.css'):
    s = open(f, encoding='utf8').read(); n = (A if f.endswith('.html') else I).sub(rf'\g<1>\g<2>?v={v}\g<3>', s)
    if n != s: open(f, 'w', encoding='utf8').write(n)
print('versi', v)
