<?php
function seed(PDO $pdo): void {
    $bln = fn($n) => (new DateTimeImmutable('first day of this month'))->modify(($n >= 0 ? '+' : '') . "$n month")->format('Y-m');
    $rm = [['12 Jalan Melur, Taman Indah', 'Teres', 3, 1200], ['B-3-5 Apartment Seri', 'Apartment', 3, 1500], ['7 Lorong Kenanga, Bandar Baru', 'Teres', 4, 1350], ['Unit 2 Kedai Jalan Mawar', 'Kedai', 0, 2200], ['Bilik 3, Rumah Kongsi Cempaka', 'Bilik', 1, 450]];
    $ins = $pdo->prepare('INSERT INTO rumah (alamat,jenis,bilik,sewa) VALUES (?,?,?,?)'); foreach ($rm as $r) { $ins->execute($r); }
    $py = [[1, 'Azlan Hashim', '0123450001', $bln(-8) . '-01', date('Y-m-d', strtotime('+5 months')), 2400, [-8, -7, -6, -5, -4, -3, -2]], [2, 'Kamariah Ismail', '0123450002', $bln(-6) . '-01', date('Y-m-d', strtotime('+40 days')), 3000, [-6, -5, -4, -3]], [3, 'Tan Mei Ling', '0123450003', $bln(-3) . '-01', date('Y-m-d', strtotime('+9 months')), 2700, [-3, -2, -1, 0]], [4, 'Syarikat Cendana (Ahmad)', '0123450004', $bln(-4) . '-01', date('Y-m-d', strtotime('+8 months')), 4400, [-4, -3, -2, -1]]];
    $ip = $pdo->prepare('INSERT INTO penyewa (rumah_id,nama,tel,mula,tamat,deposit) VALUES (?,?,?,?,?,?)'); $ib = $pdo->prepare('INSERT INTO bayaran (penyewa_id,bulan,jumlah,tarikh,kaedah) VALUES (?,?,?,?,?)');
    foreach ($py as $i => $p) { $ip->execute(array_slice($p, 0, 6)); $pid = (int)$pdo->lastInsertId(); $sewa = $rm[$p[0] - 1][3]; foreach ($p[6] as $n) { $b = $bln($n); $ib->execute([$pid, $b, $sewa, $b . '-03', $i % 2 ? 'Tunai' : 'DuitNow']); } }
    $ia = $pdo->prepare('INSERT INTO aduan (rumah_id,tajuk,butiran,status,kos,tarikh,selesai) VALUES (?,?,?,?,?,?,?)');
    $ia->execute([1, 'Paip dapur bocor', 'Bocor di bawah singki', 'Selesai', 85, date('Y-m-d', strtotime('-20 days')), date('Y-m-d', strtotime('-17 days'))]);
    $ia->execute([2, 'Penghawa dingin tidak sejuk', 'Bilik utama', 'Dibaiki', 0, date('Y-m-d', strtotime('-4 days')), null]);
    $ia->execute([3, 'Lampu koridor rosak', '', 'Baru', 0, date('Y-m-d'), null]);
}
