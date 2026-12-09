<?php
$pageTitle = 'Mesin pembungkusan automatik';
require __DIR__ . '/includes/header.php';
$senarai = array_slice(PRODUK, 0, 3); // 3 produk pertama sahaja di laman utama
?>
<header class="hero"><div class="w">
  <div><span class="pill">🏭 Pengilang mesin pembungkusan sejak 2005</span><h1>Mesin <span>pembungkusan automatik</span> untuk kilang yang mahu berkembang.</h1><p>Kami reka, bina dan selenggara mesin pengisian, pengedap dan pelabelan untuk industri makanan, minuman dan farmaseutikal.</p>
  <a class="btn p" href="hubungi.php">Minta sebut harga →</a> <a class="btn o" href="produk.php">Lihat produk</a>
  <div class="cert"><span>✅ <b>ISO 9001</b> diperakui</span><span>✅ Gred <b>makanan</b> SUS304</span><span>✅ Servis <b>24 jam</b></span></div></div>
  <div class="mach"><span class="gear g1">⚙️</span><span class="gear g2">⚙️</span><div class="plate">🏭</div><div class="tag t1"><b data-n="1200">0</b>unit dihantar</div><div class="tag t2"><b>99.2%</b>masa operasi</div></div>
</div></header>

<div class="stats"><div class="w"><div><b data-n="20">0</b><span>tahun pengalaman</span></div><div><b data-n="1200">0</b><span>mesin dipasang</span></div><div><b data-n="350">0</b><span>pelanggan kilang</span></div><div><b data-n="14">0</b><span>negara dieksport</span></div></div></div>

<section id="produk"><div class="w"><span class="kick">PRODUK</span><h2>Barisan mesin kami</h2><p class="lead">Antara mesin paling laris. <a href="produk.php" style="color:var(--brand);font-weight:600">Lihat semua produk →</a></p>
<div class="prod">
<?php foreach ($senarai as $p): ?>
  <div class="pc rv"><div class="im"><?= e($p['ikon']) ?></div><div class="tx"><small><?= e($p['jenis']) ?></small><h3><?= e($p['nama']) ?></h3><ul><?php foreach ($p['ciri'] as $c): ?><li><?= e($c) ?></li><?php endforeach; ?></ul><a href="hubungi.php?mesin=<?= urlencode($p['nama']) ?>">Minta sebut harga →</a></div></div>
<?php endforeach; ?>
</div>
</div></section>

<div class="clients"><div class="tr"><span>◆ Minuman Segar</span><span>● Sos Nenek</span><span>▲ Farma Sejahtera</span><span>■ Kopi Kilang</span><span>✦ Rempah Asli</span><span>◐ Kosmetik Murni</span><span>◆ Minuman Segar</span><span>● Sos Nenek</span><span>▲ Farma Sejahtera</span><span>■ Kopi Kilang</span><span>✦ Rempah Asli</span><span>◐ Kosmetik Murni</span></div></div>

<section id="kenapa" class="why"><div class="w"><span class="kick">KENAPA TEKNIKA</span><h2>Rakan kilang, bukan sekadar penjual mesin</h2>
<div class="grid"><div class="it rv"><i>🛠️</i><h3>Reka ikut keperluan</h3><p>Jurutera kami datang ke kilang anda untuk ukur dan cadang susun atur.</p></div><div class="it rv"><i>🚚</i><h3>Pasang &amp; latih</h3><p>Pemasangan, ujian dan latihan operator termasuk dalam harga.</p></div><div class="it rv"><i>⏱️</i><h3>Servis 24 jam</h3><p>Talian kecemasan dan juruteknik sampai dalam 24 jam di Semenanjung.</p></div><div class="it rv"><i>💰</i><h3>Bayaran fleksibel</h3><p>Pajakan dan ansuran untuk PKS. Bantu urus geran automasi.</p></div></div></div></section>

<section id="proses"><div class="w" style="text-align:center"><span class="kick">PROSES</span><h2>Dari pertanyaan ke pengeluaran</h2>
<div class="process"><div class="step"><b>Konsultasi</b><span>Ceritakan produk &amp; sasaran output</span></div><div class="step"><b>Lawatan tapak</b><span>Ukur ruang &amp; cadang reka bentuk</span></div><div class="step"><b>Pembinaan</b><span>6–10 minggu di kilang kami</span></div><div class="step"><b>Pasang &amp; latih</b><span>Ujian, latihan, sokongan berterusan</span></div></div></div></section>

<?php require __DIR__ . '/includes/footer.php'; ?>
