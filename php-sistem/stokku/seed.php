<?php
function seed(PDO $pdo): void {
    $pdo->exec("INSERT INTO pembekal (nama,tel,tempoh_hari) VALUES ('Borong Maju Sdn Bhd','0123000111',3),('Kilang Plastik Utara','0123000222',10)");
    $b = $pdo->prepare('INSERT INTO barang (kod,nama,unit,kos,min_stok,sasaran,pembekal_id,lokasi) VALUES (?,?,?,?,?,?,?,?)');
    foreach ([['BRG001', 'Kotak 12x8x4', 'pcs', 1.2, 100, 400, 2, 'Rak A1'], ['BRG002', 'Pita pelekat 48mm', 'gulung', 3.5, 24, 96, 2, 'Rak A2'], ['BRG003', 'Beras 10kg', 'guni', 32, 5, 20, 1, 'Stor B'], ['BRG004', 'Minyak masak 5kg', 'tin', 28, 6, 24, 1, 'Stor B'], ['BRG005', 'Sarung tangan', 'kotak', 14, 3, 10, 1, 'Rak C1']] as $r) { $b->execute($r); }
    $g = $pdo->prepare('INSERT INTO gerakan (barang_id,jenis,qty,baki,sebab,rujukan) VALUES (?,?,?,?,?,?)');
    foreach ([[1, 'Masuk', 300, 300, 'Stok awal', ''], [1, 'Keluar', -230, 70, 'Guna produksi', ''], [2, 'Masuk', 60, 60, 'Stok awal', ''], [3, 'Masuk', 12, 12, 'Stok awal', ''], [3, 'Keluar', -8, 4, 'Jualan', ''], [4, 'Masuk', 18, 18, 'Stok awal', ''], [5, 'Masuk', 8, 8, 'Stok awal', '']] as $r) { $g->execute($r); }
}
