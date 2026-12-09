<?php
require __DIR__ . '/includes/header.php';
?>
<section class="hero"><div class="bg"></div><div class="in"><small>MASAKAN MELAYU WARISAN · SEJAK 1998</small><h1>Rasa kampung,<br><em>suasana</em> kota.</h1><p>Gulai dimasak perlahan atas dapur kayu, sambal dikisar setiap pagi, nasi dari padi tempatan.</p><a class="btn p" href="menu.php">Lihat menu</a><a class="btn o" href="tempah.php">Tempah meja</a></div></section>

<section id="kisah" class="w"><div class="about"><div class="pic rv">👵🏽</div><div class="rv"><span class="kicker">KISAH KAMI</span><h2>Resipi Mak Tok yang tak pernah berubah</h2><p>Bermula sebagai gerai kecil di tepi sawah, Dapur Serai kini menghidangkan resipi tiga generasi. Rempah ditumbuk sendiri, santan diperah segar, dan setiap lauk dimasak dalam kuantiti kecil supaya rasanya kekal.</p><p>Kami percaya makanan yang baik perlukan masa. Sebab itu gulai kawah kami dimasak lima jam.</p><span class="sig">— Keluarga Serai</span></div></div></section>

<section id="menu" class="w" style="text-align:center"><span class="kicker">MENU</span><h2>Hidangan pilihan</h2>
<div class="tabs" id="tabs"><?php $i = 0; foreach (MENU as $k => $c): ?><button<?= $i++ ? '' : ' class="on"' ?> data-t="<?= e($k) ?>"><?= e($c['label']) ?></button><?php endforeach; ?></div>
<div class="menu" id="menuList" style="text-align:left"></div></section>

<section id="galeri" class="w"><span class="kicker">GALERI</span><h2>Dari dapur kami</h2>
<div class="gal rv"><div class="big" style="background:linear-gradient(135deg,#e0a24f,#b5502b)">🍛</div><div style="background:#dfe8cf">🥗</div><div style="background:#f3d9b5">🥥</div><div style="background:#e9c7b8">🍢</div><div style="background:#cfe0d8">🍵</div></div></section>

<section class="w" style="text-align:center"><a class="btn p" href="tempah.php">Tempah meja sekarang</a></section>
<?php require __DIR__ . '/includes/footer.php'; ?>
