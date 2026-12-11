<?php
// JSON untuk dashboard: ?device=peti-01&jam=24
require __DIR__ . '/db.php';
$device = $_GET['device'] ?? '';
$jam = max(1, min(168, (int)($_GET['jam'] ?? 24)));
$pdo = db();
if ($device === '' || !preg_match('/^[A-Za-z0-9_-]{1,40}$/', $device)) {
    $d = $pdo->query('SELECT DISTINCT device FROM bacaan ORDER BY device')->fetchAll(PDO::FETCH_COLUMN);
    jawab(200, ['peranti' => $d]);
}
$dari = date('Y-m-d H:i:s', time() - $jam * 3600);
$st = $pdo->prepare('SELECT suhu, dicatat FROM bacaan WHERE device = ? AND dicatat >= ? ORDER BY dicatat');
$st->execute([$device, $dari]);
$baris = $st->fetchAll();
$terkini = $baris ? end($baris) : null;
$senyap = $terkini ? (time() - strtotime($terkini['dicatat'])) > LEWAT_MINIT * 60 : true;
$nilai = array_map(fn($r) => (float)$r['suhu'], $baris);
jawab(200, [
    'device' => $device, 'had' => HAD_AMARAN, 'senyap' => $senyap,
    'terkini' => $terkini ? ['suhu' => (float)$terkini['suhu'], 'masa' => $terkini['dicatat']] : null,
    'min' => $nilai ? min($nilai) : null, 'maks' => $nilai ? max($nilai) : null,
    'purata' => $nilai ? round(array_sum($nilai) / count($nilai), 2) : null,
    'bilangan' => count($nilai),
    'siri' => array_map(fn($r) => [$r['dicatat'], (float)$r['suhu']], $baris),
]);
