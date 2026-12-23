<?php
// Bayar sekali sahaja walaupun butang ditekan dua kali.
// App menghantar pengepala Idempotency-Key yang sama untuk cubaan yang sama.
require __DIR__ . '/mula.php';

$db->exec('CREATE TABLE IF NOT EXISTS bayaran (
    id INTEGER PRIMARY KEY, kunci TEXT NOT NULL UNIQUE, jumlah_sen INTEGER NOT NULL)');

$_SERVER['REQUEST_METHOD'] === 'POST' || jawab(['ralat' => 'Guna POST'], 405);
$kunci  = $_SERVER['HTTP_IDEMPOTENCY_KEY'] ?? '';
$jumlah = filter_var(badan()['jumlah_sen'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
preg_match('/^[\w-]{8,64}$/D', $kunci) || jawab(['ralat' => 'Idempotency-Key diperlukan'], 400);
$jumlah !== false || jawab(['ralat' => 'jumlah_sen tidak sah'], 422);

// Kunci UNIQUE: pangkalan data sendiri yang menghalang bayaran kedua.
$s = $db->prepare('INSERT OR IGNORE INTO bayaran (kunci, jumlah_sen) VALUES (?, ?)');
$s->execute([$kunci, $jumlah]);
$baharu = $s->rowCount() === 1;

$s = $db->prepare('SELECT id, jumlah_sen FROM bayaran WHERE kunci = ?');
$s->execute([$kunci]);
$bayaran = $s->fetch();
$bayaran['jumlah_sen'] === $jumlah || jawab(['ralat' => 'Kunci ini untuk jumlah lain'], 422);

jawab(['bayaran' => $bayaran['id'], 'jumlah_sen' => $jumlah, 'ulangan' => !$baharu], $baharu ? 201 : 200);
