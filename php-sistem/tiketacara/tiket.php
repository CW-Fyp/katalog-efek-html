<?php $PUBLIC = true; require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$k = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', get('k'))); $tel = preg_replace('/\D/', '', get('tel'));
head('Tiket saya', 'Cari dengan kod tiket atau nombor telefon pembelian.');
echo '<form method="get" class="kad borang" style="max-width:520px"><div class="grid2">' . medan('k', 'Kod tiket', 'text', $k) . medan('tel', 'atau No. telefon', 'tel', $tel) . '</div><button class="btn">Cari</button></form>';
$t = $k !== '' ? rows('SELECT t.*, a.nama, a.tarikh, a.masa, a.tempat FROM tiket t JOIN acara a ON a.id=t.acara_id WHERE t.kod=?', [$k]) : ($tel !== '' ? rows('SELECT t.*, a.nama, a.tarikh, a.masa, a.tempat FROM tiket t JOIN acara a ON a.id=t.acara_id WHERE t.tel=? ORDER BY t.id DESC LIMIT 30', [$tel]) : []);
if (($k !== '' || $tel !== '') && !$t) { echo '<div class="mesej err">Tiada tiket dijumpai.</div>'; }
foreach ($t as $r) { echo '<div class="kad cetak-kertas" style="max-width:520px;margin:0 0 14px;border-left:8px solid var(--c)"><div class="baris" style="justify-content:space-between;margin:0"><b>' . e($r['nama']) . '</b>' . badge($r['status'], ['Sah' => 'ok', 'Digunakan' => '', 'Dibatalkan' => 'bd'][$r['status']]) . '</div><p>' . tkh($r['tarikh']) . ' · ' . e($r['masa']) . ' · ' . e($r['tempat']) . '<br>Pemegang: ' . e($r['pembeli']) . '</p><div style="font-size:2rem;font-weight:900;letter-spacing:.12em">' . e($r['kod']) . '</div></div>'; }
if ($t) { echo '<p class="noprint"><button class="btn" data-cetak>🖨️ Cetak tiket</button></p>'; }
foot();
