<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$a = get('a', substr(hari_ini(), 0, 4) . '-01-01'); $b = get('b', hari_ini()); if (!sah_tarikh($a) || !sah_tarikh($b) || $a > $b) { $a = substr(hari_ini(), 0, 4) . '-01-01'; $b = hari_ini(); }
$ter = (float)val('SELECT COALESCE(SUM(b.jumlah),0) FROM bayaran b JOIN invois i ON i.id=b.invois_id WHERE i.status=\'Dihantar\' AND b.tarikh BETWEEN ? AND ?', [$a, $b]);
$sst = 0.0; $dik = 0.0; foreach (rows("SELECT * FROM invois WHERE status='Dihantar' AND tarikh BETWEEN ? AND ?", [$a, $b]) as $i) { $t = jumlah_inv($i); $sst += $t['sst']; $dik += $t['net']; }
$bel = rows('SELECT kategori, SUM(jumlah) j FROM belanja WHERE tarikh BETWEEN ? AND ? GROUP BY kategori ORDER BY j DESC', [$a, $b]); $jb = array_sum(array_column($bel, 'j'));
$sstBayar = round($ter / max(1, 1) , 2);
head('Untung rugi', 'Asas tunai: hasil = bayaran diterima dalam tempoh (termasuk SST). Anggaran sahaja — rujuk akauntan untuk pelaporan cukai.');
echo '<form class="baris noprint" method="get">' . medan('a', 'Dari', 'date', $a) . medan('b', 'Hingga', 'date', $b) . '<button class="btn">Papar</button> <button type="button" class="btn sekunder" data-cetak>🖨️</button></form>';
echo '<div class="kpis">' . kpi('Diinvois (sebelum SST)', rm($dik), '', '🧾') . kpi('Bayaran diterima', rm($ter), '', '💰', 'ok') . kpi('Perbelanjaan', rm($jb), '', '💸', 'wn') . kpi('Untung tunai', rm($ter - $jb), '', '📈', $ter - $jb >= 0 ? 'ok' : 'bd') . kpi('SST diinvois', rm($sst), 'untuk rujukan', '🏛️') . '</div>';
echo '<div class="grid2"><div class="kad"><h3>Perbelanjaan ikut kategori</h3>' . donut(array_column($bel, 'j', 'kategori')) . '</div><div class="kad"><h3>Hasil 6 bulan terakhir</h3>';
$bln = []; for ($m = 5; $m >= 0; $m--) { $k = date('Y-m', strtotime("first day of -$m month")); $bln[$k] = (float)val("SELECT COALESCE(SUM(b.jumlah),0) FROM bayaran b WHERE substr(b.tarikh,1,7)=?", [$k]); } echo bar_chart($bln, fn($v) => rm($v)) . '</div></div>'; foot();
