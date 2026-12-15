-- DobiCepat: Skema Kedai Dobi & Cucian Kering (MySQL / MariaDB utf8mb4)
CREATE TABLE pelanggan_dobi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(120) NOT NULL,
  telefon_wa VARCHAR(24) NOT NULL,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_wa (telefon_wa)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE servis_dobi (
  id VARCHAR(10) PRIMARY KEY,
  nama_servis VARCHAR(100) NOT NULL,
  unit VARCHAR(20) NOT NULL DEFAULT 'kg',
  kadar_rm DECIMAL(8,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE pesanan_dobi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_resit VARCHAR(16) NOT NULL UNIQUE,
  pelanggan_id INT NOT NULL,
  servis_id VARCHAR(10) NOT NULL,
  berat_kuantiti DECIMAL(6,2) NOT NULL,
  caj_tambahan DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  jumlah_rm DECIMAL(8,2) NOT NULL,
  catatan VARCHAR(255),
  status ENUM('Terima','Basuh','Kering','Siap','Diambil') NOT NULL DEFAULT 'Terima',
  tarikh_terima DATE NOT NULL,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_status_tarikh (status, tarikh_terima),
  FOREIGN KEY (pelanggan_id) REFERENCES pelanggan_dobi(id),
  FOREIGN KEY (servis_id) REFERENCES servis_dobi(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO servis_dobi (id, nama_servis, unit, kadar_rm) VALUES
('BL','Basuh & Lipat','kg',4.50),
('BKG','Basuh + Kering + Gosok','kg',7.50),
('DC','Cucian Kering (Dry Clean)','helai',14.00),
('TT','Toto / Comforter','unit',18.00);

INSERT INTO pelanggan_dobi (nama, telefon_wa) VALUES
('Puan Zuraidah binti Salleh','60127788990'),
('Encik Faizal Hakim','60193341209'),
('Cik Sharmila Devi','60176620041');

INSERT INTO pesanan_dobi (no_resit, pelanggan_id, servis_id, berat_kuantiti, caj_tambahan, jumlah_rm, catatan, status, tarikh_terima) VALUES
('DB-2001',1,'BL',4.50,2.00,22.25,'Pewangi lavender','Siap',CURDATE()),
('DB-2002',2,'DC',2.00,0.00,28.00,'2 pasang blazer pejabat','Kering',CURDATE()),
('DB-2003',3,'BKG',3.00,5.00,27.50,'Ekspres 24 jam','Basuh',CURDATE());
