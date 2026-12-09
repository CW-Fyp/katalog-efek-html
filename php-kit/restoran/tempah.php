<?php
/**
 * Tempahan meja: semak input, had kapasiti setiap slot, simpan ke MySQL (PDO + prepared statement).
 */
session_start();
$pageTitle = 'Tempah meja';
require_once __DIR__ . '/includes/config.php';
require_once __DIR__ . '/includes/notify.php';

$old    = ['nama' => '', 'telefon' => '', 'tarikh' => date('Y-m-d', strtotime('+1 day')), 'masa' => SLOT_MASA[0], 'pax' => '2', 'nota' => ''];
$errors = [];
$okMsg  = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach ($old as $k => $v) {
        $old[$k] = trim((string)($_POST[$k] ?? ''));
    }
    $pax = (int)$old['pax'];
    $d   = DateTime::createFromFormat('!Y-m-d', $old['tarikh']);
    if (!csrf_ok())                                        $errors[] = 'Sesi tamat. Sila cuba lagi.';
    if (($_POST['laman'] ?? '') !== '')                    $errors[] = 'Penghantaran ditolak.';
    if (mb_strlen($old['nama']) < 2)                       $errors[] = 'Nama diperlukan.';
    if (!preg_match('/^[0-9+\-\s]{9,15}$/', $old['telefon'])) $errors[] = 'Nombor telefon tidak sah.';
    if (!$d || $d->format('Y-m-d') !== $old['tarikh'])     $errors[] = 'Tarikh tidak sah.';
    elseif ($d < new DateTime('today'))                    $errors[] = 'Tarikh sudah berlalu.';
    elseif ($d > new DateTime('+60 days'))                 $errors[] = 'Tempahan dibuka 60 hari ke hadapan sahaja.';
    if (!in_array($old['masa'], SLOT_MASA, true))          $errors[] = 'Slot masa tidak sah.';
    if ($pax < 1 || $pax > MAKS_KUMPULAN)                  $errors[] = 'Bilangan 1–' . MAKS_KUMPULAN . ' orang. Kumpulan besar sila telefon kami.';
    if (mb_strlen($old['nota']) > 500)                     $errors[] = 'Nota terlalu panjang.';

    if (!$errors) {
        try {
            $pdo = db();
            $pdo->beginTransaction();
            // MySQL: FOR UPDATE kunci baris slot ini sehingga commit, supaya dua tempahan serentak tidak melebihi kapasiti.
            $kunci = $pdo->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql' ? ' FOR UPDATE' : '';
            $q = $pdo->prepare("SELECT COALESCE(SUM(pax),0) FROM tempahan WHERE tarikh = ? AND masa = ? AND status <> 'batal'" . $kunci);
            $q->execute([$old['tarikh'], $old['masa']]);
            $ada = (int)$q->fetchColumn();
            if ($ada + $pax > KAPASITI) {
                $pdo->rollBack();
                $errors[] = 'Slot ' . $old['masa'] . ' pada tarikh itu hampir penuh (baki ' . max(0, KAPASITI - $ada) . ' tempat). Sila pilih masa lain.';
            } else {
                $ins = $pdo->prepare('INSERT INTO tempahan (nama, telefon, tarikh, masa, pax, nota, status, dibuat) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
                $ins->execute([$old['nama'], $old['telefon'], $old['tarikh'], $old['masa'], $pax, $old['nota'], 'baru', date('Y-m-d H:i:s')]);
                $id = (int)$pdo->lastInsertId();
                $pdo->commit();
                notify_tempahan(['id' => $id, 'nama' => $old['nama'], 'telefon' => $old['telefon'], 'tarikh' => $old['tarikh'], 'masa' => $old['masa'], 'pax' => $pax, 'nota' => $old['nota']]);
                $okMsg = 'Terima kasih, ' . $old['nama'] . '! No. tempahan #' . $id . ' untuk ' . $pax . ' orang pada ' . $d->format('d/m/Y') . ' jam ' . $old['masa'] . '. Kami akan sahkan melalui WhatsApp.';
                $old = ['nama' => '', 'telefon' => '', 'tarikh' => $old['tarikh'], 'masa' => $old['masa'], 'pax' => '2', 'nota' => ''];
                unset($_SESSION['csrf']);
            }
        } catch (Throwable $ex) {
            if (isset($pdo) && $pdo->inTransaction()) { $pdo->rollBack(); }
            error_log('Tempahan gagal: ' . $ex->getMessage());
            $errors[] = 'Maaf, sistem tempahan tidak dapat dihubungi. Sila telefon ' . SITE_PHONE . '.';
        }
    }
}

require __DIR__ . '/includes/header.php';
?>
<div class="page-head"></div>
<section id="tempah" class="w"><div class="res"><div><span class="kicker" style="color:#f3c27a">TEMPAHAN</span><h2>Tempah meja anda</h2><p>Slot: <?= e(implode(', ', SLOT_MASA)) ?>. Kumpulan lebih <?= MAKS_KUMPULAN ?> orang atau majlis, hubungi <?= e(SITE_PHONE) ?>.</p></div>
<form method="post" action="tempah.php" novalidate>
  <?php if ($okMsg): ?><div class="msg ok">✅ <?= e($okMsg) ?></div><?php endif; ?>
  <?php if ($errors): ?><div class="msg err" role="alert"><b>Sila semak:</b><ul><?php foreach ($errors as $er): ?><li><?= e($er) ?></li><?php endforeach; ?></ul></div><?php endif; ?>
  <input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>">
  <label class="hp" aria-hidden="true">Laman<input name="laman" tabindex="-1" autocomplete="off"></label>
  <input name="nama" required placeholder="Nama" aria-label="Nama" value="<?= e($old['nama']) ?>" autocomplete="name">
  <input name="telefon" required type="tel" placeholder="No. telefon" aria-label="Telefon" value="<?= e($old['telefon']) ?>" autocomplete="tel">
  <input name="tarikh" required type="date" aria-label="Tarikh" value="<?= e($old['tarikh']) ?>" min="<?= date('Y-m-d') ?>" max="<?= date('Y-m-d', strtotime('+60 days')) ?>">
  <select name="masa" aria-label="Masa"><?php foreach (SLOT_MASA as $m): ?><option<?= $m === $old['masa'] ? ' selected' : '' ?>><?= e($m) ?></option><?php endforeach; ?></select>
  <select name="pax" class="full" aria-label="Bilangan"><?php for ($n = 1; $n <= MAKS_KUMPULAN; $n++): ?><option value="<?= $n ?>"<?= (string)$n === $old['pax'] ? ' selected' : '' ?>><?= $n ?> orang</option><?php endfor; ?></select>
  <input name="nota" class="full" placeholder="Nota (kerusi bayi, alahan…)" aria-label="Nota" value="<?= e($old['nota']) ?>">
  <button>Hantar tempahan</button>
</form></div>
<div class="info"><div><b>📍 Lokasi</b><p>No. 12, Jalan Serai Wangi, 81200 Johor Bahru (contoh)</p></div><div><b>🕑 Waktu buka</b><p>Isnin – Sabtu: 11 pagi – 10 malam<br>Ahad: 5 petang – 10 malam</p></div><div><b>📞 Hubungi</b><p>012-345 6789 (contoh)<br>hai@dapurserai.contoh</p></div></div></section>
<?php require __DIR__ . '/includes/footer.php'; ?>
