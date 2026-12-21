<?php
declare(strict_types=1);
$cfgFile = __DIR__ . '/../config.php';
if (!is_file($cfgFile)) { http_response_code(500); exit('config.php tiada. Salin config.sample.php.'); }
$CFG = require $cfgFile;
ini_set('display_errors', '0');                 // jangan dedah ralat kepada pengguna
date_default_timezone_set('Asia/Kuala_Lumpur'); // elak pepijat tarikh UTC
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS'])]);
session_start();
header('X-Frame-Options: DENY'); header('X-Content-Type-Options: nosniff');
$pdo = new PDO("mysql:host={$CFG['db_host']};dbname={$CFG['db_name']};charset=utf8mb4", $CFG['db_user'], $CFG['db_pass'],
  [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]);
function e(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
function csrf(): string { return $_SESSION['csrf'] ??= bin2hex(random_bytes(16)); }
function csrf_check(): void { if (!hash_equals($_SESSION['csrf'] ?? '', $_POST['csrf'] ?? '')) { http_response_code(419); exit('Sesi tamat, muat semula.'); } }
function perlu_login(): void { if (empty($_SESSION['uid'])) { header('Location: login.php'); exit; } }
function perlu_admin(): void { perlu_login(); if (($_SESSION['role'] ?? '') !== 'admin') { http_response_code(403); exit('Admin sahaja.'); } }
// Tunggakan: bulan dari "mula" hingga bulan semasa, tolak bulan yang sudah dibayar.
function tunggakan(PDO $pdo, array $cfg): array {
  $out = [];
  $ps = $pdo->query("SELECT p.*, r.alamat, r.sewa FROM penyewa p JOIN rumah r ON r.id=p.rumah_id WHERE p.aktif=1")->fetchAll();
  $bayar = $pdo->prepare("SELECT bulan FROM bayaran WHERE penyewa_id=?");
  $kini = new DateTimeImmutable('first day of this month');
  foreach ($ps as $p) {
    $bayar->execute([$p['id']]); $sudah = array_column($bayar->fetchAll(), 'bulan');
    $b = (new DateTimeImmutable($p['mula']))->modify('first day of this month'); $lewat = [];
    for (; $b <= $kini; $b = $b->modify('+1 month')) {
      $ym = $b->format('Y-m'); if (in_array($ym, $sudah, true)) continue;
      $akhir = $b->modify('+' . (int)$cfg['tempoh_rahmat'] . ' days');
      if (new DateTimeImmutable('today') > $akhir) $lewat[] = $ym;
    }
    if ($lewat) { $baki = count($lewat) * (float)$p['sewa']; $denda = round($baki * $cfg['denda_peratus'] / 100, 2);
      $out[] = ['penyewa' => $p, 'bulan' => $lewat, 'baki' => $baki, 'denda' => $denda]; }
  }
  return $out;
}
