<?php
require_once __DIR__ . '/../config.php';
if (is_admin()) { header('Location: index.php'); exit; }

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? AND role = 'admin'");
    $stmt->execute([trim($_POST['email'] ?? '')]);
    $admin = $stmt->fetch();
    if ($admin && password_verify($_POST['password'] ?? '', $admin['password'])) {
        session_regenerate_id(true);
        $_SESSION['admin'] = ['id' => $admin['id'], 'name' => $admin['name'], 'email' => $admin['email']];
        header('Location: index.php');
        exit;
    }
    $error = 'Akses ditolak. E-mel atau kata laluan admin salah.';
}
?>
<!DOCTYPE html>
<html lang="ms">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portal Admin · <?= APP_NAME ?></title>
  <meta name="theme-color" content="#06231b">
  <meta name="robots" content="noindex">
  <link rel="manifest" href="<?= base_url('manifest.webmanifest') ?>">
  <link rel="icon" type="image/png" href="<?= base_url('icons/icon-192.png') ?>">
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="<?= base_url('assets/style.css') ?>?v=4">
  <link rel="stylesheet" href="<?= base_url('assets/admin.css') ?>?v=2">
</head>
<body class="admin-login">
  <div class="al-glow"></div>
  <main class="al-card">
    <div class="al-brand">
      <img src="<?= base_url('icons/logo.svg') ?>" alt="" width="48" height="48">
      <div><strong><?= APP_NAME ?><em>.my</em></strong><span>Portal Pentadbir</span></div>
    </div>
    <h1>Log masuk admin</h1>
    <p class="al-sub">Kawasan terhad. Hanya untuk tuan rumah dan pentadbir sistem.</p>
    <?php if ($error): ?><div class="alert alert-error"><?= e($error) ?></div><?php endif; ?>
    <form method="post" class="stack"><?= csrf_field() ?>
      <label>E-mel admin<input type="email" name="email" required autofocus value="<?= e($_POST['email'] ?? '') ?>" placeholder="admin@homestay.com"></label>
      <label>Kata laluan
        <span class="pw"><input type="password" name="password" required placeholder="••••••••"><button type="button" class="pw-toggle" aria-label="Tunjuk kata laluan">👁</button></span>
      </label>
      <button class="btn btn-gold btn-block btn-lg" type="submit">🔐 Masuk ke Dashboard</button>
    </form>
    <div class="demo-box dark">
      <strong>Akaun demo admin</strong>
      <span>admin@homestay.com · admin123</span>
      <button type="button" class="link-btn" data-fill="admin@homestay.com|admin123">Isi automatik</button>
    </div>
    <a class="al-back" href="<?= base_url('index.php') ?>">← Kembali ke laman utama</a>
    <?= pilih_bahasa('al-back') ?>
  </main>
  <script src="<?= base_url('assets/app.js') ?>?v=2" defer></script>
</body>
</html>
