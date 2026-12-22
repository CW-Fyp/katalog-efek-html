#!/usr/bin/env python3
"""Jana js/search-index.json untuk carian dalam laman (jalankan semula selepas ubah kandungan)."""
import glob, json, os, re
from bs4 import BeautifulSoup
R = os.path.join(os.path.dirname(__file__), '..')
out = []
def clean(t): return re.sub(r'\s+', ' ', t or '').strip()
for f in sorted(glob.glob(os.path.join(R, '*.html'))):
    name = os.path.basename(f)
    if name == '404.html': continue
    soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
    for t in soup(['script', 'style', 'noscript']): t.decompose()
    title = clean((soup.title.string or '').split('—')[0]) if soup.title else name
    secs = []
    for h in soup.find_all(['h1', 'h2', 'h3', 'dt']):
        ht = clean(h.get_text(' '))
        if len(ht) < 3: continue
        if h.get('id') is None:
            par = h.find_parent(attrs={'id': True}); hid = par.get('id') if par else ''
        else: hid = h['id']
        x = ''
        for sib in h.find_next_siblings(limit=3):
            x += ' ' + clean(sib.get_text(' '))
            if len(x) > 260: break
        if not x:
            par = h.find_parent(['article', 'section', 'div'])
            if par: x = clean(par.get_text(' '))[len(ht):]
        secs.append({'id': hid or '', 'h': ht[:90], 'x': clean(x)[:260]})
    if secs: out.append({'p': name, 'pt': title, 's': secs})
try:
    idx = json.load(open(os.path.join(R, 'templates/index.json'), encoding='utf-8'))
    out.append({'p': 'templat.html', 'pt': 'Templat', 's': [{'id': '', 'h': 'Templat: ' + t['nama'], 'x': clean(t['penerangan'] + ' ' + t['kategori'] + ' ' + ' '.join(t.get('ciri', []))), 'u': 'templates/' + t['fail'] + '.html'} for t in idx['templat']]})
except Exception as e: print('tiada templat', e)
json.dump(out, open(os.path.join(R, 'js/search-index.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'halaman', sum(len(p['s']) for p in out), 'entri', os.path.getsize(os.path.join(R, 'js/search-index.json')) // 1024, 'KB')
