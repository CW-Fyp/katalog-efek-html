<?php
function seed(PDO $pdo): void {
    $c = $pdo->prepare('INSERT INTO pelanggan (nama,syarikat,tel,email,sumber) VALUES (?,?,?,?,?)');
    foreach ([['Hafiz Rahman', 'Kedai Elektrik Hafiz', '0121110001', 'hafiz@contoh.test', 'Rujukan'], ['Lim Siew Mei', 'Mei Catering', '0121110002', 'mei@contoh.test', 'Media sosial'], ['Rosli Abu', 'Rosli Hardware', '0121110003', 'rosli@contoh.test', 'Pameran']] as $r) { $c->execute($r); }
    $p = $pdo->prepare('INSERT INTO peluang (pelanggan_id,tajuk,nilai,peringkat,jangka_tutup) VALUES (?,?,?,?,?)'); $b = fn($n) => date('Y-m-d', strtotime(($n >= 0 ? '+' : '-') . abs($n) . ' days'));
    $p->execute([1, 'Sistem inventori', 4800, 'Rundingan', $b(10)]); $p->execute([2, 'Laman web katering', 2500, 'Cadangan', $b(25)]); $p->execute([3, 'Sistem POS', 6000, 'Dihubungi', $b(40)]);
    $a = $pdo->prepare('INSERT INTO aktiviti (pelanggan_id,peluang_id,jenis,ringkasan,tarikh,susulan) VALUES (?,?,?,?,?,?)'); $a->execute([1, 1, 'Mesyuarat', 'Demo sistem, minta sebut harga akhir', $b(-3), $b(1)]); $a->execute([2, 2, 'WhatsApp', 'Hantar cadangan reka bentuk', $b(-1), $b(-1)]);
}
