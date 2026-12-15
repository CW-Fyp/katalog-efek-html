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

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_MIME = [
    'image/jpeg' => 'jpg',
    'image/png'  => 'png',
    'image/webp' => 'webp',
];

function back_flash(string $type, string $text): never
{
    $_SESSION['_flash'] = ['type' => $type, 'text' => $text];
    header('Location: index.php');
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    header('Location: index.php');
    exit;
}

// 1. Sahkan token CSRF
$csrf = (string) ($_POST['csrf'] ?? '');
if ($csrf === '' || empty($_SESSION['_csrf']) || !hash_equals((string) $_SESSION['_csrf'], $csrf)) {
    back_flash('err', 'Permintaan ditolak: token CSRF tidak sah atau sesi telah tamat.');
}

// 2. Semak status fail muat naik PHP
$file = $_FILES['imej'] ?? null;
if (!is_array($file) || !isset($file['error'], $file['tmp_name'], $file['size'])) {
    back_flash('err', 'Tiada fail diterima. Pastikan fail tidak melebihi had pelayan.');
}

if ((int) $file['error'] !== UPLOAD_ERR_OK) {
    $errCode = (int) $file['error'];
    $mesej = match ($errCode) {
        UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE => 'Fail terlalu besar melebihi had pelayan (maksimum 2 MB).',
        UPLOAD_ERR_NO_FILE => 'Sila pilih satu fail imej sebelum menekan muat naik.',
        default => 'Muat naik terganggu (kod ralat #' . $errCode . '). Sila cuba lagi.',
    };
    back_flash('err', $mesej);
}

// 3. Semak had saiz 2 MB
$size = (int) $file['size'];
if ($size <= 0 || $size > MAX_BYTES) {
    back_flash('err', 'Saiz fail mestilah antara 1 bait hingga 2 MB sahaja.');
}

$tmpPath = (string) $file['tmp_name'];
if (!is_uploaded_file($tmpPath)) {
    back_flash('err', 'Fail muat naik tidak sah.');
}

// 4. Semak MIME sebenar menggunakan finfo_file() (magic bytes) — JANGAN percaya $_FILES['type']
$finfo = finfo_open(FILEINFO_MIME_TYPE);
$mime  = $finfo ? finfo_file($finfo, $tmpPath) : false;
if ($finfo) {
    finfo_close($finfo);
}

if (!is_string($mime) || !isset(ALLOWED_MIME[$mime])) {
    back_flash('err', 'Jenis fail ditolak! Hanya imej JPEG, PNG atau WebP tulen dibenarkan.');
}

// 5. Semakan tambahan dimensi imej sebenar
$imgInfo = @getimagesize($tmpPath);
if ($imgInfo === false) {
    back_flash('err', 'Fail kelihatan rosak atau bukan imej yang sah.');
}

// 6. Jana nama fail rawak 128-bit + sambungan daripada peta MIME
$ext      = ALLOWED_MIME[$mime];
$namaBaru = bin2hex(random_bytes(16)) . '.' . $ext;
$uploadDir = __DIR__ . '/uploads';
if (!is_dir($uploadDir)) {
    mkdir($uploadDir, 0755, true);
}

$dest = $uploadDir . '/' . $namaBaru;
if (!move_uploaded_file($tmpPath, $dest)) {
    back_flash('err', 'Gagal menyimpan fail ke folder uploads/. Semak keizinan folder.');
}

@chmod($dest, 0644);
back_flash('ok', 'Imej berjaya dimuat naik dan disimpan sebagai ' . $namaBaru . '.');
