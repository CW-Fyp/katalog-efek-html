<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$rid = (int)get('r', (string)(val('SELECT id FROM rider WHERE aktif=1 ORDER BY nama LIMIT 1') ?? 0));
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $act = post('act');
    if ($act === 'rider_baru') { need_admin(); if (post('nama') === '') { back('Nama wajib.', 'err'); } q('INSERT INTO rider (nama,zon,tel) VALUES (?,?,?)', [post('nama'), post('zon'), post('tel')]); back('Rider ditambah.'); }
    if ($act === 'rider_toggle') { need_admin(); q('UPDATE rider SET aktif=1-aktif WHERE id=?', [(int)post('id')]); back('Status rider dikemas kini.'); }
    $b = row('SELECT * FROM bungkusan WHERE id=?', [(int)post('id')]); if (!$b || (int)$b['rider_id'] !== $rid) { back('Bungkusan bukan tugas rider ini.', 'err'); }
    if ($act === 'hantar' && $b['status'] === 'Dalam penghantaran') { q("UPDATE bungkusan SET status='Dihantar' WHERE id=?", [$b['id']]); catat((int)$b['id'], 'Dihantar', 'Diterima oleh penerima' . ($b['cod'] > 0 ? '; COD ' . rm($b['cod']) . ' dikutip' : '')); back('Dihantar' . ($b['cod'] > 0 ? '. Kutip COD ' . rm($b['cod']) : '') . '.'); }
    if ($act === 'gagal') { back(gagal_hantar($b), 'wn'); }
}
$rs = rows('SELECT * FROM rider ORDER BY aktif DESC, nama');
head('Rider', 'Paparan tugas rider: tandakan dihantar atau gagal, dan lihat COD yang perlu diserahkan.');
echo '<div class="baris noprint">' . implode('', array_map(fn($r) => '<a class="btn kecil ' . ($r['id'] == $rid ? '' : 'sekunder') . '" href="?r=' . $r['id'] . '">' . e($r['nama']) . ($r['aktif'] ? '' : ' (nyahaktif)') . '</a>', $rs)) . '</div>';
if ($rid) {
    $tugas = rows("SELECT * FROM bungkusan WHERE rider_id=? AND status='Dalam penghantaran' ORDER BY id", [$rid]); $k = (float)val("SELECT COALESCE(SUM(cod),0) FROM bungkusan WHERE rider_id=? AND status='Dihantar' AND cod>0 AND cod_disetor=0", [$rid]);
    echo '<div class="kpis" style="margin-top:14px">' . kpi('Dalam tugas', (string)count($tugas), '', '🛵') . kpi('Dihantar', (string)val("SELECT COUNT(*) FROM bungkusan WHERE rider_id=? AND status='Dihantar'", [$rid]), '', '✅', 'ok') . kpi('COD perlu diserahkan', rm($k), '', '💵', $k ? 'wn' : '') . '</div>';
    echo '<div class="kad">' . tabel(['Penerima' => fn($b) => '<b>' . e($b['penerima']) . '</b><br>' . e($b['alamat']) . ($b['tel_penerima'] ? '<br><a href="tel:' . e($b['tel_penerima']) . '">' . e($b['tel_penerima']) . '</a>' : ''), 'COD' => fn($b) => $b['cod'] > 0 ? '<b>Kutip ' . rm($b['cod']) . '</b>' : '—'], $tugas, fn($b) => btn_post('✅ Dihantar', ['act' => 'hantar', 'id' => $b['id']], 'btn kecil ok') . ' ' . btn_post('❌ Gagal', ['act' => 'gagal', 'id' => $b['id']], 'btn kecil bahaya', 'Tanda gagal?'), 'Tiada tugasan.') . '</div>';
}
if (adalah_admin()) { echo '<form method="post" class="kad borang"><h3>Tambah rider</h3>' . csrf_field() . '<input type="hidden" name="act" value="rider_baru"><div class="grid2">' . medan('nama', 'Nama', 'text', '', ['req' => 1]) . medan('zon', 'Zon') . medan('tel', 'Telefon', 'tel') . '</div><button class="btn">Tambah</button></form>'; }
foot();
