<?php
$pageTitle = 'Produk';
$pageDesc  = 'Senarai mesin pengisian, pengedap, pelabel dan pembungkus.';
require __DIR__ . '/includes/header.php';

// Tapis ikut jenis: produk.php?jenis=PENGEDAP
$jenisList = array_values(array_unique(array_column(PRODUK, 'jenis')));
$pilih     = $_GET['jenis'] ?? '';
$senarai   = in_array($pilih, $jenisList, true)
    ? array_filter(PRODUK, fn($p) => $p['jenis'] === $pilih)
    : PRODUK;
?>
<section class="page-head"><div class="w"><span class="kick">PRODUK</span><h1>Semua mesin</h1><p>Setiap mesin boleh disesuaikan ikut saiz produk, kelajuan dan bahan pembungkusan kilang anda.</p>
<p style="margin-top:16px;display:flex;gap:8px;flex-wrap:wrap">
  <a class="btn <?= $pilih === '' ? 'p' : 'o' ?>" href="produk.php">Semua</a>
  <?php foreach ($jenisList as $j): ?><a class="btn <?= $pilih === $j ? 'p' : 'o' ?>" href="produk.php?jenis=<?= urlencode($j) ?>"><?= e($j) ?></a><?php endforeach; ?>
</p></div></section>

<section><div class="w">
<div class="prod">
<?php foreach ($senarai as $p): ?>
  <div class="pc rv"><div class="im"><?= e($p['ikon']) ?></div><div class="tx"><small><?= e($p['jenis']) ?></small><h3><?= e($p['nama']) ?></h3><ul><?php foreach ($p['ciri'] as $c): ?><li><?= e($c) ?></li><?php endforeach; ?></ul><a href="hubungi.php?mesin=<?= urlencode($p['nama']) ?>">Minta sebut harga →</a></div></div>
<?php endforeach; ?>
</div>
</div></section>
<?php require __DIR__ . '/includes/footer.php'; ?>
