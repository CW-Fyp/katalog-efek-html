<?php
/**
 * Borang sebut harga: semak input di pelayan, lindung CSRF & spam (honeypot),
 * simpan ke data/pertanyaan.csv. Hantar e-mel: buang komen pada bahagian mail() di bawah.
 */
session_start();
$pageTitle = 'Hubungi & sebut harga';
require_once __DIR__ . '/includes/config.php';

$MESIN  = ['Mesin Pengisi Cecair', 'Mesin Pengedap Kotak', 'Mesin Pelabel Botol', 'Mesin Pembungkus Sachet', 'Belum pasti'];
$old    = ['nama' => '', 'syarikat' => '', 'telefon' => '', 'emel' => '', 'mesin' => $_GET['mesin'] ?? '', 'keperluan' => ''];
$errors = [];
$sent   = false;

if (empty($_SESSION['csrf'])) {
    $_SESSION['csrf'] = bin2hex(random_bytes(16));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($old as $k => $v) {
        $old[$k] = trim((string)($_POST[$k] ?? ''));
    }
    if (!hash_equals($_SESSION['csrf'], (string)($_POST['csrf'] ?? ''))) {
        $errors[] = 'Sesi tamat. Sila cuba hantar semula.';
    }
    if (($_POST['laman'] ?? '') !== '') {          // honeypot: manusia tak nampak medan ini
        $errors[] = 'Penghantaran ditolak.';
    }
    if (mb_strlen($old['nama']) < 2)       $errors[] = 'Nama diperlukan.';
    if ($old['syarikat'] === '')           $errors[] = 'Nama syarikat diperlukan.';
    if (!preg_match('/^[0-9+\-\s]{9,15}$/', $old['telefon'])) $errors[] = 'Nombor telefon tidak sah.';
    if (!filter_var($old['emel'], FILTER_VALIDATE_EMAIL))    $errors[] = 'E-mel tidak sah.';
    if (!in_array($old['mesin'], $MESIN, true))             $old['mesin'] = 'Belum pasti';
    if (mb_strlen($old['keperluan']) > 2000)                $errors[] = 'Keperluan terlalu panjang (maks 2000 aksara).';

    if (!$errors) {
        $dir = __DIR__ . '/data';
        if (!is_dir($dir)) { mkdir($dir, 0755, true); }
        $fh = fopen($dir . '/pertanyaan.csv', 'a');
        if ($fh && flock($fh, LOCK_EX)) {
            // Elak "CSV injection" bila dibuka dalam Excel
            $safe = array_map(fn($v) => preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v, $old);
            fputcsv($fh, [date('Y-m-d H:i:s'), ...array_values($safe)], ',', '"', '');
            flock($fh, LOCK_UN);
            fclose($fh);
            $sent = true;
            // mail(SITE_EMAIL, 'Pertanyaan baru: ' . $old['syarikat'], print_r($old, true), 'From: noreply@' . ($_SERVER['HTTP_HOST'] ?? 'localhost'));
            $old = array_map(fn() => '', $old);
            $_SESSION['csrf'] = bin2hex(random_bytes(16));
        } else {
            $errors[] = 'Maaf, pertanyaan tidak dapat disimpan. Sila telefon kami.';
        }
    }
}

require __DIR__ . '/includes/header.php';
?>
<section id="sebutharga" style="background:var(--bg)"><div class="w quote">
  <div><span class="kick">SEBUT HARGA</span><h1 style="font-size:clamp(28px,4vw,40px);line-height:1.15">Dapatkan sebut harga dalam 1 hari bekerja</h1><p class="lead">Isi borang dan pasukan jualan kami akan hubungi anda dengan cadangan mesin dan anggaran harga.</p>
  <div class="contact-list"><div><i>📍</i><span>Lot 8, Jalan Industri 3, Taman Perindustrian Contoh, 40000 Shah Alam</span></div><div><i>📞</i><span><?= e(SITE_PHONE) ?> (contoh)</span></div><div><i>✉️</i><span><?= e(SITE_EMAIL) ?></span></div></div></div>

  <form method="post" action="hubungi.php" novalidate>
    <?php if ($sent): ?><div class="ok">✅ Terima kasih! Pasukan jualan akan menghubungi anda.</div><?php endif; ?>
    <?php if ($errors): ?><div class="err"><b>Sila betulkan:</b><ul><?php foreach ($errors as $er): ?><li><?= e($er) ?></li><?php endforeach; ?></ul></div><?php endif; ?>
    <input type="hidden" name="csrf" value="<?= e($_SESSION['csrf']) ?>">
    <label class="hp" aria-hidden="true">Laman web<input name="laman" tabindex="-1" autocomplete="off"></label>
    <label>Nama<input name="nama" required value="<?= e($old['nama']) ?>"></label>
    <label>Syarikat<input name="syarikat" required value="<?= e($old['syarikat']) ?>"></label>
    <label>Telefon<input name="telefon" type="tel" required value="<?= e($old['telefon']) ?>"></label>
    <label>Emel<input name="emel" type="email" required value="<?= e($old['emel']) ?>"></label>
    <label class="f">Jenis mesin<select name="mesin"><?php foreach ($MESIN as $m): ?><option<?= $m === $old['mesin'] ? ' selected' : '' ?>><?= e($m) ?></option><?php endforeach; ?></select></label>
    <label class="f">Keperluan<textarea name="keperluan" placeholder="Contoh: botol 500ml, 30 botol seminit, sos cili"><?= e($old['keperluan']) ?></textarea></label>
    <button class="btn p">Hantar pertanyaan</button>
  </form>
</div></section>
<?php require __DIR__ . '/includes/footer.php'; ?>
