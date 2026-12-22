<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { redirect('index.php'); }
$act = post('act'); $id = (int)post('id'); $u = balik_ke();
try {
    switch ($act) {
        case 'tugas': simpan_tugas($id); back('Tugasan disimpan.', 'ok', $u);
        case 'acara': $t = simpan_acara($id); back('Acara disimpan.', 'ok', (str_starts_with($u, 'kalendar.php') ? 'kalendar.php' : 'index.php') . '?hari=' . $t);
        case 'nota': simpan_nota($id); back('Nota disimpan.', 'ok', $u);
        // Tanda siap simpan kemajuan asal, supaya boleh dipulihkan jika tersilap tekan
        case 'siap': q('UPDATE tugas SET sebelum=CASE WHEN maju<100 THEN maju ELSE sebelum END, siap_pada=CASE WHEN maju<100 THEN ? ELSE NULL END, maju=CASE WHEN maju<100 THEN 100 ELSE sebelum END WHERE id=? AND user_id=?', [hari_ini(), $id, uid()]); redirect($u);
        case 'tugas_padam': case 'acara_padam': case 'nota_padam': $j = substr($act, 0, -6); q("DELETE FROM $j WHERE id=? AND user_id=?", [$id, uid()]); back(ucfirst($j === 'tugas' ? 'tugasan' : $j) . ' dipadam.', 'ok', $u);
        case 'baca': tx(function () { q('DELETE FROM dibaca WHERE user_id=?', [uid()]); foreach (notis() as $n) { q('INSERT INTO dibaca (user_id,kunci) VALUES (?,?)', [uid(), $n['k']]); } }); redirect('notis.php');
        case 'tema': q('INSERT INTO gaya (user_id,tema) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET tema=excluded.tema', [uid(), tema() === 'gelap' ? 'cerah' : 'gelap']); redirect($u);
    }
} catch (Ralat $r) { gagal($r->getMessage(), $u . (str_contains($u, '?') ? '&' : '?') . "borang=$act" . ($id ? "&rid=$id" : '')); }
redirect('index.php');
