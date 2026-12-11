<?php
// Salin fail ini kepada config.php dan isi. JANGAN commit config.php.
// MySQL (cPanel): host biasanya 'localhost'
define('DB_DSN',  'mysql:host=localhost;dbname=NAMA_DB;charset=utf8mb4');
define('DB_USER', 'PENGGUNA_DB');
define('DB_PASS', 'KATA_LALUAN_DB');
// Jana kunci rawak panjang, contoh: openssl rand -hex 24
define('API_KEY', 'TUKAR_KEPADA_KUNCI_RAWAK_PANJANG');
define('HAD_AMARAN', 8.0);            // °C: amaran jika suhu melebihi nilai ini
define('LEWAT_MINIT', 10);            // peranti dianggap "senyap" jika tiada bacaan sekian minit
define('MIN_SELANG_SAAT', 5);         // tolak bacaan dari peranti sama yang lebih kerap daripada ini
define('ZON_MASA', 'Asia/Kuala_Lumpur');
