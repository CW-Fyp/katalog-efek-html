-- Kanban: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE ahli_pasukan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(80) NOT NULL,
  warna CHAR(7) NOT NULL DEFAULT '#4f46e5'
);
CREATE TABLE projek (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(100) NOT NULL
);
CREATE TABLE tugasan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  projek_id INT NOT NULL,
  tajuk VARCHAR(160) NOT NULL,
  huraian TEXT NULL,
  lajur ENUM('belum','sedang','semakan','siap') NOT NULL DEFAULT 'belum',
  keutamaan ENUM('rendah','sederhana','tinggi') NOT NULL DEFAULT 'sederhana',
  penerima_id INT NULL,
  tarikh_akhir DATE NULL,
  susunan INT NOT NULL DEFAULT 0,
  FOREIGN KEY (projek_id) REFERENCES projek(id) ON DELETE CASCADE,
  FOREIGN KEY (penerima_id) REFERENCES ahli_pasukan(id) ON DELETE SET NULL,
  KEY idx_lajur (projek_id, lajur, susunan)
);

INSERT INTO ahli_pasukan (nama, warna) VALUES ('Aisyah','#4f46e5'),('Farid','#0ea5e9'),('Nurul','#f59e0b');
INSERT INTO projek (nama) VALUES ('Pelancaran Laman Web');
INSERT INTO tugasan (projek_id, tajuk, lajur, keutamaan, penerima_id, tarikh_akhir) VALUES
(1,'Reka bentuk halaman utama','siap','tinggi',1,CURDATE()),(1,'Bina borang hubungi','sedang','sederhana',2,CURDATE() + INTERVAL 3 DAY),
(1,'Semak kandungan BM','semakan','rendah',3,CURDATE() + INTERVAL 5 DAY),(1,'Sediakan data demo','belum','sederhana',NULL,NULL);

-- Alihkan kad (apabila diseret)
-- UPDATE tugasan SET lajur = 'sedang', susunan = 2 WHERE id = 5;
