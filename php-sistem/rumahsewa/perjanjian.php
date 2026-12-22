<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$p = row('SELECT p.*, r.alamat, r.sewa, r.jenis FROM penyewa p JOIN rumah r ON r.id=p.rumah_id WHERE p.id=?', [(int)get('id')]);
if (!$p) { http_response_code(404); head('Tidak dijumpai'); echo '<div class="kad">Perjanjian tidak dijumpai.</div>'; foot(); exit; }
head('Perjanjian sewa', $p['nama'] . ' · ' . $p['alamat']);
$bln = max(1, bil_bulan(substr($p['mula'], 0, 7), substr($p['tamat'], 0, 7)));
echo '<p class="noprint"><button class="btn" data-cetak>🖨️ Cetak / simpan PDF</button> <a class="btn sekunder" href="penyewa.php">← Penyewa</a></p><div class="cetak-kertas"><h2 style="text-align:center">PERJANJIAN SEWA RUMAH</h2><p>Perjanjian ini dibuat pada <b>' . tkh($p['mula']) . '</b> antara <b>TUAN RUMAH</b> dan <b>' . e($p['nama']) . '</b> ("Penyewa") bagi hartanah <b>' . e($p['alamat']) . '</b> (' . e($p['jenis']) . ').</p><ol>'
 . '<li><b>Tempoh:</b> ' . $bln . ' bulan, dari ' . tkh($p['mula']) . ' hingga ' . tkh($p['tamat']) . '.</li><li><b>Sewa:</b> ' . rm($p['sewa']) . ' sebulan, dibayar sebelum atau pada hari ke-' . (int)$APP['tempoh_rahmat'] . ' setiap bulan.</li>'
 . '<li><b>Deposit:</b> ' . rm($p['deposit']) . ', dipulangkan selepas tamat sewa tolak kerosakan dan tunggakan.</li><li><b>Denda lewat:</b> ' . (int)$APP['denda_peratus'] . '% sebulan atas sewa yang tertunggak.</li><li>Penyewa menjaga rumah dengan baik dan tidak mengubah suai tanpa kebenaran bertulis.</li><li>Mana-mana pihak memberi notis bertulis sekurang-kurangnya 30 hari sebelum menamatkan perjanjian.</li></ol>'
 . '<p class="senyap" style="font-size:.8rem">Templat contoh sahaja; bukan nasihat undang-undang. Semak dengan peguam dan setem perjanjian jika perlu.</p><div class="grid2" style="margin-top:44px"><div>_______________________<br>Tuan Rumah</div><div>_______________________<br>' . e($p['nama']) . '</div></div></div>';
foot();
