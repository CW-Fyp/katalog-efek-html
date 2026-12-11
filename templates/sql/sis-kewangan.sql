-- DuitKu: skema MySQL / MariaDB (utf8mb4)
CREATE TABLE akaun (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(80) NOT NULL,
  jenis ENUM('tunai','bank','ewallet','kad') NOT NULL DEFAULT 'bank',
  baki_awal DECIMAL(12,2) NOT NULL DEFAULT 0
);
CREATE TABLE kategori (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(60) NOT NULL,
  jenis ENUM('masuk','keluar') NOT NULL,
  bajet_bulanan DECIMAL(10,2) NULL,
  warna CHAR(7) DEFAULT '#059669'
);
CREATE TABLE transaksi (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  akaun_id INT NOT NULL,
  kategori_id INT NOT NULL,
  tarikh DATE NOT NULL,
  jumlah DECIMAL(12,2) NOT NULL,
  catatan VARCHAR(160),
  FOREIGN KEY (akaun_id) REFERENCES akaun(id),
  FOREIGN KEY (kategori_id) REFERENCES kategori(id),
  KEY idx_tarikh (tarikh)
);

INSERT INTO akaun (nama, jenis, baki_awal) VALUES ('Tunai','tunai',150),('Bank Utama','bank',3200),('E-dompet','ewallet',80);
INSERT INTO kategori (nama, jenis, bajet_bulanan, warna) VALUES
('Gaji','masuk',NULL,'#059669'),('Makanan','keluar',800,'#f59e0b'),('Pengangkutan','keluar',300,'#3b82f6'),
('Utiliti','keluar',250,'#8b5cf6'),('Hiburan','keluar',150,'#ec4899');

-- Ringkasan bulan semasa
-- SELECT k.jenis, SUM(t.jumlah) jumlah FROM transaksi t JOIN kategori k ON k.id=t.kategori_id
-- WHERE DATE_FORMAT(t.tarikh,'%Y-%m') = DATE_FORMAT(CURDATE(),'%Y-%m') GROUP BY k.jenis;
-- Penggunaan bajet
-- SELECT k.nama, k.bajet_bulanan, SUM(t.jumlah) guna FROM kategori k LEFT JOIN transaksi t ON t.kategori_id=k.id
-- AND DATE_FORMAT(t.tarikh,'%Y-%m')=DATE_FORMAT(CURDATE(),'%Y-%m') WHERE k.jenis='keluar' GROUP BY k.id;
