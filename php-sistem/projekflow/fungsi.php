<?php
const STATUS_TUGAS = ['Todo', 'Sedang', 'Semak', 'Siap'];
function deps_ids(int $t): array { return array_map('intval', array_column(rows('SELECT dep_id FROM dep WHERE tugas_id=?', [$t]), 'dep_id')); }
function boleh_capai(int $dari, int $ke): bool {   // adakah $ke boleh dicapai daripada $dari melalui kebergantungan? (untuk elak kitaran)
    $lihat = []; $s = [$dari]; while ($s) { $x = array_pop($s); if ($x === $ke) { return true; } if (isset($lihat[$x])) { continue; } $lihat[$x] = 1; foreach (deps_ids($x) as $d) { $s[] = $d; } } return false;
}
function simpan_deps(int $t, array $deps): void {
    $p = (int)val('SELECT projek_id FROM tugas WHERE id=?', [$t]); $deps = array_values(array_unique(array_map('intval', $deps)));
    foreach ($deps as $d) { if ($d === $t) { throw new Ralat('Tugas tidak boleh bergantung pada dirinya sendiri.'); } if ((int)val('SELECT projek_id FROM tugas WHERE id=?', [$d]) !== $p) { throw new Ralat('Kebergantungan mesti dalam projek yang sama.'); } }
    tx_segera(function () use ($t, $deps) { q('DELETE FROM dep WHERE tugas_id=?', [$t]); foreach ($deps as $d) { if (boleh_capai($d, $t)) { throw new Ralat('Kebergantungan ini menyebabkan kitaran (bulatan).'); } q('INSERT INTO dep (tugas_id,dep_id) VALUES (?,?)', [$t, $d]); } });
}
/* Jadual: laluan hadapan (mula terawal) dan belakang (mula terlewat), slack dan laluan kritikal. Hari = tempoh kalendar. */
function jadual(int $p): array {
    $pr = row('SELECT * FROM projek WHERE id=?', [$p]); $T = []; foreach (rows('SELECT t.*, a.nama ahli FROM tugas t LEFT JOIN ahli a ON a.id=t.ahli_id WHERE t.projek_id=?', [$p]) as $t) { $T[(int)$t['id']] = $t + ['dep' => deps_ids((int)$t['id']), 'suc' => []]; }
    foreach ($T as $id => $t) { foreach ($t['dep'] as $d) { if (isset($T[$d])) { $T[$d]['suc'][] = $id; } } }
    $order = []; $in = array_map(fn($t) => count($t['dep']), $T); $q = array_keys(array_filter($in, fn($n) => $n === 0)); while ($q) { $x = array_shift($q); $order[] = $x; foreach ($T[$x]['suc'] as $s) { if (--$in[$s] === 0) { $q[] = $s; } } }
    if (count($order) !== count($T)) { throw new Ralat('Kitaran dikesan dalam kebergantungan.'); }
    foreach ($order as $id) { $es = 0; foreach ($T[$id]['dep'] as $d) { $es = max($es, $T[$d]['ef'] + 1); } $T[$id]['es'] = $es; $T[$id]['ef'] = $es + $T[$id]['tempoh'] - 1; }
    $tamat = $T ? max(array_column($T, 'ef')) : -1;
    foreach (array_reverse($order) as $id) { $lf = $tamat; foreach ($T[$id]['suc'] as $s) { $lf = min($lf, $T[$s]['ls'] - 1); } $T[$id]['lf'] = $lf; $T[$id]['ls'] = $lf - $T[$id]['tempoh'] + 1; $T[$id]['slack'] = $lf - $T[$id]['ef']; $T[$id]['kritikal'] = $T[$id]['slack'] === 0; }
    foreach ($T as $id => &$t) { $t['mula'] = tambah_hari($pr['mula'], $t['es']); $t['akhir'] = tambah_hari($pr['mula'], $t['ef']); $t['sekat'] = $t['status'] === 'Todo' && array_filter($t['dep'], fn($d) => $T[$d]['status'] !== 'Siap') ? true : false; } unset($t);
    $siap = $tamat >= 0 ? tambah_hari($pr['mula'], $tamat) : $pr['mula'];
    return ['projek' => $pr, 'tugas' => array_map(fn($i) => $T[$i], $order), 'tamat_hari' => $tamat + 1, 'siap' => $siap, 'lewat' => max(0, hari_antara($pr['sasaran'], $siap))];
}
function kemajuan(int $p): int { $r = row("SELECT COUNT(*) n, SUM(status='Siap') s FROM tugas WHERE projek_id=?", [$p]); return $r['n'] ? (int)round($r['s'] / $r['n'] * 100) : 0; }
function gerak_tugas(int $id, string $ke): void {
    $sah = ['Todo' => ['Sedang'], 'Sedang' => ['Semak', 'Todo'], 'Semak' => ['Siap', 'Sedang'], 'Siap' => ['Semak']];
    tx_segera(function () use ($id, $ke, $sah) {
        $t = row('SELECT * FROM tugas WHERE id=?', [$id]); if (!$t) { throw new Ralat('Tugas tidak dijumpai.'); } if (!in_array($ke, $sah[$t['status']] ?? [], true)) { throw new Ralat("Tidak boleh pindah {$t['status']} → $ke (ikut aliran Todo → Sedang → Semak → Siap)."); }
        if ($ke === 'Sedang' && $t['status'] === 'Todo') { foreach (deps_ids($id) as $d) { $dt = row('SELECT tajuk,status FROM tugas WHERE id=?', [$d]); if ($dt['status'] !== 'Siap') { throw new Ralat('Tidak boleh mula: menunggu "' . $dt['tajuk'] . '" siap.'); } } }
        if ($t['status'] === 'Siap') { foreach (rows('SELECT t.tajuk, t.status FROM dep JOIN tugas t ON t.id=dep.tugas_id WHERE dep.dep_id=?', [$id]) as $s) { if ($s['status'] !== 'Todo') { throw new Ralat('Tidak boleh buka semula: "' . $s['tajuk'] . '" sudah bermula.'); } } }
        q('UPDATE tugas SET status=?, siap_pada=? WHERE id=?', [$ke, $ke === 'Siap' ? hari_ini() : null, $id]);
    });
}
