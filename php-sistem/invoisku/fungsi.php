<?php
function sub_inv(int $id): float { return round((float)val('SELECT COALESCE(SUM(ROUND(qty*harga,2)),0) FROM invois_item WHERE invois_id=?', [$id]), 2); }
/* Jumlah: subjumlah − diskaun → SST pada baki → jumlah akhir. Kadar SST dibekukan pada invois semasa dihantar. */
function jumlah_inv(array $i): array {
    $sub = sub_inv((int)$i['id']); $net = max(0, round($sub - $i['diskaun'], 2)); $sst = round($net * $i['sst'] / 100, 2);
    return ['sub' => $sub, 'net' => $net, 'sst' => $sst, 'total' => round($net + $sst, 2)];
}
function dibayar(int $id): float { return round((float)val('SELECT COALESCE(SUM(jumlah),0) FROM bayaran WHERE invois_id=?', [$id]), 2); }
function baki_inv(array $i): float { return round(jumlah_inv($i)['total'] - dibayar((int)$i['id']), 2); }
/* Status paparan (terbitan): Draf / Batal / Dibayar / Separa / Lewat / Belum bayar */
function status_inv(array $i): array {
    if ($i['status'] === 'Draf') { return ['Draf', '']; } if ($i['status'] === 'Batal') { return ['Batal', 'bd']; }
    $b = baki_inv($i); if ($b <= 0.004) { return ['Dibayar', 'ok']; } if ($i['akhir'] < hari_ini()) { return ['Lewat', 'bd']; } return [dibayar((int)$i['id']) > 0 ? 'Separa' : 'Belum bayar', 'wn'];
}
function hantar_inv(int $id): string {
    return tx_segera(function () use ($id) {
        global $APP; $i = row('SELECT * FROM invois WHERE id=?', [$id]); if (!$i || $i['status'] !== 'Draf') { throw new Ralat('Hanya invois draf boleh dihantar.'); }
        if (!val('SELECT COUNT(*) FROM invois_item WHERE invois_id=?', [$id])) { throw new Ralat('Invois tiada item.'); }
        if (sub_inv($id) - $i['diskaun'] < 0) { throw new Ralat('Diskaun melebihi subjumlah.'); }
        $thn = substr(hari_ini(), 0, 4); $n = (int)val("SELECT COUNT(*) FROM invois WHERE no LIKE ?", ["INV-$thn-%"]) + 1; $no = sprintf('INV-%s-%04d', $thn, $n);
        q("UPDATE invois SET status='Dihantar', no=?, sst=?, tarikh=?, akhir=date(?, '+' || (SELECT tempoh_hari FROM pelanggan WHERE id=?) || ' days') WHERE id=?", [$no, $APP['sst_peratus'], hari_ini(), hari_ini(), $i['pelanggan_id'], $id]); return $no;
    });
}
function rekod_bayaran(int $id, float $jumlah, string $tarikh, string $kaedah, string $rujukan): void {
    tx_segera(function () use ($id, $jumlah, $tarikh, $kaedah, $rujukan) {
        $i = row('SELECT * FROM invois WHERE id=?', [$id]); if (!$i || $i['status'] !== 'Dihantar') { throw new Ralat('Bayaran hanya untuk invois yang telah dihantar.'); }
        if (!sah_tarikh($tarikh) || $tarikh > hari_ini()) { throw new Ralat('Tarikh bayaran tidak sah.'); } if ($tarikh < $i['tarikh']) { throw new Ralat('Tarikh bayaran lebih awal daripada invois.'); }
        if ($jumlah <= 0) { throw new Ralat('Jumlah mesti lebih daripada 0.'); } $b = baki_inv($i); if ($jumlah > $b + 0.004) { throw new Ralat('Jumlah melebihi baki (' . rm($b) . ').'); }
        q('INSERT INTO bayaran (invois_id,tarikh,jumlah,kaedah,rujukan) VALUES (?,?,?,?,?)', [$id, $tarikh, $jumlah, $kaedah, $rujukan]);
    });
}
