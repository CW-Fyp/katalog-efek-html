<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$GLOBALS['_aksi'] = '<form method="post" action="simpan.php">' . csrf_field() . '<input type="hidden" name="act" value="baca"><button class="btn sekunder">Tanda semua dibaca</button></form>'; head('Notifikasi');
echo '<section class="kad">' . (implode('', array_map('kad_notis', notis())) ?: '<p class="kosong">Tiada notifikasi. Semua terkawal.</p>') . '</section>' . dialog_semasa(); foot();
