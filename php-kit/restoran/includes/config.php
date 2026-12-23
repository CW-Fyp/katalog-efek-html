<?php
/**
 * Tetapan laman restoran + pangkalan data.
 * Serasi PHP 8.1 – 8.5. Tukar nilai DB_* ikut akaun MySQL di cPanel (MySQL Databases).
 */
declare(strict_types=1);
require_once __DIR__ . '/../bahasa/bahasa.php';
date_default_timezone_set('Asia/Kuala_Lumpur');

const SITE_NAME  = 'Dapur Serai';
const SITE_PHONE = '012-345 6789';
const SITE_EMAIL = 'hai@dapurserai.contoh';

// --- Pangkalan data (cPanel: nama DB & pengguna biasanya ada awalan akaun, contoh "akaun_restoran") ---
define('DB_DSN',  getenv('DB_DSN')  ?: 'mysql:host=localhost;dbname=akaun_restoran;charset=utf8mb4');
define('DB_USER', getenv('DB_USER') ?: 'akaun_restoran');
define('DB_PASS', getenv('DB_PASS') ?: 'TUKAR_KATA_LALUAN_DB');

// --- Log masuk admin. Kata laluan asal: tukar-kata-laluan-ini (TUKAR segera!) ---
// Jana hash baru: php -r "echo password_hash('kata-laluan-baru', PASSWORD_DEFAULT);"
const ADMIN_USER = 'admin';
const ADMIN_HASH = '$2y$10$JfV5zDm7N26/CG5AEJygXOae5wqZN0YnlIAW46foW6fitIiQVi3x6';

// --- Notifikasi tempahan baru (kosongkan untuk matikan) ---
const NOTIFY_EMAIL   = '';            // contoh: 'pemilik@dapurserai.com' (guna mail() cPanel)
const MAIL_FROM      = '';            // contoh: 'noreply@dapurserai.com' (mesti e-mel domain anda)
const TELEGRAM_TOKEN = '';            // token bot dari @BotFather
const TELEGRAM_CHAT  = '';            // chat id pemilik/kumpulan staf

// --- Tetapan tempahan ---
const SLOT_MASA   = ['12:00', '13:00', '19:30', '20:30'];
const KAPASITI    = 40;   // jumlah tetamu maksimum bagi setiap slot
const MAKS_KUMPULAN = 12; // lebih daripada ini, minta hubungi terus

const NAV = [
    'index.php'  => 'Utama',
    'menu.php'   => 'Menu',
    'tempah.php' => 'Tempah meja',
];

const MENU = [
    'nasi' => ['label' => 'Nasi & Utama', 'item' => [
            ['🍚', 'Nasi Lemak Rendang', 'Rendang daging tok, sambal, telur, ikan bilis', '18.90', 'Popular'],
            ['🍛', 'Nasi Kerabu', 'Nasi biru, ulam, ikan goreng, solok lada', '16.50'],
            ['🍲', 'Gulai Kawah Kambing', 'Dimasak 5 jam, dengan nasi minyak', '24.90', 'Chef'],
            ['🍜', 'Laksa Johor', 'Spageti, kuah ikan, ulam segar', '14.90'],
    ]],
    'lauk' => ['label' => 'Lauk', 'item' => [
            ['🐔', 'Ayam Masak Merah', 'Kuah tomato pedas manis', '9.90'],
            ['🐟', 'Ikan Bakar Petai', 'Siakap, sambal petai, air asam', '28.00', 'Popular'],
            ['🥬', 'Pucuk Paku Lemak', 'Masak lemak cili api', '7.50'],
            ['🦐', 'Udang Galah Sambal', 'Udang segar, sambal tumis', '32.00'],
    ]],
    'manis' => ['label' => 'Pencuci mulut', 'item' => [
            ['🍮', 'Puding Roti Gula Melaka', 'Hangat, dengan kastard', '8.90'],
            ['🍧', 'ABC Istimewa', 'Ais batu campur, jagung, cendol', '7.90', 'Popular'],
            ['🥥', 'Seri Muka', 'Kuih pulut pandan', '4.50'],
    ]],
    'minum' => ['label' => 'Minuman', 'item' => [
            ['🍵', 'Teh Tarik', 'Ditarik tinggi', '3.50'],
            ['🥤', 'Sirap Bandung Cincau', 'Sejuk dan manis', '4.50'],
            ['🍋', 'Air Kelapa Laici', 'Kelapa muda, laici', '6.90', 'Baru'],
    ]],
];

function e(?string $s): string
{
    return htmlspecialchars($s ?? '', ENT_QUOTES, 'UTF-8');
}

function current_page(): string
{
    return basename($_SERVER['SCRIPT_NAME'] ?? 'index.php');
}

/** Sambungan PDO tunggal. Ralat sebenar tidak dipapar kepada pelawat. */
function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $pdo = new PDO(DB_DSN, DB_USER, DB_PASS, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]);
    }
    return $pdo;
}

/** Tukar no. telefon Malaysia kepada format wa.me (60XXXXXXXXX). */
function wa_no(string $tel): string
{
    $d = preg_replace('/\D/', '', $tel);
    if (str_starts_with($d, '60')) { return $d; }
    if (str_starts_with($d, '0'))  { return '6' . $d; }
    return '60' . $d;
}

function csrf_token(): string
{
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(16));
    }
    return $_SESSION['csrf'];
}

function csrf_ok(): bool
{
    return hash_equals($_SESSION['csrf'] ?? '', (string)($_POST['csrf'] ?? ''));
}
