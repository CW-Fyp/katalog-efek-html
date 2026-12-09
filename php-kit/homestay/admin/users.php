<?php
$pageTitle = 'Pengguna';
require_once __DIR__ . '/_top.php';

$q = trim($_GET['q'] ?? '');
$stmt = $pdo->prepare("SELECT u.*, COUNT(b.id) bookings,
    COALESCE(SUM(CASE WHEN b.status='confirmed' THEN b.total_price END),0) spent, MAX(b.created_at) last_booking
    FROM users u LEFT JOIN bookings b ON b.user_id = u.id
    WHERE u.role = 'customer' AND (? = '' OR u.name LIKE ? OR u.email LIKE ? OR u.phone LIKE ?)
    GROUP BY u.id ORDER BY spent DESC");
$stmt->execute([$q, "%$q%", "%$q%", "%$q%"]);
$users = $stmt->fetchAll();
?>
<form class="toolbar" method="get">
  <input type="search" name="q" value="<?= e($q) ?>" placeholder="Cari nama, e-mel atau telefon...">
  <button class="btn btn-sm">Cari</button>
  <span class="muted"><?= count($users) ?> pelanggan berdaftar</span>
</form>
<div class="apanel flush">
  <div class="table-wrap">
  <table class="atable">
    <thead><tr><th>Pelanggan</th><th>Telefon</th><th>Tempahan</th><th>Jumlah belanja</th><th>Tempahan terakhir</th><th>Sertai</th></tr></thead>
    <tbody>
    <?php foreach ($users as $i => $u): ?>
      <tr>
        <td><div class="who"><span class="avatar sm"><?= e(initials($u['name'])) ?></span><div><strong><?= e($u['name']) ?> <?= $i < 3 && $u['spent'] > 0 ? '<span class="vip">VIP</span>' : '' ?></strong><small><?= e($u['email']) ?></small></div></div></td>
        <td><?= e($u['phone']) ?></td>
        <td><?= (int)$u['bookings'] ?></td>
        <td><strong><?= rm($u['spent']) ?></strong></td>
        <td><?= $u['last_booking'] ? e(date('d M Y', strtotime($u['last_booking']))) : '–' ?></td>
        <td><?= e(date('d M Y', strtotime($u['created_at']))) ?></td>
      </tr>
    <?php endforeach; ?>
    </tbody>
  </table>
  </div>
</div>
<?php require_once __DIR__ . '/_bottom.php'; ?>
