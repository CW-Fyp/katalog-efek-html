<?php
// GET 5-laluan-bersarang.php/carts/123/items/321
require __DIR__ . '/mula.php';

$db->exec('CREATE TABLE IF NOT EXISTS item_troli (
    id INTEGER PRIMARY KEY, troli_id INTEGER NOT NULL, nama TEXT NOT NULL, kuantiti INTEGER NOT NULL)');
$db->exec("INSERT OR IGNORE INTO item_troli VALUES (321, 123, 'Baju', 2), (322, 123, 'Topi', 1), (400, 200, 'Beg', 1)");

$laluan = $_SERVER['PATH_INFO'] ?? '';
preg_match('~^/carts/(\d+)/items(?:/(\d+))?$~D', $laluan, $m) || jawab(['ralat' => 'Laluan tiada'], 404);

if (!isset($m[2])) {                                     // semua item dalam satu troli
    $s = $db->prepare('SELECT id, nama, kuantiti FROM item_troli WHERE troli_id = ?');
    $s->execute([(int) $m[1]]);
    jawab($s->fetchAll());
}

// Semak kedua-dua nombor: item itu mesti milik troli itu.
$s = $db->prepare('SELECT id, nama, kuantiti FROM item_troli WHERE id = ? AND troli_id = ?');
$s->execute([(int) $m[2], (int) $m[1]]);
$item = $s->fetch();
$item ? jawab($item) : jawab(['ralat' => 'Item tiada dalam troli ini'], 404);
