<?php
require_once __DIR__ . '/bahasa/bahasa.php';
// Tetapan pangkalan data XAMPP (lalai: root tanpa kata laluan)
define('DB_HOST', 'localhost');
define('DB_PORT', 3306);          // tukar jika MySQL guna port lain (cth 3307)
define('DB_NAME', 'homestay_db');
define('DB_USER', 'root');
define('DB_PASS', '');

define('APP_NAME', 'Teratak');
define('APP_TAGLINE', 'Homestay pilihan seluruh Malaysia');
define('APP_PHONE', '+60 12-345 6789');
define('APP_WHATSAPP', '60123456789');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

try {
    $pdo = new PDO(
        'mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';dbname=' . DB_NAME . ';charset=utf8mb4',
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    die('<h3>Gagal sambung ke MySQL.</h3><p>Pastikan MySQL dihidupkan dalam XAMPP dan database.sql sudah diimport.</p><pre>'
        . htmlspecialchars($e->getMessage()) . '</pre>');
}

function e($str) { return htmlspecialchars((string)$str, ENT_QUOTES, 'UTF-8'); }

// Sesi pengguna dan admin disimpan berasingan, jadi kedua-duanya boleh log masuk serentak
function is_logged_in() { return isset($_SESSION['user']); }
function is_admin() { return isset($_SESSION['admin']); }
function current_user() { return $_SESSION['user'] ?? null; }
function require_login() {
    if (!is_logged_in()) {
        flash('Sila log masuk untuk teruskan.', 'error');
        header('Location: ' . base_url('login.php?next=' . urlencode($_SERVER['REQUEST_URI'] ?? ''))); exit;
    }
}
function require_admin() {
    if (!is_admin()) { header('Location: ' . base_url('admin/login.php')); exit; }
}
function base_url($path = '') {
    return '/homestaybookingsystem/' . ltrim($path, '/');
}
function flash($msg = null, $type = 'success') {
    if ($msg !== null) { $_SESSION['flash'] = ['msg' => $msg, 'type' => $type]; return; }
    if (!empty($_SESSION['flash'])) {
        $f = $_SESSION['flash']; unset($_SESSION['flash']);
        echo '<div class="toast toast-' . e($f['type']) . '" role="status">' . e($f['msg']) . '</div>';
    }
}
function rm($n) { return 'RM ' . number_format((float)$n, 0); }
function stars($rating) {
    $r = (float)$rating; $out = '';
    for ($i = 1; $i <= 5; $i++) { $out .= $r >= $i - 0.25 ? '★' : '☆'; }
    return '<span class="stars" aria-label="' . number_format($r, 1) . ' bintang">' . $out . '</span>';
}
function initials($name) {
    $parts = preg_split('/\s+/', trim($name));
    return mb_strtoupper(mb_substr($parts[0] ?? '', 0, 1) . mb_substr($parts[1] ?? '', 0, 1));
}
function status_label($s) {
    return ['pending' => 'Menunggu', 'confirmed' => 'Disahkan', 'cancelled' => 'Dibatalkan'][$s] ?? $s;
}
function safe_next($next, $fallback) {
    // Hanya benarkan laluan dalaman supaya tiada lompatan ke laman luar
    return (is_string($next) && str_starts_with($next, '/homestaybookingsystem/') && strpos($next, '//', 1) === false) ?$next : $fallback;
}

// Senarai homestay dengan purata rating
const HOMESTAY_SELECT = "SELECT h.*, COALESCE(ROUND(AVG(r.rating),1),0) AS rating, COUNT(r.id) AS review_count
    FROM homestays h LEFT JOIN reviews r ON r.homestay_id = h.id";

// Perlindungan CSRF: setiap borang POST membawa token sesi; config.php disertakan oleh semua halaman, jadi semakan di sini meliputi semuanya
function csrf_token() { return $_SESSION['csrf'] ??= bin2hex(random_bytes(32)); }
function csrf_field() { return '<input type="hidden" name="csrf" value="' . e(csrf_token()) . '">'; }
function csrf_check() {
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && !hash_equals($_SESSION['csrf'] ?? '', (string)($_POST['csrf'] ?? $_SERVER['HTTP_X_CSRF'] ?? ''))) {
        http_response_code(400);
        die('Permintaan tidak sah (token CSRF). Muat semula halaman dan cuba lagi.');
    }
}
csrf_check();
