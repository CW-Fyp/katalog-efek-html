<?php
/**
 * Tetapan laman — tukar di sini, semua page ikut.
 * Serasi PHP 8.1 hingga 8.5 (tiada sintaks khas versi baru).
 */
declare(strict_types=1);
require_once __DIR__ . '/../bahasa/bahasa.php';

date_default_timezone_set('Asia/Kuala_Lumpur');

const SITE_NAME  = 'Teknika Jentera';
const SITE_PHONE = '03-1234 5678';
const SITE_EMAIL = 'jualan@teknika.contoh';
const SITE_HOURS = 'Isnin–Jumaat 8:30 pagi – 5:30 petang';

// Menu atas: fail => label. Tambah page baru di sini sahaja.
const NAV = [
    'index.php'   => 'Utama',
    'produk.php'  => 'Produk',
    'tentang.php' => 'Tentang kami',
    'hubungi.php' => 'Hubungi',
];

// Senarai produk (dipakai di index.php dan produk.php)
const PRODUK = [
    ['ikon' => '🧴', 'jenis' => 'PENGISIAN', 'nama' => 'Mesin Pengisi Cecair', 'ciri' => ['20–60 botol seminit', 'Muncung anti-titis', 'Skrin sentuh PLC']],
    ['ikon' => '📦', 'jenis' => 'PENGEDAP', 'nama' => 'Mesin Pengedap Kotak', 'ciri' => ['Saiz kotak automatik', 'Pita atas & bawah', 'Sesuai e-dagang']],
    ['ikon' => '🏷️', 'jenis' => 'PELABELAN', 'nama' => 'Mesin Pelabel Botol', 'ciri' => ['Label bulat & rata', 'Ketepatan ±0.5mm', 'Pencetak tarikh']],
    ['ikon' => '🥫', 'jenis' => 'PENGEDAP', 'nama' => 'Pengedap Tin & Cawan', 'ciri' => ['Kedap udara', 'Untuk minuman & sos', 'Mudah dicuci']],
    ['ikon' => '🍬', 'jenis' => 'PEMBUNGKUS', 'nama' => 'Mesin Pembungkus Sachet', 'ciri' => ['Serbuk, butiran, cecair', 'Sehingga 80 pek seminit', 'Potongan zig-zag']],
    ['ikon' => '🔧', 'jenis' => 'SERVIS', 'nama' => 'Penyelenggaraan & Alat Ganti', 'ciri' => ['Kontrak tahunan', 'Juruteknik ke lokasi', 'Stok alat ganti tempatan']]
];

/** Escape teks sebelum dipapar dalam HTML (elak XSS). */
function e(?string $s): string
{
    return htmlspecialchars($s ?? '', ENT_QUOTES, 'UTF-8');
}

/** Nama fail page semasa, contoh "produk.php". */
function current_page(): string
{
    return basename($_SERVER['SCRIPT_NAME'] ?? 'index.php');
}
