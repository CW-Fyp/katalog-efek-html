"""Uji tools/cpanel_deploy.sh dengan repo dan laman sementara: pemasangan, kemas kini, padam, fail pengguna, tiada PHP, pautan."""
import os, re, shutil, subprocess, sys, tempfile, html
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); T = tempfile.mkdtemp(); bad = []
def sh(c, cwd=None): return subprocess.run(c, shell=True, cwd=cwd, capture_output=True, text=True, env={**os.environ, 'GIT_AUTHOR_NAME': 'u', 'GIT_AUTHOR_EMAIL': 'u@contoh.test', 'GIT_COMMITTER_NAME': 'u', 'GIT_COMMITTER_EMAIL': 'u@contoh.test'})
def ok(c, m):
    if not c: bad.append(m)
src, web, k = T + '/src', T + '/web', T + '/kerja'; os.makedirs(src)
sh(f'git ls-files -co --exclude-standard | tar -cf - -T - 2>/dev/null | tar -xf - -C {src}', R); sh('git init -qb main && git add -A && git commit -qm a', src)
def jalan(): return sh(f'[ -d {k}/repo/.git ] || git clone -q --depth 1 file://{src} {k}/repo; bash {k}/repo/tools/cpanel_deploy.sh {web}')
r = jalan(); ok(r.returncode == 1 and 'tiada' in r.stdout, 'folder tiada tidak dikesan')
os.makedirs(web + '/.well-known'); open(web + '/.well-known/x', 'w').write('1'); open(web + '/php.ini', 'w').write('asal'); open(web + '/.htaccess', 'w').write('# php handler cpanel\n')
r = jalan(); ok('siap' in r.stdout and r.returncode == 0, 'pasang: ' + r.stdout + r.stderr)
F = [os.path.relpath(os.path.join(d, f), web) for d, _, fs in os.walk(web) for f in fs]
ok(not [f for f in F if re.search(r'\.(php|sh|py)$|^tools/|^\.git/|CLAUDE', f)], 'fail terlarang disalin'); ok(len(F) > 1000, f'{len(F)} fail')
h = open(web + '/.htaccess').read(); ok('handler' in h and h.count('ErrorDocument') == 1 and h.count('Options -Indexes') == 1 and open(web + '/php.ini').read() == 'asal', '.htaccess'); ok('<base href="/">' in open(web + '/404.html').read(), 'base 404')
putus = set()
for f in F:
    if not f.endswith('.html'): continue
    s = re.sub(r'<(script|style|pre|code|textarea)\b.*?</\1>|<!--.*?-->', '', open(f'{web}/{f}', encoding='utf-8', errors='replace').read(), flags=re.S)
    for u in re.findall(r'\s(?:href|src)="([^"#?]+)', s):
        u = html.unescape(u)
        if not re.match(r'[a-zA-Z]+:|//|[$<{]', u) and '${' not in u:
            p = os.path.normpath(os.path.join(web, u.lstrip('/') if u.startswith('/') else os.path.join(os.path.dirname(f), u)))
            if not os.path.exists(p) and os.path.exists(p.replace(web, R)): putus.add(f'{f} → {u}')
ok(not putus, f'pautan putus kerana tidak disalin: {sorted(putus)[:8]}')
ok(jalan().stdout == '', 'larian tanpa perubahan patut senyap')
open(src + '/index.html', 'a').write('<!--v2-->'); os.remove(src + '/efek.html'); sh('git add -A && git commit -qm b', src); r = jalan()
ok('<!--v2-->' in open(web + '/index.html').read(), 'kemas kini tidak masuk'); ok(not os.path.exists(web + '/efek.html'), 'fail dipadam masih ada'); ok(os.path.exists(web + '/.well-known/x'), 'fail pengguna terpadam')
ok(open(web + '/.htaccess').read().count('ErrorDocument') == 1, '.htaccess bertambah'); sh('git commit -q --amend -m c', src); ok('siap' in jalan().stdout, 'selepas sejarah ditulis semula')
shutil.rmtree(T); print('GAGAL ' + str(bad) if bad else f'cpanel deploy OK ({len(F)} fail)'); sys.exit(bool(bad))
