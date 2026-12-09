<?php
require_once __DIR__ . '/config.php';
// Log keluar pengguna sahaja; sesi admin (jika ada) kekal
unset($_SESSION['user']);
session_regenerate_id(true);
flash('Anda telah log keluar. Jumpa lagi!');
header('Location: index.php');
exit;
