<?php
declare(strict_types=1);

/**
 * Konfigurasi Kit Borang Pertanyaan & Notifikasi Telegram (PHP 8.2+)
 * Salin fail ini kepada "config.php" dan isi token bot Telegram anda.
 * JANGAN muat naik fail config.php sebenar ke Git awam.
 */

return [
    'nama_perniagaan'   => 'Kedai & Servis Contoh Sdn Bhd',
    // Dapatkan token daripada @BotFather di Telegram (biarkan kosong untuk mod simpan CSV sahaja)
    'telegram_token'    => '',
    // Dapatkan Chat ID peribadi atau kumpulan (cth: '123456789' atau '-1001234567890')
    'telegram_chat_id'  => '',
    // Had kadar penghantaran per sesi pelayar (anti-spam)
    'rate_limit_max'    => 5,
    'rate_limit_window' => 600, // saat (600 = 10 minit)
    // Lokasi fail CSV sandaran (dilindungi oleh data/.htaccess)
    'csv_file'          => __DIR__ . '/data/pertanyaan.csv',
    // Senarai pilihan perkhidmatan dalam borang
    'perkhidmatan'      => [
        'Pertanyaan Am',
        'Tempahan Servis / Janji Temu',
        'Sebut Harga Projek',
        'Sokongan Pelanggan',
    ],
];
