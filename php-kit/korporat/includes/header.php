<?php
/**
 * Header kongsi. Setiap page set $pageTitle (dan $pageDesc pilihan) SEBELUM require fail ini.
 */
require_once __DIR__ . '/config.php';
$pageTitle = isset($pageTitle) ? $pageTitle . ' — ' . SITE_NAME : SITE_NAME;
$pageDesc  = $pageDesc ?? 'Pengilang mesin pembungkusan automatik (syarikat rekaan).';
$here      = current_page();
?>
<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($pageTitle) ?></title>
<meta name="description" content="<?= e($pageDesc) ?>">
<link rel="stylesheet" href="css/style.css?v=1">
</head>
<body>
<div class="top"><div class="w"><span>📞 <?= e(SITE_PHONE) ?> · ✉️ <?= e(SITE_EMAIL) ?></span><span class="r"><?= e(SITE_HOURS) ?> · <?= pilih_bahasa() ?></span></div></div>
<nav id="nav"><div class="w">
  <a class="logo" href="index.php"><i>T</i><?= e(SITE_NAME) ?></a>
  <input type="checkbox" id="menu-t" class="menu-t"><label for="menu-t" class="menu-b" aria-label="Menu">☰</label>
  <ul>
    <?php foreach (NAV as $file => $label): ?>
      <li><a href="<?= e($file) ?>"<?= $file === $here ? ' class="on" aria-current="page"' : '' ?>><?= e($label) ?></a></li>
    <?php endforeach; ?>
  </ul>
  <a class="btn p" href="hubungi.php">Minta sebut harga</a>
</div></nav>
<main>
