#!/usr/bin/env python3
"""Bina sistem PHP siap-pasang: php-sistem/_core + php-sistem/<k> -> php-sistem/dist/<k>/ dan <k>-php.zip.
Guna: python3 tools/php_sistem.py [k ...]   (tanpa argumen = semua)"""
import os, shutil, subprocess, sys, zipfile
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'php-sistem')
def sistem():
    return sorted(d for d in os.listdir(R) if not d.startswith('_') and d != 'dist' and os.path.isdir(os.path.join(R, d)))
def bina(k, tujuan=None):
    d = tujuan or os.path.join(R, 'dist', k)
    if os.path.exists(d): shutil.rmtree(d)
    shutil.copytree(os.path.join(R, '_core'), d)
    for dp, _, fs in os.walk(os.path.join(R, k)):
        for f in fs:
            s = os.path.join(dp, f); t = os.path.join(d, os.path.relpath(s, os.path.join(R, k)))
            os.makedirs(os.path.dirname(t), exist_ok=True); shutil.copy2(s, t)
    os.makedirs(os.path.join(d, 'bahasa'), exist_ok=True); A = os.path.join(R, '..')   # BM/English: enjin kongsi + kamus sistem ini (tools/en_templat.py)
    shutil.copy2(os.path.join(A, 'php-kit/_bahasa/bahasa.php'), os.path.join(d, 'bahasa')); shutil.copy2(os.path.join(A, f'pratonton/en/{k}.js'), os.path.join(d, 'bahasa/en.js'))
    bad = []
    for dp, _, fs in os.walk(d):
        for f in fs:
            if f.endswith('.php'):
                r = subprocess.run(['php', '-l', os.path.join(dp, f)], capture_output=True, text=True)
                if r.returncode: bad.append(f + ': ' + r.stdout.strip())
    return d, bad
def zip_(k, d):
    z = os.path.join(R, 'dist', k + '-php.zip')
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as zf:
        for dp, _, fs in os.walk(d):
            for f in sorted(fs):
                if f in ('config.php',) or dp.endswith('/data') or '/data/' in dp: continue
                p = os.path.join(dp, f); zf.write(p, os.path.join(k, os.path.relpath(p, d)))
    return z
if __name__ == '__main__':
    ks = sys.argv[1:] or sistem()
    for k in ks:
        d, bad = bina(k)
        print(k, 'LINT' if not bad else 'RALAT', bad or '', os.path.getsize(zip_(k, d)) // 1024, 'KB')
