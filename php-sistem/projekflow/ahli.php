<?php require __DIR__ . '/inc/boot.php';
crud(['table' => 'ahli', 'tajuk' => 'Ahli pasukan', 'order' => 'nama', 'cols' => ['nama' => ['Nama', 'text', ['req' => 1]], 'peranan' => ['Peranan', 'text'], 'aktif' => ['Aktif', 'select', ['opts' => [1 => 'Ya', 0 => 'Tidak']]]],
 'list' => ['Nama' => fn($r) => '<b>' . e($r['nama']) . '</b>', 'Peranan' => fn($r) => e($r['peranan']), 'Status' => fn($r) => $r['aktif'] ? badge('Aktif', 'ok') : badge('Tidak aktif')],
 'sebelum_padam' => fn($id) => val('SELECT COUNT(*) FROM tugas WHERE ahli_id=?', [$id]) ? 'Ahli ada tugas. Tandakan tidak aktif.' : null, 'admin_padam' => true]);
