<?php
// Satu nama (produk), empat tindakan. Contoh: GET produk.php/3
require __DIR__ . '/mula.php';

$id = (int) trim($_SERVER['PATH_INFO'] ?? '', '/');
$b  = badan();
$nama  = is_string($b['nama'] ?? null) ? trim($b['nama']) : '';
$harga = filter_var($b['harga_sen'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 0]]);
$sah   = $nama !== '' && $harga !== false;

switch ($_SERVER['REQUEST_METHOD']) {
    case 'GET':                                  // baca
        if ($id === 0) {
            jawab($db->query('SELECT id, nama, harga_sen FROM produk ORDER BY id')->fetchAll());
        }
        $s = $db->prepare('SELECT id, nama, harga_sen FROM produk WHERE id = ?');
        $s->execute([$id]);
        $p = $s->fetch();
        $p ? jawab($p) : jawab(['ralat' => 'Produk tiada'], 404);

    case 'POST':                                 // buat baharu
        $sah || jawab(['ralat' => 'Nama dan harga_sen diperlukan'], 422);
        $s = $db->prepare("INSERT INTO produk (nama, harga_sen, saiz, tarikh) VALUES (?, ?, 0, date('now'))");
        $s->execute([$nama, $harga]);
        jawab(['id' => (int) $db->lastInsertId(), 'nama' => $nama], 201);

    case 'PUT':                                  // kemas kini
        $sah || jawab(['ralat' => 'Nama dan harga_sen diperlukan'], 422);
        $s = $db->prepare('UPDATE produk SET nama = ?, harga_sen = ? WHERE id = ?');
        $s->execute([$nama, $harga, $id]);
        $s->rowCount() ? jawab(['id' => $id, 'nama' => $nama]) : jawab(['ralat' => 'Produk tiada'], 404);

    case 'DELETE':                               // padam
        $s = $db->prepare('DELETE FROM produk WHERE id = ?');
        $s->execute([$id]);
        http_response_code($s->rowCount() ? 204 : 404);
        exit;

    default:
        header('Allow: GET, POST, PUT, DELETE');
        jawab(['ralat' => 'Tindakan tidak dibenarkan'], 405);
}
