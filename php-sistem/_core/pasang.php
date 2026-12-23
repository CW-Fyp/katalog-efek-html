<?php $PUBLIC = true; require __DIR__ . '/inc/boot.php';
if ($installed) { http_response_code(403); exit('Sudah dipasang. Padam fail pasang.php dari pelayan.'); }
$er = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $p = (string)($_POST['pass'] ?? '');
    if (post('nama') === '' || !filter_var(post('email'), FILTER_VALIDATE_EMAIL)) { $er = 'Nama dan e-mel sah diperlukan.'; }
    elseif (strlen($p) < 10) { $er = 'Kata laluan sekurang-kurangnya 10 aksara.'; }
    elseif ($p !== (string)($_POST['pass2'] ?? '')) { $er = 'Pengesahan kata laluan tidak sepadan.'; }
    else {
        tx(function () use ($p) {
            q("INSERT INTO users (nama,email,hash,role) VALUES (?,?,?, 'admin')", [post('nama'), strtolower(post('email')), password_hash($p, PASSWORD_DEFAULT)]);
            if (!empty($_POST['contoh']) && is_file(ROOT . '/seed.php')) { require ROOT . '/seed.php'; seed($GLOBALS['pdo']); }
        });
        @unlink(__FILE__);
        flash('Pemasangan siap. Sila log masuk.' . (is_file(__FILE__) ? ' PENTING: padam fail pasang.php secara manual.' : ''));
        redirect('login.php');
    }
}
?><!doctype html><html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pasang · <?= e($APP['nama']) ?></title><meta name="robots" content="noindex">
<link rel="stylesheet" href="<?= e(asset('app.css')) ?>"><style>:root{--c:<?= e($APP['warna']) ?>;--cg:<?= e($APP['warna2'] ?? $APP['warna']) ?>}</style></head>
<body class="log"><main class="log-kad"><div class="log-h"><span><?= $APP['ikon'] ?></span><h1>Pasang <?= e($APP['nama']) ?></h1><p>Cipta akaun admin pertama. Hanya sekali.</p></div>
<form method="post"><?= csrf_field() ?><?php if ($er): ?><div class="mesej err"><?= e($er) ?></div><?php endif; ?>
<?= medan('nama', 'Nama anda', 'text', post('nama'), ['req' => 1]) ?><?= medan('email', 'E-mel (untuk log masuk)', 'email', post('email'), ['req' => 1]) ?>
<?= medan('pass', 'Kata laluan (10+ aksara)', 'password', '', ['req' => 1, 'minlength' => 10]) ?><?= medan('pass2', 'Sahkan kata laluan', 'password', '', ['req' => 1]) ?>
<?php if (is_file(ROOT . '/seed.php')): ?><label class="semak"><input type="checkbox" name="contoh" value="1" checked> Muatkan data contoh (boleh dipadam kemudian)</label><?php endif; ?>
<button class="btn besar">Pasang</button></form><p class="bhs"><?= pilih_bahasa() ?></p></main></body></html>
