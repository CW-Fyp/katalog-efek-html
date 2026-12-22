<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$t = hari_ini(); $tutup = row('SELECT * FROM tutup WHERE tarikh=?', [$t]); $jangka = tunai_hari($t);
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if ($tutup) { back('Hari ini sudah ditutup.', 'err'); } $k = post('kiraan'); if (!is_numeric($k) || (float)$k < 0) { back('Masukkan jumlah tunai yang dikira.', 'err'); }
    $beza = round((float)$k - $jangka, 2); if (abs($beza) > 0.004 && post('nota') === '') { back('Terdapat beza ' . rm($beza) . '. Isi nota penjelasan.', 'err'); }
    q('INSERT INTO tutup (tarikh,jangkaan,kiraan,beza,nota,user_id) VALUES (?,?,?,?,?,?)', [$t, $jangka, (float)$k, $beza, post('nota'), $ME['id']]); audit('Tutup hari ' . $t . ' beza ' . $beza); back('Hari ditutup.');
}
head('Tutup hari', 'Kira tunai dalam laci dan banding dengan jualan tunai sistem.');
$s = row("SELECT COUNT(*) n, COALESCE(SUM(jumlah),0) j, COALESCE(SUM(CASE WHEN kaedah='Tunai' THEN jumlah END),0) tn FROM jualan WHERE tarikh=? AND status='Sah'", [$t]);
echo '<div class="kpis">' . kpi('Jualan hari ini', rm($s['j']), $s['n'] . ' resit', '🧾') . kpi('Tunai jangkaan', rm($jangka), '', '💵') . '</div>';
if ($tutup) { echo '<div class="kad"><h3>✔ Ditutup</h3><p>Dikira ' . rm($tutup['kiraan']) . ' · beza ' . ($tutup['beza'] == 0 ? badge('Tepat', 'ok') : badge(rm($tutup['beza']), 'bd')) . '</p><p class="senyap">' . e($tutup['nota']) . '</p></div>'; }
else { echo '<form method="post" class="kad borang" style="max-width:480px">' . csrf_field() . medan('kiraan', 'Tunai dikira dalam laci (RM)', 'number', '', ['req' => 1, 'min' => 0, 'step' => '0.01']) . medan('nota', 'Nota (wajib jika ada beza)', 'textarea') . '<button class="btn besar">Tutup hari</button></form>'; }
echo '<div class="kad"><h3>Sejarah tutup hari</h3>' . tabel(['Tarikh' => fn($r) => tkh($r['tarikh']), 'Jangkaan' => fn($r) => rm($r['jangkaan']), 'Dikira' => fn($r) => rm($r['kiraan']), 'Beza' => fn($r) => $r['beza'] == 0 ? badge('Tepat', 'ok') : badge(rm($r['beza']), 'bd'), 'Nota' => fn($r) => e($r['nota'])], rows('SELECT * FROM tutup ORDER BY tarikh DESC LIMIT 60'), null, 'Belum ada.', false) . '</div>';
foot();
