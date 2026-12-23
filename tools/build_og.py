#!/usr/bin/env python3
"""Gambar kongsi (WhatsApp, Facebook, X) 1200x630 untuk setiap halaman: img/og/<halaman>.png. Perlu playwright + Pillow.
Jalankan semula bila <title> berubah: python3 tools/build_og.py [halaman ...]"""
import glob, html, io, os, re, sys
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); os.chdir(R)
L = sys.argv[1:] or [f[:-5] for f in sorted(glob.glob('*.html')) if f != '404.html']
ik = re.findall(r'<svg class="ik".*?</svg>', open('index.html', encoding='utf-8').read(), re.S)
bidak = re.search(r'<svg class="bidak".*?</svg>', open('index.html', encoding='utf-8').read(), re.S)[0]
CSS = '''@font-face{font-family:G;src:url(assets/font/grandstander.woff2);font-weight:100 900}*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#ffc928;color:#0a3a9b;font:600 30px/1.3 G;display:grid;grid-template-columns:1fr 372px;overflow:hidden}
div{padding:56px 40px 52px 60px;display:flex;flex-direction:column}h1{font-size:86px;font-weight:800;line-height:1;letter-spacing:-.03em;text-wrap:balance}p{margin-top:auto;font-size:31px}p b{font-weight:800;font-size:38px;display:block}
ol{list-style:none;padding:0;display:grid;grid:repeat(3,1fr)/repeat(2,1fr);border-left:14px solid #0a3a9b;background:#fff}li{display:grid;place-items:center}li:nth-child(4n+1),li:nth-child(4n){background:#dfe8f8}li.s{background:#0a3a9b}.ik{width:84px;fill:none;stroke:#0a3a9b;stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round}.bidak{width:104px}'''
os.makedirs('img/og', exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); P = b.new_page(viewport={'width': 1200, 'height': 630}); tmp = '_og.html'
    try:
        for n, k in enumerate(L):
            t = re.sub(r' — Katalog Web$', '', html.unescape(re.search(r'<title>(.*?)</title>', open(k + '.html', encoding='utf-8').read(), re.S)[1]))
            sel = ''.join(f'<li class="s">{bidak}</li>' if i == 4 else f'<li>{ik[(n * 5 + i) % len(ik)]}</li>' for i in range(6))
            open(tmp, 'w', encoding='utf-8').write(f'<!DOCTYPE html><meta charset="utf-8"><style>{CSS}</style><div><h1>{html.escape(t)}</h1><p><b>Katalog Web</b>Percuma, dalam Bahasa Melayu</p></div><ol>{sel}</ol>')
            P.goto('file://' + os.path.join(R, tmp)); P.evaluate('document.fonts.ready')
            P.evaluate("()=>{const h=document.querySelector('h1');let s=86;while(s>48&&(h.offsetHeight>s*4.1||h.scrollWidth>h.clientWidth))h.style.fontSize=(s-=4)+'px'}")
            Image.open(io.BytesIO(P.screenshot())).convert('RGB').quantize(24, dither=0).save(f'img/og/{k}.png')
    finally: os.path.exists(tmp) and os.remove(tmp)
    b.close()
print(len(L), 'gambar kongsi')
