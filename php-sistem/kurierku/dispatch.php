<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $b = row('SELECT * FROM bungkusan WHERE id=?', [(int)post('id')]); if (!$b) { back('Bungkusan tidak dijumpai.', 'err'); }
    $act = post('act');
    if ($act === 'rider') { if ($b['status'] === 'Dicipta') { back('Bungkusan perlu diambil dahulu.', 'err'); } if (selesai($b)) { back('Bungkusan sudah selesai.', 'err'); } if (!row('SELECT id FROM rider WHERE id=? AND aktif=1', [(int)post('rider_id')])) { back('Pilih rider.', 'err'); } q('UPDATE bungkusan SET rider_id=? WHERE id=?', [(int)post('rider_id'), $b['id']]); catat((int)$b['id'], 'Rider ditugaskan', (string)val('SELECT nama FROM rider WHERE id=?', [(int)post('rider_id')])); back('Rider ditugaskan.'); }
    if ($act === 'maju') { $e = maju($b); back($e ?? 'Status dikemas kini.', $e ? 'err' : 'ok'); }
    if ($act === 'gagal') { $m = gagal_hantar($b); back($m, 'wn'); }
}
$riders = rows('SELECT id,nama FROM rider WHERE aktif=1 ORDER BY nama');
head('Dispatch', 'Tugaskan rider dan gerakkan bungkusan langkah demi langkah. Langkah tidak boleh dilangkau.');
$d = rows("SELECT b.*, r.nama rider FROM bungkusan b LEFT JOIN rider r ON r.id=b.rider_id WHERE b.status NOT IN ('Dihantar','Dipulangkan') ORDER BY b.id DESC");
echo '<div class="kad">' . tabel(['AWB' => fn($b) => '<a href="jejak.php?awb=' . e($b['awb']) . '"><b>' . e($b['awb']) . '</b></a><br><small class="senyap">' . e($b['penerima']) . '</small>', 'Status' => fn($b) => badge($b['status'], WARNA_ST[$b['status']]) . ($b['gagal'] ? ' <small>gagal ' . $b['gagal'] . '×</small>' : ''), 'COD' => fn($b) => $b['cod'] > 0 ? rm($b['cod']) : '—', 'Rider' => fn($b) => e($b['rider'] ?? '—')], $d,
  function ($b) use ($riders) {
    $i = array_search($b['status'], ALIRAN, true); $n = ALIRAN[$i + 1] ?? null;
    $o = '<form method="post" class="inl">' . csrf_field() . '<input type="hidden" name="act" value="rider"><input type="hidden" name="id" value="' . $b['id'] . '"><select name="rider_id" class="mini" style="width:120px">' . implode('', array_map(fn($r) => '<option value="' . $r['id'] . '"' . ($r['id'] == $b['rider_id'] ? ' selected' : '') . '>' . e($r['nama']) . '</option>', $riders)) . '</select> <button class="btn kecil sekunder">Tugas</button></form> ';
    if ($n) { $o .= btn_post('→ ' . $n, ['act' => 'maju', 'id' => $b['id']]); }
    if ($b['status'] === 'Dalam penghantaran') { $o .= ' ' . btn_post('Gagal', ['act' => 'gagal', 'id' => $b['id']], 'btn kecil bahaya', 'Tandakan percubaan hantar gagal?'); }
    return $o; }, 'Tiada bungkusan aktif.') . '</div>';
foot();
