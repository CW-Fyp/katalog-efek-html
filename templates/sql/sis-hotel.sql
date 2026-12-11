-- PenginapanKu: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE jenis_bilik (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(60) NOT NULL,
  kadar_semalam DECIMAL(8,2) NOT NULL,
  kapasiti TINYINT NOT NULL DEFAULT 2
);
CREATE TABLE bilik (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_bilik VARCHAR(10) NOT NULL UNIQUE,
  jenis_id INT NOT NULL,
  status ENUM('kosong','berisi','dibersihkan','penyelenggaraan') NOT NULL DEFAULT 'kosong',
  FOREIGN KEY (jenis_id) REFERENCES jenis_bilik(id)
);
CREATE TABLE tetamu (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  telefon VARCHAR(20),
  emel VARCHAR(120)
);
CREATE TABLE tempahan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  bilik_id INT NOT NULL,
  tetamu_id INT NOT NULL,
  masuk DATE NOT NULL,
  keluar DATE NOT NULL,
  status ENUM('ditempah','daftar_masuk','daftar_keluar','dibatalkan') NOT NULL DEFAULT 'ditempah',
  jumlah DECIMAL(10,2) NOT NULL DEFAULT 0,
  FOREIGN KEY (bilik_id) REFERENCES bilik(id),
  FOREIGN KEY (tetamu_id) REFERENCES tetamu(id),
  CHECK (keluar > masuk)
);

INSERT INTO jenis_bilik (nama, kadar_semalam, kapasiti) VALUES ('Standard',120,2),('Deluxe',180,3),('Keluarga',260,5);
INSERT INTO bilik (no_bilik, jenis_id) VALUES ('101',1),('102',1),('201',2),('202',2),('301',3);

-- Bilik kosong pada julat tarikh (pertindihan)
-- SELECT b.no_bilik FROM bilik b WHERE b.status <> 'penyelenggaraan' AND b.id NOT IN (
--   SELECT bilik_id FROM tempahan WHERE status IN ('ditempah','daftar_masuk')
--   AND masuk < '2027-01-05' AND keluar > '2027-01-02');
