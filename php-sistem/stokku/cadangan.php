<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $pid = (int)post('pembekal_id'); $sem = array_filter(perlu_beli(), fn($b) => (int)$b['pembekal_id'] === $pid);
    if (!$sem) { back('Tiada barang untuk pembekal ini.', 'err'); }
    $id = tx(function () use ($pid, $sem) { q("INSERT INTO po (pembekal_id,tarikh) VALUES (?,?)", [$pid, hari_ini()]); $id = last_id(); q('UPDATE po SET no=? WHERE id=?', [no_po($id), $id]); foreach ($sem as $b) { q('INSERT INTO po_item (po_id,barang_id,qty,harga) VALUES (?,?,?,?)', [$id, $b['id'], $b['cadang'], $b['kos']]); } return $id; });
    audit('Cipta ' . no_po($id) . ' daripada cadangan'); back('Draf PO dicipta.', 'ok', 'po.php?id=' . $id);
}
head('Cadangan beli semula', 'Barang di bawah stok minimum (termasuk PO yang belum diterima), dikumpul ikut pembekal.');
$d = perlu_beli(); $kump = []; foreach ($d as $b) { $kump[(int)$b['pembekal_id']][] = $b; }
if (!$d) { echo '<div class="kad kosong">✔ Semua stok mencukupi.</div>'; }
foreach ($kump as $pid => $list) { $nama = $pid ? $list[0]['pembekal'] : 'Tanpa pembekal'; echo '<div class="kad"><div class="baris" style="justify-content:space-between"><h3 style="margin:0">' . e($nama) . '</h3>' . ($pid ? '<form method="post" style="margin:0">' . csrf_field() . '<input type="hidden" name="pembekal_id" value="' . $pid . '"><button class="btn">Cipta draf PO</button></form>' : '<small class="senyap">Tetapkan pembekal pada barang</small>') . '</div>' . tabel(['Barang' => fn($b) => e($b['nama']), 'Stok' => fn($b) => (int)$b['stok'], 'Dalam PO' => fn($b) => (int)$b['dalam_po'], 'Min' => fn($b) => (int)$b['min_stok'], 'Cadangan beli' => fn($b) => '<b>' . (int)$b['cadang'] . '</b> ' . e($b['unit'])], $list, null, '', false) . '</div>'; }
foot();
