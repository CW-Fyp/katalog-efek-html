#!/usr/bin/env python3
"""Gambar kecil English: templates-en/X.html -> templates-en/thumbs/X.webp (640x400). Guna: python3 tools/thumb_en.py [nama ...]
Perlu pelayan: http://localhost:8770/katalog-efek-html/ . --banding: cetak beza gambar BM hari ini dengan templates/thumbs (besar = gambar asal diambil dalam keadaan lain)."""
import glob, os, sys
from multiprocessing import Pool
import cv2, numpy as np
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); B = '--banding' in sys.argv
PINTU = {'portfolio-sinematik': 'button'}   # templat yang bermula dengan butang masuk

def g(L):
    from playwright.sync_api import sync_playwright
    O = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        for n in L:
            c = b.new_context(viewport={'width': 1280, 'height': 800}, service_workers='block'); P = c.new_page()
            c.route('**/*', lambda r: r.continue_() if 'localhost' in r.request.url else r.abort())
            def ambil(d):
                P.goto(f'http://localhost:8770/katalog-efek-html/{d}/{n}.html', wait_until='domcontentloaded'); P.wait_for_timeout(1600)
                if n in PINTU: P.click(PINTU[n]); P.wait_for_timeout(3500)
                return cv2.resize(cv2.imdecode(np.frombuffer(P.screenshot(), np.uint8), 1), (640, 400), interpolation=cv2.INTER_AREA)
            cv2.imwrite(f'templates-en/thumbs/{n}.webp', ambil('templates-en'), [cv2.IMWRITE_WEBP_QUALITY, 72])
            if B: O.append((round(float(cv2.absdiff(ambil('templates'), cv2.imread(f'templates/thumbs/{n}.jpg')).mean()), 1), n))
            c.close()
    return O

if __name__ == '__main__':
    os.makedirs('templates-en/thumbs', exist_ok=True)
    N = [a for a in sys.argv[1:] if a[0] != '-'] or sorted(os.path.basename(f)[:-5] for f in glob.glob('templates/*.html'))
    with Pool(2) as q: R = sorted(sum(q.map(g, [N[i::8] for i in range(8)]), []), reverse=True)
    for x in R[:60]: print(*x)
    print(len(N), 'gambar')
