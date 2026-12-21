<?php require __DIR__ . '/includes/bootstrap.php';
$ralat = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $u = $pdo->prepare('SELECT * FROM users WHERE email=?'); $u->execute([trim($_POST['email'] ?? '')]); $r = $u->fetch();
  if ($r && $r['kunci_hingga'] && strtotime($r['kunci_hingga']) > time()) { $ralat = 'Akaun dikunci sebentar. Cuba lagi nanti.'; }
  elseif ($r && password_verify($_POST['pass'] ?? '', $r['hash'])) {
    session_regenerate_id(true); $_SESSION['uid'] = $r['id']; $_SESSION['role'] = $r['role'];
    $pdo->prepare('UPDATE users SET gagal=0, kunci_hingga=NULL WHERE id=?')->execute([$r['id']]);
    header('Location: index.php'); exit;
  } else {
    if ($r) { $g = $r['gagal'] + 1; $kunci = $g >= 5 ? date('Y-m-d H:i:s', time() + 900) : null;
      $pdo->prepare('UPDATE users SET gagal=?, kunci_hingga=? WHERE id=?')->execute([$g >= 5 ? 0 : $g, $kunci, $r['id']]); }
    $ralat = 'E-mel atau kata laluan salah.';   // mesej sama: tidak dedah akaun wujud
  }
}
?><!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Log masuk</title>
<style>body{font:16px system-ui;max-width:360px;margin:12vh auto;padding:0 16px}input,button{width:100%;padding:10px;margin:6px 0;box-sizing:border-box}</style>
<h1>RumahSewa</h1><?php if ($ralat) echo '<p style="color:#b91c1c">' . e($ralat) . '</p>'; ?>
<form method="post"><input type="hidden" name="csrf" value="<?= e(csrf()) ?>"><input name="email" type="email" placeholder="E-mel" required><input name="pass" type="password" placeholder="Kata laluan" required><button>Log masuk</button></form>
