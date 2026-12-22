<?php
declare(strict_types=1);
function e($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function q(string $sql, array $p = []): PDOStatement { global $pdo; $s = $pdo->prepare($sql); $s->execute($p); return $s; }
function rows(string $sql, array $p = []): array { return q($sql, $p)->fetchAll(); }
function row(string $sql, array $p = []): ?array { $r = q($sql, $p)->fetch(); return $r ?: null; }
function val(string $sql, array $p = []) { $r = q($sql, $p)->fetchColumn(); return $r === false ? null : $r; }
function last_id(): int { global $pdo; return (int)$pdo->lastInsertId(); }
function tx(callable $f) {
    global $pdo; $pdo->beginTransaction();
    try { $r = $f(); $pdo->commit(); return $r; }
    catch (Throwable $t) { if ($pdo->inTransaction()) { $pdo->rollBack(); } throw $t; }
}
/* Transaksi yang mengunci pangkalan data untuk menulis serta-merta: elak dua jualan serentak melepasi stok/kapasiti. */
function tx_segera(callable $f) {
    global $pdo; static $dalam = false;
    if ($dalam || $pdo->inTransaction()) { return $f(); }   // bersarang: ikut transaksi luar
    $pdo->exec('BEGIN IMMEDIATE'); $dalam = true;
    try { $r = $f(); $pdo->exec('COMMIT'); return $r; }
    catch (Throwable $t) { try { $pdo->exec('ROLLBACK'); } catch (Throwable $_) {} throw $t; }
    finally { $dalam = false; }
}
class Ralat extends RuntimeException {}   // ralat jangkaan (mesej untuk pengguna)
function post(string $k, string $d = ''): string { return trim((string)($_POST[$k] ?? $d)); }
function get(string $k, string $d = ''): string { return trim((string)($_GET[$k] ?? $d)); }
function redirect(string $u): void { header('Location: ' . $u); exit; }
function hari_ini(): string { return date('Y-m-d'); }
function tambah_hari(string $d, int $n): string { return (new DateTimeImmutable($d))->modify(($n >= 0 ? '+' : '') . $n . ' days')->format('Y-m-d'); }
function hari_antara(string $a, string $b): int { return (int)(new DateTimeImmutable($a))->diff(new DateTimeImmutable($b))->format('%r%a'); }
function tkh(?string $d): string { return $d ? (new DateTimeImmutable($d))->format('d/m/Y') : '—'; }
function tkh_masa(?string $d): string { return $d ? (new DateTimeImmutable($d))->format('d/m/Y H:i') : '—'; }
function rm($n): string { return 'RM ' . number_format((float)$n, 2); }
function nombor($n, int $d = 0): string { return number_format((float)$n, $d); }
function sah_tarikh(string $d): bool { $x = DateTime::createFromFormat('Y-m-d', $d); return $x && $x->format('Y-m-d') === $d; }
function sah_bulan(string $d): bool { $x = DateTime::createFromFormat('Y-m', $d); return $x && $x->format('Y-m') === $d; }
function audit(string $aksi): void { global $ME; q('INSERT INTO audit (user_id,aksi) VALUES (?,?)', [$ME['id'] ?? null, mb_substr($aksi, 0, 300)]); }

/* ---- sesi, CSRF, mesej ---- */
function csrf(): string { return $_SESSION['csrf'] ??= bin2hex(random_bytes(16)); }
function csrf_field(): string { return '<input type="hidden" name="csrf" value="' . e(csrf()) . '">'; }
function csrf_check(): void {
    if (!hash_equals($_SESSION['csrf'] ?? '', (string)($_POST['csrf'] ?? ''))) { http_response_code(419); exit('Sesi tamat atau permintaan tidak sah. Muat semula halaman dan cuba lagi.'); }
}
function flash(string $m, string $t = 'ok'): void { $_SESSION['flash'][] = [$t, $m]; }
function back(string $m = '', string $t = 'ok', ?string $u = null): void { if ($m !== '') { flash($m, $t); } redirect($u ?? ($_SERVER['REQUEST_URI'] ?? 'index.php')); }
function need_login(): void { global $ME; if (!$ME) { redirect('login.php'); } }
function adalah_admin(): bool { global $ME; return $ME && $ME['role'] === 'admin'; }
function need_admin(): void { need_login(); if (!adalah_admin()) { http_response_code(403); head('Akses ditolak'); echo '<div class="kad"><h2>Akses ditolak</h2><p>Halaman ini untuk admin sahaja.</p></div>'; foot(); exit; } }

/* ---- susun atur ---- */
function head(string $title, string $sub = ''): void { global $APP, $ME, $script; $PUBLIC = $GLOBALS['PUBLIC'] ?? false; $GLOBALS['_title'] = $title; $GLOBALS['_sub'] = $sub; require __DIR__ . '/header.php'; }
function foot(): void { global $APP; require __DIR__ . '/footer.php'; }
function asset(string $f): string { $p = ROOT . '/assets/' . $f; return 'assets/' . $f . '?v=' . (is_file($p) ? filemtime($p) : 1); }

/* ---- komponen UI ---- */
function badge(string $t, string $c = ''): string { return '<span class="lencana ' . e($c) . '">' . e($t) . '</span>'; }
function kpi(string $label, string $nilai, string $sub = '', string $ikon = '', string $c = ''): string {
    return '<div class="kpi ' . e($c) . '"><div class="kpi-ik">' . $ikon . '</div><div><small>' . e($label) . '</small><b>' . $nilai . '</b>' . ($sub !== '' ? '<em>' . $sub . '</em>' : '') . '</div></div>';
}
function bar_chart(array $data, callable $fmt = null): string {
    $max = max(1, ...array_map('floatval', array_values($data ?: [0])));
    $o = '<div class="bars">';
    foreach ($data as $l => $v) { $o .= '<div class="bar"><span>' . e((string)$l) . '</span><i style="--w:' . round($v / $max * 100) . '%"></i><b>' . ($fmt ? $fmt($v) : nombor($v)) . '</b></div>'; }
    return $o . '</div>';
}
function donut(array $data, array $warna = []): string {
    $tot = array_sum($data); if ($tot <= 0) { return '<p class="senyap">Tiada data.</p>'; }
    $w = $warna ?: ['#2563eb', '#16a34a', '#f59e0b', '#dc2626', '#7c3aed', '#0891b2', '#db2777'];
    $acc = 0; $seg = []; $leg = ''; $i = 0;
    foreach ($data as $l => $v) { $c = $w[$i % count($w)]; $a = $acc / $tot * 100; $acc += $v; $b = $acc / $tot * 100; $seg[] = "$c {$a}% {$b}%"; $leg .= '<li><i style="background:' . $c . '"></i>' . e((string)$l) . ' <b>' . nombor($v) . '</b></li>'; $i++; }
    return '<div class="donut-w"><div class="donut" style="background:conic-gradient(' . implode(',', $seg) . ')"></div><ul class="leg">' . $leg . '</ul></div>';
}
/* tabel(['Label'=>fn($r)=>html,...], $rows, ?fn($r)=>html aksi) */
function tabel(array $cols, array $data, ?callable $aksi = null, string $kosong = 'Tiada rekod.', bool $cari = true): string {
    if (!$data) { return '<p class="kosong">' . e($kosong) . '</p>'; }
    $o = ($cari && count($data) > 6 ? '<input class="cari" type="search" placeholder="Cari dalam jadual…" data-cari>' : '') . '<div class="tw"><table class="tb"><thead><tr>';
    foreach ($cols as $l => $f) { $o .= '<th>' . e($l) . '</th>'; }
    if ($aksi) { $o .= '<th></th>'; }
    $o .= '</tr></thead><tbody>';
    foreach ($data as $r) {
        $o .= '<tr>';
        foreach ($cols as $l => $f) { $o .= '<td data-l="' . e($l) . '">' . (string)$f($r) . '</td>'; }
        if ($aksi) { $o .= '<td class="aks">' . $aksi($r) . '</td>'; }
        $o .= '</tr>';
    }
    return $o . '</tbody></table></div>';
}
function btn_post(string $label, array $hidden, string $cls = 'btn kecil', ?string $sahkan = null): string {
    $o = '<form method="post" class="inl"' . ($sahkan ? ' data-sahkan="' . e($sahkan) . '"' : '') . '>' . csrf_field();
    foreach ($hidden as $k => $v) { $o .= '<input type="hidden" name="' . e($k) . '" value="' . e((string)$v) . '">'; }
    return $o . '<button class="' . e($cls) . '">' . $label . '</button></form>';
}
function medan(string $name, string $label, string $type = 'text', $val = '', array $o = []): string {
    $req = !empty($o['req']) ? ' required' : '';
    $attr = '';
    foreach (['min', 'max', 'step', 'maxlength', 'placeholder', 'pattern', 'list'] as $a) { if (isset($o[$a])) { $attr .= ' ' . $a . '="' . e((string)$o[$a]) . '"'; } }
    if (!empty($o['readonly'])) { $attr .= ' readonly'; }
    $id = 'f_' . $name;
    $h = '<label class="med' . (!empty($o['lebar']) ? ' lebar' : '') . '" for="' . $id . '"><span>' . e($label) . (!empty($o['req']) ? ' <i>*</i>' : '') . '</span>';
    if ($type === 'select') {
        $h .= '<select id="' . $id . '" name="' . e($name) . '"' . $req . '>';
        if (!empty($o['kosong'])) { $h .= '<option value="">' . e($o['kosong']) . '</option>'; }
        foreach ($o['opts'] as $k => $v) { $h .= '<option value="' . e((string)$k) . '"' . ((string)$k === (string)$val ? ' selected' : '') . '>' . e((string)$v) . '</option>'; }
        $h .= '</select>';
    } elseif ($type === 'textarea') {
        $h .= '<textarea id="' . $id . '" name="' . e($name) . '" rows="' . ($o['rows'] ?? 3) . '"' . $req . $attr . '>' . e((string)$val) . '</textarea>';
    } else {
        $h .= '<input id="' . $id . '" type="' . e($type) . '" name="' . e($name) . '" value="' . e((string)$val) . '"' . $req . $attr . '>';
    }
    return $h . (!empty($o['nota']) ? '<small>' . e($o['nota']) . '</small>' : '') . '</label>';
}
function csv_keluar(string $fail, array $tajuk, array $baris): void {
    header('Content-Type: text/csv; charset=utf-8'); header('Content-Disposition: attachment; filename="' . preg_replace('/[^a-z0-9._-]/i', '_', $fail) . '"');
    echo "\xEF\xBB\xBF"; $f = fopen('php://output', 'w');
    $selamat = fn($v) => is_string($v) && $v !== '' && strpos('=+-@', $v[0]) !== false ? "'" . $v : $v;  // elak formula Excel
    fputcsv($f, $tajuk); foreach ($baris as $b) { fputcsv($f, array_map($selamat, $b)); } exit;
}
function wa_pautan(string $tel, string $mesej): string {
    $n = preg_replace('/\D/', '', $tel); if ($n === '') { return ''; }
    if ($n[0] === '0') { $n = '6' . $n; }
    return 'https://wa.me/' . $n . '?text=' . rawurlencode($mesej);
}
/* CRUD umum untuk data induk. $c: table,tajuk,cols[name=>[label,type,opts]],list[label=>fn],order,validate?,sebelum_padam?,admin_padam? */
function crud(array $c): void {
    $t = $c['table']; $edit = (int)get('edit'); $baru = get('baru') === '1';
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $act = post('act');
        if ($act === 'simpan') {
            $id = (int)post('id'); $d = [];
            foreach ($c['cols'] as $k => $def) { $v = post($k); if ($def[1] === 'number') { $v = $v === '' ? '0' : $v; } $d[$k] = $v; }
            $er = null;
            foreach ($c['cols'] as $k => $def) { if (!empty($def[2]['req']) && $d[$k] === '') { $er = $def[0] . ' wajib diisi.'; break; } if ($def[1] === 'number' && !is_numeric($d[$k])) { $er = $def[0] . ' mesti nombor.'; break; } if (isset($def[2]['min']) && $def[1] === 'number' && (float)$d[$k] < (float)$def[2]['min']) { $er = $def[0] . ' tidak boleh kurang daripada ' . $def[2]['min'] . '.'; break; } if ($def[1] === 'date' && $d[$k] !== '' && !sah_tarikh($d[$k])) { $er = $def[0] . ' bukan tarikh sah.'; break; } }
            if (!$er && !empty($c['validate'])) { $er = $c['validate']($d, $id); }
            if ($er) { back($er, 'err'); }
            try {
                if ($id) { q('UPDATE ' . $t . ' SET ' . implode(',', array_map(fn($k) => "$k=:$k", array_keys($d))) . ' WHERE id=:id', $d + ['id' => $id]); audit("Kemas kini $t #$id"); }
                else { q('INSERT INTO ' . $t . ' (' . implode(',', array_keys($d)) . ') VALUES (' . implode(',', array_map(fn($k) => ":$k", array_keys($d))) . ')', $d); audit("Tambah $t #" . last_id()); }
            } catch (PDOException $x) { back($x->getCode() === '23000' ? 'Rekod bertindih atau melanggar peraturan data.' : 'Ralat pangkalan data.', 'err'); }
            back('Disimpan.', 'ok', basename($_SERVER['SCRIPT_NAME']));
        }
        if ($act === 'padam') {
            if (!empty($c['admin_padam']) && !adalah_admin()) { back('Hanya admin boleh memadam.', 'err'); }
            $id = (int)post('id'); $er = !empty($c['sebelum_padam']) ? $c['sebelum_padam']($id) : null;
            if ($er) { back($er, 'err'); }
            try { q("DELETE FROM $t WHERE id=?", [$id]); audit("Padam $t #$id"); back('Dipadam.'); }
            catch (PDOException $x) { back('Tidak boleh dipadam kerana sedang digunakan oleh rekod lain.', 'err'); }
        }
    }
    $rekod = $edit ? row("SELECT * FROM $t WHERE id=?", [$edit]) : null;
    head($c['tajuk'], $c['sub'] ?? '');
    if ($baru || $rekod) {
        echo '<form method="post" class="kad borang"><h3>' . ($rekod ? 'Ubah' : 'Tambah') . ' ' . e($c['tajuk']) . '</h3>' . csrf_field() . '<input type="hidden" name="act" value="simpan"><input type="hidden" name="id" value="' . (int)($rekod['id'] ?? 0) . '"><div class="grid2">';
        foreach ($c['cols'] as $k => $def) { $o = $def[2] ?? []; if (is_callable($o['opts'] ?? null)) { $o['opts'] = $o['opts'](); } echo medan($k, $def[0], $def[1], $rekod[$k] ?? ($o['lalai'] ?? ''), $o); }
        echo '</div><div class="baris"><button class="btn">Simpan</button> <a class="btn sekunder" href="' . e(basename($_SERVER['SCRIPT_NAME'])) . '">Batal</a></div></form>';
    } else { echo '<p><a class="btn" href="?baru=1">＋ Tambah ' . e($c['tajuk']) . '</a></p>'; }
    $data = rows('SELECT * FROM ' . $t . ' ORDER BY ' . ($c['order'] ?? 'id DESC'));
    echo '<div class="kad">' . tabel($c['list'], $data, function ($r) use ($c) {
        $o = '<a class="btn kecil sekunder" href="?edit=' . (int)$r['id'] . '">Ubah</a> ';
        if (empty($c['admin_padam']) || adalah_admin()) { $o .= btn_post('Padam', ['act' => 'padam', 'id' => $r['id']], 'btn kecil bahaya', 'Padam rekod ini?'); }
        return $o;
    }) . '</div>';
    foot();
}
