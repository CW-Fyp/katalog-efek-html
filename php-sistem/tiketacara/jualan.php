<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && post('act') === 'batal') {
    $t = row('SELECT t.*, a.tarikh FROM tiket t JOIN acara a ON a.id=t.acara_id WHERE t.id=?', [(int)post('id')]);
    if (!$t || $t['status'] !== 'Sah') { back('Hanya tiket Sah boleh dibatalkan.', 'err'); }
    if (hari_antara(hari_ini(), $t['tarikh']) < $APP['batal_hari']) { back('Pembatalan hanya sehingga ' . $APP['batal_hari'] . ' hari sebelum acara.', 'err'); }
    q("UPDATE tiket SET status='Dibatalkan' WHERE id=?", [$t['id']]); audit('Batal tiket ' . $t['kod']); back('Tiket dibatalkan. Pulangkan ' . rm($t['harga']) . ' kepada pembeli.', 'wn');
}
$aid = (int)get('a'); head('Tiket terjual', 'Cari kod, nama atau telefon.');
echo '<form class="baris noprint" method="get">' . medan('a', 'Acara', 'select', $aid, ['kosong' => 'Semua acara', 'opts' => array_column(rows('SELECT id,nama FROM acara ORDER BY tarikh DESC'), 'nama', 'id')]) . '<button class="btn">Tapis</button></form>';
$d = rows('SELECT t.*, a.nama acara FROM tiket t JOIN acara a ON a.id=t.acara_id' . ($aid ? ' WHERE t.acara_id=?' : '') . ' ORDER BY t.id DESC LIMIT 500', $aid ? [$aid] : []);
echo '<div class="kad">' . tabel(['Kod' => fn($t) => '<b>' . e($t['kod']) . '</b>', 'Acara' => fn($t) => e($t['acara']), 'Pembeli' => fn($t) => e($t['pembeli']) . '<br><small class="senyap">' . e($t['tel']) . '</small>', 'Harga' => fn($t) => rm($t['harga']) . ($t['promo'] ? ' <small>(' . e($t['promo']) . ')</small>' : ''), 'Status' => fn($t) => badge($t['status'], ['Sah' => 'ok', 'Digunakan' => '', 'Dibatalkan' => 'bd'][$t['status']])], $d, fn($t) => $t['status'] === 'Sah' ? btn_post('Batal', ['act' => 'batal', 'id' => $t['id']], 'btn kecil bahaya', 'Batalkan tiket ini?') : '') . '</div>';
foot();
