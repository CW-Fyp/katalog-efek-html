<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$jumRumah = (int)val('SELECT COUNT(*) FROM rumah'); $disewa = (int)val('SELECT COUNT(*) FROM penyewa WHERE aktif=1');
$sepatutnya = (float)val('SELECT COALESCE(SUM(r.sewa),0) FROM penyewa p JOIN rumah r ON r.id=p.rumah_id WHERE p.aktif=1');
$kutip = (float)val('SELECT COALESCE(SUM(jumlah),0) FROM bayaran WHERE bulan=?', [bulan_semasa()]);
$tg = tunggakan(); $jumTg = array_sum(array_map(fn($x) => $x['baki'] + $x['denda'], $tg));
$aduan = (int)val("SELECT COUNT(*) FROM aduan WHERE status!='Selesai'");
head('Ringkasan', 'Keadaan hartanah anda hari ini, ' . tkh(hari_ini()) . '.');
echo '<div class="kpis">' . kpi('Penghunian', $disewa . ' / ' . $jumRumah, $jumRumah ? round($disewa / $jumRumah * 100) . '% disewa' : '', '🏘️')
   . kpi('Kutipan ' . bulan_semasa(), rm($kutip), 'daripada ' . rm($sepatutnya) . ' dijangka', '💰', $kutip >= $sepatutnya && $sepatutnya > 0 ? 'ok' : 'wn')
   . kpi('Tunggakan + denda', rm($jumTg), count($tg) . ' penyewa lewat', '⏰', $jumTg > 0 ? 'bd' : 'ok')
   . kpi('Aduan terbuka', (string)$aduan, 'belum selesai', '🔧', $aduan ? 'wn' : 'ok') . '</div><div class="grid3">';
$bln = []; for ($i = 5; $i >= 0; $i--) { $m = tambah_bulan(bulan_semasa(), -$i); $bln[$m] = (float)val('SELECT COALESCE(SUM(jumlah),0) FROM bayaran WHERE bulan=?', [$m]); }
echo '<div class="kad"><h3>Kutipan 6 bulan</h3>' . bar_chart($bln, fn($v) => rm($v)) . '</div>';
$tamat = rows("SELECT p.*, r.alamat FROM penyewa p JOIN rumah r ON r.id=p.rumah_id WHERE p.aktif=1 AND p.tamat <= ? ORDER BY p.tamat", [tambah_hari(hari_ini(), 60)]);
echo '<div class="kad"><h3>Perjanjian hampir tamat (60 hari)</h3>' . tabel(['Penyewa' => fn($r) => e($r['nama']), 'Rumah' => fn($r) => e($r['alamat']), 'Tamat' => fn($r) => tkh($r['tamat']) . ' ' . (hari_antara(hari_ini(), $r['tamat']) < 0 ? badge('Telah tamat', 'bd') : badge(hari_antara(hari_ini(), $r['tamat']) . ' hari', 'wn'))], $tamat, null, 'Tiada perjanjian hampir tamat.') . '</div>';
echo '<div class="kad"><h3>Tunggakan teratas</h3>' . tabel(['Penyewa' => fn($x) => e($x['p']['nama']), 'Bulan' => fn($x) => count($x['bulan']), 'Jumlah' => fn($x) => '<b>' . rm($x['baki'] + $x['denda']) . '</b>'], array_slice($tg, 0, 5), null, 'Tiada tunggakan. 🎉') . '<p><a href="tunggak.php">Lihat semua →</a></p></div></div>';
foot();
