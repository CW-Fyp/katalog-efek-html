# Ujian semua butang dalam pelayar. Perlu: pip install playwright && playwright install chromium
# Jalankan: python3 ujian/e2e.py
import asyncio, pathlib, sys
from playwright.async_api import async_playwright
URL=(pathlib.Path(__file__).resolve().parent.parent/'index.html').as_uri()
ok=0; bad=[]
def t(n,c):
    global ok
    if c: ok+=1; print('  ok ',n)
    else: bad.append(n); print('  GAGAL',n)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
        c=await b.new_context(viewport={'width':1440,'height':900}); pg=await c.new_page(); errs=[]
        pg.on('console',lambda m: errs.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e: errs.append('PAGEERR '+str(e)))
        await pg.goto(URL); await pg.wait_for_timeout(700)
        # hidup: jam dan angka bergerak
        a=await pg.evaluate("Sim.S.t"); await pg.wait_for_timeout(1500); b2=await pg.evaluate("Sim.S.t"); t('jam simulasi bergerak', b2>a)
        # hentikan lukisan peta supaya ujian laju; simulasi kekal hidup
        await pg.evaluate("window.__f=MapView.frame; MapView.frame=()=>{}")
        # setiap pautan menu
        for id in ['peta','pesanan','rider','hab','pelanggan','analitik','bayaran','tetapan','pusat']:
            await pg.click(f'#rail a[href="#/{id}"]:not(.logo)'); await pg.wait_for_timeout(80)
            h=await pg.inner_text('#main h1'); t(f'menu {id} -> "{h}"', await pg.evaluate("UI.page")==id and len(h)>0)
        # kelajuan
        await pg.click('.live'); t('kelajuan 60x', await pg.evaluate("UI.speed")==60); await pg.click('.live'); await pg.click('.live'); t('kelajuan pusing balik 20x', await pg.evaluate("UI.speed")==20)
        # tapis hab
        await pg.select_option('.hubsel select','KTL'); await pg.wait_for_timeout(100)
        r1=await pg.evaluate("Sim.today('KTL').rev"); txt=await pg.get_attribute('.hero .roll','aria-label'); t(f'tapis hab ubah jualan ({txt})', txt.replace('RM','').replace(',','').strip()[:2]==str(round(r1))[:2])
        await pg.click('#rail a[href="#/analitik"]'); await pg.wait_for_timeout(80); t('analitik ikut hab', await pg.locator('.hb li').count()==1)
        await pg.select_option('.hubsel select','all'); await pg.wait_for_timeout(80)
        for d in ['7','90','30']:
            await pg.click(f'[data-act="arange:{d}"]'); n=await pg.locator('.line .hit').count(); t(f'analitik {d} hari', n==int(d))
        await pg.hover('.line .hit:nth-of-type(5)'); await pg.wait_for_timeout(60); t('petua carta muncul', await pg.is_visible('#tip') and 'pesanan' in await pg.inner_text('#tip'))
        # auto-hantar
        await pg.click('.auto .sw'); t('auto-hantar tutup', not await pg.evaluate("Sim.S.auto"))
        await pg.evaluate("Sim.step(9)"); await pg.click('#rail a[href="#/pesanan"]'); await pg.wait_for_timeout(100)
        t('chip "Siap, tunggu rider" muncul', await pg.locator('text=Siap, tunggu rider').count()>0)
        oid=await pg.evaluate("Sim.S.orders.find(o=>o.state==='ready'&&!o.rider&&Sim.candidates(o.hub).length).id")
        await pg.click(f'[data-act="order:{oid}"]'); await pg.wait_for_timeout(100); await pg.click('[data-act^="assign:"]'); t('hantar rider manual', bool(await pg.evaluate("id=>Sim.order(id).rider",oid)))
        await pg.keyboard.press('Escape'); await pg.wait_for_timeout(80); t('Esc tutup laci', not await pg.evaluate("document.querySelector('#dlg').open"))
        # seret kad Baharu -> Dibungkus -> langkau
        await pg.evaluate("UI.speed=1; Sim.S.orders.forEach(o=>{if(o.state==='new')o.acceptAt=1e9}); let r=Sim.addOrder({name:'Uji Seret',area:'pasar',lines:[{id:'susu',q:1}]}); r.order.acceptAt=1e9; window.__o=r.order.id; render()")
        o=await pg.evaluate("__o"); await pg.drag_and_drop(f'.ocard[data-id="{o}"]','.bcol[data-col="packing"] > header'); await pg.wait_for_timeout(120); t('seret Baharu ke Dibungkus', await pg.evaluate("Sim.order(__o).state")=='packing')
        await pg.drag_and_drop(f'.ocard[data-id="{o}"]','.bcol[data-col="done"] > header'); await pg.wait_for_timeout(120); t('langkau lajur ditolak', await pg.evaluate("Sim.order(__o).state")=='packing')
        await pg.drag_and_drop(f'.ocard[data-id="{o}"]','.bcol[data-col="way"] > header'); await pg.wait_for_timeout(120); s=await pg.evaluate("[Sim.order(__o).state,!!Sim.order(__o).rider]"); t(f'seret ke Dalam perjalanan {s}', s[0]=='way' or s[1])
        t('morph tidak terkunci selepas seret', not await pg.evaluate("UI.drag"))
        # carian halaman, jadual, lewat
        await pg.fill('[data-in="oq"]','Uji Seret'); await pg.wait_for_timeout(650); t('carian pesanan', await pg.locator('.ocard').count()==1 and await pg.input_value('[data-in="oq"]')=='Uji Seret')
        await pg.click('[data-act="oview:jadual"]'); t('paparan jadual', await pg.locator('tbody tr').count()==1); await pg.fill('[data-in="oq"]','zzz'); await pg.wait_for_timeout(60); t('keadaan kosong', await pg.is_visible('text=Tiada pesanan sepadan')); await pg.fill('[data-in="oq"]',''); await pg.click('[data-act="olate"]'); await pg.click('[data-act="olate"]'); await pg.click('[data-act="oview:papan"]')
        # borang pesanan baru + XSS
        await pg.click('.top [data-act="new"]'); await pg.click('[data-act="fsend"]'); t('borang kosong ditolak', 'nama' in (await pg.inner_text('.err')).lower())
        await pg.fill('[data-in="f.name"]','<img src=x onerror=window.__x=1>'); await pg.click('[data-act="fsend"]'); t('kawasan wajib', 'kawasan' in (await pg.inner_text('.err')).lower())
        await pg.select_option('[data-ch="f.area"]','tepi'); await pg.click('[data-act="fsend"]'); t('barang wajib', 'barang' in (await pg.inner_text('.err')).lower())
        await pg.click('[data-act="fq:susu:1"]'); await pg.click('[data-act="fq:susu:1"]'); await pg.click('[data-act="fq:roti:1"]'); await pg.click('[data-act="fq:roti:-1"]'); t('jumlah borang RM 17.00', '17.00' in await pg.inner_text('.tot b'))
        n0=await pg.evaluate("Sim.S.nextId"); await pg.click('[data-act="fsend"]'); await pg.wait_for_timeout(150); t('pesanan dicipta', await pg.evaluate("Sim.S.nextId")>=n0+1 and not await pg.evaluate("document.querySelector('#dlg').open"))
        await pg.click('.toast [data-act^="order:"]'); await pg.wait_for_timeout(200); t('nama berbahaya dipapar sebagai teks', await pg.evaluate("window.__x")is None and '<img' in await pg.inner_text('#dlg .dlg-h')); await pg.click('#dlg [data-act="close"]')
        for h in ['pusat','pelanggan','rider']:
            await pg.evaluate("h=>location.hash='#/'+h",h); await pg.wait_for_timeout(120)
        t('tiada XSS di halaman lain', await pg.evaluate("window.__x")is None)
        # palet carian
        await pg.keyboard.press('Control+k'); await pg.keyboard.type('bayaran'); await pg.wait_for_timeout(60); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(120); t('Ctrl+K ke Bayaran', await pg.evaluate("UI.page")=='bayaran')
        rn=await pg.evaluate("Sim.S.riders[3].name"); await pg.keyboard.press('Control+k'); await pg.keyboard.type(rn); await pg.wait_for_timeout(60); await pg.keyboard.press('ArrowDown'); await pg.keyboard.press('ArrowUp'); await pg.keyboard.press('Enter'); await pg.wait_for_timeout(120); t('Ctrl+K buka rider', rn in await pg.inner_text('#dlg')); await pg.keyboard.press('Escape')
        await pg.keyboard.press('Control+k'); await pg.keyboard.type('ai'); await pg.wait_for_timeout(80); tx=await pg.inner_text('.res'); t('carian tunjuk pesanan, rider dan pelanggan', all(k in tx for k in ['GK-','Rider','Pelanggan'])); await pg.keyboard.press('Escape')
        for id in ['pusat','pesanan','rider','bayaran']:
            await pg.evaluate("h=>location.hash='#/'+h",id); await pg.wait_for_timeout(80); ms=await pg.evaluate("()=>{const a=performance.now();for(let i=0;i<20;i++)render();return (performance.now()-a)/20}"); t(f'kemas kini {id} {ms:.1f} ms', ms<40)
        # bayaran
        await pg.locator('td [data-act^="payask:"]').first.click(); await pg.wait_for_timeout(60); await pg.click('#dlg [data-act="close"].btn'); t('batal tidak bayar', await pg.evaluate("badges.bayaran()")==43)
        await pg.locator('td [data-act^="payask:"]').first.click(); await pg.click('[data-act="paygo"]'); t('lulus satu', await pg.evaluate("badges.bayaran()")==42)
        await pg.click('[data-act="payask:all"]'); await pg.click('[data-act="paygo"]'); await pg.wait_for_timeout(60); t('lulus semua', await pg.evaluate("badges.bayaran()")==0 and await pg.is_visible('text=Tiada bayaran di sini')); await pg.click('[data-act="ptab:dibayar"]'); t('tab dibayar', await pg.locator('tbody tr').count()==44)
        # rider
        await pg.evaluate("location.hash='#/rider'"); await pg.wait_for_timeout(100); await pg.click('[data-act="rstate:off"]'); n=await pg.locator('.rc').count(); await pg.locator('.rc [data-act^="shift:"]').first.click(); await pg.wait_for_timeout(60); t('mula syif', await pg.locator('.rc').count()==n-1)
        await pg.click('[data-act="rstate:all"]'); await pg.click('[data-act="rsort:nama"]'); l=await pg.locator('.rc .grow b').all_inner_texts(); t('susun nama', l==sorted(l)); await pg.click('[data-act="rsort:bat"]')
        # hab
        await pg.evaluate("location.hash='#/hab'"); await pg.wait_for_timeout(100); await pg.click('[data-act="hopen:KTL"]'); t('tutup hab', not await pg.evaluate("Sim.hub('KTL').open")); await pg.evaluate("window.__n=Sim.today('KTL').n; Sim.step(20)"); t('hab tutup tak terima pesanan', await pg.evaluate("Sim.today('KTL').n===__n")); await pg.click('[data-act="hopen:KTL"]')
        if await pg.locator('[data-act^="restock:"]').count():
            k=await pg.locator('[data-act^="restock:"]').first.get_attribute('data-act'); await pg.click(f'[data-act="{k}"]'); _,h,pr=k.split(':'); t('tambah stok', await pg.evaluate("([h,p])=>Sim.hub(h).stock[p]>=60",[h,pr]))
        # pelanggan
        await pg.evaluate("location.hash='#/pelanggan'"); await pg.wait_for_timeout(100); await pg.click('[data-act="cmore"]'); t('tunjuk lagi', await pg.locator('tbody tr').count()==40); await pg.click('[data-act="cseg:vip"]'); await pg.click('[data-act="csort:orders"]'); await pg.locator('tbody .link').first.click(); await pg.wait_for_timeout(60); t('profil pelanggan', 'jumlah belanja' in await pg.inner_text('#dlg')); await pg.keyboard.press('Escape')
        # peta: pilih, ikut, 2D
        await pg.evaluate("MapView.frame=__f; location.hash='#/peta'"); await pg.wait_for_timeout(700); await pg.locator('.rl .lrow').first.click(); await pg.wait_for_timeout(300); t('pilih rider dan ikut', bool(await pg.evaluate("MapView.following"))); await pg.click('[data-act="mfollow"]'); t('henti ikut', not await pg.evaluate("MapView.following"))
        await pg.click('[data-act="flat"]'); t('mod 2D', await pg.evaluate("MapView.flat")); await pg.click('[data-act="zin"]'); await pg.click('[data-act="recentre"]'); t('set semula 3D', not await pg.evaluate("MapView.flat"))
        await pg.click('[data-act="mstate:hub"]'); t('tapis status', await pg.evaluate("UI.q.mapState")=='hub'); await pg.click('[data-act="mstate:hub"]')
        await pg.mouse.move(900,500); await pg.mouse.down(); await pg.mouse.move(1000,520,steps=4); await pg.mouse.up(); t('seret peta tidak ralat', True); await pg.evaluate("MapView.frame=()=>{}")
        # notifikasi, tetapan, kekal selepas muat semula
        await pg.evaluate("Sim.notify('lewat','Uji','rider:R101')"); await pg.wait_for_timeout(600); t('lencana loceng', await pg.locator('.icb b').count()==1); await pg.click('[data-act="notif"]'); await pg.wait_for_timeout(80); t('dibaca lepas dibuka', await pg.locator('.icb b').count()==0); await pg.keyboard.press('Escape')
        await pg.evaluate("location.hash='#/tetapan'"); await pg.wait_for_timeout(100); await pg.fill('[data-in="s.user"]','Aisyah'); await pg.evaluate("()=>{const r=document.querySelector('[data-in=\"s.promise\"]');r.value=15;r.dispatchEvent(new Event('input',{bubbles:true}))}"); await pg.click('[data-act="stheme:light"]'); await pg.click('[data-act="sspeed:60"]'); await pg.click('[data-act="salert:bateri"]')
        await pg.reload(); await pg.wait_for_timeout(500); s=await pg.evaluate("[UI.user,UI.promise,UI.theme,UI.speed,UI.alerts.bateri,document.documentElement.dataset.theme]"); t(f'tetapan kekal {s}', s==['Aisyah',15,'light',60,False,'light'])
        await pg.click('[data-act="sreset"]'); await pg.click('[data-act="sresetgo"]'); await pg.wait_for_timeout(700); t('set semula', await pg.evaluate("UI.user")=='Admin')
        # storan rosak tidak merosakkan halaman
        await pg.evaluate("localStorage.setItem('gerak.tetapan','{rosak')"); await pg.reload(); await pg.wait_for_timeout(400); t('storan rosak: tetap jalan', await pg.locator('#main h1').count()==1)
        await pg.evaluate("location.hash='#/tiadahalaman'"); await pg.wait_for_timeout(150); t('alamat salah ke Pusat Kawalan', await pg.evaluate("UI.page")=='pusat')
        # nama elemen tanpa label
        n=await pg.evaluate("[...document.querySelectorAll('button,a')].filter(e=>!e.innerText.trim()&&!e.getAttribute('aria-label')).map(e=>e.outerHTML.slice(0,80))"); t(f'semua butang ada label {n}', not n)
        t(f'tiada ralat konsol {errs[:4]}', not errs)
        # tanpa WebGL
        b3=await p.chromium.launch(args=['--disable-gpu','--disable-3d-apis']); p3=await b3.new_page(); e3=[]; p3.on('pageerror',lambda e:e3.append(str(e))); await p3.goto(URL); await p3.wait_for_timeout(600); t(f'tanpa WebGL: mesej, bukan ranap {e3[:2]}', await p3.locator('.map-fail').count()==1 and not e3); await p3.evaluate("location.hash='#/peta'"); await p3.wait_for_timeout(300); await p3.click('[data-act="flat"]'); await p3.evaluate("location.hash='#/rider'"); await p3.wait_for_timeout(200); t(f'tanpa WebGL: tukar halaman {e3[:2]}', not e3); await b3.close()
        await b.close(); print(f'\n{ok} lulus, {len(bad)} gagal', bad); sys.exit(bool(bad))
asyncio.run(main())
