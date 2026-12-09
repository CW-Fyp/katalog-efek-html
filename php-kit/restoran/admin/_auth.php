<?php
/** Dimuatkan oleh semua page admin: sesi selamat + wajib log masuk. */
ini_set('session.cookie_httponly', '1');
ini_set('session.use_strict_mode', '1');
if (!empty($_SERVER['HTTPS'])) { ini_set('session.cookie_secure', '1'); }
session_start();
require_once __DIR__ . '/../includes/config.php';
if (empty($_SESSION['admin']) && basename($_SERVER['SCRIPT_NAME']) !== 'login.php') {
    header('Location: login.php');
    exit;
}
