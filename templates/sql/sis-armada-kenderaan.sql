-- ArmadaKu: Skema Kereta Sewa & Kenderaan Syarikat (MySQL / MariaDB utf8mb4)
CREATE TABLE kenderaan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_plat VARCHAR(16) NOT NULL UNIQUE,
  model VARCHAR(120) NOT NULL,
  kategori ENUM('Sedan','MPV','Hatchback','Van / 4x4') NOT NULL,
  kadar_harian DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  odometer_km INT NOT NULL DEFAULT 0,
  tamat_cukai_jalan DATE NOT NULL,
  tamat_insurans DATE NOT NULL,
  status ENUM('Tersedia','Disewa','Servis') NOT NULL DEFAULT 'Tersedia',
  penyewa_semasa VARCHAR(120),
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_status_tamat (status, tamat_cukai_jalan, tamat_insurans)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE log_servis (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kenderaan_id INT NOT NULL,
  tarikh_servis DATE NOT NULL,
  odometer_km INT NOT NULL,
  jenis_servis VARCHAR(255) NOT NULL,
  bengkel VARCHAR(120) NOT NULL,
  kos_rm DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_kenderaan_tarikh (kenderaan_id, tarikh_servis),
  FOREIGN KEY (kenderaan_id) REFERENCES kenderaan(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO kenderaan (no_plat, model, kategori, kadar_harian, odometer_km, tamat_cukai_jalan, tamat_insurans, status, penyewa_semasa) VALUES
('VKL 4821','Perodua Bezza 1.3 AV','Sedan',120.00,48200,DATE_ADD(CURDATE(), INTERVAL 12 DAY),DATE_ADD(CURDATE(), INTERVAL 12 DAY),'Tersedia',NULL),
('WXY 9104','Perodua Alza 1.5 H','MPV',190.00,63450,DATE_ADD(CURDATE(), INTERVAL 85 DAY),DATE_ADD(CURDATE(), INTERVAL 24 DAY),'Disewa','En. Haziq (Projek Melaka)'),
('BQR 3319','Proton Persona 1.6','Sedan',135.00,91200,DATE_SUB(CURDATE(), INTERVAL 3 DAY),DATE_ADD(CURDATE(), INTERVAL 40 DAY),'Servis','Bengkel Pusat Servis');

INSERT INTO log_servis (kenderaan_id, tarikh_servis, odometer_km, jenis_servis, bengkel, kos_rm) VALUES
(3,CURDATE(),91200,'Servis major 90,000km + pad brek hadapan','Pusat Servis Glenmarie',640.00),
(1,DATE_SUB(CURDATE(), INTERVAL 18 DAY),46000,'Tukar minyak enjin 5W-30 & penapis minyak','Maju Auto Workshop',225.00);
