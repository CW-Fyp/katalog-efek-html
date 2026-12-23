<?php
declare(strict_types=1);
require __DIR__ . '/lib/asas.php';
if (!is_file(__DIR__ . '/config.php')) { header('Location: pasang.php'); exit; }
sesi();
if (saya()) { header('Location: index.php'); exit; }
$ralat = null; $login = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  $login = trim((string)($_POST['login'] ?? ''));
  $ralat = csrf_sah($_POST['csrf'] ?? null) ? log_masuk($login, (string)($_POST['kata'] ?? '')) : 'Sesi tamat. Cuba sekali lagi.';
  if ($ralat === null) { header('Location: index.php'); exit; }
}
$tajuk = 'Log masuk'; $kelas = 'masuk';
require __DIR__ . '/header.php';
?>
<main class="kotak card">
  <h1>Log masuk</h1>
  <p class="mut">Admin, staf hab dan rider guna halaman yang sama.</p>
  <form method="post">
    <input type="hidden" name="csrf" value="<?= htmlspecialchars(csrf()) ?>">
    <label class="fld"><span>Nama pengguna</span><input name="login" value="<?= htmlspecialchars($login) ?>" autocomplete="username" required autofocus maxlength="40"></label>
    <label class="fld"><span>Kata laluan</span><input type="password" name="kata" autocomplete="current-password" required></label>
    <?php if ($ralat): ?><p class="err" role="alert"><?= htmlspecialchars($ralat) ?></p><?php endif; ?>
    <button class="btn hot">Log masuk</button>
  </form>
  <p class="mut"><?= pilih_bahasa() ?></p>
</main>
<?php require __DIR__ . '/footer.php'; ?>
