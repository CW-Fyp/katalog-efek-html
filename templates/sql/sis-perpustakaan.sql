-- PustakaKu: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE buku (
  id INT AUTO_INCREMENT PRIMARY KEY,
  isbn VARCHAR(20),
  tajuk VARCHAR(160) NOT NULL,
  pengarang VARCHAR(100),
  kategori VARCHAR(60),
  salinan INT NOT NULL DEFAULT 1,
  FULLTEXT KEY ft_buku (tajuk, pengarang)
);
CREATE TABLE ahli (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_kad VARCHAR(20) NOT NULL UNIQUE,
  nama VARCHAR(100) NOT NULL,
  telefon VARCHAR(20),
  tamat_langganan DATE NULL
);
CREATE TABLE pinjaman (
  id INT AUTO_INCREMENT PRIMARY KEY,
  buku_id INT NOT NULL,
  ahli_id INT NOT NULL,
  tarikh_pinjam DATE NOT NULL,
  tarikh_akhir DATE NOT NULL,
  tarikh_pulang DATE NULL,
  denda DECIMAL(6,2) NOT NULL DEFAULT 0,
  FOREIGN KEY (buku_id) REFERENCES buku(id),
  FOREIGN KEY (ahli_id) REFERENCES ahli(id),
  KEY idx_aktif (tarikh_pulang, tarikh_akhir)
);

INSERT INTO buku (isbn, tajuk, pengarang, kategori, salinan) VALUES
('9780000000011','Seni Berfikir Jelas','R. Dobelli','Pembangunan Diri',3),
('9780000000028','Sejarah Dunia Ringkas','E. Gombrich','Sejarah',2),
('9780000000035','Belajar Reka Bentuk Web','A. Wong','Teknologi',4);
INSERT INTO ahli (no_kad, nama) VALUES ('M0001','Aisyah Rahim'),('M0002','Farid Hakim');

-- Pinjaman lewat + denda RM0.20 sehari
-- SELECT a.nama, b.tajuk, DATEDIFF(CURDATE(), p.tarikh_akhir) hari_lewat,
--        DATEDIFF(CURDATE(), p.tarikh_akhir) * 0.20 AS denda
-- FROM pinjaman p JOIN ahli a ON a.id=p.ahli_id JOIN buku b ON b.id=p.buku_id
-- WHERE p.tarikh_pulang IS NULL AND p.tarikh_akhir < CURDATE();
