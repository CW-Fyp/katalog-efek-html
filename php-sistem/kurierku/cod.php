<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && post('act') === 'setor') {
    need_admin(); $rid = (int)post('rider_id'); $n = tx(function () use ($rid) { $j = (float)val("SELECT COALESCE(SUM(cod),0) FROM bungkusan WHERE rider_id=? AND status='Dihantar' AND cod>0 AND cod_disetor=0", [$rid]); q("UPDATE bungkusan SET cod_disetor=1 WHERE rider_id=? AND status='Dihantar' AND cod>0 AND cod_disetor=0", [$rid]); return $j; });
    audit("Terima setoran COD rider #$rid " . rm($n)); back('Setoran ' . rm($n) . ' diterima.');
}
head('Setoran COD', 'Wang tunai yang dikutip rider dan belum diserahkan kepada pejabat.');
$d = rows("SELECT r.id, r.nama, COUNT(b.id) bil, COALESCE(SUM(b.cod),0) jum FROM rider r LEFT JOIN bungkusan b ON b.rider_id=r.id AND b.status='Dihantar' AND b.cod>0 AND b.cod_disetor=0 GROUP BY r.id ORDER BY jum DESC");
echo '<div class="kad">' . tabel(['Rider' => fn($r) => e($r['nama']), 'Bungkusan COD' => fn($r) => (int)$r['bil'], 'Perlu diserahkan' => fn($r) => '<b>' . rm($r['jum']) . '</b>'], $d, fn($r) => $r['jum'] > 0 && adalah_admin() ? btn_post('Terima setoran', ['act' => 'setor', 'rider_id' => $r['id']], 'btn kecil ok', 'Sahkan wang ' . rm($r['jum']) . ' telah diterima?') : '') . '</div>';
echo '<div class="kad"><h3>Sejarah setoran</h3>' . tabel(['Masa' => fn($r) => tkh_masa($r['masa']), 'Butiran' => fn($r) => e($r['aksi'])], rows("SELECT * FROM audit WHERE aksi LIKE 'Terima setoran%' ORDER BY id DESC LIMIT 30"), null, 'Belum ada setoran.', false) . '</div>';
foot();
