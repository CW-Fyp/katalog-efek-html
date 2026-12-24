# addon-claude.html: 39 kad lengkap, penapis tujuan + harga, carian, pautan ke Direktori AI, English, telefon.
import re, sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/'; bad = []
def ok(c, m):
    if not c: bad.append(m)
JUM = {'bina': 8, 'reka': 4, 'video': 7, 'gambar': 2, 'kaji': 6, 'kerja': 7, 'asas': 5}
HARGA = {'P': 'Percuma', 'F': 'Sebahagian percuma', 'B': 'Berbayar', 'S': 'Belum disahkan'}
with sync_playwright() as p:
    b = p.chromium.launch()
    def buka(u, w, h=844):
        c = b.new_context(viewport={'width': w, 'height': h}, service_workers='block'); P = c.new_page(); P.e = []
        P.on('pageerror', lambda e: 'serviceWorker' in str(e) or P.e.append(str(e))); P.on('console', lambda m: P.e.append(m.text) if m.type == 'error' and 'serviceWorker' not in m.text else None)
        P.goto(B + u); P.wait_for_timeout(600); return P
    for w in (1366, 390, 320):
        P = buka('addon-claude.html', w); J = P.evaluate; nampak = lambda: P.locator('.ac-k:visible').count()
        ok(nampak() == 39 and P.inner_text('#ac-n') == '39 alat', f'{w} bukan 39 kad')
        K = J("[...document.querySelectorAll('.ac-k')].map(c=>({n:c.querySelector('h3').textContent,h:c.dataset.h,l:c.querySelector('.hg').textContent,j:c.querySelector('.ac-j').textContent,t:[c.querySelector('.ac-l+p'),...c.querySelectorAll('dd')].map(x=>x?x.textContent.trim():''),a:[...c.querySelectorAll('a')].map(x=>x.getAttribute('href')),r:c.querySelector('a').rel}))")
        ok(len({k['n'] for k in K}) == 39, 'nama berulang')
        for k in K:
            ok(k['l'] == HARGA[k['h']], k['n'] + ' label harga'); ok(k['j'] in ('Skill', 'Plugin', 'MCP', 'CLI', 'App'), k['n'] + ' jenis')
            ok(len(k['t']) == 3 and all(re.fullmatch(r'[^\n]{12,}\.', x) for x in k['t']), k['n'] + ' tiga ayat'); ok(k['a'][0].startswith('https://') and 'noopener' in k['r'], k['n'] + ' pautan')
        ok(J("[...document.querySelectorAll('.ac-c button,.ac-p a')].every(x=>x.offsetHeight>=44)"), f'{w} sasaran < 44px')
        for k, n in JUM.items(): P.click(f'.ac-c [data-k={k}]'); ok(nampak() == n and P.locator('.ac-g:visible').count() == 1, f'{w} tujuan {k}')
        P.click('.ac-c [data-k=""]'); jum = 0
        for h in HARGA: P.click(f'.ac-c [data-h={h}]'); n = nampak(); jum += n; ok(n == sum(k['h'] == h for k in K) and n, f'{w} harga {h}')
        ok(jum == 39, 'jumlah harga'); P.click('.ac-c [data-h=B]'); P.click('.ac-c [data-k=asas]'); ok(P.is_visible('#ac-0') and nampak() == 0, 'mesej kosong')
        P.click('.ac-c [data-h=""]'); P.click('.ac-c [data-k=""]'); P.fill('#ac-q', 'sari kata'); ok(0 < nampak() < 39, 'carian'); P.fill('#ac-q', '')
        ok(J('document.documentElement.scrollWidth-document.documentElement.clientWidth') <= 1, f'{w} limpahan'); ok(not P.e, f'{w} {P.e[:2]}'); P.context.close()
    # Alat yang sudah ada dalam direktori: pautan mesti menunjuk kad yang betul
    D = [a for k in K for a in k['a'] if a.startswith('direktori-ai')]; ok(len(D) == 5, f'pautan direktori {len(D)}')
    for a in D:
        P = buka(a, 390); n = P.locator('.dcard').all_inner_texts(); cari = P.input_value('#dq'); ok(any(x.startswith(cari) for x in n) and len(n) < 10, a + f' {len(n)}'); ok(not P.e, a); P.context.close()
    # Kongsi terus dari telefon (navigator.share)
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); c.add_init_script('navigator.share=d=>{window.__s=d;return Promise.resolve()}'); P = c.new_page(); P.goto(B + 'tips.html'); P.wait_for_timeout(700)
    P.locator('.kongsi button').first.click(); ok(P.evaluate('window.__s.url').endswith('/tips.html') and P.locator('.kongsi button').first.bounding_box()['height'] >= 44, 'butang kongsi'); c.close()
    # English: tiada sisa Bahasa Melayu, penapis masih berfungsi
    c = b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block'); c.add_init_script("localStorage.setItem('lang','en')"); P = c.new_page(); P.goto(B + 'addon-claude.html'); P.wait_for_timeout(1200)
    x = P.inner_text('.wrap'); ok('Useful Claude add-ons' in x and '39 tools' in x, 'EN'); m = re.findall(r'\b(?:yang|untuk|dengan|anda|tidak|daripada|berbayar|percuma)\b', x, re.I); ok(not m, f'EN sisa {m[:5]}')
    P.click('.ac-c [data-h=B]'); ok(P.locator('.ac-k:visible').count() == 2, 'EN penapis')
    c.close(); b.close()
print('BAD', len(bad), bad[:12]) if bad else print('OK addon_claude')
sys.exit(bool(bad))
