<?php
function seed(PDO $pdo): void {
    $pdo->exec("INSERT INTO pelanggan (nama,tel,email,alamat,tempoh_hari) VALUES ('Kedai Runcit Mawar','0121110011','mawar@contoh.test','Lot 5, Jalan Mawar',14),('Syarikat Bina Jaya','0121110022','akaun@binajaya.test','No 9, Taman Industri',30)");
    $h = fn($n) => date('Y-m-d', strtotime(($n >= 0 ? '-' : '+') . abs($n) . ' days'));; // $h(10) = 10 hari lepas; $h(-20) = 20 hari akan datang
    $i = $pdo->prepare("INSERT INTO invois (no,pelanggan_id,tarikh,akhir,status,sst) VALUES (?,?,?,?,'Dihantar',8)"); $it = $pdo->prepare('INSERT INTO invois_item (invois_id,perihal,qty,harga) VALUES (?,?,?,?)');
    $thn = date('Y'); $i->execute(["INV-$thn-0001", 1, $h(50), $h(36)]); $it->execute([1, 'Perkhidmatan reka bentuk', 1, 800]); $it->execute([1, 'Hosting setahun', 1, 250]);
    $i->execute(["INV-$thn-0002", 2, $h(10), $h(-20)]); $it->execute([2, 'Pembangunan laman web', 1, 3500]);
    $pdo->prepare('INSERT INTO bayaran (invois_id,tarikh,jumlah,kaedah) VALUES (?,?,?,?)')->execute([1, $h(40), 500, 'Pindahan']);
    $b = $pdo->prepare('INSERT INTO belanja (tarikh,kategori,perihal,jumlah) VALUES (?,?,?,?)'); $b->execute([$h(20), 'Sewa', 'Sewa pejabat', 900]); $b->execute([$h(8), 'Utiliti', 'Internet', 120]); $b->execute([$h(3), 'Pemasaran', 'Iklan', 250]);
}
