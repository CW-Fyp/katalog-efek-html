<?php
declare(strict_types=1);
require_once __DIR__ . '/bahasa/bahasa.php';

$isHttps = !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off';
session_set_cookie_params([
    'lifetime' => 0,
    'path'     => '/',
    'secure'   => $isHttps,
    'httponly' => true,
    'samesite' => 'Lax',
]);
session_start();

if (empty($_SESSION['_csrf'])) {
    $_SESSION['_csrf'] = bin2hex(random_bytes(32));
}

function e(string $v): string
{
    return htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

function fmt_bytes(int $bytes): string
{
    if ($bytes >= 1048576) {
        return number_format($bytes / 1048576, 2) . ' MB';
    }
    return number_format(max(1, $bytes) / 1024, 1) . ' KB';
}

$flash = $_SESSION['_flash'] ?? null;
unset($_SESSION['_flash']);

$uploadDir = __DIR__ . '/uploads';
$images = [];
if (is_dir($uploadDir)) {
    $entries = scandir($uploadDir) ?: [];
    foreach ($entries as $entry) {
        if (!preg_match('/^[a-f0-9]{32}\.(jpg|png|webp)$/', $entry)) {
            continue;
        }
        $full = $uploadDir . '/' . $entry;
        if (is_file($full)) {
            $images[] = [
                'name'  => $entry,
                'size'  => (int) (filesize($full) ?: 0),
                'mtime' => (int) (filemtime($full) ?: 0),
            ];
        }
    }
    usort($images, static fn (array $a, array $b): int => $b['mtime'] <=> $a['mtime']);
}
?>
<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Galeri Imej Selamat — Kit PHP 8.2</title>
<style>
  :root{--teal:#0f766e;--teal-d:#0b5a54;--bg:#f5f7f6;--card:#fff;--line:#d6e4e2;--ink:#1e293b;--muted:#64748b;--red:#b91c1c}
  *{box-sizing:border-box}
  body{margin:0;font:15px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--ink);padding:24px 14px}
  .wrap{max-width:960px;margin:0 auto}
  .panel{background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:22px;margin-bottom:20px;box-shadow:0 8px 24px rgba(15,118,110,.06)}
  h1{margin:0 0 6px;font-size:22px;color:var(--teal-d)}
  .sub{margin:0 0 16px;color:var(--muted);font-size:14px}
  .msg{padding:11px 14px;border-radius:12px;margin-bottom:14px;font-size:14px;font-weight:600}
  .msg.ok{background:#dcfce7;border:1.5px solid #22c55e;color:#14532d}
  .msg.err{background:#fee2e2;border:1.5px solid #ef4444;color:#991b1b}
  .up-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
  input[type=file]{flex:1;min-width:220px;padding:9px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f8fafc;font:inherit}
  .btn{padding:10px 18px;border:0;border-radius:12px;background:var(--teal);color:#fff;font:700 14px inherit;cursor:pointer}
  .btn:hover{background:var(--teal-d)}
  .rules{margin:10px 0 0;font-size:12.5px;color:var(--muted)}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
  .card{background:var(--card);border:1.5px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}
  .thumb{aspect-ratio:4/3;background:#e2e8f0;overflow:hidden}
  .thumb img{width:100%;height:100%;object-fit:cover;display:block}
  .body{padding:10px 12px;display:flex;flex-direction:column;gap:8px;flex:1}
  .fname{font:600 12px ui-monospace,Menlo,Consolas,monospace;color:#334155;word-break:break-all}
  .fmeta{font-size:12px;color:var(--muted)}
  .del{width:100%;padding:7px 10px;border:1.5px solid #fecaca;background:#fef2f2;color:var(--red);border-radius:9px;font:700 12.5px inherit;cursor:pointer}
  .del:hover{background:#fee2e2}
  .empty{text-align:center;padding:34px 16px;color:var(--muted);background:#fff;border:1.5px dashed var(--line);border-radius:16px}
</style>
</head>
<body>
<main class="wrap">
  <section class="panel">
    <h1>Galeri Imej Selamat (PHP 8.2)</h1>
  <p><?= pilih_bahasa() ?></p>
    <p class="sub">Muat naik imej JPEG, PNG atau WebP (maksimum 2 MB). Setiap fail disahkan melalui <code>finfo_file()</code>, dinamakan semula secara rawak, dan disimpan dalam folder <code>uploads/</code> tanpa pelaksanaan PHP.</p>

    <?php if (is_array($flash)): ?>
      <div class="msg <?= ($flash['type'] ?? '') === 'ok' ? 'ok' : 'err' ?>">
        <?= e((string) ($flash['text'] ?? '')) ?>
      </div>
    <?php endif; ?>

    <form method="post" action="upload.php" enctype="multipart/form-data" class="up-bar">
      <input type="hidden" name="csrf" value="<?= e((string) $_SESSION['_csrf']) ?>">
      <input type="file" name="imej" accept="image/jpeg,image/png,image/webp" required>
      <button type="submit" class="btn">Muat Naik Imej</button>
    </form>
    <p class="rules">🛡️ Jenis dibenarkan: <b>JPEG, PNG, WebP</b> · Had saiz: <b>2 MB</b> · Jumlah gambar semasa: <b><?= count($images) ?></b></p>
  </section>

  <?php if ($images === []): ?>
    <div class="empty">Belum ada imej dimuat naik. Pilih satu gambar di atas untuk mula mengisi galeri.</div>
  <?php else: ?>
    <section class="grid" aria-label="Senarai imej galeri">
      <?php foreach ($images as $img): ?>
        <article class="card">
          <div class="thumb">
            <img src="uploads/<?= e(rawurlencode($img['name'])) ?>" alt="Imej galeri <?= e($img['name']) ?>" loading="lazy">
          </div>
          <div class="body">
            <div class="fname"><?= e($img['name']) ?></div>
            <div class="fmeta"><?= e(fmt_bytes($img['size'])) ?> · <?= e(date('d/m/Y H:i', $img['mtime'])) ?></div>
            <form method="post" action="padam.php" onsubmit="return confirm('Padam imej ini secara kekal?');">
              <input type="hidden" name="csrf" value="<?= e((string) $_SESSION['_csrf']) ?>">
              <input type="hidden" name="fail" value="<?= e($img['name']) ?>">
              <button type="submit" class="del">Padam Imej</button>
            </form>
          </div>
        </article>
      <?php endforeach; ?>
    </section>
  <?php endif; ?>
</main>
</body>
</html>
