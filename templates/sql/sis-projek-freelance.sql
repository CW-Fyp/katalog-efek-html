-- KerjaPro: Skema Pengurusan Projek, Milestone & Invois Freelancer (MySQL / MariaDB utf8mb4)
CREATE TABLE projek (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod_projek VARCHAR(16) NOT NULL UNIQUE,
  nama_projek VARCHAR(160) NOT NULL,
  nama_klien VARCHAR(120) NOT NULL,
  emel_klien VARCHAR(120),
  kadar_jam DECIMAL(8,2) NOT NULL DEFAULT 100.00,
  tarikh_akhir DATE,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE milestone (
  id INT AUTO_INCREMENT PRIMARY KEY,
  projek_id INT NOT NULL,
  tajuk_fasa VARCHAR(180) NOT NULL,
  jam_kerja DECIMAL(6,1) NOT NULL DEFAULT 0.0,
  amaun_rm DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  status ENUM('Belum Mula','Dalam Proses','Siap','Diinvois') NOT NULL DEFAULT 'Belum Mula',
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_projek_status (projek_id, status),
  FOREIGN KEY (projek_id) REFERENCES projek(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE invois_freelance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_invois VARCHAR(24) NOT NULL UNIQUE,
  projek_id INT NOT NULL,
  tarikh_invois DATE NOT NULL,
  jumlah_rm DECIMAL(10,2) NOT NULL,
  status_bayaran ENUM('Belum Dibayar','Dibayar') NOT NULL DEFAULT 'Belum Dibayar',
  FOREIGN KEY (projek_id) REFERENCES projek(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO projek (kod_projek, nama_projek, nama_klien, emel_klien, kadar_jam, tarikh_akhir) VALUES
('PRJ-01','Portal E-Dagang Batik Warisan','Batik Warisan Sdn Bhd','kewangan@batikwarisan.my',120.00,'2026-05-15'),
('PRJ-02','Aplikasi Tempahan Klinik Gigi','Klinik Pergigian Harmoni','admin@gigiharmoni.my',150.00,'2026-05-30');

INSERT INTO milestone (projek_id, tajuk_fasa, jam_kerja, amaun_rm, status) VALUES
(1,'Kajian UX & Wireframe 8 Halaman',10.0,1200.00,'Diinvois'),
(1,'Pembangunan Katalog Produk & Troli',18.0,2160.00,'Siap'),
(1,'Integrasi Pembayaran FPX & Ujian',12.0,1440.00,'Dalam Proses'),
(2,'Reka Bentuk Pangkalan Data & API',14.0,2100.00,'Siap');

INSERT INTO invois_freelance (no_invois, projek_id, tarikh_invois, jumlah_rm, status_bayaran) VALUES
('INV-2026003',1,CURDATE(),1200.00,'Dibayar');
