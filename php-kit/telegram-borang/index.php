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

$configFile = __DIR__ . '/config.php';
$config = is_file($configFile)
    ? require $configFile
    : require __DIR__ . '/config.sample.php';

if (empty($_SESSION['_csrf'])) {
    $_SESSION['_csrf'] = bin2hex(random_bytes(32));
}

function e(string $v): string
{
    return htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

$flash = $_SESSION['_flash'] ?? null;
$old   = $_SESSION['_old'] ?? [];
unset($_SESSION['_flash'], $_SESSION['_old']);

$window = (int) ($config['rate_limit_window'] ?? 600);
$maxReq = (int) ($config['rate_limit_max'] ?? 5);
$now    = time();
$hist   = array_values(array_filter(
    $_SESSION['_rate_hits'] ?? [],
    static fn (int $t): bool => ($now - $t) < $window
));
$_SESSION['_rate_hits'] = $hist;
$baki = max(0, $maxReq - count($hist));
?>
<!DOCTYPE html>
<html lang="ms">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Borang Pertanyaan — <?= e((string) ($config['nama_perniagaan'] ?? 'Perniagaan')) ?></title>
<style>
  :root{--teal:#0f766e;--teal-d:#0b5a54;--bg:#f5f7f6;--card:#fff;--line:#d6e4e2;--ink:#1e293b;--muted:#64748b}
  *{box-sizing:border-box}
  body{margin:0;font:15px/1.6 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:var(--bg);color:var(--ink);padding:24px 14px}
  .box{max-width:620px;margin:0 auto;background:var(--card);border:1.5px solid var(--line);border-radius:18px;padding:24px;box-shadow:0 10px 28px rgba(15,118,110,.08)}
  h1{margin:0 0 6px;font-size:22px;color:var(--teal-d)}
  .sub{margin:0 0 18px;color:var(--muted);font-size:14px}
  .msg{padding:12px 14px;border-radius:12px;margin-bottom:16px;font-size:14px;font-weight:600}
  .msg.ok{background:#dcfce7;border:1.5px solid #22c55e;color:#14532d}
  .msg.err{background:#fee2e2;border:1.5px solid #ef4444;color:#991b1b}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .fld{margin-bottom:12px}
  label{display:block;font-size:13.5px;font-weight:700;margin-bottom:5px;color:#0f172a}
  input,select,textarea{width:100%;padding:10px 12px;border:1.5px solid #cbd5e1;border-radius:10px;font:inherit;background:#fff}
  input:focus,select:focus,textarea:focus{outline:none;border-color:var(--teal);box-shadow:0 0 0 3px rgba(15,118,110,.15)}
  textarea{min-height:110px;resize:vertical}
  .hp{position:absolute;left:-9999px;opacity:0;pointer-events:none}
  .btn{width:100%;padding:12px 18px;border:0;border-radius:12px;background:var(--teal);color:#fff;font:700 15px inherit;cursor:pointer}
  .btn:hover{background:var(--teal-d)}
  .btn:disabled{opacity:.55;cursor:not-allowed}
  .meta{margin-top:12px;font-size:12.5px;color:var(--muted);display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px}
  @media (max-width:560px){.grid{grid-template-columns:1fr}}
</style>
</head>
<body>
<main class="box">
  <h1><?= e((string) ($config['nama_perniagaan'] ?? 'Borang Pertanyaan')) ?></h1>
  <p><?= pilih_bahasa() ?></p>
  <p class="sub">Isi borang pertanyaan atau tempahan di bawah. Rekod disimpan ke CSV sandaran dan dihantar terus ke Telegram pentadbir.</p>

  <?php if (is_array($flash)): ?>
    <div class="msg <?= ($flash['type'] ?? '') === 'ok' ? 'ok' : 'err' ?>">
      <?= e((string) ($flash['text'] ?? '')) ?>
    </div>
  <?php endif; ?>

  <form method="post" action="hantar.php" novalidate>
    <input type="hidden" name="csrf" value="<?= e((string) $_SESSION['_csrf']) ?>">
    <!-- Medan honeypot anti-bot: manusia tidak akan mengisinya -->
    <div class="hp" aria-hidden="true">
      <label for="laman_web">Biarkan kosong</label>
      <input type="text" id="laman_web" name="laman_web" tabindex="-1" autocomplete="off">
    </div>

    <div class="grid">
      <div class="fld">
        <label for="nama">Nama Penuh *</label>
        <input id="nama" name="nama" type="text" required maxlength="100" value="<?= e((string) ($old['nama'] ?? '')) ?>" placeholder="cth: Ahmad Faisal">
      </div>
      <div class="fld">
        <label for="telefon">No. Telefon / WhatsApp *</label>
        <input id="telefon" name="telefon" type="tel" required maxlength="25" value="<?= e((string) ($old['telefon'] ?? '')) ?>" placeholder="cth: 012-3456789">
      </div>
    </div>

    <div class="grid">
      <div class="fld">
        <label for="emel">Alamat E-mel *</label>
        <input id="emel" name="emel" type="email" required maxlength="140" value="<?= e((string) ($old['emel'] ?? '')) ?>" placeholder="cth: ahmad@contoh.my">
      </div>
      <div class="fld">
        <label for="perkhidmatan">Jenis Pertanyaan / Servis *</label>
        <select id="perkhidmatan" name="perkhidmatan" required>
          <?php foreach ((array) ($config['perkhidmatan'] ?? ['Pertanyaan Am']) as $opt): ?>
            <?php $optStr = (string) $opt; ?>
            <option value="<?= e($optStr) ?>" <?= (($old['perkhidmatan'] ?? '') === $optStr) ? 'selected' : '' ?>><?= e($optStr) ?></option>
          <?php endforeach; ?>
        </select>
      </div>
    </div>

    <div class="fld">
      <label for="tarikh">Tarikh Pilihan (Pilihan)</label>
      <input id="tarikh" name="tarikh" type="date" value="<?= e((string) ($old['tarikh'] ?? '')) ?>">
    </div>

    <div class="fld">
      <label for="mesej">Mesej / Butiran Tempahan *</label>
      <textarea id="mesej" name="mesej" required maxlength="1500" placeholder="Nyatakan keperluan, lokasi atau soalan anda..."><?= e((string) ($old['mesej'] ?? '')) ?></textarea>
    </div>

    <button class="btn" type="submit" <?= $baki <= 0 ? 'disabled' : '' ?>>
      <?= $baki <= 0 ? 'Had cubaan dicapai — sila tunggu sebentar' : 'Hantar Pertanyaan' ?>
    </button>

    <div class="meta">
      <span>🛡️ Dilindungi CSRF &amp; had kadar sesi</span>
      <span>Baki penghantaran sesi ini: <b><?= $baki ?> / <?= $maxReq ?></b></span>
    </div>
  </form>
</main>
</body>
</html>
