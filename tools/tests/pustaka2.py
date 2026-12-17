# Ujian bahagian 10 Pustaka (jubin iframe lazy daripada set data Katalog) + Belajar Framer Motion panel sebenar (gagal dengan baik).
from playwright.sync_api import sync_playwright
B='http://localhost:8770/katalog-efek-html/'
with sync_playwright() as p:
    b=p.chromium.launch();P=b.new_context(viewport={'width':1366,'height':900},service_workers='block').new_page();errs=[]
    P.on('pageerror',lambda e:errs.append(str(e)) if 'serviceWorker' not in str(e) else None)
    P.goto(B+'pustaka.html');P.wait_for_timeout(2500)
    n=P.evaluate("document.querySelectorAll('#vid .tile').length");print('jubin',n)
    ok=n>=90 and P.evaluate("!document.getElementById('s-vid').classList.contains('hidden')")
    P.evaluate("document.getElementById('s-vid').scrollIntoView()");P.wait_for_timeout(1500)
    ld=P.evaluate("[...document.querySelectorAll('#vid iframe')].filter(f=>f.srcdoc).length");print('dimuat',ld);ok=ok and ld>=3
    P.fill('#q','modal');P.wait_for_timeout(400);ok=ok and P.evaluate("[...document.querySelectorAll('#vid .tile')].some(e=>!e.classList.contains('hidden'))")
    P.fill('#q','');P.wait_for_timeout(300)
    ov=P.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth");print('ov',ov)
    P.set_viewport_size({'width':390,'height':800});P.wait_for_timeout(300)
    ov2=P.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth");print('ov mobile',ov2)
    P2=b.new_context(service_workers='block').new_page();P2.route('**/cdn.jsdelivr.net/**',lambda r:r.abort())
    P2.goto(B+'belajar-framer-motion.html');P2.click('#rm-load');P2.wait_for_timeout(700)
    ok=ok and 'Tidak dapat memuat' in P2.inner_text('#rm-st')
    print('pustaka2', 'ok' if ok and not errs and ov<=0 and ov2<=0 else 'GAGAL', errs[:2])
