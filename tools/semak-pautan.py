#!/usr/bin/env python3
"""Semak pautan luar dalam direktori (js/dir-*.js) dan semua *.html. Jalankan di mesin BERSAMBUNG INTERNET (sandbox biasanya menyekat).
Guna:  python3 tools/semak-pautan.py [--had N] [--saluran 16] [--masa 12] [--sahaja direktori|html]
Keluar 1 jika ada pautan MATI (404/410/ralat DNS/sambungan). 403/429/999 dilaporkan sebagai 'semak' sahaja (kerap sekatan bot, bukan mati)."""
import re, sys, glob, json, ssl, argparse, subprocess, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
ap = argparse.ArgumentParser(); ap.add_argument('--had', type=int, default=0); ap.add_argument('--saluran', type=int, default=16)
ap.add_argument('--masa', type=int, default=12); ap.add_argument('--sahaja', choices=['direktori', 'html'])
a = ap.parse_args()
URL = re.compile(r"https?://[^\s'\"<>)\\]+")
IGNORE = re.compile(r'^https?://(localhost|127\.|cw-fyp\.github\.io|example\.(com|org)|www\.w3\.org)')
src = {}
for f in sorted(glob.glob('js/dir-*.js')) if a.sahaja != 'html' else []:
    for u in URL.findall(open(f, encoding='utf8').read()): src.setdefault(u.rstrip('.,;'), set()).add(f)
for f in sorted(glob.glob('*.html')) if a.sahaja != 'direktori' else []:
    for u in re.findall(r'(?:href|src)="(https?://[^"]+)"', open(f, encoding='utf8').read()): src.setdefault(u, set()).add(f)
urls = sorted(u for u in src if not IGNORE.match(u))
if a.had: urls = urls[:a.had]
ctx = ssl.create_default_context(); H = {'User-Agent': 'Mozilla/5.0 (semak-pautan katalog)'}
def cek(u):
    for m in ('HEAD', 'GET'):
        try:
            r = urllib.request.urlopen(urllib.request.Request(u, method=m, headers=H), timeout=a.masa, context=ctx); return u, r.status, ''
        except urllib.error.HTTPError as e:
            if m == 'HEAD' and e.code in (403, 404, 405, 501): continue
            return u, e.code, ''
        except Exception as e:
            if m == 'HEAD': continue
            return u, 0, type(e).__name__
    return u, 0, 'tiada jawapan'
print(f'Menyemak {len(urls)} pautan unik…', flush=True)
with ThreadPoolExecutor(a.saluran) as ex: R = list(ex.map(cek, urls))
mati = [r for r in R if r[1] in (404, 410) or r[1] == 0]; semak = [r for r in R if r[1] in (401, 403, 429, 999) or 500 <= r[1] < 600]
ok = len(R) - len(mati) - len(semak)
for u, c, e in mati: print(f'MATI   {c or e:>5}  {u}   ← {", ".join(sorted(src[u]))}')
for u, c, e in semak: print(f'SEMAK  {c:>5}  {u}')
print(f'\nHasil: {ok} ok · {len(semak)} semak (sekatan bot/ralat pelayan) · {len(mati)} mati')
sys.exit(1 if mati else 0)
