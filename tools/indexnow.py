#!/usr/bin/env python3
"""IndexNow: maklumkan Bing dan enjin lain tentang halaman baharu atau berubah. Dijalankan oleh .github/workflows/indexnow.yml.
Kunci memang awam (fail <KUNCI>.txt di akar laman ialah bukti pemilikan). Google tidak guna IndexNow; ia baca sitemap.xml."""
import json, re, subprocess, sys, time, urllib.request
BASE = 'https://kataloghtml.unisoc.cc/'; KUNCI = '7c1e94d0b2f84a6f9d35c8e1a6b70f42'
UA = {'User-Agent': 'katalog-indexnow/1.0'}
peta = lambda s: dict(re.findall(r'<loc>(.*?)</loc><lastmod>(.*?)</lastmod>', s))
def berubah(baru, lama): return [u for u, t in peta(baru).items() if peta(lama).get(u) != t]
def main():
    baru = open('sitemap.xml').read(); lama = subprocess.run(['git', 'show', 'HEAD~1:sitemap.xml'], capture_output=True, text=True).stdout
    L = berubah(baru, lama)
    if '--semua' in sys.argv: L = list(peta(baru))
    if not L: print('tiada halaman berubah'); return 0
    for _ in range(30):   # tunggu cPanel ambil versi baharu (cron setiap beberapa minit)
        try:
            if urllib.request.urlopen(urllib.request.Request(BASE + 'sitemap.xml', headers=UA), timeout=20).read().decode() == baru: break
        except OSError as e: print('tunggu:', e)
        time.sleep(30)
    else: print('GAGAL: laman rasmi belum dikemas kini selepas 15 minit'); return 1
    d = json.dumps({'host': BASE.split('/')[2], 'key': KUNCI, 'keyLocation': BASE + KUNCI + '.txt', 'urlList': L}).encode()
    r = urllib.request.urlopen(urllib.request.Request('https://api.indexnow.org/indexnow', d, {**UA, 'Content-Type': 'application/json; charset=utf-8'}), timeout=30)
    print('IndexNow', r.status, len(L), 'halaman'); return 0
if __name__ == '__main__': sys.exit(main())
