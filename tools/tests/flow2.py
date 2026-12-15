# Ujian aliran 5 laman penuh (pelancongan, kerja, acara, projek, komuniti): log masuk, tindakan utama, admin.
# Penilaian = perubahan DATA dalam localStorage (bilangan elemen tatasusunan), bukan hanya teks skrin.
# Hasil cetak "GAGAL ..." jika mana-mana semakan palsu (dikesan oleh jalan-ujian.sh).
import json, datetime
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/templates/penuh-'
KEY = {'pelancongan': 'jelajahnusa', 'kerja': 'kerjayamy', 'acara': 'tiketkita', 'projek': 'kerjaruang', 'komuniti': 'forumbina'}
FUT = (datetime.date.today() + datetime.timedelta(days=40)).isoformat()

def count(o):
    if isinstance(o, list): return len(o) + sum(count(x) for x in o)
    if isinstance(o, dict): return sum(count(x) for x in o.values())
    return 0

def run(n, fn):
    res = []; errs = []
    with sync_playwright() as p:
        b = p.chromium.launch(); P = b.new_context(viewport={'width': 1280, 'height': 900}, service_workers='block').new_page()
        P.on('pageerror', lambda e: errs.append(str(e))); P.on('dialog', lambda d: d.accept())
        P.goto(B + n + '.html'); P.wait_for_timeout(500)
        db = lambda: json.loads(P.evaluate(f"localStorage.getItem('{KEY[n]}-full-v1')") or 'null')
        sess = lambda: P.evaluate(f"localStorage.getItem('{KEY[n]}-sess-v1')")
        go = lambda h, sel=None: (P.evaluate(f"location.hash='{h}'"), P.wait_for_timeout(500), sel and P.wait_for_selector(sel, timeout=5000))
        def chk(nama, ok): res.append((nama, bool(ok)))
        def role(txt): P.evaluate("t=>[...document.querySelectorAll('button[data-role]')].find(b=>b.textContent.includes(t)).click()", txt); P.wait_for_timeout(500)
        def fill(sel):
            for e in P.query_selector_all(f'{sel} [name]'):
                t = e.get_attribute('type') or e.evaluate('x=>x.tagName.toLowerCase()'); nm = e.get_attribute('name')
                if t in ('checkbox', 'radio', 'hidden', 'submit', 'button') or nm == 'promo': continue
                if t == 'select': e.select_option(index=1 if len(e.query_selector_all('option')) > 1 else 0)
                elif t == 'select-one': e.select_option(index=len(e.query_selector_all('option')) - 1)
                elif t == 'range': e.evaluate("x=>{x.value=Math.round((+x.min+ +x.max)/2);x.dispatchEvent(new Event('input',{bubbles:true}))}")
                elif t == 'email': e.fill('ujian@contoh.my')
                elif t == 'date': e.fill(FUT)
                elif t == 'number': e.fill(e.get_attribute('min') or '2')
                elif t == 'tel': e.fill('012-3456789')
                else: e.fill('Ujian ' + nm)
        def login(em, pw):
            go('#masuk', '#loginForm'); P.fill('#loginForm [name=email]', em); P.fill('#loginForm [name=pass]', pw); P.click('#loginForm button'); P.wait_for_timeout(900)
        def bad_login(em):
            go('#masuk', '#loginForm'); P.fill('#loginForm [name=email]', em); P.fill('#loginForm [name=pass]', 'salah-salah'); P.click('#loginForm button'); P.wait_for_timeout(500)
            return not sess()
        fn(P, db, sess, go, chk, role, fill, login, bad_login, count)
        b.close()
    gagal = [r for r in res if not r[1]]
    print(n, 'GAGAL' if gagal else 'ok', res, errs[:3])

def pelancongan(P, db, sess, go, chk, role, fill, login, bad_login, count):
    chk('log masuk salah ditolak', bad_login('aina@contoh.my'))
    login('aina@contoh.my', 'demo123'); chk('log masuk betul', sess())
    go('#pakej-p1', '#bookForm'); a = count(db()); fill('#bookForm'); P.click('#bookForm button[type=submit], #bookForm .btn.acc'); P.wait_for_timeout(500)
    chk('tempahan disimpan', count(db()) > a)
    go('#tempahan'); chk('tempahan dipapar', len(P.inner_text('body')) > 600 and 'RM' in P.inner_text('body'))
    role('Admin Agensi'); go('#admin'); chk('admin dibuka', len(P.inner_text('body')) > 800)

def kerja(P, db, sess, go, chk, role, fill, login, bad_login, count):
    chk('log masuk salah ditolak', bad_login('aiman@contoh.my'))
    login('aiman@contoh.my', 'demo123'); chk('log masuk calon', sess())
    go('#kerja-j3', '#applyForm'); a = count(db()); fill('#applyForm'); P.click('#applyForm button[type=submit], #applyForm .btn.acc'); P.wait_for_timeout(500)
    chk('permohonan disimpan', count(db()) > a)
    go('#permohonan'); chk('permohonan dipapar', len(P.inner_text('body')) > 700)
    go('#resume', '#cvForm'); s0 = json.dumps(db()); fill('#cvForm'); P.click('#cvForm button[type=submit], #cvForm button'); P.wait_for_timeout(400)
    chk('resume dikemas kini', json.dumps(db()) != s0)
    role('Majikan ATS'); go('#majikan'); chk('papan majikan dibuka', len(P.inner_text('body')) > 800)

def acara(P, db, sess, go, chk, role, fill, login, bad_login, count):
    chk('log masuk salah ditolak', bad_login('farah@contoh.my'))
    login('farah@contoh.my', 'demo123'); go('#kerusi-e1', '.seat')
    d0 = db(); P.click('.seat:not(.sold)'); P.wait_for_timeout(200); fill('#buyForm'); P.click('#buyForm button[type=submit], #buyForm .btn.acc'); P.wait_for_timeout(600)
    s0 = json.dumps(d0); chk('tiket dibeli', json.dumps(db()) != s0 and 'TK-' in P.inner_text('body'))
    go('#tiket'); chk('e-tiket dipapar', P.query_selector('svg, canvas, .qr') is not None and len(P.inner_text('body')) > 500)
    role('Penganjur'); go('#penganjur'); t0 = P.inner_text('body')
    P.fill('#scanForm [name=kod]', 'TIDAK-WUJUD-000'); P.click('#scanForm button'); P.wait_for_timeout(400)
    chk('kod palsu tidak lulus', P.inner_text('body') != t0 or 'tidak' in P.inner_text('body').lower())

def projek(P, db, sess, go, chk, role, fill, login, bad_login, count):
    chk('log masuk salah ditolak', bad_login('klien@contoh.my'))
    go('#anggaran', '#quoteForm'); a = count(db()); fill('#quoteForm'); P.click('#quoteForm button[type=submit], #quoteForm .btn.acc'); P.wait_for_timeout(500)
    chk('sebut harga disimpan', count(db()) > a or json.dumps(db()).count('Ujian') > 0)
    login('klien@contoh.my', 'demo123'); go('#ruang'); s0 = json.dumps(db())
    P.click('button:has-text("Majukan")'); P.wait_for_timeout(400); chk('kanban dimajukan', json.dumps(db()) != s0)
    go('#invois'); s1 = json.dumps(db()); P.click('button:has-text("Bayar FPX")'); P.wait_for_timeout(600)
    chk('invois dibayar', json.dumps(db()) != s1 or 'Dibayar' in P.inner_text('body') or 'Lunas' in P.inner_text('body'))
    role('Admin Agensi'); go('#admin'); chk('admin dibuka', len(P.inner_text('body')) > 800)

def komuniti(P, db, sess, go, chk, role, fill, login, bad_login, count):
    chk('log masuk salah ditolak', bad_login('aiman@contoh.my'))
    login('aiman@contoh.my', 'demo123'); go('#tanya', '#askForm'); a = count(db()); fill('#askForm'); P.click('#askForm button[type=submit], #askForm .btn'); P.wait_for_timeout(500)
    chk('soalan disimpan', count(db()) > a)
    go('#soalan-q2', '#ansForm'); a = count(db()); fill('#ansForm'); P.click('#ansForm button[type=submit], #ansForm .btn'); P.wait_for_timeout(500)
    chk('jawapan disimpan', count(db()) > a)
    go('#soalan-q3'); s0 = json.dumps(db()); P.click('button:has-text("▲") >> nth=-1'); P.wait_for_timeout(300)
    chk('undi mengubah data', json.dumps(db()) != s0)
    role('Moderator'); go('#admin'); chk('moderator dibuka', len(P.inner_text('body')) > 800)
    s1 = json.dumps(db()); fill('#notisForm'); P.click('#notisForm button'); P.wait_for_timeout(300); chk('pengumuman dikemas kini', json.dumps(db()) != s1)

for n, f in (('pelancongan', pelancongan), ('kerja', kerja), ('acara', acara), ('projek', projek), ('komuniti', komuniti)):
    try: run(n, f)
    except Exception as ex: print(n, 'GAGAL EXC', str(ex)[:300])
