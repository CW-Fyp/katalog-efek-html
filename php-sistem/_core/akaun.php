<?php require __DIR__ . '/inc/boot.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $u = row('SELECT hash FROM users WHERE id=?', [$ME['id']]); $b = (string)($_POST['baru'] ?? '');
    if (!password_verify((string)($_POST['lama'] ?? ''), $u['hash'])) { back('Kata laluan semasa salah.', 'err'); }
    if (strlen($b) < 10) { back('Kata laluan baharu sekurang-kurangnya 10 aksara.', 'err'); }
    if ($b !== (string)($_POST['baru2'] ?? '')) { back('Pengesahan tidak sepadan.', 'err'); }
    q('UPDATE users SET hash=? WHERE id=?', [password_hash($b, PASSWORD_DEFAULT), $ME['id']]); audit('Tukar kata laluan sendiri'); session_regenerate_id(true); back('Kata laluan ditukar.');
}
head('Akaun saya', $ME['nama'] . ' · ' . $ME['email']);
echo '<form method="post" class="kad borang" style="max-width:480px"><h3>Tukar kata laluan</h3>' . csrf_field() . medan('lama', 'Kata laluan semasa', 'password', '', ['req' => 1]) . medan('baru', 'Kata laluan baharu (10+)', 'password', '', ['req' => 1, 'minlength' => 10]) . medan('baru2', 'Sahkan', 'password', '', ['req' => 1]) . '<button class="btn">Simpan</button></form>';
foot();
