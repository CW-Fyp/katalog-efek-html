<?php /* Kutip teks yang mungkin dipapar daripada kod PHP: php tools/php_teks.php folder... -> JSON {fail:[teks]} */
$o = [];
foreach (array_slice($argv, 1) as $d) foreach (new RecursiveIteratorIterator(new RecursiveDirectoryIterator($d, FilesystemIterator::SKIP_DOTS)) as $f) {
    if ($f->getExtension() !== 'php' || strpos($f->getPathname(), '/ujian/') || strpos($f->getPathname(), '/bahasa/')) continue;
    $t = token_get_all(file_get_contents($f->getPathname())); $buf = ''; $u = [];
    foreach ($t as $x) {
        if (!is_array($x)) continue;
        if ($x[0] === T_INLINE_HTML || $x[0] === T_ENCAPSED_AND_WHITESPACE) $u[] = $x[1];
        elseif ($x[0] === T_CONSTANT_ENCAPSED_STRING) $u[] = stripcslashes(substr($x[1], 1, -1));
    }
    $o[$f->getPathname()] = $u;
}
echo json_encode($o, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
