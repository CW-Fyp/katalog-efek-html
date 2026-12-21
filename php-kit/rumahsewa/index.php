<?php require __DIR__ . '/includes/bootstrap.php'; perlu_login();
$t = tunggakan($pdo, $CFG); $jumlah = array_sum(array_map(fn($x) => $x['baki'] + $x['denda'], $t));
?><!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tunggakan</title>
<style>body{font:15px system-ui;max-width:860px;margin:24px auto;padding:0 16px}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #e5e7eb;padding:8px;text-align:left}</style>
<h1>Tunggakan sewa</h1><p><a href="bayar.php">+ Rekod bayaran</a> · <a href="logout.php">Log keluar</a></p>
<p>Jumlah tertunggak termasuk denda: <b>RM <?= number_format($jumlah, 2) ?></b></p>
<table><tr><th>Penyewa</th><th>Rumah</th><th>Bulan</th><th>Baki</th><th>Denda <?= (int)$CFG['denda_peratus'] ?>%</th><th></th></tr>
<?php foreach ($t as $x): $p = $x['penyewa']; $mesej = rawurlencode("Salam {$p['nama']}, peringatan sewa {$p['alamat']} bulan " . implode(', ', $x['bulan']) . ": RM " . number_format($x['baki'] + $x['denda'], 2) . ". Terima kasih."); ?>
<tr><td><?= e($p['nama']) ?></td><td><?= e($p['alamat']) ?></td><td><?= e(implode(', ', $x['bulan'])) ?></td><td>RM <?= number_format($x['baki'], 2) ?></td><td>RM <?= number_format($x['denda'], 2) ?></td>
<td><a href="https://wa.me/<?= e('6' . ltrim(preg_replace('/\D/', '', $p['tel']), '0')) ?>?text=<?= $mesej ?>">WhatsApp</a></td></tr>
<?php endforeach; if (!$t) echo '<tr><td colspan="6">Tiada tunggakan.</td></tr>'; ?></table>
