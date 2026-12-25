# dash-gudang-3d (simulasi, stok, tempahan, pemilihan, simpanan) & dash-pejabat-3d (seret, Aira, kenalan, tugasan, malam). 1366 & 390, tanpa WebGL, English, XSS.
import sys
from playwright.sync_api import sync_playwright
B = 'http://localhost:8770/katalog-efek-html/'; bad = []; X = '<img src=x onerror=window.__x=1>'
GL = ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']
def ok(c, m):
    if not c: bad.append(m)
with sync_playwright() as p:
    b = p.chromium.launch(args=GL); b0 = p.chromium.launch(args=['--disable-gpu', '--disable-3d-apis'])
    def buka(u, w=1366, br=None, en=False):
        c = (br or b).new_context(viewport={'width': w, 'height': 800}, service_workers='block', accept_downloads=True); P = c.new_page(); P.e = []
        P.on('pageerror', lambda e: P.e.append(str(e)[:140])); P.on('console', lambda m: P.e.append(m.text[:140]) if m.type == 'error' and 'WebGL' not in m.text and 'ERR_' not in m.text and '404' not in m.text else None)
        P.goto(B + u); P.wait_for_timeout(1500); return P
    lebih = 'Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-innerWidth'
    isi = lambda P, d: [P.fill(f'#dlg [name={k}]', v) for k, v in d.items()]
    for w, br in ((1366, None), (390, None), (1366, b0)):
        t = f'{w}{" tanpa GL" if br else ""} '
        # ---- gudang
        P = buka('templates/dash-gudang-3d.html', w, br); J = P.evaluate; ok(J('!!P3') == (br is None), t + 'P3'); ok(P.locator('.tiada3d').count() == (br is not None), t + 'mesej tiada 3D')
        J("D.main=false;D.auto=false"); a = J("[St('S2').palet,St('S5').palet]"); J("for(let i=0;i<1400;i++)langkahSim(.1)"); z = J("[St('S2').palet,St('S5').palet,D.hantar.filter(h=>h.st===5).length,D.hantar.length]")
        ok(z[0] == a[0] - 5 and z[1] == a[1] + 6 and z[2] == 4 and z[3] == 4, f'{t}simulasi {a} {z}')   # 8 palet keluar (3 sudah dimuat), 6 masuk
        ok(J("(()=>{D.auto=true;for(let i=0;i<9000;i++){langkahSim(.1);const d=D.hantar.filter(h=>h.st>=1&&h.st<5).map(h=>h.dok);if(new Set(d).size!==d.length)return'dok bertindih';if(D.stok.some(s=>s.palet<0||s.palet%1))return'stok rosak'}return D.hantar.length<45})()") is True, t + 'simulasi panjang')
        for h in 'stok hantar dok fork kru laporan tetapan utama'.split(): J(f"pergi('{h}')"); P.wait_for_timeout(120); ok(J(lebih) <= 0, f'{t}limpahan gudang {h}'); ok(P.locator('#jejak' if h == 'utama' else '#hal h1').first.is_visible(), t + 'halaman ' + h)
        J("pergi('stok')"); P.click('[data-a=stok]'); isi(P, {'nama': X, 'sku': 'X-1', 'lok': 'Z9', 'palet': '12'}); P.click('[data-simpan]'); ok(P.locator('#hal tbody tr').count() == 8, t + 'tambah stok'); P.fill('#qS', 'x-1'); ok(P.locator('#hal tbody tr').count() == 1 and P.evaluate("document.activeElement.id") == 'qS', t + 'cari stok')
        P.click('[data-d="-1"]'); ok(J("D.stok[0].palet") == 11, t + 'laras'); P.click('#hal tbody [data-a=stok]'); P.click('[data-padam]'); ok(J('D.stok.length') == 7, t + 'padam')
        J("D.hantar=[];D.auto=false;D.stok.forEach(s=>s.palet=90);pergi('hantar')"); P.click('[data-a=hantar]'); P.select_option('#dlg [name=arah]', 'keluar'); isi(P, {'plat': 'AAA 1', 'bandar': 'Muar', 'n': '4'}); P.click('[data-simpan]'); ok(J("D.hantar.length===1&&D.hantar[0].n===4&&D.hantar[0].st===0"), t + 'tempah lori')
        J("St(D.hantar[0].item).palet=0"); P.click('[data-a=hantar]:not([data-id])'); P.select_option('#dlg [name=arah]', 'keluar'); isi(P, {'plat': 'B', 'bandar': 'C'}); P.click('[data-simpan]'); ok(J('D.hantar.length') == 1, t + 'stok tidak cukup diterima')
        J("pergi('fork')"); P.click('[data-a=cas][data-id=FL-01]'); ok(J("F('FL-01').st") == 'cas', t + 'cas'); J("pergi('kru')"); P.click('[data-a=rehat][data-id=K2]'); ok(J("F('FL-02').st") == 'henti', t + 'rehat hentikan forklift')
        J("pergi('laporan')")
        with P.expect_download() as d: P.click('[data-a=csvH]')
        ok('Muar' in open(d.value.path(), encoding='utf-8-sig').read(), t + 'CSV'); J("pergi('utama');pilihId('FL-03')"); ok(P.is_visible('#butir') and 'FL-03' in P.inner_text('#butir'), t + 'butiran'); P.keyboard.press('Escape'); ok(not P.is_visible('#butir'), t + 'Esc')
        if br is None:
            if w > 860:   # forklift pertama yang tidak terlindung oleh panel
                J("P3.reset();D.fork.forEach(f=>f.st='henti')"); P.wait_for_timeout(1800)
                q = J("(()=>{for(const f of D.fork){const g=W.titik(f.id).position,t=P3.titik(g.x,1.2,g.z),b=$('#k3').getBoundingClientRect();if(t&&document.elementFromPoint(t[0]+b.left,t[1]+b.top)?.id==='k3')return[f.id,t[0]+b.left,t[1]+b.top]}})()")
                ok(q, t + 'tiada forklift nampak'); q and P.mouse.click(q[1], q[2]); ok(q and J('pilih') == q[0], f"{t}klik 3D {q} {J('pilih')}")
            j = J('P3.K.jarak'); P.click('[data-z=masuk]'); ok(J('P3.K.jarak') < j, t + 'zum')
        P.fill('#q', 'beras'); ok(P.locator('#hasil button').count() == 1, t + 'carian atas'); P.click('#hasil button'); ok(J('hal') == 'stok', t + 'carian buka stok'); J('simpan()'); P.reload(); P.wait_for_timeout(900); ok(J("D.hantar.length>=1&&D.hantar[0].bandar==='Muar'"), t + 'simpanan')
        J("pergi('tetapan')"); P.click('[data-a=reset]'); ok(J("D.hantar[0].bandar") == 'Muar', t + 'reset tanpa sah'); P.click('[data-a=reset]'); ok(J("D.stok.length===7&&D.hantar.length>=4"), t + 'reset'); ok(J('window.__x') is None, t + 'XSS gudang'); ok(not P.e, f'{t}ralat {P.e[:2]}'); P.context.close()
        # ---- pejabat
        P = buka('templates/dash-pejabat-3d.html', w, br); J = P.evaluate
        for h in 'jualan kenalan tugas pasukan laporan tetapan utama'.split(): J(f"pergi('{h}')"); P.wait_for_timeout(120); ok(J(lebih) <= 0, f'{t}limpahan pejabat {h}')
        J("pergi('jualan')"); P.wait_for_timeout(800)
        if w > 860:
            k = P.locator('[data-kad=T1]').bounding_box(); l = P.locator('[data-lj="2"]').bounding_box(); P.mouse.move(k['x'] + 60, k['y'] + 20); P.mouse.down(); P.mouse.move(l['x'] + 40, l['y'] + 90, steps=6); ok(P.locator('.hantu').count() == 1, t + 'hantu'); P.mouse.up(); ok(J("Dl('T1').st") == 2 and P.locator('.hantu').count() == 0, t + 'seret')
        else: J("alih(Dl('T1'),2)")
        P.click('[data-a=maju][data-id=T1]'); ok(J("Dl('T1').st") == 3, t + 'maju'); a = J('jum(menang())'); P.click('[data-a=maju][data-id=T1]'); ok(J('jum(menang())') == a + 35000 and J("Kn('C1').jenis") == 2, t + 'menang')
        P.click('#bTb'); isi(P, {'syk': X, 'tajuk': '=1+1', 'nilai': '5000'}); P.click('[data-simpan]'); ok(J('D.deal.length') == 17, t + 'tawaran baharu')
        with P.expect_download() as d: P.click('[data-a=csv]')
        ok('"\'=1+1"' in open(d.value.path(), encoding='utf-8-sig').read(), t + 'CSV formula')
        J("pergi('kenalan')"); P.fill('#iN', X); P.click('#fN .bt'); ok(P.locator('.nota li').first.inner_text().startswith('<img'), t + 'catatan'); P.fill('[data-q=qK]', 'kelvin'); ok(P.locator('.sn button').count() == 1 and 'Kelvin' in P.inner_text('.kn2 h1'), t + 'cari kenalan')
        P.click('#bAi'); n = J('D.tugas.length')
        for q, h in (('tawaran terbesar', 'Bank Kestrel'), ('tambah tugasan Beli kopi', 'ditambah'), ('hari ini', 'Beli kopi'), ('ringkasan', 'Sasaran'), ('rafiq', 'Rafiq Johan'), ('xyz', 'Saya boleh jawab'), (X, X)): P.fill('#iA', q); P.keyboard.press('Enter'); P.wait_for_timeout(420); r = P.locator('#msj .p').last.inner_text(); ok(h in r, f'{t}Aira {q}: {r[:60]}')
        ok(J('D.tugas.length') == n + 1, t + 'tugasan Aira'); P.click('#xAi'); J("pergi('tugas')"); P.click('.cek'); ok(J("D.tugas.filter(t=>t.siap).length") == 1, t + 'cek'); P.click('#glp'); ok(J("document.documentElement.hasAttribute('data-gelap')"), t + 'malam')
        J("pergi('pasukan')"); P.click('[data-a=kru][data-id=K2]'); P.click('[data-padam]'); ok(J("D.kru.length===6&&!D.deal.some(d=>d.milik==='K2')"), t + 'pindah kerja'); P.click('[data-a=kru]:not([data-id])'); isi(P, {'nama': 'Uji Baru', 'tugas': 'Pelatih'}); P.click('[data-simpan]'); J("pergi('utama')"); P.wait_for_timeout(1200)
        if br is None: ok(J("!!W.titik(D.kru[6].id)&&!W.titik('K2')"), t + 'orang 3D'); J("pilihId('K4')"); P.click('[data-a=keOrang]'); ok(J("aSt.ke") == 'K4', t + 'Aira terbang'); J("for(let i=0;i<200;i++)W.kemas(.05,i*.05)"); ok(J("Math.hypot(W.titik('AIRA').position.x-W.titik('K4').position.x,W.titik('AIRA').position.z-W.titik('K4').position.z)") < 3 or J('!aSt.ke'), t + 'Aira sampai'); P.click('#vA'); ok(J('P3.K.pitch') == 1.5, t + 'dari atas')
        P.reload(); P.wait_for_timeout(900); ok(J("D.kru.length===7&&D.gelap===true"), t + 'simpanan pejabat'); ok(J('window.__x') is None, t + 'XSS pejabat'); ok(not P.e, f'{t}ralat pejabat {P.e[:2]}'); P.context.close()
    # ---- English
    P = buka('templates-en/dash-gudang-3d.html'); x = P.inner_text('body'); ok('Stock on hand' in x or 'Current stock' in x, 'EN gudang'); ok(not any(k in x for k in ('Menuju', 'Lori ', 'Palet', 'Jejak', 'tapak')), 'EN gudang sisa ' + ','.join(k for k in ('Menuju', 'Lori ', 'Palet', 'Jejak', 'tapak') if k in x)); P.context.close()
    P = buka('templates-en/dash-pejabat-3d.html'); x = P.inner_text('body'); ok('Boardroom' in x and not any(k in x for k in ('Bilik', 'Ruang', 'Sasaran', 'menunggu', 'Tawaran')), 'EN pejabat'); P.evaluate("A.aira();sebut(jawab('biggest deals'))"); P.wait_for_timeout(200); ok('Biggest deals' in P.locator('#msj .p').last.inner_text(), 'EN Aira'); P.context.close(); b.close(); b0.close()
print(' GAGAL ' + str(bad) if bad else 'dash 3D OK'); sys.exit(bool(bad))
