<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $act = post('act');
    if ($act === 'tambah') { if (post('tajuk') === '' || !row('SELECT id FROM rumah WHERE id=?', [(int)post('rumah_id')])) { back('Rumah dan tajuk wajib.', 'err'); } q('INSERT INTO aduan (rumah_id,tajuk,butiran,tarikh) VALUES (?,?,?,?)', [(int)post('rumah_id'), post('tajuk'), post('butiran'), hari_ini()]); audit('Aduan baharu'); back('Aduan direkod.'); }
    $a = row('SELECT * FROM aduan WHERE id=?', [(int)post('id')]); if (!$a) { back('Aduan tidak dijumpai.', 'err'); }
    if ($act === 'mula' && $a['status'] === 'Baru') { q("UPDATE aduan SET status='Dibaiki' WHERE id=?", [$a['id']]); back('Pembaikan dimulakan.'); }
    if ($act === 'selesai' && $a['status'] === 'Dibaiki') { $kos = round((float)post('kos'), 2); if ($kos < 0) { back('Kos tidak sah.', 'err'); } q("UPDATE aduan SET status='Selesai',kos=?,selesai=? WHERE id=?", [$kos, hari_ini(), $a['id']]); audit("Aduan #{$a['id']} selesai kos $kos"); back('Aduan selesai.'); }
    back('Langkah tidak dibenarkan untuk status semasa.', 'err');
}
$s = in_array(get('s'), ['Baru', 'Dibaiki', 'Selesai'], true) ? get('s') : '';
head('Aduan & penyelenggaraan', 'Baru → Dibaiki → Selesai (masukkan kos apabila selesai).');
$rm = rows('SELECT id,alamat FROM rumah ORDER BY alamat');
echo '<form method="post" class="kad borang"><h3>Aduan baharu</h3>' . csrf_field() . '<input type="hidden" name="act" value="tambah"><div class="grid2">' . medan('rumah_id', 'Rumah', 'select', '', ['req' => 1, 'opts' => array_column($rm, 'alamat', 'id')]) . medan('tajuk', 'Tajuk', 'text', '', ['req' => 1]) . medan('butiran', 'Butiran', 'textarea', '', ['lebar' => 1]) . '</div><button class="btn">Hantar</button></form>';
echo '<p class="baris noprint"><a class="btn kecil ' . ($s ? 'sekunder' : '') . '" href="aduan.php">Semua</a>' . implode('', array_map(fn($x) => '<a class="btn kecil ' . ($s === $x ? '' : 'sekunder') . '" href="?s=' . $x . '">' . $x . '</a>', ['Baru', 'Dibaiki', 'Selesai'])) . '</p>';
$d = rows('SELECT a.*, r.alamat FROM aduan a JOIN rumah r ON r.id=a.rumah_id' . ($s ? ' WHERE a.status=?' : '') . ' ORDER BY a.id DESC', $s ? [$s] : []);
echo '<div class="kad">' . tabel(['Aduan' => fn($r) => '<b>' . e($r['tajuk']) . '</b><br><small class="senyap">' . e($r['alamat']) . ' · ' . tkh($r['tarikh']) . '</small>' . ($r['butiran'] ? '<br>' . e($r['butiran']) : ''), 'Status' => fn($r) => badge($r['status'], ['Baru' => 'wn', 'Dibaiki' => 'info', 'Selesai' => 'ok'][$r['status']]), 'Kos' => fn($r) => $r['status'] === 'Selesai' ? rm($r['kos']) : '—'], $d,
  function ($r) { if ($r['status'] === 'Baru') { return btn_post('Mula baiki', ['act' => 'mula', 'id' => $r['id']]); } if ($r['status'] === 'Dibaiki') { return '<form method="post" class="inl">' . csrf_field() . '<input type="hidden" name="act" value="selesai"><input type="hidden" name="id" value="' . $r['id'] . '"><input type="number" name="kos" class="mini" placeholder="Kos RM" min="0" step="0.01" required> <button class="btn kecil ok">Selesai</button></form>'; } return ''; }) . '</div>';
foot();
