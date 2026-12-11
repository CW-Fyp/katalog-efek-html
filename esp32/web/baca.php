<?php
// API penerima bacaan sensor. POST JSON: {"device":"peti-01","suhu":4.5,"rssi":-60}
// Pengepala wajib: X-API-Key
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') { header('Allow: POST'); jawab(405, ['ok' => false, 'ralat' => 'Gunakan POST']); }

$kunci = $_SERVER['HTTP_X_API_KEY'] ?? '';
if (!hash_equals(API_KEY, $kunci)) { jawab(401, ['ok' => false, 'ralat' => 'Kunci API tidak sah']); }

$d = json_decode(file_get_contents('php://input'), true);
if (!is_array($d)) { jawab(400, ['ok' => false, 'ralat' => 'JSON tidak sah']); }

$device = $d['device'] ?? '';
if (!is_string($device) || !preg_match('/^[A-Za-z0-9_-]{1,40}$/', $device)) { jawab(422, ['ok' => false, 'ralat' => 'device tidak sah']); }
if (!isset($d['suhu']) || !is_numeric($d['suhu'])) { jawab(422, ['ok' => false, 'ralat' => 'suhu mesti nombor']); }
$suhu = (float)$d['suhu'];
if ($suhu < -55 || $suhu > 125) { jawab(422, ['ok' => false, 'ralat' => 'suhu di luar julat sensor (-55 hingga 125)']); }
$rssi = isset($d['rssi']) && is_numeric($d['rssi']) ? (int)$d['rssi'] : null;

try {
    $pdo = db();
    $now = date('Y-m-d H:i:s');
    // had kadar ringkas
    $st = $pdo->prepare('SELECT MAX(dicatat) FROM bacaan WHERE device = ?');
    $st->execute([$device]);
    $akhir = $st->fetchColumn();
    if ($akhir && (strtotime($now) - strtotime($akhir)) < MIN_SELANG_SAAT) {
        jawab(429, ['ok' => false, 'ralat' => 'Terlalu kerap']);
    }
    $ins = $pdo->prepare('INSERT INTO bacaan (device, suhu, rssi, dicatat) VALUES (?, ?, ?, ?)');
    $ins->execute([$device, $suhu, $rssi, $now]);
    jawab(200, ['ok' => true, 'amaran' => $suhu > HAD_AMARAN, 'masa' => $now]);
} catch (Throwable $e) {
    error_log('baca.php: ' . $e->getMessage());
    jawab(500, ['ok' => false, 'ralat' => 'Ralat pelayan']);
}
