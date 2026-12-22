<?php
function seed(PDO $pdo): void {
    $s = $pdo->prepare('INSERT INTO staf (nama,jawatan,pin_hash,gaji,cuti_tahunan) VALUES (?,?,?,?,?)');
    foreach ([['Nurul Huda', 'Eksekutif Jualan', '1111', 2600, 14], ['Faiz Ramli', 'Juruteknik', '2222', 2200, 14], ['Mei Ling', 'Akaun', '3333', 3000, 16]] as [$n, $j, $p, $g, $c]) { $s->execute([$n, $j, password_hash($p, PASSWORD_DEFAULT), $g, $c]); }
    $u = $pdo->prepare('INSERT OR IGNORE INTO cuti_umum (tarikh,nama) VALUES (?,?)'); foreach ([['01-01', 'Tahun Baharu'], ['05-01', 'Hari Pekerja'], ['08-31', 'Hari Kebangsaan'], ['09-16', 'Hari Malaysia'], ['12-25', 'Hari Krismas']] as [$md, $n]) { foreach ([date('Y'), date('Y') + 1] as $y) { $u->execute(["$y-$md", $n]); } }
}
