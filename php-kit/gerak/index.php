<?php
declare(strict_types=1);
require __DIR__ . '/lib/asas.php';
if (!is_file(__DIR__ . '/config.php')) { header('Location: pasang.php'); exit; }
$u = saya();
if (!$u) { header('Location: login.php'); exit; }
$v = fn(string $f) => $f . '?v=' . filemtime(__DIR__ . '/' . $f); // elak cache lama lepas kemas kini
$tajuk = 'Pusat Kawalan';
require __DIR__ . '/header.php';
?>
<a class="skip" href="#main">Terus ke kandungan</a>
<aside class="rail" id="rail"></aside>
<div class="wrap">
  <header class="top" id="top"></header>
  <main id="main" tabindex="-1"><p class="muat">Memuatkan…</p></main>
</div>
<nav class="tabs" id="tabs" aria-label="Menu utama"></nav>
<dialog id="dlg"></dialog>
<div id="toasts" role="status" aria-live="polite"></div>
<noscript>Halaman ini perlukan JavaScript.</noscript>
<?php foreach (['vendor/three.min.js', 'js/config.js', 'js/icons.js', 'js/sim.js', 'js/map3d.js', 'js/ui.js', 'js/app.js', 'js/pages/pusat.js', 'js/pages/peta.js', 'js/pages/pesanan.js', 'js/pages/rider.js', 'js/pages/hab.js', 'js/pages/pelanggan.js', 'js/pages/analitik.js', 'js/pages/bayaran.js', 'js/pages/tetapan.js', 'js/osm.js', 'js/api.js'] as $f): ?>
<script src="<?= $v($f) ?>"></script>
<?php endforeach; ?>
<?php require __DIR__ . '/footer.php'; ?>
