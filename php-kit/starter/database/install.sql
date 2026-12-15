-- Starter Kit PHP 8.2 + MySQL (utf8mb4)
-- Import fail ini ke phpMyAdmin selepas mencipta pangkalan data `katalog_starter`.

CREATE TABLE IF NOT EXISTS pengguna (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  emel VARCHAR(140) NOT NULL UNIQUE,
  kata_laluan_hash VARCHAR(255) NOT NULL,
  peranan ENUM('pengguna','admin') NOT NULL DEFAULT 'pengguna',
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS rekod (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pengguna_id INT NOT NULL,
  tajuk VARCHAR(160) NOT NULL,
  kategori VARCHAR(60) NOT NULL DEFAULT 'Umum',
  status ENUM('Baru','Dalam Proses','Selesai') NOT NULL DEFAULT 'Baru',
  nota TEXT,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  dikemas_kini TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_pengguna_status (pengguna_id, status),
  FOREIGN KEY (pengguna_id) REFERENCES pengguna(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
