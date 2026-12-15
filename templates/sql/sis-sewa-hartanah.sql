-- SewaPro: Skema Pengurusan Sewaan & Bil Utiliti MySQL / MariaDB (utf8mb4)
CREATE TABLE unit_sewa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod_unit VARCHAR(32) NOT NULL UNIQUE,
  jenis ENUM('Bilik','Rumah','Kedai','Pejabat') NOT NULL DEFAULT 'Rumah',
  sewa_bulanan DECIMAL(9,2) NOT NULL,
  status ENUM('Kosong','Disewa','Penyelenggaraan') NOT NULL DEFAULT 'Kosong'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE penyewa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  unit_id INT NOT NULL,
  nama VARCHAR(120) NOT NULL,
  telefon VARCHAR(24),
  tarikh_mula DATE NOT NULL,
  tarikh_tamat DATE NOT NULL,
  deposit DECIMAL(9,2) NOT NULL DEFAULT 0.00,
  aktif TINYINT(1) NOT NULL DEFAULT 1,
  FOREIGN KEY (unit_id) REFERENCES unit_sewa(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE invois_sewa (
  id INT AUTO_INCREMENT PRIMARY KEY,
  penyewa_id INT NOT NULL,
  bulan CHAR(7) NOT NULL, -- format YYYY-MM
  amaun_sewa DECIMAL(9,2) NOT NULL,
  amaun_utiliti DECIMAL(9,2) NOT NULL DEFAULT 0.00,
  status ENUM('Tertunggak','Dibayar') NOT NULL DEFAULT 'Tertunggak',
  tarikh_bayar DATETIME NULL,
  UNIQUE KEY uq_penyewa_bulan (penyewa_id, bulan),
  FOREIGN KEY (penyewa_id) REFERENCES penyewa(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO unit_sewa (kod_unit, jenis, sewa_bulanan, status) VALUES
('A-01-02','Rumah',1200.00,'Disewa'),('A-01-05','Rumah',1350.00,'Disewa'),('B-02-04','Rumah',900.00,'Kosong');
