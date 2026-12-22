<?php
// Jalankan enjin server 3 hari simulasi dan semak keadaan sentiasa konsisten. Semua perubahan dibatalkan.
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(403); exit; }
require __DIR__ . '/../lib/enjin.php';

$gagal = [];
$semak = function (bool $ok, string $m) use (&$gagal) { if (!$ok) $gagal[$m] = ($gagal[$m] ?? 0) + 1; };
db()->query("SELECT GET_LOCK(CONCAT(DATABASE(),'.enjin'), 30)"); // sama seperti dengan_enjin()
db()->beginTransaction();
$e = Enjin::muat();
$produk = produk();
// semua rider bertugas, supaya baki tindakan ujian lain (tamat syif, bateri) tidak mengubah keputusan
foreach ($e->S['riders'] as &$r) { $r['on'] = true; $r['ending'] = false; $r['bat'] = 100; if ($r['state'] === 'off') $r['state'] = 'hub'; }
unset($r);
$e->S['demo'] = true; $e->S['auto'] = true; $e->S['speed'] = 60;
$kini = $e->S['kemas'];
$mula = db()->query('SELECT COUNT(*) FROM sejarah')->fetchColumn();
$jumlah = 0; $ambil = 0; $t = microtime(true);
for ($i = 0; $i < 3 * 1440 / 10; $i++) {
  $sebelum = $e->S['nextId'];
  $e->maju($produk, $kini += 10);          // 10 saat sebenar = 10 minit simulasi
  $jumlah += $e->S['nextId'] - $sebelum;
  $semak($e->S['t'] >= 0 && $e->S['t'] < 1440, 'jam di luar julat');
  foreach ($e->S['hubs'] as $h) $semak(min($h['stock']) >= 0, 'stok negatif');
  $riders = array_column($e->S['riders'], null, 'id'); $orders = array_column($e->S['orders'], null, 'id');
  foreach ($orders as $o) {
    $semak($o['state'] !== 'done', 'pesanan siap tertinggal dalam senarai aktif');
    if ($o['state'] === 'way') $semak(($riders[$o['rider']]['order'] ?? '') === $o['id'] && $riders[$o['rider']]['state'] === 'deliver', 'pesanan di jalan tanpa rider');
    if ($o['state'] === 'ready' && $o['rider']) $semak(($riders[$o['rider']]['state'] ?? '') === 'pickup', 'rider dipilih tetapi tidak menuju hab');
  }
  foreach ($riders as $r) {
    if ($r['state'] === 'pickup') $ambil++;
    if (in_array($r['state'], ['deliver', 'pickup', 'return'], true)) $semak(isset($r['path']['len']), 'rider bergerak tanpa laluan');
    if (in_array($r['state'], ['deliver', 'pickup'], true)) $semak(isset($orders[$r['order']]), 'rider membawa pesanan yang tiada');
  }
}
$hari = db()->query('SELECT COUNT(*) FROM sejarah')->fetchColumn() - $mula;
$semak($jumlah > 3000, "terlalu sedikit pesanan ($jumlah)");
$semak((int)$hari === 3, "rekod harian ($hari)");
$semak($ambil > 0, 'laluan "balik ambil" tidak pernah berlaku');
$semak(count($e->S['orders']) < 150, 'barisan menimbun: ' . count($e->S['orders']));
$e->simpan();
$semak((int)db()->query("SELECT COUNT(*) FROM pesanan WHERE state='done'")->fetchColumn() > 80, 'pesanan lama tidak disimpan');
db()->rollBack();
db()->query("SELECT RELEASE_LOCK(CONCAT(DATABASE(),'.enjin'))");
printf("enjin: %d pesanan dalam 3 hari, %.1f s\n", $jumlah, microtime(true) - $t);
if ($gagal) { print_r($gagal); exit(1); }
