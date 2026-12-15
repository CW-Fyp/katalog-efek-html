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
    $nama = trim($_POST['nama'] ?? '');
    $emel = strtolower(trim($_POST['emel'] ?? ''));
    $pass = $_POST['kata_laluan'] ?? '';

    if (mb_strlen($nama) < 2) {
        $error = 'Sila masukkan nama penuh.';
    } elseif (!filter_var($emel, FILTER_VALIDATE_EMAIL)) {
        $error = 'Format e-mel tidak sah.';
    } elseif (strlen($pass) < 8) {
        $error = 'Kata laluan mestilah sekurang-kurangnya 8 aksara.';
    } else {
        $cek = $pdo->prepare('SELECT id FROM pengguna WHERE emel = ? LIMIT 1');
        $cek->execute([$emel]);
        if ($cek->fetch()) {
            $error = 'E-mel ini telah didaftarkan.';
        } else {
            $hash = password_hash($pass, PASSWORD_DEFAULT);
            $ins = $pdo->prepare('INSERT INTO pengguna (nama, emel, kata_laluan_hash) VALUES (?, ?, ?)');
            $ins->execute([$nama, $emel, $hash]);
            flash('Pendaftaran berjaya! Sila log masuk.');
            redirect('login.php');
        }
    }
}

$pageTitle = 'Daftar Akaun';
require __DIR__ . '/includes/header.php';
?>
<section class="card" style="max-width:480px;margin:20px auto">
  <h1 style="margin-bottom:6px">Daftar Akaun Baharu</h1>
  <p style="color:var(--mut);font-size:14px;margin-bottom:16px">Kata laluan di-hash secara selamat menggunakan <code>password_hash()</code>.</p>
  <?php if ($error): ?><div class="alert err"><?= e($error) ?></div><?php endif; ?>
  <form method="post" class="fg">
    <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
    <label>Nama Penuh<input name="nama" required autocomplete="name" placeholder="cth: Aina Rahim"></label>
    <label>E-mel<input type="email" name="emel" required autocomplete="email" placeholder="aina@contoh.my"></label>
    <label>Kata Laluan (min. 8 aksara)<input type="password" name="kata_laluan" required minlength="8" autocomplete="new-password"></label>
    <button type="submit" class="btn p">Cipta Akaun</button>
  </form>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
