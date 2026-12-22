<?php
// Enjin operasi di server. Peraturan sama seperti js/sim.js: jika satu diubah, ubah yang lain.
declare(strict_types=1);
require_once __DIR__ . '/asas.php';
require_once __DIR__ . '/peta.php';

const SPEED = 12, RESTOCK = 4, UPAH = 4.5, BINS = 46;
const HOURLY = [8, 4, 3, 2, 4, 10, 34, 74, 118, 142, 132, 130, 172, 162, 128, 120, 124, 160, 186, 198, 192, 166, 104, 48];
const SEMUA = ['rider' => 'riders', 'hab' => 'hubs', 'pelanggan' => 'customers', 'bayaran' => 'payouts'];
const SKALAR = ['t', 'auto', 'promise', 'speed', 'demo', 'spawnIn', 'nextId', 'kemas', 'ver', 'today', 'yday', 'feed', 'notifs', 'payWeek', 'kawasan', 'bandar', 'feedN', 'notifN'];

function rawak(float $a = 0, float $b = 1): float { return $a + mt_rand() / mt_getrandmax() * ($b - $a); }
function hari_kosong(): array { return ['rev' => 0, 'n' => 0, 'done' => 0, 'byHour' => array_fill(0, 24, 0), 'revHour' => array_fill(0, 24, 0), 'bins' => array_fill(0, BINS, 0), 'sum' => 0]; }
function nama_pendek(string $n): string { return preg_match('/^(Lim|Tan|Wong|Ng|Chong|Lee|Ooi|Teoh) /', $n) ? $n : explode(' ', $n)[0]; }

class Enjin {
  public array $S = [];
  private array $asal = [];       // gambaran baris sebelum diubah, untuk simpan yang berubah sahaja
  private ?array $graf = null;
  private array $akaun = [];      // rider yang ada akaun: hantaran perlu disahkan sendiri

  static function muat(): Enjin {
    $e = new Enjin();
    foreach (SKALAR as $k) $e->S[$k] = ambil($k);
    foreach (SEMUA as $j => $k) { $e->S[$k] = baca($j, 'ORDER BY id'); foreach ($e->S[$k] as $r) $e->asal[$j][$r['id']] = serialize($r); }
    $aktif = baca('pesanan', "WHERE state<>'done' ORDER BY t0");
    $siap = baca('pesanan', "WHERE state='done' ORDER BY doneAt DESC LIMIT 80");
    $e->S['orders'] = $aktif; $e->S['done'] = $siap;
    foreach (array_merge($aktif, $siap) as $r) $e->asal['pesanan'][$r['id']] = serialize($r);
    foreach (db()->query("SELECT rider FROM pengguna WHERE peranan='rider' AND rider IS NOT NULL") as $r) $e->akaun[$r['rider']] = true;
    return $e;
  }
  function simpan(): void {
    foreach (SKALAR as $k) letak($k, $this->S[$k]);
    foreach (SEMUA as $j => $k) foreach ($this->S[$k] as $r) if (($this->asal[$j][$r['id']] ?? '') !== serialize($r)) simpan($j, $r);
    foreach (array_merge($this->S['orders'], $this->S['done']) as $r) if (($this->asal['pesanan'][$r['id']] ?? '') !== serialize($r)) simpan('pesanan', $r);
  }

  // ---- cari (rujukan) ----
  private function &cari(string $k, ?string $id) {
    $tiada = null;
    foreach ($this->S[$k] as &$x) if ($x['id'] === $id) return $x;
    return $tiada;
  }
  function &hab(?string $id) { return $this->cari('hubs', $id); }
  function &rider(?string $id) { return $this->cari('riders', $id); }
  function &pesanan(?string $id) {
    $a = &$this->cari('orders', $id);
    if ($a !== null) return $a;
    return $this->cari('done', $id);
  }
  // pesanan yang sudah sampai pindah ke senarai siap
  function susun(): void {
    foreach ($this->S['orders'] as $i => $o) if ($o['state'] === 'done') { array_unshift($this->S['done'], $o); unset($this->S['orders'][$i]); }
    $this->S['orders'] = array_values($this->S['orders']);
  }

  function laluan(array $hab, array $rumah, bool $lain = false): array {
    if (!isset($hab['c'], $rumah['c']) || ambil_cache('sebenar')) {
      $this->graf ??= ambil('graf');
      return laluan_graf($this->graf, $hab, $rumah);
    }
    return laluan_grid($hab, $rumah, $lain);
  }

  private function suapan(string $kind, string $text, ?string $order = null): void {
    array_unshift($this->S['feed'], ['id' => ++$this->S['feedN'], 't' => $this->S['t'], 'kind' => $kind, 'text' => $text, 'order' => $order]);
    array_splice($this->S['feed'], 40);
  }
  private function notif(string $kind, string $text, string $go, string $hub): void {
    array_unshift($this->S['notifs'], ['id' => ++$this->S['notifN'], 't' => $this->S['t'], 'kind' => $kind, 'text' => $text, 'go' => $go, 'hub' => $hub, 'read' => false]);
    array_splice($this->S['notifs'], 30);
  }

  function hab_dekat(array $rumah): ?array {
    $best = null; $len = INF;
    foreach ($this->S['hubs'] as $h) {
      if (!$h['open']) continue;
      $l = ambil_cache('sebenar') ? hypot($h['x'] - $rumah['x'], $h['z'] - $rumah['z']) : laluan_grid($h, $rumah)['len'];
      if ($l < $len) { $len = $l; $best = $h; }
    }
    return $best;
  }

  private function rumah_dalam(array $a): array {
    if (ambil_cache('sebenar')) {
      $this->graf ??= ambil('graf');
      $cx = $a['c'][0]; $cz = $a['r'][0];
      $i = nod_hampir($this->graf, $cx + rawak(-18, 18), $cz + rawak(-18, 18));
      return ['x' => $this->graf['pos'][$i][0], 'z' => $this->graf['pos'][$i][1]];
    }
    return ['c' => rawak($a['c'][0] + .15, min($a['c'][1] + .85, BANDAR['COLS'] - 1.1)), 'r' => (int)round(rawak($a['r'][0], $a['r'][1]))];
  }

  // $lines: [{id, q}]. Pulangkan ['order'=>..] atau ['error'=>..]
  function tambah_pesanan(?string $custId, string $nama, string $kawasan, array $lines, array $produk): array {
    $nama = trim($nama);
    $idx = null;
    foreach ($this->S['customers'] as $i => $c)
      if (($custId !== null && $c['id'] === $custId) || ($custId === null && mb_strtolower($c['name']) === mb_strtolower($nama) && $c['area'] === $kawasan)) { $idx = $i; break; }
    $aid = $idx !== null ? $this->S['customers'][$idx]['area'] : $kawasan;
    $a = current(array_filter($this->S['kawasan'], fn($k) => $k['id'] === $aid)) ?: null;
    if ($idx === null && $nama === '') return ['error' => 'Isi nama pelanggan.'];
    if (!$a) return ['error' => 'Pilih kawasan.'];

    $pilih = [];
    foreach ($lines as $l) {
      $q = (int)($l['q'] ?? 0); $id = (string)($l['id'] ?? '');
      if ($q > 0 && isset($produk[$id])) $pilih[$id] = ['id' => $id, 'q' => min(20, $q), 'nama' => $produk[$id]['nama'], 'harga' => $produk[$id]['harga']];
    }
    if (!$pilih) return ['error' => 'Pilih sekurang-kurangnya satu barang.'];
    $home = $idx !== null ? $this->S['customers'][$idx]['home'] : $this->rumah_dalam($a);
    $h = $this->hab_dekat($home);
    if (!$h) return ['error' => 'Semua hab sedang ditutup. Buka satu hab dahulu.'];
    foreach ($pilih as $l) if (($h['stock'][$l['id']] ?? 0) < $l['q']) return ['error' => "Stok {$l['nama']} di hab {$h['nama']} tinggal " . ($h['stock'][$l['id']] ?? 0) . '.'];

    if ($idx === null) {
      $this->S['customers'][] = ['id' => 'P' . (1001 + count($this->S['customers'])), 'name' => mb_substr($nama, 0, 40), 'area' => $a['id'], 'home' => $home, 'orders' => 0, 'spend' => 0, 'last' => 0];
      $idx = count($this->S['customers']) - 1;
    }
    $hub = &$this->hab($h['id']);
    foreach ($pilih as $l) {
      $hub['stock'][$l['id']] -= $l['q'];
      if ($hub['stock'][$l['id']] <= RESTOCK) { $hub['stock'][$l['id']] += 60; $this->suapan('stok', "Stok {$l['nama']} ditambah di {$h['nama']}"); }
    }
    $pilih = array_values($pilih);
    $total = round(array_sum(array_map(fn($l) => $l['harga'] * $l['q'], $pilih)), 2);
    $id = 'GK-' . $this->S['nextId']++;
    $c = &$this->S['customers'][$idx];
    $o = ['id' => $id, 'cust' => $c['id'], 'name' => $c['name'], 'area' => $a['id'], 'hub' => $h['id'], 'lines' => $pilih, 'items' => array_sum(array_column($pilih, 'q')), 'total' => $total,
      't0' => $this->S['t'], 'state' => 'new', 'acceptAt' => $this->S['t'] + rawak(.4, 1.1), 'readyAt' => 0, 'pickedAt' => 0, 'doneAt' => null, 'mins' => null, 'rider' => null, 'warned' => false,
      'path' => $this->laluan($h, $home, $this->S['nextId'] % 2 === 1)];
    $this->S['orders'][] = $o;
    $c['orders']++; $c['spend'] = round($c['spend'] + $total, 2); $c['last'] = 0;
    $d = &$this->S['today'][$h['id']]; $jam = intdiv((int)$this->S['t'], 60) % 24;
    $d['n']++; $d['rev'] += $total; $d['byHour'][$jam]++; $d['revHour'][$jam] += $total;
    $this->suapan('pesan', nama_pendek($c['name']) . " pesan {$o['items']} barang", $id);
    return ['order' => $o];
  }

  private function spawn(array $produk): void {
    if (!$this->S['customers']) return;
    do $c = $this->S['customers'][array_rand($this->S['customers'])]; while ($c['last'] > 30 && rawak() < .9);
    $h = $this->hab_dekat($c['home']);
    if (!$h) return;
    $stok = array_values(array_filter(array_keys($produk), fn($p) => ($h['stock'][$p] ?? 0) > RESTOCK));
    $n = 1 + (int)floor(rawak() * rawak() * 6); $lines = [];
    for ($i = 0; $i < $n && $stok; $i++) $lines[] = ['id' => array_splice($stok, mt_rand(0, count($stok) - 1), 1)[0], 'q' => rawak() < .25 ? 2 : 1];
    $this->tambah_pesanan($c['id'], $c['name'], $c['area'], $lines, $produk);
  }

  function terima(string $id): bool {
    $o = &$this->pesanan($id);
    if (!$o || $o['state'] !== 'new') return false;
    $o['state'] = 'packing'; $o['readyAt'] = $this->S['t'] + 4.3 + min($o['items'], 10) * .45 + rawak(0, 2.4);
    return true;
  }
  private function mula(array &$o, array &$r): void {
    $o['state'] = 'way'; $o['rider'] = $r['id']; $o['pickedAt'] = $this->S['t'];
    $r['state'] = 'deliver'; $r['order'] = $o['id']; $r['path'] = $o['path']; $r['d'] = 0;
    $r['v'] = SPEED * (rawak() < .06 ? rawak(.32, .5) : rawak(.92, 1.1));
    $this->suapan('ambil', nama_pendek($r['name']) . " ambil {$o['id']}", $o['id']);
  }
  private function calon(string $hub): array {
    $mine = array_filter($this->S['riders'], fn($r) => $r['hub'] === $hub && $r['on'] && !$r['ending'] && $r['bat'] > 15);
    $bebas = array_filter($mine, fn($r) => $r['state'] === 'hub'); usort($bebas, fn($a, $b) => $b['bat'] <=> $a['bat']);
    $balik = array_filter($mine, fn($r) => $r['state'] === 'return'); usort($balik, fn($a, $b) => ($a['path']['len'] - $a['d']) <=> ($b['path']['len'] - $b['d']));
    return array_column(array_merge($bebas, $balik), 'id');
  }
  function hantar(string $id, ?string $riderId = null): bool {
    $o = &$this->pesanan($id);
    if (!$o || !in_array($o['state'], ['packing', 'ready'], true) || $o['rider']) return false;
    $list = $this->calon($o['hub']);
    $rid = $riderId ? (in_array($riderId, $list, true) ? $riderId : null) : ($list[0] ?? null);
    if (!$rid) return false;
    if ($o['state'] === 'packing') { $o['state'] = 'ready'; $o['readyAt'] = $this->S['t']; }
    $r = &$this->rider($rid);
    if ($r['state'] === 'hub') $this->mula($o, $r);
    else { $r['state'] = 'pickup'; $r['order'] = $o['id']; $o['rider'] = $r['id']; }
    return true;
  }
  function sampai(string $id): bool {
    $o = &$this->pesanan($id);
    if (!$o || $o['state'] !== 'way') return false;
    $r = &$this->rider($o['rider']); $d = &$this->S['today'][$o['hub']];
    $o['state'] = 'done'; $o['doneAt'] = $this->S['t']; $o['mins'] = $this->S['t'] - $o['t0'];
    $d['done']++; $d['sum'] += $o['mins']; $d['bins'][min(BINS - 1, max(0, (int)floor($o['mins'])))]++;
    $r['drops']++; $r['earned'] = round($r['earned'] + UPAH, 2);
    $balik = ukur(array_reverse($o['path']['p']));
    $r['d'] = 0;
    $r['state'] = 'return'; $r['order'] = null; $r['path'] = $balik; $r['v'] = SPEED;
    $this->suapan('sampai', "{$o['id']} sampai ke " . nama_pendek($o['name']) . ' dalam ' . (int)round($o['mins']) . ' minit', $o['id']);
    return true;
  }
  function syif(string $id, bool $on): bool {
    $r = &$this->rider($id);
    if (!$r) return false;
    if ($on) { $r['on'] = true; $r['ending'] = false; if ($r['state'] === 'off') $r['state'] = 'hub'; }
    elseif ($r['state'] === 'hub') { $r['on'] = false; $r['ending'] = false; $r['state'] = 'off'; }
    else $r['ending'] = true;
    return true;
  }

  private function detik(float $dt, array $produk): void {
    $this->S['t'] += $dt;
    if ($this->S['t'] >= 1440) $this->tukar_hari();
    if ($this->S['demo']) {
      $this->S['spawnIn'] -= $dt;
      while ($this->S['spawnIn'] <= 0) { $this->spawn($produk); $this->S['spawnIn'] += -log(1 - rawak(0, .999)) / (HOURLY[intdiv((int)$this->S['t'], 60) % 24] * .96 / 60); }
    }
    foreach (array_column($this->S['orders'], 'id') as $id) {
      $o = &$this->pesanan($id);
      if ($o['state'] === 'new' && $this->S['demo'] && $this->S['t'] >= $o['acceptAt']) $this->terima($id);
      if ($o['state'] === 'packing' && $this->S['t'] >= $o['readyAt']) $o['state'] = 'ready';
      if ($o['state'] === 'ready' && !$o['rider'] && $this->S['auto']) $this->hantar($id);
      if (!$o['warned'] && $o['state'] !== 'done' && $this->S['t'] - $o['t0'] > $this->S['promise']) {
        $o['warned'] = true;
        $this->suapan('lewat', "$id melebihi janji {$this->S['promise']} minit", $id);
        $this->notif('lewat', "$id untuk {$o['name']} sudah lewat", "order:$id", $o['hub']);
      }
      unset($o);
    }
    foreach ($this->S['riders'] as &$r) {
      if ($r['state'] === 'hub') { $r['bat'] = min(100, $r['bat'] + $dt * 1.6); continue; }
      if ($r['state'] === 'off') continue;
      $sah = $r['state'] === 'deliver' && isset($this->akaun[$r['id']]);
      if ($sah && $r['d'] >= $r['path']['len']) continue; // tunggu rider tekan "sudah sampai"
      $r['d'] += $r['v'] * $dt; $was = $r['bat']; $r['bat'] = max(3, $r['bat'] - $r['v'] * $dt * .045);
      if ($was >= 20 && $r['bat'] < 20) $this->notif('bateri', "Bateri {$r['name']} tinggal " . (int)round($r['bat']) . '%', "rider:{$r['id']}", $r['hub']);
      if ($r['d'] >= $r['path']['len']) {
        if ($r['state'] === 'deliver') {
          if ($sah) $r['d'] = $r['path']['len'];
          else $this->sampai($r['order']);
        } else {
          $h = $this->hab($r['hub']); $oid = $r['state'] === 'pickup' ? $r['order'] : null;
          $r['state'] = 'hub'; $r['order'] = null; $r['path'] = null; $r['d'] = 0; $r['x'] = $h['x']; $r['z'] = $h['z'];
          if ($oid && ($o = &$this->pesanan($oid))) { $this->mula($o, $r); unset($o); }
          elseif ($r['ending']) $this->syif($r['id'], false);
        }
      }
      if ($r['path']) { $p = titik_pada($r['path'], $r['d']); $r['x'] = $p['x']; $r['z'] = $p['z']; }
    }
    unset($r);
    $this->susun();
  }

  private function tukar_hari(): void {
    $this->S['t'] -= 1440;
    foreach (['orders', 'done'] as $k) foreach ($this->S[$k] as &$o) foreach (['t0', 'acceptAt', 'readyAt', 'pickedAt', 'doneAt'] as $f) if (!empty($o[$f])) $o[$f] -= 1440;
    unset($o);
    db()->exec('UPDATE pesanan SET t0=t0-1440, doneAt=doneAt-1440');
    foreach (['feed', 'notifs'] as $k) foreach ($this->S[$k] as &$f) $f['t'] -= 1440;
    unset($f);
    $akhir = db()->query('SELECT MAX(id) FROM sejarah')->fetchColumn() ?: date('Y-m-d', time() - 86400);
    $hubs = [];
    foreach ($this->S['hubs'] as $h) {
      $d = $this->S['today'][$h['id']];
      $hubs[$h['id']] = ['n' => $d['n'], 'rev' => $d['rev'], 'mins' => $d['done'] ? $d['sum'] / $d['done'] : 13.6];
      $this->S['yday'][$h['id']] = $d; $this->S['today'][$h['id']] = hari_kosong();
    }
    simpan('sejarah', ['id' => date('Y-m-d', strtotime("$akhir +1 day")), 'hubs' => $hubs]);
    foreach ($this->S['riders'] as &$r) { $r['drops'] = 0; $r['earned'] = 0; }
    $this->S['ver']++;
  }

  // Majukan masa ikut jam sebenar sejak permintaan terakhir (had 3 jam simulasi).
  function maju(array $produk, ?float $kini = null): void {
    $kini ??= microtime(true);
    $dt = min(180, max(0, $kini - $this->S['kemas']) * $this->S['speed'] / 60);
    $this->S['kemas'] = $kini;
    while ($dt > 0) { $k = min($dt, .25); $this->detik($k, $produk); $dt -= $k; }
    // baris pesanan yang keluar dari senarai 80 masih perlu disimpan sekali
    while (count($this->S['done']) > 80) { $o = array_pop($this->S['done']); if (($this->asal['pesanan'][$o['id']] ?? '') !== serialize($o)) simpan('pesanan', $o); }
  }
}

function ambil_cache(string $k): mixed { static $c = []; return $c[$k] ??= ambil($k, false); }
function produk(): array { return ambil('produk', []); }

// Semua bacaan dan tindakan lalu sini: satu permintaan pada satu masa, dalam satu transaksi.
function dengan_enjin(callable $fn): mixed {
  $p = db();
  if (!$p->query("SELECT GET_LOCK(CONCAT(DATABASE(),'.enjin'), 8)")->fetchColumn()) throw new RuntimeException('Server sibuk, cuba lagi.');
  try {
    $p->beginTransaction();
    $e = Enjin::muat();
    $e->maju(produk());
    $hasil = $fn($e);
    $e->susun();
    $e->simpan();
    $p->commit();
    return $hasil;
  } catch (Throwable $x) {
    if ($p->inTransaction()) $p->rollBack();
    throw $x;
  } finally {
    $p->query("SELECT RELEASE_LOCK(CONCAT(DATABASE(),'.enjin'))");
  }
}
