<?php
require __DIR__ . '/_auth.php';
$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $_SESSION['cubaan'] = ($_SESSION['cubaan'] ?? 0) + 1;
    if ($_SESSION['cubaan'] > 5) {
        $err = 'Terlalu banyak cubaan. Tutup pelayar dan cuba sebentar lagi.';
    } elseif (!csrf_ok()) {
        $err = 'Sesi tamat. Cuba lagi.';
    } elseif (hash_equals(ADMIN_USER, (string)($_POST['u'] ?? '')) && password_verify((string)($_POST['p'] ?? ''), ADMIN_HASH)) {
        session_regenerate_id(true);
        $_SESSION['admin'] = true;
        $_SESSION['cubaan'] = 0;
        header('Location: index.php');
        exit;
    } else {
        $err = 'Nama pengguna atau kata laluan salah.';
    }
}
?>
<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Log masuk admin — <?= e(SITE_NAME) ?></title><link rel="stylesheet" href="../css/style.css?v=1"></head>
<body style="background:#f3ede3"><div class="adm"><div class="card"><h1>🔒 Admin tempahan</h1><?= pilih_bahasa() ?><p style="color:#7a6a58;font-size:14px;margin-bottom:12px"><?= e(SITE_NAME) ?></p>
<?php if ($err): ?><div class="msg err" role="alert"><?= e($err) ?></div><?php endif; ?>
<form method="post"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><input name="u" placeholder="Nama pengguna" autocomplete="username" required aria-label="Nama pengguna"><input name="p" type="password" placeholder="Kata laluan" autocomplete="current-password" required aria-label="Kata laluan"><button>Log masuk</button></form></div></div></body></html>
