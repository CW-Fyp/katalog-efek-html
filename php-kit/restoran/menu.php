<?php
$pageTitle = 'Menu';
require __DIR__ . '/includes/header.php';
?>
<div class="page-head"></div>
<section id="menu" class="w" style="text-align:center"><span class="kicker">MENU</span><h2>Hidangan pilihan</h2>
<div class="tabs" id="tabs"><?php $i = 0; foreach (MENU as $k => $c): ?><button<?= $i++ ? '' : ' class="on"' ?> data-t="<?= e($k) ?>"><?= e($c['label']) ?></button><?php endforeach; ?></div>
<div class="menu" id="menuList" style="text-align:left"></div></section>
<section class="w" style="text-align:center;padding-top:0"><a class="btn p" href="tempah.php">Tempah meja sekarang</a></section>
<?php require __DIR__ . '/includes/footer.php'; ?>
