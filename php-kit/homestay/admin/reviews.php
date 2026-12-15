<?php
require_once __DIR__ . '/../config.php';
require_admin();
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['delete_id'])) {
    $pdo->prepare("DELETE FROM reviews WHERE id = ?")->execute([(int)$_POST['delete_id']]);
    flash('Ulasan dipadam.');
    header('Location: reviews.php');
    exit;
}
$rating = (int)($_GET['rating'] ?? 0);
$stmt = $pdo->prepare("SELECT r.*, u.name, h.name homestay FROM reviews r JOIN users u ON u.id = r.user_id
    JOIN homestays h ON h.id = r.homestay_id WHERE (? = 0 OR r.rating = ?) ORDER BY r.created_at DESC LIMIT 60");
$stmt->execute([$rating, $rating]);
$reviews = $stmt->fetchAll();
$dist = $pdo->query("SELECT rating, COUNT(*) FROM reviews GROUP BY rating")->fetchAll(PDO::FETCH_KEY_PAIR);
$totalR = array_sum($dist) ?: 1;

$pageTitle = 'Ulasan Tetamu';
require_once __DIR__ . '/_top.php';
?>
<div class="apanel dist">
  <?php for ($i = 5; $i >= 1; $i--): $n = (int)($dist[$i] ?? 0); ?>
    <a href="?rating=<?= $rating === $i ? 0 : $i ?>" class="dist-row <?= $rating === $i ? 'active' : '' ?>">
      <span><?= $i ?> ★</span><i class="bar"><b style="width:<?= round($n / $totalR * 100) ?>%"></b></i><small><?= $n ?></small>
    </a>
  <?php endfor; ?>
</div>
<div class="rgrid">
  <?php foreach ($reviews as $r): ?>
    <article class="apanel rcard">
      <header>
        <div class="who"><span class="avatar sm"><?= e(initials($r['name'])) ?></span><div><strong><?= e($r['name']) ?></strong><small><?= e($r['homestay']) ?></small></div></div>
        <?= stars($r['rating']) ?>
      </header>
      <p><?= e($r['comment']) ?></p>
      <footer>
        <small class="muted"><?= e(date('d M Y', strtotime($r['created_at']))) ?></small>
        <form method="post" onsubmit="return confirm('Padam ulasan ini?')"><?= csrf_field() ?><input type="hidden" name="delete_id" value="<?= (int)$r['id'] ?>"><button class="act act-no">🗑 Padam</button></form>
      </footer>
    </article>
  <?php endforeach; ?>
</div>
<?php require_once __DIR__ . '/_bottom.php'; ?>
