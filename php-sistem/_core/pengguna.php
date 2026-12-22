<?php require __DIR__ . '/inc/boot.php'; need_admin();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $act = post('act');
    if ($act === 'tambah') {
        $p = (string)($_POST['pass'] ?? '');
        if (post('nama') === '' || !filter_var(post('email'), FILTER_VALIDATE_EMAIL)) { back('Nama dan e-mel sah diperlukan.', 'err'); }
        if (strlen($p) < 10) { back('Kata laluan sekurang-kurangnya 10 aksara.', 'err'); }
        $role = post('role') === 'admin' ? 'admin' : 'staf';
        try { q('INSERT INTO users (nama,email,hash,role) VALUES (?,?,?,?)', [post('nama'), strtolower(post('email')), password_hash($p, PASSWORD_DEFAULT), $role]); audit('Tambah pengguna ' . post('email')); back('Pengguna ditambah.'); }
        catch (PDOException $x) { back('E-mel itu sudah digunakan.', 'err'); }
    }
    $id = (int)post('id');
    if ($id === (int)$ME['id'] && in_array($act, ['nyahaktif', 'role'], true)) { back('Anda tidak boleh mengubah akaun sendiri di sini.', 'err'); }
    if ($act === 'nyahaktif') { q('UPDATE users SET aktif = 1 - aktif WHERE id=?', [$id]); audit("Tukar status pengguna #$id"); back('Status dikemas kini.'); }
    if ($act === 'role') { q("UPDATE users SET role = CASE role WHEN 'admin' THEN 'staf' ELSE 'admin' END WHERE id=?", [$id]); audit("Tukar peranan #$id"); back('Peranan dikemas kini.'); }
    if ($act === 'reset') { $p = (string)($_POST['pass'] ?? ''); if (strlen($p) < 10) { back('Kata laluan baharu sekurang-kurangnya 10 aksara.', 'err'); } q('UPDATE users SET hash=?,gagal=0,kunci_hingga=0 WHERE id=?', [password_hash($p, PASSWORD_DEFAULT), $id]); audit("Reset kata laluan #$id"); back('Kata laluan ditukar.'); }
}
head('Pengguna', 'Siapa boleh log masuk. Admin boleh urus pengguna dan padam rekod; staf untuk kerja harian.');
echo '<form method="post" class="kad borang"><h3>Tambah pengguna</h3>' . csrf_field() . '<input type="hidden" name="act" value="tambah"><div class="grid2">' . medan('nama', 'Nama', 'text', '', ['req' => 1]) . medan('email', 'E-mel', 'email', '', ['req' => 1]) . medan('pass', 'Kata laluan (10+ aksara)', 'password', '', ['req' => 1, 'minlength' => 10]) . medan('role', 'Peranan', 'select', 'staf', ['opts' => ['staf' => 'Staf', 'admin' => 'Admin']]) . '</div><button class="btn">Tambah</button></form>';
echo '<div class="kad">' . tabel(['Nama' => fn($r) => e($r['nama']), 'E-mel' => fn($r) => e($r['email']), 'Peranan' => fn($r) => badge($r['role'], $r['role'] === 'admin' ? 'info' : ''), 'Status' => fn($r) => $r['aktif'] ? badge('Aktif', 'ok') : badge('Nyahaktif', 'bd')],
    rows('SELECT * FROM users ORDER BY id'), fn($r) => $r['id'] == $ME['id'] ? '<small class="senyap">(anda)</small>' :
    btn_post($r['aktif'] ? 'Nyahaktif' : 'Aktifkan', ['act' => 'nyahaktif', 'id' => $r['id']], 'btn kecil sekunder') . ' ' . btn_post('Tukar peranan', ['act' => 'role', 'id' => $r['id']], 'btn kecil sekunder') .
    ' <form method="post" class="inl">' . csrf_field() . '<input type="hidden" name="act" value="reset"><input type="hidden" name="id" value="' . (int)$r['id'] . '"><input type="password" name="pass" placeholder="Kata laluan baharu" minlength="10" required class="mini"> <button class="btn kecil">Reset</button></form>') . '</div>';
foot();
