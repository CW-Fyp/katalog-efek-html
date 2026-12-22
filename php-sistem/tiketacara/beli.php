<?php $PUBLIC = true; require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$a = row('SELECT * FROM acara WHERE id=? AND terbit=1', [(int)get('id')]); if (!$a) { http_response_code(404); head('Tidak dijumpai'); echo '<div class="kad">Acara tidak dijumpai.</div>'; foot(); exit; }
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try { $h = beli_tiket($a, post('pembeli'), post('tel'), (int)post('bil'), post('promo')); $_SESSION['tiket_baru'] = $h['kod']; redirect('tiket.php?k=' . $h['kod'][0]); }
    catch (Ralat $x) { back($x->getMessage(), 'err'); }
}
head('Beli tiket', $a['nama'] . ' · ' . tkh($a['tarikh']) . ' · ' . $a['tempat']);
$b = $a['kapasiti'] - terjual((int)$a['id']);
echo '<form method="post" class="kad borang" style="max-width:560px"><p><b>' . ($a['harga'] > 0 ? rm($a['harga']) : 'Percuma') . '</b> setiap tiket · ' . max(0, $b) . ' tiket tinggal</p>' . csrf_field() . medan('pembeli', 'Nama', 'text', '', ['req' => 1]) . medan('tel', 'Nombor telefon', 'tel', '', ['req' => 1, 'nota' => 'Untuk mencari tiket anda semula.']) . medan('bil', 'Bilangan tiket (maks ' . $APP['had_seorang'] . ')', 'number', '1', ['req' => 1, 'min' => 1, 'max' => $APP['had_seorang']]) . medan('promo', 'Kod promosi (jika ada)') . '<button class="btn besar">Sahkan pembelian</button><p class="senyap" style="font-size:.8rem">Versi ini tidak memproses bayaran dalam talian. Sambungkan HitPay/Billplz sebelum menjual tiket berbayar (lihat README).</p></form>';
foot();
