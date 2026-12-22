<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$t = hari_ini(); $s = row("SELECT COUNT(*) n, COALESCE(SUM(jumlah),0) j FROM jualan WHERE tarikh=? AND status='Sah'", [$t]);
$u = (float)val("SELECT COALESCE(SUM(ji.qty*(ji.harga-ji.kos)),0) FROM jualan_item ji JOIN jualan j ON j.id=ji.jualan_id WHERE j.tarikh=? AND j.status='Sah'", [$t]) - (float)val("SELECT COALESCE(SUM(diskaun),0) FROM jualan WHERE tarikh=? AND status='Sah'", [$t]);
$rendah = rows('SELECT * FROM produk WHERE aktif=1 AND stok<=min_stok ORDER BY stok LIMIT 8');
head('Ringkasan', 'Prestasi hari ini.');
echo '<div class="kpis">' . kpi('Jualan hari ini', rm($s['j']), $s['n'] . ' resit', '💰', 'ok') . kpi('Untung kasar', rm($u), '', '📈') . kpi('Stok rendah', (string)count($rendah), '', '⚠️', count($rendah) ? 'wn' : '') . '</div><p><a class="btn besar" href="kaunter.php">🛒 Buka kaunter</a></p>';
$tujuh = []; for ($i = 6; $i >= 0; $i--) { $d = tambah_hari($t, -$i); $tujuh[substr($d, 5)] = (float)val("SELECT COALESCE(SUM(jumlah),0) FROM jualan WHERE tarikh=? AND status='Sah'", [$d]); }
echo '<div class="grid2"><div class="kad"><h3>7 hari terakhir</h3>' . bar_chart($tujuh, fn($v) => rm($v)) . '</div><div class="kad"><h3>Stok perlu diisi</h3>' . tabel(['Produk' => fn($p) => e($p['nama']), 'Baki' => fn($p) => badge((string)$p['stok'], $p['stok'] == 0 ? 'bd' : 'wn')], $rendah, null, 'Semua stok mencukupi.', false) . '</div></div>';
foot();
