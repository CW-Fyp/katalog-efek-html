<?php /* Pengepala Ruai: bar atas + rel ikon. Tambah halaman: satu baris dalam app.php ('nav'). */
require_once ROOT . '/fungsi.php'; $cur = basename($_SERVER['SCRIPT_NAME']); $blm = mesej_baru();
?><!doctype html>
<html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title><?= e($GLOBALS['_title']) ?> · <?= e($APP['nama']) ?></title>
<meta name="theme-color" content="<?= e($APP['warna']) ?>"><meta name="robots" content="noindex">
<link rel="icon" href="data:image/svg+xml,<?= rawurlencode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">' . $APP['ikon'] . '</text></svg>') ?>">
<link rel="stylesheet" href="<?= e(asset('app.css')) ?>"><link rel="stylesheet" href="<?= e(asset('tema.css')) ?>"></head>
<body class="app">
<header class="atas"><a class="jen" href="index.php"><i></i><?= e($APP['nama']) ?></a>
<nav class="tab" aria-label="Utama"><?php foreach ($APP['nav'] as $n): ?><a href="<?= e($n[0]) ?>"<?= $cur === $n[0] ? ' aria-current="page"' : '' ?>><?= ik($n[2]) . e($n[1]) ?></a><?php endforeach; ?></nav>
<div class="kanan"><a class="ib" href="mesej.php" aria-label="Mesej<?= $blm ? ", $blm baharu" : '' ?>"><?= ik('mesej') . ($blm ? '<em class="bil">' . $blm . '</em>' : '') ?></a><details class="saya"><summary class="av" aria-label="Menu akaun"><?= e(singkatan($ME['nama'] ?? '?')) ?></summary><div><b><?= e($ME['nama'] ?? '') ?></b><a href="akaun.php">Kata laluan</a><?= pilih_bahasa() ?><?php if (adalah_admin()): ?><a href="pengguna.php">Pengguna</a><a href="audit.php">Log aktiviti</a><?php endif; ?><form method="post" action="logout.php"><?= csrf_field() ?><button>Log keluar</button></form></div></details></div></header>
<nav class="rel" aria-label="Pintasan"><?php foreach ($APP['nav'] as $n): ?><a href="<?= e($n[0]) ?>" aria-label="<?= e($n[1]) ?>"<?= $cur === $n[0] ? ' aria-current="page"' : '' ?>><?= ik($n[2]) ?><span><?= e($n[1]) ?></span><?= $n[0] === 'mesej.php' && $blm ? '<em class="bil">' . $blm . '</em>' : '' ?></a><?php endforeach; ?>
<a class="xm" href="index.php?borang=temu" aria-label="Temu janji baharu"><?= ik('kal') ?><span>Temu janji</span></a><a class="xm" href="index.php?borang=projek" aria-label="Projek baharu"><?= ik('tambah') ?><span>Projek baharu</span></a></nav>
<main class="isi">
<?php if (!empty($_SESSION['flash'])): ?><div class="mesej-w"><?php foreach ($_SESSION['flash'] as [$t, $m]): ?><div class="mesej <?= e($t) ?>" role="status"><?= e($m) ?></div><?php endforeach; unset($_SESSION['flash']); ?></div><?php endif; ?>
<?php if (empty($GLOBALS['_tanpa_tajuk'])): ?><div class="tajuk-h kepala"><div><h1><?= e($GLOBALS['_title']) ?></h1><?php if ($GLOBALS['_sub'] !== ''): ?><p><?= e($GLOBALS['_sub']) ?></p><?php endif; ?></div><?= $GLOBALS['_aksi'] ?? '' ?></div><?php endif; ?>
