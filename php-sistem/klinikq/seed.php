<?php
function seed(PDO $pdo): void {
    $pdo->exec("INSERT INTO doktor (nama,bilik,awalan) VALUES ('Dr. Aminah','Bilik 1','A'),('Dr. Ben Tan','Bilik 2','B')");
    $g = $pdo->prepare("INSERT INTO giliran (tarikh,bil,kod,doktor_id,nama,status,ambil,panggil,mula,selesai) VALUES (?,?,?,?,?,?,?,?,?,?)"); $h = date('Y-m-d');
    $g->execute([$h, 1, 'A001', 1, 'Siti', 'Selesai', "$h 08:50:00", "$h 08:58:00", "$h 09:00:00", "$h 09:11:00"]);
}
