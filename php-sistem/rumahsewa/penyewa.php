<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $act = post('act');
    if ($act === 'tambah') {
        $rid = (int)post('rumah_id'); $mula = post('mula'); $tamat = post('tamat');
        if (post('nama') === '') { back('Nama wajib.', 'err'); }
        if (!sah_tarikh($mula) || !sah_tarikh($tamat)) { back('Tarikh tidak sah.', 'err'); }
        if ($tamat <= $mula) { back('Tarikh tamat mesti selepas tarikh mula.', 'err'); }
        if (!row('SELECT id FROM rumah WHERE id=?', [$rid])) { back('Rumah tidak sah.', 'err'); }
        if (penyewa_aktif_rumah($rid)) { back('Rumah itu sudah ada penyewa aktif. Tamatkan sewa dahulu.', 'err'); }
        $dep = max(0, (float)post('deposit', '0'));
        q('INSERT INTO penyewa (rumah_id,nama,tel,mula,tamat,deposit) VALUES (?,?,?,?,?,?)', [$rid, post('nama'), post('tel'), $mula, $tamat, $dep]); audit('Tambah penyewa ' . post('nama')); back('Penyewa ditambah.');
    }
    $id = (int)post('id'); $p = row('SELECT * FROM penyewa WHERE id=?', [$id]); if (!$p) { back('Penyewa tidak dijumpai.', 'err'); }
    if ($act === 'sambung') { $bln = max(1, min(60, (int)post('bln', '12'))); $baru = (new DateTimeImmutable($p['tamat']))->modify("+$bln month")->format('Y-m-d'); q('UPDATE penyewa SET tamat=? WHERE id=?', [$baru, $id]); audit("Sambung sewa #$id hingga $baru"); back("Sewa disambung hingga " . tkh($baru) . '.'); }
    if ($act === 'tamat') {
        $tg = tunggakan($id);
        q('UPDATE penyewa SET aktif=0 WHERE id=?', [$id]); audit("Tamat sewa #$id");
        back($tg ? 'Sewa ditamatkan. AMARAN: ada tunggakan ' . rm($tg[0]['baki'] + $tg[0]['denda']) . ' — tolak daripada deposit ' . rm($p['deposit']) . ' jika perlu.' : 'Sewa ditamatkan. Pulangkan deposit ' . rm($p['deposit']) . '.', $tg ? 'wn' : 'ok');
    }
}
$kosong = rows('SELECT id,alamat FROM rumah WHERE id NOT IN (SELECT rumah_id FROM penyewa WHERE aktif=1) ORDER BY alamat');
head('Penyewa', 'Siapa menyewa rumah mana dan sehingga bila.');
echo '<form method="post" class="kad borang"><h3>Penyewa baharu</h3>' . csrf_field() . '<input type="hidden" name="act" value="tambah">';
if (!$kosong) { echo '<p class="senyap">Semua rumah sudah ada penyewa. Tamatkan sewa atau tambah rumah dahulu.</p></form>'; }
else { echo '<div class="grid2">' . medan('nama', 'Nama', 'text', '', ['req' => 1]) . medan('tel', 'Telefon (cth 0123456789)', 'tel') . medan('rumah_id', 'Rumah (kosong sahaja)', 'select', '', ['opts' => array_column($kosong, 'alamat', 'id'), 'req' => 1]) . medan('deposit', 'Deposit (RM)', 'number', '0', ['min' => 0, 'step' => '0.01']) . medan('mula', 'Mula sewa', 'date', hari_ini(), ['req' => 1]) . medan('tamat', 'Tamat sewa', 'date', tambah_hari(hari_ini(), 365), ['req' => 1]) . '</div><button class="btn">Tambah penyewa</button></form>'; }
$data = rows('SELECT p.*, r.alamat, r.sewa FROM penyewa p JOIN rumah r ON r.id=p.rumah_id ORDER BY p.aktif DESC, p.nama');
echo '<div class="kad">' . tabel(['Penyewa' => fn($r) => '<b>' . e($r['nama']) . '</b><br><small class="senyap">' . e($r['tel']) . '</small>', 'Rumah' => fn($r) => e($r['alamat']), 'Sewa' => fn($r) => rm($r['sewa']), 'Tempoh' => fn($r) => tkh($r['mula']) . ' – ' . tkh($r['tamat']), 'Status' => fn($r) => !$r['aktif'] ? badge('Tamat', '') : (hari_antara(hari_ini(), $r['tamat']) < 0 ? badge('Tempoh tamat', 'bd') : badge('Aktif', 'ok'))],
  $data, fn($r) => '<a class="btn kecil sekunder" href="perjanjian.php?id=' . $r['id'] . '">Perjanjian</a> ' . ($r['aktif'] ? '<form method="post" class="inl">' . csrf_field() . '<input type="hidden" name="act" value="sambung"><input type="hidden" name="id" value="' . $r['id'] . '"><input type="number" name="bln" value="12" min="1" max="60" class="mini" style="width:64px" title="bulan"> <button class="btn kecil sekunder">Sambung</button></form> ' . btn_post('Tamatkan', ['act' => 'tamat', 'id' => $r['id']], 'btn kecil bahaya', 'Tamatkan sewa penyewa ini?') : '')) . '</div>';
foot();
