-- TiketKita: Skema Pendaftaran & Check-In E-Tiket Acara MySQL / MariaDB (utf8mb4)
CREATE TABLE acara (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tajuk VARCHAR(160) NOT NULL,
  tarikh DATETIME NOT NULL,
  lokasi VARCHAR(160) NOT NULL,
  kuota INT NOT NULL DEFAULT 150
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE tiket_peserta (
  id INT AUTO_INCREMENT PRIMARY KEY,
  acara_id INT NOT NULL,
  kod_tiket VARCHAR(24) NOT NULL UNIQUE,
  nama VARCHAR(120) NOT NULL,
  institusi VARCHAR(140),
  kategori VARCHAR(60) NOT NULL DEFAULT 'Pelajar (Percuma)',
  harga DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  sudah_hadir TINYINT(1) NOT NULL DEFAULT 0,
  masa_checkin DATETIME NULL,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_acara_hadir (acara_id, sudah_hadir),
  FOREIGN KEY (acara_id) REFERENCES acara(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO acara (tajuk, tarikh, lokasi, kuota) VALUES
('Bengkel Web & AI 2026','2026-12-20 09:00:00','Dewan Inovasi',150);
INSERT INTO tiket_peserta (acara_id, kod_tiket, nama, institusi, kategori, harga, sudah_hadir, masa_checkin) VALUES
(1,'TKT-1001','Aiman Fikri','Universiti Contoh','Pelajar (Percuma)',0.00,1,NOW()),
(1,'TKT-1002','Farah Nadia','Syarikat Inovasi Sdn Bhd','VIP (RM90)',90.00,0,NULL);
