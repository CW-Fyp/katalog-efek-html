<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$j = row('SELECT j.*, u.nama kasir FROM jualan j LEFT JOIN users u ON u.id=j.user_id WHERE j.id=?', [(int)get('id')]); if (!$j) { http_response_code(404); head('Tidak dijumpai'); echo '<div class="kad">Resit tidak dijumpai.</div>'; foot(); exit; }
$it = rows('SELECT * FROM jualan_item WHERE jualan_id=?', [$j['id']]);
head('Resit ' . $j['no']);
echo '<p class="noprint"><button class="btn" data-cetak>🖨️ Cetak</button> <a class="btn sekunder" href="kaunter.php">← Jualan baharu</a></p>';
echo '<div class="cetak-kertas" style="max-width:380px"><h3 style="text-align:center;margin:0">' . e($APP['nama']) . '</h3><p style="text-align:center;margin:2px 0 10px" class="senyap">' . e($j['no']) . ' · ' . tkh_masa($j['masa']) . '</p>' . ($j['status'] === 'Batal' ? '<p style="text-align:center;color:#b91c1c;font-weight:800">DIBATALKAN</p>' : '') . '<table class="tb">';
foreach ($it as $i) { echo '<tr><td>' . e($i['nama']) . '<br><small>' . $i['qty'] . ' × ' . rm($i['harga']) . '</small></td><td style="text-align:right">' . rm($i['qty'] * $i['harga']) . '</td></tr>'; }
if ($j['diskaun'] > 0) { echo '<tr><td>Diskaun</td><td style="text-align:right">− ' . rm($j['diskaun']) . '</td></tr>'; }
echo '<tr><td><b>Jumlah</b></td><td style="text-align:right"><b>' . rm($j['jumlah']) . '</b></td></tr><tr><td>' . e($j['kaedah']) . '</td><td style="text-align:right">' . rm($j['diterima']) . '</td></tr>' . ($j['baki'] > 0 ? '<tr><td>Baki</td><td style="text-align:right">' . rm($j['baki']) . '</td></tr>' : '') . '</table><p style="text-align:center" class="senyap">Kasir: ' . e($j['kasir'] ?? '-') . '<br>Terima kasih!</p></div>';
foot();
