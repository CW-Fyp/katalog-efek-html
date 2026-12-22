<?php
// Laluan: bandar grid (demo) atau graf jalan sebenar (import OpenStreetMap).
declare(strict_types=1);

const BANDAR = ['U' => 10, 'RIVER' => 18, 'COLS' => 25, 'ROWS' => 17, 'NORTH' => 8, 'jambatan' => [4, 11, 18]];

function gx(float $c): float { return ($c - (BANDAR['COLS'] - 1) / 2) * BANDAR['U']; }
function gz(float $r): float { $n = BANDAR['NORTH']; $v = BANDAR['RIVER'] / 2; return $r < $n ? ($r - $n + 1) * BANDAR['U'] - $v : ($r - $n) * BANDAR['U'] + $v; }

function ukur(array $titik): array {
  $p = [$titik[0]]; $s = [0.0];
  foreach (array_slice($titik, 1) as $q) {
    $l = end($p); $d = hypot($q['x'] - $l['x'], $q['z'] - $l['z']);
    if ($d > .01) { $p[] = $q; $s[] = end($s) + $d; }
  }
  return ['p' => $p, 's' => $s, 'len' => end($s)];
}
function titik_pada(array $path, float $d): array {
  ['p' => $p, 's' => $s] = $path;
  if ($d <= 0) return $p[0];
  for ($i = 1; $i < count($p); $i++) if ($d <= $s[$i]) {
    $f = ($d - $s[$i - 1]) / ($s[$i] - $s[$i - 1]);
    return ['x' => $p[$i - 1]['x'] + ($p[$i]['x'] - $p[$i - 1]['x']) * $f, 'z' => $p[$i - 1]['z'] + ($p[$i]['z'] - $p[$i - 1]['z']) * $f];
  }
  return end($p);
}

// Sama seperti City.path dalam js/sim.js
function laluan_grid(array $a, array $b, bool $lain = false): array {
  if (($a['r'] < BANDAR['NORTH']) !== ($b['r'] < BANDAR['NORTH'])) {
    $br = BANDAR['jambatan'][0];
    foreach (BANDAR['jambatan'] as $k) if (abs($a['c'] - $k) + abs($b['c'] - $k) < abs($a['c'] - $br) + abs($b['c'] - $br)) $br = $k;
    $t = [[$a['c'], $a['r']], [$br, $a['r']], [$br, $b['r']], [$b['c'], $b['r']]];
  } elseif ($lain) {
    $k = $b['c'] >= $a['c'] ? floor($b['c']) : ceil($b['c']);
    $t = [[$a['c'], $a['r']], [$k, $a['r']], [$k, $b['r']], [$b['c'], $b['r']]];
  } else $t = [[$a['c'], $a['r']], [$a['c'], $b['r']], [$b['c'], $b['r']]];
  return ukur(array_map(fn($q) => ['x' => gx($q[0]), 'z' => gz($q[1])], $t));
}

// roads: [[x,z,x,z,...], ...]. Simpan hanya komponen bersambung yang paling besar.
function bina_graf(array $roads): array {
  $id = []; $pos = []; $adj = [];
  foreach ($roads as $w) {
    $prev = null;
    for ($i = 0; $i + 1 < count($w); $i += 2) {
      $k = round($w[$i], 1) . ',' . round($w[$i + 1], 1);
      if (!isset($id[$k])) { $id[$k] = count($pos); $pos[] = [round($w[$i], 1), round($w[$i + 1], 1)]; $adj[] = []; }
      $n = $id[$k];
      if ($prev !== null && $prev !== $n) { $adj[$prev][$n] = 1; $adj[$n][$prev] = 1; }
      $prev = $n;
    }
  }
  $lihat = []; $besar = [];
  foreach (array_keys($pos) as $mula) {
    if (isset($lihat[$mula])) continue;
    $kump = [$mula]; $lihat[$mula] = true;
    for ($i = 0; $i < count($kump); $i++) foreach ($adj[$kump[$i]] as $n => $_) if (!isset($lihat[$n])) { $lihat[$n] = true; $kump[] = $n; }
    if (count($kump) > count($besar)) $besar = $kump;
  }
  $baru = array_flip($besar); $g = ['pos' => [], 'adj' => []];
  foreach ($besar as $lama) { $g['pos'][] = $pos[$lama]; $g['adj'][] = array_values(array_map(fn($n) => $baru[$n], array_keys($adj[$lama]))); }
  return $g;
}
function nod_hampir(array $g, float $x, float $z): int {
  $best = 0; $d = INF;
  foreach ($g['pos'] as $i => [$px, $pz]) { $k = ($px - $x) ** 2 + ($pz - $z) ** 2; if ($k < $d) { $d = $k; $best = $i; } }
  return $best;
}
// A* dari titik ke titik di atas graf.
function laluan_graf(array $g, array $a, array $b): array {
  $mula = nod_hampir($g, $a['x'], $a['z']); $habis = nod_hampir($g, $b['x'], $b['z']);
  [$tx, $tz] = $g['pos'][$habis];
  $kos = [$mula => 0.0]; $dari = []; $siap = [];
  $q = new SplPriorityQueue(); $q->insert($mula, 0);
  while (!$q->isEmpty()) {
    $n = $q->extract();
    if ($n === $habis) break;
    if (isset($siap[$n])) continue;
    $siap[$n] = true;
    foreach ($g['adj'][$n] as $m) {
      $c = $kos[$n] + hypot($g['pos'][$m][0] - $g['pos'][$n][0], $g['pos'][$m][1] - $g['pos'][$n][1]);
      if (!isset($kos[$m]) || $c < $kos[$m]) { $kos[$m] = $c; $dari[$m] = $n; $q->insert($m, -($c + hypot($tx - $g['pos'][$m][0], $tz - $g['pos'][$m][1]))); }
    }
  }
  $t = [];
  for ($n = $habis; ; $n = $dari[$n]) { $t[] = ['x' => $g['pos'][$n][0], 'z' => $g['pos'][$n][1]]; if ($n === $mula || !isset($dari[$n])) break; }
  return ukur(array_reverse($t));
}
