<?php
declare(strict_types=1);

/** Escape output HTML bagi mencegah serangan XSS. */
function e(?string $text): string
{
    return htmlspecialchars($text ?? '', ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

/** Alihkan halaman dan hentikan skrip serta-merta (corak PRG). */
function redirect(string $url): never
{
    header('Location: ' . $url);
    exit;
}

/** Simpan atau baca mesej sementara (flash message) dalam sesi. */
function flash(?string $msg = null, string $type = 'ok'): ?array
{
    if ($msg !== null) {
        $_SESSION['_flash'] = ['msg' => $msg, 'type' => $type];
        return null;
    }
    $data = $_SESSION['_flash'] ?? null;
    unset($_SESSION['_flash']);
    return $data;
}
