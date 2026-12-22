<?php
declare(strict_types=1);
require __DIR__ . '/lib/asas.php';
sesi();
if ($_SERVER['REQUEST_METHOD'] === 'POST' && csrf_sah($_POST['csrf'] ?? null)) { $_SESSION = []; session_destroy(); }
header('Location: login.php');
