<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { redirect('index.php'); }
$act = post('act'); $id = (int)post('id'); $u = balik_ke(); $uid = (int)$ME['id'];
try {
    switch ($act) {
        case 'projek': $n = simpan_projek($id); back('Projek disimpan.', 'ok', $id ? $u : "projek.php?id=$n");
        case 'projek_padam': padam_projek($id); back('Projek dipadam.', 'ok', 'index.php');
        case 'tugas': $t = wajib('teks', 'Tugasan'); if (!val('SELECT 1 FROM projek WHERE id=?', [$id])) { throw new Ralat('Projek tidak wujud.'); } q('INSERT INTO tugasan (projek_id,teks) VALUES (?,?)', [$id, $t]); redirect($u);
        case 'tugas_siap': q('UPDATE tugasan SET siap=1-siap WHERE id=?', [$id]); redirect($u);
        case 'tugas_padam': q('DELETE FROM tugasan WHERE id=?', [$id]); redirect($u);
        case 'temu': $t = simpan_temu($id, $uid); back('Temu janji disimpan.', 'ok', 'index.php?hari=' . $t);
        case 'temu_padam': q('DELETE FROM temu WHERE id=? AND user_id=?', [$id, $uid]); back('Temu janji dipadam.', 'ok', $u);
        case 'mesej': $t = wajib('teks', 'Mesej', 2000); if ($id === $uid || !val('SELECT 1 FROM users WHERE id=? AND aktif=1', [$id])) { throw new Ralat('Penerima tidak sah.'); } q('INSERT INTO mesej (dari,kepada,teks) VALUES (?,?,?)', [$uid, $id, $t]); redirect("mesej.php?dengan=$id");
        case 'invois': $no = cipta_invois(); back("$no dicipta.", 'ok', $u);
        case 'bayar': $x = row('SELECT * FROM invois WHERE id=?', [$id]); if (!$x) { throw new Ralat('Invois tidak wujud.'); }
            if ($x['dibayar'] && !adalah_admin()) { throw new Ralat('Hanya admin boleh membatalkan bayaran.'); }
            q('UPDATE invois SET dibayar=? WHERE id=?', [$x['dibayar'] ? null : hari_ini(), $id]); audit(($x['dibayar'] ? 'Batal bayaran ' : 'Bayaran ') . $x['no']); back($x['no'] . ($x['dibayar'] ? ' ditanda belum dibayar.' : ' ditanda dibayar.'), 'ok', $u);
        case 'profil': q('INSERT INTO profil (user_id,kerja,tel,waktu) VALUES (?,?,?,?) ON CONFLICT(user_id) DO UPDATE SET kerja=excluded.kerja,tel=excluded.tel,waktu=excluded.waktu', [$uid, mb_substr(post('kerja'), 0, 80), mb_substr(post('tel'), 0, 30), mb_substr(post('waktu'), 0, 120)]); q('UPDATE users SET nama=? WHERE id=?', [wajib('nama', 'Nama', 80), $uid]); back('Profil disimpan.', 'ok', 'tetapan.php');
        case 'studio': need_admin(); q('UPDATE studio SET nama=?,alamat=?,bank=? WHERE id=1', [wajib('nama_studio', 'Nama studio'), mb_substr(post('alamat'), 0, 300), mb_substr(post('bank'), 0, 200)]); audit('Kemas kini butiran studio'); back('Butiran studio disimpan.', 'ok', 'tetapan.php');
    }
} catch (Ralat $r) {
    $b = ['projek' => 'projek', 'temu' => 'temu', 'invois' => 'invois'][$act] ?? null;
    if ($b) { $u .= (str_contains($u, '?') ? '&' : '?') . "borang=$b" . ($id ? "&rid=$id" : ''); }
    gagal($r->getMessage(), $u);
}
redirect('index.php');
