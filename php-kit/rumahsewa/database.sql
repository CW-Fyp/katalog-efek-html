-- RumahSewa: skema MySQL (utf8mb4). Import melalui phpMyAdmin.
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(120) NOT NULL UNIQUE,
  hash VARCHAR(255) NOT NULL,
  role ENUM('admin','staf') NOT NULL DEFAULT 'staf',
  gagal TINYINT NOT NULL DEFAULT 0,
  kunci_hingga DATETIME NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE rumah (
  id INT AUTO_INCREMENT PRIMARY KEY,
  alamat VARCHAR(200) NOT NULL,
  sewa DECIMAL(10,2) NOT NULL CHECK (sewa >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
CREATE TABLE penyewa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  rumah_id INT NOT NULL,
  nama VARCHAR(120) NOT NULL,
  tel VARCHAR(20) NOT NULL,
  mula DATE NOT NULL,
  tamat DATE NOT NULL,
  aktif TINYINT NOT NULL DEFAULT 1,
  FOREIGN KEY (rumah_id) REFERENCES rumah(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
-- Satu bayaran sahaja untuk satu bulan seorang penyewa: pangkalan data menjamin tiada duplikasi.
CREATE TABLE bayaran (
  id INT AUTO_INCREMENT PRIMARY KEY,
  penyewa_id INT NOT NULL,
  bulan CHAR(7) NOT NULL,            -- YYYY-MM
  jumlah DECIMAL(10,2) NOT NULL CHECK (jumlah > 0),
  dibayar_pada DATE NOT NULL,
  UNIQUE KEY ux_bulan (penyewa_id, bulan),
  FOREIGN KEY (penyewa_id) REFERENCES penyewa(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
-- Pengguna pertama dibuat melalui pasang.php (jangan simpan kata laluan dalam fail SQL).
INSERT INTO rumah (alamat, sewa) VALUES ('12 Jalan Melur, Taman Indah', 1200.00), ('B-3-5 Apartment Seri', 1500.00);
