#!/usr/bin/env python3
"""IndexNow: maklumkan Bing dan enjin lain tentang halaman baharu atau berubah. Dijalankan oleh .github/workflows/indexnow.yml.
Kunci memang awam (fail <KUNCI>.txt di akar laman ialah bukti pemilikan). Google tidak guna IndexNow; ia baca sitemap.xml."""
import json, re, subprocess, sys, time, urllib.request
BASE = 'https://kataloghtml.unisoc.cc/'; KUNCI = '7c1e94d0b2f84a6f9d35c8e1a6b70f42'
UA = {'User-Agent': 'katalog-indexnow/1.0'}
peta = lambda s: dict(re.findall(r'<loc>(.*?)</loc><lastmod>(.*?)</lastmod>', s))
def berubah(baru, lama): return [u for u, t in peta(baru).items() if peta(lama).get(u) != t]
def ambil(n):   # ?v= elak salinan cache
    r = urllib.request.urlopen(urllib.request.Request(f'{BASE}sitemap.xml?v={n}', headers=UA), timeout=20); return r.status, r.read().decode('utf-8', 'replace')
def tunggu(baru, ambil=ambil, kali=20, jeda=30):
    """Tunggu cPanel ambil versi baharu (cron 3 minit). Log apa yang diterima, supaya kegagalan boleh dijelaskan."""
    akhir = None
    for i in range(kali):
        try:
            st, isi = ambil(int(time.time()))
            if isi == baru: print('laman rasmi sudah sama, cubaan', i + 1); return True
            nampak = f'HTTP {st}, {len(isi)} aksara, mula {isi[:120]!r}, lastmod terkini {max(peta(isi).values(), default="tiada")}'
            if isi.lstrip()[:14].lower() == '<!doctype html':   # semakan anti-bot hosting: jangan cuba pintas atau ulang
                print('hosting menyemak pelayan GitHub; tunggu cron cPanel sahaja'); time.sleep(jeda * 12); return True
        except OSError as e: nampak = repr(e)
        if nampak != akhir: print('belum sama:', nampak, flush=True); akhir = nampak
        time.sleep(jeda)
    return False
def main():
    baru = open('sitemap.xml').read(); lama = subprocess.run(['git', 'show', 'HEAD~1:sitemap.xml'], capture_output=True, text=True).stdout
    L = berubah(baru, lama)
    if '--semua' in sys.argv: L = list(peta(baru))
    if not L: print('tiada halaman berubah'); return 0
    if not tunggu(baru): print('::warning::laman rasmi belum disahkan sama dengan repo; notis tetap dihantar. Semak log cPanel jika laman memang lama.')
    d = json.dumps({'host': BASE.split('/')[2], 'key': KUNCI, 'keyLocation': BASE + KUNCI + '.txt', 'urlList': L}).encode()
    r = urllib.request.urlopen(urllib.request.Request('https://api.indexnow.org/indexnow', d, {**UA, 'Content-Type': 'application/json; charset=utf-8'}), timeout=30)
    print('IndexNow', r.status, len(L), 'halaman'); return 0
if __name__ == '__main__': sys.exit(main())
