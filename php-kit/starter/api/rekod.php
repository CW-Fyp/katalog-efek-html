<?php
declare(strict_types=1);
require_once __DIR__ . '/../includes/auth.php';
require_once __DIR__ . '/../config/database.php';

header('Content-Type: application/json; charset=utf-8');

$u = current_user();
if (!$u) {
    http_response_code(401);
    echo json_encode(['status' => 'ralat', 'mesej' => 'Sila log masuk terlebih dahulu.']);
    exit;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $st = $pdo->prepare('SELECT id, tajuk, kategori, status, nota, dicipta FROM rekod WHERE pengguna_id = ? ORDER BY id DESC LIMIT 50');
    $st->execute([$u['id']]);
    echo json_encode(['status' => 'berjaya', 'data' => $st->fetchAll()], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($method === 'POST') {
    $body = json_decode((string)file_get_contents('php://input'), true);
    $tajuk = trim((string)($body['tajuk'] ?? ''));
    $kat   = trim((string)($body['kategori'] ?? 'Umum'));
    if ($tajuk === '') {
        http_response_code(422);
        echo json_encode(['status' => 'ralat', 'mesej' => 'Medan tajuk wajib diisi.']);
        exit;
    }
    $st = $pdo->prepare('INSERT INTO rekod (pengguna_id, tajuk, kategori, status, nota) VALUES (?, ?, ?, "Baru", ?)');
    $st->execute([$u['id'], $tajuk, $kat, trim((string)($body['nota'] ?? ''))]);
    http_response_code(201);
    echo json_encode(['status' => 'dicipta', 'id' => (int)$pdo->lastInsertId()]);
    exit;
}

http_response_code(405);
echo json_encode(['status' => 'ralat', 'mesej' => 'Kaedah HTTP tidak disokong.']);
