-- HR: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE jabatan (id INT AUTO_INCREMENT PRIMARY KEY, nama VARCHAR(80) NOT NULL);
CREATE TABLE pekerja (
  id INT AUTO_INCREMENT PRIMARY KEY,
  no_pekerja VARCHAR(20) NOT NULL UNIQUE,
  nama VARCHAR(100) NOT NULL,
  jawatan VARCHAR(80),
  jabatan_id INT,
  tarikh_mula DATE,
  gaji_asas DECIMAL(10,2) DEFAULT 0,
  FOREIGN KEY (jabatan_id) REFERENCES jabatan(id)
);
CREATE TABLE kehadiran (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  pekerja_id INT NOT NULL, tarikh DATE NOT NULL, masuk TIME NULL, keluar TIME NULL,
  UNIQUE KEY (pekerja_id, tarikh),
  FOREIGN KEY (pekerja_id) REFERENCES pekerja(id)
);
CREATE TABLE cuti (
  id INT AUTO_INCREMENT PRIMARY KEY,
  pekerja_id INT NOT NULL,
  jenis ENUM('tahunan','sakit','kecemasan','tanpa_gaji') NOT NULL,
  mula DATE NOT NULL, tamat DATE NOT NULL,
  status ENUM('menunggu','lulus','tolak') NOT NULL DEFAULT 'menunggu',
  FOREIGN KEY (pekerja_id) REFERENCES pekerja(id)
);
INSERT INTO jabatan (nama) VALUES ('Operasi'),('Kewangan'),('Pemasaran');
-- Baki cuti tahunan (cuti diluluskan tahun ini)
-- SELECT p.nama, 14 - COALESCE(SUM(DATEDIFF(c.tamat,c.mula)+1),0) baki FROM pekerja p
-- LEFT JOIN cuti c ON c.pekerja_id=p.id AND c.jenis='tahunan' AND c.status='lulus' AND YEAR(c.mula)=YEAR(CURDATE()) GROUP BY p.id;
