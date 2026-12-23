<?php $PUBLIC = true; require __DIR__ . '/inc/boot.php';
if ($ME) { redirect('index.php'); }
$ralat = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $u = row('SELECT * FROM users WHERE email=? AND aktif=1', [strtolower(post('email'))]);
    if ($u && $u['kunci_hingga'] > time()) { $ralat = 'Akaun dikunci sementara kerana terlalu banyak percubaan. Cuba lagi dalam ' . ceil(($u['kunci_hingga'] - time()) / 60) . ' minit.'; }
    elseif ($u && password_verify((string)($_POST['pass'] ?? ''), $u['hash'])) {
        session_regenerate_id(true); $_SESSION['uid'] = (int)$u['id'];
        if (password_needs_rehash($u['hash'], PASSWORD_DEFAULT)) { q('UPDATE users SET hash=? WHERE id=?', [password_hash((string)$_POST['pass'], PASSWORD_DEFAULT), $u['id']]); }
        q('UPDATE users SET gagal=0,kunci_hingga=0 WHERE id=?', [$u['id']]); $ME = ['id' => $u['id']]; audit('Log masuk');
        redirect(preg_match('/^[a-z0-9_]+\.php$/i', get('ke')) ? get('ke') : 'index.php');
    } else {
        if ($u) { $g = (int)$u['gagal'] + 1; q('UPDATE users SET gagal=?,kunci_hingga=? WHERE id=?', [$g >= 5 ? 0 : $g, $g >= 5 ? time() + 900 : 0, $u['id']]); }
        else { password_verify('x', '$2y$10$abcdefghijklmnopqrstuuABCDEFGHIJKLMNOPQRSTUVWXYZ0123456'); }  // masa serupa: tidak dedah akaun wujud
        $ralat = 'E-mel atau kata laluan salah.';
    }
}
?><!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Log masuk · <?= e($APP['nama']) ?></title><meta name="robots" content="noindex">
<link rel="stylesheet" href="<?= e(asset('app.css')) ?>"><style>:root{--c:<?= e($APP['warna']) ?>;--cg:<?= e($APP['warna2'] ?? $APP['warna']) ?>}</style></head>
<body class="log"><main class="log-kad"><div class="log-h"><span><?= $APP['ikon'] ?></span><h1><?= e($APP['nama']) ?></h1><p><?= e($APP['tagline'] ?? '') ?></p></div>
<form method="post" autocomplete="on"><?= csrf_field() ?><?php if ($ralat): ?><div class="mesej err"><?= e($ralat) ?></div><?php endif; ?>
<?= medan('email', 'E-mel', 'email', post('email'), ['req' => 1]) ?><?= medan('pass', 'Kata laluan', 'password', '', ['req' => 1]) ?>
<button class="btn besar">Log masuk</button><?php if (!empty($APP['awam_utama'])): ?><p class="senyap"><a href="<?= e($APP['awam_utama']) ?>">← Halaman awam</a></p><?php endif; ?></form><p class="bhs"><?= pilih_bahasa() ?></p></main></body></html>
