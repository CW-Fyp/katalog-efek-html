<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$tg = tunggakan();
if (get('csv') === '1') { csv_keluar('tunggakan-' . hari_ini() . '.csv', ['Penyewa', 'Telefon', 'Rumah', 'Bulan', 'Baki', 'Denda', 'Jumlah'], array_map(fn($x) => [$x['p']['nama'], $x['p']['tel'], $x['p']['alamat'], implode(' ', $x['bulan']), $x['baki'], $x['denda'], $x['baki'] + $x['denda']], $tg)); }
head('Tunggakan', 'Denda ' . $APP['denda_peratus'] . '% sebulan bagi setiap bulan lewat, selepas tempoh rahmat ' . $APP['tempoh_rahmat'] . ' hari. Ubah dalam app.php.');
$jum = array_sum(array_map(fn($x) => $x['baki'] + $x['denda'], $tg));
echo '<div class="kpis">' . kpi('Jumlah tertunggak', rm($jum), count($tg) . ' penyewa', '⏰', $jum ? 'bd' : 'ok') . '</div><p class="noprint"><a class="btn sekunder" href="?csv=1">⬇ CSV</a> <button class="btn sekunder" data-cetak>🖨️ Cetak</button></p>';
echo '<div class="kad">' . tabel(['Penyewa' => fn($x) => '<b>' . e($x['p']['nama']) . '</b><br><small class="senyap">' . e($x['p']['alamat']) . '</small>', 'Bulan lewat' => fn($x) => e(implode(', ', $x['bulan'])), 'Sewa tertunggak' => fn($x) => rm($x['baki']), 'Denda' => fn($x) => rm($x['denda']), 'Jumlah' => fn($x) => '<b>' . rm($x['baki'] + $x['denda']) . '</b>'], $tg,
  fn($x) => $x['p']['tel'] ? '<a class="btn kecil" target="_blank" rel="noopener" href="' . e(wa_pautan($x['p']['tel'], 'Salam ' . $x['p']['nama'] . ', peringatan sewa ' . $x['p']['alamat'] . ' bulan ' . implode(', ', $x['bulan']) . ': ' . rm($x['baki'] + $x['denda']) . ' (termasuk denda). Mohon jelaskan secepat mungkin. Terima kasih.')) . '">💬 WhatsApp</a>' : '', 'Tiada tunggakan. 🎉') . '</div>';
foot();
