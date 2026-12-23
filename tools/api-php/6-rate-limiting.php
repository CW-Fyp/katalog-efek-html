<?php
// Paling banyak 5 permintaan setiap 10 saat bagi setiap alamat IP.
require __DIR__ . '/mula.php';

const HAD = 5;
const TEMPOH = 10;

$db->exec('CREATE TABLE IF NOT EXISTS had_guna (
    ip TEXT NOT NULL, tetingkap INTEGER NOT NULL, kira INTEGER NOT NULL, PRIMARY KEY (ip, tetingkap))');

$kini = time();
$tetingkap = intdiv($kini, TEMPOH);
$siapa = [$_SERVER['REMOTE_ADDR'], $tetingkap];

$db->beginTransaction();
$db->prepare('DELETE FROM had_guna WHERE tetingkap < ?')->execute([$tetingkap]);   // buang kiraan lama
$db->prepare('INSERT OR IGNORE INTO had_guna (ip, tetingkap, kira) VALUES (?, ?, 0)')->execute($siapa);
$db->prepare('UPDATE had_guna SET kira = kira + 1 WHERE ip = ? AND tetingkap = ?')->execute($siapa);
$s = $db->prepare('SELECT kira FROM had_guna WHERE ip = ? AND tetingkap = ?');
$s->execute($siapa);
$kira = $s->fetchColumn();
$db->commit();

header('X-RateLimit-Limit: ' . HAD);
header('X-RateLimit-Remaining: ' . max(0, HAD - $kira));
if ($kira > HAD) {
    header('Retry-After: ' . (($tetingkap + 1) * TEMPOH - $kini));
    jawab(['ralat' => 'Terlalu banyak permintaan. Tunggu sebentar.'], 429);
}
jawab(['mesej' => 'OK', 'baki' => HAD - $kira]);
