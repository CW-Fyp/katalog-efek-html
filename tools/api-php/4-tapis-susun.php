<?php
// ?saiz=10&susun=-tarikh   (tanda - bermaksud menurun)
require __DIR__ . '/mula.php';

// Nama lajur tidak boleh jadi parameter ?, jadi guna senarai yang dibenarkan.
$lajur = ['tarikh' => 'tarikh', 'harga' => 'harga_sen', 'nama' => 'nama'];
$susun = is_string($_GET['susun'] ?? null) ? $_GET['susun'] : 'nama';
$turun = str_starts_with($susun, '-');
$kunci = ltrim($susun, '-');
isset($lajur[$kunci]) || jawab(['ralat' => 'Susun ikut: ' . implode(', ', array_keys($lajur))], 400);

$sql = 'SELECT nama, saiz, harga_sen, tarikh FROM produk';
$nilai = [];
if (isset($_GET['saiz'])) {
    $sql .= ' WHERE saiz = ?';
    $nilai[] = (int) $_GET['saiz'];
}
$sql .= " ORDER BY {$lajur[$kunci]} " . ($turun ? 'DESC' : 'ASC') . ', id LIMIT 50';

$s = $db->prepare($sql);
$s->execute($nilai);
jawab($s->fetchAll());
