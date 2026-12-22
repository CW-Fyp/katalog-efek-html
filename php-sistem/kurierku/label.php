<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
$b = row('SELECT * FROM bungkusan WHERE id=?', [(int)get('id')]); if (!$b) { http_response_code(404); head('Tidak dijumpai'); echo '<div class="kad">Bungkusan tidak dijumpai.</div>'; foot(); exit; }
head('Label ' . $b['awb']);
echo '<p class="noprint"><button class="btn" data-cetak>🖨️ Cetak label</button> <a class="btn sekunder" href="hantar.php">➕ Bungkusan lagi</a> <a class="btn sekunder" href="jejak.php?awb=' . e($b['awb']) . '">Jejak</a></p>';
echo '<div class="cetak-kertas" style="max-width:420px;border:3px solid #000"><div style="font-size:2rem;font-weight:900;letter-spacing:.08em;text-align:center">' . e($b['awb']) . '</div><hr><p><b>KEPADA</b><br><span style="font-size:1.2rem"><b>' . e($b['penerima']) . '</b></span><br>' . nl2br(e($b['alamat'])) . '<br>' . e($b['tel_penerima']) . '</p><hr><p><b>DARIPADA</b> ' . e($b['pengirim']) . '</p><p>Berat: <b>' . $b['berat'] . ' kg</b>' . ($b['cod'] > 0 ? ' · <span style="background:#000;color:#fff;padding:2px 8px">COD ' . rm($b['cod']) . '</span>' : '') . '</p></div>';
foot();
