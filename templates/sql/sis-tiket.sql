-- Tiket sokongan: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE pengguna (id INT AUTO_INCREMENT PRIMARY KEY, nama VARCHAR(100) NOT NULL, emel VARCHAR(120) UNIQUE, peranan ENUM('pelanggan','ejen','admin') DEFAULT 'pelanggan');
CREATE TABLE tiket (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tajuk VARCHAR(160) NOT NULL,
  keterangan TEXT,
  pelanggan_id INT NOT NULL,
  ejen_id INT NULL,
  keutamaan ENUM('rendah','sederhana','tinggi','kritikal') NOT NULL DEFAULT 'sederhana',
  status ENUM('baru','dibuka','menunggu','selesai','ditutup') NOT NULL DEFAULT 'baru',
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  dikemas TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (pelanggan_id) REFERENCES pengguna(id),
  FOREIGN KEY (ejen_id) REFERENCES pengguna(id),
  KEY idx_status (status, keutamaan)
);
CREATE TABLE balasan (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  tiket_id INT NOT NULL, pengguna_id INT NOT NULL, mesej TEXT NOT NULL,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tiket_id) REFERENCES tiket(id) ON DELETE CASCADE
);
INSERT INTO pengguna (nama, emel, peranan) VALUES ('Ejen Aini','aini@contoh.my','ejen'),('Pelanggan Ali','ali@contoh.my','pelanggan');
-- Tiket terbuka ikut keutamaan
-- SELECT * FROM tiket WHERE status IN ('baru','dibuka','menunggu') ORDER BY FIELD(keutamaan,'kritikal','tinggi','sederhana','rendah'), dicipta;
