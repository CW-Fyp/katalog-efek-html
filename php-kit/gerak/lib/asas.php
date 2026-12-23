<?php
// Asas dikongsi: sambungan DB, skema, sesi, CSRF dan log masuk.
declare(strict_types=1);
require_once __DIR__ . '/../bahasa/bahasa.php';

// Satu takrif memandu CREATE TABLE, bacaan dan simpanan. s=teks i=int f=pecahan b=ya/tidak j=JSON
const SKEMA = [
  'hab'       => 'id:s nama:s c:f r:f syer:f open:b cap:i stock:j x:f z:f',
  'rider'     => 'id:s name:s hub:s kind:s on:b ending:b state:s order:s path:j d:f v:f x:f z:f drops:i earned:f rating:f bat:f phone:s',
  'pelanggan' => 'id:s name:s area:s home:j orders:i spend:f last:i',
  'pesanan'   => 'id:s cust:s name:s area:s hub:s lines:j items:i total:f t0:f state:s acceptAt:f readyAt:f pickedAt:f doneAt:f mins:f rider:s warned:b path:j',
  'bayaran'   => 'id:s rider:s drops:i base:f bonus:f tips:f total:f status:s',
  'sejarah'   => 'id:s hubs:j',
  'minggu'    => 'id:s total:f',
];

function db(): PDO {
  static $p;
  if ($p) return $p;
  if (!is_file(__DIR__ . '/../config.php')) { http_response_code(503); exit('Belum dipasang. Buka pasang.php dahulu.'); }
  $c = require __DIR__ . '/../config.php';
  return $p = sambung($c);
}
function sambung(array $c): PDO {
  return new PDO("mysql:host={$c['host']};dbname={$c['db']};charset=utf8mb4", $c['user'], $c['pass'],
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]);
}

function kolum(string $jadual): array {
  $out = [];
  foreach (explode(' ', SKEMA[$jadual]) as $k) { [$n, $t] = explode(':', $k); $out[$n] = $t; }
  return $out;
}
function cipta_jadual(PDO $p): void {
  $jenis = ['s' => 'VARCHAR(80) NULL', 'i' => 'INT NULL', 'f' => 'DOUBLE NULL', 'b' => 'TINYINT(1) NULL', 'j' => 'LONGTEXT NULL'];
  foreach (array_keys(SKEMA) as $j) {
    $def = [];
    foreach (kolum($j) as $n => $t) $def[] = "`$n` " . ($n === 'id' ? 'VARCHAR(20) NOT NULL PRIMARY KEY' : $jenis[$t]);
    if ($j === 'pesanan') $def[] = 'KEY (`state`), KEY (`doneAt`)';
    $p->exec("CREATE TABLE IF NOT EXISTS `$j` (" . implode(',', $def) . ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
  }
  $p->exec('CREATE TABLE IF NOT EXISTS tetapan (k VARCHAR(30) PRIMARY KEY, v LONGTEXT) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4');
  $p->exec("CREATE TABLE IF NOT EXISTS pengguna (id INT AUTO_INCREMENT PRIMARY KEY, login VARCHAR(40) NOT NULL UNIQUE, hash VARCHAR(255) NOT NULL, nama VARCHAR(40) NOT NULL,
    peranan ENUM('admin','hab','rider') NOT NULL, hub VARCHAR(20) NULL, rider VARCHAR(20) NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
  $p->exec('CREATE TABLE IF NOT EXISTS cubaan (kunci VARCHAR(100) NOT NULL, masa INT NOT NULL, KEY (kunci)) ENGINE=InnoDB');
}

function baca(string $j, string $where = '', array $arg = []): array {
  $st = db()->prepare("SELECT * FROM `$j` $where");
  $st->execute($arg);
  $kol = kolum($j);
  return array_map(function ($row) use ($kol) {
    foreach ($kol as $n => $t) {
      if ($row[$n] === null) continue;
      $row[$n] = match ($t) { 'i' => (int)$row[$n], 'f' => (float)$row[$n], 'b' => (bool)$row[$n], 'j' => json_decode($row[$n], true), default => $row[$n] };
    }
    return $row;
  }, $st->fetchAll());
}
function simpan(string $j, array $row): void {
  static $st = [];
  $kol = kolum($j);
  if (!isset($st[$j])) {
    $n = array_map(fn($k) => "`$k`", array_keys($kol));
    $st[$j] = db()->prepare("REPLACE INTO `$j` (" . implode(',', $n) . ') VALUES (' . implode(',', array_fill(0, count($n), '?')) . ')');
  }
  $v = [];
  foreach ($kol as $n => $t) {
    $x = $row[$n] ?? null;
    $v[] = $x === null ? null : ($t === 'j' ? json_encode($x, JSON_UNESCAPED_UNICODE) : ($t === 'b' ? (int)(bool)$x : $x));
  }
  $st[$j]->execute($v);
}
function ambil(string $k, mixed $lalai = null): mixed {
  $st = db()->prepare('SELECT v FROM tetapan WHERE k=?'); $st->execute([$k]);
  $v = $st->fetchColumn();
  return $v === false ? $lalai : json_decode($v, true);
}
function letak(string $k, mixed $v): void {
  db()->prepare('REPLACE INTO tetapan (k,v) VALUES (?,?)')->execute([$k, json_encode($v, JSON_UNESCAPED_UNICODE)]);
}

// ---- sesi ----
function sesi(): void {
  if (session_status() === PHP_SESSION_ACTIVE) return;
  session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off']);
  session_name('gerak');
  session_start();
  $_SESSION['csrf'] ??= bin2hex(random_bytes(24));
}
function csrf(): string { sesi(); return $_SESSION['csrf']; }
function csrf_sah(?string $t): bool { return is_string($t) && hash_equals(csrf(), $t); }
// Dibaca semula dari DB setiap kali, supaya akaun yang dibuang hilang akses serta-merta.
function saya(): ?array {
  sesi();
  if (empty($_SESSION['uid'])) return null;
  $st = db()->prepare('SELECT id,login,nama,peranan,hub,rider FROM pengguna WHERE id=?'); $st->execute([$_SESSION['uid']]);
  return $st->fetch() ?: null;
}

// 5 cubaan gagal dalam 10 minit bagi satu nama+IP. Pulangkan mesej ralat atau null jika berjaya.
function log_masuk(string $login, string $kata): ?string {
  sesi();
  $kunci = substr(($_SERVER['REMOTE_ADDR'] ?? '') . '|' . strtolower($login), 0, 100);
  db()->prepare('DELETE FROM cubaan WHERE masa < ?')->execute([time() - 600]);
  $st = db()->prepare('SELECT COUNT(*) FROM cubaan WHERE kunci=?'); $st->execute([$kunci]);
  if ($st->fetchColumn() >= 5) return 'Terlalu banyak cubaan. Cuba semula dalam 10 minit.';
  $st = db()->prepare('SELECT id,hash FROM pengguna WHERE login=?'); $st->execute([$login]);
  $u = $st->fetch();
  if (!$u || !password_verify($kata, $u['hash'])) {
    db()->prepare('INSERT INTO cubaan VALUES (?,?)')->execute([$kunci, time()]);
    return 'Nama pengguna atau kata laluan salah.';
  }
  db()->prepare('DELETE FROM cubaan WHERE kunci=?')->execute([$kunci]);
  session_regenerate_id(true);
  $_SESSION['uid'] = $u['id'];
  return null;
}
function tambah_pengguna(PDO $p, string $login, string $kata, string $nama, string $peranan, ?string $hub = null, ?string $rider = null): void {
  if (!preg_match('/^[A-Za-z0-9._-]{3,40}$/', $login)) throw new InvalidArgumentException('Nama pengguna: 3–40 huruf, nombor, titik, sengkang.');
  if (strlen($kata) < 8) throw new InvalidArgumentException('Kata laluan sekurang-kurangnya 8 aksara.');
  $st = $p->prepare('SELECT 1 FROM pengguna WHERE login=?'); $st->execute([$login]);
  if ($st->fetchColumn()) throw new InvalidArgumentException('Nama pengguna itu sudah digunakan.');
  $p->prepare('INSERT INTO pengguna (login,hash,nama,peranan,hub,rider) VALUES (?,?,?,?,?,?)')
    ->execute([$login, password_hash($kata, PASSWORD_DEFAULT), mb_substr($nama ?: $login, 0, 40), $peranan, $hub, $rider]);
}
