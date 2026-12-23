<?php
// ?had=3&langkau=3  (offset)    atau    ?had=3&selepas=3  (cursor)
require __DIR__ . '/mula.php';

$had     = max(1, min(50, (int) ($_GET['had'] ?? 3)));   // had maksimum 50
$langkau = max(0, (int) ($_GET['langkau'] ?? 0));
$selepas = max(0, (int) ($_GET['selepas'] ?? 0));

if (isset($_GET['langkau'])) {
    $s = $db->prepare('SELECT id, nama FROM produk ORDER BY id LIMIT :had OFFSET :mula');
    $s->bindValue(':mula', $langkau, PDO::PARAM_INT);
} else {
    $s = $db->prepare('SELECT id, nama FROM produk WHERE id > :mula ORDER BY id LIMIT :had');
    $s->bindValue(':mula', $selepas, PDO::PARAM_INT);
}
$s->bindValue(':had', $had + 1, PDO::PARAM_INT);         // ambil satu lebih: ada lagi?
$s->execute();
$data = $s->fetchAll();
$adaLagi = count($data) > $had;
$data = array_slice($data, 0, $had);

$seterusnya = !$adaLagi ? null
    : (isset($_GET['langkau']) ? 'langkau=' . ($langkau + $had) : 'selepas=' . end($data)['id']);
jawab(['data' => $data, 'seterusnya' => $seterusnya]);
