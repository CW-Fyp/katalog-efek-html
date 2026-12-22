<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$hasil = null;
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $kod = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', post('kod'))); $aid = (int)post('acara_id');
    $hasil = tx_segera(function () use ($kod, $aid) {
        $t = row('SELECT t.*, a.nama, a.tarikh FROM tiket t JOIN acara a ON a.id=t.acara_id WHERE t.kod=?', [$kod]);
        if (!$t) { return ['err', 'Kod tidak dikenali.']; } if ((int)$t['acara_id'] !== $aid) { return ['err', 'Tiket untuk acara lain: ' . $t['nama']]; }
        if ($t['status'] === 'Dibatalkan') { return ['err', 'Tiket telah dibatalkan.']; } if ($t['status'] === 'Digunakan') { return ['err', 'Tiket SUDAH digunakan pada ' . tkh_masa($t['diimbas']) . '.']; }
        if (hari_antara(hari_ini(), $t['tarikh']) > 0) { return ['err', 'Acara belum bermula (' . tkh($t['tarikh']) . ').']; } if (hari_antara(hari_ini(), $t['tarikh']) < 0) { return ['err', 'Acara telah berlalu.']; }
        q("UPDATE tiket SET status='Digunakan', diimbas=datetime('now','localtime') WHERE id=? AND status='Sah'", [$t['id']]); return ['ok', 'Sah. Silakan masuk: ' . $t['pembeli']];
    });
    if ($hasil[0] === 'ok') { audit('Imbas ' . $kod); }
}
head('Imbas pintu', 'Taip atau gunakan pengimbas kod bar USB (ia menaip kod dan menekan Enter).');
$ac = rows('SELECT id,nama FROM acara WHERE tarikh>=? ORDER BY tarikh', [tambah_hari(hari_ini(), -1)]);
if ($hasil) { echo '<div class="mesej ' . ($hasil[0] === 'ok' ? 'ok' : 'err') . '" style="font-size:1.3rem">' . ($hasil[0] === 'ok' ? '✅ ' : '❌ ') . e($hasil[1]) . '</div>'; }
echo '<form method="post" class="kad borang" style="max-width:520px">' . csrf_field() . medan('acara_id', 'Acara hari ini', 'select', post('acara_id'), ['req' => 1, 'opts' => array_column($ac, 'nama', 'id')]) . medan('kod', 'Kod tiket', 'text', '', ['req' => 1, 'placeholder' => 'TK…']) . '<button class="btn besar">Imbas</button></form><script>document.getElementById("f_kod").focus()</script>';
$a = (int)post('acara_id') ?: (int)($ac[0]['id'] ?? 0); if ($a) { echo '<div class="kpis">' . kpi('Telah masuk', (string)val("SELECT COUNT(*) FROM tiket WHERE acara_id=? AND status='Digunakan'", [$a]), 'daripada ' . terjual($a), '🚪') . '</div>'; }
foot();
