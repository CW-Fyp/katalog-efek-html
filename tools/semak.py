#!/usr/bin/env python3
"""Semak automatik sebelum push: python3 tools/semak.py
Menyemak: tag bersarang yang tidak sah (a>a, a>button...), id pendua, tag tidak ditutup,
pautan/aset setempat yang rosak, #anchor tiada, img tanpa alt, fail dalam sw.js tiada, sintaks JS (node --check).
Keluar dengan kod 1 jika ada isu. Tambah --templat untuk semak juga templates/*.html."""
import os, re, sys, glob, subprocess
from html.parser import HTMLParser
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
VOID = {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}
INTER = {'a','button'}
class P(HTMLParser):
    def __init__(s, f):
        super().__init__(convert_charrefs=True); s.f = f; s.st = []; s.ids = {}; s.refs = []; s.iss = []; s.raw = None
    def err(s, m): s.iss.append(f'{s.f}:{s.getpos()[0]}: {m}')
    def handle_starttag(s, t, a):
        a = dict(a)
        if s.raw: return
        if t in INTER:
            for x in reversed(s.st):
                if x in INTER: s.err(f'<{t}> dalam <{x}> (HTML tidak sah, kad/butang akan pecah)'); break
        if 'id' in a and a['id']:
            if a['id'] in s.ids: s.err(f'id pendua "{a["id"]}"')
            s.ids[a['id']] = 1
        if t == 'img' and 'alt' not in a: s.err('img tanpa atribut alt')
        for k in ('href', 'src'):
            if k in a and a[k]: s.refs.append((k, a[k], s.getpos()[0]))
        if t in ('script', 'style'): s.raw = t
        if t not in VOID: s.st.append(t)
    def handle_startendtag(s, t, a):
        if s.raw: return
        s.handle_starttag(t, a)
        if t not in VOID and s.st and s.st[-1] == t: s.st.pop()
    def handle_endtag(s, t):
        if s.raw:
            if t == s.raw: s.raw = None
            else: return
        if t in VOID: return
        if t in s.st:
            while s.st and s.st[-1] != t:
                x = s.st.pop()
                if x not in ('p', 'li', 'td', 'tr', 'th', 'option', 'dt', 'dd', 'thead', 'tbody', 'tfoot', 'colgroup', 'html', 'body', 'head'): s.err(f'<{x}> tidak ditutup sebelum </{t}>')
            s.st.pop()
        else: s.err(f'</{t}> tanpa tag buka')
def pages(templat):
    fs = sorted(glob.glob('*.html'))
    if templat: fs += sorted(glob.glob('templates/*.html'))
    return fs
def main():
    templat = '--templat' in sys.argv; iss = []; idx = {}
    for f in pages(templat):
        s = open(f, encoding='utf-8').read(); p = P(f); p.feed(s); p.close(); iss += p.iss; idx[f] = (p.ids, p.refs)
    for f, (ids, refs) in idx.items():
        d = os.path.dirname(f)
        for k, v, ln in refs:
            if re.match(r'^(https?:|mailto:|tel:|data:|javascript:|blob:|//|whatsapp:|#$)', v) or '${' in v or '{{' in v: continue
            path, _, an = v.partition('#'); path = path.split('?')[0]
            if path == '/katalog-efek-html/': continue   # <base> dalam 404.html
            if not path:
                if an and an not in ids and f in idx: iss.append(f'{f}:{ln}: anchor #{an} tiada dalam halaman ini')
                continue
            t = os.path.normpath(os.path.join(d, path))
            if not os.path.exists(t): iss.append(f'{f}:{ln}: {k}="{v}" fail tiada'); continue
            if an and t.endswith('.html') and t in idx and an not in idx[t][0]: iss.append(f'{f}:{ln}: {v} anchor tiada dalam {t}')
    w = open('sw.js', encoding='utf-8').read()
    for m in re.findall(r"'\./([^']+)'", w):
        if not os.path.exists(m) and m != '': iss.append(f'sw.js: {m} tiada')
    for j in sorted(glob.glob('js/*.js')) + ['sw.js']:
        r = subprocess.run(['node', '--check', j], capture_output=True, text=True)
        if r.returncode: iss.append(f'{j}: sintaks JS tidak sah: ' + r.stderr.strip().splitlines()[0][:120])
    for i in iss: print(i)
    print(f'\n{len(pages(templat))} halaman diperiksa, {len(iss)} isu.'); sys.exit(1 if iss else 0)
main()
