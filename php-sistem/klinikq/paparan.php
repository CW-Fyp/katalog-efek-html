<?php $PUBLIC = true; require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
head('Papan giliran', 'Dikemas kini automatik.'); echo '<div data-segar="8" class="grid3">';
foreach (rows('SELECT * FROM doktor WHERE aktif=1 ORDER BY nama') as $d) {
    $now = row("SELECT kod FROM giliran WHERE tarikh=? AND doktor_id=? AND status IN ('Dipanggil','Dalam') ORDER BY id DESC LIMIT 1", [hari_ini(), $d['id']]); $nx = rows("SELECT kod FROM giliran WHERE tarikh=? AND doktor_id=? AND status='Menunggu' ORDER BY (jenis='Temujanji') DESC, bil LIMIT 5", [hari_ini(), $d['id']]);
    echo '<div class="kad" style="text-align:center"><b>' . e($d['nama']) . '</b><div class="senyap">' . e($d['bilik']) . '</div><div style="font-size:3.2rem;font-weight:900;margin:10px 0;color:var(--c)">' . ($now ? e($now['kod']) : '—') . '</div><small class="senyap">Seterusnya</small><div style="font-size:1.1rem">' . ($nx ? e(implode('  ·  ', array_column($nx, 'kod'))) : 'Tiada') . '</div></div>';
}
echo '</div>'; foot();
