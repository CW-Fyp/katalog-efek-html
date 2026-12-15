<?php
require_once __DIR__ . '/config.php';
$next = safe_next($_GET['next'] ?? $_POST['next'] ?? '', base_url('index.php'));
if (is_logged_in()) { header('Location: ' . $next); exit; }

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([trim($_POST['email'] ?? '')]);
    $user = $stmt->fetch();
    if ($user && password_verify($_POST['password'] ?? '', $user['password'])) {
        if ($user['role'] === 'admin') {
            $error = 'Ini akaun admin. Sila log masuk melalui Portal Admin.';
        } else {
            session_regenerate_id(true);
            $_SESSION['user'] = ['id' => $user['id'], 'name' => $user['name'], 'email' => $user['email'], 'role' => $user['role']];
            flash('Selamat kembali, ' . explode(' ', $user['name'])[0] . '! 👋');
            header('Location: ' . $next);
            exit;
        }
    } else {
        $error = 'E-mel atau kata laluan salah.';
    }
}
$pageTitle = 'Log Masuk';
$bodyClass = 'auth-page';
require_once __DIR__ . '/includes/header.php';
?>
<section class="auth">
  <div class="auth-art" style="background-image:url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1400&q=80&auto=format&fit=crop')">
    <div class="auth-quote">
      <span class="eyebrow">Selamat pulang</span>
      <h2>“Rumah bukan sekadar tempat, tetapi perasaan.”</h2>
      <p>Lebih 30 homestay sedang menanti anda di seluruh Malaysia.</p>
    </div>
  </div>
  <div class="auth-form">
    <div class="auth-box">
      <span class="pill">👤 Log Masuk Pengguna</span>
      <h1>Log masuk ke akaun anda</h1>
      <p class="muted">Urus tempahan, beri ulasan dan tempah lebih pantas.</p>
      <?php if ($error): ?><div class="alert alert-error"><?= e($error) ?><?php if (str_contains($error, 'admin')): ?> <a href="admin/login.php">Pergi ke Portal Admin →</a><?php endif; ?></div><?php endif; ?>
      <form method="post" class="stack"><?= csrf_field() ?>
        <input type="hidden" name="next" value="<?= e($next) ?>">
        <label>E-mel<input type="email" name="email" required autofocus value="<?= e($_POST['email'] ?? '') ?>" placeholder="nama@email.com"></label>
        <label>Kata laluan
          <span class="pw"><input type="password" name="password" required placeholder="••••••••"><button type="button" class="pw-toggle" aria-label="Tunjuk kata laluan">👁</button></span>
        </label>
        <button class="btn btn-gold btn-block btn-lg" type="submit">Log Masuk</button>
      </form>
      <div class="demo-box">
        <strong>Akaun demo</strong>
        <span>user@homestay.com · user123</span>
        <button type="button" class="link-btn" data-fill="user@homestay.com|user123">Isi automatik</button>
      </div>
      <p class="center">Belum ada akaun? <a href="register.php">Daftar percuma</a></p>
      <p class="center tiny muted">Tuan rumah / admin? <a href="admin/login.php">Portal Admin</a></p>
    </div>
  </div>
</section>
<?php require_once __DIR__ . '/includes/footer.php'; ?>
