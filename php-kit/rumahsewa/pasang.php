<?php // Cipta admin pertama SEKALI sahaja, kemudian PADAM fail ini.
require __DIR__ . '/includes/bootstrap.php';
if ($pdo->query('SELECT COUNT(*) FROM users')->fetchColumn() > 0) { http_response_code(403); exit('Sudah dipasang. Padam pasang.php.'); }
if ($_SERVER['REQUEST_METHOD'] === 'POST') { csrf_check();
  if (strlen($_POST['pass'] ?? '') < 10) exit('Kata laluan sekurang-kurangnya 10 aksara.');
  $pdo->prepare("INSERT INTO users (email,hash,role) VALUES (?,?, 'admin')")->execute([trim($_POST['email']), password_hash($_POST['pass'], PASSWORD_DEFAULT)]);
  exit('Siap. PADAM pasang.php sekarang.'); }
?><form method="post"><input type="hidden" name="csrf" value="<?= e(csrf()) ?>"><input name="email" type="email" required placeholder="E-mel admin"><input name="pass" type="password" required placeholder="Kata laluan (10+ aksara)"><button>Pasang</button></form>
