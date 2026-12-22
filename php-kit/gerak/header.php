<?php // Kepala halaman, dikongsi oleh semua halaman PHP. $tajuk ditetapkan sebelum require. ?>
<!DOCTYPE html>
<html lang="ms" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?= htmlspecialchars($tajuk ?? 'Gerak') ?> · Gerak</title>
<meta name="theme-color" content="#08090b">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="css/style.css">
</head>
<body<?= isset($kelas) ? ' class="' . htmlspecialchars($kelas) . '"' : '' ?>>
