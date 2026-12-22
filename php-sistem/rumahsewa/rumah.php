<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
crud(['table' => 'rumah', 'tajuk' => 'Rumah', 'sub' => 'Senarai hartanah anda dan siapa yang menyewa.', 'order' => 'alamat',
  'cols' => ['alamat' => ['Alamat', 'text', ['req' => 1, 'lebar' => 1]], 'jenis' => ['Jenis', 'select', ['opts' => ['Teres' => 'Teres', 'Apartment' => 'Apartment', 'Banglo' => 'Banglo', 'Kedai' => 'Kedai', 'Bilik' => 'Bilik']]],
    'bilik' => ['Bilik tidur', 'number', ['min' => 0, 'lalai' => 3]], 'sewa' => ['Sewa sebulan (RM)', 'number', ['req' => 1, 'min' => 0, 'step' => '0.01']], 'nota' => ['Nota', 'textarea', ['lebar' => 1]]],
  'list' => ['Alamat' => fn($r) => '<b>' . e($r['alamat']) . '</b><br><small class="senyap">' . e($r['jenis']) . ' · ' . (int)$r['bilik'] . ' bilik</small>', 'Sewa' => fn($r) => rm($r['sewa']),
    'Status' => function ($r) { $p = penyewa_aktif_rumah((int)$r['id']); return $p ? badge('Disewa', 'ok') . ' ' . e($p['nama']) : badge('Kosong', 'wn'); }],
  'sebelum_padam' => fn($id) => val('SELECT COUNT(*) FROM penyewa WHERE rumah_id=?', [$id]) ? 'Rumah ini ada rekod penyewa; tidak boleh dipadam.' : null, 'admin_padam' => true]);
