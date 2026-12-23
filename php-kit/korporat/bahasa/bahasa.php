<?php
/* Bahasa Melayu + English. Muat fail ini sebelum sebarang HTML: require __DIR__ . '/bahasa/bahasa.php';
   - Pengguna menukar melalui butang pilih_bahasa(), atau ?bahasa=en / ?bahasa=ms. Pilihan disimpan dalam kuki setahun.
   - Bahasa lalai: define('BAHASA_ASAL', 'en'); sebelum baris require.
   - Terjemahan ada dalam bahasa/en.js. Data dalam pangkalan data tidak diubah; hanya paparan diterjemah oleh pelayar. */
declare(strict_types=1);
if (!defined('BAHASA')) {
    $bhs = $_GET['bahasa'] ?? null;
    if ($bhs === 'en' || $bhs === 'ms') {
        setcookie('bahasa', $bhs, ['expires' => time() + 31536000, 'path' => '/', 'samesite' => 'Lax', 'httponly' => true, 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off']);
    } else {
        $bhs = $_COOKIE['bahasa'] ?? (defined('BAHASA_ASAL') ? BAHASA_ASAL : 'ms');
    }
    define('BAHASA', $bhs === 'en' ? 'en' : 'ms');
    unset($bhs);

    /** Butang tukar bahasa. Letak di mana-mana dalam HTML: <?= pilih_bahasa() ?> */
    function pilih_bahasa(string $kelas = ''): string
    {
        $q = array_filter($_GET, 'is_string'); $q['bahasa'] = BAHASA === 'en' ? 'ms' : 'en';
        return '<a class="' . htmlspecialchars($kelas) . '" href="?' . htmlspecialchars(http_build_query($q)) . '" translate="no" lang="' . $q['bahasa'] . '" rel="nofollow">' . (BAHASA === 'en' ? 'Bahasa Melayu' : 'English') . '</a>';
    }

    if (BAHASA === 'en') {
        ob_start(static function (string $h): string {
            if (!preg_match('/<body\b[^>]*>/i', $h, $m, PREG_OFFSET_CAPTURE)) { return $h; }   // JSON, CSV dan fail lain tidak disentuh
            $akar = dirname(__DIR__); $sini = dirname((string)($_SERVER['SCRIPT_FILENAME'] ?? ''));
            $dalam = strncmp((string)realpath($sini), (string)realpath($akar), strlen((string)realpath($akar))) === 0
                ? substr_count(substr((string)realpath($sini), strlen((string)realpath($akar))), DIRECTORY_SEPARATOR) : 0;
            $skrip = '<script src="' . str_repeat('../', $dalam) . 'bahasa/en.js?v=' . (int)@filemtime(__DIR__ . '/en.js') . '"></script>';
            $i = $m[0][1] + strlen($m[0][0]);
            return (string)preg_replace('/(<html\b[^>]*\blang=")ms"/i', '$1en"', substr($h, 0, $i)) . $skrip . substr($h, $i);
        });
    }
}
