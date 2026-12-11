-- CRM: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE syarikat (id INT AUTO_INCREMENT PRIMARY KEY, nama VARCHAR(120) NOT NULL, industri VARCHAR(60), laman VARCHAR(160));
CREATE TABLE kenalan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  syarikat_id INT NULL, nama VARCHAR(100) NOT NULL, emel VARCHAR(120), telefon VARCHAR(20), jawatan VARCHAR(80),
  FOREIGN KEY (syarikat_id) REFERENCES syarikat(id)
);
CREATE TABLE peluang (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kenalan_id INT NOT NULL,
  tajuk VARCHAR(160) NOT NULL,
  nilai DECIMAL(12,2) NOT NULL DEFAULT 0,
  peringkat ENUM('prospek','layak','cadangan','rundingan','menang','kalah') NOT NULL DEFAULT 'prospek',
  jangkaan_tutup DATE NULL,
  FOREIGN KEY (kenalan_id) REFERENCES kenalan(id),
  KEY idx_peringkat (peringkat)
);
CREATE TABLE aktiviti (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  peluang_id INT NOT NULL, jenis ENUM('panggilan','emel','mesyuarat','nota') NOT NULL, catatan VARCHAR(255),
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (peluang_id) REFERENCES peluang(id) ON DELETE CASCADE
);
INSERT INTO syarikat (nama, industri) VALUES ('Syarikat Contoh Sdn Bhd','Pembuatan'),('Kedai Maju Enterprise','Runcit');
-- Nilai saluran paip ikut peringkat
-- SELECT peringkat, COUNT(*) bil, SUM(nilai) jumlah FROM peluang GROUP BY peringkat;
