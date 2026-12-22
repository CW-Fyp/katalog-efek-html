<?php
function seed(PDO $pdo): void {
    $s = $pdo->prepare('INSERT INTO produk (kod,nama,harga,kos,stok,min_stok) VALUES (?,?,?,?,?,?)');
    foreach ([['9001', 'Air Mineral 500ml', 1.5, 0.8, 120, 24], ['9002', 'Roti Gardenia', 3.2, 2.4, 30, 10], ['9003', 'Milo Tin 240ml', 3.0, 2.1, 48, 12], ['9004', 'Mi Segera Maggi', 1.6, 1.1, 80, 20], ['9005', 'Telur Gred A (10)', 5.5, 4.4, 25, 8], ['9006', 'Susu Segar 1L', 7.9, 6.2, 4, 6], ['9007', 'Biskut Cream Cracker', 2.8, 1.9, 40, 10], ['9008', 'Teh Tarik Sachet', 0.9, 0.5, 0, 20]] as $p) { $s->execute($p); }
}
