-- IlmuHub LMS: Skema MySQL / MariaDB (utf8mb4)
CREATE TABLE kursus (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod VARCHAR(24) NOT NULL UNIQUE,
  tajuk VARCHAR(140) NOT NULL,
  penerangan TEXT,
  aktif TINYINT(1) NOT NULL DEFAULT 1,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE modul_bab (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kursus_id INT NOT NULL,
  turutan SMALLINT NOT NULL DEFAULT 1,
  tajuk VARCHAR(140) NOT NULL,
  nota_html MEDIUMTEXT,
  contoh_kod TEXT,
  anggaran_minit SMALLINT NOT NULL DEFAULT 10,
  FOREIGN KEY (kursus_id) REFERENCES kursus(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE pelajar (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  emel VARCHAR(140) NOT NULL UNIQUE,
  kata_laluan_hash VARCHAR(255) NOT NULL,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE kemajuan_bab (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pelajar_id INT NOT NULL,
  modul_id INT NOT NULL,
  selesai TINYINT(1) NOT NULL DEFAULT 0,
  skor_kuiz TINYINT UNSIGNED DEFAULT NULL,
  nota_peribadi TEXT,
  dikemas_kini TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY uq_pelajar_modul (pelajar_id, modul_id),
  FOREIGN KEY (pelajar_id) REFERENCES pelajar(id) ON DELETE CASCADE,
  FOREIGN KEY (modul_id) REFERENCES modul_bab(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO kursus (kod, tajuk, penerangan) VALUES
('WEB-101', 'Membina Laman Web & Sistem cPanel', 'Asas HTML, CSS responsif, JS, PHP 8.2 dan MySQL.');
INSERT INTO modul_bab (kursus_id, turutan, tajuk, anggaran_minit) VALUES
(1,1,'Struktur Folder Website & HTML Semantik',8),
(1,2,'Susun Atur Responsif (Grid & Flex)',10),
(1,3,'Interaksi DOM & Simpanan localStorage',9),
(1,4,'PHP 8.2 & PDO Prepared Statement',10),
(1,5,'Pelancaran ke cPanel & Senarai Semak',8);
