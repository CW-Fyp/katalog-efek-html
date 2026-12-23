<?php
require __DIR__ . '/_auth.php';
$STATUS = ['baru' => 'Baru', 'sah' => 'Disahkan', 'hadir' => 'Hadir', 'batal' => 'Dibatal'];
$flash = '';
$tarikh = (string)($_GET['tarikh'] ?? date('Y-m-d'));
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $tarikh)) { $tarikh = date('Y-m-d'); }
try {
    $pdo = db();
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && csrf_ok()) {
        $id = (int)($_POST['id'] ?? 0);
        $st = (string)($_POST['status'] ?? '');
        if ($id > 0 && isset($STATUS[$st])) {
            $pdo->prepare('UPDATE tempahan SET status = ? WHERE id = ?')->execute([$st, $id]);
            $flash = 'Tempahan #' . $id . ' dikemas kini kepada "' . $STATUS[$st] . '".';
        }
    }
    $q = $pdo->prepare('SELECT * FROM tempahan WHERE tarikh = ? ORDER BY masa, id');
    $q->execute([$tarikh]);
    $rows = $q->fetchAll();
} catch (Throwable $ex) {
    error_log('Admin: ' . $ex->getMessage());
    $rows  = [];
    $flash = '⚠️ Tidak dapat sambung ke pangkalan data. Semak DB_* dalam includes/config.php.';
}
$jumlah = array_sum(array_map(fn($r) => $r['status'] !== 'batal' ? (int)$r['pax'] : 0, $rows));
?>
<!DOCTYPE html><html lang="ms"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Tempahan — Admin <?= e(SITE_NAME) ?></title><link rel="stylesheet" href="../css/style.css?v=1"></head>
<body style="background:#f3ede3"><div class="adm">
<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><h1>📋 Tempahan meja</h1><?= pilih_bahasa() ?><span><a href="semak.php" style="color:#7a6a58;margin-right:14px">🩺 Semak pemasangan</a><a href="logout.php" style="color:#b5502b;font-weight:600">Log keluar</a></span></div>
<?php if ($flash): ?><div class="msg ok" style="margin:10px 0"><?= e($flash) ?></div><?php endif; ?>
<form class="bar" method="get"><label>Tarikh <input type="date" name="tarikh" value="<?= e($tarikh) ?>"></label><button>Tapis</button><a href="?tarikh=<?= date('Y-m-d') ?>">Hari ini</a> · <a href="?tarikh=<?= date('Y-m-d', strtotime('+1 day')) ?>">Esok</a></form>
<div class="sum"><div><b><?= count($rows) ?></b>tempahan</div><div><b><?= $jumlah ?></b>tetamu dijangka</div><?php foreach (SLOT_MASA as $m): $n = array_sum(array_map(fn($r) => $r['masa'] === $m && $r['status'] !== 'batal' ? (int)$r['pax'] : 0, $rows)); ?><div><b><?= $n ?>/<?= KAPASITI ?></b>slot <?= e($m) ?></div><?php endforeach; ?></div>
<div class="tw" style="margin-top:14px"><table><thead><tr><th>#</th><th>Masa</th><th>Nama</th><th>Telefon</th><th>Orang</th><th>Nota</th><th>Status</th><th>Tindakan</th></tr></thead><tbody>
<?php if (!$rows): ?><tr><td colspan="8" style="text-align:center;color:#7a6a58;padding:24px">Tiada tempahan pada tarikh ini.</td></tr><?php endif; ?>
<?php foreach ($rows as $r): ?>
<tr><td><?= (int)$r['id'] ?></td><td><?= e($r['masa']) ?></td><td><?= e($r['nama']) ?></td><td><?= e($r['telefon']) ?><br><a class="wa" target="_blank" rel="noopener" href="https://wa.me/<?= e(wa_no($r['telefon'])) ?>?text=<?= rawurlencode('Salam ' . $r['nama'] . ', tempahan #' . $r['id'] . ' untuk ' . $r['pax'] . ' orang pada ' . date('d/m/Y', strtotime($r['tarikh'])) . ' jam ' . $r['masa'] . ' di ' . SITE_NAME . ' telah DISAHKAN. Jumpa nanti! 🙏') ?>">💬 Sahkan via WhatsApp</a></td><td><?= (int)$r['pax'] ?></td><td><?= e($r['nota']) ?></td><td><span class="st st-<?= e($r['status']) ?>"><?= e($STATUS[$r['status']] ?? $r['status']) ?></span></td>
<td><form method="post" style="display:flex;gap:6px"><input type="hidden" name="csrf" value="<?= e(csrf_token()) ?>"><input type="hidden" name="id" value="<?= (int)$r['id'] ?>"><select name="status" aria-label="Status"><?php foreach ($STATUS as $k => $v): ?><option value="<?= e($k) ?>"<?= $k === $r['status'] ? ' selected' : '' ?>><?= e($v) ?></option><?php endforeach; ?></select><button>Simpan</button></form></td></tr>
<?php endforeach; ?>
</tbody></table></div></div></body></html>
