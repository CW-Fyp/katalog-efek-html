-- Skema MySQL / MariaDB untuk projek mini IoT suhu (import melalui phpMyAdmin)
SET NAMES utf8mb4;
CREATE TABLE IF NOT EXISTS bacaan (
  id        BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  device    VARCHAR(40)  NOT NULL,
  suhu      DECIMAL(5,2) NOT NULL,
  rssi      SMALLINT     NULL,                       -- kekuatan WiFi (pilihan)
  dicatat   DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_device_masa (device, dicatat)              -- indeks: carta & pertanyaan terkini laju
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Contoh pertanyaan berguna
-- Bacaan terkini setiap peranti:
-- SELECT b.* FROM bacaan b JOIN (SELECT device, MAX(dicatat) m FROM bacaan GROUP BY device) x
--   ON x.device=b.device AND x.m=b.dicatat;
-- Purata, min, maks setiap jam dalam 24 jam:
-- SELECT DATE_FORMAT(dicatat,'%Y-%m-%d %H:00') jam, ROUND(AVG(suhu),2) purata, MIN(suhu) minimum, MAX(suhu) maksimum
--   FROM bacaan WHERE device='peti-01' AND dicatat >= NOW() - INTERVAL 24 HOUR GROUP BY jam ORDER BY jam;
-- Padam data lama (jalankan berkala melalui Cron Job cPanel):
-- DELETE FROM bacaan WHERE dicatat < NOW() - INTERVAL 90 DAY;
