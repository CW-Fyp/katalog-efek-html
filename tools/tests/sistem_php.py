# sistem-php.html, lencana PHP dalam templat.html, 404.html, dan fail pratonton/ (pautan, token, kebocoran alamat).
import glob, json, os, re, sys, html
from playwright.sync_api import sync_playwright
R = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); B = 'http://localhost:8770/katalog-efek-html/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
S = json.loads(open(R + '/js/sistem-php-data.js', encoding='utf-8').read().split('=', 1)[1].rstrip().rstrip(';'))
for s in S:
    for f in (s['zip'], s['thumb'], s['mula'], s['panduan'], s['awam'] or s['mula']): ok(os.path.isfile(f'{R}/{f}'), f'tiada {f}')
nf = 0; ok(len(S) == 19, f'{len(S)} sistem/kit')
for f in glob.glob(R + '/pratonton/*/*.html'):
    t = open(f, encoding='utf-8').read(); nf += 1; n = f[len(R):]
    ok('127.0.0.1' not in t and 'localhost' not in t, n + ' ada alamat tempatan'); ok(not re.search(r'name="_?csrf[^"]*"[^>]*value="[^"]+"', t), n + ' ada token csrf'); ok('pratonton.js' in t, n + ' tiada skrip')
    ok(not re.search(r'(Warning|Notice|Fatal error)</b>:|Ralat dalaman', t), n + ' ralat PHP')
    for h in re.findall(r'\b(?:href|src)="([^"#?]+)', t):
        h = html.unescape(h)
        if not re.match(r'[a-z]+:|//|<|\$', h) and "'" not in h: ok(os.path.exists(os.path.normpath(os.path.join(os.path.dirname(f), h))), f'{n} → {h}')
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        ctx = b.new_context(viewport={'width': w, 'height': 850}, service_workers='block'); P = ctx.new_page(); errs = []; P.on('pageerror', lambda e: errs.append(str(e))); J = P.evaluate
        lim = lambda n: ok(J('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{w} {n} limpahan')
        P.goto(B + 'sistem-php.html'); ok(P.locator('.sp-k').count() == len(S), 'kad'); lim('sistem-php')
        P.click('[data-k=kurierku] .sp-b button'); F = P.frame_locator('#sp-i'); F.locator('text=KurierKu').first.wait_for(state='attached'); P.click('#sp-a'); ok('awam-jejak' in P.get_attribute('#sp-i', 'src'), 'halaman awam'); ok(P.url.endswith('#kurierku'), 'hash'); P.click('#sp-x'); ok(not J("document.getElementById('sp-d').open"), 'tutup'); P.wait_for_timeout(400)
        P.goto(B + 'sistem-php.html#ruai'); F.locator('.rel').wait_for(); ok(P.locator('#sp-d[open]').count() == 1 and not P.is_visible('#sp-a'), 'pautan terus')
        for s in S:
            if s['k'] == 'gerak': continue
            for u in {s['mula'], s['awam'] or s['mula']}:
                P.goto(B + u, wait_until='domcontentloaded'); P.wait_for_timeout(150); lim(u); ok(len(P.inner_text('body')) > 60, u + ' kosong')
        P.goto(B + 'pratonton/ruai/invois-borang-invois.html'); P.fill('dialog [name=butiran]', 'x'); P.fill('dialog [name=jumlah]', '5'); P.click('dialog .dlg-b button[form]'); ok('Ini pratonton' in P.inner_text('dialog') and 'pratonton/ruai/invois' in P.url, 'simpan dalam pratonton'); P.click('dialog .sekunder'); ok(P.url.endswith('invois.html'), 'batal: ' + P.url)
        P.goto(B + 'templat.html'); lim('templat'); n = int(P.inner_text('#phN')); ok(n == len([s for s in S if s['templat']]), f'phN {n}'); P.click('#phOnly'); ok(P.locator('.tp:not(.hidden)').count() == n and P.locator('.tp:not(.hidden) .phb').count() == n, 'tapis PHP'); ok(P.locator('.phl > div').count() == len(S), 'senarai PHP')
        P.goto(B + 'templates/dash-ruai.html'); ok(P.locator('#tpl-info a[href="../sistem-php.html#ruai"]').count() == 1, 'pautan tonton dalam templat')
        P.goto(B + '404.html'); lim('404'); P.click('.e4 nav a >> nth=1'); ok(P.url.endswith('/katalog-efek-html/templat.html'), '404 pautan')
        ok(not errs, f'{w} {errs[:4]}'); ctx.close()
    # zoom: sandaran bila animation-timeline tidak disokong
    P = b.new_page(viewport={'width': 1000, 'height': 700}); P.route('**/zoom.html', lambda r: r.fulfill(body=open(R + '/corak-skrol/zoom.html', encoding='utf-8').read().replace('animation-timeline: view()', 'ciri-tiada: view()'), content_type='text/html'))
    P.goto(B + 'corak-skrol/zoom.html'); K = "+getComputedStyle(document.querySelectorAll('figure')[1]).transform.slice(7).split(',')[0]"; a = P.evaluate(K); P.evaluate('scrollTo(0,700)'); P.wait_for_timeout(200); ok(P.evaluate(K) > a + .1, 'sandaran zoom'); b.close()
print('GAGAL ' + str(bad[:25]) + f' ({len(bad)})' if bad else f'sistem php OK ({len(S)} sistem/kit, {nf} halaman pratonton)'); sys.exit(bool(bad))
