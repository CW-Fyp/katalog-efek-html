<?php
declare(strict_types=1);

/**
 * Konfigurasi sambungan pangkalan data MySQL (PDO).
 * Tukar nilai di bawah mengikut tetapan XAMPP / Laragon / cPanel anda.
 * PENTING: Jangan muat naik kata laluan sebenar ke repositori Git awam.
 */
$DB_HOST = getenv('DB_HOST') ?: '127.0.0.1';
$DB_NAME = getenv('DB_NAME') ?: 'katalog_starter';
$DB_USER = getenv('DB_USER') ?: 'root';
$DB_PASS = getenv('DB_PASS') ?: '';

try {
    $pdo = new PDO(
        "mysql:host={$DB_HOST};dbname={$DB_NAME};charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    error_log('Ralat sambungan DB: ' . $e->getMessage());
    exit('Sambungan pangkalan data gagal. Sila semak config/database.php dan install.sql.');
}
