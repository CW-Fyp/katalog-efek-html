<?php
declare(strict_types=1);
require_once __DIR__ . '/auth.php';
require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/csrf.php';
$u = current_user();
$fl = flash();
?>
<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($pageTitle ?? 'Starter Kit PHP') ?> — Katalog Web</title>
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<header class="nav">
  <div class="w nav-in">
    <a class="brand" href="index.php">🐘 SistemPHP Starter</a>
    <nav class="links"><?= pilih_bahasa() ?>
      <?php if ($u): ?>
        <a href="index.php">Dashboard</a>
        <a href="rekod.php">Urus Rekod (CRUD)</a>
        <a href="api/rekod.php" target="_blank" rel="noopener">API JSON</a>
        <span class="user-pill"><?= e($u['nama']) ?></span>
        <a class="btn sm" href="logout.php">Keluar</a>
      <?php else: ?>
        <a href="login.php">Log Masuk</a>
        <a class="btn p sm" href="register.php">Daftar Akaun</a>
      <?php endif; ?>
    </nav>
  </div>
</header>
<main class="w">
<?php if ($fl): ?>
  <div class="alert <?= $fl['type'] === 'err' ? 'err' : 'ok' ?>" role="status"><?= e($fl['msg']) ?></div>
<?php endif; ?>
