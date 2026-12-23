# Mod English: carian (katalog, 🔍, templat), chatbot, pratonton PHP, gambar kecil, ayat glosari. Serta bar beban di Efek.
import glob
from playwright.sync_api import sync_playwright
U='http://localhost:8770/katalog-efek-html/';bad=[]
def ok(x,m):
    if not x: bad.append(m)
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':1280,'height':850},service_workers='block',reduced_motion='reduce')
    c.route('**/*',lambda r:r.continue_() if 'localhost' in r.request.url else r.abort())
    P=c.new_page();P.on('pageerror',lambda e:'sandbox' in str(e) or bad.append('RALAT '+str(e)[:120]))
    P.goto(U+'efek.html');P.wait_for_timeout(900)
    W=P.evaluate("[...document.querySelectorAll('.catcard')].map(e=>[...e.querySelectorAll('.nisbah i')].map(i=>i.getBoundingClientRect().width/i.parentNode.getBoundingClientRect().width*100).reduce((a,x)=>a+x,0))")
    ok(len(W)>15 and all(x>94 for x in W),'bar beban kosong')
    P.evaluate("localStorage.setItem('lang','en')")
    P.goto(U+'templat.html');P.wait_for_timeout(1500)
    for q,f in(('restaurant','restoran'),('wedding','kahwin'),('clinic','klinik')):
        P.fill('#q',q);P.wait_for_timeout(200);ok(f in P.evaluate("[...document.querySelectorAll('.tp:not(.hidden)')].map(e=>e.dataset.f)"),'templat '+q)
    P.fill('#q','zzzq');P.wait_for_timeout(200);ok(P.locator('.tp:not(.hidden)').count()==0,'templat zzzq patut kosong')
    ok(P.evaluate("[...document.querySelectorAll('.tp img')].every(i=>/templates-en\\/thumbs\\/.*webp/.test(i.src))"),'gambar kecil English')
    P.evaluate("openSearch()");P.wait_for_timeout(700);P.fill('.srch input','restaurant');P.wait_for_timeout(300);ok('Full Restaurant Site' in P.locator('.srch .rs').inner_text(),'carian 🔍')
    P.goto(U+'templates-en/homestay.html');P.wait_for_timeout(500);P.click('#chatFab')
    for q,a in(('swimming pool for 6 people under RM500','with swimming pool, for 6 people, under RM500'),('how do I pay?','not charged')):
        P.fill('#chatText',q);P.press('#chatText','Enter');P.wait_for_timeout(700);ok(a in P.locator('.msg.bot').last.inner_text(),'bot: '+q)
    P.goto(U+'templates-en/penuh-kedai.html');P.wait_for_timeout(600);P.click('#chatToggle');P.fill('#chatPanel input','voucher');P.press('#chatPanel input','Enter');ok('JIMAT10' in P.locator('.msg.bot').last.inner_text(),'bot kedai')
    P.goto(U+'templates-en/shop-farmasi.html');P.wait_for_timeout(500);n=len(P.inner_text('body'));P.fill('#q','fever');P.wait_for_timeout(300);m=len(P.inner_text('body'));P.fill('#q','zzzq');P.wait_for_timeout(300);ok(len(P.inner_text('body'))<m<n,'carian farmasi')
    for f,t in(('kurierku/index','Your courier operations on'),('ruai/index','Inbox'),('homestay/index','homestays')):
        P.goto(U+f'pratonton/{f}.html');P.wait_for_timeout(400);ok(t in P.inner_text('body') and P.evaluate("document.documentElement.lang")=='en','pratonton '+f)
    P.goto(U+'belajar-api.html');P.wait_for_timeout(1300);L=P.evaluate("document.body.innerText.replace(/\\n/g,'')");ok('from your browser' in L and 'browser yours' not in L,'ayat glosari');ok(P.locator('.gq[data-i]').count()>3,'butang ?')
    # BM tidak terkesan
    P.evaluate("localStorage.removeItem('lang')");P.goto(U+'pratonton/kurierku/index.html');P.wait_for_timeout(300);ok('Operasi kurier anda' in P.inner_text('body'),'pratonton BM')
A={f.split('/')[-1].split('.')[0] for f in glob.glob('templates/*.html')};B={f.split('/')[-1].split('.')[0] for f in glob.glob('templates-en/thumbs/*.webp')};ok(A==B,'thumb kurang: '+str(A-B))
[print('  ',x) for x in bad];print('BAD',len(bad))
