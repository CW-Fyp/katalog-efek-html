<?php
// Satu pintu untuk semua bacaan dan tindakan. Kebenaran diperiksa di sini, bukan di pelayar.
declare(strict_types=1);
require __DIR__ . '/lib/enjin.php';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function balas(array $d, int $kod = 200): never { http_response_code($kod); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }
function tolak(string $m, int $kod = 400): never { throw new RangeException($m, $kod); }
function perlu(array $u, string ...$peranan): void { if (!in_array($u['peranan'], $peranan, true)) tolak('Anda tiada kebenaran untuk tindakan ini.', 403); }
// hab dan rider hanya boleh sentuh kepunyaan sendiri
function hab_saya(array $u, ?string $hub): void { if ($u['peranan'] === 'hab' && $u['hub'] !== $hub) tolak('Itu bukan hab anda.', 403); }

function keadaan(Enjin $e, array $u, int $verKlien): array {
  $S = $e->S; $peranan = $u['peranan'];
  $o = ['saya' => ['login' => $u['login'], 'nama' => $u['nama'], 'peranan' => $peranan, 'hub' => $u['hub'], 'rider' => $u['rider']], 'csrf' => csrf(), 'ver' => $S['ver'], 'kosong' => !$S['riders']];
  foreach (['t', 'auto', 'promise', 'speed', 'demo', 'nextId'] as $k) $o[$k] = $S[$k];
  $hubs = $S['hubs']; $riders = $S['riders']; $orders = $S['orders']; $done = $S['done']; $feed = $S['feed']; $notifs = $S['notifs'];
  $today = $S['today']; $yday = $S['yday']; $payouts = $S['payouts'];
  if ($peranan !== 'admin') {
    $hub = $u['hub'];
    if ($peranan === 'rider') { $hub = $e->rider($u['rider'])['hub'] ?? ''; $o['saya']['hub'] = $hub; }
    $milik = fn($x) => $peranan === 'rider' ? ($x['rider'] ?? null) === $u['rider'] : $x['hub'] === $hub;
    $hubs = array_filter($hubs, fn($h) => $h['id'] === $hub);
    $riders = array_filter($riders, fn($r) => $peranan === 'rider' ? $r['id'] === $u['rider'] : $r['hub'] === $hub);
    $orders = array_filter($orders, $milik); $done = array_filter($done, $milik);
    $ids = array_column($orders, 'id') + [];
    $semuaId = array_merge(array_column($orders, 'id'), array_column($done, 'id'));
    $feed = $peranan === 'rider' ? [] : array_filter($feed, fn($f) => $f['order'] && in_array($f['order'], $semuaId, true));
    $notifs = $peranan === 'rider' ? [] : array_filter($notifs, fn($n) => ($n['hub'] ?? '') === $hub);
    $today = array_intersect_key($today, [$hub => 1]); $yday = array_intersect_key($yday, [$hub => 1]);
    $payouts = [];
    if ($peranan === 'rider') { $today = [$hub => hari_kosong()]; $yday = [$hub => hari_kosong()]; }
  }
  foreach (compact('hubs', 'riders', 'orders', 'done', 'feed', 'notifs', 'payouts') as $k => $v) $o[$k] = array_values($v);
  $o['today'] = (object)$today; $o['yday'] = (object)$yday;

  // bahagian yang jarang berubah: hantar sekali sahaja setiap versi
  if ($verKlien !== $S['ver']) {
    $lihat = array_column($o['hubs'], 'id');
    $sejarah = $peranan === 'rider' ? [] : array_map(fn($r) => ['date' => $r['id'], 'hubs' => (object)array_intersect_key($r['hubs'], array_flip($lihat))],
      array_reverse(baca('sejarah', 'ORDER BY id DESC LIMIT 180')));
    $o['statik'] = [
      'history' => $sejarah,
      'customers' => $peranan === 'admin' ? $S['customers'] : [],
      'payWeeks' => $peranan === 'admin' ? array_map(fn($r) => ['date' => $r['id'], 'total' => $r['total']], baca('minggu', 'ORDER BY id')) : [],
      'payWeek' => $S['payWeek'], 'kawasan' => $S['kawasan'], 'bandar' => $S['bandar'], 'produk' => produk(), 'geo' => ambil('geo'),
    ];
  }
  return $o;
}

// ---- pemasangan data awal (dijana oleh js/sim.js di pelayar admin, sekali sahaja) ----
function benih(array $d): void {
  if (db()->query('SELECT COUNT(*) FROM rider')->fetchColumn()) tolak('Data sudah ada.');
  foreach (['hubs' => 'hab', 'riders' => 'rider', 'customers' => 'pelanggan', 'payouts' => 'bayaran'] as $k => $j) foreach ($d[$k] as $r) simpan($j, $r);
  foreach (array_merge($d['orders'], $d['done']) as $r) simpan('pesanan', $r);
  foreach ($d['history'] as $r) simpan('sejarah', ['id' => substr($r['date'], 0, 10), 'hubs' => $r['hubs']]);
  foreach ($d['payWeeks'] as $r) simpan('minggu', ['id' => substr($r['date'], 0, 10), 'total' => $r['total']]);
  $produk = [];
  foreach ($d['produk'] as $p) $produk[$p['id']] = ['id' => $p['id'], 'nama' => $p['nama'], 'harga' => (float)$p['harga']];
  letak('produk', $produk);
  foreach (['t', 'today', 'yday', 'feed', 'notifs', 'payWeek', 'kawasan', 'bandar', 'nextId', 'feedN', 'notifN'] as $k) letak($k, $d[$k]);
  foreach (['auto' => true, 'promise' => 20, 'speed' => 20, 'demo' => true, 'spawnIn' => .3, 'kemas' => microtime(true), 'ver' => 1, 'sebenar' => false, 'geo' => null, 'graf' => null] as $k => $v) letak($k, $v);
}

// ---- tukar kepada peta sebenar: hab, pelanggan dan rider dipindahkan ke atas jalan ----
// nama tempat datang dari fail luar (OpenStreetMap) dan dipapar terus dalam HTML: buang aksara HTML
function nama_tempat(mixed $s): string { return mb_substr(trim(preg_replace('/[<>&"]/', '', (string)$s)), 0, 40); }
function muat_peta(Enjin $e, array $d): void {
  $roads = [];
  foreach ($d['roads'] ?? [] as $w) if (is_array($w) && count($w) >= 4 && count($w) <= 4000) $roads[] = array_map('floatval', $w);
  if (count($roads) > 9000) tolak('Kawasan terlalu besar. Kecilkan jejari.');
  $g = bina_graf($roads);
  if (count($g['pos']) < 40) tolak('Tiada cukup jalan bersambung di kawasan itu.');
  if (count($g['pos']) > 40000) tolak('Kawasan terlalu besar. Kecilkan jejari.');
  $titik = function (float $x, float $z) use ($g): array { $i = nod_hampir($g, $x, $z); return ['x' => $g['pos'][$i][0], 'z' => $g['pos'][$i][1]]; };
  $kawasan = [];
  foreach (array_slice($d['areas'] ?? [], 0, 12) as $i => $a) {
    $p = $titik((float)$a['x'], (float)$a['z']);
    $kawasan[] = ['id' => "k$i", 'nama' => nama_tempat($a['nama'] ?? ''), 'c' => [$p['x'], $p['x']], 'r' => [$p['z'], $p['z']], 'syer' => 0];
  }
  if (count($kawasan) < 2) {
    $kawasan = [];
    foreach ([['Barat Laut', -55, -45], ['Timur Laut', 55, -45], ['Barat Daya', -55, 45], ['Tenggara', 55, 45]] as $i => [$n, $x, $z]) {
      $p = $titik($x, $z); $kawasan[] = ['id' => "k$i", 'nama' => $n, 'c' => [$p['x'], $p['x']], 'r' => [$p['z'], $p['z']], 'syer' => 0];
    }
  }
  letak('geo', ['nama' => $d['nama'] ?? '', 'roads' => $roads, 'buildings' => array_slice($d['buildings'] ?? [], 0, 6000), 'water' => array_slice($d['water'] ?? [], 0, 400)]);
  letak('graf', $g); letak('sebenar', true);
  $e->S['kawasan'] = $kawasan;
  $e->S['bandar'] = nama_tempat($d['nama'] ?? '') ?: 'Kawasan saya';

  $tempat = [[-45, -35], [45, -35], [-45, 35], [45, 35]];
  foreach ($e->S['hubs'] as $i => &$h) { $p = $titik(...$tempat[$i % 4]); $h['x'] = $p['x']; $h['z'] = $p['z']; $h['c'] = null; $h['r'] = null; }
  unset($h);
  $n = count($g['pos']);
  foreach ($e->S['customers'] as &$c) {
    $p = $g['pos'][mt_rand(0, $n - 1)]; $c['home'] = ['x' => $p[0], 'z' => $p[1]];
    $dekat = null; $jarak = INF;
    foreach ($kawasan as $k) { $j = hypot($k['c'][0] - $p[0], $k['r'][0] - $p[1]); if ($j < $jarak) { $jarak = $j; $dekat = $k['id']; } }
    $c['area'] = $dekat;
  }
  unset($c);
  // pesanan yang belum siap merujuk jalan lama: dibuang
  db()->exec("DELETE FROM pesanan");
  $e->S['orders'] = []; $e->S['done'] = []; $e->S['feed'] = []; $e->S['notifs'] = [];
  foreach ($e->S['riders'] as &$r) {
    $h = $e->hab($r['hub']);
    $r['state'] = $r['on'] ? 'hub' : 'off'; $r['order'] = null; $r['path'] = null; $r['d'] = 0; $r['x'] = $h['x']; $r['z'] = $h['z'];
  }
  unset($r);
  $e->S['ver']++;
}

try {
  $u = saya();
  if (!$u) balas(['ralat' => 'Sesi tamat. Log masuk semula.'], 401);
  $a = (string)($_GET['a'] ?? '');
  $ver = (int)($_GET['v'] ?? 0);
  if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    if (!db()->query('SELECT COUNT(*) FROM rider')->fetchColumn()) balas(['kosong' => true, 'csrf' => csrf(), 'saya' => ['peranan' => $u['peranan']]]);
    session_write_close();
    if ($a === 'pengguna') {
      perlu($u, 'admin');
      balas(['pengguna' => db()->query('SELECT id,login,nama,peranan,hub,rider FROM pengguna ORDER BY peranan,login')->fetchAll()]);
    }
    balas(dengan_enjin(fn($e) => keadaan($e, $u, $ver)));
  }
  if (!csrf_sah($_SERVER['HTTP_X_CSRF'] ?? null)) balas(['ralat' => 'Token tidak sah. Muat semula halaman.'], 403);
  session_write_close();
  if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 6_000_000) balas(['ralat' => 'Data terlalu besar.'], 413);
  $d = json_decode((string)file_get_contents('php://input'), true);
  if (!is_array($d)) $d = [];
  $id = (string)($d['id'] ?? '');

  if ($a === 'benih') {
    perlu($u, 'admin');
    db()->beginTransaction(); benih($d); db()->commit();
    balas(['ok' => true]);
  }
  if ($a === 'pengguna_tambah') {
    perlu($u, 'admin');
    $peranan = in_array($d['peranan'] ?? '', ['admin', 'hab', 'rider'], true) ? $d['peranan'] : 'hab';
    $hub = $peranan === 'hab' ? (string)($d['hub'] ?? '') : null; $rider = $peranan === 'rider' ? (string)($d['rider'] ?? '') : null;
    if ($hub !== null && !baca('hab', 'WHERE id=?', [$hub])) tolak('Pilih hab.');
    if ($rider !== null && !baca('rider', 'WHERE id=?', [$rider])) tolak('Pilih rider.');
    tambah_pengguna(db(), (string)($d['login'] ?? ''), (string)($d['kata'] ?? ''), (string)($d['nama'] ?? ''), $peranan, $hub, $rider);
    balas(['ok' => true]);
  }
  if ($a === 'pengguna_buang') {
    perlu($u, 'admin');
    if ((int)$id === (int)$u['id']) tolak('Anda tidak boleh buang akaun sendiri.');
    db()->prepare('DELETE FROM pengguna WHERE id=?')->execute([(int)$id]);
    balas(['ok' => true]);
  }

  $hasil = dengan_enjin(function (Enjin $e) use ($a, $d, $id, $u) {
    switch ($a) {
      case 'pesanan_baru':
        perlu($u, 'admin');
        $r = $e->tambah_pesanan(null, (string)($d['name'] ?? ''), (string)($d['area'] ?? ''), (array)($d['lines'] ?? []), produk());
        if (isset($r['error'])) tolak($r['error']);
        return ['order' => ['id' => $r['order']['id'], 'total' => $r['order']['total']]];
      case 'terima': case 'hantar': case 'sampai':
        $o = $e->pesanan($id);
        if (!$o) tolak('Pesanan tidak dijumpai.', 404);
        if ($a === 'sampai') { perlu($u, 'admin', 'hab', 'rider'); if ($u['peranan'] === 'rider' && $o['rider'] !== $u['rider']) tolak('Itu bukan pesanan anda.', 403); }
        else perlu($u, 'admin', 'hab');
        hab_saya($u, $o['hub']);
        $ok = $a === 'terima' ? $e->terima($id) : ($a === 'sampai' ? $e->sampai($id) : $e->hantar($id, isset($d['rider']) ? (string)$d['rider'] : null));
        if (!$ok) tolak($a === 'hantar' ? 'Tiada rider bebas untuk pesanan itu.' : 'Status pesanan sudah berubah.', 409);
        return [];
      case 'syif':
        $r = $e->rider($id);
        if (!$r) tolak('Rider tidak dijumpai.', 404);
        if ($u['peranan'] === 'rider' && $u['rider'] !== $id) tolak('Itu bukan akaun anda.', 403);
        hab_saya($u, $r['hub']);
        $e->syif($id, !empty($d['on']));
        return [];
      case 'hab_buka': case 'restok':
        perlu($u, 'admin', 'hab'); hab_saya($u, $id);
        $h = &$e->hab($id);
        if (!$h) tolak('Hab tidak dijumpai.', 404);
        if ($a === 'hab_buka') $h['open'] = !empty($d['open']);
        else { $p = (string)($d['produk'] ?? ''); if (!isset(produk()[$p])) tolak('Barang tidak dijumpai.'); $h['stock'][$p] = min(9999, ($h['stock'][$p] ?? 0) + 60); }
        return [];
      case 'bayar':
        perlu($u, 'admin');
        $ids = array_map('strval', (array)($d['ids'] ?? []));
        foreach ($e->S['payouts'] as &$p) if (in_array($p['id'], $ids, true)) $p['status'] = 'dibayar';
        return [];
      case 'tetapan':
        perlu($u, 'admin');
        if (isset($d['auto'])) $e->S['auto'] = (bool)$d['auto'];
        if (isset($d['demo'])) $e->S['demo'] = (bool)$d['demo'];
        if (isset($d['promise'])) $e->S['promise'] = max(10, min(45, (int)$d['promise']));
        if (isset($d['speed']) && in_array((int)$d['speed'], [1, 20, 60], true)) $e->S['speed'] = (int)$d['speed'];
        return [];
      case 'peta':
        perlu($u, 'admin'); muat_peta($e, $d);
        return [];
      default: tolak('Tindakan tidak dikenali.', 404);
    }
  });
  balas(['ok' => true] + $hasil);
} catch (RangeException $x) {
  balas(['ralat' => $x->getMessage()], $x->getCode() ?: 400);
} catch (InvalidArgumentException $x) {
  balas(['ralat' => $x->getMessage()], 400);
} catch (Throwable $x) {
  error_log((string)$x);
  if (isset($_SERVER['GERAK_UJIAN']) || getenv('GERAK_UJIAN')) balas(['ralat' => (string)$x], 500);
  balas(['ralat' => 'Ralat server. Semak log PHP.'], 500);
}
