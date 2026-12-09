<?php
require_once __DIR__ . '/config.php';

$q        = trim($_GET['q'] ?? '');
$state    = trim($_GET['state'] ?? '');
$category = trim($_GET['category'] ?? '');
$guests   = max(0, (int)($_GET['guests'] ?? 0));
$maxPrice = max(0, (int)($_GET['max_price'] ?? 0));
$sort     = $_GET['sort'] ?? 'popular';

$where = ['h.is_active = 1'];
$params = [];
if ($q !== '')        { $where[] = '(h.name LIKE ? OR h.location LIKE ? OR h.description LIKE ?)'; array_push($params, "%$q%", "%$q%", "%$q%"); }
if ($state !== '')    { $where[] = 'h.state = ?'; $params[] = $state; }
if ($category !== '') { $where[] = 'h.category = ?'; $params[] = $category; }
if ($guests > 0)      { $where[] = 'h.max_guests >= ?'; $params[] = $guests; }
if ($maxPrice > 0)    { $where[] = 'h.price_per_night <= ?'; $params[] = $maxPrice; }
$order = [
    'popular'    => 'review_count DESC, rating DESC',
    'rating'     => 'rating DESC, review_count DESC',
    'price_low'  => 'h.price_per_night ASC',
    'price_high' => 'h.price_per_night DESC',
    'newest'     => 'h.id DESC',
][$sort] ?? 'review_count DESC';

$stmt = $pdo->prepare(HOMESTAY_SELECT . ' WHERE ' . implode(' AND ', $where) . " GROUP BY h.id ORDER BY $order");
$stmt->execute($params);
$homestays = $stmt->fetchAll();
$filtering = $q !== '' || $state !== '' || $category !== '' || $guests || $maxPrice;

$featured = $pdo->query(HOMESTAY_SELECT . ' WHERE h.is_active = 1 AND h.is_featured = 1 GROUP BY h.id ORDER BY rating DESC LIMIT 6')->fetchAll();
$states = $pdo->query("SELECT state, COUNT(*) n, MIN(price_per_night) min_price, MIN(image_url) img FROM homestays WHERE is_active = 1 GROUP BY state ORDER BY n DESC, state")->fetchAll();
$categories = $pdo->query("SELECT category, COUNT(*) n FROM homestays WHERE is_active = 1 GROUP BY category ORDER BY n DESC")->fetchAll();
$stats = $pdo->query("SELECT
    (SELECT COUNT(*) FROM homestays WHERE is_active = 1) homestays,
    (SELECT COUNT(DISTINCT state) FROM homestays WHERE is_active = 1) states,
    (SELECT COUNT(*) FROM bookings WHERE status = 'confirmed') stays,
    (SELECT ROUND(AVG(rating),1) FROM reviews) rating")->fetch();
$testimonials = $pdo->query("SELECT r.*, u.name, h.name homestay, h.location FROM reviews r
    JOIN users u ON u.id = r.user_id JOIN homestays h ON h.id = r.homestay_id
    WHERE r.rating = 5 ORDER BY r.created_at DESC LIMIT 6")->fetchAll();

$catIcons = ['Kampung' => '🛖', 'Pantai' => '🏖️', 'Tanah Tinggi' => '⛰️', 'Villa' => '🏰', 'Bandar' => '🌆', 'Chalet' => '🌲'];

$pageTitle = 'Homestay pilihan seluruh Malaysia';
$navTransparent = true;
$bodyClass = 'home';
require_once __DIR__ . '/includes/header.php';

function homestay_card($h, $big = false) { ?>
  <article class="card reveal <?= $big ? 'card-big' : '' ?>">
    <a class="card-media" href="<?= base_url('homestay.php?id=' . (int)$h['id']) ?>">
      <img loading="lazy" src="<?= e(str_replace('w=1200', 'w=700', $h['image_url'])) ?>" alt="<?= e($h['name']) ?>" onerror="this.closest('.card-media').classList.add('noimg')">
      <span class="tag"><?= e($h['category']) ?></span>
      <?php if ($h['is_featured']): ?><span class="tag tag-gold">★ Pilihan</span><?php endif; ?>
    </a>
    <div class="card-body">
      <div class="card-top">
        <span class="loc">📍 <?= e($h['location']) ?></span>
        <?php if ($h['review_count']): ?><span class="rating">★ <?= e(number_format($h['rating'], 1)) ?> <small>(<?= (int)$h['review_count'] ?>)</small></span><?php endif; ?>
      </div>
      <h3><a href="<?= base_url('homestay.php?id=' . (int)$h['id']) ?>"><?= e($h['name']) ?></a></h3>
      <p class="meta"><?= (int)$h['rooms'] ?> bilik · <?= (int)$h['max_guests'] ?> tetamu</p>
      <div class="card-foot">
        <span class="price"><?= rm($h['price_per_night']) ?><small> / malam</small></span>
        <a class="btn btn-sm" href="<?= base_url('homestay.php?id=' . (int)$h['id']) ?>">Tempah</a>
      </div>
    </div>
  </article>
<?php }
?>

<section class="hero">
  <div class="hero-bg" style="background-image:url('https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=2000&q=80&auto=format&fit=crop')"></div>
  <div class="hero-shade"></div>
  <div class="container hero-inner">
    <span class="eyebrow reveal">✦ Lebih <?= (int)$stats['homestays'] ?> homestay terpilih di <?= (int)$stats['states'] ?> negeri</span>
    <h1 class="reveal">Rasai <em>Malaysia</em><br>dari pintu rumah yang istimewa.</h1>
    <p class="lead reveal">Rumah kampung warisan, chalet tepi laut dan villa di puncak bukit. Tempah dalam beberapa saat, terus dengan tuan rumah.</p>

    <form class="searchbar reveal" action="<?= base_url('index.php') ?>#senarai" method="get">
      <label>
        <span>Destinasi</span>
        <input type="text" name="q" placeholder="Langkawi, Cameron, Melaka..." value="<?= e($q) ?>" list="destList">
      </label>
      <label>
        <span>Negeri</span>
        <select name="state">
          <option value="">Semua negeri</option>
          <?php foreach ($states as $s): ?><option <?= $state === $s['state'] ? 'selected' : '' ?>><?= e($s['state']) ?></option><?php endforeach; ?>
        </select>
      </label>
      <label>
        <span>Tetamu</span>
        <select name="guests">
          <option value="">Berapa orang?</option>
          <?php foreach ([2, 4, 6, 8, 10, 12] as $g): ?><option value="<?= $g ?>" <?= $guests === $g ? 'selected' : '' ?>><?= $g ?>+ orang</option><?php endforeach; ?>
        </select>
      </label>
      <button class="btn btn-gold btn-lg" type="submit">🔍 Cari</button>
      <datalist id="destList"><?php foreach ($states as $s): ?><option value="<?= e($s['state']) ?>"><?php endforeach; ?></datalist>
    </form>

    <div class="hero-stats reveal">
      <div><b data-count="<?= (int)$stats['homestays'] ?>">0</b><span>Homestay</span></div>
      <div><b data-count="<?= (int)$stats['stays'] ?>">0</b><span>Penginapan berjaya</span></div>
      <div><b><?= e($stats['rating']) ?>★</b><span>Purata ulasan</span></div>
    </div>
  </div>
  <a href="#kategori" class="scroll-cue" aria-label="Skrol ke bawah"><span></span></a>
</section>

<section class="section" id="kategori">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow dark">Pilih gaya percutian</span>
      <h2>Setiap jiwa ada <em>teratak</em>nya</h2>
    </div>
    <div class="cats">
      <?php foreach ($categories as $c): ?>
        <a class="cat reveal <?= $category === $c['category'] ? 'active' : '' ?>" href="<?= base_url('index.php?category=' . urlencode($c['category'])) ?>#senarai">
          <span class="cat-icon"><?= $catIcons[$c['category']] ?? '🏡' ?></span>
          <strong><?= e($c['category']) ?></strong>
          <small><?= (int)$c['n'] ?> pilihan</small>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<?php if ($featured): ?>
<section class="section section-dark">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow">Koleksi eksklusif</span>
      <h2>Pilihan <em>editor</em> musim ini</h2>
      <p>Diinap, dinilai dan disayangi. Enam kediaman yang membuatkan tetamu kembali lagi.</p>
    </div>
    <div class="featured">
      <?php foreach ($featured as $i => $h): ?>
        <a class="feat reveal <?= $i === 0 ? 'feat-xl' : '' ?>" href="<?= base_url('homestay.php?id=' . (int)$h['id']) ?>">
          <img loading="lazy" src="<?= e($h['image_url']) ?>" alt="<?= e($h['name']) ?>">
          <div class="feat-info">
            <span class="tag tag-gold">★ <?= e(number_format($h['rating'], 1)) ?> · <?= e($h['category']) ?></span>
            <h3><?= e($h['name']) ?></h3>
            <p>📍 <?= e($h['location']) ?> · dari <?= rm($h['price_per_night']) ?>/malam</p>
          </div>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>
<?php endif; ?>

<section class="section" id="senarai">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow dark"><?= $filtering ? 'Hasil carian' : 'Semua homestay' ?></span>
      <h2><?= count($homestays) ?> tempat menanti <em>anda</em></h2>
    </div>

    <form class="filters reveal" method="get" action="<?= base_url('index.php') ?>#senarai">
      <input type="search" name="q" placeholder="Cari nama atau lokasi..." value="<?= e($q) ?>">
      <select name="state"><option value="">Semua negeri</option><?php foreach ($states as $s): ?><option <?= $state === $s['state'] ? 'selected' : '' ?>><?= e($s['state']) ?></option><?php endforeach; ?></select>
      <select name="category"><option value="">Semua kategori</option><?php foreach ($categories as $c): ?><option <?= $category === $c['category'] ? 'selected' : '' ?>><?= e($c['category']) ?></option><?php endforeach; ?></select>
      <select name="max_price">
        <option value="">Semua harga</option>
        <?php foreach ([150, 200, 300, 400] as $p): ?><option value="<?= $p ?>" <?= $maxPrice === $p ? 'selected' : '' ?>>Bawah RM<?= $p ?></option><?php endforeach; ?>
      </select>
      <select name="sort">
        <?php foreach (['popular' => 'Paling popular', 'rating' => 'Rating tertinggi', 'price_low' => 'Harga: rendah ke tinggi', 'price_high' => 'Harga: tinggi ke rendah', 'newest' => 'Terbaru'] as $k => $v): ?>
          <option value="<?= $k ?>" <?= $sort === $k ? 'selected' : '' ?>><?= $v ?></option>
        <?php endforeach; ?>
      </select>
      <input type="hidden" name="guests" value="<?= $guests ?: '' ?>">
      <button class="btn" type="submit">Tapis</button>
      <?php if ($filtering): ?><a class="btn btn-ghost-dark" href="<?= base_url('index.php') ?>#senarai">Set semula</a><?php endif; ?>
    </form>

    <div class="grid">
      <?php foreach ($homestays as $h) homestay_card($h); ?>
    </div>
    <?php if (!$homestays): ?>
      <div class="empty reveal">
        <div class="empty-icon">🧭</div>
        <h3>Tiada homestay sepadan</h3>
        <p>Cuba longgarkan penapis, atau tanya Mak Teh di butang chat untuk cadangan.</p>
        <a class="btn" href="<?= base_url('index.php') ?>#senarai">Lihat semua</a>
      </div>
    <?php endif; ?>
  </div>
</section>

<section class="section section-cream" id="destinasi">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow dark">Jelajah negeri</span>
      <h2>Dari <em>Perlis</em> ke <em>Sabah</em></h2>
    </div>
    <div class="dests">
      <?php foreach ($states as $s): ?>
        <a class="dest reveal" href="<?= base_url('index.php?state=' . urlencode($s['state'])) ?>#senarai">
          <img loading="lazy" src="<?= e(str_replace('w=1200', 'w=600', $s['img'])) ?>" alt="">
          <div><strong><?= e($s['state']) ?></strong><small><?= (int)$s['n'] ?> homestay · dari <?= rm($s['min_price']) ?></small></div>
        </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head reveal">
      <span class="eyebrow dark">Kata tetamu</span>
      <h2>Kenangan yang <em>dibawa pulang</em></h2>
    </div>
    <div class="testis">
      <?php foreach ($testimonials as $t): ?>
        <figure class="testi reveal">
          <?= stars($t['rating']) ?>
          <blockquote>“<?= e($t['comment']) ?>”</blockquote>
          <figcaption>
            <span class="avatar"><?= e(initials($t['name'])) ?></span>
            <span><strong><?= e($t['name']) ?></strong><small>Menginap di <?= e($t['homestay']) ?></small></span>
          </figcaption>
        </figure>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="why">
      <div class="why-item reveal"><span>🔒</span><h4>Tempahan selamat</h4><p>Tiada pertindihan tarikh. Sistem menyemak kekosongan secara masa nyata.</p></div>
      <div class="why-item reveal"><span>⚡</span><h4>Sah dalam masa singkat</h4><p>Tuan rumah mengesahkan tempahan anda terus melalui panel admin.</p></div>
      <div class="why-item reveal"><span>💬</span><h4>Mak Teh sedia membantu</h4><p>Pembantu chat yang kenal setiap homestay, 24 jam sehari.</p></div>
      <div class="why-item reveal"><span>📱</span><h4>Pasang sebagai app</h4><p>Simpan di skrin utama telefon dan buka walaupun talian lemah.</p></div>
    </div>
  </div>
</section>

<section class="cta">
  <div class="container cta-inner reveal">
    <div>
      <h2>Bawa <em>Teratak</em> dalam poket anda</h2>
      <p>Pasang app kami untuk akses pantas, notifikasi tempahan dan mod luar talian.</p>
    </div>
    <div class="cta-actions">
      <button class="btn btn-gold btn-lg" data-install>📲 Pasang App Percuma</button>
      <?php if (!is_logged_in()): ?><a class="btn btn-ghost btn-lg" href="<?= base_url('register.php') ?>">Daftar Akaun</a><?php endif; ?>
    </div>
  </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
