<?php
declare(strict_types=1);

$isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params([
    'lifetime' => 0,
    'path'     => '/',
    'secure'   => $isHttps,
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

function back_flash(string $type, string $text): never
{
    $_SESSION['_flash'] = ['type' => $type, 'text' => $text];
    header('Location: index.php');
    exit;
}

// Hanya benarkan kaedah POST untuk tindakan memadam
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    http_response_code(405);
    back_flash('err', 'Kaedah tidak dibenarkan. Pemadaman mesti melalui POST.');
}

// 1. Sahkan token CSRF
$csrf = (string) ($_POST['csrf'] ?? '');
if ($csrf === '' || empty($_SESSION['_csrf']) || !hash_equals((string) $_SESSION['_csrf'], $csrf)) {
    http_response_code(403);
    back_flash('err', 'Permintaan ditolak: token CSRF tidak sah.');
}

// 2. Bersihkan nama fail dengan basename() dan format hex rawak yang ketat
$rawName = (string) ($_POST['fail'] ?? '');
$clean   = basename($rawName);
if ($clean !== $rawName || !preg_match('/^[a-f0-9]{32}\.(jpg|png|webp)$/', $clean)) {
    back_flash('err', 'Nama fail tidak sah.');
}

// 3. Pastikan laluan sebenar berada tepat di dalam folder uploads/
$uploadDir = realpath(__DIR__ . '/uploads');
$target    = $uploadDir !== false ? realpath($uploadDir . DIRECTORY_SEPARATOR . $clean) : false;

if ($uploadDir === false || $target === false || !str_starts_with($target, $uploadDir . DIRECTORY_SEPARATOR)) {
    back_flash('err', 'Fail tidak ditemui dalam folder uploads/.');
}

if (!is_file($target) || !unlink($target)) {
    back_flash('err', 'Gagal memadam fail. Semak keizinan folder uploads/.');
}

back_flash('ok', 'Imej ' . $clean . ' berjaya dipadam.');
