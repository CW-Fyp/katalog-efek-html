from playwright.sync_api import sync_playwright
B='http://localhost:8770/katalog-efek-html/templates/penuh-'
def run(n,fn):
    with sync_playwright() as p:
        b=p.chromium.launch();c=b.new_context(viewport={'width':1280,'height':900},service_workers='block');P=c.new_page();errs=[]
        P.on('pageerror',lambda e:errs.append(str(e)));P.on('dialog',lambda d:d.accept())
        P.goto(B+n+'.html');P.wait_for_timeout(500)
        def login(e='aina@contoh.my',pw='demo123'):
            P.evaluate("location.hash='#/akaun'");P.wait_for_timeout(200);P.fill('[name=email]',e);P.fill('[name=pass]',pw);P.click('form[data-sub=login] button');P.wait_for_timeout(300)
        def go(h):P.evaluate(f"location.hash='{h}'");P.wait_for_timeout(250)
        try: r=fn(P,login,go)
        except Exception as ex: r='EXC '+str(ex)[:200]
        print(n,r,errs[:3]);b.close()
def sekolah(P,login,go):
    go('#/keputusan');P.click('[data-act=ex]');P.wait_for_timeout(200);t=P.inner_text('#app');ok1='Purata' in t
    go('#/daftar');P.fill('[name=nama]','Ali Demo');P.fill('[name=ic]','200101-10-0001');P.fill('[name=lahir]','2020-01-01');P.click('form[data-sub=d1] button');P.wait_for_timeout(200)
    P.fill('[name=penjaga]','Encik Demo');P.fill('[name=tel]','012-0');P.fill('[name=emel]','aina@contoh.my');P.fill('[name=alamat]','Jalan 1');P.click('form[data-sub=d2] button[type=submit]');P.wait_for_timeout(200);P.click('[data-act=dhantar]');P.wait_for_timeout(200)
    login();return (ok1,'Ali Demo' in P.inner_text('#app'))
def bengkel(P,login,go):
    go('#/jejak');P.click('[data-act=jx]');P.wait_for_timeout(200);a='Dibaiki' in P.inner_text('#app')
    go('#/servis');P.click('[data-act=bk]');go('#/anggaran');t=P.inner_text('#app')
    go('#/tempah');P.fill('[name=nama]','X');P.fill('[name=tel]','1');P.fill('[name=emel]','aina@contoh.my');P.fill('[name=plat]','abc1');P.fill('#td','2030-01-01');P.dispatch_event('#td','change');P.wait_for_timeout(200)
    P.click('.slots button:not([disabled])');P.click('form[data-sub=tb] button[type=submit]');P.wait_for_timeout(300);return (a,'RM' in t,'ABC1' in P.evaluate("localStorage.getItem('autopro-db-v1')"))
def salun(P,login,go):
    go('#/tempah');P.click('[data-act=ps]');P.click('[data-act=py]');P.fill('#td','2030-01-01');P.dispatch_event('#td','change');P.wait_for_timeout(200);P.click('.slots button:not([disabled])')
    P.fill('[name=nama]','X');P.fill('[name=tel]','1');P.fill('[name=emel]','aina@contoh.my');P.click('form[data-sub=tb] button[type=submit]');P.wait_for_timeout(300);t=P.inner_text('#app')
    go('#/galeri');P.fill('.gs','20');P.dispatch_event('.gs','input');login();go('#/ganjaran');return ('Menunggu' in P.evaluate("localStorage.getItem('ayu-salun-db-v1')"),'mata' in P.inner_text('#app'))
def gim(P,login,go):
    login();go('#/jadual');P.click('.chips button:nth-child(3)');P.wait_for_timeout(200);P.click('[data-act=tk]:not([disabled])');P.wait_for_timeout(200);t=P.inner_text('#app')
    go('#/kalkulator');P.fill('[name=bb]','70');P.fill('[name=tb]','170');P.fill('[name=um]','25');P.click('form[data-sub=bmi] button');P.wait_for_timeout(200);k=P.inner_text('#app')
    go('#/pelan');P.click('[data-act=sj]');P.wait_for_timeout(300);return (True,'BMI' in k and '24' in k,'ahli' in P.url or 'FitZone' in P.inner_text('#app'))
def tuisyen(P,login,go):
    go('#/kelas');P.click('[data-act=dk]');P.fill('dialog [name=nama]','Pelajar Baru');P.fill('dialog [name=emel]','baru@contoh.my');P.fill('dialog [name=tel]','1');P.click('dialog button[type=submit]');P.wait_for_timeout(300)
    go('#/kuiz');P.click('[data-act=qs]');
    for i in range(5):
        P.click('[data-act=qa]');P.click('[data-act=qn]')
    r='%' in P.inner_text('#app')
    login();go('#/akaun');P.click('[data-act=by]');P.wait_for_timeout(200);return (r,'Resit' in P.inner_text('#app'))
for n,f in (('sekolah',sekolah),('bengkel',bengkel),('salun',salun),('gim',gim),('tuisyen',tuisyen)): run(n,f)
