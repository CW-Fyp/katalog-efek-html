-- RuangKita: Skema Tempahan Gelanggang & Bilik Mesyuarat (MySQL / MariaDB utf8mb4)
CREATE TABLE ruang (
  id VARCHAR(10) PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  jenis ENUM('Futsal','Badminton','Mesyuarat') NOT NULL,
  kadar_biasa DECIMAL(8,2) NOT NULL,
  kadar_puncak DECIMAL(8,2) NOT NULL,
  aktif TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE tempahan_ruang (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod_tempahan VARCHAR(16) NOT NULL UNIQUE,
  ruang_id VARCHAR(10) NOT NULL,
  tarikh DATE NOT NULL,
  jam_mula TINYINT NOT NULL COMMENT 'Jam 24h contoh 8 hingga 21',
  nama_penyewa VARCHAR(120) NOT NULL,
  telefon VARCHAR(24) NOT NULL,
  nota VARCHAR(255),
  waktu_puncak TINYINT(1) NOT NULL DEFAULT 0,
  kadar_rm DECIMAL(8,2) NOT NULL,
  status ENUM('Menunggu','Diluluskan','Ditolak') NOT NULL DEFAULT 'Menunggu',
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_slot_semak (ruang_id, tarikh, jam_mula, status),
  FOREIGN KEY (ruang_id) REFERENCES ruang(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO ruang (id, nama, jenis, kadar_biasa, kadar_puncak) VALUES
('F1','Gelanggang Futsal A (Rumput)','Futsal',80.00,120.00),
('B1','Gelanggang Badminton 1','Badminton',22.00,32.00),
('B2','Gelanggang Badminton 2','Badminton',22.00,32.00),
('M1','Bilik Mesyuarat Bunga Raya (14 org)','Mesyuarat',45.00,65.00),
('M2','Bilik Seminar Kenanga (30 org)','Mesyuarat',90.00,120.00);

INSERT INTO tempahan_ruang (kod_tempahan, ruang_id, tarikh, jam_mula, nama_penyewa, telefon, nota, waktu_puncak, kadar_rm, status) VALUES
('RK-301','F1',CURDATE(),20,'FC Taman Melawati','012-3345100','Latihan mingguan',1,120.00,'Diluluskan'),
('RK-302','F1',CURDATE(),21,'Skuad Kilat Cyber','019-7782210','Friendly 5v5',1,120.00,'Menunggu'),
('RK-303','B1',CURDATE(),19,'Amirul & Rakan','017-5501928','Beregu lelaki',1,32.00,'Diluluskan'),
('RK-304','M1',CURDATE(),10,'Syarikat Inovasi Hijau','013-9023344','Bengkel produk Q2',0,45.00,'Diluluskan');
