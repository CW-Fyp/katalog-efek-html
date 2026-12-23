<?php
// GET 8-keselamatan.php/orders/1   dengan   Authorization: Bearer <token>
// Hos Apache: tambah "CGIPassAuth On" dalam .htaccess jika pengepala ini hilang.
require __DIR__ . '/mula.php';

// 1. HTTPS sahaja (pelayan uji "php -S" dikecualikan).
if (PHP_SAPI !== 'cli-server' && ($_SERVER['HTTPS'] ?? 'off') === 'off') {
    jawab(['ralat' => 'Guna HTTPS'], 403);
}

$db->exec('CREATE TABLE IF NOT EXISTS token (cincang TEXT PRIMARY KEY, pengguna_id INTEGER NOT NULL, tamat INTEGER NOT NULL)');
$db->exec('CREATE TABLE IF NOT EXISTS pesanan (id INTEGER PRIMARY KEY, pengguna_id INTEGER NOT NULL, barang TEXT NOT NULL)');
$db->exec("INSERT OR IGNORE INTO pesanan VALUES (1, 7, 'Baju'), (2, 8, 'Kasut')");
// Contoh sahaja. Token sebenar: bin2hex(random_bytes(32)), dan simpan cincangannya sahaja.
$db->prepare('INSERT OR IGNORE INTO token VALUES (?, 7, ?)')->execute([hash('sha256', 'token-contoh-aina'), time() + 3600]);

// 2. Siapa awak? Tiada token yang sah = 401.
preg_match('/^Bearer (\S+)$/D', $_SERVER['HTTP_AUTHORIZATION'] ?? '', $m);
$s = $db->prepare('SELECT pengguna_id FROM token WHERE cincang = ? AND tamat > ?');
$s->execute([hash('sha256', $m[1] ?? ''), time()]);
$saya = $s->fetchColumn();
if ($saya === false) {
    header('WWW-Authenticate: Bearer');
    jawab(['ralat' => 'Sila log masuk dahulu'], 401);
}

// 3. Boleh awak buat ini? Pesanan orang lain = 403.
$s = $db->prepare('SELECT id, pengguna_id, barang FROM pesanan WHERE id = ?');
$s->execute([(int) basename($_SERVER['PATH_INFO'] ?? '')]);
$pesanan = $s->fetch() ?: jawab(['ralat' => 'Pesanan tiada'], 404);
if ($pesanan['pengguna_id'] !== $saya) {
    jawab(['ralat' => 'Ini bukan pesanan awak'], 403);
}
jawab(['id' => $pesanan['id'], 'barang' => $pesanan['barang']]);
