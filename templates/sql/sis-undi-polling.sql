-- UndiSah: Skema E-Undian Persatuan & Kelab (MySQL / MariaDB utf8mb4)
CREATE TABLE calon (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod_calon VARCHAR(16) NOT NULL UNIQUE,
  nama VARCHAR(120) NOT NULL,
  jawatan VARCHAR(80) NOT NULL DEFAULT 'Pengerusi Persatuan',
  manifesto TEXT,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE pengundi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_ahli VARCHAR(24) NOT NULL UNIQUE,
  nama VARCHAR(120) NOT NULL,
  telah_undi TINYINT(1) NOT NULL DEFAULT 0,
  dicipta TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE rekod_undi (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kod_audit VARCHAR(20) NOT NULL UNIQUE,
  pengundi_id INT NOT NULL UNIQUE COMMENT 'Kekangan UNIQUE memastikan 1 ID = 1 undi',
  calon_id INT NOT NULL,
  masa_undi TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_calon_masa (calon_id, masa_undi),
  FOREIGN KEY (pengundi_id) REFERENCES pengundi(id),
  FOREIGN KEY (calon_id) REFERENCES calon(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO calon (kod_calon, nama, jawatan, manifesto) VALUES
('CLN-01','Encik Zulkifli bin Mansor','Pengerusi Persatuan','Program komuniti bulanan & portal digital ahli'),
('CLN-02','Puan Farhana binti Idris','Pengerusi Persatuan','Dana kebajikan ahli & kerjasama latihan industri'),
('CLN-03','Encik Kelvin Chong','Pengerusi Persatuan','Sukan tahunan kelab & audit kewangan terbuka');

INSERT INTO pengundi (id_ahli, nama, telah_undi) VALUES
('AHLI-101','Ahmad Razif',1),
('AHLI-102','Siti Hajar',1),
('AHLI-103','Ramesh Kumar',1),
('AHLI-104','Nurul Iman',0);

INSERT INTO rekod_undi (kod_audit, pengundi_id, calon_id) VALUES
('AUD-8001',1,2),
('AUD-8002',2,1),
('AUD-8003',3,2);
