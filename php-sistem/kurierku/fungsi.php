<?php
const ALIRAN = ['Dicipta', 'Diambil', 'Di hab', 'Dalam penghantaran', 'Dihantar'];
const WARNA_ST = ['Dicipta' => '', 'Diambil' => 'info', 'Di hab' => 'info', 'Dalam penghantaran' => 'wn', 'Dihantar' => 'ok', 'Dipulangkan' => 'bd'];
/* Tarif: ≤1kg RM6, ≤5kg RM10, ≤10kg RM16, selebihnya +RM2/kg; COD 1% (min RM1). Ubah di sini. */
function yuran(float $kg, float $cod): float { $b = $kg <= 1 ? 6 : ($kg <= 5 ? 10 : ($kg <= 10 ? 16 : 16 + ceil($kg - 10) * 2)); return round($b + ($cod > 0 ? max(1, $cod * 0.01) : 0), 2); }
function awb_baru(): string { do { $a = 'KK' . strtoupper(bin2hex(random_bytes(5))); } while (val('SELECT 1 FROM bungkusan WHERE awb=?', [$a])); return $a; }
function catat(int $id, string $st, string $nota = ''): void { q('INSERT INTO jejak (bungkusan_id,status,nota) VALUES (?,?,?)', [$id, $st, $nota]); }
function selesai(array $b): bool { return in_array($b['status'], ['Dihantar', 'Dipulangkan'], true); }
function samar(string $s): string { return implode(' ', array_map(fn($w) => mb_substr($w, 0, 1) . str_repeat('*', max(2, mb_strlen($w) - 1)), preg_split('/\s+/', trim($s)))); }
/* Maju satu langkah mengikut aliran. Mengembalikan mesej ralat atau null. */
function maju(array $b): ?string {
    if (selesai($b)) { return 'Bungkusan sudah selesai.'; }
    $i = array_search($b['status'], ALIRAN, true); $n = ALIRAN[$i + 1] ?? null; if (!$n) { return 'Tiada langkah seterusnya.'; }
    if ($n === 'Dalam penghantaran' && !$b['rider_id']) { return 'Tugaskan rider dahulu.'; }
    q('UPDATE bungkusan SET status=? WHERE id=?', [$n, $b['id']]); catat((int)$b['id'], $n, $n === 'Dihantar' ? 'Diterima oleh penerima' : ''); return null;
}
function gagal_hantar(array $b): string {
    if ($b['status'] !== 'Dalam penghantaran') { return 'Hanya bungkusan dalam penghantaran boleh ditanda gagal.'; }
    $g = (int)$b['gagal'] + 1; catat((int)$b['id'], 'Gagal', "Percubaan $g/3: penerima tiada");
    if ($g >= 3) { q("UPDATE bungkusan SET gagal=?, status='Dipulangkan' WHERE id=?", [$g, $b['id']]); catat((int)$b['id'], 'Dipulangkan', '3 percubaan gagal; dipulangkan kepada pengirim'); return '3 kali gagal: dipulangkan kepada pengirim.'; }
    q("UPDATE bungkusan SET gagal=?, status='Di hab' WHERE id=?", [$g, $b['id']]); return "Gagal ($g/3). Kembali ke hab untuk dicuba semula.";
}
function garis_masa(int $id): string {
    $o = '<div class="garis">'; foreach (rows('SELECT * FROM jejak WHERE bungkusan_id=? ORDER BY id', [$id]) as $j) { $o .= '<div class="gm"><i class="' . ($j['status'] === 'Gagal' ? 'bd' : '') . '"></i><div><b>' . e($j['status']) . '</b> <small class="senyap">' . tkh_masa($j['masa']) . '</small>' . ($j['nota'] ? '<br><small>' . e($j['nota']) . '</small>' : '') . '</div></div>'; } return $o . '</div>';
}
