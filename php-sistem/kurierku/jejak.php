<?php $PUBLIC = true; require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$awb = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', get('awb'))); $b = $awb !== '' ? row('SELECT * FROM bungkusan WHERE awb=?', [$awb]) : null;
head('Jejak bungkusan', 'Masukkan nombor AWB anda.');
echo '<form method="get" class="kad borang" style="max-width:520px"><div class="baris" style="margin:0"><div style="flex:1">' . medan('awb', 'Nombor AWB', 'text', $awb, ['req' => 1, 'placeholder' => 'KK1A2B3C4D5E']) . '</div><button class="btn">Jejak</button></div></form>';
if ($awb !== '' && !$b) { echo '<div class="mesej err">AWB tidak dijumpai. Semak semula nombor anda.</div>'; }
if ($b) { echo '<div class="kad" style="max-width:720px"><div class="baris" style="justify-content:space-between;margin:0"><h2>' . e($b['awb']) . '</h2>' . badge($b['status'], WARNA_ST[$b['status']]) . '</div><p>Penerima: <b>' . e(samar($b['penerima'])) . '</b> · ' . (float)$b['berat'] . ' kg' . ($b['cod'] > 0 ? ' · COD ' . rm($b['cod']) : '') . '</p>' . garis_masa((int)$b['id']) . (selesai($b) ? '' : '<p class="senyap" style="margin-top:14px">⏳ Langkah seterusnya: ' . e(ALIRAN[array_search($b['status'], ALIRAN, true) + 1] ?? '—') . '</p>') . '</div>'; }
foot();
