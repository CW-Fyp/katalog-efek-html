<?php
function cuti_umum_set(): array { return array_column(rows('SELECT tarikh FROM cuti_umum'), 'tarikh', 'tarikh'); }
function hari_bekerja(string $mula, string $tamat): int {   // Isnin–Jumaat, kecuali cuti umum
    $u = cuti_umum_set(); $n = 0; for ($d = new DateTimeImmutable($mula), $t = new DateTimeImmutable($tamat); $d <= $t; $d = $d->modify('+1 day')) { if ((int)$d->format('N') < 6 && !isset($u[$d->format('Y-m-d')])) { $n++; } } return $n;
}
function cuti_terpakai(int $staf, int $tahun): int { return (int)val("SELECT COALESCE(SUM(hari),0) FROM cuti WHERE staf_id=? AND jenis='Tahunan' AND status IN ('Lulus','Menunggu') AND substr(mula,1,4)=?", [$staf, (string)$tahun]); }
function minit(string $a, string $b): int { return (int)round((strtotime("2000-01-01 $b") - strtotime("2000-01-01 $a")) / 60); }
/* Punch: kali pertama = masuk, kali kedua = keluar, kali ketiga ditolak. PIN dikunci 10 minit selepas 5 kali salah. */
function punch(int $id, string $pin): array {
    global $APP;
    // Kegagalan dikembalikan (bukan dilempar) supaya kiraan percubaan PIN kekal disimpan; Ralat dilempar selepas transaksi.
    $h = tx_segera(function () use ($id, $pin, $APP) {
        $s = row('SELECT * FROM staf WHERE id=? AND aktif=1', [$id]); if (!$s || $s['pin_hash'] === '') { return ['err', 'ID atau PIN salah.']; }
        if ($s['kunci_hingga'] > time()) { return ['err', 'Terlalu banyak percubaan. Cuba lagi dalam ' . ceil(($s['kunci_hingga'] - time()) / 60) . ' minit.']; }
        if (!password_verify($pin, $s['pin_hash'])) { $g = $s['gagal'] + 1; q('UPDATE staf SET gagal=?, kunci_hingga=? WHERE id=?', [$g, $g >= 5 ? time() + 600 : 0, $id]); if ($g >= 5) { q('UPDATE staf SET gagal=0 WHERE id=?', [$id]); } return ['err', 'ID atau PIN salah.']; }
        q('UPDATE staf SET gagal=0, kunci_hingga=0 WHERE id=?', [$id]); $t = hari_ini(); $jam = date('H:i');
        $cuti = row("SELECT 1 x FROM cuti WHERE staf_id=? AND status='Lulus' AND ? BETWEEN mula AND tamat", [$id, $t]); if ($cuti) { return ['err', 'Anda sedang bercuti hari ini.']; }
        $h = row('SELECT * FROM hadir WHERE staf_id=? AND tarikh=?', [$id, $t]);
        if (!$h) { q('INSERT INTO hadir (staf_id,tarikh,masuk) VALUES (?,?,?)', [$id, $t, $jam]); $lewat = max(0, minit($APP['waktu_masuk'], $jam) - (int)$APP['toleransi_minit']); return ['masuk', $s['nama'], $jam, $lewat]; }
        if ($h['keluar']) { return ['err', 'Anda sudah punch keluar hari ini (' . $h['keluar'] . ').']; }
        if (minit($h['masuk'], $jam) < 1) { return ['err', 'Tunggu sekurang-kurangnya 1 minit selepas masuk.']; }
        q('UPDATE hadir SET keluar=? WHERE id=?', [$jam, $h['id']]); return ['keluar', $s['nama'], $jam, 0];
    });
    if ($h[0] === 'err') { throw new Ralat($h[1]); } return $h;
}
/* Ringkasan bulan untuk seorang staf. Tidak hadir = hari bekerja (hingga hari ini) tanpa rekod dan tanpa cuti lulus. */
function ringkas_bulan(array $s, string $bulan): array {
    global $APP; $mula = $bulan . '-01'; $akhir = (new DateTimeImmutable($mula))->modify('last day of this month')->format('Y-m-d'); $had = min($akhir, hari_ini());
    $hadir = rows('SELECT * FROM hadir WHERE staf_id=? AND tarikh BETWEEN ? AND ?', [$s['id'], $mula, $akhir]); $kerja = hari_bekerja($mula, $had); $lewatH = 0; $lewatM = 0; $otM = 0;
    foreach ($hadir as $h) { if ($h['masuk']) { $l = minit($APP['waktu_masuk'], $h['masuk']) - (int)$APP['toleransi_minit']; if ($l > 0) { $lewatH++; $lewatM += $l; } } if ($h['keluar'] && $h['keluar'] > $APP['waktu_keluar']) { $otM += minit($APP['waktu_keluar'], $h['keluar']); } }
    $cutiH = 0; foreach (rows("SELECT * FROM cuti WHERE staf_id=? AND status='Lulus' AND mula<=? AND tamat>=?", [$s['id'], $akhir, $mula]) as $c) { $cutiH += hari_bekerja(max($c['mula'], $mula), min($c['tamat'], $had)); }
    $hadirH = count(array_filter($hadir, fn($h) => $h['masuk'])); $tak = max(0, $kerja - $hadirH - $cutiH);
    $harian = $s['gaji'] / $APP['hari_kerja_bulan']; $ot = round(($otM / 60) * ($harian / $APP['jam_sehari']) * $APP['kadar_ot'], 2); $pot = round($tak * $harian, 2);
    return ['kerja' => $kerja, 'hadir' => $hadirH, 'cuti' => $cutiH, 'tak' => $tak, 'lewat_hari' => $lewatH, 'lewat_min' => $lewatM, 'ot_min' => $otM, 'ot' => $ot, 'potong' => $pot, 'bersih' => round($s['gaji'] + $ot - $pot, 2)];
}
