<?php
function seed(PDO $pdo): void {
    $ri = $pdo->prepare('INSERT INTO rider (nama,zon,tel) VALUES (?,?,?)'); foreach ([['Rizal', 'Utara', '0111110001'], ['Siva', 'Selatan', '0111110002'], ['Amir', 'Tengah', '0111110003']] as $r) { $ri->execute($r); }
    $b = $pdo->prepare('INSERT INTO bungkusan (awb,pengirim,penerima,tel_penerima,alamat,berat,cod,yuran,status,rider_id,gagal,cod_disetor,dicipta) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)'); $j = $pdo->prepare('INSERT INTO jejak (bungkusan_id,status,nota,masa) VALUES (?,?,?,?)');
    $d = [['KKAA11BB22', 'Kedai Bunga Ros', 'Puan Salmah', '0123330001', '12 Jalan Tulip, Taman Indah', 1.2, 0, 10, 'Dalam penghantaran', 1, 0, 0, -20], ['KKCC33DD44', 'Kedai Gajet Pro', 'Encik Lee', '0123330002', '8 Lorong Mawar, Bandar Baru', 0.6, 159, 7.59, 'Di hab', null, 0, 0, -10], ['KKEE55FF66', 'Butik Aisya', 'Cik Nurul', '0123330003', 'Blok C-3, Apartment Seri', 2, 89, 10.89, 'Dicipta', null, 0, 0, -2], ['KKGG77HH88', 'Kedai Buku Ilmu', 'Encik Ravi', '0123330004', '33 Jalan Kenanga', 3.5, 120, 11.2, 'Dihantar', 2, 0, 0, -50], ['KKHH99JJ00', 'Kedai Bunga Ros', 'Puan Aminah', '0123330005', '5 Jalan Cempaka', 0.8, 0, 6, 'Dihantar', 1, 0, 1, -70]];
    $flow = ['Dicipta', 'Diambil', 'Di hab', 'Dalam penghantaran', 'Dihantar'];
    foreach ($d as $x) { $h = array_pop($x); $t = date('Y-m-d H:i:s', strtotime("$h hours")); $b->execute([...$x, $t]); $id = (int)$pdo->lastInsertId(); foreach ($flow as $n => $s) { $j->execute([$id, $s, '', date('Y-m-d H:i:s', strtotime("$h hours +" . ($n * 3) . ' hours'))]); if ($s === $x[8]) { break; } } }
}
