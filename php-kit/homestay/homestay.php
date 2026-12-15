<?php
require_once __DIR__ . '/config.php';

$id = (int)($_GET['id'] ?? 0);
$stmt = $pdo->prepare(HOMESTAY_SELECT . " WHERE h.id = ? AND h.is_active = 1 GROUP BY h.id");
$stmt->execute([$id]);
$h = $stmt->fetch();
if (!$h) { http_response_code(404); $pageTitle = 'Tidak dijumpai'; require __DIR__ . '/includes/header.php';
    echo '<section class="section"><div class="container empty"><div class="empty-icon">🏚️</div><h3>Homestay tidak dijumpai</h3><a class="btn" href="index.php">Kembali</a></div></section>';
    require __DIR__ . '/includes/footer.php'; exit; }

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'review') {
    require_login();
    $rating = (int)($_POST['rating'] ?? 0);
    $comment = trim($_POST['comment'] ?? '');
    $stayed = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE user_id = ? AND homestay_id = ? AND status = 'confirmed' AND check_out <= CURDATE()");
    $stayed->execute([current_user()['id'], $id]);
    if ($rating < 1 || $rating > 5 || $comment === '') {
        flash('Sila beri rating dan ulasan.', 'error');
    } elseif (!$stayed->fetchColumn()) {
        flash('Hanya tetamu yang pernah menginap boleh memberi ulasan.', 'error');
    } else {
        $pdo->prepare("INSERT INTO reviews (user_id, homestay_id, rating, comment) VALUES (?,?,?,?)")
            ->execute([current_user()['id'], $id, $rating, mb_substr($comment, 0, 1000)]);
        flash('Terima kasih atas ulasan anda!');
    }
    header('Location: homestay.php?id=' . $id . '#ulasan');
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST' && ($_POST['action'] ?? '') === 'book') {
    require_login();
    $check_in  = $_POST['check_in'] ?? '';
    $check_out = $_POST['check_out'] ?? '';
    $guests    = (int)($_POST['guests'] ?? 1);
    $notes     = trim($_POST['notes'] ?? '');

    $in  = DateTime::createFromFormat('!Y-m-d', $check_in);
    $out = DateTime::createFromFormat('!Y-m-d', $check_out);
    $today = new DateTime('today');

    if (!$in || !$out) {
        $error = 'Sila pilih tarikh yang sah.';
    } elseif ($in < $today) {
        $error = 'Tarikh daftar masuk tidak boleh sebelum hari ini.';
    } elseif ($out <= $in) {
        $error = 'Tarikh daftar keluar mesti selepas tarikh daftar masuk.';
    } elseif ($guests < 1 || $guests > $h['max_guests']) {
        $error = 'Bilangan tetamu mesti antara 1 hingga ' . $h['max_guests'] . '.';
    } else {
        // Semak pertindihan tarikh dengan tempahan lain yang belum dibatalkan
        $chk = $pdo->prepare("SELECT COUNT(*) FROM bookings
            WHERE homestay_id = ? AND status <> 'cancelled' AND check_in < ? AND check_out > ?");
        $chk->execute([$id, $check_out, $check_in]);
        if ($chk->fetchColumn() > 0) {
            $error = 'Maaf, homestay ini sudah ditempah untuk sebahagian tarikh tersebut. Sila pilih tarikh lain.';
        } else {
            $nights = $in->diff($out)->days;
            $total = $nights * $h['price_per_night'];
            $ins = $pdo->prepare("INSERT INTO bookings (user_id, homestay_id, check_in, check_out, guests, total_price, notes)
                VALUES (?, ?, ?, ?, ?, ?, ?)");
            $ins->execute([current_user()['id'], $id, $check_in, $check_out, $guests, $total, $notes]);
            flash("Tempahan berjaya dihantar! $nights malam, " . rm($total) . ". Menunggu pengesahan tuan rumah.");
            header('Location: my_bookings.php');
            exit;
        }
    }
}

$booked = $pdo->prepare("SELECT check_in, check_out FROM bookings
    WHERE homestay_id = ? AND status <> 'cancelled' AND check_out >= CURDATE() ORDER BY check_in LIMIT 8");
$booked->execute([$id]);
$bookedDates = $booked->fetchAll();

$reviews = $pdo->prepare("SELECT r.*, u.name FROM reviews r JOIN users u ON u.id = r.user_id WHERE r.homestay_id = ? ORDER BY r.created_at DESC LIMIT 12");
$reviews->execute([$id]);
$reviews = $reviews->fetchAll();

$canReview = false;
if (is_logged_in()) {
    $c = $pdo->prepare("SELECT COUNT(*) FROM bookings WHERE user_id = ? AND homestay_id = ? AND status = 'confirmed' AND check_out <= CURDATE()");
    $c->execute([current_user()['id'], $id]);
    $canReview = $c->fetchColumn() > 0;
}

$similar = $pdo->prepare(HOMESTAY_SELECT . " WHERE h.is_active = 1 AND h.id <> ? AND (h.state = ? OR h.category = ?) GROUP BY h.id ORDER BY h.state = ? DESC, rating DESC LIMIT 3");
$similar->execute([$id, $h['state'], $h['category'], $h['state']]);
$similar = $similar->fetchAll();

$gallery = array_values(array_filter(array_merge([$h['image_url']], explode('|', (string)$h['gallery']))));
$amenities = array_filter(array_map('trim', explode(',', (string)$h['amenities'])));
$amenIcons = ['WiFi' => '📶', 'Penghawa dingin' => '❄️', 'Dapur' => '🍳', 'Parkir' => '🚗', 'Kolam renang' => '🏊', 'BBQ' => '🔥',
    'Mesin basuh' => '🧺', 'TV' => '📺', 'Surau berdekatan' => '🕌', 'Sarapan' => '🥐', 'Pemandangan laut' => '🌊',
    'Pemandangan gunung' => '🏔️', 'Pendiang api' => '🪵', 'Jakuzi' => '🛁', 'Kanak-kanak mesra' => '🧸', 'Haiwan dibenarkan' => '🐾'];

$pageTitle = $h['name'];
require_once __DIR__ . '/includes/header.php';
?>
<section class="detail-head">
  <div class="container">
    <nav class="crumbs"><a href="index.php">Utama</a> / <a href="index.php?state=<?= urlencode($h['state']) ?>#senarai"><?= e($h['state']) ?></a> / <span><?= e($h['name']) ?></span></nav>
    <div class="detail-title">
      <div>
        <span class="tag tag-soft"><?= e($h['category']) ?></span>
        <?php if ($h['is_featured']): ?><span class="tag tag-gold">★ Pilihan Editor</span><?php endif; ?>
        <h1><?= e($h['name']) ?></h1>
        <p class="muted">📍 <?= e($h['location']) ?> &nbsp;·&nbsp;
          <?php if ($h['review_count']): ?><?= stars($h['rating']) ?> <strong><?= e(number_format($h['rating'], 1)) ?></strong> (<?= (int)$h['review_count'] ?> ulasan)<?php else: ?>Belum ada ulasan<?php endif; ?></p>
      </div>
      <button class="btn btn-ghost-dark btn-sm" data-share>🔗 Kongsi</button>
    </div>

    <div class="gallery">
      <?php foreach (array_slice($gallery, 0, 5) as $i => $g): ?>
        <button class="g-item <?= $i === 0 ? 'g-main' : '' ?>" data-lightbox="<?= e($g) ?>" aria-label="Besarkan gambar <?= $i + 1 ?>">
          <img src="<?= e($i === 0 ? $g : str_replace('w=1200', 'w=600', $g)) ?>" alt="" <?= $i ? 'loading="lazy"' : '' ?>>
        </button>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section section-tight">
  <div class="container detail">
    <div class="detail-main">
      <div class="facts">
        <div><span>🛏️</span><strong><?= (int)$h['rooms'] ?></strong><small>Bilik tidur</small></div>
        <div><span>👨‍👩‍👧‍👦</span><strong><?= (int)$h['max_guests'] ?></strong><small>Tetamu maks</small></div>
        <div><span>🕒</span><strong>3 PTG</strong><small>Daftar masuk</small></div>
        <div><span>🕛</span><strong>12 TGH</strong><small>Daftar keluar</small></div>
      </div>

      <h2>Tentang tempat ini</h2>
      <p class="prose"><?= nl2br(e($h['description'])) ?></p>
      <p class="prose">Tuan rumah kami menyambut setiap tetamu dengan mesra dan sedia membantu dengan cadangan makanan tempatan, aktiviti serta lokasi menarik di sekitar <?= e(explode(',', $h['location'])[0]) ?>.</p>

      <h2>Kemudahan</h2>
      <div class="amenities">
        <?php foreach ($amenities as $a): ?><span><?= $amenIcons[$a] ?? '✓' ?> <?= e($a) ?></span><?php endforeach; ?>
      </div>

      <?php if ($bookedDates): ?>
      <h2>Tarikh yang sudah ditempah</h2>
      <div class="booked">
        <?php foreach ($bookedDates as $b): ?>
          <span><?= e(date('d M', strtotime($b['check_in']))) ?> – <?= e(date('d M Y', strtotime($b['check_out']))) ?></span>
        <?php endforeach; ?>
      </div>
      <?php endif; ?>

      <h2 id="ulasan">Ulasan tetamu <?php if ($h['review_count']): ?><small class="muted">★ <?= e(number_format($h['rating'], 1)) ?> · <?= (int)$h['review_count'] ?> ulasan</small><?php endif; ?></h2>
      <?php if ($canReview): ?>
        <form method="post" class="review-form"><?= csrf_field() ?>
          <input type="hidden" name="action" value="review">
          <div class="star-input" role="radiogroup" aria-label="Rating">
            <?php for ($i = 5; $i >= 1; $i--): ?>
              <input type="radio" name="rating" id="r<?= $i ?>" value="<?= $i ?>" <?= $i === 5 ? 'checked' : '' ?>><label for="r<?= $i ?>" title="<?= $i ?> bintang">★</label>
            <?php endfor; ?>
          </div>
          <textarea name="comment" rows="3" placeholder="Kongsi pengalaman anda menginap di sini..." required></textarea>
          <button class="btn btn-sm">Hantar ulasan</button>
        </form>
      <?php endif; ?>
      <div class="reviews">
        <?php foreach ($reviews as $r): ?>
          <div class="review">
            <span class="avatar"><?= e(initials($r['name'])) ?></span>
            <div>
              <strong><?= e($r['name']) ?></strong> <?= stars($r['rating']) ?>
              <small class="muted"><?= e(date('d M Y', strtotime($r['created_at']))) ?></small>
              <p><?= e($r['comment']) ?></p>
            </div>
          </div>
        <?php endforeach; ?>
        <?php if (!$reviews): ?><p class="muted">Jadilah yang pertama memberi ulasan selepas menginap.</p><?php endif; ?>
      </div>
    </div>

    <aside class="book-card" id="tempah">
      <div class="book-price"><strong><?= rm($h['price_per_night']) ?></strong> / malam
        <?php if ($h['review_count']): ?><span class="rating">★ <?= e(number_format($h['rating'], 1)) ?></span><?php endif; ?></div>
      <?php if ($error): ?><div class="alert alert-error"><?= e($error) ?></div><?php endif; ?>
      <?php if (is_logged_in()): ?>
      <form method="post" id="bookForm" data-price="<?= (float)$h['price_per_night'] ?><?= csrf_field() ?>">
        <input type="hidden" name="action" value="book">
        <div class="date-pair">
          <label>Daftar masuk<input type="date" name="check_in" min="<?= date('Y-m-d') ?>" required value="<?= e($_POST['check_in'] ?? '') ?>"></label>
          <label>Daftar keluar<input type="date" name="check_out" min="<?= date('Y-m-d', strtotime('+1 day')) ?>" required value="<?= e($_POST['check_out'] ?? '') ?>"></label>
        </div>
        <label>Tetamu<input type="number" name="guests" min="1" max="<?= (int)$h['max_guests'] ?>" value="<?= e($_POST['guests'] ?? 2) ?>" required></label>
        <label>Catatan untuk tuan rumah<textarea name="notes" rows="2" placeholder="Contoh: tiba lewat malam"><?= e($_POST['notes'] ?? '') ?></textarea></label>
        <div class="summary" id="bookSummary" hidden>
          <div><span id="sumLine"></span><span id="sumSub"></span></div>
          <div><span>Yuran pembersihan</span><span>Percuma</span></div>
          <div class="total"><span>Jumlah</span><span id="sumTotal"></span></div>
        </div>
        <button type="submit" class="btn btn-gold btn-block btn-lg">Tempah Sekarang</button>
        <p class="tiny muted">Anda belum dicaj. Tuan rumah akan sahkan tempahan.</p>
      </form>
      <?php else: ?>
        <p>Log masuk untuk menempah homestay ini.</p>
        <a class="btn btn-gold btn-block" href="login.php?next=<?= urlencode($_SERVER['REQUEST_URI']) ?>">Log Masuk untuk Tempah</a>
        <a class="btn btn-ghost-dark btn-block" href="register.php">Daftar Akaun Baharu</a>
      <?php endif; ?>
      <a class="wa" href="https://wa.me/<?= APP_WHATSAPP ?>?text=<?= urlencode('Salam, saya berminat dengan ' . $h['name']) ?>" target="_blank" rel="noopener">💬 Tanya tuan rumah di WhatsApp</a>
    </aside>
  </div>
</section>

<?php if ($similar): ?>
<section class="section section-cream">
  <div class="container">
    <div class="section-head"><h2>Anda mungkin juga <em>suka</em></h2></div>
    <div class="grid grid-3">
      <?php foreach ($similar as $s): ?>
        <article class="card reveal">
          <a class="card-media" href="homestay.php?id=<?= (int)$s['id'] ?>"><img loading="lazy" src="<?= e(str_replace('w=1200', 'w=700', $s['image_url'])) ?>" alt=""><span class="tag"><?= e($s['category']) ?></span></a>
          <div class="card-body">
            <div class="card-top"><span class="loc">📍 <?= e($s['location']) ?></span><?php if ($s['review_count']): ?><span class="rating">★ <?= e(number_format($s['rating'], 1)) ?></span><?php endif; ?></div>
            <h3><a href="homestay.php?id=<?= (int)$s['id'] ?>"><?= e($s['name']) ?></a></h3>
            <div class="card-foot"><span class="price"><?= rm($s['price_per_night']) ?><small> / malam</small></span><a class="btn btn-sm" href="homestay.php?id=<?= (int)$s['id'] ?>">Lihat</a></div>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </div>
</section>
<?php endif; ?>

<div class="lightbox" id="lightbox" hidden><button aria-label="Tutup">✕</button><img alt=""></div>
<?php require_once __DIR__ . '/includes/footer.php'; ?>
