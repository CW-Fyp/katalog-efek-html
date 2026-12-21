<?php require __DIR__ . '/includes/bootstrap.php'; perlu_login();
$mesej = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  csrf_check();
  $id = (int)($_POST['penyewa'] ?? 0); $bulan = trim($_POST['bulan'] ?? ''); $jumlah = (float)($_POST['jumlah'] ?? 0);
  $d = DateTime::createFromFormat('Y-m', $bulan);
  if (!$d || $d->format('Y-m') !== $bulan) $mesej = 'Format bulan mesti YYYY-MM.';        // pengesahan di pelayan
  elseif ($jumlah <= 0) $mesej = 'Jumlah mesti lebih daripada 0.';
  elseif ($bulan > date('Y-m')) $mesej = 'Tidak boleh merekod bayaran bulan akan datang.';
  else try {
    $pdo->prepare('INSERT INTO bayaran (penyewa_id,bulan,jumlah,dibayar_pada) VALUES (?,?,?,CURDATE())')->execute([$id, $bulan, $jumlah]);
    $mesej = 'Bayaran direkod.';
  } catch (PDOException $ex) { $mesej = $ex->getCode() === '23000' ? 'Bulan ini sudah dibayar (duplikasi ditolak).' : 'Ralat pangkalan data.'; }
}
$ps = $pdo->query('SELECT id,nama FROM penyewa WHERE aktif=1 ORDER BY nama')->fetchAll();
?><!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Rekod bayaran</title>
<style>body{font:16px system-ui;max-width:420px;margin:6vh auto;padding:0 16px}input,select,button{width:100%;padding:10px;margin:6px 0;box-sizing:border-box}</style>
<h1>Rekod bayaran</h1><p><a href="index.php">← Tunggakan</a></p><?php if ($mesej) echo '<p><b>' . e($mesej) . '</b></p>'; ?>
<form method="post"><input type="hidden" name="csrf" value="<?= e(csrf()) ?>">
<select name="penyewa"><?php foreach ($ps as $p) echo '<option value="' . (int)$p['id'] . '">' . e($p['nama']) . '</option>'; ?></select>
<input name="bulan" value="<?= date('Y-m') ?>" pattern="\d{4}-\d{2}" required><input name="jumlah" type="number" step="0.01" min="0.01" required><button>Simpan</button></form>
