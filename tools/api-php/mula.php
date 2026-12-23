<?php
// mula.php: sambungan SQLite, data contoh dan dua fungsi kecil.
// Di hosting, letak data.sqlite di LUAR public_html.
declare(strict_types=1);

$db = new PDO('sqlite:' . __DIR__ . '/data.sqlite', options: [
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);
$db->exec('PRAGMA busy_timeout = 3000');
$db->exec('CREATE TABLE IF NOT EXISTS produk (
    id INTEGER PRIMARY KEY, nama TEXT NOT NULL, harga_sen INTEGER NOT NULL,
    saiz INTEGER NOT NULL, tarikh TEXT NOT NULL)');

if ($db->query('SELECT COUNT(*) FROM produk')->fetchColumn() === 0) {
    $s = $db->prepare('INSERT INTO produk (nama, harga_sen, saiz, tarikh) VALUES (?, ?, ?, ?)');
    foreach ([['Baju', 3500, 10, '2026-01-05'], ['Topi', 1500, 8, '2026-01-09'],
        ['Kasut', 8900, 10, '2026-02-02'], ['Stokin', 900, 6, '2026-02-11'],
        ['Jaket', 12000, 10, '2026-03-01'], ['Beg', 6500, 8, '2026-03-14'],
        ['Selipar', 2200, 10, '2026-04-20']] as $p) {
        $s->execute($p);
    }
}

function jawab(mixed $data, int $kod = 200): never
{
    http_response_code($kod);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_THROW_ON_ERROR);
    exit;
}

function badan(): array
{
    $b = json_decode(file_get_contents('php://input') ?: '', true);
    return is_array($b) ? $b : [];
}
