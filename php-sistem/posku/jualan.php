<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST' && post('act') === 'batal') {
    need_admin();
    try { batal_jualan((int)post('id'), post('sebab')); back('Jualan dibatalkan dan stok dipulangkan.', 'wn'); } catch (Ralat $x) { back($x->getMessage(), 'err'); }
}
$t = get('t', hari_ini()); if (!sah_tarikh($t)) { $t = hari_ini(); }
head('Sejarah jualan');
echo '<form class="baris noprint" method="get">' . medan('t', 'Tarikh', 'date', $t) . '<button class="btn">Papar</button></form>';
$d = rows('SELECT * FROM jualan WHERE tarikh=? ORDER BY id DESC', [$t]);
echo '<div class="kad">' . tabel(['Resit' => fn($j) => '<a href="resit.php?id=' . $j['id'] . '"><b>' . e($j['no']) . '</b></a><br><small class="senyap">' . substr($j['masa'], 11, 5) . '</small>', 'Kaedah' => fn($j) => e($j['kaedah']), 'Jumlah' => fn($j) => rm($j['jumlah']), 'Status' => fn($j) => $j['status'] === 'Sah' ? badge('Sah', 'ok') : badge('Batal', 'bd') . '<br><small>' . e($j['sebab_batal']) . '</small>'], $d,
  fn($j) => $j['status'] === 'Sah' && adalah_admin() ? '<form method="post" class="baris" style="display:flex;gap:4px;margin:0">' . csrf_field() . '<input type="hidden" name="act" value="batal"><input type="hidden" name="id" value="' . $j['id'] . '"><input name="sebab" placeholder="Sebab" required style="width:120px"><button class="btn kecil bahaya">Batal</button></form>' : '', 'Tiada jualan pada tarikh ini.') . '</div>';
foot();
