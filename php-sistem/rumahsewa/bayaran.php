<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (post('act') === 'padam') { need_admin(); q('DELETE FROM bayaran WHERE id=?', [(int)post('id')]); audit('Padam bayaran #' . (int)post('id')); back('Bayaran dipadam.'); }
    $p = row('SELECT p.*, r.sewa FROM penyewa p JOIN rumah r ON r.id=p.rumah_id WHERE p.id=? AND p.aktif=1', [(int)post('penyewa_id')]);
    $bulan = post('bulan'); $jumlah = round((float)post('jumlah'), 2);
    if (!$p) { back('Penyewa tidak sah atau sudah tamat.', 'err'); }
    if (!sah_bulan($bulan)) { back('Format bulan mesti YYYY-MM.', 'err'); }
    if ($bulan > bulan_semasa()) { back('Tidak boleh merekod bayaran bulan akan datang.', 'err'); }
    if ($bulan < substr($p['mula'], 0, 7) || $bulan > substr($p['tamat'], 0, 7)) { back('Bulan di luar tempoh perjanjian (' . substr($p['mula'], 0, 7) . ' hingga ' . substr($p['tamat'], 0, 7) . ').', 'err'); }
    if ($jumlah <= 0) { back('Jumlah mesti lebih daripada 0.', 'err'); }
    try { q('INSERT INTO bayaran (penyewa_id,bulan,jumlah,tarikh,kaedah) VALUES (?,?,?,?,?)', [$p['id'], $bulan, $jumlah, hari_ini(), in_array(post('kaedah'), ['Pindahan bank', 'Tunai', 'DuitNow', 'Cek'], true) ? post('kaedah') : 'Pindahan bank']); }
    catch (PDOException $x) { back('Bulan ' . $bulan . ' untuk ' . $p['nama'] . ' sudah dibayar.', 'err'); }
    $id = last_id(); audit("Bayaran #$id {$p['nama']} $bulan"); back('Bayaran direkod (resit ' . no_resit($id) . ').', 'ok', 'resit.php?id=' . $id);
}
$ps = rows('SELECT p.id,p.nama,r.sewa,r.alamat FROM penyewa p JOIN rumah r ON r.id=p.rumah_id WHERE p.aktif=1 ORDER BY p.nama');
head('Bayaran sewa', 'Rekod bayaran bulanan. Satu bulan hanya boleh dibayar sekali.');
echo '<form method="post" class="kad borang"><h3>Rekod bayaran</h3>' . csrf_field() . '<div class="grid2">' . medan('penyewa_id', 'Penyewa', 'select', '', ['req' => 1, 'opts' => array_combine(array_column($ps, 'id'), array_map(fn($x) => $x['nama'] . ' — ' . $x['alamat'] . ' (' . rm($x['sewa']) . ')', $ps))])
   . medan('bulan', 'Untuk bulan (YYYY-MM)', 'month', bulan_semasa(), ['req' => 1]) . medan('jumlah', 'Jumlah (RM)', 'number', $ps ? $ps[0]['sewa'] : '', ['req' => 1, 'min' => '0.01', 'step' => '0.01']) . medan('kaedah', 'Kaedah', 'select', 'Pindahan bank', ['opts' => array_combine(['Pindahan bank', 'Tunai', 'DuitNow', 'Cek'], ['Pindahan bank', 'Tunai', 'DuitNow', 'Cek'])]) . '</div><button class="btn">Simpan & cetak resit</button></form>';
$data = rows('SELECT b.*, p.nama, r.alamat FROM bayaran b JOIN penyewa p ON p.id=b.penyewa_id JOIN rumah r ON r.id=p.rumah_id ORDER BY b.id DESC LIMIT 100');
echo '<div class="kad"><h3>100 bayaran terkini</h3>' . tabel(['Resit' => fn($r) => no_resit((int)$r['id']), 'Penyewa' => fn($r) => e($r['nama']), 'Bulan' => fn($r) => e($r['bulan']), 'Jumlah' => fn($r) => rm($r['jumlah']), 'Tarikh' => fn($r) => tkh($r['tarikh']), 'Kaedah' => fn($r) => e($r['kaedah'])], $data,
  fn($r) => '<a class="btn kecil sekunder" href="resit.php?id=' . $r['id'] . '">Resit</a> ' . (adalah_admin() ? btn_post('Padam', ['act' => 'padam', 'id' => $r['id']], 'btn kecil bahaya', 'Padam bayaran ini?') : '')) . '</div>';
foot();
