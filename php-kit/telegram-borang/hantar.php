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

if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== 'POST') {
    header('Location: index.php');
    exit;
}

$configFile = __DIR__ . '/config.php';
$config = is_file($configFile)
    ? require $configFile
    : require __DIR__ . '/config.sample.php';

function redirect_flash(string $type, string $text, array $old = []): never
{
    $_SESSION['_flash'] = ['type' => $type, 'text' => $text];
    if ($old !== []) {
        $_SESSION['_old'] = $old;
    }
    header('Location: index.php');
    exit;
}

/** Cegah CSV Formula Injection apabila fail dibuka dalam Excel. */
function csv_safe(string $v): string
{
    $v = str_replace(["\r\n", "\r", "\n"], ' ', trim($v));
    if ($v !== '' && in_array($v[0], ['=', '+', '-', '@', "\t"], true)) {
        return "'" . $v;
    }
    return $v;
}

// 1. Semakan token CSRF
$csrf = (string) ($_POST['csrf'] ?? '');
if ($csrf === '' || empty($_SESSION['_csrf']) || !hash_equals((string) $_SESSION['_csrf'], $csrf)) {
    redirect_flash('err', 'Permintaan ditolak: sesi tamat atau token CSRF tidak sah. Sila cuba lagi.');
}

// 2. Semakan medan honeypot anti-bot
if (trim((string) ($_POST['laman_web'] ?? '')) !== '') {
    redirect_flash('ok', 'Terima kasih! Pertanyaan anda telah diterima.');
}

// 3. Had kadar cubaan sesi (Rate Limiting)
$window = (int) ($config['rate_limit_window'] ?? 600);
$maxReq = (int) ($config['rate_limit_max'] ?? 5);
$now    = time();
$hist   = array_values(array_filter(
    $_SESSION['_rate_hits'] ?? [],
    static fn (int $t): bool => ($now - $t) < $window
));
if (count($hist) >= $maxReq) {
    redirect_flash('err', 'Terlalu banyak penghantaran dalam tempoh singkat. Sila cuba semula selepas beberapa minit.');
}

// 4. Validasi input
$nama         = trim((string) ($_POST['nama'] ?? ''));
$telefon      = trim((string) ($_POST['telefon'] ?? ''));
$emel         = trim((string) ($_POST['emel'] ?? ''));
$perkhidmatan = trim((string) ($_POST['perkhidmatan'] ?? ''));
$tarikh       = trim((string) ($_POST['tarikh'] ?? ''));
$mesej        = trim((string) ($_POST['mesej'] ?? ''));

$old = [
    'nama'         => $nama,
    'telefon'      => $telefon,
    'emel'         => $emel,
    'perkhidmatan' => $perkhidmatan,
    'tarikh'       => $tarikh,
    'mesej'        => $mesej,
];

$senaraiServis = (array) ($config['perkhidmatan'] ?? ['Pertanyaan Am']);
if ($nama === '' || mb_strlen($nama) > 100) {
    redirect_flash('err', 'Sila masukkan nama penuh yang sah (maksimum 100 aksara).', $old);
}
if ($telefon === '' || !preg_match('/^[0-9+\-\s()]{7,25}$/', $telefon)) {
    redirect_flash('err', 'Sila masukkan nombor telefon yang sah (cth: 012-3456789).', $old);
}
if (filter_var($emel, FILTER_VALIDATE_EMAIL) === false) {
    redirect_flash('err', 'Sila masukkan alamat e-mel yang sah.', $old);
}
if (!in_array($perkhidmatan, $senaraiServis, true)) {
    $perkhidmatan = (string) $senaraiServis[0];
}
if ($tarikh !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $tarikh)) {
    redirect_flash('err', 'Format tarikh tidak sah.', $old);
}
if ($mesej === '' || mb_strlen($mesej) > 1500) {
    redirect_flash('err', 'Sila tulis mesej anda (maksimum 1500 aksara).', $old);
}

// 5. Simpan sandaran ke CSV dengan kunci fail (flock)
$csvPath = (string) ($config['csv_file'] ?? (__DIR__ . '/data/pertanyaan.csv'));
$csvDir  = dirname($csvPath);
if (!is_dir($csvDir)) {
    mkdir($csvDir, 0755, true);
}
$isNew = !is_file($csvPath) || filesize($csvPath) === 0;
$fp = fopen($csvPath, 'ab');
if ($fp === false) {
    redirect_flash('err', 'Gagal menyimpan rekod pada pelayan. Sila semak keizinan folder data/.', $old);
}
if (flock($fp, LOCK_EX)) {
    if ($isNew) {
        fputcsv($fp, ['Tarikh_Masa', 'Nama', 'Telefon', 'Emel', 'Perkhidmatan', 'Tarikh_Pilihan', 'Mesej', 'IP']);
    }
    fputcsv($fp, [
        date('Y-m-d H:i:s'),
        csv_safe($nama),
        csv_safe($telefon),
        csv_safe($emel),
        csv_safe($perkhidmatan),
        csv_safe($tarikh),
        csv_safe($mesej),
        (string) ($_SERVER['REMOTE_ADDR'] ?? ''),
    ]);
    fflush($fp);
    flock($fp, LOCK_UN);
}
fclose($fp);

// Catat cubaan berjaya untuk rate limiter
$hist[] = $now;
$_SESSION['_rate_hits'] = $hist;

// 6. Hantar notifikasi Telegram Bot API (sendMessage) melalui cURL jika dikonfigurasi
$token  = trim((string) ($config['telegram_token'] ?? ''));
$chatId = trim((string) ($config['telegram_chat_id'] ?? ''));
$tgStatus = 'csv_only';

if ($token !== '' && $chatId !== '' && function_exists('curl_init')) {
    $teks = "📩 Pertanyaan Baharu (" . ($config['nama_perniagaan'] ?? 'Web') . ")\n"
        . "——————————————\n"
        . "Nama: {$nama}\n"
        . "Telefon: {$telefon}\n"
        . "E-mel: {$emel}\n"
        . "Servis: {$perkhidmatan}\n"
        . ($tarikh !== '' ? "Tarikh Pilihan: {$tarikh}\n" : '')
        . "Mesej:\n{$mesej}\n"
        . "——————————————\n"
        . "Masa: " . date('d/m/Y H:i');

    $url = 'https://api.telegram.org/bot' . rawurlencode($token) . '/sendMessage';
    $ch  = curl_init($url);
    if ($ch !== false) {
        curl_setopt_array($ch, [
            CURLOPT_POST           => true,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT        => 10,
            CURLOPT_CONNECTTIMEOUT => 5,
            CURLOPT_SSL_VERIFYPEER => true,
            CURLOPT_POSTFIELDS     => http_build_query([
                'chat_id'                  => $chatId,
                'text'                     => $teks,
                'disable_web_page_preview' => 'true',
            ]),
        ]);
        $resp = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        $tgStatus = ($resp !== false && $code === 200) ? 'sent' : 'failed';
        if ($tgStatus === 'failed') {
            error_log('Telegram sendMessage gagal (HTTP ' . $code . ')');
        }
    }
}

$nota = $tgStatus === 'sent'
    ? 'Terima kasih! Pertanyaan anda telah disimpan dan notifikasi Telegram berjaya dihantar.'
    : 'Terima kasih! Pertanyaan anda telah direkodkan dengan selamat.';

redirect_flash('ok', $nota);
