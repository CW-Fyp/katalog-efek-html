<?php
declare(strict_types=1);
/* Teras kongsi semua sistem: sesi, SQLite, CSRF, log masuk. Jangan edit melainkan perlu. */
define('ROOT', dirname(__DIR__));
$APP = require ROOT . '/app.php';
$CFG = is_file(ROOT . '/config.php') ? (require ROOT . '/config.php') : [];
if (!empty($CFG['bahasa'])) { define('BAHASA_ASAL', $CFG['bahasa']); }
require ROOT . '/bahasa/bahasa.php';
$DATA = $CFG['data_dir'] ?? (ROOT . '/data');
error_reporting(E_ALL);
ini_set('display_errors', !empty($CFG['debug']) ? '1' : '0');
ini_set('log_errors', '1');
date_default_timezone_set('Asia/Kuala_Lumpur');
if (!is_dir($DATA)) { @mkdir($DATA, 0750, true); }
if (!is_file($DATA . '/.htaccess')) { @file_put_contents($DATA . '/.htaccess', "Require all denied\nDeny from all\n"); }
ini_set('error_log', $DATA . '/error.log');
require __DIR__ . '/lib.php';

session_name('s_' . $APP['key']);
session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS'])]);
session_start();
header('X-Frame-Options: SAMEORIGIN');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');

set_exception_handler(function (Throwable $t) {
    error_log($t->getMessage() . ' @ ' . $t->getFile() . ':' . $t->getLine());
    http_response_code(500);
    echo '<!doctype html><meta charset="utf-8"><body style="font:16px system-ui;max-width:520px;margin:15vh auto;padding:0 16px"><h1>Ralat dalaman</h1><p>Sesuatu tidak kena. Sila cuba lagi atau hubungi pentadbir. Butiran ada dalam <code>data/error.log</code>.</p><p><a href="javascript:history.back()">← Kembali</a></p>';
    exit;
});

$pdo = new PDO('sqlite:' . $DATA . '/app.sqlite', null, null, [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$pdo->exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;');
if ((int)$pdo->query('PRAGMA user_version')->fetchColumn() === 0) {
    $pdo->exec(file_get_contents(__DIR__ . '/core.sql'));
    $pdo->exec(file_get_contents(ROOT . '/schema.sql'));
    $pdo->exec('PRAGMA user_version=1');
}

$script = basename($_SERVER['SCRIPT_NAME'] ?? '');
$installed = (int)val('SELECT COUNT(*) FROM users') > 0;
if (!$installed && $script !== 'pasang.php') { redirect('pasang.php'); }

$ME = null;
if (!empty($_SESSION['uid'])) {
    $ME = row('SELECT id,nama,email,role FROM users WHERE id=? AND aktif=1', [$_SESSION['uid']]);
    if (!$ME) { $_SESSION = []; }
}
if ($_SERVER['REQUEST_METHOD'] === 'POST') { csrf_check(); }
if (empty($PUBLIC) && !in_array($script, ['login.php', 'pasang.php'], true)) { need_login(); }
