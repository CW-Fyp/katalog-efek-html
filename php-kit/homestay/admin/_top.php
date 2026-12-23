<?php
require_once __DIR__ . '/../config.php';
require_admin();
$adminPage = basename($_SERVER['PHP_SELF']);
$pendingCount = (int)$pdo->query("SELECT COUNT(*) FROM bookings WHERE status = 'pending'")->fetchColumn();
$menu = [
    'index.php'     => ['📊', 'Dashboard'],
    'bookings.php'  => ['📅', 'Tempahan'],
    'homestays.php' => ['🏡', 'Homestay'],
    'users.php'     => ['👥', 'Pengguna'],
    'reviews.php'   => ['⭐', 'Ulasan'],
];
?>
<!DOCTYPE html>
<html lang="ms">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title><?= e($pageTitle ?? 'Admin') ?> · Admin <?= APP_NAME ?></title>
  <meta name="theme-color" content="#06231b">
  <meta name="robots" content="noindex">
  <link rel="manifest" href="<?= base_url('manifest.webmanifest') ?>">
  <link rel="icon" type="image/png" href="<?= base_url('icons/icon-192.png') ?>">
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="<?= base_url('assets/style.css') ?>?v=4">
  <link rel="stylesheet" href="<?= base_url('assets/admin.css') ?>?v=2">
</head>
<body class="admin">
<aside class="sidebar" id="sidebar">
  <a class="sb-brand" href="index.php">
    <img src="<?= base_url('icons/logo.svg') ?>" alt="" width="36" height="36">
    <div><strong><?= APP_NAME ?><em>.my</em></strong><span>Admin</span></div>
  </a>
  <nav class="sb-nav">
    <?php foreach ($menu as $file => [$icon, $label]): ?>
      <a href="<?= $file ?>" class="<?= $adminPage === $file ? 'active' : '' ?>">
        <span><?= $icon ?></span><?= $label ?>
        <?php if ($file === 'bookings.php' && $pendingCount): ?><b class="sb-count"><?= $pendingCount ?></b><?php endif; ?>
      </a>
    <?php endforeach; ?>
  </nav>
  <div class="sb-foot">
    <a href="<?= base_url('index.php') ?>" target="_blank">🌐 Lihat laman awam</a>
    <div class="sb-user">
      <span class="avatar"><?= e(initials($_SESSION['admin']['name'])) ?></span>
      <div><strong><?= e($_SESSION['admin']['name']) ?></strong><small><?= e($_SESSION['admin']['email']) ?></small></div>
    </div>
    <?= pilih_bahasa('sb-logout') ?>
    <a href="logout.php" class="sb-logout">⎋ Log keluar</a>
  </div>
</aside>
<div class="admin-main">
  <header class="topbar">
    <button class="sb-toggle" id="sbToggle" aria-label="Menu">☰</button>
    <div>
      <h1><?= e($pageTitle ?? 'Dashboard') ?></h1>
      <small><?= e(['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'][date('w')] . ', ' . date('j') . ' '
        . ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'][date('n') - 1] . ' ' . date('Y')) ?></small>
    </div>
    <a class="btn btn-sm btn-gold" href="bookings.php?status=pending">🔔 <?= $pendingCount ?> menunggu</a>
  </header>
  <?php flash(); ?>
  <div class="admin-content">
