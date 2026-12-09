<?php
require_once __DIR__ . '/../config.php';
// Log keluar admin sahaja; sesi pengguna (jika ada) kekal
unset($_SESSION['admin']);
session_regenerate_id(true);
header('Location: login.php');
exit;
