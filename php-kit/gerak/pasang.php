<?php
// Pemasang sekali guna: cipta jadual, akaun admin dan config.php. Berhenti berfungsi selepas ada admin.
declare(strict_types=1);
require __DIR__ . '/lib/asas.php';
sesi();
$ada = is_file(__DIR__ . '/config.php');
if ($ada) {
  try { if (db()->query('SELECT COUNT(*) FROM pengguna')->fetchColumn()) { header('Location: login.php'); exit; } }
  catch (PDOException $e) { if ($e->getCode() !== '42S02') { http_response_code(500); exit('config.php ada tetapi pangkalan data tidak dapat dibuka.'); } }
}
$ralat = null; $f = fn(string $k, string $d = '') => trim((string)($_POST[$k] ?? $d));
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  try {
    if (!csrf_sah($_POST['csrf'] ?? null)) throw new InvalidArgumentException('Sesi tamat. Cuba sekali lagi.');
    $c = ['host' => $f('host'), 'db' => $f('db'), 'user' => $f('user'), 'pass' => (string)($_POST['pass'] ?? '')];
    if (!preg_match('/^[A-Za-z0-9._:-]+$/', $c['host']) || !preg_match('/^[A-Za-z0-9_$-]+$/', $c['db'])) throw new InvalidArgumentException('Nama host atau pangkalan data tidak sah.');
    $p = sambung($c);
    cipta_jadual($p);
    if ($p->query('SELECT COUNT(*) FROM pengguna')->fetchColumn()) throw new InvalidArgumentException('Pangkalan data ini sudah ada akaun.');
    $login = $f('login');
    tambah_pengguna($p, $login, (string)($_POST['kata'] ?? ''), $f('nama'), 'admin');
    if (file_put_contents(__DIR__ . '/config.php', "<?php\nreturn " . var_export($c, true) . ";\n", LOCK_EX) === false) throw new InvalidArgumentException('Tidak boleh menulis config.php. Semak kebenaran folder.');
    @chmod(__DIR__ . '/config.php', 0640);
    $st = $p->prepare('SELECT id FROM pengguna WHERE login=?'); $st->execute([$login]);
    session_regenerate_id(true); $_SESSION['uid'] = $st->fetchColumn();
    header('Location: index.php'); exit;
  } catch (InvalidArgumentException $e) { $ralat = $e->getMessage(); }
  catch (PDOException $e) { $ralat = 'Tidak dapat sambung ke pangkalan data. Semak host, nama, pengguna dan kata laluan.'; }
}
$tajuk = 'Pasang'; $kelas = 'masuk';
require __DIR__ . '/header.php';
$in = fn(string $n, string $label, string $type = 'text', string $d = '', string $ac = 'off', bool $req = true) =>
  '<label class="fld"><span>' . $label . '</span><input type="' . $type . '" name="' . $n . '" value="' . ($type === 'password' ? '' : htmlspecialchars($f($n, $d))) . '" autocomplete="' . $ac . '"' . ($req ? ' required' : '') . '></label>';
?>
<main class="kotak card">
  <h1>Pasang Gerak</h1>
  <p><?= pilih_bahasa() ?></p>
  <p class="mut">Buat pangkalan data kosong dahulu (cPanel: MySQL Databases), kemudian isi di sini.</p>
  <form method="post">
    <input type="hidden" name="csrf" value="<?= htmlspecialchars(csrf()) ?>">
    <h3>Pangkalan data</h3>
    <?= $in('host', 'Host', 'text', 'localhost') . $in('db', 'Nama pangkalan data') . $in('user', 'Pengguna DB') . $in('pass', 'Kata laluan DB', 'password', '', 'off', false) ?>
    <h3>Akaun admin</h3>
    <?= $in('nama', 'Nama anda') . $in('login', 'Nama pengguna', 'text', '', 'username') . $in('kata', 'Kata laluan (8 aksara ke atas)', 'password', '', 'new-password') ?>
    <?php if ($ralat): ?><p class="err" role="alert"><?= htmlspecialchars($ralat) ?></p><?php endif; ?>
    <button class="btn hot">Pasang</button>
  </form>
</main>
<?php require __DIR__ . '/footer.php'; ?>
