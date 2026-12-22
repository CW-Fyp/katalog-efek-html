<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$h = hari_ini(); $n = fn($s) => (int)val("SELECT COUNT(*) FROM giliran WHERE tarikh=? AND status=?", [$h, $s]);
head('Ringkasan', 'Hari ini ' . tkh($h));
echo '<div class="kpis">' . kpi('Menunggu', (string)$n('Menunggu'), '', '🪑', $n('Menunggu') > 10 ? 'wn' : '') . kpi('Selesai', (string)$n('Selesai'), '', '✅', 'ok') . kpi('Tiada hadir', (string)$n('Tiada hadir'), '', '🚫') . kpi('Purata layan', purata_minit() . ' min', '', '⏱️') . kpi('Temujanji hari ini', (string)val("SELECT COUNT(*) FROM temujanji WHERE tarikh=? AND status='Aktif'", [$h]), '', '📅') . '</div>';
echo '<p><a class="btn besar" href="panggil.php">📣 Panggil pesakit</a> <a class="btn sekunder" href="paparan.php" target="_blank">📺 Papan paparan</a></p>'; foot();
