-- KantinKu: Skema Pra-Tempahan Makanan Kantin & E-Dompet (MySQL / MariaDB utf8mb4)
CREATE TABLE pengguna_dompet (
  id VARCHAR(12) PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  kelas_unit VARCHAR(60) NOT NULL,
  baki_rm DECIMAL(10,2) NOT NULL DEFAULT 0.00,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE menu_kantin (
  id VARCHAR(12) PRIMARY KEY,
  nama_menu VARCHAR(120) NOT NULL,
  kategori ENUM('Berat','Ringan','Minuman') NOT NULL,
  harga_rm DECIMAL(8,2) NOT NULL,
  aktif TINYINT(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE pesanan_kantin (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod_pesanan VARCHAR(16) NOT NULL UNIQUE,
  pengguna_id VARCHAR(12) NOT NULL,
  menu_id VARCHAR(12) NOT NULL,
  tarikh DATE NOT NULL,
  waktu_ambil VARCHAR(40) NOT NULL,
  kuantiti SMALLINT NOT NULL DEFAULT 1,
  jumlah_rm DECIMAL(8,2) NOT NULL,
  nota VARCHAR(255),
  status ENUM('Menunggu','Disiapkan','Diambil') NOT NULL DEFAULT 'Menunggu',
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_tarikh_status (tarikh, status),
  FOREIGN KEY (pengguna_id) REFERENCES pengguna_dompet(id),
  FOREIGN KEY (menu_id) REFERENCES menu_kantin(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE transaksi_dompet (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pengguna_id VARCHAR(12) NOT NULL,
  jenis ENUM('Tambah Nilai','Bayaran Pesanan') NOT NULL,
  amaun_rm DECIMAL(10,2) NOT NULL,
  rujukan VARCHAR(40),
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (pengguna_id) REFERENCES pengguna_dompet(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO pengguna_dompet (id, nama, kelas_unit, baki_rm) VALUES
('U1','Muhammad Danish','5 Cekal',42.50),
('U2','Aisyah Humaira','4 Bestari',28.00),
('U3','Cikgu Roslan','Bilik Guru',65.00),
('U4','Puan Mei Ling','Pejabat Pentadbiran',35.00);

INSERT INTO menu_kantin (id, nama_menu, kategori, harga_rm) VALUES
('M1','Nasi Lemak Ayam Berempah','Berat',6.50),
('M2','Nasi Ayam Hainan','Berat',6.00),
('M3','Mee Goreng Mamak','Berat',5.00),
('M4','Bihun Sup Utara','Berat',5.50),
('M5','Roti Bakar + Telur Separuh Masak','Ringan',4.00),
('M6','Milo Ais Kaw','Minuman',2.50);

INSERT INTO pesanan_kantin (kod_pesanan, pengguna_id, menu_id, tarikh, waktu_ambil, kuantiti, jumlah_rm, nota, status) VALUES
('KT-401','U1','M1',CURDATE(),'Rehat 1 (10:00)',1,6.50,'Sambal asing','Menunggu'),
('KT-402','U2','M1',CURDATE(),'Rehat 1 (10:00)',2,13.00,'Untuk adik juga','Menunggu'),
('KT-403','U3','M2',CURDATE(),'Tengah Hari (12:45)',1,6.00,'Sup lebih','Disiapkan');
