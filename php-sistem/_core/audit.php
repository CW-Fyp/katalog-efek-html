<?php require __DIR__ . '/inc/boot.php'; need_admin();
head('Log aktiviti', '200 tindakan terkini.');
echo '<div class="kad">' . tabel(['Masa' => fn($r) => tkh_masa($r['masa']), 'Pengguna' => fn($r) => e($r['nama'] ?? '—'), 'Tindakan' => fn($r) => e($r['aksi'])], rows('SELECT a.*, u.nama FROM audit a LEFT JOIN users u ON u.id=a.user_id ORDER BY a.id DESC LIMIT 200')) . '</div>';
foot();
