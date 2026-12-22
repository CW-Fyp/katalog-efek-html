<?php
/* Logik perniagaan RumahSewa. Satu tempat supaya sama di semua halaman. */
function bulan_semasa(): string { return date('Y-m'); }
function tambah_bulan(string $ym, int $n): string { return (new DateTimeImmutable($ym . '-01'))->modify(($n >= 0 ? '+' : '') . $n . ' month')->format('Y-m'); }
function bil_bulan(string $a, string $b): int { $x = new DateTimeImmutable($a . '-01'); $y = new DateTimeImmutable($b . '-01'); return ((int)$y->format('Y') - (int)$x->format('Y')) * 12 + (int)$y->format('n') - (int)$x->format('n'); }
/* Bulan tertunggak bagi seorang penyewa aktif: dari bulan mula hingga bulan semasa (atau bulan tamat), tolak yang dibayar, hanya selepas tempoh rahmat. */
function tunggakan(?int $penyewaId = null): array {
    global $APP; $out = [];
    $sql = 'SELECT p.*, r.alamat, r.sewa FROM penyewa p JOIN rumah r ON r.id=p.rumah_id WHERE p.aktif=1' . ($penyewaId ? ' AND p.id=' . (int)$penyewaId : '') . ' ORDER BY p.nama';
    $hari = new DateTimeImmutable('today');
    foreach (rows($sql) as $p) {
        $dibayar = array_column(rows('SELECT bulan FROM bayaran WHERE penyewa_id=?', [$p['id']]), 'bulan');
        $akhir = min(bulan_semasa(), substr($p['tamat'], 0, 7));
        $lewat = []; $denda = 0.0;
        for ($b = substr($p['mula'], 0, 7); $b <= $akhir; $b = tambah_bulan($b, 1)) {
            if (in_array($b, $dibayar, true)) { continue; }
            $tarikhLewat = (new DateTimeImmutable($b . '-01'))->modify('+' . (int)$APP['tempoh_rahmat'] . ' days');
            if ($hari <= $tarikhLewat) { continue; }
            $lewat[] = $b;
            $denda += $p['sewa'] * $APP['denda_peratus'] / 100 * max(1, bil_bulan($b, bulan_semasa()));   // setiap bulan lewat dikenakan %
        }
        if ($lewat) { $out[] = ['p' => $p, 'bulan' => $lewat, 'baki' => count($lewat) * (float)$p['sewa'], 'denda' => round($denda, 2)]; }
    }
    return $out;
}
function penyewa_aktif_rumah(int $rumahId): ?array { return row('SELECT * FROM penyewa WHERE rumah_id=? AND aktif=1', [$rumahId]); }
function no_resit(int $id): string { return 'RS-' . str_pad((string)$id, 6, '0', STR_PAD_LEFT); }
