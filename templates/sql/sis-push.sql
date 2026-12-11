-- NotisHub: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE peranti (
  id INT AUTO_INCREMENT PRIMARY KEY,
  token VARCHAR(255) NOT NULL UNIQUE,   -- token FCM / Web Push endpoint
  platform ENUM('android','ios','web') NOT NULL,
  pengguna_id INT NULL,
  didaftar TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE segmen (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(80) NOT NULL,
  peraturan JSON NULL
);
CREATE TABLE peranti_segmen (
  peranti_id INT NOT NULL, segmen_id INT NOT NULL,
  PRIMARY KEY (peranti_id, segmen_id),
  FOREIGN KEY (peranti_id) REFERENCES peranti(id) ON DELETE CASCADE,
  FOREIGN KEY (segmen_id) REFERENCES segmen(id) ON DELETE CASCADE
);
CREATE TABLE notifikasi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tajuk VARCHAR(80) NOT NULL,
  isi VARCHAR(240) NOT NULL,
  url VARCHAR(255),
  segmen_id INT NULL,
  dijadual DATETIME NULL,
  status ENUM('draf','dijadual','dihantar') NOT NULL DEFAULT 'draf',
  dihantar_pada DATETIME NULL,
  FOREIGN KEY (segmen_id) REFERENCES segmen(id)
);
CREATE TABLE penghantaran (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  notifikasi_id INT NOT NULL,
  peranti_id INT NOT NULL,
  dihantar TINYINT(1) DEFAULT 0,
  dibuka_pada DATETIME NULL,
  KEY (notifikasi_id),
  FOREIGN KEY (notifikasi_id) REFERENCES notifikasi(id) ON DELETE CASCADE
);

INSERT INTO segmen (nama) VALUES ('Semua pengguna'),('Pelanggan baharu'),('Pengguna aktif'),('Tidak aktif 30 hari');
INSERT INTO notifikasi (tajuk, isi, segmen_id, status) VALUES ('Jualan Hujung Tahun','Diskaun sehingga 50% hari ini sahaja!',1,'dihantar');

-- Kadar buka sesuatu notifikasi
-- SELECT n.tajuk, COUNT(*) dihantar, SUM(p.dibuka_pada IS NOT NULL) dibuka,
--        ROUND(100*SUM(p.dibuka_pada IS NOT NULL)/COUNT(*),1) kadar
-- FROM notifikasi n JOIN penghantaran p ON p.notifikasi_id=n.id GROUP BY n.id;
