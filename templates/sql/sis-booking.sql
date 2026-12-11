-- TemuJanji: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE perkhidmatan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(80) NOT NULL,
  minit SMALLINT NOT NULL DEFAULT 30,
  harga DECIMAL(8,2) NOT NULL DEFAULT 0,
  warna CHAR(7) NOT NULL DEFAULT '#0d9488',
  aktif TINYINT(1) NOT NULL DEFAULT 1
);
CREATE TABLE pelanggan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL,
  telefon VARCHAR(20),
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE temujanji (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pelanggan_id INT NOT NULL,
  perkhidmatan_id INT NOT NULL,
  tarikh DATE NOT NULL,
  masa TIME NOT NULL,
  status ENUM('menunggu','disahkan','selesai','batal') NOT NULL DEFAULT 'menunggu',
  catatan VARCHAR(255),
  UNIQUE KEY slot (tarikh, masa),
  FOREIGN KEY (pelanggan_id) REFERENCES pelanggan(id),
  FOREIGN KEY (perkhidmatan_id) REFERENCES perkhidmatan(id)
);
CREATE INDEX idx_tarikh ON temujanji (tarikh, status);

INSERT INTO perkhidmatan (nama, minit, harga, warna) VALUES
('Rawatan Muka',60,120.00,'#0d9488'),('Urutan Badan',90,150.00,'#f59e0b'),
('Gunting Rambut',45,45.00,'#8b5cf6'),('Manikur',40,60.00,'#ec4899');
INSERT INTO pelanggan (nama, telefon) VALUES ('Aisyah Rahim','011-1000 0001'),('Farid Hakim','011-1000 0002');
INSERT INTO temujanji (pelanggan_id, perkhidmatan_id, tarikh, masa, status) VALUES (1,1,CURDATE(),'10:00:00','disahkan'),(2,3,CURDATE(),'14:00:00','menunggu');

-- Slot kosong hari ini (contoh pertanyaan)
-- SELECT masa FROM (SELECT '09:00' masa UNION SELECT '10:00' UNION SELECT '11:00') s
-- WHERE masa NOT IN (SELECT TIME_FORMAT(masa,'%H:%i') FROM temujanji WHERE tarikh = CURDATE() AND status <> 'batal');
