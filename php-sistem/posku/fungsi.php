<?php
function no_jualan(int $id): string { return 'R' . str_pad((string)$id, 6, '0', STR_PAD_LEFT); }
function tunai_hari(string $t): float { return (float)val("SELECT COALESCE(SUM(jumlah),0) FROM jualan WHERE tarikh=? AND status='Sah' AND kaedah='Tunai'", [$t]); }
function hari_ditutup(string $t): bool { return (bool)val('SELECT 1 FROM tutup WHERE tarikh=?', [$t]); }
/* Jualan baharu. Klien hanya menghantar [{id, qty}]; HARGA dibaca semula daripada pangkalan data
   (klien tidak boleh menetapkan harga). Stok ditolak dalam transaksi berkunci. */
function buat_jualan(array $item, string $kaedah, float $diterima, float $diskaun): int {
    global $ME;
    if (!in_array($kaedah, ['Tunai', 'QR', 'Kad'], true)) { throw new Ralat('Kaedah bayaran tidak sah.'); }
    if (!$item) { throw new Ralat('Troli kosong.'); }
    if (hari_ditutup(hari_ini())) { throw new Ralat('Hari ini sudah ditutup. Jualan baharu tidak dibenarkan.'); }
    return tx_segera(function () use ($item, $kaedah, $diterima, $diskaun, $ME) {
        $baris = []; $jumlah = 0.0; $gabung = [];
        foreach ($item as $i) { $id = (int)($i['id'] ?? 0); $qty = (int)($i['qty'] ?? 0); if ($id < 1 || $qty < 1 || $qty > 9999) { throw new Ralat('Item tidak sah.'); } $gabung[$id] = ($gabung[$id] ?? 0) + $qty; }
        foreach ($gabung as $id => $qty) {
            $p = row('SELECT * FROM produk WHERE id=? AND aktif=1', [$id]); if (!$p) { throw new Ralat('Produk tidak ditemui atau tidak aktif.'); }
            if ($p['stok'] < $qty) { throw new Ralat('Stok ' . $p['nama'] . ' tidak mencukupi (baki ' . $p['stok'] . ').'); }
            $baris[] = [$p, $qty]; $jumlah += $p['harga'] * $qty;
        }
        if ($diskaun < 0 || $diskaun > $jumlah) { throw new Ralat('Diskaun tidak sah.'); }
        $jumlah = round($jumlah - $diskaun, 2);
        if ($kaedah === 'Tunai') { if ($diterima + 0.001 < $jumlah) { throw new Ralat('Wang diterima kurang daripada jumlah (' . rm($jumlah) . ').'); } } else { $diterima = $jumlah; }
        $baki = round($diterima - $jumlah, 2);
        q('INSERT INTO jualan (no,tarikh,jumlah,diskaun,kaedah,diterima,baki,user_id) VALUES (?,?,?,?,?,?,?,?)', ['TMP' . bin2hex(random_bytes(4)), hari_ini(), $jumlah, $diskaun, $kaedah, $diterima, $baki, $ME['id'] ?? null]);
        $jid = last_id(); q('UPDATE jualan SET no=? WHERE id=?', [no_jualan($jid), $jid]);
        foreach ($baris as [$p, $qty]) {
            q('INSERT INTO jualan_item (jualan_id,produk_id,nama,harga,kos,qty) VALUES (?,?,?,?,?,?)', [$jid, $p['id'], $p['nama'], $p['harga'], $p['kos'], $qty]);
            q('UPDATE produk SET stok=stok-? WHERE id=?', [$qty, $p['id']]);
        }
        return $jid;
    });
}
function batal_jualan(int $id, string $sebab): void {
    if ($sebab === '') { throw new Ralat('Sebab pembatalan wajib diisi.'); }
    tx_segera(function () use ($id, $sebab) {
        $j = row('SELECT * FROM jualan WHERE id=?', [$id]); if (!$j || $j['status'] !== 'Sah') { throw new Ralat('Jualan tidak boleh dibatalkan.'); }
        if (hari_ditutup($j['tarikh'])) { throw new Ralat('Hari jualan itu sudah ditutup.'); }
        foreach (rows('SELECT produk_id, qty FROM jualan_item WHERE jualan_id=?', [$id]) as $i) { q('UPDATE produk SET stok=stok+? WHERE id=?', [$i['qty'], $i['produk_id']]); }
        q("UPDATE jualan SET status='Batal', sebab_batal=? WHERE id=?", [$sebab, $id]);
    });
    audit('Batal jualan ' . no_jualan($id) . ': ' . $sebab);
}
