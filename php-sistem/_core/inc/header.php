<?php /* Pengepala + menu. Tambah halaman baharu: letak fail PHP dan tambah satu baris dalam app.php ('nav'). */
$awam = !empty($PUBLIC) && !$ME;
$cur = basename($_SERVER['SCRIPT_NAME']);
?><!doctype html>
<html lang="ms"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title><?= e($GLOBALS['_title']) ?> · <?= e($APP['nama']) ?></title>
<meta name="theme-color" content="<?= e($APP['warna']) ?>"><meta name="robots" content="noindex">
<link rel="icon" href="data:image/svg+xml,<?= rawurlencode('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">' . $APP['ikon'] . '</text></svg>') ?>">
<link rel="stylesheet" href="<?= e(asset('app.css')) ?>">
<style>:root{--c:<?= e($APP['warna']) ?>;--cg:<?= e($APP['warna2'] ?? $APP['warna']) ?>}</style></head>
<body class="<?= $awam ? 'awam' : 'app' ?>">
<?php if ($awam): ?>
<header class="atas-awam"><a class="jenama" href="<?= e($APP['awam_utama'] ?? 'index.php') ?>"><span><?= $APP['ikon'] ?></span><?= e($APP['nama']) ?></a>
<nav><?php foreach (($APP['nav_awam'] ?? []) as $n): ?><a href="<?= e($n[0]) ?>" class="<?= $cur === $n[0] ? 'aktif' : '' ?>"><?= e($n[1]) ?></a><?php endforeach; ?><?= pilih_bahasa() ?><a class="btn kecil" href="login.php">Log masuk staf</a></nav></header>
<main class="isi awam-isi">
<?php else: ?>
<input type="checkbox" id="menu-t" hidden>
<header class="bar-mobil"><label for="menu-t" class="hamb" aria-label="Menu">☰</label><b><?= $APP['ikon'] ?> <?= e($APP['nama']) ?></b></header>
<aside class="sisi"><a class="jenama" href="index.php"><span><?= $APP['ikon'] ?></span><div><?= e($APP['nama']) ?><small><?= e($APP['tagline'] ?? '') ?></small></div></a>
<nav><?php foreach ($APP['nav'] as $n): if (!empty($n[3]) && !adalah_admin()) { continue; } if ($n[0] === '-') { echo '<p class="kump">' . e($n[1]) . '</p>'; continue; } ?>
<a href="<?= e($n[0]) ?>" class="<?= $cur === $n[0] ? 'aktif' : '' ?>"><span><?= $n[2] ?></span><?= e($n[1]) ?></a><?php endforeach; ?>
<?php if (adalah_admin()): ?><p class="kump">Pentadbiran</p><a href="pengguna.php" class="<?= $cur === 'pengguna.php' ? 'aktif' : '' ?>"><span>👥</span>Pengguna</a><a href="audit.php" class="<?= $cur === 'audit.php' ? 'aktif' : '' ?>"><span>📜</span>Log aktiviti</a><?php endif; ?></nav>
<p class="bhs"><?= pilih_bahasa() ?></p><div class="pgn"><a href="akaun.php"><b><?= e($ME['nama'] ?? '') ?></b><small><?= e($ME['role'] ?? '') ?></small></a><form method="post" action="logout.php"><?= csrf_field() ?><button class="btn kecil sekunder">Keluar</button></form></div></aside>
<label for="menu-t" class="tabir"></label>
<main class="isi">
<?php endif; ?>
<?php if (!empty($_SESSION['flash'])): ?><div class="mesej-w"><?php foreach ($_SESSION['flash'] as [$t, $m]): ?><div class="mesej <?= e($t) ?>" role="status"><?= e($m) ?></div><?php endforeach; unset($_SESSION['flash']); ?></div><?php endif; ?>
<div class="tajuk-h"><h1><?= e($GLOBALS['_title']) ?></h1><?php if ($GLOBALS['_sub'] !== ''): ?><p><?= e($GLOBALS['_sub']) ?></p><?php endif; ?></div>
