<?php
/**
 * Semak pemasangan di cPanel: PHP, sambungan MySQL, jadual, notifikasi.
 * Ujian tulis dibuat dalam transaksi dan dibatalkan (ROLLBACK) — tiada data kekal.
 */
require __DIR__ . '/_auth.php';
$C = [];
$add = function (bool|null $ok, string $tajuk, string $nota = '') use (&$C) { $C[] = [$ok, $tajuk, $nota]; };

$add(version_compare(PHP_VERSION, '8.1', '>='), 'Versi PHP ' . PHP_VERSION, 'Perlu 8.1 atau lebih baru (8.2 disyorkan).');
$add(extension_loaded('pdo_mysql'), 'Sambungan pdo_mysql', 'Hidupkan di cPanel → Select PHP Version → Extensions.');
$add(extension_loaded('mbstring'), 'Sambungan mbstring', 'Digunakan untuk semak panjang teks.');
$add(date_default_timezone_get() === 'Asia/Kuala_Lumpur', 'Zon waktu ' . date_default_timezone_get(), 'Ditetapkan dalam config.php.');
$add(ADMIN_HASH !== '' && !password_verify('tukar-kata-laluan-ini', ADMIN_HASH), 'Kata laluan admin sudah ditukar', 'Masih kata laluan asal! Jana hash baru dan tukar ADMIN_HASH.');
$add(stripos(DB_PASS, 'TUKAR') === false, 'DB_PASS sudah diisi', 'Isi DB_DSN, DB_USER, DB_PASS dalam includes/config.php.');

try {
    $pdo = db();
    $add(true, 'Sambung ke pangkalan data', $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) . ' ' . $pdo->getAttribute(PDO::ATTR_SERVER_VERSION));
    try {
        $n = (int)$pdo->query('SELECT COUNT(*) FROM tempahan')->fetchColumn();
        $add(true, 'Jadual tempahan wujud', $n . ' rekod.');
        $pdo->beginTransaction();
        $pdo->prepare('INSERT INTO tempahan (nama, telefon, tarikh, masa, pax, nota, status, dibuat) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
            ->execute(['Ujian Semak', '0120000000', date('Y-m-d'), SLOT_MASA[0], 1, 'ujian', 'baru', date('Y-m-d H:i:s')]);
        $id = (int)$pdo->lastInsertId();
        $row = $pdo->query('SELECT * FROM tempahan WHERE id = ' . $id)->fetch();
        $pdo->rollBack();
        $add($row && $row['nama'] === 'Ujian Semak' && $row['status'] === 'baru', 'Ujian INSERT + SELECT (dibatalkan)', 'Lajur & jenis data betul.');
    } catch (Throwable $e) {
        if ($pdo->inTransaction()) { $pdo->rollBack(); }
        $add(false, 'Jadual tempahan', 'Jalankan install.sql di phpMyAdmin. (' . $e->getMessage() . ')');
    }
} catch (Throwable $e) {
    $add(false, 'Sambung ke pangkalan data', 'Semak DB_DSN / DB_USER / DB_PASS. (' . $e->getMessage() . ')');
}

$add(NOTIFY_EMAIL === '' ? null : function_exists('mail'), 'Notifikasi e-mel', NOTIFY_EMAIL === '' ? 'Tidak diaktifkan (NOTIFY_EMAIL kosong).' : 'Akan hantar ke ' . NOTIFY_EMAIL);
$add(TELEGRAM_TOKEN === '' ? null : (bool)ini_get('allow_url_fopen'), 'Notifikasi Telegram', TELEGRAM_TOKEN === '' ? 'Tidak diaktifkan.' : 'Perlu allow_url_fopen = On.');
$add(!empty($_SERVER['HTTPS']), 'HTTPS', 'Hidupkan SSL (AutoSSL) di cPanel supaya log masuk admin selamat.');
$lulus = count(array_filter($C, fn($c) => $c[0] === true));
$gagal = count(array_filter($C, fn($c) => $c[0] === false));
?>
<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Semak pemasangan — <?= e(SITE_NAME) ?></title><link rel="stylesheet" href="../css/style.css?v=1"></head>
<body style="background:#f3ede3"><div class="adm"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h1>🩺 Semak pemasangan</h1><?= pilih_bahasa() ?><a href="index.php" style="color:#b5502b;font-weight:600">← Tempahan</a></div>
<p style="color:#7a6a58"><?= $lulus ?> lulus · <?= $gagal ?> perlu dibaiki · ujian tulis dibatalkan (tiada data disimpan)</p>
<ul class="ck"><?php foreach ($C as [$ok, $t, $n]): ?><li><span><?= $ok === null ? '➖' : ($ok ? '✅' : '❌') ?></span><span><b><?= e($t) ?></b><small><?= e($n) ?></small></span></li><?php endforeach; ?></ul></div></body></html>
