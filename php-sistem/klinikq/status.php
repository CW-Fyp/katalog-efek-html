<?php $PUBLIC = true; require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$kod = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', get('kod'))); $g = $kod !== '' ? row('SELECT g.*, d.nama doktor, d.bilik FROM giliran g JOIN doktor d ON d.id=g.doktor_id WHERE g.tarikh=? AND g.kod=?', [hari_ini(), $kod]) : null;
head('Semak giliran', 'Masukkan nombor giliran anda.'); echo '<form method="get" class="kad borang" style="max-width:420px">' . medan('kod', 'Nombor giliran', 'text', $kod, ['placeholder' => 'cth A005']) . '<button class="btn">Semak</button></form>';
if ($kod !== '' && !$g) { echo '<div class="mesej err">Nombor tidak dijumpai untuk hari ini.</div>'; }
if ($g) { $d = didepan($g); $st = $g['status'];
    echo '<div class="kad" ' . (in_array($st, ['Menunggu', 'Dipanggil', 'Dalam'], true) ? 'data-segar="10"' : '') . ' style="max-width:420px;text-align:center"><div style="font-size:3.4rem;font-weight:900;letter-spacing:.06em">' . e($g['kod']) . '</div><p>' . e($g['doktor']) . ' · ' . e($g['bilik']) . '</p>';
    if ($st === 'Menunggu') { echo '<p>' . badge('Menunggu', 'wn') . '</p><p style="font-size:1.4rem"><b>' . $d . '</b> orang di hadapan</p><p class="senyap">Anggaran ~' . anggaran($g) . ' minit</p>'; }
    elseif ($st === 'Dipanggil') { echo '<p>' . badge('Giliran anda!', 'ok') . '</p><p style="font-size:1.3rem">Sila masuk ke <b>' . e($g['bilik']) . '</b></p>'; }
    elseif ($st === 'Dalam') { echo '<p>' . badge('Sedang dirawat', 'info') . '</p>'; } else { echo '<p>' . badge($st, $st === 'Selesai' ? 'ok' : 'bd') . '</p>'; }
    echo '</div>'; }
foot();
