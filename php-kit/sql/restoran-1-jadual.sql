-- Kit restoran: struktur jadual (sama dengan restoran/install.sql)
-- Jalankan sekali dalam cPanel → phpMyAdmin → pilih pangkalan data → tab SQL
CREATE TABLE IF NOT EXISTS tempahan (
  id       INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  nama     VARCHAR(100) NOT NULL,
  telefon  VARCHAR(20)  NOT NULL,
  tarikh   DATE         NOT NULL,
  masa     VARCHAR(5)   NOT NULL,
  pax      TINYINT UNSIGNED NOT NULL,
  nota     VARCHAR(500) NOT NULL DEFAULT '',
  status   ENUM('baru','sah','hadir','batal') NOT NULL DEFAULT 'baru',
  dibuat   DATETIME     NOT NULL,
  INDEX idx_slot (tarikh, masa)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
