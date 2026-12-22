<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $jenis = post('jenis'); $n = (int)post('qty');
    try { if (!in_array($jenis, ['Masuk', 'Keluar', 'Laras'], true)) { throw new Ralat('Jenis tidak sah.'); } $qty = $jenis === 'Keluar' ? -abs($n) : ($jenis === 'Masuk' ? abs($n) : $n);
        gerak((int)post('barang_id'), $jenis, $qty, post('sebab'), post('rujukan')); back('Pergerakan direkod.'); } catch (Ralat $x) { back($x->getMessage(), 'err'); }
}
$bar = array_column(rows('SELECT id, kod || \' — \' || nama n FROM barang WHERE aktif=1 ORDER BY nama'), 'n', 'id'); $f = (int)get('b');
head('Stok masuk / keluar', 'Setiap perubahan stok direkod dalam lejar dan tidak boleh diubah.');
echo '<form method="post" class="kad borang" style="max-width:640px">' . csrf_field() . '<div class="grid2">' . medan('barang_id', 'Barang', 'select', $f, ['req' => 1, 'opts' => $bar]) . medan('jenis', 'Jenis', 'select', 'Keluar', ['opts' => ['Masuk' => 'Masuk (terima)', 'Keluar' => 'Keluar (guna/jual)', 'Laras' => 'Pelarasan (+/−, wajib sebab)']]) . medan('qty', 'Kuantiti', 'number', '', ['req' => 1, 'step' => 1]) . medan('rujukan', 'Rujukan (no. DO/invois)') . '</div>' . medan('sebab', 'Sebab / nota', 'text') . '<button class="btn">Rekod</button></form>';
$d = rows('SELECT g.*, b.nama, b.unit, u.nama pengguna FROM gerakan g JOIN barang b ON b.id=g.barang_id LEFT JOIN users u ON u.id=g.user_id' . ($f ? ' WHERE g.barang_id=?' : '') . ' ORDER BY g.id DESC LIMIT 200', $f ? [$f] : []);
echo '<div class="kad"><h3>Lejar terkini</h3>' . tabel(['Masa' => fn($g) => tkh_masa($g['masa']), 'Barang' => fn($g) => e($g['nama']), 'Jenis' => fn($g) => badge($g['jenis'], $g['qty'] > 0 ? 'ok' : 'wn'), 'Qty' => fn($g) => ($g['qty'] > 0 ? '+' : '') . $g['qty'], 'Baki' => fn($g) => (int)$g['baki'], 'Nota' => fn($g) => e(trim($g['sebab'] . ' ' . $g['rujukan'])), 'Oleh' => fn($g) => e($g['pengguna'] ?? '')], $d) . '</div>';
foot();
