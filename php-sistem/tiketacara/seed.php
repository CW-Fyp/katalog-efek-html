<?php
function seed(PDO $pdo): void {
    $a = $pdo->prepare('INSERT INTO acara (nama,tarikh,masa,tempat,penerangan,kapasiti,harga) VALUES (?,?,?,?,?,?,?)');
    $a->execute(['Konsert Akustik Malam Sabtu', date('Y-m-d', strtotime('+21 days')), '20:00', 'Dewan Seri Mutiara', 'Malam santai bersama pemuzik tempatan.', 60, 45]);
    $a->execute(['Bengkel Fotografi Asas', date('Y-m-d', strtotime('+10 days')), '09:30', 'Studio Lensa', 'Belajar eksposur, komposisi dan suntingan ringkas.', 20, 80]);
    $a->execute(['Pasar Malam Seni', date('Y-m-d'), '18:00', 'Padang Awam', 'Hari ini! Masuk percuma, tiket untuk kawalan kapasiti.', 200, 0]);
    $pdo->exec("INSERT INTO promo (kod,peratus,min_hari) VALUES ('AWAL10',10,14),('RAYA20',20,0)");
    $t = $pdo->prepare('INSERT INTO tiket (acara_id,kod,pembeli,tel,harga,status) VALUES (?,?,?,?,?,?)');
    foreach ([[1, 'TKAAAA0001', 'Aisyah', '0121110001', 45, 'Sah'], [1, 'TKAAAA0002', 'Aisyah', '0121110001', 45, 'Sah'], [1, 'TKBBBB0003', 'Ben', '0121110002', 45, 'Sah'], [2, 'TKCCCC0004', 'Dina', '0121110003', 80, 'Sah'], [3, 'TKDDDD0005', 'Emir', '0121110004', 0, 'Sah'], [3, 'TKDDDD0006', 'Emir', '0121110004', 0, 'Digunakan']] as $x) { $t->execute($x); }
}
