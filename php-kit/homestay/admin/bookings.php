<?php
require_once __DIR__ . '/../config.php';
require_admin();

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['booking_id'], $_POST['status'])) {
    if (in_array($_POST['status'], ['pending', 'confirmed', 'cancelled'], true)) {
        $pdo->prepare("UPDATE bookings SET status = ? WHERE id = ?")->execute([$_POST['status'], (int)$_POST['booking_id']]);
        flash('Tempahan #' . (int)$_POST['booking_id'] . ' kini ' . status_label($_POST['status']) . '.');
    }
    header('Location: bookings.php?' . http_build_query(array_intersect_key($_GET, array_flip(['status', 'q', 'page', 'when']))));
    exit;
}

$status = $_GET['status'] ?? '';
$q = trim($_GET['q'] ?? '');
$when = $_GET['when'] ?? '';
$page = max(1, (int)($_GET['page'] ?? 1));
$per = 15;

$where = []; $params = [];
if (in_array($status, ['pending', 'confirmed', 'cancelled'], true)) { $where[] = 'b.status = ?'; $params[] = $status; }
if ($q !== '') { $where[] = '(u.name LIKE ? OR u.email LIKE ? OR h.name LIKE ? OR b.id = ?)'; array_push($params, "%$q%", "%$q%", "%$q%", (int)preg_replace('/\D/', '', $q)); }
if ($when === 'upcoming') $where[] = 'b.check_in >= CURDATE()';
if ($when === 'past') $where[] = 'b.check_out < CURDATE()';
$w = $where ? 'WHERE ' . implode(' AND ', $where) : '';
$base = "FROM bookings b JOIN homestays h ON h.id = b.homestay_id JOIN users u ON u.id = b.user_id $w";

$cnt = $pdo->prepare("SELECT COUNT(*) $base"); $cnt->execute($params);
$total = (int)$cnt->fetchColumn();
$pages = max(1, (int)ceil($total / $per));
$page = min($page, $pages);
$stmt = $pdo->prepare("SELECT b.*, h.name homestay, h.image_url, u.name customer, u.email, u.phone $base
    ORDER BY (b.status = 'pending') DESC, b.created_at DESC LIMIT $per OFFSET " . (($page - 1) * $per));
$stmt->execute($params);
$rows = $stmt->fetchAll();
$counts = $pdo->query("SELECT status, COUNT(*) FROM bookings GROUP BY status")->fetchAll(PDO::FETCH_KEY_PAIR);

function qs($over) { return '?' . http_build_query(array_merge(array_intersect_key($_GET, array_flip(['status', 'q', 'when'])), $over)); }

$pageTitle = 'Urus Tempahan';
require_once __DIR__ . '/_top.php';
?>
<div class="tabs">
  <a href="<?= qs(['status' => '', 'page' => 1]) ?>" class="<?= $status === '' ? 'active' : '' ?>">Semua <b><?= array_sum($counts) ?></b></a>
  <?php foreach (['pending', 'confirmed', 'cancelled'] as $st): ?>
    <a href="<?= qs(['status' => $st, 'page' => 1]) ?>" class="<?= $status === $st ? 'active' : '' ?>"><?= status_label($st) ?> <b><?= (int)($counts[$st] ?? 0) ?></b></a>
  <?php endforeach; ?>
</div>

<form class="toolbar" method="get">
  <input type="hidden" name="status" value="<?= e($status) ?>">
  <input type="search" name="q" value="<?= e($q) ?>" placeholder="Cari pelanggan, e-mel, homestay atau no. tempahan...">
  <select name="when" onchange="this.form.submit()">
    <option value="">Semua tarikh</option>
    <option value="upcoming" <?= $when === 'upcoming' ? 'selected' : '' ?>>Akan datang</option>
    <option value="past" <?= $when === 'past' ? 'selected' : '' ?>>Sudah lepas</option>
  </select>
  <button class="btn btn-sm">Cari</button>
</form>

<div class="apanel flush">
  <div class="table-wrap">
  <table class="atable">
    <thead><tr><th>Tempahan</th><th>Pelanggan</th><th>Homestay</th><th>Tarikh</th><th>Jumlah</th><th>Status</th><th>Tindakan</th></tr></thead>
    <tbody>
    <?php foreach ($rows as $b): $n = (strtotime($b['check_out']) - strtotime($b['check_in'])) / 86400; ?>
      <tr>
        <td><strong>#TRT<?= str_pad((int)$b['id'], 5, '0', STR_PAD_LEFT) ?></strong><small><?= e(date('d/m/y H:i', strtotime($b['created_at']))) ?></small></td>
        <td><div class="who"><span class="avatar sm"><?= e(initials($b['customer'])) ?></span><div><strong><?= e($b['customer']) ?></strong><small><?= e($b['email']) ?> · <?= e($b['phone']) ?></small></div></div></td>
        <td><strong><?= e($b['homestay']) ?></strong><?php if ($b['notes']): ?><small class="note">📝 <?= e($b['notes']) ?></small><?php endif; ?></td>
        <td><?= e(date('d M', strtotime($b['check_in']))) ?> → <?= e(date('d M Y', strtotime($b['check_out']))) ?><small><?= (int)$n ?> malam · <?= (int)$b['guests'] ?> tetamu</small></td>
        <td><strong><?= rm($b['total_price']) ?></strong></td>
        <td><span class="badge badge-<?= e($b['status']) ?>"><?= e(status_label($b['status'])) ?></span></td>
        <td class="actions">
          <?php foreach (['confirmed' => ['✓', 'Sahkan', 'ok'], 'cancelled' => ['✕', 'Batal', 'no'], 'pending' => ['↺', 'Pending', 'mid']] as $st => [$ic, $lbl, $cls]): if ($b['status'] === $st) continue; ?>
            <form method="post"><?= csrf_field() ?><input type="hidden" name="booking_id" value="<?= (int)$b['id'] ?>"><input type="hidden" name="status" value="<?= $st ?>">
              <button class="act act-<?= $cls ?>" title="<?= $lbl ?>"><?= $ic ?> <?= $lbl ?></button></form>
          <?php endforeach; ?>
        </td>
      </tr>
    <?php endforeach; ?>
    <?php if (!$rows): ?><tr><td colspan="7" class="center muted">Tiada tempahan sepadan.</td></tr><?php endif; ?>
    </tbody>
  </table>
  </div>
</div>

<?php if ($pages > 1): ?>
<nav class="pager">
  <span><?= $total ?> tempahan · halaman <?= $page ?> / <?= $pages ?></span>
  <div>
    <?php if ($page > 1): ?><a href="<?= qs(['page' => $page - 1]) ?>">← Sebelum</a><?php endif; ?>
    <?php for ($i = max(1, $page - 2); $i <= min($pages, $page + 2); $i++): ?>
      <a href="<?= qs(['page' => $i]) ?>" class="<?= $i === $page ? 'active' : '' ?>"><?= $i ?></a>
    <?php endfor; ?>
    <?php if ($page < $pages): ?><a href="<?= qs(['page' => $page + 1]) ?>">Seterusnya →</a><?php endif; ?>
  </div>
</nav>
<?php endif; ?>
<?php require_once __DIR__ . '/_bottom.php'; ?>
