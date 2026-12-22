<?php
function seed(PDO $pdo): void {
    $t = fn(int $n) => date('Y-m-d', strtotime(($n >= 0 ? '+' : '-') . abs($n) . ' days'));
    $a = $pdo->prepare('INSERT INTO tugas (user_id,nama,bidang,utama,akhir,maju,siap_pada) VALUES (1,?,?,?,?,?,?)');
    foreach ([['Kaji tiga pesaing', 'Reka bentuk', 'Tinggi', 0, 80, null], ['Reka kotak hadiah', 'Reka bentuk', 'Tinggi', 0, 40, null], ['Balas emel pembekal', 'Operasi', 'Rendah', 0, 100, 0], ['Tulis kapsyen minggu depan', 'Pemasaran', 'Sederhana', 1, 20, null], ['Susun gambar produk', 'Pemasaran', 'Rendah', 3, 0, null], ['Semak stok kotak', 'Operasi', 'Sederhana', -1, 60, null], ['Logo versi kecil', 'Reka bentuk', 'Sederhana', -1, 100, -1], ['Jadual hantaran', 'Operasi', 'Tinggi', -2, 100, -1], ['Poster jualan', 'Pemasaran', 'Tinggi', -3, 100, -3], ['Warna musim baharu', 'Reka bentuk', 'Rendah', -4, 100, -4], ['Kira kos bungkusan', 'Operasi', 'Sederhana', -4, 100, -4]] as [$n, $b, $u, $h, $m, $s]) { $a->execute([$n, $b, $u, $t($h), $m, $s === null ? null : $t($s)]); }
    $a = $pdo->prepare('INSERT INTO acara (user_id,nama,tarikh,mula,tamat,tempat) VALUES (1,?,?,?,?,?)');
    foreach ([['Mesyuarat pasukan', 0, 600, 630, 'Bilik 2'], ['Jumpa klien baharu', 0, 870, 930, 'Kafe di tingkat bawah'], ['Semakan reka bentuk', 2, 660, 750, 'Dalam talian'], ['Mesyuarat bulanan', 5, 960, 1020, 'Bilik besar']] as [$n, $h, $m, $z, $l]) { $a->execute([$n, $t($h), $m, $z, $l]); }
    $a = $pdo->prepare('INSERT INTO nota (user_id,nama,isi,kemas) VALUES (1,?,?,?)');
    $a->execute(['Idea kotak raya', "Kertas kraf, tali hijau, kad ucapan kecil.\nTanya harga untuk 200 unit.", $t(-1)]); $a->execute(['Soalan untuk klien', "Siapa pengguna utama?\nBila tarikh pelancaran?", $t(-3)]);
}
