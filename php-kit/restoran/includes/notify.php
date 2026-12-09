<?php
/**
 * Hantar notifikasi bila ada tempahan baru. Kegagalan hanya direkod dalam log pelayan,
 * tidak menghalang tempahan (pelanggan tetap nampak "berjaya").
 */
require_once __DIR__ . '/config.php';

function notify_tempahan(array $t): array
{
    $hasil = [];
    $teks = "🍽️ Tempahan baru #{$t['id']}\n"
          . "Nama: {$t['nama']}\nTelefon: {$t['telefon']}\n"
          . "Tarikh: {$t['tarikh']} jam {$t['masa']}\nOrang: {$t['pax']}\n"
          . ($t['nota'] !== '' ? "Nota: {$t['nota']}\n" : '');

    if (NOTIFY_EMAIL !== '') {
        $from    = MAIL_FROM !== '' ? MAIL_FROM : 'noreply@' . preg_replace('/[^a-z0-9.\-]/i', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
        $subject = '=?UTF-8?B?' . base64_encode('Tempahan baru #' . $t['id'] . ' — ' . SITE_NAME) . '?=';
        $headers = "From: " . SITE_NAME . " <$from>\r\nContent-Type: text/plain; charset=UTF-8\r\n";
        $ok = @mail(NOTIFY_EMAIL, $subject, $teks, $headers);
        $hasil['emel'] = $ok;
        if (!$ok) { error_log('Notifikasi e-mel gagal untuk tempahan #' . $t['id']); }
    }

    if (TELEGRAM_TOKEN !== '' && TELEGRAM_CHAT !== '') {
        $ctx = stream_context_create(['http' => [
            'method'  => 'POST',
            'timeout' => 5,
            'header'  => "Content-Type: application/x-www-form-urlencoded\r\n",
            'content' => http_build_query(['chat_id' => TELEGRAM_CHAT, 'text' => $teks]),
        ]]);
        $res = @file_get_contents('https://api.telegram.org/bot' . TELEGRAM_TOKEN . '/sendMessage', false, $ctx);
        $hasil['telegram'] = $res !== false && str_contains($res, '"ok":true');
        if (!$hasil['telegram']) { error_log('Notifikasi Telegram gagal untuk tempahan #' . $t['id']); }
    }
    return $hasil;
}
