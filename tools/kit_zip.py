#!/usr/bin/env python3
"""Segarkan php-kit/<k>-php-kit.zip daripada folder php-kit/<k>/, termasuk bahasa/ (BM + English).
Fail tambahan yang hanya ada dalam ZIP (contoh .sql, README luar) dikekalkan. Guna: python3 tools/kit_zip.py [k ...]"""
import os, shutil, sys, zipfile
R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'php-kit')
KIT = ['galeri-upload', 'homestay', 'korporat', 'restoran', 'starter', 'telegram-borang']   # gerak: tools/gerak_build.py
for k in KIT + ['gerak']: os.makedirs(f'{R}/{k}/bahasa', exist_ok=True); shutil.copy2(f'{R}/_bahasa/bahasa.php', f'{R}/{k}/bahasa/bahasa.php')
for k in [a for a in sys.argv[1:]] or KIT:
    z = f'{R}/{k}-php-kit.zip'; D = {}
    for dp, ds, fs in os.walk(f'{R}/{k}'):
        for f in fs:
            p = os.path.join(dp, f); n = f'{k}/' + os.path.relpath(p, f'{R}/{k}')
            if f != 'config.php' or k in ('homestay', 'korporat', 'restoran', 'starter'): D[n] = p
    with zipfile.ZipFile(z) as a: lama = {i.filename: a.read(i) for i in a.infolist() if not i.is_dir()}
    with zipfile.ZipFile(z, 'w', zipfile.ZIP_DEFLATED) as b:
        for n in sorted(set(lama) | set(D)):
            i = zipfile.ZipInfo(n, (2026, 1, 1, 0, 0, 0)); i.compress_type = zipfile.ZIP_DEFLATED; i.external_attr = 0o644 << 16
            b.writestr(i, open(D[n], 'rb').read() if n in D else lama[n])
    print(k, len(set(lama) | set(D)), 'fail,', len(set(lama) - set(D)), 'tambahan', os.path.getsize(z) // 1024, 'KB')
