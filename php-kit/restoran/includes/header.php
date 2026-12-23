<?php
require_once __DIR__ . '/config.php';
$pageTitle = isset($pageTitle) ? $pageTitle . ' — ' . SITE_NAME : SITE_NAME . ' — Masakan Melayu warisan';
$here = current_page();
?>
<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($pageTitle) ?></title>
<link rel="stylesheet" href="css/style.css?v=1">
</head>
<body class="<?= $here === 'index.php' ? '' : 'inner' ?>">
<header><div class="w"><b><?= e(SITE_NAME) ?></b><input type="checkbox" id="mn" class="mn-t" aria-label="Buka menu"><label for="mn" class="mn-b" aria-hidden="true">☰</label><nav><?php foreach (NAV as $f => $l): ?><a href="<?= e($f) ?>"<?= $f === $here ? ' class="on" aria-current="page"' : '' ?>><?= e($l) ?></a><?php endforeach; ?><?= pilih_bahasa() ?></nav><a class="book" href="tempah.php">Tempah meja</a></div></header>
