<?php require __DIR__ . '/inc/boot.php'; require __DIR__ . '/fungsi.php';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $kg = (float)post('berat'); $cod = max(0, (float)post('cod', '0'));
    foreach (['pengirim' => 'Pengirim', 'penerima' => 'Penerima', 'alamat' => 'Alamat'] as $k => $l) { if (post($k) === '') { back("$l wajib diisi.", 'err'); } }
    if (!($kg > 0) || $kg > 70) { back('Berat mesti antara 0.1 dan 70 kg.', 'err'); }
    if ($cod > 10000) { back('COD maksimum RM10,000.', 'err'); }
    $id = tx(function () use ($kg, $cod) { $awb = awb_baru(); q('INSERT INTO bungkusan (awb,pengirim,penerima,tel_penerima,alamat,berat,cod,yuran) VALUES (?,?,?,?,?,?,?,?)', [$awb, post('pengirim'), post('penerima'), post('tel'), post('alamat'), $kg, $cod, yuran($kg, $cod)]); $i = last_id(); catat($i, 'Dicipta'); return $i; });
    audit('Cipta bungkusan #' . $id); back('Bungkusan dicipta. AWB: ' . val('SELECT awb FROM bungkusan WHERE id=?', [$id]), 'ok', 'label.php?id=' . $id);
}
head('Bungkusan baharu', 'Yuran dikira automatik: berat + COD.');
echo '<form method="post" class="kad borang">' . csrf_field() . '<div class="grid2">' . medan('pengirim', 'Pengirim', 'text', '', ['req' => 1]) . medan('penerima', 'Penerima', 'text', '', ['req' => 1]) . medan('tel', 'Telefon penerima', 'tel') . medan('alamat', 'Alamat penerima', 'textarea', '', ['req' => 1, 'rows' => 2]) . medan('berat', 'Berat (kg)', 'number', '1', ['req' => 1, 'min' => '0.1', 'max' => 70, 'step' => '0.1']) . medan('cod', 'COD (RM, 0 jika tiada)', 'number', '0', ['min' => 0, 'step' => '0.01']) . '</div><p class="kpi-ik" style="width:auto;height:auto;padding:12px;display:block" id="yuran">Yuran: —</p><button class="btn">Cipta & jana AWB</button></form>
<script>(function(){var b=document.getElementById("f_berat"),c=document.getElementById("f_cod"),o=document.getElementById("yuran");function f(){var k=+b.value||0,d=+c.value||0,y=k<=1?6:k<=5?10:k<=10?16:16+Math.ceil(k-10)*2;y+=d>0?Math.max(1,d*.01):0;o.innerHTML="Yuran: <b>RM "+y.toFixed(2)+"</b> (disahkan semula di pelayan)"}b.oninput=c.oninput=f;f()})()</script>';
foot();
