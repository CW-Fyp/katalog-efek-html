<?php require __DIR__ . '/inc/boot.php';
crud(['table' => 'cuti_umum', 'tajuk' => 'Cuti umum', 'sub' => 'Hari ini tidak dikira sebagai hari bekerja atau tidak hadir. Kemas kini setiap tahun.', 'order' => 'tarikh', 'cols' => ['tarikh' => ['Tarikh', 'date', ['req' => 1]], 'nama' => ['Nama', 'text', ['req' => 1]]],
 'list' => ['Tarikh' => fn($r) => tkh($r['tarikh']), 'Nama' => fn($r) => e($r['nama'])], 'validate' => fn(&$d, $id) => sah_tarikh($d['tarikh']) ? null : 'Tarikh tidak sah.', 'admin_padam' => true]);
