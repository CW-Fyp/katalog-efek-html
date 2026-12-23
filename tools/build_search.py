#!/usr/bin/env python3
"""Jana js/search-index.json dan js/search-index-en.json untuk carian dalam laman (jalankan semula selepas ubah kandungan)."""
import glob, json, os, re, sys
from bs4 import BeautifulSoup
R = os.path.join(os.path.dirname(__file__), '..')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import en_templat as EN
def clean(t): return re.sub(r'\s+', ' ', t or '').strip()
def bina(en, fail):
    out = []; tr = (lambda x: EN.T(clean(x)) or x) if en else (lambda x: x)
    for f in sorted(glob.glob(os.path.join(R, '*.html'))):
        name = os.path.basename(f)
        if name == '404.html': continue
        soup = BeautifulSoup(open(f, encoding='utf-8').read(), 'html.parser')
        for t in soup(['script', 'style', 'noscript']): t.decompose()
        if en:
            for n in soup.find_all(string=True):
                a = clean(n); x = a and (EN.T(a) if a in EN.TEPAT or '\n' not in n.strip() else ' '.join(EN.T(clean(l)) or clean(l) for l in n.strip().split('\n')))
                if x and x != a: n.replace_with(' ' * n[:1].isspace() + x + ' ' * n[-1:].isspace())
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
        out.append({'p': 'templat.html', 'pt': tr('Templat'), 's': [{'id': '', 'h': tr('Templat') + ': ' + tr(t['nama']), 'x': clean(tr(t['penerangan']) + ' ' + tr(t['kategori']) + ' ' + ' '.join(map(tr, t.get('ciri', [])))), 'u': ('templates-en/' if en else 'templates/') + t['fail'] + '.html'} for t in idx['templat']]})
    except Exception as e: print('tiada templat', e)
    p = os.path.join(R, 'js', fail); json.dump(out, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(fail, len(out), 'halaman', sum(len(p['s']) for p in out), 'entri', os.path.getsize(p) // 1024, 'KB')
bina(False, 'search-index.json'); bina(True, 'search-index-en.json')
