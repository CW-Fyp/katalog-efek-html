<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$j = row("SELECT COUNT(*) n, COALESCE(SUM(harga),0) h FROM tiket WHERE status!='Dibatalkan'"); $akan = (int)val('SELECT COUNT(*) FROM acara WHERE tarikh>=? AND terbit=1', [hari_ini()]);
head('Ringkasan', 'Jualan tiket dan acara akan datang.');
echo '<div class="kpis">' . kpi('Tiket terjual', (string)(int)$j['n'], '', '🎫') . kpi('Hasil', rm($j['h']), '', '💰', 'ok') . kpi('Acara akan datang', (string)$akan, '', '🎭') . kpi('Dibatalkan', (string)val("SELECT COUNT(*) FROM tiket WHERE status='Dibatalkan'"), '', '↩️') . '</div>';
$d = rows('SELECT * FROM acara WHERE tarikh>=? ORDER BY tarikh', [hari_ini()]);
echo '<div class="kad"><h3>Acara akan datang</h3>' . tabel(['Acara' => fn($a) => '<b>' . e($a['nama']) . '</b><br><small class="senyap">' . tkh($a['tarikh']) . '</small>', 'Jualan' => fn($a) => '<div class="prog"><i style="width:' . round(terjual((int)$a['id']) / $a['kapasiti'] * 100) . '%"></i></div>' . terjual((int)$a['id']) . ' / ' . $a['kapasiti']], $d, null, 'Tiada acara akan datang.', false) . '</div>';
foot();
