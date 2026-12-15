<?php
declare(strict_types=1);

/** Jana token CSRF sekali bagi setiap sesi. */
function csrf_token(): string
{
    if (empty($_SESSION['_csrf'])) {
        $_SESSION['_csrf'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['_csrf'];
}

/** Sahkan token CSRF bagi setiap permintaan POST/ubah data. */
function csrf_verify(?string $token): void
{
    if (!$token || empty($_SESSION['_csrf']) || !hash_equals($_SESSION['_csrf'], $token)) {
        http_response_code(403);
        exit('Permintaan ditolak: token CSRF tidak sah atau sesi tamat.');
    }
}
