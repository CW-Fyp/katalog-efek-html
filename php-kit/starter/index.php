<?php
declare(strict_types=1);
require_once __DIR__ . '/includes/auth.php';
require_once __DIR__ . '/includes/helpers.php';
require_once __DIR__ . '/config/database.php';

$u = require_login();
$pageTitle = 'Dashboard';

$totRekod = (int)$pdo->query('SELECT COUNT(*) FROM rekod')->fetchColumn();
$totSelesai = (int)$pdo->query("SELECT COUNT(*) FROM rekod WHERE status = 'Selesai'")->fetchColumn();
$totPengguna = (int)$pdo->query('SELECT COUNT(*) FROM pengguna')->fetchColumn();

$terkini = $pdo->query(
    'SELECT r.id, r.tajuk, r.kategori, r.status, r.dicipta, p.nama AS pencipta
     FROM rekod r JOIN pengguna p ON p.id = r.pengguna_id
     ORDER BY r.id DESC LIMIT 5'
)->fetchAll();

require __DIR__ . '/includes/header.php';
?>
<h1 style="margin-bottom:14px">Selamat kembali, <?= e($u['nama']) ?></h1>

<section class="kpis">
  <div class="kpi"><small>Jumlah Rekod</small><b><?= $totRekod ?></b></div>
  <div class="kpi"><small>Rekod Selesai</small><b><?= $totSelesai ?></b></div>
  <div class="kpi"><small>Pengguna Berdaftar</small><b><?= $totPengguna ?></b></div>
</section>

<section class="card">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;flex-wrap:wrap">
    <h2>5 Rekod Terkini</h2>
    <a class="btn p sm" href="rekod.php">+ Urus / Tambah Rekod</a>
  </div>
  <div class="tw">
    <table>
      <thead><tr><th>ID</th><th>Tajuk</th><th>Kategori</th><th>Status</th><th>Pencipta</th></tr></thead>
      <tbody>
        <?php foreach ($terkini as $r): ?>
          <tr>
            <td>#<?= (int)$r['id'] ?></td>
            <td><strong><?= e($r['tajuk']) ?></strong></td>
            <td><?= e($r['kategori']) ?></td>
            <td><?= e($r['status']) ?></td>
            <td><?= e($r['pencipta']) ?></td>
          </tr>
        <?php endforeach; ?>
        <?php if (!$terkini): ?>
          <tr><td colspan="5">Tiada rekod lagi. Klik Tambah Rekod untuk mula.</td></tr>
        <?php endif; ?>
      </tbody>
    </table>
  </div>
</section>
<?php require __DIR__ . '/includes/footer.php'; ?>
