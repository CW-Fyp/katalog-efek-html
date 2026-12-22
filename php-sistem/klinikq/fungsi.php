<?php
function purata_minit(int $dr = 0): float {
    global $APP; $r = (float)val("SELECT AVG((julianday(selesai)-julianday(mula))*1440) FROM giliran WHERE tarikh=? AND status='Selesai' AND mula IS NOT NULL AND selesai IS NOT NULL" . ($dr ? ' AND doktor_id=?' : ''), $dr ? [hari_ini(), $dr] : [hari_ini()]);
    return $r >= 1 ? round($r, 1) : (float)$APP['min_purata'];
}
function didepan(array $g): int { return (int)val("SELECT COUNT(*) FROM giliran WHERE tarikh=? AND doktor_id=? AND bil<? AND status IN ('Menunggu','Dipanggil','Dalam')", [$g['tarikh'], $g['doktor_id'], $g['bil']]); }
function anggaran(array $g): int { return (int)round(didepan($g) * purata_minit((int)$g['doktor_id'])); }
function ambil_nombor(int $dr, string $nama, string $tel, string $jenis = 'Walk-in', ?int $tj = null): array {
    global $APP;
    if ($jenis === 'Walk-in' && (hari_ini() . ' ' . date('H:i') > hari_ini() . ' ' . $APP['tutup'])) { throw new Ralat('Klinik telah tutup (' . $APP['buka'] . '–' . $APP['tutup'] . ').'); }
    if (mb_strlen($nama) > 60 || mb_strlen($tel) > 20) { throw new Ralat('Maklumat terlalu panjang.'); }
    return tx_segera(function () use ($dr, $nama, $tel, $jenis, $tj, $APP) {
        $d = row('SELECT * FROM doktor WHERE id=? AND aktif=1', [$dr]); if (!$d) { throw new Ralat('Doktor tidak tersedia.'); }
        if ($jenis === 'Walk-in' && (int)val("SELECT COUNT(*) FROM giliran WHERE tarikh=? AND doktor_id=? AND status='Menunggu'", [hari_ini(), $dr]) >= $APP['had_menunggu']) { throw new Ralat('Giliran penuh. Sila hubungi kaunter.'); }
        $tl = preg_replace('/\D/', '', $tel); if ($tl !== '' && $jenis === 'Walk-in' && val("SELECT 1 FROM giliran WHERE tarikh=? AND doktor_id=? AND tel=? AND status IN ('Menunggu','Dipanggil','Dalam')", [hari_ini(), $dr, $tl])) { throw new Ralat('Nombor telefon ini sudah mempunyai giliran aktif.'); }
        $bil = (int)val('SELECT COALESCE(MAX(bil),0)+1 FROM giliran WHERE tarikh=?', [hari_ini()]) ; $kod = $d['awalan'] . str_pad((string)$bil, 3, '0', STR_PAD_LEFT);
        q('INSERT INTO giliran (tarikh,bil,kod,doktor_id,nama,tel,jenis,temujanji_id) VALUES (?,?,?,?,?,?,?,?)', [hari_ini(), $bil, $kod, $dr, $nama, $tl, $jenis, $tj]); return row('SELECT * FROM giliran WHERE id=?', [last_id()]);
    });
}
/* Pilih pesakit seterusnya untuk doktor: temujanji yang masanya sudah tiba didahulukan, kemudian ikut nombor. */
function panggil_seterusnya(int $dr): array {
    return tx_segera(function () use ($dr) {
        if (val("SELECT 1 FROM giliran WHERE tarikh=? AND doktor_id=? AND status IN ('Dipanggil','Dalam')", [hari_ini(), $dr])) { throw new Ralat('Selesaikan pesakit semasa dahulu.'); }
        $g = row("SELECT * FROM giliran WHERE tarikh=? AND doktor_id=? AND status='Menunggu' ORDER BY (jenis='Temujanji') DESC, bil LIMIT 1", [hari_ini(), $dr]); if (!$g) { throw new Ralat('Tiada pesakit menunggu.'); }
        q("UPDATE giliran SET status='Dipanggil', panggil=datetime('now','localtime') WHERE id=?", [$g['id']]); return $g;
    });
}
function tukar_status(int $id, string $ke): void {
    $sah = ['Dipanggil' => ['Dalam', 'Tiada hadir', 'Menunggu'], 'Dalam' => ['Selesai']];
    tx_segera(function () use ($id, $ke, $sah) {
        $g = row('SELECT * FROM giliran WHERE id=?', [$id]); if (!$g) { throw new Ralat('Giliran tidak dijumpai.'); } if (!in_array($ke, $sah[$g['status']] ?? [], true)) { throw new Ralat("Tidak boleh tukar {$g['status']} → $ke."); }
        $set = ['Dalam' => ", mula=datetime('now','localtime')", 'Selesai' => ", selesai=datetime('now','localtime')", 'Tiada hadir' => ", selesai=datetime('now','localtime')", 'Menunggu' => ', panggil=NULL'][$ke] ?? '';
        q("UPDATE giliran SET status=? $set WHERE id=?", [$ke, $id]);
    });
}
function slot_masa(): array { global $APP; $o = []; for ($t = strtotime($APP['buka']); $t < strtotime($APP['tutup']); $t += $APP['slot_minit'] * 60) { $o[] = date('H:i', $t); } return $o; }
