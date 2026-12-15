<?php
require_once __DIR__ . '/config.php';
if (is_logged_in()) { header('Location: index.php'); exit; }
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $name  = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $phone = trim($_POST['phone'] ?? '');
    $pass  = $_POST['password'] ?? '';
    $pass2 = $_POST['password2'] ?? '';

    if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $error = 'Sila isi nama dan e-mel yang sah.';
    } elseif (strlen($pass) < 6) {
        $error = 'Kata laluan mesti sekurang-kurangnya 6 aksara.';
    } elseif ($pass !== $pass2) {
        $error = 'Kata laluan tidak sepadan.';
    } else {
        $chk = $pdo->prepare("SELECT id FROM users WHERE email = ?");
        $chk->execute([$email]);
        if ($chk->fetch()) {
            $error = 'E-mel ini sudah didaftarkan.';
        } else {
            $ins = $pdo->prepare("INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)");
            $ins->execute([$name, $email, $phone, password_hash($pass, PASSWORD_DEFAULT)]);
            session_regenerate_id(true);
            $_SESSION['user'] = ['id' => (int)$pdo->lastInsertId(), 'name' => $name, 'email' => $email, 'role' => 'customer'];
            flash('Akaun berjaya dicipta. Selamat datang ke Teratak, ' . explode(' ', $name)[0] . '! 🎉');
            header('Location: index.php');
            exit;
        }
    }
}
$pageTitle = 'Daftar';
$bodyClass = 'auth-page';
require_once __DIR__ . '/includes/header.php';
?>
<section class="auth">
  <div class="auth-art" style="background-image:url('https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1400&q=80&auto=format&fit=crop')">
    <div class="auth-quote">
      <span class="eyebrow">Sertai komuniti</span>
      <h2>Satu akaun, ratusan kenangan di seluruh Malaysia.</h2>
      <ul class="ticks"><li>Tempah dalam beberapa saat</li><li>Jejak status tempahan</li><li>Kongsi ulasan anda</li></ul>
    </div>
  </div>
  <div class="auth-form">
    <div class="auth-box">
      <span class="pill">✨ Akaun Baharu</span>
      <h1>Daftar akaun percuma</h1>
      <?php if ($error): ?><div class="alert alert-error"><?= e($error) ?></div><?php endif; ?>
      <form method="post" class="stack"><?= csrf_field() ?>
        <label>Nama penuh<input type="text" name="name" required value="<?= e($_POST['name'] ?? '') ?>" placeholder="Ahmad bin Ali"></label>
        <div class="two">
          <label>E-mel<input type="email" name="email" required value="<?= e($_POST['email'] ?? '') ?>" placeholder="nama@email.com"></label>
          <label>No. telefon<input type="tel" name="phone" value="<?= e($_POST['phone'] ?? '') ?>" placeholder="012-3456789"></label>
        </div>
        <div class="two">
          <label>Kata laluan<input type="password" name="password" required minlength="6" placeholder="Min. 6 aksara"></label>
          <label>Sahkan<input type="password" name="password2" required minlength="6" placeholder="Ulang kata laluan"></label>
        </div>
        <button class="btn btn-gold btn-block btn-lg" type="submit">Cipta Akaun</button>
      </form>
      <p class="center">Sudah ada akaun? <a href="login.php">Log masuk</a></p>
    </div>
  </div>
</section>
<?php require_once __DIR__ . '/includes/footer.php'; ?>
