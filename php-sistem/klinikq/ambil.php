<?php $PUBLIC = true; require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') { try { $g = ambil_nombor((int)post('doktor_id'), post('nama'), post('tel')); redirect('status.php?kod=' . $g['kod'] . '&baru=1'); } catch (Ralat $x) { back($x->getMessage(), 'err'); } }
head('Ambil nombor giliran', 'Tiada maklumat perubatan dikumpul. Nama dan telefon adalah pilihan.');
$dr = rows('SELECT * FROM doktor WHERE aktif=1 ORDER BY nama');
echo '<form method="post" class="kad borang" style="max-width:520px">' . csrf_field() . medan('doktor_id', 'Pilih doktor', 'select', '', ['req' => 1, 'opts' => array_column(array_map(fn($d) => ['id' => $d['id'], 'n' => $d['nama'] . ' (' . $d['bilik'] . ') — ' . val("SELECT COUNT(*) FROM giliran WHERE tarikh=? AND doktor_id=? AND status='Menunggu'", [hari_ini(), $d['id']]) . ' menunggu'], $dr), 'n', 'id')]) . medan('nama', 'Nama (pilihan)', 'text', '', ['maxlength' => 60]) . medan('tel', 'Telefon (pilihan, untuk semak giliran)', 'tel', '', ['maxlength' => 20]) . '<button class="btn besar">Ambil nombor</button></form>';
foot();
