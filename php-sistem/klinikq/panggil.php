<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') { try { $a = post('act');
    if ($a === 'seterusnya') { $g = panggil_seterusnya((int)post('doktor_id')); back('Memanggil ' . $g['kod'] . '.'); }
    if ($a === 'status') { tukar_status((int)post('id'), post('ke')); back('Dikemas kini.'); }
    if ($a === 'walkin') { $g = ambil_nombor((int)post('doktor_id'), post('nama'), post('tel')); back('Nombor ' . $g['kod'] . ' dikeluarkan.'); }
} catch (Ralat $x) { back($x->getMessage(), 'err'); } }
head('Panggil pesakit', 'Satu pesakit pada satu masa bagi setiap doktor.'); echo '<div data-segar="20">';
foreach (rows('SELECT * FROM doktor WHERE aktif=1 ORDER BY nama') as $d) {
    $semasa = row("SELECT * FROM giliran WHERE tarikh=? AND doktor_id=? AND status IN ('Dipanggil','Dalam')", [hari_ini(), $d['id']]); $tunggu = rows("SELECT * FROM giliran WHERE tarikh=? AND doktor_id=? AND status='Menunggu' ORDER BY (jenis='Temujanji') DESC, bil", [hari_ini(), $d['id']]);
    echo '<div class="kad"><div class="baris" style="justify-content:space-between"><h3 style="margin:0">' . e($d['nama']) . ' <small class="senyap">· ' . e($d['bilik']) . '</small></h3><span>' . badge(count($tunggu) . ' menunggu', count($tunggu) ? 'wn' : 'ok') . '</span></div>';
    if ($semasa) { echo '<p style="font-size:2rem;margin:10px 0"><b>' . e($semasa['kod']) . '</b> <small>' . e($semasa['nama']) . '</small> ' . badge($semasa['status'] === 'Dipanggil' ? 'Dipanggil' : 'Dalam bilik', 'info') . '</p><div class="baris">' . ($semasa['status'] === 'Dipanggil' ? btn_post('Pesakit masuk', ['act' => 'status', 'id' => $semasa['id'], 'ke' => 'Dalam'], 'btn') . btn_post('Tiada hadir', ['act' => 'status', 'id' => $semasa['id'], 'ke' => 'Tiada hadir'], 'btn bahaya', 'Tandakan tiada hadir?') . btn_post('Kembali beratur', ['act' => 'status', 'id' => $semasa['id'], 'ke' => 'Menunggu'], 'btn sekunder') : btn_post('Selesai', ['act' => 'status', 'id' => $semasa['id'], 'ke' => 'Selesai'], 'btn ok')) . '</div>'; }
    else { echo '<p>' . btn_post('📣 Panggil seterusnya', ['act' => 'seterusnya', 'doktor_id' => $d['id']], 'btn besar') . '</p>'; }
    echo ($tunggu ? '<p class="senyap">Beratur: ' . e(implode(', ', array_map(fn($t) => $t['kod'] . ($t['jenis'] === 'Temujanji' ? '★' : ''), $tunggu))) . '</p>' : '') . '<form method="post" class="baris" style="margin-top:8px">' . csrf_field() . '<input type="hidden" name="act" value="walkin"><input type="hidden" name="doktor_id" value="' . $d['id'] . '"><input name="nama" placeholder="Nama (pilihan)"><input name="tel" placeholder="Telefon (pilihan)"><button class="btn sekunder">+ Walk-in</button></form></div>'; }
echo '</div>'; foot();
