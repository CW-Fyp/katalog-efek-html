<?php
function terjual(int $acara): int { return (int)val("SELECT COUNT(*) FROM tiket WHERE acara_id=? AND status!='Dibatalkan'", [$acara]); }
function kod_tiket(): string { do { $k = 'TK' . strtoupper(bin2hex(random_bytes(4))); } while (val('SELECT 1 FROM tiket WHERE kod=?', [$k])); return $k; }
function hari_ke_acara(array $a): int { return hari_antara(hari_ini(), $a['tarikh']); }
/* Beli tiket: semua semakan di pelayan, dalam transaksi berkunci supaya dua pembeli serentak tidak melepasi kapasiti. */
function beli_tiket(array $a, string $nama, string $tel, int $bil, string $promoKod): array {
    global $APP;
    if ($nama === '' || preg_replace('/\D/', '', $tel) === '' || strlen(preg_replace('/\D/', '', $tel)) < 9) { throw new Ralat('Nama dan nombor telefon sah diperlukan.'); }
    if ($bil < 1 || $bil > $APP['had_seorang']) { throw new Ralat('Bilangan tiket mesti 1 hingga ' . $APP['had_seorang'] . '.'); }
    return tx_segera(function () use ($a, $nama, $tel, $bil, $promoKod, $APP) {
        $a = row('SELECT * FROM acara WHERE id=? AND terbit=1', [$a['id']]); if (!$a) { throw new Ralat('Acara tidak tersedia.'); }
        if (hari_ke_acara($a) < 0) { throw new Ralat('Acara telah tamat.'); }
        $baki = $a['kapasiti'] - terjual((int)$a['id']); if ($baki <= 0) { throw new Ralat('Maaf, tiket habis dijual.'); } if ($bil > $baki) { throw new Ralat("Hanya $baki tiket tinggal."); }
        $telB = preg_replace('/\D/', '', $tel); $ada = (int)val("SELECT COUNT(*) FROM tiket WHERE acara_id=? AND tel=? AND status!='Dibatalkan'", [$a['id'], $telB]);
        if ($ada + $bil > $APP['had_seorang']) { throw new Ralat('Had ' . $APP['had_seorang'] . " tiket bagi setiap nombor telefon (anda sudah ada $ada)."); }
        $dis = 0; $pk = strtoupper($promoKod);
        if ($pk !== '') { $p = row('SELECT * FROM promo WHERE kod=? AND aktif=1', [$pk]); if (!$p || hari_ke_acara($a) < (int)$p['min_hari']) { throw new Ralat('Kod promosi tidak sah atau tamat tempoh' . ($p ? ' (perlu ' . $p['min_hari'] . ' hari atau lebih sebelum acara)' : '') . '.'); } $dis = (int)$p['peratus']; }
        $h = round($a['harga'] * (1 - $dis / 100), 2); $kod = [];
        for ($i = 0; $i < $bil; $i++) { $k = kod_tiket(); q('INSERT INTO tiket (acara_id,kod,pembeli,tel,harga,promo) VALUES (?,?,?,?,?,?)', [$a['id'], $k, $nama, $telB, $h, $dis ? $pk : '']); $kod[] = $k; }
        return ['kod' => $kod, 'harga' => $h, 'dis' => $dis];
    });
}
