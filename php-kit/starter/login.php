<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/includes/helpers.php';
require_once __DIR__ . '/includes/csrf.php';
require_once __DIR__ . '/config/database.php';

if (current_user()) {
    redirect('index.php');
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_verify($_POST['csrf'] ?? null);
    $emel = strtolower(trim($_POST['emel'] ?? ''));
    $pass = $_POST['kata_laluan'] ?? '';

    $st = $pdo->prepare('SELECT id, nama, emel, kata_laluan_hash, peranan FROM pengguna WHERE emel = ? LIMIT 1');
    $st->execute([$emel]);
    $row = $st->fetch();

    if ($row && password_verify($pass, $row['kata_laluan_hash'])) {
        session_regenerate_id(true);
        $_SESSION['user'] = [
            'id'      => (int)$row['id'],
            'nama'    => $row['nama'],
            'emel'    => $row['emel'],
            'peranan' => $row['peranan'],
        ];
        flash('Log masuk berjaya!');
        redirect('index.php');
    }
    $error = 'E-mel atau kata laluan tidak sah.';
}

$pageTitle = 'Log Masuk';
require __DIR__ . '/includes/header.php';
?>
<section class="card" style="max-width:480px;margin:20px auto">
  <h1 style="margin-bottom:6px">Log Masuk Sistem</h1>
  <p style="color:var(--mut);font-size:14px;margin-bottom:16px">Belum ada akaun? <a href="register.php" style="color:var(--brand);font-weight:700">Daftar di sini</a>.</p>
  <?php if ($error): ?><div class="alert err"><?= e($error) ?></div><?php endif; ?>
  <form method="post" class="fg">
    <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
    <label>E-mel<input type="email" name="emel" required autocomplete="email" placeholder="nama@contoh.my"></label>
    <label>Kata Laluan<input type="password" name="kata_laluan" required autocomplete="current-password"></label>
    <button type="submit" class="btn p">Log Masuk</button>
  </form>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
