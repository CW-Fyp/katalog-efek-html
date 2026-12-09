<?php
/**
 * Proksi waktu solat (JAKIM e-Solat melalui api.waktusolat.app) untuk cPanel.
 * Guna bila pelayar tidak dapat memanggil API terus (CORS / sekatan rangkaian).
 * Letak fail ini dalam folder sama dengan masjid.html. Templat akan cuba fail ini secara automatik.
 *
 * Contoh: waktu-solat.php?zon=SGR01&year=2026&month=12
 * Cache: folder cache/ (dicipta automatik), 1 fail untuk setiap zon + bulan, simpan 7 hari.
 */
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=3600');

$zon   = strtoupper((string)($_GET['zon'] ?? 'SGR01'));
$year  = (int)($_GET['year'] ?? date('Y'));
$month = (int)($_GET['month'] ?? date('n'));
if (!preg_match('/^[A-Z]{3}\d{2}$/', $zon) || $year < 2020 || $year > 2100 || $month < 1 || $month > 12) {
    http_response_code(400);
    echo json_encode(['error' => 'Parameter tidak sah']);
    exit;
}

$dir  = __DIR__ . '/cache';
$file = "$dir/$zon-$year-$month.json";
if (is_file($file) && filemtime($file) > time() - 7 * 86400) {
    readfile($file);
    exit;
}

$url = "https://api.waktusolat.app/v2/solat/$zon?year=$year&month=$month";
$ctx = stream_context_create(['http' => ['timeout' => 8, 'header' => "Accept: application/json\r\nUser-Agent: masjid-template\r\n"]]);
$json = @file_get_contents($url, false, $ctx);
$data = $json ? json_decode($json, true) : null;

if (!is_array($data) || empty($data['prayers'])) {
    if (is_file($file)) { readfile($file); exit; }   // guna cache lama jika API gagal
    http_response_code(502);
    echo json_encode(['error' => 'Tidak dapat mengambil waktu solat']);
    exit;
}
if (!is_dir($dir)) { @mkdir($dir, 0755, true); }
@file_put_contents($file, json_encode($data, JSON_UNESCAPED_UNICODE), LOCK_EX);
echo json_encode($data, JSON_UNESCAPED_UNICODE);
