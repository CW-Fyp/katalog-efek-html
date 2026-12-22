<?php
const FASA = ['Rangka', 'Reka bentuk', 'Prototaip', 'Selesai'];
function mesej_baru(): int { global $ME; return (int)val('SELECT COUNT(*) FROM mesej WHERE kepada=? AND dibaca=0', [$ME['id'] ?? 0]); }
/* Projek + kiraan tugasan dalam satu pertanyaan */
function senarai_projek(string $w = '1', array $p = []): array {
    return array_map(function ($x) { $x['pc'] = $x['n'] ? (int)round($x['s'] / $x['n'] * 100) : 0; $x['tutup'] = $x['fasa'] === 'Selesai' || $x['pc'] === 100; return $x; },
        rows("SELECT p.*, COUNT(t.id) n, COALESCE(SUM(t.siap),0) s FROM projek p LEFT JOIN tugasan t ON t.projek_id=p.id WHERE $w GROUP BY p.id ORDER BY p.akhir", $p));
}
function baki_hari(array $p): string { if ($p['tutup']) { return 'Siap'; } $n = hari_antara(hari_ini(), $p['akhir']); return $n < 0 ? 'Lewat ' . -$n . ' hari' : ($n === 0 ? 'Hari ini' : $n . ' hari lagi'); }
function rm_sen(int $s): string { return rm($s / 100); }
/* Wang disimpan dalam sen (integer) supaya jumlah tidak tersasar */
function ke_sen(string $v): int { if (!preg_match('/^\d{1,8}(\.\d{1,2})?$/', $v)) { throw new Ralat('Jumlah mesti nombor, contohnya 1200.50.'); } $s = (int)round((float)$v * 100); if ($s < 1) { throw new Ralat('Jumlah mesti lebih daripada 0.'); } return $s; }
function wajib(string $k, string $label, int $maks = 120): string { $v = post($k); if ($v === '') { throw new Ralat("$label diperlukan."); } if (mb_strlen($v) > $maks) { throw new Ralat("$label terlalu panjang (maksimum $maks aksara)."); } return $v; }

function simpan_projek(int $id): int {
    $n = wajib('nama', 'Nama projek'); $f = post('fasa'); $a = post('akhir');
    if (!in_array($f, FASA, true)) { throw new Ralat('Fasa tidak sah.'); }
    if (!sah_tarikh($a)) { throw new Ralat('Tarikh akhir tidak sah.'); }
    if (!$id && $a < hari_ini()) { throw new Ralat('Tarikh akhir telah berlalu.'); }
    if (val('SELECT 1 FROM projek WHERE nama=? AND id<>?', [$n, $id])) { throw new Ralat('Nama projek ini sudah digunakan.'); }
    if ($id) { q('UPDATE projek SET nama=?,klien=?,fasa=?,akhir=? WHERE id=?', [$n, mb_substr(post('klien'), 0, 120), $f, $a, $id]); }
    else { q('INSERT INTO projek (nama,klien,fasa,akhir) VALUES (?,?,?,?)', [$n, mb_substr(post('klien'), 0, 120), $f, $a]); $id = last_id(); }
    audit("Simpan projek $n"); return $id;
}
function padam_projek(int $id): void {
    if (val('SELECT 1 FROM invois WHERE projek_id=?', [$id])) { throw new Ralat('Projek ini ada invois, jadi tidak boleh dipadam. Tukar fasa kepada Selesai.'); }
    $n = val('SELECT nama FROM projek WHERE id=?', [$id]); q('DELETE FROM projek WHERE id=?', [$id]); audit("Padam projek $n");
}
function simpan_temu(int $id, int $uid): string {
    $n = wajib('nama', 'Perkara'); $t = post('tarikh'); $m = post('masa');
    if (!sah_tarikh($t) || !sah_masa($m)) { throw new Ralat('Tarikh atau masa tidak sah.'); }
    if (val('SELECT 1 FROM temu WHERE user_id=? AND tarikh=? AND masa=? AND id<>?', [$uid, $t, $m, $id])) { throw new Ralat('Sudah ada temu janji pada masa itu.'); }
    if ($id) { q('UPDATE temu SET nama=?,tarikh=?,masa=? WHERE id=? AND user_id=?', [$n, $t, $m, $id, $uid]); }
    else { q('INSERT INTO temu (user_id,nama,tarikh,masa) VALUES (?,?,?,?)', [$uid, $n, $t, $m]); }
    return $t;
}
/* Nombor INV-TAHUN-0001 berjujukan. Transaksi berkunci: dua orang serentak tak dapat nombor sama. */
function cipta_invois(): string {
    $sen = ke_sen(post('jumlah')); $b = wajib('butiran', 'Butiran', 200); $t = post('tarikh'); $p = (int)post('projek_id');
    if (!sah_tarikh($t)) { throw new Ralat('Tarikh tidak sah.'); }
    if (!val('SELECT 1 FROM projek WHERE id=?', [$p])) { throw new Ralat('Pilih projek yang wujud.'); }
    return tx_segera(function () use ($sen, $b, $t, $p) {
        $th = substr($t, 0, 4); $n = (int)val('SELECT MAX(CAST(substr(no,10) AS INTEGER)) FROM invois WHERE no LIKE ?', ["INV-$th-%"]) + 1; $no = sprintf('INV-%s-%04d', $th, $n);
        q('INSERT INTO invois (projek_id,no,butiran,sen,tarikh) VALUES (?,?,?,?,?)', [$p, $no, $b, $sen, $t]); audit("Cipta $no"); return $no;
    });
}
function dialog_semasa(): string {
    global $ME; $b = get('borang'); $id = (int)get('rid');
    if ($b === 'projek') { $r = $id ? row('SELECT * FROM projek WHERE id=?', [$id]) : null;
        return dialog_borang($r ? 'Ubah projek' : 'Projek baharu', 'simpan.php', ['act' => 'projek', 'id' => $r['id'] ?? 0], medan('nama', 'Nama projek', 'text', lama('nama', $r['nama'] ?? ''), ['req' => 1, 'maxlength' => 120]) . medan('klien', 'Klien', 'text', lama('klien', $r['klien'] ?? ''), ['maxlength' => 120]) . medan('fasa', 'Fasa', 'select', lama('fasa', $r['fasa'] ?? ''), ['opts' => array_combine(FASA, FASA)]) . medan('akhir', 'Tarikh akhir', 'date', lama('akhir', $r['akhir'] ?? tambah_hari(hari_ini(), 14)), ['req' => 1]), $r ? ['act' => 'projek_padam', 'id' => $r['id']] : null); }
    if ($b === 'temu') { $r = $id ? row('SELECT * FROM temu WHERE id=? AND user_id=?', [$id, $ME['id']]) : null; $h = sah_tarikh(get('hari')) ? get('hari') : hari_ini();
        return dialog_borang($r ? 'Ubah temu janji' : 'Temu janji baharu', 'simpan.php', ['act' => 'temu', 'id' => $r['id'] ?? 0], medan('nama', 'Perkara', 'text', lama('nama', $r['nama'] ?? ''), ['req' => 1, 'maxlength' => 120]) . medan('tarikh', 'Tarikh', 'date', lama('tarikh', $r['tarikh'] ?? $h), ['req' => 1]) . medan('masa', 'Masa', 'time', lama('masa', $r['masa'] ?? '10:00'), ['req' => 1]), $r ? ['act' => 'temu_padam', 'id' => $r['id']] : null); }
    if ($b === 'invois') { $o = array_column(rows('SELECT id,nama FROM projek ORDER BY nama'), 'nama', 'id');
        return dialog_borang('Invois baharu', 'simpan.php', ['act' => 'invois'], medan('projek_id', 'Projek', 'select', lama('projek_id'), ['opts' => $o, 'req' => 1]) . medan('butiran', 'Butiran', 'text', lama('butiran'), ['req' => 1, 'maxlength' => 200, 'placeholder' => 'Contoh: Reka bentuk laman, bayaran pertama']) . medan('jumlah', 'Jumlah (RM)', 'number', lama('jumlah'), ['req' => 1, 'min' => '0.01', 'step' => '0.01']) . medan('tarikh', 'Tarikh', 'date', lama('tarikh', hari_ini()), ['req' => 1])); }
    return '';
}
