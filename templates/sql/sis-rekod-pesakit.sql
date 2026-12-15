-- KlinikCare: Skema Giliran & Rekod Pesakit MySQL / MariaDB (utf8mb4)
CREATE TABLE pesakit (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_kp VARCHAR(24) NOT NULL UNIQUE,
  nama VARCHAR(120) NOT NULL,
  telefon VARCHAR(24),
  alahan VARCHAR(255),
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE lawatan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pesakit_id INT NOT NULL,
  no_giliran VARCHAR(12) NOT NULL,
  tarikh DATE NOT NULL,
  bilik VARCHAR(20) DEFAULT 'Bilik 1',
  diagnosis VARCHAR(255) NOT NULL,
  preskripsi TEXT,
  jumlah_bil DECIMAL(8,2) NOT NULL DEFAULT 0.00,
  status ENUM('Menunggu','Dirawat','Selesai','Batal') NOT NULL DEFAULT 'Menunggu',
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_tarikh_status (tarikh, status),
  FOREIGN KEY (pesakit_id) REFERENCES pesakit(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO pesakit (no_kp, nama, telefon) VALUES
('880115-08-XXXX','Mohd Azlan bin Isa','011-10002201'),
('920620-14-XXXX','Siti Nurhaliza Razak','011-10002202');
INSERT INTO lawatan (pesakit_id, no_giliran, tarikh, diagnosis, preskripsi, jumlah_bil, status) VALUES
(1,'A-001',CURDATE(),'Sakit tekak ringan','Lozenge, Vitamin C',40.00,'Selesai'),
(2,'A-002',CURDATE(),'Pemeriksaan tekanan darah','Amlodipine 5mg',65.00,'Dirawat');
