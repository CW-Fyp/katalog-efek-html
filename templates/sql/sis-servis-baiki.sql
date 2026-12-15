-- BaikiPro: Skema Kedai Baiki Gajet, Komputer & Aircond (MySQL / MariaDB utf8mb4)
CREATE TABLE pelanggan_baiki (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  telefon VARCHAR(24) NOT NULL,
  emel VARCHAR(120),
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_tel (telefon)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE kerja_baiki (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod_job VARCHAR(16) NOT NULL UNIQUE,
  pelanggan_id INT NOT NULL,
  kategori ENUM('Telefon','Komputer','Aircond','Gajet Lain') NOT NULL,
  peranti VARCHAR(140) NOT NULL,
  kerosakan TEXT NOT NULL,
  kos_alat_ganti DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  kos_upah DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  juruteknik VARCHAR(80) NOT NULL DEFAULT 'En. Syafiq',
  status ENUM('Diterima','Didiagnosis','Dibaiki','Siap','Diambil') NOT NULL DEFAULT 'Diterima',
  tarikh_terima DATE NOT NULL,
  tarikh_siap DATE NULL,
  jaminan_hari SMALLINT NOT NULL DEFAULT 30,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_status_tarikh (status, tarikh_terima),
  FOREIGN KEY (pelanggan_id) REFERENCES pelanggan_baiki(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE alat_ganti_kerja (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kerja_id INT NOT NULL,
  nama_alat VARCHAR(140) NOT NULL,
  kuantiti SMALLINT NOT NULL DEFAULT 1,
  harga_unit DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  FOREIGN KEY (kerja_id) REFERENCES kerja_baiki(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO pelanggan_baiki (nama, telefon, emel) VALUES
('Hafizuddin bin Rahman','012-9001122','hafiz.demo@contoh.my'),
('Nurul Aina Binti Kamal','019-8812340','aina.demo@contoh.my'),
('Tan Boon Kiat','016-7745511','boonkiat.demo@contoh.my');

INSERT INTO kerja_baiki (kod_job, pelanggan_id, kategori, peranti, kerosakan, kos_alat_ganti, kos_upah, juruteknik, status, tarikh_terima, tarikh_siap) VALUES
('JB-1001',1,'Telefon','Samsung Galaxy A54','Skrin gelap selepas jatuh — ganti skrin AMOLED',260.00,60.00,'En. Syafiq','Siap',DATE_SUB(CURDATE(), INTERVAL 2 DAY),CURDATE()),
('JB-1002',2,'Komputer','Lenovo IdeaPad 5','Bateri kembung & tambah SSD NVMe 512GB',290.00,80.00,'En. Farid','Dibaiki',DATE_SUB(CURDATE(), INTERVAL 1 DAY),NULL),
('JB-1003',3,'Aircond','Daikin Inverter 1.5HP','Tidak sejuk — servis kimia + tambah gas R32',95.00,150.00,'En. Azri','Diambil',DATE_SUB(CURDATE(), INTERVAL 10 DAY),DATE_SUB(CURDATE(), INTERVAL 9 DAY));

INSERT INTO alat_ganti_kerja (kerja_id, nama_alat, kuantiti, harga_unit) VALUES
(1,'Skrin AMOLED Samsung A54',1,260.00),
(2,'SSD NVMe 512GB',1,170.00),
(2,'Bateri Lenovo L19C3PF7',1,120.00);
