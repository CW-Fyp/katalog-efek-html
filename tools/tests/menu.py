# Menu & laluan: tiada teks 'undefined'/'null'/'NaN' dalam navigasi, setiap pautan menu wujud, dan "Topik seterusnya" sah.
# Menangkap pepijat seperti entri MENU dengan 2 elemen (tajuk jadi 'undefined') yang tak tertangkap oleh ujian halaman biasa.
import os, re, glob
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
B = 'http://localhost:8770/katalog-efek-html/'
bad = []
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (1366, 390):
        P = b.new_context(viewport={'width': w, 'height': 800}, service_workers='block').new_page()
        P.goto(B + 'index.html'); P.wait_for_timeout(900)
        d = P.evaluate("""()=>{const t=[...document.querySelectorAll('.sitenav,.bsheet,.bnav')].map(e=>e.textContent).join(' ');
          const L=[...document.querySelectorAll('.sitenav a[href],.bsheet a[href]')].map(a=>a.getAttribute('href')).filter(h=>h&&!h.startsWith('#')&&!h.startsWith('http')&&!h.startsWith('javascript'));
          return {t,L:[...new Set(L)]}}""")
        if re.search(r'undefined|null|NaN', d['t']): bad.append((w, 'teks menu rosak', re.findall(r'.{20}(?:undefined|null|NaN).{10}', d['t'])[:3]))
        miss = [h for h in d['L'] if not os.path.exists(os.path.join(ROOT, h.split('#')[0].split('?')[0]))]
        if miss: bad.append((w, 'pautan menu tiada fail', miss[:5]))
        print('menu', w, 'pautan', len(d['L']), 'tiada fail', len(miss))
        P.close()
    # topik seterusnya: setiap halaman dalam LALUAN
    P = b.new_context(viewport={'width': 1366, 'height': 800}, service_workers='block').new_page()
    s = open(os.path.join(ROOT, 'js', 'site.js'), encoding='utf8').read()
    i = s.index('const LALUAN'); pages = re.findall(r"\['([\w-]+\.html)'", s[i:s.index(';', i)])
    for pg in pages:
        P.goto(B + pg); P.wait_for_timeout(250)
        r = P.evaluate("()=>{const n=document.querySelector('.tn-next');const c=document.querySelector('.tn-c');return {c:c&&c.textContent,h:n&&n.getAttribute('href'),t:n&&n.textContent}}")
        if not r['c'] or re.search(r'undefined|null|NaN', (r['c'] or '') + (r['t'] or '')): bad.append((pg, 'topik seterusnya rosak', r))
        elif r['h'] and not os.path.exists(os.path.join(ROOT, r['h'])): bad.append((pg, 'topik seterusnya tiada fail', r['h']))
    print('laluan dikira', len(pages)); b.close()
print('menu', 'GAGAL' if bad else 'ok', bad[:6])
