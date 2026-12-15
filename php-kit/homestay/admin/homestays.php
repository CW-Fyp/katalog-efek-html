<?php
require_once __DIR__ . '/../config.php';
require_admin();

$CATEGORIES = ['Kampung', 'Pantai', 'Tanah Tinggi', 'Villa', 'Bandar', 'Chalet'];
$STATES = ['Johor', 'Kedah', 'Kelantan', 'Kuala Lumpur', 'Labuan', 'Melaka', 'Negeri Sembilan', 'Pahang', 'Perak', 'Perlis',
    'Pulau Pinang', 'Putrajaya', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu'];
$AMENITIES = ['WiFi', 'Penghawa dingin', 'Dapur', 'Parkir', 'Kolam renang', 'BBQ', 'Mesin basuh', 'TV', 'Surau berdekatan',
    'Sarapan', 'Pemandangan laut', 'Pemandangan gunung', 'Pendiang api', 'Jakuzi', 'Kanak-kanak mesra', 'Haiwan dibenarkan'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_POST['delete_id'])) {
        $pdo->prepare("DELETE FROM homestays WHERE id = ?")->execute([(int)$_POST['delete_id']]);
        flash('Homestay dipadam.');
    } elseif (isset($_POST['toggle_id'])) {
        $pdo->prepare("UPDATE homestays SET is_active = 1 - is_active WHERE id = ?")->execute([(int)$_POST['toggle_id']]);
        flash('Status paparan dikemas kini.');
    } else {
        $gallery = implode('|', array_filter(array_map('trim', preg_split('/\R/', $_POST['gallery'] ?? ''))));
        $amen = implode(',', array_intersect($AMENITIES, (array)($_POST['amenities'] ?? [])));
        $state = in_array($_POST['state'] ?? '', $STATES, true) ? $_POST['state'] : '';
        $cat = in_array($_POST['category'] ?? '', $CATEGORIES, true) ? $_POST['category'] : 'Kampung';
        $data = [
            trim($_POST['name'] ?? ''),
            trim($_POST['location'] ?? ''),
            $state, $cat,
            trim($_POST['description'] ?? ''),
            $amen,
            (float)($_POST['price_per_night'] ?? 0),
            max(1, (int)($_POST['max_guests'] ?? 1)),
            max(1, (int)($_POST['rooms'] ?? 1)),
            trim($_POST['image_url'] ?? '') ?: null,
            $gallery,
            isset($_POST['is_featured']) ? 1 : 0,
            isset($_POST['is_active']) ? 1 : 0,
        ];
        if ($data[0] === '' || $data[1] === '' || $state === '' || $data[6] <= 0) {
            flash('Nama, lokasi, negeri dan harga wajib diisi.', 'error');
            header('Location: homestays.php' . (!empty($_POST['id']) ? '?edit=' . (int)$_POST['id'] : '?new=1'));
            exit;
        } elseif (!empty($_POST['id'])) {
            $data[] = (int)$_POST['id'];
            $pdo->prepare("UPDATE homestays SET name=?, location=?, state=?, category=?, description=?, amenities=?, price_per_night=?, max_guests=?, rooms=?, image_url=?, gallery=?, is_featured=?, is_active=? WHERE id=?")->execute($data);
            flash('Homestay dikemas kini.');
        } else {
            $pdo->prepare("INSERT INTO homestays (name, location, state, category, description, amenities, price_per_night, max_guests, rooms, image_url, gallery, is_featured, is_active) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)")->execute($data);
            flash('Homestay baharu ditambah.');
        }
    }
    header('Location: homestays.php');
    exit;
}

$edit = null;
if (isset($_GET['edit'])) {
    $stmt = $pdo->prepare("SELECT * FROM homestays WHERE id = ?");
    $stmt->execute([(int)$_GET['edit']]);
    $edit = $stmt->fetch();
}
$showForm = $edit || isset($_GET['new']);
$q = trim($_GET['q'] ?? '');
$stmt = $pdo->prepare("SELECT h.*, COALESCE(ROUND(AVG(r.rating),1),0) rating, COUNT(DISTINCT r.id) reviews,
    (SELECT COUNT(*) FROM bookings b WHERE b.homestay_id = h.id AND b.status = 'confirmed') stays
    FROM homestays h LEFT JOIN reviews r ON r.homestay_id = h.id
    WHERE (? = '' OR h.name LIKE ? OR h.location LIKE ?) GROUP BY h.id ORDER BY h.id DESC");
$stmt->execute([$q, "%$q%", "%$q%"]);
$homestays = $stmt->fetchAll();
$edAmen = $edit ? explode(',', (string)$edit['amenities']) : ['WiFi', 'Dapur', 'Parkir'];

$pageTitle = 'Urus Homestay';
require_once __DIR__ . '/_top.php';
?>
<form class="toolbar" method="get">
  <input type="search" name="q" value="<?= e($q) ?>" placeholder="Cari nama atau lokasi homestay...">
  <button class="btn btn-sm">Cari</button>
  <a class="btn btn-sm btn-gold" href="?new=1">＋ Tambah Homestay</a>
</form>

<?php if ($showForm): ?>
<section class="apanel form-panel">
  <header><h2><?= $edit ? 'Kemas kini: ' . e($edit['name']) : 'Tambah homestay baharu' ?></h2><a href="homestays.php">✕ Tutup</a></header>
  <form method="post" class="aform"><?= csrf_field() ?>
    <input type="hidden" name="id" value="<?= e($edit['id'] ?? '') ?>">
    <label class="span-2">Nama homestay<input type="text" name="name" required value="<?= e($edit['name'] ?? '') ?>"></label>
    <label>Kategori<select name="category"><?php foreach ($CATEGORIES as $c): ?><option <?= ($edit['category'] ?? '') === $c ? 'selected' : '' ?>><?= $c ?></option><?php endforeach; ?></select></label>
    <label>Negeri<select name="state" required><option value="">Pilih negeri</option><?php foreach ($STATES as $st): ?><option <?= ($edit['state'] ?? '') === $st ? 'selected' : '' ?>><?= $st ?></option><?php endforeach; ?></select></label>
    <label class="span-2">Lokasi penuh<input type="text" name="location" required placeholder="Contoh: Langkawi, Kedah" value="<?= e($edit['location'] ?? '') ?>"></label>
    <label>Harga / malam (RM)<input type="number" step="0.01" min="1" name="price_per_night" required value="<?= e($edit['price_per_night'] ?? '') ?>"></label>
    <label>Bilik<input type="number" min="1" name="rooms" value="<?= e($edit['rooms'] ?? 2) ?>"></label>
    <label>Maks tetamu<input type="number" min="1" name="max_guests" value="<?= e($edit['max_guests'] ?? 4) ?>"></label>
    <label>URL gambar utama<input type="url" name="image_url" value="<?= e($edit['image_url'] ?? '') ?>"></label>
    <label class="span-4">Penerangan<textarea name="description" rows="3"><?= e($edit['description'] ?? '') ?></textarea></label>
    <fieldset class="span-4"><legend>Kemudahan</legend>
      <div class="checks"><?php foreach ($AMENITIES as $a): ?><label><input type="checkbox" name="amenities[]" value="<?= e($a) ?>" <?= in_array($a, $edAmen, true) ? 'checked' : '' ?>> <?= e($a) ?></label><?php endforeach; ?></div>
    </fieldset>
    <label class="span-4">Galeri (satu URL gambar setiap baris)<textarea name="gallery" rows="3"><?= e(str_replace('|', "\n", $edit['gallery'] ?? '')) ?></textarea></label>
    <div class="span-4 switches">
      <label><input type="checkbox" name="is_active" <?= ($edit['is_active'] ?? 1) ? 'checked' : '' ?>> Aktif (dipaparkan)</label>
      <label><input type="checkbox" name="is_featured" <?= ($edit['is_featured'] ?? 0) ? 'checked' : '' ?>> ★ Pilihan editor</label>
      <button class="btn btn-gold" type="submit"><?= $edit ? 'Simpan perubahan' : 'Tambah homestay' ?></button>
    </div>
  </form>
</section>
<?php endif; ?>

<div class="hgrid">
  <?php foreach ($homestays as $h): ?>
    <article class="hcard <?= $h['is_active'] ? '' : 'off' ?>">
      <div class="hcard-img">
        <img loading="lazy" src="<?= e(str_replace('w=1200', 'w=500', (string)$h['image_url'])) ?>" alt="">
        <span class="tag"><?= e($h['category']) ?></span>
        <?php if ($h['is_featured']): ?><span class="tag tag-gold">★</span><?php endif; ?>
        <?php if (!$h['is_active']): ?><span class="tag tag-off">Tersembunyi</span><?php endif; ?>
      </div>
      <div class="hcard-body">
        <strong><?= e($h['name']) ?></strong>
        <small>📍 <?= e($h['location']) ?></small>
        <div class="hcard-stats">
          <span><?= rm($h['price_per_night']) ?>/mlm</span>
          <span>★ <?= e($h['rating'] ?: '–') ?> (<?= (int)$h['reviews'] ?>)</span>
          <span><?= (int)$h['stays'] ?> inap</span>
        </div>
        <div class="hcard-actions">
          <a class="act act-mid" href="?edit=<?= (int)$h['id'] ?>">✎ Edit</a>
          <form method="post"><?= csrf_field() ?><input type="hidden" name="toggle_id" value="<?= (int)$h['id'] ?>"><button class="act"><?= $h['is_active'] ? '🙈 Sorok' : '👁 Papar' ?></button></form>
          <form method="post" onsubmit="return confirm('Padam homestay ini? Semua tempahan dan ulasannya juga akan dipadam.')"><?= csrf_field() ?><input type="hidden" name="delete_id" value="<?= (int)$h['id'] ?>"><button class="act act-no">🗑</button></form>
        </div>
      </div>
    </article>
  <?php endforeach; ?>
</div>
<?php require_once __DIR__ . '/_bottom.php'; ?>
