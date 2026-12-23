<?php
// GET 7-versi.php/v1/users/7   dan   GET 7-versi.php/v2/users/7
require __DIR__ . '/mula.php';

$db->exec('CREATE TABLE IF NOT EXISTS pengguna (id INTEGER PRIMARY KEY, nama TEXT NOT NULL, keluarga TEXT NOT NULL)');
$db->exec("INSERT OR IGNORE INTO pengguna VALUES (7, 'Aina', 'Rahman')");

preg_match('~^/(v\d+)/users/(\d+)$~D', $_SERVER['PATH_INFO'] ?? '', $m) || jawab(['ralat' => 'Laluan tiada'], 404);
[, $versi, $id] = $m;

$s = $db->prepare('SELECT id, nama, keluarga FROM pengguna WHERE id = ?');
$s->execute([(int) $id]);
$u = $s->fetch() ?: jawab(['ralat' => 'Pengguna tiada'], 404);

// Satu data, dua bentuk. Bentuk v1 tidak pernah berubah.
jawab(match ($versi) {
    'v1' => ['name' => "{$u['nama']} {$u['keluarga']}"],
    'v2' => ['first' => $u['nama'], 'last' => $u['keluarga']],
    default => jawab(['ralat' => 'Versi tiada'], 404),
});
