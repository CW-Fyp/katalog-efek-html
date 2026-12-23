#!/usr/bin/env python3
"""Jana js/en/<halaman>.js: enjin i18n + hanya terjemahan yang digunakan oleh halaman itu (js/i18n.js kekal sumber dan sandaran).
Jalankan selepas ubah kandungan halaman, js/ atau js/i18n.js: python3 tools/i18n_halaman.py   |   --semak : pastikan terkini"""
import glob, html, json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); SEMAK = '--semak' in sys.argv
src = open(R + '/js/i18n.js', encoding='utf-8').read(); a = src.index('const D = {') + 10; b = src.index('\n  };', a) + 4
D = json.loads(subprocess.run(['node', '-e', "const s=require('fs').readFileSync(process.argv[1],'utf8');const a=s.indexOf('const D = {')+10;const b=s.indexOf('\\n  };',a);console.log(JSON.stringify(eval('('+s.slice(a,b)+'\\n})')))", R + '/js/i18n.js'], capture_output=True, text=True, check=True).stdout)
NO = re.compile(r'\d+(?:[.,]\d+)*'); baca = lambda f: open(f, encoding='utf-8').read()
def norma(t):
    t = re.sub(r'\\([\'"`/])', r'\1', t.replace('\\n', ' ').replace('\\u00a0', ' ')); return re.sub(r'\s+', ' ', t + ' \x00 ' + html.unescape(t))
UMUM = ['site.js', 'search.js', 'interaktif.js', 'tema.js']   # dimuat oleh semua halaman
def fail_js(h, t):
    """js yang dirujuk oleh halaman, terus atau melalui js lain"""
    out, q = [], [x for x in re.findall(r'js/([\w.-]+)\.js', t)] + [x[:-3] for x in UMUM]
    while q:
        n = q.pop()
        if n in out or n == 'i18n' or not os.path.exists(f'{R}/js/{n}.js'): continue
        out.append(n); s = baca(f'{R}/js/{n}.js')
        if n != 'site': q += re.findall(r"['\"`/]js/([\w-]+)\.js", s) + (re.findall(r"\['([\w-]+)\.js'", s) if n == 'pustaka-video' else [])
    return sorted(out)
KUNCI = [(k, [p for p in re.split(r'\{=?\}', re.sub(r'\s+', ' ', k)) if p.strip()], '#' in k) for k in D]
J = {}; kepala = src[:a]; ekor = src[b:]; besar = 0; lapuk = []
os.makedirs(R + '/js/en', exist_ok=True)
try: PAKSA = json.load(open(R + '/tools/i18n_paksa.json', encoding='utf-8'))   # {halaman: [kunci]}: teks yang dibina semasa jalan
except FileNotFoundError: PAKSA = {}
ada = set()
for f in sorted(glob.glob(R + '/*.html')):
    t = baca(f); h = os.path.basename(f)[:-5]
    if 'js/site.js' not in t: continue
    js = fail_js(h, t); c = norma(t) + ''.join(J.setdefault(n, norma(baca(f'{R}/js/{n}.js'))) for n in js)
    if h in ('templat', 'pakej-industri', 'sistem-php'): c += norma(baca(R + '/js/sistem-php-data.js'))
    d = NO.sub('#', c); P = set(PAKSA.get(h, []))
    E = {k: D[k] for k, ps, n in KUNCI if k in P or all(p in c or (n and p in d) for p in ps)}
    out = "window.I18N_HALAMAN = 1; /* dijana oleh tools/i18n_halaman.py; sumber: js/i18n.js */\n" + kepala + json.dumps(E, ensure_ascii=False, separators=(',', ':')) + ekor
    p = f'{R}/js/en/{h}.js'; ada.add(h + '.js'); besar = max(besar, len(out.encode()))
    if SEMAK:
        if not os.path.exists(p) or baca(p) != out: lapuk.append(h)
    else: open(p, 'w', encoding='utf-8').write(out)
for x in set(os.listdir(R + '/js/en')) - ada:
    if SEMAK: lapuk.append(x)
    else: os.remove(f'{R}/js/en/{x}')
print(len(ada), 'halaman; terbesar', besar // 1024, 'KB; penuh', len(src.encode()) // 1024, 'KB; lapuk:', lapuk)
sys.exit(bool(lapuk))
