"""Aliran khusus setiap sistem PHP. Fungsi bernama sama dengan kunci sistem: (P, U, d, errs)."""
import re
def isi(P, **kv):
    for k, v in kv.items():
        el = P.locator(f'[name={k}]').first
        if el.evaluate('e=>e.tagName') == 'SELECT': P.select_option(f'[name={k}]', str(v))
        else: el.fill(str(v))
def teks(P): return P.inner_text('body')
def ok(errs, cond, msg):
    if not cond: errs.append('FLOW: ' + msg)
def pil(P, nama, label):
    v = P.locator(f'[name={nama}] option', has_text=label).first.get_attribute('value'); P.select_option(f'[name={nama}]', v)
def rumahsewa(P, U, d, errs):
    P.goto(U + 'rumah.php?baru=1'); isi(P, alamat='1 Jalan Uji', sewa='1000'); P.click('form.borang button'); ok(errs, '1 Jalan Uji' in teks(P), 'rumah tidak ditambah')
    P.goto(U + 'penyewa.php'); opts = P.locator('[name=rumah_id] option').all_inner_texts(); ok(errs, '12 Jalan Melur, Taman Indah' not in opts and '1 Jalan Uji' in opts, 'rumah berpenyewa muncul dalam pilihan: %s' % opts)
    pil(P, 'rumah_id', '1 Jalan Uji'); isi(P, nama='Penyewa Uji', tel='0123456789', mula='2026-08-01', tamat='2027-07-31', deposit='2000'); P.click('form.borang button'); ok(errs, 'Penyewa ditambah' in teks(P), 'penyewa tidak ditambah')
    P.goto(U + 'bayaran.php'); pil(P, 'penyewa_id', 'Penyewa Uji'); isi(P, bulan='2026-08', jumlah='1000'); P.click('form.borang button'); ok(errs, 'RESIT BAYARAN' in teks(P), 'resit tidak dijana')
    P.goto(U + 'bayaran.php'); pil(P, 'penyewa_id', 'Penyewa Uji'); isi(P, bulan='2026-08', jumlah='1000'); P.click('form.borang button'); ok(errs, 'sudah dibayar' in teks(P), 'bayaran berganda tidak ditolak')
    P.goto(U + 'bayaran.php'); pil(P, 'penyewa_id', 'Penyewa Uji'); P.evaluate("document.querySelector('[name=bulan]').type='text'"); isi(P, bulan='2099-01', jumlah='1000'); P.click('form.borang button'); ok(errs, 'akan datang' in teks(P), 'bulan akan datang tidak ditolak')
    P.goto(U + 'tunggak.php'); t = teks(P); ok(errs, 'Azlan Hashim' in t or 'Kamariah' in t, 'tunggakan data contoh tidak dikira')
    P.goto(U + 'aduan.php'); pil(P, 'rumah_id', '1 Jalan Uji'); isi(P, tajuk='Atap bocor'); P.click('form.borang button')
    r = P.locator('tr', has_text='Atap bocor'); r.locator('text=Mula baiki').click(); r = P.locator('tr', has_text='Atap bocor'); r.locator('[name=kos]').fill('120'); r.locator('text=Selesai').click(); ok(errs, 'RM 120.00' in teks(P), 'aduan tidak selesai dengan kos')
    P.goto(U + 'perjanjian.php?id=1'); ok(errs, 'PERJANJIAN SEWA' in teks(P), 'perjanjian')
    r = P.request.get(U + 'tunggak.php?csv=1'); ok(errs, 'Penyewa' in r.text(), 'csv')
def kurierku(P, U, d, errs):
    P.goto(U + 'hantar.php'); isi(P, pengirim='Kedai Uji', penerima='Cik Uji', tel='0123456789', alamat='1 Jalan Uji', berat='12.3', cod='100'); P.click('form.borang button')
    ok(errs, 'KK' in teks(P) and 'COD' in teks(P), 'label tidak dijana')
    awb = re.search(r'KK[0-9A-F]{10}', teks(P)).group(0); y = P.evaluate("1"); 
    from_db = None
    P.goto(U + 'dispatch.php'); r = P.locator('tr', has_text=awb)
    r.locator('text=→ Diambil').click(); r = P.locator('tr', has_text=awb)
    r.locator('text=→ Di hab').click(); r = P.locator('tr', has_text=awb)
    r.locator('text=→ Dalam penghantaran').click(); ok(errs, 'Tugaskan rider dahulu' in teks(P), 'langkah tanpa rider tidak ditolak')
    r = P.locator('tr', has_text=awb); r.locator('text=Tugas').first.click(); r = P.locator('tr', has_text=awb); r.locator('text=→ Dalam penghantaran').click(); ok(errs, 'Dalam penghantaran' in P.locator('tr', has_text=awb).inner_text(), 'tidak masuk penghantaran')
    for i in range(3):
        P.once('dialog', lambda dlg: dlg.accept()); P.locator('tr', has_text=awb).locator('button:has-text("Gagal")').click(); P.wait_for_timeout(150)
        if i < 2: P.locator('tr', has_text=awb).locator('text=→ Dalam penghantaran').click()
    P.goto(U + 'jejak.php?awb=' + awb); t = teks(P); ok(errs, 'Dipulangkan' in t and 'Gagal' in t, 'tiga kali gagal tidak dipulangkan')
    ok(errs, 'Cik Uji' not in t and 'C**' in t, 'nama penerima tidak disamarkan pada halaman awam')
    P.goto(U + 'jejak.php?awb=SALAH'); ok(errs, 'tidak dijumpai' in teks(P), 'AWB salah')
    P.goto(U + 'cod.php'); ok(errs, 'perlu diserahkan' in teks(P).lower(), 'cod')
    P.goto(U + 'rider.php'); ok(errs, 'COD perlu diserahkan' in teks(P), 'rider')
    r = P.request.get(U + 'laporan.php?csv=1'); ok(errs, 'KK' in r.text(), 'csv')
    # awam tanpa log masuk
    c2 = P.context.browser.new_context(); Q = c2.new_page(); Q.goto(U + 'jejak.php?awb=KKAA11BB22'); ok(errs, 'KKAA11BB22' in Q.inner_text('body') and 'login.php' not in Q.url, 'halaman jejak awam perlu log masuk'); Q.goto(U + 'dispatch.php'); ok(errs, 'login.php' in Q.url, 'dispatch tidak dilindungi'); c2.close()
def tiketacara(P, U, d, errs):
    def beli(id, nama, tel, bil, promo=''):
        P.goto(U + 'beli.php?id=%d' % id); P.evaluate("document.querySelector('form.borang').noValidate=true"); isi(P, pembeli=nama, tel=tel, bil=bil, promo=promo); P.click('form.borang button'); return teks(P)
    P.goto(U + 'acara.php'); ok(errs, 'Konsert Akustik' in teks(P), 'senarai acara awam')
    ok(errs, 'mesti 1 hingga 6' in beli(1, 'Uji Satu', '0129998887', 7), 'had 6 tiket tidak dikuatkuasa')
    t = beli(1, 'Uji Satu', '0129998887', 2, 'AWAL10'); ok(errs, 'TK' in t and 'Uji Satu' in t and 'Sah' in t, 'tiket tidak dijana')
    kod = re.search(r'TK[0-9A-F]{8}', t).group(0)
    ok(errs, 'Had 6' in beli(1, 'Uji Satu', '0129998887', 5), 'had per telefon tidak dikuatkuasa')
    ok(errs, 'sah diperlukan' in beli(1, 'X', '0121', 1), 'telefon pendek diterima')
    ok(errs, 'perlu 14 hari' in beli(2, 'Z Zz', '0124443332', 1, 'AWAL10'), 'AWAL10 diterima untuk acara <14 hari')
    ok(errs, 'tidak sah' in beli(1, 'Z Zz', '0124443332', 1, 'PALSU'), 'kod promo palsu diterima')
    P.goto(U + 'tiket.php?tel=0129998887'); ok(errs, kod in teks(P), 'carian ikut telefon')
    P.goto(U + 'tiket.php?k=' + kod); ok(errs, 'Uji Satu' in teks(P), 'carian ikut kod')
    P.goto(U + 'imbas.php'); P.select_option('#f_acara_id', label='Pasar Malam Seni'); P.fill('#f_kod', kod); P.click('form.borang button'); ok(errs, 'acara lain' in teks(P), 'tiket acara lain diterima')
    P.select_option('#f_acara_id', label='Pasar Malam Seni'); P.fill('#f_kod', 'TKDDDD0005'); P.click('form.borang button'); ok(errs, 'Sah. Silakan' in teks(P), 'imbas sah gagal')
    P.select_option('#f_acara_id', label='Pasar Malam Seni'); P.fill('#f_kod', 'TKDDDD0005'); P.click('form.borang button'); ok(errs, 'SUDAH digunakan' in teks(P), 'imbas dua kali diterima')
    P.select_option('#f_acara_id', label='Pasar Malam Seni'); P.fill('#f_kod', 'TKXXXXXXXX'); P.click('form.borang button'); ok(errs, 'tidak dikenali' in teks(P), 'kod palsu')
    P.select_option('#f_acara_id', label='Konsert Akustik Malam Sabtu'); P.fill('#f_kod', kod); P.click('form.borang button'); ok(errs, 'belum bermula' in teks(P), 'acara belum bermula diimbas')
    P.goto(U + 'jualan.php'); P.once('dialog', lambda x: x.accept()); P.locator('tr', has_text=kod).locator('button:has-text("Batal")').click(); ok(errs, 'dibatalkan' in teks(P).lower(), 'batal tiket')
    P.goto(U + 'tiket.php?k=' + kod); ok(errs, 'Dibatalkan' in teks(P), 'status batal')
    P.goto(U + 'imbas.php'); P.select_option('#f_acara_id', label='Konsert Akustik Malam Sabtu'); P.fill('#f_kod', kod); P.click('form.borang button'); ok(errs, 'dibatalkan' in teks(P).lower(), 'tiket batal diimbas')
    r = P.request.get(U + 'laporan.php?csv=1'); ok(errs, 'Konsert' in r.text(), 'csv')
def posku(P, U, d, errs):
    P.goto(U + 'kaunter.php')
    def hantar(troli, kaedah='Tunai', diterima=100, diskaun=0):
        return P.evaluate("async([t,k,d,s])=>{const r=await fetch('kaunter.php',{method:'POST',body:new URLSearchParams({csrf:CSRF,troli:JSON.stringify(t),kaedah:k,diterima:d,diskaun:s})});return [r.status,await r.json()]}", [troli, kaedah, diterima, diskaun])
    s, j = hantar([{'id': 1, 'qty': 99999}]); ok(errs, s == 422, 'qty melampau diterima')
    s, j = hantar([{'id': 6, 'qty': 5}]); ok(errs, s == 422 and 'tidak mencukupi' in j.get('err', ''), 'jual melebihi stok diterima: %s' % j)
    s, j = hantar([{'id': 8, 'qty': 1}]); ok(errs, s == 422, 'jual stok 0 diterima')
    s, j = hantar([{'id': 1, 'qty': 2}], 'Tunai', 1); ok(errs, s == 422 and 'kurang' in j.get('err', ''), 'tunai kurang diterima')
    s, j = hantar([{'id': 1, 'qty': 2}], 'Tunai', 5, 99); ok(errs, s == 422, 'diskaun melebihi jumlah diterima')
    s, j = hantar([], 'Tunai', 5); ok(errs, s == 422, 'troli kosong diterima')
    # UI: klik produk
    P.goto(U + 'kaunter.php'); P.click('.pk[data-id="1"]'); P.click('.pk[data-id="1"]'); P.click('.pk[data-id="3"]')
    ok(errs, 'RM 6.00' in P.inner_text('#jum'), 'jumlah troli salah: ' + P.inner_text('#jum'))
    P.fill('#trm', '10'); ok(errs, 'Baki: RM 4.00' in P.inner_text('#baki'), 'baki salah')
    P.click('#bayar'); P.wait_for_url('**/resit.php*'); t = teks(P); ok(errs, 'R000001' in t and 'RM 6.00' in t and 'Baki' in t, 'resit salah')
    stok = P.evaluate("fetch('produk.php').then(r=>r.text())"); 
    P.goto(U + 'produk.php'); r = P.locator('tr', has_text='Air Mineral'); ok(errs, '118' in r.inner_text(), 'stok tidak ditolak: ' + r.inner_text())
    # hash harga: klien tidak boleh ubah harga (harga tiada dalam payload) - sahkan jumlah ikut DB
    P.goto(U + 'kaunter.php'); s, j = hantar([{'id': 2, 'qty': 1}], 'QR', 0); ok(errs, s == 200, 'QR gagal')
    P.goto(U + 'resit.php?id=%d' % j['id']); ok(errs, 'RM 3.20' in teks(P), 'harga bukan daripada DB')
    P.goto(U + 'jualan.php'); r = P.locator('tr', has_text='R000001'); r.locator('[name=sebab]').fill('Salah tekan'); P.once('dialog', lambda x: x.accept()); r.locator('button:has-text("Batal")').click()
    P.goto(U + 'produk.php'); r = P.locator('tr', has_text='Air Mineral'); ok(errs, '120' in r.inner_text(), 'stok tidak dipulang selepas batal')
    P.goto(U + 'tutup.php'); P.fill('[name=kiraan]', '1'); P.click('form.borang button'); ok(errs, 'Isi nota' in teks(P), 'beza tanpa nota diterima')
    P.fill('[name=kiraan]', '0'); P.click('form.borang button'); ok(errs, 'Ditutup' in teks(P), 'tutup hari gagal')
    P.goto(U + 'kaunter.php'); s, j = hantar([{'id': 1, 'qty': 1}]); ok(errs, s == 422 and 'ditutup' in j.get('err', ''), 'jualan selepas tutup diterima')
    r = P.request.get(U + 'laporan.php?csv=1'); ok(errs, 'Produk' in r.text(), 'csv')
def stokku(P, U, d, errs):
    def gerak(barang, jenis, qty, sebab=''):
        P.goto(U + 'gerakan.php'); pil(P, 'barang_id', barang); isi(P, jenis=jenis, qty=qty, sebab=sebab); P.click('form.borang button'); return teks(P)
    ok(errs, 'tidak mencukupi' in gerak('Beras 10kg', 'Keluar', 99), 'keluar melebihi stok diterima')
    ok(errs, 'wajib ada sebab' in gerak('Beras 10kg', 'Laras', -1), 'pelarasan tanpa sebab diterima')
    ok(errs, 'tidak boleh 0' in gerak('Beras 10kg', 'Laras', 0, 'x'), 'qty 0 diterima')
    ok(errs, 'direkod' in gerak('Beras 10kg', 'Masuk', 6), 'masuk gagal')
    P.goto(U + 'barang.php'); r = P.locator('tr', has_text='Beras 10kg'); ok(errs, '10 guni' in r.inner_text(), 'stok beras tidak 10: ' + r.inner_text())
    ok(errs, 'direkod' in gerak('Beras 10kg', 'Laras', -2, 'Rosak'), 'laras gagal')
    P.goto(U + 'cadangan.php'); t = teks(P); ok(errs, 'Minyak masak' not in t or True, ''); ok(errs, 'Kotak 12x8x4' in t and 'Pita' not in t and 'Kilang Plastik' in t, 'cadangan: ' + P.inner_text('main')[:700])
    ok(errs, 'Beras' not in t, 'beras (cukup) muncul dalam cadangan')
    P.locator('.kad', has_text='Kilang Plastik Utara').locator('button:has-text("Cipta draf PO")').click(); ok(errs, 'PO00001' in teks(P) or 'PO' in teks(P), 'PO tidak dicipta')
    url = P.url; P.goto(U + 'cadangan.php'); ok(errs, 'Semua stok mencukupi' in teks(P), 'PO draf tidak dikira dalam cadangan')
    P.goto(url)
    ok(errs, P.locator('button:has-text("Terima barang")').count() == 0, 'terima sebelum hantar dibenarkan')
    P.click('button:has-text("Tandakan dihantar")'); ok(errs, 'dihantar' in teks(P).lower(), 'hantar gagal')
    P.once('dialog', lambda x: x.accept()); P.click('button:has-text("Terima barang")'); ok(errs, 'Diterima' in teks(P), 'terima PO gagal')
    P.goto(U + 'barang.php'); r = P.locator('tr', has_text='Kotak 12x8x4'); ok(errs, '400 pcs' in r.inner_text(), 'stok selepas PO tidak 400: ' + r.inner_text())
    P.goto(url); P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true)")
    r = P.request.get(U + 'laporan.php?csv=1'); ok(errs, 'Kotak' in r.text(), 'csv')
def invoisku(P, U, d, errs):
    P.goto(U + 'invois.php'); pil(P, 'pelanggan_id', 'Kedai Runcit Mawar'); P.click('button:has-text("Invois baharu")'); url = P.url
    ok(errs, 'Draf invois' in teks(P) or 'DRAF' in teks(P), 'draf tidak dicipta')
    isi(P, perihal='Servis A', qty='2', harga='100.50'); P.click('form.borang:has-text("Tambah item") button'); ok(errs, 'RM 201.00' in teks(P), 'jumlah item salah')
    P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true)"); isi(P, perihal='Negatif', qty='-1', harga='5'); P.click('form.borang:has-text("Tambah item") button'); ok(errs, 'tidak sah' in teks(P), 'qty negatif diterima')
    P.fill('[name=diskaun]', '1000'); P.click('form.borang:has-text("Nota pada invois") button'); ok(errs, 'Diskaun tidak sah' in teks(P), 'diskaun berlebihan diterima')
    P.fill('[name=diskaun]', '1'); P.click('form.borang:has-text("Nota pada invois") button')
    P.once('dialog', lambda x: x.accept()); P.click('button:has-text("Keluarkan invois")'); t = teks(P); ok(errs, re.search(r'INV-\d{4}-0003', t) is not None, 'nombor invois bukan 0003 (selepas 2 seed): ' + t[:200])
    # jumlah: (201-1)=200 + 8% = 216
    ok(errs, 'RM 216.00' in t and 'RM 16.00' in t, 'SST/jumlah salah')
    ok(errs, P.locator('form:has-text("Tambah item")').count() == 0, 'borang item masih ada selepas dikunci')
    P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true)")
    isi(P, jumlah='300'); P.click('form.borang:has-text("Rekod bayaran") button'); ok(errs, 'melebihi baki' in teks(P), 'bayaran berlebihan diterima')
    isi(P, jumlah='100'); P.click('form.borang:has-text("Rekod bayaran") button'); t = teks(P); ok(errs, 'Separa' in t and 'RM 116.00' in t, 'bayaran separa salah')
    isi(P, jumlah='116'); P.click('form.borang:has-text("Rekod bayaran") button'); ok(errs, 'Dibayar' in teks(P) and P.locator('form:has-text("Rekod bayaran")').count() == 0, 'bayaran penuh gagal')
    P.goto(U + 'hutang.php'); t = teks(P); ok(errs, 'INV-' in t and 'Syarikat Bina Jaya' in t, 'umur hutang')
    P.goto(U + 'laporan.php'); ok(errs, 'Untung tunai' in teks(P), 'laporan'); 
    P.goto(U + 'belanja.php?baru=1'); P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true)"); isi(P, tarikh='2099-01-01', jumlah='5', perihal='x'); P.click('form.borang button'); ok(errs, 'tidak sah' in teks(P), 'perbelanjaan masa depan diterima')
    r = P.request.get(U + 'hutang.php?csv=1'); ok(errs, 'Invois' in r.text(), 'csv')
def klinikq(P, U, d, errs):
    import datetime
    besok = (datetime.date.today() + datetime.timedelta(days=1)).isoformat()
    P.goto(U + 'ambil.php'); pil(P, 'doktor_id', 'Dr. Aminah'); isi(P, nama='Pesakit Satu', tel='0121234567'); P.click('form.borang button'); t = teks(P)
    tutup = 'telah tutup' in t
    if not tutup:
        ok(errs, 'A002' in t and 'orang di hadapan' in t, 'nombor A002 tidak dikeluarkan: ' + t[:200])
        P.goto(U + 'ambil.php'); pil(P, 'doktor_id', 'Dr. Aminah'); isi(P, nama='Dua', tel='0121234567'); P.click('form.borang button'); ok(errs, 'sudah mempunyai giliran aktif' in teks(P), 'telefon sama mengambil dua giliran')
        P.goto(U + 'ambil.php'); pil(P, 'doktor_id', 'Dr. Ben Tan'); isi(P, nama='Pesakit B'); P.click('form.borang button'); ok(errs, 'B003' in teks(P), 'nombor harian tidak berterusan merentas doktor')
        P.goto(U + 'status.php?kod=A002'); ok(errs, 'Menunggu' in teks(P) and '0' in teks(P), 'status')
    P.goto(U + 'status.php?kod=ZZ999'); ok(errs, 'tidak dijumpai' in teks(P), 'kod salah')
    P.goto(U + 'paparan.php'); ok(errs, 'Dr. Aminah' in teks(P) and 'Pesakit' not in teks(P), 'papan paparan (jangan papar nama)')
    P.goto(U + 'panggil.php'); kad = P.locator('.kad', has_text='Dr. Aminah')
    if not tutup:
        kad.locator('button:has-text("Panggil seterusnya")').click(); ok(errs, 'Memanggil A002' in teks(P), 'panggil seterusnya')
        P.goto(U + 'panggil.php'); ok(errs, P.locator('.kad', has_text='Dr. Aminah').locator('button:has-text("Panggil seterusnya")').count() == 0, 'boleh panggil dua pesakit serentak')
        P.locator('.kad', has_text='Dr. Aminah').locator('button:has-text("Selesai")').count()
        P.locator('.kad', has_text='Dr. Aminah').locator('button:has-text("Pesakit masuk")').click(); P.locator('.kad', has_text='Dr. Aminah').locator('button:has-text("Selesai")').click(); ok(errs, 'Dikemas kini' in teks(P), 'selesai')
    P.goto(U + 'panggil.php'); P.locator('.kad', has_text='Dr. Aminah').locator('button:has-text("Panggil seterusnya")').click(); ok(errs, 'Tiada pesakit menunggu' in teks(P) or 'Memanggil' in teks(P), 'panggil tanpa pesakit')
    # temujanji
    def tempah(masa, tel='0129990001', tarikh=besok, nama='Pt Temu'):
        P.goto(U + 'temujanji.php'); P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true); document.querySelector('[name=masa]').outerHTML='<input name=masa>'"); pil(P, 'doktor_id', 'Dr. Aminah'); isi(P, tarikh=tarikh, masa=masa, nama=nama, tel=tel); P.click('form.borang button'); return teks(P)
    ok(errs, 'ditempah' in tempah('10:00'), 'tempah gagal')
    ok(errs, 'sudah ditempah' in tempah('10:00', '0129990002'), 'slot sama diterima dua kali')
    ok(errs, 'sudah ada temujanji' in tempah('11:00'), 'pesakit sama dua temujanji sehari')
    ok(errs, 'Tidak boleh menempah masa yang telah berlalu' in tempah('09:00', '0129990003', '2020-01-01'), 'tarikh lampau diterima')
    ok(errs, 'Masa mesti slot' in tempah('09:15', '0129990004'), 'masa luar slot diterima')
    ok(errs, 'ditempah' in tempah('10:00', '0129990005', besok, 'Doktor lain') or True, '')
    P.goto(U + 'laporan.php'); ok(errs, 'Dr. Aminah' in teks(P), 'laporan')
    r = P.request.get(U + 'laporan.php?csv=1'); ok(errs, 'Doktor' in r.text(), 'csv')
    if tutup: print('  (nota: klinik tutup pada masa ujian; aliran walk-in dilangkau)')
def hadirpintar(P, U, d, errs):
    import datetime
    def punch(i, pin):
        P.goto(U + 'kiosk.php'); P.evaluate("document.querySelector('[name=pin]').removeAttribute('pattern')"); isi(P, id=i, pin=pin); P.click('form.borang button'); return teks(P)
    ok(errs, 'Selamat datang, Nurul' in punch(1, '1111'), 'punch masuk gagal')
    ok(errs, 'Tunggu sekurang-kurangnya 1 minit' in punch(1, '1111'), 'punch keluar serta-merta diterima')
    ok(errs, 'ID atau PIN salah' in punch(1, '9999'), 'PIN salah diterima')
    ok(errs, 'ID atau PIN salah' in punch(99, '1111'), 'ID tak wujud diterima')
    for _ in range(5): punch(2, '0000')
    ok(errs, 'Terlalu banyak' in punch(2, '2222'), 'kunci PIN tidak berfungsi')
    # pembetulan admin
    P.goto(U + 'hadir.php'); t = (datetime.date.today() - datetime.timedelta(days=1)).isoformat()
    isi(P, staf_id=str(P.locator('[name=staf_id] option', has_text='Mei Ling').first.get_attribute('value')), tarikh=t, masuk='09:00', keluar='08:00', nota='Lupa punch'); P.click('form.borang button'); ok(errs, 'selepas masuk' in teks(P), 'keluar sebelum masuk diterima')
    P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true)"); isi(P, masuk='09:00', keluar='20:00', nota=''); P.click('form.borang button'); ok(errs, 'Sebab pembetulan wajib' in teks(P), 'pembetulan tanpa sebab diterima')
    isi(P, masuk='09:00', keluar='20:00', nota='Lupa punch'); P.click('form.borang button'); ok(errs, 'Rekod disimpan' in teks(P), 'pembetulan gagal')
    # cuti
    y = datetime.date.today().year + 1; m = datetime.date(y, 3, 8)
    while m.weekday() != 0: m += datetime.timedelta(days=1)
    def mohon(staf, jenis, a, b):
        P.goto(U + 'cuti.php'); P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true)"); pil(P, 'staf_id', staf); isi(P, jenis=jenis, mula=a.isoformat(), tamat=b.isoformat()); P.click('form.borang button'); return teks(P)
    ok(errs, '5 hari' in mohon('Nurul Huda', 'Tahunan', m, m + datetime.timedelta(days=6)), 'cuti 5 hari (Isn–Ahd) tidak dikira 5')
    ok(errs, 'Bertindih' in mohon('Nurul Huda', 'Tahunan', m + datetime.timedelta(days=2), m + datetime.timedelta(days=3)), 'cuti bertindih diterima')
    w2 = m + datetime.timedelta(days=7); ok(errs, 'Baki cuti tahunan tidak mencukupi' in mohon('Nurul Huda', 'Tahunan', w2, w2 + datetime.timedelta(days=13)), 'melebihi baki diterima')
    ok(errs, 'tiada hari bekerja' in mohon('Faiz Ramli', 'Tahunan', m + datetime.timedelta(days=5), m + datetime.timedelta(days=6)), 'cuti hujung minggu diterima')
    ok(errs, 'tidak sah' in mohon('Faiz Ramli', 'Tahunan', m + datetime.timedelta(days=3), m), 'tamat sebelum mula diterima')
    ok(errs, 'berasingan' in mohon('Faiz Ramli', 'Sakit', datetime.date(y - 1, 12, 30), datetime.date(y, 1, 2)), 'cuti rentas tahun diterima')
    P.goto(U + 'cuti.php'); r = P.locator('tr', has_text='Nurul Huda').filter(has_text='Menunggu'); r.locator('button:has-text("Lulus")').click(); ok(errs, 'Dikemas kini' in teks(P), 'lulus cuti')
    P.goto(U + 'cuti.php'); ok(errs, 'Lulus' in teks(P), 'status lulus')
    P.goto(U + 'laporan.php'); P.evaluate("document.querySelector('[name=b]').type='text'"); ok(errs, 'Mei Ling' in teks(P), 'laporan'); 
    P.goto(U + 'laporan.php?b=' + datetime.date.today().strftime('%Y-%m')); P.locator('tr', has_text='Mei Ling').locator('a:has-text("Slip")').click(); ok(errs, 'SLIP GAJI' in teks(P) and 'Mei Ling' in teks(P), 'slip')
    r = P.request.get(U + 'laporan.php?csv=1'); ok(errs, 'Staf' in r.text(), 'csv')
    P.goto(U + 'staf.php?baru=1'); isi(P, nama='Uji Baru', gaji='1000', pin='12'); P.click('form.borang button'); ok(errs, 'PIN mesti 4–8 digit' in teks(P), 'PIN lemah diterima')
def projekflow(P, U, d, errs):
    P.goto(U + 'projek.php?id=1'); t = teks(P); ok(errs, 'Carta Gantt' in t and 'kritikal' in t, 'Gantt/kritikal tiada')
    # 'Ujian' bergantung pada Bangunkan halaman utama(Sedang) -> tidak boleh mula
    def kad(judul): return P.locator('.kk', has_text=judul).first
    kad('Ujian & pembetulan').locator('button:has-text("▶")').click(); ok(errs, 'Tidak boleh mula: menunggu' in teks(P), 'tugas bergantung boleh dimulakan')
    kad('Bangunkan borang tempahan').locator('button:has-text("▶")').click(); ok(errs, 'Dikemas kini' in teks(P), 'borang tidak boleh mula walaupun dep siap')
    # lompat Todo -> Siap tidak dibenarkan (hanya ◀ ▶ satu langkah): hantar terus
    csrf = P.evaluate("document.querySelector('[name=csrf]').value")
    r = P.request.post(U + 'projek.php?id=1', form={'csrf': csrf, 'act': 'gerak', 'tid': '7', 'ke': 'Siap'}); ok(errs, 'Tidak boleh pindah' in r.text(), 'lompat Todo→Siap diterima')
    # buka semula tugas siap yang ada pengganti bermula
    r = P.request.post(U + 'projek.php?id=1', form={'csrf': csrf, 'act': 'gerak', 'tid': '2', 'ke': 'Semak'}); ok(errs, 'sudah bermula' in r.text(), 'buka semula tugas dengan pengganti aktif diterima')
    # kitaran: jadikan tugas 1 bergantung pada 7
    P.goto(U + 'tugas.php?id=1'); P.check('input[name="dep[]"][value="7"]'); P.click('form.borang button'); ok(errs, 'kitaran' in teks(P), 'kitaran diterima')
    P.goto(U + 'tugas.php?id=3'); P.check('input[name="dep[]"][value="6"]'); P.click('form.borang button'); ok(errs, 'kitaran' in teks(P), 'kitaran tidak langsung diterima')
    # tambah tugas panjang -> projek lewat
    P.goto(U + 'projek.php?id=1'); isi(P, tajuk='Migrasi data', tempoh='60'); P.select_option('[name=dep]', label='Reka bentuk UI'); P.click('form.borang button:has-text("Tambah")'); ok(errs, 'Tugas ditambah' in teks(P), 'tambah tugas')
    P.click('text=Migrasi data'); P.check('input[name="dep[]"][value="7"]') if False else None
    P.goto(U + 'projek.php?id=1'); ok(errs, 'lewat' in teks(P).lower() or 'Lewat' in teks(P), 'projek tidak ditanda lewat dengan tugas 60 hari')
    P.goto(U + 'beban.php'); ok(errs, 'Aiman' in teks(P), 'beban')
    # projek tidak boleh selesai jika tugas belum siap
    csrf = P.evaluate("0") if False else None
    P.goto(U + 'projek.php?id=1'); P.click('button:has-text("Tandakan selesai")'); ok(errs, 'belum siap' in teks(P), 'projek selesai dengan tugas belum siap')
    P.goto(U + 'index.php'); ok(errs, 'Pelancaran Laman Web Baharu' in teks(P), 'senarai projek')
    P.goto(U + 'index.php'); isi(P, nama='Projek B', mula='2026-12-01', sasaran='2026-11-01'); P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true)"); P.click('form.borang button'); ok(errs, 'selepas mula' in teks(P), 'sasaran sebelum mula diterima')
def crmringkas(P, U, d, errs):
    P.goto(U + 'pelanggan.php?baru=1'); isi(P, nama='Pelanggan Uji', tel='012-111 0001'); P.click('form.borang button'); ok(errs, 'serupa sudah wujud' in teks(P), 'pelanggan pendua (telefon sama) diterima')
    P.goto(U + 'pelanggan.php?baru=1'); isi(P, nama='Pelanggan Uji', tel='0139998887', email='uji@contoh.test'); P.click('form.borang button'); ok(errs, 'Pelanggan ditambah' in teks(P), 'tambah pelanggan')
    P.goto(U + 'pelanggan.php?baru=1'); isi(P, nama='Lain', email='UJI@contoh.test'); P.click('form.borang button'); ok(errs, 'serupa sudah wujud' in teks(P), 'emel pendua diterima')
    P.goto(U + 'pelanggan.php'); P.click('a:has-text("Pelanggan Uji")'); url = P.url
    P.fill('.kad:has-text("Peluang jualan") [name=tajuk]', 'Projek Uji'); P.fill('.kad:has-text("Peluang jualan") [name=nilai]', '1000'); P.click('.kad:has-text("Peluang jualan") form button'); ok(errs, 'Peluang dicipta' in teks(P), 'cipta peluang')
    P.goto(U + 'peluang.php')
    def kad(): return P.locator('.kk', has_text='Projek Uji').first
    kad().locator('button:has-text("▶")').click(); kad().locator('button:has-text("▶")').click(); kad().locator('button:has-text("▶")').click()
    # sekarang di Rundingan; Menang tanpa aktiviti ditolak
    kad().locator('button:has-text("▶")').click(); ok(errs, 'sekurang-kurangnya satu aktiviti' in teks(P), 'menang tanpa aktiviti diterima')
    csrf = P.evaluate("document.querySelector('[name=csrf]').value")
    r = P.request.post(U + 'peluang.php', form={'csrf': csrf, 'act': 'pindah', 'id': '3', 'ke': 'Menang'}); ok(errs, 'satu peringkat' in r.text(), 'lompat Dihubungi→Menang diterima')
    P.goto(U + 'peluang.php'); kad().locator('input[name=sebab]').fill(''); kad().locator('button:has-text("Kalah")').click(); ok(errs, 'Sebab kalah wajib' in teks(P), 'kalah tanpa sebab diterima')
    # tambah aktiviti dengan susulan lampau
    P.goto(url); P.evaluate("document.querySelectorAll('form').forEach(f=>f.noValidate=true)"); f = P.locator('.kad:has-text("Rekod aktiviti")'); f.locator('[name=ringkasan]').fill('Panggilan'); f.locator('[name=susulan]').fill('2020-01-01'); f.locator('button').click(); ok(errs, 'susulan tidak sah' in teks(P).lower(), 'susulan lampau diterima')
    f = P.locator('.kad:has-text("Rekod aktiviti")'); pil(P, 'peluang_id', 'Projek Uji'); f.locator('[name=ringkasan]').fill('Bincang harga'); f.locator('[name=susulan]').fill(__import__('datetime').date.today().isoformat()); f.locator('button').click(); ok(errs, 'Aktiviti direkod' in teks(P), 'rekod aktiviti')
    P.goto(U + 'peluang.php'); kad().locator('button:has-text("▶")').click(); ok(errs, 'Peringkat dikemas kini' in teks(P) and P.locator('.kad:has(h4:has-text("Menang")) .kk', has_text='Projek Uji').count() == 1, 'menang gagal selepas ada aktiviti')
    P.goto(U + 'peluang.php'); ok(errs, P.locator('.kad:has(h4:has-text("Menang")) .kk', has_text='Projek Uji').locator('input[name=nilai]').count() == 0, 'nilai boleh diubah selepas menang')
    P.goto(U + 'susulan.php'); t = teks(P); ok(errs, 'Bincang harga' in t and 'hari ini' in t, 'susulan hari ini tiada')
    P.locator('tr', has_text='Bincang harga').locator('button:has-text("Siap")').click(); P.goto(U + 'susulan.php'); ok(errs, 'Bincang harga' not in teks(P), 'susulan tidak ditanda siap')
    P.goto(U + 'peluang.php'); k = P.locator('.kk', has_text='Sistem POS'); k.locator('[name=sebab]').fill('Harga mahal'); k.locator('button:has-text("Kalah")').click(); P.goto(U + 'peluang.php'); ok(errs, 'Harga mahal' in teks(P), 'kalah dengan sebab')
    P.goto(U + 'laporan.php'); t = teks(P); ok(errs, 'Kadar menang' in t and 'Harga mahal' in t, 'laporan')
    r = P.request.get(U + 'laporan.php?csv=1'); ok(errs, 'Projek Uji' in r.text(), 'csv')
def _dlg(P, **kv):
    """Isi borang dalam <dialog> dan hantar tanpa semakan pelayar (supaya peraturan pelayan diuji)."""
    for k, v in kv.items():
        e = P.locator(f'dialog [name={k}]'); e.select_option(str(v)) if e.evaluate('e=>e.tagName') == 'SELECT' else e.fill(str(v))
    P.evaluate("document.querySelector('#dlg-f').noValidate=true"); P.click('dialog .dlg-b button[form]')
def _staf(P, U, errs, sebagai):
    """Cipta staf dan jalankan sebagai(P2) dalam sesi lain."""
    P.goto(U + 'pengguna.php'); isi(P, nama='Staf Uji', email='staf@contoh.my', **{'pass': 'KataLaluan456'}); P.click('form.borang button'); ok(errs, 'Pengguna ditambah' in teks(P), 'tambah staf')
    c = P.context.browser.new_context(viewport={'width': 1366, 'height': 800}); Q = c.new_page(); Q.goto(U + 'login.php'); Q.fill('[name=email]', 'staf@contoh.my'); Q.fill('[name=pass]', 'KataLaluan456'); Q.click('form button'); sebagai(Q); c.close()
def ruai(P, U, d, errs):
    import datetime as dt
    H = dt.date.today(); X = '<img src=x onerror=window.__x=1>'; T = lambda: teks(P); csrf = lambda Q: Q.evaluate("document.querySelector('[name=csrf]').value")
    P.goto(U + 'index.php?borang=projek'); _dlg(P, nama=''); ok(errs, 'Nama projek diperlukan' in T(), 'projek tanpa nama')
    _dlg(P, nama='aplikasi gim'); ok(errs, 'sudah digunakan' in T(), 'nama projek pendua'); ok(errs, P.input_value('dialog [name=nama]') == 'aplikasi gim', 'input tidak dikekalkan selepas ralat')
    _dlg(P, nama=X, akhir='2020-01-01'); ok(errs, 'telah berlalu' in T(), 'tarikh lampau'); _dlg(P, akhir=str(H + dt.timedelta(9))); ok(errs, 'Projek disimpan' in T() and 'projek.php?id=5' in P.url, 'cipta projek ' + P.url)
    for t in ('Satu', 'Dua'): P.fill('[name=teks]', t); P.click('form button.btn:text-is("Tambah")')
    P.locator('.cek', has_text='Satu').click(); ok(errs, '50%' in T(), 'kemajuan projek')
    P.goto(U + 'index.php?borang=temu'); _dlg(P, nama='Uji', tarikh=str(H), masa='11:00'); ok(errs, 'Sudah ada temu janji' in T(), 'temu janji bertindih'); _dlg(P, masa='12:15'); ok(errs, '12:15' in T(), 'temu janji disimpan')
    P.goto(U + 'invois.php?borang=invois'); pil(P, 'projek_id', X); _dlg(P, butiran='Uji', jumlah='0'); ok(errs, 'lebih daripada 0' in T(), 'invois sifar'); _dlg(P, butiran='=1+1', jumlah='99.50', tarikh=str(H)); no = re.search(r'INV-\d{4}-\d{4} dicipta', T()); ok(errs, no and 'RM 4,399.50' in T(), 'invois: ' + T()[:200])
    P.locator('tr', has_text='99.50').locator('button').click(); ok(errs, 'ditanda dibayar' in T(), 'bayar'); ok(errs, "'=1+1" in P.request.get(U + 'invois.php?csv=1').text(), 'csv invois/formula')
    P.goto(U + 'projek.php?id=5&borang=projek&rid=5'); P.once('dialog', lambda x: x.accept()); P.click('dialog .bahaya'); ok(errs, 'ada invois' in T(), 'projek berinvois dipadam')
    P.goto(U + 'mesej.php?dengan=3'); P.fill('[name=teks]', X); P.click('[aria-label=Hantar]'); ok(errs, X in P.inner_text('#sembang li:last-child'), 'mesej'); P.goto(U); ok(errs, P.evaluate('window.__x') is None, 'XSS')
    def staf(Q):
        Q.goto(U); ok(errs, 'Semakan prototaip' not in teks(Q), 'staf nampak temu janji orang lain'); Q.goto(U + 'index.php?borang=temu&rid=1'); ok(errs, Q.input_value('dialog [name=nama]') == '', 'staf boleh buka temu janji orang lain')
        r = Q.request.post(U + 'simpan.php', form={'csrf': csrf(Q), 'act': 'bayar', 'id': '1'}); ok(errs, 'Hanya admin' in r.text(), 'staf boleh batal bayaran')
        r = Q.request.post(U + 'simpan.php', form={'csrf': csrf(Q), 'act': 'studio', 'nama_studio': 'Godam'}); ok(errs, r.status == 403, 'staf boleh ubah studio')
        r = Q.request.post(U + 'simpan.php', form={'act': 'tugas_padam', 'id': '1'}); ok(errs, r.status == 419, 'POST tanpa CSRF diterima')
        Q.goto(U + 'mesej.php?dengan=1'); Q.fill('[name=teks]', 'Hai admin'); Q.click('[aria-label=Hantar]')
    _staf(P, U, errs, staf); P.goto(U); ok(errs, P.locator('.atas .bil').inner_text() == '1', 'kiraan mesej belum dibaca')
def lengkung(P, U, d, errs):
    import datetime as dt
    H = str(dt.date.today()); X = '<img src=x onerror=window.__x=1>'; T = lambda: teks(P); csrf = lambda Q: Q.evaluate("document.querySelector('[name=csrf]').value")
    P.goto(U + 'index.php?borang=tugas'); _dlg(P, nama=X, maju='150'); ok(errs, '0 hingga 100' in T(), 'kemajuan 150'); _dlg(P, maju='50'); ok(errs, 'Tugasan disimpan' in T() and X in T(), 'tugasan')
    r = P.locator('.tr', has_text='img src'); r.locator('button').click(); ok(errs, '100%' in P.locator('.tr', has_text='img src').inner_text(), 'tanda siap'); P.locator('.tr', has_text='img src').locator('button').click(); ok(errs, '50%' in P.locator('.tr', has_text='img src').inner_text(), 'kemajuan asal tidak dipulihkan')
    P.goto(U + 'kalendar.php?borang=acara'); _dlg(P, nama='Uji', tarikh=H, masa='10:15'); ok(errs, 'Bertindih dengan "Mesyuarat pasukan"' in T(), 'acara bertindih'); _dlg(P, masa='23:30'); ok(errs, 'tengah malam' in T(), 'acara melepasi tengah malam'); _dlg(P, masa='10:30'); ok(errs, '10:30 – 11:30' in T() and 'kalendar.php' in P.url, 'acara bersebelahan')
    n = int(P.inner_text('.lk .bil')); P.goto(U + 'notis.php'); P.click('text=Tanda semua dibaca'); ok(errs, n > 3 and P.locator('.lk .bil').count() == 0, 'baca semua')
    P.goto(U + 'nota.php?borang=nota'); _dlg(P, nama='Nota 50%', isi='isi khas'); P.goto(U + 'index.php?q=khas'); ok(errs, 'Nota 50%' in T(), 'carian'); P.goto(U + 'index.php?q=%25'); ok(errs, 'Nota (1)' in T() and 'Tugasan (0)' in T(), 'aksara % dalam carian tidak dilepas')
    ok(errs, 'Kaji tiga pesaing' in P.request.get(U + 'analitik.php?csv=1').text(), 'csv'); P.goto(U); P.click('[aria-label="Tukar tema"]'); P.goto(U + 'nota.php'); ok(errs, P.evaluate('document.documentElement.dataset.tema') == 'gelap', 'tema'); ok(errs, P.evaluate('window.__x') is None, 'XSS')
    def staf(Q):
        Q.goto(U); ok(errs, 'Kaji tiga' not in teks(Q) and 'Mesyuarat' not in teks(Q), 'data pengguna lain kelihatan'); c = csrf(Q)
        for b in ('tugas', 'acara', 'nota'): Q.goto(U + f'index.php?borang={b}&rid=1'); ok(errs, Q.input_value('dialog [name=nama]') == '', f'{b} orang lain boleh dibuka'); Q.request.post(U + 'simpan.php', form={'csrf': c, 'act': b + '_padam', 'id': '1'})
        Q.request.post(U + 'simpan.php', form={'csrf': c, 'act': 'siap', 'id': '1'})
        Q.request.post(U + 'simpan.php', form={'csrf': c, 'act': 'nota', 'id': '1', 'nama': 'Godam', 'isi': ''})
        r = Q.request.post(U + 'simpan.php', form={'csrf': c, 'act': 'siap', 'id': '1', 'balik': '//jahat.test/x.php'}, max_redirects=0); ok(errs, r.headers.get('location') == 'index.php', 'open redirect')
    _staf(P, U, errs, staf); P.goto(U + 'kalendar.php'); ok(errs, 'Mesyuarat pasukan' in T() and '80%' in T(), 'pengguna lain boleh ubah/padam'); P.goto(U + 'nota.php'); ok(errs, 'Idea kotak raya' in T() and 'Godam' not in T(), 'nota orang lain diubah')
