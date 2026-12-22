# Setiap templat: blok "Untuk belajar" mesti duduk DI BAWAH templat dan selebar halaman (pernah menindih dashboard-lanjutan kerana body flex).
import glob, os, sys
from playwright.sync_api import sync_playwright
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); bad = []
JS = """()=>{const i=document.querySelector('#tpl-info');if(!i)return 'tiada blok';const q=i.getBoundingClientRect(),c=document.documentElement.clientWidth;let s=0;
for(let e=i.previousElementSibling;e;e=e.previousElementSibling){const y=getComputedStyle(e);if(/fixed|absolute/.test(y.position)||y.display==='none'||/SCRIPT|STYLE/.test(e.tagName))continue;const z=e.getBoundingClientRect();if(z.height>5&&z.width>5)s=Math.max(s,z.bottom-q.top)}
return s>4?'menindih '+Math.round(s)+'px':q.width<c*.85?'sempit '+Math.round(q.width)+'/'+c:''}"""
with sync_playwright() as p:
    b = p.chromium.launch(); F = sorted(glob.glob(os.path.join(R, 'templates', '*.html')))
    for w in (1440, 390):
        P = b.new_context(viewport={'width': w, 'height': 900}, service_workers='block').new_page()
        for f in F:
            n = os.path.basename(f); P.goto('http://localhost:8770/katalog-efek-html/templates/' + n, wait_until='domcontentloaded'); P.wait_for_timeout(100); r = P.evaluate(JS)
            if r: bad.append(f'{n}@{w}: {r}')
    b.close()
print('GAGAL ' + str(bad) if bad else f'susun info OK ({len(F)} templat)'); sys.exit(bool(bad))
