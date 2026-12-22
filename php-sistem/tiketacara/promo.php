<?php require __DIR__ . '/inc/boot.php';
crud(['table' => 'promo', 'tajuk' => 'Kod promosi', 'sub' => 'Diskaun peratus; boleh hadkan kepada pembelian awal (min. hari sebelum acara).', 'order' => 'kod',
 'cols' => ['kod' => ['Kod', 'text', ['req' => 1]], 'peratus' => ['Diskaun %', 'number', ['req' => 1, 'min' => 1, 'max' => 100]], 'min_hari' => ['Min. hari sebelum acara', 'number', ['min' => 0]], 'aktif' => ['Aktif', 'select', ['opts' => [1 => 'Ya', 0 => 'Tidak']]]],
 'list' => ['Kod' => fn($r) => '<b>' . e($r['kod']) . '</b>', 'Diskaun' => fn($r) => $r['peratus'] . '%', 'Min. hari' => fn($r) => (int)$r['min_hari'], 'Status' => fn($r) => $r['aktif'] ? badge('Aktif', 'ok') : badge('Henti')],
 'validate' => function (&$d, $id) { $d['kod'] = strtoupper(preg_replace('/[^A-Za-z0-9]/', '', $d['kod'])); return $d['kod'] === '' ? 'Kod tidak sah.' : null; }]);
