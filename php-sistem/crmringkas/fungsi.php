<?php
const PERINGKAT = ['Baharu', 'Dihubungi', 'Cadangan', 'Rundingan', 'Menang'];
const KEBARANGKALIAN = ['Baharu' => 10, 'Dihubungi' => 30, 'Cadangan' => 50, 'Rundingan' => 75, 'Menang' => 100, 'Kalah' => 0];
function berat(array $p): float { return round($p['nilai'] * KEBARANGKALIAN[$p['peringkat']] / 100, 2); }
/* Peraturan peringkat: satu langkah ke hadapan atau satu ke belakang; Kalah dari mana-mana peringkat terbuka (wajib sebab);
   Menang hanya dari Rundingan, perlu nilai > 0 dan sekurang-kurangnya satu aktiviti; Menang/Kalah muktamad (admin boleh buka semula). */
function pindah_peluang(int $id, string $ke, string $sebab = ''): void {
    global $ME;
    tx_segera(function () use ($id, $ke, $sebab, $ME) {
        $p = row('SELECT * FROM peluang WHERE id=?', [$id]); if (!$p) { throw new Ralat('Peluang tidak dijumpai.'); } $dari = $p['peringkat'];
        if (in_array($dari, ['Menang', 'Kalah'], true)) { if (($ME['role'] ?? '') !== 'admin') { throw new Ralat('Peluang yang telah ditutup hanya boleh dibuka semula oleh admin.'); } if ($ke !== 'Rundingan') { throw new Ralat('Peluang ditutup hanya boleh dibuka semula ke Rundingan.'); }
            q("UPDATE peluang SET peringkat='Rundingan', ditutup=NULL, sebab_kalah='' WHERE id=?", [$id]); return; }
        if ($ke === 'Kalah') { if ($sebab === '') { throw new Ralat('Sebab kalah wajib diisi.'); } q("UPDATE peluang SET peringkat='Kalah', sebab_kalah=?, ditutup=date('now','localtime') WHERE id=?", [$sebab, $id]); return; }
        $a = array_search($dari, PERINGKAT, true); $b = array_search($ke, PERINGKAT, true); if ($b === false || abs($a - $b) !== 1) { throw new Ralat("Tidak boleh pindah $dari → $ke (satu peringkat pada satu masa)."); }
        if ($ke === 'Menang') { if ($p['nilai'] <= 0) { throw new Ralat('Tetapkan nilai peluang sebelum menandakan Menang.'); } if (!val('SELECT COUNT(*) FROM aktiviti WHERE peluang_id=?', [$id])) { throw new Ralat('Rekod sekurang-kurangnya satu aktiviti sebelum menandakan Menang.'); } }
        q('UPDATE peluang SET peringkat=?, ditutup=? WHERE id=?', [$ke, $ke === 'Menang' ? hari_ini() : null, $id]);
    });
    audit("Peluang #$id → $ke");
}
function tambah_aktiviti(int $pel, ?int $pelu, string $jenis, string $ringkas, string $susulan): void {
    global $ME; if ($ringkas === '') { throw new Ralat('Ringkasan aktiviti wajib.'); } if (!in_array($jenis, ['Panggilan', 'Mesyuarat', 'Emel', 'WhatsApp', 'Nota'], true)) { throw new Ralat('Jenis tidak sah.'); }
    if ($susulan !== '' && (!sah_tarikh($susulan) || $susulan < hari_ini())) { throw new Ralat('Tarikh susulan tidak sah atau telah berlalu.'); } if ($pelu && (int)val('SELECT pelanggan_id FROM peluang WHERE id=?', [$pelu]) !== $pel) { throw new Ralat('Peluang bukan milik pelanggan ini.'); }
    q('INSERT INTO aktiviti (pelanggan_id,peluang_id,jenis,ringkasan,susulan,user_id) VALUES (?,?,?,?,?,?)', [$pel, $pelu, $jenis, $ringkas, $susulan ?: null, $ME['id'] ?? null]);
}
