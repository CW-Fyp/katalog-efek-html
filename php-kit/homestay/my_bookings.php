<?php
require_once __DIR__ . '/config.php';
require_login();
$uid = current_user()['id'];

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['cancel_id'])) {
    $upd = $pdo->prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ? AND user_id = ? AND status = 'pending'");
    $upd->execute([(int)$_POST['cancel_id'], $uid]);
    flash($upd->rowCount() ? 'Tempahan dibatalkan.' : 'Tempahan tidak boleh dibatalkan.', $upd->rowCount() ? 'success' : 'error');
    header('Location: my_bookings.php');
    exit;
}

$stmt = $pdo->prepare("SELECT b.*, h.name AS homestay_name, h.location, h.image_url FROM bookings b
    JOIN homestays h ON h.id = b.homestay_id WHERE b.user_id = ? ORDER BY b.check_in DESC");
$stmt->execute([$uid]);
$all = $stmt->fetchAll();
$today = date('Y-m-d');
$upcoming = array_filter($all, fn($b) => $b['check_out'] >= $today && $b['status'] !== 'cancelled');
$past = array_filter($all, fn($b) => !($b['check_out'] >= $today && $b['status'] !== 'cancelled'));
$spent = array_sum(array_map(fn($b) => $b['status'] === 'confirmed' ? $b['total_price'] : 0, $all));
$nights = array_sum(array_map(fn($b) => $b['status'] === 'confirmed' ? (strtotime($b['check_out']) - strtotime($b['check_in'])) / 86400 : 0, $all));

$pageTitle = 'Tempahan Saya';
require_once __DIR__ . '/includes/header.php';

function booking_row($b) {
    $n = (strtotime($b['check_out']) - strtotime($b['check_in'])) / 86400; ?>
  <article class="trip reveal">
    <a href="homestay.php?id=<?= (int)$b['homestay_id'] ?>" class="trip-img"><img loading="lazy" src="<?= e(str_replace('w=1200', 'w=500', $b['image_url'])) ?>" alt=""></a>
    <div class="trip-body">
      <div class="trip-top">
        <span class="badge badge-<?= e($b['status']) ?>"><?= e(status_label($b['status'])) ?></span>
        <small class="muted">#TRT<?= str_pad((int)$b['id'], 5, '0', STR_PAD_LEFT) ?></small>
      </div>
      <h3><a href="homestay.php?id=<?= (int)$b['homestay_id'] ?>"><?= e($b['homestay_name']) ?></a></h3>
      <p class="muted">📍 <?= e($b['location']) ?></p>
      <div class="trip-meta">
        <span>📅 <?= e(date('d M', strtotime($b['check_in']))) ?> → <?= e(date('d M Y', strtotime($b['check_out']))) ?></span>
        <span>🌙 <?= (int)$n ?> malam</span>
        <span>👥 <?= (int)$b['guests'] ?> tetamu</span>
      </div>
    </div>
    <div class="trip-side">
      <strong><?= rm($b['total_price']) ?></strong>
      <?php if ($b['status'] === 'pending'): ?>
      <form method="post" onsubmit="return confirm('Batalkan tempahan ini?')"><?= csrf_field() ?>
        <input type="hidden" name="cancel_id" value="<?= (int)$b['id'] ?>">
        <button class="btn btn-sm btn-danger">Batal</button>
      </form>
      <?php elseif ($b['status'] === 'confirmed' && $b['check_out'] <= date('Y-m-d')): ?>
        <a class="btn btn-sm btn-ghost-dark" href="homestay.php?id=<?= (int)$b['homestay_id'] ?>#ulasan">Beri ulasan</a>
      <?php endif; ?>
    </div>
  </article>
<?php } ?>

<section class="page-hero">
  <div class="container">
    <span class="eyebrow">Akaun saya</span>
    <h1>Hai <?= e(explode(' ', current_user()['name'])[0]) ?>, ini <em>perjalanan</em> anda</h1>
    <div class="mini-stats">
      <div><b><?= count($upcoming) ?></b><span>Akan datang</span></div>
      <div><b><?= (int)$nights ?></b><span>Malam menginap</span></div>
      <div><b><?= rm($spent) ?></b><span>Jumlah perbelanjaan</span></div>
    </div>
  </div>
</section>

<section class="section section-tight">
  <div class="container">
    <?php if (!$all): ?>
      <div class="empty">
        <div class="empty-icon">🧳</div>
        <h3>Belum ada tempahan</h3>
        <p>Percutian seterusnya cuma beberapa klik sahaja.</p>
        <a class="btn btn-gold" href="index.php#senarai">Cari homestay</a>
      </div>
    <?php else: ?>
      <h2 class="h-sub">Akan datang</h2>
      <?php foreach ($upcoming as $b) booking_row($b); ?>
      <?php if (!$upcoming): ?><p class="muted">Tiada tempahan akan datang. <a href="index.php#senarai">Rancang percutian →</a></p><?php endif; ?>
      <?php if ($past): ?>
        <h2 class="h-sub">Sejarah</h2>
        <?php foreach ($past as $b) booking_row($b); ?>
      <?php endif; ?>
    <?php endif; ?>
  </div>
</section>
<?php require_once __DIR__ . '/includes/footer.php'; ?>
