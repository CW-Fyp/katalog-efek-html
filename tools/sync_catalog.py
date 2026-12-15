#!/usr/bin/env python3
"""
tools/sync_catalog.py — Skrip automasi satu perintah untuk Katalog Web.
Menjalankan:
  1. tpl_info.py (suntik TPL-INFO & AI-GUNA)
  2. tpl_perf.py (jana PF & SQ dalam templat.html)
  3. tpl_index.mjs (jana templates/index.json)
  4. Selaraskan kiraan templat & SQL secara automatik dalam index.html, templat.html dan README.md
  5. build_search.py & build_seo.py (indeks carian, meta SEO, sitemap.xml)
  6. Semakan integriti fail thumbnail & sw.js
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def run(cmd):
    print('>>', ' '.join(cmd))
    subprocess.check_call(cmd, cwd=ROOT)


def sync_counts(n_tpl, n_sql):
    targets = [
        ('index.html', [
            (r'\b\d+\s+templat\b', f'{n_tpl} templat'),
            (r'\b\d+\s+skema SQL\b', f'{n_sql} skema SQL'),
        ]),
        ('templat.html', [
            (r'\b\d+\s+templat\b', f'{n_tpl} templat'),
        ]),
        ('README.md', [
            (r'\b\d+\s+templat\b', f'{n_tpl} templat'),
            (r'\b\d+\s+sistem ada fail SQL\b', f'{n_sql} sistem ada fail SQL'),
        ]),
        ('js/site.js', [
            (r'\b\d+\s+laman & sistem siap guna\b', f'{n_tpl} laman & sistem siap guna'),
        ]),
    ]
    for rel, rules in targets:
        p = os.path.join(ROOT, rel)
        if not os.path.isfile(p):
            continue
        txt = open(p, encoding='utf-8').read()
        orig = txt
        for pat, rep in rules:
            txt = re.sub(pat, rep, txt)
        if txt != orig:
            open(p, 'w', encoding='utf-8').write(txt)
            print(f'Synced counts in {rel} -> {n_tpl} templat / {n_sql} SQL')


def verify(idx):
    missing = []
    for t in idx['templat']:
        f = t['fail']
        if not os.path.isfile(os.path.join(ROOT, 'templates', f + '.html')):
            missing.append('templates/' + f + '.html')
        if not os.path.isfile(os.path.join(ROOT, 'templates', 'thumbs', f + '.jpg')):
            missing.append('templates/thumbs/' + f + '.jpg')
    sw_txt = open(os.path.join(ROOT, 'sw.js'), encoding='utf-8').read()
    m = re.search(r'const FILES = \[(.*?)\];', sw_txt, re.S)
    if m:
        for sf in re.findall(r"'([^']+)'", m.group(1)):
            if sf == './':
                continue
            p = os.path.join(ROOT, sf.replace('./', '').replace('/', os.sep))
            if not os.path.isfile(p):
                missing.append('sw.js -> ' + sf)
    return missing


def main():
    py = sys.executable
    run([py, 'tools/tpl_info.py'])
    run([py, 'tools/tpl_perf.py'])
    run(['node', 'tools/tpl_index.mjs'])

    idx = json.load(open(os.path.join(ROOT, 'templates', 'index.json'), encoding='utf-8'))
    sql_dir = os.path.join(ROOT, 'templates', 'sql')
    n_sql = len([f for f in os.listdir(sql_dir) if f.endswith('.sql')])
    sync_counts(idx['jumlah'], n_sql)

    run([py, 'tools/build_search.py'])
    run([py, 'tools/build_seo.py'])

    missing = verify(idx)
    if missing:
        print('AMARAN — fail tiada:', len(missing))
        for item in missing[:30]:
            print('  -', item)
        sys.exit(1)
    print(f'SELESAI: {idx["jumlah"]} templat, {n_sql} SQL, 0 fail hilang.')


if __name__ == '__main__':
    main()
