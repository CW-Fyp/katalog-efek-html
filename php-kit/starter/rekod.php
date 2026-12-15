<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/includes/helpers.php';
require_once __DIR__ . '/includes/csrf.php';
require_once __DIR__ . '/config/database.php';

$u = require_login();

/* Kendalikan POST: Tambah, Sunting atau Padam */
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    csrf_verify($_POST['csrf'] ?? null);
    $aksi = $_POST['aksi'] ?? '';

    if ($aksi === 'cipta') {
        $tajuk = trim($_POST['tajuk'] ?? '');
        $kat   = trim($_POST['kategori'] ?? 'Umum');
        $stat  = in_array($_POST['status'] ?? '', ['Baru', 'Dalam Proses', 'Selesai'], true) ? $_POST['status'] : 'Baru';
        $nota  = trim($_POST['nota'] ?? '');
        if ($tajuk !== '') {
            $st = $pdo->prepare('INSERT INTO rekod (pengguna_id, tajuk, kategori, status, nota) VALUES (?, ?, ?, ?, ?)');
            $st->execute([$u['id'], $tajuk, $kat, $stat, $nota]);
            flash('Rekod baharu berjaya disimpan.');
        } else {
            flash('Tajuk wajib diisi.', 'err');
        }
        redirect('rekod.php');
    }

    if ($aksi === 'kemaskini') {
        $id    = (int)($_POST['id'] ?? 0);
        $tajuk = trim($_POST['tajuk'] ?? '');
        $kat   = trim($_POST['kategori'] ?? 'Umum');
        $stat  = in_array($_POST['status'] ?? '', ['Baru', 'Dalam Proses', 'Selesai'], true) ? $_POST['status'] : 'Baru';
        $nota  = trim($_POST['nota'] ?? '');
        if ($id > 0 && $tajuk !== '') {
            $st = $pdo->prepare('UPDATE rekod SET tajuk = ?, kategori = ?, status = ?, nota = ? WHERE id = ? AND pengguna_id = ?');
            $st->execute([$tajuk, $kat, $stat, $nota, $id, $u['id']]);
            flash('Rekod dikemas kini.');
        }
        redirect('rekod.php');
    }

    if ($aksi === 'padam') {
        $id = (int)($_POST['id'] ?? 0);
        if ($id > 0) {
            $st = $pdo->prepare('DELETE FROM rekod WHERE id = ? AND pengguna_id = ?');
            $st->execute([$id, $u['id']]);
            flash('Rekod telah dipadam.');
        }
        redirect('rekod.php');
    }
}

/* Muat rekod untuk disunting jika ?edit=ID */
$editRow = null;
if (isset($_GET['edit'])) {
    $st = $pdo->prepare('SELECT * FROM rekod WHERE id = ? AND pengguna_id = ? LIMIT 1');
    $st->execute([(int)$_GET['edit'], $u['id']]);
    $editRow = $st->fetch() ?: null;
}

/* Carian senarai */
$q = trim($_GET['q'] ?? '');
if ($q !== '') {
    $st = $pdo->prepare('SELECT * FROM rekod WHERE pengguna_id = ? AND (tajuk LIKE ? OR kategori LIKE ?) ORDER BY id DESC');
    $like = '%' . $q . '%';
    $st->execute([$u['id'], $like, $like]);
} else {
    $st = $pdo->prepare('SELECT * FROM rekod WHERE pengguna_id = ? ORDER BY id DESC');
    $st->execute([$u['id']]);
}
$rows = $st->fetchAll();

$pageTitle = 'Urus Rekod (CRUD)';
require __DIR__ . '/includes/header.php';
?>
<h1 style="margin-bottom:14px">Urus Rekod (Contoh CRUD Selamat)</h1>

<section class="card">
  <h2 style="margin-bottom:10px"><?= $editRow ? 'Sunting Rekod #' . (int)$editRow['id'] : 'Tambah Rekod Baharu' ?></h2>
  <form method="post" class="fg">
    <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
    <input type="hidden" name="aksi" value="<?= $editRow ? 'kemaskini' : 'cipta' ?>">
    <?php if ($editRow): ?><input type="hidden" name="id" value="<?= (int)$editRow['id'] ?>"><?php endif; ?>

    <label>Tajuk<input name="tajuk" required value="<?= e($editRow['tajuk'] ?? '') ?>" placeholder="cth: Bina borang sebut harga cPanel"></label>
    <label>Kategori
      <select name="kategori">
        <?php foreach (['Umum', 'Laman Web', 'PHP & MySQL', 'Sokongan'] as $k): ?>
          <option value="<?= e($k) ?>" <?= ($editRow['kategori'] ?? '') === $k ? 'selected' : '' ?>><?= e($k) ?></option>
        <?php endforeach; ?>
      </select>
    </label>
    <label>Status
      <select name="status">
        <?php foreach (['Baru', 'Dalam Proses', 'Selesai'] as $s): ?>
          <option value="<?= e($s) ?>" <?= ($editRow['status'] ?? '') === $s ? 'selected' : '' ?>><?= e($s) ?></option>
        <?php endforeach; ?>
      </select>
    </label>
    <label>Nota<textarea name="nota" rows="2" placeholder="Catatan ringkas..."><?= e($editRow['nota'] ?? '') ?></textarea></label>
    <div style="display:flex;gap:8px">
      <button type="submit" class="btn p"><?= $editRow ? 'Simpan Perubahan' : '+ Tambah Rekod' ?></button>
      <?php if ($editRow): ?><a class="btn" href="rekod.php">Batal</a><?php endif; ?>
    </div>
  </form>
</section>

<section class="card">
  <form method="get" style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap">
    <input type="search" name="q" value="<?= e($q) ?>" placeholder="Cari tajuk atau kategori..." style="flex:1;min-width:200px;padding:9px 12px;border:1px solid var(--line);border-radius:10px">
    <button type="submit" class="btn">Cari</button>
    <?php if ($q !== ''): ?><a class="btn" href="rekod.php">Set Semula</a><?php endif; ?>
  </form>
  <div class="tw">
    <table>
      <thead><tr><th>ID</th><th>Tajuk</th><th>Kategori</th><th>Status</th><th>Tindakan</th></tr></thead>
      <tbody>
        <?php foreach ($rows as $r): ?>
          <tr>
            <td>#<?= (int)$r['id'] ?></td>
            <td><strong><?= e($r['tajuk']) ?></strong><div style="font-size:12.5px;color:var(--mut)"><?= e($r['nota']) ?></div></td>
            <td><?= e($r['kategori']) ?></td>
            <td><?= e($r['status']) ?></td>
            <td style="display:flex;gap:6px;flex-wrap:wrap">
              <a class="btn sm" href="rekod.php?edit=<?= (int)$r['id'] ?>">Sunting</a>
              <form method="post" onsubmit="return confirm('Padam rekod ini?')">
                <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
                <input type="hidden" name="aksi" value="padam">
                <input type="hidden" name="id" value="<?= (int)$r['id'] ?>">
                <button type="submit" class="btn bad sm">Padam</button>
              </form>
            </td>
          </tr>
        <?php endforeach; ?>
        <?php if (!$rows): ?>
          <tr><td colspan="5">Tiada rekod ditemui.</td></tr>
        <?php endif; ?>
      </tbody>
    </table>
  </div>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
