-- VetSayang: Skema Klinik Haiwan & Hotel Kucing (MySQL / MariaDB utf8mb4)
CREATE TABLE pemilik_haiwan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  telefon VARCHAR(24) NOT NULL,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_tel (telefon)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE haiwan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod_haiwan VARCHAR(16) NOT NULL UNIQUE,
  pemilik_id INT NOT NULL,
  nama_haiwan VARCHAR(80) NOT NULL,
  spesis ENUM('Kucing','Anjing','Arnab','Lain-lain') NOT NULL DEFAULT 'Kucing',
  baka_berat VARCHAR(120),
  alahan VARCHAR(255),
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pemilik_id) REFERENCES pemilik_haiwan(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE vaksinasi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  haiwan_id INT NOT NULL,
  nama_vaksin VARCHAR(120) NOT NULL,
  tarikh_vaksin DATE NOT NULL,
  tarikh_seterusnya DATE NOT NULL,
  INDEX idx_tarikh_seterusnya (tarikh_seterusnya),
  FOREIGN KEY (haiwan_id) REFERENCES haiwan(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE hotel_kucing (
  id VARCHAR(10) PRIMARY KEY,
  nama_bilik VARCHAR(80) NOT NULL,
  kadar_semalam DECIMAL(8,2) NOT NULL,
  haiwan_id INT NULL,
  tarikh_masuk DATE NULL,
  tarikh_keluar DATE NULL,
  nota_makan_ubat TEXT,
  makan_pagi TINYINT(1) NOT NULL DEFAULT 0,
  makan_petang TINYINT(1) NOT NULL DEFAULT 0,
  ubat_harian TINYINT(1) NOT NULL DEFAULT 0,
  status ENUM('Kosong','Dihuni') NOT NULL DEFAULT 'Kosong',
  FOREIGN KEY (haiwan_id) REFERENCES haiwan(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO pemilik_haiwan (nama, telefon) VALUES
('Cik Hannah Sofea','012-4411220'),
('En. Haikal Hakimi','019-7780123'),
('Puan Mei Yan','016-3309811');

INSERT INTO haiwan (kod_haiwan, pemilik_id, nama_haiwan, spesis, baka_berat, alahan) VALUES
('VS-101',1,'Mochi','Kucing','British Shorthair · 4.3kg','Alah ayam mentah'),
('VS-102',2,'Oyen Gebu','Kucing','Domestic Shorthair · 5.1kg',NULL),
('VS-103',3,'Luna','Kucing','Ragdoll · 3.8kg','Sensitif ubat kutu kuat');

INSERT INTO vaksinasi (haiwan_id, nama_vaksin, tarikh_vaksin, tarikh_seterusnya) VALUES
(1,'FVRCP 4-in-1',DATE_SUB(CURDATE(), INTERVAL 356 DAY),DATE_ADD(CURDATE(), INTERVAL 9 DAY)),
(2,'FVRCP + Rabies',DATE_SUB(CURDATE(), INTERVAL 255 DAY),DATE_ADD(CURDATE(), INTERVAL 110 DAY)),
(3,'FVRCP Booster',DATE_SUB(CURDATE(), INTERVAL 369 DAY),DATE_SUB(CURDATE(), INTERVAL 4 DAY));

INSERT INTO hotel_kucing (id, nama_bilik, kadar_semalam, haiwan_id, tarikh_masuk, tarikh_keluar, nota_makan_ubat, makan_pagi, ubat_harian, status) VALUES
('R1','Suite VVIP 01',55.00,1,DATE_SUB(CURDATE(), INTERVAL 1 DAY),DATE_ADD(CURDATE(), INTERVAL 2 DAY),'Wetfood ikan salmon pagi/petang + vitamin bulu',1,1,'Dihuni'),
('R2','Bilik Deluxe 02',38.00,3,CURDATE(),DATE_ADD(CURDATE(), INTERVAL 3 DAY),'Kibbles hypoallergenic 40g + ubat telinga 2 titik',1,0,'Dihuni'),
('R3','Bilik Standard 03',28.00,NULL,NULL,NULL,NULL,0,0,'Kosong');
