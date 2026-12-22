<?php
/* Semua data milik seorang pengguna: setiap pertanyaan MESTI ditapis dengan user_id. */
const BIDANG = ['Reka bentuk' => '#9b1c51', 'Pemasaran' => '#e08a1e', 'Operasi' => '#2b7a78'];
const UTAMA = ['Tinggi', 'Sederhana', 'Rendah'];
const TEMPOH = [30 => '30 minit', 60 => '1 jam', 90 => '1 jam 30 minit', 120 => '2 jam', 180 => '3 jam'];
function uid(): int { global $ME; return (int)($ME['id'] ?? 0); }
function tema(): string { return val('SELECT tema FROM gaya WHERE user_id=?', [uid()]) ?? 'cerah'; }
function jam(int $m): string { return sprintf('%02d:%02d', intdiv($m, 60) % 24, $m % 60); }
function wajib(string $k, string $label, int $maks = 120): string { $v = post($k); if ($v === '') { throw new Ralat("$label diperlukan."); } if (mb_strlen($v) > $maks) { throw new Ralat("$label terlalu panjang (maksimum $maks aksara)."); } return $v; }
function tugas(string $w = '1', array $p = []): array { return rows("SELECT * FROM tugas WHERE user_id=? AND $w ORDER BY akhir,id", [uid(), ...$p]); }
function acara(string $t): array { return rows('SELECT * FROM acara WHERE user_id=? AND tarikh=? ORDER BY mula', [uid(), $t]); }
function purata(array $L): int { return $L ? (int)round(array_sum(array_column($L, 'maju')) / count($L)) : 0; }
/* Notifikasi dijana daripada data sebenar; jadual dibaca hanya menyimpan kuncinya. */
function notis(): array {
    static $o = null; if ($o !== null) { return $o; } $o = []; $h = hari_ini(); $b = array_flip(array_column(rows('SELECT kunci FROM dibaca WHERE user_id=?', [uid()]), 'kunci'));
    foreach (tugas('maju<100 AND akhir<=?', [$h]) as $x) { $l = $x['akhir'] < $h; $o[] = ['k' => ($l ? 'l' : 'h') . $x['id'] . $x['akhir'], 'borang' => 'tugas', 'id' => $x['id'], 'nama' => $x['nama'], 'info' => $l ? 'Lewat ' . hari_antara($x['akhir'], $h) . ' hari' : 'Perlu siap hari ini', 'w' => $l ? '#c81e3a' : '#e08a1e']; }
    foreach (acara($h) as $x) { $o[] = ['k' => 'a' . $x['id'] . $x['tarikh'] . $x['mula'], 'borang' => 'acara', 'id' => $x['id'], 'nama' => $x['nama'], 'info' => jam($x['mula']) . ($x['tempat'] !== '' ? ', ' . $x['tempat'] : ''), 'w' => '#2b7a78']; }
    foreach ($o as &$n) { $n['baru'] = !isset($b[$n['k']]); } return $o;
}
function simpan_tugas(int $id): void {
    $n = wajib('nama', 'Tugasan'); $m = post('maju');
    if (!isset(BIDANG[post('bidang')]) || !in_array(post('utama'), UTAMA, true)) { throw new Ralat('Bidang atau keutamaan tidak sah.'); }
    if (!sah_tarikh(post('akhir'))) { throw new Ralat('Tarikh akhir tidak sah.'); }
    if (!ctype_digit($m) || (int)$m > 100) { throw new Ralat('Kemajuan mesti 0 hingga 100.'); }
    $lama = $id ? row('SELECT * FROM tugas WHERE id=? AND user_id=?', [$id, uid()]) : null; if ($id && !$lama) { throw new Ralat('Tugasan tidak dijumpai.'); }
    $s = (int)$m === 100 ? ($lama['siap_pada'] ?? hari_ini()) : null;
    if ($id) { q('UPDATE tugas SET nama=?,bidang=?,utama=?,akhir=?,maju=?,siap_pada=? WHERE id=? AND user_id=?', [$n, post('bidang'), post('utama'), post('akhir'), (int)$m, $s, $id, uid()]); }
    else { q('INSERT INTO tugas (user_id,nama,bidang,utama,akhir,maju,siap_pada) VALUES (?,?,?,?,?,?,?)', [uid(), $n, post('bidang'), post('utama'), post('akhir'), (int)$m, $s]); }
}
function simpan_acara(int $id): string {
    $n = wajib('nama', 'Acara'); $t = post('tarikh'); $j = post('masa'); $p = (int)post('tempoh');
    if (!sah_tarikh($t) || !sah_masa($j) || !isset(TEMPOH[$p])) { throw new Ralat('Tarikh, masa atau tempoh tidak sah.'); }
    $a = (int)substr($j, 0, 2) * 60 + (int)substr($j, 3); $z = $a + $p; if ($z > 1440) { throw new Ralat('Acara tidak boleh melepasi tengah malam.'); }
    return tx_segera(function () use ($id, $n, $t, $a, $z) {
        $c = row('SELECT * FROM acara WHERE user_id=? AND tarikh=? AND id<>? AND mula<? AND tamat>?', [uid(), $t, $id, $z, $a]); if ($c) { throw new Ralat('Bertindih dengan "' . $c['nama'] . '" (' . jam($c['mula']) . ' – ' . jam($c['tamat']) . ').'); }
        $d = [$n, $t, $a, $z, mb_substr(post('tempat'), 0, 120)];
        if ($id) { q('UPDATE acara SET nama=?,tarikh=?,mula=?,tamat=?,tempat=? WHERE id=? AND user_id=?', [...$d, $id, uid()]); } else { q('INSERT INTO acara (nama,tarikh,mula,tamat,tempat,user_id) VALUES (?,?,?,?,?,?)', [...$d, uid()]); }
        return $t;
    });
}
function simpan_nota(int $id): void {
    $n = wajib('nama', 'Tajuk'); $i = mb_substr(post('isi'), 0, 10000);
    if ($id) { q('UPDATE nota SET nama=?,isi=?,kemas=? WHERE id=? AND user_id=?', [$n, $i, hari_ini(), $id, uid()]); } else { q('INSERT INTO nota (user_id,nama,isi,kemas) VALUES (?,?,?,?)', [uid(), $n, $i, hari_ini()]); }
}
/* ---- paparan ---- */
function balik_sini(): string { return basename($_SERVER['SCRIPT_NAME']) . pautan(['borang' => null, 'rid' => null]); }
function buka(string $b, $id = null): string { return e(pautan(['borang' => $b, 'rid' => $id])); }
function baris_tugas(array $x): string {
    $s = $x['maju'] == 100;
    return '<div class="dl tr' . ($s ? ' s' : '') . '"><form method="post" action="simpan.php">' . csrf_field() . '<input type="hidden" name="act" value="siap"><input type="hidden" name="id" value="' . $x['id'] . '"><input type="hidden" name="balik" value="' . e(balik_sini()) . '"><button aria-pressed="' . ($s ? 'true' : 'false') . '" aria-label="Siap: ' . e($x['nama']) . '">' . ($s ? ik('cek') : '') . '</button></form><a href="' . buka('tugas', $x['id']) . '"><b>' . e($x['nama']) . '</b><small>' . e($x['bidang']) . ' · ' . ($x['akhir'] === hari_ini() ? 'hari ini' : tkh($x['akhir'])) . '</small></a><div><small class="num">' . $x['maju'] . '%</small><div class="mj"><i style="width:' . $x['maju'] . '%"></i></div></div></div>';
}
function kad_acara(string $t): string { return implode('', array_map(fn($x) => '<a class="dl" href="' . buka('acara', $x['id']) . '"><small class="mut num">' . jam($x['mula']) . ' – ' . jam($x['tamat']) . '</small><br><b>' . e($x['nama']) . '</b>' . ($x['tempat'] !== '' ? '<br><small class="mut">' . e($x['tempat']) . '</small>' : '') . '</a>', acara($t))) ?: '<p class="kosong">Tiada acara.</p>'; }
function kad_notis(array $n): string { return '<a class="dl" style="--w:' . $n['w'] . ($n['baru'] ? '' : ';opacity:.65') . '" href="' . buka($n['borang'], $n['id']) . '"><span class="kh"><b class="tt">' . e($n['nama']) . '</b>' . ($n['baru'] ? badge('Baharu', 'Tinggi') : '') . '</span><small class="mut">' . e($n['info']) . '</small></a>'; }
function dialog_semasa(): string {
    $b = get('borang'); $id = (int)get('rid'); if (!in_array($b, ['tugas', 'acara', 'nota'], true)) { return ''; }
    $r = $id ? row("SELECT * FROM $b WHERE id=? AND user_id=?", [$id, uid()]) : null; $h = sah_tarikh(get('hari')) ? get('hari') : hari_ini(); $p = $r ? ['act' => $b . '_padam', 'id' => $r['id']] : null; $sr = ['act' => $b, 'id' => $r['id'] ?? 0];
    if ($b === 'tugas') { return dialog_borang($r ? 'Ubah tugasan' : 'Tugasan baharu', 'simpan.php', $sr, medan('nama', 'Tugasan', 'text', lama('nama', $r['nama'] ?? ''), ['req' => 1, 'maxlength' => 120]) . medan('bidang', 'Bidang', 'select', lama('bidang', $r['bidang'] ?? get('bidang')), ['opts' => array_combine(array_keys(BIDANG), array_keys(BIDANG))]) . medan('utama', 'Keutamaan', 'select', lama('utama', $r['utama'] ?? 'Sederhana'), ['opts' => array_combine(UTAMA, UTAMA)]) . medan('akhir', 'Tarikh akhir', 'date', lama('akhir', $r['akhir'] ?? $h), ['req' => 1]) . medan('maju', 'Kemajuan (%)', 'number', lama('maju', $r['maju'] ?? 0), ['req' => 1, 'min' => 0, 'max' => 100]), $p); }
    if ($b === 'acara') { return dialog_borang($r ? 'Ubah acara' : 'Acara baharu', 'simpan.php', $sr, medan('nama', 'Acara', 'text', lama('nama', $r['nama'] ?? ''), ['req' => 1, 'maxlength' => 120]) . medan('tarikh', 'Tarikh', 'date', lama('tarikh', $r['tarikh'] ?? $h), ['req' => 1]) . medan('masa', 'Masa mula', 'time', lama('masa', $r ? jam($r['mula']) : '10:00'), ['req' => 1]) . medan('tempoh', 'Tempoh', 'select', lama('tempoh', $r ? $r['tamat'] - $r['mula'] : 60), ['opts' => TEMPOH]) . medan('tempat', 'Tempat', 'text', lama('tempat', $r['tempat'] ?? ''), ['maxlength' => 120]), $p); }
    return dialog_borang($r ? 'Ubah nota' : 'Nota baharu', 'simpan.php', $sr, medan('nama', 'Tajuk', 'text', lama('nama', $r['nama'] ?? ''), ['req' => 1, 'maxlength' => 120]) . medan('isi', 'Isi', 'textarea', lama('isi', $r['isi'] ?? ''), ['rows' => 7, 'maxlength' => 10000]), $p);
}
