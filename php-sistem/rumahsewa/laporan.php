<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$thn = preg_match('/^\d{4}$/', get('thn')) ? get('thn') : date('Y'); $bul = [];
for ($m = 1; $m <= 12; $m++) { $ym = sprintf('%s-%02d', $thn, $m); $k = (float)val('SELECT COALESCE(SUM(jumlah),0) FROM bayaran WHERE bulan=?', [$ym]); $b = (float)val("SELECT COALESCE(SUM(kos),0) FROM aduan WHERE status='Selesai' AND substr(selesai,1,7)=?", [$ym]); $bul[$ym] = [$k, $b, $k - $b]; }
if (get('csv') === '1') { csv_keluar("laporan-$thn.csv", ['Bulan', 'Kutipan', 'Kos baiki', 'Bersih'], array_map(fn($k, $v) => [$k, $v[0], $v[1], $v[2]], array_keys($bul), $bul)); }
head('Laporan tahunan', 'Hasil sewa tolak kos penyelenggaraan.');
$t = [array_sum(array_column($bul, 0)), array_sum(array_column($bul, 1)), array_sum(array_column($bul, 2))];
echo '<form class="baris noprint" method="get" style="margin-bottom:12px">' . medan('thn', 'Tahun', 'number', $thn, ['min' => 2000, 'max' => 2100]) . '<button class="btn">Papar</button> <a class="btn sekunder" href="?csv=1&thn=' . e($thn) . '">⬇ CSV</a> <button type="button" class="btn sekunder" data-cetak>🖨️ Cetak</button></form>';
echo '<div class="kpis">' . kpi('Kutipan ' . $thn, rm($t[0]), '', '💰', 'ok') . kpi('Kos baiki', rm($t[1]), '', '🔧', 'wn') . kpi('Bersih', rm($t[2]), '', '📈') . '</div>';
echo '<div class="kad">' . bar_chart(array_map(fn($v) => $v[2], $bul), fn($v) => rm($v)) . '</div><div class="kad">' . tabel(['Bulan' => fn($r) => e($r[3]), 'Kutipan' => fn($r) => rm($r[0]), 'Kos baiki' => fn($r) => rm($r[1]), 'Bersih' => fn($r) => '<b>' . rm($r[2]) . '</b>'], array_map(fn($k, $v) => [$v[0], $v[1], $v[2], $k], array_keys($bul), $bul), null, '', false) . '</div>';
foot();
