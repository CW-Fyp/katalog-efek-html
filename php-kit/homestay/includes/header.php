<?php require_once __DIR__ . '/../config.php';
$navTransparent = $navTransparent ?? false;
$current = basename($_SERVER['PHP_SELF']);
?>
<!DOCTYPE html>
<html lang="ms">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title><?= e(($pageTitle ?? APP_TAGLINE) . ' · ' . APP_NAME) ?></title>
  <meta name="description" content="Tempah homestay terbaik di seluruh Malaysia: kampung, pantai, tanah tinggi dan villa mewah.">
  <meta name="theme-color" content="#0b3b2e">
  <link rel="manifest" href="<?= base_url('manifest.webmanifest') ?>">
  <link rel="icon" type="image/png" sizes="192x192" href="<?= base_url('icons/icon-192.png') ?>">
  <link rel="apple-touch-icon" href="<?= base_url('icons/apple-touch-icon.png') ?>">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-title" content="<?= APP_NAME ?>">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="<?= base_url('assets/style.css') ?>?v=4">
</head>
<body class="<?= e($bodyClass ?? '') ?>">
<header class="nav <?= $navTransparent ? 'nav-transparent' : 'nav-solid' ?>" id="nav">
  <div class="nav-inner">
    <a class="brand" href="<?= base_url('index.php') ?>">
      <img src="<?= base_url('icons/logo.svg') ?>" alt="" width="34" height="34">
      <span><?= APP_NAME ?><em>.my</em></span>
    </a>
    <button class="nav-toggle" aria-label="Buka menu" aria-expanded="false" id="navToggle"><span></span><span></span><span></span></button>
    <nav class="links" id="navLinks">
      <a href="<?= base_url('index.php') ?>" class="<?= $current === 'index.php' ? 'active' : '' ?>">Utama</a>
      <a href="<?= base_url('index.php#senarai') ?>">Homestay</a>
      <a href="<?= base_url('index.php#destinasi') ?>">Destinasi</a>
      <?= pilih_bahasa() ?>
      <?php if (is_logged_in()): ?>
        <a href="<?= base_url('my_bookings.php') ?>" class="<?= $current === 'my_bookings.php' ? 'active' : '' ?>">Tempahan Saya</a>
        <div class="user-chip">
          <span class="avatar"><?= e(initials(current_user()['name'])) ?></span>
          <span class="user-name"><?= e(explode(' ', current_user()['name'])[0]) ?></span>
          <a href="<?= base_url('logout.php') ?>" class="chip-out" title="Log keluar">Keluar</a>
        </div>
      <?php else: ?>
        <a href="<?= base_url('login.php') ?>" class="<?= $current === 'login.php' ? 'active' : '' ?>">Log Masuk</a>
        <a href="<?= base_url('register.php') ?>" class="btn btn-gold btn-sm">Daftar Percuma</a>
      <?php endif; ?>
      <button class="btn btn-ghost btn-sm install-btn" id="installBtn" hidden>⬇ Pasang App</button>
    </nav>
  </div>
</header>
<?php flash(); ?>
<main>
