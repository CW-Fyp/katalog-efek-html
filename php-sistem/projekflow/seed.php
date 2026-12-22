<?php
function seed(PDO $pdo): void {
    $pdo->exec("INSERT INTO ahli (nama,peranan) VALUES ('Aiman','Pembangun'),('Balqis','Pereka'),('Chong','Penguji')");
    $m = date('Y-m-d', strtotime('-4 days')); $s = date('Y-m-d', strtotime('+25 days'));
    $pdo->prepare('INSERT INTO projek (nama,mula,sasaran) VALUES (?,?,?)')->execute(['Pelancaran Laman Web Baharu', $m, $s]);
    $t = $pdo->prepare('INSERT INTO tugas (projek_id,tajuk,ahli_id,tempoh,status,keutamaan) VALUES (1,?,?,?,?,?)');
    foreach ([['Kajian keperluan', 1, 3, 'Siap', 'Sederhana'], ['Reka bentuk UI', 2, 5, 'Siap', 'Tinggi'], ['Bangunkan halaman utama', 1, 7, 'Sedang', 'Tinggi'], ['Bangunkan borang tempahan', 1, 5, 'Todo', 'Sederhana'], ['Penulisan kandungan', 2, 6, 'Sedang', 'Rendah'], ['Ujian & pembetulan', 3, 4, 'Todo', 'Tinggi'], ['Lancar', 1, 1, 'Todo', 'Tinggi']] as $r) { $t->execute($r); }
    $d = $pdo->prepare('INSERT INTO dep (tugas_id,dep_id) VALUES (?,?)'); foreach ([[2, 1], [3, 2], [4, 2], [6, 3], [6, 4], [6, 5], [7, 6]] as $r) { $d->execute($r); }
}
